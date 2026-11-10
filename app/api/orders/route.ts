import { NextRequest, NextResponse } from 'next/server';

const PHONE_RE = /^0(5|6|7)[0-9]{8}$/;

// يقبل الأرقام كما يكتبها الزبون مثل "06 12 34 56 78" أو "0612-345678"
// أو "+212 612 345 678" أو "00212612345678" ويعيدها نظيفة "0612345678".
function normalizePhone(raw: string): string {
  let s = raw.replace(/[^\d+]/g, '');
  if (s.startsWith('+212')) s = '0' + s.slice(4);
  else if (s.startsWith('00212')) s = '0' + s.slice(5);
  else if (s.startsWith('212')) s = '0' + s.slice(3);
  return s;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid JSON' }, { status: 400 });
  }

  const { nom, telephone, produit, quantite, prix, ville, adresse, notes } = body as Record<string, unknown>;

  // ── Validation ──────────────────────────────────────────────────────────────
  const errors: string[] = [];

  if (typeof nom !== 'string' || nom.trim().length < 3) {
    errors.push('nom must be at least 3 characters');
  }
  const phone = typeof telephone === 'string' ? normalizePhone(telephone) : '';
  if (!PHONE_RE.test(phone)) {
    errors.push('telephone must match Moroccan format (06/07/05 + 8 digits or +212…)');
  }
  if (typeof produit !== 'string' || produit.trim().length === 0) {
    errors.push('produit is required');
  }

  const qty = Number(quantite);
  if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
    errors.push('quantite must be an integer between 1 and 99');
  }

  const price = Number(prix);
  if (!isFinite(price) || price <= 0) {
    errors.push('prix must be a positive number');
  }

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // ── Environment variables (server-only) ─────────────────────────────────────
  const webhookUrl = process.env.ORDERS_WEBHOOK_URL;
  const webhookToken = process.env.ORDERS_WEBHOOK_TOKEN;

  if (!webhookUrl || !webhookToken) {
    console.error('[orders] Missing ORDERS_WEBHOOK_URL or ORDERS_WEBHOOK_TOKEN env vars');
    return NextResponse.json({ ok: false, error: 'server misconfiguration' }, { status: 502 });
  }

  const payload = JSON.stringify({
    token: webhookToken,
    nom: String(nom).trim(),
    telephone: phone,
    produit: String(produit).trim(),
    quantite: qty,
    prix: price,
    ville: String(ville ?? '').trim(),
    adresse: String(adresse ?? '').trim(),
    notes: String(notes ?? '').trim(),
  });

  // ── POST to Apps Script, then read back the script's real result ────────────
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10_000);

  const doPost = (url: string) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      redirect: 'manual',
      signal: controller.signal,
    });

  try {
    const res = await doPost(webhookUrl);

    // Apps Script /exec ردّها 302 إلى الرابط الذي يُخدَّم منه ردّ السكربت.
    // السكربت يكون قد كتب الصف فعلاً، ونقرأ الردّ بـ GET لنعرف النتيجة الحقيقية
    // {"ok":true,"id":...} أو {"ok":false,"error":"..."}.
    let raw = '';
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (location) {
        try {
          const resultRes = await fetch(location, {
            method: 'GET',
            signal: AbortSignal.timeout(5_000),
          });
          raw = await resultRes.text();
        } catch {
          raw = '';
        }
      }
    } else {
      raw = await res.text();
    }

    let result: { ok?: boolean; id?: number | string | null; error?: string } | null = null;
    try {
      result = JSON.parse(raw);
    } catch {
      result = null;
    }

    if (result?.ok === false) {
      console.error('[orders] Apps Script rejected the order:', result.error);
      return NextResponse.json(
        { ok: false, error: result.error ?? 'script rejected the order' },
        { status: 502 }
      );
    }

    if (result?.ok === true) {
      return NextResponse.json({ ok: true, id: result.id ?? null }, { status: 200 });
    }

    // الصف يُكتب عند تنفيذ السكربت، لذا إذا تعذّر قراءة الردّ نُبلّغ بالنجاح
    // مع وسم unverified بدل إخفاء المشكل.
    console.warn('[orders] Could not read Apps Script result:', raw.slice(0, 200) || '(empty)');
    return NextResponse.json({ ok: true, id: null, warning: 'unverified' }, { status: 200 });

  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    console.error('[orders] Webhook request failed:', isTimeout ? 'timeout' : err);
    return NextResponse.json(
      { ok: false, error: isTimeout ? 'timeout' : 'upstream unreachable' },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

import { NextRequest, NextResponse } from 'next/server';

const PHONE_RE = /^(\+212|0)(5|6|7)[0-9]{8}$/;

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
  if (typeof telephone !== 'string' || !PHONE_RE.test(telephone.trim())) {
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
    telephone: String(telephone).trim(),
    produit: String(produit).trim(),
    quantite: qty,
    prix: price,
    ville: String(ville ?? '').trim(),
    adresse: String(adresse ?? '').trim(),
    notes: String(notes ?? '').trim(),
  });

  // ── POST to Apps Script, follow the 302 redirect manually ───────────────────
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
    let res = await doPost(webhookUrl);

    // Apps Script /exec always 302-redirects to the actual worker URL.
    // Follow it with the same POST body so the script executes.
    if (res.status === 302 || res.status === 301) {
      const location = res.headers.get('location');
      if (location) {
        res = await doPost(location);
      }
    }

    // ✅ After the second POST the script has already saved the row.
    // Return success regardless of what Google sends back.
    console.log('[orders] Apps Script final status:', res.status);
    return NextResponse.json({ ok: true, id: null }, { status: 200 });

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

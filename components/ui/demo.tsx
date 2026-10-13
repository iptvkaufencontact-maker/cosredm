"use client";

import ImageCompare from "@/components/ui/image-compare";

export default function ImageCompareDemo() {
  return (
    <div className="w-full max-w-xl mx-auto p-8">
      <ImageCompare
        before={
          <img
            src="/images/IMG_6942.PNG"
            alt="9bl (Before) - b l7boub"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        }
        after={
          <img
            src="/images/IMG_6944.png"
            alt="B3d (After) - rj3t safya"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        }
        labels={["Qbl", "B3d"]}
        label="Nata2ij dyal l3ilaj"
        aspectRatio="3 / 4"
      />
    </div>
  );
}

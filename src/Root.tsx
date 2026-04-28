import React from "react";
import { Composition } from "remotion";
import { DealVideo, DealVideoProps, dealVideoSchema } from "./compositions/DealVideo";

// Instagram Reels: 1080x1920 (9:16), 30fps, 5秒
const FPS = 30;
const DURATION_SEC = 5;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DealVideo"
        component={DealVideo}
        durationInFrames={FPS * DURATION_SEC}
        fps={FPS}
        width={1080}
        height={1920}
        schema={dealVideoSchema}
        defaultProps={{
          brandName: "SHOP NAME",
          productImageUrl: "https://via.placeholder.com/800x800/FF6B6B/FFFFFF?text=Product",
          discountPercent: 50,
          originalPrice: 10000,
          salePrice: 5000,
          dealTitle: "期間限定セール",
          ctaText: "今すぐ購入",
          backgroundColor: "#1a1a2e",
          accentColor: "#e94560",
          currency: "¥",
        } satisfies DealVideoProps}
      />
    </>
  );
};

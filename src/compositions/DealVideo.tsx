import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { Background } from "../components/Background";
import { DealBadge } from "../components/DealBadge";
import { PriceTag } from "../components/PriceTag";
import { ProductImage } from "../components/ProductImage";

export const dealVideoSchema = z.object({
  brandName: z.string(),
  productImageUrl: z.string(),
  discountPercent: z.number().min(1).max(99),
  originalPrice: z.number(),
  salePrice: z.number(),
  dealTitle: z.string(),
  ctaText: z.string(),
  backgroundColor: z.string(),
  accentColor: z.string(),
  currency: z.string().default("¥"),
});

export type DealVideoProps = z.infer<typeof dealVideoSchema>;

export const DealVideo: React.FC<DealVideoProps> = ({
  brandName,
  productImageUrl,
  discountPercent,
  originalPrice,
  salePrice,
  dealTitle,
  ctaText,
  backgroundColor,
  accentColor,
  currency,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // --- アニメーション定義 ---

  // 全体フェードイン (0〜10f)
  const globalOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // フェードアウト (最後1秒)
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fps, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" }
  );

  const opacity = globalOpacity * fadeOut;

  // ブランド名: 上からスライドイン (0〜20f)
  const brandY = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const brandTranslateY = interpolate(brandY, [0, 1], [-60, 0]);

  // 商品画像: スケールポップイン (10〜40f)
  const productScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.8 },
  });

  // ディールタイトル: 下からスライドイン (20〜45f)
  const titleProgress = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const titleTranslateY = interpolate(titleProgress, [0, 1], [50, 0]);
  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1]);

  // バッジ: バウンスイン (30〜55f)
  const badgeProgress = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 10, stiffness: 200, mass: 0.5 },
  });

  // 価格: 下からスライドイン (45〜70f)
  const priceProgress = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const priceTranslateY = interpolate(priceProgress, [0, 1], [40, 0]);
  const priceOpacity = interpolate(priceProgress, [0, 1], [0, 1]);

  // CTA: フェードイン (70〜90f)
  const ctaOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 背景パルスアニメーション
  const pulse = Math.sin(frame / fps * Math.PI) * 0.03 + 1;

  return (
    <AbsoluteFill style={{ opacity, backgroundColor }}>
      {/* 背景グラデーション */}
      <Background backgroundColor={backgroundColor} accentColor={accentColor} pulse={pulse} />

      {/* ブランド名 */}
      <div
        style={{
          position: "absolute",
          top: 100,
          width: "100%",
          textAlign: "center",
          transform: `translateY(${brandTranslateY}px)`,
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 42,
            fontFamily: "sans-serif",
            fontWeight: 300,
            letterSpacing: 8,
            textTransform: "uppercase",
          }}
        >
          {brandName}
        </span>
      </div>

      {/* ディールタイトル */}
      <div
        style={{
          position: "absolute",
          top: 220,
          width: "100%",
          textAlign: "center",
          transform: `translateY(${titleTranslateY}px)`,
          opacity: titleOpacity,
        }}
      >
        <span
          style={{
            color: "#ffffff",
            fontSize: 64,
            fontFamily: "sans-serif",
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          {dealTitle}
        </span>
      </div>

      {/* 商品画像 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${productScale})`,
          width: 720,
          height: 720,
        }}
      >
        <ProductImage url={productImageUrl} accentColor={accentColor} />
      </div>

      {/* % OFFバッジ */}
      <div
        style={{
          position: "absolute",
          top: 580,
          right: 60,
          transform: `scale(${badgeProgress})`,
          transformOrigin: "center center",
        }}
      >
        <DealBadge percent={discountPercent} accentColor={accentColor} />
      </div>

      {/* 価格タグ */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          width: "100%",
          textAlign: "center",
          transform: `translateY(${priceTranslateY}px)`,
          opacity: priceOpacity,
        }}
      >
        <PriceTag
          originalPrice={originalPrice}
          salePrice={salePrice}
          currency={currency}
          accentColor={accentColor}
        />
      </div>

      {/* CTAボタン */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            backgroundColor: accentColor,
            paddingLeft: 80,
            paddingRight: 80,
            paddingTop: 30,
            paddingBottom: 30,
            borderRadius: 60,
            color: "#ffffff",
            fontSize: 52,
            fontFamily: "sans-serif",
            fontWeight: 700,
            letterSpacing: 4,
          }}
        >
          {ctaText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

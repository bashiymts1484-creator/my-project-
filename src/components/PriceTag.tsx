import React from "react";

type Props = {
  originalPrice: number;
  salePrice: number;
  currency: string;
  accentColor: string;
};

const formatPrice = (price: number): string => {
  return price.toLocaleString("ja-JP");
};

export const PriceTag: React.FC<Props> = ({
  originalPrice,
  salePrice,
  currency,
  accentColor,
}) => {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        backgroundColor: "rgba(0,0,0,0.4)",
        borderRadius: 24,
        paddingLeft: 60,
        paddingRight: 60,
        paddingTop: 30,
        paddingBottom: 30,
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* 元値（打ち消し線） */}
      <span
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 44,
          fontFamily: "sans-serif",
          textDecoration: "line-through",
          textDecorationColor: "rgba(255,255,255,0.5)",
        }}
      >
        {currency}{formatPrice(originalPrice)}
      </span>

      {/* セール価格 */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span
          style={{
            color: accentColor,
            fontSize: 48,
            fontFamily: "sans-serif",
            fontWeight: 700,
          }}
        >
          {currency}
        </span>
        <span
          style={{
            color: "#ffffff",
            fontSize: 100,
            fontFamily: "sans-serif",
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          {formatPrice(salePrice)}
        </span>
      </div>

      {/* 税込表示 */}
      <span
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 32,
          fontFamily: "sans-serif",
        }}
      >
        税込
      </span>
    </div>
  );
};

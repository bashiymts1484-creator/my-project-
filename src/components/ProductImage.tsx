import React from "react";
import { Img } from "remotion";

type Props = {
  url: string;
  accentColor: string;
};

export const ProductImage: React.FC<Props> = ({ url, accentColor }) => {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* グロウ効果 */}
      <div
        style={{
          position: "absolute",
          inset: 20,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}55 0%, transparent 70%)`,
          filter: "blur(30px)",
        }}
      />

      {/* 画像コンテナ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 40,
          overflow: "hidden",
          border: `3px solid ${accentColor}66`,
          backgroundColor: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(4px)",
        }}
      >
        <Img
          src={url}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
};

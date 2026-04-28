import React from "react";
import { AbsoluteFill } from "remotion";

type Props = {
  backgroundColor: string;
  accentColor: string;
  pulse: number;
};

export const Background: React.FC<Props> = ({ backgroundColor, accentColor, pulse }) => {
  return (
    <AbsoluteFill>
      {/* メイングラデーション */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 40%, ${accentColor}33 0%, ${backgroundColor} 70%)`,
        }}
      />

      {/* 上部デコレーション円 */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          backgroundColor: `${accentColor}22`,
          transform: `scale(${pulse})`,
        }}
      />

      {/* 下部デコレーション円 */}
      <div
        style={{
          position: "absolute",
          bottom: -150,
          right: -150,
          width: 500,
          height: 500,
          borderRadius: "50%",
          backgroundColor: `${accentColor}1a`,
          transform: `scale(${pulse})`,
        }}
      />

      {/* 斜めラインのアクセント */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

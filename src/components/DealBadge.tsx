import React from "react";

type Props = {
  percent: number;
  accentColor: string;
};

export const DealBadge: React.FC<Props> = ({ percent, accentColor }) => {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        borderRadius: "50%",
        backgroundColor: accentColor,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 0 40px ${accentColor}99`,
        border: "4px solid rgba(255,255,255,0.3)",
      }}
    >
      <span
        style={{
          color: "#ffffff",
          fontSize: 64,
          fontFamily: "sans-serif",
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        {percent}%
      </span>
      <span
        style={{
          color: "rgba(255,255,255,0.9)",
          fontSize: 28,
          fontFamily: "sans-serif",
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        OFF
      </span>
    </div>
  );
};

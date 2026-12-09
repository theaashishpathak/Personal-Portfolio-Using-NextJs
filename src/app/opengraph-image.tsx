import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#0B0E14",
          color: "#F3F5FA",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                border: "1px solid rgba(220,230,255,0.22)",
                background: "#121824",
                color: "#9AA8FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              AP
            </div>
            <span style={{ fontSize: "22px", color: "#B4BECE" }}>
              AP / Digital Systems
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#62D7C4" }}>
            WordPress · PHP · React · Next.js
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            I build the systems behind better web experiences.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#B4BECE",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            Aashish Pathak — Software Developer focused on WordPress
            engineering, custom plugins, and modern frontend interfaces.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

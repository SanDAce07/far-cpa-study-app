import { ImageResponse } from "next/og";

export const alt = "FAR Study Desk dashboard preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4f7f8",
          color: "#17202a",
          fontFamily: "Arial, Helvetica, sans-serif",
          padding: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "1px solid #d6e0df",
            background: "#ffffff",
          }}
        >
          <div
            style={{
              width: 280,
              display: "flex",
              flexDirection: "column",
              gap: 18,
              padding: 34,
              borderRight: "1px solid #d6e0df",
              background: "#17202a",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0b7568",
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              FAR
            </div>
            <div style={{ fontSize: 28, fontWeight: 800 }}>Study Desk</div>
            <div style={{ fontSize: 18, color: "#b8cbc8", lineHeight: 1.45 }}>
              Blueprint guides, MCQs, simulations, drills, and readiness.
            </div>
          </div>
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 26,
              padding: 48,
            }}
          >
            <div style={{ fontSize: 24, color: "#0b7568", fontWeight: 800 }}>
              CPA FAR PRACTICE WORKSPACE
            </div>
            <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 800 }}>
              Know what to study next.
            </div>
            <div style={{ display: "flex", gap: 18 }}>
              {["Study", "Practice", "Simulations", "Exam"].map((label) => (
                <div
                  key={label}
                  style={{
                    border: "1px solid #d6e0df",
                    background: "#eef3f5",
                    padding: "18px 22px",
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 18, marginTop: "auto" }}>
              <div
                style={{
                  flex: 1,
                  background: "#0b7568",
                  color: "#ffffff",
                  padding: 24,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                Readiness signal
              </div>
              <div
                style={{
                  flex: 1,
                  border: "1px solid #d6e0df",
                  padding: 24,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                Local progress
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

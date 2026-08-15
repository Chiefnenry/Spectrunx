import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "flex-start",
          backgroundColor: "#0A0F14",
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 80% 30%, rgba(0,102,214,0.4), transparent 55%), radial-gradient(ellipse 45% 40% at 15% 70%, rgba(24,215,232,0.22), transparent 50%), linear-gradient(160deg, #0A0F14 0%, #0E1A28 100%)",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#18D7E8",
            marginBottom: 28,
          }}
        >
          SPECTRUNEX
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          Secure. Compliant. Build. Automate.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#9BB0C4",
            marginTop: 28,
            maxWidth: 880,
          }}
        >
          Compliance · Cyber · Software & AI · Construction & Facilities
        </div>
      </div>
    ),
    { ...size }
  );
}

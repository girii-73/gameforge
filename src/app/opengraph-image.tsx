import { ImageResponse } from "next/og";
import { eventContent } from "@/content/event";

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
          backgroundColor: "#0E1220",
          color: "#F4F7FF",
          padding: "64px",
          border: "8px solid #5DAE3B",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              backgroundColor: "#5DAE3B",
              border: "4px solid #090C16",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "18px",
                backgroundColor: "#4AEDD9",
              }}
            />
          </div>
          <span
            style={{
              fontSize: "26px",
              fontWeight: 700,
              color: "#4AEDD9",
              letterSpacing: "2px",
            }}
          >
            1 DAY · UNITY · 20 JAN 2027
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 800,
              letterSpacing: "4px",
              color: "#FCDB05",
            }}
          >
            {eventContent.brand.wordmark}
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#F4F7FF",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            {eventContent.brand.tagline}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#4AEDD9",
              maxWidth: "960px",
              lineHeight: 1.35,
            }}
          >
            Led by Vigneshwara K and Tharun Venkata Sai (Founder, 4Friends Interactive)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "4px solid #7A4B2A",
            paddingTop: "24px",
            fontSize: "24px",
            color: "#B8C3DC",
          }}
        >
          <span>{eventContent.hero.locationLine}</span>
          <span style={{ color: "#5DAE3B", fontWeight: 700 }}>
            UNITY · APPLE HALL · IN PERSON
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}

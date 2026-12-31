import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  // Image rendering cannot read CSS variables: keep these in step with ui/tokens.css.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#22333f",
          color: "#f4f6f7",
        }}
      >
        <div style={{ fontSize: 76 }}>{site.title}</div>
        <div style={{ fontSize: 34, marginTop: 32, maxWidth: 900 }}>{site.description}</div>
      </div>
    ),
    size,
  );
}

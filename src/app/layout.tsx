import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "UX Core — 89 Cognitive Bias Demos | KeepSimple",
  description: "Interactive before/after demos for 89 cognitive biases. A design guide by KeepSimple.",
  openGraph: {
    title: "UX Core — 89 Cognitive Bias Demos | KeepSimple",
    description: "Interactive before/after demos for 89 cognitive biases. A design guide by KeepSimple.",
    type: "website",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

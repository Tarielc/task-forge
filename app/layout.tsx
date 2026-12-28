import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskForge",
  description: "Project management application",
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff"},
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a"},
  ]
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
        <body className="min-h-screen">
          {children}
        </body>
    </html>
  );
}

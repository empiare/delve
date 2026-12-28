import "@/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import localFont from "next/font/local";

import { ThemeProvider } from "@/components/theme-provider";
import { ArtifactDraftsProvider } from "@/core/artifacts/draft-context";
import { DEFAULT_LOCALE } from "@/core/i18n/locale";
import { delveTheme } from "@/core/theme/delve";

const newsreader = localFont({
  src: [
    {
      path: "../fonts/Newsreader-latin.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../fonts/Newsreader-italic-latin.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Delve",
  description:
    "Deep research, on the record. Delve turns a question into a finished, cited research report.",
};

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: delveTheme.light.background,
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: delveTheme.dark.background,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={newsreader.variable}
      suppressContentEditableWarning
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" enableSystem disableTransitionOnChange>
          <ArtifactDraftsProvider>{children}</ArtifactDraftsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

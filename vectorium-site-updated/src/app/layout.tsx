import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Векториум — онлайн-репетиторы по математике и информатике";
const description =
  "Подбор онлайн-репетиторов для учеников 5-11 классов. Математика, информатика, подготовка к ОГЭ и ЕГЭ, диагностика и контроль прогресса.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: title,
    template: "%s | Векториум"
  },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    siteName: "Векториум"
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

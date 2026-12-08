import type { Metadata } from "next";
import "../globals.css";
import { i18n } from "@/i18n.config";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}
import { getAbsoluteBlobAssetUrl, getBlobAssetUrl } from "@/lib/blob-asset";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const logoAssetUrl = getBlobAssetUrl("/media/logo.png");
const absoluteLogoAssetUrl = getAbsoluteBlobAssetUrl("/media/logo.png", siteUrl);
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Kaimanawa Trophy Safaris | Guided New Zealand Hunts",
    template: "%s | KAIMANAWA"
  },
  description:
    "Guided New Zealand trophy hunts across Central North Island bush country and South Island alpine terrain, with tailored planning for international hunters.",
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  applicationName: "Kaimanawa Trophy Safaris",
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    title: "Kaimanawa Trophy Safaris | Guided New Zealand Hunts",
    description:
      "Guided New Zealand trophy hunts across Central North Island bush country and South Island alpine terrain.",
    siteName: "Kaimanawa Trophy Safaris",
    ...(siteUrl ? {
      images: [{
        url: absoluteLogoAssetUrl,
        width: 1200,
        height: 1200,
        alt: "KAIMANAWA premium hunts"
      }]
    } : {})
  },
  twitter: siteUrl
    ? {
        card: "summary_large_image",
        title: "Kaimanawa Trophy Safaris | Guided New Zealand Hunts",
        description: "Guided New Zealand trophy hunts with tailored planning for international hunters.",
        images: [absoluteLogoAssetUrl]
      }
    : {
        card: "summary",
        title: "Kaimanawa Trophy Safaris | Guided New Zealand Hunts",
        description: "Guided New Zealand trophy hunts with tailored planning for international hunters."
      },
  icons: { icon: logoAssetUrl, apple: logoAssetUrl },
  manifest: "/manifest.webmanifest"
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="overflow-x-hidden bg-black text-white selection:bg-gold-400/30" suppressHydrationWarning>
        <a href="#top" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[200] focus:rounded-md focus:bg-white/95 focus:px-3 focus:py-2 focus:text-sm focus:text-black">
          {lang === "ru" ? "Перейти к содержимому" : "Skip to content"}
        </a>
        {children}
      </body>
    </html>
  );
}

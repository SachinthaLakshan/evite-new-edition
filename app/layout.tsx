import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Providers } from "./providers";
import {
  GoogleTagManager,
  GoogleTagManagerNoscript,
} from "@/components/seo/GoogleTagManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { rootLayoutMetadata } from "@/lib/seo/metadata";
import { viewport as siteViewport } from "./viewport";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = rootLayoutMetadata;
export const viewport = siteViewport;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ colorScheme: "only light" }}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=MuseoModerno:wght@600&family=Parisienne&family=Send+Flowers&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        <GoogleTagManagerNoscript />
        <JsonLd
          data={[organizationJsonLd(), localBusinessJsonLd(), websiteJsonLd()]}
        />
        <GoogleTagManager />
        <Providers>
          {children}
          <Toaster position="bottom-right" richColors />
        </Providers>
      </body>
    </html>
  );
}

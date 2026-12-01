import type { Metadata, Viewport } from "next";
import { RouteTransition } from "./_components/RouteTransition";
import { SiteHeader } from "./_components/SiteHeader";
import { getSiteOrigin } from "./_seo/siteOrigin";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const origin = await getSiteOrigin();
  const title = "Sobreiro Paisagismo | Projetos que transformam espaços";
  const description =
    "Paisagismo autoral para residências e espaços de convivência, unindo natureza, arquitetura e bem-estar.";

  return {
    metadataBase: origin,
    title,
    description,
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Sobreiro Paisagismo",
      title,
      description,
      images: [
        {
          url: "/images/portfolio/hero.png",
          width: 2000,
          height: 1328,
          alt: "Projeto de paisagismo da Sobreiro Paisagismo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/images/portfolio/hero.png"],
    },
    icons: {
      icon: [
        {
          url: "/images/portfolio/logo/flor-sobreiro-verde-floresta.svg",
          type: "image/svg+xml",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/images/portfolio/logo/flor-sobreiro-verde-oliva.svg",
          type: "image/svg+xml",
          media: "(prefers-color-scheme: dark)",
        },
      ],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#080b04",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <RouteTransition header={<SiteHeader />}>{children}</RouteTransition>
      </body>
    </html>
  );
}

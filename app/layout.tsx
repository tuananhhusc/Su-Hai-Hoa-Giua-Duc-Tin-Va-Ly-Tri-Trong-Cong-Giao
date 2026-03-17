import type { Metadata } from "next";
import { Literata, Noto_Serif } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const headingFont = Noto_Serif({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = Literata({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Sự Hài Hòa Giữa Đức Tin Và Lý Trí | Báo Cáo Nghiên Cứu Chuyên Sâu",
  description:
    "Ấn bản học thuật dài kỳ về sự hòa hợp giữa đức tin và lý trí trong tư tưởng và thực hành của Giáo hội Công giáo. Khám phá mối quan hệ giữa chân lý khách quan và kinh nghiệm hiệp thông.",
  keywords: ["Đức tin", "Lý trí", "Công giáo", "Thần học", "Triết học", "Fides et Ratio"],
  authors: [{ name: "Hội Thánh Công Giáo" }],
  openGraph: {
    title: "Sự Hài Hòa Giữa Đức Tin Và Lý Trí",
    description: "Khám phá sự giao thoa giữa tri thức lý tính và ánh sáng đức tin.",
    type: "article",
    locale: "vi_VN",
    siteName: "Đức Tin và Lý Trí"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sự Hài Hòa Giữa Đức Tin Và Lý Trí",
    description: "Ấn bản học thuật về thần học và triết học Công giáo."
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${headingFont.variable} ${bodyFont.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ScholarlyArticle",
              "headline": "Sự Hài Hòa Giữa Đức Tin Và Lý Trí",
              "description": "Ấn bản học thuật về sự hòa hợp giữa đức tin và lý trí.",
              "author": {
                "@type": "Organization",
                "name": "Hội Thánh Công Giáo"
              },
              "genre": "Theology",
              "inLanguage": "vi-VN"
            })
          }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
        <div id="portal-root" />
      </body>
    </html>
  );
}

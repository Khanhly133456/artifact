import { Metadata } from "next";
import "../../../app/globals.css";

import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import Header from "@/components/artifact/Header";
import Footer from "@/components/artifact/Footer";

export const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body",
  weight: "400",
});

export const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-heading",
});

const siteName = "Tra cứu hiện vật - Sư đoàn 330";
const url = "https://tuoitresudoan330.com"; // 👉 thay domain thật
const image = `${url}/hero.webp`; // 👉 ảnh preview (1200x630)

export const metadata: Metadata = {
  metadataBase: new URL(url),

  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },

  description:
    "Cổng thông tin và hệ thống thi tìm hiểu truyền thống Sư đoàn 330 nhân dịp kỷ niệm 50 năm thành lập. Nơi lưu giữ dấu ấn lịch sử, hình ảnh và các hoạt động ý nghĩa.",

  keywords: [
    "Sư đoàn 330",
    "kỷ niệm 50 năm",
    "thi trắc nghiệm",
    "truyền thống quân đội",
    "quân khu 9",
    "lịch sử sư đoàn 330",
    "thi tìm hiểu",
  ],

  authors: [{ name: "Sư đoàn 330" }],
  creator: "Sư đoàn 330",
  publisher: "Sư đoàn 330",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: url,
  },

  openGraph: {
    type: "website",
    locale: "vi_VN",
    url,
    siteName,
    title: siteName,
    description: "Cổng thi và thông tin kỷ niệm 50 năm thành lập Sư đoàn 330.",
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: "Hành trình 50 năm - Sư đoàn 330",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: "Cổng thi và thông tin kỷ niệm 50 năm thành lập Sư đoàn 330.",
    images: [image],
  },

  icons: {
    icon: "/favicon.ico",
  },

  category: "education",
};
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-full flex flex-col flex-1 scroll-smooth">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}

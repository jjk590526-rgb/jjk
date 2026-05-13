import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "my — 나만의 시각 라이브러리",
  description: "사진과 이미지를 분류하고, 태그를 달고, 다시 꺼내보세요. 복잡한 설정 없이, 가볍고 단정한 개인 갤러리.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

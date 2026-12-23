import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Trang chủ - Trường Cao đẳng Công nghệ thông tin TP.Hồ Chí Minh",
  description: "Trường Cao đẳng Công nghệ thông tin TP. Hồ Chí Minh (ITC) & Cổng Đăng ký học phần (ĐKHP)."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="UTF-8" />
        <link rel="shortcut icon" href="/dkhp/images/logocntt.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bai+Jamjuree:wght@400;500;600;700&family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/css/itc-main.css" />
        <style>{`
          html, body, button, input, select, textarea {
            font-family: 'Montserrat', 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Montserrat', 'Be Vietnam Pro', sans-serif;
          }
        `}</style>
      </head>
      <body>
        <AuthProvider>
          <div id="wrapper">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

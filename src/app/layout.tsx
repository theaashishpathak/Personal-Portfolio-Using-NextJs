import "./globals.css";
import { Playfair_Display } from "next/font/google";
export const metadata = {
  title: "Aashish Pathak Portfolio",
  description: "Developer Portfolio"
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair"
});

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body className={`${playfair.variable} font-sans`}>{children}</body>
    </html>
  );
}

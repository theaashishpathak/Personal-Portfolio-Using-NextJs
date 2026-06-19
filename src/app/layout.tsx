import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import "./globals.css";
import PageLoaderWrapper from "@/components/layout/PageLoaderWrapper";

export const metadata = {
  title: "Aashish Pathak Portfolio",
  description: "Developer Portfolio"
};

// export default function RootLayout({
//   children
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <head>
//         <link
//           href="https://cdn.lineicons.com/5.1/line/lineicons.css"
//           rel="stylesheet"
//         />
//       </head>
//       <body className="min-h-full flex flex-col">
//         <Header />
//         <main className="flex-grow">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      {/* Force dark mode for now to test, or use a ThemeProvider */}
      <head>
        <link
          href="https://cdn.lineicons.com/5.1/line/lineicons.css"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white dark:bg-[#030303] flex flex-col transition-colors duration-300">
        <PageLoaderWrapper>
          
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </PageLoaderWrapper>
      </body>
    </html>
  );
}

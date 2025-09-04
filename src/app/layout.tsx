import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../../components/Navbar"; 

export const metadata: Metadata = {
  title: "Next.js Multi Page",
  description: "3 halaman: Home, Love, Memories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-blue-50">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}

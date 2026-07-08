import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GPREC T&P Recruitment",
  description: "Phase 0 selection drive",
};

// ponytail: Simple global navigation bar inlined directly to avoid file sprawl
function Navbar() {
  return (
    <header className="w-full absolute top-0 left-0 z-30 px-6 sm:px-12 py-6 flex items-center justify-between font-sans selection:bg-[#1C1C1C] selection:text-[#F9F8F6]">
      <Link href="/" className="font-serif text-lg sm:text-xl tracking-tight font-medium hover:opacity-70 transition-opacity text-[#1C1C1C]">
        GPREC T&P
      </Link>
      <nav className="flex items-center gap-6 sm:gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]/75">
        <Link href="/tnp" className="hover:text-black transition-colors hover:underline underline-offset-4 decoration-1">
          Tnp
        </Link>
        <Link href="/student-profiles" className="hover:text-black transition-colors hover:underline underline-offset-4 decoration-1">
          Student Profiles
        </Link>
        <Link href="/faculty-profiles" className="hover:text-black transition-colors hover:underline underline-offset-4 decoration-1">
          Faculty Profiles
        </Link>
      </nav>
    </header>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="relative">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

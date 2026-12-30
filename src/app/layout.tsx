import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://theanalyst-team.vercel.app"),
  title: "TheAnalyst Team | Statistical Analysis and Research Analytics",
  description:
    "Statistical analysis, interpretation and guidance for undergraduate and postgraduate research, academic competitions and business intelligence.",
  verification: {
    google: "9bNbQL1aNQ0jypWTJ6_m2LmPnM9DDSH_o31sdOguVSo",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-slate">
        <SkipLink />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

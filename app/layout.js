import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Meet Wadekar — Data & AI Engineer",
  description:
    "Freelance Data & AI Engineer specializing in ML pipelines, AI agents, backend APIs, and data-driven solutions. Available for hire.",
  keywords: [
    "Data Engineer",
    "AI Engineer",
    "Machine Learning",
    "FastAPI",
    "Python",
    "Freelance",
    "Portfolio",
  ],
  openGraph: {
    title: "Meet Wadekar — Data & AI Engineer",
    description:
      "Building intelligent systems that turn raw data into real business value.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

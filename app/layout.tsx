import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/newsreader/index.css";
import "./globals.css";
import OrbitProvider from "./components/OrbitProvider";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Header from "./components/Header";

const title = "NOT ALONE: you're not alone";
const description = "Six AI companions to talk to, play chess with, and unwind with. Awake when you are.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "NOT ALONE" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#09090b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <OrbitProvider>
          <Loader />
          <Cursor />
          <Header />
          <main>{children}</main>
        </OrbitProvider>
      </body>
    </html>
  );
}

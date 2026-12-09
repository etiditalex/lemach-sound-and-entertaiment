import type { Metadata } from "next";
import "./globals.css";

const title = "Lemach Sounds and Entertainment";
const description = "Professional sound systems, DJs and technical support for corporate events, weddings and private celebrations in coastal Kenya. Call 0721 929 446 for a quotation.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", locale: "en_KE" }, icons: { icon: "/media/lemach-logo.jpg" } };
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en-KE"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=ABeeZee&family=Josefin+Sans:wght@400;600;700&display=swap"/></head><body>{children}</body></html>
}

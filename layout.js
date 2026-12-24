import { Newsreader, Instrument_Sans } from "next/font/google";
import "./globals.css";
const serif = Newsreader({ subsets: ["latin"], variable: "--serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--sans" });
export const metadata = {
  title: "Mahanur Alam | Robotics, AI and Technology Education",
  description: "Portfolio of Mahanur Alam, MSc Robotics and Automation student and Allan & Nesta Ferguson Scholar at Manchester Metropolitan University.",
  openGraph: { title: "Mahanur Alam", description: "Research, projects and technology education.", type: "website" },
};
export default function Layout({ children }) {
  return (<html lang="en" className={`${serif.variable} ${sans.variable}`}><body>{children}</body></html>);
}

import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PLAYMUSIC — Shared YouTube Music",
  description: "ค้นหาเพลง จัดคิว และควบคุมเครื่องเล่นจากทุกอุปกรณ์",
  manifest: "/manifest.json",
  themeColor: "#080b14"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
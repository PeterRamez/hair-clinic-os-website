import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hair Clinic OS | The operating system for hair clinics",
  description: "Manage patients, procedures, appointments, teams and clinic finances in one connected platform.",
  applicationName: "Hair Clinic OS",
  keywords: ["hair clinic", "clinic ERP", "hair transplant management", "medical practice software"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

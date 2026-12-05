import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Salihu Veterinary & Livestock Agency | Cow Breeding & Cattle Care — Adamawa State, Nigeria",
  description:
    "Multidisciplinary livestock veterinary agency founded by Dr. Yusuf Salihu in Adamawa State, Nigeria. Specialist cow breeding, artificial insemination, ultrasound pregnancy scans, bovine surgery, and herd vaccination across Yola, Mubi, Numan, and Ganye.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f7f5ef] text-[#18231d]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Yusuf Salihu, DVM | Livestock & Cow Breeding Veterinarian — Adamawa State, Nigeria",
  description:
    "Specialist cattle health, cow breeding, artificial insemination, portable ultrasound pregnancy scans, and herd care by Dr. Yusuf Salihu across Yola, Mubi, Numan, Ganye, and all of Adamawa State, Nigeria.",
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

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import StorageCleaner from "@/components/StorageCleaner";
import WhatsAppButton from "@/components/WhatsAppButton";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Víctor Carrillo | Arquitecto de Sistemas y Automatización",
  description:
    "Diseño y despliego sistemas ERP/CRM/IA que eliminan trabajo manual y cuellos de botella operativos. HOSAI · VIC-ARX. Contratos largos · Remote.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
        suppressHydrationWarning
      >
        <StorageCleaner />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

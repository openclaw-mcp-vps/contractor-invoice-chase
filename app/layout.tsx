import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceChase — Automate Overdue Invoice Follow-Ups",
  description: "Automated email sequences for overdue invoices. Stop chasing clients manually. Get paid faster with personalized follow-ups and one-click payment links."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="69965c0d-402b-4c3e-9866-bcc32d9375cc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

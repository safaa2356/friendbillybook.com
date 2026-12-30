import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Friend Billy Book",
  description: "Social network app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode; }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

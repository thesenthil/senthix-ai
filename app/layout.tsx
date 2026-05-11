 import "./globals.css";

export const metadata = {
  title: "Senthix AI",
  description: "AI Coding Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
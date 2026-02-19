import "./globals.css";
import Navbar from "@/app/components/navbar";

export const metadata = {
  title: "Lavatar Ai",
  description: "Simple Next.js App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

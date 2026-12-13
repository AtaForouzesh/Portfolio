import Header from "@/components/Header";
import "./globals.css";

export const metadata = {
  title: "Ata Forouzesh | Portfolio",
  description: "Web, 3D, AI and Computer Vision",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-pitch-black text-white antialiased">
        <Header />
        <main className="mx-auto max-w-7xl">{children}</main>
      </body>
    </html>
  );
}

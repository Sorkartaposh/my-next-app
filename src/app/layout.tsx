import "./globals.css";
import Link from "next/link"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-arp="">
      <body className="font-sans">
        {/* Navbar */}
        <nav className="bg-gray-900 text-white p-4 flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">blog</Link>
        </nav>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
     
          <footer className="bg-gray-100 text-center p-4 mt-8">
            <p>© 2025 My Next.js App</p>
          </footer>
     
      </body>
    </html>
  );
}

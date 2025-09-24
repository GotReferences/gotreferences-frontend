import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-gray-900 text-white">
          <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <Link href="/" className="text-xl font-bold">GotReferences</Link>
            <ul className="flex space-x-6">
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/providers">Providers</Link></li>
              <li><Link href="/encyclopedia">Encyclopedia</Link></li>
              <li><Link href="/dashboard">Dashboard</Link></li>
              <li><Link href="/login">Login</Link></li>
              <li><Link href="/signup">Sign Up</Link></li>
            </ul>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto p-8">{children}</main>

        <footer className="bg-gray-100 border-t mt-12">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center p-6 text-sm text-gray-600">
            <div className="mb-4 md:mb-0">
              <p>© GotReferences {new Date().getFullYear()}. All rights reserved.</p>
            </div>
            <ul className="flex space-x-6">
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/providers">Providers</Link></li>
              <li><Link href="/encyclopedia">Encyclopedia</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
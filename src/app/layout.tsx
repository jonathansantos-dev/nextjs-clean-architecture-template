import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/infrastructure/providers/QueryProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Clean Architecture Store",
    template: "%s | Clean Architecture Store",
  },
  description:
    "A Next.js e-commerce template demonstrating Clean Architecture principles: separated domain, application, infrastructure, and presentation layers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <QueryProvider>
          <header className="border-b">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <a href="/" className="text-xl font-bold">
                CleanStore
              </a>
              <nav className="flex gap-6 text-sm font-medium">
                <a href="/products" className="hover:underline">
                  Products
                </a>
                <a href="/products?search=true" className="hover:underline">
                  Search
                </a>
              </nav>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">{children}</main>
          <footer className="border-t py-8 text-center text-sm text-muted-foreground">
            <p>
              Built with Next.js 15, TypeScript, shadcn/ui — Clean Architecture
              template by{" "}
              <a
                href="https://github.com/jonathansantos-dev"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Jonathan Santos
              </a>
            </p>
          </footer>
        </QueryProvider>
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Zefla Store — Revenue Tracker",
  description: "Daily revenue tracker for PlayStation & Babyfoot",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              Z
            </div>
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">Zefla Store</h1>
              <p className="text-xs text-gray-500">Revenue Tracker</p>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>

        <footer className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          Zefla Store &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Zefla Store — Revenue & Expense Tracker",
  description: "Track daily revenue and expenses for PlayStation & Babyfoot",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Header - slimmer on mobile */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4 flex items-center gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm sm:text-lg">
              Z
            </div>
            <div>
              <h1 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">Zefla Store</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Revenue & Expense Tracker</p>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-4 sm:py-6 pb-24 sm:pb-6">{children}</main>

        <footer className="hidden sm:block max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          Zefla Store &copy; {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}

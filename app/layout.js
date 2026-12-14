import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "PizzaHub",
  description: "Hot & fresh pizza delivered to your door",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-orange-50 text-gray-900 antialiased">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
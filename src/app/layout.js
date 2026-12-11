import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "FieldSuite — Product Demonstrations",
  description:
    "Interactive prototypes for maintenance, field service and telecom operations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Toaster richColors position="top-right" />
        {children}
      </body>
    </html>
  );
}

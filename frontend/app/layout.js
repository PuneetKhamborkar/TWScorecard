import { Plus_Jakarta_Sans, Fira_Code } from "next/font/google";
import { AuthProvider } from "./lib/AuthContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TWScorecard | Write great docs, one challenge at a time",
  description: "A LeetCode-style platform for technical writers to practice and improve their skills.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${firaCode.variable}`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

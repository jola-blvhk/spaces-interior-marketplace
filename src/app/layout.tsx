import type { Metadata } from "next";
import { Poppins, Megrim } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/redux/redux-provider";
import Toaster from "@/components/toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const megrim = Megrim({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-megrim",
});

export const metadata: Metadata = {
  description:
    "Your one stop market place for all things furniture, accessories and more",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${megrim.variable}`}>
        <ReduxProvider>
          {children}
          <Toaster />
        </ReduxProvider>
      </body>
    </html>
  );
}

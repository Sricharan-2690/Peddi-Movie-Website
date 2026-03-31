import type { Metadata } from "next";
import { Cinzel_Decorative, Cinzel, Rajdhani, Poppins, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";

const cinzelDec = Cinzel_Decorative({
  weight: ["900"],
  subsets: ["latin"],
  variable: "--font-cinzel-dec",
});

const cinzel = Cinzel({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const rajdhani = Rajdhani({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
});

const poppins = Poppins({
  weight: ["300", "400", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const notoTelugu = Noto_Sans_Telugu({
  weight: ["400", "700"],
  subsets: ["telugu"],
  variable: "--font-noto-telugu",
});

export const metadata: Metadata = {
  title: "PEDDI - In Cinemas April 30, 2026",
  description: "Witness Ram Charan in and as PEDDI. From the mud of the akhara to the hearts of millions. Directed by Buchi Babu Sana. Music by AR Rahman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDec.variable} ${cinzel.variable} ${rajdhani.variable} ${poppins.variable} ${notoTelugu.variable} antialiased`}
    >
      <body className="font-poppins bg-black text-text selection:bg-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}

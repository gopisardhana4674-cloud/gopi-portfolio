import type { Metadata } from "next";
import { Inter, Sora, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gopi Sardhana | AI & Software Engineer",
  description: "B.Tech CSE (AI & DS) student specializing in Generative AI, Full-Stack Development, and intelligent software architectures.",
  authors: [{ name: "Gopi Sardhana" }],
  keywords: ["AI Engineer", "Software Developer", "Generative AI", "Full Stack Developer", "PostgreSQL", "NestJS", "Python", "Gopi Sardhana"],
  openGraph: {
    title: "Gopi Sardhana | AI & Software Engineer",
    description: "B.Tech CSE (AI & DS) student specializing in Generative AI and Full-Stack Software Development.",
    url: "https://gopisardhana.dev",
    siteName: "Gopi Sardhana Portfolio",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gopi Sardhana | AI & Software Engineer",
    creator: "@gopisardhana",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                document.documentElement.classList.add('dark')
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${sora.variable} ${firaCode.variable} font-sans antialiased bg-[#0B0F19] text-[#F8FAFC]`}>
        {children}
      </body>
    </html>
  );
}

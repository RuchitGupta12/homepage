import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { LanguageProvider } from "@/contexts/LanguageContext"
import { SkipLink } from "@/components/ui/SkipLink"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "सूर्यपुरा ग्राम विकास पोर्टल | Suryapura Gram Vikas Portal",
  description:
    "Empowering Suryapura Through Development & Digital Identity. Education, Agriculture, Roads, Panchayat and Digital Transformation working together for a better future.",
  keywords: [
    "Suryapura",
    "Gram Vikas",
    "Rural Development",
    "Panchayat",
    "Digital Village",
    "Uttar Pradesh",
  ],
  openGraph: {
    title: "सूर्यपुरा ग्राम विकास पोर्टल",
    description:
      "Empowering Suryapura Through Development & Digital Identity.",
    type: "website",
    locale: "hi_IN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="hi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" cz-shortcut-listen="false">
        <LanguageProvider>
          <SkipLink />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

import "./globals.css";
import { Toaster } from "sonner";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import localFont from "next/font/local";
import { ConfigProvider } from "antd";
import { mainTheme } from "@/theme";
import NextTopLoader from "nextjs-toploader";

const adineuePRO = localFont({
  src: "./font/adineuePRO.ttf",
  variable: "--adineuePRO",
});

export const metadata = {
  title: "Bruz",
  template: "%s - Bruz",
  description: "Safe, Reliable, and Ethical Transportation at Your Fingertips.",
  keywords: ["Bruz"],
  openGraph: {
    title: "Bruz",
    description:
      "Safe, Reliable, and Ethical Transportation at Your Fingertips.",
    images: [
      {
        url: "./opengraph-image.png",
        width: 1920,
        height: 1080,
      },
    ],
    url: "https://bruz-marketing.vercel.app/",
    type: "website",
    siteName: "Bruz",
  },

  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  twitter: {
    card: "summary_large_image",
    title: "Bruz",
    description:
      "Safe, Reliable, and Ethical Transportation at Your Fingertips.",
    images: ["./opengraph-image.png"],
    creator: "@Bruz",
  },

  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  metadataBase: new URL("https://bruz-marketing.vercel.app/"),
};

// ${skia.variable}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${adineuePRO.variable} font-adineuePRO`}>
        <NextTopLoader
          color="#FFB31F"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={true}
          easing="ease-in-out"
          speed={200}
          shadow="0 0 10px #FFB31F,0 0 5px #FFB31F"
          template='<div class="bar" role="bar"><div class="peg"></div></div> 
  <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
          zIndex={1600}
          showAtBottom={false}
        />
        <Toaster position="top-center" richColors />
        <AntdRegistry>
          <ConfigProvider theme={mainTheme}>{children}</ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}

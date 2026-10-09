import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Raleway, Geist } from "next/font/google";
import "./globals.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import UserSidebar from "./components/layout/UserSidebar";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: "--font-geist-sans" });
const raleway = Raleway({ subsets: ['latin'], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL('https://temooin.vercel.app'),
  title: "Temooin",
  description: "Dibuat oleh kelompok Satu XI-RPL",
  openGraph: {
    url: 'https://temooin.vercel.app',
    title: 'Temoo.in',
    description: "Hello guys, itse temooIn, your canteen shopping buddy",
    images: [
      {
        url: 'https://res.cloudinary.com/dqrpbb4vc/image/upload/v1791554839/kantin/lbcmsuhiezzryxhulqkw.png', // Disarankan PNG/JPG
        width: 800,
        height: 800,
        alt: "Preview Temooin"
      }
    ]
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", plusJakarta.variable, raleway.variable, "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col --font-geist-sans">
        <TooltipProvider>
          <SidebarProvider defaultOpen={false}>
            <UserSidebar />
            <main className="flex-1 flex flex-col">
              <div className=" group">
                <SidebarTrigger className={'m-4 rounded shadow z-20'} />
                <span className=" relative transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10">Tabs</span>
              </div>
              {children}
            </main>
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
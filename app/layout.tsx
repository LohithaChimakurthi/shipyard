import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
const dmSans=DM_Sans({subsets:["latin"],variable:"--font-body",display:"swap"});
const manrope=Manrope({subsets:["latin"],variable:"--font-display",display:"swap"});
export const metadata:Metadata={title:{default:"ShipYard — Everyday essentials, well made",template:"%s | ShipYard"},description:"Explore useful gear for life on the move."};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}><body>{children}</body></html>;
}

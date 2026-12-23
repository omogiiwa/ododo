import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./brand-overrides.css";
export const metadata: Metadata = {
 metadataBase:new URL("https://ododo.ng"),
 title:{default:"Ododo — One name, many blooms",template:"%s — Ododo"},
 description:"A growing world of expressive fashion. Discover the first Ododo collection.",
 applicationName:"Ododo",
 openGraph:{title:"Ododo — One name, many blooms",description:"A growing world of expressive fashion.",url:"https://ododo.ng",siteName:"Ododo",locale:"en_NG",type:"website"},
 icons:{icon:"/brand/ododo-monogram.svg"}
};
export const viewport:Viewport={themeColor:"#F3EFE8",colorScheme:"light"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
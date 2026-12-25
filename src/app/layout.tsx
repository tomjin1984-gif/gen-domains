import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Gen.domains | Domain Intelligence",description:"A new era of domain intelligence. Discover opportunities, understand value, and invest with intelligence."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

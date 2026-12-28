import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata = {
  title: "Evan Alifian | Portfolio",
  description: "Welcome to my portfolio playground.",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' className={`${instrument.variable} dark scroll-smooth`}>
      <body>
        <div className='**:focus-visible:outline-2 **:focus-visible:outline-offset-2 **:focus-visible:outline-accent flex min-h-screen flex-col'>
          {children}
        </div>
      </body>
    </html>
  );
}

import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import BgHero from "@/assets/bg-hero.svg";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  title: "NFTBoost | Explore um Universo Digital de Colecionaveis Unicos!",
  description: "Projeto criado para o codeboost",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
        <div
          className="bg-no-repeat bg-top"
          style={{ backgroundImage: `url(${BgHero.src})` }}
        >
          <Header/>
          {children}
        </div>
        <Footer/>
      </body>
    </html>
  );
}

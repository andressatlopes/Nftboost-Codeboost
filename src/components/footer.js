import Image from "next/image";
import { ContainerGrid } from "./container";
import Logo from '@/assets/logo.svg';
import BgHero from "@/assets/bg-hero.svg";

const footerNav = [
    {
        titleMenu: 'NFT Boost®',
        items: ['Download', 'NFTs', 'Rank', 'FAQ']
    },
    {
        titleMenu: 'Links importantes',
        items: ['About us', 'Questions', 'Press', 'Contact us', 'Legal']
    }
]

export function Footer() {
    return (
        <footer
            className="relative overflow-hidden py-10 laptop:pt-32 laptop:pb-14 font-inter"
        >
            <div
                className="pointer-events-none absolute inset-0 -z-10 hidden bg-no-repeat bg-bottom transform rotate-180 laptop:block"
                style={{ backgroundImage: `url(${BgHero.src})` }}
            />
            <ContainerGrid className='flex flex-col laptop:flex-row justify-between gap-10'>
                <div className="text-left max-w-full laptop:max-w-left-cont-footer">
                    <Image
                        src={Logo}
                        alt='Logo NFTBoost'
                    />
                    <p className="mt-4 mb-6 text-lg text-white/70">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
                    <button className="w-full tablet:w-auto bg-blue-primary py-4 px-7 rounded-full font-medium
                        hover:bg-blue-900 transition-all ease-linear font-inter
                    ">Conectar carteira</button>
                </div>
                <div className="gap-10 laptop:gap-20 flex flex-col laptop:flex-row">
                    {
                        footerNav.map(({ titleMenu, items }) => (
                            <div key={`Menu-${titleMenu}`}>
                                <strong className="block text-xl mb-4">{titleMenu}</strong>
                                <ul className="space-y-4">
                                    {
                                        items.map((item, index) => (
                                            <li key={index}>
                                                <a href="#" className="text-lg text-white/70">{item}</a>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        )) 
                    }
                </div>
            </ContainerGrid>
        </footer>
    )
}

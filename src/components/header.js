import { ContainerGrid } from "./container";
import Logo from '@/assets/logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import IconHamburger from '@/assets/icon-hamburger.svg';

const itemsNav = [
    'Download',
    'NFTs',
    'Rank',
    'FAQ'
]

export function Header() {
    return (
        // absolute
        <header className="py-6 laptop:py-5">  
            <ContainerGrid className='flex items-center justify-between'>
                <Image
                    src={Logo}
                    alt='LogoNFTBoost'
                    className="max-w-logo-size-mb"
                />
                <div className="hidden laptop:flex flex-1 max-w-nav-header items-center justify-between">
                    <nav className="flex gap-12">
                        {
                            itemsNav.map((item, index) => (
                                <Link href='#' key={index} className="font-medium font-inter hover:text-blue-primary
                                transition-colors ease-linear"
                                >{item}</Link>
                            ))
                        }
                    </nav>
                    <button className="bg-blue-primary py-4 px-7 rounded-full font-medium
                        hover:bg-blue-900 transition-all ease-linear font-inter
                    ">Conectar carteira</button>
                </div>
                <button className="w-12 h-12 flex items-center justify-center rounded-lg
                border border-white/10 bg-white/5 laptop:hidden">
                    <Image
                        src={IconHamburger}
                        alt='Icon Hamburger'
                    />
                </button>
            </ContainerGrid>
        </header>
    )
}

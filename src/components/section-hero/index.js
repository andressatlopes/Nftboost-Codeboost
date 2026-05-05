import { ContainerGrid } from "../container";
import Image from 'next/image';
import IconBoost from '@/assets/icon-nftboost.svg';
import SmallNFT01 from '@/assets/nft-small-01.png';
import SmallNFT02 from '@/assets/nft-small-02.png';
import GooglePlay from '@/assets/google.svg';
import AppleStore from '@/assets/apple.svg';
import { CardsHero } from "./cards";

export function SectionHero() {
    return (
        <section className="overflow-hidden pt-36">
            <ContainerGrid className='flex flex-col items-center'>
                <h3 className="flex items-center gap-2 text-sm tablet:text-base mb-3 font-inter
                desktop:text-xl">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
                        <Image src={IconBoost} alt='Icon NFTBoost' className="h-6 w-6" />
                    </div>
                    <span>Adentre um reino de possibilidades infinitas </span>
                </h3>
                <h1 className='text-5xl/normal text-center font-poppins mb-4
                desktop:text-7xl/normal'>Explore um Universo   
                    <div className="inline-block align-middle mx-2 p-1 rounded-full bg-white/5
                    border border-white/5 w-24 desktop:w-32">
                        <Image
                            src={SmallNFT01}
                            alt='Small NFT 01'
                            className="w-11 desktop:w-auto"
                        />
                    </div>
                    Digital de    
                    <Image
                        src={SmallNFT02}
                        alt='Small NFT 02'
                        className="inline-block w-16 mx-2 desktop:w-auto"
                    />
                    Colecionáveis Únicos!
                </h1>
                <p className="w-full text-center text-sm tablet:text-base mb-6 font-inter
                desktop:text-xl desktop:max-w-content-desc-hero desktop:mb-9">Adentre um reino de possibilidades infinitas e mergulhe nas coleções
                    de NFT, onde a arte, a cultura e a inovação se unem para criar experiências 
                    verdadeiramente exclusivas.
                </p>
                <div className="flex flex-col items-center gap-4 tablet:flex-row">
                    <Image
                        src={GooglePlay}
                        alt='Google Play'
                    />
                    <Image
                        src={AppleStore}
                        alt='Apple Store'
                    />
                </div>

                <CardsHero />

                <div className="w-full border-t border-white/5 mt-10 desktop:mt-36">

                </div>
            </ContainerGrid>
        </section>
    )
}

import CardsLeft from '@/assets/card-image-left.png';
import CardsRight from '@/assets/card-image-right.png';
import Image from 'next/image';

export function CardsHero() {
    return(
        <div className='relative w-area-cards-mobile desktop:w-full h-area-cards mt-12
         desktop:h-area-cards-desk desktop:mt-20'>
            <Image
                src={CardsLeft}
                alt='Cards Left'
                className='absolute top-0 left-8 w-1/2 z-10 desktop:w-auto desktop:left-0'
            />
            <Image
                src={CardsRight}
                alt='Cards Right'
                className='absolute top-0 right-8 w-1/2 desktop:w-auto desktop:right-0'
            />
        </div>
    )
}
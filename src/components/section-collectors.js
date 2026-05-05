import { CardCollectors } from "./card-collectors";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
import ImageNft08 from '@/assets/nfts/nft-08.jpg';
import ImageNft11 from '@/assets/nfts/nft-11.jpg';
import ImageNft12 from '@/assets/nfts/nft-12.jpg';
import ImageNft09 from '@/assets/nfts/nft-09.jpg';
import ImageNft04 from '@/assets/nfts/nft-04.jpg';
import ImageNft02 from '@/assets/nfts/nft-02.jpg';
import ImageNft06 from '@/assets/nfts/nft-06.jpg';

const collectors = [
    {
        image: ImageNft08,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft11,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft12,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft09,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft04,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft02,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft06,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    },
    {
        image: ImageNft06,
        name: 'Lorem Ipsum',
        percent: '+20%',
        value_btc: '0.721',
    }
]

export function SectionCollectors() {
    return(
        <section className="py-10 desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    subtitle='Colecionadores em Foco'
                    title='Principais colecionadores'
                />
                <div className='grid grid-cols-1 tablet:grid-cols-2 gap-x-4 desktop:gap-x-8 gap-y-4'>
                    {
                        collectors.map(({image, name, value_btc, percent}, index) => (
                            <CardCollectors
                                key={index}
                                position={index + 1}
                                image={image}
                                name={name} 
                                value_btc={value_btc}
                                percent={percent}
                            />
                        ))
                    }
                   
                </div>
            </ContainerGrid>
        </section>
    )
}
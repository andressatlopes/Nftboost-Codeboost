import { SectionHero } from "@/components/section-hero";
import { SectionCarrousel } from "@/components/section-carrousel";
import ImageNft01 from '@/assets/nfts/nft-01.jpg';
import ImageNft02 from '@/assets/nfts/nft-02.jpg';
import ImageNft03 from '@/assets/nfts/nft-03.jpg';
import ImageNft04 from '@/assets/nfts/nft-04.jpg';
import ImageNft05 from '@/assets/nfts/nft-05.jpg';
import ImageNft06 from '@/assets/nfts/nft-06.jpg';
import ImageNft07 from '@/assets/nfts/nft-07.jpg';
import ImageNft08 from '@/assets/nfts/nft-08.jpg';
import ImageNft09 from '@/assets/nfts/nft-09.jpg';
import ImageNft10 from '@/assets/nfts/nft-10.jpg';
import ImageNft11 from '@/assets/nfts/nft-11.jpg';
import ImageNft12 from '@/assets/nfts/nft-12.jpg';
import { SectionCollectors } from "@/components/section-collectors";
import { SectionBanner } from "@/components/section-banner";
import { SectionQuestions } from "@/components/section-questions";

const featureCollections = [
  {
    thumbnail: ImageNft01,
    name: 'Cat #221',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft02,
    name: 'Snike #2331',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft03,
    name: 'Skull Hatter #2311',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft04,
    name: 'Nox #2611',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft02,
    name: 'Snike #2331',
    value: '0.0721',
    value_brl: '602,02',
  },
]

const featureMonthCollections = [
  {
    thumbnail: ImageNft05,
    name: 'Crazy Monkey #131',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft06,
    name: 'Alien Shooter #2211',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft07,
    name: 'Yordlee #1221',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft08,
    name: 'Dragon Cannon #4401',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft06,
    name: 'Alien Shooter #2211',
    value: '0.0721',
    value_brl: '602,02',
  },
]

const featureTrendingCollections = [
  {
    thumbnail: ImageNft09,
    name: 'Borex #171',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft10,
    name: 'Durtre #2391',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft11,
    name: 'Hatter #321',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft12,
    name: 'Sailor Skull #4431',
    value: '0.0721',
    value_brl: '602,02',
  },
  {
    thumbnail: ImageNft10,
    name: 'Durtre #2391',
    value: '0.0721',
    value_brl: '602,02',
  },
]

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionCarrousel
        subtitle='Destaque em Coleções'
        title='Coleções notáveis'
        data={featureCollections}
      />
      <hr className="border-t border-white/5 max-w-grid mx-auto" />
      <SectionCarrousel
        subtitle='Seleção Mensal'
        title='Destaque do Mês'
        data={featureMonthCollections}
      />
      <hr className="border-t border-white/5 max-w-grid mx-auto" />

      <SectionCollectors/>

      <hr className="border-t border-white/5 max-w-grid mx-auto" />

      <SectionCarrousel
        subtitle='Em Tendência'
        title='Tendências'
        data={featureTrendingCollections}
      />

      <SectionBanner/>

      <SectionQuestions/>
    </>
  );
}

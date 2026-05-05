import Image from 'next/image';
import IconCheck from '@/assets/icon-check.svg';
import ImgNFT from '@/assets/nfts/nft-01.jpg';
import IconETH from '@/assets/nfts/icon-eth.svg';

export function CardCollectors({ position, image, name, value_btc, percent}) {
    return (
        <div className='w-full max-w-card-collector rounded-full border border-white/5 bg-white[0.01] px-6 py-4 flex items-center justify-between'>
            <div className='flex items-center gap-4 desktop:gap-6'>
                <strong className='font-semibold'>{position}</strong>
                <div className='flex items-center gap-4'>
                    <div className='relative w-10 h-10'>
                        <div className='w-full h-full rounded-full overflow-hidden flex items-center justify-center border-2 border-white/5'>
                            <Image
                                src={image}
                                alt='Image NFT'
                                className='w-full h-full object-cover'
                            />
                        </div>
                        <Image
                            src={IconCheck}
                            alt='Icon Check'
                            className='absolute -bottom-1 -right-1'
                        />
                    </div>
                    <div className='space-y-1'>
                        <h4>{ name }</h4>
                        <p className='flex flex-col desktop:flex-row items-start desktop:items-center gap-1 text-sm text-white/70'>
                            Preço mínimo
                            <span className='flex items-center gap-1 text-sm font-semibold'><Image src={IconETH} alt='Icon ETH' /> {value_btc} BTC</span>
                        </p>
                    </div>
                </div>
            </div>
            <div className='space-y-1 text-right'>
                <strong className='text-green-primary font-bold'>{percent}</strong>
                <span className='flex items-center gap-1 text-sm font-semibold text-white'><Image src={IconETH} alt='Icon ETH' /> {value_btc} BTC</span>
            </div>
        </div>
    );
}

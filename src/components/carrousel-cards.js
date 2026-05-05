'use client';
import { Swiper, SwiperSlide } from "swiper/react";
import ImageNft01 from '@/assets/nfts/nft-01.jpg';
import { Navigation } from 'swiper/modules';
import { CardNFT } from "./card-nft";
import ArrowSlide from '@/assets/arrow-slide.svg';
import 'swiper/css';
import Image from "next/image";
import { useRef } from "react";

export function CarrouselCards({data}) {
    const swiperRef = useRef();
    const safeData = Array.isArray(data) ? data.filter((item) => item?.thumbnail) : [];
    return (
        <div className="w-full relative">
            <button className="w-12 h-12 bg-blue-primary hover:bg-gray-hover-btn-slide rounded-full 
            hidden desktop:flex items-center justify-center rotate-180 absolute -left-6 z-10 top-1/2 -mt-6 transition-all
            ease-linear border border-white/5" 
                onClick={() => { 
                    swiperRef.current?.slidePrev()
                }}
            >
                <Image
                    src={ArrowSlide}
                    alt="Arrow Previous" 
                />
            </button>
            <Swiper slidesPerView={4}
                spaceBetween={32}
                speed={800}
                loop={true}
                modules={[Navigation]}
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }} 
                breakpoints={{
                    320: { slidesPerView: 1.3, spaceBetween: 24 },
                    640: { slidesPerView: 2.5 },
                    1024: { slidesPerView: 3.3 },
                    1250: { slidesPerView: 4, spaceBetween: 32 }
                }}
                className="!px-3"
            >
                {
                    safeData.map(({thumbnail, name, value, value_brl}, index) => (
                        <SwiperSlide key={index}>
                            <CardNFT
                                thumbnail={thumbnail}
                                name={name}
                                value={value}
                                value_brl={value_brl}
                            />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <button className="w-12 h-12 bg-blue-primary hover:bg-gray-hover-btn-slide rounded-full hidden desktop:flex
            items-center justify-center absolute -right-6 z-10 top-1/2 -mt-6 transition-all
            ease-linear border border-white/5" 
                onClick={() => { 
                    swiperRef.current?.slideNext()
                }}
            >
                <Image
                    src={ArrowSlide}
                    alt="Arrow Previous" 
                />
            </button>
        </div>
    )
}

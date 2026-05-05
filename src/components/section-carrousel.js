'use client';

import dynamic from "next/dynamic";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";

const CarrouselCards = dynamic(
    () => import("./carrousel-cards").then((mod) => mod.CarrouselCards),
    { ssr: false }
);

export function SectionCarrousel({subtitle, title, data}) {
    return (
        <section className="py-10 desktop:py-28">
            <ContainerGrid className="px-0 desktop:px-3">
                <TitleSection
                    subtitle={subtitle}
                    title={title}
                />
                <CarrouselCards 
                    data={data}
                />
            </ContainerGrid>
        </section>
    )
}

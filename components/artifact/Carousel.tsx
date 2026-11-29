"use client";

import Image from "next/image";
import { Carousel } from "antd";

export default function ArtifactCarousel({
    images,
}: {
    images: string[];
}) {
    return (
        <div className="flex flex-col items-center justify-center py-2">
            <div className="mx-auto w-full max-w-4xl">
                <div className="h-[250px] sm:h-[350px] md:h-[450px]">
                    <Carousel
                        arrows
                        infinite={false}
                        className="h-full"
                    >
                        {images.map((image, index) => (
                            <div key={index} className="h-[250px] sm:h-[350px] md:h-[450px]">
                                <div className="relative h-full w-full">
                                    <Image
                                        src={image}
                                        alt={`Hiện vật ${index + 1}`}
                                        fill
                                        priority={index === 0}
                                        sizes="(max-width: 768px) 100vw, 896px"
                                        className=""
                                    />
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>
            </div>
        </div>
    );
}
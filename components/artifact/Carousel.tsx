"use client";

import Image from "next/image";
import { Carousel } from "antd";

export default function ArtifactCarousel({
    images,
}: any) {
    console.log("images", images)
    return (
        <div className="flex flex-col items-center justify-center py-2">
            <div className="w-full max-w-4xl mx-auto">
                <Carousel arrows infinite={false}>
                    {images.map((image: any, index: any) => (
                        <div key={index} className="w-full">
                            <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px]">
                                <Image
                                    src={image}
                                    alt={`Hiện vật ${index + 1}`}
                                    fill
                                    sizes="100vw"
                                    className=""
                                />
                            </div>
                        </div>
                    ))}
                </Carousel>
            </div>
        </div >
    );
}
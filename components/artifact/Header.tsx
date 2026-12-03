"use client";

import  ShareButton  from "../../components/artifact/sharebutton"
import Image from "next/image";

export default function Header() {

    return (
        <div className="flex items-center justify-between text-[#805818] px-2 py-4 animate-fade-in-up">
            {/* Logo + tên */}
            <div className="flex items-center">
                <Image
                    width={50}
                    height={50}
                    src="/images/favicon_io/apple-touch-icon.png"
                    alt="Logo"
                />

                <div className="ml-4">
                    <h3 className="text-2xl font-bold tracking-wide text-amber-600">
                        Sư đoàn 330
                    </h3>

                    <p className="text-xs tracking-[0.25em] text-gray-400">
                        Tra cứu hiện vật
                    </p>
                </div>
            </div>

            {/* Share */}
            <div>
                <ShareButton />
            </div>
        </div>
    );
}

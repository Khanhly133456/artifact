
"use client";

import React, { useRef, useState } from "react";
import RelatedArtifactCard, {
    type RelatedArtifactItem,
} from "./RelatedArtifactCard";

import artifacts from "@/data/artifacts.json";

const PAGE_SIZE = 3;

interface Props {
    currentSlug: string;
}

export default function RelatedArtifacts({ currentSlug }: Props) {
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const containerRef = useRef<HTMLDivElement>(null);
    const visibleCountRef = useRef(PAGE_SIZE);

    // Lọc bỏ hiện vật đang xem
    const filteredArtifacts = artifacts.filter(
        (item) => item.slug !== currentSlug
    );

    // Chuyển JSON sang RelatedArtifactItem
    const items: RelatedArtifactItem[] = filteredArtifacts.map(
        (item) => ({
            id: String(item.id),
            title: item.title,
            code: item.code,
            imageUrl: item.img[0] ?? "",
            href: `/tra-cuu-hien-vat/${item.slug}`,
        })
    );

    // Chỉ hiển thị số lượng hiện vật cần thiết
    const visibleItems = items.slice(0, visibleCount);

    const hasMore = visibleCount < items.length;

    // Cuộn ngang để tải thêm
    const handleScroll = () => {
        const container = containerRef.current;

        if (!container || !hasMore) return;

        const { scrollLeft, scrollWidth, clientWidth } = container;

        const isNearEnd =
            scrollLeft + clientWidth >= scrollWidth - 100;

        if (isNearEnd) {
            const nextCount = Math.min(
                visibleCountRef.current + PAGE_SIZE,
                items.length
            );

            visibleCountRef.current = nextCount;
            setVisibleCount(nextCount);
        }
    };

    return (
        <div className="w-full m-4">
            <h1 className="text-2xl font-bold">
                Hiện vật liên quan
            </h1>

            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="flex gap-4 overflow-x-auto scroll-smooth pb-4 mt-2"
            >
                {visibleItems.map((item) => (
                    <div
                        key={item.id}
                        className="flex-none w-[180px]"
                    >
                        <RelatedArtifactCard artifact={item} />
                    </div>
                ))}

                {!hasMore && items.length > 0 && (
                    <div className="flex-none flex items-center justify-center px-4 text-sm text-gray-400">
                        Đã hết hiện vật
                    </div>
                )}

                {items.length === 0 && (
                    <p className="text-gray-500">
                        Chưa có hiện vật liên quan.
                    </p>
                )}
            </div>
        </div>
    );
}

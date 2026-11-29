import { Suspense } from "react";
import Tag from "@/components/artifact/Tag";
import ArtifactCarousel from "../../components/artifact/Carousel";
import { Tag as TagIcon, Clock } from "lucide-react";
import Detail from "@/components/artifact/Detail";
import RelatedArtifacts from "@/components/artifact/RelatedArtifacts";
import ArtifactWrapper from "@/components/artifact/ArtifactWrapper";
import artifacts from "@/data/artifacts.json";

type PageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return artifacts.map((artifact) => ({
        slug: artifact.slug,
    }));
}

type ArtifactContentProps = {
    artifact: (typeof artifacts)[number];
    slug: string;
};

function ArtifactContent({ artifact, slug }: ArtifactContentProps) {
    return (
        <>
            <ArtifactCarousel images={artifact.img ?? []} />

            <div className="m-2">
                <div className="border-l-4 border-amber-600 m-2">
                    <h3 className="text-amber-600 font-bold pl-2">
                        BỘ SƯU TẬP KHÁNG CHIẾN
                    </h3>
                </div>

                {artifact.title && (
                    <h1 className="text-4xl font-bold m-2 font-sans w-3/4">
                        {artifact.title}
                    </h1>
                )}

                <div className="flex items-center justify-between gap-2 mx-2 mt-4">
                    {artifact.code && (
                        <Tag
                            title={artifact.code}
                            icon={<TagIcon size={16} className="text-amber-600" />}
                        />
                    )}

                    <Tag
                        title="Hiện vật lịch sử"
                        icon={<Clock size={16} className="text-amber-600" />}
                    />
                </div>

                {artifact.summary && (
                    <div className="text-sm text-gray-600 m-2 leading-5 bg-blue-100 rounded-2xl p-2">
                        <i>{artifact.summary}</i>
                    </div>
                )}
            </div>

            <Detail items={artifact} />
            <RelatedArtifacts currentSlug={slug} />
        </>
    );
}

// Component xử lý params
async function ArtifactPageContent({ params }: PageProps) {
    const { slug } = await params;

    const artifact = artifacts.find(
        (item) => item.slug === slug
    );

    if (!artifact) {
        return <div>Không tìm thấy hiện vật</div>;
    }

    return (
        <ArtifactWrapper>
            <ArtifactContent
                artifact={artifact}
                slug={slug}
            />
        </ArtifactWrapper>
    );
}

export default function Artifact({ params }: PageProps) {
    return (
        <Suspense
            fallback={
                <></>
                // <div className="min-h-screen flex items-center justify-center">
                //     Đang tải...
                // </div>
            }
        >
            <ArtifactPageContent params={params} />
        </Suspense>
    );
}
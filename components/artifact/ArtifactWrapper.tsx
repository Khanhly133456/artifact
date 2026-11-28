"use client";

import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";

export default function ArtifactWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3">
                <LoaderCircle
                    size={40}
                    className="animate-spin text-amber-600"
                />
                <p className="text-gray-500 text-sm">
                    Đang tải thông tin hiện vật...
                </p>
            </div>
        );
    }

    return <>{children}</>;
}
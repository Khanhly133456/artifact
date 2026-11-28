import { Tag as TagIcon } from "lucide-react";

type TagProps = {
    title: string;
    icon?: React.ReactNode;
};

export default function Tag({ title, icon }: TagProps) {
    return (
        <div className="flex items-center gap-2 text-[#805818] px-3 py-2 border border-amber-300 bg-amber-100 rounded-full w-fit">
            <div>
                {icon || <TagIcon size={16} className="text-amber-600" />}
            </div>

            <h1 className="font-bold text-amber-600 text-sm">
                {title}
            </h1>
        </div>
    );
}
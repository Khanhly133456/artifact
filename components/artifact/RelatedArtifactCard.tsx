import React from 'react';
import Link from 'next/link';

export interface RelatedArtifactItem {
  id: string;
  title: string;
  code: string;
  imageUrl: string;
  href: string; // Thay onClick bằng href
  imageAlt?: string;
}

export interface RelatedArtifactCardProps {
  artifact: RelatedArtifactItem;
}

const RelatedArtifactCard: React.FC<RelatedArtifactCardProps> = ({ artifact }) => {
  const { title, code, imageUrl, href, imageAlt } = artifact;

  return (
    <Link
      href={href}
      className="h-65 group flex flex-col text-left bg-[#FCF9F4] border border-[#E6DEC8] rounded-xl overflow-hidden shadow-xs hover:border-[#C8B79F] hover:shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6A3E]"
    >
      <div className="w-full aspect-square bg-[#FCF9F4] p-2 overflow-hidden">
        <img
          src={imageUrl}
          alt={imageAlt || title}
          className="w-full rounded-2xl h-full object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-200"
        />
      </div>

      <div className="flex flex-col items-start gap-1.5 p-2.5 flex-1 justify-between">
        <h3 className="text-[15px] font-bold text-[#1E1A18] leading-snug line-clamp-2">
          {title}
        </h3>

        <span className="inline-block px-2 py-0.5 text-[13px] font-semibold text-[#231F1E] bg-[#F5EBDC] border border-[#E5D7C1] rounded-md leading-tight">
          {code}
        </span>
      </div>
    </Link>
  );
};

export default RelatedArtifactCard;
"use client"
import React, { useState } from 'react';
import {
  BookOpen,
  Layers,
  Tag,
  type LucideIcon,
} from 'lucide-react';

export interface ArtifactDetailItem {
  id: string;
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
}

export interface ArtifactDetailsProps {
  title?: string;
  items?: any;
  className?: string;
}

const ArtifactDetails: React.FC<ArtifactDetailsProps> = ({
  title = 'Thông tin chi tiết',
  items,
  className = '',
}) => {
  const [select, setSelect] = useState<boolean>(false);
  return (
    <div
      className={`max-w-md m-4 bg-[#FCF9F4] border border-[#EFE8DC] rounded-xl p-6 shadow-sm font-sans ${className}`}
    >
      <h2 className="text-[22px] font-bold text-[#1E1A18] pb-3.5 border-b border-[#EFE8DC]">
        {title}
      </h2>

      <div className="flex flex-col">
        <div className="flex items-start py-3.5 border-b border-[#EFE8DC] last:border-b-0">
          {/* Vòng tròn chứa Icon */}
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#F5EBDC] text-[#5C4628] shrink-0 mr-3.5 mt-0.5">
            <BookOpen className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </div>

          {/* Cột Tiêu đề (Label) */}
          <div className="w-[125px] shrink-0 font-semibold text-[#231F1E] text-[15px] leading-snug pt-1">
            Tên hiện vật
          </div>
          {/* Cột Nội dung (Value) */}
          <div className="flex-1 text-[#3D3734] text-[15px] leading-snug pt-1">
            {items.title}
          </div>
        </div>
        {items.code &&
          <div className="flex items-start py-3.5 border-b border-[#EFE8DC] last:border-b-0">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#F5EBDC] text-[#5C4628] shrink-0 mr-3.5 mt-0.5">
              <Tag className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </div>

            <div className="w-[125px] shrink-0 font-semibold text-[#231F1E] text-[15px] leading-snug pt-1">
              Số hiệu
            </div>
            <div className="flex-1 text-[#3D3734] text-[15px] leading-snug pt-1">
              {items.code}
            </div>
          </div>}
        {items.information && (
          <>
            <div className="flex items-start py-3.5 border-b border-[#EFE8DC] last:border-b-0">
              {/* Vòng tròn chứa Icon */}
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#F5EBDC] text-[#5C4628] shrink-0 mr-3.5 mt-0.5">
                <Layers className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              </div>

              {/* Cột Tiêu đề (Label) */}

              <div className="w-[125px] shrink-0 font-semibold text-[#231F1E] text-[15px] leading-snug pt-1">
                Thông tin khác
              </div>
              <div>
                <div
                  className={`flex-1 text-[#3D3734] text-[15px] leading-snug pt-1 whitespace-pre-line ${select ? '' : 'line-clamp-4'
                    }`}
                >   
                  {items.information}
                </div>
                <button
                  onClick={() => setSelect(!select)}
                  className="text-[#007BFF] hover:text-[#0056b3]"
                >
                  {select ? 'Ẩn bớt' : 'Đọc tiếp'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ArtifactDetails;
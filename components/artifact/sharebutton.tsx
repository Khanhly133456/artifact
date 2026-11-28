"use client";

import { Share2 } from "lucide-react";

export default function ShareButton() {
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          text: "Xem nội dung này nhé!",
          url: "url",
        });
      } catch (error) {
        // Người dùng bấm Cancel thì cũng vào đây
        console.log("Share cancelled:", error);
      }
    } else {
      // Browser không hỗ trợ Share API
      await navigator.clipboard.writeText(url);
      alert("Đã copy link!");
    }
  };

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500"
    >
      <div className="flex">
        <Share2 width={20} height={20} />
        <span className="pl-2">Chia sẻ</span>
      </div>
    </button>
  );
}
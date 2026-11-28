"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export default function Story() {
    const [select, Setselect] = useState<boolean>(true)

    return (
        <div className="m-4">
            <h1 className="text-2xl font-bold">Câu chuyện hiện vật</h1>
            <span className={select ? "line-clamp-4" : ''}>
                • Trần Quang Nghiêm: Cựu chiến binh nhập ngũ năm 1965, từng bị bắt và giam giữ tại trại giam Phú Quốc từ tháng 3/1969. Dù chịu nhiều đòn tra tấn khắc nghiệt, ông vẫn giữ vững tinh thần đấu tranh, tham gia đào hầm vượt ngục và được trao trả vào tháng 2/1973 theo Hiệp định Paris. Đọc thêm bài viết trên Báo Dân trí.
                • Đỗ Xuân Cường: Chiến sĩ tham gia chiến dịch Mậu Thân 1968 tại Huế, bị thương nặng và từng bị đồng đội tưởng là đã hy sinh. Sau thời gian bị giam giữ tại nhà lao Phú Quốc và được trao trả năm 1973, ông tìm lại đồng đội cũ và trở về nơi mình từng được chôn cất. Xem chi tiết trên Báo Nhân Dân.
                • Chuyện ba người lính: Tiểu thuyết của nhà văn, cựu chiến binh Vũ Công Chiến xuất bản năm 2025, kể về hành trình từ ngày nhập ngũ đến giải phóng Sài Gòn qua nhân vật Tháo cùng đời sống và tình đồng độ.
            </span>
            <div className="mt-2">
                <button className="bg-yellow-400 text-amber-700 rounded-xl p-2" onClick={() => Setselect(!select)}>
                    {select ? (<p className="flex">Đọc tiếp <ChevronDown /></p>) : <p className="flex">Thu gọn <ChevronUp /></p>}
                </button>
            </div>
        </div>
    )
}

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#29251F] text-[#E8E0D3]">
            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Logo */}
                    <div>
                        <h2 className="text-xl font-bold tracking-wide text-[#D6B779]">
                            NHÀ TRUYỀN THỐNG SƯ ĐOÀN 330
                        </h2>
                        <p className="text-xs tracking-[0.25em] mt-1 text-gray-400">
                            KHÔNG GIAN LƯU GIỮ KÝ ỨC
                        </p>

                        <p className="text-sm text-gray-400 mt-5 leading-7">
                            Nơi lưu giữ, bảo tồn và giới thiệu những hiện vật, tư liệu quý giá, góp phần tái hiện chặng đường xây dựng, chiến đấu và trưởng thành của Sư đoàn.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-white mb-5">
                            Liên hệ
                        </h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex gap-3">
                                <span>📍</span>
                                <span>Phòng Chính Trị</span>
                            </li>
                            <li className="flex gap-3">
                                <span>✉</span>
                                <span></span>
                            </li>
                            <li className="flex gap-3">
                                <span>☎</span>
                                <span></span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-gray-500 text-center">
                        © 2026 Hệ thống tra cứu hiện vật.
                        Bảo lưu mọi quyền.
                    </p>

                    <p className="text-xs text-gray-500">
                        Lưu giữ quá khứ – Kết nối tương lai
                    </p>

                </div>
            </div>
        </footer>
    );
}

export type KeywordPair = {
    id: string
    category: string
    words: [string, string]
}

export const KEYWORDS: KeywordPair[] = [
    // ── Đồ ăn (food) ──
    { id: "food_1", category: "food", words: ["Bánh mì", "Burger"] },
    { id: "food_2", category: "food", words: ["Nước ép", "Sinh tố"] },
    { id: "food_3", category: "food", words: ["Bánh kem", "Bánh quy"] },
    { id: "food_4", category: "food", words: ["Cơm", "Phở"] },
    { id: "food_5", category: "food", words: ["Trứng ốp la", "Trứng luộc"] },
    { id: "food_6", category: "food", words: ["Bún bò", "Bún riêu"] },
    { id: "food_7", category: "food", words: ["Lẩu thái", "Lẩu hải sản"] },
    { id: "food_8", category: "food", words: ["Mì tôm", "Phở gói"] },
    { id: "food_9", category: "food", words: ["Kẹo dẻo", "Kẹo cao su"] },
    { id: "food_10", category: "food", words: ["Muối", "Đường"] },
    { id: "food_11", category: "food", words: ["Bánh chưng", "Bánh tét"] },

    // ── Văn phòng phẩm (stationery) ──
    { id: "stat_1", category: "stationery", words: ["Bút bi", "Bút chì"] },
    { id: "stat_2", category: "stationery", words: ["Máy tính bỏ túi", "Bàn tính"] },
    { id: "stat_3", category: "stationery", words: ["Gôm tẩy", "Bút xóa"] },
    { id: "stat_4", category: "stationery", words: ["Ghim bấm", "Kẹp giấy"] },
    { id: "stat_5", category: "stationery", words: ["Giấy A4", "Giấy note"] },
    { id: "stat_6", category: "stationery", words: ["Phấn", "Bút lông"] },
    { id: "stat_7", category: "stationery", words: ["Sổ tay", "Vở ghi"] },
    { id: "stat_8", category: "stationery", words: ["Bút dạ quang", "Bút lông màu"] },
    { id: "stat_9", category: "stationery", words: ["Băng keo", "Hồ dán"] },
    { id: "stat_10", category: "stationery", words: ["Bìa hồ sơ", "Cặp tài liệu"] },
    { id: "stat_11", category: "stationery", words: ["Dập ghim", "Máy đục lỗ"] },

    // ── Động vật (animal) ──
    { id: "animal_1", category: "animal", words: ["Mèo", "Chó"] },
    { id: "animal_2", category: "animal", words: ["Sư tử", "Hổ"] },
    { id: "animal_3", category: "animal", words: ["Cá heo", "Cá voi"] },
    { id: "animal_4", category: "animal", words: ["Đại bàng", "Chim ưng"] },
    { id: "animal_5", category: "animal", words: ["Vịt", "Thiên nga"] },
    { id: "animal_6", category: "animal", words: ["Khỉ", "Đười ươi"] },
    { id: "animal_7", category: "animal", words: ["Gà", "Vịt"] },
    { id: "animal_8", category: "animal", words: ["Muỗi", "Ruồi"] },
    { id: "animal_9", category: "animal", words: ["Kiến", "Mối"] },
    { id: "animal_11", category: "animal", words: ["Bò", "Trâu"] },
    { id: "animal_12", category: "animal", words: ["Ngựa", "Lừa"] },
    { id: "animal_13", category: "animal", words: ["Khỉ", "Đười ươi"] },
    { id: "animal_14", category: "animal", words: ["Trăn", "Rắn"] },

    // ── Thiên nhiên (nature) ──
    { id: "nature_1", category: "nature", words: ["Biển", "Hồ"] },
    { id: "nature_2", category: "nature", words: ["Mưa", "Tuyết"] },
    { id: "nature_3", category: "nature", words: ["Sông", "Suối"] },
    { id: "nature_4", category: "nature", words: ["Bình minh", "Hoàng hôn"] },
    { id: "nature_5", category: "nature", words: ["Bão", "Lốc xoáy"] },
    { id: "nature_6", category: "nature", words: ["Hang động", "Vực thẳm"] },
    { id: "nature_7", category: "nature", words: ["Đảo", "Bán đảo"] },
    { id: "nature_8", category: "nature", words: ["Núi lửa", "Động đất"] },
    { id: "nature_9", category: "nature", words: ["Trăng", "Sao"] },
    { id: "nature_10", category: "nature", words: ["Núi", "Đồi"] },
    { id: "nature_11", category: "nature", words: ["Cát", "Sỏi"] },

    // ── Phương tiện (transport) ──
    { id: "transport_1", category: "transport", words: ["Xe đạp", "Xe máy"] },
    { id: "transport_2", category: "transport", words: ["Máy bay", "Trực thăng"] },
    { id: "transport_3", category: "transport", words: ["Ô tô", "Xe buýt"] },
    { id: "transport_4", category: "transport", words: ["Tàu thủy", "Cano"] },
    { id: "transport_5", category: "transport", words: ["Xích lô", "Xe lôi"] },
    { id: "transport_6", category: "transport", words: ["Tàu điện ngầm", "Tàu cao tốc"] },
    { id: "transport_7", category: "transport", words: ["Cano", "Thuyền buồm"] },
    { id: "transport_8", category: "transport", words: ["Xe cứu thương", "Xe cứu hỏa"] },
    { id: "transport_9", category: "transport", words: ["Ván trượt", "Patin"] },
    { id: "transport_10", category: "transport", words: ["Tàu ngầm", "Tàu sân bay"] },

    // ── Giải trí (entertainment) ──
    { id: "entertainment_1", category: "entertainment", words: ["Truyện tranh", "Tiểu thuyết"] },
    { id: "entertainment_2", category: "entertainment", words: ["Guitar", "Ukulele"] },
    { id: "entertainment_3", category: "entertainment", words: ["Bóng đá", "Bóng rổ"] },
    { id: "entertainment_4", category: "entertainment", words: ["Billiard", "Bowling"] },
    { id: "entertainment_5", category: "entertainment", words: ["Pickleball", "Tennis"] },
    { id: "entertainment_6", category: "entertainment", words: ["Rạp phim", "Nhà hát"] },
    { id: "entertainment_7", category: "entertainment", words: ["Công viên nước", "Sở thú"] },
    { id: "entertainment_8", category: "entertainment", words: ["Nhảy múa", "Ca hát"] },
    { id: "entertainment_9", category: "entertainment", words: ["Ảo thuật", "Xiếc"] },
    { id: "entertainment_10", category: "entertainment", words: ["TikTok", "YouTube"] },

    // ── Công nghệ (tech) ──
    { id: "tech_1", category: "tech", words: ["Laptop", "Tablet"] },
    { id: "tech_2", category: "tech", words: ["Máy ảnh", "Máy quay"] },
    { id: "tech_3", category: "tech", words: ["Ti vi", "Máy chiếu"] },
    { id: "tech_4", category: "tech", words: ["Wifi", "Bluetooth"] },
    { id: "tech_5", category: "tech", words: ["Chuột máy tính", "Bàn phím"] },
    { id: "tech_6", category: "tech", words: ["USB", "Ổ cứng"] },
    { id: "tech_7", category: "tech", words: ["AI", "Robot"] },
    { id: "tech_8", category: "tech", words: ["Email", "Tin nhắn"] },
    { id: "tech_9", category: "tech", words: ["Camera", "Webcam"] },

    // ── Nghề nghiệp (job) ──
    { id: "job_1", category: "job", words: ["Bác sĩ", "Y tá"] },
    { id: "job_2", category: "job", words: ["Giáo viên", "Giảng viên"] },
    { id: "job_3", category: "job", words: ["Đầu bếp", "Phục vụ"] },
    { id: "job_4", category: "job", words: ["Công an", "Bộ đội"] },
    { id: "job_5", category: "job", words: ["Ca sĩ", "Diễn viên"] },
    { id: "job_6", category: "job", words: ["Họa sĩ", "Kiến trúc sư"] },
    { id: "job_7", category: "job", words: ["Luật sư", "Thẩm phán"] },
    { id: "job_8", category: "job", words: ["Phi công", "Tiếp viên"] },
    { id: "job_9", category: "job", words: ["Nông dân", "Ngư dân"] },
    { id: "job_10", category: "job", words: ["Kế toán", "Kiểm toán"] },

    // ── Gia dụng (household) ──
    { id: "house_1", category: "household", words: ["Tủ lạnh", "Tủ đông"] },
    { id: "house_2", category: "household", words: ["Lò vi sóng", "Lò nướng"] },
    { id: "house_3", category: "household", words: ["Quạt máy", "Máy lạnh"] },
    { id: "house_4", category: "household", words: ["Chổi", "Máy hút bụi"] },
    { id: "house_5", category: "household", words: ["Nệm", "Chiếu"] },
    { id: "house_6", category: "household", words: ["Bàn ủi", "Máy sấy tóc"] },
    { id: "house_7", category: "household", words: ["Đèn ngủ", "Đèn bàn"] },
    { id: "house_8", category: "household", words: ["Nồi cơm điện", "Nồi áp suất"] },
    { id: "house_9", category: "household", words: ["Máy giặt", "Máy sấy"] },
    { id: "house_10", category: "household", words: ["Bàn chải", "Kem đánh răng"] },

    // ── Cảm xúc (feelings) ──
    { id: "feel_1", category: "feelings", words: ["Hạnh phúc", "Vui vẻ"] },
    { id: "feel_2", category: "feelings", words: ["Buồn bã", "Thất vọng"] },
    { id: "feel_3", category: "feelings", words: ["Tức giận", "Phẫn nộ"] },
    { id: "feel_4", category: "feelings", words: ["Lo lắng", "Hồi hộp"] },
    { id: "feel_5", category: "feelings", words: ["Sợ hãi", "Hoảng hốt"] },
    { id: "feel_6", category: "feelings", words: ["Ngạc nhiên", "Bàng hoàng"] },
    { id: "feel_7", category: "feelings", words: ["Xấu hổ", "Ngại ngùng"] },
    { id: "feel_8", category: "feelings", words: ["Tự tin", "Kiêu ngạo"] },
    { id: "feel_9", category: "feelings", words: ["Ghen tị", "Đố kỵ"] },
    { id: "feel_10", category: "feelings", words: ["Cô đơn", "Trống trải"] },
]

export const CATEGORIES = [...new Set(KEYWORDS.map((k) => k.category))]

export const CATEGORY_LABELS: Record<string, string> = {
    food: "🍕 Đồ ăn",
    stationery: "🖇️ Văn phòng phẩm",
    animal: "🐾 Động vật",
    nature: "🌿 Thiên nhiên",
    transport: "🚗 Phương tiện",
    entertainment: "🎮 Giải trí",
    tech: "💻 Công nghệ",
    job: "👨‍⚕️ Nghề nghiệp",
    household: "🏠 Gia dụng",
    feelings: "😊 Cảm xúc",
}
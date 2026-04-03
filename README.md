# 🕵️ Ai Là Gián Điệp (Spy Card Game)

**Ai Là Gián Điệp** là một tựa boardgame trên nền tảng Web App dành cho nhóm bạn, giúp quản lý và tái hiện luật chơi "Ai Là Gián Điệp" đầy kịch tính với âm thanh sinh động, giao diện mượt mà. Hệ thống quản lý từ khoá (Keyword Engine) thông minh được tích hợp hoàn chỉnh để bạn không cần đến thẻ bài thủ công, giúp trải nghiệm giải trí cực kỳ tiện lợi và lôi cuốn.

## 🚀 Tính năng nổi bật
* **🎭 Luồng chơi minh bạch (Phase-based Engine):** Xử lý mượt mà toàn bộ các chu trình chơi từ *Cấu hình (Setup) -> Phát bài (Deal) -> Miêu tả từ khoá (Describe) -> Bình chọn (Vote) -> Phán Xử (End Game)*.
* **🎵 Âm thanh động (Dynamic Audio Manager):** Thay đổi nhạc nền linh hoạt tùy thuộc theo ngữ cảnh (lúc lên phòng, lúc chờ đợi và khi đếm ngược thời gian miêu tả). Hỗ trợ Mute/Unmute đồng bộ giữa mọi màn hình.
* **🎮 Quản lý từ khóa thông minh (Auto Keyword Engine):** Bộ cơ sở dữ liệu chất lượng cao phân chia theo nhiều chủ đề. Trò chơi sở hữu logic "Chống lặp từ" bằng cách ghi nhớ 100 từ khóa cuối cùng nhằm đảm bảo mọi ván chơi luôn là một trải nghiệm mới mẻ.
* **⏰ Tùy chỉnh linh hoạt:** Màn hình Setup cho phép thay đổi cấu trúc tỉ lệ Gián Điệp/Dân Làng, Tùy chỉnh Thời Khai mô tả, và cả tính năng "Ẩn vai trò" siêu bảo mật.
* **✨ Giao diện tối ưu cao cấp:** Thiết kế mang phong cách Modern Dark UI cực mượt khi di động với các biểu đồ trực quan, thanh cảnh báo hiệu năng, kết hợp animation từ thư viện Framer Motion. Thiết kế chống rò rỉ thông tin an toàn giữa các người chơi trong quá trình chuyển máy.

## 💻 Công nghệ sử dụng
* **Core Framework:** React, TypeScript, Vite.
* **Styling:** Tailwind CSS (Responsive ưu tiên thiết bị di động).
* **State Management:** Zustand (Lưu trữ lịch sử lượt và thông tin Data Game Store).
* **Animation:** Framer Motion.

## 📦 Cài đặt và Phát triển

1. **Clone repository:**
```bash
git clone <your-repo-address>
cd spy-card-game
```

2. **Cài đặt dependencies:**
```bash
npm install 
# Hoặc: yarn install / pnpm install
```

3. **Chạy server (Development):**
```bash
npm run dev
```

4. Truy cập game phát triển tại địa chỉ `http://localhost:5173` trên trình duyệt hoặc điện thoại.

## 🗂️ Cấu trúc dự án chính
```text
src/
├── components/   # Các UI Component dùng chung (Modals, Component Âm thanh...)
├── data/         # Cấu hình dữ liệu, phân loại chủ đề (Keywords Database)
├── hooks/        # Quản lý Logic tùy chỉnh của React (useTimer)
├── screens/      # Các màn hình tương ứng với từng giai đoạn trò chơi
├── store/        # State Server toàn quyền với Zustand Store
├── utils/        # Trí não điều hướng, Generator ngẫu nhiên từ vựng (Keyword Engine)
└── App.tsx       # Root điều phối State và Component Mounts
```

## 📜 Luật chơi tham khảo
* **Khởi điểm:** Nhóm người chơi (dân làng) sẽ nhận chung một từ khóa. Trong nhóm sẽ có một số ít người bị chỉ định vai trò là **Gián điệp** và nhận phải một từ khóa khác biệt (có sự móc nối, điểm tương đồng làm giả khái niệm che mắt người khác với từ của dân làng).
* **Miêu tả:** Theo vòng tròn lượt, từng người chỉ có tối đa một số giây nhất định để sử dụng 1 câu ngắn nhằm **Mô tả** (nhưng không lộ liễu) về từ khóa mình đang nắm để tìm kiếm đồng minh hoặc ra hiệu cho dân làng.
* **Bình Chọn:** Sau khi mô tả xong, sẽ đến phần thảo luận và bầu chọn. Người bị chỉ trích và biểu quyết nhiều nhất sẽ bị đào thải. Ở cuối mỗi phán quyết:
  * Nếu phần đông Dân làng loại bỏ thành công toàn bộ Gián điệp -> Nhóm **Dân Làng** thắng.
  * Nếu số lượng Gián điệp sống sót chênh lệch cân bằng hoặc ngang bằng dân làng -> **Gián Điệp** thắng.

---

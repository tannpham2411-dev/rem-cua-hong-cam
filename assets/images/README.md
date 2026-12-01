# Cấu trúc thư mục `assets/images/`

Thư mục được chia gọn theo từng nhóm sản phẩm để dễ tìm và thay ảnh (chỉ cần chép đè đúng tên file rồi nhấn `Ctrl + F5`):

```text
assets/images/
├── hero.jpg                     # Ảnh nền đầu trang (1920×1080)
├── og-thumbnail.jpg             # Ảnh xem trước khi gửi link Zalo/Facebook (1200×630)
├── phong-khach/                 # Rèm phòng khách (dùng biến PK trong script.js)
│   ├── rem-xam.webp             # Rèm xám
│   ├── rem-chong-nang-nau.webp  # Rèm chống nắng Nâu Cà Phê
│   ├── rem-cau-vong.jpg         # Rèm cầu vồng Hiện Đại
│   └── rem-xanh.webp            # Ảnh dự phòng của shop
├── phong-ngu/                   # Rèm phòng ngủ (dùng biến PN trong script.js)
│   ├── rem-linen-nau.webp       # Rèm Linen Phòng Ngủ
│   ├── rem-can-sang-xam-khoi.webp # Rèm Cản Sáng Xám Khói
│   ├── rem-voan-kem.webp        # Rèm Voan Thêu Nhẹ
│   └── (rem-2-lop-voan.webp, rem-2-lop-xanh.webp, rem-cua-so.webp – ảnh dự phòng)
└── ga-goi/                      # Chăn ga gối (dùng biến GA trong script.js)
    ├── chan-ga-cotton-satin.jpg
    ├── chan-ga-tencel-be.jpg
    ├── chan-ga-lua-nau-go.jpg
    ├── ga-*.jpg                 # 29 màu của Bộ ga gối màu trơn
    └── ga-hoa-cuc-xanh.webp     # Ảnh dự phòng của shop
```

- **Ảnh gốc chưa nén** đã được chuyển gọn sang `assets/anh-goc/` (cùng cấp với `assets/ảnh ga gối/`) để giữ `assets/images/` sạch sẽ.
- **Quy tắc đặt tên:** viết thường, không dấu, nối bằng dấu gạch ngang `-`, định dạng `.webp` hoặc `.jpg` (dung lượng ≤ 200 KB).

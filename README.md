# MeeplePedia

Wiki board game tiếng Việt: tra thông tin, đọc luật và tìm game phù hợp cho buổi chơi.
Đồ án môn IE104 – Internet và công nghệ web, chỉ dùng **HTML, CSS và JavaScript thuần** (không framework, không cần cài đặt).

**Xem trực tuyến:** [https://meeplepedia.github.io/](https://meeplepedia.github.io/) · **Mã nguồn:** [GitHub](https://github.com/Meeplepedia/meeplepedia.github.io)

## Chạy thử

Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong VS Code.

## Tính năng

- **Trang chủ:** ảnh nền đổi dần kèm thanh chọn 4 slide, tìm kiếm gợi ý trực tiếp không dấu, tủ game động, trạm chọn game 3 bước, bộ sưu tập Bento, tiêu điểm đọc luật 1 phút, dải xếp hạng cuộn ngang và mục lục 6 thể loại.
- **Khám phá:** lọc theo số người, thời gian, độ khó, thể loại; tìm kiếm gõ không dấu; sắp xếp; nút "Xem thêm". Bộ lọc lưu trên link.
- **Chi tiết game:** danh sách game bên trái, bảng thông số, 5 nút tròn (Giới thiệu, Độ khó, Luật chơi, Video, Tương tự), đổi game không tải lại trang, nền sáng/tối.
- **Giới thiệu:** câu chuyện, nguyên tắc viết luật, nhóm thực hiện, ghi nguồn.
- **Tủ game của tôi:** bấm "Lưu vào tủ game" ở trang chi tiết; game đã lưu hiện ở trang chủ và lọc riêng ở trang Khám phá (`games.html?saved=1`). Lưu bằng localStorage, không cần tài khoản.
- **Tìm bằng tên tiếng Việt:** gõ "mật danh", "cờ tỷ phú"… (có dấu hay không dấu) vẫn ra đúng game.

## Cấu trúc

```
.
├── index.html          trang chủ
├── games.html          khám phá: bộ lọc + tìm kiếm
├── game.html           chi tiết game (một khuôn cho mọi game,
│                       game.html?id=<id>)
├── about.html          giới thiệu + ghi nguồn
├── css/
│   ├── style.css       màu, chữ, header, footer, thẻ game dùng chung
│   ├── home.css        trang chủ
│   ├── pages.css       trang Khám phá, Giới thiệu
│   └── game.css        trang chi tiết
├── js/
│   ├── games.js        dữ liệu 300 game
│   ├── main.js         hàm dùng chung: định dạng số liệu,
│   │                   thẻ game, header, menu
│   ├── home.js         trang chủ
│   ├── explore.js      bộ lọc, tìm kiếm trang Khám phá
│   └── game.js         trang chi tiết
├── assets/
│   ├── meeple.svg      biểu tượng
│   └── images/<stt>/   ảnh từng game, 2 loại:
│       ├── <stt>.webp  ảnh bìa 600×800
│       └── <stt>b.webp ảnh nền 1600×1000
├── noi-dung/           nội dung game mỗi thành viên viết
├── rulebooks/          luật tóm tắt mỗi thành viên viết
└── docs/               file Excel danh sách game, slide báo cáo
```

`stt` là số thứ tự game trong `docs/boardgame.xlsx`; không đổi STT vì ảnh gắn theo STT.

## Nhóm thực hiện

| Thành viên | Phụ trách |
|---|---|
| Trần Lê Thiên Bảo | Trưởng nhóm · Tính năng |
| Huỳnh An Bình | Giao diện · Hình ảnh |
| Nguyễn Hồ Phúc Bảo | Tính năng · Giao diện · Luật chơi |
| Phạm Ngọc Yến Nhi | Hình ảnh · Luật chơi · Tính năng |

## Ghi nguồn

- Thông tin và số liệu (rating, độ khó, năm phát hành) tham khảo từ [BoardGameGeek](https://boardgamegeek.com/).
- Tên game, hình ảnh và sách luật gốc thuộc bản quyền của tác giả và nhà phát hành tương ứng.

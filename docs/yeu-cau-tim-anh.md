# Yêu cầu tìm ảnh – 144 game mới (STT 157–300)

Danh sách game nằm trong `docs/danh-sach-game-moi.xlsx`. Mỗi game cần **2 ảnh**: ảnh bìa và ảnh nền. Không cần tự resize hay đổi định dạng, script sẽ làm việc đó. Người tìm ảnh chỉ cần **chọn đúng ảnh, đủ lớn, rồi đặt đúng tên**.

## 1. Ảnh bìa (mặt trước hộp game)

| Yêu cầu | Chi tiết |
|---|---|
| Nội dung | **Mặt trước hộp game**, nhìn thẳng, thấy rõ tên game |
| Khung | Ảnh dọc hoặc vuông đều được, web tự cắt phần giữa về tỉ lệ 3:4 |
| Kích thước tối thiểu | **600 × 800 px** (càng lớn càng tốt) |
| Tên file | `STT.đuôi`, ví dụ `157.jpg`, `158.png` |

## 2. Ảnh nền (ảnh lớn phía sau tên game ở trang chi tiết)

| Yêu cầu | Chi tiết |
|---|---|
| Nội dung | **Ảnh bàn chơi đang bày game**, hoặc hộp game kèm các thành phần |
| Khung | **Ảnh ngang**, tỉ lệ khoảng 16:10 hoặc 16:9 |
| Kích thước tối thiểu | **1600 × 1000 px** |
| Bố cục | Chủ thể nằm **giữa hoặc lệch phải**, vì phía trái bị tên game che |
| Tên file | `STTb.đuôi`, ví dụ `157b.jpg` |

Không tìm được ảnh nền đẹp thì bỏ trống, web sẽ tạm dùng ảnh bìa.

## 3. Định dạng

- Nhận **JPG, PNG, WebP**. Không cần nén hay đổi đuôi.
- Ảnh gốc nặng cỡ nào cũng được, script sẽ nén về khoảng 50 KB (bìa) và 150 KB (nền).

## 4. Nguồn ảnh nên dùng

Theo thứ tự ưu tiên:
1. **Web chính thức của nhà phát hành** (trang sản phẩm, thư mục "press kit" hoặc "media").
2. **Trang bán hàng chính thức** của nhà phát hành.
3. **Google Hình ảnh**: chọn "Công cụ → Kích thước → Lớn", mở ảnh gốc rồi mới tải.
4. Với **game truyền thống** (Cờ tướng, Cờ vua, Cờ vây, Ô ăn quan, Bầu cua, Mạt chược…) không có hộp game: dùng **ảnh chụp bộ cờ hoặc bàn chơi thật** từ Wikimedia Commons, Unsplash hoặc Pexels (các trang này cho dùng miễn phí). Cả ảnh bìa và ảnh nền đều có thể là ảnh bộ cờ, chụp hai góc khác nhau.

## 5. Không dùng

- Ảnh có **watermark** hoặc logo của web khác đè lên.
- Ảnh **mờ, vỡ hạt**, hoặc ảnh nhỏ bị phóng to lên.
- **Sai phiên bản**: ví dụ "Ticket to Ride: Europe" thì không lấy hộp "Ticket to Ride" bản Mỹ; "Codenames: Duet" thì không lấy hộp Codenames thường.
- Ảnh **bản mở rộng** (expansion) thay cho game gốc.
- Ảnh chụp màn hình có chữ, nút bấm, khung trình duyệt.
- Ảnh do AI tạo ra.

## 6. Nộp ảnh

Ảnh gốc thường nặng 1–5 MB, **không push ảnh gốc lên GitHub** (repo sẽ phình to vĩnh viễn). Nộp qua Google Drive:

1. Tải ảnh vào **thư mục Google Drive chung** Bảo gửi trong nhóm. Để chung một chỗ, không cần chia thư mục con:
   ```
   157.jpg   157b.jpg   158.png   158b.webp   ...
   ```
2. Trong `docs/danh-sach-game-moi.xlsx` (hoặc bản Google Sheet Bảo chia sẻ), cột **Ảnh bìa / Ảnh nền** chọn `✓`, hoặc `Không tìm được`. Ghi tên mình vào cột **Người tìm ảnh**.
3. Nộp từng đợt cũng được, ví dụ mỗi 20–30 game, rồi nhắn Bảo.

Sau đó Bảo tải ảnh về thư mục `anh-moi/` trên máy (thư mục này không lên GitHub) và chạy script: tự cắt, resize, đổi sang WebP, xếp vào `assets/images/<STT>/` và thêm game vào web. Chỉ ảnh đã nén mới được push.

## 7. Kiểm tra nhanh trước khi nộp

- [ ] Tên file đúng STT (`157.jpg` là bìa, `157b.jpg` là nền).
- [ ] Bìa thấy rõ tên game, đúng phiên bản.
- [ ] Nền là ảnh ngang, đủ lớn, không có chữ hay logo lạ.
- [ ] Đã đánh dấu trong file Excel.

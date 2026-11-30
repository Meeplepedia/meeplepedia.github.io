# Giao việc giai đoạn cuối – MeeplePedia

Phần giao diện và tính năng đã gần xong. Việc còn lại chủ yếu là **nội dung**: hiện 146/154 game chưa có giới thiệu, chưa game nào hiện luật chơi hay video trên web. Mục tiêu của đợt này là khi bấm vào một game, người xem thấy được **giới thiệu, luật chơi và video hướng dẫn**.

## Hạn nộp (đề xuất)

| Mốc | Ngày | Việc |
|---|---|---|
| Đợt 1 | **Chủ nhật 06/12** | Giới thiệu, video, số liệu thiếu (file `noi-dung/` của mỗi người) |
| Đợt 2 | **Thứ tư 09/12** | Kiểm tra luật đầy đủ của 4 game được giao |
| Tổng kiểm tra | **Thứ sáu 11/12** | Cả nhóm mở web, kiểm tra phần game của mình, báo lỗi |

---

## Việc của từng người

Mỗi người đã có sẵn **một file nội dung riêng** trong thư mục `noi-dung/`, liệt kê đủ các game của mình và các ô cần điền. Chỉ sửa file của mình để push không bị xung đột.

### Huỳnh An Bình – `noi-dung/an-binh.md`
1. **Giới thiệu + video** cho STT 1–50 (đã có giới thiệu sẵn cho 5 game).
2. **Số liệu còn thiếu** của STT 1–50 và **17 game** thuộc STT 101–154 (Phần 2 trong file).
3. **2 game Việt: Lên Mâm, Kinh Lược** (Phần 3 trong file): ảnh bìa, ảnh nền và thông tin.
4. **Kiểm tra luật đầy đủ** của 4 game: Mèo Nổ (044), Mật Danh (046), Ma Sói (048), Love Letter (035).

### Nguyễn Hồ Phúc Bảo – `noi-dung/phuc-bao.md`
1. **Giới thiệu + video** cho STT 51–100.
2. **Số liệu còn thiếu** của STT 51–100 và **16 game** thuộc STT 101–154 (Phần 2 trong file).
3. **Kiểm tra luật đầy đủ** của 4 game: Coup (053), Sheriff of Nottingham (052), Century: Spice Road (057), Wingspan (085).

### Phạm Ngọc Yến Nhi – `noi-dung/yen-nhi.md`
1. **Giới thiệu + video** cho STT 101–154 (54 game, phần đông nhất nên không phải điền số liệu).
2. **Kiểm tra luật đầy đủ** của 4 game: Ticket to Ride (122), Carcassonne (123), Pandemic (125), King of Tokyo (142).

---

## Cách làm từng việc

### Giới thiệu (2–3 câu)
- Tự viết bằng lời của mình, không chép từ web khác hay dịch nguyên văn.
- Trả lời 3 ý: game về chủ đề gì, người chơi làm gì, điểm vui nhất là gì.
- Ví dụ (Catan): *Người chơi là những nhóm khai hoang trên một hòn đảo mới. Bạn thu gỗ, gạch, lúa, cừu và quặng để xây đường, làng và thành phố. Điểm hấp dẫn nhất là trao đổi tài nguyên: ai cũng cần người khác, nhưng không ai muốn đối thủ thắng.*
- Viết trên **một dòng**, ngay sau `Giới thiệu:`.

### Video
- Mỗi game **1 video hướng dẫn cách chơi**, ưu tiên tiếng Việt; không có thì dùng video tiếng Anh rõ ràng, dưới 20 phút.
- Dán **link YouTube** sau `Video:`. Link thường, `youtu.be` hay Shorts đều được, web sẽ tự lấy mã video.
- Không tìm được video phù hợp thì để trống, không sao.

### Số liệu thiếu
- Tra trên BoardGameGeek (trang của game) hoặc trên hộp game.
- **Độ khó** là số "Weight" trên BGG, ghi dạng `2.3`. **Tuổi** ghi số, ví dụ `10`. **Thời gian** ghi `30–60` hoặc `45`.

### Kiểm tra luật đầy đủ
1. Claude viết nháp luật đầy đủ cho 13 game, dựa trên sách luật PDF nhóm đã tìm, lưu ở `rulebooks/luat-day-du/`. Bảo báo trong nhóm khi có bản nháp.
2. Mở bản nháp của game mình và mở sách luật PDF bên cạnh, kiểm tra 7 mục: **thành phần, chuẩn bị, mục tiêu, một lượt chơi, kết thúc & tính điểm, lỗi luật hay gặp, mẹo cho người mới**.
3. Sửa trực tiếp chỗ sai hoặc khó hiểu, rồi điền tên mình vào dòng `Người kiểm tra:` ở cuối file.

> Bản nháp có thể sai chi tiết nhỏ. Người kiểm tra chịu trách nhiệm phần luật của game mình, vì khi báo cáo giáo viên có thể hỏi luật.

---

## Việc của Thiên Bảo và Claude

### Claude (làm cùng Thiên Bảo)
1. **Đưa luật tóm tắt lên web:** 30 game nhóm đã viết trong `rulebooks/` và 33 link sách luật (thêm nút "Xem sách luật gốc").
2. **Viết nháp luật đầy đủ** cho 13 game (12 game ở trên + Catan), lưu vào `rulebooks/luat-day-du/`.
3. **Viết script nhập nội dung:** đọc 3 file `noi-dung/` và đưa giới thiệu, video, số liệu vào `js/games.js`, đồng thời báo game nào còn thiếu hoặc link hỏng.
4. **Thêm 2 game Việt** vào web khi An Bình nộp ảnh và thông tin.
5. **Rà lỗi toàn web** (ảnh thiếu, link hỏng, chữ tràn) và cập nhật README, slide, kịch bản.

### Trần Lê Thiên Bảo
1. **Bật GitHub Pages** và gửi link web online cho cả nhóm.
2. **Kiểm tra luật đầy đủ của Catan.**
3. **Duyệt nội dung nhóm nộp**, chạy script nhập và push lên.
4. **Kiểm tra web** trên điện thoại và nhiều trình duyệt; chốt phần xem nhanh và hiệu ứng của bản cuối.
5. **Điều phối, nhắc hạn**, chuẩn bị báo cáo cuối kỳ.

---

## Quy trình Git

```powershell
git pull                      # luôn kéo bản mới nhất trước khi làm
# ... sửa file của mình trong noi-dung/ hoặc rulebooks/luat-day-du/ ...
git add noi-dung/ten-cua-ban.md
git commit -m "Nội dung STT x–y của <Tên>"
git push
```

- Chỉ sửa file của mình. Không sửa `js/games.js` hay các file code: nội dung sẽ được script đưa vào.
- Nộp từng phần cũng được, ví dụ xong 20 game thì push một lần.
- `git push` báo lỗi hoặc xung đột thì nhắn Bảo, đừng xóa file của người khác.

## Thế nào là xong

- [ ] Mọi game trong phần của mình có giới thiệu 2–3 câu.
- [ ] Mọi game có video (trừ game thật sự không tìm được).
- [ ] Không còn ô số liệu trống trong file của mình.
- [ ] 4 game luật đầy đủ đã kiểm tra và ký tên.
- [ ] Mở web, bấm vào từng game của mình thấy hiện đúng giới thiệu, video, luật.

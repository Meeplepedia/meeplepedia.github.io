# Kịch bản thuyết trình MeeplePedia – Báo cáo giữa kỳ

Đi kèm slide `docs/MeeplePedia-bao-cao-tien-do.pptx` (23 slide). Tổng thời gian khoảng **15 phút**, cộng 2 phút demo và phần hỏi đáp.

**Chia người nói (đề xuất, nhóm tự đổi):**

| Phần | Slide | Người nói | Thời gian |
|---|---|---|---|
| Mở đầu + 01 MeeplePedia là gì | 1–4 | Thiên Bảo | 2 phút |
| 02 Vì sao có MeeplePedia | 5–7 | An Bình | 2 phút |
| 03 Sản phẩm hiện có + demo | 8–13 | Phúc Bảo | 4 phút |
| 04 Công nghệ sử dụng | 14–18 | Thiên Bảo | 5 phút |
| 05 Tiến độ + kết | 19–23 | Yến Nhi | 3 phút |

Chữ in nghiêng trong ngoặc vuông là hành động, không đọc ra. Không cần đọc thuộc lòng, chỉ cần nắm ý.

---

## Mở đầu

### Slide 1 – Bìa
Chào thầy cô và các bạn. Nhóm em xin trình bày đồ án **MeeplePedia**, một wiki board game bằng tiếng Việt. Nhóm gồm 4 thành viên: Trần Lê Thiên Bảo, Huỳnh An Bình, Nguyễn Hồ Phúc Bảo và Phạm Ngọc Yến Nhi. Bên phải là giao diện trang chủ hiện tại của website.

### Slide 2 – Nội dung báo cáo
Bài báo cáo gồm 5 phần: MeeplePedia là gì, vì sao nhóm làm website này, sản phẩm hiện có, công nghệ sử dụng, và cuối cùng là tiến độ thực hiện.

## 01 · MeeplePedia là gì

### Slide 3 – Chương 01
*[Chuyển slide, không cần nói nhiều.]*

### Slide 4 – Thư viện board game tiếng Việt
MeeplePedia là website tra cứu board game cho người Việt. Mỗi game có thông số, giới thiệu ngắn và luật chơi được viết lại bằng tiếng Việt.

Website phục vụ 3 việc: **tra thông tin** như số người, thời gian, độ khó; **đọc luật bằng tiếng Việt**; và **tìm game phù hợp** với nhóm mình.

Về cái tên: *meeple* là con người gỗ nhỏ, biểu tượng quen thuộc của board game, còn *pedia* lấy từ encyclopedia, nghĩa là bách khoa.

## 02 · Vì sao có MeeplePedia

### Slide 5 – Chương 02
*[Chuyển slide.]*

### Slide 6 – Board game đang phát triển
Board game không còn là thú vui nhỏ. Theo Fortune Business Insights, thị trường board game thế giới năm 2025 khoảng **15,83 tỷ USD** và vẫn đang tăng.

Ở Việt Nam, quán cà phê board game đã thành điểm hẹn của giới trẻ ở Hà Nội và TP.HCM. Cộng đồng BoardgameVN hoạt động từ năm 2011, và có cả những thương hiệu game Việt như Ngũ Hành Games, Ù TRÒN.

### Slide 7 – Người chơi gặp khó ở đâu?
Nhưng người chơi Việt gặp 3 khó khăn:
1. **Luật dài và bằng tiếng Anh.** Sách luật thường 10–30 trang, người mới đọc nửa tiếng vẫn chưa chắc chơi đúng.
2. **Thông tin rời rạc.** Trang lớn như BoardGameGeek bằng tiếng Anh và có rất nhiều số liệu chuyên sâu.
3. **Khó chọn game.** Ví dụ nhóm 6 người, có 1 tiếng, muốn game dễ, thì không biết chọn game nào.

Giải pháp của nhóm là **một nơi duy nhất, bằng tiếng Việt**: thông tin rõ ràng, luật dễ hiểu, và bộ lọc giúp chọn đúng game.

## 03 · Sản phẩm hiện có

### Slide 8 – Chương 03
Hiện tại website có 4 trang với 154 board game.

### Slide 9 – Trang chủ và trang Khám phá
**Trang chủ** có ảnh nền tự đổi giữa các game rating cao, ô tìm kiếm, các bộ sưu tập như "Dành cho người mới", "Chơi đông người", và các thể loại.

**Trang Khám phá** là nơi lọc game: theo số người, thời gian một ván, độ khó và thể loại; sắp xếp theo rating, tên, năm; mỗi lần hiện 24 game, bấm "Xem thêm" để hiện tiếp.

### Slide 10 – Trang chi tiết game
Trang chi tiết lấy cảm hứng từ màn hình xem nhân vật trong game. Cột trái là danh sách 154 game, có huy hiệu số người và độ khó. Ở giữa là bảng thông số. Bên phải là **6 nút tròn**: Giới thiệu, Độ khó, Luật chơi, Video, Thành phần, Game tương tự. Bấm game khác ở cột trái thì nội dung đổi ngay, không tải lại trang.

### Slide 11 – Điểm nổi bật
Ngoài các tính năng cơ bản, MeeplePedia có 4 điểm nổi bật:
1. **Sinh HTML từ dữ liệu:** 154 game dùng chung một trang khuôn. Phần này em sẽ nói kỹ ở phần công nghệ.
2. **Tủ game của tôi:** lưu lại những game mình đã chơi hoặc muốn chơi.
3. **Gõ tên tiếng Việt vẫn ra đúng game:** gõ "mật danh" ra Codenames, "cờ tỷ phú" ra Monopoly, có dấu hay không dấu đều được.
4. **Bộ lọc nằm trên link:** lọc xong gửi link cho bạn bè, người nhận mở ra thấy đúng danh sách đó.

### Slide 12 – Tủ game của tôi
Cách dùng tủ game có 3 bước: ở trang chi tiết bấm **"♡ Lưu vào tủ game"**; game sẽ hiện ở mục **"Game bạn đã lưu"** trên trang chủ, thẻ game có dấu ♥; và mục **"Tủ game"** trên menu lọc riêng các game đã lưu. Tất cả lưu ngay trong trình duyệt, không cần tài khoản hay máy chủ.

### Demo trực tiếp (2 phút, nếu được phép)
*[Làm theo thứ tự, mở sẵn `index.html` trước khi lên.]*
1. Ở trang chủ, gõ **"meo no"** vào ô tìm kiếm → ra Mèo Nổ (Exploding Kittens).
2. Vào **Khám phá**, chọn **4 người** và độ khó **Vừa** → số kết quả thay đổi ngay. Chỉ vào thanh địa chỉ: bộ lọc đã nằm trên link.
3. Bấm một game → trang chi tiết. Bấm lần lượt vài nút tròn: **Độ khó**, **Tương tự**.
4. Bấm **♡ Lưu vào tủ game** → quay lại **Trang chủ** → game xuất hiện ở mục "Game bạn đã lưu".
5. Bấm nút **☀️/🌙** ở góc phải header để đổi nền sáng/tối. Chuyển sang trang khác, nền vẫn giữ nguyên.
6. Thu nhỏ cửa sổ trình duyệt → giao diện chuyển sang dạng điện thoại.

### Slide 13 – Con số tại thời điểm giữa kỳ
Tóm lại bằng con số: 154 board game có đủ thông số, 308 ảnh WebP, 4 trang web, 6 thể loại và 3 bộ sưu tập, 10 game đã có luật tóm tắt, và hơn 15 commit trên GitHub của cả 4 thành viên.

## 04 · Công nghệ sử dụng

### Slide 14 – Chương 04
Nhóm chỉ dùng **HTML, CSS và JavaScript thuần**: không dùng framework như React, không có bước build, không cần cài đặt gì. Mở file `index.html` bằng trình duyệt là chạy.

### Slide 15 – HTML · CSS · JavaScript
Em xin giải thích từng công nghệ và nhóm dùng nó vào việc gì.

**1. HTML5: khung và ý nghĩa của trang**

HTML là phần khung của trang web. Nhóm dùng **thẻ ngữ nghĩa**, tức là chọn thẻ theo ý nghĩa của nội dung chứ không dùng `div` cho mọi thứ:
- `<header>` là đầu trang có logo và menu; `<nav>` là menu chính; `<main>` là nội dung chính; `<footer>` là chân trang.
- `<section>` cho từng mục ở trang chủ như Tủ game, Bộ sưu tập, Thể loại.
- `<article>` cho mỗi thẻ game và cho trang chi tiết, vì mỗi game là một nội dung độc lập.
- `<aside>` cho cột bộ lọc và cột danh sách game, vì đó là nội dung phụ bên cạnh.
- `<table>` cho bảng thông số game, có `<th scope="row">` để mỗi hàng có tiêu đề.
- `<form>`, `<fieldset>`, `<legend>`, `<label>` cho bộ lọc. `<label>` gắn với ô nhập, nên bấm vào chữ cũng chọn được ô.
- `<details>` và `<summary>` để bộ lọc thu gọn trên điện thoại mà không cần JavaScript.
- `<ol>` cho các bước "một lượt chơi" vì có thứ tự; `<ul>` cho các danh sách còn lại.

Ngoài ra còn có các thuộc tính hỗ trợ người dùng: `alt` cho ảnh, `loading="lazy"` để ảnh chỉ tải khi cuộn tới, và `aria-*` như `aria-current` cho trang đang mở, `aria-pressed` cho nút tròn và nút lưu, `aria-live` để trình đọc màn hình đọc số kết quả lọc.

Lý do dùng thẻ ngữ nghĩa: code dễ đọc, trình đọc màn hình hiểu được cấu trúc trang, và công cụ tìm kiếm cũng hiểu trang tốt hơn.

**2. CSS3: giao diện**

CSS quyết định trang trông như thế nào. Nhóm dùng:
- **Biến CSS:** khai báo bảng màu một lần, ví dụ `--ink` là xanh than, `--gold` là vàng champagne, rồi dùng lại ở mọi chỗ. Muốn đổi màu cả web chỉ cần sửa một chỗ. Nền sáng/tối ở trang chi tiết cũng chỉ là đổi giá trị các biến này.
- **CSS Grid:** chia lưới, dùng cho lưới thẻ game, bố cục 2 cột của trang chi tiết, và cả 6 nút tròn xếp hình lục giác: lưới 6 cột 3 hàng, mỗi nút đặt vào đúng ô.
- **Flexbox:** xếp các phần tử theo một hàng, như header, thanh thông tin nhanh, các chip lọc.
- **Media query:** đổi bố cục theo cỡ màn hình. Trên điện thoại, lưới còn 2 cột, menu thu vào nút ☰, danh sách game chuyển thành hàng cuộn ngang.
- **Hiệu ứng ánh kim:**
  - Chữ vàng là `linear-gradient` cắt theo hình chữ bằng `background-clip: text`, kèm `@keyframes` cho ánh sáng chạy chậm qua chữ.
  - Viền huy chương là `conic-gradient`.
  - Vệt sáng lướt qua thẻ khi rê chuột là `::after` kết hợp `transform` và `transition`.
- **Chi tiết khác:**
  - `position: sticky` cho header và cột bộ lọc dính khi cuộn.
  - `aspect-ratio` và `object-fit` để ảnh bìa luôn đúng tỉ lệ, không bị méo.
  - `prefers-reduced-motion` tắt hiệu ứng chuyển động cho người nhạy cảm với chuyển động.

**3. JavaScript: dữ liệu và tương tác**

JavaScript làm cho trang "sống". Nhóm dùng:
- **Mảng dữ liệu:** toàn bộ 154 game nằm trong mảng `GAMES` ở file `games.js`.
- **DOM và template literal:** tạo HTML từ dữ liệu rồi gán vào trang bằng `innerHTML`. Đây là phần quan trọng nhất, em nói kỹ ở slide sau.
- **Các hàm của mảng:** `filter` để lọc game, `sort` để sắp xếp, `map` để biến từng game thành một thẻ HTML.
- **Sự kiện:** `addEventListener` bắt thao tác người dùng như gõ tìm kiếm, chọn bộ lọc, bấm nút tròn, nhấn phím Esc để đóng.
- **URLSearchParams:** đọc và ghi tham số trên link. Trang chi tiết đọc `?id=catan` để biết hiện game nào; trang Khám phá ghi bộ lọc lên link.
- **History API:** `replaceState` cập nhật link mà không tải lại trang; `pushState` khi đổi game ở trang chi tiết, nên nút Back của trình duyệt vẫn quay về đúng game trước.
- **localStorage:** bộ nhớ nhỏ của trình duyệt, dùng cho Tủ game và để nhớ lựa chọn nền sáng/tối.
- **`normalize("NFD")`:** tách chữ và dấu tiếng Việt để tìm kiếm không phân biệt dấu.

### Slide 16 – Sinh HTML từ dữ liệu
Đây là điểm em muốn nhấn mạnh nhất về kỹ thuật.

Toàn bộ 154 game nằm trong **một mảng dữ liệu**. Nhóm viết các **hàm khuôn** như `renderCard` để vẽ thẻ game, và `renderShowcase` để vẽ trang chi tiết. Hàm nhận vào một game rồi ghép dữ liệu vào HTML.

Cùng một dữ liệu và khuôn đó sinh ra: thẻ game ở trang chủ, kết quả lọc ở trang Khám phá, và toàn bộ trang chi tiết.

So sánh: nếu viết HTML tay, 154 game là 154 file, muốn sửa giao diện phải sửa 154 lần. Với cách này, **sửa một hàm thì cả 154 game đổi theo**, và **thêm game mới chỉ cần thêm một object** dữ liệu.

### Slide 17 – Từ một object đến một thẻ game
Bên trái là dữ liệu của game Codenames: id, tên, tên tiếng Việt, số người, thời gian, độ khó, ảnh. Bên phải là hàm `renderCard` (bản rút gọn): dùng template literal, tức chuỗi trong dấu backtick, chèn `${game.id}`, `${game.image}`, `${game.nameVi}` vào đúng chỗ trong HTML.

Dòng cuối: `GAMES.map(renderCard).join("")` biến cả mảng thành HTML. Gán vào trang là có 154 thẻ game chỉ với một dòng.

Trang chi tiết cũng vậy: chỉ có **một file** `game.html`. JavaScript đọc `id` trên link, tìm game trong mảng, rồi vẽ ra toàn bộ trang.

### Slide 18 – Từ dữ liệu đến giao diện
Dữ liệu đi qua 5 bước:
1. Nhóm chọn và thống kê game trong **Excel**.
2. Viết script **Python** chuyển bảng Excel thành dữ liệu JavaScript, dùng thư viện openpyxl để đọc Excel và Pillow để nén ảnh.
3. Kết quả là file **`games.js`** chứa 154 game.
4. **JavaScript** đọc dữ liệu và sinh giao diện.
5. **Trình duyệt** hiển thị 4 trang cho người dùng.

Về ảnh: mỗi game có 2 ảnh định dạng **WebP**, nhẹ hơn JPG và PNG. Nhóm nén lại toàn bộ 308 ảnh từ 146 MB xuống còn khoảng 30 MB.

Công cụ làm việc gồm:
- **VS Code** với extension **Live Server**: lưu file là trình duyệt tự tải lại.
- **Git và GitHub**: cả nhóm làm chung một kho code. Mỗi người viết luật vào file riêng để không bị đè lên nhau.
- **Google Fonts**: font Playfair Display và Be Vietnam Pro, cả hai đều hiển thị đúng tiếng Việt.

## 05 · Tiến độ thực hiện

### Slide 19 – Chương 05
*[Chuyển slide.]*

### Slide 20 – Phân công công việc
Nhóm có 4 thành viên:
- **Trần Lê Thiên Bảo**, trưởng nhóm, phụ trách tính năng: lên kế hoạch, chia việc, quản lý GitHub, dữ liệu 154 game, bộ lọc, Tủ game và trang chi tiết.
- **Huỳnh An Bình** phụ trách giao diện và hình ảnh: giao diện các trang, ảnh cho game 1–50, và 10 luật tóm tắt đầu tiên.
- **Nguyễn Hồ Phúc Bảo** phụ trách tính năng và luật chơi: phát triển tính năng, ảnh cho game 51–100, viết luật chơi.
- **Phạm Ngọc Yến Nhi** phụ trách hình ảnh, luật chơi và tính năng: ảnh cho game 101–154, viết luật chơi, phát triển tính năng.

### Slide 21 – Mức độ hoàn thành
Phần khung web, dữ liệu và ảnh cho 154 game, bộ lọc, giao diện MeeplePedia và Tủ game đã xong.

Phần còn chậm là **nội dung**: luật tóm tắt mới có 10 trên 40 game, giới thiệu mới có 8 game, luật đầy đủ chưa có, và website chưa đưa lên mạng.

### Slide 22 – Việc tiếp theo
Sau giữa kỳ, nhóm tập trung vào 4 việc:
1. Hoàn thiện luật chơi: luật tóm tắt 40 game, luật đầy đủ 10–15 game kèm video hướng dẫn.
2. Viết giới thiệu cho 146 game còn lại.
3. Bổ sung 2 game Việt là Lên Mâm và Kinh Lược.
4. Đưa website lên GitHub Pages và kiểm tra trên nhiều thiết bị.

### Slide 23 – Cảm ơn
Phần trình bày của nhóm em đến đây là hết. Cảm ơn thầy cô và các bạn đã lắng nghe. Nhóm em xin nhận câu hỏi.

---

## Chuẩn bị hỏi đáp

**Sao nhóm không dùng React hay framework?**
Môn học về HTML, nên nhóm muốn nắm chắc nền tảng HTML, CSS, JavaScript. Website cũng không lớn, viết thuần thì không cần cài đặt hay build, mở file là chạy.

**Dữ liệu lưu ở đâu, có database không?**
Không có database. Dữ liệu game nằm trong file `games.js` và được tải cùng trang. Tủ game lưu trong localStorage ngay trên trình duyệt của người dùng.

**Xóa dữ liệu trình duyệt hoặc đổi máy thì tủ game còn không?**
Không còn, vì localStorage chỉ nằm trên một trình duyệt. Đây là giới hạn có chủ ý, vì phạm vi đồ án không có tài khoản đăng nhập. Nếu phát triển tiếp, có thể thêm tài khoản để đồng bộ.

**Một file `game.html` mà hiện được 154 game là sao?**
Link có dạng `game.html?id=catan`. JavaScript đọc `id` bằng URLSearchParams, tìm game có id đó trong mảng `GAMES`, rồi vẽ nội dung vào khuôn.

**Muốn thêm một game mới thì làm gì?**
Thêm một object vào `games.js` và thêm 2 ảnh vào thư mục `assets/images/<số thứ tự>`. Không cần viết thêm HTML.

**Tìm kiếm không dấu hoạt động thế nào?**
Hàm `normalize("NFD")` tách mỗi chữ có dấu thành chữ gốc và dấu, rồi xóa phần dấu đi, đổi "đ" thành "d". Tên game và từ khóa đều được xử lý như vậy trước khi so sánh.

**Web có chạy trên điện thoại không?**
Có. CSS dùng media query để đổi bố cục theo cỡ màn hình. *[Có thể demo bằng cách thu nhỏ cửa sổ trình duyệt.]*

**Khác gì Board Game Wikia?**
Nhóm chỉ tham khảo bố cục của Board Game Wikia và có ghi nguồn. MeeplePedia không có bán hàng hay sự kiện, tập trung vào luật chơi tiếng Việt, và có thêm Tủ game cùng bộ lọc lưu trên link.

**Rating và độ khó lấy ở đâu?**
Tham khảo từ BoardGameGeek, là số ước tính và có thể thay đổi theo thời gian. Trang Giới thiệu có ghi rõ.

**Hình ảnh có vấn đề bản quyền không?**
Tên game và hình ảnh thuộc bản quyền của tác giả và nhà phát hành. Nhóm dùng cho mục đích học tập và ghi nguồn ở trang Giới thiệu.

**Nhóm có dùng AI không?**
Trả lời trung thực theo đúng cách nhóm đã làm và theo quy định của môn học.

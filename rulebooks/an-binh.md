# An Bình: luật tóm tắt cho 10 game

## Việc cần làm

- Chọn **10 game** trong **STT 1–50** (xem STT và tên game trong `docs/boardgame.xlsx`, sheet "Danh sách game").
- Mỗi game: tìm **link sách luật (PDF)** và viết **"Luật trong 1 phút"** gồm 5–7 câu ngắn.
- Chỉ sửa **file này**, không sửa file của người khác (để push không bị xung đột).
- **Hạn: 20:00 ngày 10/11.** Xong thì chạy:

```
git pull
git add rulebooks
git commit -m "Luật tóm tắt của An Bình"
git push
```

## Cách viết

- **5–7 câu**, mỗi câu một gạch đầu dòng, mỗi câu một ý. Người chưa chơi bao giờ đọc cũng phải hiểu.
- Thứ tự gợi ý: mục tiêu → mỗi lượt làm gì → cách ghi điểm → khi nào kết thúc → luật đặc biệt hay quên.
- **Tự viết bằng lời mình**, không copy hay dịch nguyên văn câu trong sách luật.
- **Giữ đúng dòng tiêu đề `## STT Tên game`** (STT đủ 3 số, ví dụ `## 007 Blood Rage`), vì dòng này dùng để đưa luật lên đúng game trên web.

## Link sách luật

- Ưu tiên: trang của NXB → nhà phát hành ở Việt Nam (có bản tiếng Việt) → BoardGameGeek.
- Tránh link Google Drive của người lạ (hay bị xóa).
- **Chỉ dán link, không push file PDF lên GitHub.** Nếu chỉ có file mà không có link, gửi file cho Bảo qua Zalo.
- Video YouTube hướng dẫn: không bắt buộc, có thì dán vào.

## Ví dụ

```
## 015 Catan
Link luật: https://www.catan.com/...
Video: https://www.youtube.com/watch?v=...

- Mỗi người là một nhóm khai hoang, ai đạt 10 điểm trước thì thắng.
- Đầu lượt, đổ 2 xúc xắc: ô đất trùng số sẽ cho tài nguyên tới ai có làng cạnh ô đó.
- Dùng tài nguyên để xây đường, làng (1 điểm) và nâng làng thành thành phố (2 điểm).
- Được trao đổi tài nguyên với người khác, hoặc đổi với ngân hàng theo tỉ lệ 4 lấy 1.
- Đổ ra 7 thì không ai nhận tài nguyên; người đổ dời kẻ cướp và lấy 1 lá của người có làng cạnh ô đó.
- Con đường dài nhất và đội quân lớn nhất được thêm 2 điểm mỗi thứ.
```

---

# BÀI LÀM

## 011 Patchwork
Link luật: https://www.lookout-spiele.de/upload/en_patchwork.html_Rules_Patchwork_EN.pdf

- Hai bạn thi nhau may một tấm chăn có 9x9; ai có nhiều nút áo hơn khi hết trò thì thắng.
- Bạn dùng nút áo để trả tiền mua vải. Cuối trò, nút còn lại cũng được tính là điểm.
- Trên bàn có một con đường gồm nhiều ô, hai bạn mỗi người có một quân đi trên đó. Quân của ai đang ở phía sau thì đến lượt người đó chơi.
- Đến lượt, bạn chọn một trong hai việc: mua một miếng vải, hoặc nghỉ để lấy thêm nút.
- Muốn mua vải thì chọn 1 trong 3 miếng ở gần nhất, trả nút, rồi đặt miếng vải lên tấm chăn của mình. Miếng vải không được chồng lên nhau.
- Mua vải xong thì đi quân tới trước trên con đường đó, số ô ghi trên miếng vải. Đi qua ô có hình nút áo thì nhận thêm nút.
- Khi cả hai tới cuối đường thì hết trò. Mỗi ô trống trên chăn bị trừ 2 điểm. Ai còn nhiều điểm hơn là người thắng.

## 018 Secret Hitler
Link luật: https://www.secrethitler.com/assets/Secret_Hitler_Rules.pdf

- Mỗi người bí mật thuộc phe Tự do (đa số), phe Phát xít, hoặc là Hitler; phe Phát xít biết nhau còn phe Tự do thì không.
- Mỗi vòng, Tổng thống đề cử một Thủ tướng; cả bàn bỏ phiếu Ja/Nein(Yes/No), nếu phiếu thua thì người kế tiếp làm Tổng thống.
- Nếu đề cử được thông qua, Tổng thống rút 3 chính sách, bỏ 1 lá, đưa 2 lá cho Thủ tướng; Thủ tướng bỏ tiếp 1 lá và ban hành lá còn lại.
- Hai người này được nói gì tùy ý về lá đã bỏ nên có thể nói dối; cả bàn tranh luận để đoán ai đáng tin.
- Khi phe Phát xít có thêm chính sách, Tổng thống nhận quyền đặc biệt như xem bài, điều tra phe của ai đó hoặc loại người chơi.
- Phe Tự do thắng khi ban hành 5 chính sách Tự do hoặc giết được Hitler; phe Phát xít thắng với 6 chính sách Phát xít hoặc khi Hitler được bầu làm Thủ tướng sau khi đã có 3 chính sách Phát xít.

## 035 Love Letter
Link luật: https://cdn.svc.asmodee.net/production-zman/uploads/2026/04/LL_Rulebook_with_Bag.pdf

- Bạn muốn đưa thư tình tới công chúa, nên phải giữ lá bài có số cao nhất khi vòng kết thúc.
- Mỗi người cầm 1 lá; tới lượt thì rút thêm 1 lá, rồi chọn đánh ra 1 lá và làm theo hiệu ứng của lá đó.
- Hiệu ứng khác nhau theo từng nhân vật, ví dụ Lính gác đoán bài trên tay người khác, Hoàng tử bắt người khác bỏ bài.
- Ai bị loại (đoán trúng, so bài thua, hoặc phải bỏ Công chúa) thì ra khỏi vòng đó.
- Vòng kết thúc khi chỉ còn một người hoặc hết bài rút; người còn lại hoặc có lá cao nhất thắng và nhận 1 tim.
- Ai đạt đủ số tim (7 tim với 2 người, 5 tim với 3, 4 tim với 4) trước thì thắng cả ván.

### Luật đầy đủ:

#### Thành phần
- 21 lá nhân vật, 6 lá tham khảo, 13 thẻ tim (favor) và 1 túi vải.
- Số lượng theo giá trị: Gián điệp 0 (2 lá), Lính gác 1 (6), Linh mục 2 (2), Nam tước 3 (2), Hầu gái 4 (2), Hoàng tử 5 (2), Tể tướng 6 (2), Vua 7 (1), Nữ bá tước 8 (1), Công chúa 9 (1).
- Chơi từ 2 đến 6 người.

#### Chuẩn bị
1. Phát cho mỗi người 1 lá tham khảo.
2. Xáo 21 lá nhân vật thành chồng bài úp. Để các thẻ tim bên cạnh.
3. Bỏ riêng 1 lá trên cùng, úp mặt, không ai được xem. Nếu chơi 2 người, lật thêm 3 lá và để ngửa sang một bên.
4. Chia mỗi người 1 lá.
5. Người viết thư tay gần đây nhất đi trước.

#### Mục tiêu
- Thắng một vòng bằng cách là người duy nhất còn lại, hoặc cầm lá cao nhất khi hết bài rút.
- Gom đủ thẻ tim để thắng cả ván.

#### Lượt chơi
1. Đi theo chiều kim đồng hồ. Đến lượt, rút 1 lá.
2. Chọn 1 trong 2 lá trên tay để đánh ra và làm theo hiệu ứng. Giữ lá còn lại.
3. Lá đã đánh hoặc đã bỏ nằm ngửa trước mặt chủ nhân để ai cũng xem được.

Hiệu ứng từng lá:
- 0, Gián điệp: đánh hoặc bỏ không có hiệu ứng. Cuối vòng, nếu trong những người còn lại chỉ mình bạn đã đánh hoặc bỏ Gián điệp, bạn nhận 1 tim. Việc này không tính là thắng vòng, và ra 2 Gián điệp cũng chỉ được 1 tim.
- 1, Lính gác: chọn một người khác và đoán tên một nhân vật (không được đoán Lính gác). Nếu người đó đang cầm đúng lá ấy, họ bị loại.
- 2, Linh mục: bí mật xem bài của một người khác.
- 3, Nam tước: bí mật so bài với một người khác, ai thấp hơn bị loại. Bằng nhau thì không ai bị loại.
- 4, Hầu gái: đến đầu lượt sau của bạn, người khác không được chọn bạn làm mục tiêu.
- 5, Hoàng tử: chọn một người bất kỳ, kể cả mình. Người đó bỏ bài trên tay (không kích hoạt hiệu ứng) rồi rút lá mới. Nếu hết chồng bài thì lấy lá đã bỏ riêng úp mặt lúc đầu. Người bị bắt bỏ Công chúa thì bị loại và không rút.
- 6, Tể tướng: rút 2 lá, giữ 1 trong 3 lá, đặt 2 lá còn lại úp xuống đáy chồng bài theo thứ tự tùy ý. Nếu chồng bài chỉ còn 1 lá thì rút 1, trả 1. Nếu đã hết bài thì lá này không có hiệu ứng.
- 7, Vua: đổi bài trên tay với một người khác.
- 8, Nữ bá tước: không có hiệu ứng. Nếu lá còn lại trên tay là Vua hoặc Hoàng tử, bạn bắt buộc phải đánh Nữ bá tước. Bạn vẫn được đánh lá này khi không bị ép, và không phải cho ai xem lá còn lại.
- 9, Công chúa: đánh hoặc bỏ lá này vì bất kỳ lý do gì thì bị loại ngay.

#### Bị loại
- Người bị loại lật bài trên tay ra trước mặt (không kích hoạt hiệu ứng) và lật lá tham khảo sang mặt dấu niêm phong vỡ.
- Từ đó đến hết vòng, họ bị bỏ lượt và không thể bị chọn.

#### Kết thúc vòng và ván
- Vòng kết thúc ngay khi chỉ còn 1 người. Người đó nhận 1 tim.
- Nếu hết chồng bài sau một lượt, những người còn lại lật bài. Lá cao nhất thắng và nhận 1 tim. Hòa thì mỗi người hòa đều được 1 tim.
- Vòng mới: xáo và chia lại. Người thắng vòng trước đi đầu, nếu nhiều người thắng thì chọn ngẫu nhiên trong số họ.
- Số tim cần để thắng ván: 2 người 6 tim, 3 người 5 tim, 4 người 4 tim, 5 hoặc 6 người 3 tim. Có thể nhiều người cùng thắng.

#### Lỗi luật hay gặp
- Quên đánh Nữ bá tước khi đang cầm Vua hoặc Hoàng tử.
- Trả lời sai khi bị Lính gác đoán.
- Nếu mọi người khác đang được Hầu gái bảo vệ: Lính gác, Linh mục, Nam tước, Vua đánh ra không có hiệu ứng. Riêng Hoàng tử thì bạn phải chọn chính mình.
- Điều kiện bắt buộc của Nữ bá tước không áp dụng với các lá rút thêm bằng Tể tướng.

#### Bản cổ điển (2 đến 4 người)
- Trước khi chơi, bỏ ra 1 Lính gác, 2 Tể tướng và 2 Gián điệp. Các luật khác giữ nguyên.

## 036 Liar's Dice
Link luật: https://boardgamegeek.com/filepage/23565/liars-dice-rules-by-jr-v1-1doc
- Mỗi người có 5 viên xúc xắc và một cốc úp; ai còn xúc xắc đến cuối cùng là người thắng.
- Đầu mỗi vòng, mọi người lắc xúc xắc trong cốc rồi bí mật xem kết quả của riêng mình.
- Người đi trước đoán có ít nhất bao nhiêu viên mặt nào trên toàn bàn, ví dụ "ba con số 4".
- Người kế tiếp phải đoán cao hơn (nhiều viên hơn hoặc mặt lớn hơn), hoặc hô "nói dối" để kiểm tra lời đoán trước đó.
- Khi có người hô "nói dối", cả bàn mở cốc và đếm số viên thật sự có. Nếu lời đoán trước đó đúng hoặc thấp hơn thực tế, người hô "nói dối" bị mất 1 xúc xắc. Nếu lời đoán đó cao hơn thực tế, người vừa đoán bị mất 1 xúc xắc.
- Người mất hết xúc xắc thì bị loại; một số nhà chơi coi mặt 1 là mặt thay thế cho mọi số.

## 040 Machi Koro
Link luật: https://boardgamegeek.com/boardgame/143884/machi-koro/files

- Mỗi người xây một thành phố nhỏ; ai xây đủ 4 công trình biểu tượng đầu tiên thì thắng.
- Đầu lượt, đổ xúc xắc; mỗi lá bài trên bàn có con số kích hoạt riêng, trùng số thì sinh ra tiền.
- Bài xanh dương kiếm tiền ở mọi lượt, bài xanh lá chỉ ở lượt của chủ bài, còn bài đỏ lấy tiền của người vừa đổ xúc xắc.
- Sau khi nhận tiền, bạn được mua 1 lá bài từ kho chung hoặc 1 công trình biểu tượng, hoặc không mua gì.
- Ban đầu mỗi người có 1 ruộng lúa, 1 tiệm bánh mì và vài đồng tiền để khởi động.
- Công trình biểu tượng (như Nhà ga cho phép đổ 2 xúc xắc) rất đắt nhưng đem lại sức mạnh đặc biệt.

## 041 Saboteur
Link luật: https://boardgamegeek.com/boardgame/9220/saboteur/files

- Có hai phe bí mật: Thợ mỏ muốn đào đường tới kho vàng, còn Kẻ phá hoại muốn chặn họ.
- Mỗi người nhận vai úp, chỉ mình biết; trên bàn có một điểm bắt đầu và 3 lá đích, chỉ một lá có vàng.
- Mỗi lượt đánh một lá: nối thêm đoạn đường, hoặc đánh lá hành động rồi rút lại cho đủ bài.
- Lá hành động có thể làm hỏng công cụ của ai đó (cuốc, đèn, xe), sửa công cụ, phá đường, hoặc xem lá đích.
- Thợ mỏ thắng nếu đường nối liền tới lá vàng, rồi chia các lá vàng; Kẻ phá hoại thắng nếu bài cạn mà đường chưa tới.
- Chơi 3 vòng, ai có nhiều vàng nhất sau 3 vòng là người thắng cả ván.

## 044 Exploding Kittens
Link luật: https://cdn.shopify.com/s/files/1/0345/9180/1483/files/ekoe-instructions-english.pdf

- Mục tiêu là sống sót: ai rút phải mèo nổ mà không có cách gỡ thì bị loại, người cuối cùng còn lại thắng.
- Mỗi người bắt đầu với một lá Gỡ bom và vài lá bài ngẫu nhiên, còn mèo nổ được trộn vào chồng bài rút.
- Trong lượt, bạn đánh ra bao nhiêu lá tùy ý, rồi kết thúc bằng cách rút 1 lá từ chồng bài.
- Lá Bỏ qua kết thúc lượt mà không rút, Tấn công bắt người kế phải chơi 2 lượt, Xem tương lai cho bạn nhìn trước bài trên cùng.
- Bất kỳ ai cũng có thể đánh lá "Không" để hủy một lá vừa được đánh.
- Rút trúng mèo nổ thì đánh lá Gỡ bom để sống, rồi tự nhét mèo trở lại chồng bài ở chỗ mình chọn.

### Luật đầy đủ:

#### Thành phần
- 56 lá, chơi từ 2 đến 5 người.
- Mèo nổ 4, Gỡ bom 6, Tấn công 4, Xin xỏ (Favor) 4, Không (Nope) 5, Xáo bài 4, Bỏ qua 4, Xem tương lai 5.
- 20 lá mèo thường, mỗi loại 4 lá.

#### Chuẩn bị
1. Lấy hết 4 lá Mèo nổ ra để riêng.
2. Lấy 6 lá Gỡ bom, chia mỗi người 1 lá.
3. Trộn 2 lá Gỡ bom thừa vào bộ bài và cất phần còn lại. Chơi 5 người thì chỉ thừa 1 lá, trộn lá đó vào.
4. Xáo bài, chia mỗi người 7 lá úp. Mỗi người có 8 lá trên tay kể cả Gỡ bom.
5. Trộn lại Mèo nổ vào bộ bài với số lượng bằng số người chơi trừ 1. Lá thừa cất đi.
6. Xáo kỹ, đặt chồng bài rút úp giữa bàn, chừa chỗ cho chồng bài bỏ. Chọn người đi trước.

#### Mục tiêu
- Là người cuối cùng chưa bị nổ.

#### Lượt chơi
1. Đánh ra bao nhiêu lá tùy ý, hoặc không đánh lá nào. Mỗi lá đánh ra đặt ngửa lên chồng bài bỏ và làm theo chữ trên lá.
2. Kết thúc lượt bằng cách rút 1 lá trên cùng của chồng bài rút.
3. Lượt đi theo chiều kim đồng hồ.

Các lá bài:
- Mèo nổ: phải lật ra ngay. Không có Gỡ bom thì bị loại.
- Gỡ bom: đánh khi rút trúng Mèo nổ để sống. Sau đó bí mật nhét Mèo nổ trở lại chồng bài ở vị trí tùy chọn, không xem hay đổi thứ tự các lá khác. Lượt của bạn kết thúc.
- Tấn công: kết thúc lượt mà không rút, người kế tiếp phải đi 2 lượt.
- Bỏ qua: kết thúc lượt mà không rút.
- Xin xỏ: chọn một người, người đó phải đưa bạn 1 lá do họ tự chọn.
- Không: hủy một hành động của bất kỳ ai, trừ Mèo nổ và Gỡ bom. Đánh được kể cả khi chưa đến lượt, miễn là trước khi hành động bắt đầu thực hiện. Có thể đánh Không lên một lá Không khác để hủy việc hủy. Lá bị hủy vẫn nằm ở chồng bài bỏ.
- Xáo bài: xáo ngẫu nhiên chồng bài rút.
- Xem tương lai: xem riêng 3 lá trên cùng rồi đặt lại đúng thứ tự.
- Mèo thường: đánh lẻ không có tác dụng, dùng để ghép bộ.

#### Bộ đặc biệt
- Đôi: đánh 2 lá cùng tên (không chỉ mèo thường) để rút ngẫu nhiên 1 lá của một người khác.
- Bộ ba: đánh 3 lá cùng tên, gọi tên một lá bạn muốn. Người bị chọn có thì phải đưa, không có thì bạn không được gì.
- Khi đánh theo bộ, bỏ qua chữ trên lá. Lá Không vẫn hủy được bộ.

#### Kết thúc ván
- Người bị nổ đặt lá Mèo nổ ngửa trước mặt, úp số bài còn lại và rời ván.
- Ván kết thúc khi còn 1 người, người đó thắng. Chồng bài rút không bao giờ hết trước lúc đó.

#### Lỗi luật hay gặp
- Tấn công cộng dồn: người bị tấn công đánh tiếp Tấn công thì người kế phải đi các lượt còn lại cộng thêm 2. Đánh ngay ở lượt đầu thì người kế đi 4 lượt, đi xong 1 lượt rồi mới đánh thì người kế đi 3 lượt.
- Khi bị Tấn công, 1 lá Bỏ qua chỉ kết thúc 1 trong 2 lượt.
- Không có giới hạn số lá trên tay. Hết bài thì cứ chơi tiếp và rút ở cuối lượt.

#### Biến thể chơi nhanh (nên dùng khi chơi 2 hoặc 3 người)
- Trước khi trộn Mèo nổ vào, bỏ ngẫu nhiên khoảng một phần ba bộ bài mà không xem.

## 046 Codenames
Link luật: https://filemanager.czechgames.com/storage/files/codenames/rules/CN%20rulebook%20EN%2030.pdf

- Hai đội đỏ và xanh thi nhau tìm ra hết các điệp viên của đội mình trong bảng 25 từ.
- Mỗi đội có một Trưởng nhóm biết từ nào là của đội nào; các thành viên còn lại không biết.
- Đến lượt đội, Trưởng nhóm nói một từ gợi ý kèm một con số, cho biết có bao nhiêu từ trên bảng liên quan tới gợi ý đó.
- Đồng đội lần lượt chỉ vào các từ để đoán; chọn đúng thì được đoán tiếp, chọn nhầm từ của đội kia hay từ trung lập thì mất lượt.
- Nếu chạm vào thẻ Sát thủ, đội đó thua ngay lập tức.
- Đội nào tìm hết điệp viên của mình trước thì thắng.

### Luật đầy đủ:

#### Thành phần
- 200 thẻ từ (mỗi ván dùng 25) và 40 thẻ đáp án.
- 8 thẻ điệp viên đỏ, 8 điệp viên xanh, 1 điệp viên hai mang (một mặt đỏ, một mặt xanh), 7 thẻ dân thường, 1 thẻ sát thủ.

#### Chuẩn bị
1. Chia 2 đội gần bằng nhau, mỗi đội ít nhất 2 người.
2. Mỗi đội chọn 1 Trưởng nhóm, những người còn lại là người đoán. Hai Trưởng nhóm ngồi cùng một phía, đối diện đồng đội.
3. Xếp ngẫu nhiên 25 thẻ từ thành lưới 5 x 5.
4. Hai Trưởng nhóm rút ngẫu nhiên 1 thẻ đáp án và chỉ hai người này được xem.
5. Dấu tam giác ở viền thẻ đáp án cho biết đội đi trước. Đội này nhận thẻ hai mang, nên phải tìm 9 từ, đội kia tìm 8 từ.

#### Mục tiêu
- Tìm hết điệp viên của đội mình trước đội kia và tránh Sát thủ.

#### Lượt chơi
1. Trưởng nhóm đưa ra đúng 1 từ và 1 con số. Con số là số từ trên bàn liên quan đến gợi ý.
2. Người đoán thảo luận rồi chạm vào một từ. Trưởng nhóm đặt thẻ màu theo đáp án lên từ đó.
3. Đúng màu đội mình thì được đoán tiếp. Trúng dân thường hoặc từ của đội kia thì hết lượt. Trúng Sát thủ thì thua ngay.
4. Mỗi lượt phải đoán ít nhất 1 lần và có thể dừng bất cứ lúc nào sau đó.
5. Số lần đoán tối đa bằng con số gợi ý cộng 1. Lần cộng thêm thường dùng để đoán từ còn sót từ lượt trước.
6. Hết lượt thì đến đội kia.

#### Gợi ý hợp lệ
- Phải nói về nghĩa của từ, không nói về chữ cái hay vị trí trên bàn.
- Không dùng bất kỳ dạng nào của từ đang lộ trên bàn, kể cả một phần của từ ghép.
- Không dùng giai điệu hay giọng điệu để gợi ý. Không dùng ngoại ngữ, trừ từ mà nhóm vẫn dùng khi nói thứ tiếng đang chơi.
- Chữ cái và con số được dùng nếu chúng liên quan đến nghĩa.
- Được đánh vần gợi ý, và phải đánh vần nếu có người hỏi.
- Tên riêng một từ luôn hợp lệ. Tên nhiều từ, tên tác phẩm, chữ viết tắt thì nhóm thống nhất trước.
- Nếu không chắc, hỏi nhỏ Trưởng nhóm bên kia.

#### Kết thúc ván
- Đội nào hết từ cần tìm thì thắng, kể cả khi đội kia lật giúp từ cuối cùng.
- Đội nào chạm Sát thủ thì đội còn lại thắng.

#### Phạt gợi ý sai luật
- Lượt của đội đó kết thúc ngay, không được đoán. Trưởng nhóm đối phương được phủ 1 từ của đội mình trước khi đưa gợi ý tiếp theo.
- Đối phương có thể bỏ qua nếu thấy không ảnh hưởng. Gợi ý sai mà mãi sau mới phát hiện thì coi như hợp lệ.

#### Lỗi luật hay gặp
- Trưởng nhóm không được nói thêm, không phản ứng khi đồng đội bàn bạc, không nhắc đến gợi ý cũ (chỉ được lặp lại khi bị hỏi).
- Người đoán không nhìn sắc mặt Trưởng nhóm để đoán.

#### Luật nâng cao
- Gợi ý "vô hạn": thay con số bằng "vô hạn", đội được đoán không giới hạn khi còn đoán đúng.
- Gợi ý số 0: nghĩa là các từ liên quan đến gợi ý này không phải của đội mình. Số lần đoán cũng không giới hạn.

## 048 The Werewolves of Miller's Hollow (Ma Sói)
Link luật: https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2023/07/WerewolvesThePact_EN_Rules.pdf

- Dân làng muốn tìm ra Ma Sói, còn Ma Sói muốn ăn thịt dân làng cho đến khi chỉ còn 1 người dân.
- Một người làm Quản trò, những người khác nhận vai úp (Sói, Dân thường, Tiên tri, Phù thủy...).
- Ban đêm, mọi người nhắm mắt; Quản trò gọi từng vai dậy để thực hiện hành động, Sói chọn một nạn nhân, Tiên tri soi một người.
- Ban ngày, mọi người mở mắt, nghe công bố ai đã chết, rồi cùng thảo luận.
- Cả làng bỏ phiếu để treo cổ một người nghi là Sói; người đó phải lật bài cho cả bàn xem.
- Dân làng thắng khi hết Sói; Sói thắng khi dân làng chỉ còn 1 người.

### Luật đầy đủ:

Phần dưới theo luật bản gốc chỉ gồm các nhân vật cơ bản.

#### Thành phần
- Các lá nhân vật: Ma Sói, Dân thường, Tiên tri, Thợ săn, Thần tình yêu, Phù thủy, Kẻ trộm, Cô bé.
- 1 thẻ Trưởng làng (Cảnh sát trưởng).
- 1 người làm Quản trò, chỉ điều khiển ván, không thuộc phe nào.

#### Chuẩn bị
1. Chọn Quản trò.
2. Chọn bộ nhân vật theo số người chơi. Có thể thêm dần các nhân vật khi nhóm đã quen.
3. Quản trò chia mỗi người 1 lá úp. Mỗi người tự xem và giữ kín.
4. Nếu có Kẻ trộm, bộ bài phải nhiều hơn số người 2 lá. Chia xong thì đặt úp 2 lá dư ở giữa bàn.

Số lá gợi ý (cần ít nhất 8 người chơi, không tính Quản trò):

| Số người | Ma Sói | Tiên tri | Dân thường |
|---|---|---|---|
| 8 | 2 | 1 | 5 |
| 9 | 2 | 1 | 6 |
| 10 | 2 | 1 | 7 |
| 11 | 2 | 1 | 8 |
| 12 | 3 | 1 | 8 |
| 13 | 3 | 1 | 9 |
| 14 | 3 | 1 | 10 |
| 15 | 3 | 1 | 11 |
| 16 | 3 | 1 | 12 |
| 17 | 3 | 1 | 13 |
| 18 | 3 | 1 | 14 |

Muốn thêm nhân vật khác thì dùng lá của họ thay cho lá Dân thường.

#### Mục tiêu
- Phe Dân làng: loại hết Ma Sói.
- Phe Ma Sói: tiêu diệt dân làng.
- Cặp đôi khác phe: cả hai sống sót đến cuối.

#### Đêm đầu tiên
Quản trò cho cả làng nhắm mắt, rồi gọi lần lượt các vai có trong ván. Ai làm xong thì nhắm mắt lại.
1. Kẻ trộm: xem 2 lá giữa bàn và đổi nếu muốn.
2. Thần tình yêu: chọn 2 người làm cặp đôi. Quản trò đi quanh bàn, chạm nhẹ vào lưng 2 người đó.
3. Cặp đôi: mở mắt nhận nhau.
4. Tiên tri: chọn 1 người, Quản trò cho xem lá của người đó.
5. Ma Sói: mở mắt nhận nhau và im lặng chọn 1 nạn nhân. Cô bé có thể nhìn trộm lúc này.
6. Phù thủy: Quản trò cho biết nạn nhân của Sói, Phù thủy quyết định có dùng thuốc không.

#### Ban ngày
1. Cả làng mở mắt. Quản trò công bố ai đã chết trong đêm.
2. Người chết lật lá nhân vật và rời ván. Nếu đó là Thợ săn hoặc một người trong cặp đôi thì áp dụng ngay luật của vai đó.
3. Những người còn sống tranh luận. Sói phải nói dối để giả làm dân. Tiên tri và Cô bé tìm cách giúp làng mà không để lộ mình. Cặp đôi bảo vệ nhau.
4. Cả làng bỏ phiếu. Người nhiều phiếu nhất bị loại và lật bài.
5. Nếu hòa, phiếu của Trưởng làng quyết định. Nếu không có Trưởng làng thì cả làng bỏ phiếu lại để phá thế hòa, những người vừa bị bầu cũng được bỏ phiếu.

#### Các đêm sau
- Người còn sống nhắm mắt. Quản trò gọi Tiên tri, Ma Sói, rồi Phù thủy.
- Người đã bị loại được xem nhưng không được nói.
- Lặp lại ngày và đêm cho đến khi có phe thắng.

#### Nhân vật
- Ma Sói: mỗi đêm cùng chọn 1 nạn nhân. Ban ngày giả làm dân thường. Sói được phép chọn một Sói khác làm nạn nhân, và người bị chọn vẫn chết. Bầy Sói có thể không mở mắt và không chọn ai để tránh bị nhìn trộm. Nếu không Sói nào mở mắt thì Sói chết đói và Dân làng thắng.
- Dân thường: không có năng lực, dựa vào trực giác và suy luận.
- Tiên tri: mỗi đêm xem lá của 1 người.
- Thợ săn: khi chết, dù bị Sói ăn hay bị làng bỏ phiếu loại, được giết ngay 1 người khác.
- Thần tình yêu: đêm đầu ghép cặp đôi, có thể chọn chính mình là 1 trong 2.
- Phù thủy: có 1 bình cứu cho nạn nhân của Sói và 1 bình độc để giết 1 người. Mỗi bình dùng 1 lần cả ván, được dùng cả hai trong một đêm, được tự cứu mình. Khi dùng thuốc, Phù thủy chỉ mục tiêu cho Quản trò và ra hiệu: ngón cái hướng lên là cứu, hướng xuống là đầu độc. Vì vậy sáng hôm sau có thể có 0, 1 hoặc 2 người chết.
- Kẻ trộm: đêm đầu được đổi lá của mình với 1 trong 2 lá giữa bàn và chơi vai mới đến hết ván. Nếu cả 2 lá là Ma Sói thì bắt buộc đổi.
- Cô bé: được hé mắt nhìn trộm khi Sói đang chọn. Nếu bị Sói bắt gặp thì chết ngay, thay cho nạn nhân đã chọn.

#### Cặp đôi
- Một người chết thì người kia chết theo ngay.
- Nếu một người là Sói còn người kia thuộc phe Dân làng, hai người lập thành phe riêng, chống lại tất cả. Họ thắng nếu sống sót đến cuối.

#### Trưởng làng
- Do cả làng bầu theo đa số. Người trúng cử không được từ chối.
- Đây là thẻ phụ, người giữ thẻ vẫn giữ vai nhân vật của mình.
- Phiếu của Trưởng làng tính bằng 2.
- Khi chết, Trưởng làng chỉ định người kế nhiệm.

#### Kết thúc ván
- Dân làng thắng ngay khi Ma Sói cuối cùng bị loại.
- Ma Sói thắng ngay khi dân làng chỉ còn 1 người.
- Cặp đôi khác phe thắng nếu cả hai sống sót đến cuối.

#### Lỗi luật hay gặp
- Người đã bị loại vẫn nói chuyện hoặc ra dấu. Họ không được giao tiếp với người còn chơi dưới bất kỳ hình thức nào.
- Phù thủy dùng lại bình thuốc đã dùng.
- Quên cho người yêu chết theo, hoặc quên cho Thợ săn bắn.

## 049 Deception: Murder in Hong Kong
Link luật: https://boardgamegeek.com/boardgame/156129/deception-murder-in-hong-kong/files

- Một người là Kẻ sát nhân, những người còn lại là Điều tra viên cần tìm ra hung thủ, hung khí và manh mối.
- Kẻ sát nhân bí mật chọn 1 bài Hung khí và 1 bài Manh mối từ bài của mình, nhưng Pháp y biết đáp án và sẽ giúp tìm ra.
- Pháp y không được nói, chỉ đặt các miếng gợi ý lên các thẻ cảnh trạng để dẫn đường.
- Điều tra viên thảo luận, đọc bài của nhau và đoán xem ai là hung thủ.
- Mỗi người chỉ có một lần buộc tội, nêu rõ tên Kẻ sát nhân, Hung khí và Manh mối; đúng cả ba thì thắng.
- Nếu không ai buộc tội đúng sau 3 vòng, Kẻ sát nhân thắng.

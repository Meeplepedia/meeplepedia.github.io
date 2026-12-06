# Phúc Bảo: luật tóm tắt cho 10 game

## Việc cần làm

- Chọn **10 game** trong **STT 51–100** (xem STT và tên game trong `docs/boardgame.xlsx`, sheet "Danh sách game").
- Mỗi game: tìm **link sách luật (PDF)** và viết **"Luật trong 1 phút"** gồm 5–7 câu ngắn.
- Chỉ sửa **file này**, không sửa file của người khác (để push không bị xung đột).
- **Hạn: 20:00 ngày 10/11.** Xong thì chạy:

```
git pull
git add rulebooks
git commit -m "Luật tóm tắt của Phúc Bảo"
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

## 052 Sheriff of Nottingham
Link luật: https://cmon-files.s3.amazonaws.com/pdf/assets_item/resource/204/Rulebook.pdf

- Mỗi người là một thương nhân tìm cách tuồn hàng hóa vào thành Nottingham; ai giàu nhất khi kết thúc là người thắng.
- Mỗi vòng, một người đóng vai Cảnh sát trưởng (Sheriff), những người còn lại là thương nhân đem hàng vào chợ.
- Thương nhân bí mật xếp 1 đến 5 lá bài vào túi khóa kín, rồi khai báo với Cảnh sát trưởng (phải khai đúng số lượng và chỉ được khai duy nhất một món hàng hợp pháp).
- Cảnh sát trưởng quyết định cho qua hoặc mở túi kiểm tra; thương nhân được quyền thương lượng, hối lộ tiền hoặc lời hứa để không bị khám túi.
- Nếu Cảnh sát trưởng khám mà thương nhân khai thật, Cảnh sát trưởng phải đền tiền phạt; nếu bắt quả tang nói dối, hàng vi phạm bị tịch thu và thương nhân phải nộp phạt.
- Hàng hợp pháp mang trót lọt được bày công khai tính điểm và tranh thưởng Vua buôn hàng; hàng cấm giấu kín đem lại số tiền rất lớn cuối game.
- Game kết thúc khi mọi người đều làm Cảnh sát trưởng đủ số lượt (thường là 2 lần); ai có tổng tiền mặt, điểm hàng hóa và điểm thưởng cao nhất sẽ chiến thắng.

### Luật đầy đủ:

#### Thành phần
- 216 lá bài hàng hóa gồm: 144 lá hàng hợp pháp (48 Táo giá trị 2/phạt 1, 36 Phô mai giá trị 3/phạt 2, 36 Bánh mì giá trị 3/phạt 2, 24 Gà giá trị 4/phạt 2), 60 lá hàng cấm (22 Tiêu giá trị 6/phạt 4, 21 Rượu mật giá trị 7/phạt 4, 12 Lụa giá trị 8/phạt 4, 5 Nỏ giá trị 9/phạt 4) và 12 lá hàng Hoàng gia.
- 110 đồng tiền vàng (mệnh giá 1, 5, 20 và 50).
- 5 sạp hàng thương nhân, 5 túi vải bấm khuy và 1 thẻ đánh dấu Cảnh sát trưởng.
- Chơi từ 3 đến 5 người.

#### Chuẩn bị
1. Bỏ 12 lá hàng Hoàng gia ra khỏi bộ bài nếu mới chơi làm quen (chơi 3 người thì bỏ thêm toàn bộ các lá có ký hiệu `4+`).
2. Xáo phần bài còn lại thành chồng bài rút úp giữa bàn, rồi lật 5 lá lên mỗi bên để tạo 2 chồng bài bỏ ngửa đối xứng hai bên.
3. Phát cho mỗi người 1 sạp hàng, 1 túi vải cùng màu, 50 đồng tiền vàng và chia 6 lá bài úp làm bài trên tay.
4. Người có nhiều tiền mặt thật trong ví nhất (hoặc chọn ngẫu nhiên) nhận thẻ Cảnh sát trưởng cho vòng đầu tiên.

#### Mục tiêu
- Thu về tổng số tiền và điểm hàng hóa cao nhất sau khi toàn bộ người chơi hoàn thành đủ số lượt làm Cảnh sát trưởng.

#### Một lượt chơi
1. **Chợ hàng (Market):** Theo chiều kim đồng hồ từ bên trái Cảnh sát trưởng, mỗi thương nhân được bỏ tối đa 5 lá trên tay vào một hoặc cả hai chồng bài bỏ (để úp tạm, xong mới lật ngửa lên đỉnh chồng bỏ) rồi rút lại đúng số lá đã bỏ từ chồng rút hoặc từ đỉnh các chồng bỏ đang lộ; kết thúc pha này, ai cũng phải giữ đúng 6 lá trên tay.
2. **Xếp túi (Load the Bag):** Mỗi thương nhân bí mật cho từ 1 đến 5 lá bài trên tay vào túi của mình và bấm khóa lại (không bắt buộc phải có hàng giống nhau).
3. **Khai báo (Declaration):** Lần lượt từng thương nhân nhìn thẳng vào Cảnh sát trưởng và khai báo số hàng trong túi; bắt buộc phải nói đúng tổng số lá trong túi và chỉ được khai tên đúng 1 loại hàng hợp pháp (ví dụ: "3 ổ bánh mì"), dù bên trong có thể giấu hàng khác hoặc hàng cấm.
4. **Kiểm tra & Hối lộ (Inspection):** Cảnh sát trưởng chọn một trong hai cách với từng thương nhân: cho qua luôn (trả lại túi) hoặc dọa mở túi; thương nhân có quyền thương lượng bằng tiền vàng, hàng đã bày trên sạp hoặc hàng hợp pháp đang giấu trong túi để Cảnh sát trưởng đổi ý không mở túi.
5. **Tổng kết vòng (End of Round):** Nếu túi không bị mở, thương nhân lén giấu hàng cấm úp dưới góc riêng của sạp hàng và bày hàng hợp pháp ngửa lên sạp. Nếu Cảnh sát trưởng mở túi: người khai thật nhận lại toàn bộ hàng lên sạp và được Cảnh sát trưởng đền tổng tiền phạt ghi trên các lá đó; người nói dối bị tịch thu toàn bộ các lá không khớp lời khai vào chồng bài bỏ và phải nộp tổng tiền phạt của số lá bị tịch thu cho Cảnh sát trưởng (chỉ giữ lại các lá khớp lời khai). Sau đó mọi người rút bù lên đủ 6 lá trên tay và chuyển thẻ Cảnh sát trưởng theo chiều kim đồng hồ.

#### Kết thúc & tính điểm
- Với 4–5 người chơi, mỗi người làm Cảnh sát trưởng 2 lần (8 hoặc 10 vòng); với 3 người chơi, mỗi người làm 3 lần (9 vòng).
- Mở hết các lá hàng cấm đang úp và cộng tổng: tiền vàng còn lại + giá trị toàn bộ hàng hợp pháp + giá trị toàn bộ hàng cấm.
- Thưởng Vua và Hoàng hậu cho người có nhiều và nhiều thứ nhì từng loại hàng hợp pháp: Táo (20 / 10), Phô mai (15 / 10), Bánh mì (15 / 10), Gà (10 / 5). Nếu hòa hạng Nhất thì gộp thưởng Vua + Hoàng hậu chia đều (làm tròn xuống) và không trao giải Hoàng hậu; nếu hòa hạng Nhì thì chia đều thưởng Hoàng hậu (làm tròn xuống).
- Ai có tổng điểm cao nhất sẽ thắng; nếu hòa thì so ai có nhiều hàng hợp pháp hơn, tiếp theo là nhiều hàng cấm hơn.

#### Lỗi luật hay gặp
- Khai sai số lượng lá trong túi hoặc khai nhiều hơn một loại hàng (ví dụ khai "2 táo 1 gà") đều phạm luật: luôn phải khai đúng tổng số lá và đúng 1 loại hàng hợp pháp duy nhất.
- Tin vào lời hứa trả công ở các vòng sau: mọi thỏa thuận trao đổi tiền hoặc hàng hiện có trên bàn đều bắt buộc thực hiện nếu túi không bị mở, còn lời hứa về lượt sau ("vòng sau tôi sẽ không khám anh") thì không bị ràng buộc luật.
- Thương nhân thiếu tiền nộp phạt cho Cảnh sát trưởng không phải bị loại mà phải trả bằng hàng hóa trên sạp theo đúng giá trị (hoặc mất trắng nếu hết sạch).
- Ở pha Chợ hàng, nếu rút bài từ chồng bài bỏ rồi đổi ý muốn rút thêm thì không được lấy lại lá chính mình vừa bỏ xuống trước đó trong cùng lượt.

#### Mẹo cho người mới
- Thi thoảng hãy bỏ toàn bộ hàng thật vào túi nhưng giả vờ ngập ngừng hoặc trả giá hối lộ nhỏ để dụ Cảnh sát trưởng mở túi và mất tiền đền oan.
- Để ý kỹ xem đối thủ vừa nhặt lá gì trên đỉnh chồng bài bỏ: đó là manh mối rõ nhất để Cảnh sát trưởng đoán họ đang gom loại hàng nào.
- Đừng ôm quá nhiều hàng cấm mà bỏ qua thưởng Vua/Hoàng hậu, vì 15–20 điểm thưởng của hàng hợp pháp rất dễ xoay chuyển cục diện cuối ván.

## 053 Coup
Link luật: https://boardgamegeek.com/boardgame/131357/coup/files

- Bạn là người đứng đầu một gia tộc quyền lực trong một thành phố suy đồi; ai là người sống sót cuối cùng sẽ giành chiến thắng.
- Mỗi người khởi đầu với 2 đồng tiền và 2 lá bài nhân vật úp bí mật (tượng trưng cho 2 mạng sống / tầm ảnh hưởng).
- Đến lượt, bạn thực hiện 1 hành động: lấy tiền (Thu nhập, Viện trợ), ám sát, đảo chính (Coup), hoặc tuyên bố nhận năng lực của một nhân vật.
- Bạn có thể nói dối mình có bất kỳ nhân vật nào để hưởng lợi; nếu bị người khác thách thức mà không chìa đúng lá bài đó, bạn mất 1 mạng; ngược lại, kẻ thách thức sai sẽ mất 1 mạng.
- Một số nhân vật có khả năng chặn đòn của đối thủ (như Nữ bá tước chặn Ám sát); hành động chặn đòn này cũng có thể bị thách thức và lật tẩy tương tự.
- Khi tích lũy đủ 7 tiền bạn có thể đảo chính, và khi đạt 10 tiền bạn bắt buộc phải đảo chính để loại bỏ ngay 1 mạng của đối thủ mà không thể bị chặn hay lật tẩy.
- Ai bị lật hết cả 2 lá nhân vật sẽ bị loại khỏi bàn chơi ngay lập tức; người duy nhất còn giữ được nhân vật úp là người chiến thắng.

### Luật đầy đủ:

#### Thành phần
- 15 lá nhân vật (gồm 5 vai trò, mỗi vai trò 3 lá: Công tước / Duke, Sát thủ / Assassin, Thuyền trưởng / Captain, Đại sứ / Ambassador, Nữ bá tước / Contessa).
- 50 đồng tiền vàng (Kho bạc chung) và 6 thẻ tóm tắt hành động.
- Chơi từ 2 đến 6 người.

#### Chuẩn bị
1. Phát cho mỗi người 1 thẻ tóm tắt hành động và 2 đồng tiền vàng từ Kho bạc chung.
2. Xáo kỹ 15 lá nhân vật rồi chia úp cho mỗi người 2 lá (mỗi lá tượng trưng cho 1 tầm ảnh hưởng / 1 mạng sống; chỉ chủ nhân được xem).
3. Đặt số bài còn thừa úp giữa bàn làm chồng bài Triều đình (Court deck), đặt Kho bạc bên cạnh.
4. Chọn ngẫu nhiên người đi đầu rồi chơi theo chiều kim đồng hồ.

#### Mục tiêu
- Loại bỏ toàn bộ tầm ảnh hưởng của các đối thủ và trở thành người cuối cùng còn giữ ít nhất 1 lá nhân vật úp.

#### Một lượt chơi
1. **Kiểm tra giới hạn tiền:** Nếu đầu lượt bạn đang giữ từ **10 đồng trở lên**, bạn bắt buộc phải thực hiện hành động Đảo chính (Coup) và không được chọn hành động khác.
2. **Chọn đúng 1 hành động:** Tuyên bố sử dụng 1 hành động chung (Thu nhập +1 đồng, Viện trợ nước ngoài +2 đồng, hoặc Đảo chính trả 7 đồng để bắt 1 người bỏ 1 lá nhân vật — không thể bị chặn hay thách thức) hoặc tuyên bố sử dụng năng lực của 1 nhân vật bất kỳ (dù bạn có lá đó hay đang nói dối): Công tước lấy +3 đồng thuế; Sát thủ trả 3 đồng để ám sát 1 người; Thuyền trưởng cướp 2 đồng từ 1 người; Đại sứ rút 2 lá từ chồng Triều đình, đổi bài trên tay nếu muốn rồi trả lại 2 lá và xáo chồng Triều đình.
3. **Thách thức (Challenge):** Trước khi hành động diễn ra, bất kỳ người nào cũng có quyền hô thách thức người vừa tuyên bố dùng nhân vật. Nếu người bị thách thức chứng minh được bằng cách lật đúng lá đó, kẻ thách thức mất ngay 1 mạng; người vừa lật bài xáo lá đó vào chồng Triều đình và rút 1 lá mới thay thế rồi tiếp tục thực hiện hành động. Nếu không lật được đúng lá, người nói dối mất ngay 1 mạng và hành động bị hủy (tiền đã trả cho Sát thủ được hoàn lại).
4. **Chặn đòn (Counteraction):** Với các hành động có thể bị chặn (Công tước chặn Viện trợ nước ngoài; Nữ bá tước chặn Ám sát; Thuyền trưởng hoặc Đại sứ chặn Cướp tiền), người bị nhắm tới (hoặc bất kỳ ai khi chặn Viện trợ) có thể tuyên bố giữ nhân vật chặn đòn. Lời tuyên bố chặn đòn này cũng có thể bị thách thức tương tự bước 3.

#### Kết thúc & tính điểm
- Bất cứ khi nào mất 1 tầm ảnh hưởng, bạn tự chọn 1 lá úp của mình để lật ngửa trước mặt; lá đã lật mất hoàn toàn tác dụng đến hết ván.
- Khi cả 2 lá nhân vật đều bị lật ngửa, bạn bị loại ngay lập tức và trả toàn bộ số tiền đang giữ về Kho bạc.
- Ván đấu kết thúc ngay khi chỉ còn 1 người chơi có ít nhất 1 lá nhân vật úp; người đó giành chiến thắng.

#### Lỗi luật hay gặp
- Quên luật bắt buộc Đảo chính khi đang cầm từ 10 đồng trở lên ở đầu lượt.
- Bị Nữ bá tước chặn Ám sát xong lại đòi lấy lại 3 đồng: nếu Sát thủ bị **chặn đòn** thành công thì 3 đồng đã bỏ ra vẫn bị mất (chỉ được hoàn 3 đồng nếu bị **thách thức** thất bại trước khi bước sang pha chặn đòn).
- Thách thức nhầm Sát thủ: nếu bạn là mục tiêu của Ám sát mà hô thách thức và thua, bạn mất 1 mạng vì thách thức sai **và** tiếp tục mất thêm 1 mạng nữa vì đòn Ám sát vẫn trúng đích (mất luôn cả 2 mạng trong 1 lượt).
- Lật bài chứng minh xong quên xáo lại vào chồng bài Triều đình mà giữ nguyên trên tay làm lộ bài cho cả bàn.

#### Mẹo cho người mới
- Mở đầu bằng việc tự nhận mình có Công tước để lấy +3 đồng giúp tăng tốc tích tiền, vì đầu ván ít người dám mạo hiểm thách thức khi cả hai mạng còn nguyên.
- Nếu thực sự đang cầm Nữ bá tước, đừng vội phản ứng sớm mà hãy để kẻ cầm Sát thủ tốn 3 đồng xong rồi mới chặn đòn.
- Hãy chú ý ghi nhớ những lá đã bị lật ngửa trên bàn (mỗi nhân vật chỉ có đúng 3 lá trong bộ bài) để bắt bài những người đang nói dối.

## 056 The Crew: The Quest for Planet Nine
Link luật: https://boardgamegeek.com/boardgame/284083/the-crew-the-quest-for-planet-nine/files

- Tất cả người chơi cùng hợp tác trong vai các phi hành gia vượt qua 50 nhiệm vụ không gian để tìm kiếm Hành tinh Thứ Chín bí ẩn.
- Trò chơi sử dụng cơ chế đánh bài ăn chốt (trick-taking): người đi đầu đánh 1 lá màu, những người sau bắt buộc phải theo màu đó nếu có; người đánh lá bài cùng màu lớn nhất (hoặc lá Tên lửa - chất chủ) sẽ ăn vòng bài đó.
- Mỗi nhiệm vụ đưa ra các mục tiêu cụ thể, yêu cầu một phi hành gia nhất định phải ăn được chính xác các lá bài quy định trong suốt ván bài.
- Người chơi không được nói ra hay cho đồng đội xem bài trên tay; mỗi ván mỗi người chỉ được dùng 1 token liên lạc vô tuyến để báo hiệu duy nhất một lần về lá bài cao nhất, thấp nhất hoặc duy nhất của một màu.
- Người nắm giữ lá bài Tên lửa số 4 sẽ làm Đội trưởng, được đi lá bài đầu tiên và ưu tiên chọn thẻ nhiệm vụ trước.
- Cả đội cùng chiến thắng màn chơi nếu hoàn thành toàn bộ mục tiêu nhiệm vụ; nếu có bất kỳ thành viên nào vô tình ăn nhầm lá bài của đồng đội thì cả đội thất bại ngay lập tức.

## 057 Century: Spice Road
Link luật: https://boardgamegeek.com/boardgame/209685/century-spice-road/files

- Người chơi nhập vai các thương nhân dẫn đầu đoàn lữ hành trên Con đường Tơ lụa, cạnh tranh tích lũy điểm chiến thắng từ các thẻ đơn hàng gia vị.
- Có 4 loại gia vị theo thứ tự giá trị tăng dần: Vàng (nghệ), Đỏ (ớt), Xanh lá (bạch đậu khấu) và Nâu (quế); xe kéo của mỗi người chỉ chứa tối đa 10 viên gia vị.
- Đến lượt, bạn chọn thực hiện duy nhất 1 trong 4 hành động: đánh 1 lá bài trên tay (lấy hoặc nâng cấp gia vị), mua 1 lá bài mới từ thị trường, nghỉ ngơi để thu toàn bộ bài đã đánh về tay, hoặc hoàn thành 1 đơn hàng.
- Để mua bài mới từ hàng chờ, bạn phải đặt 1 viên gia vị lên mỗi lá bài đứng trước lá bạn muốn lấy.
- Để hoàn thành đơn hàng, bạn trả lại kho chung đúng số lượng và màu sắc gia vị theo yêu cầu của thẻ điểm trên bàn, rồi lấy thẻ đó kèm tiền xu thưởng (nếu có).
- Game kết thúc sau vòng đấu mà có người gom đủ 5 thẻ đơn hàng (hoặc 6 thẻ trong ván 2-3 người); ai có tổng điểm từ thẻ đơn hàng, tiền xu và gia vị thừa cao nhất sẽ chiến thắng.

### Luật đầy đủ:

#### Thành phần
- 43 thẻ Thương nhân (Merchant cards) và 10 thẻ Thương nhân khởi đầu (2 lá mỗi người: Tạo 2 Vàng và Nâng cấp 2 bậc).
- 36 thẻ Điểm / Đơn hàng (Point cards).
- 5 thẻ Đoàn lữ hành (Caravan cards, sức chứa tối đa 10 viên gia vị) và 4 bát đựng 105 viên gia vị gỗ theo thứ tự giá trị tăng dần: Vàng (Nghệ), Đỏ (Ớt), Xanh lá (Bạch đậu khấu), Nâu (Quế).
- 20 đồng xu thưởng bằng kim loại: 10 xu Vàng (3 điểm) và 10 xu Bạc (1 điểm).
- Chơi từ 2 đến 5 người.

#### Chuẩn bị
1. Phát cho mỗi người 1 thẻ Đoàn lữ hành và bộ 2 thẻ khởi đầu giống nhau (cầm trên tay).
2. Xáo 36 thẻ Điểm rồi lật ngửa 5 thẻ thành 1 hàng giữa bàn; đặt `2 × số người chơi` đồng xu Vàng lên trên thẻ Điểm ngoài cùng bên trái (vị trí 1) và `2 × số người chơi` đồng xu Bạc lên thẻ thứ 2 từ trái sang.
3. Xáo 43 thẻ Thương nhân rồi lật ngửa 6 thẻ thành 1 hàng song song bên dưới hàng thẻ Điểm.
4. Chia ngẫu nhiên thẻ Đoàn lữ hành có ký hiệu người đi trước để xác định thứ tự vòng, rồi phát gia vị khởi đầu lên thẻ Đoàn lữ hành: người thứ 1 nhận 3 Vàng; người thứ 2 và 3 nhận 4 Vàng; người thứ 4 và 5 nhận 3 Vàng và 1 Đỏ.

#### Mục tiêu
- Tích lũy tổng điểm chiến thắng cao nhất từ các thẻ Đơn hàng đã đổi, đồng xu thưởng và các viên gia vị bậc cao còn sót lại.

#### Một lượt chơi
Đến lượt, bạn thực hiện đúng **1 trong 4 hành động** sau:
1. **Đánh bài (Play):** Đặt ngửa 1 lá từ tay xuống trước mặt và thực hiện hiệu ứng: lá Tạo gia vị cho phép lấy thẳng gia vị từ kho; lá Nâng cấp cho phép nâng từng bậc gia vị hiện có (Vàng → Đỏ → Xanh lá → Nâu), có thể chia bước nâng cho nhiều viên khác nhau; lá Trao đổi cho phép đổi đúng tỉ lệ ghi trên bài và **được lặp lại nhiều lần** trong cùng một lần đánh miễn đủ nguyên liệu trả.
2. **Mua bài Thương nhân (Acquire):** Chọn 1 trong 6 lá đang mở; lá đầu tiên bên trái miễn phí, muốn lấy lá thứ k từ trái sang thì phải đặt 1 viên gia vị bất kỳ từ xe của mình lên từng lá đứng trước nó, sau đó lấy lá đó (kèm toàn bộ viên gia vị đang nằm sẵn trên lá đó nếu có) lên tay, dồn các lá còn lại sang trái và lật thêm 1 lá mới ở cuối hàng.
3. **Nghỉ ngơi (Rest):** Thu toàn bộ các lá Thương nhân đã đánh ngửa trước mặt về lại trên tay.
4. **Hoàn thành Đơn hàng (Claim):** Trả về bát chung đúng số lượng và màu sắc gia vị ghi trên 1 trong 5 thẻ Điểm đang mở để lấy thẻ đó úp trước mặt; nếu lấy thẻ ở vị trí 1 hoặc 2 thì nhận kèm 1 xu Vàng hoặc xu Bạc đặt phía trên (khi hết xu Vàng, chồng xu Bạc lập tức dời sang vị trí 1), sau đó dồn hàng sang trái và lật bù thẻ mới.
5. **Kiểm tra sức chứa cuối lượt:** Xe kéo chỉ chứa tối đa 10 viên gia vị; nếu thừa phải trả bớt phần dư về bát chung trước khi chuyển lượt theo chiều kim đồng hồ.

#### Kết thúc & tính điểm
- Khi có người hoàn thành thẻ Điểm thứ **5** (với 4–5 người chơi) hoặc thứ **6** (với 2–3 người chơi), ván đấu kích hoạt kết thúc nhưng cả bàn vẫn chơi nốt vòng hiện tại để ai cũng có số lượt bằng nhau.
- Cộng tổng điểm gồm: điểm in trên các thẻ Đơn hàng đã đổi + 3 điểm mỗi xu Vàng + 1 điểm mỗi xu Bạc + 1 điểm cho mỗi viên gia vị Đỏ, Xanh lá hoặc Nâu còn lại trên xe.
- Ai nhiều điểm nhất sẽ thắng; nếu hòa điểm, người ngồi đi sau cùng theo thứ tự lượt thắng.

#### Lỗi luật hay gặp
- Quên tính **10 viên tối đa** vào cuối lượt khiến xe kéo tích trữ quá nhiều gia vị mà không bỏ bớt.
- Tính nhầm gia vị Vàng ở cuối ván: các viên màu Vàng có giá trị **0 điểm** khi tổng kết (chỉ Đỏ, Xanh lá và Nâu mới được tính 1 điểm/viên).
- Tưởng lá Trao đổi chỉ đổi được 1 lần mỗi lượt: thực tế bạn được kích hoạt mũi tên trao đổi bao nhiêu lần tùy thích trong cùng một lượt đánh bài đó.
- Dừng ván ngay lập tức khi có người đủ 5 hoặc 6 thẻ mà quên cho những người đi sau chơi hết vòng cuối.

#### Mẹo cho người mới
- Đầu ván hãy ưu tiên mua một thẻ Tạo nhiều gia vị (3–4 viên) hoặc thẻ Trao đổi cho ra gia vị Xanh lá/Nâu nhanh để giảm số lần phải Nghỉ ngơi.
- Quan sát màu gia vị của người bên cạnh đang tích: nếu họ sắp lấy một thẻ Điểm giá trị cao ở vị trí 1, hãy tranh thủ đổi sớm để lấy thêm 3 điểm từ đồng xu Vàng.
- Canh lúc mua thẻ Thương nhân ở giữa hàng đang được người khác đặt sẵn 2–3 viên gia vị lên trên — vừa có bài mạnh vừa lời thêm nguyên liệu miễn phí.

## 070 One Night Ultimate Werewolf
Link luật: https://cdn.shopify.com/s/files/1/0740/4855/files/ONUW_rules-updated_for_BGG.pdf

- Trò chơi ẩn vai diễn ra trong duy nhất một đêm và một ngày; phe Dân làng tìm cách treo cổ ít nhất một Sói, còn phe Sói cố gắng ẩn mình để sống sót.
- Mỗi người được chia bí mật 1 lá bài nhân vật úp trước mặt, và có thêm 3 lá bài thừa đặt úp ở giữa bàn.
- Ban đêm, tất cả nhắm mắt ngủ (sử dụng ứng dụng điện thoại hỗ trợ); từng vai trò lần lượt thức dậy thực hiện năng lực bí mật như xem bài người khác, hoán đổi bài hoặc tráo bài giữa hai người.
- Ban ngày, mọi người thức giấc và không được xem lại lá bài trước mặt mình (vốn có thể đã bị tráo đổi trong đêm); cả bàn cùng thảo luận, tra hỏi và đánh lừa nhau trong thời gian giới hạn.
- Hết giờ thảo luận, tất cả đồng thời đếm 1-2-3 và chỉ tay vào người mình muốn xử tử; người nhận được nhiều phiếu nhất (tối thiểu 2 phiếu) sẽ bị treo cổ.
- Phe Dân làng thắng nếu có ít nhất một Sói bị treo cổ; phe Sói thắng nếu không có Sói nào chết; nếu không có ai là Sói và cả bàn hòa phiếu không ai chết thì Dân làng cũng chiến thắng.

## 071 Lisboa
Link luật: https://boardgamegeek.com/boardgame/161533/lisboa/files

- Bạn là các quý tộc Bồ Đào Nha chung tay tái thiết thủ đô Lisboa sau thảm họa kép năm 1755 (động đất, sóng thần và hỏa hoạn) để tích lũy tóc giả (điểm chiến thắng).
- Mỗi lượt, bạn chọn đánh 1 lá bài từ tay vào bảng cá nhân (để nhận tiền hoặc năng lực triều đình) hoặc đánh vào bàn cờ chính (để diện kiến Hoàng gia hoặc quy hoạch thành phố).
- Các hành động Hoàng gia cho phép bạn yết kiến Nhà vua, Hầu tước hoặc Đức Thượng phụ nhằm xin giấy phép xây dựng, mở xưởng sản xuất, điều tàu buôn hoặc chiêu mộ giáo sĩ.
- Sử dụng tài nguyên và giấy phép đã thu thập để xây dựng các tòa nhà thương mại trên bản đồ thành phố theo mạng lưới đường phố Baixa Pombalina.
- Khi một người chơi yết kiến Hoàng gia, những người chơi khác có thể chi trả điểm Ảnh hưởng để "theo chân" hành động đó ngay trong lượt của đối phương.
- Game kết thúc khi một người xây xong 4 bộ công trình thương mại hoặc rút cạn 2 chồng bài; người tích lũy nhiều tóc giả nhất từ bất động sản, tàu thuyền và các sắc lệnh tôn giáo sẽ chiến thắng.

## 072 On Mars
Link luật: https://boardgamegeek.com/boardgame/184267/on-mars/files

- Người chơi đại diện cho các tập đoàn không gian khai phá Sao Hỏa, cạnh tranh Điểm Cơ Hội (OP) bằng cách xây dựng và phát triển thuộc địa đầu tiên của nhân loại.
- Bàn chơi chia thành hai nửa riêng biệt: Không gian Quỹ đạo (Orbit) và Bề mặt Sao Hỏa (Surface); bạn chỉ được làm các hành động thuộc nửa khu vực mà phi thuyền của bạn đang hiện diện.
- Di chuyển qua lại giữa Quỹ đạo và Mặt đất theo lịch trình bay của tàu con thoi, sau đó đặt công nhân và điều khiển robot để đào quặng, khai thác tài nguyên và mở rộng công trình.
- Cùng nhau xây dựng và nâng cấp 5 loại công trình sự sống thiết yếu (nước, năng lượng, nhà kính, oxy và khu dân cư) để gia tăng chỉ số sinh tồn LSS của thuộc địa.
- Tuyển mộ các Nhà khoa học để mở khóa hành động độc quyền và thực hiện các hợp đồng nhiệm vụ nhằm tối ưu hóa điểm số.
- Trò chơi kết thúc khi toàn bộ thuộc địa Sao Hỏa đạt trạng thái tự cấp tự túc hoàn toàn (chỉ số LSS đạt ngưỡng tối đa); ai tích lũy được nhiều Điểm Cơ Hội nhất sẽ giành chiến thắng.

## 077 Catan: Starfarers
Link luật: https://www.catan.com/sites/default/files/2021-06/catan_starfarers_rulebook_eng_190823s_0_0.pdf

- Khám phá thiên hà Catan rộng lớn, định cư trên các hành tinh xa xôi và thiết lập liên minh với các chủng tộc ngoài hành tinh để đạt 15 điểm chiến thắng.
- Mỗi người sở hữu một mô hình tàu mẹ (Mothership); lắc tàu mẹ để các viên bi lăn xuống xác định tốc độ bay của hạm đội và kích hoạt các biến cố ngẫu nhiên.
- Đầu lượt, đổ xúc xắc để sản xuất tài nguyên (gỗ, quặng, ngũ cốc, thực phẩm, carbon) cho các thuộc địa và trạm không gian có số tương ứng; người ít điểm hơn được nhận tài nguyên hỗ trợ từ ngân hàng.
- Sử dụng tài nguyên để nâng cấp tàu mẹ (lắp thêm pháo laser, động cơ đẩy, khoang chở hàng), chế tạo tàu thám hiểm, mở rộng thuộc địa và trạm không gian mới.
- Khi lắc ra bi đen, bạn rút thẻ sự kiện ngẫu nhiên: chiến đấu chống lại hải tặc không gian, giúp đỡ phi thuyền gặp nạn hoặc giao thương hòa bình.
- Xây dựng trạm thương mại tại các tiền đồn ngoài hành tinh để kết đồng minh với 4 chủng tộc độc đáo và nhận các đặc quyền vĩnh viễn mạnh mẽ.
- Trò chơi kết thúc ngay lập tức khi một người chơi đạt đủ 15 điểm chiến thắng từ thuộc địa, trạm không gian và danh hiệu liên minh.

## 084 Ark Nova
Link luật: https://boardgamegeek.com/boardgame/342942/ark-nova/files

- Người chơi lên kế hoạch và thiết kế một sở thú hiện đại theo chuẩn khoa học, tài trợ các dự án bảo tồn thiên nhiên để đạt điểm số cao nhất.
- Mỗi người quản lý 5 thẻ hành động (Thẻ bài, Xây dựng, Động vật, Hiệp hội, Tài trợ) xếp ở 5 ô vị trí từ 1 đến 5; vị trí của thẻ quyết định độ mạnh của hành động, và sau khi dùng thẻ sẽ tụt về vị trí 1.
- Xây dựng chuồng thú bằng cách ghép các mảnh ghép đa giác lên bản đồ sở thú cá nhân sao cho thỏa mãn điều kiện kề cận sông hồ hoặc vách đá.
- Đưa động vật vào chuồng bằng cách trả tiền và đáp ứng điều kiện kích thước chuồng cũng như các biểu tượng yêu cầu; động vật mang lại điểm Thu hút và Danh tiếng.
- Cử nhân viên tham gia các dự án bảo tồn tại Hiệp hội để đẩy tăng điểm Bảo tồn và mở khóa nâng cấp thẻ hành động lên cấp 2 (mặt xanh).
- Game kết thúc khi điểm Thu hút (chạy theo chiều kim đồng hồ) và điểm Bảo tồn (chạy ngược chiều) của một người gặp nhau; người có khoảng cách giao thoa điểm số cao nhất sau vòng cuối sẽ chiến thắng.

## 085 Wingspan
Link luật: https://stonemaiergames.com/games/wingspan/rules/

- Người chơi là các nhà nghiên cứu chim tìm cách phát hiện và thu hút những loài chim đẹp nhất vào 3 sinh cảnh: Rừng, Đồng cỏ và Đầm lầy trong khu bảo tồn của mình.
- Trò chơi diễn ra trong 4 vòng; đến lượt, bạn đặt 1 khối hành động để chọn 1 trong 4 việc: Đưa 1 lá chim vào khu bảo tồn, Lấy thức ăn từ khay xúc xắc (Rừng), Đẻ trứng trên các lá chim (Đồng cỏ), hoặc Rút lá bài chim mới (Đầm lầy).
- Khi kích hoạt một sinh cảnh, bạn sẽ lần lượt kích hoạt sức mạnh (màu nâu) của toàn bộ các lá chim đã đưa vào sinh cảnh đó từ phải sang trái, tạo nên chuỗi liên hoàn (engine building).
- Để đưa chim vào khu bảo tồn, bạn phải trả đủ lượng thức ăn (sâu, hạt, quả, cá, chuột) tương ứng và trả thêm trứng nếu đặt ở các ô xa hơn.
- Cuối mỗi vòng, mọi người so sánh tiến độ để nhận điểm thưởng theo mục tiêu chung của vòng đấu đó.
- Sau 4 vòng, trò chơi kết thúc; tính tổng điểm từ giá trị lá chim, thẻ nhiệm vụ bí mật, mục tiêu vòng, số trứng đã đẻ, mồi lưu trữ và các lá bài giấu dưới cánh chim; ai nhiều điểm nhất sẽ chiến thắng.

### Luật đầy đủ:

#### Thành phần
- 170 lá bài Chim độc nhất, 26 thẻ Nhiệm vụ bí mật (Bonus cards) và 5 bảng Khu bảo tồn cá nhân (gồm 3 hàng sinh cảnh: Rừng, Đồng cỏ, Đầm lầy).
- 1 tháp gieo xúc xắc tổ chim (Birdfeeder), 5 viên xúc xắc thức ăn đặc biệt và 1 khay đựng 3 lá chim lật ngửa.
- 103 thẻ thức ăn (Sâu bọ, Hạt, Cá, Quả mọng, Chuột), 75 quả trứng nhựa và 40 khối hành động bằng gỗ (8 khối mỗi màu cho tối đa 5 người).
- 1 bảng Mục tiêu chung 2 mặt (mặt xanh lá cạnh tranh thứ hạng / mặt xanh dương tính theo số lượng), 8 miếng Mục tiêu 2 mặt, 1 thẻ người đi trước và sổ ghi điểm.

#### Chuẩn bị
1. Xáo 170 lá Chim thành chồng bài rút và lật ngửa 3 lá lên khay chim chung; gieo cả 5 xúc xắc thức ăn vào trong tháp tổ chim.
2. Chọn mặt bảng Mục tiêu (nên dùng mặt xanh lá hoặc mặt xanh dương thống nhất từ đầu), đặt ngẫu nhiên 4 miếng Mục tiêu vào 4 ô vòng đấu và úp phần còn lại.
3. Phát cho mỗi người 1 bảng Khu bảo tồn, 8 khối hành động cùng màu, 5 lá Chim ngẫu nhiên, 2 thẻ Nhiệm vụ bí mật và 5 thẻ thức ăn (mỗi loại 1 thẻ).
4. Mỗi người xem 5 lá Chim khởi đầu và chọn giữ lại bao nhiêu lá tùy ý, nhưng cứ giữ **1 lá Chim phải bỏ đi 1 thẻ thức ăn** (tổng số lá Chim + thẻ thức ăn giữ lại luôn bằng 5); đồng thời xem 2 thẻ Nhiệm vụ và giữ lại đúng 1 thẻ.
5. Chọn người đi đầu và bắt đầu Vòng 1.

#### Mục tiêu
- Đạt tổng điểm cao nhất sau 4 vòng chơi nhờ kết hợp lá chim, trứng, thức ăn lưu trữ, lá giấu dưới cánh, mục tiêu vòng và nhiệm vụ bí mật.

#### Một lượt chơi
Ván chơi gồm **4 vòng** với số lượt mỗi vòng giảm dần là **8 – 7 – 6 – 5 lượt** (vì hết mỗi vòng phải dùng 1 khối để đánh dấu điểm trên bảng Mục tiêu). Đến lượt, bạn đặt 1 khối hành động để chọn đúng **1 trong 4 việc** đầu tiên dưới đây:
1. **Thả một chú chim (Play a Bird):** Đặt khối hành động lên ô trên cùng của cột muốn thả chim (chim phải hợp với 1 trong 3 sinh cảnh ghi trên lá); trả đủ số thức ăn yêu cầu (có thể dùng 2 thức ăn bất kỳ thay cho 1 thức ăn thiếu), đồng thời trả thêm **trứng** tùy vị trí cột (cột 1: 0 trứng; cột 2–3: 1 trứng; cột 4–5: 2 trứng lấy từ bất kỳ lá chim nào đang có trên bảng). Sau đó bỏ khối hành động về nguồn dự trữ (hoặc sang ô cuối lượt) và kích hoạt ngay kỹ năng **màu trắng ("When Played")** nếu có.
2. **Lấy thức ăn (Gain Food — hàng Rừng):** Đặt khối vào ô trống đầu tiên bên trái của hàng Rừng để lấy số viên xúc xắc thức ăn từ tháp tổ chim tương ứng với biểu tượng ở ô đó (nếu ô có ký hiệu đổi thẻ, bạn có thể bỏ 1 lá trên tay để lấy thêm 1 thức ăn). Khi tháp trống rỗng hoặc tất cả viên xúc xắc còn lại trong tháp đều giống hệt nhau, bạn được quyền gieo lại cả 5 viên (riêng mặt `Sâu/Hạt` tính là 1 lựa chọn, nhưng nếu các mặt còn lại toàn `Sâu/Hạt` thì vẫn coi là giống nhau).
3. **Đẻ trứng (Lay Eggs — hàng Đồng cỏ):** Đặt khối vào ô trống đầu tiên của hàng Đồng cỏ để lấy số trứng tương ứng đặt lên các lá chim trên bảng sao cho không vượt quá sức chứa tổ tối đa của mỗi lá (có thể bỏ 1 thức ăn để đẻ thêm 1 trứng nếu ô cho phép).
4. **Rút thêm bài chim (Draw Bird Cards — hàng Đầm lầy):** Đặt khối vào ô trống đầu tiên của hàng Đầm lầy để rút số lá từ khay 3 lá ngửa hoặc chồng úp (có thể bỏ 1 trứng để rút thêm 1 lá nếu ô cho phép). Khay ngửa chỉ được lật bù vào cuối lượt của bạn.
5. **Kích hoạt chuỗi kỹ năng màu nâu:** Sau khi thực hiện hành động chính ở các mục 2, 3 hoặc 4, bạn trượt khối hành động từng bước từ **phải sang trái** trên hàng sinh cảnh đó và lần lượt kích hoạt (không bắt buộc) kỹ năng **màu nâu ("When Activated")** của mọi lá chim đã nằm sẵn trong hàng. Khi hết lượt của người này, chuyển sang người kế tiếp; kỹ năng **màu hồng ("Once Between Turns")** trên bàn của đối thủ chỉ được kích hoạt tối đa 1 lần giữa hai lượt của chính chủ lá đó.
6. **Kết thúc vòng:** Khi mọi người dùng hết khối hành động của vòng, đặt 1 khối vào bảng Mục tiêu để chốt thứ hạng vòng đó (khối này ở lại trên bảng Mục tiêu đến hết ván), vứt bỏ 3 lá trên khay chim và lật 3 lá mới, rồi chuyển thẻ người đi trước theo chiều kim đồng hồ.

#### Kết thúc & tính điểm
- Khi Vòng 4 kết thúc, cộng điểm theo 6 hạng mục: điểm lông vũ in trên toàn bộ lá chim đã đặt + điểm thẻ Nhiệm vụ bí mật + điểm Mục tiêu của 4 vòng + 1 điểm mỗi quả trứng đang nằm trên lá chim + 1 điểm mỗi thẻ thức ăn lưu trữ trên lá chim + 1 điểm mỗi lá bài giấu dưới cánh chim.
- Người có tổng điểm cao nhất thắng; nếu hòa, ai còn nhiều thẻ thức ăn dự trữ chưa dùng nhất sẽ thắng.

#### Lỗi luật hay gặp
- Quên trả thêm chi phí **1 hoặc 2 quả trứng** khi thả chim vào cột thứ 2 trở đi của sinh cảnh.
- Kích hoạt kỹ năng màu nâu theo chiều từ trái sang phải thay vì đúng luật là từ **phải sang trái** về đầu hàng.
- Quên đặt 1 khối hành động lên bảng Mục tiêu vào cuối mỗi vòng (dẫn đến vòng sau vẫn giữ nguyên số lượt cũ thay vì giảm từ 8 → 7 → 6 → 5).
- Kích hoạt kỹ năng màu hồng nhiều lần trong 1 vòng: mỗi lá màu hồng chỉ dùng được **tối đa 1 lần** trong khoảng thời gian giữa các lượt của chủ lá đó.
- Nghĩ rằng bắt buộc phải dùng hết các kỹ năng màu nâu trên hàng — thực tế mọi kỹ năng trên lá chim đều là tùy chọn (có thể bỏ qua nếu bất lợi).

#### Mẹo cho người mới
- Đầu ván hãy giữ lại 1–2 lá chim giá rẻ (tốn 1 thức ăn) đặt được ngay vào Rừng hoặc Đầm lầy để tăng tốc lấy nguyên liệu sớm.
- Nếu thấy mình thiếu nhiều loại thức ăn ở giữa ván, đừng quên quy tắc **đổi 2 thức ăn bất kỳ lấy 1 loại cần thiết** khi thả chim.
- Cuối Vòng 4 (khi các lượt cuối không còn đủ thời gian thả thêm chim mới), hành động Đẻ trứng ở hàng Đồng cỏ thường đem lại nhiều điểm chắc chắn nhất mỗi lượt.

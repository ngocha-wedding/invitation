# Hướng dẫn cấu hình và chỉnh sửa thiệp cưới online

## 1. Cấu trúc project

```
thiepcuoi/
├── index.html              ← toàn bộ thiệp (giao diện + tính năng)
├── google-apps-script.gs   ← script lưu xác nhận & lưu bút vào Google Sheet
├── HUONG-DAN.md            ← file này
├── images/                 ← đặt ảnh cưới vào đây
└── music/                  ← đặt file nhạc .mp3 vào đây
```

Hầu hết các thay đổi chỉ cần sửa **khối `CONFIG`** trong `index.html`. Mở file bằng VS Code (hoặc Notepad++), tìm dòng `CẤU HÌNH — sửa nội dung ở đây`.

> Lưu ý khi sửa: giữ nguyên dấu ngoặc kép `" "`, dấu phẩy `,` cuối mỗi dòng và các ngoặc `{ } [ ]`. Thiếu một dấu phẩy là thiệp sẽ trắng trang.

---

## 2. Thông tin cô dâu, chú rể

```js
groom: "Trần Minh Quân", groomShort: "Quân",
bride: "Lê Ngọc Anh",   brideShort: "Anh",
poem:  "Hạnh phúc là những điều bình dị mỗi ngày...",
quote: "Đi qua bao nhiêu nẻo đường, em là niềm vui bình yên nhất của anh.",
```

- `groomShort` / `brideShort`: tên gọi ngắn, dùng cho dòng "Quân & Anh" và chữ trên con dấu sáp (lấy chữ cái đầu).
- Muốn tên cô dâu đứng trước: đổi vị trí trong dòng `const both = ...` trong script.

## 3. Lịch trình sự kiện

```js
events: [
  { key:"gai", title:"Tiệc cưới nhà gái", date:"2027-01-16T18:00", arrive:"Đón khách từ 17:30",
    lunar:"Tức ngày 09 tháng Chạp năm Bính Ngọ", place:"Sảnh Ruby, ...",
    addr:"123 Đường Hoa Sữa, Long Biên, Hà Nội", map:"https://maps.app.goo.gl/..." },
  { ... sự kiện thứ hai ... }
],
```

- `date`: định dạng `NĂM-THÁNG-NGÀYTGIỜ:PHÚT`. Thứ trong tuần tự tính, không cần ghi.
- **Đồng hồ đếm ngược đếm tới sự kiện đầu tiên** trong danh sách.
- `lunar`: tự ghi ngày âm lịch, nhớ kiểm tra lại với lịch vạn niên.
- `map`: mở Google Maps → tìm địa điểm → Chia sẻ → Sao chép đường liên kết → dán vào.
- Chỉ có 1 sự kiện: xóa bớt một khối `{ ... }`. Có 3 sự kiện: thêm một khối (nhớ dấu phẩy ngăn cách). Form xác nhận tự cập nhật theo danh sách này.

## 4. Gia đình hai bên

```js
family: [
  { side:"NHÀ TRAI", dad:"Ông Trần Văn Hùng", mom:"Bà Nguyễn Thị Mai", addr:"Thiên Cầm, Hà Tĩnh" },
  { side:"NHÀ GÁI",  dad:"Ông Lê Đức Thành", mom:"Bà Phạm Thị Lan",   addr:"Long Biên, Hà Nội" }
],
```

## 5. Hộp mừng cưới (mã QR ngân hàng)

```js
banks: [
  { who:"CÔ DÂU", bank:"Techcombank", bin:"970407", acc:"1903xxxxxxxxx", name:"LE NGOC ANH" },
  { who:"CHÚ RỂ", bank:"Vietcombank", bin:"970436", acc:"0011xxxxxxxxx", name:"TRAN MINH QUAN" }
],
```

Mã QR **tự sinh theo chuẩn VietQR** từ `bin` + `acc`, quét được bằng mọi app ngân hàng, nội dung chuyển khoản mặc định là "Mung cuoi Quan & Anh".

| Ngân hàng | BIN |
|---|---|
| Vietcombank | 970436 |
| Techcombank | 970407 |
| BIDV | 970418 |
| VietinBank | 970415 |
| MB Bank | 970422 |
| ACB | 970416 |
| VPBank | 970432 |
| TPBank | 970423 |
| Sacombank | 970403 |
| Agribank | 970405 |

Ngân hàng khác: tìm "mã BIN [tên ngân hàng] VietQR".

**Bắt buộc: quét thử bằng app ngân hàng của bạn trước khi gửi thiệp**, kiểm tra hiện đúng tên chủ tài khoản. Sau đó xóa dòng chữ "Số tài khoản đang là số mẫu" (tìm `Số tài khoản đang là số mẫu` trong file và xóa cả thẻ `<p class="sample">...</p>`).

## 6. Ảnh cưới

1. Chép ảnh vào thư mục `images/`. Nên đặt tên không dấu, không khoảng trắng, ví dụ `bia.jpg`.
2. Khai báo đường dẫn trong `photos`:

```js
photos: {
  cover: "images/bia.jpg",       // ảnh trên bì thư (dọc 4:5)
  hero:  "images/chinh.jpg",     // ảnh lớn đầu thiệp (dọc 3:4)
  groom: "images/chu-re.jpg",    // chân dung chú rể (dọc 3:4)
  bride: "images/co-dau.jpg",    // chân dung cô dâu (dọc 3:4)
  love1: "images/l1.jpg", love2: "images/l2.jpg",   // mục "Mãi bên nhau"
  verse: "images/v1.jpg",        // ảnh nền câu thơ (dọc 4:5)
  end:   "images/ket.jpg",       // ảnh tròn cuối thiệp (vuông)
  gallery: ["images/p1.jpg", "images/p2.jpg", "images/p3.jpg"]   // album, thêm bao nhiêu cũng được
},
```

- Để trống `""` thì hiện ảnh mẫu màu hồng.
- **Nén ảnh trước khi đưa lên** (rộng ~1200px, dưới 400KB/ảnh) bằng https://squoosh.app hoặc https://tinypng.com để khách mở bằng 4G vẫn nhanh.
- Album xếp theo nhịp: ảnh 1, 4, 7... nằm ngang toàn khổ; các ảnh còn lại xếp 2 cột dọc. Nên chọn ảnh ngang cho các vị trí đó.

## 7. Nhạc

```js
playlist: [
  { title: "Tên bài hát 1", src: "music/bai1.mp3" },
  { title: "Tên bài hát 2", src: "music/bai2.mp3" }
],
builtinMusic: true,   // false = chỉ phát playlist của bạn, bỏ 3 bản nhạc hộp có sẵn
```

- Nhạc tự phát khi khách chạm con dấu mở thiệp (trình duyệt chỉ cho phát sau thao tác chạm).
- File mp3 nên dưới 5MB/bài (xuất 128kbps là đủ).
- Dùng bài hát có bản quyền trên trang công khai có thể bị khiếu nại; nhạc hộp tích hợp thì không lo vấn đề này.

## 8. Lời chúc bay & lưu bút

- `demoWishes`: lời chúc mẫu, **chỉ hiện khi chưa cấu hình `sheetUrl`**. Khi đã nối Google Sheet, thiệp chỉ hiện lời chúc thật. Có thể để `demoWishes: []`.
- Khách bật/tắt lời chúc bay bằng nút bong bóng chat ở cột nút nổi.

## 9. Lưu xác nhận tham dự & lưu bút vào Google Sheet

Không làm bước này thì xác nhận của khách **chỉ nằm trên máy khách**, bạn không xem được.

1. Tạo một Google Sheet mới (đặt tên ví dụ "Khách mời cưới").
2. Menu **Tiện ích mở rộng → Apps Script**.
3. Xóa code mẫu, dán toàn bộ nội dung `google-apps-script.gs`, bấm Lưu.
4. **Triển khai → Tùy chọn triển khai mới** → biểu tượng bánh răng → **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
5. Bấm Triển khai, cấp quyền (chọn tài khoản → Nâng cao → Đi tới dự án → Cho phép).
6. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`) và dán vào:

```js
sheetUrl: "https://script.google.com/macros/s/AKfy.../exec",
```

Kết quả: Sheet tự tạo 2 trang **XacNhan** (họ tên, nhà trai/gái, buổi tham dự, số người, lời nhắn, link khách) và **LuuBut**. Lời chúc trong Sheet sẽ hiện trên thiệp cho mọi khách.

- Muốn ẩn một lời chúc không phù hợp: xóa dòng đó trong Sheet.
- Nếu sửa script, phải **Triển khai → Quản lý các lần triển khai → Sửa → Phiên bản mới** thì thay đổi mới có hiệu lực.

## 10. Đưa thiệp lên mạng (GitHub Pages, miễn phí)

1. Tạo tài khoản https://github.com.
2. Tạo repository mới, ví dụ `thiepcuoi`, chọn **Public**.
3. **Add file → Upload files** → kéo thả toàn bộ nội dung thư mục (`index.html`, `images/`, `music/`...) → Commit.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
5. Sau 1–2 phút thiệp có địa chỉ: `https://<tên-tài-khoản>.github.io/thiepcuoi/`

Cập nhật sau này: upload đè file mới. Khách thấy bản cũ thì thêm `?v=2` vào cuối link để xóa bộ nhớ đệm.

Có thể dùng Netlify Drop (https://app.netlify.com/drop) thay thế: kéo cả thư mục vào là xong.

## 11. Tạo link mời riêng từng khách

1. Mở thiệp đã đưa lên mạng, thêm `#tao-link` vào cuối địa chỉ:
   `https://<tài-khoản>.github.io/thiepcuoi/#tao-link`
2. Chọn danh xưng + nhập tên, hoặc dán danh sách nhiều khách (mỗi dòng một người, có danh xưng: `Anh Tuấn`, `Gia đình Bác Lâm`).
3. Bấm **Tạo link** → **Sao chép** từng link gửi qua Zalo/Messenger.

Link có dạng `.../thiepcuoi/?g=Anh%20Tu%E1%BA%A5n`. Khách mở sẽ thấy "Kính gửi: Anh Tuấn", tên tự điền vào form xác nhận, và hộp thoại khi thoát gọi đúng tên. Link không có tên thì hiện "Quý khách".

Danh sách danh xưng sửa ở `titles` trong `CONFIG`.

## 12. Chỉnh sửa nâng cao

**Màu sắc** — đầu file, trong `:root`:

```css
--bg:   light-dark(#f3e6e3, #1d0d12);   /* nền ngoài thiệp (sáng, tối) */
--card: light-dark(#fffaf8, #2a141b);   /* nền thiệp */
--wine: light-dark(#8c1c2e, #e48a98);   /* màu chủ đạo: tiêu đề, nút */
--wineD:#8c1c2e;                        /* nền khối đếm ngược, nút đậm */
--gold: light-dark(#b08a52, #d9b67c);   /* màu điểm nhấn */
```

Giá trị đầu là chế độ sáng, giá trị sau là chế độ tối (máy khách để Dark mode). Muốn tông xanh navy: thay `#8c1c2e` bằng `#1f3a5f`; tông xanh lá olive: `#4f5d2f`.

**Phông chữ** — dòng `fonts.googleapis.com` trong `<head>`; chọn font hỗ trợ tiếng Việt trên https://fonts.google.com, rồi đổi tên font trong CSS (`"Great Vibes"` cho tên, `"Cormorant Garamond"` cho tiêu đề, `"Be Vietnam Pro"` cho chữ thường).

**Câu chữ cố định** (lời mời, "Mãi bên nhau", câu thơ, "Thank You"...) — tìm đúng câu trong `index.html` và sửa trực tiếp.

**Câu thoại hộp "Khoan đã!"** — tìm `function leaveMode` trong script, sửa các dòng `ask`, `yes`, `no`, `later`, `bye` (mỗi dòng gồm: emoji, tiêu đề, nội dung).

**Hoa rơi** — tìm `Array.from({ length: 18 }` : đổi 18 thành số cánh hoa mong muốn (0 = tắt).

**Tốc độ lời chúc bay** — `setInterval(..., 3200)` là khoảng cách giữa các lời chúc (ms); `animation:rise 9s` trong CSS là thời gian bay.

**Xóa dòng "nội dung mẫu"** — khi đã điền xong thông tin thật, tìm và xóa các thẻ `<p class="sample">` có chữ "nội dung mẫu", "số mẫu".

## 13. Xem thử trên máy trước khi đưa lên

Mở `index.html` trực tiếp bằng trình duyệt là xem được gần như đầy đủ. Để thử link khách `?g=...` và nút Back, chạy một server nhỏ trong thư mục project:

```
python -m http.server 8000
```

rồi mở `http://localhost:8000/?g=Anh%20Tuấn`.

Trên máy tính, bấm F12 → biểu tượng điện thoại để xem đúng khổ màn hình di động.

## 14. Danh sách kiểm tra trước khi gửi thiệp

- [ ] Tên, ngày giờ, ngày âm lịch, địa chỉ chính xác
- [ ] Link chỉ đường mở đúng địa điểm
- [ ] Quét thử QR, đúng tên chủ tài khoản
- [ ] Đã dán `sheetUrl`, gửi thử một xác nhận và thấy hiện trong Sheet
- [ ] Đã xóa các dòng "nội dung mẫu"
- [ ] Ảnh đã nén, mở bằng 4G vẫn nhanh
- [ ] Mở thử bằng Zalo, Messenger trên cả iPhone và Android

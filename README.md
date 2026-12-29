# Học tập cùng Bắp Gạo

Game nhỏ cho hai chị em học toán và tiếng Anh. Vào game thì chọn bé Gạo (lớp 3) hoặc bé Bắp (lớp 1). Mỗi bé có tiến độ, pate và tủ đồ riêng.

- **Đủ sách, đúng thứ tự:** tiếng Anh đủ Unit 1 đến Unit 20 (Global Success 3). Toán có đủ bài mới của Toán 3 (Gạo) và Toán 1 (Bắp) bộ Kết nối tri thức, các bài luyện tập chung và ôn tập nằm ở trạm ôn tập. Bài nào ứng với dạng toán nào xem `LESSONS`, thứ tự trên đường đi xem `LAND`, cả hai trong `js/words.js`.
- **Tám bản đồ:** Làng mình, Phố vui, Đảo khủng long, Vương quốc công chúa, Biển xanh, Xứ sở kẹo, Xứ băng tuyết, Vũ trụ. Hai bé đi theo đường: xong nhà này mới mở nhà kế.
- **Trạm ôn tập:** cuối mỗi bản đồ có 10 câu trộn từ, câu và toán của cả bản đồ. Qua trạm mới mở bản đồ sau.
- **Làm sai thì sao:** lần 1 tự làm lại, lần 2 game hỏi có muốn nhờ các bạn thú không (hết pate thì được gợi ý miễn phí), lần 3 mới xem đáp án rồi cuối bài gặp lại câu đó.
- **Toán:** Gạo học toán lớp 3, Bắp học toán lớp 1, câu nào cũng đọc bằng tiếng Anh.
- **Tiếng Anh:** hai bé học chung từ vựng Tiếng Anh 3 Global Success. Bài của Bắp chỉ cần nghe và nhìn hình.
- **Ba bạn thú:** mèo Hạt Tiêu, Mimi mèo và Mimi cún. Mỗi hộp pate nhờ được một lần.
- **Quà:** gần 160 món quần áo, trang sức và đồ chơi. Bắp mặc đồ vá te tua lúc đầu, làm nhiệm vụ để có đồ mới. Nhiệm vụ mới nào cũng có quà, chơi lại thì cứ 2 lần được một món.

Game viết bằng HTML, CSS và JavaScript thuần, không cần build.

## Chạy trên máy

Mở terminal trong thư mục này rồi chạy:

```sh
python3 -m http.server
```

Sau đó mở <http://localhost:8000>. Mở thẳng file `index.html` sẽ không chạy được, vì trình duyệt chặn module JavaScript.

## Sửa nội dung

| Muốn đổi | Sửa file |
|---|---|
| Từ vựng, bản đồ, thứ tự bài | `js/words.js`, hình đặt trong `img/` |
| Câu chuyện của từng nhiệm vụ | `js/stories.js` |
| Bài toán | `js/math.js`, lớp 1 thêm ở `js/math1b.js`, lớp 3 thêm ở `js/math3a.js` và `js/math3b.js` |
| Cảnh nhiệm vụ và hình trên bản đồ | `js/art.js` và các file `js/scenes-*.js` |
| Tên và loại món đồ | `js/wardrobe.js`, đợt quà mới ở `js/gifts2.js` |
| Hình hai bé và quần áo | `js/kids.js`, bộ hóa trang ở `js/costumes.js` |
| Phòng của hai bé | `js/room.js` |
| Hình ba bạn thú và đồ của các bạn | `js/art.js`, `js/dog.js`, `js/petwear.js` |

Sau khi sửa, chạy `npm test` để kiểm tra. Từ mới cần có hình và file giọng đọc, thiếu thì test sẽ báo. Số và câu toán đọc theo cụm thu sẵn trong `audio/toan/`, cách chia cụm ở hàm `phrases` trong `js/mathkit.js`; file có `m-` ở đầu là cụm đứng giữa câu.

Muốn cho máy tự chơi thử một bản đồ trên Chrome: `node test/play.cjs http://localhost:8000/ 390x844 bap - dino`.

## Chơi trên điện thoại

Mở game bằng trình duyệt, vào menu chia sẻ hoặc menu trình duyệt rồi chọn **Thêm vào màn hình chính**. Từ lần sau, hai bé chỉ cần bấm vào biểu tượng để chơi.

## Tiến độ chơi

Tiến độ chỉ lưu trên từng máy, không gửi đi đâu cả. Đổi sang máy khác hoặc xóa dữ liệu trình duyệt thì hai bé sẽ chơi lại từ đầu.

## Nguồn hình và font

Xem [CREDITS.md](CREDITS.md).

## Giọng đọc

Mỗi câu tiếng Anh có một file thu sẵn trong `audio/`, đặt tên theo câu, ví dụ `touch-your-nose.mp3`. Lời dẫn tiếng Việt cho Bắp dùng giọng có sẵn của máy, máy không có giọng Việt thì game chỉ hiện chữ.

# Cùng Gạo học Tiếng Anh

Game nhỏ giúp các bé lớp 3 học từ vựng tiếng Anh. Bé đi quanh bản đồ, giúp hai bạn mèo làm nhiệm vụ, vừa chơi vừa nhớ từ.

Game viết bằng HTML, CSS và JavaScript thuần, không cần build.

## Chạy trên máy

Mở terminal trong thư mục này rồi chạy:

```sh
python3 -m http.server
```

Sau đó mở <http://localhost:8000>. Mở thẳng file `index.html` sẽ không chạy được, vì trình duyệt chặn module JavaScript.

## Thêm từ mới

1. Thêm một dòng vào `words` của chủ đề phù hợp trong `js/words.js`: từ tiếng Anh, nghĩa, câu ví dụ, nghĩa của câu.

   ```js
   w('duck','vịt','I have a duck.','Tớ có một con vịt.'),
   ```

2. Đặt hình SVG vào `img/`, tên file trùng với từ tiếng Anh, ví dụ `img/duck.svg`. Từ có dấu cách thì thay bằng dấu gạch ngang: `school bag` dùng `school-bag.svg`.

Nếu hình khó đoán, thêm `{hint:true}` vào cuối để game luôn hiện kèm nghĩa tiếng Việt.

## Chơi trên điện thoại

Mở game bằng trình duyệt, vào menu chia sẻ hoặc menu trình duyệt rồi chọn **Thêm vào màn hình chính**. Từ lần sau, bé chỉ cần bấm vào biểu tượng để chơi.

## Tiến độ chơi

Tiến độ chỉ lưu trên từng máy, không gửi đi đâu cả. Đổi sang máy khác hoặc xóa dữ liệu trình duyệt thì bé sẽ chơi lại từ đầu.

## Nguồn hình và font

Xem [CREDITS.md](CREDITS.md).

## Giọng đọc

Mỗi từ và câu ví dụ có một file thu sẵn trong `audio/`, đặt tên theo câu, ví dụ `touch-your-nose.mp3`. Từ mới chưa có file thì game dùng tạm giọng của máy.

# Phạm Thanh Quang Digital

## Triển khai trên Vercel

1. Đăng nhập [Vercel](https://vercel.com/new) bằng GitHub và chọn **Import** cho kho `thanhquang-viettel/phamthanhquangdigital`.
2. Chọn **Other** và giữ thư mục gốc `./`. Để Vercel đọc lệnh build và thư mục xuất từ `vercel.json`. Không cần biến môi trường.
3. Nhấn **Deploy**. Kiểm tra trang chủ, ảnh và chức năng tìm kiếm trên tên miền Vercel cấp.

Khi kết nối Git được bật, các lần đẩy lên nhánh production `main` sẽ tự triển khai. Khi thêm tài nguyên mới ngoài thư mục `files/`, cập nhật danh sách sao chép trong `build.js`.



## Các trang con

Chạy `node build.js` với Node.js 20 trở lên. Lệnh này tạo trang chủ và các trang HTML tĩnh dưới `dist/`. Dữ liệu và đường dẫn nằm trong `catalog.js`, nội dung mô tả nằm trong `descriptions.js`.

Để xem thử, chạy `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` rồi mở `http://127.0.0.1:4173/san-pham/internet-va-wifi/`. Sau khi sửa dữ liệu, chạy lại lệnh build.

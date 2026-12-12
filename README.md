# Lẩu cay Má La – Website đặt bàn và quản lý nhà hàng lẩu

Bản giao diện chạy được (front-end) cho nhà hàng **Lẩu cay Má La** – lẩu Tứ Xuyên cay tê, dựng từ báo cáo dự án tốt nghiệp nhóm SD-29 (đề tài gốc: website hỗ trợ dịch vụ và đặt bàn ByHat).

Toàn bộ là HTML/CSS/JavaScript thuần, không cần cài đặt hay build. Dữ liệu mẫu được tạo sẵn và lưu trong `localStorage` của trình duyệt.

## Các giao diện

| Vai trò | Đường dẫn | Chức năng chính |
|---|---|---|
| Khách hàng | `#home` | Trang chủ, thực đơn, tạm tính, đặt bàn, đơn đặt bàn, đánh giá, bài viết, hồ sơ, chatbot |
| Lễ tân | `#le-tan` | Check-in khách đặt bàn online, check-in khách vãng lai, thanh toán, lịch sử hóa đơn |
| Phục vụ | `#phuc-vu` | Chọn bàn, order món (sản phẩm/combo, món đặt trước), danh sách món, hủy món |
| Bếp | `#bep` | Danh sách món Chưa làm / Đang làm, cập nhật trạng thái hoàn thành |
| Quản lý | `#admin` | Dashboard, đặt bàn, khách hàng, sản phẩm, combo, voucher, bàn, hóa đơn, nhân viên, đánh giá, bài viết, báo cáo, truy vấn dữ liệu, nhật ký |

Thanh trên cùng có nút chuyển nhanh giữa các vai trò.

Tài khoản khách hàng demo: **0912345678 / 123456**

## Chạy thử

Cách đơn giản nhất: mở `index.html` bằng trình duyệt.

Hoặc chạy một máy chủ tĩnh:

```bash
npx serve .
# hoặc
python -m http.server 8000
```

Mở hai tab (ví dụ Phục vụ và Bếp) để thấy dữ liệu tự đồng bộ giữa các tab.

Muốn xóa dữ liệu đã thao tác và tạo lại dữ liệu mẫu: mở DevTools → Console, chạy `localStorage.removeItem('mala-demo-v1')` rồi tải lại trang.

## Cấu trúc thư mục

```
index.html   Khung trang, CSS dùng chung, định tuyến theo hash
data.js      Dữ liệu mẫu, lưu trữ localStorage, nghiệp vụ dùng chung (bàn, hóa đơn, tính tiền, VAT)
client.js    Giao diện khách hàng + chatbot
staff.js     Giao diện Lễ tân, Phục vụ, Bếp
admin.js     Giao diện Quản lý
img/         Ảnh món ăn, combo, bài viết, banner (tạo bằng ChatGPT) và logo Má La
```

## Triển khai lên GitHub Pages

1. Đẩy code lên một repository trên GitHub.
2. Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Sau khoảng 1 phút, trang sẽ có tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Thư viện

- [Chart.js 4.4.1](https://www.chartjs.org/) (tải từ cdnjs) cho biểu đồ ở Dashboard, Báo cáo, Truy vấn dữ liệu
- Font [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro)

## Lưu ý

- Đây là bản giao diện, chưa có back-end. Chatbot và "AI" truy vấn dữ liệu là mô phỏng theo luật định sẵn.
- Ảnh món ăn, banner và bài viết được tạo bằng ChatGPT; logo Má La được thiết kế riêng cho dự án.

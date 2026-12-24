# Thư viện UTH – bản thử giao diện OPAC (web tĩnh)

Mở `index.html` bằng trình duyệt là chạy, không cần máy chủ.

Đưa lên mạng: tải cả thư mục này lên GitHub rồi bật GitHub Pages, hoặc kéo thả thư mục vào Vercel/Netlify.

- `index.html` — khung và nội dung 28 màn
- `assets/css/style.css` — giao diện
- `assets/js/app.js` — chuyển màn và thao tác
- `assets/js/catalog.js` — xử lý mục lục: chuẩn hóa, gom lần xuất bản, tìm kiếm, lọc, ISBD, MARC
- `data/catalog.js` — biểu ghi (đang là 100 biểu ghi mẫu lấy từ OPAC đang chạy)
- `assets/img/logo.png` — logo UTH

Font Be Vietnam Pro tải từ Google Fonts, nên khi mở không có mạng chữ sẽ dùng font dự phòng.

## Nạp dữ liệu của thư viện

Xuất biểu ghi từ eMiclib ra tệp ISO 2709 (`.mrc`), bảng mã UTF-8, rồi chạy:

    node tools/nhap-marc.mjs xuat.mrc

Lệnh này ghi đè `data/catalog.js`. Số ĐKCB lấy từ trường 852 $j, $p và 876 $p; nếu thư viện ghi ở trường khác thì sửa trong `doiDong`. Tệp MARC không có số bản còn, nên trang sẽ ghi "Hỏi quầy" cho tới khi nối API lưu thông.

Chạy kiểm thử: `node --test tests/*.cjs tests/*.mjs`

## Đổi địa chỉ từ OPAC cũ

| OPAC cũ | OPAC mới |
|---|---|
| `OShow.aspx?txtSearch=X` | `#tim-kiem?q=X` |
| `OBrowse.aspx` | `#muc-luc/nhan-de`, `tac-gia`, `nha-xuat-ban`, `nam`, `phan-loai`, `dang`, `bo-suu-tap` |
| `OPersonal.aspx` | `#tai-khoan` |
| Biểu ghi số N | `#chi-tiet/N` |

## Chưa có, cần thư viện nối trước khi chạy thật

- API lưu thông: số bản còn, đặt mượn, gia hạn
- Đăng nhập một lần của trường (bản thử chỉ có tài khoản mẫu, không nhận mật khẩu)
- Tệp toàn văn và phân quyền đọc
- Ý nghĩa các mã kho (KS1V, KS3V, KS1N, LV, KL) để hiện tên cơ sở thay cho mã

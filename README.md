# Cổng Phụ Tra Cứu & Thanh Toán Hóa Đơn KTX HCMUE (Tách Biệt Khỏi `thudichvu.ktxhcmue.com`)

Cổng phụ này **chỉ có duy nhất chức năng Tra cứu Hóa đơn & Quét mã VietQR Thanh toán**, hoàn toàn **không chứa giao diện hay mã nguồn Quản trị / Thu ngân**, giúp sinh viên và khách gửi xe không truy cập vào trang nội bộ `thudichvu.ktxhcmue.com`.

## Cách triển khai lên tên miền phụ (ví dụ: `tracuu.ktxhcmue.com` hoặc `thanhtoan.ktxhcmue.com`)
1. Tạo 1 repository mới trên GitHub (ví dụ `tungnthanhcmue/tracuu-dichvu`) và tải toàn bộ các tệp trong gói này lên.
2. Vào **Cloudflare -> Workers & Pages -> Create -> Import a repository**, chọn repo vừa tạo (Deploy command giữ mặc định `npx wrangler deploy`).
3. Vào **Settings -> Variables and Secrets -> Add**, thêm biến `GAS_API_URL` có giá trị là **cùng đường link `.../exec`** đang dùng bên trang quản trị (không cần triển khai lại `Code.gs`).
4. Vào **Settings -> Domains & Routes -> Add -> Custom Domain**, gõ tên miền phụ bạn muốn cấp cho sinh viên (ví dụ: **`tracuu.ktxhcmue.com`**).
5. Bên trang quản trị `thudichvu.ktxhcmue.com` (**Tab 5 -> Mục 3 -> Đường link bấm thanh toán trong Email**), điền `https://tracuu.ktxhcmue.com` để mọi email nhắc thanh toán gửi cho sinh viên đều dẫn thẳng sang link phụ này (`https://tracuu.ktxhcmue.com?pay=...`).

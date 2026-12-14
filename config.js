/* ============================================================================
 * CẤU HÌNH KẾT NỐI API CHO CỔNG PHỤ TRA CỨU HÓA ĐƠN SINH VIÊN (DÙNG CHUNG LINK /exec)
 * - Cách 1 (Khuyên dùng trên Cloudflare): Workers & Pages -> Settings -> Variables and Secrets
 *   -> Add -> Tên biến: GAS_API_URL | Giá trị: https://script.google.com/macros/s/.../exec
 * - Cách 2 (Ngay trong tệp này trên GitHub): Dán link .../exec vào GAS_API_URL bên dưới.
 * ============================================================================ */
window.KTX_CONFIG = {
  GAS_API_URL: 'https://script.google.com/macros/s/AKfycbyU34Za9aGk4SbHcyF-aeCcQmvBgM-c5tVQoHy2c1ealAyKX4tB8lglfXYg9Fyrls56/exec',
  SOURCE: 'CONFIG_JS'
};

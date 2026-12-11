/**
 * Thông tin pháp lý của doanh nghiệp vận hành website dopamind.vn (hiển thị ở
 * footer và các trang chính sách — yêu cầu khi thông báo website thương mại
 * điện tử bán hàng với Bộ Công Thương).
 *
 * Viết cứng trong mã nguồn (không lấy từ CMS) để luôn hiển thị đúng, kể cả khi
 * dữ liệu Admin/Supabase còn thông tin cũ.
 *
 * ⚠️ CẦN XÁC NHẬN: Dopamind được giả định do CÔNG TY TNHH MICA BEAUTY vận hành
 * (cùng doanh nghiệp với Melalogy). Nếu đăng ký dưới doanh nghiệp khác, chỉ cần
 * sửa file này. `registration.*` phải khớp Giấy chứng nhận đăng ký doanh nghiệp.
 */
export const COMPANY = {
  legalName: "CÔNG TY TNHH MICA BEAUTY",
  brandName: "Dopamind Mask Story",
  taxCode: "0318953364",
  registration: {
    issuedBy: "Phòng Đăng ký kinh doanh – Sở Tài chính TP. Hồ Chí Minh",
    issueNote: "Đăng ký thay đổi lần thứ 3 ngày 29/09/2026",
  },
  address: "Số 76/22C, Đường số 59, Phường An Hội Tây, TP. Hồ Chí Minh, Việt Nam",
  phoneDisplay: "0706 678 184",
  phoneHref: "tel:+84706678184",
  email: "micabeautyvietnam@gmail.com",
  hours: "09:00 – 22:00 mỗi ngày",
  website: "dopamind.vn",
} as const;

/** Các trang chính sách bắt buộc — luôn có ở footer và menu trang chính sách. */
export const POLICY_LINKS = [
  { label: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  { label: "Chính sách thanh toán", href: "/chinh-sach-thanh-toan" },
  { label: "Chính sách vận chuyển", href: "/ho-tro/chinh-sach-giao-hang" },
  { label: "Chính sách đổi trả & hoàn tiền", href: "/ho-tro/doi-tra" },
  { label: "Hướng dẫn mua hàng", href: "/huong-dan-mua-hang" },
  { label: "Quy định chung", href: "/dieu-khoan-su-dung" },
] as const;

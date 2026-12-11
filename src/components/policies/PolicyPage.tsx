import Link from "next/link";
import type { ReactNode } from "react";

import { COMPANY, POLICY_LINKS } from "@/lib/company";
import "./policy.css";

/*
 * Các trang chính sách và hỗ trợ phục vụ thông báo website thương mại điện tử
 * bán hàng với Bộ Công Thương. Nội dung viết trong mã nguồn (không lấy từ CMS)
 * để luôn đầy đủ và khớp với cách website thực sự vận hành: đặt hàng không cần
 * tài khoản, phí giao hàng cố định 30.000đ, tra cứu đơn bằng mã đơn + số điện
 * thoại. Phần thanh toán viết ở mức chung (phương thức hiển thị tại bước Thanh
 * toán) vì cách thanh toán chưa chốt.
 */

export type PolicyKey =
  | "privacy"
  | "payment"
  | "shipping"
  | "returns"
  | "guide"
  | "terms"
  | "contact"
  | "faq";

type PolicySection = { heading: string; body: ReactNode };

type Policy = {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: PolicySection[];
};

const UPDATED = "Cập nhật: 10/12/2026";
const SHIPPING_FEE_TEXT = "30.000đ";

const Seller = () => (
  <>
    <strong>{COMPANY.legalName}</strong> (thương hiệu {COMPANY.brandName})
  </>
);

export const CompanyCallout = () => (
  <div className="policy-callout">
    <p>
      <strong>{COMPANY.legalName}</strong>
      <br />
      Mã số thuế / Số GCN ĐKDN: {COMPANY.taxCode}. Nơi cấp: {COMPANY.registration.issuedBy}.{" "}
      {COMPANY.registration.issueNote}.
      <br />
      <strong>Địa chỉ:</strong> {COMPANY.address}
      <br />
      <strong>Điện thoại:</strong> <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a> ({COMPANY.hours})
      <br />
      <strong>Email:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
    </p>
  </div>
);

const contactSection = (heading = "Thông tin liên hệ"): PolicySection => ({
  heading,
  body: (
    <>
      <p>Mọi câu hỏi, yêu cầu hoặc khiếu nại liên quan đến chính sách này, vui lòng liên hệ đơn vị bán hàng:</p>
      <CompanyCallout />
    </>
  ),
});

const POLICIES: Record<PolicyKey, Policy> = {
  privacy: {
    path: "/chinh-sach-bao-mat",
    eyebrow: "Quyền riêng tư",
    title: "Chính sách bảo mật thông tin cá nhân",
    intro: `Cách ${COMPANY.legalName} thu thập, sử dụng, lưu trữ và bảo vệ thông tin cá nhân của khách hàng khi sử dụng website ${COMPANY.website}.`,
    sections: [
      {
        heading: "1. Đơn vị thu thập và xử lý thông tin",
        body: (
          <>
            <p>
              Website {COMPANY.website} do <Seller /> sở hữu và vận hành. Chúng tôi là đơn vị thu thập, quản lý và chịu
              trách nhiệm bảo vệ thông tin cá nhân của khách hàng theo quy định của pháp luật Việt Nam về bảo vệ dữ liệu
              cá nhân, thương mại điện tử và bảo vệ quyền lợi người tiêu dùng.
            </p>
            <p>
              Khi đăng ký tài khoản hoặc đặt hàng, khách hàng xác nhận đã đọc và đồng ý với Chính sách này. Khách hàng có
              thể rút lại sự đồng ý bất cứ lúc nào theo mục 6.
            </p>
          </>
        ),
      },
      {
        heading: "2. Mục đích thu thập thông tin",
        body: (
          <ul>
            <li>Tiếp nhận, xác nhận, xử lý và giao đơn hàng; liên hệ khách hàng khi giao hàng.</li>
            <li>Cho phép khách hàng tra cứu tình trạng đơn bằng mã đơn hàng và số điện thoại.</li>
            <li>Tạo và quản lý tài khoản: thông tin cá nhân, sổ địa chỉ, danh sách yêu thích, lịch sử đơn hàng.</li>
            <li>Giải quyết yêu cầu đổi trả, hoàn tiền, khiếu nại và tư vấn sử dụng sản phẩm.</li>
            <li>Gửi thông tin sản phẩm, ưu đãi, bản tin — chỉ khi khách hàng đăng ký nhận và có thể huỷ bất cứ lúc nào.</li>
            <li>Phòng chống gian lận, bảo đảm an toàn hệ thống và thực hiện nghĩa vụ theo yêu cầu của pháp luật.</li>
          </ul>
        ),
      },
      {
        heading: "3. Phạm vi thông tin thu thập",
        body: (
          <>
            <ul>
              <li>
                <strong>Thông tin tài khoản:</strong> họ và tên, địa chỉ email, số điện thoại, mật khẩu (được mã hoá, nhân
                viên không xem được).
              </li>
              <li>
                <strong>Thông tin giao nhận:</strong> họ tên người nhận, số điện thoại, email, địa chỉ nhận hàng, ghi chú
                giao hàng; các địa chỉ khách hàng lưu trong sổ địa chỉ.
              </li>
              <li>
                <strong>Thông tin đơn hàng:</strong> sản phẩm, số lượng, giá trị đơn, phí giao hàng, phương thức và trạng
                thái thanh toán, trạng thái giao hàng.
              </li>
              <li>
                <strong>Thông tin liên hệ:</strong> nội dung khách hàng gửi qua email, điện thoại; email đăng ký bản tin.
              </li>
              <li>
                <strong>Dữ liệu kỹ thuật:</strong> cookie và bộ nhớ trình duyệt dùng để duy trì đăng nhập, giỏ hàng, danh
                sách yêu thích; nhật ký truy cập cơ bản (địa chỉ IP, loại trình duyệt).
              </li>
            </ul>
            <p>
              Website <strong>không thu thập và không lưu trữ</strong> thông tin thẻ ngân hàng, thẻ tín dụng của khách
              hàng.
            </p>
          </>
        ),
      },
      {
        heading: "4. Thời gian lưu trữ thông tin",
        body: (
          <>
            <p>
              Thông tin tài khoản được lưu trữ cho đến khi khách hàng yêu cầu xoá tài khoản hoặc khi tài khoản không phát
              sinh hoạt động trong 05 năm liên tục.
            </p>
            <p>
              Thông tin đơn hàng, chứng từ được lưu trữ trong thời hạn theo quy định của pháp luật về kế toán, thuế. Hết
              thời hạn hoặc khi mục đích xử lý đã hoàn thành, thông tin sẽ được xoá hoặc ẩn danh hoá.
            </p>
          </>
        ),
      },
      {
        heading: "5. Những người hoặc tổ chức có thể được tiếp cận thông tin",
        body: (
          <>
            <ul>
              <li>Nhân viên được phân quyền của {COMPANY.legalName} phụ trách xử lý đơn hàng và chăm sóc khách hàng.</li>
              <li>
                Đơn vị vận chuyển đối tác: chỉ nhận họ tên, số điện thoại, địa chỉ người nhận và số tiền thu hộ để giao
                hàng.
              </li>
              <li>
                Nhà cung cấp hạ tầng kỹ thuật (máy chủ website, cơ sở dữ liệu, dịch vụ email) theo hợp đồng và có nghĩa vụ
                bảo mật.
              </li>
              <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định của pháp luật.</li>
            </ul>
            <p>
              Chúng tôi <strong>không bán, trao đổi hay cho thuê</strong> thông tin cá nhân của khách hàng cho bên thứ ba
              vì mục đích thương mại.
            </p>
          </>
        ),
      },
      {
        heading: "6. Quyền của khách hàng đối với thông tin cá nhân",
        body: (
          <>
            <ul>
              <li>Được biết về hoạt động xử lý thông tin cá nhân của mình;</li>
              <li>Truy cập, xem và tự chỉnh sửa hồ sơ, sổ địa chỉ tại trang Tài khoản;</li>
              <li>Yêu cầu cung cấp, chỉnh sửa, xoá thông tin cá nhân hoặc xoá tài khoản;</li>
              <li>Rút lại sự đồng ý; yêu cầu hạn chế xử lý hoặc phản đối việc xử lý thông tin;</li>
              <li>Huỷ đăng ký nhận bản tin, thông tin khuyến mãi;</li>
              <li>Khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường thiệt hại theo quy định của pháp luật.</li>
            </ul>
            <p>
              Để thực hiện các quyền trên, khách hàng gửi yêu cầu qua email {COMPANY.email} hoặc gọi {COMPANY.phoneDisplay}.
              Chúng tôi xác minh danh tính người yêu cầu và phản hồi trong vòng 72 giờ làm việc.
            </p>
          </>
        ),
      },
      {
        heading: "7. Cam kết và biện pháp bảo mật",
        body: (
          <ul>
            <li>Toàn bộ dữ liệu truyền giữa trình duyệt và website được mã hoá bằng giao thức HTTPS/SSL.</li>
            <li>Mật khẩu tài khoản được mã hoá một chiều; mỗi khách hàng chỉ truy cập được dữ liệu của chính mình.</li>
            <li>Quyền truy cập trang quản trị được giới hạn theo vai trò, có tài khoản và mật khẩu riêng.</li>
            <li>
              Khi phát hiện sự cố lộ, mất dữ liệu, chúng tôi sẽ thông báo cho khách hàng bị ảnh hưởng và cơ quan chức năng
              theo quy định, đồng thời áp dụng biện pháp khắc phục.
            </li>
            <li>Khách hàng có trách nhiệm tự bảo mật mật khẩu tài khoản và báo ngay cho chúng tôi khi phát hiện bất thường.</li>
          </ul>
        ),
      },
      {
        heading: "8. Cơ chế tiếp nhận và giải quyết khiếu nại",
        body: (
          <>
            <p>
              Khi phát hiện thông tin cá nhân bị sử dụng sai mục đích hoặc ngoài phạm vi đã thông báo, khách hàng gửi khiếu
              nại qua email hoặc điện thoại dưới đây. Chúng tôi tiếp nhận, xác minh và phản hồi trong vòng 72 giờ làm việc.
              Trường hợp không thoả thuận được, các bên có quyền yêu cầu cơ quan nhà nước có thẩm quyền giải quyết.
            </p>
            <h3>Địa chỉ của đơn vị thu thập và quản lý thông tin</h3>
            <CompanyCallout />
          </>
        ),
      },
    ],
  },

  payment: {
    path: "/chinh-sach-thanh-toan",
    eyebrow: "Thanh toán",
    title: "Chính sách thanh toán",
    intro: `Phương thức thanh toán được chấp nhận khi mua hàng trên website ${COMPANY.website} và quy trình xác nhận đơn hàng.`,
    sections: [
      {
        heading: "1. Phạm vi áp dụng",
        body: (
          <p>
            Chính sách áp dụng cho mọi đơn hàng đặt trên website {COMPANY.website} do <Seller /> bán. Giá sản phẩm hiển thị
            trên website là giá bán lẻ bằng Việt Nam đồng (VNĐ), đã bao gồm thuế giá trị gia tăng (VAT). Tổng thanh toán
            gồm giá trị sản phẩm và phí giao hàng {SHIPPING_FEE_TEXT}/đơn, được hiển thị rõ trước khi khách hàng bấm đặt
            hàng.
          </p>
        ),
      },
      {
        heading: "2. Phương thức thanh toán",
        body: (
          <>
            <p>
              Website áp dụng hình thức <strong>thanh toán khi nhận hàng (COD)</strong> và các phương thức thanh toán khác
              được hiển thị tại bước Thanh toán. Khách hàng chọn phương thức phù hợp trước khi bấm “Đặt hàng”; tổng số tiền
              cần thanh toán luôn được hiển thị rõ trước khi xác nhận đơn.
            </p>
            <p>
              Khách hàng không phải trả thêm bất kỳ khoản phí nào ngoài số tiền ghi trên đơn hàng. Khi có thay đổi về phương
              thức thanh toán, chúng tôi sẽ cập nhật trên trang này.
            </p>
            <div className="policy-callout">
              <p>
                Vui lòng chỉ thanh toán theo hướng dẫn hiển thị trên website {COMPANY.website} hoặc do nhân viên xác nhận
                qua số {COMPANY.phoneDisplay}. Nếu nhận được yêu cầu chuyển tiền đáng ngờ nhân danh {COMPANY.brandName},
                vui lòng không thực hiện và liên hệ ngay với chúng tôi.
              </p>
            </div>
          </>
        ),
      },
      {
        heading: "3. Quy trình xác nhận đơn hàng",
        body: (
          <ul>
            <li>
              Đơn hàng mới ở trạng thái <strong>“Chờ xử lý”</strong>. Nhân viên kiểm tra và xác nhận đơn qua điện thoại hoặc
              email trong giờ làm việc ({COMPANY.hours}).
            </li>
            <li>Sau khi xác nhận, đơn được đóng gói và bàn giao cho đơn vị vận chuyển.</li>
            <li>
              Đơn được ghi nhận “Đã thanh toán” khi chúng tôi nhận được khoản thanh toán của khách hàng.
            </li>
            <li>
              Khách hàng theo dõi trạng thái đơn tại mục “Đơn hàng” trong trang Tài khoản hoặc tại trang{" "}
              <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link>.
            </li>
          </ul>
        ),
      },
      {
        heading: "4. Hoá đơn",
        body: (
          <p>
            Khách hàng có nhu cầu xuất hoá đơn điện tử vui lòng ghi thông tin xuất hoá đơn (tên đơn vị, mã số thuế, địa chỉ,
            email nhận hoá đơn) trong phần ghi chú khi đặt hàng hoặc gửi email cho chúng tôi trong ngày đặt hàng.
          </p>
        ),
      },
      {
        heading: "5. An toàn giao dịch",
        body: (
          <ul>
            <li>Website sử dụng kết nối mã hoá HTTPS/SSL cho toàn bộ quá trình đặt hàng.</li>
            <li>Website không yêu cầu và không lưu trữ số thẻ, tài khoản ngân hàng, mã OTP hay mật khẩu ngân hàng của khách hàng.</li>
            <li>
              Hoàn tiền (nếu có) được thực hiện theo{" "}
              <Link href="/ho-tro/doi-tra">Chính sách đổi trả và hoàn tiền</Link>.
            </li>
          </ul>
        ),
      },
      contactSection(),
    ],
  },

  shipping: {
    path: "/ho-tro/chinh-sach-giao-hang",
    eyebrow: "Vận chuyển & giao nhận",
    title: "Chính sách vận chuyển và giao nhận",
    intro: `Phạm vi giao hàng, thời gian, chi phí và trách nhiệm của các bên khi giao nhận đơn hàng mua trên website ${COMPANY.website}.`,
    sections: [
      {
        heading: "1. Phạm vi giao hàng",
        body: (
          <p>
            <Seller /> giao hàng trên toàn lãnh thổ Việt Nam thông qua các đơn vị vận chuyển đối tác. Hiện chúng tôi chưa
            hỗ trợ giao hàng ra nước ngoài.
          </p>
        ),
      },
      {
        heading: "2. Thời gian xử lý và giao hàng",
        body: (
          <>
            <ul>
              <li>Đơn hàng được xác nhận và đóng gói trong 1–2 ngày làm việc kể từ khi đặt.</li>
              <li>Khu vực nội thành TP. Hồ Chí Minh: dự kiến 1–2 ngày làm việc sau khi bàn giao cho đơn vị vận chuyển.</li>
              <li>Các tỉnh, thành phố khác: dự kiến 3–5 ngày làm việc; khu vực vùng sâu, vùng xa có thể đến 7 ngày làm việc.</li>
            </ul>
            <div className="policy-callout">
              <p>
                Thời gian giao có thể kéo dài vào dịp lễ, Tết, chương trình khuyến mãi lớn, thiên tai hoặc dịch bệnh. Trường
                hợp giao trễ, chúng tôi sẽ chủ động thông báo cho khách hàng.
              </p>
            </div>
          </>
        ),
      },
      {
        heading: "3. Chi phí vận chuyển",
        body: (
          <p>
            Phí giao hàng tiêu chuẩn là <strong>{SHIPPING_FEE_TEXT}/đơn hàng</strong>, áp dụng trên toàn quốc. Phí giao hàng
            luôn được hiển thị rõ ở bước Thanh toán và trong tóm tắt đơn hàng trước khi khách hàng bấm đặt hàng. Nếu chính
            sách phí thay đổi, chúng tôi sẽ cập nhật trên trang này và hiển thị trước khi khách hàng xác nhận đơn.
          </p>
        ),
      },
      {
        heading: "4. Quy trình giao nhận",
        body: (
          <ul>
            <li>Sau khi đơn được bàn giao, trạng thái đơn chuyển sang “Đang giao”.</li>
            <li>Nhân viên giao hàng liên hệ khách hàng qua số điện thoại đã cung cấp trước khi giao.</li>
            <li>
              Nếu không liên lạc được hoặc khách hàng vắng mặt, đơn vị vận chuyển sẽ giao lại tối đa 3 lần. Sau 3 lần không
              thành công, đơn hàng được hoàn về và chúng tôi sẽ liên hệ để sắp xếp giao lại hoặc huỷ đơn.
            </li>
            <li>Khách hàng có thể nhờ người khác nhận thay; người nhận thay cần cung cấp mã đơn hàng hoặc tên người đặt.</li>
          </ul>
        ),
      },
      {
        heading: "5. Kiểm tra hàng khi nhận",
        body: (
          <>
            <p>
              Khách hàng được <strong>kiểm tra ngoại quan</strong> kiện hàng trước khi thanh toán và nhận hàng: tình trạng
              hộp, băng keo niêm phong, số lượng và đúng sản phẩm đã đặt. Để bảo đảm vệ sinh, không xé bao bì từng miếng mặt
              nạ khi kiểm hàng.
            </p>
            <p>
              Nếu kiện hàng bị móp, rách, ướt, có dấu hiệu đã bị mở hoặc không đúng sản phẩm, khách hàng có quyền từ chối
              nhận hàng (không phải thanh toán) và báo ngay cho chúng tôi. Chúng tôi khuyến khích quay video khi mở hộp để
              thuận tiện giải quyết khi có sai sót.
            </p>
          </>
        ),
      },
      {
        heading: "6. Trách nhiệm của các bên",
        body: (
          <ul>
            <li>
              <strong>{COMPANY.legalName}:</strong> đóng gói đúng, đủ sản phẩm; chịu trách nhiệm với hàng hoá cho đến khi
              giao thành công cho khách hàng; đổi mới hoặc hoàn tiền nếu hàng hư hỏng, thất lạc trong quá trình vận chuyển.
            </li>
            <li>
              <strong>Đơn vị vận chuyển:</strong> giao hàng đúng địa chỉ, đúng thời gian dự kiến; thu hộ đúng số tiền ghi
              trên đơn; cho phép khách hàng kiểm tra ngoại quan trước khi nhận.
            </li>
            <li>
              <strong>Khách hàng:</strong> cung cấp chính xác họ tên, số điện thoại, địa chỉ nhận hàng; kiểm tra hàng khi
              nhận và thông báo sai sót trong thời hạn quy định tại Chính sách đổi trả.
            </li>
          </ul>
        ),
      },
      {
        heading: "7. Chứng từ giao nhận",
        body: (
          <p>
            Mỗi kiện hàng có phiếu giao hàng ghi mã đơn, thông tin người nhận và số tiền cần thu. Khách hàng tra cứu trạng
            thái đơn tại <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link> (mã đơn + số điện thoại), trong mục “Đơn
            hàng” của trang Tài khoản, hoặc liên hệ chúng tôi để nhận mã vận đơn.
          </p>
        ),
      },
      contactSection(),
    ],
  },

  returns: {
    path: "/ho-tro/doi-tra",
    eyebrow: "Đổi trả & hoàn tiền",
    title: "Chính sách đổi trả và hoàn tiền",
    intro: `Điều kiện, thời hạn, quy trình đổi trả và cách thức hoàn tiền đối với sản phẩm mua trên website ${COMPANY.website}.`,
    sections: [
      {
        heading: "1. Các trường hợp được đổi trả",
        body: (
          <>
            <h3>Lỗi từ người bán hoặc vận chuyển — miễn phí đổi trả</h3>
            <ul>
              <li>Giao sai sản phẩm, sai phân loại, thiếu số lượng so với đơn hàng.</li>
              <li>Sản phẩm lỗi do nhà sản xuất: bao bì mặt nạ bị rách, hở, khô tinh chất, có mùi hoặc màu bất thường.</li>
              <li>Sản phẩm bị hư hỏng, móp méo trong quá trình vận chuyển.</li>
              <li>Sản phẩm hết hạn sử dụng hoặc còn hạn dưới 6 tháng tại thời điểm nhận mà không được thông báo trước.</li>
            </ul>
            <h3>Khách hàng muốn đổi ý</h3>
            <ul>
              <li>Sản phẩm còn nguyên hộp, nguyên bao bì từng miếng, chưa qua sử dụng, còn đầy đủ quà tặng kèm (nếu có).</li>
            </ul>
          </>
        ),
      },
      {
        heading: "2. Thời hạn đổi trả",
        body: (
          <ul>
            <li>
              Lỗi từ người bán hoặc vận chuyển: thông báo trong vòng <strong>07 ngày</strong> kể từ ngày nhận hàng.
            </li>
            <li>
              Đổi ý với sản phẩm còn nguyên vẹn: trong vòng <strong>30 ngày</strong> kể từ ngày nhận hàng.
            </li>
          </ul>
        ),
      },
      {
        heading: "3. Trường hợp không áp dụng đổi trả",
        body: (
          <ul>
            <li>Sản phẩm đã xé bao bì, đã qua sử dụng (trừ trường hợp lỗi do nhà sản xuất).</li>
            <li>Sản phẩm hư hỏng do khách hàng bảo quản, sử dụng không đúng hướng dẫn.</li>
            <li>Sản phẩm không mua trên website {COMPANY.website} hoặc không có thông tin đơn hàng.</li>
            <li>Quá thời hạn đổi trả nêu trên.</li>
          </ul>
        ),
      },
      {
        heading: "4. Quy trình đổi trả",
        body: (
          <ul>
            <li>
              <strong>Bước 1:</strong> Liên hệ qua email {COMPANY.email} hoặc điện thoại {COMPANY.phoneDisplay}, cung cấp mã
              đơn hàng, lý do, hình ảnh/video sản phẩm và kiện hàng.
            </li>
            <li>
              <strong>Bước 2:</strong> Trong vòng 24 giờ làm việc, chúng tôi xác nhận yêu cầu có đủ điều kiện và hướng dẫn
              cách gửi trả.
            </li>
            <li>
              <strong>Bước 3:</strong> Khách hàng gửi sản phẩm kèm đầy đủ hộp, quà tặng (nếu có).
            </li>
            <li>
              <strong>Bước 4:</strong> Trong vòng 03 ngày làm việc kể từ khi nhận lại sản phẩm, chúng tôi kiểm tra và gửi sản
              phẩm thay thế hoặc hoàn tiền theo lựa chọn của khách hàng.
            </li>
          </ul>
        ),
      },
      {
        heading: "5. Chi phí đổi trả",
        body: (
          <ul>
            <li>Lỗi từ người bán hoặc vận chuyển: {COMPANY.legalName} chịu toàn bộ chi phí gửi trả và gửi lại.</li>
            <li>Đổi ý: khách hàng chịu chi phí gửi trả sản phẩm về cho chúng tôi.</li>
          </ul>
        ),
      },
      {
        heading: "6. Hình thức và thời gian hoàn tiền",
        body: (
          <>
            <ul>
              <li>
                Hoàn tiền vào tài khoản ngân hàng do khách hàng cung cấp (đứng tên khách hàng hoặc người được chỉ định), hoặc
                theo hình thức hai bên thoả thuận.
              </li>
              <li>
                Số tiền hoàn bằng giá trị sản phẩm được chấp nhận trả lại; nếu lỗi thuộc về người bán, hoàn thêm phí giao
                hàng và phí gửi trả.
              </li>
              <li>Đơn bị huỷ trước khi giao: khách hàng được hoàn lại toàn bộ số tiền đã thanh toán (nếu có).</li>
            </ul>
            <p>
              Thời gian hoàn tiền: trong vòng <strong>07 ngày làm việc</strong> kể từ khi yêu cầu được chấp nhận. Thời gian
              tiền về tài khoản có thể phụ thuộc vào ngân hàng của khách hàng.
            </p>
          </>
        ),
      },
      {
        heading: "7. Huỷ đơn hàng",
        body: (
          <p>
            Khách hàng có thể huỷ đơn miễn phí khi đơn đang ở trạng thái “Chờ xử lý” hoặc “Đã xác nhận”: bấm “Huỷ đơn”
            trong mục “Đơn hàng” của trang Tài khoản, hoặc liên hệ email, điện thoại bên dưới kèm mã đơn hàng.
          </p>
        ),
      },
      contactSection(),
    ],
  },

  guide: {
    path: "/huong-dan-mua-hang",
    eyebrow: "Mua sắm dễ dàng",
    title: "Hướng dẫn mua hàng",
    intro: `Các bước đặt mua sản phẩm ${COMPANY.brandName} trên website, từ chọn sản phẩm đến theo dõi đơn hàng.`,
    sections: [
      {
        heading: "Bước 1. Chọn sản phẩm",
        body: (
          <p>
            Vào mục <Link href="/san-pham">Sản phẩm</Link> hoặc dùng ô tìm kiếm trên thanh menu. Tại trang chi tiết, xem
            thành phần, công dụng, cách dùng, giá bán, chọn phân loại, số lượng và bấm thêm vào giỏ.
          </p>
        ),
      },
      {
        heading: "Bước 2. Kiểm tra giỏ hàng",
        body: (
          <p>
            Mở <Link href="/gio-hang">Giỏ hàng</Link> để tăng, giảm số lượng, xoá sản phẩm và xem tạm tính. Chọn các sản
            phẩm muốn mua và bấm thanh toán.
          </p>
        ),
      },
      {
        heading: "Bước 3. Nhập thông tin giao nhận",
        body: (
          <p>
            Bạn có thể đặt hàng không cần tài khoản: điền họ tên, số điện thoại, email, địa chỉ nhận hàng và ghi chú nếu có.
            Nếu đã <Link href="/tai-khoan">đăng nhập</Link>, bạn chọn nhanh địa chỉ đã lưu trong sổ địa chỉ. Phí giao hàng{" "}
            {SHIPPING_FEE_TEXT}/đơn được hiển thị trong tóm tắt đơn hàng.
          </p>
        ),
      },
      {
        heading: "Bước 4. Chọn phương thức thanh toán và đặt hàng",
        body: (
          <>
            <p>
              Chọn phương thức thanh toán hiển thị tại bước Thanh toán, kiểm tra lại
              sản phẩm, địa chỉ và tổng tiền, sau đó bấm <strong>“Đặt hàng”</strong>. Bằng việc đặt hàng, bạn đồng ý với{" "}
              <Link href="/dieu-khoan-su-dung">Quy định chung</Link> và{" "}
              <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>.
            </p>
            <p>
              Màn hình xác nhận hiển thị <strong>mã đơn hàng</strong> và hướng dẫn thanh toán (xem{" "}
              <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán</Link>).
            </p>
          </>
        ),
      },
      {
        heading: "Bước 5. Xác nhận và theo dõi đơn hàng",
        body: (
          <p>
            Nhân viên sẽ liên hệ xác nhận đơn trong giờ làm việc. Bạn theo dõi trạng thái (Chờ xử lý → Đã xác nhận → Đang
            chuẩn bị → Đang giao → Hoàn tất) tại <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link> bằng mã đơn và số
            điện thoại, hoặc trong mục “Đơn hàng” của <Link href="/tai-khoan">Tài khoản</Link>.
          </p>
        ),
      },
      {
        heading: "Bước 6. Nhận hàng",
        body: (
          <p>
            Kiểm tra ngoại quan kiện hàng khi nhận, thanh toán cho nhân viên giao hàng và giữ lại phiếu giao hàng. Xem chi
            tiết tại <Link href="/ho-tro/chinh-sach-giao-hang">Chính sách vận chuyển</Link> và{" "}
            <Link href="/ho-tro/doi-tra">Chính sách đổi trả</Link>.
          </p>
        ),
      },
      contactSection("Cần hỗ trợ đặt hàng?"),
    ],
  },

  terms: {
    path: "/dieu-khoan-su-dung",
    eyebrow: "Quy định chung",
    title: "Quy định chung và điều khoản sử dụng",
    intro: `Các quy định áp dụng khi khách hàng truy cập, đăng ký tài khoản và mua hàng trên website thương mại điện tử bán hàng ${COMPANY.website}.`,
    sections: [
      {
        heading: "1. Giới thiệu",
        body: (
          <>
            <p>
              Website {COMPANY.website} là website thương mại điện tử bán hàng do <Seller /> thiết lập để giới thiệu và bán
              các sản phẩm mặt nạ chăm sóc da mang thương hiệu {COMPANY.brandName}.
            </p>
            <CompanyCallout />
            <p>
              Khi truy cập website, đăng ký tài khoản hoặc đặt hàng, khách hàng đồng ý tuân thủ các quy định dưới đây cùng
              các chính sách được công bố trên website.
            </p>
          </>
        ),
      },
      {
        heading: "2. Tài khoản khách hàng",
        body: (
          <ul>
            <li>Khách hàng có thể đặt hàng không cần tài khoản, hoặc đăng ký tài khoản bằng email để lưu địa chỉ và theo dõi đơn.</li>
            <li>Khách hàng cung cấp thông tin chính xác, đầy đủ và tự chịu trách nhiệm bảo mật mật khẩu của mình.</li>
            <li>Chúng tôi có quyền tạm khoá tài khoản có dấu hiệu gian lận, đặt hàng ảo hoặc vi phạm pháp luật, quy định này.</li>
          </ul>
        ),
      },
      {
        heading: "3. Thông tin sản phẩm và giá",
        body: (
          <ul>
            <li>
              Thông tin sản phẩm (tên, thành phần, công dụng, cách dùng, quy cách, xuất xứ) được cung cấp trung thực theo
              thông tin của nhà sản xuất và hồ sơ công bố sản phẩm mỹ phẩm.
            </li>
            <li>Giá niêm yết bằng VNĐ, đã bao gồm VAT. Giá tại thời điểm đặt hàng được áp dụng cho đơn hàng đó.</li>
            <li>
              Trường hợp có sai sót về giá hoặc thông tin do lỗi hệ thống, chúng tôi sẽ liên hệ khách hàng để xác nhận lại
              trước khi giao; khách hàng có quyền huỷ đơn.
            </li>
            <li>
              Sản phẩm là mỹ phẩm, không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh. Hiệu quả có thể khác
              nhau tuỳ cơ địa.
            </li>
          </ul>
        ),
      },
      {
        heading: "4. Quy trình giao dịch",
        body: (
          <p>
            Khách hàng đặt hàng theo <Link href="/huong-dan-mua-hang">Hướng dẫn mua hàng</Link>. Hợp đồng mua bán được xác
            lập khi chúng tôi xác nhận đơn hàng. Việc thanh toán, giao nhận, đổi trả được thực hiện theo{" "}
            <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán</Link>,{" "}
            <Link href="/ho-tro/chinh-sach-giao-hang">Chính sách vận chuyển</Link> và{" "}
            <Link href="/ho-tro/doi-tra">Chính sách đổi trả và hoàn tiền</Link>.
          </p>
        ),
      },
      {
        heading: "5. Quyền và nghĩa vụ của người bán",
        body: (
          <ul>
            <li>Cung cấp đầy đủ, chính xác thông tin về doanh nghiệp, sản phẩm, giá, phương thức thanh toán và giao nhận.</li>
            <li>Bảo đảm sản phẩm chính hãng, đúng chất lượng, nguồn gốc, hạn sử dụng như đã công bố.</li>
            <li>
              Bảo vệ thông tin cá nhân của khách hàng theo <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>.
            </li>
            <li>Tiếp nhận và giải quyết khiếu nại của khách hàng theo quy định tại mục 7.</li>
            <li>Có quyền từ chối đơn hàng có thông tin không chính xác hoặc có dấu hiệu gian lận.</li>
          </ul>
        ),
      },
      {
        heading: "6. Quyền và nghĩa vụ của khách hàng",
        body: (
          <ul>
            <li>Được cung cấp thông tin trung thực về sản phẩm và được đổi trả, hoàn tiền theo chính sách đã công bố.</li>
            <li>Cung cấp thông tin chính xác khi đặt hàng; thanh toán đầy đủ cho đơn hàng đã nhận.</li>
            <li>Không sử dụng website để đặt hàng giả mạo, phát tán mã độc, thu thập trái phép dữ liệu hoặc gây rối hệ thống.</li>
            <li>Không sao chép, sử dụng nội dung, hình ảnh, nhãn hiệu {COMPANY.brandName} khi chưa có sự đồng ý bằng văn bản.</li>
          </ul>
        ),
      },
      {
        heading: "7. Giải quyết khiếu nại, tranh chấp",
        body: (
          <>
            <p>
              Khách hàng gửi khiếu nại qua email {COMPANY.email}, điện thoại {COMPANY.phoneDisplay} hoặc trực tiếp tại địa
              chỉ công ty. Chúng tôi tiếp nhận và phản hồi trong vòng 24 giờ làm việc, giải quyết trong thời hạn tối đa 07
              ngày làm việc kể từ khi nhận đủ thông tin.
            </p>
            <p>
              Tranh chấp được ưu tiên giải quyết bằng thương lượng, hoà giải. Trường hợp không thoả thuận được, một trong các
              bên có quyền đưa vụ việc ra Toà án nhân dân có thẩm quyền tại TP. Hồ Chí Minh theo quy định của pháp luật Việt
              Nam.
            </p>
          </>
        ),
      },
      {
        heading: "8. Hiệu lực",
        body: (
          <p>
            Quy định này có hiệu lực kể từ ngày đăng tải. Mọi thay đổi sẽ được cập nhật trên trang này; phiên bản tại thời
            điểm đặt hàng được áp dụng cho đơn hàng đó.
          </p>
        ),
      },
    ],
  },

  contact: {
    path: "/ho-tro/lien-he",
    eyebrow: "Liên hệ",
    title: "Liên hệ với chúng tôi",
    intro: "Thông tin doanh nghiệp và các kênh hỗ trợ khách hàng của website.",
    sections: [
      {
        heading: "Thông tin doanh nghiệp",
        body: <CompanyCallout />,
      },
      {
        heading: "Chúng tôi có thể hỗ trợ",
        body: (
          <ul>
            <li>Tư vấn chọn sản phẩm và cách dùng mặt nạ.</li>
            <li>
              Kiểm tra tình trạng đơn hàng — hoặc tự tra cứu tại <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link>.
            </li>
            <li>
              Huỷ đơn, đổi trả, hoàn tiền theo <Link href="/ho-tro/doi-tra">Chính sách đổi trả</Link>.
            </li>
            <li>Tiếp nhận góp ý, khiếu nại về sản phẩm và dịch vụ.</li>
          </ul>
        ),
      },
    ],
  },

  faq: {
    path: "/ho-tro/cau-hoi-thuong-gap",
    eyebrow: "Hỗ trợ",
    title: "Câu hỏi thường gặp",
    intro: "Giải đáp nhanh về đặt hàng, thanh toán, giao hàng và đổi trả.",
    sections: [
      {
        heading: "Tôi có cần tạo tài khoản để đặt hàng không?",
        body: (
          <p>
            Không bắt buộc. Bạn có thể đặt hàng chỉ với họ tên, số điện thoại và địa chỉ. Tạo tài khoản giúp bạn lưu sổ địa
            chỉ, danh sách yêu thích và xem lại lịch sử đơn hàng.
          </p>
        ),
      },
      {
        heading: "Website hỗ trợ những hình thức thanh toán nào?",
        body: (
          <p>
            Thanh toán khi nhận hàng (COD) và các phương thức khác hiển thị tại bước Thanh toán. Xem <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán</Link>.
          </p>
        ),
      },
      {
        heading: "Phí giao hàng là bao nhiêu và bao lâu tôi nhận được hàng?",
        body: (
          <p>
            Phí giao hàng {SHIPPING_FEE_TEXT}/đơn trên toàn quốc. Nội thành TP. Hồ Chí Minh dự kiến 1–2 ngày làm việc, các
            tỉnh thành khác 3–5 ngày làm việc. Xem <Link href="/ho-tro/chinh-sach-giao-hang">Chính sách vận chuyển</Link>.
          </p>
        ),
      },
      {
        heading: "Làm sao để theo dõi đơn hàng?",
        body: (
          <p>
            Nhập mã đơn hàng và số điện thoại tại <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link>, hoặc xem mục “Đơn
            hàng” trong <Link href="/tai-khoan">Tài khoản</Link> nếu bạn đã đăng nhập khi đặt.
          </p>
        ),
      },
      {
        heading: "Tôi có thể huỷ đơn không?",
        body: (
          <p>
            Có, miễn phí khi đơn đang ở trạng thái “Chờ xử lý” hoặc “Đã xác nhận”. Bấm “Huỷ đơn” trong mục Đơn hàng của tài
            khoản, hoặc gọi {COMPANY.phoneDisplay} kèm mã đơn.
          </p>
        ),
      },
      {
        heading: "Sản phẩm bị lỗi hoặc giao sai thì sao?",
        body: (
          <p>
            Báo cho chúng tôi trong vòng 07 ngày kể từ khi nhận hàng, kèm hình ảnh hoặc video. Chúng tôi đổi mới hoặc hoàn
            tiền miễn phí. Xem <Link href="/ho-tro/doi-tra">Chính sách đổi trả và hoàn tiền</Link>.
          </p>
        ),
      },
      contactSection("Chưa tìm thấy câu trả lời?"),
    ],
  },
};

export function policyMetadata(key: PolicyKey) {
  const p = POLICIES[key];
  return {
    title: `${p.title} | DOPAMIND`,
    description: p.intro,
    alternates: { canonical: p.path },
  };
}

export function PolicyPage({ policyKey }: { policyKey: PolicyKey }) {
  const policy = POLICIES[policyKey];
  const showUpdated = policyKey !== "contact" && policyKey !== "faq";

  return (
    <section className="px-[clamp(20px,4vw,64px)] py-[clamp(48px,7vw,104px)]">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Chính sách" className="order-2 lg:order-1">
          <p className="text-[11px] font-medium uppercase tracking-[.18em] text-charcoal/45">Chính sách & hỗ trợ</p>
          <ul className="mt-4 flex flex-col gap-1 border-l border-charcoal/10">
            {[
              ...POLICY_LINKS,
              { label: "Câu hỏi thường gặp", href: "/ho-tro/cau-hoi-thuong-gap" },
              { label: "Liên hệ", href: "/ho-tro/lien-he" },
            ].map((link) => {
              const active = link.href === policy.path;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`-ml-px flex min-h-10 items-center border-l pl-4 text-sm transition-colors ${
                      active
                        ? "border-purple font-medium text-charcoal"
                        : "border-transparent text-charcoal/60 hover:text-charcoal"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="order-1 min-w-0 lg:order-2">
          <p className="text-xs uppercase tracking-[.16em] text-charcoal/45">{policy.eyebrow}</p>
          <h1 className="mt-3 text-[clamp(30px,4.5vw,48px)] font-medium leading-[1.15] tracking-tight text-charcoal">
            {policy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-charcoal/60">{policy.intro}</p>
          {showUpdated && <p className="mt-3 text-xs text-charcoal/40">{UPDATED}</p>}

          <div className="policy-body mt-10">
            {policy.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

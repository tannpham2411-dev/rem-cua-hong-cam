/* Rèm cửa Hồng Cẩm – script.js */
(function () {
  'use strict';

  // ---------- Dữ liệu sản phẩm ----------
  // Ảnh nằm trong assets/images/ – xem assets/images/README.md để biết tên file cần thay.
  const IMG = 'assets/images/';
  const PK = IMG + 'phong-khach/';
  const PN = IMG + 'phong-ngu/';
  const GA = IMG + 'ga-goi/'; // ảnh bộ ga gối (đã nén 1200px) – mỗi màu 1 file
  const DEFAULT_PRODUCTS = [
    {
      id: 'rem-2-lop-kem-nga', name: 'Rèm Vải 2 Lớp Gấm Lì', cat: 'rem-vai', cats: ['rem-vai', 'rem-voan'], tag: 'Rèm vải',
      material: 'Vải gấm lì + voan Hàn Quốc', price: 'Từ 200.000 đ/m', img: PK + 'rem-xam.webp',
      images: [PK + 'rem-xam.webp', PK + 'rem-xanh.webp'],
      light: 70, lightText: '70% – Cản sáng tốt, vẫn dịu nhẹ',
      desc: 'Bộ rèm 2 lớp gồm lớp vải gấm lì dày dặn và lớp voan mỏng nhẹ, tông màu ấm áp. Ban ngày kéo voan lấy sáng dịu, ban đêm kéo gấm để riêng tư.',
      specs: [['Chất liệu', 'Gấm lì + voan Hàn Quốc'], ['Bảo hành', '12 tháng đường may & phụ kiện']],
      colors: [
        { name: 'Ghi Sáng', code: 'HC-03', hex: '#B9BDC0', img: PK + 'rem-xam.webp' },
        { name: 'Kem Ngà', code: 'HC-01', hex: '#F2ECE1' },
        { name: 'Be Ấm', code: 'HC-02', hex: '#D8C8B4' }
      ]
    },
    {
      id: 'rem-chong-nang-nau-ca-phe', name: 'Rèm Vải Chống Nắng', cat: 'rem-vai', cats: ['rem-vai'], tag: 'Rèm vải',
      material: 'Vải cản sáng 95%', price: 'Từ 520.000 đ/m', img: PK + 'rem-chong-nang-nau.webp',
      light: 95, lightText: '95% – Chống nắng, chống chói',
      desc: 'Vải dệt dày phủ lớp chống nắng, giảm nhiệt cho phòng hướng Tây. Màu nâu cà phê sang trọng, dễ phối với nội thất gỗ.',
      specs: [['Chất liệu', 'Polyester dệt dày phủ chống UV'], ['Chống tia UV', 'Có'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Nâu Cà Phê', code: 'HC-04', hex: '#7A543E', img: PK + 'rem-chong-nang-nau.webp' },
        { name: 'Nâu Socola', code: 'HC-05', hex: '#4E3427' },
        { name: 'Xám Than', code: 'HC-06', hex: '#464A4E' }
      ]
    },
    {
      id: 'rem-cau-vong-hien-dai', name: 'Rèm Cầu Vồng Hiện Đại', cat: 'rem-cau-vong', cats: ['rem-cau-vong'], tag: 'Rèm cầu vồng',
      material: 'Polyester cao cấp', price: 'Từ 380.000 đ/m²', img: PK + 'rem-cau-vong-nau.webp',
      images: [PK + 'rem-cau-vong-nau.webp', PK + 'rem-cau-vong-kem.webp', PN + 'rem-cau-vong-xam-1.webp'],
      light: 55, lightText: '40–70% – Điều chỉnh linh hoạt',
      desc: 'Rèm cầu vồng gồm các dải vải đặc xen dải vải thưa, kéo lên xuống để điều chỉnh ánh sáng. Phù hợp phòng khách, văn phòng, tối giản và dễ vệ sinh.',
      specs: [['Chất liệu', 'Polyester cao cấp'], ['Cơ cấu', 'Dây kéo / motor (tùy chọn)'], ['Vệ sinh', 'Lau ẩm, không bám bụi'], ['Bảo hành', '12 tháng cơ cấu']],
      colors: [
        { name: 'Nâu Gỗ Nhạt', code: 'HC-07', hex: '#B89B7D', img: PK + 'rem-cau-vong-nau.webp' },
        { name: 'Kem Sáng', code: 'HC-08', hex: '#ECE2CE', img: PK + 'rem-cau-vong-kem.webp' },
        { name: 'Xám Ghi', code: 'HC-09', hex: '#9FA3A6', img: PN + 'rem-cau-vong-xam-1.webp' },
        { name: 'Trắng Tinh', code: 'HC-10', hex: '#F7F6F2' }
      ]
    },
    {
      id: 'rem-vai-2-lop-hien-dai', name: 'Rèm Vải 2 Lớp Hiện Đại', cat: 'rem-vai', cats: ['rem-vai', 'rem-voan'], tag: 'Rèm vải',
      material: 'Vải gấm lì + voan trắng mịn', price: 'Từ 650.000 đ/m', img: PK + 'rem-2-lop-hien-dai-1.webp',
      images: [PK + 'rem-2-lop-hien-dai-1.webp', PK + 'rem-2-lop-hien-dai-2.webp', PK + 'rem-2-lop-hien-dai-3.webp'],
      light: 85, lightText: '85% – Cản sáng tốt, dịu mắt',
      desc: 'Mẫu rèm 2 lớp thi công thực tế cho căn hộ và nhà phố hiện đại. Kết hợp lớp vải tông ghi/be sang trọng với lớp voan trắng mềm mại lấy sáng ban ngày.',
      specs: [['Chất liệu', 'Vải gấm lì + voan trắng'], ['Cản sáng', '85%'], ['Bảo hành', '12 tháng đường may & phụ kiện']],
      colors: [
        { name: 'Ghi Be', code: 'HC-29', hex: '#B5AEA5', img: PK + 'rem-2-lop-hien-dai-1.webp' },
        { name: 'Xám Bạc Sáng', code: 'HC-30', hex: '#C2C5C8', img: PK + 'rem-2-lop-hien-dai-2.webp' },
        { name: 'Xám Đậm', code: 'HC-31', hex: '#6F7378', img: PK + 'rem-2-lop-hien-dai-3.webp' }
      ]
    },
    {
      id: 'rem-2-lop-xanh-duong', name: 'Rèm Vải 2 Lớp Voan Trắng', cat: 'rem-vai', cats: ['rem-vai', 'rem-voan'], tag: 'Rèm vải',
      material: 'Vải cản sáng + voan trắng', price: 'Từ 580.000 đ/m', img: PN + 'rem-2-lop-xanh-1.webp',
      images: [PN + 'rem-2-lop-xanh-1.webp', PN + 'rem-2-lop-xanh-2.webp', PN + 'rem-2-lop-xanh-3.webp'],
      light: 90, lightText: '90% – Chống nắng, tạo điểm nhấn',
      desc: 'Tông xanh dương nổi bật phối voan trắng tinh tế, mang lại cảm giác mát mắt và hiện đại cho phòng ngủ lẫn phòng khách.',
      specs: [['Chất liệu', 'Vải gấm chống nắng + voan'], ['Cản sáng', '90%'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Xanh Dương', code: 'HC-32', hex: '#28568C', img: PN + 'rem-2-lop-xanh-1.webp' },
        { name: 'Xanh Coban', code: 'HC-33', hex: '#3474B4', img: PN + 'rem-2-lop-xanh-3.webp' },
        { name: 'Xanh Navy', code: 'HC-34', hex: '#243A5E', img: PN + 'rem-2-lop-xanh-2.webp' }
      ]
    },
    {
      id: 'rem-gam-2-mau', name: 'Rèm Vải Gấm 2 Màu', cat: 'rem-vai', cats: ['rem-vai'], tag: 'Rèm vải',
      material: 'Vải gấm dệt dày chống nắng', price: 'Từ 550.000 đ/m', img: PK + 'rem-gam-2-mau-1.webp',
      images: [PK + 'rem-gam-2-mau-1.webp', PK + 'rem-gam-2-mau-2.webp', PK + 'rem-gam-2-mau-3.webp', PK + 'rem-gam-2-mau-4.webp'],
      light: 95, lightText: '95% – Cản nắng, sóng rèm dày đẹp',
      desc: 'Rèm gấm phối 2 tông màu tinh tế (xám bạc – than chì hoặc xám – cam đất), độ rũ nặng đẹp, đường sóng đều và giữ form lâu dài.',
      specs: [['Chất liệu', 'Vải gấm dệt dày 3 lớp'], ['Cản sáng', '95%'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Xám Bạc Phối Than', code: 'HC-35', hex: '#7A7E86', img: PK + 'rem-gam-2-mau-1.webp' },
        { name: 'Xám Tro Nhạt', code: 'HC-36', hex: '#B4B7BC', img: PK + 'rem-gam-2-mau-2.webp' },
        { name: 'Cam Đất Phối Xám', code: 'HC-37', hex: '#C65B3B', img: PK + 'rem-gam-2-mau-4.webp' }
      ]
    },
    {
      id: 'rem-cau-vong-xam-khoi', name: 'Rèm Cầu Vồng Hàn Quốc', cat: 'rem-cau-vong', cats: ['rem-cau-vong'], tag: 'Rèm cầu vồng',
      material: 'Polyester dệt 2 lớp Hàn Quốc', price: 'Từ 380.000 đ/m²', img: PN + 'rem-cau-vong-xam-1.webp',
      images: [PN + 'rem-cau-vong-xam-1.webp', PN + 'rem-cau-vong-xam-2.webp', PN + 'rem-cau-vong-xam-3.webp'],
      light: 85, lightText: '85% – Điều chỉnh sáng linh hoạt',
      desc: 'Rèm cầu vồng tông xám khói sang trọng, lắp gọn sát khung cửa sổ phòng ngủ và góc làm việc, dễ kéo và không chiếm diện tích.',
      specs: [['Chất liệu', 'Polyester 2 lớp cao cấp'], ['Cơ cấu', 'Dây kéo êm / hỗ trợ gắn motor'], ['Bảo hành', '12 tháng cơ cấu']],
      colors: [
        { name: 'Xám Khói', code: 'HC-38', hex: '#585C63', img: PN + 'rem-cau-vong-xam-1.webp' },
        { name: 'Xám Ghi', code: 'HC-39', hex: '#8A8E94', img: PN + 'rem-cau-vong-xam-2.webp' },
        { name: 'Xám Sáng', code: 'HC-40', hex: '#B9BDC2', img: PN + 'rem-cau-vong-xam-3.webp' }
      ]
    },
    {
      id: 'rem-cuon-van-phong', name: 'Rèm Cuộn Chống Nắng', cat: 'rem-cuon', cats: ['rem-cuon'], tag: 'Rèm cuộn',
      material: 'Vải phủ nhựa chống nắng 100%', price: 'Từ 250.000 đ/m²', img: PK + 'rem-cuon-van-phong-1.webp',
      images: [PK + 'rem-cuon-van-phong-1.webp', PK + 'rem-cuon-van-phong-2.webp', PK + 'rem-cuon-van-phong-3.webp', PK + 'rem-cuon-van-phong-4.webp'],
      light: 100, lightText: '100% – Chống nắng, chống chói màn hình',
      desc: 'Giải pháp gọn nhẹ, bền bỉ cho văn phòng công ty, vách kính lớn và cửa sổ gia đình. Cản sáng tuyệt đối, cách nhiệt tốt và dễ lau chùi.',
      specs: [['Chất liệu', 'Polyester phủ chống nắng 100%'], ['Vệ sinh', 'Lau khăn ẩm nhanh gọn'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Xám Văn Phòng', code: 'HC-41', hex: '#7C8085', img: PK + 'rem-cuon-van-phong-1.webp' },
        { name: 'Ghi Sáng', code: 'HC-42', hex: '#C6C8CA', img: PK + 'rem-cuon-van-phong-2.webp' },
        { name: 'Kem Ấm', code: 'HC-43', hex: '#DFD8C4', img: PK + 'rem-cuon-van-phong-4.webp' }
      ]
    },
    {
      id: 'rem-linen-phong-ngu', name: 'Rèm Vải Linen', cat: 'rem-vai-linen', cats: ['rem-vai-linen', 'rem-vai'], tag: 'Rèm vải linen',
      material: 'Linen pha cotton', price: 'Từ 690.000 đ/m', img: PN + 'rem-linen-nau.webp',
      images: [PN + 'rem-linen-nau.webp', PN + 'rem-2-lop-voan.webp', PN + 'rem-cua-so.webp'],
      light: 50, lightText: '50% – Lọc sáng tự nhiên',
      desc: 'Chất linen thô mộc, thoáng mát, tạo cảm giác ấm cúng kiểu Scandinavian. Ánh sáng lọc qua vải rất dịu, thích hợp phòng ngủ cần thông thoáng.',
      specs: [['Chất liệu', 'Linen pha cotton'], ['Giặt', 'Giặt nhẹ, ủi mặt trái'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Be Lanh', code: 'HC-11', hex: '#D9CCB9', img: PN + 'rem-linen-nau.webp' },
        { name: 'Trắng Ngà', code: 'HC-12', hex: '#F5F1E6' },
        { name: 'Xám Tro', code: 'HC-13', hex: '#8F9498' }
      ]
    },
    {
      id: 'rem-can-sang-xam-khoi', name: 'Rèm Vải Cản Sáng Blackout', cat: 'rem-vai', cats: ['rem-vai'], tag: 'Rèm vải',
      material: 'Vải blackout 100%', price: 'Từ 590.000 đ/m', img: PN + 'rem-can-sang-xam-khoi.webp',
      images: [PN + 'rem-can-sang-xam-khoi.webp', PN + 'rem-2-lop-xanh.webp'],
      light: 100, lightText: '100% – Tối hoàn toàn (blackout)',
      desc: 'Vải blackout 3 lớp cản sáng tuyệt đối, cách âm nhẹ và giữ nhiệt. Lý tưởng cho phòng ngủ, phòng xem phim hoặc người ngủ nhạy sáng.',
      specs: [['Chất liệu', 'Blackout 3 lớp'], ['Cách nhiệt / âm', 'Tốt'], ['Bảo hành', '12 tháng']],
      colors: [
        { name: 'Xám Khói', code: 'HC-14', hex: '#6C7278', img: PN + 'rem-can-sang-xam-khoi.webp' },
        { name: 'Xanh Navy', code: 'HC-15', hex: '#2C3F63', img: PN + 'rem-2-lop-xanh.webp' },
        { name: 'Nâu Đất', code: 'HC-16', hex: '#7D5A44' }
      ]
    },
    {
      id: 'rem-voan-theu-nhe', name: 'Rèm Voan Thêu Nhẹ', cat: 'rem-voan', cats: ['rem-voan'], tag: 'Rèm voan',
      material: 'Voan thêu cao cấp', price: 'Từ 420.000 đ/m', img: PN + 'rem-voan-kem.webp',
      light: 10, lightText: '10% – Xuyên sáng, tạo riêng tư nhẹ',
      desc: 'Voan thêu họa tiết tinh tế, mềm mại, bay nhẹ theo gió. Dùng độc lập hoặc làm lớp trong của bộ rèm 2 lớp để thêm phần lãng mạn.',
      specs: [['Chất liệu', 'Voan thêu cao cấp'], ['Giặt', 'Giặt tay / máy chế độ nhẹ'], ['Bảo hành', '6 tháng đường may']],
      colors: [
        { name: 'Trắng Voan', code: 'HC-17', hex: '#F9F8F5', img: PN + 'rem-voan-kem.webp' },
        { name: 'Kem Nhạt', code: 'HC-18', hex: '#F2EBD9' },
        { name: 'Hồng Phấn', code: 'HC-19', hex: '#EFCAD2' }
      ]
    },
    {
      id: 'chan-ga-cotton-satin', name: 'Bộ Chăn Ga Cotton Satin', cat: 'chan-ga-goi', tag: 'Chăn ga gối',
      material: 'Cotton satin 100%', price: 'từ 1.290.000đ/bộ', img: GA + 'chan-ga-cotton-satin.jpg',
      light: null,
      desc: 'Bộ chăn ga gối cotton satin 100% mềm mịn, bóng nhẹ, thấm hút tốt và không xù lông. Có đủ size 1m6, 1m8, 2m2.',
      specs: [['Chất liệu', 'Cotton satin 100%'], ['Mật độ sợi', '300TC'], ['Bộ gồm', 'Ga, 2 vỏ gối nằm, vỏ chăn'], ['Kích thước', '1m6 / 1m8 / 2m2'], ['Bảo hành', 'Đổi trả 7 ngày nếu lỗi nhà may']],
      colors: [
        { name: 'Trắng ngọc', code: 'HC-20', hex: '#F6F4EF', img: GA + 'chan-ga-cotton-satin.jpg' },
        { name: 'Be cát', code: 'HC-21', hex: '#DDD1BE' },
        { name: 'Xám bạc', code: 'HC-22', hex: '#BDC1C6' }
      ]
    },
    {
      id: 'chan-ga-tencel-be', name: 'Bộ Chăn Ga Tencel Be', cat: 'chan-ga-goi', tag: 'Chăn ga gối',
      material: 'Tencel lụa mát', price: 'từ 1.890.000đ/bộ', img: GA + 'chan-ga-tencel-be.jpg',
      light: null,
      desc: 'Sợi Tencel từ gỗ bạch đàn, mát lạnh, mềm như lụa và thân thiện với da nhạy cảm. Rất hợp khí hậu nóng ẩm của TP.HCM.',
      specs: [['Chất liệu', 'Tencel (Lyocell) 100%'], ['Cảm giác', 'Mát, mềm, thoáng'], ['Bộ gồm', 'Ga, 2 vỏ gối nằm, vỏ chăn'], ['Kích thước', '1m6 / 1m8 / 2m2'], ['Bảo hành', 'Đổi trả 7 ngày nếu lỗi nhà may']],
      colors: [
        { name: 'Be Tencel', code: 'HC-23', hex: '#DFD3C3', img: GA + 'chan-ga-tencel-be.jpg' },
        { name: 'Xanh mint', code: 'HC-24', hex: '#B8D4CC' },
        { name: 'Hồng pastel', code: 'HC-25', hex: '#EBC3CC' }
      ]
    },
    {
      id: 'chan-ga-lua-nau-go', name: 'Bộ Chăn Ga Lụa Nâu Gỗ', cat: 'chan-ga-goi', tag: 'Chăn ga gối',
      material: 'Lụa tơ tằm nhân tạo', price: 'từ 2.250.000đ/bộ', img: GA + 'chan-ga-lua-nau-go.jpg',
      light: null,
      desc: 'Lụa nhân tạo óng ánh màu nâu gỗ ấm, cho phòng ngủ sang trọng như khách sạn. Bề mặt trơn mượt, ít nhăn.',
      specs: [['Chất liệu', 'Lụa tơ tằm nhân tạo'], ['Cảm giác', 'Trơn mượt, óng ánh'], ['Bộ gồm', 'Ga, 2 vỏ gối nằm, vỏ chăn'], ['Kích thước', '1m6 / 1m8 / 2m2'], ['Bảo hành', 'Đổi trả 7 ngày nếu lỗi nhà may']],
      colors: [
        { name: 'Nâu gỗ ấm', code: 'HC-26', hex: '#8B5E3C', img: GA + 'chan-ga-lua-nau-go.jpg' },
        { name: 'Vàng champagne', code: 'HC-27', hex: '#DEC8A4' },
        { name: 'Xám khói', code: 'HC-28', hex: '#7E8287' }
      ]
    },
    {
      // ===== SẢN PHẨM NHIỀU MÀU (variants) =====
      // Mỗi bộ ga chỉ cần 1 object. Muốn thêm màu: chép ảnh vào assets/images/ga-goi/ rồi thêm 1 dòng vào `variants`:
      //   { name: 'Tên màu', hex: '#RRGGBB', image: GA + 'ten-file.jpg' }
      // Màu đầu tiên trong danh sách sẽ là màu mặc định khi tải trang.
      id: 'bo-ga-goi-tron', name: 'Bộ ga gối màu trơn', cat: 'chan-ga-goi', tag: 'Chăn ga gối',
      material: 'Vải mềm, thoáng mát', price: '185.000đ/bộ',
      light: null,
      desc: 'Bộ ga gối màu trơn, nhiều màu để bạn chọn. Bấm vào ô màu để xem ảnh thực tế từng màu. Giá hợp lý, phù hợp nhu cầu sử dụng hằng ngày.',
      specs: [['Bộ gồm', 'Ga và vỏ gối'], ['Giá', '185.000đ/bộ'], ['Liên hệ', 'Tư vấn size và chất liệu chi tiết']],
      variants: [
        { name: 'Đen', hex: '#2E2E31', image: GA + 'ga-den.jpg' },
        { name: 'Xanh matcha', hex: '#A7D2C7', image: GA + 'ga-xanh-matcha.jpg' },
        { name: 'Xanh hải quân', hex: '#3A6EDB', image: GA + 'ga-xanh-hai-quan.jpg' },
        { name: 'Cam đào', hex: '#F0AE97', image: GA + 'ga-cam-dao.jpg' },
        { name: 'Hồng baby', hex: '#F08CB4', image: GA + 'ga-hong-baby.jpg' },
        { name: 'Cam', hex: '#E8620F', image: GA + 'ga-cam.jpg' },
        { name: 'Đỏ tươi', hex: '#DC3228', image: GA + 'ga-do-tuoi.jpg' },
        { name: 'Kem', hex: '#F1E9D6', image: GA + 'ga-kem.jpg' },
        { name: 'Tím cà', hex: '#8E4FCB', image: GA + 'ga-tim-ca.jpg' },
        { name: 'Ruốc hồng', hex: '#E0909D', image: GA + 'ga-ruoc-hong.jpg' },
        { name: 'Xanh bích', hex: '#1B2DD6', image: GA + 'ga-xanh-bich.jpg' },
        { name: 'Tím cẩm', hex: '#6A1F8E', image: GA + 'ga-tim-cam.jpg' },
        { name: 'Hồng 10 giờ', hex: '#B8338A', image: GA + 'ga-hong-10-gio.jpg' },
        { name: 'Xanh ngọc', hex: '#7FD3DC', image: GA + 'ga-xanh-ngoc.jpg' },
        { name: 'Ruốc đậm', hex: '#A5587A', image: GA + 'ga-ruoc-dam.jpg' },
        { name: 'Xanh lá', hex: '#8FCB2A', image: GA + 'ga-xanh-la.jpg' },
        { name: 'Xám xanh', hex: '#5F78AE', image: GA + 'ga-xam-xanh.jpg' },
        { name: 'Xám bạc', hex: '#B7BAC4', image: GA + 'ga-xam-bac.jpg' },
        { name: 'Xanh đen', hex: '#2A3A78', image: GA + 'ga-xanh-den.jpg' },
        { name: 'Xanh cổ vịt', hex: '#0E75AE', image: GA + 'ga-xanh-co-vit.jpg' },
        { name: 'Xám chì', hex: '#8E9093', image: GA + 'ga-xam-chi.jpg' },
        { name: 'Vàng', hex: '#F2C12E', image: GA + 'ga-vang.jpg' },
        { name: 'Dưa cải', hex: '#A8941E', image: GA + 'ga-dua-cai.jpg' },
        { name: 'Xanh rau má', hex: '#A8C52C', image: GA + 'ga-xanh-rau-ma.jpg' },
        { name: 'Cà phê', hex: '#B59A5A', image: GA + 'ga-ca-phe.jpg' },
        { name: 'Xanh rêu', hex: '#1F6B4E', image: GA + 'ga-xanh-reu.jpg' },
        { name: 'Xanh lý', hex: '#4BA6B8', image: GA + 'ga-xanh-ly.jpg' },
        { name: 'Đỏ đô', hex: '#B3212E', image: GA + 'ga-do-do.jpg' },
        { name: 'Hồng sen', hex: '#D63A74', image: GA + 'ga-hong-sen.jpg' }
      ]
    }
  ];

  const PROD_LS_KEY = 'hongcam_products_v1';
  const CAT_LABELS = {
    'rem-vai': 'Rèm vải', 'rem-vai-linen': 'Rèm vải linen', 'rem-voan': 'Rèm voan',
    'rem-cau-vong': 'Rèm cầu vồng', 'rem-cuon': 'Rèm cuộn', 'rem-tu-dong': 'Rèm tự động',
    'rem-la': 'Rèm lá', 'rem-sao-ngang': 'Rèm sáo ngang',
    'chan-ga-goi': 'Chăn ga gối', 'phu-kien': 'Phụ kiện'
  };
  const CAT_INTROS = {
    'all': 'Tuyển chọn các mẫu rèm may đo thực tế và bộ chăn ga gối được yêu thích nhất tại Rèm cửa Hồng Cẩm. Bấm vào từng mẫu để xem đầy đủ ảnh thực tế và bảng màu.',
    'rem-vai': 'Rèm vải 2 lớp, gấm chống nắng và blackout cản sáng 85–100%, sóng rèm rũ tự nhiên, may đo chuẩn từng khung cửa căn hộ và nhà phố.',
    'rem-vai-linen': 'Chất liệu linen pha cotton thô mộc, thoáng khí, lọc sáng tự nhiên dịu nhẹ — lý tưởng cho không gian tối giản, ấm cúng.',
    'rem-voan': 'Rèm voan trắng, voan thêu mềm mại giúp lấy sáng ban ngày mà vẫn giữ nét nhẹ nhàng, riêng tư cho phòng khách và phòng ngủ.',
    'rem-cau-vong': 'Rèm cầu vồng Hàn Quốc 2 lớp vải – lưới linh hoạt, lắp gọn sát khung cửa sổ, dễ vệ sinh và cực kỳ hiện đại.',
    'rem-cuon': 'Rèm cuộn chống nắng 100% gọn nhẹ, chống chói màn hình và cách nhiệt tốt cho văn phòng, vách kính và cửa sổ gia đình.',
    'rem-tu-dong': 'Hệ rèm gắn động cơ điều khiển từ xa hoặc kết nối nhà thông minh, vận hành êm ái cho cửa thông tầng và căn hộ cao cấp.',
    'rem-la': 'Rèm lá dọc xoay lật 180° lấy sáng linh hoạt, tối ưu chi phí cho văn phòng, showroom và vách kính lớn.',
    'rem-sao-ngang': 'Rèm sáo gỗ, sáo nhôm ngang thanh lịch giúp kiểm soát hướng nắng tinh tế cho cửa sổ phòng làm việc và phòng khách.',
    'chan-ga-goi': 'Bộ chăn ga gối Cotton satin, Tencel bạch đàn mát lạnh, Lụa và bộ ga trơn 29 màu dễ phối đồng bộ cùng màu rèm.',
    'phu-kien': 'Thanh treo rèm, ray trượt hợp kim nhôm êm ái, bát đỡ, dây vén và khoen rèm đồng bộ bền đẹp theo thời gian.',
    'saved': 'Danh sách các mẫu rèm và chăn ga bạn đã gắn dấu sao (★) để dễ so sánh và chốt mẫu.'
  };
  const OLD_CAT_MAP = { 'phong-khach': 'rem-vai', 'phong-ngu': 'rem-vai' };
  let PRODUCTS = DEFAULT_PRODUCTS.map((p) => ({
    ...p,
    cats: p.cats ? p.cats.slice() : [p.cat],
    images: p.images ? p.images.slice() : undefined,
    specs: p.specs ? p.specs.map((s) => s.slice()) : [],
    colors: p.colors ? p.colors.map((c) => ({ ...c })) : undefined,
    variants: p.variants ? p.variants.map((v, idx) => ({ code: `HC-G${String(idx + 1).padStart(2, '0')}`, ...v, images: v.images ? v.images.slice() : undefined })) : undefined
  }));
  try {
    const savedProds = JSON.parse(localStorage.getItem(PROD_LS_KEY) || 'null');
    if (Array.isArray(savedProds)) {
      // Tương thích ngược: chuyển danh mục cũ (phong-khach/phong-ngu) sang nhóm chất liệu mới
      PRODUCTS = savedProds.map((p) => {
        const def = DEFAULT_PRODUCTS.find((d) => d.id === p.id);
        const cat = OLD_CAT_MAP[p.cat] ? (def ? def.cat : OLD_CAT_MAP[p.cat]) : p.cat;
        const rawCats = def && def.cats ? def.cats.slice() : (Array.isArray(p.cats) ? p.cats.map((c) => OLD_CAT_MAP[c] || c) : [cat]);
        const cats = Array.from(new Set([cat, ...rawCats.filter((c) => CAT_LABELS[c])]));
        const colors = Array.isArray(p.colors) && p.colors.length ? p.colors : (def && def.colors ? def.colors.map((c) => ({ ...c })) : undefined);
        const variants = Array.isArray(p.variants) ? p.variants.map((v, idx) => ({ code: `HC-G${String(idx + 1).padStart(2, '0')}`, ...v })) : undefined;
        return { ...p, cat, cats, tag: CAT_LABELS[cat] || p.tag, colors, variants };
      });
      const existingIds = new Set(PRODUCTS.map((p) => p.id));
      DEFAULT_PRODUCTS.forEach((d) => {
        if (!existingIds.has(d.id)) PRODUCTS.unshift({ ...d, cats: d.cats ? d.cats.slice() : [d.cat], images: d.images ? d.images.slice() : undefined, specs: d.specs ? d.specs.map((s) => s.slice()) : [], colors: d.colors ? d.colors.map((c) => ({ ...c })) : undefined });
      });
    }
  } catch { /* bỏ qua nếu localStorage lỗi */ }

  function saveProducts() {
    try { localStorage.setItem(PROD_LS_KEY, JSON.stringify(PRODUCTS)); } catch { /* đầy bộ nhớ -> dùng Xuất code cập nhật */ }
  }
  let prodEditMode = sessionStorage.getItem('hc_admin') === '1';

  const DISTRICTS = [
    'Quận 1', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 'Quận 8', 'Quận 10', 'Quận 11', 'Quận 12',
    'Bình Thạnh', 'Gò Vấp', 'Phú Nhuận', 'Tân Bình', 'Tân Phú', 'Bình Tân', 'TP. Thủ Đức',
    'Bình Chánh', 'Hóc Môn', 'Củ Chi', 'Nhà Bè', 'Cần Giờ'
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Lazy images: hiệu ứng hiện mờ + xử lý ảnh lỗi ----------
  // 'load'/'error' không nổi bọt nên dùng capture ở document để bắt cho cả ảnh tạo động.
  function markLoaded(img) {
    img.classList.add('loaded');
    const box = img.closest('.product-img');
    if (box) box.classList.add('img-done');
  }
  document.addEventListener('load', (e) => { if (e.target.matches && e.target.matches('img.lazy-img')) markLoaded(e.target); }, true);
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img.matches || !img.matches('img.lazy-img')) return;
    img.style.display = 'none'; // ảnh thiếu/lỗi: hiện nền màu thay vì icon vỡ ảnh
    const box = img.closest('.product-img');
    if (box) box.classList.add('img-error');
  }, true);
  // Ảnh có sẵn trong HTML (hero) có thể đã tải xong trước khi script chạy
  $$('img.lazy-img').forEach((img) => { if (img.complete && img.naturalWidth) markLoaded(img); });

  // ---------- Header: đổi nền khi cuộn + menu mobile ----------
  const header = $('#header');
  const menuBtn = $('#menu-btn');
  const mobileMenu = $('#mobile-menu');
  const menuIcon = $('#menu-icon');

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuIcon.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  }
  menuBtn.addEventListener('click', () => toggleMenu());
  $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('click', (e) => { if (mobileMenu.classList.contains('is-open') && !header.contains(e.target)) toggleMenu(false); });

  // ---------- Biến thể màu (variants) ----------
  const selected = {};            // id sản phẩm -> chỉ số màu đang chọn
  const SWATCH_LIMIT = 7;         // số ô màu hiện sẵn trên thẻ, còn lại bấm "+N" để mở
  const hasVariants = (p) => Array.isArray(p.variants) && p.variants.length > 0;
  const getIdx = (p) => selected[p.id] || 0;
  const getVariant = (p) => (hasVariants(p) ? p.variants[getIdx(p)] : null);
  const currentImg = (p) => (getVariant(p) ? getVariant(p).image : p.img);
  const imgAlt = (p) => (getVariant(p) ? `${p.name} – màu ${getVariant(p).name}` : `${p.name} – ${p.material}`);
  // Nội dung gửi sang form tư vấn: "Tên bộ – màu X"
  const consultLabel = (p) => (getVariant(p) ? `${p.name} – màu ${getVariant(p).name}` : p.name);

  // Preload nhẹ: giữ tham chiếu để trình duyệt cache ảnh, chuyển màu gần như tức thì
  const preloadCache = new Map();
  function preload(url) {
    if (!preloadCache.has(url)) {
      const im = new Image();
      im.decoding = 'async';
      im.src = url;
      preloadCache.set(url, im);
    }
    return preloadCache.get(url);
  }
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const warmed = new Set();
  // Tải dần các màu còn lại của 1 sản phẩm (tối đa 2 ảnh cùng lúc, không chặn thao tác của khách)
  function warmUp(pid) {
    const p = PRODUCTS.find((x) => x.id === pid);
    if (!p || !hasVariants(p) || warmed.has(pid) || saveData) return;
    warmed.add(pid);
    const queue = p.variants.map((v) => v.image).filter((u) => !preloadCache.has(u));
    let active = 0;
    const next = () => {
      while (active < 2 && queue.length) {
        const im = preload(queue.shift());
        active++;
        const fin = () => { active--; next(); };
        if (im.complete) setTimeout(fin, 0);
        else { im.addEventListener('load', fin, { once: true }); im.addEventListener('error', fin, { once: true }); }
      }
    };
    next();
  }

  // Đổi ảnh có hiệu ứng mờ nhẹ; khung ảnh cố định tỉ lệ nên không bị nhảy kích thước
  function swapImage(img, url, alt) {
    if (!img) return;
    img.alt = alt;
    if (img.dataset.src === url) return;
    img.dataset.src = url;
    const token = (img._swap = (img._swap || 0) + 1);
    const pre = preload(url);
    const run = () => {
      if (img._swap !== token) return;
      img.classList.add('is-swapping');
      setTimeout(() => {
        if (img._swap !== token) return;
        img.style.display = '';
        img.src = url;
        const done = () => requestAnimationFrame(() => img.classList.remove('is-swapping'));
        if (img.decode) img.decode().then(done, done); else done();
      }, 160);
    };
    const fail = () => { if (img._swap === token) img.dataset.src = ''; };
    if (pre.complete) { if (pre.naturalWidth) run(); else fail(); }
    else { pre.addEventListener('load', run, { once: true }); pre.addEventListener('error', fail, { once: true }); }
  }

  function swatchesHTML(p, ctx) {
    const idx = getIdx(p);
    const extra = p.variants.length - SWATCH_LIMIT;
    const btns = p.variants.map((v, i) => `<button type="button" class="swatch${i >= SWATCH_LIMIT ? ' swatch-extra' : ''}" role="radio" aria-checked="${i === idx}" tabindex="${i === idx ? 0 : -1}" data-variant="${i}" data-product="${p.id}" aria-label="Màu ${esc(v.name)}" title="${esc(v.name)}"><span style="background:${esc(v.hex)}"></span></button>`).join('');
    const more = ctx === 'card' && extra > 0 ? `<button type="button" class="swatch-more" data-more data-extra="${extra}" aria-expanded="false" aria-label="Xem thêm ${extra} màu">+${extra}</button>` : '';
    return `<div class="swatch-row${ctx === 'modal' ? ' expanded' : ''}" role="radiogroup" aria-label="Chọn màu">${btns}${more}</div>`;
  }

  function applyVariant(p, i) {
    if (!hasVariants(p) || !p.variants[i]) return;
    selected[p.id] = i;
    const v = p.variants[i];
    $$(`.swatch[data-product="${p.id}"]`).forEach((b) => {
      const on = Number(b.dataset.variant) === i;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    $$(`[data-color-for="${p.id}"]`).forEach((el) => { el.textContent = v.name; });
    const mCode = $('#modal-color-code');
    if (mCode && typeof currentProduct !== 'undefined' && currentProduct === p) mCode.textContent = v.code ? `Mã: ${v.code}` : '';
    swapImage($(`.product-card[data-id="${p.id}"] .product-img img`), v.image, imgAlt(p));
    const cardTitleEl = $(`.product-card[data-id="${p.id}"] .product-card-title`);
    if (cardTitleEl) cardTitleEl.textContent = cardDisplayTitle(p);
    if (typeof currentProduct !== 'undefined' && currentProduct === p && modal.classList.contains('open')) renderGallery(p, 0);
  }

  // ---------- Render, lọc & tìm kiếm nhanh bộ sưu tập ----------
  const grid = $('#product-grid');
  const catIntro = $('#cat-intro');
  const searchInput = $('#product-search');
  const searchClear = $('#search-clear');
  let activeFilter = 'all';
  let searchQuery = '';

  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();

  // Định dạng tên hiển thị chuẩn ngoài thẻ: Tên loại + Màu chính + Mã bảng màu
  function cardDisplayTitle(p) {
    const primary = hasVariants(p) ? getVariant(p) : (Array.isArray(p.colors) && p.colors[0] ? p.colors[0] : null);
    if (!primary) return p.name;
    let title = p.name;
    if (primary.name && !norm(title).includes(norm(primary.name))) title += ` Màu ${primary.name}`;
    if (primary.code && !norm(title).includes(norm(primary.code))) title += ` – ${primary.code}`;
    return title;
  }

  function renderCatIntro() {
    if (!catIntro) return;
    const text = CAT_INTROS[activeFilter] || CAT_INTROS.all;
    catIntro.innerHTML = `<p>${esc(text)} Nhắn Zalo <a href="https://zalo.me/0353221731" target="_blank" rel="noopener" class="font-semibold text-wood hover:text-wood-dark underline decoration-wood/40">0353.221.731</a> để được tư vấn &amp; đo theo kích thước cửa miễn phí.</p>`;
  }

  // ---------- Lưu mẫu ưng ý (★) & tự đẩy lên đầu ----------
  const SAVED_LS_KEY = 'hongcam_saved_products_v1';
  const savedIds = new Set();
  try {
    const rawSaved = JSON.parse(localStorage.getItem(SAVED_LS_KEY) || '[]');
    if (Array.isArray(rawSaved)) rawSaved.forEach((id) => { if (typeof id === 'string') savedIds.add(id); });
  } catch { /* bỏ qua nếu localStorage lỗi */ }
  function saveSavedIds() {
    try { localStorage.setItem(SAVED_LS_KEY, JSON.stringify(Array.from(savedIds))); } catch { /* bỏ qua */ }
  }
  const savedFilterBtn = $('#saved-filter-btn');
  function syncSavedFilterBtn() {
    if (!savedFilterBtn) return;
    const count = PRODUCTS.filter((p) => savedIds.has(p.id)).length;
    savedFilterBtn.textContent = `★ Đã lưu (${count})`;
    savedFilterBtn.classList.toggle('hidden', count === 0);
    if (count === 0 && activeFilter === 'saved') setFilter('all');
  }
  function syncModalStar() {
    const btn = $('#modal-star');
    if (!btn || typeof currentProduct === 'undefined' || !currentProduct) return;
    const on = savedIds.has(currentProduct.id);
    btn.classList.toggle('is-saved', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = on ? '★ Đã lưu' : '☆ Lưu mẫu';
  }
  function toggleSavedProduct(id) {
    if (!id) return;
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    saveSavedIds();
    syncSavedFilterBtn();
    syncModalStar();
    renderProducts();
  }

  function matchesCategory(p, filter) {
    if (filter === 'all') return true;
    if (filter === 'saved') return savedIds.has(p.id);
    if (p.cat === filter) return true;
    return Array.isArray(p.cats) && p.cats.includes(filter);
  }

  function renderProducts() {
    renderCatIntro();
    const q = norm(searchQuery.trim());
    const list = PRODUCTS.filter((p) => {
      if (!matchesCategory(p, activeFilter)) return false;
      if (!q) return true;
      const colorText = Array.isArray(p.colors) ? p.colors.map((c) => `${c.name} ${c.code || ''}`).join(' ') : '';
      const varText = Array.isArray(p.variants) ? p.variants.map((v) => `${v.name} ${v.code || ''}`).join(' ') : '';
      const hay = norm([cardDisplayTitle(p), p.name, p.material, p.tag, p.desc, colorText, varText].join(' '));
      return hay.includes(q);
    });
    // Tự động đẩy các mẫu đã gắn sao (★) lên đầu danh sách, giữ nguyên thứ tự các mẫu còn lại
    list.sort((a, b) => Number(savedIds.has(b.id)) - Number(savedIds.has(a.id)));
    if (!list.length) {
      if (q) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 px-4 bg-cream rounded-2xl border border-wood/10"><p class="text-charcoal/70 mb-4">Không tìm thấy mẫu phù hợp với "${esc(searchQuery.trim())}".</p><button type="button" id="reset-search" class="product-btn">Xem tất cả sản phẩm</button></div>`;
        const rst = $('#reset-search');
        if (rst) rst.addEventListener('click', () => { searchInput.value = ''; searchQuery = ''; searchClear.classList.add('hidden'); setFilter('all'); });
      } else {
        const catTitle = activeFilter === 'saved' ? 'Mẫu đã lưu' : (CAT_LABELS[activeFilter] || 'danh mục này');
        grid.innerHTML = `
          <div class="col-span-full text-center py-12 px-5 bg-cream rounded-2xl border border-wood/15">
            <p class="font-display text-xl font-bold text-charcoal">${esc(catTitle)}</p>
            <p class="mt-2 text-sm sm:text-base text-charcoal/70 max-w-lg mx-auto">${activeFilter === 'saved' ? 'Bạn chưa lưu mẫu nào. Hãy bấm dấu sao (☆) trên các mẫu ưng ý để ghim lên đầu.' : 'Đang cập nhật thêm mẫu thực tế — Nhắn Zalo để nhận catalogue đầy đủ.'}</p>
            <div class="mt-5 flex flex-wrap items-center justify-center gap-3">
              ${activeFilter === 'saved' ? '<button type="button" id="reset-saved" class="product-btn">Xem tất cả sản phẩm</button>' : '<a href="https://zalo.me/0353221731" target="_blank" rel="noopener" class="btn-zalo px-6 py-3 text-sm">Nhắn Zalo nhận catalogue</a>'}
              ${prodEditMode && activeFilter !== 'saved' ? `<button type="button" id="empty-add-cat" class="btn-primary px-5 py-3 text-sm">+ Thêm mẫu vào mục này</button>` : ''}
            </div>
          </div>`;
        const rstSaved = $('#reset-saved');
        if (rstSaved) rstSaved.addEventListener('click', () => setFilter('all'));
        const addCatBtn = $('#empty-add-cat');
        if (addCatBtn) addCatBtn.addEventListener('click', () => openProductEditor(null, activeFilter));
      }
      return;
    }
    grid.innerHTML = list.map((p, i) => {
      const displayTitle = cardDisplayTitle(p);
      const isSaved = savedIds.has(p.id);
      return `
      <article class="product-card" style="animation-delay:${i * 50}ms" data-id="${p.id}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="Xem chi tiết ${esc(displayTitle)}">
        <div class="product-img">
          <img class="lazy-img" src="${currentImg(p)}" data-src="${currentImg(p)}" alt="${esc(displayTitle)}" width="960" height="1200" loading="lazy" decoding="async" />
          <button type="button" class="star-btn${isSaved ? ' is-saved' : ''}${prodEditMode ? ' star-left' : ''}" data-star="${esc(p.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Bỏ lưu mẫu này' : 'Lưu mẫu ưng ý'}" title="${isSaved ? 'Bỏ lưu mẫu này' : 'Lưu mẫu lên đầu'}">${isSaved ? '★' : '☆'}</button>
          ${prodEditMode ? `<div class="project-card-actions"><button type="button" class="project-act-btn" data-prod-edit="${esc(p.id)}">Sửa</button><button type="button" class="project-act-btn project-act-del" data-prod-del="${esc(p.id)}">Xóa</button></div>` : ''}
        </div>
        <div class="product-card-info">
          <h3 class="product-card-title">${esc(displayTitle)}</h3>
          <p class="product-card-price">${esc(p.price)}</p>
        </div>
      </article>`;
    }).join('');
  }

  const filterBtns = $$('.filter-btn');
  function setFilter(value) {
    activeFilter = value;
    filterBtns.forEach((b) => {
      const on = b.dataset.filter === value;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    renderProducts();
  }
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      searchClear.classList.toggle('hidden', !searchQuery.trim());
      renderProducts();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchClear.classList.add('hidden');
      renderProducts();
      searchInput.focus();
    });
  }
  filterBtns.forEach((b) => b.addEventListener('click', () => {
    setFilter(b.dataset.filter);
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }));
  $$('[data-filter-jump]').forEach((a) => a.addEventListener('click', () => {
    if (searchInput && searchQuery) { searchInput.value = ''; searchQuery = ''; if (searchClear) searchClear.classList.add('hidden'); }
    setFilter(a.dataset.filterJump);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }));
  syncSavedFilterBtn();
  setFilter('all');

  // ---------- Form ----------
  const form = $('#contact-form');
  const districtSel = $('#district');
  const needSel = $('#need');
  const modelInput = $('#model');
  const success = $('#form-success');
  DISTRICTS.forEach((d) => districtSel.insertAdjacentHTML('beforeend', `<option value="${d}">${d}</option>`));

  // Điền tên mẫu + nhu cầu vào form rồi cuộn xuống
  function fillConsultForm(product) {
    needSel.value = product.cat === 'chan-ga-goi' ? 'Chăn ga' : 'May rèm mới';
    modelInput.value = consultLabel(product);
    success.classList.add('hidden');
    $('#lien-he').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#name').focus({ preventScroll: true }), 700);
  }
  $$('[data-need]').forEach((a) => a.addEventListener('click', () => { needSel.value = a.dataset.need; }));

  const setError = (field, msg) => {
    const input = $('#' + field);
    const err = $(`[data-error-for="${field}"]`);
    input.classList.toggle('invalid', !!msg);
    err.textContent = msg || '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.replace(/[\s.\-]/g, '');
    const district = form.district.value;
    let ok = true;

    if (name.length < 2) { setError('name', 'Vui lòng nhập họ tên.'); ok = false; } else setError('name');
    if (!/^(0|\+84)\d{9}$/.test(phone)) { setError('phone', 'Số điện thoại chưa hợp lệ (VD: 0912345678).'); ok = false; } else setError('phone');
    if (!district) { setError('district', 'Vui lòng chọn quận/huyện.'); ok = false; } else setError('district');
    if (!ok) return;

    // Demo tĩnh: chưa gửi lên server. Có thể thay bằng fetch() tới Google Sheet / Formspree...
    const model = modelInput.value.trim() ? ` (mẫu: ${modelInput.value.trim()})` : '';
    success.textContent = `Cảm ơn ${name}! Hồng Cẩm sẽ liên hệ ${form.phone.value.trim()} sớm nhất để tư vấn "${needSel.value}"${model} tại ${district}.`;
    success.classList.remove('hidden');
    form.reset();
  });
  $$('.form-input', form).forEach((i) => i.addEventListener('input', () => i.classList.remove('invalid')));

  // ---------- Modal chi tiết sản phẩm & Gallery nhiều ảnh ----------
  const modal = $('#product-modal');
  const panel = $('.modal-panel', modal);
  const mMedia = $('#modal-media');
  const mImg = $('#modal-img');
  const mPrev = $('#modal-prev');
  const mNext = $('#modal-next');
  const mCounter = $('#modal-counter');
  const mThumbs = $('#modal-thumbs');
  const adminBar = $('#admin-media-bar');
  const btnAddPhotos = $('#btn-add-photos');
  const btnDelPhoto = $('#btn-del-photo');
  const btnSaveJs = $('#btn-save-js');
  const photoInput = $('#photo-file-input');
  const copyrightTrigger = $('#copyright-trigger');
  // SHA-256 hash của mật khẩu quản trị (không lưu mật khẩu dạng chữ thường)
  const ADMIN_HASH = 'e1d6e57381afa3f8f9313a57bdf9a3cbd9c94a5a1786bf47ee694f082a9b063b';
  const LOCK_KEY = 'hc_admin_lock';

  let currentProduct = null;
  let lastFocus = null;
  let galleryList = [];
  let galleryIdx = 0;
  let adminMode = sessionStorage.getItem('hc_admin') === '1';
  const modifiedIds = new Set();
  const LS_KEY = 'hc_custom_images';

  // Khôi phục ảnh đã thêm/xóa tạm trong localStorage (nếu có)
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    Object.entries(saved).forEach(([id, imgs]) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p && Array.isArray(imgs) && imgs.length) { p.images = imgs; modifiedIds.add(id); }
    });
  } catch { /* bỏ qua nếu dữ liệu lỗi */ }

  function saveCustomImages() {
    saveProducts();
    try {
      const data = {};
      modifiedIds.forEach((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (p && Array.isArray(p.images)) data[id] = p.images;
      });
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch { /* đầy bộ nhớ localStorage -> vẫn lưu được qua nút Lưu file script.js */ }
  }

  function getGallery(p) {
    const out = [];
    const push = (u) => { if (u && !out.includes(u)) out.push(u); };
    const v = getVariant(p);
    if (v) {
      if (Array.isArray(v.images) && v.images.length) v.images.forEach(push);
      else push(v.image);
      if (Array.isArray(p.images)) p.images.forEach(push);
    } else if (Array.isArray(p.images) && p.images.length) {
      p.images.forEach(push);
    } else {
      push(p.img);
    }
    return out;
  }

  function showGalleryIndex(idx, instant) {
    if (!galleryList.length) return;
    galleryIdx = (idx + galleryList.length) % galleryList.length;
    const url = galleryList[galleryIdx];
    const alt = `${imgAlt(currentProduct)} (${galleryIdx + 1}/${galleryList.length})`;
    if (instant) {
      const box = mImg.closest('.product-img');
      box.classList.remove('img-done', 'img-error');
      mImg.classList.remove('loaded', 'is-swapping');
      mImg._swap = (mImg._swap || 0) + 1;
      mImg.style.display = '';
      mImg.alt = alt;
      mImg.dataset.src = url;
      mImg.src = url;
      if (mImg.complete && mImg.naturalWidth) markLoaded(mImg);
    } else {
      swapImage(mImg, url, alt);
    }
    mCounter.textContent = `${galleryIdx + 1} / ${galleryList.length}`;
    $$('.gallery-thumb', mThumbs).forEach((t, i) => {
      const on = i === galleryIdx;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      if (on) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
  }

  function renderGallery(p, startIdx = 0, instant = false) {
    galleryList = getGallery(p);
    const multi = galleryList.length > 1;
    mPrev.classList.toggle('hidden', !multi);
    mNext.classList.toggle('hidden', !multi);
    mCounter.classList.toggle('hidden', !multi);
    mThumbs.classList.toggle('hidden', !multi);
    mThumbs.innerHTML = multi ? galleryList.map((u, i) => `<button type="button" class="gallery-thumb" role="tab" aria-selected="false" data-gidx="${i}" aria-label="Xem ảnh ${i + 1}"><img src="${u}" alt="" loading="lazy" decoding="async" /></button>`).join('') : '';
    showGalleryIndex(startIdx, instant);
    if (multi && !saveData) galleryList.forEach(preload);
    syncAdminUI();
  }

  function syncAdminUI() {
    if (adminBar) adminBar.classList.toggle('hidden', !adminMode);
    if (btnDelPhoto) btnDelPhoto.classList.toggle('hidden', !adminMode || galleryList.length <= 1);
    if (btnSaveJs) btnSaveJs.classList.toggle('hidden', !adminMode || modifiedIds.size === 0);
  }
  syncAdminUI();

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function getLockState() {
    try { return JSON.parse(localStorage.getItem(LOCK_KEY) || '{}'); } catch { return {}; }
  }
  function setLockState(obj) {
    try { localStorage.setItem(LOCK_KEY, JSON.stringify(obj)); } catch { /* bỏ qua */ }
  }

  async function unlockAdmin() {
    if (adminMode) return true;
    const lock = getLockState();
    if (lock.until && Date.now() < lock.until) {
      const sec = Math.ceil((lock.until - Date.now()) / 1000);
      alert(`Bạn đã nhập sai quá 5 lần. Vui lòng thử lại sau ${sec} giây.`);
      return false;
    }
    const pw = prompt('Nhập mật khẩu quản trị:');
    if (pw === null) return false;
    const hash = await sha256Hex(pw.trim());
    if (hash !== ADMIN_HASH) {
      const fails = (lock.fails || 0) + 1;
      if (fails >= 5) {
        setLockState({ fails: 0, until: Date.now() + 3 * 60 * 1000 });
        alert('Bạn đã nhập sai 5 lần liên tiếp. Chức năng đăng nhập bị khóa trong 3 phút.');
      } else {
        setLockState({ fails, until: 0 });
        alert(`Mật khẩu chưa đúng (còn ${5 - fails} lần thử).`);
      }
      return false;
    }
    setLockState({ fails: 0, until: 0 });
    adminMode = true;
    sessionStorage.setItem('hc_admin', '1');
    syncAdminUI();
    return true;
  }

  async function toggleSecretAdmin() {
    if (adminMode) {
      adminMode = false;
      sessionStorage.removeItem('hc_admin');
      syncAdminUI();
      if (typeof setAllEditModes === 'function') setAllEditModes(false);
    } else if (await unlockAdmin()) {
      if (typeof setAllEditModes === 'function') setAllEditModes(true);
    }
  }

  // Lối vào ẩn 1: bấm liên tiếp 5 lần trong 3 giây vào dòng bản quyền ở footer
  if (copyrightTrigger) {
    let tapTimes = [];
    copyrightTrigger.addEventListener('click', () => {
      const now = Date.now();
      tapTimes = tapTimes.filter((t) => now - t <= 3000);
      tapTimes.push(now);
      if (tapTimes.length >= 5) {
        tapTimes = [];
        toggleSecretAdmin();
      }
    });
  }
  // Lối vào ẩn 2: nhấn Ctrl + Shift + L trên máy tính
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      toggleSecretAdmin();
    }
  });

  // Nén ảnh qua HTML5 Canvas (ngang tối đa 1200px, WebP 0.82, tự xoay theo EXIF)
  async function compressToWebP(file) {
    let bmp = null;
    try {
      bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch {
      const url = URL.createObjectURL(file);
      bmp = await new Promise((res, rej) => {
        const im = new Image();
        im.onload = () => { URL.revokeObjectURL(url); res(im); };
        im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Không đọc được ảnh')); };
        im.src = url;
      });
    }
    const maxW = 1200;
    const scale = bmp.width > maxW ? maxW / bmp.width : 1;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    if (bmp.close) bmp.close();
    return canvas.toDataURL('image/webp', 0.82);
  }

  btnAddPhotos.addEventListener('click', (e) => { e.stopPropagation(); photoInput.click(); });
  photoInput.addEventListener('change', async () => {
    const files = Array.from(photoInput.files || []);
    photoInput.value = '';
    if (!files.length || !currentProduct) return;
    btnAddPhotos.disabled = true;
    btnAddPhotos.textContent = 'Đang nén...';
    try {
      const base = Array.isArray(currentProduct.images) ? currentProduct.images.slice() : getGallery(currentProduct);
      const firstNew = base.length;
      for (const f of files) {
        const dataUrl = await compressToWebP(f);
        base.push(dataUrl);
      }
      currentProduct.images = base;
      modifiedIds.add(currentProduct.id);
      saveCustomImages();
      syncAdminUI();
      renderGallery(currentProduct, firstNew, false);
    } catch (err) {
      alert('Có ảnh không nén được: ' + err.message);
    } finally {
      btnAddPhotos.disabled = false;
      btnAddPhotos.textContent = '+ Thêm ảnh';
    }
  });

  // Xóa ảnh đang xem (không cho xóa nếu chỉ còn 1 ảnh cuối cùng)
  btnDelPhoto.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!currentProduct || galleryList.length <= 1) return;
    if (!confirm('Bạn có chắc muốn xóa ảnh này?')) return;
    const targetUrl = galleryList[galleryIdx];
    const v = getVariant(currentProduct);
    if (v) {
      if (Array.isArray(currentProduct.images) && currentProduct.images.includes(targetUrl)) {
        currentProduct.images = currentProduct.images.filter((u) => u !== targetUrl);
      } else if (Array.isArray(v.images) && v.images.length > 1) {
        v.images = v.images.filter((u) => u !== targetUrl);
      } else {
        alert('Không thể xóa ảnh chính của màu đang chọn.');
        return;
      }
    } else {
      const next = galleryList.filter((_, i) => i !== galleryIdx);
      if (!next.length) return;
      currentProduct.images = next;
      if (currentProduct.img === targetUrl) {
        currentProduct.img = next[0];
        swapImage($(`.product-card[data-id="${currentProduct.id}"] .product-img img`), next[0], imgAlt(currentProduct));
      }
    }
    modifiedIds.add(currentProduct.id);
    saveCustomImages();
    renderGallery(currentProduct, Math.max(0, galleryIdx - 1), false);
  });

  // Xuất file script.js đã cập nhật mảng images để chép đè vào dự án
  btnSaveJs.addEventListener('click', async (e) => {
    e.stopPropagation();
    btnSaveJs.disabled = true;
    btnSaveJs.textContent = 'Đang tạo...';
    try {
      const res = await fetch('script.js', { cache: 'no-store' });
      if (!res.ok) throw new Error('Không đọc được script.js');
      let src = await res.text();
      for (const id of modifiedIds) {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p || !Array.isArray(p.images)) continue;
        const arrStr = JSON.stringify(p.images);
        const start = src.indexOf(`id: '${id}'`);
        if (start === -1) continue;
        const nextId = src.indexOf("id: '", start + 10);
        const end = nextId === -1 ? src.indexOf('  ];', start) : nextId;
        const block = src.slice(start, end);
        const updated = /images\s*:\s*\[[\s\S]*?\]/.test(block)
          ? block.replace(/images\s*:\s*\[[\s\S]*?\]/, `images: ${arrStr}`)
          : block.replace(/(price:[^\n]+\n)/, `$1      images: ${arrStr},\n`);
        src = src.slice(0, start) + updated + src.slice(end);
      }
      const blob = new Blob([src], { type: 'application/javascript;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'script.js';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      btnSaveJs.textContent = 'Đã tải script.js ✓';
      setTimeout(() => { btnSaveJs.textContent = 'Lưu file script.js'; }, 2500);
    } catch (err) {
      alert('Lỗi khi xuất file: ' + err.message);
      btnSaveJs.textContent = 'Lưu file script.js';
    } finally {
      btnSaveJs.disabled = false;
    }
  });

  // Nút chuyển ảnh + bấm thumbnail + vuốt ngang trên cảm ứng
  mPrev.addEventListener('click', (e) => { e.stopPropagation(); showGalleryIndex(galleryIdx - 1); });
  mNext.addEventListener('click', (e) => { e.stopPropagation(); showGalleryIndex(galleryIdx + 1); });
  mThumbs.addEventListener('click', (e) => {
    const t = e.target.closest('[data-gidx]');
    if (!t) return;
    e.stopPropagation();
    showGalleryIndex(Number(t.dataset.gidx));
  });
  let swipeX = 0, swipeY = 0;
  mMedia.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    swipeX = e.touches[0].clientX;
    swipeY = e.touches[0].clientY;
  }, { passive: true });
  mMedia.addEventListener('touchend', (e) => {
    if (galleryList.length <= 1 || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - swipeX;
    const dy = e.changedTouches[0].clientY - swipeY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showGalleryIndex(galleryIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  function openModal(id, trigger) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    currentProduct = p;
    lastFocus = trigger || document.activeElement;

    renderGallery(p, 0, true);
    syncAdminUI();
    const zToast = $('#modal-zalo-toast');
    if (zToast) zToast.classList.add('hidden');

    // Chọn màu trong modal (chỉ với sản phẩm có variants)
    const colorWrap = $('#modal-color-wrap');
    const v = getVariant(p);
    if (v) {
      colorWrap.classList.remove('hidden');
      $('#modal-color-name').textContent = v.name;
      $('#modal-color-name').dataset.colorFor = p.id;
      const mCode = $('#modal-color-code');
      if (mCode) mCode.textContent = v.code ? `Mã: ${v.code}` : '';
      $('#modal-swatches').innerHTML = swatchesHTML(p, 'modal');
      warmUp(p.id);
    } else {
      colorWrap.classList.add('hidden');
      $('#modal-swatches').innerHTML = '';
    }

    $('#modal-tag').textContent = p.tag;
    syncModalStar();
    $('#modal-title').textContent = p.name;
    $('#modal-price').textContent = `Giá tham khảo ${p.price}`;
    $('#modal-desc').textContent = p.desc;

    // Lọc bỏ hoàn toàn "Khổ vải" và "Kiểu may" (kể cả dữ liệu cũ trong localStorage)
    const rawSpecs = v ? [['Số màu', `${p.variants.length} màu`], ...(p.specs || [])] : (p.specs || []);
    const hasColorChips = Array.isArray(p.colors) && p.colors.length > 0;
    const filteredSpecs = rawSpecs.filter(([k]) => {
      const nk = norm(k);
      if (nk === 'kho vai' || nk === 'kieu may') return false;
      if (hasColorChips && nk === 'mau sac') return false;
      return true;
    });
    const colorRowHtml = hasColorChips ? `
      <div class="spec-colors-row">
        <dt>Màu sắc <span class="text-xs text-charcoal/45 font-normal">(bấm vào màu để phóng to)</span></dt>
        <dd class="spec-color-list">${p.colors.map((c, idx) => `
          <button type="button" class="spec-color-chip" data-zoom-color="${idx}" aria-label="Phóng to màu ${esc(c.name)} mã ${esc(c.code || '')}">
            <span class="spec-color-dot" style="background:${esc(c.hex || '#FAF8F5')}"></span>
            <span>${esc(c.name)}${c.code ? ` – <span class="spec-color-code">Mã: ${esc(c.code)}</span>` : ''}</span>
          </button>`).join('')}
        </dd>
      </div>` : '';
    $('#modal-specs').innerHTML = filteredSpecs.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('') + colorRowHtml;

    const lightWrap = $('#modal-light-wrap');
    const fill = $('#modal-light-fill');
    fill.style.width = '0';
    if (p.light === null) {
      lightWrap.classList.add('hidden');
    } else {
      lightWrap.classList.remove('hidden');
      $('#modal-light-text').textContent = p.lightText;
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = p.light + '%'; }));
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    panel.scrollTop = 0;
    const mGrid = $('.modal-grid', modal);
    if (mGrid) mGrid.scrollTop = 0;
    panel.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  // Chọn màu: bấm ô màu (thẻ hoặc modal) -> đổi ảnh + tên màu; "+N" mở/thu gọn danh sách màu
  function handleSwatchClick(e) {
    const sw = e.target.closest('.swatch');
    if (sw) {
      e.stopPropagation();
      const p = PRODUCTS.find((x) => x.id === sw.dataset.product);
      if (p) applyVariant(p, Number(sw.dataset.variant));
      return true;
    }
    const more = e.target.closest('[data-more]');
    if (more) {
      e.stopPropagation();
      const open = more.parentElement.classList.toggle('expanded');
      more.setAttribute('aria-expanded', String(open));
      more.textContent = open ? 'Thu gọn' : `+${more.dataset.extra}`;
      return true;
    }
    return false;
  }

  // Bấm thẻ sản phẩm -> mở modal; bấm nút sao (★), Sửa/Xóa (khi quản trị) hoặc tư vấn -> xử lý riêng
  grid.addEventListener('click', (e) => {
    const starBtn = e.target.closest('[data-star]');
    if (starBtn) {
      e.stopPropagation();
      toggleSavedProduct(starBtn.dataset.star);
      return;
    }
    const pEdit = e.target.closest('[data-prod-edit]');
    if (pEdit) { e.stopPropagation(); openProductEditor(pEdit.dataset.prodEdit); return; }
    const pDel = e.target.closest('[data-prod-del]');
    if (pDel) {
      e.stopPropagation();
      if (!confirm('Xóa mẫu sản phẩm này?')) return;
      const delId = pDel.dataset.prodDel;
      PRODUCTS = PRODUCTS.filter((x) => x.id !== delId);
      if (savedIds.delete(delId)) { saveSavedIds(); syncSavedFilterBtn(); }
      saveProducts();
      renderProducts();
      return;
    }
    if (handleSwatchClick(e)) return;
    const consult = e.target.closest('[data-consult]');
    if (consult) {
      e.stopPropagation();
      const p = PRODUCTS.find((x) => x.id === consult.dataset.consult);
      if (p) fillConsultForm(p);
      return;
    }
    const card = e.target.closest('.product-card');
    if (card) openModal(card.dataset.id, card);
  });
  grid.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('product-card')) {
      e.preventDefault();
      openModal(e.target.dataset.id, e.target);
    }
  });

  // Preload khi khách rê chuột / chạm / focus vào thẻ (hover có độ trễ 250ms để lướt qua không tốn băng thông)
  let hoverTimer = null;
  grid.addEventListener('mouseover', (e) => {
    const sw = e.target.closest('.swatch');
    if (sw) { // rê chuột vào đúng ô màu -> tải ngay ảnh màu đó
      const p = PRODUCTS.find((x) => x.id === sw.dataset.product);
      if (p && !saveData) preload(p.variants[Number(sw.dataset.variant)].image);
    }
    const card = e.target.closest('.product-card');
    if (!card) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => warmUp(card.dataset.id), 250);
  });
  grid.addEventListener('mouseout', () => clearTimeout(hoverTimer));
  const warmNow = (e) => { const c = e.target.closest && e.target.closest('.product-card'); if (c) warmUp(c.dataset.id); };
  grid.addEventListener('touchstart', warmNow, { passive: true });
  grid.addEventListener('focusin', warmNow);
  // Modal: rê chuột vào ô màu cũng tải trước ảnh
  modal.addEventListener('mouseover', (e) => {
    const sw = e.target.closest('.swatch');
    if (sw && !saveData) {
      const p = PRODUCTS.find((x) => x.id === sw.dataset.product);
      if (p) preload(p.variants[Number(sw.dataset.variant)].image);
    }
  });

  // Phím mũi tên di chuyển giữa các ô màu
  document.addEventListener('keydown', (e) => {
    const sw = e.target.closest && e.target.closest('.swatch');
    if (!sw || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const row = sw.closest('.swatch-row');
    const list = $$('.swatch', row).filter((b) => b.offsetParent !== null);
    const at = list.indexOf(sw);
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const target = list[(at + step + list.length) % list.length];
    target.focus();
    target.click();
  });

  // ---------- Popup phóng to mẫu màu giữa màn hình (#color-zoom-modal) ----------
  const czModal = $('#color-zoom-modal');
  const czCard = czModal ? $('.color-zoom-card', czModal) : null;
  const czSwatch = $('#cz-swatch');
  const czRealImg = $('#cz-real-img');
  const czTogglePhoto = $('#cz-toggle-photo');
  const czName = $('#cz-name');
  const czCode = $('#cz-code');
  const czProduct = $('#cz-product');
  let czActive = null; // { product, color }
  let czShowingPhoto = false;

  function openColorZoom(product, colorObj) {
    if (!czModal || !product || !colorObj) return;
    czActive = { product, color: colorObj };
    czShowingPhoto = false;
    const photoUrl = colorObj.img || colorObj.image || '';
    czSwatch.style.backgroundColor = colorObj.hex || '#FAF8F5';
    czSwatch.classList.remove('hidden');
    czRealImg.classList.add('hidden');
    if (photoUrl) {
      czRealImg.src = photoUrl;
      czRealImg.alt = `${product.name} – ${colorObj.name}`;
      czTogglePhoto.textContent = 'Xem ảnh rèm thực tế';
      czTogglePhoto.classList.remove('hidden');
    } else {
      czTogglePhoto.classList.add('hidden');
    }
    czName.textContent = colorObj.name || '';
    czCode.textContent = colorObj.code || 'Liên hệ';
    czProduct.textContent = `Mẫu đang xem: ${product.name}`;
    czModal.classList.add('open');
    czModal.setAttribute('aria-hidden', 'false');
    if (czCard) czCard.focus({ preventScroll: true });
  }
  function closeColorZoom() {
    if (!czModal || !czModal.classList.contains('open')) return;
    czModal.classList.remove('open');
    czModal.setAttribute('aria-hidden', 'true');
  }
  if (czTogglePhoto) {
    czTogglePhoto.addEventListener('click', () => {
      czShowingPhoto = !czShowingPhoto;
      czSwatch.classList.toggle('hidden', czShowingPhoto);
      czRealImg.classList.toggle('hidden', !czShowingPhoto);
      czTogglePhoto.textContent = czShowingPhoto ? 'Xem lại ô mẫu màu' : 'Xem ảnh rèm thực tế';
    });
  }
  if (czModal) {
    czModal.addEventListener('click', (e) => { if (e.target.closest('[data-cz-close]')) closeColorZoom(); });
    $('#cz-choose').addEventListener('click', () => {
      if (!czActive) return;
      const { product, color } = czActive;
      const label = `${product.name} – ${color.name}${color.code ? ` (Mã: ${color.code})` : ''}`;
      closeColorZoom();
      lastFocus = null;
      closeModal();
      needSel.value = product.cat === 'chan-ga-goi' ? 'Chăn ga' : 'May rèm mới';
      modelInput.value = label.slice(0, 80);
      success.classList.add('hidden');
      $('#lien-he').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#name').focus({ preventScroll: true }), 700);
    });
    $('#cz-zalo').addEventListener('click', async () => {
      if (!czActive) return;
      const { product, color } = czActive;
      const msg = `Chào Rèm cửa Hồng Cẩm, tôi muốn chốt màu: ${product.name} – ${color.name}${color.code ? ` (Mã: ${color.code})` : ''}`;
      try { if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(msg); } catch { /* bỏ qua */ }
      window.open('https://zalo.me/0353221731', '_blank', 'noopener');
    });
  }
  if ($('#modal-zoom-variant')) {
    $('#modal-zoom-variant').addEventListener('click', () => {
      if (!currentProduct || !hasVariants(currentProduct)) return;
      openColorZoom(currentProduct, getVariant(currentProduct));
    });
  }

  modal.addEventListener('click', (e) => {
    const zChip = e.target.closest('[data-zoom-color]');
    if (zChip && currentProduct && Array.isArray(currentProduct.colors)) {
      e.stopPropagation();
      openColorZoom(currentProduct, currentProduct.colors[Number(zChip.dataset.zoomColor)]);
      return;
    }
    if (handleSwatchClick(e)) return;
    if (e.target.closest('[data-close]')) closeModal();
  });
  const modalStar = $('#modal-star');
  if (modalStar) {
    modalStar.addEventListener('click', () => {
      if (currentProduct) toggleSavedProduct(currentProduct.id);
    });
  }
  function faqTabForProduct(p) {
    if (!p) return 'faq-chung';
    const cat = p.cat || '';
    if (cat === 'rem-voan') return 'faq-voan';
    if (cat === 'rem-vai' || cat === 'rem-vai-linen') return 'faq-vai';
    if (['rem-sao-ngang', 'rem-la', 'rem-cau-vong', 'rem-cuon'].includes(cat)) return 'faq-sao';
    return 'faq-chung';
  }
  $('#modal-consult').addEventListener('click', () => {
    const p = currentProduct;
    const tab = faqTabForProduct(p);
    lastFocus = null;
    closeModal();
    setFaqTab(tab, true);
    const faqSec = $('#faq');
    if (faqSec) faqSec.scrollIntoView({ behavior: 'smooth' });
  });
  // Nút "Chat Zalo mẫu này": copy tên mẫu + màu vào clipboard rồi mở Zalo
  const modalZalo = $('#modal-zalo');
  const modalZaloToast = $('#modal-zalo-toast');
  if (modalZalo) {
    modalZalo.addEventListener('click', async () => {
      if (!currentProduct) return;
      const msg = `Chào Rèm cửa Hồng Cẩm, tôi muốn tư vấn mẫu: ${consultLabel(currentProduct)}`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(msg);
      } catch { /* bỏ qua nếu trình duyệt chặn clipboard */ }
      if (modalZaloToast) {
        modalZaloToast.textContent = `Đã sao chép "${consultLabel(currentProduct)}" — bạn chỉ cần dán gửi trong Zalo!`;
        modalZaloToast.classList.remove('hidden');
      }
      window.open('https://zalo.me/0353221731', '_blank', 'noopener');
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && czModal && czModal.classList.contains('open')) { closeColorZoom(); return; }
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && galleryList.length > 1 && !(e.target && e.target.closest && e.target.closest('.swatch, input, select, textarea'))) {
      e.preventDefault();
      showGalleryIndex(galleryIdx + (e.key === 'ArrowRight' ? 1 : -1));
      return;
    }
    if (e.key === 'Tab') { // giữ focus trong modal
      const f = $$('button, [href], input, select, [tabindex]:not([tabindex="-1"])', panel).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Hiệu ứng xuất hiện khi cuộn ----------
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('visible'));

  // ---------- Đánh dấu menu theo section ----------
  const links = $$('#header .nav-link');
  const map = links.map((l) => {
    const href = l.getAttribute('href') || '';
    return [l, href.startsWith('#') ? $(href) : null];
  }).filter(([, s]) => s);
  // Các mốc section không nằm trong menu, dùng để ngắt trạng thái active
  const breakpoints = ['#lien-he'].map((id) => [null, $(id)]);
  const marks = map.concat(breakpoints);
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 140;
    let current = null, currentTop = -Infinity;
    marks.forEach(([l, s]) => {
      const top = s.getBoundingClientRect().top + window.scrollY;
      if (top <= y && top >= currentTop) { current = l; currentTop = top; }
    });
    links.forEach((l) => l.classList.toggle('active', l === current));
  }, { passive: true });

  // ---------- Công trình đã thi công thực tế, Chỉnh sửa trực tiếp & Lightbox ----------
  const PROJ_LS_KEY = 'hongcam_projects_v1';
  const DEFAULT_PROJECTS = [
    { id: 'ct-1', title: 'Lắp rèm 2 lớp chống nắng', location: 'Bình Tân', desc: 'Vải gấm nâu ấm phối voan trắng mịn cho căn hộ.', img: PN + 'rem-linen-nau.webp' },
    { id: 'ct-2', title: 'Rèm vải gấm phòng khách', location: 'Tân Phú', desc: 'Tông xám hiện đại, cản sáng tốt cho cửa chính.', img: PK + 'rem-xam.webp' },
    { id: 'ct-3', title: 'Rèm chống nắng cửa chính', location: 'Quận 6', desc: 'Vải nâu cà phê giảm nắng hướng Tây hiệu quả.', img: PK + 'rem-chong-nang-nau.webp' },
    { id: 'ct-4', title: 'Rèm 2 lớp voan trắng', location: 'Bình Chánh', desc: 'Lắp đặt hoàn thiện nhà phố, sóng rèm rũ đều.', img: PN + 'rem-2-lop-voan.webp' },
    { id: 'ct-5', title: 'Rèm cản sáng phòng ngủ', location: 'Quận 11', desc: 'Vải blackout xám khói cản sáng tối đa, mát phòng.', img: PN + 'rem-can-sang-xam-khoi.webp' },
    { id: 'ct-6', title: 'Rèm 2 lớp xanh dương', location: 'Quận 7', desc: 'Điểm nhấn màu xanh mát mắt cho phòng ngủ căn hộ.', img: PN + 'rem-2-lop-xanh.webp' }
  ];
  let PROJECTS = DEFAULT_PROJECTS.map((x) => ({ ...x }));
  try {
    const savedProj = JSON.parse(localStorage.getItem(PROJ_LS_KEY) || 'null');
    if (Array.isArray(savedProj)) PROJECTS = savedProj;
  } catch { /* bỏ qua nếu localStorage lỗi */ }

  function saveProjects() {
    try { localStorage.setItem(PROJ_LS_KEY, JSON.stringify(PROJECTS)); } catch { /* đầy bộ nhớ -> dùng Xuất code cập nhật */ }
  }

  const projectsGrid = $('#projects-grid');
  const lightbox = $('#project-lightbox');
  const lbImg = $('#lightbox-img');
  const lbCap = $('#lightbox-caption');
  const projEditToggle = $('#proj-edit-toggle');
  const projAdminBar = $('#proj-admin-bar');
  const projExportMsg = $('#proj-export-msg');
  const peModal = $('#project-editor-modal');
  const pePanel = peModal ? $('.article-panel', peModal) : null;
  const peForm = $('#project-editor-form');
  const peHeading = $('#pe-heading');
  const peFiles = $('#pe-files');
  const peFilesLabel = $('#pe-files-label');
  const peTitle = $('#pe-title');
  const peLocation = $('#pe-location');
  const peDesc = $('#pe-desc');
  const peSubmit = $('#pe-submit');
  let lbIdx = 0;
  let projEditMode = false;
  let editingProjId = null;

  function projFullTitle(pr) {
    return pr.location ? `${pr.title} – ${pr.location}` : pr.title;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    if (!PROJECTS.length) {
      projectsGrid.innerHTML = '<p class="col-span-full text-center text-charcoal/60 py-8">Chưa có công trình nào. Bấm "+ Thêm công trình" để thêm ảnh mới.</p>';
      return;
    }
    projectsGrid.innerHTML = PROJECTS.map((pr, i) => `
      <figure class="project-card" data-project="${i}" tabindex="0" role="button" aria-label="Phóng to: ${esc(projFullTitle(pr))}">
        <div class="product-img">
          <img class="lazy-img" src="${pr.img}" alt="${esc(projFullTitle(pr))}" width="1200" height="900" loading="lazy" decoding="async" />
          ${pr.location ? `<span class="product-tag">${esc(pr.location)}</span>` : ''}
          ${projEditMode ? `<div class="project-card-actions"><button type="button" class="project-act-btn" data-proj-edit="${esc(pr.id)}">Sửa</button><button type="button" class="project-act-btn project-act-del" data-proj-del="${esc(pr.id)}">Xóa</button></div>` : ''}
          <span class="view-hint">Bấm để phóng to</span>
        </div>
        <figcaption class="project-caption">
          <span class="font-semibold text-sm sm:text-base leading-snug">${esc(pr.title)}${pr.location ? ` – <span class="text-wood">${esc(pr.location)}</span>` : ''}</span>
          ${pr.desc ? `<span class="text-xs text-charcoal/65 font-normal leading-relaxed">${esc(pr.desc)}</span>` : ''}
        </figcaption>
      </figure>`).join('');
  }
  renderProjects();

  function setProjEditMode(on) {
    projEditMode = on;
    if (projAdminBar) projAdminBar.classList.toggle('hidden', !on);
    if (projExportMsg) projExportMsg.classList.add('hidden');
    renderProjects();
  }

  if ($('#btn-proj-exit')) {
    $('#btn-proj-exit').addEventListener('click', () => {
      adminMode = false;
      sessionStorage.removeItem('hc_admin');
      syncAdminUI();
      setAllEditModes(false);
    });
  }

  // ---------- Chỉnh sửa trực tiếp Bộ sưu tập sản phẩm (Thêm / Sửa / Xóa / Xuất code) ----------
  const prodEditToggle = $('#prod-edit-toggle');
  const prodAdminBar = $('#prod-admin-bar');
  const prodExportMsg = $('#prod-export-msg');
  const pdeModal = $('#product-editor-modal');
  const pdePanel = pdeModal ? $('.article-panel', pdeModal) : null;
  const pdeForm = $('#product-editor-form');
  const pdeHeading = $('#pde-heading');
  const pdeName = $('#pde-name');
  const pdeCat = $('#pde-cat');
  const pdeMaterial = $('#pde-material');
  const pdePrice = $('#pde-price');
  const pdeLight = $('#pde-light');
  const pdeDesc = $('#pde-desc');
  const pdeSpecs = $('#pde-specs');
  const pdeVarBox = $('#pde-variant-box');
  const pdeVarNote = $('#pde-variant-note');
  const pdeVarName = $('#pde-variant-name');
  const pdeColorsWrap = $('#pde-colors-wrap');
  const pdeColorsList = $('#pde-colors-list');
  const pdeAddColor = $('#pde-add-color');
  const pdeCurWrap = $('#pde-current-wrap');
  const pdeCurImgs = $('#pde-current-imgs');
  const pdeFiles = $('#pde-files');
  const pdeFilesLabel = $('#pde-files-label');
  const pdeSubmit = $('#pde-submit');
  let editingProdId = null;
  let editingProdImages = [];

  function addPdeColorRow(c = {}) {
    if (!pdeColorsList) return;
    const row = document.createElement('div');
    row.className = 'pde-color-row';
    row.innerHTML = `
      <input type="color" class="pde-color-hex" value="${esc(c.hex || '#D8C8B4')}" aria-label="Chọn màu" />
      <input type="text" class="form-input pde-c-name" value="${esc(c.name || '')}" placeholder="Tên màu" maxlength="40" />
      <input type="text" class="form-input pde-c-code" value="${esc(c.code || '')}" placeholder="Mã (HC-01)" maxlength="20" />
      <button type="button" class="pde-color-del" aria-label="Xóa màu">×</button>`;
    if (c.img) row.dataset.img = c.img;
    pdeColorsList.appendChild(row);
  }
  if (pdeAddColor) pdeAddColor.addEventListener('click', () => addPdeColorRow());
  if (pdeColorsList) {
    pdeColorsList.addEventListener('click', (e) => {
      if (e.target.closest('.pde-color-del')) e.target.closest('.pde-color-row').remove();
    });
  }

  function setProdEditMode(on) {
    prodEditMode = on;
    if (prodAdminBar) prodAdminBar.classList.toggle('hidden', !on);
    if (prodExportMsg) prodExportMsg.classList.add('hidden');
    renderProducts();
  }

  function setAllEditModes(on) {
    setProdEditMode(on);
    setProjEditMode(on);
  }
  // Nếu đã mở khóa quản trị trong phiên -> tự mở đồng bộ cả 2 mục
  if (adminMode) setAllEditModes(true);

  if ($('#btn-prod-exit')) {
    $('#btn-prod-exit').addEventListener('click', () => {
      adminMode = false;
      sessionStorage.removeItem('hc_admin');
      syncAdminUI();
      setAllEditModes(false);
    });
  }

  function renderPdeCurrentImgs() {
    if (!pdeCurImgs) return;
    if (!editingProdImages.length) {
      pdeCurWrap.classList.add('hidden');
      pdeCurImgs.innerHTML = '';
      return;
    }
    pdeCurWrap.classList.remove('hidden');
    pdeCurImgs.innerHTML = editingProdImages.map((u, i) => `
      <div class="pde-thumb">
        <img src="${u}" alt="" />
        ${editingProdImages.length > 1 ? `<button type="button" class="pde-thumb-del" data-pde-rm="${i}" aria-label="Xóa ảnh ${i + 1}">×</button>` : ''}
      </div>`).join('');
  }

  function openProductEditor(id, defaultCat) {
    editingProdId = id || null;
    pdeForm.reset();
    editingProdImages = [];
    pdeVarBox.classList.add('hidden');
    if (pdeColorsList) pdeColorsList.innerHTML = '';
    if (editingProdId) {
      const p = PRODUCTS.find((x) => x.id === editingProdId);
      if (!p) return;
      pdeHeading.textContent = 'Chỉnh sửa mẫu sản phẩm';
      pdeName.value = p.name || '';
      pdeCat.value = p.cat || 'rem-vai';
      pdeMaterial.value = p.material || '';
      pdePrice.value = p.price || '';
      pdeLight.value = p.light !== null && p.light !== undefined ? p.light : '';
      pdeDesc.value = p.desc || '';
      pdeSpecs.value = (p.specs || []).filter(([k]) => norm(k) !== 'kho vai' && norm(k) !== 'kieu may' && norm(k) !== 'mau sac').map(([k, v]) => `${k}: ${v}`).join('\n');
      if (hasVariants(p)) {
        const v = getVariant(p);
        pdeVarBox.classList.remove('hidden');
        if (pdeColorsWrap) pdeColorsWrap.classList.add('hidden');
        pdeVarNote.textContent = `Mẫu có ${p.variants.length} màu sẵn có (sẽ được giữ nguyên). Đang chọn màu: ${v.name}`;
        pdeVarName.value = v.name || '';
        pdeFilesLabel.textContent = 'Thêm/đổi ảnh cho màu đang chọn hoặc thêm ảnh gallery';
        editingProdImages = Array.isArray(p.images) ? p.images.slice() : [];
      } else {
        if (pdeColorsWrap) pdeColorsWrap.classList.remove('hidden');
        (p.colors && p.colors.length ? p.colors : [{ hex: '#D8C8B4', name: '', code: '' }]).forEach(addPdeColorRow);
        pdeFilesLabel.textContent = 'Thêm ảnh mới (để trống nếu giữ nguyên ảnh cũ)';
        editingProdImages = getGallery(p).slice();
      }
      pdeFiles.required = false;
    } else {
      pdeHeading.textContent = 'Thêm mẫu sản phẩm mới';
      pdeFilesLabel.textContent = 'Chọn ảnh sản phẩm (có thể chọn nhiều ảnh)';
      if (pdeColorsWrap) pdeColorsWrap.classList.remove('hidden');
      addPdeColorRow({ hex: '#F2ECE1', name: 'Kem ngà', code: 'HC-01' });
      if (defaultCat && CAT_LABELS[defaultCat]) pdeCat.value = defaultCat;
      pdeFiles.required = true;
    }
    renderPdeCurrentImgs();
    pdeModal.classList.add('open');
    pdeModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (pdePanel) { pdePanel.scrollTop = 0; pdePanel.focus({ preventScroll: true }); }
  }

  function closeProductEditor() {
    if (!pdeModal || !pdeModal.classList.contains('open')) return;
    pdeModal.classList.remove('open');
    pdeModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if ($('#btn-prod-add')) $('#btn-prod-add').addEventListener('click', () => openProductEditor(null));
  if (pdeCurImgs) {
    pdeCurImgs.addEventListener('click', (e) => {
      const rm = e.target.closest('[data-pde-rm]');
      if (!rm || editingProdImages.length <= 1) return;
      editingProdImages.splice(Number(rm.dataset.pdeRm), 1);
      renderPdeCurrentImgs();
    });
  }
  if (pdeModal) {
    pdeModal.addEventListener('click', (e) => { if (e.target.closest('[data-pde-close]')) closeProductEditor(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pdeModal.classList.contains('open')) closeProductEditor(); });
  }

  function parseSpecsText(txt) {
    return String(txt || '').split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
      const idx = line.indexOf(':');
      return idx > 0 ? [line.slice(0, idx).trim(), line.slice(idx + 1).trim()] : ['Thông tin', line];
    });
  }

  if (pdeForm) {
    pdeForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = pdeName.value.trim();
      const cat = pdeCat.value;
      const tag = CAT_LABELS[cat] || 'Sản phẩm';
      const material = pdeMaterial.value.trim();
      const price = pdePrice.value.trim();
      const lightRaw = pdeLight.value.trim();
      const light = lightRaw === '' ? null : Math.max(0, Math.min(100, Number(lightRaw)));
      const lightText = light === null ? undefined : `${light}% – Độ cản sáng thực tế`;
      const desc = pdeDesc.value.trim();
      const specs = parseSpecsText(pdeSpecs.value).filter(([k]) => norm(k) !== 'kho vai' && norm(k) !== 'kieu may' && norm(k) !== 'mau sac');
      const editedColors = pdeColorsList ? $$('.pde-color-row', pdeColorsList).map((row) => ({
        hex: $('.pde-color-hex', row).value || '#D8C8B4',
        name: $('.pde-c-name', row).value.trim(),
        code: $('.pde-c-code', row).value.trim(),
        ...(row.dataset.img ? { img: row.dataset.img } : {})
      })).filter((c) => c.name) : [];
      const files = Array.from(pdeFiles.files || []);

      if (!name || !material || !price) return;
      if (!editingProdId && !files.length) { alert('Vui lòng chọn ít nhất 1 ảnh sản phẩm.'); return; }

      pdeSubmit.disabled = true;
      pdeSubmit.textContent = 'Đang nén ảnh...';
      try {
        const newImgs = [];
        for (const f of files) newImgs.push(await compressToWebP(f));

        if (editingProdId) {
          const p = PRODUCTS.find((x) => x.id === editingProdId);
          if (p) {
            p.name = name;
            p.cat = cat;
            p.cats = Array.from(new Set([cat, ...(Array.isArray(p.cats) ? p.cats : [])]));
            p.tag = tag;
            p.material = material;
            p.price = price;
            p.light = light;
            if (light !== null) p.lightText = p.lightText && p.light === light ? p.lightText : lightText;
            p.desc = desc;
            p.specs = specs;
            if (hasVariants(p)) {
              const v = getVariant(p);
              if (pdeVarName.value.trim()) v.name = pdeVarName.value.trim();
              if (newImgs.length === 1) v.image = newImgs[0];
              else if (newImgs.length > 1) p.images = [...editingProdImages, ...newImgs];
              else if (editingProdImages.length) p.images = editingProdImages;
            } else {
              p.colors = editedColors.length ? editedColors : undefined;
              const merged = [...editingProdImages, ...newImgs];
              if (merged.length) {
                p.img = merged[0];
                p.images = merged.length > 1 ? merged : undefined;
              }
            }
          }
        } else {
          PRODUCTS.unshift({
            id: 'sp-' + Date.now(),
            name, cat, cats: [cat], tag, material, price,
            img: newImgs[0],
            images: newImgs.length > 1 ? newImgs : undefined,
            light,
            lightText,
            desc,
            specs: specs.length ? specs : [['Chất liệu', material], ['Giá', price]],
            colors: editedColors.length ? editedColors : undefined
          });
        }
        saveProducts();
        renderProducts();
        closeProductEditor();
      } catch (err) {
        alert('Có ảnh không xử lý được: ' + err.message);
      } finally {
        pdeSubmit.disabled = false;
        pdeSubmit.textContent = 'Lưu sản phẩm';
      }
    });
  }

  if ($('#btn-prod-export')) {
    $('#btn-prod-export').addEventListener('click', async () => {
      const code = `const DEFAULT_PRODUCTS = ${JSON.stringify(PRODUCTS, null, 2)};\n`;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(code); copied = true; }
      } catch { /* fallback tải file */ }
      const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'products-data.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      if (prodExportMsg) {
        prodExportMsg.textContent = copied
          ? 'Đã copy mảng DEFAULT_PRODUCTS vào clipboard và tải file products-data.txt!'
          : 'Đã tải file products-data.txt chứa mảng DEFAULT_PRODUCTS mới nhất!';
        prodExportMsg.classList.remove('hidden');
      }
    });
  }

  function openProjectEditor(id) {
    editingProjId = id || null;
    peForm.reset();
    if (editingProjId) {
      const pr = PROJECTS.find((x) => x.id === editingProjId);
      if (!pr) return;
      peHeading.textContent = 'Chỉnh sửa công trình';
      peFilesLabel.textContent = 'Đổi ảnh mới (để trống nếu giữ ảnh cũ)';
      peFiles.multiple = false;
      peFiles.required = false;
      peTitle.value = pr.title || '';
      peLocation.value = pr.location || '';
      peDesc.value = pr.desc || '';
    } else {
      peHeading.textContent = 'Thêm công trình mới';
      peFilesLabel.textContent = 'Chọn ảnh công trình (có thể chọn nhiều ảnh)';
      peFiles.multiple = true;
      peFiles.required = true;
    }
    peModal.classList.add('open');
    peModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (pePanel) { pePanel.scrollTop = 0; pePanel.focus({ preventScroll: true }); }
  }
  function closeProjectEditor() {
    if (!peModal || !peModal.classList.contains('open')) return;
    peModal.classList.remove('open');
    peModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
  if ($('#btn-proj-add')) $('#btn-proj-add').addEventListener('click', () => openProjectEditor(null));
  if (peModal) {
    peModal.addEventListener('click', (e) => { if (e.target.closest('[data-pe-close]')) closeProjectEditor(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && peModal.classList.contains('open')) closeProjectEditor(); });
  }

  if (peForm) {
    peForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = peTitle.value.trim();
      const location = peLocation.value.trim();
      const desc = peDesc.value.trim();
      const files = Array.from(peFiles.files || []);
      if (!title) { peTitle.focus(); return; }
      if (!editingProjId && !files.length) { alert('Vui lòng chọn ít nhất 1 ảnh.'); return; }

      peSubmit.disabled = true;
      peSubmit.textContent = 'Đang nén ảnh...';
      try {
        if (editingProjId) {
          const pr = PROJECTS.find((x) => x.id === editingProjId);
          if (pr) {
            pr.title = title;
            pr.location = location;
            pr.desc = desc;
            if (files[0]) pr.img = await compressToWebP(files[0]);
          }
        } else {
          for (let i = 0; i < files.length; i++) {
            const imgData = await compressToWebP(files[i]);
            const suffix = files.length > 1 ? ` (${i + 1})` : '';
            PROJECTS.unshift({
              id: 'ct-' + Date.now() + '-' + i,
              title: title + suffix,
              location,
              desc,
              img: imgData
            });
          }
        }
        saveProjects();
        renderProjects();
        closeProjectEditor();
      } catch (err) {
        alert('Có ảnh không xử lý được: ' + err.message);
      } finally {
        peSubmit.disabled = false;
        peSubmit.textContent = 'Lưu công trình';
      }
    });
  }

  if ($('#btn-proj-export')) {
    $('#btn-proj-export').addEventListener('click', async () => {
      const code = `const DEFAULT_PROJECTS = ${JSON.stringify(PROJECTS, null, 2)};\n`;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(code); copied = true; }
      } catch { /* fallback tải file */ }
      const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'projects-data.txt';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      if (projExportMsg) {
        projExportMsg.textContent = copied
          ? 'Đã copy mảng PROJECTS vào clipboard và tải file projects-data.txt!'
          : 'Đã tải file projects-data.txt chứa mảng PROJECTS mới nhất!';
        projExportMsg.classList.remove('hidden');
      }
    });
  }

  function openLightbox(i) {
    if (!PROJECTS.length) return;
    lbIdx = (i + PROJECTS.length) % PROJECTS.length;
    const pr = PROJECTS[lbIdx];
    lbImg.src = pr.img;
    lbImg.alt = projFullTitle(pr);
    lbCap.textContent = `${projFullTitle(pr)}${pr.desc ? ' · ' + pr.desc : ''} (${lbIdx + 1}/${PROJECTS.length})`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }
  function closeLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-proj-edit]');
      if (editBtn) { e.stopPropagation(); openProjectEditor(editBtn.dataset.projEdit); return; }
      const delBtn = e.target.closest('[data-proj-del]');
      if (delBtn) {
        e.stopPropagation();
        if (!confirm('Xóa công trình này?')) return;
        PROJECTS = PROJECTS.filter((x) => x.id !== delBtn.dataset.projDel);
        saveProjects();
        renderProjects();
        return;
      }
      const card = e.target.closest('[data-project]');
      if (card) openLightbox(Number(card.dataset.project));
    });
    projectsGrid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.project !== undefined) {
        e.preventDefault();
        openLightbox(Number(e.target.dataset.project));
      }
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target.closest('[data-lb-close]')) closeLightbox(); });
    $('#lb-prev').addEventListener('click', () => openLightbox(lbIdx - 1));
    $('#lb-next').addEventListener('click', () => openLightbox(lbIdx + 1));
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
      else if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    });
  }

  // ---------- Nút Lên đầu trang (hiện khi cuộn > 400px) ----------
  const backToTop = $('#back-to-top');
  if (backToTop) {
    const syncTopBtn = () => backToTop.classList.toggle('visible', window.scrollY > 400);
    window.addEventListener('scroll', syncTopBtn, { passive: true });
    syncTopBtn();
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---------- FAQ Accordion theo 4 nhóm tab ----------
  const FAQ_GROUPS = {
    'faq-vai': [
      {
        q: 'Độ nhún sóng 2,5 lần là gì? Có thể chọn nhún 1,5 hoặc 2 lần không?',
        a: 'Độ nhún 2,5 lần nghĩa là 1 mét thanh treo sẽ dùng 2,5 mét vải căng thẳng để tạo sóng rèm sâu, rủ dày dặn và che sáng tốt. Nếu bạn muốn gọn hơn hoặc tối ưu chi phí, tiệm vẫn nhận may nhún 1,5 lần hoặc 2 lần và báo lại giá tương ứng.'
      },
      {
        q: 'Khổ vải 2,8 m có tính thêm tiền chiều cao không?',
        a: 'Không. Hầu hết vải rèm tại tiệm có khổ chuẩn cao sẵn 2,8 m nên mọi ô cửa cao dưới 2,8 m đều chỉ tính theo mét ngang thanh treo. Với cửa thông tầng cao trên 2,8 m, thợ sẽ khảo sát và báo phương án nối vải thẩm mỹ hoặc dùng vải khổ đứng.'
      },
      {
        q: 'Rèm vải Blackout và vải Linen khác nhau thế nào về độ cản nắng?',
        a: 'Vải Blackout dệt 3 lớp có sợi đen ở giữa giúp cản sáng 90–100% và giảm nóng tốt, rất hợp phòng ngủ hoặc cửa hướng Tây. Vải Linen pha cotton có bề mặt thô mộc, thoáng nhẹ, lọc sáng 70–85% tạo cảm giác ấm cúng cho phòng khách.'
      },
      {
        q: 'Cách giặt rèm vải để không bị nhăn, co rút hay hỏng sóng?',
        a: 'Nên tháo khoen/móc trước khi giặt, chọn chế độ giặt nhẹ nước mát, không vắt kiệt mạnh và treo lên thanh ngay khi còn hơi ẩm để sóng tự rũ thẳng. Nếu rèm nặng hoặc may kiểu định hình, bạn có thể đặt dịch vụ giặt rèm tận nhà của Hồng Cẩm.'
      },
      {
        q: 'Nhà làm trần thạch cao có hộp rèm âm trần cần chừa khe rộng bao nhiêu?',
        a: 'Với rèm 1 lớp nên chừa hộp rộng tối thiểu 12–15 cm; với rèm 2 lớp (vải + voan) nên chừa rộng 20–22 cm và sâu 15 cm để 2 ray trượt êm, sóng rèm không cọ vào nhau.'
      }
    ],
    'faq-sao': [
      {
        q: 'Rèm cầu vồng, rèm cuộn và rèm sáo tính giá theo m² thế nào nếu cửa nhỏ dưới 1 m²?',
        a: 'Các dòng rèm gọn khung này tính theo công thức Rộng (m) × Cao (m) × đơn giá. Với ô cửa nhỏ có diện tích thực tế dưới 1 m², xưởng tính tròn tối thiểu 1 m²/bộ để đảm bảo đủ chi phí hộp máng, trục cuốn và bộ dây kéo.'
      },
      {
        q: 'Nên lắp rèm lọt lòng trong khung hay phủ bì ngoài khung cửa?',
        a: 'Lắp lọt lòng gọn đẹp, tiết kiệm diện tích nhưng cần hốc tường sâu ít nhất 8 cm và sẽ có khe sáng nhỏ hai bên mép. Lắp phủ bì (rộng hơn khung 10–20 cm, cao hơn 15–20 cm) cản nắng tốt hơn, rất phù hợp cho phòng ngủ.'
      },
      {
        q: 'Kéo dây rèm cầu vồng / rèm cuộn sao cho êm và bền, không bị kẹt?',
        a: 'Hãy kéo thẳng tay theo phương dọc của dây chuỗi, tránh kéo lệch ngang hoặc giật mạnh khi rèm đã chạm đáy. Khi vệ sinh hoặc mở cửa sổ có gió mạnh, nên cuốn gọn rèm lên để tránh đập thanh đáy vào khung.'
      },
      {
        q: 'Rèm sáo ngang, rèm cuộn vệ sinh bụi có dễ không và có chịu ẩm được không?',
        a: 'Rất dễ vệ sinh: chỉ cần dùng chổi lông gà, máy hút bụi đầu nhỏ hoặc khăn ẩm vắt khô lau nhẹ bề mặt. Các mẫu sáo nhôm, rèm cuộn phủ nhựa và cầu vồng polyester đều chống ẩm tốt, dùng bền cho khu vực bếp hoặc gần ban công.'
      }
    ],
    'faq-voan': [
      {
        q: 'Rèm voan mỏng vậy ban đêm bật đèn trong nhà có bị nhìn xuyên qua không?',
        a: 'Ban ngày rèm voan lọc nắng dịu và giữ riêng tư tốt vì bên ngoài sáng hơn bên trong. Tuy nhiên ban đêm khi bật đèn sáng trong phòng, người ngoài có thể thấy bóng mờ bên trong — vì vậy phòng ngủ hoặc tầng trệt nên dùng rèm 2 lớp (vải dày + voan).'
      },
      {
        q: 'Nên lắp 1 lớp rèm voan riêng hay 2 lớp (vải cản sáng + voan)?',
        a: 'Nếu cửa sổ khuất nắng, hướng mát hoặc phòng khách muốn không gian bay bổng nhẹ nhàng thì 1 lớp voan dày/voan linen là đủ. Với cửa hướng nắng gắt hoặc phòng ngủ cần tối khi nghỉ ngơi, rèm 2 lớp sẽ linh hoạt cả ngày lẫn đêm.'
      },
      {
        q: 'Rèm voan có nhanh bị ố vàng hay mục khi nắng chiếu trực tiếp không?',
        a: 'Voan polyester cao cấp tại Hồng Cẩm chịu nắng tốt, ít ngả màu hơn voan cotton thông thường. Nếu cửa hướng Tây nắng gắt nhiều giờ mỗi ngày, kết hợp lớp vải blackout phía ngoài sẽ bảo vệ lớp voan bền đẹp nhiều năm.'
      },
      {
        q: 'Giặt rèm voan thế nào để luôn trắng sáng và không bị xước sợi?',
        a: 'Nên cho voan vào túi giặt lưới, giặt nước lạnh với nước giặt dịu nhẹ (tránh thuốc tẩy clo mạnh), không giặt chung đồ có khóa kéo sắc nhọn và phơi nơi thoáng mát, tránh nắng gắt trực tiếp.'
      }
    ],
    'faq-chung': [
      {
        q: 'Đo đạc và mang mẫu vải tận nơi tại TP.HCM có mất phí không?',
        a: 'Hoàn toàn miễn phí. Thợ sẽ hẹn giờ qua đo từng ô cửa, mang cuốn mẫu vải/rèm thực tế để bạn xem dưới ánh sáng thật của phòng và báo giá trọn gói ngay tại nhà trước khi chốt.'
      },
      {
        q: 'Từ lúc đo đến lúc lắp đặt hoàn thiện mất bao lâu?',
        a: 'Thông thường từ 2 đến 5 ngày làm việc tùy số lượng cửa và dòng rèm. Với các căn hộ cần dọn vào gấp hoặc rèm cuộn/cầu vồng, tiệm có thể ưu tiên rút ngắn tiến độ lắp đặt.'
      },
      {
        q: 'Chính sách bảo hành và dịch vụ giặt rèm tại nhà ra sao?',
        a: 'Tất cả sản phẩm đều được bảo hành 12 tháng cho đường may, thanh treo, ray trượt và cơ cấu kéo. Ngoài ra Hồng Cẩm có dịch vụ tháo – giặt – ủi hơi – lắp lại rèm tận nhà tại TP.HCM bất cứ khi nào bạn cần.'
      },
      {
        q: 'Quy trình đặt cọc và thanh toán khi đặt may rèm như thế nào?',
        a: 'Sau khi chọn mẫu và chốt báo giá chi tiết, khách cọc trước 30–50% để xưởng cắt vải và gia công. Phần còn lại thanh toán sau khi thợ lắp đặt hoàn thiện, nghiệm thu ưng ý từng ô cửa.'
      }
    ]
  };

  const faqTabs = $('#faq-tabs');
  const faqList = $('#faq-list');
  function setFaqTab(key, scrollTab = false) {
    if (!faqList) return;
    const validKey = FAQ_GROUPS[key] ? key : 'faq-vai';
    if (faqTabs) {
      $$('[data-faq-tab]', faqTabs).forEach((btn) => {
        const on = btn.dataset.faqTab === validKey;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-selected', String(on));
        if (on && scrollTab) btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      });
    }
    const items = FAQ_GROUPS[validKey];
    faqList.innerHTML = items.map((item) => `
      <div class="faq-item">
        <button type="button" class="faq-q" aria-expanded="false">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a"><p>${esc(item.a)}</p></div>
      </div>`).join('');
    faqList.scrollTop = 0;
  }
  if (faqTabs) {
    faqTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-faq-tab]');
      if (btn) setFaqTab(btn.dataset.faqTab, true);
    });
  }
  if (faqList) {
    setFaqTab('faq-vai');
    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-q');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      $$('.faq-item.open', faqList).forEach((el) => {
        el.classList.remove('open');
        $('.faq-q', el).setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // ---------- Kinh nghiệm chọn & chăm sóc rèm (Carousel lướt trái/phải + mờ dần về sau) ----------
  const TIPS = [
    {
      tag: 'Phòng ngủ', title: 'Cách chọn rèm phòng ngủ cản sáng 100%',
      summary: 'Mẹo chọn vải blackout 3 lớp, đo phủ lọt sáng 2 bên mép cửa để ngủ ngon trọn giấc.',
      ctaText: 'Xem mẫu rèm cản sáng', action: { filter: 'rem-vai' },
      body: [
        '<strong>1. Chọn đúng vải blackout 3 lớp:</strong> Lớp sợi đen dệt ở giữa giúp chặn tia nắng gắt hướng Tây và giảm nóng rõ rệt, không cần dùng vải phủ nhựa bí hơi.',
        '<strong>2. Đo phủ rộng hơn khung cửa 15–20cm mỗi bên:</strong> Giúp ánh sáng không lọt qua khe hở hai bên mép tường vào sáng sớm.',
        '<strong>3. Tông màu dịu mắt:</strong> Các gam xám khói, be ấm, nâu nhạt hoặc xanh rêu nhẹ vừa sang vừa dễ chìm vào giấc ngủ.'
      ]
    },
    {
      tag: 'So sánh', title: 'Rèm vải 2 lớp hay rèm cầu vồng — nên chọn loại nào?',
      summary: 'So sánh nhanh thẩm mỹ, độ cản sáng, vệ sinh và mức giá cho căn hộ & nhà phố.',
      ctaText: 'Xem mẫu rèm cầu vồng', action: { filter: 'rem-cau-vong' },
      body: [
        '<strong>Rèm vải 2 lớp:</strong> Gồm lớp vải dày + lớp voan mỏng. Tạo cảm giác mềm mại, sang trọng, che nắng tốt và hợp cửa ban công lớn, phòng khách rộng.',
        '<strong>Rèm cầu vồng:</strong> Gọn gàng sát khung cửa sổ, kéo lên xuống lấy sáng linh hoạt, dễ lau bụi. Rất hợp cửa sổ nhỏ, phòng làm việc hoặc phong cách tối giản.',
        '<strong>Gợi ý thực tế:</strong> Nhiều gia đình TP.HCM kết hợp rèm vải 2 lớp cho cửa ban công chính và rèm cầu vồng cho các ô cửa sổ phụ để vừa đẹp vừa tiết kiệm diện tích.'
      ]
    },
    {
      tag: 'Chăm sóc rèm', title: 'Khi nào nên giặt hấp rèm định kỳ để giữ form bền đẹp?',
      summary: 'Lịch vệ sinh rèm chuẩn giúp loại bỏ bụi mịn TP.HCM mà không làm mất nếp ly rèm.',
      ctaText: 'Đặt lịch giặt rèm tận nơi', action: { need: 'Giặt rèm' },
      body: [
        '<strong>Tần suất lý tưởng:</strong> Nên vệ sinh định kỳ <strong>6 – 12 tháng/lần</strong> (nhà mặt tiền đường lớn nhiều bụi nên giặt mỗi 6 tháng để bảo vệ hô hấp cho trẻ nhỏ).',
        '<strong>Vì sao không nên tự giặt máy mạnh:</strong> Rèm vải dày rất nặng khi thấm nước, dễ hỏng lồng giặt, xù bề mặt vải và mất nếp ly Hàn Quốc.',
        '<strong>Dịch vụ giặt rèm tận nơi Hồng Cẩm:</strong> Thợ qua tận nhà tháo rèm, giặt hấp – khử khuẩn, là giữ form rồi lắp lại hoàn chỉnh chỉ từ 40.000đ/m ngang.'
      ]
    },
    {
      tag: 'Phối màu', title: 'Mẹo chọn màu rèm hợp màu sơn tường và sàn gỗ',
      summary: 'Quy tắc chọn tông rèm đậm hơn tường 1–2 nấc giúp phòng khách rộng và sang hơn hẳn.',
      ctaText: 'Xem mẫu rèm vải linen', action: { filter: 'rem-vai-linen' },
      body: [
        '<strong>1. Đậm hơn tường 1–2 tông:</strong> Với tường trắng kem hoặc xám nhạt, chọn rèm màu be ấm, nâu cacao nhạt hoặc ghi sáng sẽ tạo chiều sâu mà không làm tối phòng.',
        '<strong>2. Đồng điệu với sofa hoặc sàn gỗ:</strong> Chọn màu rèm gần với tông gỗ nội thất hoặc gối tựa sofa để tổng thể căn phòng hài hòa tự nhiên.',
        '<strong>3. Xem mẫu dưới ánh sáng thật:</strong> Màu vải dưới đèn showroom có thể khác ở nhà, vì vậy Hồng Cẩm luôn mang mẫu vải tận nơi để bạn ướm trực tiếp cạnh tường.'
      ]
    },
    {
      tag: 'Chung cư', title: 'Kinh nghiệm chừa hộp rèm âm trần chuẩn cho nhà mới',
      summary: 'Kích thước khe hộp thạch cao chuẩn cho rèm 1 lớp, 2 lớp và rèm động cơ tự động.',
      ctaText: 'Xem mẫu rèm tự động', action: { filter: 'rem-tu-dong' },
      body: [
        '<strong>Rèm 1 lớp:</strong> Nên chừa hộp rộng tối thiểu <strong>12 – 15 cm</strong>, sâu 12 – 15 cm để che kín thanh treo và đầu sóng rèm.',
        '<strong>Rèm 2 lớp (vải + voan):</strong> Nên chừa rộng <strong>20 – 22 cm</strong> để hai lớp rèm kéo qua lại êm mượt, không cọ vào nhau.',
        '<strong>Có dự định gắn rèm tự động:</strong> Nhớ kéo sẵn 1 nguồn điện chờ (dây 220V) ở một góc hộp rèm trước khi đóng trần thạch cao để giấu dây hoàn toàn thẩm mỹ.'
      ]
    },
    {
      tag: 'Cửa hướng Tây', title: 'Giải pháp chống nắng nóng hiệu quả cho cửa kính hướng Tây',
      summary: 'Cách giảm bức xạ nhiệt buổi chiều cho căn hộ kính lớn mà vẫn giữ phòng thoáng đẹp.',
      ctaText: 'Xem mẫu rèm cuộn chống nắng', action: { filter: 'rem-cuon' },
      body: [
        '<strong>1. Ưu tiên vải mặt sau phủ tráng bạc hoặc blackout dày:</strong> Giúp phản xạ nhiệt và chặn nắng gắt từ 13h – 17h, giảm tải rõ rệt cho máy lạnh.',
        '<strong>2. Kết hợp lớp voan tản sáng buổi sáng:</strong> Sáng mát có thể kéo lớp vải dày ra, chỉ giữ lớp voan để phòng vẫn sáng tự nhiên.',
        '<strong>3. Với vách kính văn phòng hoặc cửa sổ nhỏ:</strong> Rèm cuộn chống nắng 100% hoặc rèm cầu vồng blackout lắp phủ bì là lựa chọn cực gọn và hiệu quả.'
      ]
    },
    {
      tag: 'Rèm voan', title: 'Cách chọn rèm voan phòng khách vừa lấy sáng vừa giữ riêng tư',
      summary: 'Phân biệt voan trơn, voan linen và voan thêu để chọn đúng độ dày mịn cho không gian.',
      ctaText: 'Xem mẫu rèm voan', action: { filter: 'rem-voan' },
      body: [
        '<strong>Voan trắng trơn / voan lụa:</strong> Mềm rủ, bay nhẹ trong gió, phù hợp nhà phố và căn hộ hiện đại muốn nhiều ánh sáng tự nhiên.',
        '<strong>Voan sợi linen (voan bố thưa):</strong> Có vân dệt mộc mạc, độ che mờ cao hơn voan trơn nên giữ riêng tư ban ngày tốt hơn.',
        '<strong>Lưu ý ban đêm:</strong> Khi bật đèn trong phòng buổi tối, lớp voan vẫn có thể lộ bóng mờ — hãy kết hợp cùng lớp vải dày phía ngoài nếu cần kín đáo tuyệt đối.'
      ]
    },
    {
      tag: 'Chăn ga gối', title: 'Chọn chất liệu Cotton, Tencel hay Lụa cho thời tiết TP.HCM?',
      summary: 'So sánh độ mát, độ thấm hút mồ hôi và cách giặt bền màu cho từng dòng chăn ga.',
      ctaText: 'Xem mẫu chăn ga gối', action: { filter: 'chan-ga-goi' },
      body: [
        '<strong>Cotton satin / Cotton 100%:</strong> Thoáng khí, thấm mồ hôi tốt, bền bỉ khi giặt máy thường xuyên — lựa chọn cân bằng nhất cho gia đình.',
        '<strong>Tencel sợi bạch đàn:</strong> Bề mặt mịn mát lạnh ngay khi chạm, cực kỳ hợp khí hậu nóng ẩm Sài Gòn và làn da nhạy cảm.',
        '<strong>Mẹo giữ màu bền đẹp:</strong> Lộn trái vỏ ga trước khi giặt, dùng nước giặt dịu nhẹ không chất tẩy mạnh và phơi nơi râm gió.'
      ]
    }
  ];
  const tipsGrid = $('#tips-grid');
  const tipsWrap = $('#tips-wrap');
  const tipsPrev = $('#tips-prev');
  const tipsNext = $('#tips-next');
  const tipsDots = $('#tips-dots');
  const artModal = $('#article-modal');
  const artPanel = artModal ? $('.article-panel', artModal) : null;
  const artCta = $('#article-cta');
  let activeTip = null;

  if (tipsGrid) {
    tipsGrid.innerHTML = TIPS.map((t, i) => `
      <article class="tip-card" data-tip="${i}" tabindex="0" role="button" aria-haspopup="dialog">
        <span class="product-tag static-tag self-start">${esc(t.tag)}</span>
        <h3 class="font-display text-lg font-bold mt-3 leading-snug">${esc(t.title)}</h3>
        <p class="mt-2 text-sm text-charcoal/70 leading-relaxed flex-1">${esc(t.summary)}</p>
        <span class="mt-4 text-sm font-semibold text-wood">Đọc nhanh →</span>
      </article>`).join('');

    const tipCards = $$('.tip-card', tipsGrid);
    if (tipsDots) {
      tipsDots.innerHTML = TIPS.map((_, i) => `<button type="button" class="tips-dot${i === 0 ? ' active' : ''}" data-tip-dot="${i}" aria-label="Chuyển tới bài ${i + 1}"></button>`).join('');
    }
    const dotBtns = tipsDots ? $$('[data-tip-dot]', tipsDots) : [];

    let tipRaf = 0;
    function syncTipsVisuals() {
      tipRaf = 0;
      const trackRect = tipsGrid.getBoundingClientRect();
      const maxScroll = Math.max(0, tipsGrid.scrollWidth - tipsGrid.clientWidth);
      const sl = tipsGrid.scrollLeft;
      const atStart = sl <= 6;
      const atEnd = sl >= maxScroll - 6;

      if (tipsWrap) {
        tipsWrap.classList.toggle('at-start', atStart);
        tipsWrap.classList.toggle('at-end', atEnd);
      }
      if (tipsPrev) tipsPrev.disabled = atStart;
      if (tipsNext) tipsNext.disabled = atEnd;

      // Tính hiệu ứng mờ dần & thu nhẹ về sau cho các thẻ ở rìa / khuất dần khi lướt
      let activeIdx = 0;
      let bestDist = Infinity;
      tipCards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const visibleW = Math.max(0, Math.min(r.right, trackRect.right) - Math.max(r.left, trackRect.left));
        const ratio = r.width > 0 ? Math.min(1, visibleW / r.width) : 1;
        // Thẻ hiển thị >= 85% giữ rõ 100%; thẻ trượt ra sau/rìa mờ dần xuống 0.32 & thu nhẹ 0.93
        const normVis = Math.min(1, ratio / 0.85);
        const opacity = 0.32 + 0.68 * normVis;
        const scale = 0.93 + 0.07 * normVis;
        card.style.setProperty('--tip-opacity', opacity.toFixed(3));
        card.style.setProperty('--tip-scale', scale.toFixed(3));

        const dist = Math.abs(r.left - trackRect.left);
        if (dist < bestDist) { bestDist = dist; activeIdx = i; }
      });

      dotBtns.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
    }

    const scheduleTipsSync = () => { if (!tipRaf) tipRaf = requestAnimationFrame(syncTipsVisuals); };
    tipsGrid.addEventListener('scroll', scheduleTipsSync, { passive: true });
    window.addEventListener('resize', scheduleTipsSync, { passive: true });

    const scrollTipsBy = (dir) => {
      const firstCard = tipCards[0];
      const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 320;
      tipsGrid.scrollBy({ left: dir * step, behavior: 'smooth' });
    };
    if (tipsPrev) tipsPrev.addEventListener('click', () => scrollTipsBy(-1));
    if (tipsNext) tipsNext.addEventListener('click', () => scrollTipsBy(1));
    if (tipsDots) {
      tipsDots.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-tip-dot]');
        if (!dot) return;
        const target = tipCards[Number(dot.dataset.tipDot)];
        if (target) tipsGrid.scrollTo({ left: target.offsetLeft - tipsGrid.offsetLeft, behavior: 'smooth' });
      });
    }
    requestAnimationFrame(syncTipsVisuals);
  }
  function openArticle(i) {
    const t = TIPS[i];
    if (!t || !artModal) return;
    activeTip = t;
    $('#article-tag').textContent = t.tag;
    $('#article-title').textContent = t.title;
    $('#article-body').innerHTML = t.body.map((p) => `<p>${p}</p>`).join('');
    artCta.textContent = t.ctaText;
    artCta.href = t.action.filter ? '#bo-suu-tap' : '#lien-he';
    artModal.classList.add('open');
    artModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (artPanel) { artPanel.scrollTop = 0; artPanel.focus({ preventScroll: true }); }
  }
  function closeArticle() {
    if (!artModal || !artModal.classList.contains('open')) return;
    artModal.classList.remove('open');
    artModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }
  if (tipsGrid) {
    tipsGrid.addEventListener('click', (e) => {
      const c = e.target.closest('[data-tip]');
      if (c) openArticle(Number(c.dataset.tip));
    });
    tipsGrid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.tip !== undefined) {
        e.preventDefault();
        openArticle(Number(e.target.dataset.tip));
      }
    });
  }
  if (artModal) {
    artModal.addEventListener('click', (e) => { if (e.target.closest('[data-art-close]')) closeArticle(); });
    artCta.addEventListener('click', () => {
      const t = activeTip;
      closeArticle();
      if (!t) return;
      if (t.action.filter) setFilter(t.action.filter);
      if (t.action.need) needSel.value = t.action.need;
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && artModal.classList.contains('open')) closeArticle(); });
  }

  // ---------- Dữ liệu Dịch vụ & Hướng dẫn từng loại rèm (dễ sửa hoặc thêm mới) ----------
  const SERVICE_GUIDES = [
    {
      id: 'rem-vai-2-lop',
      badge: 'Rèm vải',
      title: 'Rèm vải 2 lớp (Gấm + Voan)',
      tagline: 'Mềm mại, điều tiết sáng linh hoạt',
      summary: 'Phù hợp phòng khách, cửa ban công chung cư và nhà phố cần sự sang trọng, thoáng nhẹ ban ngày và kín đáo ban đêm.',
      img: PK + 'rem-xam.webp',
      ctaText: 'Xem các mẫu loại này',
      action: { filter: 'rem-vai' },
      intro: 'Gồm 1 lớp vải gấm lì dày dặn cản sáng 70–90% kết hợp 1 lớp voan trắng mỏng bên trong. Sóng rèm rũ tự nhiên, tạo điểm nhấn ấm cúng cho toàn bộ không gian.',
      space: 'Lý tưởng cho phòng khách, cửa đi ban công lớn, căn hộ chung cư và phòng ngủ master có chiều ngang cửa từ 2m trở lên.',
      usage: 'Ban ngày kéo mở lớp gấm và để lớp voan lọc nắng dịu; buổi tối kéo đóng cả 2 lớp. Khi kéo rèm nên cầm đều mép vải và kéo nhẹ song song theo ray, tránh giật mạnh xuống dưới làm lỏng bát treo.',
      care: 'Hút bụi nhẹ dọc nếp rèm mỗi 1–2 tháng. Định kỳ 6–12 tháng nên đặt dịch vụ giặt hấp rèm tận nơi của Rèm cửa Hồng Cẩm để rèm sạch bụi mịn mà vẫn giữ chuẩn nếp ly.'
    },
    {
      id: 'rem-blackout',
      badge: 'Cản sáng tối đa',
      title: 'Rèm chống nắng / Blackout 100%',
      tagline: 'Cản nắng gắt, cách nhiệt phòng ngủ',
      summary: 'Lựa chọn hàng đầu cho phòng ngủ hướng Tây, căn hộ nắng chiều gắt hoặc gia đình có em bé cần giấc ngủ sâu.',
      img: PN + 'rem-can-sang-xam-khoi.webp',
      ctaText: 'Xem các mẫu loại này',
      action: { filter: 'rem-vai' },
      intro: 'Vải dệt 3 lớp có sợi chỉ đen cản sáng ở lõi (không tráng cao su bí hơi), cản sáng 95–100%, giảm bức xạ nhiệt và hỗ trợ cách âm nhẹ.',
      space: 'Phòng ngủ hướng Tây/Tây Nam, phòng xem phim tại gia, phòng trẻ nhỏ hoặc người làm ca đêm cần không gian tối hoàn toàn.',
      usage: 'Nên kéo phủ kín 2 bên mép tường (dư mỗi bên 15–20cm) khi nắng gắt buổi trưa – chiều để ngăn hơi nóng vào phòng và tiết kiệm điện máy lạnh.',
      care: 'Không dùng chất tẩy mạnh hoặc vắt máy tốc độ cao. Khi cần vệ sinh định kỳ, liên hệ Rèm cửa Hồng Cẩm để thợ qua tháo giặt hấp và lắp lại gọn gàng.'
    },
    {
      id: 'rem-cau-vong',
      badge: 'Rèm hiện đại',
      title: 'Rèm cầu vồng hiện đại',
      tagline: 'Gọn gàng, tinh tế cho cửa sổ',
      summary: 'Hợp cửa sổ phòng ngủ nhỏ, phòng làm việc, bếp và văn phòng theo phong cách tối giản, dễ chỉnh sáng.',
      img: PK + 'rem-cau-vong-nau.webp',
      ctaText: 'Xem các mẫu loại này',
      action: { filter: 'rem-cau-vong' },
      intro: 'Cấu tạo 2 lớp vải Polyester dệt xen kẽ dải đặc và dải lưới xuyên sáng, lắp gọn lọt lòng hoặc phủ nhẹ khung cửa sổ, độ cản sáng linh hoạt 40–85%.',
      space: 'Cửa sổ phòng làm việc, cửa sổ căn hộ nhỏ, quán cà phê, văn phòng công ty và các khu vực cần tối ưu diện tích.',
      usage: 'Kéo dây bi thẳng xuống từ từ để so le 2 lớp (che kín) hoặc trùng lớp (lấy sáng). Tránh kéo giật nghiêng sang một bên để dây kéo và trục cuốn luôn êm bền.',
      care: 'Bề mặt vải ít bám bụi, chỉ cần dùng chổi lông gà hoặc khăn ẩm vắt khô lau nhẹ bề mặt. Không nhúng cả bộ rèm vào nước.'
    },
    {
      id: 'rem-linen-voan',
      badge: 'Thẩm mỹ tự nhiên',
      title: 'Rèm Linen & Voan thêu',
      tagline: 'Lọc sáng tự nhiên, phong cách ấm cúng',
      summary: 'Dành cho không gian chuộng ánh sáng tự nhiên dịu nhẹ, phong cách tối giản, Bắc Âu hoặc phòng ngủ ít nắng gắt.',
      img: PN + 'rem-linen-nau.webp',
      ctaText: 'Xem các mẫu loại này',
      action: { filter: 'rem-vai-linen' },
      intro: 'Chất vải Linen pha cotton thô mộc thoáng khí hoặc voan thêu họa tiết nhẹ, lọc sáng 10–50% giúp ánh nắng vào nhà trở nên mềm mại, thư thái.',
      space: 'Phòng khách hướng Đông mát mẻ, phòng đọc sách, homestay, ban công có mái che hoặc dùng làm lớp trong của bộ rèm 2 lớp.',
      usage: 'Kéo nhẹ tay và buộc gọn bằng dây vén khi mở cửa đón gió lớn để hạn chế vải bay quệt vào vật sắc nhọn hoặc khung cửa.',
      care: 'Ưu tiên giặt chế độ nhẹ hoặc giặt hấp, không vắt khô quá mạnh để giữ sợi linen tự nhiên. Có thể đặt lịch giặt rèm tận nơi của Hồng Cẩm mỗi 6–12 tháng.'
    },
    {
      id: 'chan-ga-goi',
      badge: 'Phòng ngủ đồng bộ',
      title: 'Chăn ga gối Cotton / Tencel / Lụa',
      tagline: 'Mềm mát, chuẩn màu phối cùng rèm',
      summary: 'Giúp phòng ngủ đồng bộ màu sắc từ rèm cửa đến giường ngủ, chất vải mát mịn hợp khí hậu nóng ẩm TP.HCM.',
      img: GA + 'chan-ga-cotton-satin.jpg',
      ctaText: 'Xem các mẫu loại này',
      action: { filter: 'chan-ga-goi' },
      intro: 'Đa dạng chất liệu từ Cotton satin 300TC thấm hút, Tencel bạch đàn mát lạnh, Lụa óng mượt đến bộ ga gối trơn 29 màu giá hợp lý (từ 185.000đ/bộ).',
      space: 'Phù hợp mọi cỡ giường 1m6, 1m8, 2m2 cho phòng ngủ gia đình, căn hộ cho thuê hoặc trang bị phòng ngủ mới cưới.',
      usage: 'Lồng ga bọc ôm sát góc nệm và xoay đổi định kỳ để bề mặt vải mòn đều. Chọn tông màu ga hài hòa với màu rèm cửa giúp phòng rộng và dịu mắt hơn.',
      care: 'Giặt riêng nước lạnh ở lần giặt đầu tiên, lộn mặt trái khi phơi nơi thoáng mát tránh nắng trưa trực tiếp để giữ màu bền lâu và không xù lông.'
    },
    {
      id: 'giat-rem-tan-noi',
      badge: 'Dịch vụ tận nhà',
      title: 'Dịch vụ giặt rèm tận nơi',
      tagline: 'Tháo lắp, giặt sạch, giao lại tận nhà TP.HCM',
      summary: 'Giải pháp tiện lợi cho gia đình bận rộn, nhà mặt tiền nhiều bụi hoặc rèm vải dày khó tự tháo giặt tại nhà.',
      img: PN + 'rem-2-lop-voan.webp',
      ctaText: 'Đặt dịch vụ giặt rèm',
      action: { need: 'Giặt rèm', model: 'Đặt dịch vụ giặt rèm' },
      intro: 'Dịch vụ trọn gói từ 40.000đ/m ngang: thợ đến tận nhà đánh dấu từng ô cửa, tháo rèm, giặt hấp – khử khuẩn, là giữ form sóng rồi lắp lại như mới.',
      space: 'Phù hợp nhà phố, chung cư, biệt thự, văn phòng và spa trên toàn khu vực TP.HCM cần vệ sinh rèm nhanh gọn không tốn công sức.',
      usage: 'Chỉ cần nhắn Zalo hoặc đặt lịch trước 1 ngày; thợ sẽ kiểm tra luôn thanh treo, khoen, ray trượt và cân chỉnh lại nếu bị xệ trong lúc lắp trả rèm.',
      care: 'Nên vệ sinh rèm định kỳ 6–12 tháng/lần (6 tháng/lần với nhà mặt tiền hoặc gia đình có trẻ nhỏ) để loại bỏ bụi mịn và giữ màu vải luôn tươi mới.'
    }
  ];

  const guideGrid = $('#dich-vu');
  const guideModal = $('#guide-modal');
  const guidePanel = guideModal ? $('.guide-panel', guideModal) : null;
  const guideScroll = guideModal ? $('.guide-scroll', guideModal) : null;
  const guidePrimary = $('#guide-primary');
  let activeGuide = null;

  if (guideGrid) {
    guideGrid.innerHTML = SERVICE_GUIDES.map((g, i) => `
      <article class="guide-card" data-guide="${i}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="Tìm hiểu ${esc(g.title)}">
        <div class="product-img">
          <img class="lazy-img" src="${g.img}" alt="${esc(g.title)}" width="1200" height="900" loading="lazy" decoding="async" />
          <span class="product-tag">${esc(g.badge)}</span>
        </div>
        <div class="guide-card-body">
          <h3 class="font-display text-xl font-bold leading-snug">${esc(g.title)}</h3>
          <p class="text-xs sm:text-sm font-medium text-wood mt-1">${esc(g.tagline)}</p>
          <p class="text-sm text-charcoal/70 mt-2.5 leading-relaxed">${esc(g.summary)}</p>
          <span class="guide-card-btn">Tìm hiểu &amp; Cách dùng →</span>
        </div>
      </article>`).join('');
  }

  function openGuide(i) {
    const g = SERVICE_GUIDES[i];
    if (!g || !guideModal) return;
    activeGuide = g;
    $('#guide-badge').textContent = g.badge;
    $('#guide-title').textContent = g.title;
    $('#guide-tagline').textContent = g.tagline;
    $('#guide-sections').innerHTML = [
      ['1. Giới thiệu & Cấu tạo', g.intro],
      ['2. Không gian phù hợp', g.space],
      ['3. Cách sử dụng đúng cách', g.usage],
      ['4. Bảo quản & Vệ sinh', g.care]
    ].map(([h, txt]) => `<div class="guide-block"><h4>${esc(h)}</h4><p>${esc(txt)}</p></div>`).join('');
    guidePrimary.textContent = g.ctaText;
    guideModal.classList.add('open');
    guideModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (guideScroll) guideScroll.scrollTop = 0;
    if (guidePanel) guidePanel.focus({ preventScroll: true });
  }

  function closeGuide() {
    if (!guideModal || !guideModal.classList.contains('open')) return;
    guideModal.classList.remove('open');
    guideModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  if (guideGrid) {
    guideGrid.addEventListener('click', (e) => {
      const c = e.target.closest('[data-guide]');
      if (c) openGuide(Number(c.dataset.guide));
    });
    guideGrid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.guide !== undefined) {
        e.preventDefault();
        openGuide(Number(e.target.dataset.guide));
      }
    });
  }
  if (guideModal) {
    guideModal.addEventListener('click', (e) => { if (e.target.closest('[data-guide-close]')) closeGuide(); });
    guidePrimary.addEventListener('click', () => {
      const g = activeGuide;
      closeGuide();
      if (!g) return;
      if (g.action.filter) {
        setFilter(g.action.filter);
        $('#bo-suu-tap').scrollIntoView({ behavior: 'smooth' });
      } else if (g.action.need) {
        needSel.value = g.action.need;
        if (g.action.model) modelInput.value = g.action.model;
        success.classList.add('hidden');
        $('#lien-he').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => $('#name').focus({ preventScroll: true }), 700);
      }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && guideModal.classList.contains('open')) closeGuide(); });
  }

  $('#year').textContent = new Date().getFullYear();
})();

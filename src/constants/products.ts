//
export const PRODUCT_DATA = {
  bong_lan: [
    { id: 'b1', name: 'Bông lan Trứng muối', price: '120.000đ', image: require('../assets/images/bong_lan_trungmuoi.png'), desc: 'Bánh bông lan trứng muối với sốt bơ chảy đặc biệt, chà bông gà cay và trứng muối loại 1.' },
    { id: 'b2', name: 'Bông lan Phô mai', price: '95.000đ', image: require('../assets/images/bong_lan_phomai.png'), desc: 'Cốt bánh mềm mịn như mây, kết hợp cùng lớp phô mai béo ngậy tan chảy.' },
    { id: 'b3', name: 'Bông lan Cuộn dâu', price: '110.000đ', image: require('../assets/images/bong_lan_dau.png'), desc: 'Sự kết hợp hoàn hảo giữa cốt bánh vani và mứt dâu tây tươi mát.' },
    { id: 'b4', name: 'Bông lan Kim sa', price: '135.000đ', image: require('../assets/images/bong_lan_kimsa.png'), desc: 'Nhân kim sa trứng muối tan chảy nồng nàn thơm bơ.' },
  ],
  banh_kem: [
    { id: 'k1', name: 'Bánh Chân Dung Chibi', price: '150.000đ', image: require('../assets/images/banh_kem_chi_bi.png'), desc: 'Mẫu bánh sinh nhật vẽ hình chibi theo yêu cầu. Cốt bánh gato 3 lớp kem tươi mịn màng.' },
    { id: 'k2', name: 'Bánh Kem Matcha', price: '260.000đ', image: require('../assets/images/banh_kem_matcha.png'), desc: 'Vị trà xanh Nhật Bản chát nhẹ đặc trưng hòa cùng lớp kem cheese béo ngậy.' },
    { id: 'k3', name: 'Bánh Kem Socola', price: '280.000đ', image: require('../assets/images/banh_kem_socola.png'), desc: 'Phủ lớp ganache socola cao cấp, bên trong là nhân hạt dẻ giòn tan.' },
    { id: 'k4', name: 'Bánh Kem Việt Quất', price: '290.000đ', image: require('../assets/images/banh_kem_vietquoc.png'), desc: 'Lớp mứt việt quất xen kẽ giữa các tầng bánh, màu sắc tự nhiên đẹp mắt.' },
  ],
  tiramisu: [
    { id: 't1', name: 'Tiramisu Cacao', price: '90.000đ', image: require('../assets/images/tira_cacao.png'), desc: 'Lớp phô mai Mascarpone mềm mại hòa quyện cùng cốt bánh thấm đẫm cà phê đậm đặc.' },
    { id: 't2', name: 'Tiramisu Trà Xanh', price: '95.000đ', image: require('../assets/images/tira_matcha.png'), desc: 'Sự biến tấu thú vị của Tiramisu truyền thống với bột Matcha thượng hạng.' },
    { id: 't3', name: 'Tiramisu Chanh Dây', price: '95.000đ', image: require('../assets/images/tira_chanhday.png'), desc: 'Vị chua của chanh dây giúp cân bằng độ béo của phô mai Mascarpone.' },
  ]
};

// Hàm bổ trợ để lấy danh sách sản phẩm nổi bật cho trang Home
export const getBestSellers = () => [
  PRODUCT_DATA.bong_lan[0],
  PRODUCT_DATA.banh_kem[0],
  PRODUCT_DATA.tiramisu[0],
  PRODUCT_DATA.banh_kem[1],
];
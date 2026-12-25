export type DishCategory = "nuong" | "lau" | "combo" | "douong";

export interface DishItem {
  id: string;
  name: string;
  category: DishCategory;
  price: string;
  description: string;
  imageUrl: string;
  badge?: string;
  available: boolean;
  createdAt?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Món ăn" | "Không gian";
  imageUrl: string;
  createdAt?: string;
}

export const RESTAURANT_INFO = {
  name: "Lẩu Nướng 379",
  tagline: "Chuyên Lẩu – Nướng Bơ & Than Hoa • Nhận Đặt Cỗ Bàn • Đồ Uống Các Loại",
  address: "Thôn Đông Kinh, Xã Bắc Đông Hưng, Tỉnh Hưng Yên",
  hours: "10:00 – 22:00 (Thứ 2 – Chủ Nhật)",
  phonePrimary: "0389 247 121",
  phonePrimaryTel: "0389247121",
  phoneSecondary: "0866 038 362",
  phoneSecondaryTel: "0866038362",
  facebookUrl: "https://www.facebook.com/share/1A3BXxZk79/?mibextid=wwXIfr",
  mapsUrl: "https://www.google.com/maps?q=20.581228,106.391751",
  mapsEmbedUrl: "https://maps.google.com/maps?q=20.581228,106.391751&z=16&output=embed",
};

export const DISH_CATEGORIES: { id: "all" | DishCategory; label: string }[] = [
  { id: "all", label: "Tất cả món" },
  { id: "nuong", label: "Nướng Bơ & Than Hoa" },
  { id: "lau", label: "Lẩu & Hải Sản" },
  { id: "combo", label: "Combo & Cỗ Bàn" },
  { id: "douong", label: "Đồ Uống & Món Phụ" },
];

export const INITIAL_DISHES: DishItem[] = [
  {
    id: "dish-1",
    name: "Chảo Nướng Bơ Thập Cẩm 379",
    category: "nuong",
    price: "250.000đ",
    description:
      "Thịt bò tươi, nầm heo, ba chỉ thái vừa miệng nướng cùng bơ thơm ngậy, trứng gà, nấm kim châm, bánh mì bơ tỏi và rau củ.",
    imageUrl: "/images/nuong-bo-thap-cam.jpg",
    badge: "Best Seller",
    available: true,
  },
  {
    id: "dish-2",
    name: "Nướng Than Hoa BBQ Tại Bàn",
    category: "nuong",
    price: "220.000đ",
    description:
      "Thịt ba chỉ, nạc vai và sườn ướp sốt đặc trưng nướng trực tiếp trên bếp than hoa hồng rực, ăn kèm kim chi, ngô ngọt và rau sống.",
    imageUrl: "/images/nuong-than-hoa.jpg",
    badge: "Nổi bật",
    available: true,
  },
  {
    id: "dish-3",
    name: "Mâm Hải Sản Tươi Nhúng Lẩu",
    category: "lau",
    price: "350.000đ",
    description:
      "Mực trứng tươi giòn, hàu sữa béo ngậy, sò, cá fillet tươi rói và cua ghẹ tuyển chọn trong ngày — cực hợp nhúng lẩu Thái chua cay.",
    imageUrl: "/images/hai-san-tuoi.jpg",
    badge: "Tươi mỗi ngày",
    available: true,
  },
  {
    id: "dish-4",
    name: "Set Nướng Bàn Gia Đình (4–6 người)",
    category: "combo",
    price: "499.000đ",
    description:
      "Trọn bộ 6 đĩa thịt ướp đầy đặn kèm kim chi, rau cuốn, nước chấm độc quyền và bếp than hoa nóng hổi.",
    imageUrl: "/images/set-nuong-tai-ban.jpg",
    badge: "Tiết kiệm",
    available: true,
  },
  {
    id: "dish-5",
    name: "Set Lẩu Thập Cẩm & Cỗ Bàn / Mang Về",
    category: "combo",
    price: "390.000đ",
    description:
      "Đầy đủ thịt bò, thịt gà tươi, đậu phụ non, rau nấm nhúng lẩu đóng hộp sạch sẽ — phục vụ ăn tại quán, đặt cỗ liên hoan hoặc ship tận nhà.",
    imageUrl: "/images/lau-co-ban.jpg",
    badge: "Nhận đặt cỗ",
    available: true,
  },
  {
    id: "dish-6",
    name: "Đồ Uống & Bia Giải Khát Các Loại",
    category: "douong",
    price: "Từ 15.000đ",
    description:
      "Nước ngọt các loại, trà đá, bia tươi/lon ướp lạnh sâu — phục vụ mát lạnh xuyên suốt bữa tiệc lẩu nướng.",
    imageUrl: "/images/mat-tien-buoi-toi.jpg",
    available: true,
  },
];

export const INITIAL_GALLERY: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Chảo nướng bơ thập cẩm đầy ắp topping",
    category: "Món ăn",
    imageUrl: "/images/nuong-bo-thap-cam.jpg",
  },
  {
    id: "gal-2",
    title: "Bếp nướng than hoa xèo xèo cùng bạn bè",
    category: "Món ăn",
    imageUrl: "/images/nuong-than-hoa.jpg",
  },
  {
    id: "gal-3",
    title: "Hải sản tươi sống chuẩn bị mỗi ngày",
    category: "Món ăn",
    imageUrl: "/images/hai-san-tuoi.jpg",
  },
  {
    id: "gal-4",
    title: "Set nướng 6 đĩa đầy đặn tại bàn",
    category: "Món ăn",
    imageUrl: "/images/set-nuong-tai-ban.jpg",
  },
  {
    id: "gal-5",
    title: "Set lẩu & đặt cỗ bàn chu đáo",
    category: "Món ăn",
    imageUrl: "/images/lau-co-ban.jpg",
  },
  {
    id: "gal-6",
    title: "Mặt tiền Lẩu Nướng 379 lung linh buổi tối",
    category: "Không gian",
    imageUrl: "/images/mat-tien-buoi-toi.jpg",
  },
  {
    id: "gal-7",
    title: "Không gian sân vườn rộng rãi, thoáng mát",
    category: "Không gian",
    imageUrl: "/images/khong-gian-quan.jpg",
  },
];

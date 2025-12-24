// 手办商品数据
export interface ProductStyle {
  id: number;
  name: string;
  price: number;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  description: string;
  sales: number;
  stock: number;
  styles: ProductStyle[];
}

export interface OrderProduct {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  style?: ProductStyle;
}

export interface Order {
  id: number;
  orderNo: string;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'failed' | 'cancelled';
  statusText: string;
  products: OrderProduct[];
  totalPrice: number;
  receiver?: {
    name: string;
    phone: string;
    address: string;
  };
  paymentMethod?: string;
  createTime?: string;
  payTime?: string;
}

// 收货地址接口
export interface Address {
  id: number;
  name: string;
  phone: string;
  address: string;
  isDefault: boolean;
}

// 购物车商品接口
export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  styleId?: number;
  styleName?: string;
  styleImage?: string;
  price: number;
  quantity: number;
  selected: boolean;
}

// 收藏商品接口
export interface FavoriteItem {
  id: number;
  productId: number;
  product: Product;
  addTime: string;
}

// 商品列表数据
export const productsData: Product[] = [
  {
    id: 1,
    name: '少女手办粉色系',
    price: 499,
    originalPrice: 699,
    image: '/assets/images/reviewShopping/手办1.png',
    images: [
      '/assets/images/reviewShopping/手办1.png',
      '/assets/images/reviewShopping/手办2.png',
      '/assets/images/reviewShopping/手办3.png',
    ],
    description: '精美少女手办，粉色系设计，细节精致，收藏价值高',
    sales: 23,
    stock: 100,
    styles: [
      { id: 1, name: '少女粉色手办', price: 499, image: '/assets/images/reviewShopping/手办1.png' },
      { id: 2, name: '少女红色手办', price: 499, image: '/assets/images/reviewShopping/手办2.png' },
      { id: 3, name: '少女蓝色手办', price: 499, image: '/assets/images/reviewShopping/手办3.png' },
      { id: 4, name: '少女紫色手办', price: 499, image: '/assets/images/reviewShopping/手办4.png' },
    ],
  },
  {
    id: 2,
    name: '海贼王手办路飞',
    price: 599,
    originalPrice: 799,
    image: '/assets/images/reviewShopping/手办5.png',
    images: [
      '/assets/images/reviewShopping/手办5.png',
      '/assets/images/reviewShopping/手办6.png',
    ],
    description: '经典海贼王角色路飞手办，动作造型生动，还原度高',
    sales: 45,
    stock: 80,
    styles: [
      { id: 1, name: '路飞经典款', price: 599, image: '/assets/images/reviewShopping/手办5.png' },
      { id: 2, name: '路飞限定款', price: 699, image: '/assets/images/reviewShopping/手办6.png' },
    ],
  },
  {
    id: 3,
    name: '二次元猫耳少女',
    price: 399,
    originalPrice: 599,
    image: '/assets/images/reviewShopping/手办7.png',
    images: [
      '/assets/images/reviewShopping/手办7.png',
      '/assets/images/reviewShopping/手办8.png',
    ],
    description: '可爱二次元猫耳少女手办，萌系设计，适合收藏',
    sales: 67,
    stock: 120,
    styles: [
      { id: 1, name: '粉色猫耳', price: 399, image: '/assets/images/reviewShopping/手办7.png' },
      { id: 2, name: '白色猫耳', price: 399, image: '/assets/images/reviewShopping/手办8.png' },
    ],
  },
  {
    id: 4,
    name: '火影忍者鸣人手办',
    price: 549,
    originalPrice: 749,
    image: '/assets/images/reviewShopping/手办9.png',
    images: [
      '/assets/images/reviewShopping/手办9.png',
      '/assets/images/reviewShopping/手办10.png',
    ],
    description: '火影忍者主角鸣人手办，经典造型，制作精良',
    sales: 89,
    stock: 60,
    styles: [
      { id: 1, name: '鸣人普通形态', price: 549, image: '/assets/images/reviewShopping/手办9.png' },
      { id: 2, name: '鸣人九尾形态', price: 649, image: '/assets/images/reviewShopping/手办10.png' },
    ],
  },
  {
    id: 5,
    name: '初音未来手办',
    price: 699,
    originalPrice: 899,
    image: '/assets/images/reviewShopping/手办11.png',
    images: [
      '/assets/images/reviewShopping/手办11.png',
      '/assets/images/reviewShopping/手办12.png',
    ],
    description: '初音未来经典手办，双马尾造型，色彩鲜艳',
    sales: 156,
    stock: 40,
    styles: [
      { id: 1, name: '初音经典款', price: 699, image: '/assets/images/reviewShopping/手办11.png' },
      { id: 2, name: '初音雪初音', price: 799, image: '/assets/images/reviewShopping/手办12.png' },
    ],
  },
  {
    id: 6,
    name: '原神刻晴手办',
    price: 799,
    originalPrice: 999,
    image: '/assets/images/reviewShopping/手办13.png',
    images: [
      '/assets/images/reviewShopping/手办13.png',
      '/assets/images/reviewShopping/手办14.png',
    ],
    description: '原神角色刻晴手办，精美制作，细节丰富',
    sales: 234,
    stock: 30,
    styles: [
      { id: 1, name: '刻晴标准版', price: 799, image: '/assets/images/reviewShopping/手办13.png' },
      { id: 2, name: '刻晴限定版', price: 899, image: '/assets/images/reviewShopping/手办14.png' },
    ],
  },
  {
    id: 7,
    name: '鬼灭之刃炭治郎手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/手办15.png',
    images: [
      '/assets/images/reviewShopping/手办15.png',
      '/assets/images/reviewShopping/手办16.png',
    ],
    description: '鬼灭之刃主角炭治郎手办，动作造型帅气，细节还原',
    sales: 178,
    stock: 50,
    styles: [
      { id: 1, name: '炭治郎普通款', price: 649, image: '/assets/images/reviewShopping/手办15.png' },
      { id: 2, name: '炭治郎战斗款', price: 749, image: '/assets/images/reviewShopping/手办16.png' },
    ],
  },
  {
    id: 8,
    name: 'Fate Saber手办',
    price: 899,
    originalPrice: 1199,
    image: '/assets/images/reviewShopping/手办17.png',
    images: [
      '/assets/images/reviewShopping/手办17.png',
      '/assets/images/reviewShopping/手办18.png',
    ],
    description: 'Fate系列经典角色Saber手办，王者风范，制作精良',
    sales: 312,
    stock: 25,
    styles: [
      { id: 1, name: 'Saber经典款', price: 899, image: '/assets/images/reviewShopping/手办17.png' },
      { id: 2, name: 'Saber限定款', price: 1099, image: '/assets/images/reviewShopping/手办18.png' },
    ],
  },
  {
    id: 9,
    name: '进击的巨人三笠手办',
    price: 579,
    originalPrice: 779,
    image: '/assets/images/reviewShopping/手办19.png',
    images: [
      '/assets/images/reviewShopping/手办19.png',
      '/assets/images/reviewShopping/手办20.png',
    ],
    description: '进击的巨人三笠手办，战斗姿态，细节丰富',
    sales: 145,
    stock: 70,
    styles: [
      { id: 1, name: '三笠标准款', price: 579, image: '/assets/images/reviewShopping/手办19.png' },
      { id: 2, name: '三笠战斗款', price: 679, image: '/assets/images/reviewShopping/手办20.png' },
    ],
  },
  {
    id: 10,
    name: '我的英雄学院绿谷手办',
    price: 529,
    originalPrice: 729,
    image: '/assets/images/reviewShopping/手办21.png',
    images: [
      '/assets/images/reviewShopping/手办21.png',
      '/assets/images/reviewShopping/手办22.png',
    ],
    description: '我的英雄学院主角绿谷出久手办，充满活力',
    sales: 198,
    stock: 65,
    styles: [
      { id: 1, name: '绿谷普通款', price: 529, image: '/assets/images/reviewShopping/手办21.png' },
      { id: 2, name: '绿谷战斗款', price: 629, image: '/assets/images/reviewShopping/手办22.png' },
    ],
  },
  {
    id: 11,
    name: '刀剑神域亚丝娜手办',
    price: 749,
    originalPrice: 949,
    image: '/assets/images/reviewShopping/手办23.png',
    images: [
      '/assets/images/reviewShopping/手办23.png',
      '/assets/images/reviewShopping/手办24.png',
    ],
    description: '刀剑神域女主角亚丝娜手办，精美制作，收藏价值高',
    sales: 267,
    stock: 35,
    styles: [
      { id: 1, name: '亚丝娜经典款', price: 749, image: '/assets/images/reviewShopping/手办23.png' },
      { id: 2, name: '亚丝娜限定款', price: 849, image: '/assets/images/reviewShopping/手办24.png' },
    ],
  },
  {
    id: 12,
    name: 'Re:0 雷姆手办',
    price: 699,
    originalPrice: 899,
    image: '/assets/images/reviewShopping/手办25.png',
    images: [
      '/assets/images/reviewShopping/手办25.png',
      '/assets/images/reviewShopping/手办26.png',
    ],
    description: 'Re:0 从零开始的异世界生活雷姆手办，可爱造型',
    sales: 423,
    stock: 20,
    styles: [
      { id: 1, name: '雷姆标准款', price: 699, image: '/assets/images/reviewShopping/手办25.png' },
      { id: 2, name: '雷姆限定款', price: 799, image: '/assets/images/reviewShopping/手办26.png' },
    ],
  },
  {
    id: 13,
    name: '五等分的花嫁中野三玖手办',
    price: 629,
    originalPrice: 829,
    image: '/assets/images/reviewShopping/手办27.png',
    images: [
      '/assets/images/reviewShopping/手办27.png',
      '/assets/images/reviewShopping/手办28.png',
    ],
    description: '五等分的花嫁中野三玖手办，温柔可爱',
    sales: 189,
    stock: 55,
    styles: [
      { id: 1, name: '三玖标准款', price: 629, image: '/assets/images/reviewShopping/手办27.png' },
      { id: 2, name: '三玖限定款', price: 729, image: '/assets/images/reviewShopping/手办28.png' },
    ],
  },
  {
    id: 14,
    name: '咒术回战虎杖悠仁手办',
    price: 679,
    originalPrice: 879,
    image: '/assets/images/reviewShopping/手办29.png',
    images: [
      '/assets/images/reviewShopping/手办29.png',
      '/assets/images/reviewShopping/手办30.png',
    ],
    description: '咒术回战主角虎杖悠仁手办，动作造型帅气',
    sales: 156,
    stock: 45,
    styles: [
      { id: 1, name: '虎杖标准款', price: 679, image: '/assets/images/reviewShopping/手办29.png' },
      { id: 2, name: '虎杖战斗款', price: 779, image: '/assets/images/reviewShopping/手办30.png' },
    ],
  },
  {
    id: 15,
    name: '间谍过家家阿尼亚手办',
    price: 549,
    originalPrice: 749,
    image: '/assets/images/reviewShopping/手办1.png',
    images: [
      '/assets/images/reviewShopping/手办1.png',
      '/assets/images/reviewShopping/手办2.png',
    ],
    description: '间谍过家家阿尼亚手办，可爱萌系，人气角色',
    sales: 512,
    stock: 15,
    styles: [
      { id: 1, name: '阿尼亚标准款', price: 549, image: '/assets/images/reviewShopping/手办1.png' },
      { id: 2, name: '阿尼亚限定款', price: 649, image: '/assets/images/reviewShopping/手办2.png' },
    ],
  },
  {
    id: 16,
    name: '龙珠超悟空手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/手办3.png',
    images: [
      '/assets/images/reviewShopping/手办3.png',
      '/assets/images/reviewShopping/手办4.png',
    ],
    description: '龙珠超主角悟空手办，超级赛亚人形态，气势磅礴',
    sales: 234,
    stock: 40,
    styles: [
      { id: 1, name: '悟空普通形态', price: 649, image: '/assets/images/reviewShopping/手办3.png' },
      { id: 2, name: '悟空超赛形态', price: 749, image: '/assets/images/reviewShopping/手办4.png' },
    ],
  },
  {
    id: 17,
    name: '东京喰种金木研手办',
    price: 679,
    originalPrice: 879,
    image: '/assets/images/reviewShopping/手办5.png',
    images: [
      '/assets/images/reviewShopping/手办5.png',
      '/assets/images/reviewShopping/手办6.png',
    ],
    description: '东京喰种主角金木研手办，半喰种形态，细节还原',
    sales: 189,
    stock: 35,
    styles: [
      { id: 1, name: '金木普通款', price: 679, image: '/assets/images/reviewShopping/手办5.png' },
      { id: 2, name: '金木喰种款', price: 779, image: '/assets/images/reviewShopping/手办6.png' },
    ],
  },
  {
    id: 18,
    name: '一拳超人埼玉手办',
    price: 599,
    originalPrice: 799,
    image: '/assets/images/reviewShopping/手办7.png',
    images: [
      '/assets/images/reviewShopping/手办7.png',
      '/assets/images/reviewShopping/手办8.png',
    ],
    description: '一拳超人主角埼玉手办，经典造型，简约风格',
    sales: 312,
    stock: 50,
    styles: [
      { id: 1, name: '埼玉普通款', price: 599, image: '/assets/images/reviewShopping/手办7.png' },
      { id: 2, name: '埼玉认真款', price: 699, image: '/assets/images/reviewShopping/手办8.png' },
    ],
  },
  {
    id: 19,
    name: 'JOJO的奇妙冒险承太郎手办',
    price: 799,
    originalPrice: 999,
    image: '/assets/images/reviewShopping/手办9.png',
    images: [
      '/assets/images/reviewShopping/手办9.png',
      '/assets/images/reviewShopping/手办10.png',
    ],
    description: 'JOJO系列承太郎手办，替身使者造型，风格独特',
    sales: 267,
    stock: 25,
    styles: [
      { id: 1, name: '承太郎标准款', price: 799, image: '/assets/images/reviewShopping/手办9.png' },
      { id: 2, name: '承太郎替身款', price: 899, image: '/assets/images/reviewShopping/手办10.png' },
    ],
  },
  {
    id: 20,
    name: '约定的梦幻岛艾玛手办',
    price: 629,
    originalPrice: 829,
    image: '/assets/images/reviewShopping/手办11.png',
    images: [
      '/assets/images/reviewShopping/手办11.png',
      '/assets/images/reviewShopping/手办12.png',
    ],
    description: '约定的梦幻岛女主角艾玛手办，活泼可爱',
    sales: 178,
    stock: 45,
    styles: [
      { id: 1, name: '艾玛标准款', price: 629, image: '/assets/images/reviewShopping/手办11.png' },
      { id: 2, name: '艾玛限定款', price: 729, image: '/assets/images/reviewShopping/手办12.png' },
    ],
  },
  {
    id: 21,
    name: '关于我转生变成史莱姆这档事利姆鲁手办',
    price: 699,
    originalPrice: 899,
    image: '/assets/images/reviewShopping/手办13.png',
    images: [
      '/assets/images/reviewShopping/手办13.png',
      '/assets/images/reviewShopping/手办14.png',
    ],
    description: '转生史莱姆主角利姆鲁手办，Q版造型，萌系设计',
    sales: 345,
    stock: 30,
    styles: [
      { id: 1, name: '利姆鲁标准款', price: 699, image: '/assets/images/reviewShopping/手办13.png' },
      { id: 2, name: '利姆鲁魔王款', price: 799, image: '/assets/images/reviewShopping/手办14.png' },
    ],
  },
  {
    id: 22,
    name: '工作细胞血小板手办',
    price: 549,
    originalPrice: 749,
    image: '/assets/images/reviewShopping/手办15.png',
    images: [
      '/assets/images/reviewShopping/手办15.png',
      '/assets/images/reviewShopping/手办16.png',
    ],
    description: '工作细胞血小板手办，超萌Q版，人气爆棚',
    sales: 567,
    stock: 20,
    styles: [
      { id: 1, name: '血小板标准款', price: 549, image: '/assets/images/reviewShopping/手办15.png' },
      { id: 2, name: '血小板限定款', price: 649, image: '/assets/images/reviewShopping/手办16.png' },
    ],
  },
  {
    id: 23,
    name: '鬼灭之刃祢豆子手办',
    price: 679,
    originalPrice: 879,
    image: '/assets/images/reviewShopping/手办17.png',
    images: [
      '/assets/images/reviewShopping/手办17.png',
      '/assets/images/reviewShopping/手办18.png',
    ],
    description: '鬼灭之刃祢豆子手办，可爱造型，细节精致',
    sales: 456,
    stock: 28,
    styles: [
      { id: 1, name: '祢豆子标准款', price: 679, image: '/assets/images/reviewShopping/手办17.png' },
      { id: 2, name: '祢豆子鬼化款', price: 779, image: '/assets/images/reviewShopping/手办18.png' },
    ],
  },
  {
    id: 24,
    name: '进击的巨人艾伦手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/手办19.png',
    images: [
      '/assets/images/reviewShopping/手办19.png',
      '/assets/images/reviewShopping/手办20.png',
    ],
    description: '进击的巨人主角艾伦手办，战斗姿态，气势十足',
    sales: 234,
    stock: 40,
    styles: [
      { id: 1, name: '艾伦标准款', price: 649, image: '/assets/images/reviewShopping/手办19.png' },
      { id: 2, name: '艾伦巨人款', price: 749, image: '/assets/images/reviewShopping/手办20.png' },
    ],
  },
  {
    id: 25,
    name: '我的英雄学院爆豪胜己手办',
    price: 629,
    originalPrice: 829,
    image: '/assets/images/reviewShopping/手办21.png',
    images: [
      '/assets/images/reviewShopping/手办21.png',
      '/assets/images/reviewShopping/手办22.png',
    ],
    description: '我的英雄学院爆豪胜己手办，爆炸个性，动作帅气',
    sales: 289,
    stock: 35,
    styles: [
      { id: 1, name: '爆豪标准款', price: 629, image: '/assets/images/reviewShopping/手办21.png' },
      { id: 2, name: '爆豪战斗款', price: 729, image: '/assets/images/reviewShopping/手办22.png' },
    ],
  },
  {
    id: 26,
    name: '海贼王索隆手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/海贼王手办合集/手办1.png',
    images: [
      '/assets/images/reviewShopping/海贼王手办合集/手办1.png',
      '/assets/images/reviewShopping/海贼王手办合集/手办2.png',
    ],
    description: '海贼王索隆手办，三刀流剑士，霸气十足',
    sales: 312,
    stock: 40,
    styles: [
      { id: 1, name: '索隆标准款', price: 649, image: '/assets/images/reviewShopping/海贼王手办合集/手办1.png' },
      { id: 2, name: '索隆战斗款', price: 749, image: '/assets/images/reviewShopping/海贼王手办合集/手办2.png' },
    ],
  },
  {
    id: 27,
    name: '海贼王山治手办',
    price: 599,
    originalPrice: 799,
    image: '/assets/images/reviewShopping/海贼王手办合集/手办3.png',
    images: [
      '/assets/images/reviewShopping/海贼王手办合集/手办3.png',
      '/assets/images/reviewShopping/海贼王手办合集/手办4.png',
    ],
    description: '海贼王山治手办，厨师剑士，优雅帅气',
    sales: 267,
    stock: 45,
    styles: [
      { id: 1, name: '山治标准款', price: 599, image: '/assets/images/reviewShopping/海贼王手办合集/手办3.png' },
      { id: 2, name: '山治战斗款', price: 699, image: '/assets/images/reviewShopping/海贼王手办合集/手办4.png' },
    ],
  },
  {
    id: 28,
    name: '海贼王娜美手办',
    price: 579,
    originalPrice: 779,
    image: '/assets/images/reviewShopping/海贼王手办合集/手办5.png',
    images: [
      '/assets/images/reviewShopping/海贼王手办合集/手办5.png',
      '/assets/images/reviewShopping/海贼王手办合集/手办6.png',
    ],
    description: '海贼王娜美手办，航海士，可爱迷人',
    sales: 423,
    stock: 30,
    styles: [
      { id: 1, name: '娜美标准款', price: 579, image: '/assets/images/reviewShopping/海贼王手办合集/手办5.png' },
      { id: 2, name: '娜美限定款', price: 679, image: '/assets/images/reviewShopping/海贼王手办合集/手办6.png' },
    ],
  },
  {
    id: 29,
    name: '海贼王乔巴手办',
    price: 499,
    originalPrice: 699,
    image: '/assets/images/reviewShopping/海贼王手办合集/手办7.png',
    images: [
      '/assets/images/reviewShopping/海贼王手办合集/手办7.png',
      '/assets/images/reviewShopping/海贼王手办合集/手办8.png',
    ],
    description: '海贼王乔巴手办，船医，超萌可爱',
    sales: 567,
    stock: 50,
    styles: [
      { id: 1, name: '乔巴标准款', price: 499, image: '/assets/images/reviewShopping/海贼王手办合集/手办7.png' },
      { id: 2, name: '乔巴变形款', price: 599, image: '/assets/images/reviewShopping/海贼王手办合集/手办8.png' },
    ],
  },
  {
    id: 30,
    name: '海贼王罗宾手办',
    price: 629,
    originalPrice: 829,
    image: '/assets/images/reviewShopping/海贼王手办合集/手办9.png',
    images: [
      '/assets/images/reviewShopping/海贼王手办合集/手办9.png',
      '/assets/images/reviewShopping/海贼王手办合集/手办10.png',
    ],
    description: '海贼王罗宾手办，考古学家，知性优雅',
    sales: 345,
    stock: 35,
    styles: [
      { id: 1, name: '罗宾标准款', price: 629, image: '/assets/images/reviewShopping/海贼王手办合集/手办9.png' },
      { id: 2, name: '罗宾限定款', price: 729, image: '/assets/images/reviewShopping/海贼王手办合集/手办10.png' },
    ],
  },
  {
    id: 31,
    name: '王者荣耀李白手办',
    price: 699,
    originalPrice: 899,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办1.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办1.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办2.png',
    ],
    description: '王者荣耀李白手办，青莲剑仙，飘逸潇洒',
    sales: 512,
    stock: 25,
    styles: [
      { id: 1, name: '李白经典款', price: 699, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办1.png' },
      { id: 2, name: '李白限定款', price: 799, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办2.png' },
    ],
  },
  {
    id: 32,
    name: '王者荣耀妲己手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办3.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办3.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办4.png',
    ],
    description: '王者荣耀妲己手办，魅惑之狐，妖娆迷人',
    sales: 678,
    stock: 20,
    styles: [
      { id: 1, name: '妲己标准款', price: 649, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办3.png' },
      { id: 2, name: '妲己限定款', price: 749, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办4.png' },
    ],
  },
  {
    id: 33,
    name: '王者荣耀貂蝉手办',
    price: 679,
    originalPrice: 879,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办5.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办5.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办6.png',
    ],
    description: '王者荣耀貂蝉手办，绝世舞姬，优雅美丽',
    sales: 589,
    stock: 28,
    styles: [
      { id: 1, name: '貂蝉标准款', price: 679, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办5.png' },
      { id: 2, name: '貂蝉限定款', price: 779, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办6.png' },
    ],
  },
  {
    id: 34,
    name: '王者荣耀韩信手办',
    price: 649,
    originalPrice: 849,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办7.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办7.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办8.png',
    ],
    description: '王者荣耀韩信手办，国士无双，英勇无畏',
    sales: 456,
    stock: 32,
    styles: [
      { id: 1, name: '韩信标准款', price: 649, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办7.png' },
      { id: 2, name: '韩信限定款', price: 749, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办8.png' },
    ],
  },
  {
    id: 35,
    name: '王者荣耀王昭君手办',
    price: 629,
    originalPrice: 829,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办9.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办9.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办10.png',
    ],
    description: '王者荣耀王昭君手办，冰雪女王，高贵冷艳',
    sales: 523,
    stock: 30,
    styles: [
      { id: 1, name: '王昭君标准款', price: 629, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办9.png' },
      { id: 2, name: '王昭君限定款', price: 729, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办10.png' },
    ],
  },
  {
    id: 36,
    name: '王者荣耀露娜手办',
    price: 699,
    originalPrice: 899,
    image: '/assets/images/reviewShopping/王者荣耀手办合集/手办11.png',
    images: [
      '/assets/images/reviewShopping/王者荣耀手办合集/手办11.png',
      '/assets/images/reviewShopping/王者荣耀手办合集/手办12.png',
    ],
    description: '王者荣耀露娜手办，月光之女，神秘优雅',
    sales: 445,
    stock: 25,
    styles: [
      { id: 1, name: '露娜标准款', price: 699, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办11.png' },
      { id: 2, name: '露娜限定款', price: 799, image: '/assets/images/reviewShopping/王者荣耀手办合集/手办12.png' },
    ],
  },
  {
    id: 37,
    name: '人物手办系列-战士',
    price: 549,
    originalPrice: 749,
    image: '/assets/images/reviewShopping/人物手办/手办1.png',
    images: [
      '/assets/images/reviewShopping/人物手办/手办1.png',
      '/assets/images/reviewShopping/人物手办/手办3.png',
    ],
    description: '精美人物手办，战士造型，细节精致',
    sales: 234,
    stock: 50,
    styles: [
      { id: 1, name: '战士标准款', price: 549, image: '/assets/images/reviewShopping/人物手办/手办1.png' },
      { id: 2, name: '战士战斗款', price: 649, image: '/assets/images/reviewShopping/人物手办/手办3.png' },
    ],
  },
  {
    id: 38,
    name: '人物手办系列-法师',
    price: 579,
    originalPrice: 779,
    image: '/assets/images/reviewShopping/人物手办/手办4.png',
    images: [
      '/assets/images/reviewShopping/人物手办/手办4.png',
      '/assets/images/reviewShopping/人物手办/手办5.png',
    ],
    description: '精美人物手办，法师造型，神秘优雅',
    sales: 289,
    stock: 45,
    styles: [
      { id: 1, name: '法师标准款', price: 579, image: '/assets/images/reviewShopping/人物手办/手办4.png' },
      { id: 2, name: '法师限定款', price: 679, image: '/assets/images/reviewShopping/人物手办/手办5.png' },
    ],
  },
  {
    id: 39,
    name: '人物手办系列-刺客',
    price: 599,
    originalPrice: 799,
    image: '/assets/images/reviewShopping/人物手办/手办8.png',
    images: [
      '/assets/images/reviewShopping/人物手办/手办8.png',
      '/assets/images/reviewShopping/人物手办/手办10.png',
    ],
    description: '精美人物手办，刺客造型，敏捷帅气',
    sales: 312,
    stock: 40,
    styles: [
      { id: 1, name: '刺客标准款', price: 599, image: '/assets/images/reviewShopping/人物手办/手办8.png' },
      { id: 2, name: '刺客限定款', price: 699, image: '/assets/images/reviewShopping/人物手办/手办10.png' },
    ],
  },
  {
    id: 40,
    name: '人物手办系列-射手',
    price: 569,
    originalPrice: 769,
    image: '/assets/images/reviewShopping/人物手办/手办11.png',
    images: [
      '/assets/images/reviewShopping/人物手办/手办11.png',
      '/assets/images/reviewShopping/人物手办/手办12.png',
    ],
    description: '精美人物手办，射手造型，精准优雅',
    sales: 267,
    stock: 42,
    styles: [
      { id: 1, name: '射手标准款', price: 569, image: '/assets/images/reviewShopping/人物手办/手办11.png' },
      { id: 2, name: '射手限定款', price: 669, image: '/assets/images/reviewShopping/人物手办/手办12.png' },
    ],
  },
];

// 订单数据（使用 localStorage 存储，模拟数据持久化）
let ordersData: Order[] = [
  {
    id: 1,
    orderNo: 'ORD20250101001',
    status: 'failed',
    statusText: '交易失败',
    products: [
      {
        id: 1,
        name: '少女二次元手办粉色系海贼王',
        price: 499,
        quantity: 1,
        image: '/assets/images/reviewShopping/手办1.png',
        style: { id: 1, name: '少女粉色手办', price: 499, image: '/assets/images/reviewShopping/手办1.png' },
      },
    ],
    totalPrice: 499,
    receiver: {
      name: '张三',
      phone: '13800138000',
      address: '浙江省杭州市西湖区西溪壹号22幢',
    },
    createTime: '2025-01-01 10:30:00',
  },
];

// 从 localStorage 加载订单数据
const loadOrdersFromStorage = (): Order[] => {
  try {
    const stored = localStorage.getItem('reviewShopping_orders');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('加载订单数据失败', error);
  }
  return ordersData;
};

// 保存订单数据到 localStorage
const saveOrdersToStorage = (orders: Order[]) => {
  try {
    localStorage.setItem('reviewShopping_orders', JSON.stringify(orders));
  } catch (error) {
    console.error('保存订单数据失败', error);
  }
};

// 初始化订单数据
ordersData = loadOrdersFromStorage();

// 获取商品列表
export const getProducts = (params?: { page?: number; pageSize?: number; keyword?: string }): Product[] => {
  let filteredProducts = [...productsData];

  if (params?.keyword) {
    filteredProducts = filteredProducts.filter((p) => p.name.includes(params.keyword!));
  }

  if (params?.page && params?.pageSize) {
    const start = (params.page - 1) * params.pageSize;
    const end = start + params.pageSize;
    return filteredProducts.slice(start, end);
  }

  return filteredProducts;
};

// 获取商品详情
export const getProductById = (id: number): Product | null => {
  return productsData.find((p) => p.id === id) || null;
};

// 获取订单列表
export const getOrders = (): Order[] => {
  return [...loadOrdersFromStorage()].reverse();
};

// 获取订单详情
export const getOrderById = (id: number): Order | null => {
  const orders = loadOrdersFromStorage();
  return orders.find((o) => o.id === id) || null;
};

// 创建订单
export const createOrder = (data: {
  products: Array<{ productId: number; styleId: number; quantity: number }>;
  receiver: { name: string; phone: string; address: string };
  paymentMethod: string;
}): Order => {
  const orders = loadOrdersFromStorage();
  const orderNo = `ORD${Date.now()}`;
  let totalPrice = 0;

  const orderItems: OrderProduct[] = data.products.map((item) => {
    const product = productsData.find((p) => p.id === item.productId);
    const style = product?.styles.find((s) => s.id === item.styleId);
    const price = style?.price || product?.price || 0;
    totalPrice += price * item.quantity;

    return {
      id: product?.id || item.productId,
      name: product?.name || '',
      price,
      quantity: item.quantity,
      image: product?.image || '',
      style: style || undefined,
    };
  });

  const newOrder: Order = {
    id: orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1,
    orderNo,
    status: 'pending',
    statusText: '待支付',
    products: orderItems,
    totalPrice,
    receiver: data.receiver,
    paymentMethod: data.paymentMethod,
    createTime: new Date().toLocaleString('zh-CN'),
  };

  orders.push(newOrder);
  saveOrdersToStorage(orders);

  return newOrder;
};

// 支付订单
export const payOrder = (id: number, paymentMethod: string): Order | null => {
  const orders = loadOrdersFromStorage();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return null;
  }

  order.status = 'paid';
  order.statusText = '已支付';
  order.paymentMethod = paymentMethod;
  order.payTime = new Date().toLocaleString('zh-CN');

  saveOrdersToStorage(orders);
  return order;
};

// 收货地址管理
// 从 localStorage 加载地址数据
const loadAddressesFromStorage = (): Address[] => {
  try {
    const stored = localStorage.getItem('reviewShopping_addresses');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('加载地址数据失败', error);
  }
  return [];
};

// 保存地址数据到 localStorage
const saveAddressesToStorage = (addresses: Address[]) => {
  try {
    localStorage.setItem('reviewShopping_addresses', JSON.stringify(addresses));
  } catch (error) {
    console.error('保存地址数据失败', error);
  }
};

// 获取地址列表
export const getAddresses = (): Address[] => {
  return loadAddressesFromStorage();
};

// 获取默认地址
export const getDefaultAddress = (): Address | null => {
  const addresses = loadAddressesFromStorage();
  return addresses.find((a) => a.isDefault) || addresses[0] || null;
};

// 根据ID获取地址
export const getAddressById = (id: number): Address | null => {
  const addresses = loadAddressesFromStorage();
  return addresses.find((a) => a.id === id) || null;
};

// 添加地址
export const addAddress = (address: Omit<Address, 'id'>): Address => {
  const addresses = loadAddressesFromStorage();
  const newId = addresses.length > 0 ? Math.max(...addresses.map((a) => a.id)) + 1 : 1;
  
  // 如果设置为默认地址，取消其他默认地址
  if (address.isDefault) {
    addresses.forEach((a) => {
      a.isDefault = false;
    });
  }

  const newAddress: Address = {
    id: newId,
    ...address,
  };

  addresses.push(newAddress);
  saveAddressesToStorage(addresses);
  return newAddress;
};

// 更新地址
export const updateAddress = (id: number, address: Partial<Address>): Address | null => {
  const addresses = loadAddressesFromStorage();
  const index = addresses.findIndex((a) => a.id === id);

  if (index === -1) {
    return null;
  }

  // 如果设置为默认地址，取消其他默认地址
  if (address.isDefault) {
    addresses.forEach((a) => {
      if (a.id !== id) {
        a.isDefault = false;
      }
    });
  }

  addresses[index] = { ...addresses[index], ...address };
  saveAddressesToStorage(addresses);
  return addresses[index];
};

// 删除地址
export const deleteAddress = (id: number): boolean => {
  const addresses = loadAddressesFromStorage();
  const index = addresses.findIndex((a) => a.id === id);

  if (index === -1) {
    return false;
  }

  addresses.splice(index, 1);
  saveAddressesToStorage(addresses);
  return true;
};

// 设置默认地址
export const setDefaultAddress = (id: number): boolean => {
  const addresses = loadAddressesFromStorage();
  const address = addresses.find((a) => a.id === id);

  if (!address) {
    return false;
  }

  addresses.forEach((a) => {
    a.isDefault = a.id === id;
  });

  saveAddressesToStorage(addresses);
  return true;
};

// 购物车商品接口
export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  styleId?: number;
  styleName?: string;
  styleImage?: string;
  price: number;
  quantity: number;
  selected: boolean;
}

// 收藏商品接口
export interface FavoriteItem {
  id: number;
  productId: number;
  product: Product;
  addTime: string;
}

// 购物车管理
// 从 localStorage 加载购物车数据
const loadCartFromStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem('reviewShopping_cart');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('加载购物车数据失败', error);
  }
  return [];
};

// 保存购物车数据到 localStorage
const saveCartToStorage = (cart: CartItem[]) => {
  try {
    localStorage.setItem('reviewShopping_cart', JSON.stringify(cart));
  } catch (error) {
    console.error('保存购物车数据失败', error);
  }
};

// 获取购物车列表
export const getCartItems = (): CartItem[] => {
  return loadCartFromStorage();
};

// 获取购物车数量
export const getCartCount = (): number => {
  const cart = loadCartFromStorage();
  return cart.reduce((total, item) => total + item.quantity, 0);
};

// 添加商品到购物车
export const addToCart = (data: {
  productId: number;
  styleId?: number;
  quantity: number;
}): CartItem | null => {
  const cart = loadCartFromStorage();
  const product = productsData.find((p) => p.id === data.productId);

  if (!product) {
    return null;
  }

  const style = data.styleId ? product.styles.find((s) => s.id === data.styleId) : null;
  const price = style?.price || product.price;

  // 检查是否已存在相同的商品和款式
  const existingItem = cart.find(
    (item) => item.productId === data.productId && item.styleId === data.styleId,
  );

  if (existingItem) {
    // 如果已存在，增加数量
    existingItem.quantity += data.quantity;
    saveCartToStorage(cart);
    return existingItem;
  } else {
    // 如果不存在，添加新项
    const newItem: CartItem = {
      id: cart.length > 0 ? Math.max(...cart.map((c) => c.id)) + 1 : 1,
      productId: data.productId,
      productName: product.name,
      productImage: product.image,
      styleId: data.styleId,
      styleName: style?.name,
      styleImage: style?.image,
      price,
      quantity: data.quantity,
      selected: true,
    };
    cart.push(newItem);
    saveCartToStorage(cart);
    return newItem;
  }
};

// 更新购物车商品数量
export const updateCartItemQuantity = (id: number, quantity: number): boolean => {
  const cart = loadCartFromStorage();
  const item = cart.find((c) => c.id === id);

  if (!item) {
    return false;
  }

  if (quantity <= 0) {
    return deleteCartItem(id);
  }

  item.quantity = quantity;
  saveCartToStorage(cart);
  return true;
};

// 删除购物车商品
export const deleteCartItem = (id: number): boolean => {
  const cart = loadCartFromStorage();
  const index = cart.findIndex((c) => c.id === id);

  if (index === -1) {
    return false;
  }

  cart.splice(index, 1);
  saveCartToStorage(cart);
  return true;
};

// 清空购物车
export const clearCart = (): void => {
  saveCartToStorage([]);
};

// 切换购物车商品选中状态
export const toggleCartItemSelected = (id: number): boolean => {
  const cart = loadCartFromStorage();
  const item = cart.find((c) => c.id === id);

  if (!item) {
    return false;
  }

  item.selected = !item.selected;
  saveCartToStorage(cart);
  return true;
};

// 全选/取消全选购物车
export const toggleAllCartItemsSelected = (selected: boolean): void => {
  const cart = loadCartFromStorage();
  cart.forEach((item) => {
    item.selected = selected;
  });
  saveCartToStorage(cart);
};

// 获取购物车选中商品总价
export const getCartSelectedTotal = (): number => {
  const cart = loadCartFromStorage();
  return cart
    .filter((item) => item.selected)
    .reduce((total, item) => total + item.price * item.quantity, 0);
};

// 收藏管理
// 从 localStorage 加载收藏数据
const loadFavoritesFromStorage = (): FavoriteItem[] => {
  try {
    const stored = localStorage.getItem('reviewShopping_favorites');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('加载收藏数据失败', error);
  }
  return [];
};

// 保存收藏数据到 localStorage
const saveFavoritesToStorage = (favorites: FavoriteItem[]) => {
  try {
    localStorage.setItem('reviewShopping_favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('保存收藏数据失败', error);
  }
};

// 获取收藏列表
export const getFavorites = (): FavoriteItem[] => {
  return loadFavoritesFromStorage();
};

// 检查商品是否已收藏
export const isProductFavorited = (productId: number): boolean => {
  const favorites = loadFavoritesFromStorage();
  return favorites.some((f) => f.productId === productId);
};

// 添加收藏
export const addToFavorites = (productId: number): FavoriteItem | null => {
  const favorites = loadFavoritesFromStorage();
  const product = productsData.find((p) => p.id === productId);

  if (!product) {
    return null;
  }

  // 检查是否已收藏
  if (favorites.some((f) => f.productId === productId)) {
    return null; // 已收藏，返回 null
  }

  const newFavorite: FavoriteItem = {
    id: favorites.length > 0 ? Math.max(...favorites.map((f) => f.id)) + 1 : 1,
    productId,
    product,
    addTime: new Date().toLocaleString('zh-CN'),
  };

  favorites.push(newFavorite);
  saveFavoritesToStorage(favorites);
  return newFavorite;
};

// 取消收藏
export const removeFromFavorites = (productId: number): boolean => {
  const favorites = loadFavoritesFromStorage();
  const index = favorites.findIndex((f) => f.productId === productId);

  if (index === -1) {
    return false;
  }

  favorites.splice(index, 1);
  saveFavoritesToStorage(favorites);
  return true;
};

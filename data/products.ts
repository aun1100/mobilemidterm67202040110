import { Product } from '@/types/order';

export const PRODUCTS: Product[] = [
  {
    id: 'butter-cake',
    name: 'เค้กเนยสดปีใหม่',
    description: 'หอมเนยแท้ เนื้อนุ่มละมุน ขนาด 1 ปอนด์',
    price: 250,
    unit: 'กล่อง',
    emoji: '🎂',
  },
  {
    id: 'butter-cookie',
    name: 'คุกกี้เนยสดกล่องของขวัญ',
    description: 'กรอบหอม หวานกำลังดี บรรจุกล่องเทศกาล',
    price: 180,
    unit: 'กล่อง',
    emoji: '🍪',
  },
  {
    id: 'fruit-cake',
    name: 'ฟรุตเค้กพรีเมียม',
    description: 'ผลไม้แห้งหมักสูตรพิเศษ ของฝากยอดนิยม',
    price: 320,
    unit: 'กล่อง',
    emoji: '🍰',
  },
  {
    id: 'brownie-box',
    name: 'บราวนี่ดาร์กช็อกโกแลต',
    description: 'ช็อกโกแลตเข้มข้น 6 ชิ้น/กล่อง',
    price: 150,
    unit: 'กล่อง',
    emoji: '🍫',
  },
];
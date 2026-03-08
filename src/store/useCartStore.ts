import { create } from 'zustand';

// Định nghĩa kiểu dữ liệu để code chuẩn xác và có gợi ý
interface CartItem {
  id: string;
  name: string;
  price: string;
  image: any;
  quantity: number;
  size: string;
  cartId: string;
}

interface CartStore {
  cart: CartItem[];
  addItem: (newItem: CartItem) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  removeFromCart: (cartId: string) => void;
  getTotalPrice: () => string;
  clearCart: () => void;
}

// Store cơ bản không sử dụng middleware persist
export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],

  // Thêm bánh vào giỏ từ Home hoặc Menu
  addItem: (newItem) => {
    const { cart } = get();
    const existingItem = cart.find((item) => item.cartId === newItem.cartId);

    if (existingItem) {
      set({
        cart: cart.map((item) =>
          item.cartId === newItem.cartId
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        ),
      });
    } else {
      set({ cart: [newItem, ...cart] });
    }
  },

  // Tăng giảm số lượng bánh
  updateQuantity: (cartId, delta) => {
    set({
      cart: get().cart.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      ),
    });
  },

  // Xóa bánh khỏi danh sách
  removeFromCart: (cartId) =>
    set({ cart: get().cart.filter((item) => item.cartId !== cartId) }),

  // Xóa sạch giỏ hàng
  clearCart: () => set({ cart: [] }),

  // Tính tổng tiền đơn hàng
  getTotalPrice: () => {
    const total = get().cart.reduce((sum, item) => {
      const priceValue = parseInt(item.price.replace(/\D/g, '')) || 0;
      return sum + priceValue * item.quantity;
    }, 0);
    return total.toLocaleString('vi-VN') + 'đ';
  },
}));
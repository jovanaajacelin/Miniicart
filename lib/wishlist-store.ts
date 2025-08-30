import { create } from "zustand"
import { Product } from "@/lib/products"

type WishlistStore = {
  wishlist: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  clearWishlist: () => void
  isInWishlist: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  wishlist: [],

  addToWishlist: (product) => {
    const currentWishlist = get().wishlist
    const isAlreadyInWishlist = currentWishlist.some((p) => p.id === product.id)
    if (!isAlreadyInWishlist) {
      set({ wishlist: [...currentWishlist, product] })
    }
  },

  removeFromWishlist: (productId) => {
    set((state) => ({
      wishlist: state.wishlist.filter((item) => item.id !== productId),
    }))
  },

  clearWishlist: () => {
    set({ wishlist: [] })
  },

  isInWishlist: (productId) => {
    return get().wishlist.some((item) => item.id === productId)
  },
}))

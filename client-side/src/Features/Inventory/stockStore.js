import { create } from 'zustand'
import { products } from './mockData'

export const useStockStore = create((set) => ({
  items: products,
  addItem: (item) =>
    set((s) => ({ items: [{ id: Date.now(), ...item }, ...s.items] })),
}))
import { create } from "zustand";
export const initData = [
    {
        "id": 1,
        "name": "car",
        "quantity": 3
    },
    {
        "id": 2,
        "name": "bus",
        "quantity": 1
    },
    {
        "id": 3,
        "name": "motorcycle",
        "quantity": 10
    }
]


interface Product {
    id: number;
    name: string,
    quantity: number
}

interface state {
    products: Product[],
    add: (product: Product) => void,
    delete: (id: number) => void,
    update: (product: Product) => void
    list: () => Product[]
}

export const useStore = create<state>((set, get) => ({
    products: [],
    add: (product) => set((state) => ({
        products: [...state.products, product]
    })),
    delete: (id) => set((state) => ({
        products: state.products.filter(item => item.id !== id)
    })),
    update: (product) => set((state) => ({
        products: state.products.map(item => item.id === product.id ? { ...item, ...product } : item)
    })),
    list: () => get().products
}))
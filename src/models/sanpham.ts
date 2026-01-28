import { useEffect, useState } from 'react';

export interface Product {
	id: number;
	name: string;
	category: string;
	price: number;
	quantity: number;
}

export type ProductStatus = 'Còn hàng' | 'Sắp hết' | 'Hết hàng';

const STORAGE_KEY = 'products';

const initialProducts: Product[] = [
	{ id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
	{ id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
	{ id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
	{ id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
	{ id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
	{ id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
	{ id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
	{ id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

export const getProductStatus = (quantity: number): ProductStatus => {
	if (quantity === 0) return 'Hết hàng';
	if (quantity <= 10) return 'Sắp hết';
	return 'Còn hàng';
};

export interface UseSanPhamModel {
	products: Product[];
	setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
	addProduct: (newProduct: Omit<Product, 'id'>) => void;
	updateProduct: (id: number, data: Omit<Product, 'id'>) => void;
	deleteProduct: (id: number) => void;
	updateStockByItems: (items: { productId: number; quantity: number }[], factor: 1 | -1) => void;
}

const loadInitialProducts = (): Product[] => {
	if (typeof localStorage === 'undefined') return initialProducts;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
			return initialProducts;
		}
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return initialProducts;
		return parsed;
	} catch {
		return initialProducts;
	}
};

const persistProducts = (products: Product[]) => {
	if (typeof localStorage === 'undefined') return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
	} catch {
		// ignore
	}
};

export default function useSanPhamModel(): UseSanPhamModel {
	const [products, setProducts] = useState<Product[]>(() => loadInitialProducts());

	useEffect(() => {
		persistProducts(products);
	}, [products]);

	const addProduct = (newProduct: Omit<Product, 'id'>) => {
		setProducts((prev) => {
			const maxId = prev.length > 0 ? Math.max(...prev.map((p) => p.id)) : 0;
			const product: Product = {
				...newProduct,
				id: maxId + 1,
			};
			return [...prev, product];
		});
	};

	const updateProduct = (id: number, data: Omit<Product, 'id'>) => {
		setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
	};

	const deleteProduct = (id: number) => {
		setProducts((prev) => prev.filter((product) => product.id !== id));
	};

	const updateStockByItems = (items: { productId: number; quantity: number }[], factor: 1 | -1) => {
		if (!items.length) return;
		setProducts((prev) =>
			prev.map((p) => {
				const found = items.find((i) => i.productId === p.id);
				if (!found) return p;
				const nextQuantity = p.quantity + factor * found.quantity;
				return { ...p, quantity: nextQuantity < 0 ? 0 : nextQuantity };
			}),
		);
	};

	return {
		products,
		setProducts,
		addProduct,
		updateProduct,
		deleteProduct,
		updateStockByItems,
	};
}


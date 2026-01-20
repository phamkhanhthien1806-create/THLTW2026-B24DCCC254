import { useState } from 'react';

export interface Product {
	id: number;
	name: string;
	price: number;
	quantity: number;
}

const initialProducts: Product[] = [
	{ id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
	{ id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
	{ id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
	{ id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
	{ id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

export const useSanPhamModel = () => {
	const [products, setProducts] = useState<Product[]>(initialProducts);
	const [searchText, setSearchText] = useState('');

	const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchText.toLowerCase()));

	const addProduct = (newProduct: Omit<Product, 'id'>) => {
		const maxId = products.length > 0 ? Math.max(...products.map((p) => p.id)) : 0;
		const product: Product = {
			...newProduct,
			id: maxId + 1,
		};
		setProducts([...products, product]);
	};

	const deleteProduct = (id: number) => {
		setProducts(products.filter((product) => product.id !== id));
	};

	return {
		products: filteredProducts,
		allProducts: products,
		searchText,
		setSearchText,
		addProduct,
		deleteProduct,
	};
};

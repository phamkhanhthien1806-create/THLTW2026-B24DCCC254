import { useEffect, useState } from 'react';

export type OrderStatus = 'Chờ xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';

export interface OrderItem {
	productId: number;
	productName: string;
	quantity: number;
	price: number;
}

export interface Order {
	id: string;
	customerName: string;
	phone: string;
	address: string;
	products: OrderItem[];
	totalAmount: number;
	status: OrderStatus;
	createdAt: string;
}

const STORAGE_KEY = 'orders';

const initialOrders: Order[] = [
	{
		id: 'DH001',
		customerName: 'Nguyễn Văn A',
		phone: '0912345678',
		address: '123 Nguyễn Huệ, Q1, TP.HCM',
		products: [
			{ productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 },
		],
		totalAmount: 25000000,
		status: 'Chờ xử lý',
		createdAt: '2024-01-15',
	},
];

const loadInitialOrders = (): Order[] => {
	if (typeof localStorage === 'undefined') return initialOrders;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrders));
			return initialOrders;
		}
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return initialOrders;
		return parsed;
	} catch {
		return initialOrders;
	}
};

const persistOrders = (orders: Order[]) => {
	if (typeof localStorage === 'undefined') return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
	} catch {
		// ignore
	}
};

export default function useDonHangModel() {
	const [orders, setOrders] = useState<Order[]>(() => loadInitialOrders());

	useEffect(() => {
		persistOrders(orders);
	}, [orders]);

	const addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
		setOrders((prev) => {
			const nextIndex = prev.length + 1;
			const id = `DH${String(nextIndex).padStart(3, '0')}`;
			const createdAt = new Date().toISOString().slice(0, 10);
			const newOrder: Order = {
				...order,
				id,
				createdAt,
				status: 'Chờ xử lý',
			};
			return [newOrder, ...prev];
		});
	};

	const updateOrderStatus = (id: string, status: OrderStatus) => {
		setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
	};

	return {
		orders,
		setOrders,
		addOrder,
		updateOrderStatus,
	};
}



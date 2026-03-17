import { useState, useEffect } from 'react';

export interface Service {
	id: number;
	tenDV: string;
	gia: number;
	thoiGianDV: string;
}

export default function useServiceModel() {
	const [services, setServices] = useState<Service[]>([]);

	useEffect(() => {
		const data = localStorage.getItem('services');
		if (data) setServices(JSON.parse(data));
	}, []);

	useEffect(() => {
		localStorage.setItem('services', JSON.stringify(services));
	}, [services]);

	const addService = (data: Omit<Service, 'id'>) => {
		setServices([...services, { ...data, id: services.length + 1 }]);
	};

	return {
		services,
		addService,
	};
}

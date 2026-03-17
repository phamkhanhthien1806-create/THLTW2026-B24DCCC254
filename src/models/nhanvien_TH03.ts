import { useState, useEffect } from 'react';

export interface Staff {
	id: number;
	tenNV: string;
	luotKhach: number;
	thoiGianNV: string;
}

export default function useStaffModel() {
	const [staffs, setStaffs] = useState<Staff[]>([]);

	useEffect(() => {
		const data = localStorage.getItem('staffs');
		if (data) setStaffs(JSON.parse(data));
	}, []);

	useEffect(() => {
		localStorage.setItem('staffs', JSON.stringify(staffs));
	}, [staffs]);

	const addStaff = (data: Omit<Staff, 'id'>) => {
		setStaffs([...staffs, { ...data, id: staffs.length + 1 }]);
	};

	const deleteStaff = (id: number) => {
		setStaffs(staffs.filter((s) => s.id !== id));
	};

	const updateStaff = (data: Staff) => {
		setStaffs(staffs.map((s) => (s.id === data.id ? data : s)));
	};

	return {
		staffs,
		addStaff,
		deleteStaff,
		updateStaff,
	};
}

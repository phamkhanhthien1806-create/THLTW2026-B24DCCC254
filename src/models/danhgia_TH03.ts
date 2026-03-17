import { useState, useEffect } from 'react';

export interface DanhGia {
	id: number;
	maNV: number;
	maLichHen: number;
	soSao: number;
	nhanXet: string;
	phanHoi?: string;
}

export default function useDanhGiaModel() {
	const [danhSachDanhGia, setDanhSachDanhGia] = useState<DanhGia[]>([]);

	useEffect(() => {
		const data = localStorage.getItem('danhGia');
		if (data) setDanhSachDanhGia(JSON.parse(data));
	}, []);
	useEffect(() => {
		localStorage.setItem('danhGia', JSON.stringify(danhSachDanhGia));
	}, [danhSachDanhGia]);
	const themDanhGia = (data: Omit<DanhGia, 'id' | 'phanHoi'>) => {
		setDanhSachDanhGia([
			...danhSachDanhGia,
			{
				...data,
				id: danhSachDanhGia.length + 1,
			},
		]);
	};
	const phanHoiDanhGia = (id: number, phanHoi: string) => {
		setDanhSachDanhGia(danhSachDanhGia.map((dg) => (dg.id === id ? { ...dg, phanHoi } : dg)));
	};
	const tinhTrungBinhTheoNV = (maNV: number) => {
		const ds = danhSachDanhGia.filter((dg) => dg.maNV === maNV);
		if (ds.length === 0) return 0;
		const avg = ds.reduce((tong, dg) => tong + dg.soSao, 0) / ds.length;
		return avg.toFixed(1);
	};
	return {
		danhSachDanhGia,
		themDanhGia,
		phanHoiDanhGia,
		tinhTrungBinhTheoNV,
	};
}

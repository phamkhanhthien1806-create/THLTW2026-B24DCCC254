import { useState, useEffect } from 'react';

export interface LichHen {
	id: number;
	maNV: number;
	ngayGioHen: string;
	trangThai: 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';
}

export default function useAppointmentModel() {
	const [lichHen, setLichHen] = useState<LichHen[]>([]);

	useEffect(() => {
		const data = localStorage.getItem('lichHen');
		if (!data) return;
		try {
			const parsed = JSON.parse(data) as unknown;
			if (Array.isArray(parsed)) setLichHen(parsed as LichHen[]);
		} catch {
			// ignore corrupted storage
		}
	}, []);

	useEffect(() => {
		localStorage.setItem('lichHen', JSON.stringify(lichHen));
	}, [lichHen]);

	const isTrungLich = (data: Pick<LichHen, 'maNV' | 'ngayGioHen'>) => {
		return lichHen.some((a) => a.maNV === data.maNV && a.ngayGioHen === data.ngayGioHen && a.trangThai !== 'Hủy');
	};

	const addLichHen = (data: Omit<LichHen, 'id' | 'trangThai'>) => {
		if (isTrungLich(data)) return { ok: false as const, reason: 'TRUNG_LICH' as const };

		const nextId = lichHen.length ? Math.max(...lichHen.map((x) => x.id)) + 1 : 1;
		setLichHen([...lichHen, { ...data, id: nextId, trangThai: 'Chờ duyệt' }]);
		return { ok: true as const };
	};

	const capNhatTrangThai = (id: number, trangThai: LichHen['trangThai']) => {
		setLichHen(lichHen.map((a) => (a.id === id ? { ...a, trangThai } : a)));
	};

	return {
		lichHen,
		isTrungLich,
		addLichHen,
		capNhatTrangThai,
	};
}

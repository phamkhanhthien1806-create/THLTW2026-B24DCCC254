import { useState, useEffect } from 'react';
import { Button, message } from 'antd';
import DanhSachKhoaHoc, { KhoaHoc } from './DanhSachKhoaHoc';
import FormKhoaHoc from './FormKhoaHoc';

const QuanLyKhoaHocOnline = () => {
	const [duLieu, setDuLieu] = useState<KhoaHoc[]>([]);
	const [moForm, setMoForm] = useState(false);
	const [dangSua, setDangSua] = useState<KhoaHoc | null>(null);
	useEffect(() => {
		const luu = localStorage.getItem('khoaHoc');
		if (luu) setDuLieu(JSON.parse(luu));
	}, []);
	useEffect(() => {
		localStorage.setItem('khoaHoc', JSON.stringify(duLieu));
	}, [duLieu]);
	const xuLyLuu = (khoaHoc: KhoaHoc) => {
		if (dangSua) {
			setDuLieu(duLieu.map((k) => (k.id === khoaHoc.id ? khoaHoc : k)));
		} else {
			setDuLieu([...duLieu, khoaHoc]);
		}
	};
	const xuLyXoa = (khoaHoc: KhoaHoc) => {
		if (khoaHoc.soHocVien > 0) {
			message.error('Không thể xóa khi có học viên');
			return;
		}
		setDuLieu(duLieu.filter((k) => k.id !== khoaHoc.id));
	};
	return (
		<div style={{ padding: 20 }}>
			<h2>Quản lý khóa học</h2>
			<Button type='primary' onClick={() => setMoForm(true)}>
				Thêm
			</Button>
			<DanhSachKhoaHoc
				duLieu={duLieu}
				suaKhoaHoc={(k) => {
					setDangSua(k);
					setMoForm(true);
				}}
				xoaKhoaHoc={xuLyXoa}
			/>
			<FormKhoaHoc
				mo={moForm}
				dong={() => {
					setMoForm(false);
					setDangSua(null);
				}}
				luu={xuLyLuu}
				dangSua={dangSua}
				duLieu={duLieu}
			/>
		</div>
	);
};
export default QuanLyKhoaHocOnline;

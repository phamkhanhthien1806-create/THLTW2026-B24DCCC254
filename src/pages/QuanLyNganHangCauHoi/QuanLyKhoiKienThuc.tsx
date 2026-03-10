import { useState, useEffect } from 'react';
import { Card, Button, Input, Table } from 'antd';

interface KhoiKienThuc {
	id: number;
	ten: String;
}

const QuanLyKhoiKienThuc = () => {
	const [danhSachKhoi, setDanhSachKhoi] = useState<KhoiKienThuc[]>([]);
	const [tenKhoi, setTenKhoi] = useState('');

	useEffect(() => {
		const data = localStorage.getItem('KhoiKienThuc');
		if (data) {
			setDanhSachKhoi(JSON.parse(data));
		}
	}, []);

	useEffect(() => {
		localStorage.setItem('KhoiKienThuc', JSON.stringify(danhSachKhoi));
	}, [danhSachKhoi]);

	const themKhoi = () => {
		if (!tenKhoi) return;

		const khoiMoi = {
			id: danhSachKhoi.length + 1,
			ten: tenKhoi,
		};

		setDanhSachKhoi([...danhSachKhoi, khoiMoi]);
		setTenKhoi('');
	};

	const cot = [
		{ title: 'STT', dataIndex: 'id' },
		{ title: 'Tên khối kiến thức', dataIndex: 'ten' },
	];

	return (
		<Card title='Danh mục khối kiến thức'>
			<Input
				placeholder='Nhập tên khối kiến thức'
				value={tenKhoi}
				onChange={(e) => setTenKhoi(e.target.value)}
				style={{ marginBottom: 10 }}
			/>

			<Button type='primary' onClick={themKhoi} style={{ marginBottom: 20 }}>
				Thêm
			</Button>

			<Table dataSource={danhSachKhoi} columns={cot} rowKey='id' pagination={false} />
		</Card>
	);
};

export default QuanLyKhoiKienThuc;

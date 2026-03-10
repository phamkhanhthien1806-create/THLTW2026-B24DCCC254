import { useState, useEffect } from 'react';
import { Card, Button, Input, InputNumber, Table } from 'antd';

interface MonHoc {
	id: number;
	ma: String;
	ten: String;
	tinChi: number;
}

const QuanLyMonHoc = () => {
	const [danhSachMon, setDanhSachMon] = useState<MonHoc[]>([]);
	const [maMon, setMaMon] = useState('');
	const [tenMon, setTenMon] = useState('');
	const [tinChi, setTinChi] = useState<number | null>(null);

	useEffect(() => {
		const data = localStorage.getItem('monHoc');
		if (data) {
			setDanhSachMon(JSON.parse(data));
		}
	}, []);

	useEffect(() => {
		localStorage.setItem('monHoc', JSON.stringify(danhSachMon));
	}, [danhSachMon]);

	const themMon = () => {
		if (!maMon || !tenMon || !tinChi) return;

		const monMoi = {
			id: danhSachMon.length + 1,
			ma: maMon,
			ten: tenMon,
			tinChi: tinChi,
		};

		setDanhSachMon([...danhSachMon, monMoi]);

		setMaMon('');
		setTenMon('');
		setTinChi(null);
	};

	const columns = [
		{ title: 'STT', dataIndex: 'id' },
		{ title: 'Mã môn', dataIndex: 'ma' },
		{ title: 'Tên môn', dataIndex: 'ten' },
		{ title: 'Số tín chỉ', dataIndex: 'tinChi' },
	];

	return (
		<Card title='Danh mục môn học' style={{ marginBottom: 30 }}>
			<Input
				placeholder='Mã môn'
				value={maMon}
				onChange={(e) => setMaMon(e.target.value)}
				style={{ marginBottom: 10 }}
			/>

			<Input
				placeholder='Tên môn'
				value={tenMon}
				onChange={(e) => setTenMon(e.target.value)}
				style={{ marginBottom: 10 }}
			/>

			<InputNumber
				placeholder='Số tín chỉ'
				value={tinChi}
				onChange={(value) => setTinChi(value)}
				style={{ width: '100%', marginBottom: 10 }}
			/>

			<Button type='primary' onClick={themMon} style={{ marginBottom: 20 }}>
				Thêm môn
			</Button>

			<Table dataSource={danhSachMon} columns={columns} rowKey='id' pagination={false} />
		</Card>
	);
};

export default QuanLyMonHoc;

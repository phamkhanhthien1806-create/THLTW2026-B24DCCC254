import { useState, useEffect } from 'react';
import { Card, Button, Input, Table, Select } from 'antd';

const { Option } = Select;

interface CauHoi {
	id: number;
	ma: string;
	monHoc: string;
	noiDung: string;
	mucDo: string;
	khoiKienThuc: string;
}

const QuanLyCauHoi = () => {
	const [danhSachCauHoi, setDanhSachCauHoi] = useState<CauHoi[]>([]);
	const [ma, setMa] = useState('');
	const [monHoc, setMonHoc] = useState('');
	const [noiDung, setNoiDung] = useState('');
	const [mucDo, setMucDo] = useState('');
	const [khoiKienThuc, setKhoiKienThuc] = useState('');

	const [timMon, setTimMon] = useState('');
	const [timMucDo, setTimMucDo] = useState('');
	const [timKhoi, setTimKhoi] = useState('');

	useEffect(() => {
		const data = localStorage.getItem('cauHoi');
		if (data) setDanhSachCauHoi(JSON.parse(data));
	}, []);

	useEffect(() => {
		localStorage.setItem('cauHoi', JSON.stringify(danhSachCauHoi));
	}, [danhSachCauHoi]);

	const themCauHoi = () => {
		if (!ma || !monHoc || !noiDung || !mucDo || !khoiKienThuc) return;

		const cauHoiMoi: CauHoi = {
			id: danhSachCauHoi.length + 1,
			ma,
			monHoc,
			noiDung,
			mucDo,
			khoiKienThuc,
		};

		setDanhSachCauHoi([...danhSachCauHoi, cauHoiMoi]);

		setMa('');
		setMonHoc('');
		setNoiDung('');
		setMucDo('');
		setKhoiKienThuc('');
	};

	const dsLoc = danhSachCauHoi.filter(
		(c) =>
			(!timMon || c.monHoc === timMon) &&
			(!timMucDo || c.mucDo === timMucDo) &&
			(!timKhoi || c.khoiKienThuc === timKhoi),
	);

	const columns = [
		{ title: 'STT', dataIndex: 'id' },
		{ title: 'Mã câu hỏi', dataIndex: 'ma' },
		{ title: 'Môn học', dataIndex: 'monHoc' },
		{ title: 'Nội dung', dataIndex: 'noiDung' },
		{ title: 'Mức độ', dataIndex: 'mucDo' },
		{ title: 'Khối kiến thức', dataIndex: 'khoiKienThuc' },
	];

	return (
		<Card title='Quản lý câu hỏi'>
			<Input placeholder='Mã câu hỏi' value={ma} onChange={(e) => setMa(e.target.value)} />
			<Input placeholder='Môn học' value={monHoc} onChange={(e) => setMonHoc(e.target.value)} />
			<Input placeholder='Nội dung câu hỏi' value={noiDung} onChange={(e) => setNoiDung(e.target.value)} />

			<Select placeholder='Mức độ khó' style={{ width: '100%', marginTop: 10 }} onChange={setMucDo}>
				<Option value='Dễ'>Dễ</Option>
				<Option value='Trung bình'>Trung bình</Option>
				<Option value='Khó'>Khó</Option>
				<Option value='Rất khó'>Rất khó</Option>
			</Select>

			<Input
				placeholder='Khối kiến thức'
				value={khoiKienThuc}
				onChange={(e) => setKhoiKienThuc(e.target.value)}
				style={{ marginTop: 10 }}
			/>

			<Button type='primary' onClick={themCauHoi} style={{ marginTop: 10 }}>
				Thêm câu hỏi
			</Button>

			<h3 style={{ marginTop: 20 }}>Tìm kiếm</h3>

			<Input placeholder='Tìm theo môn học' onChange={(e) => setTimMon(e.target.value)} />
			<Input
				placeholder='Tìm theo khối kiến thức'
				onChange={(e) => setTimKhoi(e.target.value)}
				style={{ marginTop: 10 }}
			/>

			<Select placeholder='Tìm theo mức độ' style={{ width: '100%', marginTop: 10 }} onChange={setTimMucDo}>
				<Option value=''>Tất cả</Option>
				<Option value='Dễ'>Dễ</Option>
				<Option value='Trung bình'>Trung bình</Option>
				<Option value='Khó'>Khó</Option>
				<Option value='Rất khó'>Rất khó</Option>
			</Select>

			<Table dataSource={dsLoc} columns={columns} rowKey='id' pagination={false} style={{ marginTop: 20 }} />
		</Card>
	);
};
export default QuanLyCauHoi;

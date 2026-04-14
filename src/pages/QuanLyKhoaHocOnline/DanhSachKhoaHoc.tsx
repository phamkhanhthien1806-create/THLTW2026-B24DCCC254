import { useState } from 'react';
import { Table, Input, Select, Button, Popconfirm } from 'antd';

const { Option } = Select;
export interface KhoaHoc {
	id: number;
	ten: string;
	giangVien: string;
	soHocVien: number;
	trangThai: string;
	moTa: string;
}
interface Props {
	duLieu: KhoaHoc[];
	suaKhoaHoc: (khoaHoc: KhoaHoc) => void;
	xoaKhoaHoc: (khoaHoc: KhoaHoc) => void;
}
const DanhSachKhoaHoc = ({ duLieu, suaKhoaHoc, xoaKhoaHoc }: Props) => {
	const [timKiem, setTimKiem] = useState('');
	const [locGiangVien, setLocGiangVien] = useState('');
	const [locTrangThai, setLocTrangThai] = useState('');
	const [sapXep, setSapXep] = useState('');
	let ketQua = duLieu.filter((k) => k.ten.toLowerCase().includes(timKiem.toLowerCase()));
	if (locGiangVien) {
		ketQua = ketQua.filter((k) => k.giangVien === locGiangVien);
	}
	if (locTrangThai) {
		ketQua = ketQua.filter((k) => k.trangThai === locTrangThai);
	}
	if (sapXep === 'asc') {
		ketQua.sort((a, b) => a.soHocVien - b.soHocVien);
	} else if (sapXep === 'desc') {
		ketQua.sort((a, b) => b.soHocVien - a.soHocVien);
	}
	const cot = [
		{ title: 'ID', dataIndex: 'id' },
		{ title: 'Tên khóa học', dataIndex: 'ten' },
		{ title: 'Giảng viên', dataIndex: 'giangVien' },
		{ title: 'Số học viên', dataIndex: 'soHocVien' },
		{ title: 'Trạng thái', dataIndex: 'trangThai' },
		{
			title: 'Hành động',
			render: (_: any, banGhi: KhoaHoc) => (
				<>
					<Button onClick={() => suaKhoaHoc(banGhi)}>Sửa</Button>
					<Popconfirm title='Xác nhận xóa?' onConfirm={() => xoaKhoaHoc(banGhi)}>
						<Button danger>Xóa</Button>
					</Popconfirm>
				</>
			),
		},
	];
	return (
		<div>
			<Input placeholder='Tìm kiếm khóa học' onChange={(e) => setTimKiem(e.target.value)} />
			<Select placeholder='Giảng viên' onChange={setLocGiangVien} style={{ width: 150 }} allowClear>
				<Option value='GV1'>GV1</Option>
				<Option value='GV2'>GV2</Option>
			</Select>
			<Select placeholder='Trạng thái' onChange={setLocTrangThai} style={{ width: 150 }} allowClear>
				<Option value='Đang mở'>Đang mở</Option>
				<Option value='Đã kết thúc'>Đã kết thúc</Option>
				<Option value='Tạm dừng'>Tạm dừng</Option>
			</Select>
			<Select placeholder='Sắp xếp' onChange={setSapXep} style={{ width: 150 }}>
				<Option value='asc'>Tăng dần</Option>
				<Option value='desc'>Giảm dần</Option>
			</Select>
			<Table rowKey='id' columns={cot} dataSource={ketQua} />
		</div>
	);
};
export default DanhSachKhoaHoc;

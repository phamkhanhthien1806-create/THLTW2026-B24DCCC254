import { useState } from 'react';
import { Table, Button, Input, InputNumber, Select, Space } from 'antd';
import { useModel } from 'umi';
import type { DanhGia } from '@/models/danhgia_TH03';

const DanhGiaComponent = () => {
	const { staffs } = useModel('nhanvien_TH03');
	const { lichHen } = useModel('lichhen_TH03');
	const { danhSachDanhGia, themDanhGia, phanHoiDanhGia, tinhTrungBinhTheoNV } = useModel('danhgia_TH03');

	const [maLichHen, setMaLichHen] = useState<number>();
	const [soSao, setSoSao] = useState(5);
	const [nhanXet, setNhanXet] = useState('');
	const [phanHoi, setPhanHoi] = useState('');
	const handleThem = () => {
		if (!maLichHen) return;

		const lh = lichHen.find((l) => l.id === maLichHen);

		if (lh?.trangThai !== 'Hoàn thành') {
			alert('Chỉ đánh giá khi lịch đã hoàn thành!');
			return;
		}

		themDanhGia({
			maNV: lh.maNV,
			maLichHen,
			soSao,
			nhanXet,
		});

		setNhanXet('');
	};

	const cot = [
		{
			title: 'Nhân viên',
			render: (_: any, r: DanhGia) => {
				const nv = staffs.find((s) => s.id === r.maNV);
				return nv?.tenNV;
			},
		},
		{ title: 'Số sao', dataIndex: 'soSao' },
		{ title: 'Nhận xét', dataIndex: 'nhanXet' },
		{
			title: 'Phản hồi',
			render: (_: any, r: DanhGia) => (
				<>
					<Input placeholder='Phản hồi...' onChange={(e) => setPhanHoi(e.target.value)} style={{ width: 150 }} />
					<Button onClick={() => phanHoiDanhGia(r.id, phanHoi)}>Gửi</Button>
					<div>{r.phanHoi}</div>
				</>
			),
		},
	];

	return (
		<div>
			<Space style={{ marginBottom: 20 }}>
				<Select
					placeholder='Chọn lịch đã hoàn thành'
					style={{ width: 200 }}
					onChange={(v) => setMaLichHen(v)}
					options={lichHen.map((l) => ({
						label: `${l.ngayGioHen}`,
						value: l.id,
					}))}
				/>

				<InputNumber min={1} max={5} value={soSao} onChange={(v) => setSoSao(v || 5)} />

				<Input placeholder='Nhận xét' value={nhanXet} onChange={(e) => setNhanXet(e.target.value)} />

				<Button type='primary' onClick={handleThem}>
					Đánh giá
				</Button>
			</Space>

			<Table dataSource={danhSachDanhGia} columns={cot} rowKey='id' />

			<h3>Đánh giá trung bình</h3>
			{staffs.map((s) => (
				<div key={s.id}>
					{s.tenNV}: {tinhTrungBinhTheoNV(s.id)}
				</div>
			))}
		</div>
	);
};

export default DanhGiaComponent;

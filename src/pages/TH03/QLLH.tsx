import { useState } from 'react';
import { Table, Button, Select, Space, DatePicker, message } from 'antd';
import { useModel } from 'umi';
import type { LichHen } from '@/models/lichhen_TH03';
import moment, { Moment } from 'moment';

export default function QL_LichHen() {
	const { staffs } = useModel('nhanvien_TH03');
	const { lichHen, addLichHen, capNhatTrangThai } = useModel('lichhen_TH03');
	const [maNV, setMaNV] = useState<number>();
	const [ngayGioHen, setNgayGioHen] = useState<Moment | null>(null);

	const handleAdd = () => {
		if (!maNV || !ngayGioHen) {
			message.warning('Vui lòng chọn nhân viên và ngày/giờ hẹn.');
			return;
		}

		const ngayGioHenStr = moment(ngayGioHen).format('YYYY-MM-DD HH:mm');
		const res = addLichHen({
			maNV,
			ngayGioHen: ngayGioHenStr,
		});
		if (!res?.ok) {
			message.error('Lịch hẹn bị trùng (nhân viên đã có lịch vào thời điểm này).');
			return;
		}
		setMaNV(undefined);
		setNgayGioHen(null);
		message.success('Đặt lịch hẹn thành công (Chờ duyệt).');
	};

	const columns = [
		{
			title: 'Nhân viên',
			render: (_: any, r: LichHen) => {
				const nv = staffs.find((s) => s.id === r.maNV);
				return nv?.tenNV || '';
			},
		},
		{
			title: 'Ngày giờ',
			dataIndex: 'ngayGioHen',
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
		},
		{
			title: 'Cập nhật',
			render: (_: any, r: LichHen) => (
				<Select
					value={r.trangThai}
					style={{ width: 150 }}
					onChange={(v) => capNhatTrangThai(r.id, v)}
					options={[{ value: 'Chờ duyệt' }, { value: 'Xác nhận' }, { value: 'Hoàn thành' }, { value: 'Hủy' }]}
				/>
			),
		},
	];

	return (
		<div>
			<Space style={{ marginBottom: 20 }}>
				<Select
					placeholder='Chọn nhân viên'
					style={{ width: 200 }}
					value={maNV}
					onChange={(v) => setMaNV(v)}
					options={staffs.map((s) => ({
						label: s.tenNV,
						value: s.id,
					}))}
				/>

				<DatePicker
					placeholder='Chọn ngày/giờ hẹn'
					showTime
					format='YYYY-MM-DD HH:mm'
					value={ngayGioHen}
					onChange={(v) => setNgayGioHen(v)}
				/>

				<Button type='primary' onClick={handleAdd}>
					Đặt lịch
				</Button>
			</Space>

			<Table dataSource={lichHen} columns={columns} rowKey='id' />
		</div>
	);
}

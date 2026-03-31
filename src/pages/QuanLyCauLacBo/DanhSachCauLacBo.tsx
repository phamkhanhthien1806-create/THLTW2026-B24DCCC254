import { useState, useEffect } from 'react';
import { Table, Input, Button, DatePicker, Switch, message, Popconfirm, Space } from 'antd';
import dayjs from 'dayjs';

interface Club {
	id: number;
	ten: string;
	ngayThanhLap: string;
	moTa: string;
	chuNhiem: string;
	hoatDong: boolean;
}

const DanhSachCauLacBo = () => {
	const [data, setData] = useState<Club[]>([]);
	const [form, setForm] = useState<any>({});
	const [editingId, setEditingId] = useState<number | null>(null);
	const [search, setSearch] = useState('');

	useEffect(() => {
		const d = localStorage.getItem('club');
		if (d) setData(JSON.parse(d));
	}, []);
	useEffect(() => {
		localStorage.setItem('club', JSON.stringify(data));
	}, [data]);

	const submit = () => {
		if (!form.ten || !form.ngay) {
			message.error('Nhập đủ thông tin');
			return;
		}

		const newItem = {
			id: editingId || Date.now(),
			ten: form.ten,
			ngayThanhLap: form.ngay.format('YYYY-MM-DD'),
			moTa: form.moTa,
			chuNhiem: form.chuNhiem,
			hoatDong: form.hoatDong ?? true,
		};

		setData(editingId ? data.map((i) => (i.id === editingId ? newItem : i)) : [...data, newItem]);
		setForm({});
		setEditingId(null);
	};

	const edit = (r: Club) => {
		setForm({
			...r,
			ngay: dayjs(r.ngayThanhLap),
		});
		setEditingId(r.id);
	};

	const remove = (id: number) => {
		setData(data.filter((i) => i.id !== id));
	};

	const filtered = data.filter((i) => i.ten.toLowerCase().includes(search.toLowerCase()));

	return (
		<div>
			<h2>Quản lý CLB</h2>

			<div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
				<Input placeholder='Tên' value={form.ten} onChange={(e) => setForm({ ...form, ten: e.target.value })} />
				<DatePicker value={form.ngay} onChange={(v) => setForm({ ...form, ngay: v })} />
				<Input placeholder='Mô tả' value={form.moTa} onChange={(e) => setForm({ ...form, moTa: e.target.value })} />
				<Input
					placeholder='Chủ nhiệm'
					value={form.chuNhiem}
					onChange={(e) => setForm({ ...form, chuNhiem: e.target.value })}
				/>
				<div>
					Hoạt động:
					<Switch checked={form.hoatDong} onChange={(v) => setForm({ ...form, hoatDong: v })} />
				</div>

				<Button type='primary' onClick={submit}>
					{editingId ? 'Cập nhật' : 'Thêm'}
				</Button>

				{editingId && (
					<Button
						onClick={() => {
							setForm({});
							setEditingId(null);
						}}
					>
						Hủy
					</Button>
				)}
			</div>

			<Input
				placeholder='Tìm kiếm'
				style={{ width: 300, margin: '10px 0' }}
				onChange={(e) => setSearch(e.target.value)}
			/>

			<Table
				rowKey='id'
				dataSource={filtered}
				columns={[
					{ title: 'Tên', dataIndex: 'ten' },
					{ title: 'Ngày', dataIndex: 'ngayThanhLap' },
					{ title: 'Chủ nhiệm', dataIndex: 'chuNhiem' },
					{ title: 'Mô tả', dataIndex: 'moTa' },
					{ title: 'Hoạt động', render: (_: any, r: Club) => (r.hoatDong ? 'Có' : 'Không') },
					{
						title: 'Hành động',
						render: (_: any, r: Club) => (
							<Space>
								<Button type='primary' onClick={() => edit(r)}>
									Sửa
								</Button>
								<Popconfirm title='Xóa?' onConfirm={() => remove(r.id)}>
									<Button type='primary'>Xóa</Button>
								</Popconfirm>
							</Space>
						),
					},
				]}
			/>
		</div>
	);
};
export default DanhSachCauLacBo;

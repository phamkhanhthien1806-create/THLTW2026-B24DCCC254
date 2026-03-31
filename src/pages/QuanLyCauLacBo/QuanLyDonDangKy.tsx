import { useState, useEffect } from 'react';
import { Table, Input, Button, Select, message, Popconfirm, Modal, Space } from 'antd';

interface DangKy {
	id: number;
	hoTen: string;
	email: string;
	sdt: string;
	clbId: number;
	trangThai: 'Pending' | 'Approved' | 'Rejected';
	ghiChu?: string;
}

const QuanLyDonDangKy = () => {
	const [data, setData] = useState<DangKy[]>([]);
	const [club, setClub] = useState<any[]>([]);
	const [form, setForm] = useState<any>({});
	const [editingId, setEditingId] = useState<number | null>(null);

	const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);

	const [modalReject, setModalReject] = useState(false);
	const [rejectReason, setRejectReason] = useState('');
	const [currentId, setCurrentId] = useState<number | null>(null);

	useEffect(() => {
		setData(JSON.parse(localStorage.getItem('dangky') || '[]'));
		setClub(JSON.parse(localStorage.getItem('club') || '[]'));
	}, []);

	useEffect(() => {
		localStorage.setItem('dangky', JSON.stringify(data));
	}, [data]);

	const saveHistory = (id: number, action: string, note?: string) => {
		const history = JSON.parse(localStorage.getItem('history') || '[]');
		history.push({
			id: Date.now(),
			dangKyId: id,
			action,
			time: new Date().toLocaleString(),
			note,
		});
		localStorage.setItem('history', JSON.stringify(history));
	};

	const submit = (): void => {
		if (!form.hoTen) {
			message.error('Nhập họ tên');
			return;
		}

		const newItem: DangKy = {
			id: editingId || Date.now(),
			...form,
			trangThai: form.trangThai || 'Pending',
		};

		setData(editingId ? data.map((i) => (i.id === editingId ? newItem : i)) : [...data, newItem]);

		setForm({});
		setEditingId(null);
	};

	const edit = (r: DangKy) => {
		setForm(r);
		setEditingId(r.id);
	};

	const remove = (id: number) => {
		setData(data.filter((i) => i.id !== id));
	};

	const approve = (id: number) => {
		setData(data.map((i) => (i.id === id ? { ...i, trangThai: 'Approved' } : i)));
		saveHistory(id, 'Approved');
	};

	const openReject = (id: number) => {
		setCurrentId(id);
		setModalReject(true);
	};

	const confirmReject = (): void => {
		if (!rejectReason) {
			message.error('Nhập lý do');
			return;
		}

		setData(data.map((i) => (i.id === currentId ? { ...i, trangThai: 'Rejected', ghiChu: rejectReason } : i)));

		saveHistory(currentId!, 'Rejected', rejectReason);

		setModalReject(false);
		setRejectReason('');
	};

	const approveMany = () => {
		if (!selectedRowKeys.length) return;

		setData(data.map((i) => (selectedRowKeys.includes(i.id) ? { ...i, trangThai: 'Approved' } : i)));

		selectedRowKeys.forEach((id) => saveHistory(id, 'Approved'));
	};

	const rejectMany = (): void => {
		if (!selectedRowKeys.length) {
			message.error('Chọn ít nhất 1');
			return;
		}
		if (!rejectReason) {
			message.error('Nhập lý do');
			return;
		}

		setData(
			data.map((i) => (selectedRowKeys.includes(i.id) ? { ...i, trangThai: 'Rejected', ghiChu: rejectReason } : i)),
		);

		selectedRowKeys.forEach((id) => saveHistory(id, 'Rejected', rejectReason));

		setRejectReason('');
	};

	return (
		<div>
			<h2>Đơn đăng ký</h2>

			<Space wrap>
				<Input placeholder='Họ tên' value={form.hoTen} onChange={(e) => setForm({ ...form, hoTen: e.target.value })} />

				<Input placeholder='Email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

				<Input placeholder='SĐT' value={form.sdt} onChange={(e) => setForm({ ...form, sdt: e.target.value })} />

				<Select
					placeholder='CLB'
					value={form.clbId}
					onChange={(v) => setForm({ ...form, clbId: v })}
					options={club.map((c) => ({ value: c.id, label: c.ten }))}
					style={{ width: 200 }}
				/>

				<Button type='primary' onClick={submit}>
					{editingId ? 'Cập nhật' : 'Thêm'}
				</Button>
			</Space>

			<Space style={{ margin: '10px 0' }}>
				<Button onClick={approveMany}>Duyệt ({selectedRowKeys.length})</Button>

				<Input placeholder='Lý do từ chối' value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />

				<Button danger onClick={rejectMany}>
					Từ chối ({selectedRowKeys.length})
				</Button>
			</Space>

			<Table
				rowKey='id'
				dataSource={data}
				rowSelection={{
					selectedRowKeys,
					onChange: (keys) => setSelectedRowKeys(keys as number[]),
				}}
				columns={[
					{ title: 'Họ tên', dataIndex: 'hoTen' },
					{ title: 'Email', dataIndex: 'email' },
					{ title: 'SĐT', dataIndex: 'sdt' },
					{
						title: 'CLB',
						render: (_, r) => club.find((c) => c.id === r.clbId)?.ten,
					},
					{ title: 'Trạng thái', dataIndex: 'trangThai' },
					{ title: 'Ghi chú', dataIndex: 'ghiChu' },
					{
						title: 'Hành động',
						render: (_, r) => (
							<Space>
								<Button type='primary' onClick={() => edit(r)}>
									Sửa
								</Button>
								<Popconfirm title='Xóa?' onConfirm={() => remove(r.id)}>
									<Button type='primary'>Xóa</Button>
								</Popconfirm>
								<Button onClick={() => approve(r.id)}>Duyệt</Button>
								<Button danger onClick={() => openReject(r.id)}>
									Từ chối
								</Button>
							</Space>
						),
					},
				]}
			/>

			<Modal title='Lý do từ chối' visible={modalReject} onOk={confirmReject} onCancel={() => setModalReject(false)}>
				<Input value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
			</Modal>
		</div>
	);
};

export default QuanLyDonDangKy;

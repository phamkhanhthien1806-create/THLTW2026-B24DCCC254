import { useState, useEffect } from 'react';
import { Table, Select, Button, Modal, message, Space } from 'antd';

interface DangKy {
	id: number;
	hoTen: string;
	email: string;
	sdt: string;
	clbId: number;
	trangThai: 'Pending' | 'Approved' | 'Rejected';
}

const QuanLyThanhVien = () => {
	const [data, setData] = useState<DangKy[]>([]);
	const [club, setClub] = useState<any[]>([]);

	const [selectedClub, setSelectedClub] = useState<number | null>(null);
	const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);

	const [modal, setModal] = useState(false);
	const [newClubId, setNewClubId] = useState<number | null>(null);

	useEffect(() => {
		setData(JSON.parse(localStorage.getItem('dangky') || '[]'));
		setClub(JSON.parse(localStorage.getItem('club') || '[]'));
	}, []);

	useEffect(() => {
		localStorage.setItem('dangky', JSON.stringify(data));
	}, [data]);

	const filtered = data.filter((i) => i.trangThai === 'Approved' && (!selectedClub || i.clbId === selectedClub));

	const openModal = () => {
		if (!selectedRowKeys.length) {
			message.error('Chọn ít nhất 1 thành viên');
			return;
		}
		setModal(true);
	};

	const changeClub = () => {
		if (!newClubId) {
			message.error('Chọn CLB');
			return;
		}

		const newData = data.map((i) => (selectedRowKeys.includes(i.id) ? { ...i, clbId: newClubId } : i));

		setData(newData);

		message.success(`Đã chuyển ${selectedRowKeys.length} thành viên`);

		setModal(false);
		setSelectedRowKeys([]);
		setNewClubId(null);
	};

	return (
		<div>
			<h2>Quản lý thành viên</h2>

			<Select
				placeholder='Chọn CLB'
				style={{ width: 200, marginBottom: 10 }}
				onChange={(v) => setSelectedClub(v)}
				allowClear
				options={club.map((c) => ({
					value: c.id,
					label: c.ten,
				}))}
			/>

			<Space style={{ marginBottom: 10 }}>
				<Button onClick={openModal}>Chuyển CLB ({selectedRowKeys.length})</Button>
			</Space>

			<Table
				rowKey='id'
				dataSource={filtered}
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
				]}
			/>

			<Modal
				visible={modal}
				title={`Chuyển ${selectedRowKeys.length} thành viên`}
				onOk={changeClub}
				onCancel={() => setModal(false)}
			>
				<Select
					placeholder='Chọn CLB mới'
					style={{ width: '100%' }}
					onChange={(v) => setNewClubId(v)}
					options={club.map((c) => ({
						value: c.id,
						label: c.ten,
					}))}
				/>
			</Modal>
		</div>
	);
};

export default QuanLyThanhVien;

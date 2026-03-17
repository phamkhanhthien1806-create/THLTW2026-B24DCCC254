import { useState } from 'react';
import { Table, Button, Input, InputNumber, Tabs, Space } from 'antd';
import { useModel } from 'umi';
import type { Staff } from '@/models/nhanvien_TH03';
import type { Service } from '@/models/dichvu_TH03';

const { TabPane } = Tabs;

export default function QLNV_DV() {
	// ===== STAFF =====
	const { staffs, addStaff, deleteStaff, updateStaff } = useModel('nhanvien_TH03');
	const [tenNV, setTenNV] = useState('');
	const [luotKhach, setLuotKhach] = useState(0);
	const [thoiGianNV, setThoiGianNV] = useState('');

	const [editing, setEditing] = useState<Staff | null>(null);

	const handleSubmit = () => {
		if (!tenNV) return;
		if (editing) {
			updateStaff({ ...editing, tenNV, luotKhach, thoiGianNV });
			setEditing(null);
		} else {
			addStaff({ tenNV, luotKhach, thoiGianNV });
		}

		setTenNV('');
		setLuotKhach(0);
		setThoiGianNV('');
	};

	const handleEdit = (s: Staff) => {
		setEditing(s);
		setTenNV(s.tenNV);
		setLuotKhach(s.luotKhach);
		setThoiGianNV(s.thoiGianNV);
	};

	const staffColumns = [
		{ title: 'Tên', dataIndex: 'tenNV' },
		{ title: 'Số khách/ngày', dataIndex: 'luotKhach' },
		{ title: 'Giờ làm', dataIndex: 'thoiGianNV' },
		{
			title: 'Thao tác',
			render: (_: any, r: Staff) => (
				<>
					<Button onClick={() => handleEdit(r)}>Sửa</Button>
					<Button danger onClick={() => deleteStaff(r.id)}>
						Xóa
					</Button>
				</>
			),
		},
	];

	// ===== SERVICES =====
	const { services, addService } = useModel('dichvu_TH03');
	const [tenDV, setTenDV] = useState('');
	const [gia, setGia] = useState(0);
	const [thoiGianDV, setThoiGianDV] = useState('');
	const handleAddService = () => {
		if (!tenDV) return;
		addService({ tenDV, gia, thoiGianDV });
		setTenDV('');
		setGia(0);
		setThoiGianDV('');
	};

	const serviceColumns = [
		{ title: 'Tên dịch vụ', dataIndex: 'tenDV' },
		{ title: 'Giá', dataIndex: 'gia' },
		{ title: 'Thời gian', dataIndex: 'thoiGianDV' },
	];

	return (
		<Tabs defaultActiveKey='1'>
			<TabPane tab='Nhân viên' key='1'>
				<Space direction='vertical' style={{ width: '100%' }}>
					<Input placeholder='Tên' value={tenNV} onChange={(e) => setTenNV(e.target.value)} />
					<InputNumber value={luotKhach} onChange={(v) => setLuotKhach(v || 0)} />
					<Input placeholder='Giờ làm' value={thoiGianNV} onChange={(e) => setThoiGianNV(e.target.value)} />

					<Button type='primary' onClick={handleSubmit}>
						{editing ? 'Cập nhật' : 'Thêm'}
					</Button>
				</Space>

				<Table dataSource={staffs} columns={staffColumns} rowKey='id' style={{ marginTop: 20 }} />
			</TabPane>

			<TabPane tab='Dịch vụ' key='2'>
				<Space direction='vertical' style={{ width: '100%' }}>
					<Input placeholder='Tên dịch vụ' value={tenDV} onChange={(e) => setTenDV(e.target.value)} />
					<InputNumber value={gia} onChange={(v) => setGia(v || 0)} style={{ width: '100%' }} />
					<InputNumber value={thoiGianDV} onChange={(v) => setThoiGianDV(v || '')} style={{ width: '100%' }} />

					<Button type='primary' onClick={handleAddService}>
						Thêm
					</Button>
				</Space>

				<Table dataSource={services} columns={serviceColumns} rowKey='id' style={{ marginTop: 20 }} />
			</TabPane>
		</Tabs>
	);
}

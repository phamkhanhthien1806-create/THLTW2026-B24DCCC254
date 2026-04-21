import { useState } from 'react';
import { Table, Input, Button, Space, Popconfirm, message, Modal, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface QuanLyTheProps {
	blog: any;
}

const QuanLyThe: React.FC<QuanLyTheProps> = ({ blog }) => {
	const [search, setSearch] = useState('');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form, setForm] = useState({
		name: '',
	});

	const handleOpenModal = (tagId?: string) => {
		if (tagId) {
			const tag = blog.tags.find((t: any) => t.id === tagId);
			if (tag) {
				setForm({ name: tag.name });
				setEditingId(tagId);
			}
		} else {
			setForm({ name: '' });
			setEditingId(null);
		}
		setIsModalVisible(true);
	};

	const handleCloseModal = () => {
		setIsModalVisible(false);
		setEditingId(null);
		setForm({ name: '' });
	};

	const handleSubmit = () => {
		if (!form.name.trim()) {
			message.error('Vui lòng nhập tên thẻ');
			return;
		}

		if (editingId) {
			blog.updateTag(editingId, form.name);
			message.success('Cập nhật thẻ thành công');
		} else {
			if (blog.tags.some((t: any) => t.name.toLowerCase() === form.name.toLowerCase())) {
				message.error('Tên thẻ đã tồn tại');
				return;
			}
			blog.addTag(form.name);
			message.success('Thêm thẻ thành công');
		}
		handleCloseModal();
	};

	const handleDelete = (id: string) => {
		blog.deleteTag(id);
		message.success('Xóa thẻ thành công');
	};

	const filteredTags = blog.tags.filter((tag: any) => tag.name.toLowerCase().includes(search.toLowerCase()));

	const columns = [
		{
			title: 'Tên thẻ',
			dataIndex: 'name',
			key: 'name',
			render: (text: string) => <Tag color='blue'>{text}</Tag>,
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
		},
		{
			title: 'Số bài viết',
			key: 'postCount',
			render: (_: any, record: any) => {
				const count = blog.posts.filter((p: any) => p.tags.includes(record.id)).length;
				return <span>{count}</span>;
			},
			sorter: (a: any, b: any) => {
				const countA = blog.posts.filter((p: any) => p.tags.includes(a.id)).length;
				const countB = blog.posts.filter((p: any) => p.tags.includes(b.id)).length;
				return countA - countB;
			},
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: any) => (
				<Space>
					<Button type='primary' size='small' icon={<EditOutlined />} onClick={() => handleOpenModal(record.id)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa thẻ?' onConfirm={() => handleDelete(record.id)} okText='Xóa' cancelText='Hủy'>
						<Button type='primary' danger size='small' icon={<DeleteOutlined />}>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<div style={{ marginBottom: 20, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Thêm thẻ
				</Button>
				<Input
					placeholder='Tìm kiếm theo tên thẻ...'
					style={{ width: 300 }}
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
			</div>

			<Table rowKey='id' columns={columns as any} dataSource={filteredTags} pagination={{ pageSize: 10 }} />

			<Modal
				title={editingId ? 'Sửa thẻ' : 'Thêm thẻ mới'}
				visible={isModalVisible}
				onOk={handleSubmit}
				onCancel={handleCloseModal}
				okText={editingId ? 'Cập nhật' : 'Thêm'}
				cancelText='Hủy'
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Tên thẻ:</label>
						<Input
							value={form.name}
							onChange={(e) => setForm({ ...form, name: e.target.value })}
							placeholder='Nhập tên thẻ'
							onPressEnter={handleSubmit}
							autoFocus
						/>
					</div>
				</div>
			</Modal>
		</div>
	);
};

export default QuanLyThe;

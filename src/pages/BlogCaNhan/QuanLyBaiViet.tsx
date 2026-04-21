import { useState } from 'react';
import { Table, Input, Button, Select, Modal, Space, Popconfirm, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { BlogPost, PostStatus } from '@/models/blog';

interface QuanLyBaiVietProps {
	blog: any;
}

interface FormState {
	title: string;
	slug: string;
	content: string;
	summary: string;
	featuredImage: string;
	tags: string[];
	status: PostStatus;
}

const QuanLyBaiViet: React.FC<QuanLyBaiVietProps> = ({ blog }) => {
	const [search, setSearch] = useState('');
	const [filterStatus, setFilterStatus] = useState<PostStatus | null>(null);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form, setForm] = useState<FormState>({
		title: '',
		slug: '',
		content: '',
		summary: '',
		featuredImage: '',
		tags: [],
		status: 'Nháp',
	});
	const [selectedTags, setSelectedTags] = useState<string[]>([]);

	const handleOpenModal = (post?: BlogPost) => {
		if (post) {
			setForm({
				title: post.title,
				slug: post.slug,
				content: post.content,
				summary: post.summary,
				featuredImage: post.featuredImage,
				tags: post.tags,
				status: post.status,
			});
			setSelectedTags(post.tags);
			setEditingId(post.id);
		} else {
			setForm({
				title: '',
				slug: '',
				content: '',
				summary: '',
				featuredImage: '',
				tags: [],
				status: 'Nháp',
			});
			setSelectedTags([]);
			setEditingId(null);
		}
		setIsModalVisible(true);
	};

	const handleCloseModal = () => {
		setIsModalVisible(false);
		setEditingId(null);
		setForm({
			title: '',
			slug: '',
			content: '',
			summary: '',
			featuredImage: '',
			tags: [],
			status: 'Nháp',
		});
		setSelectedTags([]);
	};

	const handleSubmit = () => {
		if (!form.title.trim() || !form.slug.trim() || !form.content.trim() || !form.summary.trim()) {
			message.error('Vui lòng điền đầy đủ thông tin');
			return;
		}

		if (!/^[a-z0-9-]+$/.test(form.slug)) {
			message.error('Slug chỉ được chứa chữ cái thường, số và dấu gạch ngang');
			return;
		}

		if (editingId) {
			blog.updatePost(editingId, {
				...form,
				tags: selectedTags,
			});
			message.success('Cập nhật bài viết thành công');
		} else {
			if (blog.posts.some((p: BlogPost) => p.slug === form.slug)) {
				message.error('Slug đã tồn tại, vui lòng chọn slug khác');
				return;
			}
			blog.addPost({
				...form,
				tags: selectedTags,
				author: blog.author.name,
			});
			message.success('Thêm bài viết thành công');
		}
		handleCloseModal();
	};

	const handleDelete = (id: string) => {
		blog.deletePost(id);
		message.success('Xóa bài viết thành công');
	};

	const filteredPosts = blog.posts.filter((post: BlogPost) => {
		const matchSearch =
			post.title.toLowerCase().includes(search.toLowerCase()) || post.slug.toLowerCase().includes(search.toLowerCase());
		const matchStatus = !filterStatus || post.status === filterStatus;
		return matchSearch && matchStatus;
	});

	const getTagName = (tagId: string) => {
		const tag = blog.tags.find((t: any) => t.id === tagId);
		return tag ? tag.name : tagId;
	};

	const columns = [
		{
			title: 'Tiêu đề',
			dataIndex: 'title',
			key: 'title',
			sorter: (a: BlogPost, b: BlogPost) => a.title.localeCompare(b.title),
		},
		{
			title: 'Slug',
			dataIndex: 'slug',
			key: 'slug',
			width: 150,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: PostStatus) => <Tag color={status === 'Đã đăng' ? 'green' : 'orange'}>{status}</Tag>,
		},
		{
			title: 'Thẻ',
			dataIndex: 'tags',
			key: 'tags',
			render: (tags: string[]) => (
				<>
					{tags.map((tagId: string) => (
						<Tag key={tagId} color='blue'>
							{getTagName(tagId)}
						</Tag>
					))}
				</>
			),
		},
		{
			title: 'Lượt xem',
			dataIndex: 'viewCount',
			key: 'viewCount',
			sorter: (a: BlogPost, b: BlogPost) => a.viewCount - b.viewCount,
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			key: 'createdAt',
			sorter: (a: BlogPost, b: BlogPost) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: BlogPost) => (
				<Space>
					<Button type='primary' size='small' icon={<EditOutlined />} onClick={() => handleOpenModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa bài viết?' onConfirm={() => handleDelete(record.id)} okText='Xóa' cancelText='Hủy'>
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
					Thêm bài viết
				</Button>
				<Input
					placeholder='Tìm kiếm theo tiêu đề hoặc slug...'
					style={{ width: 300 }}
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
				<Select
					placeholder='Lọc theo trạng thái'
					style={{ width: 200 }}
					allowClear
					value={filterStatus}
					onChange={() => setFilterStatus(filterStatus === 'Nháp' ? 'Đã đăng' : 'Nháp')}
					options={[
						{ label: 'Nháp', value: 'Nháp' },
						{ label: 'Đã đăng', value: 'Đã đăng' },
					]}
				/>
			</div>

			<Table rowKey='id' columns={columns as any} dataSource={filteredPosts} pagination={{ pageSize: 10 }} />

			<Modal
				title={editingId ? 'Sửa bài viết' : 'Thêm bài viết mới'}
				visible={isModalVisible}
				onOk={handleSubmit}
				onCancel={handleCloseModal}
				width={800}
				okText={editingId ? 'Cập nhật' : 'Thêm'}
				cancelText='Hủy'
			>
				<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Tiêu đề:</label>
						<Input
							value={form.title}
							onChange={(e) => setForm({ ...form, title: e.target.value })}
							placeholder='Nhập tiêu đề bài viết'
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Slug:</label>
						<Input
							value={form.slug}
							onChange={(e) => setForm({ ...form, slug: e.target.value })}
							placeholder='Nhập slug (ví dụ: bai-viet-dau-tien)'
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Tóm tắt:</label>
						<Input.TextArea
							rows={2}
							value={form.summary}
							onChange={(e) => setForm({ ...form, summary: e.target.value })}
							placeholder='Nhập tóm tắt bài viết'
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Nội dung (Markdown):</label>
						<Input.TextArea
							rows={6}
							value={form.content}
							onChange={(e) => setForm({ ...form, content: e.target.value })}
							placeholder='Nhập nội dung bài viết (hỗ trợ Markdown)'
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>URL ảnh đại diện:</label>
						<Input
							value={form.featuredImage}
							onChange={(e) => setForm({ ...form, featuredImage: e.target.value })}
							placeholder='Nhập URL ảnh'
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Thẻ:</label>
						<Select
							mode='multiple'
							placeholder='Chọn thẻ'
							value={selectedTags}
							onChange={setSelectedTags}
							options={blog.tags.map((tag: any) => ({
								label: tag.name,
								value: tag.id,
							}))}
						/>
					</div>

					<div>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Trạng thái:</label>
						<Select
							value={form.status}
							onChange={(status) => setForm({ ...form, status })}
							options={[
								{ label: 'Nháp', value: 'Nháp' },
								{ label: 'Đã đăng', value: 'Đã đăng' },
							]}
						/>
					</div>
				</div>
			</Modal>
		</div>
	);
};

export default QuanLyBaiViet;

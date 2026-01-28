import { useMemo, useState } from 'react';
import { Badge, Button, Card, Col, Input, Popconfirm, Row, Select, Slider, Space, Table, Tag, message } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import type { ColumnsType } from 'antd/es/table';
import type { Product } from '@/models/sanpham';
import { getProductStatus } from '@/models/sanpham';
import { ProductFormModal } from './Form';
import { useModel as useDonHangModel } from 'umi';

export default function SanPhamPage() {
	const { products, addProduct, updateProduct, deleteProduct } = useModel('sanpham');
	const { orders } = useDonHangModel('donhang') as any;

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingProduct, setEditingProduct] = useState<Product | null>(null);
	const [searchText, setSearchText] = useState('');
	const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
	const [statusFilter, setStatusFilter] = useState<string | undefined>();
	const [priceRange, setPriceRange] = useState<[number, number]>(() => {
		const prices = products.map((p: Product) => p.price);
		const min = prices.length ? Math.min(...prices) : 0;
		const max = prices.length ? Math.max(...prices) : 0;
		return [min, max];
	});

	const openAddModal = () => {
		setEditingProduct(null);
		setIsModalOpen(true);
	};

	const openEditModal = (product: Product) => {
		setEditingProduct(product);
		setIsModalOpen(true);
	};

	const handleSubmitProduct = (values: Omit<Product, 'id'>) => {
		if (editingProduct) {
			updateProduct(editingProduct.id, values);
			message.success('Cập nhật sản phẩm thành công!');
		} else {
			addProduct(values);
			message.success('Thêm sản phẩm thành công!');
		}
		setIsModalOpen(false);
		setEditingProduct(null);
	};

	const handleDeleteProduct = (id: number) => {
		deleteProduct(id);
		message.success('Xóa sản phẩm thành công!');
	};

	const priceMin = useMemo(() => (products.length ? Math.min(...products.map((p: Product) => p.price)) : 0), [products]);
	const priceMax = useMemo(() => (products.length ? Math.max(...products.map((p: Product) => p.price)) : 0), [products]);

	const filteredProducts: Product[] = useMemo(() => {
		return products
			.filter((p: Product) => p.name.toLowerCase().includes(searchText.toLowerCase()))
			.filter((p: Product) => (categoryFilter ? p.category === categoryFilter : true))
			.filter((p: Product) => {
				const [min, max] = priceRange;
				return p.price >= min && p.price <= max;
			})
			.filter((p: Product) => {
				if (!statusFilter) return true;
				return getProductStatus(p.quantity) === statusFilter;
			});
	}, [products, searchText, categoryFilter, priceRange, statusFilter]);

	const stats = useMemo(() => {
		const totalProducts = products.length;
		const totalInventoryValue = products.reduce((sum: number, p: Product) => sum + p.price * p.quantity, 0);
		const totalOrders = (orders ?? []).length;
		const revenue = (orders ?? [])
			.filter((o: any) => o.status === 'Hoàn thành')
			.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0);

		const statusCounts: Record<string, number> = {
			'Còn hàng': 0,
			'Sắp hết': 0,
			'Hết hàng': 0,
		};
		products.forEach((p: Product) => {
			const s = getProductStatus(p.quantity);
			statusCounts[s] += 1;
		});

		return { totalProducts, totalInventoryValue, totalOrders, revenue, statusCounts };
	}, [products, orders]);

	const columns: ColumnsType<Product> = [
		{
			title: 'STT',
			dataIndex: 'id',
			key: 'id',
			width: 70,
			render: (_: any, __: Product, index: number) => index + 1,
		},
		{
			title: 'Tên sản phẩm',
			dataIndex: 'name',
			key: 'name',
			sorter: (a: Product, b: Product) => a.name.localeCompare(b.name, 'vi'),
		},
		{
			title: 'Danh mục',
			dataIndex: 'category',
			key: 'category',
			filters: [
				{ text: 'Laptop', value: 'Laptop' },
				{ text: 'Điện thoại', value: 'Điện thoại' },
				{ text: 'Máy tính bảng', value: 'Máy tính bảng' },
				{ text: 'Phụ kiện', value: 'Phụ kiện' },
			],
			onFilter: (value, record) => record.category === value,
		},
		{
			title: 'Giá',
			dataIndex: 'price',
			key: 'price',
			width: 160,
			sorter: (a: Product, b: Product) => a.price - b.price,
			render: (price: number) => (
				<span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)}</span>
			),
		},
		{
			title: 'Số lượng tồn kho',
			dataIndex: 'quantity',
			key: 'quantity',
			width: 140,
			sorter: (a: Product, b: Product) => a.quantity - b.quantity,
		},
		{
			title: 'Trạng thái',
			key: 'status',
			width: 130,
			render: (_: any, record: Product) => {
				const status = getProductStatus(record.quantity);
				let color: string = 'default';
				if (status === 'Còn hàng') color = 'green';
				if (status === 'Sắp hết') color = 'orange';
				if (status === 'Hết hàng') color = 'red';
				return <Tag color={color}>{status}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 180,
			render: (_: any, record: Product) => (
				<Space>
					<Button type='link' icon={<EditOutlined />} onClick={() => openEditModal(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa sản phẩm này?'
						onConfirm={() => handleDeleteProduct(record.id)}
						okText='Có'
						cancelText='Không'
					>
						<Button danger type='text' icon={<DeleteOutlined />} size='small'>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<div>Tổng số sản phẩm</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>{stats.totalProducts}</div>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<div>Tổng giá trị tồn kho</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>
							{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
								stats.totalInventoryValue,
							)}
						</div>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<div>Tổng số đơn hàng</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>{stats.totalOrders}</div>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<div>Doanh thu (hoàn thành)</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>
							{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(stats.revenue)}
						</div>
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
				<Col xs={24} md={8}>
					<Input.Search
						placeholder='Tìm kiếm theo tên sản phẩm...'
						allowClear
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
					/>
				</Col>
				<Col xs={24} md={6}>
					<Select
						allowClear
						style={{ width: '100%' }}
						placeholder='Lọc theo danh mục'
						value={categoryFilter}
						onChange={(v) => setCategoryFilter(v)}
					>
						<Select.Option value='Laptop'>Laptop</Select.Option>
						<Select.Option value='Điện thoại'>Điện thoại</Select.Option>
						<Select.Option value='Máy tính bảng'>Máy tính bảng</Select.Option>
						<Select.Option value='Phụ kiện'>Phụ kiện</Select.Option>
					</Select>
				</Col>
				<Col xs={24} md={6}>
					<Select
						allowClear
						style={{ width: '100%' }}
						placeholder='Lọc theo trạng thái'
						value={statusFilter}
						onChange={(v) => setStatusFilter(v)}
					>
						<Select.Option value='Còn hàng'>Còn hàng</Select.Option>
						<Select.Option value='Sắp hết'>Sắp hết</Select.Option>
						<Select.Option value='Hết hàng'>Hết hàng</Select.Option>
					</Select>
				</Col>
				<Col xs={24} md={4} style={{ textAlign: 'right' }}>
					<Button type='primary' icon={<PlusOutlined />} onClick={openAddModal}>
						Thêm sản phẩm
					</Button>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
				<Col xs={24} md={16}>
					<div style={{ marginBottom: 8 }}>Khoảng giá</div>
					<Slider
						range
						min={priceMin}
						max={priceMax || 1}
						value={priceRange}
						onChange={(v) => setPriceRange(v as [number, number])}
						tooltipVisible
					/>
				</Col>
				<Col xs={24} md={8}>
					<Card size='small' title='Số sản phẩm theo trạng thái'>
						<Space direction='vertical'>
							<span>
								<Badge color='green' text={`Còn hàng: ${stats.statusCounts['Còn hàng'] ?? 0}`} />
							</span>
							<span>
								<Badge color='orange' text={`Sắp hết: ${stats.statusCounts['Sắp hết'] ?? 0}`} />
							</span>
							<span>
								<Badge color='red' text={`Hết hàng: ${stats.statusCounts['Hết hàng'] ?? 0}`} />
							</span>
						</Space>
					</Card>
				</Col>
			</Row>

			<Table
				columns={columns}
				dataSource={filteredProducts}
				rowKey='id'
				pagination={{
					pageSize: 5,
					total: filteredProducts.length,
					showTotal: (total) => `Tổng ${total} sản phẩm`,
				}}
			/>

			<ProductFormModal
				visible={isModalOpen}
				onCancel={() => {
					setIsModalOpen(false);
					setEditingProduct(null);
				}}
				onSubmit={handleSubmitProduct}
				initialValues={
					editingProduct
						? {
								name: editingProduct.name,
								category: editingProduct.category,
								price: editingProduct.price,
								quantity: editingProduct.quantity,
						  }
						: undefined
				}
				title={editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}
				okText={editingProduct ? 'Cập nhật' : 'Thêm'}
			/>
		</div>
	);
}


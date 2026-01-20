import { useState } from 'react';
import { Button, Input, Popconfirm, Space, Table, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useSanPhamModel, Product } from '@/models/sanpham';
import { ProductFormModal } from './Form';
import { ColumnsType } from 'antd/es/table';

export default function SanPhamPage() {
	const { products, searchText, setSearchText, addProduct, deleteProduct } = useSanPhamModel();
	const [isModalOpen, setIsModalOpen] = useState(false);

	const handleAddProduct = (values: Omit<Product, 'id'>) => {
		addProduct(values);
		message.success('Thêm sản phẩm thành công!');
		setIsModalOpen(false);
	};

	const handleDeleteProduct = (id: number) => {
		deleteProduct(id);
		message.success('Xóa sản phẩm thành công!');
	};

	const columns: ColumnsType<Product> = [
		{
			title: 'STT',
			dataIndex: 'id',
			key: 'id',
			width: 80,
			render: (_, __, index) => index + 1,
		},
		{
			title: 'Tên sản phẩm',
			dataIndex: 'name',
			key: 'name',
			render: (text: string) => <span>{text}</span>,
		},
		{
			title: 'Giá',
			dataIndex: 'price',
			key: 'price',
			width: 150,
			render: (price: number) => (
				<span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)}</span>
			),
		},
		{
			title: 'Số lượng',
			dataIndex: 'quantity',
			key: 'quantity',
			width: 100,
			render: (quantity: number) => <span>{quantity}</span>,
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 100,
			render: (_, record) => (
				<Space>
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
		<div style={{ padding: '24px' }}>
			<div style={{ marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
				<Input.Search
					placeholder='Tìm kiếm theo tên sản phẩm...'
					allowClear
					value={searchText}
					onChange={(e) => setSearchText(e.target.value)}
					style={{ width: '300px' }}
				/>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
					Thêm sản phẩm
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={products}
				rowKey='id'
				pagination={{
					pageSize: 10,
					total: products.length,
					showTotal: (total) => `Tổng ${total} sản phẩm`,
				}}
			/>

			<ProductFormModal visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onSubmit={handleAddProduct} />
		</div>
	);
}

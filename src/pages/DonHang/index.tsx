import { useMemo, useState } from 'react';
import {
	Badge,
	Button,
	Card,
	Col,
	DatePicker,
	Form,
	Input,
	InputNumber,
	Modal,
	Row,
	Select,
	Space,
	Table,
	Tag,
	message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import type { Order, OrderItem, OrderStatus } from '@/models/donhang';
import type { Product } from '@/models/sanpham';

const { RangePicker } = DatePicker;

interface OrderFormValues {
	customerName: string;
	phone: string;
	address: string;
	productIds: number[];
}

export default function DonHangPage() {
	const { products, updateStockByItems } = useModel('sanpham') as {
		products: Product[];
		updateStockByItems: (items: { productId: number; quantity: number }[], factor: 1 | -1) => void;
	};
	const { orders, addOrder, updateOrderStatus } = useModel('donhang') as {
		orders: Order[];
		addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
		updateOrderStatus: (id: string, status: OrderStatus) => void;
	};

	const [form] = Form.useForm<OrderFormValues>();
	const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
	const [quantities, setQuantities] = useState<Record<number, number>>({});
	const [searchText, setSearchText] = useState('');
	const [statusFilter, setStatusFilter] = useState<OrderStatus | undefined>();
	const [dateRange, setDateRange] = useState<[moment.Moment | null, moment.Moment | null] | null>(null as any);
	const [detailOrder, setDetailOrder] = useState<Order | null>(null);

	const handleSelectProducts = (ids: number[]) => {
		setSelectedProductIds(ids);
	};

	const handleQuantityChange = (productId: number, value: number | null) => {
		setQuantities((prev) => ({
			...prev,
			[productId]: value || 0,
		}));
	};

	const selectedItems: OrderItem[] = useMemo(() => {
		return selectedProductIds
			.map((id) => {
				const product = products.find((p) => p.id === id);
				if (!product) return null;
				const quantity = quantities[id] || 0;
				return {
					productId: product.id,
					productName: product.name,
					quantity,
					price: product.price,
				};
			})
			.filter((x): x is OrderItem => !!x && x.quantity > 0);
	}, [selectedProductIds, products, quantities]);

	const totalAmount = useMemo(
		() => selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
		[selectedItems],
	);

	const handleCreateOrder = async () => {
		try {
			const values = await form.validateFields();

			if (!selectedItems.length) {
				message.error('Vui lòng chọn sản phẩm và nhập số lượng hợp lệ!');
				return;
			}

			// validate stock
			for (const item of selectedItems) {
				const product = products.find((p) => p.id === item.productId);
				if (!product) continue;
				if (item.quantity <= 0) {
					message.error(`Số lượng sản phẩm "${product.name}" phải lớn hơn 0`);
					return;
				}
				if (item.quantity > product.quantity) {
					message.error(
						`Số lượng đặt cho "${product.name}" (${item.quantity}) không được vượt quá tồn kho (${product.quantity})`,
					);
					return;
				}
			}

			addOrder({
				customerName: values.customerName,
				phone: values.phone,
				address: values.address,
				products: selectedItems,
				totalAmount,
			});

			message.success('Tạo đơn hàng thành công!');
			form.resetFields();
			setSelectedProductIds([]);
			setQuantities({});
		} catch {
			// ignore
		}
	};

	const handleChangeStatus = (order: Order, nextStatus: OrderStatus) => {
		const prevStatus = order.status;
		if (prevStatus === nextStatus) return;

		// cập nhật tồn kho theo quy tắc
		if (prevStatus !== 'Hoàn thành' && nextStatus === 'Hoàn thành') {
			updateStockByItems(
				order.products.map((p) => ({ productId: p.productId, quantity: p.quantity })),
				-1,
			);
		} else if (prevStatus === 'Hoàn thành' && nextStatus !== 'Hoàn thành') {
			updateStockByItems(
				order.products.map((p) => ({ productId: p.productId, quantity: p.quantity })),
				1,
			);
		}

		updateOrderStatus(order.id, nextStatus);
		message.success('Cập nhật trạng thái đơn hàng thành công!');
	};

	const filteredOrders = useMemo(() => {
		return orders
			.filter((o) => {
				if (!searchText) return true;
				const keyword = searchText.toLowerCase();
				return o.customerName.toLowerCase().includes(keyword) || o.id.toLowerCase().includes(keyword);
			})
			.filter((o) => (statusFilter ? o.status === statusFilter : true))
			.filter((o) => {
				if (!dateRange || !dateRange[0] || !dateRange[1]) return true;
				const [start, end] = dateRange;
				const date = new Date(o.createdAt);
				return date >= start!.toDate() && date <= end!.toDate();
			});
	}, [orders, searchText, statusFilter, dateRange]);

	const stats = useMemo(() => {
		const totalOrders = orders.length;
		const revenue = orders
			.filter((o) => o.status === 'Hoàn thành')
			.reduce((sum, o) => sum + o.totalAmount, 0);
		const statusCounts: Record<OrderStatus, number> = {
			'Chờ xử lý': 0,
			'Đang giao': 0,
			'Hoàn thành': 0,
			'Đã hủy': 0,
		};
		orders.forEach((o) => {
			statusCounts[o.status] += 1;
		});
		return { totalOrders, revenue, statusCounts };
	}, [orders]);

	const columns: ColumnsType<Order> = [
		{
			title: 'Mã đơn hàng',
			dataIndex: 'id',
			key: 'id',
			sorter: (a, b) => a.id.localeCompare(b.id),
		},
		{
			title: 'Tên khách hàng',
			dataIndex: 'customerName',
			key: 'customerName',
		},
		{
			title: 'Số sản phẩm',
			key: 'productCount',
			render: (_, record) => record.products.length,
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'totalAmount',
			key: 'totalAmount',
			sorter: (a, b) => a.totalAmount - b.totalAmount,
			render: (value: number) =>
				new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: OrderStatus) => {
				let color: string = 'default';
				if (status === 'Chờ xử lý') color = 'orange';
				if (status === 'Đang giao') color = 'blue';
				if (status === 'Hoàn thành') color = 'green';
				if (status === 'Đã hủy') color = 'red';
				return <Tag color={color}>{status}</Tag>;
			},
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			key: 'createdAt',
			sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Space>
					<Select<OrderStatus>
						value={record.status}
						style={{ width: 140 }}
						onChange={(value) => handleChangeStatus(record, value)}
					>
						<Select.Option value='Chờ xử lý'>Chờ xử lý</Select.Option>
						<Select.Option value='Đang giao'>Đang giao</Select.Option>
						<Select.Option value='Hoàn thành'>Hoàn thành</Select.Option>
						<Select.Option value='Đã hủy'>Đã hủy</Select.Option>
					</Select>
					<Button type='link' onClick={() => setDetailOrder(record)}>
						Xem chi tiết
					</Button>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
				<Col xs={24} sm={12} md={8}>
					<Card>
						<div>Tổng số đơn hàng</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>{stats.totalOrders}</div>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={8}>
					<Card>
						<div>Doanh thu (hoàn thành)</div>
						<div style={{ fontSize: 20, fontWeight: 600 }}>
							{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(stats.revenue)}
						</div>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={8}>
					<Card size='small' title='Số đơn hàng theo trạng thái'>
						<Space direction='vertical'>
							<span>
								<Badge color='orange' text={`Chờ xử lý: ${stats.statusCounts['Chờ xử lý']}`} />
							</span>
							<span>
								<Badge color='blue' text={`Đang giao: ${stats.statusCounts['Đang giao']}`} />
							</span>
							<span>
								<Badge color='green' text={`Hoàn thành: ${stats.statusCounts['Hoàn thành']}`} />
							</span>
							<span>
								<Badge color='red' text={`Đã hủy: ${stats.statusCounts['Đã hủy']}`} />
							</span>
						</Space>
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]}>
				<Col xs={24} md={10}>
					<Card title='Tạo đơn hàng mới'>
						<Form<OrderFormValues> layout='vertical' form={form}>
							<Form.Item
								label='Tên khách hàng'
								name='customerName'
								rules={[{ required: true, message: 'Vui lòng nhập tên khách hàng' }]}
							>
								<Input placeholder='Nhập tên khách hàng' />
							</Form.Item>
							<Form.Item
								label='Số điện thoại'
								name='phone'
								rules={[
									{ required: true, message: 'Vui lòng nhập số điện thoại' },
									{
										pattern: /^\d{10,11}$/,
										message: 'Số điện thoại phải gồm 10-11 chữ số',
									},
								]}
							>
								<Input placeholder='Nhập số điện thoại' />
							</Form.Item>
							<Form.Item
								label='Địa chỉ'
								name='address'
								rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
							>
								<Input.TextArea rows={2} placeholder='Nhập địa chỉ giao hàng' />
							</Form.Item>
							<Form.Item
								label='Sản phẩm'
								name='productIds'
								rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 sản phẩm' }]}
							>
								<Select<number[]>
									mode='multiple'
									placeholder='Chọn sản phẩm'
									onChange={handleSelectProducts}
									value={selectedProductIds}
								>
									{products.map((p) => (
										<Select.Option key={p.id} value={p.id}>
											{p.name} ({p.quantity} tồn)
										</Select.Option>
									))}
								</Select>
							</Form.Item>

							{selectedProductIds.length > 0 && (
								<div style={{ marginBottom: 16 }}>
									<div style={{ marginBottom: 8, fontWeight: 500 }}>Số lượng từng sản phẩm</div>
									<Space direction='vertical' style={{ width: '100%' }}>
										{selectedProductIds.map((id) => {
											const product = products.find((p) => p.id === id);
											if (!product) return null;
											return (
												<div
													key={id}
													style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
												>
													<span style={{ flex: 1, marginRight: 8 }}>
														{product.name} ({product.quantity} tồn)
													</span>
													<InputNumber
														min={1}
														max={product.quantity}
														value={quantities[id]}
														onChange={(value) => handleQuantityChange(id, value)}
													/>
												</div>
											);
										})}
									</Space>
								</div>
							)}

							<div style={{ marginBottom: 16, fontWeight: 500 }}>
								Tổng tiền:{' '}
								{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount)}
							</div>

							<Button type='primary' onClick={handleCreateOrder}>
								Tạo đơn hàng
							</Button>
						</Form>
					</Card>
				</Col>

				<Col xs={24} md={14}>
					<Card
						title='Danh sách đơn hàng'
						extra={
							<Space>
								<Input.Search
									allowClear
									placeholder='Tìm theo tên khách hàng hoặc mã đơn'
									onChange={(e) => setSearchText(e.target.value)}
									style={{ width: 220 }}
								/>
								<Select<OrderStatus | undefined>
									allowClear
									placeholder='Lọc theo trạng thái'
									style={{ width: 160 }}
									value={statusFilter}
									onChange={(value) => setStatusFilter(value as OrderStatus | undefined)}
								>
									<Select.Option value='Chờ xử lý'>Chờ xử lý</Select.Option>
									<Select.Option value='Đang giao'>Đang giao</Select.Option>
									<Select.Option value='Hoàn thành'>Hoàn thành</Select.Option>
									<Select.Option value='Đã hủy'>Đã hủy</Select.Option>
								</Select>
								<RangePicker onChange={(values) => setDateRange(values as any)} />
							</Space>
						}
					>
						<Table<Order>
							rowKey='id'
							columns={columns}
							dataSource={filteredOrders}
							pagination={{
								pageSize: 5,
								total: filteredOrders.length,
								showTotal: (total) => `Tổng ${total} đơn hàng`,
							}}
						/>
					</Card>
				</Col>
			</Row>

			<Modal
				visible={!!detailOrder}
				onCancel={() => setDetailOrder(null)}
				title={detailOrder ? `Chi tiết đơn hàng ${detailOrder.id}` : 'Chi tiết đơn hàng'}
				footer={null}
				width={700}
			>
				{detailOrder && (
					<>
						<p>
							<b>Khách hàng:</b> {detailOrder.customerName}
						</p>
						<p>
							<b>Số điện thoại:</b> {detailOrder.phone}
						</p>
						<p>
							<b>Địa chỉ:</b> {detailOrder.address}
						</p>
						<p>
							<b>Ngày tạo:</b> {detailOrder.createdAt}
						</p>
						<p>
							<b>Trạng thái:</b> {detailOrder.status}
						</p>
						<Table<OrderItem>
							style={{ marginTop: 16 }}
							rowKey={(r) => `${r.productId}`}
							dataSource={detailOrder.products}
							pagination={false}
							columns={[
								{ title: 'Sản phẩm', dataIndex: 'productName', key: 'productName' },
								{ title: 'Số lượng', dataIndex: 'quantity', key: 'quantity' },
								{
									title: 'Đơn giá',
									dataIndex: 'price',
									key: 'price',
									render: (value: number) =>
										new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value),
								},
								{
									title: 'Thành tiền',
									key: 'total',
									render: (_, record) =>
										new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
											record.price * record.quantity,
										),
								},
							]}
						/>
						<div style={{ textAlign: 'right', marginTop: 16, fontWeight: 600 }}>
							Tổng tiền:{' '}
							{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
								detailOrder.totalAmount,
							)}
						</div>
					</>
				)}
			</Modal>
		</div>
	);
}



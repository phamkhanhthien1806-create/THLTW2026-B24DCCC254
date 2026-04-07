import { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Row, Col, Card, Statistic } from 'antd';
import Chart from 'react-apexcharts';

interface Destination {
	key: number;
	name: string;
	description: string;
	duration: number;
	foodCost: number;
	hotelCost: number;
	transportCost: number;
	rating: number;
	image?: string;
}
const TrangQuanTri = () => {
	const [data, setData] = useState<Destination[]>([
		{
			key: 1,
			name: 'Đà Nẵng',
			description: 'Biển đẹp',
			duration: 2,
			foodCost: 100,
			hotelCost: 200,
			transportCost: 150,
			rating: 4,
		},
	]);
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Destination | null>(null);
	const [form] = Form.useForm();
	const showModal = (record?: Destination) => {
		setOpen(true);
		setEditing(record || null);
		if (record) form.setFieldsValue(record);
		else form.resetFields();
	};
	const handleOk = () => {
		form.validateFields().then((values) => {
			if (editing) {
				setData((prev) => prev.map((item) => (item.key === editing.key ? { ...item, ...values } : item)));
			} else {
				setData([...data, { key: Date.now(), ...values }]);
			}
			setOpen(false);
		});
	};
	const handleDelete = (key: number) => {
		setData(data.filter((item) => item.key !== key));
	};
	const columns = [
		{ title: 'Tên', dataIndex: 'name' },
		{ title: 'Rating', dataIndex: 'rating' },
		{
			title: 'Hành động',
			render: (_: any, record: Destination) => (
				<>
					<Button type='link' onClick={() => showModal(record)}>
						Sửa
					</Button>
					<Button danger onClick={() => handleDelete(record.key)}>
						Xóa
					</Button>
				</>
			),
		},
	];
	const totalRevenue = data.reduce((sum, d) => sum + d.foodCost + d.hotelCost + d.transportCost, 0);
	const chartOptions = {
		xaxis: {
			categories: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
		},
	};
	const chartSeries = [
		{
			name: 'Chi phí',
			data: [
				data.reduce((s, d) => s + d.foodCost, 0),
				data.reduce((s, d) => s + d.hotelCost, 0),
				data.reduce((s, d) => s + d.transportCost, 0),
			],
		},
	];
	return (
		<div style={{ padding: 20 }}>
			<h2>Trang quản trị</h2>
			<Button type='primary' onClick={() => showModal()}>
				+ Thêm điểm đến
			</Button>
			<Table columns={columns} dataSource={data} style={{ marginTop: 20 }} />
			<Modal title={editing ? 'Sửa' : 'Thêm'} visible={open} onOk={handleOk} onCancel={() => setOpen(false)}>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên'>
						<Input />
					</Form.Item>
					<Form.Item name='description' label='Mô tả'>
						<Input />
					</Form.Item>
					<Form.Item name='duration' label='Thời gian (ngày)'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='foodCost' label='Chi phí ăn uống'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='hotelCost' label='Chi phí lưu trú'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='transportCost' label='Chi phí di chuyển'>
						<InputNumber style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='rating' label='Rating'>
						<InputNumber min={1} max={5} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
			<Row gutter={16} style={{ marginTop: 30 }}>
				<Col span={8}>
					<Statistic title='Tổng điểm đến' value={data.length} />
				</Col>
				<Col span={8}>
					<Statistic title='Tổng doanh thu' value={totalRevenue} />
				</Col>
				<Col span={8}>
					<Statistic title='Lịch trình (giả lập)' value={12} />
				</Col>
			</Row>
			<Row style={{ marginTop: 20 }}>
				<Col span={24}>
					<Card title='Thống kê chi phí'>
						<Chart options={chartOptions} series={chartSeries} type='bar' width='100%' />
					</Card>
				</Col>
			</Row>
		</div>
	);
};
export default TrangQuanTri;

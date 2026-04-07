import { useState } from 'react';
import Chart from 'react-apexcharts';
import { Card, InputNumber, Row, Col, Alert, Statistic } from 'antd';

const QuanLyNganSach = () => {
	const [totalBudget, setTotalBudget] = useState<number>(1000);
	const [data, setData] = useState([
		{ type: 'Ăn uống', value: 300 },
		{ type: 'Di chuyển', value: 400 },
		{ type: 'Lưu trú', value: 500 },
	]);
	const totalUsed = data.reduce((sum, item) => sum + item.value, 0);
	const chartOptions = {
		labels: data.map((item) => item.type),
	};
	const chartSeries = data.map((item) => item.value);
	const updateValue = (index: number, value: number) => {
		const newData = [...data];
		newData[index].value = value;
		setData(newData);
	};
	return (
		<div style={{ padding: 20 }}>
			<h2>Quản lý ngân sách</h2>
			<Card style={{ marginBottom: 20 }}>
				<h3>Tổng ngân sách</h3>
				<InputNumber value={totalBudget} onChange={(value) => setTotalBudget(value || 0)} />
			</Card>
			<Row gutter={16}>
				<Col span={8}>
					<Statistic title='Tổng' value={totalBudget} />
				</Col>
				<Col span={8}>
					<Statistic title='Đã dùng' value={totalUsed} />
				</Col>
				<Col span={8}>
					<Statistic title='Còn lại' value={totalBudget - totalUsed} />
				</Col>
			</Row>
			{totalUsed > totalBudget && <Alert message='Vượt ngân sách!' type='error' showIcon style={{ marginTop: 20 }} />}
			<Row gutter={16} style={{ marginTop: 20 }}>
				<Col xs={24} md={12}>
					<Card title='Biểu đồ'>
						<Chart options={chartOptions} series={chartSeries} type='pie' width='100%' />
					</Card>
				</Col>
				<Col xs={24} md={12}>
					<Card title='Chỉnh sửa'>
						{data.map((item, index) => (
							<div key={index} style={{ marginBottom: 10 }}>
								{item.type}: <InputNumber value={item.value} onChange={(value) => updateValue(index, value || 0)} />
							</div>
						))}
					</Card>
				</Col>
			</Row>
		</div>
	);
};
export default QuanLyNganSach;

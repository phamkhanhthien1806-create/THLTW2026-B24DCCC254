import { useEffect, useState } from 'react';
import Chart from 'react-apexcharts';
import { Card, Row, Col } from 'antd';

interface DangKy {
	id: number;
	clbId: number;
	trangThai: 'Pending' | 'Approved' | 'Rejected';
}

export default function BaoCaoPage() {
	const [dangKy, setDangKy] = useState<DangKy[]>([]);
	const [club, setClub] = useState<any[]>([]);

	useEffect(() => {
		setDangKy(JSON.parse(localStorage.getItem('dangky') || '[]'));
		setClub(JSON.parse(localStorage.getItem('club') || '[]'));
	}, []);
	const tongCLB = club.length;
	const pending = dangKy.filter((i) => i.trangThai === 'Pending').length;
	const approved = dangKy.filter((i) => i.trangThai === 'Approved').length;
	const rejected = dangKy.filter((i) => i.trangThai === 'Rejected').length;
	const categories = club.map((c) => c.ten);
	const pendingData = club.map((c) => dangKy.filter((i) => i.clbId === c.id && i.trangThai === 'Pending').length);
	const approvedData = club.map((c) => dangKy.filter((i) => i.clbId === c.id && i.trangThai === 'Approved').length);
	const rejectedData = club.map((c) => dangKy.filter((i) => i.clbId === c.id && i.trangThai === 'Rejected').length);
	const chartOptions = {
		chart: {
			type: 'bar' as const,
		},
		xaxis: {
			categories,
		},
		plotOptions: {
			bar: {
				horizontal: false,
				columnWidth: '50%',
			},
		},
	};

	const chartSeries = [
		{ name: 'Pending', data: pendingData },
		{ name: 'Approved', data: approvedData },
		{ name: 'Rejected', data: rejectedData },
	];

	return (
		<div>
			<h2>Báo cáo & Thống kê</h2>
			<Row gutter={16} style={{ marginBottom: 20 }}>
				<Col span={6}>
					<Card title='Số CLB'>{tongCLB}</Card>
				</Col>
				<Col span={6}>
					<Card title='Pending'>{pending}</Card>
				</Col>
				<Col span={6}>
					<Card title='Approved'>{approved}</Card>
				</Col>
				<Col span={6}>
					<Card title='Rejected'>{rejected}</Card>
				</Col>
			</Row>
			<Card title='Thống kê đơn theo CLB'>
				<Chart options={chartOptions} series={chartSeries} type='bar' height={350} />
			</Card>
		</div>
	);
}

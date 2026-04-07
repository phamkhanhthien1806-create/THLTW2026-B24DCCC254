import { useState } from 'react';
import { Select, Button, List, Card, Row, Col } from 'antd';

const { Option } = Select;
interface DiaDiem {
	id: number;
	name: string;
	price: number;
}
const cacDiaDiemDuLich: DiaDiem[] = [
	{ id: 1, name: 'Đà Nẵng', price: 200 },
	{ id: 2, name: 'Sa Pa', price: 150 },
	{ id: 3, name: 'Hà Nội', price: 100 },
	{ id: 4, name: 'Phú Quốc', price: 300 },
];
interface DayPlan {
	day: number;
	places: DiaDiem[];
}
const LichTrinh = () => {
	const [selected, setSelected] = useState<number | null>(null);
	const [plans, setPlans] = useState<DayPlan[]>([{ day: 1, places: [] }]);
	const addDay = () => {
		setPlans([...plans, { day: plans.length + 1, places: [] }]);
	};
	const addPlace = (dayIndex: number) => {
		if (!selected) return;
		const place = cacDiaDiemDuLich.find((d) => d.id === selected);
		if (!place) return;
		const newPlans = [...plans];
		newPlans[dayIndex].places.push(place);
		setPlans(newPlans);
	};
	const removePlace = (dayIndex: number, placeIndex: number) => {
		const newPlans = [...plans];
		newPlans[dayIndex].places.splice(placeIndex, 1);
		setPlans(newPlans);
	};
	const moveUp = (dayIndex: number, placeIndex: number) => {
		if (placeIndex === 0) return;
		const newPlans = [...plans];
		const temp = newPlans[dayIndex].places[placeIndex];
		newPlans[dayIndex].places[placeIndex] = newPlans[dayIndex].places[placeIndex - 1];
		newPlans[dayIndex].places[placeIndex - 1] = temp;
		setPlans(newPlans);
	};
	const moveDown = (dayIndex: number, placeIndex: number) => {
		const list = plans[dayIndex].places;
		if (placeIndex === list.length - 1) return;
		const newPlans = [...plans];
		const temp = newPlans[dayIndex].places[placeIndex];
		newPlans[dayIndex].places[placeIndex] = newPlans[dayIndex].places[placeIndex + 1];
		newPlans[dayIndex].places[placeIndex + 1] = temp;
		setPlans(newPlans);
	};
	const chiPhi = plans.reduce((sum, day) => {
		return sum + day.places.reduce((s, p) => s + p.price, 0);
	}, 0);
	const thoiGian = plans.reduce((sum, day) => sum + day.places.length, 0) * 30;
	return (
		<div style={{ padding: 20 }}>
			<h2>Tạo lịch trình du lịch</h2>
			<Row gutter={16}>
				<Col xs={24} md={12}>
					<Select placeholder='Chọn điểm đến' style={{ width: '100%' }} onChange={(value) => setSelected(value)}>
						{cacDiaDiemDuLich.map((d) => (
							<Option key={d.id} value={d.id}>
								{d.name} (${d.price})
							</Option>
						))}
					</Select>
				</Col>
				<Col>
					<Button type='primary' onClick={addDay}>
						+ Thêm ngày
					</Button>
				</Col>
			</Row>
			<Row gutter={[16, 16]} style={{ marginTop: 20 }}>
				{plans.map((day, dayIndex) => (
					<Col xs={24} md={12} key={day.day}>
						<Card title={`Ngày ${day.day}`}>
							<Button type='dashed' onClick={() => addPlace(dayIndex)} style={{ marginBottom: 10 }}>
								+ Thêm địa điểm
							</Button>
							<List
								dataSource={day.places}
								renderItem={(item, placeIndex) => (
									<List.Item
										actions={[
											<Button onClick={() => moveUp(dayIndex, placeIndex)}>↑</Button>,
											<Button onClick={() => moveDown(dayIndex, placeIndex)}>↓</Button>,
											<Button danger onClick={() => removePlace(dayIndex, placeIndex)}>
												Xóa
											</Button>,
										]}
									>
										{item.name} - ${item.price}
									</List.Item>
								)}
							/>
						</Card>
					</Col>
				))}
			</Row>
			<Card style={{ marginTop: 20 }}>
				<h3>Tổng ngân sách: ${chiPhi}</h3>
				<h3>Thời gian di chuyển: {thoiGian} phút</h3>
			</Card>
		</div>
	);
};

export default LichTrinh;

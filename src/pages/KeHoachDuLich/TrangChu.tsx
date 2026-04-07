import { useState } from 'react';
import { Card, Row, Col, Select, Rate, Slider } from 'antd';

const { Option } = Select;

interface DiaDiem {
	id: number;
	name: string;
	type: string;
	price: number;
	rating: number;
	image: string;
}

const data: DiaDiem[] = [
	{
		id: 1,
		name: 'Đà Nẵng',
		type: 'biển',
		price: 200,
		rating: 4,
		image:
			'https://lh5.googleusercontent.com/lh0jVbnhSIZtuSGtOCDL0GGxqZc-xx5KJ9KkS5Fto51tDkQ8gR1fx63fG3OiCTRcz3OrvZPsa3og7_Nxu6ZX7E0uwCk_WIC7xceJX_mlEwNiacv3A0GBAZgrgGAE6W4T5zdTdHWHNeUBXT7WbqfVaxk',
	},
	{
		id: 2,
		name: 'Sa Pa',
		type: 'núi',
		price: 150,
		rating: 5,
		image: 'https://cdn3.ivivu.com/2012/08/du-lich-sa-pa-cam-nang-tu-a-den-z-iVIVU.com-9-1024x680.jpg',
	},
	{
		id: 3,
		name: 'Hà Nội',
		type: 'thành phố',
		price: 100,
		rating: 4,
		image: 'https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/04/anh-ha-noi.jpg',
	},
	{
		id: 4,
		name: 'Phú Quốc',
		type: 'biển',
		price: 300,
		rating: 5,
		image: 'https://statics.vntrip.vn/data-v2/data-guide/img_content/1470302452_anh-2.jpg',
	},
];

const TrangChu = () => {
	const [typeFilter, setTypeFilter] = useState<string | undefined>();
	const [priceFilter, setPriceFilter] = useState<number[]>([0, 500]);
	const [sortType, setSortType] = useState<string>('');

	const filteredData = data.filter((item) => {
		return (!typeFilter || item.type === typeFilter) && item.price >= priceFilter[0] && item.price <= priceFilter[1];
	});
	const sortedData = [...filteredData].sort((a, b) => {
		if (sortType === 'price-asc') return a.price - b.price;
		if (sortType === 'price-desc') return b.price - a.price;
		if (sortType === 'rating-desc') return b.rating - a.rating;
		return 0;
	});
	return (
		<div style={{ padding: 20 }}>
			<h2>Khám phá điểm đến</h2>

			<Row gutter={[16, 16]}>
				<Col xs={24} md={8}>
					<Select
						placeholder='Chọn loại hình'
						style={{ width: '100%' }}
						allowClear
						onChange={(value) => setTypeFilter(value)}
					>
						<Option value='biển'>Biển</Option>
						<Option value='núi'>Núi</Option>
						<Option value='thành phố'>Thành phố</Option>
					</Select>
				</Col>
				<Col xs={24} md={8}>
					<Slider
						range
						min={0}
						max={500}
						defaultValue={[0, 500]}
						onChange={(value) => setPriceFilter(value as number[])}
					/>
				</Col>
				<Col xs={24} md={8}>
					<Select placeholder='Sắp xếp' style={{ width: '100%' }} onChange={(value) => setSortType(value)}>
						<Option value='price-asc'>Giá tăng dần</Option>
						<Option value='price-desc'>Giá giảm dần</Option>
						<Option value='rating-desc'>Rating cao nhất</Option>
					</Select>
				</Col>
			</Row>
			<Row gutter={[16, 16]} style={{ marginTop: 20 }}>
				{sortedData.map((item) => (
					<Col xs={24} sm={12} md={8} lg={6} key={item.id}>
						<Card
							hoverable
							cover={<img alt={item.name} src={item.image} style={{ height: 200, objectFit: 'cover' }} />}
						>
							<h3>{item.name}</h3>
							<p>Loại: {item.type}</p>
							<p>Giá: ${item.price}</p>
							<Rate disabled defaultValue={item.rating} />
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
};
export default TrangChu;

import { useState, useEffect } from 'react';
import { Table, Input, Button, Select, message, Popconfirm } from 'antd';

interface FieldConfig {
	id: number;
	ten: string;
	kieu: 'string' | 'number' | 'date';
}

const CauHinhBieuMauPhuLucVanBang = () => {
	const [data, setData] = useState<FieldConfig[]>([]);
	const [ten, setTen] = useState('');
	const [kieu, setKieu] = useState<'string' | 'number' | 'date'>('string');

	useEffect(() => {
		const d = localStorage.getItem('cauhinh');
		if (d) setData(JSON.parse(d));
	}, []);

	useEffect(() => {
		localStorage.setItem('cauhinh', JSON.stringify(data));
	}, [data]);

	const add = () => {
		if (!ten) {
			message.error('Nhập tên field');
			return;
		}

		const exist = data.find((item) => item.ten === ten);
		if (exist) {
			message.error('Field đã tồn tại');
			return;
		}

		setData([
			...data,
			{
				id: Date.now(),
				ten,
				kieu,
			},
		]);

		setTen('');
		setKieu('string');
	};

	const remove = (id: number) => {
		setData(data.filter((item) => item.id !== id));
	};

	return (
		<div>
			<Input placeholder='Tên field' value={ten} onChange={(e) => setTen(e.target.value)} />

			<Select value={kieu} onChange={setKieu}>
				<Select.Option value='string'>String</Select.Option>
				<Select.Option value='number'>Number</Select.Option>
				<Select.Option value='date'>Date</Select.Option>
			</Select>

			<Button onClick={add} type='primary'>
				Thêm
			</Button>

			<Table
				rowKey='id'
				dataSource={data}
				columns={[
					{ title: 'Tên', dataIndex: 'ten' },
					{ title: 'Kiểu', dataIndex: 'kieu' },
					{
						title: 'Hành động',
						render: (_: any, record: FieldConfig) => (
							<Popconfirm title='Xóa field?' onConfirm={() => remove(record.id)}>
								<Button danger type='primary'>
									Xóa
								</Button>
							</Popconfirm>
						),
					},
				]}
			/>
		</div>
	);
};

export default CauHinhBieuMauPhuLucVanBang;

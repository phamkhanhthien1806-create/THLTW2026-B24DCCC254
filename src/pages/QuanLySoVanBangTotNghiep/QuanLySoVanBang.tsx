import { useState, useEffect } from 'react';
import { Table, Button, Input, message, Popconfirm, Space } from 'antd';

interface SoVanBang {
	id: number;
	nam: number;
	soHienTai: number;
}

const QuanLySoVanBang = () => {
	const [data, setData] = useState<SoVanBang[]>([]);
	const [nam, setNam] = useState<number>();

	useEffect(() => {
		const d = localStorage.getItem('sovanbang');
		if (d) setData(JSON.parse(d));
	}, []);
	useEffect(() => {
		localStorage.setItem('sovanbang', JSON.stringify(data));
	}, [data]);

	const themSo = () => {
		if (nam === undefined) {
			message.error('Vui lòng nhập năm');
			return;
		}

		const trungThoiGian = data.find((item) => item.nam === nam);
		if (trungThoiGian) {
			message.error('Năm này đã có sổ !');
			return;
		}

		const newSo: SoVanBang = {
			id: Date.now(),
			nam,
			soHienTai: 0,
		};
		setData([...data, newSo]);
		setNam(undefined);
	};

	const resetSo = (id: number) => {
		const newData = data.map((item) => (item.id === id ? { ...item, soHienTai: 0 } : item));

		setData(newData);
		message.success('Đã reset số vào sổ');
	};

	const deleteSo = (id: number) => {
		const newData = data.filter((item) => item.id !== id);
		setData(newData);
		message.success('Đã xóa sổ');
	};
	return (
		<div>
			<Input type='number' placeholder='Năm' value={nam} onChange={(e) => setNam(Number(e.target.value))} />

			<Button onClick={themSo} type='primary'>
				Thêm sổ
			</Button>

			<Table
				rowKey='id'
				dataSource={data}
				columns={[
					{ title: 'Năm', dataIndex: 'nam' },
					{ title: 'Số hiện tại', dataIndex: 'soHienTai' },
					{
						title: 'Hành động',
						render: (_: any, record: SoVanBang) => (
							<Space style={{ width: '100%', justifyContent: 'center' }}>
								<Popconfirm title='Reset số?' onConfirm={() => resetSo(record.id)}>
									<Button type='primary'>Reset</Button>
								</Popconfirm>
								<Popconfirm title='Xóa sổ?' onConfirm={() => deleteSo(record.id)}>
									<Button type='primary'>Xóa</Button>
								</Popconfirm>
							</Space>
						),
					},
				]}
			/>
		</div>
	);
};
export default QuanLySoVanBang;

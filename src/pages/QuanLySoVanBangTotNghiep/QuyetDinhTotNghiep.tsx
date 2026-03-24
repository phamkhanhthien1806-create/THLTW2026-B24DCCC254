import { useState, useEffect } from 'react';
import { Table, Input, Button, DatePicker, Select, message, Popconfirm } from 'antd';

interface SoVanBang {
	id: number;
	nam: number;
	soHienTai: number;
}

interface QuyetDinh {
	id: number;
	soQD: string;
	ngay: string;
	trichYeu: string;
	soLanTraCuu: number;
	soVanBangId: number;
}

const QuyetDinhTotNghiep = () => {
	const [data, setData] = useState<QuyetDinh[]>([]);
	const [soList, setSoList] = useState<SoVanBang[]>([]);

	const [soQD, setSoQD] = useState('');
	const [ngay, setNgay] = useState<any>(null);
	const [trichYeu, setTrichYeu] = useState('');
	const [soVanBangId, setSoVanBangId] = useState<number>();

	useEffect(() => {
		const d = localStorage.getItem('qd');
		if (d) setData(JSON.parse(d));

		const so = localStorage.getItem('sovanbang');
		if (so) setSoList(JSON.parse(so));
	}, []);

	useEffect(() => {
		localStorage.setItem('qd', JSON.stringify(data));
	}, [data]);

	const add = () => {
		if (!soQD || !ngay || !soVanBangId) {
			message.error('Vui lòng nhập đầy đủ thông tin');
			return;
		}

		const exist = data.find((item) => item.soQD === soQD);
		if (exist) {
			message.error('Số quyết định đã tồn tại');
			return;
		}

		const newQD: QuyetDinh = {
			id: Date.now(),
			soQD,
			ngay: ngay.format('YYYY-MM-DD'),
			trichYeu,
			soLanTraCuu: 0,
			soVanBangId,
		};

		setData([...data, newQD]);

		setSoQD('');
		setNgay(null);
		setTrichYeu('');
		setSoVanBangId(undefined);
	};

	const deleteQD = (id: number) => {
		const newData = data.filter((item) => item.id !== id);
		setData(newData);
		message.success('Đã xóa quyết định');
	};

	return (
		<div>
			<div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
				<Input
					placeholder='Số quyết định'
					value={soQD}
					onChange={(e) => setSoQD(e.target.value)}
					style={{ width: 200 }}
				/>

				<DatePicker value={ngay} onChange={(value) => setNgay(value)} />

				<Input
					placeholder='Trích yếu'
					value={trichYeu}
					onChange={(e) => setTrichYeu(e.target.value)}
					style={{ width: 200 }}
				/>

				<Select
					placeholder='Chọn sổ văn bằng'
					value={soVanBangId}
					onChange={(value) => setSoVanBangId(value)}
					style={{ width: 200 }}
					options={soList.map((so) => ({
						value: so.id,
						label: `Năm ${so.nam}`,
					}))}
				/>

				<Button type='primary' onClick={add}>
					Thêm
				</Button>
			</div>

			<Table
				rowKey='id'
				dataSource={data}
				columns={[
					{ title: 'Số QĐ', dataIndex: 'soQD' },
					{ title: 'Ngày', dataIndex: 'ngay' },
					{ title: 'Trích yếu', dataIndex: 'trichYeu' },

					{
						title: 'Sổ văn bằng',
						render: (_: any, record: QuyetDinh) => {
							const so = soList.find((s) => s.id === record.soVanBangId);
							return so ? `Năm ${so.nam}` : '';
						},
					},

					{ title: 'Lượt tra cứu', dataIndex: 'soLanTraCuu' },

					{
						title: 'Hành động',
						render: (_: any, record: QuyetDinh) => (
							<Popconfirm title='Xóa quyết định?' onConfirm={() => deleteQD(record.id)}>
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

export default QuyetDinhTotNghiep;

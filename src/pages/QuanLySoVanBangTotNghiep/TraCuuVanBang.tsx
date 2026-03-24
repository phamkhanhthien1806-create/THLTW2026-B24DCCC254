import { useState, useEffect } from 'react';
import { Table, Input, Button, DatePicker, message } from 'antd';

interface VanBang {
	id: number;
	soVaoSo: number;
	soHieu: string;
	maSV: string;
	hoTen: string;
	ngaySinh: string;
	quyetDinhId: number;
	extra: any;
}

interface QuyetDinh {
	id: number;
	soQD: string;
	soLanTraCuu: number;
}

const TraCuuVanBang = () => {
	const [data, setData] = useState<VanBang[]>([]);
	const [qdList, setQdList] = useState<QuyetDinh[]>([]);
	const [result, setResult] = useState<VanBang[]>([]);
	const [soHieu, setSoHieu] = useState('');
	const [soVaoSo, setSoVaoSo] = useState('');
	const [maSV, setMaSV] = useState('');
	const [hoTen, setHoTen] = useState('');
	const [ngaySinh, setNgaySinh] = useState<any>(null);

	useEffect(() => {
		const vb = localStorage.getItem('vanbang');
		if (vb) setData(JSON.parse(vb));

		const qd = localStorage.getItem('qd');
		if (qd) setQdList(JSON.parse(qd));
	}, []);
	const search = () => {
		let count = 0;
		if (soHieu) count++;
		if (soVaoSo) count++;
		if (maSV) count++;
		if (hoTen) count++;
		if (ngaySinh) count++;

		if (count < 2) {
			message.error('Nhập ít nhất 2 điều kiện');
			return;
		}

		let filtered = data.filter((item) => {
			return (
				(!soHieu || item.soHieu.includes(soHieu)) &&
				(!soVaoSo || item.soVaoSo === Number(soVaoSo)) &&
				(!maSV || item.maSV.includes(maSV)) &&
				(!hoTen || item.hoTen.toLowerCase().includes(hoTen.toLowerCase())) &&
				(!ngaySinh || item.ngaySinh === ngaySinh.format('YYYY-MM-DD'))
			);
		});

		setResult(filtered);
		if (filtered.length > 0) {
			const qdClone = [...qdList];

			filtered.forEach((vb) => {
				const qd = qdClone.find((q) => q.id === vb.quyetDinhId);
				if (qd) qd.soLanTraCuu += 1;
			});

			setQdList(qdClone);
			localStorage.setItem('qd', JSON.stringify(qdClone));
		}
	};

	return (
		<div>
			<div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
				<Input placeholder='Số hiệu' onChange={(e) => setSoHieu(e.target.value)} />
				<Input placeholder='Số vào sổ' onChange={(e) => setSoVaoSo(e.target.value)} />
				<Input placeholder='Mã SV' onChange={(e) => setMaSV(e.target.value)} />
				<Input placeholder='Họ tên' onChange={(e) => setHoTen(e.target.value)} />
				<DatePicker onChange={setNgaySinh} />

				<Button type='primary' onClick={search}>
					Tra cứu
				</Button>
			</div>
			<Table
				rowKey='id'
				dataSource={result}
				columns={[
					{ title: 'Số vào sổ', dataIndex: 'soVaoSo' },
					{ title: 'Số hiệu', dataIndex: 'soHieu' },
					{ title: 'Mã SV', dataIndex: 'maSV' },
					{ title: 'Họ tên', dataIndex: 'hoTen' },
					{ title: 'Ngày sinh', dataIndex: 'ngaySinh' },
					{
						title: 'Số QĐ',
						render: (_: any, record: VanBang) => {
							const qd = qdList.find((q) => q.id === record.quyetDinhId);
							return qd ? qd.soQD : '';
						},
					},
				]}
			/>
		</div>
	);
};

export default TraCuuVanBang;

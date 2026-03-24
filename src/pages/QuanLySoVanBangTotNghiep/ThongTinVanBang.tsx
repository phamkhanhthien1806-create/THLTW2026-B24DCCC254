import { useState, useEffect } from 'react';
import { Table, Input, Button, Select, DatePicker, message } from 'antd';

interface SoVanBang {
	id: number;
	nam: number;
	soHienTai: number;
}

interface QuyetDinh {
	id: number;
	soQD: string;
	soVanBangId: number;
}

interface FieldConfig {
	id: number;
	ten: string;
	kieu: 'string' | 'number' | 'date';
}

interface VanBang {
	id: number;
	soVaoSo: number;
	soHieu: string;
	maSV: string;
	hoTen: string;
	ngaySinh: string;
	soVanBangId: number;
	quyetDinhId: number;
	extra: any;
}

const ThongTinVanBang = () => {
	const [data, setData] = useState<VanBang[]>([]);
	const [soList, setSoList] = useState<SoVanBang[]>([]);
	const [qdList, setQdList] = useState<QuyetDinh[]>([]);
	const [fields, setFields] = useState<FieldConfig[]>([]);

	const [soVanBangId, setSoVanBangId] = useState<number>();
	const [quyetDinhId, setQuyetDinhId] = useState<number>();

	const [soHieu, setSoHieu] = useState('');
	const [maSV, setMaSV] = useState('');
	const [hoTen, setHoTen] = useState('');
	const [ngaySinh, setNgaySinh] = useState<any>(null);

	const [extra, setExtra] = useState<any>({});

	useEffect(() => {
		const vb = localStorage.getItem('vanbang');
		if (vb) setData(JSON.parse(vb));

		const so = localStorage.getItem('sovanbang');
		if (so) setSoList(JSON.parse(so));

		const qd = localStorage.getItem('qd');
		if (qd) setQdList(JSON.parse(qd));

		const f = localStorage.getItem('cauhinh');
		if (f) setFields(JSON.parse(f));
	}, []);

	useEffect(() => {
		localStorage.setItem('vanbang', JSON.stringify(data));
	}, [data]);

	const handleExtraChange = (key: string, value: any) => {
		setExtra({
			...extra,
			[key]: value,
		});
	};

	const add = () => {
		if (!soVanBangId || !quyetDinhId || !soHieu || !maSV || !hoTen || !ngaySinh) {
			message.error('Nhập đầy đủ thông tin');
			return;
		}

		const soListClone = [...soList];
		const so = soListClone.find((s) => s.id === soVanBangId);

		if (!so) return;

		so.soHienTai += 1;

		localStorage.setItem('sovanbang', JSON.stringify(soListClone));
		setSoList(soListClone);

		const newVB: VanBang = {
			id: Date.now(),
			soVaoSo: so.soHienTai,
			soHieu,
			maSV,
			hoTen,
			ngaySinh: ngaySinh.format('YYYY-MM-DD'),
			soVanBangId,
			quyetDinhId,
			extra,
		};

		setData([...data, newVB]);

		setSoHieu('');
		setMaSV('');
		setHoTen('');
		setNgaySinh(null);
		setExtra({});
	};

	return (
		<div>
			<div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
				<Select
					placeholder='Chọn sổ'
					value={soVanBangId}
					onChange={setSoVanBangId}
					options={soList.map((s) => ({
						value: s.id,
						label: `Năm ${s.nam}`,
					}))}
					style={{ width: 150 }}
				/>

				<Select
					placeholder='Chọn quyết định'
					value={quyetDinhId}
					onChange={setQuyetDinhId}
					options={qdList
						.filter((q) => q.soVanBangId === soVanBangId)
						.map((q) => ({
							value: q.id,
							label: q.soQD,
						}))}
					style={{ width: 150 }}
				/>

				<Input placeholder='Số hiệu' value={soHieu} onChange={(e) => setSoHieu(e.target.value)} />
				<Input placeholder='Mã SV' value={maSV} onChange={(e) => setMaSV(e.target.value)} />
				<Input placeholder='Họ tên' value={hoTen} onChange={(e) => setHoTen(e.target.value)} />

				<DatePicker onChange={(v) => setNgaySinh(v)} />

				{fields.map((f) => {
					if (f.kieu === 'string') {
						return <Input key={f.id} placeholder={f.ten} onChange={(e) => handleExtraChange(f.ten, e.target.value)} />;
					}
					if (f.kieu === 'number') {
						return (
							<Input
								key={f.id}
								type='number'
								placeholder={f.ten}
								onChange={(e) => handleExtraChange(f.ten, Number(e.target.value))}
							/>
						);
					}
					if (f.kieu === 'date') {
						return <DatePicker key={f.id} onChange={(v) => handleExtraChange(f.ten, v?.format('YYYY-MM-DD'))} />;
					}
				})}

				<Button type='primary' onClick={add}>
					Thêm
				</Button>
			</div>
			<Table
				rowKey='id'
				dataSource={data}
				columns={[
					{ title: 'Số vào sổ', dataIndex: 'soVaoSo' },
					{ title: 'Số hiệu', dataIndex: 'soHieu' },
					{ title: 'Mã SV', dataIndex: 'maSV' },
					{ title: 'Họ tên', dataIndex: 'hoTen' },
				]}
			/>
		</div>
	);
};

export default ThongTinVanBang;

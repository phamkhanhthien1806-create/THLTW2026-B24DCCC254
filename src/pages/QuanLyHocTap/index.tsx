import { useEffect, useState } from 'react';
import {
	Button,
	Form,
	Input,
	Modal,
	Popconfirm,
	Space,
	Table,
	Typography,
	Select,
	DatePicker,
	InputNumber,
	Tabs,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';

const { Title } = Typography;
const { TabPane } = Tabs;

type Ma = string;

interface DanhMucMon {
	id: Ma;
	ten: string;
}

interface LichHoc {
	id: Ma;
	idMon: Ma;
	thoiGian: string;
	thoiLuong: number;
	noiDung: string;
	ghiChu: string;
}

const KHOA_MON = 'qlht_mon';
const KHOA_LICH = 'qlht_lich';

function taoId() {
	return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export default function QuanLyHocTap() {
	const [danhMuc, setDanhMuc] = useState<DanhMucMon[]>([]);
	const [lichHoc, setLichHoc] = useState<LichHoc[]>([]);
	const [modalMon, setModalMon] = useState(false);
	const [modalLich, setModalLich] = useState(false);
	const [monDangSua, setMonDangSua] = useState<DanhMucMon | null>(null);
	const [lichDangSua, setLichDangSua] = useState<LichHoc | null>(null);

	const [formMon] = Form.useForm();
	const [formLich] = Form.useForm();

	useEffect(() => {
		const monRaw = localStorage.getItem(KHOA_MON);
		const lichRaw = localStorage.getItem(KHOA_LICH);

		let dsMon: DanhMucMon[] = [];
		let dsLich: LichHoc[] = [];

		if (monRaw) {
			dsMon = JSON.parse(monRaw);
		} else {
			dsMon = [
				{ id: taoId(), ten: 'Toán' },
				{ id: taoId(), ten: 'Văn' },
				{ id: taoId(), ten: 'Anh' },
				{ id: taoId(), ten: 'Khoa học' },
				{ id: taoId(), ten: 'Công nghệ' },
			];
			localStorage.setItem(KHOA_MON, JSON.stringify(dsMon));
		}

		if (lichRaw) {
			dsLich = JSON.parse(lichRaw);
		} else if (dsMon.length > 0) {
			const thoiGianCoSo = moment().startOf('day').hour(19).minute(0);
			dsLich = [
				{
					id: taoId(),
					idMon: dsMon[0].id,
					thoiGian: thoiGianCoSo.clone().toISOString(),
					thoiLuong: 1.5,
					noiDung: 'Ôn tập hàm số bậc hai',
					ghiChu: 'Làm thêm 3 bài tập nâng cao',
				},
				{
					id: taoId(),
					idMon: dsMon[2].id,
					thoiGian: thoiGianCoSo.clone().add(1, 'day').toISOString(),
					thoiLuong: 1,
					noiDung: 'Luyện nghe tiếng Anh chủ đề Travel',
					ghiChu: 'Ghi lại từ mới',
				},
			];
			localStorage.setItem(KHOA_LICH, JSON.stringify(dsLich));
		}

		setDanhMuc(dsMon);
		setLichHoc(dsLich);
	}, []);

	const luuMonLocal = (ds: DanhMucMon[]) => {
		setDanhMuc(ds);
		localStorage.setItem(KHOA_MON, JSON.stringify(ds));
	};

	const luuLichLocal = (ds: LichHoc[]) => {
		setLichHoc(ds);
		localStorage.setItem(KHOA_LICH, JSON.stringify(ds));
	};

	const luuMon = async () => {
		const giaTri = await formMon.validateFields();

		if (!monDangSua) {
			luuMonLocal([{ id: taoId(), ten: giaTri.ten }, ...danhMuc]);
		} else {
			luuMonLocal(danhMuc.map((m) => (m.id === monDangSua.id ? { ...m, ten: giaTri.ten } : m)));
		}

		setModalMon(false);
	};

	const xoaMon = (id: Ma) => {
		luuMonLocal(danhMuc.filter((m) => m.id !== id));
	};

	const luuLich = async () => {
		const giaTri = await formLich.validateFields();

		const duLieu: LichHoc = {
			id: lichDangSua ? lichDangSua.id : taoId(),
			idMon: giaTri.idMon,
			thoiGian: giaTri.thoiGian.toISOString(),
			thoiLuong: giaTri.thoiLuong,
			noiDung: giaTri.noiDung,
			ghiChu: giaTri.ghiChu || '',
		};

		if (!lichDangSua) {
			luuLichLocal([duLieu, ...lichHoc]);
		} else {
			luuLichLocal(lichHoc.map((l) => (l.id === lichDangSua.id ? duLieu : l)));
		}

		setModalLich(false);
	};

	const xoaLich = (id: Ma) => {
		luuLichLocal(lichHoc.filter((l) => l.id !== id));
	};

	const cotLich: ColumnsType<LichHoc> = [
		{
			title: 'Môn học',
			render: (_, record) => danhMuc.find((m) => m.id === record.idMon)?.ten || '',
		},
		{
			title: 'Thời gian',
			render: (_, record) => moment(record.thoiGian).format('DD/MM/YYYY HH:mm'),
		},
		{
			title: 'Thời lượng (giờ)',
			dataIndex: 'thoiLuong',
		},
		{
			title: 'Nội dung',
			dataIndex: 'noiDung',
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
		},
		{
			title: 'Thao tác',
			align: 'center',
			render: (_, record) => (
				<Space>
					<Button
						type='primary'
						onClick={() => {
							setLichDangSua(record);
							formLich.setFieldsValue({
								...record,
								thoiGian: moment(record.thoiGian),
							});
							setModalLich(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm title='Xóa?' onConfirm={() => xoaLich(record.id)}>
						<Button type='primary'>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Title level={3}>Quản lý học tập</Title>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Danh mục môn' key='1'>
					<Button
						type='primary'
						onClick={() => {
							setMonDangSua(null);
							formMon.resetFields();
							setModalMon(true);
						}}
					>
						Thêm môn
					</Button>

					<Table
						rowKey='id'
						dataSource={danhMuc}
						columns={[
							{ title: 'Tên môn', dataIndex: 'ten' },
							{
								title: 'Thao tác',
								align: 'center',
								render: (_, r) => (
									<Space>
										<Button
											type='primary'
											onClick={() => {
												setMonDangSua(r);
												formMon.setFieldsValue(r);
												setModalMon(true);
											}}
										>
											Sửa
										</Button>
										<Popconfirm title='Xóa?' onConfirm={() => xoaMon(r.id)}>
											<Button type='primary'>Xóa</Button>
										</Popconfirm>
									</Space>
								),
							},
						]}
					/>
				</TabPane>

				<TabPane tab='Tiến độ học tập' key='2'>
					<Button
						type='primary'
						onClick={() => {
							setLichDangSua(null);
							formLich.resetFields();
							setModalLich(true);
						}}
					>
						Thêm lịch học
					</Button>

					<Table rowKey='id' dataSource={lichHoc} columns={cotLich} />
				</TabPane>
			</Tabs>

			<Modal visible={modalMon} onOk={luuMon} onCancel={() => setModalMon(false)} destroyOnClose>
				<Form form={formMon} layout='vertical'>
					<Form.Item name='ten' label='Tên môn' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
				</Form>
			</Modal>

			<Modal visible={modalLich} onOk={luuLich} onCancel={() => setModalLich(false)} destroyOnClose>
				<Form form={formLich} layout='vertical'>
					<Form.Item name='idMon' label='Môn học' rules={[{ required: true }]}>
						<Select>
							{danhMuc.map((m) => (
								<Select.Option key={m.id} value={m.id}>
									{m.ten}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name='thoiGian' label='Thời gian' rules={[{ required: true }]}>
						<DatePicker showTime style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item name='thoiLuong' label='Thời lượng (giờ)' rules={[{ required: true }]}>
						<InputNumber min={0.5} style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item name='noiDung' label='Nội dung' rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Form.Item name='ghiChu' label='Ghi chú'>
						<Input />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
}

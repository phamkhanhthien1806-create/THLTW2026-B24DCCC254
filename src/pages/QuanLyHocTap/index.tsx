import { useEffect, useMemo, useState } from 'react';
import {
	Button,
	Form,
	Input,
	Modal,
	Popconfirm,
	Space,
	Table,
	Tag,
	Typography,
	Select,
	DatePicker,
	InputNumber,
	Tabs,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { MonthPicker } = DatePicker;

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

/** Mục tiêu học tập theo tháng (thêm chức năng này) */
interface MucTieuThang {
	khoaThang: string;
	tongGio: number;
	theoMon: Record<Ma, number>;
}

const KHOA_MON = 'qlht_mon';
const KHOA_LICH = 'qlht_lich';
const KHOA_MUC_TIEU = 'qlht_muc_tieu';

function taoId() {
	return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export default function QuanLyHocTap() {
	const [danhMuc, setDanhMuc] = useState<DanhMucMon[]>([]);
	const [lichHoc, setLichHoc] = useState<LichHoc[]>([]);
	const [mucTieuThang, setMucTieuThang] = useState<Record<string, MucTieuThang>>({});
	const [thangDangChon, setThangDangChon] = useState(moment());

	const [modalMon, setModalMon] = useState(false);
	const [modalLich, setModalLich] = useState(false);
	const [modalMucTieuMon, setModalMucTieuMon] = useState(false);
	const [monDatMucTieu, setMonDatMucTieu] = useState<DanhMucMon | null>(null);

	const [monDangSua, setMonDangSua] = useState<DanhMucMon | null>(null);
	const [lichDangSua, setLichDangSua] = useState<LichHoc | null>(null);

	const [formMon] = Form.useForm();
	const [formLich] = Form.useForm();
	const [formMucTieuTong] = Form.useForm();
	const [formMucTieuMon] = Form.useForm();

	useEffect(() => {
		const monRaw = localStorage.getItem(KHOA_MON);
		const lichRaw = localStorage.getItem(KHOA_LICH);
		const mucTieuRaw = localStorage.getItem(KHOA_MUC_TIEU);

		let dsMon: DanhMucMon[] = [];
		let dsLich: LichHoc[] = [];
		let mucTieu: Record<string, MucTieuThang> = {};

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

		if (mucTieuRaw) {
			mucTieu = JSON.parse(mucTieuRaw);
		} else {
			const khoa = moment().format('YYYY-MM');
			mucTieu = {
				[khoa]: {
					khoaThang: khoa,
					tongGio: 20,
					theoMon: dsMon.length ? { [dsMon[0].id]: 8, [dsMon[2].id]: 6 } : {},
				},
			};
			localStorage.setItem(KHOA_MUC_TIEU, JSON.stringify(mucTieu));
		}

		setDanhMuc(dsMon);
		setLichHoc(dsLich);
		setMucTieuThang(mucTieu);
	}, []);

	const luuMonLocal = (ds: DanhMucMon[]) => {
		setDanhMuc(ds);
		localStorage.setItem(KHOA_MON, JSON.stringify(ds));
	};

	const luuLichLocal = (ds: LichHoc[]) => {
		setLichHoc(ds);
		localStorage.setItem(KHOA_LICH, JSON.stringify(ds));
	};

	const luuMucTieuLocal = (m: Record<string, MucTieuThang>) => {
		setMucTieuThang(m);
		localStorage.setItem(KHOA_MUC_TIEU, JSON.stringify(m));
	};

	const khoaThang = useMemo(() => thangDangChon.format('YYYY-MM'), [thangDangChon]);
	const lichTrongThang = useMemo(
		() => lichHoc.filter((l) => moment(l.thoiGian).format('YYYY-MM') === khoaThang),
		[lichHoc, khoaThang],
	);
	const tongThucTe = useMemo(() => lichTrongThang.reduce((s, l) => s + l.thoiLuong, 0), [lichTrongThang]);
	const tongTheoMon = useMemo(() => {
		const t: Record<Ma, number> = {} as Record<Ma, number>;
		lichTrongThang.forEach((l) => {
			t[l.idMon] = (t[l.idMon] || 0) + l.thoiLuong;
		});
		return t;
	}, [lichTrongThang]);

	const mucTieuHienTai = useMemo((): MucTieuThang => {
		const mt = mucTieuThang[khoaThang];
		if (mt) return mt;
		return { khoaThang, tongGio: 0, theoMon: {} };
	}, [mucTieuThang, khoaThang]);

	useEffect(() => {
		formMucTieuTong.setFieldsValue({ tongGio: mucTieuHienTai.tongGio });
	}, [khoaThang, mucTieuHienTai.tongGio, formMucTieuTong]);

	const duLieuBangMucTieu = useMemo(
		() =>
			danhMuc.map((m) => ({
				mon: m,
				mucTieuGio: mucTieuHienTai.theoMon[m.id] ?? 0,
				thucTeGio: tongTheoMon[m.id] ?? 0,
			})),
		[danhMuc, mucTieuHienTai.theoMon, tongTheoMon],
	);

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

	const luuMucTieuTong = async () => {
		const { tongGio } = await formMucTieuTong.validateFields();
		const next = { ...mucTieuThang, [khoaThang]: { ...mucTieuHienTai, tongGio: Number(tongGio) || 0 } };
		luuMucTieuLocal(next);
		formMucTieuTong.resetFields();
	};

	const moDatMucTieuMon = (m: DanhMucMon) => {
		setMonDatMucTieu(m);
		formMucTieuMon.setFieldsValue({ soGio: mucTieuHienTai.theoMon[m.id] ?? 0 });
		setModalMucTieuMon(true);
	};

	const luuMucTieuMon = async () => {
		if (!monDatMucTieu) return;
		const { soGio } = await formMucTieuMon.validateFields();
		const theoMon = { ...mucTieuHienTai.theoMon, [monDatMucTieu.id]: Number(soGio) || 0 };
		const next = { ...mucTieuThang, [khoaThang]: { ...mucTieuHienTai, theoMon } };
		luuMucTieuLocal(next);
		setModalMucTieuMon(false);
		setMonDatMucTieu(null);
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

				<TabPane tab='Mục tiêu hàng tháng' key='3'>
					<Space direction='vertical' style={{ width: '100%' }} size='middle'>
						<Space align='center'>
							<Text>Tháng:</Text>
							<MonthPicker value={thangDangChon} onChange={(v) => v && setThangDangChon(v)} allowClear={false} />
						</Space>

						<div>
							<Text strong>Mục tiêu tổng thời lượng trong tháng (giờ)</Text>
							<Form form={formMucTieuTong} layout='inline' onFinish={luuMucTieuTong} style={{ marginTop: 8 }}>
								<Form.Item name='tongGio' rules={[{ required: true, message: 'Nhập số giờ' }]}>
									<InputNumber min={0} step={1} style={{ width: 120 }} />
								</Form.Item>
								<Form.Item>
									<Button type='primary' htmlType='submit'>
										Lưu mục tiêu tổng
									</Button>
								</Form.Item>
							</Form>
						</div>

						<div>
							<Text strong>Tổng quan tháng {khoaThang}</Text>
							<div style={{ marginTop: 4 }}>
								Đã học: <Tag color='blue'>{tongThucTe} giờ</Tag> — Mục tiêu:{' '}
								<Tag color='purple'>{mucTieuHienTai.tongGio} giờ</Tag>
								{mucTieuHienTai.tongGio > 0 && (
									<>
										{' — '}
										{tongThucTe >= mucTieuHienTai.tongGio ? (
											<Tag color='green'>Hoàn thành</Tag>
										) : (
											<Tag color='red'>Chưa đạt</Tag>
										)}
									</>
								)}
							</div>
						</div>

						<Table
							rowKey={(r) => r.mon.id}
							dataSource={duLieuBangMucTieu}
							columns={[
								{ title: 'Môn học', key: 'ten', render: (_, r) => r.mon.ten },
								{
									title: 'Mục tiêu (giờ)',
									dataIndex: 'mucTieuGio',
									key: 'mucTieu',
									width: 120,
									render: (v: number) => v || '—',
								},
								{ title: 'Đã học (giờ)', dataIndex: 'thucTeGio', key: 'thucTe', width: 120 },
								{
									title: 'Trạng thái',
									key: 'trangThai',
									width: 140,
									render: (_, r) => {
										if (r.mucTieuGio <= 0) return <Text type='secondary'>Chưa đặt mục tiêu</Text>;
										return r.thucTeGio >= r.mucTieuGio ? (
											<Tag color='green'>Hoàn thành</Tag>
										) : (
											<Tag color='red'>Chưa đạt</Tag>
										);
									},
								},
								{
									title: 'Thao tác',
									key: 'action',
									width: 120,
									render: (_, r) => (
										<Button type='link' size='small' onClick={() => moDatMucTieuMon(r.mon)}>
											Đặt mục tiêu
										</Button>
									),
								},
							]}
							pagination={false}
						/>
					</Space>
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

			<Modal
				visible={modalMucTieuMon}
				title={monDatMucTieu ? `Mục tiêu môn: ${monDatMucTieu.ten}` : 'Đặt mục tiêu môn'}
				onOk={luuMucTieuMon}
				onCancel={() => {
					setModalMucTieuMon(false);
					setMonDatMucTieu(null);
				}}
				destroyOnClose
			>
				<Form form={formMucTieuMon} layout='vertical'>
					<Form.Item name='soGio' label='Mục tiêu (giờ/tháng)' rules={[{ required: true, message: 'Nhập số giờ' }]}>
						<InputNumber min={0} step={0.5} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
}

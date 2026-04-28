import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import {
	Button,
	DatePicker,
	Form,
	Input,
	InputNumber,
	Modal,
	Popconfirm,
	Select,
	Space,
	Table,
	Tag,
	message,
} from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import moment, { Moment } from 'moment';
import { useMemo, useState } from 'react';

const { RangePicker } = DatePicker;

type TrangThaiTapLuyen = 'Hoàn thành' | 'Bỏ lỡ';
type LoaiBaiTap = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';

interface BuoiTap {
	id: string;
	ngayTap: string;
	loaiBaiTap: LoaiBaiTap;
	thoiLuongPhut: number;
	caloDot: number;
	ghiChu: string;
	trangThai: TrangThaiTapLuyen;
}

interface BoLocTapLuyen {
	tuKhoa: string;
	loaiBaiTap?: LoaiBaiTap;
	khoangNgay?: [Moment, Moment];
}

interface DuLieuFormTapLuyen {
	ngayTap: Moment;
	loaiBaiTap: LoaiBaiTap;
	thoiLuongPhut: number;
	caloDot: number;
	ghiChu?: string;
	trangThai: TrangThaiTapLuyen;
}

const KHOA_LUU_BUOI_TAP = 'ung_dung_the_duc_danh_sach_buoi_tap';

const danhSachBuoiTapMacDinh: BuoiTap[] = [
	{
		id: 'bt1',
		ngayTap: moment().subtract(6, 'day').toISOString(),
		loaiBaiTap: 'Cardio',
		thoiLuongPhut: 45,
		caloDot: 380,
		ghiChu: 'Chạy bộ tốc độ trung bình',
		trangThai: 'Hoàn thành',
	},
	{
		id: 'bt2',
		ngayTap: moment().subtract(4, 'day').toISOString(),
		loaiBaiTap: 'Strength',
		thoiLuongPhut: 60,
		caloDot: 420,
		ghiChu: 'Tập thân trên',
		trangThai: 'Hoàn thành',
	},
	{
		id: 'bt3',
		ngayTap: moment().subtract(2, 'day').toISOString(),
		loaiBaiTap: 'Yoga',
		thoiLuongPhut: 30,
		caloDot: 150,
		ghiChu: 'Hồi phục cơ',
		trangThai: 'Hoàn thành',
	},
	{
		id: 'bt4',
		ngayTap: moment().subtract(1, 'day').toISOString(),
		loaiBaiTap: 'HIIT',
		thoiLuongPhut: 25,
		caloDot: 310,
		ghiChu: 'Cường độ cao',
		trangThai: 'Bỏ lỡ',
	},
];

const layDanhSachBuoiTapDaLuu = (): BuoiTap[] => {
	try {
		const duLieu = localStorage.getItem(KHOA_LUU_BUOI_TAP);
		if (!duLieu) return danhSachBuoiTapMacDinh;
		const danhSach = JSON.parse(duLieu) as BuoiTap[];
		return Array.isArray(danhSach) ? danhSach : danhSachBuoiTapMacDinh;
	} catch {
		return danhSachBuoiTapMacDinh;
	}
};

const NhatKyTapLuyen = () => {
	const [formTapLuyen] = Form.useForm<DuLieuFormTapLuyen>();
	const [danhSachBuoiTap, setDanhSachBuoiTap] = useState<BuoiTap[]>(layDanhSachBuoiTapDaLuu);
	const [boLoc, setBoLoc] = useState<BoLocTapLuyen>({ tuKhoa: '' });
	const [dangMoModal, setDangMoModal] = useState(false);
	const [idDangSua, setIdDangSua] = useState<string>();

	const luuVaCapNhat = (danhSachMoi: BuoiTap[]) => {
		setDanhSachBuoiTap(danhSachMoi);
		localStorage.setItem(KHOA_LUU_BUOI_TAP, JSON.stringify(danhSachMoi));
		window.dispatchEvent(new Event('du_lieu_the_duc_cap_nhat'));
	};

	const moModalThem = () => {
		setIdDangSua(undefined);
		formTapLuyen.resetFields();
		formTapLuyen.setFieldsValue({
			ngayTap: moment(),
			loaiBaiTap: 'Cardio',
			trangThai: 'Hoàn thành',
		});
		setDangMoModal(true);
	};

	const moModalSua = (buoiTap: BuoiTap) => {
		setIdDangSua(buoiTap.id);
		formTapLuyen.setFieldsValue({
			ngayTap: moment(buoiTap.ngayTap),
			loaiBaiTap: buoiTap.loaiBaiTap,
			thoiLuongPhut: buoiTap.thoiLuongPhut,
			caloDot: buoiTap.caloDot,
			ghiChu: buoiTap.ghiChu,
			trangThai: buoiTap.trangThai,
		});
		setDangMoModal(true);
	};

	const xuLyLuu = async () => {
		const giaTriForm = await formTapLuyen.validateFields();
		const buoiTapMoi: BuoiTap = {
			id: idDangSua || `bt_${Date.now()}`,
			ngayTap: giaTriForm.ngayTap.toISOString(),
			loaiBaiTap: giaTriForm.loaiBaiTap,
			thoiLuongPhut: giaTriForm.thoiLuongPhut,
			caloDot: giaTriForm.caloDot,
			ghiChu: giaTriForm.ghiChu || '',
			trangThai: giaTriForm.trangThai,
		};
		if (idDangSua) {
			luuVaCapNhat(danhSachBuoiTap.map((buoiTap) => (buoiTap.id === idDangSua ? buoiTapMoi : buoiTap)));
			message.success('Đã cập nhật buổi tập');
		} else {
			luuVaCapNhat([buoiTapMoi, ...danhSachBuoiTap]);
			message.success('Đã thêm buổi tập mới');
		}
		setDangMoModal(false);
	};

	const xoaBuoiTap = (id: string) => {
		luuVaCapNhat(danhSachBuoiTap.filter((buoiTap) => buoiTap.id !== id));
		message.success('Đã xóa buổi tập');
	};

	const danhSachDaLoc = useMemo(() => {
		return danhSachBuoiTap
			.filter((buoiTap) => {
				const khopTuKhoa =
					!boLoc.tuKhoa || buoiTap.loaiBaiTap.toLowerCase().includes(boLoc.tuKhoa.trim().toLowerCase());
				const khopLoai = !boLoc.loaiBaiTap || buoiTap.loaiBaiTap === boLoc.loaiBaiTap;
				const khopNgay =
					!boLoc.khoangNgay || moment(buoiTap.ngayTap).isBetween(boLoc.khoangNgay[0], boLoc.khoangNgay[1], 'day', '[]');
				return khopTuKhoa && khopLoai && khopNgay;
			})
			.sort((a, b) => moment(b.ngayTap).valueOf() - moment(a.ngayTap).valueOf());
	}, [boLoc, danhSachBuoiTap]);

	const cotBang: ColumnsType<BuoiTap> = [
		{
			title: 'Ngày',
			dataIndex: 'ngayTap',
			render: (ngayTap: string) => moment(ngayTap).format('DD/MM/YYYY'),
		},
		{
			title: 'Loại bài tập',
			dataIndex: 'loaiBaiTap',
		},
		{
			title: 'Thời lượng (phut)',
			dataIndex: 'thoiLuongPhut',
		},
		{
			title: 'Calo đốt',
			dataIndex: 'caloDot',
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			render: (ghiChu: string) => ghiChu || '-',
		},
		{
			title: 'Trang thai',
			dataIndex: 'trangThai',
			render: (trangThai: TrangThaiTapLuyen) => (
				<Tag color={trangThai === 'Hoàn thành' ? 'green' : 'red'}>{trangThai}</Tag>
			),
		},
		{
			title: 'Hanh dong',
			key: 'hanhDong',
			render: (_, buoiTap) => (
				<Space>
					<Button icon={<EditOutlined />} onClick={() => moModalSua(buoiTap)} />
					<Popconfirm title='Bạn chắc chắn muốn xóa buổi tập này?' onConfirm={() => xoaBuoiTap(buoiTap.id)}>
						<Button danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<Space style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
				<Input
					placeholder='Tìm theo tên bài tập'
					style={{ width: 240 }}
					value={boLoc.tuKhoa}
					onChange={(suKien) => setBoLoc((giaTriCu) => ({ ...giaTriCu, tuKhoa: suKien.target.value }))}
				/>
				<Select<LoaiBaiTap | undefined>
					allowClear
					placeholder='Lọc theo loại bài tập'
					style={{ width: 220 }}
					value={boLoc.loaiBaiTap}
					onChange={(loaiBaiTap) => setBoLoc((giaTriCu) => ({ ...giaTriCu, loaiBaiTap }))}
				>
					<Select.Option value='Cardio'>Cardio</Select.Option>
					<Select.Option value='Strength'>Strength</Select.Option>
					<Select.Option value='Yoga'>Yoga</Select.Option>
					<Select.Option value='HIIT'>HIIT</Select.Option>
					<Select.Option value='Other'>Other</Select.Option>
				</Select>
				<RangePicker
					value={boLoc.khoangNgay}
					onChange={(khoangNgay) =>
						setBoLoc((giaTriCu) => ({
							...giaTriCu,
							khoangNgay: khoangNgay ? [khoangNgay[0] as Moment, khoangNgay[1] as Moment] : undefined,
						}))
					}
				/>
				<Button type='primary' icon={<PlusOutlined />} onClick={moModalThem}>
					Thêm buổi tập
				</Button>
			</Space>

			<Table rowKey='id' columns={cotBang} dataSource={danhSachDaLoc} pagination={{ pageSize: 8 }} />

			<Modal
				title={idDangSua ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
				visible={dangMoModal}
				onCancel={() => setDangMoModal(false)}
				onOk={xuLyLuu}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={formTapLuyen} layout='vertical'>
					<Form.Item name='ngayTap' label='Ngày tập' rules={[{ required: true, message: 'Vui lòng chọn ngày tập' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='loaiBaiTap'
						label='Loại bài tập'
						rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}
					>
						<Select>
							<Select.Option value='Cardio'>Cardio</Select.Option>
							<Select.Option value='Strength'>Strength</Select.Option>
							<Select.Option value='Yoga'>Yoga</Select.Option>
							<Select.Option value='HIIT'>HIIT</Select.Option>
							<Select.Option value='Other'>Other</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item
						name='thoiLuongPhut'
						label='Thời lượng (phut)'
						rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='caloDot' label='Calo' rules={[{ required: true, message: 'Vui lòng nhập calo' }]}>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='ghiChu' label='Ghi chú'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item
						name='trangThai'
						label='Trạng thái'
						rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
					>
						<Select>
							<Select.Option value='Hoàn thành'>Hoàn thành</Select.Option>
							<Select.Option value='Bỏ lở'>Bỏ lỡ</Select.Option>
						</Select>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default NhatKyTapLuyen;

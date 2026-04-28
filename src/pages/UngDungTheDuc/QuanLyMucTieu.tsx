import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	DatePicker,
	Drawer,
	Form,
	Input,
	InputNumber,
	Popconfirm,
	Progress,
	Segmented,
	Select,
	Space,
	Tag,
	message,
} from 'antd';
import moment, { Moment } from 'moment';
import { useMemo, useState } from 'react';

type LoaiMucTieu = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
type TrangThaiMucTieu = 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';

interface MucTieu {
	id: string;
	tenMucTieu: string;
	loaiMucTieu: LoaiMucTieu;
	giaTriMucTieu: number;
	giaTriHienTai: number;
	deadline: string;
	trangThai: TrangThaiMucTieu;
}

interface DuLieuFormMucTieu {
	tenMucTieu: string;
	loaiMucTieu: LoaiMucTieu;
	giaTriMucTieu: number;
	giaTriHienTai: number;
	deadline: Moment;
	trangThai: TrangThaiMucTieu;
}

const KHOA_LUU_MUC_TIEU = 'ung_dung_the_duc_danh_sach_muc_tieu';

const danhSachMucTieuMacDinh: MucTieu[] = [
	{
		id: 'mt1',
		tenMucTieu: 'Giam 3kg trong 2 thang',
		loaiMucTieu: 'Giảm cân',
		giaTriMucTieu: 3,
		giaTriHienTai: 1.4,
		deadline: moment().add(50, 'day').toISOString(),
		trangThai: 'Đang thực hiện',
	},
	{
		id: 'mt2',
		tenMucTieu: 'Tang suc ben cardio',
		loaiMucTieu: 'Cải thiện sức bền',
		giaTriMucTieu: 20,
		giaTriHienTai: 20,
		deadline: moment().add(20, 'day').toISOString(),
		trangThai: 'Đã đạt',
	},
];

const layDanhSachMucTieuDaLuu = (): MucTieu[] => {
	try {
		const duLieu = localStorage.getItem(KHOA_LUU_MUC_TIEU);
		if (!duLieu) return danhSachMucTieuMacDinh;
		const danhSach = JSON.parse(duLieu) as MucTieu[];
		return Array.isArray(danhSach) ? danhSach : danhSachMucTieuMacDinh;
	} catch {
		return danhSachMucTieuMacDinh;
	}
};

const tinhPhanTramHoanThanh = (giaTriHienTai: number, giaTriMucTieu: number): number => {
	if (!giaTriMucTieu) return 0;
	return Math.min(100, Math.round((giaTriHienTai / giaTriMucTieu) * 100));
};

const QuanLyMucTieu = () => {
	const [formMucTieu] = Form.useForm<DuLieuFormMucTieu>();
	const [danhSachMucTieu, setDanhSachMucTieu] = useState<MucTieu[]>(layDanhSachMucTieuDaLuu);
	const [dangMoDrawer, setDangMoDrawer] = useState(false);
	const [locTrangThai, setLocTrangThai] = useState<'Tất cả' | TrangThaiMucTieu>('Tất cả');

	const luuVaCapNhat = (danhSachMoi: MucTieu[]) => {
		setDanhSachMucTieu(danhSachMoi);
		localStorage.setItem(KHOA_LUU_MUC_TIEU, JSON.stringify(danhSachMoi));
		window.dispatchEvent(new Event('du_lieu_the_duc_cap_nhat'));
	};

	const xuLyThemMucTieu = async () => {
		const giaTriForm = await formMucTieu.validateFields();
		const mucTieuMoi: MucTieu = {
			id: `mt_${Date.now()}`,
			tenMucTieu: giaTriForm.tenMucTieu,
			loaiMucTieu: giaTriForm.loaiMucTieu,
			giaTriMucTieu: giaTriForm.giaTriMucTieu,
			giaTriHienTai: giaTriForm.giaTriHienTai,
			deadline: giaTriForm.deadline.toISOString(),
			trangThai: giaTriForm.trangThai,
		};
		luuVaCapNhat([mucTieuMoi, ...danhSachMucTieu]);
		message.success('Đã thêm mục tiêu');
		setDangMoDrawer(false);
		formMucTieu.resetFields();
	};

	const xoaMucTieu = (id: string) => {
		luuVaCapNhat(danhSachMucTieu.filter((mucTieu) => mucTieu.id !== id));
		message.success('Đã xóa mục tiêu');
	};

	const capNhatGiaTriHienTai = (id: string, giaTriHienTai: number | null) => {
		if (giaTriHienTai === null) return;
		luuVaCapNhat(
			danhSachMucTieu.map((mucTieu) =>
				mucTieu.id === id
					? {
							...mucTieu,
							giaTriHienTai,
							trangThai:
								giaTriHienTai >= mucTieu.giaTriMucTieu
									? 'Đã đạt'
									: mucTieu.trangThai === 'Đã hủy'
									? 'Đã hủy'
									: 'Đang thực hiện',
					  }
					: mucTieu,
			),
		);
	};

	const danhSachDaLoc = useMemo(() => {
		if (locTrangThai === 'Tất cả') return danhSachMucTieu;
		return danhSachMucTieu.filter((mucTieu) => mucTieu.trangThai === locTrangThai);
	}, [danhSachMucTieu, locTrangThai]);

	return (
		<div>
			<Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }}>
				<Segmented
					value={locTrangThai}
					onChange={(giaTri) => setLocTrangThai(giaTri as 'Tất cả' | TrangThaiMucTieu)}
					options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']}
				/>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => setDangMoDrawer(true)}>
					Thêm mục tiêu
				</Button>
			</Space>

			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
				{danhSachDaLoc.map((mucTieu) => {
					const phanTram = tinhPhanTramHoanThanh(mucTieu.giaTriHienTai, mucTieu.giaTriMucTieu);
					const mauTag = mucTieu.trangThai === 'Đã đạt' ? 'green' : mucTieu.trangThai === 'Đã hủy' ? 'red' : 'blue';
					return (
						<Card
							key={mucTieu.id}
							title={mucTieu.tenMucTieu}
							extra={
								<Popconfirm title='Bạn chắc chắn muốn xóa?' onConfirm={() => xoaMucTieu(mucTieu.id)}>
									<Button type='text' danger icon={<DeleteOutlined />} />
								</Popconfirm>
							}
						>
							<p>
								<b>Loại:</b> {mucTieu.loaiMucTieu}
							</p>
							<p>
								<b>Giá trị mục tiêu:</b> {mucTieu.giaTriMucTieu}
							</p>
							<Space>
								<b>Giá trị hiện tại:</b>
								<InputNumber
									value={mucTieu.giaTriHienTai}
									min={0}
									step={0.1}
									onChange={(giaTri) => capNhatGiaTriHienTai(mucTieu.id, giaTri)}
								/>
							</Space>
							<div style={{ marginTop: 12 }}>
								<Progress percent={phanTram} />
							</div>
							<p>
								<b>Deadline:</b> {moment(mucTieu.deadline).format('DD/MM/YYYY')}
							</p>
							<Tag color={mauTag}>{mucTieu.trangThai}</Tag>
						</Card>
					);
				})}
			</div>

			<Drawer
				title='Thêm mục tiêu mới'
				width={420}
				visible={dangMoDrawer}
				onClose={() => setDangMoDrawer(false)}
				destroyOnClose
				footer={
					<div style={{ textAlign: 'right' }}>
						<Space>
							<Button onClick={() => setDangMoDrawer(false)}>Hủy</Button>
							<Button type='primary' onClick={xuLyThemMucTieu}>
								Lưu
							</Button>
						</Space>
					</div>
				}
			>
				<Form
					form={formMucTieu}
					layout='vertical'
					initialValues={{
						loaiMucTieu: 'Giảm cân',
						trangThai: 'Đang thực hiện',
						deadline: moment().add(30, 'day'),
					}}
				>
					<Form.Item
						name='tenMucTieu'
						label='Tên mục tiêu'
						rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item
						name='loaiMucTieu'
						label='Loại mục tiêu'
						rules={[{ required: true, message: 'Vui lòng chọn loại mục tiêu' }]}
					>
						<Select>
							<Select.Option value='Giảm cân'>Giảm cân</Select.Option>
							<Select.Option value='Tăng cơ'>Tăng cơ</Select.Option>
							<Select.Option value='Cải thiện sức bền'>Cải thiện sức bền</Select.Option>
							<Select.Option value='Khác'>Khác</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item
						name='giaTriMucTieu'
						label='Giá trị mục tiêu'
						rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu' }]}
					>
						<InputNumber min={0.1} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='giaTriHienTai'
						label='Giá trị hiện tại'
						rules={[{ required: true, message: 'Vui lòng nhập giá trị hiện tại' }]}
					>
						<InputNumber min={0} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='trangThai'
						label='Trạng thái'
						rules={[{ required: true, message: 'Vui long chọn trạng thái' }]}
					>
						<Select>
							<Select.Option value='Đang thực hiện'>Đang thực hiện</Select.Option>
							<Select.Option value='Da dat'>Đã đạt</Select.Option>
							<Select.Option value='Đã hủy'>Đã hủy</Select.Option>
						</Select>
					</Form.Item>
				</Form>
			</Drawer>
		</div>
	);
};

export default QuanLyMucTieu;

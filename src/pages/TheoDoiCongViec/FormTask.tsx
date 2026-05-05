import {
	CalendarOutlined,
	EditOutlined,
	FlagOutlined,
	FormOutlined,
	PlusOutlined,
	ReloadOutlined,
	SaveOutlined,
	TagsOutlined,
} from '@ant-design/icons';
import {
	Alert,
	Button,
	Card,
	Col,
	DatePicker,
	Divider,
	Form,
	Input,
	Radio,
	Row,
	Select,
	Space,
	Typography,
	message,
} from 'antd';
import moment, { Moment } from 'moment';
import { useEffect, useRef, useState } from 'react';

const { Title, Text } = Typography;

const KHOA_LUU_TRU_CONG_VIEC = 'theoDoiCongViec_danhSach';
const KHOA_PHIEN_CHINH_SUA_TASK = 'theoDoiCongViec_idChinhSua';

type TrangThaiCongViec = 'canLam' | 'dangLam' | 'hoanThanh';
type MucDoUuTien = 'cao' | 'trungBinh' | 'thap';

interface CongViec {
	maDinhDanh: string;
	tenCongViec: string;
	moTa: string;
	hanChot: string;
	mucDoUuTien: MucDoUuTien;
	the: string;
	trangThai: TrangThaiCongViec;
}

const { TextArea } = Input;

interface GiaTriFormCongViec {
	tenCongViec: string;
	moTa: string;
	hanChot: Moment | null;
	mucDoUuTien: MucDoUuTien;
	the: string;
	trangThai: TrangThaiCongViec;
}

const trangThaiMacDinh: TrangThaiCongViec = 'canLam';

function taoMaNgauNhien(): string {
	return `cv_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const FormTask = () => {
	const [bieuMau] = Form.useForm<GiaTriFormCongViec>();
	const [danhSachCongViec, datDanhSachCongViec] = useState<CongViec[]>([]);
	const [daNapDuLieuLanDau, datDaNapDuLieuLanDau] = useState(false);
	const [idCongViecDeChinhSua, datIdCongViecDeChinhSua] = useState<string | null>(null);
	const daKhoiTaoFormLanDau = useRef(false);

	const napDuLieuChinhSua = (congViec: CongViec) => {
		bieuMau.setFieldsValue({
			tenCongViec: congViec.tenCongViec,
			moTa: congViec.moTa,
			hanChot: congViec.hanChot ? moment(congViec.hanChot, 'YYYY-MM-DD') : null,
			mucDoUuTien: congViec.mucDoUuTien,
			the: congViec.the,
			trangThai: congViec.trangThai,
		});
	};

	const datLaiBieuMauThemMoi = () => {
		bieuMau.resetFields();
		bieuMau.setFieldsValue({
			mucDoUuTien: 'trungBinh',
			trangThai: trangThaiMacDinh,
			hanChot: moment(),
		});
	};

	useEffect(() => {
		try {
			const chuoiJson = localStorage.getItem(KHOA_LUU_TRU_CONG_VIEC);
			if (!chuoiJson) {
				datDanhSachCongViec([]);
			} else {
				const duLieu = JSON.parse(chuoiJson) as CongViec[];
				datDanhSachCongViec(Array.isArray(duLieu) ? duLieu : []);
			}
		} catch {
			datDanhSachCongViec([]);
		} finally {
			datDaNapDuLieuLanDau(true);
		}
	}, []);

	useEffect(() => {
		if (!daNapDuLieuLanDau) return;
		try {
			localStorage.setItem(KHOA_LUU_TRU_CONG_VIEC, JSON.stringify(danhSachCongViec));
		} catch {}
	}, [danhSachCongViec, daNapDuLieuLanDau]);

	useEffect(() => {
		if (!daNapDuLieuLanDau || daKhoiTaoFormLanDau.current) return;
		daKhoiTaoFormLanDau.current = true;

		let maTuPhien: string | null = null;
		try {
			maTuPhien = sessionStorage.getItem(KHOA_PHIEN_CHINH_SUA_TASK);
		} catch {
			maTuPhien = null;
		}

		if (maTuPhien) {
			const timThay = danhSachCongViec.find((cv) => cv.maDinhDanh === maTuPhien);
			try {
				sessionStorage.removeItem(KHOA_PHIEN_CHINH_SUA_TASK);
			} catch {
				// bỏ qua
			}
			if (timThay) {
				datIdCongViecDeChinhSua(maTuPhien);
				napDuLieuChinhSua(timThay);
				return;
			}
		}

		datLaiBieuMauThemMoi();
	}, [daNapDuLieuLanDau, danhSachCongViec]);

	useEffect(() => {
		if (!idCongViecDeChinhSua) return;
		const timThay = danhSachCongViec.find((cv) => cv.maDinhDanh === idCongViecDeChinhSua);
		if (timThay) {
			napDuLieuChinhSua(timThay);
		}
	}, [idCongViecDeChinhSua, danhSachCongViec]);

	const xuLyGui = (giaTri: GiaTriFormCongViec) => {
		const chuoiHan = giaTri.hanChot ? giaTri.hanChot.format('YYYY-MM-DD') : moment().format('YYYY-MM-DD');

		if (idCongViecDeChinhSua) {
			datDanhSachCongViec((truoc) =>
				truoc.map((cv) =>
					cv.maDinhDanh === idCongViecDeChinhSua
						? {
								...cv,
								tenCongViec: giaTri.tenCongViec,
								moTa: giaTri.moTa,
								hanChot: chuoiHan,
								mucDoUuTien: giaTri.mucDoUuTien,
								the: giaTri.the?.trim() ?? '',
								trangThai: giaTri.trangThai,
						  }
						: cv,
				),
			);
			message.success('Đã cập nhật task');
		} else {
			const banGhiMoi: CongViec = {
				maDinhDanh: taoMaNgauNhien(),
				tenCongViec: giaTri.tenCongViec,
				moTa: giaTri.moTa,
				hanChot: chuoiHan,
				mucDoUuTien: giaTri.mucDoUuTien,
				the: giaTri.the?.trim() ?? '',
				trangThai: giaTri.trangThai,
			};
			datDanhSachCongViec((truoc) => [...truoc, banGhiMoi]);
			message.success('Đã thêm task');
			datLaiBieuMauThemMoi();
		}
	};

	const chonTaskDeSua = (maDinhDanh: string | undefined) => {
		datIdCongViecDeChinhSua(maDinhDanh ?? null);
		if (!maDinhDanh) {
			datLaiBieuMauThemMoi();
		}
	};

	const dangChinhSua = Boolean(idCongViecDeChinhSua);

	return (
		<div style={{ paddingTop: 8, maxWidth: 720 }}>
			<Card
				bordered={false}
				style={{
					borderRadius: 12,
					boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
					border: '1px solid #f0f0f0',
				}}
				bodyStyle={{ padding: '28px 32px 32px' }}
			>
				<Space direction='vertical' size='large' style={{ width: '100%' }}>
					<div>
						<Title level={4} style={{ marginBottom: 4 }}>
							<Space>
								<FormOutlined style={{ color: '#1890ff' }} />
								{dangChinhSua ? 'Cập nhật công việc' : 'Thêm công việc mới'}
							</Space>
						</Title>
						<Text type='secondary'>
							{dangChinhSua
								? 'Bạn đang chỉnh sửa một task đã có. Lưu để đồng bộ lên bảng Kanban và danh sách.'
								: 'Điền thông tin bên dưới để tạo task mới.'}
						</Text>
					</div>

					{danhSachCongViec.length > 0 ? (
						<div>
							<Text strong style={{ display: 'block', marginBottom: 8 }}>
								<EditOutlined style={{ marginRight: 8, color: '#8c8c8c' }} />
								Chọn task để sửa
							</Text>
							<Select
								allowClear
								showSearch
								optionFilterProp='label'
								placeholder='Để trống nếu thêm mới — hoặc chọn task trong danh sách'
								style={{ width: '100%' }}
								size='large'
								value={idCongViecDeChinhSua ?? undefined}
								onChange={chonTaskDeSua}
								options={danhSachCongViec.map((cv) => ({
									value: cv.maDinhDanh,
									label: cv.tenCongViec,
								}))}
							/>
						</div>
					) : (
						<Alert
							type='info'
							showIcon
							message='Chưa có task nào'
							description='Hãy tạo task đầu tiên bằng form bên dưới. Dữ liệu sẽ được lưu vào trình duyệt.'
						/>
					)}

					<Divider style={{ margin: '8px 0' }}>Nội dung</Divider>

					<Form<GiaTriFormCongViec>
						form={bieuMau}
						layout='vertical'
						requiredMark='optional'
						onFinish={xuLyGui}
						initialValues={{
							mucDoUuTien: 'trungBinh',
							trangThai: trangThaiMacDinh,
							hanChot: moment(),
						}}
					>
						<Form.Item label='Tên task' name='tenCongViec' rules={[{ required: true, message: 'Nhập tên task' }]}>
							<Input
								size='large'
								placeholder='Ví dụ: Hoàn thành báo cáo tuần'
								prefix={<FormOutlined style={{ color: '#bfbfbf' }} />}
							/>
						</Form.Item>

						<Form.Item label='Mô tả' name='moTa'>
							<TextArea
								rows={4}
								placeholder='Ghi chú chi tiết, checklist, liên kết…'
								showCount
								maxLength={2000}
								style={{ resize: 'none' }}
							/>
						</Form.Item>

						<Row gutter={[16, 0]}>
							<Col xs={24} md={12}>
								<Form.Item label='Deadline' name='hanChot' rules={[{ required: true, message: 'Chọn deadline' }]}>
									<DatePicker
										format='DD/MM/YYYY'
										style={{ width: '100%' }}
										size='large'
										suffixIcon={<CalendarOutlined />}
										placeholder='Chọn ngày'
									/>
								</Form.Item>
							</Col>
							<Col xs={24} md={12}>
								<Form.Item label='Tag' name='the'>
									<Input
										size='large'
										placeholder='VD: học tập, công ty'
										prefix={<TagsOutlined style={{ color: '#bfbfbf' }} />}
									/>
								</Form.Item>
							</Col>
						</Row>

						<Form.Item label='Mức độ ưu tiên' name='mucDoUuTien' rules={[{ required: true }]}>
							<Radio.Group buttonStyle='solid' size='large' style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
								<Radio.Button value='cao'>
									<FlagOutlined style={{ marginRight: 6 }} />
									Cao
								</Radio.Button>
								<Radio.Button value='trungBinh'>
									<FlagOutlined style={{ marginRight: 6 }} />
									Trung bình
								</Radio.Button>
								<Radio.Button value='thap'>
									<FlagOutlined style={{ marginRight: 6 }} />
									Thấp
								</Radio.Button>
							</Radio.Group>
						</Form.Item>

						<Form.Item label='Trạng thái Kanban' name='trangThai'>
							<Radio.Group buttonStyle='solid' size='large' style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
								<Radio.Button value='canLam'>Cần làm</Radio.Button>
								<Radio.Button value='dangLam'>Đang làm</Radio.Button>
								<Radio.Button value='hoanThanh'>Hoàn thành</Radio.Button>
							</Radio.Group>
						</Form.Item>

						<Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
							<Space size='middle' wrap>
								<Button
									type='primary'
									htmlType='submit'
									size='large'
									icon={dangChinhSua ? <SaveOutlined /> : <PlusOutlined />}
								>
									{dangChinhSua ? 'Lưu thay đổi' : 'Thêm task'}
								</Button>
								<Button
									size='large'
									icon={<ReloadOutlined />}
									onClick={() => {
										datIdCongViecDeChinhSua(null);
										datLaiBieuMauThemMoi();
									}}
								>
									Làm mới form
								</Button>
							</Space>
						</Form.Item>
					</Form>
				</Space>
			</Card>
		</div>
	);
};

export default FormTask;

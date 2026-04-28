import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, InputNumber, Modal, Popconfirm, Space, Table, Tag, message } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import moment, { Moment } from 'moment';
import { useState } from 'react';

interface ChiSoSucKhoe {
	id: string;
	ngayDo: string;
	canNangKg: number;
	chieuCaoCm: number;
	nhipTimNghiBpm: number;
	gioNgu: number;
}

interface DuLieuFormChiSo {
	ngayDo: Moment;
	canNangKg: number;
	chieuCaoCm: number;
	nhipTimNghiBpm: number;
	gioNgu: number;
}

const KHOA_LUU_CHI_SO = 'ung_dung_the_duc_danh_sach_chi_so';

const danhSachChiSoMacDinh: ChiSoSucKhoe[] = [
	{
		id: 'cs1',
		ngayDo: moment().subtract(10, 'day').toISOString(),
		canNangKg: 72,
		chieuCaoCm: 172,
		nhipTimNghiBpm: 68,
		gioNgu: 7.2,
	},
	{
		id: 'cs2',
		ngayDo: moment().subtract(6, 'day').toISOString(),
		canNangKg: 71.6,
		chieuCaoCm: 172,
		nhipTimNghiBpm: 67,
		gioNgu: 7.5,
	},
	{
		id: 'cs3',
		ngayDo: moment().subtract(2, 'day').toISOString(),
		canNangKg: 71.2,
		chieuCaoCm: 172,
		nhipTimNghiBpm: 66,
		gioNgu: 7.8,
	},
];

const layDanhSachChiSoDaLuu = (): ChiSoSucKhoe[] => {
	try {
		const duLieu = localStorage.getItem(KHOA_LUU_CHI_SO);
		if (!duLieu) return danhSachChiSoMacDinh;
		const danhSach = JSON.parse(duLieu) as ChiSoSucKhoe[];
		return Array.isArray(danhSach) ? danhSach : danhSachChiSoMacDinh;
	} catch {
		return danhSachChiSoMacDinh;
	}
};

const tinhBMI = (canNangKg: number, chieuCaoCm: number): number => {
	const chieuCaoM = chieuCaoCm / 100;
	if (!chieuCaoM) return 0;
	return canNangKg / (chieuCaoM * chieuCaoM);
};

const layTagBMI = (chiSoBMI: number): { mau: string; nhan: string } => {
	if (chiSoBMI < 18.5) return { mau: 'blue', nhan: 'Thiếu cân' };
	if (chiSoBMI < 25) return { mau: 'green', nhan: 'Bình thường' };
	if (chiSoBMI < 30) return { mau: 'gold', nhan: 'Thừa cân' };
	return { mau: 'red', nhan: 'Béo phì' };
};

const NhatKyChiSo = () => {
	const [formChiSo] = Form.useForm<DuLieuFormChiSo>();
	const [danhSachChiSo, setDanhSachChiSo] = useState<ChiSoSucKhoe[]>(layDanhSachChiSoDaLuu);
	const [dangMoModal, setDangMoModal] = useState(false);
	const [idDangSua, setIdDangSua] = useState<string>();

	const luuVaCapNhat = (danhSachMoi: ChiSoSucKhoe[]) => {
		setDanhSachChiSo(danhSachMoi);
		localStorage.setItem(KHOA_LUU_CHI_SO, JSON.stringify(danhSachMoi));
		window.dispatchEvent(new Event('du_lieu_the_duc_cap_nhat'));
	};

	const moModalThem = () => {
		setIdDangSua(undefined);
		formChiSo.resetFields();
		formChiSo.setFieldsValue({ ngayDo: moment() });
		setDangMoModal(true);
	};

	const moModalSua = (chiSo: ChiSoSucKhoe) => {
		setIdDangSua(chiSo.id);
		formChiSo.setFieldsValue({
			ngayDo: moment(chiSo.ngayDo),
			canNangKg: chiSo.canNangKg,
			chieuCaoCm: chiSo.chieuCaoCm,
			nhipTimNghiBpm: chiSo.nhipTimNghiBpm,
			gioNgu: chiSo.gioNgu,
		});
		setDangMoModal(true);
	};

	const xuLyLuu = async () => {
		const giaTriForm = await formChiSo.validateFields();
		const chiSoMoi: ChiSoSucKhoe = {
			id: idDangSua || `cs_${Date.now()}`,
			ngayDo: giaTriForm.ngayDo.toISOString(),
			canNangKg: giaTriForm.canNangKg,
			chieuCaoCm: giaTriForm.chieuCaoCm,
			nhipTimNghiBpm: giaTriForm.nhipTimNghiBpm,
			gioNgu: giaTriForm.gioNgu,
		};
		if (idDangSua) {
			luuVaCapNhat(danhSachChiSo.map((chiSo) => (chiSo.id === idDangSua ? chiSoMoi : chiSo)));
			message.success('Đã cập nhật chỉ số');
		} else {
			luuVaCapNhat([chiSoMoi, ...danhSachChiSo]);
			message.success('Đã thêm chỉ số');
		}
		setDangMoModal(false);
	};

	const xoaChiSo = (id: string) => {
		luuVaCapNhat(danhSachChiSo.filter((chiSo) => chiSo.id !== id));
		message.success('Đã xóa chỉ số');
	};

	const cotBang: ColumnsType<ChiSoSucKhoe> = [
		{
			title: 'Ngày',
			dataIndex: 'ngayDo',
			render: (ngayDo: string) => moment(ngayDo).format('DD/MM/YYYY'),
		},
		{
			title: 'Cân nặng (kg)',
			dataIndex: 'canNangKg',
		},
		{
			title: 'Chiều cao (cm)',
			dataIndex: 'chieuCaoCm',
		},
		{
			title: 'BMI',
			key: 'bmi',
			render: (_, chiSo) => {
				const chiSoBMI = tinhBMI(chiSo.canNangKg, chiSo.chieuCaoCm);
				const phanLoai = layTagBMI(chiSoBMI);
				return (
					<Space>
						<span>{chiSoBMI.toFixed(1)}</span>
						<Tag color={phanLoai.mau}>{phanLoai.nhan}</Tag>
					</Space>
				);
			},
		},
		{
			title: 'Nhịp tim lúc nghỉ (bpm)',
			dataIndex: 'nhipTimNghiBpm',
		},
		{
			title: 'Giờ ngủ',
			dataIndex: 'gioNgu',
		},
		{
			title: 'Hành động',
			key: 'hanhDong',
			render: (_, chiSo) => (
				<Space>
					<Button icon={<EditOutlined />} onClick={() => moModalSua(chiSo)} />
					<Popconfirm title='Bạn chắc chắn muốn xóa?' onConfirm={() => xoaChiSo(chiSo.id)}>
						<Button danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<Button type='primary' icon={<PlusOutlined />} style={{ marginBottom: 16 }} onClick={moModalThem}>
				Thêm chỉ số
			</Button>

			<Table
				rowKey='id'
				columns={cotBang}
				dataSource={danhSachChiSo.sort((a, b) => moment(b.ngayDo).valueOf() - moment(a.ngayDo).valueOf())}
				pagination={{ pageSize: 8 }}
			/>

			<Modal
				title={idDangSua ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số sức khỏe'}
				visible={dangMoModal}
				onCancel={() => setDangMoModal(false)}
				onOk={xuLyLuu}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={formChiSo} layout='vertical'>
					<Form.Item name='ngayDo' label='Ngày' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='canNangKg'
						label='Cân nặng (kg)'
						rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}
					>
						<InputNumber min={1} max={300} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='chieuCaoCm'
						label='Chiều cao (cm)'
						rules={[{ required: true, message: 'Vui lòng nhập chiều cao' }]}
					>
						<InputNumber min={50} max={260} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='nhipTimNghiBpm'
						label='Nhịp tim lúc nghỉ (bpm)'
						rules={[{ required: true, message: 'Vui long nhập nhịp tim' }]}
					>
						<InputNumber min={30} max={200} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='gioNgu' label='Giờ ngủ' rules={[{ required: true, message: 'Vui long nhập giờ ngủ' }]}>
						<InputNumber min={0} max={24} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default NhatKyChiSo;

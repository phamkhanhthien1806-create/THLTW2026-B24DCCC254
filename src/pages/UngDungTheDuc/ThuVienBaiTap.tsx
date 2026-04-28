import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, InputNumber, Modal, Popconfirm, Select, Space, Tag, message } from 'antd';
import { useMemo, useState } from 'react';

type NhomCo = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
type MucDoKho = 'Dễ' | 'Trung bình' | 'Khó';

interface BaiTap {
	id: string;
	tenBaiTap: string;
	nhomCoTacDong: NhomCo;
	mucDoKho: MucDoKho;
	moTaNgan: string;
	huongDanDayDu: string;
	caloTrungBinhMoiGio: number;
}

interface DuLieuFormBaiTap {
	tenBaiTap: string;
	nhomCoTacDong: NhomCo;
	mucDoKho: MucDoKho;
	moTaNgan: string;
	huongDanDayDu: string;
	caloTrungBinhMoiGio: number;
}

const KHOA_LUU_THU_VIEN_BAI_TAP = 'ung_dung_the_duc_thu_vien_bai_tap';

const danhSachBaiTapMacDinh: BaiTap[] = [
	{
		id: 'ex1',
		tenBaiTap: 'Push Up',
		nhomCoTacDong: 'Chest',
		mucDoKho: 'Trung bình',
		moTaNgan: 'Bài tập cơ bản cho ngực và tay sau.',
		huongDanDayDu:
			'Đặt hai tay rộng hơn vai một chút, giữ lưng thẳng, hạ người xuống cho đến khi ngực gần chạm sàn rồi đẩy lên.',
		caloTrungBinhMoiGio: 420,
	},
	{
		id: 'ex2',
		tenBaiTap: 'Squat',
		nhomCoTacDong: 'Legs',
		mucDoKho: 'Dễ',
		moTaNgan: 'Tăng sức mạnh chân và mông.',
		huongDanDayDu: 'Đứng hai chân rộng bắng vai, đẩy hông ra sau, hạ người xuống và đứng lên chậm rãi.',
		caloTrungBinhMoiGio: 360,
	},
	{
		id: 'ex3',
		tenBaiTap: 'Burpee',
		nhomCoTacDong: 'Full Body',
		mucDoKho: 'Khó',
		moTaNgan: 'Đốt calo cao, tăng nhịp tim nhanh.',
		huongDanDayDu: 'Tư thế đứng, hạ xuống plank, hít đất, bật nhảy thu chân và bật cao lên.',
		caloTrungBinhMoiGio: 720,
	},
];

const layDanhSachBaiTapDaLuu = (): BaiTap[] => {
	try {
		const duLieu = localStorage.getItem(KHOA_LUU_THU_VIEN_BAI_TAP);
		if (!duLieu) return danhSachBaiTapMacDinh;
		const danhSach = JSON.parse(duLieu) as BaiTap[];
		return Array.isArray(danhSach) ? danhSach : danhSachBaiTapMacDinh;
	} catch {
		return danhSachBaiTapMacDinh;
	}
};

const layMauTheoMucDo = (mucDoKho: MucDoKho): string => {
	if (mucDoKho === 'Dễ') return 'green';
	if (mucDoKho === 'Trung bình') return 'gold';
	return 'red';
};

const ThuVienBaiTap = () => {
	const [formBaiTap] = Form.useForm<DuLieuFormBaiTap>();
	const [danhSachBaiTap, setDanhSachBaiTap] = useState<BaiTap[]>(layDanhSachBaiTapDaLuu);
	const [tuKhoa, setTuKhoa] = useState('');
	const [locNhomCo, setLocNhomCo] = useState<NhomCo | undefined>();
	const [locMucDo, setLocMucDo] = useState<MucDoKho | undefined>();
	const [dangMoModalForm, setDangMoModalForm] = useState(false);
	const [idDangSua, setIdDangSua] = useState<string>();
	const [baiTapDangXem, setBaiTapDangXem] = useState<BaiTap>();

	const luuVaCapNhat = (danhSachMoi: BaiTap[]) => {
		setDanhSachBaiTap(danhSachMoi);
		localStorage.setItem(KHOA_LUU_THU_VIEN_BAI_TAP, JSON.stringify(danhSachMoi));
		window.dispatchEvent(new Event('du_lieu_the_duc_cap_nhat'));
	};

	const moModalThem = () => {
		setIdDangSua(undefined);
		formBaiTap.resetFields();
		formBaiTap.setFieldsValue({ nhomCoTacDong: 'Chest', mucDoKho: 'Dễ' });
		setDangMoModalForm(true);
	};

	const moModalSua = (baiTap: BaiTap) => {
		setIdDangSua(baiTap.id);
		formBaiTap.setFieldsValue(baiTap);
		setDangMoModalForm(true);
	};

	const xuLyLuu = async () => {
		const giaTriForm = await formBaiTap.validateFields();
		const baiTapMoi: BaiTap = { id: idDangSua || `ex_${Date.now()}`, ...giaTriForm };
		if (idDangSua) {
			luuVaCapNhat(danhSachBaiTap.map((baiTap) => (baiTap.id === idDangSua ? baiTapMoi : baiTap)));
			message.success('Đã cập nhật bài tập');
		} else {
			luuVaCapNhat([baiTapMoi, ...danhSachBaiTap]);
			message.success('Đã thêm bài tập');
		}
		setDangMoModalForm(false);
	};

	const xoaBaiTap = (id: string) => {
		luuVaCapNhat(danhSachBaiTap.filter((baiTap) => baiTap.id !== id));
		message.success('Đã xoá bài tập');
	};

	const danhSachDaLoc = useMemo(() => {
		return danhSachBaiTap.filter((baiTap) => {
			const khopTuKhoa = baiTap.tenBaiTap.toLowerCase().includes(tuKhoa.trim().toLowerCase());
			const khopNhomCo = !locNhomCo || baiTap.nhomCoTacDong === locNhomCo;
			const khopMucDo = !locMucDo || baiTap.mucDoKho === locMucDo;
			return khopTuKhoa && khopNhomCo && khopMucDo;
		});
	}, [danhSachBaiTap, locMucDo, locNhomCo, tuKhoa]);

	return (
		<div>
			<Space style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
				<Input
					placeholder='Tìm theo tên bài tập'
					style={{ width: 250 }}
					value={tuKhoa}
					onChange={(suKien) => setTuKhoa(suKien.target.value)}
				/>
				<Select<NhomCo | undefined>
					allowClear
					placeholder='Lọc theo nhóm cơ'
					style={{ width: 210 }}
					value={locNhomCo}
					onChange={setLocNhomCo}
				>
					<Select.Option value='Chest'>Chest</Select.Option>
					<Select.Option value='Back'>Back</Select.Option>
					<Select.Option value='Legs'>Legs</Select.Option>
					<Select.Option value='Shoulders'>Shoulders</Select.Option>
					<Select.Option value='Arms'>Arms</Select.Option>
					<Select.Option value='Core'>Core</Select.Option>
					<Select.Option value='Full Body'>Full Body</Select.Option>
				</Select>
				<Select<MucDoKho | undefined>
					allowClear
					placeholder='Lọc theo mức độ'
					style={{ width: 180 }}
					value={locMucDo}
					onChange={setLocMucDo}
				>
					<Select.Option value='Dễ'>Dễ</Select.Option>
					<Select.Option value='Trung bình'>Trung bình</Select.Option>
					<Select.Option value='Khó'>Khó</Select.Option>
				</Select>
				<Button type='primary' icon={<PlusOutlined />} onClick={moModalThem}>
					Thêm bài tập
				</Button>
			</Space>

			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
				{danhSachDaLoc.map((baiTap) => (
					<Card
						key={baiTap.id}
						hoverable
						title={baiTap.tenBaiTap}
						onClick={() => setBaiTapDangXem(baiTap)}
						extra={
							<Space onClick={(suKien) => suKien.stopPropagation()}>
								<Button icon={<EditOutlined />} onClick={() => moModalSua(baiTap)} />
								<Popconfirm title='Bạn chắc chắn muốn xóa?' onConfirm={() => xoaBaiTap(baiTap.id)}>
									<Button danger icon={<DeleteOutlined />} />
								</Popconfirm>
							</Space>
						}
					>
						<p>
							<b>Nhóm cơ:</b> {baiTap.nhomCoTacDong}
						</p>
						<p>
							<Tag color={layMauTheoMucDo(baiTap.mucDoKho)}>{baiTap.mucDoKho}</Tag>
						</p>
						<p>{baiTap.moTaNgan}</p>
						<p>
							<b>Calo đốt TB/giờ:</b> {baiTap.caloTrungBinhMoiGio}
						</p>
					</Card>
				))}
			</div>

			<Modal
				title={idDangSua ? 'Sửa bài tập' : 'Thêm bài tập'}
				visible={dangMoModalForm}
				onCancel={() => setDangMoModalForm(false)}
				onOk={xuLyLuu}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={formBaiTap} layout='vertical'>
					<Form.Item
						name='tenBaiTap'
						label='Tên bài tập'
						rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item
						name='nhomCoTacDong'
						label='Nhóm cơ tác động'
						rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ' }]}
					>
						<Select>
							<Select.Option value='Chest'>Chest</Select.Option>
							<Select.Option value='Back'>Back</Select.Option>
							<Select.Option value='Legs'>Legs</Select.Option>
							<Select.Option value='Shoulders'>Shoulders</Select.Option>
							<Select.Option value='Arms'>Arms</Select.Option>
							<Select.Option value='Core'>Core</Select.Option>
							<Select.Option value='Full Body'>Full Body</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item name='mucDoKho' label='Mức độ khó' rules={[{ required: true, message: 'Vui lòng chọn mức độ' }]}>
						<Select>
							<Select.Option value='Dễ'>Dễ</Select.Option>
							<Select.Option value='Trung bình'>Trung bình</Select.Option>
							<Select.Option value='Khó'>Khó</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item
						name='moTaNgan'
						label='Mo ta ngan'
						rules={[{ required: true, message: 'Vui lòng nhập mô tả ngắn' }]}
					>
						<Input.TextArea rows={2} />
					</Form.Item>
					<Form.Item
						name='huongDanDayDu'
						label='Hướng dẫn đầy đủ'
						rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn' }]}
					>
						<Input.TextArea rows={4} />
					</Form.Item>
					<Form.Item
						name='caloTrungBinhMoiGio'
						label='Calo đốt trung bình/giờ'
						rules={[{ required: true, message: 'Vui lòng nhập calo' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={baiTapDangXem?.tenBaiTap}
				visible={!!baiTapDangXem}
				onCancel={() => setBaiTapDangXem(undefined)}
				footer={null}
			>
				{baiTapDangXem && (
					<>
						<p>
							<b>Nhóm cơ:</b> {baiTapDangXem.nhomCoTacDong}
						</p>
						<p>
							<b>Mức độ:</b> <Tag color={layMauTheoMucDo(baiTapDangXem.mucDoKho)}>{baiTapDangXem.mucDoKho}</Tag>
						</p>
						<p>
							<b>Mô tả:</b> {baiTapDangXem.moTaNgan}
						</p>
						<p>
							<b>Hướng dẫn:</b> {baiTapDangXem.huongDanDayDu}
						</p>
						<p>
							<b>Calo đốt TB/giờ:</b> {baiTapDangXem.caloTrungBinhMoiGio}
						</p>
					</>
				)}
			</Modal>
		</div>
	);
};

export default ThuVienBaiTap;

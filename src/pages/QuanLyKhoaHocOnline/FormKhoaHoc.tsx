import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';
import { KhoaHoc } from './DanhSachKhoaHoc';

const { Option } = Select;
const { TextArea } = Input;
interface Props {
	mo: boolean;
	dong: () => void;
	luu: (khoaHoc: KhoaHoc) => void;
	dangSua?: KhoaHoc | null;
	duLieu: KhoaHoc[];
}
const FormKhoaHoc = ({ mo, dong, luu, dangSua, duLieu }: Props) => {
	const [form] = Form.useForm();
	useEffect(() => {
		if (dangSua) form.setFieldsValue(dangSua);
		else form.resetFields();
	}, [dangSua]);

	const xuLyOK = () => {
		form.validateFields().then((giaTri) => {
			const trungTen = duLieu.some((k) => k.ten === giaTri.ten && k.id !== dangSua?.id);
			if (trungTen) {
				form.setFields([{ name: 'ten', errors: ['Tên bị trùng'] }]);
				return;
			}
			luu({
				id: dangSua ? dangSua.id : Date.now(),
				...giaTri,
			});
			dong();
		});
	};
	return (
		<Modal title={dangSua ? 'Sửa' : 'Thêm'} visible={mo} onOk={xuLyOK} onCancel={dong}>
			<Form form={form} layout='vertical'>
				<Form.Item name='ten' label='Tên' rules={[{ required: true }, { max: 100 }]}>
					<Input />
				</Form.Item>
				<Form.Item name='giangVien' label='Giảng viên' rules={[{ required: true }]}>
					<Select>
						<Option value='GV1'>GV1</Option>
						<Option value='GV2'>GV2</Option>
					</Select>
				</Form.Item>
				<Form.Item name='soHocVien' label='Số học viên' rules={[{ required: true }]}>
					<InputNumber style={{ width: '100%' }} />
				</Form.Item>
				<Form.Item name='moTa' label='Mô tả'>
					<TextArea />
				</Form.Item>
				<Form.Item name='trangThai' label='Trạng thái' rules={[{ required: true }]}>
					<Select>
						<Option value='Đang mở'>Đang mở</Option>
						<Option value='Đã kết thúc'>Đã kết thúc</Option>
						<Option value='Tạm dừng'>Tạm dừng</Option>
					</Select>
				</Form.Item>
			</Form>
		</Modal>
	);
};
export default FormKhoaHoc;

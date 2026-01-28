import { Form, Input, InputNumber, Modal, ModalProps, Select } from 'antd';
import { Product } from '@/models/sanpham';
import { useEffect } from 'react';

interface ProductFormModalProps extends ModalProps {
	visible?: boolean;
	onSubmit: (values: Omit<Product, 'id'>) => void;
	initialValues?: Partial<Omit<Product, 'id'>>;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({ onSubmit, initialValues, ...modalProps }) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (modalProps.visible) {
			form.setFieldsValue({
				name: '',
				category: '',
				price: undefined,
				quantity: undefined,
				...initialValues,
			});
		}
	}, [modalProps.visible, initialValues, form]);

	const handleOk = async () => {
		try {
			const values = await form.validateFields();
			onSubmit(values);
			form.resetFields();
			modalProps.onCancel?.({} as any);
		} catch {
			// ignore
		}
	};

	return (
		<Modal cancelText='Hủy' visible={modalProps.visible} {...modalProps} onOk={handleOk}>
			<Form form={form} layout='vertical'>
				<Form.Item
					label='Tên sản phẩm'
					name='name'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập tên sản phẩm!',
						},
					]}
				>
					<Input placeholder='Nhập tên sản phẩm' />
				</Form.Item>

				<Form.Item
					label='Danh mục'
					name='category'
					rules={[
						{
							required: true,
							message: 'Vui lòng chọn danh mục!',
						},
					]}
				>
					<Select placeholder='Chọn danh mục'>
						<Select.Option value='Laptop'>Laptop</Select.Option>
						<Select.Option value='Điện thoại'>Điện thoại</Select.Option>
						<Select.Option value='Máy tính bảng'>Máy tính bảng</Select.Option>
						<Select.Option value='Phụ kiện'>Phụ kiện</Select.Option>
					</Select>
				</Form.Item>

				<Form.Item
					label='Giá'
					name='price'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập giá!',
						},
						{
							type: 'number',
							min: 0,
							message: 'Giá phải là số dương!',
						},
					]}
				>
					<InputNumber placeholder='Nhập giá sản phẩm' min={0} style={{ width: '100%' }} />
				</Form.Item>

				<Form.Item
					label='Số lượng tồn kho'
					name='quantity'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập số lượng!',
						},
						{
							type: 'number',
							min: 0,
							message: 'Số lượng không được âm!',
						},
					]}
				>
					<InputNumber placeholder='Nhập số lượng' min={0} step={1} style={{ width: '100%' }} />
				</Form.Item>
			</Form>
		</Modal>
	);
};


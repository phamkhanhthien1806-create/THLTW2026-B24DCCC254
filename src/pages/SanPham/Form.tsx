import { Form, Input, InputNumber, Modal, ModalProps } from 'antd';
import { Product } from '@/models/sanpham';

interface ProductFormModalProps extends ModalProps {
	visible?: boolean;
	onSubmit: (values: Omit<Product, 'id'>) => void;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({ onSubmit, ...modalProps }) => {
	const [form] = Form.useForm();

	const handleOk = async () => {
		try {
			const values = await form.validateFields();
			onSubmit(values);
			form.resetFields();
			modalProps.onCancel?.({} as any);
		} catch (error) {}
	};

	return (
		<Modal
			title='Thêm sản phẩm mới'
			okText='Thêm'
			cancelText='Hủy'
			visible={modalProps.visible}
			{...modalProps}
			onOk={handleOk}
		>
			<Form
				form={form}
				layout='vertical'
				initialValues={{
					name: '',
					price: undefined,
					quantity: undefined,
				}}
			>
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
					label='Số lượng'
					name='quantity'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập số lượng!',
						},
						{
							type: 'number',
							min: 1,
							message: 'Số lượng phải là số nguyên dương!',
						},
					]}
				>
					<InputNumber placeholder='Nhập số lượng' min={1} step={1} style={{ width: '100%' }} />
				</Form.Item>
			</Form>
		</Modal>
	);
};

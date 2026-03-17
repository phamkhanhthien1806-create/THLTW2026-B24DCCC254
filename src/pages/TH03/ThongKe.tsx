import { Table, Tabs } from 'antd';
import { useModel } from 'umi';

const { TabPane } = Tabs;

export default function ThongKe() {
	const { thongKeNgay, thongKeThang, doanhThuNhanVien, doanhThuDichVu } = useModel('thongke_TH03');

	return (
		<Tabs defaultActiveKey='1'>
			<TabPane tab='Theo ngày' key='1'>
				<Table
					rowKey='ngay'
					dataSource={thongKeNgay()}
					columns={[
						{ title: 'Ngày', dataIndex: 'ngay' },
						{ title: 'Số lịch hẹn', dataIndex: 'soLuong' },
					]}
				/>
			</TabPane>
			<TabPane tab='Theo tháng' key='2'>
				<Table
					rowKey='thang'
					dataSource={thongKeThang()}
					columns={[
						{ title: 'Tháng', dataIndex: 'thang' },
						{ title: 'Số lịch hẹn', dataIndex: 'soLuong' },
					]}
				/>
			</TabPane>
			<TabPane tab='Doanh thu nhân viên' key='3'>
				<Table
					rowKey='tenNV'
					dataSource={doanhThuNhanVien()}
					columns={[
						{ title: 'Nhân viên', dataIndex: 'tenNV' },
						{ title: 'Doanh thu', dataIndex: 'doanhThu' },
					]}
				/>
			</TabPane>
			<TabPane tab='Doanh thu dịch vụ' key='4'>
				<Table
					rowKey='tenDV'
					dataSource={doanhThuDichVu()}
					columns={[
						{ title: 'Dịch vụ', dataIndex: 'tenDV' },
						{ title: 'Doanh thu', dataIndex: 'doanhThu' },
					]}
				/>
			</TabPane>
		</Tabs>
	);
}

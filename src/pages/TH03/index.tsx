import { Tabs } from 'antd';
import QLNV_DV from './QLNV_DV';
import QLLH from './QLLH';
import DanhGia from './DanhGia';
import ThongKe from './ThongKe';

const { TabPane } = Tabs;
const TH03 = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Hệ thống quản lý spa</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Quản lý nhân viên & dịch vụ' key='1'>
					<QLNV_DV />
				</TabPane>

				<TabPane tab='Quản lý lịch hẹn' key='2'>
					<QLLH />
				</TabPane>

				<TabPane tab='Đánh giá dịch vụ & nhân viên' key='3'>
					<DanhGia />
				</TabPane>

				<TabPane tab='Thống kê & báo cáo' key='4'>
					<ThongKe />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default TH03;

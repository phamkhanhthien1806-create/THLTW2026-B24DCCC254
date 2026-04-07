import { Tabs } from 'antd';
import TrangChu from './TrangChu';
import LichTrinh from './LichTrinh';
import QuanLyNganSach from './QuanLyNganSach';
import TrangQuanTri from './TrangQuanTri';

const { TabPane } = Tabs;
const QuanLyKeHoachDuLich = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Hệ thống quản lý Câu Lạc Bộ</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Trang chủ' key='1'>
					<TrangChu />
				</TabPane>

				<TabPane tab='Lịch trình du lịch' key='2'>
					<LichTrinh />
				</TabPane>

				<TabPane tab='Quản Lý Ngân Sách' key='3'>
					<QuanLyNganSach />
				</TabPane>

				<TabPane tab='Trang Quản Trị' key='4'>
					<TrangQuanTri />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default QuanLyKeHoachDuLich;

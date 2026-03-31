import { Tabs } from 'antd';
import DanhSachCauLacBo from './DanhSachCauLacBo';
import QuanLyDonDangKy from './QuanLyDonDangKy';
import QuanLyThanhVien from './QuanLyThanhVien';
import BaoCao from './BaoCao';

const { TabPane } = Tabs;
const QuanLyCauLacBo = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Hệ thống quản lý Câu Lạc Bộ</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Danh Sách Câu Lạc Bộ' key='1'>
					<DanhSachCauLacBo />
				</TabPane>

				<TabPane tab='Quản Lý Đơn Đăng Ký' key='2'>
					<QuanLyDonDangKy />
				</TabPane>

				<TabPane tab='Quản Lý Thành Viên' key='3'>
					<QuanLyThanhVien />
				</TabPane>

				<TabPane tab='Báo Cáo & Thống Kê' key='4'>
					<BaoCao />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default QuanLyCauLacBo;

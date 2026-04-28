import { Tabs } from 'antd';
import TrangChu from './TrangChu';
import NhatKyTapLuyen from './NhatKyTapLuyen';
import NhatKyChiSo from './NhatKyChiSo';
import QuanLyMucTieu from './QuanLyMucTieu';
import ThuVienBaiTap from './ThuVienBaiTap';

const { TabPane } = Tabs;
const UngDungTheDuc = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Uứng dụng thể dục, theo dõi sức khỏe</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Trang chủ' key='1'>
					<TrangChu />
				</TabPane>

				<TabPane tab='Nhật ký tập luyện' key='2'>
					<NhatKyTapLuyen />
				</TabPane>

				<TabPane tab='Nhật ký chỉ số sức khỏe' key='3'>
					<NhatKyChiSo />
				</TabPane>

				<TabPane tab='Quản lý mục tiêu' key='4'>
					<QuanLyMucTieu />
				</TabPane>

				<TabPane tab='Thư viện bài tập' key='5'>
					<ThuVienBaiTap />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default UngDungTheDuc;

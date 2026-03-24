import { Tabs } from 'antd';
import QuanLySoVanBang from './QuanLySoVanBang';
import QuyetDinhTotNghiep from './QuyetDinhTotNghiep';
import CauHinhBieuMauPhuLucVanBang from './CauHinhBieuMauPhuLucVanBang';
import ThongTinVanBang from './ThongTinVanBang';
import TraCuuVanBang from './TraCuuVanBang';

const { TabPane } = Tabs;

const QuanLySoVanBangTotNghiep = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Hệ thống quản lý sổ văn bằng tốt nghiệp</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Quản lý sổ văn bằng' key='1'>
					<QuanLySoVanBang />
				</TabPane>

				<TabPane tab='Quyết định tốt nghiệp' key='2'>
					<QuyetDinhTotNghiep />
				</TabPane>

				<TabPane tab='Cấu hình biểu mẫu phụ lục văn bằng' key='3'>
					<CauHinhBieuMauPhuLucVanBang />
				</TabPane>

				<TabPane tab='Thông tin văn bằng' key='4'>
					<ThongTinVanBang />
				</TabPane>
				<TabPane tab='Tra cứu văn bằng' key='5'>
					<TraCuuVanBang />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default QuanLySoVanBangTotNghiep;

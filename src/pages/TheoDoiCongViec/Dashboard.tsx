import { Card, Col, Row, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';

const KHOA_LUU_TRU_CONG_VIEC = 'theoDoiCongViec_danhSach';

interface CongViec {
	maDinhDanh: string;
	tenCongViec: string;
	moTa: string;
	hanChot: string;
	mucDoUuTien: 'cao' | 'trungBinh' | 'thap';
	the: string;
	trangThai: 'canLam' | 'dangLam' | 'hoanThanh';
}

const Dashboard = () => {
	const [danhSachCongViec, datDanhSachCongViec] = useState<CongViec[]>([]);

	useEffect(() => {
		try {
			const chuoiJson = localStorage.getItem(KHOA_LUU_TRU_CONG_VIEC);
			if (!chuoiJson) {
				datDanhSachCongViec([]);
				return;
			}
			const duLieu = JSON.parse(chuoiJson) as CongViec[];
			datDanhSachCongViec(Array.isArray(duLieu) ? duLieu : []);
		} catch {
			datDanhSachCongViec([]);
		}
	}, []);

	const { tongSo, soHoanThanh, soQuaHan } = useMemo(() => {
		const tongSoTask = danhSachCongViec.length;
		const soTaskHoanThanh = danhSachCongViec.filter((cv) => cv.trangThai === 'hoanThanh').length;
		const homNay = moment().startOf('day');
		const soTaskQuaHan = danhSachCongViec.filter((cv) => {
			if (cv.trangThai === 'hoanThanh') return false;
			const ngayHetHan = moment(cv.hanChot).startOf('day');
			return ngayHetHan.isBefore(homNay);
		}).length;
		return {
			tongSo: tongSoTask,
			soHoanThanh: soTaskHoanThanh,
			soQuaHan: soTaskQuaHan,
		};
	}, [danhSachCongViec]);

	return (
		<div style={{ paddingTop: 8 }}>
			<Row gutter={[16, 16]}>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title="Tổng số task"
							value={tongSo}
							prefix={<UnorderedListOutlined />}
							valueStyle={{ color: '#1890ff' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title="Task hoàn thành"
							value={soHoanThanh}
							prefix={<CheckCircleOutlined />}
							valueStyle={{ color: '#52c41a' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title="Task quá hạn"
							value={soQuaHan}
							prefix={<ClockCircleOutlined />}
							valueStyle={{ color: '#ff4d4f' }}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default Dashboard;

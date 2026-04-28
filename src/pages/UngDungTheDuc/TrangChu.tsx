import { Card, Col, Progress, Row, Timeline } from 'antd';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import ReactApexChart from 'react-apexcharts';

type TrangThaiTapLuyen = 'Hoan thanh' | 'Bo lo';

interface BuoiTap {
	id: string;
	ngayTap: string;
	loaiBaiTap: string;
	thoiLuongPhut: number;
	caloDot: number;
	ghiChu: string;
	trangThai: TrangThaiTapLuyen;
}

interface ChiSoSucKhoe {
	id: string;
	ngayDo: string;
	canNangKg: number;
	chieuCaoCm: number;
	nhipTimNghiBpm: number;
	gioNgu: number;
}

type TrangThaiMucTieu = 'Dang thuc hien' | 'Da dat' | 'Da huy';

interface MucTieu {
	id: string;
	tenMucTieu: string;
	loaiMucTieu: string;
	giaTriMucTieu: number;
	giaTriHienTai: number;
	deadline: string;
	trangThai: TrangThaiMucTieu;
}

const KHOA_LUU_BUOI_TAP = 'ung_dung_the_duc_danh_sach_buoi_tap';
const KHOA_LUU_CHI_SO = 'ung_dung_the_duc_danh_sach_chi_so';
const KHOA_LUU_MUC_TIEU = 'ung_dung_the_duc_danh_sach_muc_tieu';

const layDuLieu = <T,>(khoa: string): T[] => {
	try {
		const duLieu = localStorage.getItem(khoa);
		if (!duLieu) return [];
		const ketQua = JSON.parse(duLieu) as T[];
		return Array.isArray(ketQua) ? ketQua : [];
	} catch {
		return [];
	}
};

const tinhSoNgayLienTiep = (danhSachBuoiTap: BuoiTap[]): number => {
	const tapTheoNgay = new Set(
		danhSachBuoiTap
			.filter((buoiTap) => buoiTap.trangThai === 'Hoan thanh')
			.map((buoiTap) => moment(buoiTap.ngayTap).format('YYYY-MM-DD')),
	);
	let ngayLienTiep = 0;
	let ngayKiemTra = moment().startOf('day');
	while (tapTheoNgay.has(ngayKiemTra.format('YYYY-MM-DD'))) {
		ngayLienTiep += 1;
		ngayKiemTra = ngayKiemTra.subtract(1, 'day');
	}
	return ngayLienTiep;
};

const TrangChu = () => {
	const [danhSachBuoiTap, setDanhSachBuoiTap] = useState<BuoiTap[]>([]);
	const [danhSachChiSo, setDanhSachChiSo] = useState<ChiSoSucKhoe[]>([]);
	const [danhSachMucTieu, setDanhSachMucTieu] = useState<MucTieu[]>([]);

	useEffect(() => {
		const taiDuLieu = () => {
			setDanhSachBuoiTap(layDuLieu<BuoiTap>(KHOA_LUU_BUOI_TAP));
			setDanhSachChiSo(layDuLieu<ChiSoSucKhoe>(KHOA_LUU_CHI_SO));
			setDanhSachMucTieu(layDuLieu<MucTieu>(KHOA_LUU_MUC_TIEU));
		};
		taiDuLieu();
		window.addEventListener('storage', taiDuLieu);
		window.addEventListener('du_lieu_the_duc_cap_nhat', taiDuLieu);
		return () => {
			window.removeEventListener('storage', taiDuLieu);
			window.removeEventListener('du_lieu_the_duc_cap_nhat', taiDuLieu);
		};
	}, []);

	const thongKe = useMemo(() => {
		const dauThang = moment().startOf('month');
		const cuoiThang = moment().endOf('month');

		const buoiTapTrongThang = danhSachBuoiTap.filter((buoiTap) =>
			moment(buoiTap.ngayTap).isBetween(dauThang, cuoiThang, 'day', '[]'),
		);

		const tongBuoiTapTrongThang = buoiTapTrongThang.length;
		const tongCaloDaDot = buoiTapTrongThang.reduce((tong, buoiTap) => tong + (buoiTap.caloDot || 0), 0);
		const soNgayTapLienTiep = tinhSoNgayLienTiep(danhSachBuoiTap);
		const tongMucTieu = danhSachMucTieu.length;
		const mucTieuDaDat = danhSachMucTieu.filter((mucTieu) => mucTieu.trangThai === 'Da dat').length;
		const phanTramMucTieu = tongMucTieu ? Math.round((mucTieuDaDat / tongMucTieu) * 100) : 0;

		return {
			tongBuoiTapTrongThang,
			tongCaloDaDot,
			soNgayTapLienTiep,
			phanTramMucTieu,
		};
	}, [danhSachBuoiTap, danhSachMucTieu]);

	const duLieuCotTuan = useMemo(() => {
		const dauThang = moment().startOf('month');
		const cacNhan = ['Tuan 1', 'Tuan 2', 'Tuan 3', 'Tuan 4', 'Tuan 5'];
		const soBuoiTheoTuan = [0, 0, 0, 0, 0];
		danhSachBuoiTap.forEach((buoiTap) => {
			const ngayTap = moment(buoiTap.ngayTap);
			if (!ngayTap.isSame(moment(), 'month')) return;
			const thuTuTuan = Math.min(4, Math.floor(ngayTap.diff(dauThang, 'day') / 7));
			soBuoiTheoTuan[thuTuTuan] += 1;
		});
		return { cacNhan, soBuoiTheoTuan };
	}, [danhSachBuoiTap]);

	const duLieuCanNang = useMemo(() => {
		const daSapXep = [...danhSachChiSo].sort(
			(a, b) => moment(a.ngayDo).valueOf() - moment(b.ngayDo).valueOf(),
		);
		return {
			nhanThoiGian: daSapXep.map((chiSo) => moment(chiSo.ngayDo).format('DD/MM')),
			giaTriCanNang: daSapXep.map((chiSo) => chiSo.canNangKg),
		};
	}, [danhSachChiSo]);

	const namBuoiGanNhat = useMemo(() => {
		return [...danhSachBuoiTap]
			.sort((a, b) => moment(b.ngayTap).valueOf() - moment(a.ngayTap).valueOf())
			.slice(0, 5);
	}, [danhSachBuoiTap]);

	return (
		<div>
			<Row gutter={16}>
				<Col span={6}>
					<Card title='Tong buoi tap trong thang'>{thongKe.tongBuoiTapTrongThang}</Card>
				</Col>
				<Col span={6}>
					<Card title='Tong calo da dot'>{thongKe.tongCaloDaDot}</Card>
				</Col>
				<Col span={6}>
					<Card title='So ngay tap lien tiep'>{thongKe.soNgayTapLienTiep}</Card>
				</Col>
				<Col span={6}>
					<Card title='Muc tieu hoan thanh'>
						<Progress percent={thongKe.phanTramMucTieu} />
					</Card>
				</Col>
			</Row>

			<Row gutter={16} style={{ marginTop: 16 }}>
				<Col span={12}>
					<Card title='So buoi tap theo tung tuan trong thang'>
						<ReactApexChart
							type='bar'
							height={280}
							series={[{ name: 'So buoi', data: duLieuCotTuan.soBuoiTheoTuan }]}
							options={{
								chart: { toolbar: { show: false } },
								xaxis: { categories: duLieuCotTuan.cacNhan },
								dataLabels: { enabled: false },
							}}
						/>
					</Card>
				</Col>
				<Col span={12}>
					<Card title='Su thay doi can nang theo thoi gian'>
						<ReactApexChart
							type='line'
							height={280}
							series={[{ name: 'Can nang (kg)', data: duLieuCanNang.giaTriCanNang }]}
							options={{
								chart: { toolbar: { show: false } },
								stroke: { curve: 'smooth' },
								xaxis: { categories: duLieuCanNang.nhanThoiGian },
								dataLabels: { enabled: false },
							}}
						/>
					</Card>
				</Col>
			</Row>

			<Card title='5 buoi tap gan nhat' style={{ marginTop: 16 }}>
				<Timeline>
					{namBuoiGanNhat.map((buoiTap) => (
						<Timeline.Item key={buoiTap.id} color={buoiTap.trangThai === 'Hoan thanh' ? 'green' : 'red'}>
							{moment(buoiTap.ngayTap).format('DD/MM/YYYY')} - {buoiTap.loaiBaiTap} ({buoiTap.thoiLuongPhut}{' '}
							phut, {buoiTap.caloDot} calo)
						</Timeline.Item>
					))}
				</Timeline>
			</Card>
		</div>
	);
};

export default TrangChu;

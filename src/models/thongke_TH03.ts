import { useModel } from 'umi';

export default function useThongKeModel() {
	const { lichHen } = useModel('lichhen_TH03');
	const { services } = useModel('dichvu_TH03');
	const { staffs } = useModel('nhanvien_TH03');

	const thongKeNgay = () => {
		const map: Record<string, number> = {};

		lichHen.forEach((l: any) => {
			const ngay = new Date(l.ngayGioHen).toLocaleDateString();
			map[ngay] = (map[ngay] || 0) + 1;
		});

		return Object.keys(map).map((ngay) => ({
			ngay,
			soLuong: map[ngay],
		}));
	};

	const thongKeThang = () => {
		const map: Record<string, number> = {};

		lichHen.forEach((l: any) => {
			const d = new Date(l.ngayGioHen);
			const thang = `${d.getMonth() + 1}/${d.getFullYear()}`;

			map[thang] = (map[thang] || 0) + 1;
		});

		return Object.keys(map).map((thang) => ({
			thang,
			soLuong: map[thang],
		}));
	};

	const doanhThuNhanVien = () => {
		return staffs.map((nv: any) => {
			const ds = lichHen.filter((l: any) => l.maNV === nv.id && l.trangThai === 'Hoàn thành');

			const tong = ds.reduce((sum: number, l: any) => {
				const dv = services.find((d: any) => d.id === l.maDV);
				return sum + (dv?.gia || 0);
			}, 0);

			return {
				tenNV: nv.tenNV,
				doanhThu: tong,
			};
		});
	};

	const doanhThuDichVu = () => {
		return services.map((dv: any) => {
			const ds = lichHen.filter((l: any) => l.maDV === dv.id && l.trangThai === 'Hoàn thành');

			return {
				tenDV: dv.tenDV,
				doanhThu: ds.length * dv.gia,
			};
		});
	};

	return {
		thongKeNgay,
		thongKeThang,
		doanhThuNhanVien,
		doanhThuDichVu,
	};
}

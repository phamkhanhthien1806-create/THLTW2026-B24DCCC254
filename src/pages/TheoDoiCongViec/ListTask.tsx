import { Button, Input, Select, Space, Table, Tag, message } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { FilterValue, SorterResult } from 'antd/es/table/interface';
import { useEffect, useMemo, useState } from 'react';

const KHOA_LUU_TRU_CONG_VIEC = 'theoDoiCongViec_danhSach';
const KHOA_PHIEN_CHINH_SUA_TASK = 'theoDoiCongViec_idChinhSua';

type TrangThaiCongViec = 'canLam' | 'dangLam' | 'hoanThanh';

interface CongViec {
	maDinhDanh: string;
	tenCongViec: string;
	moTa: string;
	hanChot: string;
	mucDoUuTien: 'cao' | 'trungBinh' | 'thap';
	the: string;
	trangThai: TrangThaiCongViec;
}

const NHAN_TRANG_THAI: Record<TrangThaiCongViec, string> = {
	canLam: 'Cần làm',
	dangLam: 'Đang làm',
	hoanThanh: 'Hoàn thành',
};

const NHAN_UU_TIEN: Record<string, string> = {
	cao: 'Cao',
	trungBinh: 'Trung bình',
	thap: 'Thấp',
};

const MAU_UU_TIEN: Record<string, string> = {
	cao: 'red',
	trungBinh: 'orange',
	thap: 'default',
};

const ListTask = () => {
	const [danhSachCongViec, datDanhSachCongViec] = useState<CongViec[]>([]);
	const [daNapDuLieuLanDau, datDaNapDuLieuLanDau] = useState(false);

	const [tuKhoaTimKiem, datTuKhoaTimKiem] = useState('');
	const [boLocTrangThai, datBoLocTrangThai] = useState<TrangThaiCongViec | 'tatCa'>('tatCa');

	type HuongSapXepHan = 'tangDan' | 'giamDan' | undefined;
	const [huongSapXepHan, datHuongSapXepHan] = useState<HuongSapXepHan>(undefined);

	useEffect(() => {
		try {
			const chuoiJson = localStorage.getItem(KHOA_LUU_TRU_CONG_VIEC);
			if (!chuoiJson) {
				datDanhSachCongViec([]);
			} else {
				const duLieu = JSON.parse(chuoiJson) as CongViec[];
				datDanhSachCongViec(Array.isArray(duLieu) ? duLieu : []);
			}
		} catch {
			datDanhSachCongViec([]);
		} finally {
			datDaNapDuLieuLanDau(true);
		}
	}, []);

	useEffect(() => {
		if (!daNapDuLieuLanDau) return;
		try {
			localStorage.setItem(KHOA_LUU_TRU_CONG_VIEC, JSON.stringify(danhSachCongViec));
		} catch {}
	}, [danhSachCongViec, daNapDuLieuLanDau]);

	const xoaCongViec = (maDinhDanh: string) => {
		datDanhSachCongViec((truoc) => truoc.filter((cv) => cv.maDinhDanh !== maDinhDanh));
	};

	const ghiNhanChinhSuaVaHuongDan = (maDinhDanh: string) => {
		try {
			sessionStorage.setItem(KHOA_PHIEN_CHINH_SUA_TASK, maDinhDanh);
			message.info('Đã chọn task. Mở tab "Thêm / chỉnh sửa task" để chỉnh sửa.');
		} catch {
			message.warning('Không ghi được phiên chỉnh sửa.');
		}
	};

	const duLieuBang = useMemo(() => {
		let ketQua = [...danhSachCongViec];

		if (boLocTrangThai !== 'tatCa') {
			ketQua = ketQua.filter((cv) => cv.trangThai === boLocTrangThai);
		}

		const chuanHoa = tuKhoaTimKiem.trim().toLowerCase();
		if (chuanHoa) {
			ketQua = ketQua.filter((cv) => cv.tenCongViec.toLowerCase().includes(chuanHoa));
		}

		if (huongSapXepHan) {
			ketQua.sort((a, b) => {
				const tgA = new Date(a.hanChot).getTime();
				const tgB = new Date(b.hanChot).getTime();
				return huongSapXepHan === 'tangDan' ? tgA - tgB : tgB - tgA;
			});
		}

		return ketQua;
	}, [danhSachCongViec, boLocTrangThai, tuKhoaTimKiem, huongSapXepHan]);

	const cotBang: ColumnsType<CongViec> = [
		{
			title: 'Tên task',
			dataIndex: 'tenCongViec',
			key: 'tenCongViec',
			ellipsis: true,
		},
		{
			title: 'Mô tả',
			dataIndex: 'moTa',
			key: 'moTa',
			ellipsis: true,
			width: 220,
		},
		{
			title: 'Deadline',
			dataIndex: 'hanChot',
			key: 'hanChot',
			sorter: true,
			sortOrder: huongSapXepHan === 'tangDan' ? 'ascend' : huongSapXepHan === 'giamDan' ? 'descend' : null,
			width: 130,
		},
		{
			title: 'Ưu tiên',
			dataIndex: 'mucDoUuTien',
			key: 'mucDoUuTien',
			render: (giaTri: string) => <Tag color={MAU_UU_TIEN[giaTri]}>{NHAN_UU_TIEN[giaTri] ?? giaTri}</Tag>,
			width: 110,
		},
		{
			title: 'Tag',
			dataIndex: 'the',
			key: 'the',
			render: (giaTri: string) => (giaTri ? <Tag>{giaTri}</Tag> : '—'),
			width: 100,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			render: (giaTri: TrangThaiCongViec) => NHAN_TRANG_THAI[giaTri],
			width: 120,
		},
		{
			title: 'Thao tác',
			key: 'thaoTac',
			fixed: 'right',
			width: 160,
			render: (_, banGhi) => (
				<Space size='small'>
					<Button type='primary' size='small' onClick={() => ghiNhanChinhSuaVaHuongDan(banGhi.maDinhDanh)}>
						Chỉnh sửa
					</Button>
					<Button type='primary' danger size='small' onClick={() => xoaCongViec(banGhi.maDinhDanh)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	const xuLyThayDoiBang = (
		_pagination: TablePaginationConfig,
		_boLoc: Record<string, FilterValue | null>,
		boTriSapXep: SorterResult<CongViec> | SorterResult<CongViec>[],
	) => {
		if (!Array.isArray(boTriSapXep) && boTriSapXep.field === 'hanChot') {
			if (boTriSapXep.order === 'ascend') {
				datHuongSapXepHan('tangDan');
			} else if (boTriSapXep.order === 'descend') {
				datHuongSapXepHan('giamDan');
			} else {
				datHuongSapXepHan(undefined);
			}
		}
	};

	return (
		<div style={{ paddingTop: 8 }}>
			<Space wrap style={{ marginBottom: 16 }}>
				<Input
					allowClear
					placeholder='Tìm theo tên task'
					style={{ width: 260 }}
					value={tuKhoaTimKiem}
					onChange={(e) => datTuKhoaTimKiem(e.target.value)}
				/>
				<Select
					style={{ width: 200 }}
					value={boLocTrangThai}
					onChange={datBoLocTrangThai}
					options={[
						{ value: 'tatCa', label: 'Tất cả trạng thái' },
						{ value: 'canLam', label: NHAN_TRANG_THAI.canLam },
						{ value: 'dangLam', label: NHAN_TRANG_THAI.dangLam },
						{ value: 'hoanThanh', label: NHAN_TRANG_THAI.hoanThanh },
					]}
				/>
			</Space>

			<Table<CongViec>
				rowKey='maDinhDanh'
				columns={cotBang}
				dataSource={duLieuBang}
				scroll={{ x: 960 }}
				onChange={xuLyThayDoiBang}
				pagination={{ pageSize: 8, showSizeChanger: false }}
			/>
		</div>
	);
};

export default ListTask;

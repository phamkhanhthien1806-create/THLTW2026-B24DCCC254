import { Tag } from 'antd';
import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';

const KHOA_LUU_TRU_CONG_VIEC = 'theoDoiCongViec_danhSach';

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

const COT_KANBAN: { maCot: TrangThaiCongViec; tieuDeCot: string }[] = [
	{ maCot: 'canLam', tieuDeCot: 'Cần làm' },
	{ maCot: 'dangLam', tieuDeCot: 'Đang làm' },
	{ maCot: 'hoanThanh', tieuDeCot: 'Hoàn thành' },
];

const MAU_UU_TIEN: Record<string, string> = {
	cao: 'red',
	trungBinh: 'orange',
	thap: 'default',
};

const NHAN_UU_TIEN: Record<string, string> = {
	cao: 'Cao',
	trungBinh: 'Trung bình',
	thap: 'Thấp',
};

function tinhDanhSachSauKeoKanban(
	danhSachHienTai: CongViec[],
	maDinhDanh: string,
	cotDich: TrangThaiCongViec,
	chiSoTrongCotDich: number,
): CongViec[] {
	const banGhi = danhSachHienTai.find((cv) => cv.maDinhDanh === maDinhDanh);
	if (!banGhi) return danhSachHienTai;

	const khongChuaBanKeo = danhSachHienTai.filter((cv) => cv.maDinhDanh !== maDinhDanh);
	const layTheoCot = (tt: TrangThaiCongViec) => khongChuaBanKeo.filter((cv) => cv.trangThai === tt);

	let danhSachCanLam = layTheoCot('canLam');
	let danhSachDangLam = layTheoCot('dangLam');
	let danhSachHoanThanh = layTheoCot('hoanThanh');

	const banGhiDaCapNhat: CongViec = { ...banGhi, trangThai: cotDich };

	if (cotDich === 'canLam') {
		danhSachCanLam = [
			...danhSachCanLam.slice(0, chiSoTrongCotDich),
			banGhiDaCapNhat,
			...danhSachCanLam.slice(chiSoTrongCotDich),
		];
	} else if (cotDich === 'dangLam') {
		danhSachDangLam = [
			...danhSachDangLam.slice(0, chiSoTrongCotDich),
			banGhiDaCapNhat,
			...danhSachDangLam.slice(chiSoTrongCotDich),
		];
	} else {
		danhSachHoanThanh = [
			...danhSachHoanThanh.slice(0, chiSoTrongCotDich),
			banGhiDaCapNhat,
			...danhSachHoanThanh.slice(chiSoTrongCotDich),
		];
	}

	return [...danhSachCanLam, ...danhSachDangLam, ...danhSachHoanThanh];
}

function KanbanBoard() {
	const [danhSachCongViec, datDanhSachCongViec] = useState<CongViec[]>([]);
	const [daNapDuLieuLanDau, datDaNapDuLieuLanDau] = useState(false);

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

	const xuLyKetThucKeo = (ketQua: DropResult) => {
		const { destination, source, draggableId } = ketQua;
		if (!destination) return;
		if (destination.droppableId === source.droppableId && destination.index === source.index) return;

		const cotDich = destination.droppableId as TrangThaiCongViec;
		datDanhSachCongViec((truoc) => tinhDanhSachSauKeoKanban(truoc, draggableId, cotDich, destination.index));
	};

	const locCongViecTheoCot = (maCot: TrangThaiCongViec): CongViec[] =>
		danhSachCongViec.filter((cv) => cv.trangThai === maCot);

	return (
		<div style={{ paddingTop: 8 }}>
			<DragDropContext onDragEnd={xuLyKetThucKeo}>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(3, 1fr)',
						gap: 16,
						alignItems: 'flex-start',
					}}
				>
					{COT_KANBAN.map((cot) => {
						const danhSachTrongCot = locCongViecTheoCot(cot.maCot);
						return (
							<Droppable droppableId={cot.maCot} key={cot.maCot}>
								{(cungCapTha) => (
									<div
										ref={cungCapTha.innerRef}
										{...cungCapTha.droppableProps}
										style={{
											background: '#f5f5f5',
											borderRadius: 8,
											padding: 12,
											minHeight: 400,
											border: '1px solid #e8e8e8',
										}}
									>
										<div style={{ fontWeight: 600, marginBottom: 12, fontSize: 15 }}>
											{cot.tieuDeCot} <Tag color='blue'>{danhSachTrongCot.length}</Tag>
										</div>
										{danhSachTrongCot.map((congViec, chiSo) => (
											<Draggable draggableId={congViec.maDinhDanh} index={chiSo} key={congViec.maDinhDanh}>
												{(cungCapKeo) => (
													<div
														ref={cungCapKeo.innerRef}
														{...cungCapKeo.draggableProps}
														{...cungCapKeo.dragHandleProps}
														style={{
															...cungCapKeo.draggableProps.style,
															background: '#fff',
															padding: 12,
															marginBottom: 8,
															borderRadius: 6,
															boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
															border: '1px solid #f0f0f0',
														}}
													>
														<div style={{ fontWeight: 500 }}>{congViec.tenCongViec}</div>
														{congViec.moTa ? (
															<div
																style={{
																	fontSize: 12,
																	color: '#666',
																	marginTop: 4,
																	overflow: 'hidden',
																	textOverflow: 'ellipsis',
																	display: '-webkit-box',
																	WebkitLineClamp: 2,
																	WebkitBoxOrient: 'vertical',
																}}
															>
																{congViec.moTa}
															</div>
														) : null}
														<div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
															<Tag color={MAU_UU_TIEN[congViec.mucDoUuTien]}>{NHAN_UU_TIEN[congViec.mucDoUuTien]}</Tag>
															{congViec.the ? <Tag>{congViec.the}</Tag> : null}
														</div>
														<div style={{ fontSize: 11, color: '#999', marginTop: 6 }}>Hạn: {congViec.hanChot}</div>
													</div>
												)}
											</Draggable>
										))}
										{cungCapTha.placeholder}
									</div>
								)}
							</Droppable>
						);
					})}
				</div>
			</DragDropContext>
		</div>
	);
}

export default KanbanBoard;

import { useState } from 'react';
import { Button, Card, Row, Col, Table, Typography } from 'antd';

const { Title } = Typography;

type LUA_CHON = 'BÚA' | 'KÉO' | 'BAO';
const CAC_LUA_CHON: LUA_CHON[] = ['BÚA', 'KÉO', 'BAO'];

interface duLieuTranDau {
	luotDau: number;
	nguoiChoi: LUA_CHON;
	may: LUA_CHON;
	ketQua: String;
}

// hàm tính kết quả trận đấu
const ketQuaTranDau = (nguoiChoi: LUA_CHON, may: LUA_CHON) => {
	if (nguoiChoi === may) return 'HÒA';
	if (
		(nguoiChoi === 'KÉO' && may === 'BAO') ||
		(nguoiChoi === 'BÚA' && may === 'KÉO') ||
		(nguoiChoi === 'BAO' && may === 'BÚA')
	) {
		return 'THẮNG';
	}
	return 'THUA';
};

// lịch sử trận đấu
const TroChoiKeoBuaBao = () => {
	const [duLieuLichSuTranDau, setDuLiueLichSuTranDau] = useState<duLieuTranDau[]>([]);
	const [vongDau, setVongDau] = useState(1);

	const choiGame = (nguoiChoiLuaChon: LUA_CHON) => {
		const mayLuaChon = CAC_LUA_CHON[Math.floor(Math.random() * CAC_LUA_CHON.length)];
		const ketQua = ketQuaTranDau(nguoiChoiLuaChon, mayLuaChon);

		const vongDauMoi: duLieuTranDau = {
			luotDau: vongDau,
			nguoiChoi: nguoiChoiLuaChon,
			may: mayLuaChon,
			ketQua: ketQua,
		};

		setDuLiueLichSuTranDau([...duLieuLichSuTranDau, vongDauMoi]);
		setVongDau(vongDau + 1);
	};

	const columns = [
		{
			title: 'Ván',
			dataIndex: 'luotDau',
			key: 'luotDau',
		},
		{
			title: 'Người chơi',
			dataIndex: 'nguoiChoi',
			key: 'nguoiChoi',
		},
		{
			title: 'Máy tính',
			dataIndex: 'may',
			key: 'may',
		},
		{
			title: 'Kết quả',
			dataIndex: 'ketQua',
			key: 'ketQua',
		},
	];
	return (
		<div style={{ padding: 40 }}>
			<Card>
				<Title level={2}>Trò chơi Oẳn Tù Tì</Title>

				<Row gutter={16} style={{ marginBottom: 20 }}>
					<Col>
						<Button type='primary' onClick={() => choiGame('BÚA')}>
							BÚA
						</Button>
					</Col>

					<Col>
						<Button type='primary' onClick={() => choiGame('KÉO')}>
							KÉO
						</Button>
					</Col>

					<Col>
						<Button type='primary' onClick={() => choiGame('BAO')}>
							BAO
						</Button>
					</Col>
				</Row>

				<Table dataSource={duLieuLichSuTranDau} columns={columns} pagination={false} />
			</Card>
		</div>
	);
};
export default TroChoiKeoBuaBao;

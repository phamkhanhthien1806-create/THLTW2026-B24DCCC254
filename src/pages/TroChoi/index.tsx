import { useState } from 'react';
import { Card, Button, InputNumber, Alert, Space, Typography } from 'antd';

const { Title, Text } = Typography;
const so_nho_nhat = 1;
const so_lon_nhat = 100;
const luot_doan_toi_da = 10;
const TroChoi = () => {
	const [soNgauNhien, setSoNgauNhien] = useState(Math.floor(Math.random() * 100) + 1);
	const [soDuocDuDoan, setSoDuocDuDoan] = useState<number | null>(null);
	const [soLuotDaChoi, setSoLuotDaChoi] = useState(0);
	const [thongBao, setThongBao] = useState<string>(' ');
	const [ketThucGame, setKetThucGame] = useState(false);

	// hàm xử lý trò chơi
	const xylygame = () => {
		if (soDuocDuDoan == null) {
			setThongBao('Vui lòng nhập số.');
			return;
		}
		const luotMoi = soLuotDaChoi + 1;
		setSoLuotDaChoi(luotMoi);

		if (soDuocDuDoan < soNgauNhien) {
			setThongBao('Bạn đoán quá thấp!');
		} else if (soDuocDuDoan > soNgauNhien) {
			setThongBao('Bạn đoán quá cao!');
		} else {
			setThongBao('Chúc mừng! Bạn đã đoán đúng!');
			setKetThucGame(true);
			return;
		}

		if (luotMoi >= luot_doan_toi_da) {
			setThongBao(`Bạn đã hết lượt! Số đúng là ${soNgauNhien}.`);
			setKetThucGame(true);
		}
	};

	const choiLai = () => {
		setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
		setSoDuocDuDoan(null);
		setSoLuotDaChoi(0);
		setThongBao('');
		setKetThucGame(false);
	};

	return (
		<div style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }}>
			<Card style={{ width: 400 }}>
				<Space direction='vertical' style={{ width: '100%' }}>
					<Title level={3}>Trò chơi đoán số</Title>
					<Text>Còn {luot_doan_toi_da - soLuotDaChoi} lượt</Text>

					<InputNumber
						min={so_nho_nhat}
						max={so_lon_nhat}
						value={soDuocDuDoan ?? undefined}
						onChange={(v) => setSoDuocDuDoan(v)}
						disabled={ketThucGame}
						style={{ width: '100%' }}
					/>

					<Button type='primary' onClick={xylygame} disabled={ketThucGame}>
						Đoán
					</Button>

					{thongBao && <Alert message={thongBao} type='info' showIcon />}

					{ketThucGame && <Button onClick={choiLai}>Chơi lại</Button>}
				</Space>
			</Card>
		</div>
	);
};
export default TroChoi;

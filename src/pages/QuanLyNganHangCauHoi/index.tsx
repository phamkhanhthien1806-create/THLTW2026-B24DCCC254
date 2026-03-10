// import React from "react";
import { Tabs } from 'antd';
import QuanLyKhoiKienThuc from './QuanLyKhoiKienThuc';
import QuanLyMonHoc from './QuanyMonHoc';
import QuanLyCauHoi from './QuanLyCauHoi';
// import QuanLyDeThi from "./QuanLyDeThi";

const { TabPane } = Tabs;

const QuanLyNganHangCauHoi = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Hệ thống quản lý ngân hàng câu hỏi</h1>

			<Tabs defaultActiveKey='1'>
				<TabPane tab='Khối kiến thức' key='1'>
					<QuanLyKhoiKienThuc />
				</TabPane>

				<TabPane tab='Môn học' key='2'>
					<QuanLyMonHoc />
				</TabPane>

				<TabPane tab='Câu hỏi' key='3'>
					<QuanLyCauHoi />
				</TabPane>

				<TabPane tab='Đề thi' key='4'>
					{/* <QuanLyDeThi /> */}
				</TabPane>
			</Tabs>
		</div>
	);
};

export default QuanLyNganHangCauHoi;

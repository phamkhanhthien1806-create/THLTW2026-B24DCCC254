import { useState } from 'react';
import { Tabs } from 'antd';
import TrangChu from './TrangChu';
import TrangChiTietBaiViet from './TrangChiTietBaiViet';
import TrangGioiThieu from './TrangGioiThieu';
import QuanLyBaiViet from './QuanLyBaiViet';
import QuanLyThe from './QuanLyThe';
import useBlogModel from '@/models/blog';

const { TabPane } = Tabs;

const BlogCaNhan = () => {
	const blog = useBlogModel();
	const [activeTab, setActiveTab] = useState('1');
	const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

	const handleSelectPost = (postId: string) => {
		setSelectedPostId(postId);
		setActiveTab('2');
	};

	const handleBackFromDetail = () => {
		setSelectedPostId(null);
		setActiveTab('1');
	};

	return (
		<div style={{ padding: 20 }}>
			<h1>Blog Cá Nhân</h1>

			<Tabs activeKey={activeTab} onChange={setActiveTab}>
				<TabPane tab='Trang chủ' key='1'>
					<TrangChu blog={blog} onSelectPost={handleSelectPost} />
				</TabPane>

				<TabPane tab='Chi tiết bài viết' key='2'>
					<TrangChiTietBaiViet blog={blog} selectedPostId={selectedPostId} onBack={handleBackFromDetail} />
				</TabPane>

				<TabPane tab='Giới thiệu' key='3'>
					<TrangGioiThieu blog={blog} />
				</TabPane>

				<TabPane tab='Quản lý bài viết' key='4'>
					<QuanLyBaiViet blog={blog} />
				</TabPane>

				<TabPane tab='Quản lý thẻ' key='5'>
					<QuanLyThe blog={blog} />
				</TabPane>
			</Tabs>
		</div>
	);
};

export default BlogCaNhan;

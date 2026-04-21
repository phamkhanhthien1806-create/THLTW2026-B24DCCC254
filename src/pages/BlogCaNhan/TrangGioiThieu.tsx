import { Card, Avatar, Button, Space, Row, Col, Divider, Tag, Input, message } from 'antd';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined, MailOutlined } from '@ant-design/icons';
import { useState } from 'react';

interface TrangGioiThieuProps {
	blog: any;
}

const TrangGioiThieu: React.FC<TrangGioiThieuProps> = ({ blog }) => {
	const [editMode, setEditMode] = useState(false);
	const [form, setForm] = useState({
		name: blog.author.name,
		avatar: blog.author.avatar,
		bio: blog.author.bio,
		skills: blog.author.skills.join(', '),
		github: blog.author.socialLinks.github || '',
		linkedin: blog.author.socialLinks.linkedin || '',
		twitter: blog.author.socialLinks.twitter || '',
		email: blog.author.socialLinks.email || '',
	});

	const handleSave = () => {
		if (!form.name.trim()) {
			message.error('Vui lòng nhập tên');
			return;
		}
		blog.updateAuthor({
			name: form.name,
			avatar: form.avatar,
			bio: form.bio,
			skills: form.skills.split(',').map((s: string) => s.trim()),
			socialLinks: {
				github: form.github,
				linkedin: form.linkedin,
				twitter: form.twitter,
				email: form.email,
			},
		});
		setEditMode(false);
		message.success('Cập nhật thông tin thành công');
	};

	if (editMode) {
		return (
			<div>
				<h2>Chỉnh sửa thông tin cá nhân</h2>
				<Card style={{ maxWidth: 600 }}>
					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Tên:</label>
						<Input
							value={form.name}
							onChange={(e) => setForm({ ...form, name: e.target.value })}
							placeholder='Nhập tên'
						/>
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>URL Ảnh đại diện:</label>
						<Input
							value={form.avatar}
							onChange={(e) => setForm({ ...form, avatar: e.target.value })}
							placeholder='Nhập URL ảnh'
						/>
						{form.avatar && (
							<div style={{ marginTop: 10 }}>
								<Avatar size={80} src={form.avatar} />
							</div>
						)}
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Tiểu sử:</label>
						<Input.TextArea
							rows={4}
							value={form.bio}
							onChange={(e) => setForm({ ...form, bio: e.target.value })}
							placeholder='Nhập tiểu sử'
						/>
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>
							Kỹ năng (cách nhau bởi dấu phẩy):
						</label>
						<Input
							value={form.skills}
							onChange={(e) => setForm({ ...form, skills: e.target.value })}
							placeholder='React, TypeScript, JavaScript...'
						/>
					</div>

					<Divider>Liên kết mạng xã hội</Divider>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>GitHub:</label>
						<Input
							prefix={<GithubOutlined />}
							value={form.github}
							onChange={(e) => setForm({ ...form, github: e.target.value })}
							placeholder='https://github.com/username'
						/>
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>LinkedIn:</label>
						<Input
							prefix={<LinkedinOutlined />}
							value={form.linkedin}
							onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
							placeholder='https://linkedin.com/in/username'
						/>
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Twitter:</label>
						<Input
							prefix={<TwitterOutlined />}
							value={form.twitter}
							onChange={(e) => setForm({ ...form, twitter: e.target.value })}
							placeholder='https://twitter.com/username'
						/>
					</div>

					<div style={{ marginBottom: 16 }}>
						<label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Email:</label>
						<Input
							prefix={<MailOutlined />}
							value={form.email}
							onChange={(e) => setForm({ ...form, email: e.target.value })}
							placeholder='email@example.com'
						/>
					</div>

					<Space style={{ marginTop: 20 }}>
						<Button type='primary' onClick={handleSave}>
							Lưu
						</Button>
						<Button onClick={() => setEditMode(false)}>Hủy</Button>
					</Space>
				</Card>
			</div>
		);
	}

	return (
		<div>
			<h2>Giới thiệu</h2>
			<Card>
				<Row gutter={[24, 24]}>
					<Col xs={24} sm={8} style={{ textAlign: 'center' }}>
						<Avatar size={150} src={blog.author.avatar} />
					</Col>
					<Col xs={24} sm={16}>
						<h1 style={{ margin: '0 0 16px 0' }}>{blog.author.name}</h1>
						<div style={{ marginBottom: 20, lineHeight: 1.8 }}>
							<p>{blog.author.bio}</p>
						</div>

						<h3>🛠️ Kỹ năng</h3>
						<div style={{ marginBottom: 20 }}>
							{blog.author.skills.map((skill: string, index: number) => (
								<Tag key={index} color='blue' style={{ marginBottom: 8 }}>
									{skill}
								</Tag>
							))}
						</div>

						<h3>🔗 Liên kết</h3>
						<Space direction='vertical' style={{ marginBottom: 20 }}>
							{blog.author.socialLinks.github && (
								<Button icon={<GithubOutlined />} block href={blog.author.socialLinks.github} target='_blank'>
									GitHub
								</Button>
							)}
							{blog.author.socialLinks.linkedin && (
								<Button icon={<LinkedinOutlined />} block href={blog.author.socialLinks.linkedin} target='_blank'>
									LinkedIn
								</Button>
							)}
							{blog.author.socialLinks.twitter && (
								<Button icon={<TwitterOutlined />} block href={blog.author.socialLinks.twitter} target='_blank'>
									Twitter
								</Button>
							)}
							{blog.author.socialLinks.email && (
								<Button icon={<MailOutlined />} block href={`mailto:${blog.author.socialLinks.email}`}>
									Email
								</Button>
							)}
						</Space>

						<Button type='primary' onClick={() => setEditMode(true)}>
							Chỉnh sửa thông tin
						</Button>
					</Col>
				</Row>

				<Divider />

				<h3>📊 Thống kê</h3>
				<Row gutter={[16, 16]}>
					<Col xs={12} sm={6}>
						<Card type='inner'>
							<div style={{ textAlign: 'center' }}>
								<h2 style={{ margin: 0, color: '#1890ff' }}>{blog.posts.length}</h2>
								<p style={{ margin: 0, color: '#999' }}>Tổng bài viết</p>
							</div>
						</Card>
					</Col>
					<Col xs={12} sm={6}>
						<Card type='inner'>
							<div style={{ textAlign: 'center' }}>
								<h2 style={{ margin: 0, color: '#52c41a' }}>
									{blog.posts.filter((p: any) => p.status === 'Đã đăng').length}
								</h2>
								<p style={{ margin: 0, color: '#999' }}>Bài đã đăng</p>
							</div>
						</Card>
					</Col>
					<Col xs={12} sm={6}>
						<Card type='inner'>
							<div style={{ textAlign: 'center' }}>
								<h2 style={{ margin: 0, color: '#faad14' }}>
									{blog.posts.filter((p: any) => p.status === 'Nháp').length}
								</h2>
								<p style={{ margin: 0, color: '#999' }}>Nháp</p>
							</div>
						</Card>
					</Col>
					<Col xs={12} sm={6}>
						<Card type='inner'>
							<div style={{ textAlign: 'center' }}>
								<h2 style={{ margin: 0, color: '#ff4d4f' }}>
									{blog.posts.reduce((sum: number, p: any) => sum + p.viewCount, 0)}
								</h2>
								<p style={{ margin: 0, color: '#999' }}>Tổng lượt xem</p>
							</div>
						</Card>
					</Col>
				</Row>
			</Card>
		</div>
	);
};

export default TrangGioiThieu;

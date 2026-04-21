import { useState, useEffect } from 'react';
import { Card, Button, Tag, Space, Row, Col, Empty, Divider, Image, Avatar } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import { BlogPost } from '@/models/blog';

interface TrangChiTietBaiVietProps {
	blog: any;
	selectedPostId: string | null;
	onBack: () => void;
}

const TrangChiTietBaiViet: React.FC<TrangChiTietBaiVietProps> = ({ blog, selectedPostId, onBack }) => {
	const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
	const [viewCounted, setViewCounted] = useState(false);

	const selectedPost = selectedPostId ? blog.posts.find((p: BlogPost) => p.id === selectedPostId) : null;

	useEffect(() => {
		if (selectedPost && !viewCounted) {
			blog.incrementViewCount(selectedPost.id);
			setViewCounted(true);
		}
	}, [selectedPost, viewCounted, blog]);

	useEffect(() => {
		setViewCounted(false);
	}, [selectedPostId]);

	useEffect(() => {
		if (selectedPost) {
			const related = blog.posts
				.filter(
					(p: BlogPost) =>
						p.status === 'Đã đăng' &&
						p.id !== selectedPost.id &&
						p.tags.some((tag: string) => selectedPost.tags.includes(tag)),
				)
				.slice(0, 3);
			setRelatedPosts(related);
		}
	}, [selectedPost, blog.posts]);

	const getTagName = (tagId: string) => {
		const tag = blog.tags.find((t: any) => t.id === tagId);
		return tag ? tag.name : tagId;
	};

	if (!selectedPost) {
		return (
			<div>
				<h2>Chi tiết bài viết</h2>
				<p style={{ marginBottom: 20, color: '#999' }}>Chọn một bài viết từ trang chủ để xem chi tiết</p>
				<Empty description='Vui lòng chọn một bài viết' />
			</div>
		);
	}

	return (
		<div>
			<Button icon={<ArrowLeftOutlined />} onClick={onBack} style={{ marginBottom: 20 }}>
				Quay lại
			</Button>

			<Card>
				<Image src={selectedPost.featuredImage} width='100%' style={{ marginBottom: 20 }} />

				<h1 style={{ marginBottom: 20 }}>{selectedPost.title}</h1>

				<Space direction='vertical' style={{ width: '100%', marginBottom: 20 }}>
					<div>
						<Space>
							<Avatar src={blog.author.avatar} size={40} />
							<div>
								<p style={{ margin: 0, fontWeight: 'bold' }}>{selectedPost.author}</p>
								<p style={{ margin: 0, fontSize: 12, color: '#999' }}>
									{selectedPost.createdAt} | {selectedPost.viewCount} lượt xem
								</p>
							</div>
						</Space>
					</div>

					<div>
						{selectedPost.tags.map((tagId: string) => (
							<Tag key={tagId} color='blue'>
								{getTagName(tagId)}
							</Tag>
						))}
					</div>
				</Space>

				<Divider />

				<div className='markdown-content' style={{ lineHeight: 1.8, fontSize: 16 }}>
					<ReactMarkdown
						components={{
							h1: ({ node, ...props }) => <h1 style={{ marginTop: 24, marginBottom: 16 }} {...props} />,
							h2: ({ node, ...props }) => <h2 style={{ marginTop: 20, marginBottom: 14 }} {...props} />,
							h3: ({ node, ...props }) => <h3 style={{ marginTop: 16, marginBottom: 12 }} {...props} />,
							p: ({ node, ...props }) => <p style={{ marginBottom: 12 }} {...props} />,
							code: ({ node, inline, ...props }) =>
								inline ? (
									<code
										style={{
											backgroundColor: '#f5f5f5',
											padding: '2px 6px',
											borderRadius: 3,
											fontFamily: 'monospace',
										}}
										{...props}
									/>
								) : (
									<code
										style={{
											backgroundColor: '#f5f5f5',
											padding: 12,
											borderRadius: 4,
											display: 'block',
											overflow: 'auto',
											fontFamily: 'monospace',
										}}
										{...props}
									/>
								),
							blockquote: ({ node, ...props }) => (
								<blockquote
									style={{
										borderLeft: '4px solid #1890ff',
										paddingLeft: 16,
										marginLeft: 0,
										marginBottom: 12,
										color: '#666',
										fontStyle: 'italic',
									}}
									{...props}
								/>
							),
							ul: ({ node, ...props }) => <ul style={{ marginBottom: 12, paddingLeft: 20 }} {...props} />,
							ol: ({ node, ...props }) => <ol style={{ marginBottom: 12, paddingLeft: 20 }} {...props} />,
							li: ({ node, ...props }) => <li style={{ marginBottom: 6 }} {...props} />,
							hr: ({ node, ...props }) => <hr style={{ margin: '20px 0' }} {...props} />,
							table: ({ node, ...props }) => (
								<table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 12 }} {...props} />
							),
							th: ({ node, ...props }) => (
								<th style={{ border: '1px solid #ddd', padding: 8, backgroundColor: '#f5f5f5' }} {...props} />
							),
							td: ({ node, ...props }) => <td style={{ border: '1px solid #ddd', padding: 8 }} {...props} />,
						}}
					>
						{selectedPost.content}
					</ReactMarkdown>
				</div>

				<Divider />

				<h3> Bài viết liên quan</h3>
				{relatedPosts.length === 0 ? (
					<Empty description='Không có bài viết liên quan' />
				) : (
					<Row gutter={[16, 16]}>
						{relatedPosts.map((post: BlogPost) => (
							<Col key={post.id} xs={24} sm={12} lg={8}>
								<Card
									hoverable
									onClick={() => {}}
									cover={<img alt={post.title} src={post.featuredImage} style={{ height: 150, objectFit: 'cover' }} />}
									style={{ cursor: 'pointer' }}
								>
									<Card.Meta
										title={<small>{post.title}</small>}
										description={
											<div>
												<small style={{ color: '#999' }}>
													{post.viewCount} | {post.createdAt}
												</small>
											</div>
										}
									/>
								</Card>
							</Col>
						))}
					</Row>
				)}
			</Card>
		</div>
	);
};

export default TrangChiTietBaiViet;

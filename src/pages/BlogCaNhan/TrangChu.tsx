import { useState, useEffect } from 'react';
import { Card, Row, Col, Pagination, Button, Tag, Input, Space, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import debounce from 'lodash.debounce';
import { BlogPost } from '@/models/blog';

interface TrangChuProps {
	blog: any;
	onSelectPost: (postId: string) => void;
}

const TrangChu: React.FC<TrangChuProps> = ({ blog, onSelectPost }) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [searchKeyword, setSearchKeyword] = useState('');
	const [selectedTag, setSelectedTag] = useState<string | null>(null);
	const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);

	const POSTS_PER_PAGE = 9;

	const debouncedSearch = debounce((keyword: string) => {
		filterPosts(keyword, selectedTag);
	}, 300);

	const filterPosts = (keyword: string, tag: string | null) => {
		let posts = blog.posts.filter((p: BlogPost) => p.status === 'Đã đăng');

		if (keyword) {
			posts = posts.filter(
				(p: BlogPost) =>
					p.title.toLowerCase().includes(keyword.toLowerCase()) ||
					p.summary.toLowerCase().includes(keyword.toLowerCase()),
			);
		}

		if (tag) {
			posts = posts.filter((p: BlogPost) => p.tags.includes(tag));
		}

		setFilteredPosts(posts);
		setCurrentPage(1);
	};

	useEffect(() => {
		filterPosts(searchKeyword, selectedTag);
	}, [blog.posts]);

	const handleSearch = (value: string) => {
		setSearchKeyword(value);
		debouncedSearch(value);
	};

	const handleTagClick = (tagId: string) => {
		const newTag = selectedTag === tagId ? null : tagId;
		setSelectedTag(newTag);
		filterPosts(searchKeyword, newTag);
	};

	const paginatedPosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

	const getTagName = (tagId: string) => {
		const tag = blog.tags.find((t: any) => t.id === tagId);
		return tag ? tag.name : tagId;
	};

	const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

	return (
		<div>
			<Space style={{ marginBottom: 20, width: '100%', flexWrap: 'wrap' }}>
				<Input
					placeholder='Tìm kiếm bài viết...'
					prefix={<SearchOutlined />}
					value={searchKeyword}
					onChange={(e) => handleSearch(e.target.value)}
					style={{ width: 300 }}
				/>
				{selectedTag && (
					<Button type='primary' danger onClick={() => handleTagClick(selectedTag)}>
						Xóa bộ lọc thẻ
					</Button>
				)}
			</Space>

			<div style={{ marginBottom: 20 }}>
				<p style={{ marginBottom: 10, fontWeight: 'bold' }}>Lọc theo thẻ:</p>
				<Space wrap>
					{blog.tags.map((tag: any) => (
						<Tag
							key={tag.id}
							color={selectedTag === tag.id ? 'blue' : 'default'}
							onClick={() => handleTagClick(tag.id)}
							style={{ cursor: 'pointer', padding: '5px 10px' }}
						>
							{tag.name} ({blog.posts.filter((p: any) => p.tags.includes(tag.id) && p.status === 'Đã đăng').length})
						</Tag>
					))}
				</Space>
			</div>

			{paginatedPosts.length === 0 ? (
				<Empty description='Không tìm thấy bài viết nào' />
			) : (
				<>
					<Row gutter={[16, 16]}>
						{paginatedPosts.map((post: BlogPost) => (
							<Col key={post.id} xs={24} sm={12} lg={8}>
								<Card
									hoverable
									onClick={() => onSelectPost(post.id)}
									cover={<img alt={post.title} src={post.featuredImage} style={{ height: 200, objectFit: 'cover' }} />}
									style={{ height: '100%', cursor: 'pointer' }}
								>
									<Card.Meta
										title={<h3 style={{ margin: 0, minHeight: 60 }}>{post.title}</h3>}
										description={
											<div>
												<p
													style={{
														height: 60,
														overflow: 'hidden',
														textOverflow: 'ellipsis',
														display: '-webkit-box',
														WebkitLineClamp: 2,
														WebkitBoxOrient: 'vertical',
														margin: '10px 0',
													}}
												>
													{post.summary}
												</p>
												<div style={{ marginBottom: 10 }}>
													{post.tags.map((tagId: string) => (
														<Tag
															key={tagId}
															color='blue'
															style={{ marginBottom: 5, cursor: 'pointer' }}
															onClick={(e) => {
																e.stopPropagation();
																handleTagClick(tagId);
															}}
														>
															{getTagName(tagId)}
														</Tag>
													))}
												</div>
												<small style={{ color: '#999' }}>
													👤 {post.author} | {post.createdAt} | {post.viewCount}
												</small>
											</div>
										}
									/>
								</Card>
							</Col>
						))}
					</Row>

					{totalPages > 1 && (
						<div style={{ textAlign: 'center', marginTop: 30 }}>
							<Pagination
								current={currentPage}
								total={filteredPosts.length}
								pageSize={POSTS_PER_PAGE}
								onChange={setCurrentPage}
							/>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default TrangChu;

import { useState, useEffect } from 'react';

export type PostStatus = 'Nháp' | 'Đã đăng';

export interface BlogTag {
	id: string;
	name: string;
}

export interface BlogPost {
	id: string;
	title: string;
	slug: string;
	content: string;
	summary: string;
	featuredImage: string;
	tags: string[];
	author: string;
	status: PostStatus;
	createdAt: string;
	updatedAt: string;
	viewCount: number;
}

export interface AuthorInfo {
	name: string;
	avatar: string;
	bio: string;
	skills: string[];
	socialLinks: {
		github?: string;
		linkedin?: string;
		twitter?: string;
		email?: string;
	};
}

const POSTS_STORAGE_KEY = 'blogPosts';
const TAGS_STORAGE_KEY = 'blogTags';
const AUTHOR_STORAGE_KEY = 'blogAuthor';

const initialTags: BlogTag[] = [
	{ id: 'tag-1', name: 'React' },
	{ id: 'tag-2', name: 'TypeScript' },
	{ id: 'tag-3', name: 'Web Development' },
	{ id: 'tag-4', name: 'JavaScript' },
	{ id: 'tag-5', name: 'CSS' },
];

const initialPosts: BlogPost[] = [
	{
		id: 'post-1',
		title: 'Bắt đầu với React Hooks',
		slug: 'bat-dau-voi-react-hooks',
		summary: 'Hướng dẫn toàn diện về React Hooks và cách sử dụng chúng trong các ứng dụng React hiện đại.',
		content: `# Bắt đầu với React Hooks

React Hooks là một tính năng mạnh mẽ được giới thiệu trong React 16.8. Chúng cho phép bạn sử dụng state và các tính năng React khác mà không cần viết một class.

## Những Hook phổ biến nhất

### useState
\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

### useEffect
\`\`\`javascript
useEffect(() => {
  // Side effect logic here
}, [dependencies]);
\`\`\`

## Lợi ích của Hooks

- Code được viết gọn gàng hơn
- Tái sử dụng logic dễ dàng hơn
- Dễ hiểu logic của component`,
		featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop',
		tags: ['React', 'JavaScript'],
		author: 'Nguyễn Văn A',
		status: 'Đã đăng',
		createdAt: '2024-01-15',
		updatedAt: '2024-01-15',
		viewCount: 245,
	},
	{
		id: 'post-2',
		title: 'TypeScript Best Practices',
		slug: 'typescript-best-practices',
		summary: 'Các thực hành tốt nhất khi làm việc với TypeScript để viết mã an toàn và dễ bảo trì.',
		content: `# TypeScript Best Practices

TypeScript giúp bạn viết mã JavaScript an type-safe. Dưới đây là một số best practices.

## 1. Sử dụng Interface thay vì Type

\`\`\`typescript
interface User {
  id: number;
  name: string;
}
\`\`\`

## 2. Tránh sử dụng any

Hãy luôn chỉ định kiểu dữ liệu rõ ràng.

## 3. Sử dụng Generics

Generics cho phép bạn viết code có thể tái sử dụng.`,
		featuredImage: 'https://images.unsplash.com/photo-1627398242454-45a570e80818?w=500&h=300&fit=crop',
		tags: ['TypeScript', 'Web Development'],
		author: 'Nguyễn Văn A',
		status: 'Đã đăng',
		createdAt: '2024-01-20',
		updatedAt: '2024-01-20',
		viewCount: 189,
	},
	{
		id: 'post-3',
		title: 'Styling với CSS Modules',
		slug: 'styling-voi-css-modules',
		summary: 'Tìm hiểu cách sử dụng CSS Modules để tránh xung đột CSS và tổ chức code tốt hơn.',
		content: `# Styling với CSS Modules

CSS Modules là một cách tuyệt vời để tổ chức CSS và tránh xung đột tên lớp.

## Lợi ích

- Scope CSS tự động
- Tránh xung đột tên
- Dễ bảo trì

## Ví dụ

\`\`\`css
.container {
  padding: 20px;
  background-color: #f5f5f5;
}
\`\`\`

\`\`\`javascript
import styles from './Button.module.css';

function Button() {
  return <button className={styles.primary}>Click me</button>;
}
\`\`\``,
		featuredImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
		tags: ['CSS', 'Web Development'],
		author: 'Nguyễn Văn A',
		status: 'Đã đăng',
		createdAt: '2024-01-25',
		updatedAt: '2024-01-25',
		viewCount: 156,
	},
];

const initialAuthor: AuthorInfo = {
	name: 'Nguyễn Văn A',
	avatar: 'https://api.realworld.io/images/default-avatar.jpg',
	bio: 'Lập trình viên Full Stack đam mê công nghệ và chia sẻ kiến thức. Tôi viết về React, JavaScript, TypeScript và các công nghệ web hiện đại.',
	skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'CSS', 'HTML', 'Web Design'],
	socialLinks: {
		github: 'https://github.com',
		linkedin: 'https://linkedin.com',
		email: 'author@example.com',
	},
};

const loadInitialPosts = (): BlogPost[] => {
	if (typeof localStorage === 'undefined') return initialPosts;
	try {
		const raw = localStorage.getItem(POSTS_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(initialPosts));
			return initialPosts;
		}
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return initialPosts;
		return parsed;
	} catch {
		return initialPosts;
	}
};

const loadInitialTags = (): BlogTag[] => {
	if (typeof localStorage === 'undefined') return initialTags;
	try {
		const raw = localStorage.getItem(TAGS_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(TAGS_STORAGE_KEY, JSON.stringify(initialTags));
			return initialTags;
		}
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return initialTags;
		return parsed;
	} catch {
		return initialTags;
	}
};

const loadAuthorInfo = (): AuthorInfo => {
	if (typeof localStorage === 'undefined') return initialAuthor;
	try {
		const raw = localStorage.getItem(AUTHOR_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(AUTHOR_STORAGE_KEY, JSON.stringify(initialAuthor));
			return initialAuthor;
		}
		const parsed = JSON.parse(raw);
		return parsed;
	} catch {
		return initialAuthor;
	}
};

const persistPosts = (posts: BlogPost[]) => {
	if (typeof localStorage === 'undefined') return;
	try {
		localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
	} catch {
		// ignore
	}
};

const persistTags = (tags: BlogTag[]) => {
	if (typeof localStorage === 'undefined') return;
	try {
		localStorage.setItem(TAGS_STORAGE_KEY, JSON.stringify(tags));
	} catch {
		// ignore
	}
};

const persistAuthorInfo = (author: AuthorInfo) => {
	if (typeof localStorage === 'undefined') return;
	try {
		localStorage.setItem(AUTHOR_STORAGE_KEY, JSON.stringify(author));
	} catch {
		// ignore
	}
};

export default function useBlogModel() {
	const [posts, setPosts] = useState<BlogPost[]>(() => loadInitialPosts());
	const [tags, setTags] = useState<BlogTag[]>(() => loadInitialTags());
	const [author, setAuthor] = useState<AuthorInfo>(() => loadAuthorInfo());

	useEffect(() => {
		persistPosts(posts);
	}, [posts]);

	useEffect(() => {
		persistTags(tags);
	}, [tags]);

	useEffect(() => {
		persistAuthorInfo(author);
	}, [author]);

	const addPost = (post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>) => {
		const newPost: BlogPost = {
			...post,
			id: `post-${Date.now()}`,
			createdAt: new Date().toISOString().slice(0, 10),
			updatedAt: new Date().toISOString().slice(0, 10),
			viewCount: 0,
		};
		setPosts((prev) => [newPost, ...prev]);
		return newPost;
	};

	const updatePost = (id: string, post: Partial<BlogPost>) => {
		setPosts((prev) =>
			prev.map((p) =>
				p.id === id
					? {
							...p,
							...post,
							updatedAt: new Date().toISOString().slice(0, 10),
					  }
					: p,
			),
		);
	};

	const deletePost = (id: string) => {
		setPosts((prev) => prev.filter((p) => p.id !== id));
	};

	const getPostBySlug = (slug: string): BlogPost | undefined => {
		return posts.find((p) => p.slug === slug);
	};

	const incrementViewCount = (id: string) => {
		setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, viewCount: p.viewCount + 1 } : p)));
	};

	const addTag = (name: string) => {
		const newTag: BlogTag = {
			id: `tag-${Date.now()}`,
			name,
		};
		setTags((prev) => [...prev, newTag]);
		return newTag;
	};

	const updateTag = (id: string, name: string) => {
		setTags((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
	};

	const deleteTag = (id: string) => {
		setTags((prev) => prev.filter((t) => t.id !== id));
		setPosts((prev) =>
			prev.map((p) => ({
				...p,
				tags: p.tags.filter((tagId) => tagId !== id),
			})),
		);
	};

	const getTagCount = (tagId: string): number => {
		return posts.filter((p) => p.tags.includes(tagId)).length;
	};

	const updateAuthor = (authorInfo: Partial<AuthorInfo>) => {
		setAuthor((prev) => ({ ...prev, ...authorInfo }));
	};

	return {
		posts,
		tags,
		author,
		addPost,
		updatePost,
		deletePost,
		getPostBySlug,
		incrementViewCount,
		addTag,
		updateTag,
		deleteTag,
		getTagCount,
		updateAuthor,
	};
}

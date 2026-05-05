export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/san-pham',
		name: 'SanPham',
		icon: 'ShoppingOutlined',
		component: './SanPham',
	},
	{
		path: '/don-hang',
		name: 'DonHang',
		icon: 'ShoppingCartOutlined',
		component: './DonHang',
	},
	{
		path: '/tro-choi',
		name: 'Trò chơi',
		component: './TroChoi',
	},
	{
		path: '/quan-ly-hoc-tap',
		name: 'Quản Lý Học Tập',
		component: './QuanLyHocTap',
	},
	{
		path: '/tro-choi-keo-bua-bao',
		name: 'Trò Chơi Kéo Búa Bao',
		component: './TroChoiKeoBuaBao',
	},
	{
		path: '/quan-ly-ngan-hang-cau-hoi',
		name: 'Quản Lý Ngân Hàng Câu Hỏi',
		component: './QuanLyNganHangCauHoi',
	},
	{
		path: '/TH03',
		name: 'TH03',
		component: './TH03',
	},
	{
		path: '/quan-ly-so-van-bang-tot-nghiep',
		name: 'Quản lý sổ văn bằng tốt nghiệp',
		component: './QuanLySoVanBangTotNghiep',
	},
	{
		path: '/quan-ly-cau-lac-bo',
		name: 'Quản lý câu lạc bộ',
		component: './QuanLyCauLacBo',
	},
	{
		path: '/ke-hoach-du-lich',
		name: 'Kế hoạch du lịch',
		component: './KeHoachDuLich',
	},
	{
		path: '/quan-ly-khoa-hoc-online',
		name: 'quản lý khóa học online',
		component: './QuanLyKhoaHocOnline',
	},
	{
		path: '/blog-ca-nhan',
		name: 'blog cá nhân',
		component: './BlogCaNhan',
	},
	{
		path: '/ung-dung-the-duc',
		name: 'Ứng dụng thể dục',
		component: './UngDungTheDuc',
	},
	{
		path: '/theo-doi-cong-viec',
		name: 'Theo dõi công việc',
		component: './TheoDoiCongViec',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];

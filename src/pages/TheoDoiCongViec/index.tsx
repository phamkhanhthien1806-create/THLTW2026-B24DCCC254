import { Tabs } from 'antd';
import Dashboard from './Dashboard';
import KanbanBoard from './KanbanBoard';
import FormTask from './FormTask';
import ListTask from './ListTask';

const { TabPane } = Tabs;

const TheoDoiCongViec = () => {
	return (
		<div style={{ padding: 20 }}>
			<h1>Theo dõi công việc cá nhân</h1>
			<Tabs defaultActiveKey='1' destroyInactiveTabPane>
				<TabPane tab='Dashboard' key='1'>
					<Dashboard />
				</TabPane>

				<TabPane tab='Kanban Board' key='2'>
					<KanbanBoard />
				</TabPane>

				<TabPane tab='Danh sách task' key='3'>
					<ListTask />
				</TabPane>

				<TabPane tab='Thêm / chỉnh sửa task' key='4'>
					<FormTask />
				</TabPane>
			</Tabs>
		</div>
	);
};
export default TheoDoiCongViec;

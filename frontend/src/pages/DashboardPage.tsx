import { useAuth } from '../contexts/AuthContext';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui/Card';

export const DashboardPage = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Users', value: '1,234', icon: '👥', color: 'bg-blue-500' },
    { label: 'Active Projects', value: '42', icon: '📁', color: 'bg-green-500' },
    { label: 'Pending Tasks', value: '18', icon: '📝', color: 'bg-yellow-500' },
    { label: 'Completed', value: '156', icon: '✅', color: 'bg-purple-500' },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your projects today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-xl transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              {[
                { action: 'New user registered', time: '5 minutes ago' },
                { action: 'Project "Website Redesign" completed', time: '1 hour ago' },
                { action: 'Task assigned to team member', time: '2 hours ago' },
                { action: 'Meeting scheduled for tomorrow', time: '3 hours ago' },
              ].map((activity, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                  <span className="text-gray-700">{activity.action}</span>
                  <span className="text-gray-500 text-sm">{activity.time}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'New Project', icon: '➕', color: 'bg-blue-100 text-blue-700' },
                { label: 'Add User', icon: '👤', color: 'bg-green-100 text-green-700' },
                { label: 'Create Task', icon: '📋', color: 'bg-yellow-100 text-yellow-700' },
                { label: 'View Reports', icon: '📊', color: 'bg-purple-100 text-purple-700' },
              ].map((action, index) => (
                <button
                  key={index}
                  className={`${action.color} p-4 rounded-lg hover:shadow-md transition flex flex-col items-center space-y-2`}
                >
                  <span className="text-3xl">{action.icon}</span>
                  <span className="font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

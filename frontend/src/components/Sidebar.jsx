import { Link } from 'react-router-dom'

const menuItems = [
  { label: 'لوحة التحكم', path: '/', icon: '📊' },
  { label: 'الرياضيين', path: '/athletes', icon: '👥' },
  { label: 'التنبؤات', path: '/predictions', icon: '🎯' },
  { label: 'الإحصائيات', path: '/statistics', icon: '📈' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white shadow-lg">
      <div className="p-6">
        <h2 className="text-xl font-bold">القائمة</h2>
      </div>
      <nav className="space-y-2 px-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}

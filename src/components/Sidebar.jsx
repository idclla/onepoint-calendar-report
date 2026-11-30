
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react'
import { useState } from 'react'

export default function Sidebar() {
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const navigation = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      name: 'Calendar',
      path: '/calendar',
      icon: CalendarDays
    }
  ]

  const handleLogout = () => {
    localStorage.removeItem('calendar_auth')
    navigate('/login', { replace: true })
  }

  return (
    <aside
      className={`h-screen sticky top-0 bg-white border-r border-zinc-200 flex flex-col transition-all duration-300 shrink-0 ${
        collapsed ? 'w-[76px]' : 'w-[250px]'
      }`}
    >
      {/* BRAND */}
      <div className={`h-[76px] flex items-center border-b border-zinc-100 ${
        collapsed ? 'justify-center px-2' : 'px-6'
      }`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 bg-zinc-900 rounded-lg flex items-center justify-center shrink-0">
            <CalendarDays size={19} className="text-white" />
          </div>

          {!collapsed && (
            <div>
              <h1 className="text-sm font-semibold text-zinc-900">
                OnePoint
              </h1>
              <p className="text-[10px] text-zinc-400">
                Calendar Report
              </p>
            </div>
          )}
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 py-7 px-3">

        {!collapsed && (
          <p className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 px-3 mb-4">
            WORKSPACE
          </p>
        )}

        <nav className="space-y-1">

          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                title={collapsed ? item.name : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-lg text-xs transition-all ${
                    isActive
                      ? 'bg-zinc-900 text-white font-medium'
                      : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <Icon size={17} strokeWidth={1.7} />

                {!collapsed && (
                  <span>{item.name}</span>
                )}
              </NavLink>
            )
          })}

        </nav>
      </div>

      {/* BOTTOM SECTION */}
      <div className="p-3 border-t border-zinc-100 space-y-2">

        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-xs text-zinc-400 hover:bg-zinc-50 hover:text-zinc-900 transition"
        >
          {collapsed ? (
            <PanelLeftOpen size={17} strokeWidth={1.7} />
          ) : (
            <PanelLeftClose size={17} strokeWidth={1.7} />
          )}

          {!collapsed && <span>Collapse sidebar</span>}
        </button>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-xs text-red-500 hover:bg-red-50 transition ${
            collapsed ? 'justify-center' : ''
          }`}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={17} strokeWidth={1.7} />

          {!collapsed && <span>Logout</span>}
        </button>

      </div>
    </aside>
  )
}

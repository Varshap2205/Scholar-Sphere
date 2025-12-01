// components/Sidebar.tsx
'use client'

import { useState } from 'react'

const menuItems = [
  { name: 'Dashboard', icon: '📊', href: '#' },
  { name: 'Research OS', icon: '📚', href: '#' },
  { name: 'Memory Vault', icon: '🧠', href: '#' },
  { name: 'Career Mentor', icon: '🎓', href: '#' },
  { name: 'Automation', icon: '⚡', href: '#' },
  { name: 'Settings', icon: '⚙️', href: '#' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [activeItem, setActiveItem] = useState('Dashboard')

  return (
    <aside className={`bg-white border-r border-slate-200 h-screen sticky top-0 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          {!collapsed && <span className="text-lg font-light text-slate-900">Navigation</span>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-slate-100 transition"
          >
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveItem(item.name)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                activeItem === item.name
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {!collapsed && <span className="text-sm font-medium">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-50 transition">
            <span className="text-xl">❓</span>
            {!collapsed && <span className="text-sm font-medium">Help & Support</span>}
          </button>
        </div>
      </div>
    </aside>
  )
}
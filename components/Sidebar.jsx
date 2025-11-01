import Link from 'next/link'

const items = [
  { href: '/', label: 'Dashboard' },
  { href: '/inventory', label: 'Inventaire' },
  { href: '/employees', label: 'Employés' },
]

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <nav className="space-y-2">
        {items.map(i => (
          <Link 
            key={i.href} 
            href={i.href} 
            className="block px-3 py-2 rounded hover:bg-gray-100"
          >
            {i.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}

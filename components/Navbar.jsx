export default function Navbar(){
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded flex items-center justify-center text-white font-bold">MG</div>
          <div className="text-lg font-semibold">Gestion Matériel</div>
        </div>
        <div>
          <input placeholder="Recherche..." className="border rounded px-3 py-2" />
        </div>
      </div>
    </header>
  )
}

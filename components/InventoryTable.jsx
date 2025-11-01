const sample = [
  {id:1, name:'Bétonnière', category:'Gros', status:'Bon', holder:'Pierre', borrowedAt:'2025-10-28'},
  {id:2, name:'Perceuse', category:'Petit', status:'A réparer', holder:'-', borrowedAt:'-'},
  {id:3, name:'Échafaudage', category:'Gros', status:'Bon', holder:'Rana', borrowedAt:'2025-10-30'}
]

export default function InventoryTable(){
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="text-left">
            <th className="px-3 py-2">#</th>
            <th className="px-3 py-2">Nom</th>
            <th className="px-3 py-2">Catégorie</th>
            <th className="px-3 py-2">État</th>
            <th className="px-3 py-2">Emprunté par</th>
            <th className="px-3 py-2">Date</th>
            <th className="px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
        {sample.map(s=>(
          <tr key={s.id} className="border-t">
            <td className="px-3 py-2">{s.id}</td>
            <td className="px-3 py-2">{s.name}</td>
            <td className="px-3 py-2">{s.category}</td>
            <td className="px-3 py-2">{s.status}</td>
            <td className="px-3 py-2">{s.holder}</td>
            <td className="px-3 py-2">{s.borrowedAt}</td>
            <td className="px-3 py-2">
              <button className="text-sm px-2 py-1 border rounded mr-2">Voir</button>
              <button className="text-sm px-2 py-1 bg-indigo-600 text-white rounded">Retour</button>
            </td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}

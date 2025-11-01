import InventoryTable from '../components/InventoryTable'
export default function Inventory() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Inventaire</h1>
      <div className="bg-white shadow rounded p-4">
        <InventoryTable />
      </div>
    </div>
  )
}

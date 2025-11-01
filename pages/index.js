import Head from 'next/head'
import StatsCard from '../components/StatsCard'
import InventoryTable from '../components/InventoryTable'

export default function Home() {
  return (
    <>
      <Head>
        <title>Dashboard - Gestion Matériel</title>
      </Head>
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Tableau de bord</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatsCard title="Total Matériel" value="128" />
          <StatsCard title="Empruntés" value="24" />
          <StatsCard title="En retard" value="3" />
        </div>
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-lg font-medium mb-3">Matériel récent</h2>
          <InventoryTable />
        </div>
      </div>
    </>
  )
}

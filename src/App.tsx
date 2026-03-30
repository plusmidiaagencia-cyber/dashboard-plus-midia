import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MetricsCard from "./components/MetricsCard";
import SalesCard from "./components/SalesCard";
import TopProductsCard from "./components/TopProductsCard";
import ChatButton from "./components/ChatButton";
import { metricsData, salesData, salesChartData, topProducts, sidebarMenuItems } from "./data/mockData";

export default function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar menuItems={sidebarMenuItems} />

      <div className="flex flex-1 flex-col min-w-0">
        <Header />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#F5F6FA]">
          {/* Page header */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Relatorio de vendas</h1>
            <div className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs">
              <span className="text-gray-600">Checkout: </span>
              <span className="font-semibold text-[#6C5CE7]">Nuvemshop</span>
              <p className="text-[10px] text-gray-400 mt-0.5">Em caso de troca, favor comunicar nossa equipe</p>
            </div>
          </div>

          {/* Metrics */}
          <MetricsCard
            compras={metricsData.compras}
            conversaoApp={metricsData.conversaoApp}
            participacao={metricsData.participacao}
          />

          {/* Cards side by side */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <SalesCard
              totalDesdeInicio={salesData.totalDesdeInicio}
              ticketMedio={salesData.ticketMedio}
              esteMes={salesData.esteMes}
              variacaoMes={salesData.variacaoMes}
              chartData={salesChartData}
            />
            <TopProductsCard products={topProducts} />
          </div>
        </main>
      </div>

      <ChatButton />
    </div>
  );
}

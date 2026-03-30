import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface SalesCardProps {
  totalDesdeInicio: number;
  ticketMedio: number;
  esteMes: number;
  variacaoMes: number;
  chartData: { date: string; value: number }[];
}

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function SalesCard({ totalDesdeInicio, ticketMedio, esteMes, variacaoMes, chartData }: SalesCardProps) {
  const [somenteApp, setSomenteApp] = useState(true);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm flex flex-col">
      <div className="flex items-start justify-between mb-1">
        <h3 className="text-sm font-semibold text-gray-900">Total vendas desde o inicio</h3>
        <button className="text-xs text-gray-500 underline hover:text-[#6C5CE7]">Ver outras metricas</button>
      </div>

      <p className="text-3xl font-bold text-gray-900 mt-2">{formatBRL(totalDesdeInicio)}</p>
      <p className="text-xs text-gray-500 mt-1">{formatBRL(ticketMedio)} ticket medio</p>

      <div className="my-4 h-px bg-gray-100" />

      <div>
        <p className="text-xs text-gray-500">Este mes</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{formatBRL(esteMes)}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-600">
            <TrendingUp size={12} />
            +{variacaoMes.toFixed(2)}%
          </span>
          <span className="text-xs text-gray-400">vs. ultimo mes</span>
        </div>
      </div>

      {/* Toggle */}
      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={() => setSomenteApp(!somenteApp)}
          className={`relative h-5 w-9 rounded-full transition-colors ${somenteApp ? "bg-[#6C5CE7]" : "bg-gray-300"}`}
        >
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform shadow-sm ${somenteApp ? "left-[18px]" : "left-0.5"}`} />
        </button>
        <span className="text-xs text-gray-600">Somente App</span>
      </div>

      {/* Chart */}
      <div className="mt-4 flex-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#ccc" />
            <YAxis tick={{ fontSize: 10 }} stroke="#ccc" />
            <Tooltip
              formatter={(value) => [formatBRL(Number(value)), "Vendas"]}
              contentStyle={{ fontSize: 12, borderRadius: 8 }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6C5CE7"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

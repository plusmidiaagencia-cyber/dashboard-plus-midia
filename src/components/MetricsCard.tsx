import { HelpCircle } from "lucide-react";

interface MetricsCardProps {
  compras: number;
  conversaoApp: number;
  participacao: number;
}

export default function MetricsCard({ compras, conversaoApp, participacao }: MetricsCardProps) {
  return (
    <div className="rounded-2xl border-2 border-purple-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:divide-x sm:divide-gray-200">
        {/* Compras */}
        <div className="flex items-center gap-3 sm:pl-0">
          <span className="text-2xl">🧾</span>
          <div>
            <p className="text-xs text-gray-500">Compras</p>
            <p className="text-2xl font-bold text-[#6C5CE7]">{compras}</p>
          </div>
        </div>

        {/* Conversao App */}
        <div className="flex items-center gap-3 sm:pl-6">
          <span className="text-2xl">📊</span>
          <div>
            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-500">Conversao App</p>
              <HelpCircle size={12} className="text-gray-400 cursor-help" />
            </div>
            <p className="text-2xl font-bold text-green-500">{conversaoApp}%</p>
          </div>
        </div>

        {/* Participacao */}
        <div className="flex items-center gap-3 sm:pl-6">
          <span className="text-2xl">⬇</span>
          <div>
            <div className="flex items-center gap-1">
              <p className="text-xs text-gray-500">Participacao</p>
              <HelpCircle size={12} className="text-gray-400 cursor-help" />
            </div>
            <p className="text-2xl font-bold text-green-500">{participacao}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

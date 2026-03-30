interface Product {
  name: string;
  variant: string;
  qty: number;
  percentage: number;
}

interface TopProductsCardProps {
  products: Product[];
}

export default function TopProductsCard({ products }: TopProductsCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm flex flex-col">
      <h3 className="text-sm font-semibold text-gray-900">Produtos Mais Vendidos</h3>
      <p className="text-xs text-gray-500 mt-1">Veja os produtos campeoes do seu app.</p>

      <div className="mt-5 flex-1">
        {products.map((product, i) => (
          <div key={i}>
            {i > 0 && <div className="h-px bg-gray-100" />}
            <div className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-purple-50 text-xs font-bold text-[#6C5CE7]">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    ({product.variant}) x{product.qty}
                  </p>
                </div>
              </div>
              <span className="flex-shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
                {product.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

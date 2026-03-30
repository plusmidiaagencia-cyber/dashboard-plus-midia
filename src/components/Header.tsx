import { MessageCircle, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-3 lg:hidden">
        {/* Spacer for mobile menu button */}
        <div className="w-8" />
      </div>

      <div className="flex-1 flex justify-center lg:justify-start">
        <h1 className="text-lg font-bold tracking-tight">
          <span className="text-gray-900">Plus </span>
          <span className="text-[#6C5CE7]">Midia</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <MessageCircle size={18} />
        </button>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="ml-2 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <span className="text-xs font-bold text-white">Y</span>
          </div>
        </div>
      </div>
    </header>
  );
}

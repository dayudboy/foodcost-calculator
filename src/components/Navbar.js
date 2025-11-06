import { useState } from "react";

export default function Navbar({ activeTab, onTabChange, restoAktif }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <div className="bg-green-600 text-white p-4 shadow-lg">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsOpen(true)}
              className="text-xl hover:bg-green-700 p-1 rounded transition duration-200"
            >
              ☰
            </button>
            <div>
              <h1 className="text-xl font-bold">🍽️ FOOD COST CALCULATOR</h1>
              {restoAktif && (
                <p className="text-xs opacity-90 bg-green-700 px-2 py-1 rounded mt-1 inline-block">
                  🏪 {restoAktif.nama}
                </p>
              )}
            </div>
          </div>
          <div className="text-sm">
            {activeTab === "resto" && "📋 Kelola Restoran"}
            {activeTab === "dashboard" && "📊 Dashboard"}
            {activeTab === "bahan" && "🥩 Bahan Baku"}
            {activeTab === "menu" && "🍽️ Menu Makanan"}
            {!activeTab && "Pilih Menu"}
          </div>
        </div>
      </div>

      {/* Offcanvas Sidebar */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 animate-slide-in">
            {/* Header Sidebar */}
            <div className="bg-green-600 text-white p-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">Navigation Menu</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xl hover:bg-green-700 p-1 rounded transition duration-200"
                >
                  ✕
                </button>
              </div>
              {restoAktif && (
                <div className="mt-2 text-sm bg-green-700 p-2 rounded">
                  <p className="font-medium">🏪 {restoAktif.nama}</p>
                  <p className="text-green-200 text-xs">
                    {restoAktif.bahanList.length} bahan •{" "}
                    {restoAktif.menuList.length} menu
                  </p>
                </div>
              )}
            </div>

            {/* Menu Items */}
            <div className="p-4 space-y-2">
              {/* Resto Manager */}
              <button
                onClick={() => {
                  onTabChange("resto");
                  setIsOpen(false);
                }}
                className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 transition duration-200 ${
                  activeTab === "resto"
                    ? "bg-green-100 text-green-700 border-l-4 border-green-600 shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:border-l-4 hover:border-gray-300"
                }`}
              >
                <span className="text-lg">🏪</span>
                <div className="text-left">
                  <div className="font-medium">Kelola Restoran</div>
                  <div className="text-sm text-gray-500">
                    Multi-resto management
                  </div>
                </div>
              </button>

              {/* Dashboard */}
              <button
                onClick={() => {
                  onTabChange("dashboard");
                  setIsOpen(false);
                }}
                disabled={!restoAktif}
                className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 transition duration-200 ${
                  activeTab === "dashboard"
                    ? "bg-green-100 text-green-700 border-l-4 border-green-600 shadow-sm"
                    : !restoAktif
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-700 hover:bg-gray-100 hover:border-l-4 hover:border-gray-300"
                }`}
              >
                <span className="text-lg">📊</span>
                <div className="text-left">
                  <div className="font-medium">Dashboard</div>
                  <div className="text-sm text-gray-500">
                    Overview & analytics
                  </div>
                </div>
              </button>

              {/* Bahan Baku */}
              <button
                onClick={() => {
                  onTabChange("bahan");
                  setIsOpen(false);
                }}
                disabled={!restoAktif}
                className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 transition duration-200 ${
                  activeTab === "bahan"
                    ? "bg-green-100 text-green-700 border-l-4 border-green-600 shadow-sm"
                    : !restoAktif
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-700 hover:bg-gray-100 hover:border-l-4 hover:border-gray-300"
                }`}
              >
                <span className="text-lg">🥩</span>
                <div className="text-left">
                  <div className="font-medium">Bahan Baku</div>
                  <div className="text-sm text-gray-500">
                    Inventory management
                  </div>
                </div>
              </button>

              {/* Menu Makanan */}
              <button
                onClick={() => {
                  onTabChange("menu");
                  setIsOpen(false);
                }}
                disabled={!restoAktif}
                className={`w-full text-left p-3 rounded-lg flex items-center space-x-3 transition duration-200 ${
                  activeTab === "menu"
                    ? "bg-green-100 text-green-700 border-l-4 border-green-600 shadow-sm"
                    : !restoAktif
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-700 hover:bg-gray-100 hover:border-l-4 hover:border-gray-300"
                }`}
              >
                <span className="text-lg">🍽️</span>
                <div className="text-left">
                  <div className="font-medium">Menu Makanan</div>
                  <div className="text-sm text-gray-500">
                    Recipe & cost analysis
                  </div>
                </div>
              </button>
            </div>

            {/* Info Section */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
              <div className="text-center text-gray-600">
                <p className="text-sm font-medium">Food Cost Calculator</p>
                <p className="text-xs text-gray-500">Multi-Restaurant System</p>
                {!restoAktif && (
                  <p className="text-xs text-orange-600 mt-1">
                    ⚠️ Pilih restoran dulu
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

import { useState } from 'react';

export default function Dashboard({ bahanList, menuList, onTabChange, restoAktif }) {
  // Hitung stats
  const totalBahan = bahanList.length;
  const totalMenu = menuList.length;
  
  const totalInvestment = bahanList.reduce((total, bahan) => 
    total + (bahan.totalHargaBeli || 0), 0
  );
  
  const averageFoodCost = menuList.length > 0 
    ? menuList.reduce((total, menu) => total + (menu.totalCost || 0), 0) / menuList.length
    : 0;

  const totalRevenuePotential = menuList.reduce((total, menu) => 
    total + (menu.hargaJual || 0), 0
  );

  // Get recent activities
  const recentMenus = [...menuList]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);
    
  const recentBahan = [...bahanList]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  // Quick actions dengan resto context
  const quickActions = [
    {
      icon: '🥩',
      label: 'Tambah Bahan',
      description: 'Tambah bahan baku baru',
      tab: 'bahan',
      color: 'blue'
    },
    {
      icon: '🍳',
      label: 'Buat Menu',
      description: 'Buat menu makanan baru',
      tab: 'menu',
      color: 'green'
    },
    {
      icon: '📋',
      label: 'Lihat Menu',
      description: 'Lihat semua menu',
      tab: 'menu',
      color: 'purple'
    },
    {
      icon: '🏪',
      label: 'Ganti Resto',
      description: 'Kelola restoran',
      tab: 'resto',
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header dengan Resto Info */}
      <div className="text-center">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h1 className="text-3xl font-bold text-gray-800">
            {restoAktif ? `📊 Dashboard - ${restoAktif.nama}` : '📊 Dashboard'}
          </h1>
          <p className="text-gray-600 mt-2">
            {restoAktif 
              ? `Overview lengkap ${restoAktif.nama}` 
              : 'Food Cost Calculator System'
            }
          </p>
          {restoAktif && (
            <div className="flex justify-center space-x-4 mt-3 text-sm text-gray-500">
              <span>📅 Dibuat: {new Date(restoAktif.createdAt).toLocaleDateString('id-ID')}</span>
              <span>•</span>
              <span>🆔 ID: {restoAktif.id}</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Bahan */}
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-lg transition duration-200">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <span className="text-blue-600 text-xl">🥩</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Bahan Baku</p>
              <p className="text-2xl font-bold text-gray-800">{totalBahan}</p>
              <p className="text-xs text-gray-500 mt-1">Item tersedia</p>
            </div>
          </div>
        </div>

        {/* Total Menu */}
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 hover:shadow-lg transition duration-200">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <span className="text-green-600 text-xl">🍽️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Menu</p>
              <p className="text-2xl font-bold text-gray-800">{totalMenu}</p>
              <p className="text-xs text-gray-500 mt-1">Resep aktif</p>
            </div>
          </div>
        </div>

        {/* Average Food Cost */}
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500 hover:shadow-lg transition duration-200">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <span className="text-purple-600 text-xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Rata² Food Cost</p>
              <p className="text-2xl font-bold text-gray-800">
                Rp {Math.round(averageFoodCost).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">Per menu</p>
            </div>
          </div>
        </div>

        {/* Total Investment */}
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500 hover:shadow-lg transition duration-200">
          <div className="flex items-center">
            <div className="bg-orange-100 p-3 rounded-full">
              <span className="text-orange-600 text-xl">💸</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Investment</p>
              <p className="text-2xl font-bold text-gray-800">
                Rp {totalInvestment.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">Nilai bahan baku</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => onTabChange(action.tab)}
              className={`p-4 rounded-lg flex flex-col items-center justify-center space-y-2 transition duration-200 hover:scale-105 ${
                action.color === 'blue' ? 'bg-blue-500 hover:bg-blue-600' :
                action.color === 'green' ? 'bg-green-500 hover:bg-green-600' :
                action.color === 'purple' ? 'bg-purple-500 hover:bg-purple-600' :
                'bg-orange-500 hover:bg-orange-600'
              } text-white`}
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="font-semibold text-center">{action.label}</span>
              <span className="text-xs text-white text-opacity-90 text-center">
                {action.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Menus */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Menu Terbaru</h2>
            <span className="text-sm text-gray-500">{recentMenus.length} menu</span>
          </div>
          {recentMenus.length > 0 ? (
            <div className="space-y-3">
              {recentMenus.map(menu => (
                <div key={menu.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition duration-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{menu.nama}</p>
                    <p className="text-sm text-gray-600">
                      Rp {Math.round(menu.totalCost).toLocaleString()} • {menu.persentaseKeuntungan}% profit
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {menu.subProses.length} sub-proses
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-green-600 font-bold block">
                      Rp {Math.round(menu.hargaJual).toLocaleString()}
                    </span>
                    <button
                      onClick={() => onTabChange('menu')}
                      className="text-xs text-blue-600 hover:text-blue-800 mt-1"
                    >
                      Lihat →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🍽️</div>
              <p className="text-gray-500 mb-4">Belum ada menu terbaru</p>
              <button
                onClick={() => onTabChange('menu')}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                Buat Menu Pertama
              </button>
            </div>
          )}
        </div>

        {/* Recent Bahan */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Bahan Terbaru</h2>
            <span className="text-sm text-gray-500">{recentBahan.length} bahan</span>
          </div>
          {recentBahan.length > 0 ? (
            <div className="space-y-3">
              {recentBahan.map(bahan => (
                <div key={bahan.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition duration-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{bahan.nama}</p>
                    <p className="text-sm text-gray-600">
                      {bahan.quantityBeli} {bahan.satuanBeli} • Rp {bahan.harga.toLocaleString()}/{bahan.satuanBeli === 'pcs' ? 'pcs' : bahan.satuanBeli}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Beli: Rp {bahan.totalHargaBeli?.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-blue-600 font-bold block">
                      Rp {bahan.harga.toLocaleString()}
                    </span>
                    <button
                      onClick={() => onTabChange('bahan')}
                      className="text-xs text-blue-600 hover:text-blue-800 mt-1"
                    >
                      Kelola →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🥩</div>
              <p className="text-gray-500 mb-4">Belum ada bahan terbaru</p>
              <button
                onClick={() => onTabChange('bahan')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Tambah Bahan
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Performance Summary */}
      {menuList.length > 0 && (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">📈 Performance Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold">{totalMenu}</p>
              <p className="text-sm text-purple-200">Total Menu</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Rp {Math.round(averageFoodCost).toLocaleString()}</p>
              <p className="text-sm text-purple-200">Avg Cost</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Rp {Math.round(totalRevenuePotential).toLocaleString()}</p>
              <p className="text-sm text-purple-200">Revenue Potential</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{totalBahan}</p>
              <p className="text-sm text-purple-200">Bahan Tersedia</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty State - No Resto Selected */}
      {!restoAktif && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">🏪</div>
          <h3 className="text-xl font-semibold text-yellow-800 mb-2">
            Pilih Restoran Terlebih Dahulu
          </h3>
          <p className="text-yellow-700 mb-4">
            Silakan pilih atau buat restoran untuk mulai menggunakan aplikasi.
          </p>
          <button
            onClick={() => onTabChange('resto')}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            🏪 Kelola Restoran
          </button>
        </div>
      )}

      {/* Empty State - Resto Selected but No Data */}
      {restoAktif && bahanList.length === 0 && menuList.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">👨‍🍳</div>
          <h3 className="text-xl font-semibold text-blue-800 mb-2">
            Selamat Datang di {restoAktif.nama}!
          </h3>
          <p className="text-blue-700 mb-4">
            Mulai dengan menambahkan bahan baku pertama, lalu buat menu makanan.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => onTabChange('bahan')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
            >
              🥩 Tambah Bahan Pertama
            </button>
            <button
              onClick={() => onTabChange('menu')}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
            >
              🍳 Buat Menu Pertama
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
import { useState } from "react";

export default function RestoManager({
  restoList,
  restoAktif,
  onTambahResto,
  onHapusResto,
  onPilihResto,
}) {
  const [namaRestoBaru, setNamaRestoBaru] = useState("");

  const handleTambahResto = (e) => {
    e.preventDefault();
    if (namaRestoBaru.trim()) {
      onTambahResto(namaRestoBaru.trim());
      setNamaRestoBaru("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          🏪 Manajemen Restoran
        </h1>
        <p className="text-gray-600 mt-2">
          Kelola multiple restoran dalam satu aplikasi
        </p>
      </div>

      {/* Form Tambah Resto Baru */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Tambah Restoran Baru</h2>
        <form
          onSubmit={handleTambahResto}
          className="flex flex-col sm:flex-row gap-4"
        >
          <input
            type="text"
            value={namaRestoBaru}
            onChange={(e) => setNamaRestoBaru(e.target.value)}
            placeholder="Nama restoran..."
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold whitespace-nowrap"
          >
            + Tambah Restoran
          </button>
        </form>
      </div>

      {/* Daftar Restoran */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          Daftar Restoran ({restoList.length})
        </h2>

        {restoList.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🍽️</div>
            <p className="text-gray-500">
              Belum ada restoran. Tambahkan restoran pertama Anda!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {restoList.map((resto) => (
              <div
                key={resto.id}
                className={`border rounded-lg p-4 transition-all duration-200 ${
                  restoAktif === resto.id
                    ? "border-green-500 bg-green-50 shadow-md"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg text-gray-800">
                    {resto.nama}
                  </h3>
                  {restoAktif === resto.id && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">
                      Aktif
                    </span>
                  )}
                </div>

                <div className="text-sm text-gray-600 space-y-1 mb-4">
                  <p>📦 {resto.bahanList.length} Bahan Baku</p>
                  <p>🍽️ {resto.menuList.length} Menu</p>
                  <p>
                    📅 Dibuat:{" "}
                    {new Date(resto.createdAt).toLocaleDateString("id-ID")}
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => onPilihResto(resto.id)}
                    className={`flex-1 py-2 rounded text-sm font-medium ${
                      restoAktif === resto.id
                        ? "bg-green-500 text-white"
                        : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                  >
                    {restoAktif === resto.id ? "✓ Terpilih" : "Pilih"}
                  </button>

                  <button
                    onClick={() => onHapusResto(resto.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm"
                    disabled={restoList.length === 1}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      {restoList.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            📊 Quick Stats
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {restoList.length}
              </p>
              <p className="text-sm text-blue-700">Total Restoran</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {restoList.reduce(
                  (total, resto) => total + resto.bahanList.length,
                  0
                )}
              </p>
              <p className="text-sm text-blue-700">Total Bahan</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {restoList.reduce(
                  (total, resto) => total + resto.menuList.length,
                  0
                )}
              </p>
              <p className="text-sm text-blue-700">Total Menu</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {restoAktif ? "1" : "0"}
              </p>
              <p className="text-sm text-blue-700">Resto Aktif</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

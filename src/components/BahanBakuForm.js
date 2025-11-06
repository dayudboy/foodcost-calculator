import { useState } from "react";

export default function BahanBakuForm({ onTambahBahan }) {
  const [bahan, setBahan] = useState("");
  const [quantity, setQuantity] = useState("");
  const [satuan, setSatuan] = useState("kg");
  const [totalHarga, setTotalHarga] = useState("");

  const satuanOptions = [
    { value: "kg", label: "Kilogram (kg)" },
    { value: "liter", label: "Liter (L)" },
    { value: "dus", label: "Dus" },
    { value: "pack", label: "Pack" },
    { value: "pcs", label: "Buah (pcs)" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (bahan && quantity && totalHarga) {
      const hargaPerUnit = Math.round(totalHarga / quantity);

      onTambahBahan({
        nama: bahan,
        harga: hargaPerUnit,
        quantityBeli: parseFloat(quantity),
        satuanBeli: satuan,
        totalHargaBeli: parseInt(totalHarga),
      });

      // Reset form
      setBahan("");
      setQuantity("");
      setTotalHarga("");
      setSatuan("kg");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Tambah Bahan Baku</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Bahan
          </label>
          <input
            type="text"
            placeholder="Contoh: Telur, Daging Sapi, Minyak Goreng"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            value={bahan}
            onChange={(e) => setBahan(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity Beli
            </label>
            <input
              type="number"
              placeholder="Contoh: 20"
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              step="0.01"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Satuan
            </label>
            <select
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={satuan}
              onChange={(e) => setSatuan(e.target.value)}
            >
              {satuanOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Total Harga Beli
          </label>
          <input
            type="number"
            placeholder="Contoh: 50000"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            value={totalHarga}
            onChange={(e) => setTotalHarga(e.target.value)}
            required
          />
        </div>

        {quantity && totalHarga && (
          <div className="bg-green-50 p-3 rounded-lg border border-green-200">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-green-800">
                Harga per {satuan}:
              </span>
              <span className="text-lg font-bold text-green-600">
                Rp {Math.round(totalHarga / quantity).toLocaleString()}
              </span>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold"
        >
          + Tambah Bahan
        </button>
      </form>
    </div>
  );
}

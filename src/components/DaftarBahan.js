import { useState } from "react";

export default function DaftarBahan({ bahanList, onHapusBahan, onEditBahan }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    nama: "",
    quantityBeli: "",
    satuanBeli: "kg",
    totalHargaBeli: "",
  });

  const mulaiEdit = (bahan) => {
    setEditingId(bahan.id);
    setEditData({
      nama: bahan.nama,
      quantityBeli: bahan.quantityBeli,
      satuanBeli: bahan.satuanBeli,
      totalHargaBeli: bahan.totalHargaBeli,
    });
  };

  const simpanEdit = (id) => {
    const hargaPerUnit = Math.round(
      editData.totalHargaBeli / editData.quantityBeli
    );

    onEditBahan(id, {
      nama: editData.nama,
      harga: hargaPerUnit,
      quantityBeli: parseFloat(editData.quantityBeli),
      satuanBeli: editData.satuanBeli,
      totalHargaBeli: parseInt(editData.totalHargaBeli),
    });
    setEditingId(null);
  };

  const batalEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Daftar Bahan Baku</h2>

      {bahanList.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Belum ada bahan baku</p>
      ) : (
        <div className="space-y-3">
          {bahanList.map((bahan) => (
            <div key={bahan.id} className="border rounded-lg p-4">
              {editingId === bahan.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editData.nama}
                    onChange={(e) =>
                      setEditData({ ...editData, nama: e.target.value })
                    }
                    className="w-full border p-2 rounded"
                    placeholder="Nama Bahan"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={editData.quantityBeli}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          quantityBeli: e.target.value,
                        })
                      }
                      className="border p-2 rounded"
                      placeholder="Quantity"
                    />
                    <select
                      value={editData.satuanBeli}
                      onChange={(e) =>
                        setEditData({ ...editData, satuanBeli: e.target.value })
                      }
                      className="border p-2 rounded"
                    >
                      <option value="kg">kg</option>
                      <option value="liter">liter</option>
                      <option value="dus">dus</option>
                      <option value="pack">pack</option>
                      <option value="pcs">pcs</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    value={editData.totalHargaBeli}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        totalHargaBeli: e.target.value,
                      })
                    }
                    className="w-full border p-2 rounded"
                    placeholder="Total Harga Beli"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => simpanEdit(bahan.id)}
                      className="bg-green-500 text-white px-4 py-2 rounded flex-1"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={batalEdit}
                      className="bg-gray-500 text-white px-4 py-2 rounded flex-1"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-lg">{bahan.nama}</h3>
                    <div className="text-sm text-gray-600 space-y-1 mt-2">
                      <p>
                        🛒 Beli: {bahan.quantityBeli} {bahan.satuanBeli} - Rp{" "}
                        {bahan.totalHargaBeli.toLocaleString()}
                      </p>
                      <p>
                        💰 Harga per {bahan.satuanBeli}: Rp{" "}
                        {bahan.harga.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => mulaiEdit(bahan)}
                      className="bg-yellow-500 text-white px-3 py-2 rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onHapusBahan(bahan.id)}
                      className="bg-red-500 text-white px-3 py-2 rounded text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

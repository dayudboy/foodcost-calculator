import { useState } from "react";

export default function MenuManager({
  bahanList,
  menuList,
  onTambahMenu,
  onHapusMenu,
  onEditMenu,
}) {
  const [namaMenu, setNamaMenu] = useState("");
  const [subProsesList, setSubProsesList] = useState([]);
  const [subProsesAktif, setSubProsesAktif] = useState(null);
  const [persentaseKeuntungan, setPersentaseKeuntungan] = useState("30");
  const [editingMenuId, setEditingMenuId] = useState(null);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [menuToPrint, setMenuToPrint] = useState(null);

  const satuanOptions = [
    { value: "gram", label: "Gram (g)" },
    { value: "kg", label: "Kilogram (kg)" },
    { value: "ml", label: "Mililiter (ml)" },
    { value: "liter", label: "Liter (L)" },
    { value: "pcs", label: "Buah (pcs)" },
  ];

  // 🔧 FUNGSI HITUNG YANG SUDAH DIPERBAIKI
  const hitungSubTotalBahan = (bahan) => {
    if (bahan.satuan === "pcs") {
      return bahan.harga * bahan.quantity;
    }

    // KONVERSI SATUAN YANG BENAR
    const konversiKeGram = {
      gram: 1,
      kg: 1000,
      ml: 1,
      liter: 1000,
    };

    // Konversi quantity ke gram
    const quantityDalamGram =
      bahan.quantity * (konversiKeGram[bahan.satuan] || 1);

    // Harga bahan adalah per KG, jadi konversi ke per gram
    const hargaPerGram = bahan.harga / 1000;

    return hargaPerGram * quantityDalamGram;
  };

  // Tambah Sub Proses Baru
  const tambahSubProses = () => {
    const subProsesBaru = {
      id: Date.now(),
      nama: `Proses ${subProsesList.length + 1}`,
      bahan: [],
    };
    setSubProsesList([...subProsesList, subProsesBaru]);
    setSubProsesAktif(subProsesBaru.id);
  };

  // Hapus Sub Proses
  const hapusSubProses = (id) => {
    if (window.confirm("Hapus sub proses ini?")) {
      const newList = subProsesList.filter((proses) => proses.id !== id);
      setSubProsesList(newList);
      if (subProsesAktif === id) {
        setSubProsesAktif(newList[0]?.id || null);
      }
    }
  };

  // 🔧 EDIT NAMA SUB PROSES YANG SUDAH DIPERBAIKI
  const editNamaSubProses = (id, namaBaru) => {
    // Prevent empty names
    if (!namaBaru.trim()) {
      namaBaru = `Proses ${id}`;
    }

    setSubProsesList(
      subProsesList.map((proses) =>
        proses.id === id ? { ...proses, nama: namaBaru } : proses
      )
    );
  };

  // Tambah Bahan ke Sub Proses
  const tambahBahanKeSubProses = (subProsesId, bahanId) => {
    const bahan = bahanList.find((b) => b.id === bahanId);
    if (bahan) {
      setSubProsesList(
        subProsesList.map((proses) =>
          proses.id === subProsesId &&
          !proses.bahan.find((b) => b.id === bahanId)
            ? {
                ...proses,
                bahan: [
                  ...proses.bahan,
                  {
                    ...bahan,
                    quantity: 0,
                    satuan: "gram",
                    // Pastikan satuanBeli ada untuk perhitungan
                    satuanBeli: bahan.satuanBeli || "kg",
                  },
                ],
              }
            : proses
        )
      );
    }
    // Reset dropdown
    const selectElement = document.getElementById(
      `select-bahan-${subProsesId}`
    );
    if (selectElement) selectElement.value = "";
  };

  // 🔧 UPDATE QUANTITY YANG LEBIH AMAN
  const updateQuantityBahan = (subProsesId, bahanId, quantity, satuan) => {
    const quantityNumber = parseFloat(quantity) || 0;

    setSubProsesList(
      subProsesList.map((proses) =>
        proses.id === subProsesId
          ? {
              ...proses,
              bahan: proses.bahan.map((b) =>
                b.id === bahanId
                  ? {
                      ...b,
                      quantity: quantityNumber >= 0 ? quantityNumber : 0, // Prevent negative
                      satuan: satuan || b.satuan,
                    }
                  : b
              ),
            }
          : proses
      )
    );
  };

  // Hapus Bahan dari Sub Proses
  const hapusBahanDariSubProses = (subProsesId, bahanId) => {
    setSubProsesList(
      subProsesList.map((proses) =>
        proses.id === subProsesId
          ? { ...proses, bahan: proses.bahan.filter((b) => b.id !== bahanId) }
          : proses
      )
    );
  };

  // Hitung Total Cost untuk Satu Sub Proses
  const hitungCostSubProses = (subProses) => {
    return subProses.bahan.reduce((total, bahan) => {
      return total + hitungSubTotalBahan(bahan);
    }, 0);
  };

  // Hitung Total Cost Semua Sub Proses
  const hitungTotalCostMenu = () => {
    return subProsesList.reduce(
      (total, proses) => total + hitungCostSubProses(proses),
      0
    );
  };

  // Hitung Harga Jual berdasarkan Persentase Keuntungan
  const hitungHargaJual = () => {
    const totalCost = hitungTotalCostMenu();
    const keuntungan = totalCost * (parseFloat(persentaseKeuntungan) / 100);
    return totalCost + keuntungan;
  };

  // Simpan Menu Baru
  const simpanMenu = () => {
    if (namaMenu && subProsesList.length > 0) {
      const menuBaru = {
        id: Date.now(),
        nama: namaMenu,
        subProses: subProsesList.map((proses) => ({
          ...proses,
          totalCost: hitungCostSubProses(proses),
        })),
        totalCost: hitungTotalCostMenu(),
        persentaseKeuntungan: parseFloat(persentaseKeuntungan),
        hargaJual: hitungHargaJual(),
      };
      onTambahMenu(menuBaru);
      resetForm();
    } else {
      alert("Harap isi nama menu dan tambahkan minimal satu sub proses!");
    }
  };

  // Edit Menu yang sudah ada
  const mulaiEditMenu = (menu) => {
    setEditingMenuId(menu.id);
    setNamaMenu(menu.nama);
    setSubProsesList(menu.subProses);
    setPersentaseKeuntungan(menu.persentaseKeuntungan.toString());
    setSubProsesAktif(menu.subProses[0]?.id || null);
  };

  const simpanEditMenu = () => {
    if (namaMenu && subProsesList.length > 0) {
      const menuUpdated = {
        id: editingMenuId,
        nama: namaMenu,
        subProses: subProsesList.map((proses) => ({
          ...proses,
          totalCost: hitungCostSubProses(proses),
        })),
        totalCost: hitungTotalCostMenu(),
        persentaseKeuntungan: parseFloat(persentaseKeuntungan),
        hargaJual: hitungHargaJual(),
      };
      onEditMenu(editingMenuId, menuUpdated);
      resetForm();
    } else {
      alert("Harap isi nama menu dan pastikan ada sub proses!");
    }
  };

  const batalEditMenu = () => {
    setEditingMenuId(null);
    resetForm();
  };

  const resetForm = () => {
    setNamaMenu("");
    setSubProsesList([]);
    setSubProsesAktif(null);
    setPersentaseKeuntungan("30");
    setEditingMenuId(null);
  };

  // Print & Export Functions
  const bukaPrintPreview = (menu) => {
    setMenuToPrint(menu);
    setShowPrintPreview(true);
  };

  const tutupPrintPreview = () => {
    setShowPrintPreview(false);
    setMenuToPrint(null);
  };

  const printMenu = () => {
    window.print();
  };

  const exportToExcel = () => {
    if (!menuToPrint) return;

    import("xlsx")
      .then((XLSX) => {
        const wb = XLSX.utils.book_new();

        // DATA EXCEL YANG SUDAH DIPERBAIKI
        const excelData = [
          ["FOOD COST CALCULATION SHEET"],
          [""],
          ["NAMA MENU", menuToPrint.nama],
          [
            "TOTAL COST",
            `Rp ${Math.round(menuToPrint.totalCost).toLocaleString("id-ID")}`,
          ],
          ["PERSENTASE KEUNTUNGAN", `${menuToPrint.persentaseKeuntungan}%`],
          [
            "HARGA JUAL",
            `Rp ${Math.round(menuToPrint.hargaJual).toLocaleString("id-ID")}`,
          ],
          ["TANGGAL", new Date().toLocaleDateString("id-ID")],
          [""],
          [""],
          ["BREAKDOWN PER SUB PROSES:"],
          [""],
        ];

        // Tambah breakdown per sub proses
        menuToPrint.subProses.forEach((proses) => {
          excelData.push([
            `• ${proses.nama}`,
            `Rp ${Math.round(proses.totalCost).toLocaleString("id-ID")}`,
          ]);
        });

        excelData.push([""]);
        excelData.push([""]);
        excelData.push(["DETAIL BAHAN BAKU PER SUB PROSES:"]);
        excelData.push([""]);

        const detailHeader = [
          "SUB PROSES",
          "BAHAN BAKU",
          "QUANTITY",
          "SATUAN",
          "HARGA SATUAN",
          "SUB TOTAL",
        ];

        excelData.push(detailHeader);

        menuToPrint.subProses.forEach((proses) => {
          proses.bahan.forEach((bahan) => {
            const hargaSatuan =
              bahan.satuan === "pcs"
                ? `Rp ${bahan.harga.toLocaleString("id-ID")}/pcs`
                : `Rp ${bahan.harga.toLocaleString("id-ID")}/${
                    bahan.satuanBeli || "kg"
                  }`;

            const subTotal = hitungSubTotalBahan(bahan);

            excelData.push([
              proses.nama,
              bahan.nama,
              bahan.quantity,
              bahan.satuan,
              hargaSatuan,
              `Rp ${Math.round(subTotal).toLocaleString("id-ID")}`,
            ]);
          });

          // Total per sub proses
          excelData.push([
            `TOTAL ${proses.nama.toUpperCase()}`,
            "",
            "",
            "",
            "",
            `Rp ${Math.round(proses.totalCost).toLocaleString("id-ID")}`,
          ]);
          excelData.push(["", "", "", "", "", ""]);
        });

        // RESUME HARGA JUAL
        const keuntungan =
          (menuToPrint.totalCost * menuToPrint.persentaseKeuntungan) / 100;
        excelData.push([""]);
        excelData.push(["RESUME HARGA JUAL"]);
        excelData.push([""]);
        excelData.push(["RINCIAN BIAYA:", ""]);
        excelData.push([
          "Total Cost Bahan Baku",
          `Rp ${Math.round(menuToPrint.totalCost).toLocaleString("id-ID")}`,
        ]);
        excelData.push([
          `Keuntungan (${menuToPrint.persentaseKeuntungan}%)`,
          `Rp ${Math.round(keuntungan).toLocaleString("id-ID")}`,
        ]);
        excelData.push([""]);
        excelData.push([
          "HARGA JUAL RECOMMENDED",
          `Rp ${Math.round(menuToPrint.hargaJual).toLocaleString("id-ID")}`,
        ]);
        excelData.push([""]);
        excelData.push([
          "Catatan: Harga jual sudah termasuk semua biaya bahan baku dan keuntungan",
        ]);

        const ws = XLSX.utils.aoa_to_sheet(excelData);

        // 🔧 COLUMN WIDTHS YANG LEBIH BESAR
        ws["!cols"] = [
          { wch: 30 }, // Sub Proses
          { wch: 35 }, // Bahan Baku
          { wch: 15 }, // Quantity
          { wch: 12 }, // Satuan
          { wch: 25 }, // Harga Satuan
          { wch: 20 }, // Sub Total
        ];

        XLSX.utils.book_append_sheet(wb, ws, "Food Cost Analysis");
        XLSX.writeFile(
          wb,
          `FoodCost_${menuToPrint.nama.replace(/[^\w\s]/gi, "")}.xlsx`
        );
      })
      .catch((error) => {
        console.error("Error exporting to Excel:", error);
        exportToCSV();
      });
  };

  const exportToCSV = () => {
    if (!menuToPrint) return;

    let csvContent = "FOOD COST CALCULATION SHEET\n\n";
    csvContent += `NAMA MENU,${menuToPrint.nama}\n`;
    csvContent += `TOTAL COST,Rp ${Math.round(
      menuToPrint.totalCost
    ).toLocaleString("id-ID")}\n`;
    csvContent += `PERSENTASE KEUNTUNGAN,${menuToPrint.persentaseKeuntungan}%\n`;
    csvContent += `HARGA JUAL,Rp ${Math.round(
      menuToPrint.hargaJual
    ).toLocaleString("id-ID")}\n`;
    csvContent += `TANGGAL,${new Date().toLocaleDateString("id-ID")}\n\n`;

    csvContent += "DETAIL BAHAN BAKU:\n";
    csvContent +=
      "Sub Proses,Bahan Baku,Quantity,Satuan,Harga Satuan,Sub Total\n";

    menuToPrint.subProses.forEach((proses) => {
      proses.bahan.forEach((bahan) => {
        const subTotal = hitungSubTotalBahan(bahan);
        const hargaSatuan =
          bahan.satuan === "pcs"
            ? `Rp ${bahan.harga.toLocaleString("id-ID")}/pcs`
            : `Rp ${bahan.harga.toLocaleString("id-ID")}/${
                bahan.satuanBeli || "kg"
              }`;

        csvContent += `${proses.nama},${bahan.nama},${bahan.quantity},${
          bahan.satuan
        },${hargaSatuan},Rp ${Math.round(subTotal).toLocaleString("id-ID")}\n`;
      });
      csvContent += `TOTAL ${proses.nama},,,,,Rp ${Math.round(
        proses.totalCost
      ).toLocaleString("id-ID")}\n\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `FoodCost_${menuToPrint.nama.replace(/[^\w\s]/gi, "")}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Form Buat/Edit Menu */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          {editingMenuId ? "Edit Menu" : "Buat Menu Baru"}
        </h2>

        {/* Input Nama Menu */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nama Menu
          </label>
          <input
            type="text"
            value={namaMenu}
            onChange={(e) => setNamaMenu(e.target.value)}
            placeholder="Contoh: Nasi Goreng Ayam Rendang"
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Tombol Tambah Sub Proses */}
        <div className="mb-4">
          <button
            onClick={tambahSubProses}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            + Tambah Sub Proses
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Contoh: Bumbu Nasi Goreng, Ayam Goreng, Pelengkap, dll
          </p>
        </div>

        {/* Daftar Sub Proses */}
        {subProsesList.map((subProses) => (
          <div key={subProses.id} className="border rounded-lg p-4 mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
              {/* 🔧 INPUT NAMA YANG SUDAH DIPERBAIKI */}
              <input
                type="text"
                value={subProses.nama}
                onChange={(e) =>
                  editNamaSubProses(subProses.id, e.target.value)
                }
                onBlur={(e) => {
                  if (!e.target.value.trim()) {
                    editNamaSubProses(subProses.id, `Proses ${subProses.id}`);
                  }
                }}
                className="text-lg font-semibold border-b border-gray-300 focus:outline-none focus:border-green-500 px-2 py-1 flex-1 min-w-0"
                placeholder="Nama Sub Proses"
              />
              <div className="flex space-x-2 self-end sm:self-auto">
                <button
                  onClick={() =>
                    setSubProsesAktif(
                      subProsesAktif === subProses.id ? null : subProses.id
                    )
                  }
                  className={`px-3 py-2 rounded text-sm whitespace-nowrap ${
                    subProsesAktif === subProses.id
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {subProsesAktif === subProses.id ? "Tutup" : "Buka"}
                </button>
                <button
                  onClick={() => hapusSubProses(subProses.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded text-sm whitespace-nowrap"
                >
                  Hapus
                </button>
              </div>
            </div>

            {subProsesAktif === subProses.id && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tambah Bahan ke {subProses.nama}
                  </label>
                  <select
                    id={`select-bahan-${subProses.id}`}
                    onChange={(e) =>
                      tambahBahanKeSubProses(
                        subProses.id,
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    defaultValue=""
                  >
                    <option value="">-- Pilih Bahan --</option>
                    {bahanList.map((bahan) => (
                      <option key={bahan.id} value={bahan.id}>
                        {bahan.nama} - Rp {bahan.harga.toLocaleString()}/
                        {bahan.satuanBeli === "pcs"
                          ? "pcs"
                          : bahan.satuanBeli || "kg"}
                      </option>
                    ))}
                  </select>
                </div>

                {subProses.bahan.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">
                      Bahan dalam {subProses.nama}:
                    </h4>
                    <div className="space-y-3">
                      {subProses.bahan.map((bahan) => (
                        <div
                          key={bahan.id}
                          className="flex items-center justify-between p-3 border rounded"
                        >
                          <div className="flex-1">
                            <p className="font-medium">{bahan.nama}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              {/* 🔧 INPUT QUANTITY YANG LEBIH AMAN */}
                              <input
                                type="number"
                                value={bahan.quantity}
                                onChange={(e) => {
                                  const value = parseFloat(e.target.value) || 0;
                                  if (value >= 0) {
                                    updateQuantityBahan(
                                      subProses.id,
                                      bahan.id,
                                      value
                                    );
                                  }
                                }}
                                placeholder="Quantity"
                                className="w-20 border border-gray-300 p-2 rounded text-sm"
                                min="0"
                                step="0.01"
                              />
                              <select
                                value={bahan.satuan}
                                onChange={(e) =>
                                  updateQuantityBahan(
                                    subProses.id,
                                    bahan.id,
                                    bahan.quantity,
                                    e.target.value
                                  )
                                }
                                className="border border-gray-300 p-2 rounded text-sm"
                              >
                                {satuanOptions.map((satuan) => (
                                  <option
                                    key={satuan.value}
                                    value={satuan.value}
                                  >
                                    {satuan.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {/* 🔧 DEBUG INFO */}
                            <p className="text-xs text-gray-500 mt-1">
                              Harga: Rp {bahan.harga.toLocaleString()}/
                              {bahan.satuanBeli || "kg"} • Sub Total: Rp{" "}
                              {Math.round(
                                hitungSubTotalBahan(bahan)
                              ).toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              hapusBahanDariSubProses(subProses.id, bahan.id)
                            }
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                          >
                            Hapus
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-2 bg-gray-50 rounded">
                      <strong>Cost {subProses.nama}:</strong> Rp{" "}
                      {Math.round(
                        hitungCostSubProses(subProses)
                      ).toLocaleString()}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Total Cost & Simpan Menu */}
        {subProsesList.length > 0 && (
          <div className="border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Persentase Keuntungan (%)
                </label>
                <input
                  type="number"
                  value={persentaseKeuntungan}
                  onChange={(e) => setPersentaseKeuntungan(e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="30"
                  min="0"
                  max="1000"
                />
              </div>
              <div className="flex items-end">
                <div className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      Total Cost:
                    </span>
                    <span className="text-lg font-bold text-red-600">
                      Rp {Math.round(hitungTotalCostMenu()).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">
                      Harga Jual:
                    </span>
                    <span className="text-lg font-bold text-green-600">
                      Rp {Math.round(hitungHargaJual()).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              {editingMenuId ? (
                <>
                  <button
                    onClick={simpanEditMenu}
                    disabled={!namaMenu}
                    className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"
                  >
                    💾 Update Menu
                  </button>
                  <button
                    onClick={batalEditMenu}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold"
                  >
                    ❌ Batal
                  </button>
                </>
              ) : (
                <button
                  onClick={simpanMenu}
                  disabled={!namaMenu}
                  className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"
                >
                  💾 Simpan Menu
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Daftar Menu yang Disimpan */}
      {menuList.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Menu Tersimpan</h2>
            <span className="text-sm text-gray-500">
              {menuList.length} menu
            </span>
          </div>
          <div className="space-y-4">
            {menuList.map((menu) => (
              <div key={menu.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{menu.nama}</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => bukaPrintPreview(menu)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                    >
                      📊 Print
                    </button>
                    <button
                      onClick={() => mulaiEditMenu(menu)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => onHapusMenu(menu.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-gray-600">Total Cost</p>
                    <p className="text-lg font-bold text-red-600">
                      Rp {Math.round(menu.totalCost).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Harga Jual</p>
                    <p className="text-lg font-bold text-green-600">
                      Rp {Math.round(menu.hargaJual).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  <strong>Keuntungan:</strong> {menu.persentaseKeuntungan}%
                </div>
                <div className="text-sm text-gray-500 space-y-2 mt-2">
                  {menu.subProses.map((proses) => (
                    <div key={proses.id}>
                      <strong>{proses.nama}:</strong> Rp{" "}
                      {Math.round(proses.totalCost).toLocaleString()}(
                      {proses.bahan
                        .map((b) => `${b.nama} (${b.quantity} ${b.satuan})`)
                        .join(", ")}
                      )
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Print Preview Modal */}
      {showPrintPreview && menuToPrint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  Print Preview - {menuToPrint.nama}
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={exportToExcel}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center space-x-2"
                  >
                    📊 Export Excel
                  </button>
                  <button
                    onClick={printMenu}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    🖨️ Print
                  </button>
                  <button
                    onClick={tutupPrintPreview}
                    className="bg-gray-500 text-white px-4 py-2 rounded"
                  >
                    ✕ Tutup
                  </button>
                </div>
              </div>

              {/* Printable Content */}
              <div className="print-content bg-white p-6">
                <div className="text-center mb-6 border-b pb-4">
                  <h1 className="text-3xl font-bold">{menuToPrint.nama}</h1>
                  <p className="text-gray-600">Recipe & Cost Analysis</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Total Cost</p>
                    <p className="text-xl font-bold text-red-600">
                      Rp{" "}
                      {Math.round(menuToPrint.totalCost).toLocaleString(
                        "id-ID"
                      )}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Keuntungan</p>
                    <p className="text-xl font-bold text-blue-600">
                      {menuToPrint.persentaseKeuntungan}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Harga Jual</p>
                    <p className="text-xl font-bold text-green-600">
                      Rp{" "}
                      {Math.round(menuToPrint.hargaJual).toLocaleString(
                        "id-ID"
                      )}
                    </p>
                  </div>
                </div>

                {menuToPrint.subProses.map((proses, index) => (
                  <div key={proses.id} className="mb-6">
                    <h3 className="text-xl font-semibold mb-3 bg-gray-100 p-2 rounded">
                      {index + 1}. {proses.nama} - Rp{" "}
                      {Math.round(proses.totalCost).toLocaleString("id-ID")}
                    </h3>
                    <table className="w-full border-collapse border border-gray-300 mb-4">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="border border-gray-300 p-2 text-left">
                            Bahan
                          </th>
                          <th className="border border-gray-300 p-2 text-center">
                            Quantity
                          </th>
                          <th className="border border-gray-300 p-2 text-center">
                            Satuan
                          </th>
                          <th className="border border-gray-300 p-2 text-right">
                            Harga/Unit
                          </th>
                          <th className="border border-gray-300 p-2 text-right">
                            Sub Total
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {proses.bahan.map((bahan) => {
                          const subTotal = hitungSubTotalBahan(bahan);
                          const hargaSatuan =
                            bahan.satuan === "pcs"
                              ? `Rp ${bahan.harga.toLocaleString("id-ID")}/pcs`
                              : `Rp ${bahan.harga.toLocaleString("id-ID")}/${
                                  bahan.satuanBeli || "kg"
                                }`;

                          return (
                            <tr key={bahan.id}>
                              <td className="border border-gray-300 p-2">
                                {bahan.nama}
                              </td>
                              <td className="border border-gray-300 p-2 text-center">
                                {bahan.quantity}
                              </td>
                              <td className="border border-gray-300 p-2 text-center">
                                {bahan.satuan}
                              </td>
                              <td className="border border-gray-300 p-2 text-right">
                                {hargaSatuan}
                              </td>
                              <td className="border border-gray-300 p-2 text-right">
                                Rp{" "}
                                {Math.round(subTotal).toLocaleString("id-ID")}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ))}

                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="text-sm text-yellow-800">
                    <strong>Catatan:</strong> Dokumen ini dibuat otomatis oleh
                    Food Cost Calculator
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info jika belum ada bahan */}
      {bahanList.length === 0 && (
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-yellow-800 text-center">
            ⚠️ Tambahkan bahan baku dulu di tab "Bahan Baku"
          </p>
        </div>
      )}
    </div>
  );
}

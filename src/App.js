import { useState } from "react";
import BahanBakuForm from "./components/BahanBakuForm";
import DaftarBahan from "./components/DaftarBahan";
import Navbar from "./components/Navbar";
import MenuManager from "./components/MenuManager";
import Dashboard from "./components/Dashboard";
import RestoManager from "./components/RestoManager";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [activeTab, setActiveTab] = useState("resto");
  const [restoList, setRestoList] = useLocalStorage("restoList", []);
  const [restoAktif, setRestoAktif] = useLocalStorage("restoAktif", null);

  // Get data resto aktif
  const restoAktifData = restoList.find((r) => r.id === restoAktif);
  const bahanList = restoAktifData?.bahanList || [];
  const menuList = restoAktifData?.menuList || [];

  // Fungsi untuk Resto
  const tambahResto = (namaResto) => {
    const restoBaru = {
      id: Date.now(),
      nama: namaResto,
      bahanList: [],
      menuList: [],
      createdAt: new Date().toISOString(),
    };
    setRestoList([...restoList, restoBaru]);
    setRestoAktif(restoBaru.id);
  };

  const hapusResto = (id) => {
    if (window.confirm("Yakin hapus restoran ini? Semua data akan hilang!")) {
      const newList = restoList.filter((resto) => resto.id !== id);
      setRestoList(newList);
      if (restoAktif === id) {
        setRestoAktif(newList[0]?.id || null);
      }
    }
  };

  const pilihResto = (id) => {
    setRestoAktif(id);
    setActiveTab("dashboard");
  };

  // Fungsi untuk Bahan Baku
  const tambahBahan = (bahanBaru) => {
    if (!restoAktif) return;

    const bahanData = {
      id: Date.now(),
      nama: bahanBaru.nama,
      harga: bahanBaru.harga,
      quantityBeli: bahanBaru.quantityBeli,
      satuanBeli: bahanBaru.satuanBeli,
      totalHargaBeli: bahanBaru.totalHargaBeli,
    };

    const updatedRestoList = restoList.map((resto) =>
      resto.id === restoAktif
        ? { ...resto, bahanList: [...resto.bahanList, bahanData] }
        : resto
    );
    setRestoList(updatedRestoList);
  };

  const hapusBahan = (id) => {
    if (!restoAktif) return;

    if (window.confirm("Yakin hapus bahan ini?")) {
      const updatedRestoList = restoList.map((resto) =>
        resto.id === restoAktif
          ? {
              ...resto,
              bahanList: resto.bahanList.filter((bahan) => bahan.id !== id),
            }
          : resto
      );
      setRestoList(updatedRestoList);
    }
  };

  const editBahan = (id, dataBaru) => {
    if (!restoAktif) return;

    const updatedRestoList = restoList.map((resto) =>
      resto.id === restoAktif
        ? {
            ...resto,
            bahanList: resto.bahanList.map((bahan) =>
              bahan.id === id
                ? {
                    ...bahan,
                    nama: dataBaru.nama,
                    harga: dataBaru.harga,
                    quantityBeli: dataBaru.quantityBeli,
                    satuanBeli: dataBaru.satuanBeli,
                    totalHargaBeli: dataBaru.totalHargaBeli,
                  }
                : bahan
            ),
          }
        : resto
    );
    setRestoList(updatedRestoList);
  };

  // Fungsi untuk Menu
  const tambahMenu = (menuBaru) => {
    if (!restoAktif) return;

    const updatedRestoList = restoList.map((resto) =>
      resto.id === restoAktif
        ? { ...resto, menuList: [...resto.menuList, menuBaru] }
        : resto
    );
    setRestoList(updatedRestoList);
  };

  const hapusMenu = (id) => {
    if (!restoAktif) return;

    if (window.confirm("Yakin hapus menu ini?")) {
      const updatedRestoList = restoList.map((resto) =>
        resto.id === restoAktif
          ? {
              ...resto,
              menuList: resto.menuList.filter((menu) => menu.id !== id),
            }
          : resto
      );
      setRestoList(updatedRestoList);
    }
  };

  const editMenu = (id, dataBaru) => {
    if (!restoAktif) return;

    const updatedRestoList = restoList.map((resto) =>
      resto.id === restoAktif
        ? {
            ...resto,
            menuList: resto.menuList.map((menu) =>
              menu.id === id
                ? {
                    ...menu,
                    nama: dataBaru.nama,
                    subProses: dataBaru.subProses,
                    totalCost: dataBaru.totalCost,
                    persentaseKeuntungan: dataBaru.persentaseKeuntungan,
                    hargaJual: dataBaru.hargaJual,
                  }
                : menu
            ),
          }
        : resto
    );
    setRestoList(updatedRestoList);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        restoAktif={restoAktifData}
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Tab Manager Resto */}
        {activeTab === "resto" && (
          <RestoManager
            restoList={restoList}
            restoAktif={restoAktif}
            onTambahResto={tambahResto}
            onHapusResto={hapusResto}
            onPilihResto={pilihResto}
          />
        )}

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && restoAktifData && (
          <Dashboard
            bahanList={bahanList}
            menuList={menuList}
            onTabChange={setActiveTab}
            restoAktif={restoAktifData}
          />
        )}

        {/* Tab Bahan Baku */}
        {activeTab === "bahan" && restoAktifData && (
          <div className="space-y-6">
            <BahanBakuForm onTambahBahan={tambahBahan} />
            <DaftarBahan
              bahanList={bahanList}
              onHapusBahan={hapusBahan}
              onEditBahan={editBahan}
            />
          </div>
        )}

        {/* Tab Menu Makanan */}
        {activeTab === "menu" && restoAktifData && (
          <MenuManager
            bahanList={bahanList}
            menuList={menuList}
            onTambahMenu={tambahMenu}
            onHapusMenu={hapusMenu}
            onEditMenu={editMenu}
          />
        )}

        {/* Warning jika belum pilih resto */}
        {!restoAktifData && activeTab !== "resto" && (
          <div className="text-center py-12">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-md mx-auto">
              <div className="text-4xl mb-4">🏪</div>
              <h2 className="text-xl font-bold text-yellow-800 mb-2">
                Pilih Restoran Dulu
              </h2>
              <p className="text-yellow-700 mb-4">
                Silakan pilih atau buat restoran terlebih dahulu untuk mengelola
                data.
              </p>
              <button
                onClick={() => setActiveTab("resto")}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold"
              >
                📋 Kelola Restoran
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="mt-16 bg-gradient-to-r from-gray-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-gray-600">
            <p className="text-sm mb-2">© 2024 Food Cost Calculator</p>
            <p className="text-xs">
              Crafted by{" "}
              <a
                href="https://instagram.com/DAYUD__"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
              >
                Yudha Aryanto
              </a>
              {" • "}
              <a
                href="https://instagram.com/DAYUD__"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-pink-600 hover:text-pink-800 transition-colors"
              >
                @DAYUD__
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

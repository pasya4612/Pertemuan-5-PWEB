const dataKodePos = {
  "Jawa Timur": {
    "Surabaya": {
      "Tegalsari": "60262","Genteng": "60271","Gubeng": "60281",
      "Wonokromo": "60243","Rungkut": "60293","Sukolilo": "60111",
      "Tambaksari": "60136","Simokerto": "60141","Bubutan": "60172",
      "Asemrowo": "60182","Benowo": "60192","Lakarsantri": "60212",
      "Pakal": "60222","Sambikerep": "60232","Tandes": "60242"
    },
    "Malang": {
      "Klojen": "65111","Lowokwaru": "65141","Blimbing": "65126",
      "Sukun": "65147","Kedungkandang": "65136","Dinoyo": "65151",
      "Tlogomas": "65152","Merjosari": "65153","Ketawanggede": "65154",
      "Tunggulwulung": "65155","Jatimulyo": "65156","Tasikmadu": "65157",
      "Mulyorejo": "65158","Arjosari": "65159","Polowijen": "65160"
    }
  }
};

// --- Isi dropdown kota sesuai provinsi ---
const provinsiSelect = document.getElementById("provinsi");
const kotaSelect = document.getElementById("kota");

provinsiSelect.addEventListener("change", () => {
  kotaSelect.innerHTML = '<option value="">-- Pilih Kota --</option>';
  const prov = provinsiSelect.value;
  if (prov && dataKodePos[prov]) {
    Object.keys(dataKodePos[prov]).forEach(kota => {
      const opt = document.createElement("option");
      opt.value = kota;
      opt.textContent = kota;
      kotaSelect.appendChild(opt);
    });
  }
});

// --- Pencarian kode pos ---
document.getElementById("kodeposForm").addEventListener("submit", e => {
  e.preventDefault();

  const prov = provinsiSelect.value;
  const kota = kotaSelect.value;
  const kode = document.getElementById("kodePos").value.trim();
  const hasilDiv = document.getElementById("hasil");

  if (!prov || !kota || !kode) {
    alert("Semua field harus diisi!");
    return;
  }

  let kecamatanDitemukan = null;
  for (const [kec, kodepos] of Object.entries(dataKodePos[prov][kota])) {
    if (kodepos === kode) {
      kecamatanDitemukan = kec;
      break;
    }
  }

  if (kecamatanDitemukan) {
    hasilDiv.innerHTML = `
      <h3>Hasil Pencarian</h3>
      <p><strong>Provinsi:</strong> ${prov}</p>
      <p><strong>Kota:</strong> ${kota}</p>
      <p><strong>Kecamatan:</strong> ${kecamatanDitemukan}</p>
      <p><strong>Kode Pos:</strong> ${kode}</p>
    `;
    hasilDiv.style.background = "#e0f7e9";
    hasilDiv.style.color = "#333";
  } else {
    hasilDiv.innerHTML = `<p style="color:red">Data tidak ditemukan. Periksa kembali input Anda.</p>`;
    hasilDiv.style.background = "#f8d7da";
    hasilDiv.style.color = "#4e393b";
  }
});

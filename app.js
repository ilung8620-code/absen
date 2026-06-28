const $ = (id) => document.getElementById(id);

const store = {
  get(key, fallback = []) {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};

function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      $(btn.dataset.tab).classList.add("active");
      if (btn.dataset.tab === "dashboard") renderStats();
      if (btn.dataset.tab === "jadwal") renderJadwal();
    });
  });
}

function renderStats() {
  const absen = store.get("absenData");
  const nilai = store.get("nilaiData");
  const jadwal = store.get("jadwalData");
  $("stats").innerHTML = `
    <div class="stat"><h3>${absen.length}</h3><p>Data Absen</p></div>
    <div class="stat"><h3>${nilai.length}</h3><p>Data Nilai</p></div>
    <div class="stat"><h3>${jadwal.length}</h3><p>Data Jadwal</p></div>
  `;
}

function buildAbsenTable() {
  const names = $("namaSiswa").value.split(",").map((n) => n.trim()).filter(Boolean);
  if (!names.length) return alert("Masukkan nama siswa terlebih dahulu.");
  let html = `<table><thead><tr><th>Nama Siswa</th><th>Status</th></tr></thead><tbody>`;
  for (const name of names) {
    html += `
      <tr>
        <td>${name}</td>
        <td>
          <select data-nama="${name}">
            <option value="H">Hadir</option>
            <option value="I">Izin</option>
            <option value="S">Sakit</option>
            <option value="A">Alfa</option>
          </select>
        </td>
      </tr>`;
  }
  html += `</tbody></table>`;
  $("absenTableWrap").innerHTML = html;
}

function simpanAbsen() {
  const kelas = $("absenKelas").value.trim();
  const tanggal = $("absenTanggal").value;
  if (!kelas || !tanggal) return alert("Kelas dan tanggal wajib diisi.");
  const selects = $("absenTableWrap").querySelectorAll("select");
  if (!selects.length) return alert("Buat tabel absen terlebih dahulu.");

  const entries = Array.from(selects).map((s) => ({
    nama: s.dataset.nama,
    status: s.value,
  }));

  const data = store.get("absenData");
  data.push({ id: Date.now(), kelas, tanggal, entries });
  store.set("absenData", data);
  alert("Absen berhasil disimpan.");
  renderStats();
}

function tampilRekapAbsen() {
  const kelas = $("filterKelasAbsen").value.trim().toLowerCase();
  let data = store.get("absenData");
  if (kelas) data = data.filter((d) => d.kelas.toLowerCase() === kelas);

  let html = `<table><thead><tr><th>Tanggal</th><th>Kelas</th><th>Nama</th><th>Status</th></tr></thead><tbody>`;
  data.forEach((item) => {
    item.entries.forEach((e) => {
      html += `<tr><td>${item.tanggal}</td><td>${item.kelas}</td><td>${e.nama}</td><td>${e.status}</td></tr>`;
    });
  });
  html += `</tbody></table>`;
  $("rekapAbsenWrap").innerHTML = html;
}

function simpanNilai() {
  const nama = $("nilaiNama").value.trim();
  const kelas = $("nilaiKelas").value.trim();
  const mapel = $("nilaiMapel").value.trim();
  const tugas = Number($("nilaiTugas").value || 0);
  const uts = Number($("nilaiUTS").value || 0);
  const uas = Number($("nilaiUAS").value || 0);

  if (!nama || !kelas || !mapel) return alert("Nama, kelas, dan mapel wajib diisi.");
  const akhir = Math.round((tugas * 0.3) + (uts * 0.3) + (uas * 0.4));

  const data = store.get("nilaiData");
  data.push({ id: Date.now(), nama, kelas, mapel, tugas, uts, uas, akhir });
  store.set("nilaiData", data);
  alert("Nilai berhasil disimpan.");
  renderStats();
}

function tampilRekapNilai() {
  const kelas = $("filterKelasNilai").value.trim().toLowerCase();
  let data = store.get("nilaiData");
  if (kelas) data = data.filter((d) => d.kelas.toLowerCase() === kelas);

  let html = `<table><thead><tr><th>Nama</th><th>Kelas</th><th>Mapel</th><th>Tugas</th><th>UTS</th><th>UAS</th><th>Akhir</th></tr></thead><tbody>`;
  data.forEach((n) => {
    html += `<tr>
      <td>${n.nama}</td><td>${n.kelas}</td><td>${n.mapel}</td>
      <td>${n.tugas}</td><td>${n.uts}</td><td>${n.uas}</td><td>${n.akhir}</td>
    </tr>`;
  });
  html += `</tbody></table>`;
  $("rekapNilaiWrap").innerHTML = html;
}

function simpanJadwal() {
  const kelas = $("jadwalKelas").value.trim();
  const hari = $("jadwalHari").value.trim();
  const jam = $("jadwalJam").value.trim();
  const mapel = $("jadwalMapel").value.trim();
  const guru = $("jadwalGuru").value.trim();
  if (!kelas || !hari || !jam || !mapel || !guru) return alert("Semua field jadwal wajib diisi.");

  const data = store.get("jadwalData");
  data.push({ id: Date.now(), kelas, hari, jam, mapel, guru });
  store.set("jadwalData", data);
  alert("Jadwal disimpan.");
  renderJadwal();
  renderStats();
}

function renderJadwal() {
  const data = store.get("jadwalData");
  let html = `<table><thead><tr><th>Kelas</th><th>Hari</th><th>Jam</th><th>Mapel</th><th>Guru</th></tr></thead><tbody>`;
  data.forEach((j) => {
    html += `<tr><td>${j.kelas}</td><td>${j.hari}</td><td>${j.jam}</td><td>${j.mapel}</td><td>${j.guru}</td></tr>`;
  });
  html += `</tbody></table>`;
  $("jadwalWrap").innerHTML = html;
}

function exportElementToPdf(title, elementId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const lines = [];
  const rows = document.querySelectorAll(`#${elementId} table tr`);
  rows.forEach((row) => {
    const cols = Array.from(row.querySelectorAll("th,td")).map((c) => c.innerText.trim());
    lines.push(cols.join(" | "));
  });

  doc.setFontSize(14);
  doc.text(title, 10, 10);
  doc.setFontSize(10);

  let y = 20;
  lines.forEach((line) => {
    const wrapped = doc.splitTextToSize(line, 180);
    doc.text(wrapped, 10, y);
    y += wrapped.length * 6;
    if (y > 280) {
      doc.addPage();
      y = 10;
    }
  });
  doc.save(`${title.replace(/\s+/g, "_").toLowerCase()}.pdf`);
}

function initEvents() {
  $("buatTabelAbsen").addEventListener("click", buildAbsenTable);
  $("simpanAbsen").addEventListener("click", simpanAbsen);
  $("tampilRekapAbsen").addEventListener("click", tampilRekapAbsen);
  $("simpanNilai").addEventListener("click", simpanNilai);
  $("tampilRekapNilai").addEventListener("click", tampilRekapNilai);
  $("simpanJadwal").addEventListener("click", simpanJadwal);

  $("pdfAbsen").addEventListener("click", () => exportElementToPdf("Rekap Absen", "rekapAbsenWrap"));
  $("pdfNilai").addEventListener("click", () => exportElementToPdf("Rekap Nilai", "rekapNilaiWrap"));
}

initTabs();
initEvents();
renderStats();
renderJadwal();

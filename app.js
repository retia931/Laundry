// === Fungsi tombol HITUNG ===
document.getElementById('hitung').addEventListener('click', () => {
  const kg = parseFloat(document.getElementById('kg').value);
  const jenis = document.getElementById('jenis').value;
  const parfum = document.getElementById('parfum').checked;
  const antar = document.getElementById('antar').checked;

  if (isNaN(kg) || kg <= 0) {
    alert("Masukkan berat cucian (kg) yang benar!");
    return;
  }

  let total = 0;
  switch (jenis) {
    case "kering":
      total = kg * 5000;
      if (parfum) total += kg * 2000;
      break;
    case "setrika":
      total = kg * 10000;
      if (parfum) total += kg * 2000;
      break;
    case "ekspres":
      total = kg * 15000;
      break;
  }
  if (antar) total += 10000;

  const hasil = `Total Harga: Rp ${total.toLocaleString('id-ID')}`;
  document.getElementById('output').innerText = hasil;

  const deskripsi = `${kg} kg - ${jenis}${parfum ? ' + Parfum' : ''}${antar ? ' + Antar' : ''} → ${hasil}`;
  simpanTransaksi(deskripsi);
});

// === Toggle Daftar Harga ===
document.getElementById('lihatHarga').addEventListener('click', () => {
  const popup = document.getElementById('popupHarga');
  popup.style.display = (popup.style.display === "none" || popup.style.display === "") ? "block" : "none";
});

// === Riwayat Transaksi ===
const riwayatList = document.getElementById('riwayatList');
function tampilkanRiwayat() {
  riwayatList.innerHTML = "";
  const riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];
  riwayat.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    riwayatList.appendChild(li);
  });
}
function simpanTransaksi(text) {
  const riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];
  riwayat.push(text);
  localStorage.setItem("riwayat", JSON.stringify(riwayat));
  tampilkanRiwayat();
}

// === Hapus Riwayat ===
document.getElementById('hapusRiwayat').addEventListener('click', () => {
  if (confirm("Yakin ingin menghapus semua riwayat transaksi?")) {
    localStorage.removeItem("riwayat");
    tampilkanRiwayat();
  }
});

// === Cetak Struk Lengkap ===
document.getElementById('cetakStruk').addEventListener('click', () => {
  const output = document.getElementById('output').innerText;
  if (!output) {
    alert("Silakan hitung total harga dulu.");
    return;
  }

  const kg = parseFloat(document.getElementById('kg').value);
  const jenis = document.getElementById('jenis').value;
  const parfum = document.getElementById('parfum').checked;
  const antar = document.getElementById('antar').checked;

  const masuk = new Date();
  const selesai = new Date();
  selesai.setDate(masuk.getDate() + 2);

  const nama = prompt("Masukkan nama pelanggan:");
  const telp = prompt("Masukkan nomor telepon pelanggan:");

  let layananHTML = "";
  let no = 1;
  let harga = 0;
  if (jenis === "kering") harga = 5000;
  if (jenis === "setrika") harga = 10000;
  if (jenis === "ekspres") harga = 15000;

  layananHTML += `<tr><td>${no++}</td><td>${jenis}</td><td>Rp${harga.toLocaleString('id-ID')}</td><td>${kg} kg</td></tr>`;
  if (parfum) layananHTML += `<tr><td>${no++}</td><td>Tambah Parfum</td><td>Rp2.000</td><td>${kg} kg</td></tr>`;
  if (antar) layananHTML += `<tr><td>${no++}</td><td>Antar-Jemput</td><td>Rp10.000</td><td>Flat</td></tr>`;

  const total = output.split("Rp ")[1];

  const strukHTML = `
  <div style="font-family:'Courier New', monospace; font-size:12px;">
    <div style="text-align:center;">
      <img src='logo.jpg' style='width:60px;'><br>
      <h2 style="margin:0;">FRESH LAUNDRY</h2>
      <p style="margin:0;">RAPI • BERSIH • WANGI</p>
      <p style="margin:0;">Jln Gang Lebak Sari, Tangerang</p>
      <p style="margin:0;">WA: 0815415720</p>
    </div>
    <hr>
    <p><strong>Tgl Masuk:</strong> ${masuk.toLocaleDateString('id-ID')}</p>
    <p><strong>Tgl Selesai:</strong> ${selesai.toLocaleDateString('id-ID')}</p>
    <p><strong>Nama:</strong> ${nama || "-"}</p>
    <p><strong>Telp:</strong> ${telp || "-"}</p>
    <table style="width:100%; border-collapse: collapse;" border="1">
      <thead>
        <tr><th>No</th><th>Layanan</th><th>Harga</th><th>Jumlah</th></tr>
      </thead>
      <tbody>${layananHTML}</tbody>
    </table>
    <p style="text-align:right;"><strong>Total:</strong> Rp ${total}</p>
    <p>* Pengambilan barang harus disertai nota</p>
    <p>* Klaim hanya berlaku 1x24 jam setelah pengambilan</p>
  </div>`;

  const win = window.open('', '', 'width=400,height=600');
  win.document.write(`<html><head><title>Struk Laundry</title></head><body>${strukHTML}</body></html>`);
  win.document.close();
  win.print();
});

// === Simpan PDF ===
document.getElementById('simpanPDF').addEventListener('click', () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const output = document.getElementById('output').innerText;

  if (!output) {
    alert("Silakan hitung total harga dulu.");
    return;
  }

  doc.setFontSize(14);
  doc.text("FRESH LAUNDRY", 10, 10);
  doc.setFontSize(11);
  doc.text("RAPI • BERSIH • WANGI", 10, 16);
  doc.text("Alamat: Jln Gang Lebak Sari, Tangerang", 10, 22);
  doc.text("WA: 0815415720", 10, 28);
  doc.line(10, 30, 200, 30);
  doc.text(output, 10, 38);
  doc.text("* Pengambilan dengan nota", 10, 60);
  doc.text("* Klaim berlaku 24 jam", 10, 66);
  doc.save("struk-laundry.pdf");
});

// === On load ===
tampilkanRiwayat();

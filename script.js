// Toggle mobile nav (simple demo)
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.gap = '12px';
    links.style.padding = '12px 0';
  });
}

// WhatsApp form integration
// Ganti nomor di bawah (format internasional tanpa +: 628xxxxxxxxxx)
const ADMIN_WA = '6281368651285';

function buildMessage(data) {
  return [
    'Halo Admin Bimbel Genius, saya ingin daftar.',
    `Nama: ${data.nama}`,
    `Kelas: ${data.kelas}`,
    `Paket: ${data.paket}`,
    `No. WhatsApp: ${data.telepon}`,
    `Catatan: ${data.catatan || '-'}`
  ].join('%0A'); // newline untuk URL
}

const form = document.getElementById('form-daftar');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      nama: document.getElementById('nama').value.trim(),
      kelas: document.getElementById('kelas').value,
      paket: document.getElementById('paket').value,
      telepon: document.getElementById('telepon').value.trim(),
      catatan: document.getElementById('catatan').value.trim(),
    };
    // Validasi sederhana
    if (!data.nama || !data.kelas || !data.paket || !data.telepon) {
      alert('Mohon lengkapi form terlebih dahulu.');
      return;
    }
    const msg = buildMessage(data);
    const url = `https://wa.me/${ADMIN_WA}?text=${msg}`;
    window.open(url, '_blank');
  });
}

// Tombol chat langsung
const waDirect = document.getElementById('wa-direct');
if (waDirect) {
  waDirect.href = `https://wa.me/${ADMIN_WA}?text=Halo%20Admin,%20saya%20ingin%20tanya%20tentang%20program%20Bimbel%20Genius.`;
}
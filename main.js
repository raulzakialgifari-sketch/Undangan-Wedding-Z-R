const C = window.CONFIG, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const toast = t => { $('#toast').textContent = t; $('#toast').className = 'on'; setTimeout(() => $('#toast').className = '', 2800); };
const copy = (t, ok) => navigator.clipboard?.writeText(t).then(() => toast(ok), () => toast('Gagal menyalin'));

$$('[data-k]').forEach(e => e.textContent = C[e.dataset.k] || '[Belum diisi]');
$$('[data-photo]').forEach(e => { const u = C.foto[e.dataset.photo]; u ? e.style.setProperty('--img', `url("${new URL(u, location.href).href}")`) : e.classList.add('empty'); });
C.galeri.forEach((u, i) => {
  const el = document.createElement(u ? 'img' : 'div');
  if (u) Object.assign(el, { src: u, alt: 'Foto ' + (i + 1), loading: 'lazy' }); else el.textContent = 'Foto ' + (i + 1);
  $('#gallery').append(el);
});
$('#guest').textContent = new URLSearchParams(location.search).get('to') || 'Tamu Undangan';
$('#map').src = 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(C.tempat + ', ' + C.alamat);
$('#mapLink').href = C.maps;

const audio = $('#audio'), mb = $('#music');
if (C.musik) audio.src = C.musik;
const setMusic = on => { mb.textContent = on ? '❚❚ Jeda musik' : '♫ Putar musik'; mb.setAttribute('aria-pressed', on); };
audio.onplay = () => setMusic(true); audio.onpause = () => setMusic(false);
const play = () => C.musik ? audio.play().catch(() => toast('Musik tidak bisa diputar')) : toast('Musik belum dipilih');
mb.onclick = () => audio.paused ? play() : audio.pause();
$('#open').onclick = () => { $('#cover').classList.add('gone'); document.body.classList.remove('locked'); if (C.musik) play(); };

function tick() {
  const s = Math.max(0, Math.floor((new Date(C.mulai) - Date.now()) / 1000));
  $('#count').innerHTML = [['Hari', s / 86400], ['Jam', s / 3600 % 24], ['Menit', s / 60 % 60], ['Detik', s % 60]]
    .map(([l, v]) => `<div><b>${String(Math.floor(v)).padStart(2, '0')}</b><small>${l}</small></div>`).join('');
}
tick(); setInterval(tick, 1000);

$('#rsvp').onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg = `Konfirmasi undangan ${C.pasangan}\nNama: ${f.nama}\nKehadiran: ${f.hadir}\nJumlah: ${f.hadir === 'Tidak hadir' ? 0 : f.jumlah}`;
  C.whatsapp ? window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    : copy(msg, 'Nomor WhatsApp belum diisi. Pesan RSVP disalin.');
};

let wishes = []; try { wishes = JSON.parse(localStorage.getItem('wishes')) || []; } catch {}
const render = () => $('#wishes').replaceChildren(...wishes.map(w => {
  const li = document.createElement('li'), b = document.createElement('b'), p = document.createElement('p');
  b.textContent = w.nama; p.textContent = w.pesan; li.append(b, p); return li;
}));
$('#wish').onsubmit = e => {
  e.preventDefault(); wishes.unshift(Object.fromEntries(new FormData(e.target)));
  try { localStorage.setItem('wishes', JSON.stringify(wishes)); } catch {}
  render(); e.target.reset(); toast('Ucapan disimpan');
};
render();
$('#copy').onclick = () => C.rekening ? copy(C.rekening, 'Nomor rekening disalin') : toast('Nomor rekening belum diisi');

const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add('show')), { threshold: .08 });
$$('.reveal').forEach(e => io.observe(e));
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  for (let i = 0; i < 10; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;animation-delay:${-Math.random() * 14}s;animation-duration:${11 + Math.random() * 8}s`;
    $('#petals').append(p);
  }
  addEventListener('scroll', () => document.documentElement.style.setProperty('--y', scrollY % 1200 + 'px'), { passive: true });
}

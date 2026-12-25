// Isyarat jari, tetikus, roda dan papan kekunci pada kanvas.
const GERAK_TAP = 10; // px
const MASA_TAP = 350; // ms
const JARAK_MIN = 20; // px, elak nisbah cubit melonjak apabila dua jari hampir bertemu
const ZUM_KEKUNCI = 1.2;

const ARAH = {
  ArrowUp: [0, 1], KeyW: [0, 1],
  ArrowDown: [0, -1], KeyS: [0, -1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0],
};
const INTERAKTIF = 'button, a[href], input, select, textarea, summary, [role="button"]';

// `papanKekunciAktif()` memberitahu sama ada kekunci patut mengawal permainan sekarang.
export function createKawalan({ canvas, aksi, keadaan, papanKekunciAktif }) {
  const kawal = new AbortController();
  const jari = new Map(); // pointerId -> {x, y}
  let tap = null; // {id, x, y, masa} selagi isyarat masih mungkin satu tap
  let cubit = null; // {x, y, jarak} titik tengah dan jarak terakhir
  let menarik = false; // satu jari sedang melukis garis, bukan menggeser kamera

  canvas.style.touchAction = 'none';

  const dengar = (sasaran, nama, fn, pilihan) =>
    sasaran.addEventListener(nama, fn, { signal: kawal.signal, ...pilihan });

  function kedudukan(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function ukurCubit() {
    const [a, b] = jari.values();
    return {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
      jarak: Math.max(JARAK_MIN, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }

  function batalTarikan() {
    if (menarik) aksi.tarik('batal');
    menarik = false;
  }

  function turun(e) {
    if ((e.pointerType === 'mouse' && e.button !== 0) || jari.size === 2) return;
    batalTarikan(); // jari kedua bermaksud cubit
    const p = kedudukan(e);
    jari.set(e.pointerId, p);
    canvas.setPointerCapture(e.pointerId);
    tap = jari.size === 1 ? { id: e.pointerId, ...p, masa: e.timeStamp } : null;
    cubit = jari.size === 2 ? ukurCubit() : null;
  }

  function gerak(e) {
    const lama = jari.get(e.pointerId);
    if (!lama) return;
    const p = kedudukan(e);
    if (tap) {
      // `lama` kekal di titik mula, jadi pan pertama merangkumi seluruh jarak jari.
      if (Math.hypot(p.x - tap.x, p.y - tap.y) < GERAK_TAP) return;
      menarik = aksi.tarik('mula', tap.x, tap.y);
      tap = null;
    }
    jari.set(e.pointerId, p);
    if (menarik) {
      aksi.tarik('gerak', p.x, p.y);
      return;
    }
    if (!cubit) {
      aksi.geser(p.x - lama.x, p.y - lama.y, p.x, p.y);
      return;
    }
    const baharu = ukurCubit();
    aksi.geser(baharu.x - cubit.x, baharu.y - cubit.y, baharu.x, baharu.y);
    if (baharu.jarak !== cubit.jarak) aksi.zum(baharu.jarak / cubit.jarak, baharu.x, baharu.y);
    cubit = baharu;
  }

  function lepas(e) {
    if (!jari.delete(e.pointerId)) return;
    if (menarik && e.type === 'pointerup') {
      menarik = false;
      const p = kedudukan(e);
      aksi.tarik('tamat', p.x, p.y);
    }
    batalTarikan();
    cubit = null; // jari yang tinggal menyambung pan dari kedudukannya sekarang
    const calon = tap;
    tap = null;
    if (calon && e.type === 'pointerup' && e.timeStamp - calon.masa < MASA_TAP) aksi.pilih(calon.x, calon.y);
  }

  function roda(e) {
    e.preventDefault();
    const p = kedudukan(e);
    const px = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    // ctrlKey menandakan cubitan pada pad jejak, yang menghantar delta kecil.
    const kadar = e.ctrlKey ? 0.01 : 0.0015;
    aksi.zum(Math.exp(-Math.max(-300, Math.min(300, px)) * kadar), p.x, p.y);
  }

  /** Benar jika kekunci itu sebahagian daripada menaip jawapan. */
  function jawab(e) {
    if (e.key === 'Enter') {
      if (e.target.closest?.(INTERAKTIF)) return false;
      if (!e.repeat) aksi.hantarJawapan();
    } else if (e.key === 'Backspace') aksi.taip('padam');
    else if (/^\d$/.test(e.key)) {
      if (!e.repeat) aksi.taip(e.key);
    } else if (e.key.toLowerCase() === 'r') {
      if (!e.repeat) aksi.taip('akar');
    } else return false;
    return true;
  }

  function kekunci(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !papanKekunciAktif()) return;
    const a = ARAH[e.code];
    const { jenis } = keadaan().misi;
    if (jenis === 'jarak' && jawab(e)) {
      e.preventDefault();
      return;
    }
    if (a) aksi.arah(...a);
    else if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.closest?.(INTERAKTIF)) return;
      if (!e.repeat) {
        if (jenis === 'cari' && !keadaan().pilihan) aksi.imbas();
        else aksi.pergi();
      }
    } else if (e.key === 'Escape') aksi.batal();
    else if (e.key === '+' || e.key === '=') aksi.zum(ZUM_KEKUNCI);
    else if (e.key === '-' || e.key === '_') aksi.zum(1 / ZUM_KEKUNCI);
    else return;
    e.preventDefault();
  }

  dengar(canvas, 'pointerdown', turun);
  dengar(canvas, 'pointermove', gerak);
  dengar(canvas, 'pointerup', lepas);
  dengar(canvas, 'pointercancel', lepas);
  dengar(canvas, 'lostpointercapture', lepas);
  dengar(canvas, 'wheel', roda, { passive: false });
  dengar(canvas, 'contextmenu', (e) => e.preventDefault());
  dengar(window, 'keydown', kekunci);
  // iOS mengabaikan user-scalable=no; ini menghalang zum halaman.
  dengar(document, 'gesturestart', (e) => e.preventDefault(), { passive: false });

  return { musnah: () => kawal.abort() };
}

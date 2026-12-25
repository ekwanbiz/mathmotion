import { createDunia } from './dunia.js';
import { createUI } from './ui.js';
import { createSimpanan } from './simpanan.js';
import { createPermainan } from './permainan.js';
import { createKawalan } from './kawalan.js';
import { createBunyi } from './bunyi.js';
import { HAD } from './logik.js';

const HAD_TUNGGU_FON = 1500;

// Label paksi dilukis pada tekstur, jadi fon mesti siap dahulu. Jika lambat, teruskan dengan fon ganti.
function tungguFon() {
  const fon = ['700 16px "Chakra Petch"', '600 16px "Barlow"'].map((f) => document.fonts.load(f));
  return Promise.race([
    Promise.allSettled(fon),
    new Promise((selesai) => setTimeout(selesai, HAD_TUNGGU_FON)),
  ]);
}

// Dalam mod peribadi, membaca window.localStorage itu sendiri boleh melontar ralat.
function storanPelayar() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function paparTiadaWebGL(root) {
  const kotak = document.createElement('div');
  kotak.setAttribute('role', 'alert');
  kotak.style.cssText =
    'position:fixed;inset:0;display:grid;place-content:center;gap:12px;padding:24px;text-align:center;' +
    'background:#070A1F;color:#EAF0FF;font:500 17px/1.5 Barlow,sans-serif;pointer-events:auto';
  const tajuk = document.createElement('h1');
  tajuk.style.cssText = 'margin:0;font:700 24px/1.2 "Chakra Petch",sans-serif';
  tajuk.textContent = 'Paparan 3D tidak dapat dibuka';
  const teks = document.createElement('p');
  teks.style.cssText = 'margin:0;max-width:34ch';
  teks.textContent = 'Kemas kini pelayar kamu atau hidupkan pecutan perkakasan, kemudian buka semula halaman ini.';
  kotak.append(tajuk, teks);
  root.replaceChildren(kotak);
}

async function mula() {
  const canvas = document.getElementById('dunia');
  const root = document.getElementById('ui');
  await tungguFon();

  let dunia;
  try {
    dunia = createDunia({
      canvas,
      had: HAD,
      ringan: (navigator.deviceMemory ?? 8) <= 3,
      gerakMinimum: matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  } catch (ralat) {
    console.error(ralat);
    paparTiadaWebGL(root);
    return;
  }

  const aksi = {};
  const ui = createUI({ root, aksi });
  const bunyi = createBunyi();

  // Bingkai kamera hanya berubah apabila susun atur HUD berubah, bukan pada setiap langkah.
  // Fasa graf menukar dulang, manakala soalan dan pusingan baharu menukar tinggi kad.
  let susunAtur = '';
  const kemasInset = () => dunia.setInset(ui.inset());
  const uiBerbingkai = {
    ...ui,
    papar(k) {
      ui.papar(k);
      const baharu = [
        k.skrin, k.zonDipilih, k.misi?.id, k.graf?.fasa, k.jarak?.nombor, k.portal?.nombor,
      ].join('|');
      if (baharu === susunAtur) return;
      susunAtur = baharu;
      kemasInset();
    },
  };

  const permainan = createPermainan({
    dunia, ui: uiBerbingkai, simpanan: createSimpanan(storanPelayar()), bunyi,
  });
  Object.assign(aksi, permainan.aksi);

  createKawalan({
    canvas,
    aksi,
    keadaan: permainan.keadaan,
    // UI menahan kekunci apabila panel terbuka, jadi skrin sahaja perlu disemak di sini.
    papanKekunciAktif: () => permainan.keadaan().skrin === 'main',
  });

  for (const nama of ['pointerup', 'touchend', 'click', 'keydown']) {
    window.addEventListener(nama, bunyi.buka, { passive: true });
  }

  new ResizeObserver(() => {
    dunia.setSaiz();
    kemasInset();
  }).observe(canvas);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      permainan.aksi.batal(); // sistem boleh menelan pointerup semasa bertukar app
      dunia.henti();
    } else {
      dunia.mula();
    }
  });

  permainan.aksi.keMenu();
  dunia.mula();
  window.__cw = { dunia, permainan };
}

mula();

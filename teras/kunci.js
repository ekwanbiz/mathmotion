/* Kunci akses TerokaMath: satu nama pengguna + kata laluan untuk semua guru.
   Disemak dalam pelayar (SHA-256), tiada pangkalan data. Untuk tukar kata laluan:
   python3 -c "import hashlib;print(hashlib.sha256(b'terokamath|<nama>|<kata laluan>').hexdigest())"
   dan ganti H di bawah (semua orang perlu log masuk semula).
   Pautan Kuiz Online murid (#/q/...) tidak dikunci. */
(function () {
  var AKTIF = false; // true = kunci dihidupkan (3 Dis: cikgu buka semula, eksperimen sahaja)
  var H = '583b40caf69484745e3dccc7fc3d9519ca521098813a19efbafd628fd02fc8c6', K = 'terokamath-masuk';
  var ok = false;
  try { ok = localStorage.getItem(K) === H; } catch (e) {}
  window.tmLogKeluar = function () { try { localStorage.removeItem(K); } catch (e) {} location.reload(); };
  if (!AKTIF || ok || /^#\/q\//.test(location.hash)) return;
  var dalam = false; try { dalam = window.self !== window.top; } catch (e) { dalam = true; }
  var st = document.createElement('style');
  st.textContent = 'body>*:not(#tmKunci){visibility:hidden!important}html,body{overflow:hidden!important}' +
    '#tmKunci{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#0B1220;font-family:Inter,system-ui,sans-serif;padding:20px;visibility:visible!important}' +
    '#tmKunci form{width:100%;max-width:340px;background:#131C2E;border:1px solid #24324d;border-radius:18px;padding:28px 24px;display:flex;flex-direction:column;gap:12px;color:#E2E8F0}' +
    '#tmKunci img{width:56px;height:56px;margin:0 auto}#tmKunci h1{margin:0 0 4px;text-align:center;font:700 24px "Space Grotesk",Inter,sans-serif;color:#fff}#tmKunci h1 span{color:#38BDF8}' +
    '#tmKunci input{font:16px Inter,system-ui,sans-serif;padding:12px 14px;border-radius:10px;border:1px solid #33435f;background:#0B1220;color:#fff;outline:none}#tmKunci input:focus{border-color:#38BDF8}' +
    '#tmKunci button{font:700 16px Inter,system-ui,sans-serif;padding:12px;border:0;border-radius:10px;background:#38BDF8;color:#0B1220;cursor:pointer}' +
    '#tmKunci p{margin:0;min-height:20px;text-align:center;font-size:14px;color:#F87171}';
  document.documentElement.appendChild(st);
  if (dalam) return; // dalam iframe: halaman induk yang papar borang
  var en = false; try { en = localStorage.getItem('terokamath-lang') === 'en'; } catch (e) {}
  var T = en ? ['Username', 'Password', 'Sign in', 'Incorrect username or password'] : ['Nama pengguna', 'Kata laluan', 'Masuk', 'Nama pengguna atau kata laluan salah'];
  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function pasang() {
    var d = document.createElement('div'); d.id = 'tmKunci';
    d.innerHTML = '<form autocomplete="on"><img src="/icons/logo.svg" alt="" onerror="this.remove()"><h1>Teroka<span>Math</span></h1>' +
      '<input name="username" autocomplete="username" placeholder="' + T[0] + '" aria-label="' + T[0] + '" required>' +
      '<input name="password" type="password" autocomplete="current-password" placeholder="' + T[1] + '" aria-label="' + T[1] + '" required>' +
      '<button type="submit">' + T[2] + '</button><p role="alert"></p></form>';
    document.body.appendChild(d);
    var f = d.querySelector('form'), m = d.querySelector('p');
    f.username.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = 'terokamath|' + f.username.value.trim().toLowerCase() + '|' + f.password.value;
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
        if (hex(b) === H) { try { localStorage.setItem(K, H); } catch (e) {} location.reload(); }
        else { m.textContent = T[3]; f.password.value = ''; f.password.focus(); }
      });
    });
  }
  if (document.body) pasang(); else document.addEventListener('DOMContentLoaded', pasang);
})();

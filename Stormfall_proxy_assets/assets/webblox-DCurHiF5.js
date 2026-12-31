import {
  n as _0x5aea1d, r as _0x1ae0fb
}
from './shadowDom-hCbmuUOz.js';
import './domVeil-DfkTcLjJ.js';
import {
  a as _0x3b7e33, i as _0x1bce8b, n as _0x2bf88d, o as _0x5ed105, r as _0x5efc73, s, t as _0xaed8bb
}
from './robloxSession-FS2EIFGR.js';
import {
  t as _0x26584b
}
from './robloxWebport-BzHBuamF.js';
import './veilEntry-C-cCG-qO.js';
var u = () => _0x1bce8b(), d = _0x2be62d => new URL('../_rbx/' + _0x2be62d, document.baseURI).href, f = _0x337635 => v ? V + '/' + _0x337635: u() ? d(_0x337635): s() + '/_rbx/' + _0x337635, p = null;
function m(_0x4fa84e, _0x256284, _0x26dcb7) {
  let _0x34c90b = document['createElemen' + 't']('iframe');
  return _0x34c90b.className = 'wb-frame', _0x34c90b.title = _0x256284, _0x34c90b.setAttribute('allow', _0x26dcb7), p = _0x34c90b, _0x34c90b.src = f(_0x4fa84e), _0x34c90b;
}
var h = _0x5aea1d(), g = ((() => {
  try {
    return window.parent !== window && window.parent.document['documentElem' + 'ent'].classList.contains('embed-only');
  } catch {
    return!1;
  }
})()), _ = _0x4d8c1d => {
  g && window.parent.parent.postMessage({
    'type': 'achroma-embe' + 'd', 'state': _0x4d8c1d
  }, '*');
}, v = !0;
function y(_0xafb1ab, _0x14a014 = {}) {
  let _0x13d55e = null;
  try {
    _0x13d55e = localStorage.getItem('achroma-vid');
  } catch {}if (!_0x13d55e) return;
  let _0x393684 = JSON.stringify({
    'v': _0x13d55e, 'f': 'rb', 'e': _0xafb1ab, ..._0x14a014
  });
  try {
    if (navigator.sendBeacon('/api/chat/ev', new Blob([_0x393684], {
      'type': 'text/plain'
    }))) return;
  } catch {}fetch('/api/chat/ev', {
    'method': 'POST', 'headers': {
      'content-type': 'text/plain'
    }, 'body': _0x393684, 'keepalive': !0
  })['catch'](() => {});
}
var b = null, x = !1, S = '';
function C(_0x319ddb) {
  return String(_0x319ddb ?? '').replace(/[<>&"']/g, _0x28f04f => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '\x22': '&quot;', '\x27': '&#39;'
  }
  [_0x28f04f]));
}
function w(_0x4e882d, _0x44cb88) {
  const _0x19cf11 = {
    'qPGYU': function(_0x12e0ff, _0x5055d9) {
      return _0x12e0ff(_0x5055d9);
    }
  };
  _0x4e882d !== S && (S = _0x4e882d, _0x19cf11['qPGYU'](F, !0x1), h['innerHTML'] = '<div class="' + 'wb-wrap"><se' + 'ction class=' + '"wb-card">' + _0x44cb88 + ('</section></' + 'div>'));
}
function T() {
  const _0x1b909f = {
    'CTReT': function(_0x18ff44, _0x1b3b13, _0xd383f5, _0x24e6e2) {
      return _0x18ff44(_0x1b3b13, _0xd383f5, _0x24e6e2);
    }, 'fgOyf': function(_0x347ef0) {
      return _0x347ef0();
    }
  };
  if (x = !0x0, clearInterval(b), y('ready'), S = 'ready-jar', F(!0x1), document['querySelecto' + 'r']('.wb-modal')?.['remove'](), v) {
    let _0x4d1a93 = new URLSearchParams(location['search'])['get']('placeId');
    h['replaceChild' + 'ren'](m('_rbx/app/' + (/^\d+$/['test'](_0x4d1a93 || '') ? '#/game/' + _0x4d1a93: ''), 'Roblox', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te;\x20fullscre' + 'en; autoplay' + ';\x20gamepad'));
    return;
  }
  h['replaceChild' + 'ren'](_0x1b909f['CTReT'](m, _0x1b909f['fgOyf'](u) ? 'signin.svg': 'app/', 'Roblox', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te; fullscre' + 'en; autoplay' + '; gamepad'));
}
var E = {
  'login': 'https://www.' + 'roblox.com/l' + 'ogin', 'signup': 'https://www.' + 'roblox.com/'
};
async function D(_0x151240) {
  let _0x24b908 = window['parent'] === window ? null: window['parent']['achromaBindP' + 'roxyFrame'];
  if (!_0x24b908) return;
  S = 'auth', F(!0x1);
  let _0x3b004c = _0x151240 === 'signup';
  h['innerHTML'] = '<div class="' + 'wb-auth\x22>\x0a\x20\x20' + '  <aside cla' + 'ss="wb-auth-' + 'side">\n     ' + '\x20<h1>' + (_0x3b004c ? 'Create a Rob' + 'lox account': 'Sign\x20in\x20to\x20R' + 'oblox') + ('</h1>\n      ' + '<p>') + (_0x3b004c ? 'Make\x20your\x20ac' + 'count\x20on\x20Rob' + 'lox’s\x20page.\x20' + 'You’re signe' + 'd in here as' + '\x20soon\x20as\x20it’' + 's made.': 'Sign\x20in\x20on\x20R' + 'oblox’s page' + '. You’re sig' + 'ned in here ' + 'as soon as R' + 'oblox\x20lets\x20y' + 'ou in.') + ('</p>\x0a\x20\x20\x20\x20\x20\x20<' + 'div class="w' + 'b-auth-actio' + 'ns">\n       ' + '\x20') + (_0x3b004c ? '<button clas' + 's="wb-btn wb' + '-ghost" id="' + 'auth-login\x22\x20' + 'type="button' + '">I have an ' + 'account</but' + 'ton>': '<button clas' + 's="wb-btn wb' + '-ghost\x22\x20id=\x22' + 'auth-signup\x22' + '\x20type=\x22butto' + 'n">Create an' + ' account</bu' + 'tton>') + ('\x0a\x20\x20\x20\x20\x20\x20\x20\x20<bu' + 'tton class="' + 'wb-btn\x20wb-gh' + 'ost wb-auth-' + 'back\x22\x20id=\x22au' + 'th-back\x22\x20typ' + 'e="button">U' + 'se a code in' + 'stead</butto' + 'n>\x0a\x20\x20\x20\x20\x20\x20</d' + 'iv>\n    </as' + 'ide>\x0a\x20\x20\x20\x20<di' + 'v\x20class=\x22wb-' + 'auth-main" i' + 'd="auth-main' + '\x22></div>\x0a\x20\x20<' + '/div>');
  let _0x56788b = document['createElemen' + 't']('iframe');
  _0x56788b['className'] = 'wb-frame', _0x56788b['title'] = _0x151240 === 'signup' ? 'Create a Rob' + 'lox account': 'Sign in to R' + 'oblox', h['querySelecto' + 'r']('#auth-main')['appendChild'](_0x56788b);
  try {
    (await _0x24b908(_0x56788b))['go'](E[_0x151240]);
  } catch {
    S = '', k('Roblox’s own' + '\x20page\x20couldn' + '’t open here' + '. Use the co' + 'de\x20instead.');
  }
}
function O() {
  S !== 'down' && y('down'), w('down', '\x0a\x20\x20\x20\x20<h1>Rob' + 'lox isn\'t av' + 'ailable righ' + 't now</h1>\n ' + '   <p>We cou' + 'ldn\'t reach ' + 'the Roblox s' + 'ervice. It m' + 'ay be restar' + 'ting. This p' + 'age will try' + ' again on it' + 's own.</p>\n ' + '   <button c' + 'lass="wb-btn' + '" id="retry"' + '>Try again</' + 'button>');
}
function k(_0x1b1583) {
  const _0x22a74c = {
    'UdnPE': function(_0x24f884, _0xa52c85) {
      return _0x24f884 + _0xa52c85;
    }, 'vIrPN': function(_0x1d0f8e, _0x294074) {
      return _0x1d0f8e(_0x294074);
    }
  };
  let _0x194f6f = _0x22a74c.UdnPE('signin:', _0x1b1583 || '');
  _0x194f6f !== S && (S.startsWith('signin:') || y('signin'), S = _0x194f6f, h.innerHTML = _0x1b1583 ? '<div class="' + 'wb-note-bar"' + '>' + _0x22a74c.vIrPN(C, _0x1b1583) + '</div>': '', h.appendChild(m(u() ? 'signin.svg': 'signin', 'Sign in', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te')), F(!0), j() || P());
}
var A = 'achroma-robl' + 'ox-notice-v1', j = () => {
  try {
    return localStorage.getItem(A) === '1';
  } catch {
    return!1;
  }
}, M = _0x5cafc3 => '<svg viewBox' + '="0 0 24 24"' + ' fill="none"' + ' stroke="cur' + 'rentColor" s' + 'troke-width=' + '"2" stroke-l' + 'inecap="roun' + 'd" stroke-li' + 'nejoin="roun' + 'd" aria-hidd' + 'en="true">' + _0x5cafc3 + '</svg>', N = {
  'mail': M('<rect width=' + '"20" height=' + '"16" x="2" y' + '="4" rx="2"/' + '><path d="m2' + '2 7-8.97 5.7' + 'a1.94 1.94 0' + ' 0 1-2.06 0L' + '2 7"/>'), 'lock': M('<rect width=' + '"18" height=' + '"11" x="3" y' + '="11" rx="2"' + ' ry="2"/><pa' + 'th d="M7 11V' + '7a5 5 0 0 1 ' + '10 0v4"/>'), 'laptop': M('<path d="M20' + ' 16V7a2 2 0 ' + '0 0-2-2H6a2 ' + '2 0 0 0-2 2v' + '9m16 0H4m16 ' + '0 1.28 2.55a' + '1 1 0 0 1-.9' + ' 1.45H3.62a1' + ' 1 0 0 1-.9-' + '1.45L4 16"/>'), 'users': M('<path d="M16' + ' 21v-2a4 4 0' + ' 0 0-4-4H6a4' + ' 4 0 0 0-4 4' + 'v2"/><circle' + ' cx="9" cy="' + '7" r="4"/><p' + 'ath d="M22 2' + '1v-2a4 4 0 0' + ' 0-3-3.87"/>' + '<path d="M16' + ' 3.13a4 4 0 ' + '0 1 0 7.75"/' + '>'), 'audio': M('<path d="M3 ' + '14h3a2 2 0 0' + ' 1 2 2v3a2 2' + ' 0 0 1-2 2H5' + 'a2 2 0 0 1-2' + '-2v-7a9 9 0 ' + '0 1 18 0v7a2' + ' 2 0 0 1-2 2' + 'h-1a2 2 0 0 ' + '1-2-2v-3a2 2' + ' 0 0 1 2-2h3' + '"/>'), 'help': M('<circle cx="' + '12" cy="12" ' + 'r="10"/><pat' + 'h d="M9.09 9' + 'a3 3 0 0 1 5' + '.83 1c0 2-3 ' + '3-3 3"/><pat' + 'h d="M12 17h' + '.01"/>')
};
function P() {
  const _0x2b9488 = {
    'JkQIg': function(_0x234761, _0x4e77e2) {
      return _0x234761 === _0x4e77e2;
    }, 'kEuPT': function(_0x53e19a) {
      return _0x53e19a();
    }
  };
  if (document['querySelecto' + 'r']('.wb-modal')) return;
  let _0x231cd1 = document['createElemen' + 't']('div');
  _0x231cd1.className = 'wb-modal', _0x231cd1.innerHTML = '\n    <div cl' + 'ass="wb-moda' + 'l-card" role' + '="dialog" ar' + 'ia-modal="tr' + 'ue" aria-lab' + 'elledby="wb-' + 'notice-title' + '">\n      <h2' + ' id="wb-noti' + 'ce-title">Be' + 'fore you sig' + 'n in to Robl' + 'ox</h2>\n    ' + '  <p>Roblox ' + 'on Achroma r' + 'uns right in' + ' your browse' + 'r. A few thi' + 'ngs to know:' + '</p>\n      <' + 'ul class="wb' + '-points">' + (v ? '\n        <li' + '>' + N.laptop + ('<div><strong' + '>Sign in wit' + 'h a code, or' + ' on Roblox</' + 'strong><span' + '>Scan the co' + 'de with a ph' + 'one signed i' + 'n to Roblox ' + '(or enter it' + ' under Setti' + 'ngs › Quick ' + 'Login). You ' + 'can also sig' + 'n in or make' + ' an account ' + 'on Roblox\'s ' + 'own page her' + 'e.</span></d' + 'iv></li>\n   ' + '     <li>') + N.lock + ('<div><strong' + '>Your sign-i' + 'n is kept fo' + 'r this brows' + 'er</strong><' + 'span>Achroma' + '\'s Roblox se' + 'rver holds y' + 'our session ' + 'while you pl' + 'ay. Sign out' + ' from the Ro' + 'blox home to' + ' end it.</sp' + 'an></div></l' + 'i>\n        <' + 'li>') + N.users + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + ' browser aft' + 'er you could' + ' play as you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>'): '\n        <li' + '>' + N.mail + ('<div><strong' + '>Sign in wit' + 'h your email' + '</strong><sp' + 'an>Enter the' + ' email on yo' + 'ur Roblox ac' + 'count and we' + '\'ll send you' + ' a one-time ' + 'code. Passwo' + 'rd sign-in d' + 'oesn\'t work ' + 'here.</span>' + '</div></li>\n' + '        <li>') + N.audio + ('<div><strong' + '>A puzzle ma' + 'y show up fi' + 'rst</strong>' + '<span>We swi' + 'tch it to th' + 'e audio vers' + 'ion when we ' + 'can. If it s' + 'tays a pictu' + 're puzzle, t' + 'ap the headp' + 'hones button' + ', then type ' + 'what you hea' + 'r.</span></d' + 'iv></li>\n   ' + '     <li>') + N.lock + ('<div><strong' + '>Your sign-i' + 'n stays on t' + 'his device</' + 'strong><span' + '>Your Roblox' + ' login is st' + 'ored only in' + ' this browse' + 'r. Achroma\'s' + ' servers nev' + 'er see it or' + ' keep it.</s' + 'pan></div></' + 'li>\n        ' + '<li>') + N.laptop + ('<div><strong' + '>Each browse' + 'r signs in o' + 'n its own</s' + 'trong><span>' + 'On another d' + 'evice, or af' + 'ter clearing' + ' this browse' + 'r\'s data, yo' + 'u\'ll need to' + ' sign in aga' + 'in.</span></' + 'div></li>\n  ' + '      <li>') + N.users + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + ' browser aft' + 'er you could' + ' play as you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>')) + ('\n      <butt' + 'on type="but' + 'ton" class="' + 'wb-btn" id="' + 'wb-notice-ok' + '">Got it</bu' + 'tton>\n    </' + 'div>');
  let _0x5e8d88 = () => {
    try {
      localStorage.setItem(A, '1');
    } catch {}_0x231cd1.classList.add('closing'), setTimeout(() => _0x231cd1.remove(), 140), document['removeEventL' + 'istener']('keydown', _0x3ccd36);
  }, _0x3ccd36 = _0x570b88 => {
    _0x2b9488.JkQIg(_0x570b88.key, 'Escape') && _0x2b9488.kEuPT(_0x5e8d88);
  };
  _0x231cd1['addEventList' + 'ener']('click', _0x3e922e => {
    (_0x3e922e.target === _0x231cd1 || _0x3e922e.target.id === 'wb-notice-ok') && _0x5e8d88();
  }), document['addEventList' + 'ener']('keydown', _0x3ccd36), document.body.appendChild(_0x231cd1), _0x231cd1['querySelecto' + 'r']('#wb-notice-o' + 'k').focus();
}
function F(_0x2350a7) {
  let _0x15bb62 = document['querySelecto' + 'r']('.wb-help');
  if (!_0x2350a7) {
    _0x15bb62?.['remove']();
    return;
  }
  _0x15bb62 || (_0x15bb62 = document['createElemen' + 't']('button'), _0x15bb62.type = 'button', _0x15bb62.className = 'wb-help', _0x15bb62.innerHTML = N.help + 'Sign-in help', _0x15bb62['addEventList' + 'ener']('click', P), document.body.appendChild(_0x15bb62));
}
function I(_0x2351a8) {
  try {
    if (window.parent === window) return;
    window.parent.document.body.classList.toggle('game-running', _0x2351a8), window.parent['dispatchEven' + 't'](new CustomEvent('achroma-game', {
      'detail': _0x2351a8
    }));
  } catch {}
}
window['addEventList' + 'ener']('pagehide', () => I(!1)), window['addEventList' + 'ener']('message', _0x43ae9b => {
  const _0x338fd4 = {
    'FFxcf': function(_0x4a4acf, _0xa895fd) {
      return _0x4a4acf === _0xa895fd;
    }
  };
  let _0x54c98c = v ? V: s(), _0x5e8fb4 = p && _0x43ae9b.source === p['contentWindo' + 'w'];
  if (!_0x54c98c || !_0x5e8fb4 && _0x43ae9b.origin !== _0x54c98c) return;
  let _0x745b3c = _0x43ae9b.data;
  if (v && _0x745b3c?.['type'] === 'webblox:auth' && (_0x745b3c.mode === 'login' || _0x745b3c.mode === 'signup')) {
    z = !1, D(_0x745b3c.mode);
    return;
  }
  if (_0x745b3c?.['type'] === 'webblox:stat' && (_0x745b3c.e === 'play' || _0x745b3c.e === 'exit')) {
    y(_0x745b3c.e, {
      'p': _0x745b3c.p, 'r': _0x745b3c.r, 's': _0x745b3c.s
    }), I(_0x338fd4.FFxcf(_0x745b3c.e, 'play'));
    return;
  }
  if (_0x745b3c?.['type'] === 'webblox:sign' + 'ed-in') {
    if (u()) {
      x = !0, S = 'ready-jar', clearInterval(b);
      return;
    }
    S = '', B();
    return;
  }
  _0x745b3c?.['type'] === 'webblox:sign' + 'ed-out' && (x = !1, S = '', clearInterval(b), b = setInterval(B, 2500), B());
});
var L = !1, R = null, z = !1;
async function B() {
  const _0x163c02 = {
    'CaDtf': function(_0x541b93, _0x1f1b31) {
      return _0x541b93 || _0x1f1b31;
    }
  };
  if (!_0x163c02.CaDtf(x, L)) {
    L = !0;
    try {
      await(v ? H(): U());
    } finally {
      L = !1;
    }
  }
}
var V = ((() => {
  if (!/^(localhost|127\.0\.0\.1)$/['test'](location.hostname)) return location.origin;
  try {
    return new URL('').origin;
  } catch {
    return '';
  }
})());
async function H() {
  const _0xf4dce0 = {
    'akZYC': function(_0x406b35) {
      return _0x406b35();
    }, 'hXdyP': function(_0x236b52, _0x3235c8) {
      return _0x236b52 !== _0x3235c8;
    }, 'liLMs': function(_0x244d88, _0x5b0c98, _0x4e09aa, _0x2c3807) {
      return _0x244d88(_0x5b0c98, _0x4e09aa, _0x2c3807);
    }
  };
  let _0x14ea65 = V;
  if (!_0x14ea65) {
    _0xf4dce0.akZYC(O);
    return;
  }
  let _0xe81e96;
  try {
    _0xe81e96 = await fetch(_0x14ea65 + '/whoami' + (g ? '?embed=1': ''), {
      'cache': 'no-store'
    }).then(_0x8def12 => _0x8def12.json());
  } catch {
    _('failed'), O();
    return;
  }
  if (_('ok'), _0xe81e96.loggedIn) {
    _0xf4dce0.akZYC(T);
    return;
  }
  let _0x59be25 = await _0x3b7e33()['catch'](() => null);
  if (_0x59be25 && _0xf4dce0.hXdyP(_0x59be25, R)) {
    if (await fetch(_0x14ea65 + ('/api/quicklo' + 'gin/import'), {
      'method': 'POST', 'headers': {
        'content-type': 'application/' + 'json'
      }, 'body': JSON.stringify({
        'token': _0x59be25
      })
    }).then(_0xe78ef6 => _0xe78ef6.ok)['catch'](() => !1)) {
      T();
      return;
    }
    R = _0x59be25;
  }
  if (_0xf4dce0.hXdyP(S, 'auth')) {
    if (!z && window.parent !== window && window.parent['achromaBindP' + 'roxyFrame']) {
      D('login');
      return;
    }
    S !== 'signin:' && (S = 'signin:', y('signin'), h.innerHTML = '', h.appendChild(_0xf4dce0.liLMs(m, 'quicklogin', 'Sign in', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te')), F(!0), j() || _0xf4dce0.akZYC(P));
  }
}
async function U() {
  const _0x1be7fd = {
    'vOGMJ': function(_0x1332ed) {
      return _0x1332ed();
    }
  };
  if (!s() && !await _0x5ed105()) {
    _0x1be7fd.vOGMJ(O);
    return;
  }
  let _0x5b4717;
  try {
    _0x5b4717 = await _0x5efc73({
      'type': 'jar:status'
    });
  } catch {
    await _0x5ed105({
      'fresh': !0
    }), O();
    return;
  }
  if (_0x5b4717.ok && _0x5b4717.signedIn) {
    T();
    return;
  }
  let _0x17a6f1 = await _0x3b7e33();
  if (_0x17a6f1 && _0x17a6f1 !== R) {
    if ((await _0x5efc73({
      'type': 'jar:set', 'token': _0x17a6f1
    })['catch'](_0x291b21 => ({
      'ok': !1, 'error': _0x291b21.message
    }))).ok) {
      _0x1be7fd.vOGMJ(T);
      return;
    }
    R = _0x17a6f1;
  }
  k();
}
h['addEventList' + 'ener']('click', _0x52d9c8 => {
  let _0x319424 = _0x52d9c8.target.closest('button');
  if (_0x319424) {
    if (_0x319424.id === 'retry' && (S = '', B()), _0x319424.closest?.('#auth-back') && (z = !0, S = '', B()), _0x319424.closest?.('#auth-signup')) {
      D('signup');
      return;
    }
    if (_0x319424.closest?.('#auth-login')) {
      D('login');
      return;
    }
  }
});
var W = 'achroma-robl' + 'ox-wp-host', G = _0x46ae22 => String(_0x46ae22 || '').split(',').map(_0x1ea6c5 => {
  try {
    return new URL(_0x1ea6c5.trim()).origin;
  } catch {
    return '';
  }
}).filter(Boolean), K = ['https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app', 'https://achr' + 'oma-fwd-z3ls' + 'yp5uwq-nw.a.' + 'run.app', 'https://api.' + 'drfrost.site', 'https://api.' + 'mathsrevisio' + 'n.site', 'https://api.' + 'englishrevis' + 'ion.site', 'https://api.' + 'biologyrevis' + 'ion.site', 'https://api.' + 'kerboodle.sh' + 'op', 'https://api.' + 'classroom.la' + 't', 'https://api.' + 'googleclassr' + 'oom.one'];
function q(_0x5380b0, _0x5bbc21 = 5000) {
  let _0x3c9355 = new AbortController(), _0x1e72c9 = setTimeout(() => _0x3c9355.abort(), _0x5bbc21);
  return fetch(_0x5380b0 + '/_rbx/ping', {
    'cache': 'no-store', 'credentials': 'omit', 'signal': _0x3c9355.signal
  }).then(_0x1d099b => _0x1d099b.status === 204)['catch'](() => !1)['finally'](() => clearTimeout(_0x1e72c9));
}
async function J(_0x323b45) {
  const _0x29a846 = {
    'ScDOS': function(_0x3f644d, _0x5ba518) {
      return _0x3f644d(_0x5ba518);
    }
  };
  return await _0x29a846.ScDOS(q, _0x323b45) && _0x2bf88d(_0x323b45);
}
var Y = _0x2f3fae => new Promise(_0x31392c => {
  const _0x3ddc94 = {
    'yEIsJ': function(_0xdfb021, _0x2667ef) {
      return _0xdfb021(_0x2667ef);
    }
  };
  let _0x335715 = _0x2f3fae.length;
  _0x335715 || _0x31392c('');
  for (let _0x13eb6b of _0x2f3fae) J(_0x13eb6b).then(_0xba2db3 => {
    _0xba2db3 ? _0x3ddc94.yEIsJ(_0x31392c, _0x13eb6b): --_0x335715 === 0 && _0x31392c('');
  });
});
async function X() {
  let _0x3e8875 = null;
  try {
    _0x3e8875 = window['__achromaGat' + 'e'] || window.parent['__achromaGat' + 'e'] || window.top['__achromaGat' + 'e'];
  } catch {}let _0xed206a = await Promise.race([Promise.resolve(_0x3e8875)['catch'](() => null), new Promise(_0x4b870f => setTimeout(_0x4b870f, 10000))]);
  try {
    return new URL(_0xed206a || localStorage.getItem('achroma-port' + 'able-api')).origin;
  } catch {
    return '';
  }
}
async function Z() {
  const _0x504fb8 = {
    'lBzJR': function(_0x29e7a4, _0x66a2b6) {
      return _0x29e7a4(_0x66a2b6);
    }, 'OakYc': function(_0x1d628f, _0x184fbf) {
      return _0x1d628f(_0x184fbf);
    }
  };
  let _0x41f1c = await X();
  if (_0x41f1c && await _0x504fb8.lBzJR(J, _0x41f1c)) return _0x41f1c;
  let _0x5126a6 = '';
  try {
    _0x5126a6 = localStorage.getItem(W) || '';
  } catch {}if (_0x5126a6 && _0x5126a6 !== _0x41f1c && await J(_0x5126a6)) return _0x5126a6;
  let _0xee1700 = [...new Set([...G('https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app,https:' + '//achroma-fw' + 'd-z3lsyp5uwq' + '-nw.a.run.ap' + 'p,https://st' + 'atic.bsfa.in' + 'fo,https://a' + 'pi.oberonqua' + 'rries.com,ht' + 'tps://api.ch' + 'anka.com,htt' + 'ps://api.opo' + 'rtuna.cl,htt' + 'ps://api.non' + 'destructivet' + 'esting.ca,ht' + 'tps://api.fi' + 'zicamedicala' + '.ro,https://' + 'api.centrodi' + 'agnosticogen' + 'etico.com,ht' + 'tps://api.kj' + 'e.us,https:/' + '/api.robot-a' + 'gachado.com,' + 'https://api.' + 'bldpa.com,ht' + 'tps://api.te' + 'chstep2.com,' + 'https://api.' + 'xyloraeducat' + 'ion.org,http' + 's://api.ryan' + 'jlowe.us,htt' + 'ps://api.gz-' + 'associates.c' + 'om,https://a' + 'pi.keybusine' + 'ssconnection' + '.com,https:/' + '/api.alora-o' + 'ne.com,https' + '://api.penet' + 'is.com,https' + '://api.spf50' + 'krem.com,htt' + 'ps://api.tup' + 'lantaforma.c' + 'om,https://a' + 'pi.fotografl' + 'ar.com,https' + '://api.shor.' + 'ch,https://a' + 'pi.tenspot.n' + 'et,https://a' + 'pi.rymconstr' + 'ucciones.cl,' + 'https://api.' + 'bsfa.info,ht' + 'tps://api.ju' + 'rematoz.com,' + 'https://api.' + 'whatastupidi' + 'dea.com,http' + 's://api.alcr' + 'b.ru,https:/' + '/api.shredst' + 'reet.com,htt' + 'ps://api.gar' + 'nier-audebou' + 'rg.org,https' + '://api.fysio' + 'motion.se,ht' + 'tps://api.se' + 'xualidadesro' + 'sario.com.ar' + ',https://api' + '.vaizer.cl'), ...K])].filter(_0x2fedce => _0x2fedce !== location.origin && _0x2fedce !== _0x41f1c), _0xd03e06 = G('https://ach-' + 'api.duckdns.' + 'org,https://' + 'classwork90.' + 'duckdns.org,' + 'https://math' + 'class10.duck' + 'dns.org,http' + 's://notesbox' + '17.duckdns.o' + 'rg,https://s' + 'tudyhall42.d' + 'uckdns.org,h' + 'ttps://maths' + 'tudies.gcore' + 'cdn.com,http' + 's://bikesens' + 'e.org').filter(_0xbe7389 => _0xbe7389 !== location.origin && _0xbe7389 !== _0x41f1c && !_0xee1700.includes(_0xbe7389)), _0xa69bde = await Y(_0xee1700) || await _0x504fb8.OakYc(Y, _0xd03e06);
  if (_0xa69bde) try {
    localStorage.setItem(W, _0xa69bde);
  } catch {}return _0xa69bde;
}
function Q(_0x532c61) {
  const _0x461d2c = {
    'byheZ': function(_0x51fa63) {
      return _0x51fa63();
    }
  };
  return new Promise(_0x425c17 => {
    let _0x3e1713 = document['createElemen' + 't']('iframe');
    _0x3e1713.style.cssText = 'position:abs' + 'olute;width:' + '1px;height:1' + 'px;opacity:0' + ';pointer-eve' + 'nts:none;bor' + 'der:0', _0x3e1713.setAttribute('aria-hidden', 'true'), _0x3e1713.tabIndex = -1, _0x3e1713.allow = 'cross-origin' + '-isolated';
    let _0x4587f5 = _0x3a708b => {
      clearTimeout(_0x680e9a), window['removeEventL' + 'istener']('message', _0x140f8d), _0x3e1713.remove(), _0x425c17(_0x3a708b);
    }, _0x140f8d = _0x3cb2c3 => {
      _0x3cb2c3.source === _0x3e1713['contentWindo' + 'w'] && _0x3cb2c3.data?.['type'] === 'rbx:can-isol' + 'ate' && _0x4587f5(!!_0x3cb2c3.data.iso);
    }, _0x680e9a = setTimeout(() => _0x4587f5(null), 5000);
    window['addEventList' + 'ener']('message', _0x140f8d), _0x3e1713.src = _0x532c61 + ('/webplay/che' + 'ck'), _0x461d2c.byheZ(_0x1ae0fb).appendChild(_0x3e1713);
  });
}
async function ee(_0x4205f4) {
  let _0x183412 = await Q(_0x4205f4);
  if (_0x183412 !== null) return _0x183412;
  let _0x337519 = navigator['userAgentDat' + 'a']?.['brands']?.['find'](_0x2c2e94 => _0x2c2e94.brand === 'Chromium');
  return!!_0x337519 && Number(_0x337519.version) >= 137 && !navigator['userAgentDat' + 'a'].mobile;
}
function te(_0x314f52) {
  const _0x1997d6 = {
    'kGWwe': function(_0x3c50ae, _0x2960b0) {
      return _0x3c50ae !== _0x2960b0;
    }, 'vReJH': function(_0x99118d, _0x43d297) {
      return _0x99118d(_0x43d297);
    }, 'qANud': function(_0x2148c2, _0x5233fe) {
      return _0x2148c2 === _0x5233fe;
    }
  };
  return new Promise(_0x51eab7 => {
    let _0x40cce5 = new URLSearchParams(location.search).get('placeId'), _0x25bbc3 = document['createElemen' + 't']('iframe');
    _0x25bbc3.className = 'wb-frame', _0x25bbc3.title = 'Roblox', _0x25bbc3.setAttribute('allow', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te; fullscre' + 'en; autoplay' + '; gamepad'), _0x25bbc3.style.visibility = 'hidden', _0x25bbc3.src = _0x314f52 + ('/#achroma-em' + 'bed=roblox') + (/^\d{1,20}$/['test'](_0x40cce5 || '') ? ':' + _0x40cce5: '');
    let _0x299a44 = !1, _0x2e26fa = _0x2156bb => {
      _0x299a44 || (_0x299a44 = !0, clearTimeout(_0xd87084), _0x2156bb ? (S = 'embed', document['querySelecto' + 'r']('.wb-wrap')?.['remove'](), _0x25bbc3.style.visibility = ''): (window['removeEventL' + 'istener']('message', _0x30e51b), _0x25bbc3.remove()), _0x51eab7(_0x2156bb));
    }, _0x30e51b = _0x488c8b => {
      if (_0x488c8b.origin !== _0x314f52 || _0x1997d6.kGWwe(_0x488c8b.data?.['type'], 'achroma-embe' + 'd')) return;
      let {
        state: _0x2a93d
      }
      = _0x488c8b.data;
      _0x2a93d === 'ok' ? _0x2e26fa(!0): _0x2a93d === 'failed' ? _0x2e26fa(!1): (_0x2a93d === 'playing' || _0x2a93d === 'stopped') && _0x1997d6.vReJH(I, _0x1997d6.qANud(_0x2a93d, 'playing'));
    }, _0xd87084 = setTimeout(() => _0x2e26fa(!1), 30000);
    window['addEventList' + 'ener']('message', _0x30e51b), h.appendChild(_0x25bbc3);
  });
}
async function $() {
  const _0x2a7956 = {
    'QnATm': function(_0x5ba08b, _0x451ddf) {
      return _0x5ba08b(_0x451ddf);
    }, 'fOZgA': function(_0x51e28b, _0x52cec4) {
      return _0x51e28b(_0x52cec4);
    }, 'kuYWP': function(_0x57acaa, _0x3d8eb3) {
      return _0x57acaa !== _0x3d8eb3;
    }
  };
  w('finding', '<h1>Roblox</' + 'h1><p>Findin' + 'g a Roblox s' + 'erver…</p>');
  let _0x220eb4 = await Z();
  if (_0x220eb4 && await ee(_0x220eb4) && await _0x2a7956.fOZgA(te, _0x220eb4)) return;
  let _0x4fae5e = !_0x220eb4 && await _0xaed8bb(), _0x4baa1f;
  if (_0x220eb4) {
    let _0x2f07f6 = new URLSearchParams(location.search).get('placeId');
    _0x4baa1f = _0x220eb4 + ('/#achroma-ta' + 'b=roblox') + (/^\d{1,20}$/['test'](_0x2f07f6 || '') ? ':' + _0x2f07f6: '');
  } else {
    if (_0x4fae5e) {
      let _0x1f377c = null;
      try {
        _0x1f377c = window['__achromaGat' + 'e'] || _0x2a7956.kuYWP(window.parent, window) && window.parent['__achromaGat' + 'e'] || window.top !== window && window.top['__achromaGat' + 'e'] || null;
      } catch {}_0x1f377c && await Promise.race([Promise.resolve(_0x1f377c)['catch'](() => null), new Promise(_0x1ccd5c => setTimeout(_0x1ccd5c, 6000))]), _0x4baa1f = d('signin.svg');
    } else {
      O(), setTimeout(() => {
        S = '', $();
      }, 15000);
      return;
    }
  }
  w('portable', '\n    <h1>Rob' + 'lox opens in' + ' its own tab' + '</h1>\n    <p' + '>' + (_0x4fae5e ? 'Roblox is bu' + 'ndled with t' + 'his copy. Si' + 'gn in there ' + 'with a code,' + ' then play a' + 's usual.': 'This browser' + ' can\'t show ' + 'Roblox insid' + 'e this page.' + ' Sign in wit' + 'h your usern' + 'ame and pass' + 'word in the ' + 'new tab.') + ('</p>\n    <bu' + 'tton class="' + 'wb-btn" id="' + 'wp-open" typ' + 'e="button">O' + 'pen Roblox</' + 'button>\n    ' + '<p class="wb' + '-note" id="w' + 'p-note" hidd' + 'en>Nothing o' + 'pened? Allow' + ' pop-ups for' + ' this site, ' + 'or <a href="') + C(_0x4baa1f) + ('" target="_b' + 'lank" rel="n' + 'oopener">ope' + 'n it here</a' + '>.</p>')), h['querySelecto' + 'r']('#wp-open')?.['addEventList' + 'ener']('click', () => {
    _0x2a7956.QnATm(y, 'portable-ope' + 'n');
    let _0x55315b = window.open(_0x4baa1f, '_blank');
    if (_0x55315b) try {
      _0x55315b.opener = null;
    } catch {}else h['querySelecto' + 'r']('#wp-note')?.['removeAttrib' + 'ute']('hidden');
  });
}
y('open'), _0x26584b ? $(): _0xaed8bb()['finally'](() => {
  const _0x4e172a = {
    'sTgnG': function(_0x283593) {
      return _0x283593();
    }
  };
  _0x4e172a.sTgnG(B), b = setInterval(B, 2500);
});

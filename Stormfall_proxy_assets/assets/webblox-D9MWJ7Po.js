import {
  n as _0xe9f6e7, r as _0x1ff939
}
from './shadowDom-CsjY8UL9.js';
import './domVeil-DfkTcLjJ.js';
import {
  a as _0x13466d, i as _0x470acf, n as _0x5b4752, o as _0x31f9ee, r as _0x1a1f7a, s, t as _0x243693
}
from './robloxSession-D-dhK7t-.js';
import {
  t as _0x590582
}
from './robloxWebport-BzHBuamF.js';
import './veilEntry-C-cCG-qO.js';
var u = () => _0x470acf(), d = _0x25e8dd => new URL('../_rbx/' + _0x25e8dd, document.baseURI).href, f = _0x4d8e90 => v ? V + '/' + _0x4d8e90: u() ? d(_0x4d8e90): s() + '/_rbx/' + _0x4d8e90, p = null;
function m(_0x28b1d2, _0x18da2e, _0x2be252) {
  let _0x2973ea = document['createElemen' + 't']('iframe');
  return _0x2973ea.className = 'wb-frame', _0x2973ea.title = _0x18da2e, _0x2973ea.setAttribute('allow', _0x2be252), p = _0x2973ea, _0x2973ea.src = f(_0x28b1d2), _0x2973ea;
}
var h = _0xe9f6e7(), g = ((() => {
  const _0x2287b5 = {
    'caUDZ': function(_0x240d36, _0x5bd29e) {
      return _0x240d36 !== _0x5bd29e;
    }
  };
  try {
    return _0x2287b5.caUDZ(window.parent, window) && window.parent.document['documentElem' + 'ent'].classList.contains('embed-only');
  } catch {
    return!1;
  }
})()), _ = _0x1594ea => {
  g && window.parent.parent.postMessage({
    'type': 'achroma-embe' + 'd', 'state': _0x1594ea
  }, '*');
}, v = !0;
function y(_0x7e0d, _0x4a4575 = {}) {
  let _0x4551f5 = null;
  try {
    _0x4551f5 = localStorage.getItem('achroma-vid');
  } catch {}if (!_0x4551f5) return;
  let _0x3af500 = JSON.stringify({
    'v': _0x4551f5, 'f': 'rb', 'e': _0x7e0d, ..._0x4a4575
  });
  try {
    if (navigator.sendBeacon('/api/chat/ev', new Blob([_0x3af500], {
      'type': 'text/plain'
    }))) return;
  } catch {}fetch('/api/chat/ev', {
    'method': 'POST', 'headers': {
      'content-type': 'text/plain'
    }, 'body': _0x3af500, 'keepalive': !0
  })['catch'](() => {});
}
var b = null, x = !1, S = '';
function C(_0x23755e) {
  const _0x1922ef = {
    'TIwFz': function(_0x3f3e9a, _0x5f1df2) {
      return _0x3f3e9a(_0x5f1df2);
    }
  };
  return _0x1922ef.TIwFz(String, _0x23755e ?? '').replace(/[<>&"']/g, _0x465208 => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '\x22': '&quot;', '\x27': '&#39;'
  }
  [_0x465208]));
}
function w(_0xf9de8c, _0x4644dd) {
  _0xf9de8c !== S && (S = _0xf9de8c, F(!0x1), h['innerHTML'] = '<div class="' + 'wb-wrap"><se' + 'ction class=' + '"wb-card">' + _0x4644dd + ('</section></' + 'div>'));
}
function T() {
  const _0x2f842a = {
    'SbdvU': function(_0x1d09c8, _0x3435c2, _0x22c3b0, _0x5cc5d2) {
      return _0x1d09c8(_0x3435c2, _0x22c3b0, _0x5cc5d2);
    }, 'LsRKE': function(_0x528e77) {
      return _0x528e77();
    }
  };
  if (x = !0x0, clearInterval(b), y('ready'), S = 'ready-jar', F(!0x1), document['querySelecto' + 'r']('.wb-modal')?.['remove'](), v) {
    let _0x4dd098 = new URLSearchParams(location['search'])['get']('placeId');
    h['replaceChild' + 'ren'](_0x2f842a['SbdvU'](m, '_rbx/app/' + (/^\d+$/['test'](_0x4dd098 || '') ? '#/game/' + _0x4dd098: ''), 'Roblox', 'cross-origin' + '-isolated;\x20c' + 'lipboard-wri' + 'te;\x20fullscre' + 'en;\x20autoplay' + ';\x20gamepad'));
    return;
  }
  h['replaceChild' + 'ren'](m(_0x2f842a['LsRKE'](u) ? 'signin.svg': 'app/', 'Roblox', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te;\x20fullscre' + 'en;\x20autoplay' + ';\x20gamepad'));
}
var E = {
  'login': 'https://www.' + 'roblox.com/l' + 'ogin', 'signup': 'https://www.' + 'roblox.com/'
};
async function D(_0x42c430) {
  const _0x4dc7ac = {
    'XigTi': function(_0x137577, _0x1a1606) {
      return _0x137577(_0x1a1606);
    }, 'wOfrx': function(_0x28afe7, _0x4f46e7) {
      return _0x28afe7(_0x4f46e7);
    }
  };
  let _0xdeea60 = window['parent'] === window ? null: window['parent']['achromaBindP' + 'roxyFrame'];
  if (!_0xdeea60) return;
  S = 'auth', F(!0x1);
  let _0x4697e1 = _0x42c430 === 'signup';
  h['innerHTML'] = '<div\x20class=\x22' + 'wb-auth">\n  ' + '  <aside cla' + 'ss=\x22wb-auth-' + 'side">\n     ' + ' <h1>' + (_0x4697e1 ? 'Create\x20a\x20Rob' + 'lox account': 'Sign\x20in\x20to\x20R' + 'oblox') + ('</h1>\x0a\x20\x20\x20\x20\x20\x20' + '<p>') + (_0x4697e1 ? 'Make your ac' + 'count\x20on\x20Rob' + 'lox’s page. ' + 'You’re signe' + 'd in here as' + '\x20soon\x20as\x20it’' + 's made.': 'Sign\x20in\x20on\x20R' + 'oblox’s\x20page' + '.\x20You’re\x20sig' + 'ned in here ' + 'as soon as R' + 'oblox lets y' + 'ou in.') + ('</p>\n      <' + 'div\x20class=\x22w' + 'b-auth-actio' + 'ns">\n       ' + '\x20') + (_0x4697e1 ? '<button clas' + 's="wb-btn wb' + '-ghost" id="' + 'auth-login" ' + 'type=\x22button' + '\x22>I\x20have\x20an\x20' + 'account</but' + 'ton>': '<button\x20clas' + 's=\x22wb-btn\x20wb' + '-ghost" id="' + 'auth-signup"' + ' type="butto' + 'n\x22>Create\x20an' + ' account</bu' + 'tton>') + ('\n        <bu' + 'tton class="' + 'wb-btn\x20wb-gh' + 'ost wb-auth-' + 'back" id="au' + 'th-back" typ' + 'e="button">U' + 'se a code in' + 'stead</butto' + 'n>\x0a\x20\x20\x20\x20\x20\x20</d' + 'iv>\n    </as' + 'ide>\n    <di' + 'v\x20class=\x22wb-' + 'auth-main" i' + 'd=\x22auth-main' + '"></div>\n  <' + '/div>');
  let _0x5d8be3 = document['createElemen' + 't']('iframe');
  _0x5d8be3['className'] = 'wb-frame', _0x5d8be3['title'] = _0x42c430 === 'signup' ? 'Create a Rob' + 'lox account': 'Sign in to R' + 'oblox', h['querySelecto' + 'r']('#auth-main')['appendChild'](_0x5d8be3);
  try {
    (await _0x4dc7ac['XigTi'](_0xdeea60, _0x5d8be3))['go'](E[_0x42c430]);
  } catch {
    S = '', _0x4dc7ac['wOfrx'](k, 'Roblox’s\x20own' + '\x20page\x20couldn' + '’t open here' + '. Use the co' + 'de\x20instead.');
  }
}
function O() {
  const _0x5459e7 = {
    'pAGLx': function(_0x147bca, _0x2b9cbf) {
      return _0x147bca(_0x2b9cbf);
    }, 'YwgED': function(_0x3e9314, _0x59c26b, _0x23495a) {
      return _0x3e9314(_0x59c26b, _0x23495a);
    }
  };
  S !== 'down' && _0x5459e7['pAGLx'](y, 'down'), _0x5459e7['YwgED'](w, 'down', '\n    <h1>Rob' + 'lox isn\'t av' + 'ailable righ' + 't now</h1>\n ' + '   <p>We cou' + 'ldn\'t reach ' + 'the Roblox s' + 'ervice. It m' + 'ay be restar' + 'ting. This p' + 'age will try' + ' again on it' + 's own.</p>\n ' + '   <button c' + 'lass="wb-btn' + '" id="retry"' + '>Try again</' + 'button>');
}
function k(_0x4c8ab8) {
  const _0x5c2124 = {
    'AnBwU': function(_0x4cddef) {
      return _0x4cddef();
    }, 'WncFL': function(_0x9426bb, _0x279d9a) {
      return _0x9426bb(_0x279d9a);
    }, 'cyiSk': function(_0x17d895) {
      return _0x17d895();
    }
  };
  let _0x4a7f71 = 'signin:' + (_0x4c8ab8 || '');
  _0x4a7f71 !== S && (S.startsWith('signin:') || y('signin'), S = _0x4a7f71, h.innerHTML = _0x4c8ab8 ? '<div class="' + 'wb-note-bar"' + '>' + C(_0x4c8ab8) + '</div>': '', h.appendChild(m(_0x5c2124.AnBwU(u) ? 'signin.svg': 'signin', 'Sign in', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te')), _0x5c2124.WncFL(F, !0), _0x5c2124.cyiSk(j) || P());
}
var A = 'achroma-robl' + 'ox-notice-v1', j = () => {
  try {
    return localStorage.getItem(A) === '1';
  } catch {
    return!1;
  }
}, M = _0x10d9f3 => '<svg viewBox' + '="0 0 24 24"' + ' fill="none"' + ' stroke="cur' + 'rentColor" s' + 'troke-width=' + '"2" stroke-l' + 'inecap="roun' + 'd" stroke-li' + 'nejoin="roun' + 'd" aria-hidd' + 'en="true">' + _0x10d9f3 + '</svg>', N = {
  'mail': M('<rect width=' + '"20" height=' + '"16" x="2" y' + '="4" rx="2"/' + '><path d="m2' + '2 7-8.97 5.7' + 'a1.94 1.94 0' + ' 0 1-2.06 0L' + '2 7"/>'), 'lock': M('<rect width=' + '"18" height=' + '"11" x="3" y' + '="11" rx="2"' + ' ry="2"/><pa' + 'th d="M7 11V' + '7a5 5 0 0 1 ' + '10 0v4"/>'), 'laptop': M('<path d="M20' + ' 16V7a2 2 0 ' + '0 0-2-2H6a2 ' + '2 0 0 0-2 2v' + '9m16 0H4m16 ' + '0 1.28 2.55a' + '1 1 0 0 1-.9' + ' 1.45H3.62a1' + ' 1 0 0 1-.9-' + '1.45L4 16"/>'), 'users': M('<path d="M16' + ' 21v-2a4 4 0' + ' 0 0-4-4H6a4' + ' 4 0 0 0-4 4' + 'v2"/><circle' + ' cx="9" cy="' + '7" r="4"/><p' + 'ath d="M22 2' + '1v-2a4 4 0 0' + ' 0-3-3.87"/>' + '<path d="M16' + ' 3.13a4 4 0 ' + '0 1 0 7.75"/' + '>'), 'audio': M('<path d="M3 ' + '14h3a2 2 0 0' + ' 1 2 2v3a2 2' + ' 0 0 1-2 2H5' + 'a2 2 0 0 1-2' + '-2v-7a9 9 0 ' + '0 1 18 0v7a2' + ' 2 0 0 1-2 2' + 'h-1a2 2 0 0 ' + '1-2-2v-3a2 2' + ' 0 0 1 2-2h3' + '"/>'), 'help': M('<circle cx="' + '12" cy="12" ' + 'r="10"/><pat' + 'h d="M9.09 9' + 'a3 3 0 0 1 5' + '.83 1c0 2-3 ' + '3-3 3"/><pat' + 'h d="M12 17h' + '.01"/>')
};
function P() {
  const _0x1bd065 = {
    'yLeYJ': function(_0x29cea5, _0x2e1c7c, _0x5069cc) {
      return _0x29cea5(_0x2e1c7c, _0x5069cc);
    }, 'VYLIU': function(_0x49371d, _0x2e62ab) {
      return _0x49371d === _0x2e62ab;
    }
  };
  if (document['querySelecto' + 'r']('.wb-modal')) return;
  let _0x392830 = document['createElemen' + 't']('div');
  _0x392830.className = 'wb-modal', _0x392830.innerHTML = '\n    <div cl' + 'ass="wb-moda' + 'l-card" role' + '="dialog" ar' + 'ia-modal="tr' + 'ue" aria-lab' + 'elledby="wb-' + 'notice-title' + '">\n      <h2' + ' id="wb-noti' + 'ce-title">Be' + 'fore you sig' + 'n in to Robl' + 'ox</h2>\n    ' + '  <p>Roblox ' + 'on Achroma r' + 'uns right in' + ' your browse' + 'r. A few thi' + 'ngs to know:' + '</p>\n      <' + 'ul class="wb' + '-points">' + (v ? '\n        <li' + '>' + N.laptop + ('<div><strong' + '>Sign in wit' + 'h a code, or' + ' on Roblox</' + 'strong><span' + '>Scan the co' + 'de with a ph' + 'one signed i' + 'n to Roblox ' + '(or enter it' + ' under Setti' + 'ngs › Quick ' + 'Login). You ' + 'can also sig' + 'n in or make' + ' an account ' + 'on Roblox\'s ' + 'own page her' + 'e.</span></d' + 'iv></li>\n   ' + '     <li>') + N.lock + ('<div><strong' + '>Your sign-i' + 'n is kept fo' + 'r this brows' + 'er</strong><' + 'span>Achroma' + '\'s Roblox se' + 'rver holds y' + 'our session ' + 'while you pl' + 'ay. Sign out' + ' from the Ro' + 'blox home to' + ' end it.</sp' + 'an></div></l' + 'i>\n        <' + 'li>') + N.users + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + ' browser aft' + 'er you could' + ' play as you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>'): '\n        <li' + '>' + N.mail + ('<div><strong' + '>Sign in wit' + 'h your email' + '</strong><sp' + 'an>Enter the' + ' email on yo' + 'ur Roblox ac' + 'count and we' + '\'ll send you' + ' a one-time ' + 'code. Passwo' + 'rd sign-in d' + 'oesn\'t work ' + 'here.</span>' + '</div></li>\n' + '        <li>') + N.audio + ('<div><strong' + '>A puzzle ma' + 'y show up fi' + 'rst</strong>' + '<span>We swi' + 'tch it to th' + 'e audio vers' + 'ion when we ' + 'can. If it s' + 'tays a pictu' + 're puzzle, t' + 'ap the headp' + 'hones button' + ', then type ' + 'what you hea' + 'r.</span></d' + 'iv></li>\n   ' + '     <li>') + N.lock + ('<div><strong' + '>Your sign-i' + 'n stays on t' + 'his device</' + 'strong><span' + '>Your Roblox' + ' login is st' + 'ored only in' + ' this browse' + 'r. Achroma\'s' + ' servers nev' + 'er see it or' + ' keep it.</s' + 'pan></div></' + 'li>\n        ' + '<li>') + N.laptop + ('<div><strong' + '>Each browse' + 'r signs in o' + 'n its own</s' + 'trong><span>' + 'On another d' + 'evice, or af' + 'ter clearing' + ' this browse' + 'r\'s data, yo' + 'u\'ll need to' + ' sign in aga' + 'in.</span></' + 'div></li>\n  ' + '      <li>') + N.users + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + ' browser aft' + 'er you could' + ' play as you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>')) + ('\n      <butt' + 'on type="but' + 'ton" class="' + 'wb-btn" id="' + 'wb-notice-ok' + '">Got it</bu' + 'tton>\n    </' + 'div>');
  let _0x46bc20 = () => {
    try {
      localStorage.setItem(A, '1');
    } catch {}_0x392830.classList.add('closing'), _0x1bd065.yLeYJ(setTimeout, () => _0x392830.remove(), 140), document['removeEventL' + 'istener']('keydown', _0x3960d6);
  }, _0x3960d6 = _0x4f1aa7 => {
    _0x1bd065.VYLIU(_0x4f1aa7.key, 'Escape') && _0x46bc20();
  };
  _0x392830['addEventList' + 'ener']('click', _0x5c6fb2 => {
    (_0x5c6fb2.target === _0x392830 || _0x5c6fb2.target.id === 'wb-notice-ok') && _0x46bc20();
  }), document['addEventList' + 'ener']('keydown', _0x3960d6), document.body.appendChild(_0x392830), _0x392830['querySelecto' + 'r']('#wb-notice-o' + 'k').focus();
}
function F(_0x5d8272) {
  let _0xa608f1 = document['querySelecto' + 'r']('.wb-help');
  if (!_0x5d8272) {
    _0xa608f1?.['remove']();
    return;
  }
  _0xa608f1 || (_0xa608f1 = document['createElemen' + 't']('button'), _0xa608f1.type = 'button', _0xa608f1.className = 'wb-help', _0xa608f1.innerHTML = N.help + 'Sign-in help', _0xa608f1['addEventList' + 'ener']('click', P), document.body.appendChild(_0xa608f1));
}
function I(_0x451fec) {
  try {
    if (window.parent === window) return;
    window.parent.document.body.classList.toggle('game-running', _0x451fec), window.parent['dispatchEven' + 't'](new CustomEvent('achroma-game', {
      'detail': _0x451fec
    }));
  } catch {}
}
window['addEventList' + 'ener']('pagehide', () => I(!1)), window['addEventList' + 'ener']('message', _0x2217eb => {
  const _0x82f542 = {
    'fIMmZ': function(_0x2bdeed, _0x4c9386) {
      return _0x2bdeed === _0x4c9386;
    }, 'ZatPO': function(_0x2d00c8, _0x44a78e, _0x4ad998) {
      return _0x2d00c8(_0x44a78e, _0x4ad998);
    }, 'XAQwm': function(_0x2ba53b) {
      return _0x2ba53b();
    }, 'LdFFb': function(_0x2762ea, _0x4f33d4) {
      return _0x2762ea(_0x4f33d4);
    }, 'vwGJJ': function(_0x50e3f8, _0xe9fad7, _0x2deae8) {
      return _0x50e3f8(_0xe9fad7, _0x2deae8);
    }
  };
  let _0xb725b = v ? V: s(), _0x1ecd35 = p && _0x2217eb.source === p['contentWindo' + 'w'];
  if (!_0xb725b || !_0x1ecd35 && _0x2217eb.origin !== _0xb725b) return;
  let _0x3269a2 = _0x2217eb.data;
  if (v && _0x3269a2?.['type'] === 'webblox:auth' && (_0x3269a2.mode === 'login' || _0x82f542.fIMmZ(_0x3269a2.mode, 'signup'))) {
    z = !1, D(_0x3269a2.mode);
    return;
  }
  if (_0x3269a2?.['type'] === 'webblox:stat' && (_0x3269a2.e === 'play' || _0x82f542.fIMmZ(_0x3269a2.e, 'exit'))) {
    _0x82f542.ZatPO(y, _0x3269a2.e, {
      'p': _0x3269a2.p, 'r': _0x3269a2.r, 's': _0x3269a2.s
    }), I(_0x3269a2.e === 'play');
    return;
  }
  if (_0x3269a2?.['type'] === 'webblox:sign' + 'ed-in') {
    if (_0x82f542.XAQwm(u)) {
      x = !0, S = 'ready-jar', clearInterval(b);
      return;
    }
    S = '', B();
    return;
  }
  _0x3269a2?.['type'] === 'webblox:sign' + 'ed-out' && (x = !1, S = '', _0x82f542.LdFFb(clearInterval, b), b = _0x82f542.vwGJJ(setInterval, B, 2500), B());
});
var L = !1, R = null, z = !1;
async function B() {
  const _0x153dde = {
    'cQCXw': function(_0x4e51d0, _0x25927a) {
      return _0x4e51d0 || _0x25927a;
    }
  };
  if (!_0x153dde.cQCXw(x, L)) {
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
  const _0x3a9af7 = {
    'TxmaL': function(_0x3e0b4e, _0x4d0860) {
      return _0x3e0b4e(_0x4d0860);
    }, 'WriJs': function(_0x587db9, _0x5aff37) {
      return _0x587db9 !== _0x5aff37;
    }, 'fCsaL': function(_0xff6956) {
      return _0xff6956();
    }
  };
  let _0x486490 = V;
  if (!_0x486490) {
    O();
    return;
  }
  let _0x4f113b;
  try {
    _0x4f113b = await fetch(_0x486490 + '/whoami' + (g ? '?embed=1': ''), {
      'cache': 'no-store'
    }).then(_0x206020 => _0x206020.json());
  } catch {
    _('failed'), O();
    return;
  }
  if (_0x3a9af7.TxmaL(_, 'ok'), _0x4f113b.loggedIn) {
    T();
    return;
  }
  let _0x5951da = await _0x13466d()['catch'](() => null);
  if (_0x5951da && _0x5951da !== R) {
    if (await fetch(_0x486490 + ('/api/quicklo' + 'gin/import'), {
      'method': 'POST', 'headers': {
        'content-type': 'application/' + 'json'
      }, 'body': JSON.stringify({
        'token': _0x5951da
      })
    }).then(_0xfb2c03 => _0xfb2c03.ok)['catch'](() => !1)) {
      T();
      return;
    }
    R = _0x5951da;
  }
  if (S !== 'auth') {
    if (!z && _0x3a9af7.WriJs(window.parent, window) && window.parent['achromaBindP' + 'roxyFrame']) {
      D('login');
      return;
    }
    S !== 'signin:' && (S = 'signin:', y('signin'), h.innerHTML = '', h.appendChild(m('quicklogin', 'Sign in', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te')), F(!0), _0x3a9af7.fCsaL(j) || _0x3a9af7.fCsaL(P));
  }
}
async function U() {
  const _0x42670c = {
    'DdyGa': function(_0x3d062c) {
      return _0x3d062c();
    }, 'GbMpe': function(_0x572338) {
      return _0x572338();
    }, 'CIvII': function(_0x51aae2, _0x17b06f) {
      return _0x51aae2 !== _0x17b06f;
    }
  };
  if (!_0x42670c.DdyGa(s) && !await _0x31f9ee()) {
    O();
    return;
  }
  let _0x5150f9;
  try {
    _0x5150f9 = await _0x1a1f7a({
      'type': 'jar:status'
    });
  } catch {
    await _0x31f9ee({
      'fresh': !0
    }), O();
    return;
  }
  if (_0x5150f9.ok && _0x5150f9.signedIn) {
    _0x42670c.GbMpe(T);
    return;
  }
  let _0x42529b = await _0x42670c.DdyGa(_0x13466d);
  if (_0x42529b && _0x42670c.CIvII(_0x42529b, R)) {
    if ((await _0x1a1f7a({
      'type': 'jar:set', 'token': _0x42529b
    })['catch'](_0x3e363a => ({
      'ok': !1, 'error': _0x3e363a.message
    }))).ok) {
      T();
      return;
    }
    R = _0x42529b;
  }
  k();
}
h['addEventList' + 'ener']('click', _0x23ce75 => {
  const _0x1ca3c9 = {
    'bkRTZ': function(_0x45189f) {
      return _0x45189f();
    }, 'TribD': function(_0x2bc4b3, _0x4585d8) {
      return _0x2bc4b3(_0x4585d8);
    }
  };
  let _0x37f13b = _0x23ce75.target.closest('button');
  if (_0x37f13b) {
    if (_0x37f13b.id === 'retry' && (S = '', B()), _0x37f13b.closest?.('#auth-back') && (z = !0, S = '', _0x1ca3c9.bkRTZ(B)), _0x37f13b.closest?.('#auth-signup')) {
      _0x1ca3c9.TribD(D, 'signup');
      return;
    }
    if (_0x37f13b.closest?.('#auth-login')) {
      D('login');
      return;
    }
  }
});
var W = 'achroma-robl' + 'ox-wp-host', G = _0x3d2ecc => String(_0x3d2ecc || '').split(',').map(_0x1e1d02 => {
  try {
    return new URL(_0x1e1d02.trim()).origin;
  } catch {
    return '';
  }
}).filter(Boolean), K = ['https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app', 'https://achr' + 'oma-fwd-z3ls' + 'yp5uwq-nw.a.' + 'run.app', 'https://api.' + 'drfrost.site', 'https://api.' + 'mathsrevisio' + 'n.site', 'https://api.' + 'englishrevis' + 'ion.site', 'https://api.' + 'biologyrevis' + 'ion.site', 'https://api.' + 'kerboodle.sh' + 'op', 'https://api.' + 'classroom.la' + 't', 'https://api.' + 'googleclassr' + 'oom.one'];
function q(_0x6ebeb, _0x3849fe = 5000) {
  const _0x15f3fa = {
    'ontHD': function(_0x143d67, _0x145c56, _0x1445c0) {
      return _0x143d67(_0x145c56, _0x1445c0);
    }
  };
  let _0x36c516 = new AbortController(), _0x1faece = setTimeout(() => _0x36c516.abort(), _0x3849fe);
  return _0x15f3fa.ontHD(fetch, _0x6ebeb + '/_rbx/ping', {
    'cache': 'no-store', 'credentials': 'omit', 'signal': _0x36c516.signal
  }).then(_0x5bfcda => _0x5bfcda.status === 204)['catch'](() => !1)['finally'](() => clearTimeout(_0x1faece));
}
async function J(_0x43bec9) {
  return await q(_0x43bec9) && _0x5b4752(_0x43bec9);
}
var Y = _0x35889c => new Promise(_0x31e337 => {
  const _0x520922 = {
    'kwlBs': function(_0x2faa41, _0x162fe9) {
      return _0x2faa41(_0x162fe9);
    }, 'OrTZe': function(_0x40c9a6, _0x4dfc1b) {
      return _0x40c9a6(_0x4dfc1b);
    }, 'vBXpQ': function(_0x302b76, _0x2bfbe9) {
      return _0x302b76(_0x2bfbe9);
    }
  };
  let _0x2117b7 = _0x35889c.length;
  _0x2117b7 || _0x520922.kwlBs(_0x31e337, '');
  for (let _0x324f6b of _0x35889c) _0x520922.vBXpQ(J, _0x324f6b).then(_0x30c43b => {
    _0x30c43b ? _0x520922.kwlBs(_0x31e337, _0x324f6b): --_0x2117b7 === 0 && _0x520922.OrTZe(_0x31e337, '');
  });
});
async function X() {
  let _0x5b907b = null;
  try {
    _0x5b907b = window['__achromaGat' + 'e'] || window.parent['__achromaGat' + 'e'] || window.top['__achromaGat' + 'e'];
  } catch {}let _0x35e647 = await Promise.race([Promise.resolve(_0x5b907b)['catch'](() => null), new Promise(_0x509013 => setTimeout(_0x509013, 10000))]);
  try {
    return new URL(_0x35e647 || localStorage.getItem('achroma-port' + 'able-api')).origin;
  } catch {
    return '';
  }
}
async function Z() {
  const _0x19e93e = {
    'YMKxY': function(_0x5134d9, _0x3962fb) {
      return _0x5134d9(_0x3962fb);
    }
  };
  let _0x509f9a = await X();
  if (_0x509f9a && await J(_0x509f9a)) return _0x509f9a;
  let _0x251e95 = '';
  try {
    _0x251e95 = localStorage.getItem(W) || '';
  } catch {}if (_0x251e95 && _0x251e95 !== _0x509f9a && await J(_0x251e95)) return _0x251e95;
  let _0x4ee505 = [...new Set([..._0x19e93e.YMKxY(G, 'https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app,https:' + '//achroma-fw' + 'd-z3lsyp5uwq' + '-nw.a.run.ap' + 'p,https://st' + 'atic.bsfa.in' + 'fo,https://a' + 'pi.oberonqua' + 'rries.com,ht' + 'tps://api.ch' + 'anka.com,htt' + 'ps://api.opo' + 'rtuna.cl,htt' + 'ps://api.non' + 'destructivet' + 'esting.ca,ht' + 'tps://api.fi' + 'zicamedicala' + '.ro,https://' + 'api.centrodi' + 'agnosticogen' + 'etico.com,ht' + 'tps://api.kj' + 'e.us,https:/' + '/api.robot-a' + 'gachado.com,' + 'https://api.' + 'bldpa.com,ht' + 'tps://api.te' + 'chstep2.com,' + 'https://api.' + 'xyloraeducat' + 'ion.org,http' + 's://api.ryan' + 'jlowe.us,htt' + 'ps://api.gz-' + 'associates.c' + 'om,https://a' + 'pi.keybusine' + 'ssconnection' + '.com,https:/' + '/api.alora-o' + 'ne.com,https' + '://api.penet' + 'is.com,https' + '://api.spf50' + 'krem.com,htt' + 'ps://api.tup' + 'lantaforma.c' + 'om,https://a' + 'pi.fotografl' + 'ar.com,https' + '://api.shor.' + 'ch,https://a' + 'pi.tenspot.n' + 'et,https://a' + 'pi.rymconstr' + 'ucciones.cl,' + 'https://api.' + 'bsfa.info,ht' + 'tps://api.ju' + 'rematoz.com,' + 'https://api.' + 'whatastupidi' + 'dea.com,http' + 's://api.alcr' + 'b.ru,https:/' + '/api.shredst' + 'reet.com,htt' + 'ps://api.gar' + 'nier-audebou' + 'rg.org,https' + '://api.fysio' + 'motion.se,ht' + 'tps://api.se' + 'xualidadesro' + 'sario.com.ar' + ',https://api' + '.vaizer.cl'), ...K])].filter(_0x11fc49 => _0x11fc49 !== location.origin && _0x11fc49 !== _0x509f9a), _0x3d0159 = G('https://ach-' + 'api.duckdns.' + 'org,https://' + 'classwork90.' + 'duckdns.org,' + 'https://math' + 'class10.duck' + 'dns.org,http' + 's://notesbox' + '17.duckdns.o' + 'rg,https://s' + 'tudyhall42.d' + 'uckdns.org,h' + 'ttps://maths' + 'tudies.gcore' + 'cdn.com,http' + 's://bikesens' + 'e.org').filter(_0x438c04 => _0x438c04 !== location.origin && _0x438c04 !== _0x509f9a && !_0x4ee505.includes(_0x438c04)), _0x2150e1 = await Y(_0x4ee505) || await Y(_0x3d0159);
  if (_0x2150e1) try {
    localStorage.setItem(W, _0x2150e1);
  } catch {}return _0x2150e1;
}
function Q(_0x8a21f7) {
  const _0x53c476 = {
    'RkfRA': function(_0x526bed, _0x4d386a) {
      return _0x526bed(_0x4d386a);
    }, 'cAZPU': function(_0x4cf46c, _0x11ac7e, _0xfb70e0) {
      return _0x4cf46c(_0x11ac7e, _0xfb70e0);
    }
  };
  return new Promise(_0x323e47 => {
    let _0xdf0f2a = document['createElemen' + 't']('iframe');
    _0xdf0f2a.style.cssText = 'position:abs' + 'olute;width:' + '1px;height:1' + 'px;opacity:0' + ';pointer-eve' + 'nts:none;bor' + 'der:0', _0xdf0f2a.setAttribute('aria-hidden', 'true'), _0xdf0f2a.tabIndex = -1, _0xdf0f2a.allow = 'cross-origin' + '-isolated';
    let _0x24a957 = _0x1d6d42 => {
      clearTimeout(_0x1da934), window['removeEventL' + 'istener']('message', _0x27737c), _0xdf0f2a.remove(), _0x53c476.RkfRA(_0x323e47, _0x1d6d42);
    }, _0x27737c = _0x195637 => {
      _0x195637.source === _0xdf0f2a['contentWindo' + 'w'] && _0x195637.data?.['type'] === 'rbx:can-isol' + 'ate' && _0x24a957(!!_0x195637.data.iso);
    }, _0x1da934 = _0x53c476.cAZPU(setTimeout, () => _0x24a957(null), 5000);
    window['addEventList' + 'ener']('message', _0x27737c), _0xdf0f2a.src = _0x8a21f7 + ('/webplay/che' + 'ck'), _0x1ff939().appendChild(_0xdf0f2a);
  });
}
async function ee(_0x5d472c) {
  const _0x2fcad1 = {
    'vxdih': function(_0x5c13bb, _0x5f2080) {
      return _0x5c13bb(_0x5f2080);
    }
  };
  let _0x103820 = await Q(_0x5d472c);
  if (_0x103820 !== null) return _0x103820;
  let _0x4b91b5 = navigator['userAgentDat' + 'a']?.['brands']?.['find'](_0x251887 => _0x251887.brand === 'Chromium');
  return!!_0x4b91b5 && _0x2fcad1.vxdih(Number, _0x4b91b5.version) >= 137 && !navigator['userAgentDat' + 'a'].mobile;
}
function te(_0x4299f8) {
  const _0x2b4258 = {
    'WXJso': function(_0x214ee7, _0x11c0e7) {
      return _0x214ee7 !== _0x11c0e7;
    }, 'osNbV': function(_0x1aac71, _0x48069c) {
      return _0x1aac71 === _0x48069c;
    }
  };
  return new Promise(_0x1ceb82 => {
    let _0x378a8f = new URLSearchParams(location.search).get('placeId'), _0x2750b6 = document['createElemen' + 't']('iframe');
    _0x2750b6.className = 'wb-frame', _0x2750b6.title = 'Roblox', _0x2750b6.setAttribute('allow', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te; fullscre' + 'en; autoplay' + '; gamepad'), _0x2750b6.style.visibility = 'hidden', _0x2750b6.src = _0x4299f8 + ('/#achroma-em' + 'bed=roblox') + (/^\d{1,20}$/['test'](_0x378a8f || '') ? ':' + _0x378a8f: '');
    let _0x483c9b = !1, _0x5311df = _0x44f77b => {
      _0x483c9b || (_0x483c9b = !0, clearTimeout(_0x311c5c), _0x44f77b ? (S = 'embed', document['querySelecto' + 'r']('.wb-wrap')?.['remove'](), _0x2750b6.style.visibility = ''): (window['removeEventL' + 'istener']('message', _0x46d429), _0x2750b6.remove()), _0x1ceb82(_0x44f77b));
    }, _0x46d429 = _0x57eca0 => {
      if (_0x57eca0.origin !== _0x4299f8 || _0x2b4258.WXJso(_0x57eca0.data?.['type'], 'achroma-embe' + 'd')) return;
      let {
        state: _0x4e80b1
      }
      = _0x57eca0.data;
      _0x4e80b1 === 'ok' ? _0x5311df(!0): _0x4e80b1 === 'failed' ? _0x5311df(!1): (_0x2b4258.osNbV(_0x4e80b1, 'playing') || _0x4e80b1 === 'stopped') && I(_0x4e80b1 === 'playing');
    }, _0x311c5c = setTimeout(() => _0x5311df(!1), 30000);
    window['addEventList' + 'ener']('message', _0x46d429), h.appendChild(_0x2750b6);
  });
}
async function $() {
  const _0x107149 = {
    'VggoX': function(_0x3b0008, _0x4c76c7) {
      return _0x3b0008(_0x4c76c7);
    }, 'QBnPv': function(_0x4f805e, _0x24a6c0) {
      return _0x4f805e !== _0x24a6c0;
    }, 'mSBsm': function(_0x376dfd, _0x1c5b72, _0x299b16) {
      return _0x376dfd(_0x1c5b72, _0x299b16);
    }
  };
  w('finding', '<h1>Roblox</' + 'h1><p>Findin' + 'g a Roblox s' + 'erver…</p>');
  let _0x3d6a33 = await Z();
  if (_0x3d6a33 && await _0x107149.VggoX(ee, _0x3d6a33) && await te(_0x3d6a33)) return;
  let _0x5e5b4a = !_0x3d6a33 && await _0x243693(), _0x517dcc;
  if (_0x3d6a33) {
    let _0x30609f = new URLSearchParams(location.search).get('placeId');
    _0x517dcc = _0x3d6a33 + ('/#achroma-ta' + 'b=roblox') + (/^\d{1,20}$/['test'](_0x30609f || '') ? ':' + _0x30609f: '');
  } else {
    if (_0x5e5b4a) {
      let _0x42a281 = null;
      try {
        _0x42a281 = window['__achromaGat' + 'e'] || window.parent !== window && window.parent['__achromaGat' + 'e'] || _0x107149.QBnPv(window.top, window) && window.top['__achromaGat' + 'e'] || null;
      } catch {}_0x42a281 && await Promise.race([Promise.resolve(_0x42a281)['catch'](() => null), new Promise(_0x175caf => setTimeout(_0x175caf, 6000))]), _0x517dcc = d('signin.svg');
    } else {
      O(), _0x107149.mSBsm(setTimeout, () => {
        S = '', $();
      }, 15000);
      return;
    }
  }
  w('portable', '\n    <h1>Rob' + 'lox opens in' + ' its own tab' + '</h1>\n    <p' + '>' + (_0x5e5b4a ? 'Roblox is bu' + 'ndled with t' + 'his copy. Si' + 'gn in there ' + 'with a code,' + ' then play a' + 's usual.': 'This browser' + ' can\'t show ' + 'Roblox insid' + 'e this page.' + ' Sign in wit' + 'h your usern' + 'ame and pass' + 'word in the ' + 'new tab.') + ('</p>\n    <bu' + 'tton class="' + 'wb-btn" id="' + 'wp-open" typ' + 'e="button">O' + 'pen Roblox</' + 'button>\n    ' + '<p class="wb' + '-note" id="w' + 'p-note" hidd' + 'en>Nothing o' + 'pened? Allow' + ' pop-ups for' + ' this site, ' + 'or <a href="') + C(_0x517dcc) + ('" target="_b' + 'lank" rel="n' + 'oopener">ope' + 'n it here</a' + '>.</p>')), h['querySelecto' + 'r']('#wp-open')?.['addEventList' + 'ener']('click', () => {
    _0x107149.VggoX(y, 'portable-ope' + 'n');
    let _0x719ac2 = window.open(_0x517dcc, '_blank');
    if (_0x719ac2) try {
      _0x719ac2.opener = null;
    } catch {}else h['querySelecto' + 'r']('#wp-note')?.['removeAttrib' + 'ute']('hidden');
  });
}
y('open'), _0x590582 ? $(): _0x243693()['finally'](() => {
  const _0x34ae32 = {
    'myWtJ': function(_0x3e0b33, _0x325791, _0x3e4850) {
      return _0x3e0b33(_0x325791, _0x3e4850);
    }
  };
  B(), b = _0x34ae32.myWtJ(setInterval, B, 2500);
});

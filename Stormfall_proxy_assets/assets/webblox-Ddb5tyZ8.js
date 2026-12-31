import './domVeil-DD9bnBS8.js';
import './scrollbars-CCHVrNzU.js';
import {
  a as _0x2fbc56, i as _0x984287, n, o as _0x11e192, r as _0x1078ec, s as _0x5c08e6, t as _0x176800
}
from './robloxSession-IS7z_Ltm.js';
import {
  t as _0x1daadc
}
from './robloxWebport-BzHBuamF.js';
import './veilEntry-CLAu87ge.js';
var c = () => _0x984287(), l = _0x3bf797 => new URL('../_rbx/' + _0x3bf797, document.baseURI).href, u = _0x54d695 => g ? z + '/' + _0x54d695: c() ? l(_0x54d695): _0x5c08e6() + '/_rbx/' + _0x54d695, d = null;
function f(_0x22254c, _0x35e529, _0x334999) {
  let _0x84f4d1 = document['createElemen' + 't']('iframe');
  return _0x84f4d1.className = 'wb-frame', _0x84f4d1.title = _0x35e529, _0x84f4d1.setAttribute('allow', _0x334999), d = _0x84f4d1, _0x84f4d1.src = u(_0x22254c), _0x84f4d1;
}
var p = document['getElementBy' + 'Id']('root'), m = ((() => {
  try {
    return window.parent !== window && window.parent.document['documentElem' + 'ent'].classList.contains('embed-only');
  } catch {
    return!1;
  }
})()), h = _0x443f54 => {
  m && window.parent.parent.postMessage({
    'type': 'achroma-embe' + 'd', 'state': _0x443f54
  }, '*');
}, g = !0;
function _(_0x1d42c9, _0x35a8a0 = {}) {
  let _0x17dab2 = null;
  try {
    _0x17dab2 = localStorage.getItem('achroma-vid');
  } catch {}if (!_0x17dab2) return;
  let _0x19392d = JSON.stringify({
    'v': _0x17dab2, 'f': 'rb', 'e': _0x1d42c9, ..._0x35a8a0
  });
  try {
    if (navigator.sendBeacon('/api/chat/ev', new Blob([_0x19392d], {
      'type': 'text/plain'
    }))) return;
  } catch {}fetch('/api/chat/ev', {
    'method': 'POST', 'headers': {
      'content-type': 'text/plain'
    }, 'body': _0x19392d, 'keepalive': !0
  })['catch'](() => {});
}
var v = null, y = !1, b = '';
function x(_0x106e15) {
  return String(_0x106e15 ?? '').replace(/[<>&"']/g, _0x23d3fa => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '\x22': '&quot;', '\x27': '&#39;'
  }
  [_0x23d3fa]));
}
function S(_0x1e34cb, _0x2793b3) {
  _0x1e34cb !== b && (b = _0x1e34cb, N(!0x1), p['innerHTML'] = '<div\x20class=\x22' + 'wb-wrap"><se' + 'ction class=' + '"wb-card">' + _0x2793b3 + ('</section></' + 'div>'));
}
function C() {
  if (y = !0x0, clearInterval(v), _('ready'), b = 'ready-jar', N(!0x1), document['querySelecto' + 'r']('.wb-modal')?.['remove'](), g) {
    let _0x174ecb = new URLSearchParams(location['search'])['get']('placeId');
    p['replaceChild' + 'ren'](f('_rbx/app/' + (/^\d+$/['test'](_0x174ecb || '') ? '#/game/' + _0x174ecb: ''), 'Roblox', 'cross-origin' + '-isolated;\x20c' + 'lipboard-wri' + 'te; fullscre' + 'en; autoplay' + '; gamepad'));
    return;
  }
  p['replaceChild' + 'ren'](f(c() ? 'signin.svg': 'app/', 'Roblox', 'cross-origin' + '-isolated;\x20c' + 'lipboard-wri' + 'te; fullscre' + 'en;\x20autoplay' + ';\x20gamepad'));
}
var w = {
  'login': 'https://www.' + 'roblox.com/l' + 'ogin', 'signup': 'https://www.' + 'roblox.com/'
};
async function T(_0x1374e8) {
  const _0x47e02f = {
    'WUqMg': function(_0x4d1af5, _0x444c7e) {
      return _0x4d1af5(_0x444c7e);
    }, 'UTWho': function(_0x183476, _0x1deb74) {
      return _0x183476(_0x1deb74);
    }, 'OhAqQ': function(_0x1038f1, _0x462b2e) {
      return _0x1038f1(_0x462b2e);
    }
  };
  let _0x163e0c = window['parent'] === window ? null: window['parent']['achromaBindP' + 'roxyFrame'];
  if (!_0x163e0c) return;
  b = 'auth', _0x47e02f['WUqMg'](N, !0x1);
  let _0x31dce2 = _0x1374e8 === 'signup';
  p['innerHTML'] = '<div class="' + 'wb-auth">\n  ' + '  <aside cla' + 'ss="wb-auth-' + 'side">\n     ' + ' <h1>' + (_0x31dce2 ? 'Create a Rob' + 'lox\x20account': 'Sign in to R' + 'oblox') + ('</h1>\x0a\x20\x20\x20\x20\x20\x20' + '<p>') + (_0x31dce2 ? 'Make\x20your\x20ac' + 'count on Rob' + 'lox’s\x20page.\x20' + 'You’re\x20signe' + 'd in here as' + ' soon as it’' + 's made.': 'Sign in on R' + 'oblox’s\x20page' + '.\x20You’re\x20sig' + 'ned in here ' + 'as\x20soon\x20as\x20R' + 'oblox\x20lets\x20y' + 'ou in.') + ('</p>\n      <' + 'div class="w' + 'b-auth-actio' + 'ns">\n       ' + '\x20') + (_0x31dce2 ? '<button\x20clas' + 's=\x22wb-btn\x20wb' + '-ghost" id="' + 'auth-login" ' + 'type="button' + '\x22>I\x20have\x20an\x20' + 'account</but' + 'ton>': '<button clas' + 's=\x22wb-btn\x20wb' + '-ghost" id="' + 'auth-signup"' + ' type="butto' + 'n">Create an' + ' account</bu' + 'tton>') + ('\x0a\x20\x20\x20\x20\x20\x20\x20\x20<bu' + 'tton\x20class=\x22' + 'wb-btn wb-gh' + 'ost wb-auth-' + 'back" id="au' + 'th-back" typ' + 'e=\x22button\x22>U' + 'se a code in' + 'stead</butto' + 'n>\x0a\x20\x20\x20\x20\x20\x20</d' + 'iv>\n    </as' + 'ide>\n    <di' + 'v\x20class=\x22wb-' + 'auth-main" i' + 'd="auth-main' + '"></div>\n  <' + '/div>');
  let _0x2d8467 = document['createElemen' + 't']('iframe');
  _0x2d8467['className'] = 'wb-frame', _0x2d8467['title'] = _0x1374e8 === 'signup' ? 'Create a Rob' + 'lox account': 'Sign in to R' + 'oblox', p['querySelecto' + 'r']('#auth-main')['appendChild'](_0x2d8467);
  try {
    (await _0x47e02f['UTWho'](_0x163e0c, _0x2d8467))['go'](w[_0x1374e8]);
  } catch {
    b = '', _0x47e02f['OhAqQ'](D, 'Roblox’s own' + '\x20page\x20couldn' + '’t open here' + '. Use the co' + 'de\x20instead.');
  }
}
function E() {
  b !== 'down' && _('down'), S('down', '\x0a\x20\x20\x20\x20<h1>Rob' + 'lox isn\'t av' + 'ailable righ' + 't now</h1>\n ' + '   <p>We cou' + 'ldn\x27t\x20reach\x20' + 'the Roblox s' + 'ervice.\x20It\x20m' + 'ay be restar' + 'ting. This p' + 'age will try' + '\x20again\x20on\x20it' + 's own.</p>\n ' + '   <button c' + 'lass="wb-btn' + '" id="retry"' + '>Try again</' + 'button>');
}
function D(_0x4b314c) {
  const _0x24dca2 = {
    'QQWgK': function(_0x11ed6e, _0x1feb8b) {
      return _0x11ed6e !== _0x1feb8b;
    }, 'QGZYC': function(_0x1b94dd, _0x5e0287) {
      return _0x1b94dd(_0x5e0287);
    }, 'sFBVD': function(_0x5371cf) {
      return _0x5371cf();
    }
  };
  let _0x3a632c = 'signin:' + (_0x4b314c || '');
  _0x24dca2['QQWgK'](_0x3a632c, b) && (b['startsWith']('signin:') || _0x24dca2['QGZYC'](_, 'signin'), b = _0x3a632c, p['innerHTML'] = _0x4b314c ? '<div class="' + 'wb-note-bar"' + '>' + x(_0x4b314c) + '</div>': '', p['appendChild'](f(c() ? 'signin.svg': 'signin', 'Sign\x20in', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te')), N(!0x0), k() || _0x24dca2['sFBVD'](M));
}
var O = 'achroma-robl' + 'ox-notice-v1', k = () => {
  try {
    return localStorage['getItem'](O) === '1';
  } catch {
    return!0x1;
  }
}, A = _0x473dd9 => '<svg viewBox' + '="0 0 24 24"' + ' fill="none"' + '\x20stroke=\x22cur' + 'rentColor\x22\x20s' + 'troke-width=' + '"2" stroke-l' + 'inecap=\x22roun' + 'd\x22\x20stroke-li' + 'nejoin="roun' + 'd" aria-hidd' + 'en="true">' + _0x473dd9 + '</svg>', j = {
  'mail': A('<rect width=' + '"20" height=' + '"16" x="2" y' + '=\x224\x22\x20rx=\x222\x22/' + '><path\x20d=\x22m2' + '2\x207-8.97\x205.7' + 'a1.94 1.94 0' + ' 0 1-2.06 0L' + '2 7"/>'), 'lock': A('<rect width=' + '\x2218\x22\x20height=' + '"11" x="3" y' + '="11" rx="2"' + ' ry="2"/><pa' + 'th\x20d=\x22M7\x2011V' + '7a5\x205\x200\x200\x201\x20' + '10\x200v4\x22/>'), 'laptop': A('<path d="M20' + ' 16V7a2 2 0 ' + '0\x200-2-2H6a2\x20' + '2 0 0 0-2 2v' + '9m16 0H4m16 ' + '0\x201.28\x202.55a' + '1\x201\x200\x200\x201-.9' + '\x201.45H3.62a1' + ' 1 0 0 1-.9-' + '1.45L4 16"/>'), 'users': A('<path d="M16' + ' 21v-2a4 4 0' + ' 0 0-4-4H6a4' + ' 4 0 0 0-4 4' + 'v2\x22/><circle' + ' cx="9" cy="' + '7" r="4"/><p' + 'ath d="M22 2' + '1v-2a4\x204\x200\x200' + '\x200-3-3.87\x22/>' + '<path d="M16' + ' 3.13a4 4 0 ' + '0 1 0 7.75"/' + '>'), 'audio': A('<path\x20d=\x22M3\x20' + '14h3a2 2 0 0' + ' 1 2 2v3a2 2' + '\x200\x200\x201-2\x202H5' + 'a2 2 0 0 1-2' + '-2v-7a9 9 0 ' + '0 1 18 0v7a2' + '\x202\x200\x200\x201-2\x202' + 'h-1a2\x202\x200\x200\x20' + '1-2-2v-3a2 2' + ' 0 0 1 2-2h3' + '\x22/>'), 'help': A('<circle\x20cx=\x22' + '12" cy="12" ' + 'r=\x2210\x22/><pat' + 'h d="M9.09 9' + 'a3\x203\x200\x200\x201\x205' + '.83\x201c0\x202-3\x20' + '3-3 3"/><pat' + 'h d="M12 17h' + '.01\x22/>')
};
function M() {
  const _0x1fedfb = {
    'DQbog': function(_0x1b9f80, _0x346207) {
      return _0x1b9f80 === _0x346207;
    }
  };
  if (document['querySelecto' + 'r']('.wb-modal')) return;
  let _0x3649ae = document['createElemen' + 't']('div');
  _0x3649ae['className'] = 'wb-modal', _0x3649ae['innerHTML'] = '\n    <div cl' + 'ass="wb-moda' + 'l-card" role' + '="dialog" ar' + 'ia-modal="tr' + 'ue" aria-lab' + 'elledby="wb-' + 'notice-title' + '">\n      <h2' + '\x20id=\x22wb-noti' + 'ce-title">Be' + 'fore you sig' + 'n\x20in\x20to\x20Robl' + 'ox</h2>\x0a\x20\x20\x20\x20' + '\x20\x20<p>Roblox\x20' + 'on\x20Achroma\x20r' + 'uns right in' + '\x20your\x20browse' + 'r.\x20A\x20few\x20thi' + 'ngs to know:' + '</p>\x0a\x20\x20\x20\x20\x20\x20<' + 'ul\x20class=\x22wb' + '-points\x22>' + (g ? '\n        <li' + '>' + j['laptop'] + ('<div><strong' + '>Sign in wit' + 'h a code, or' + '\x20on\x20Roblox</' + 'strong><span' + '>Scan\x20the\x20co' + 'de\x20with\x20a\x20ph' + 'one\x20signed\x20i' + 'n to Roblox ' + '(or enter it' + ' under Setti' + 'ngs › Quick ' + 'Login).\x20You\x20' + 'can\x20also\x20sig' + 'n in or make' + ' an account ' + 'on\x20Roblox\x27s\x20' + 'own page her' + 'e.</span></d' + 'iv></li>\n   ' + '     <li>') + j['lock'] + ('<div><strong' + '>Your\x20sign-i' + 'n is kept fo' + 'r this brows' + 'er</strong><' + 'span>Achroma' + '\'s Roblox se' + 'rver holds y' + 'our session ' + 'while you pl' + 'ay.\x20Sign\x20out' + '\x20from\x20the\x20Ro' + 'blox\x20home\x20to' + '\x20end\x20it.</sp' + 'an></div></l' + 'i>\n        <' + 'li>') + j['users'] + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + ' browser aft' + 'er you could' + '\x20play\x20as\x20you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>'): '\n        <li' + '>' + j['mail'] + ('<div><strong' + '>Sign in wit' + 'h\x20your\x20email' + '</strong><sp' + 'an>Enter\x20the' + ' email on yo' + 'ur\x20Roblox\x20ac' + 'count and we' + '\x27ll\x20send\x20you' + '\x20a\x20one-time\x20' + 'code.\x20Passwo' + 'rd sign-in d' + 'oesn\x27t\x20work\x20' + 'here.</span>' + '</div></li>\n' + '\x20\x20\x20\x20\x20\x20\x20\x20<li>') + j['audio'] + ('<div><strong' + '>A puzzle ma' + 'y\x20show\x20up\x20fi' + 'rst</strong>' + '<span>We\x20swi' + 'tch\x20it\x20to\x20th' + 'e audio vers' + 'ion when we ' + 'can. If it s' + 'tays a pictu' + 're puzzle, t' + 'ap\x20the\x20headp' + 'hones button' + ', then type ' + 'what\x20you\x20hea' + 'r.</span></d' + 'iv></li>\n   ' + '\x20\x20\x20\x20\x20<li>') + j['lock'] + ('<div><strong' + '>Your sign-i' + 'n stays on t' + 'his device</' + 'strong><span' + '>Your Roblox' + ' login is st' + 'ored\x20only\x20in' + '\x20this\x20browse' + 'r. Achroma\'s' + ' servers nev' + 'er\x20see\x20it\x20or' + ' keep it.</s' + 'pan></div></' + 'li>\x0a\x20\x20\x20\x20\x20\x20\x20\x20' + '<li>') + j['laptop'] + ('<div><strong' + '>Each\x20browse' + 'r\x20signs\x20in\x20o' + 'n its own</s' + 'trong><span>' + 'On another d' + 'evice, or af' + 'ter\x20clearing' + ' this browse' + 'r\'s data, yo' + 'u\'ll need to' + ' sign in aga' + 'in.</span></' + 'div></li>\n  ' + '      <li>') + j['users'] + ('<div><strong' + '>On a shared' + ' computer, s' + 'ign out afte' + 'r</strong><s' + 'pan>Anyone w' + 'ho uses this' + '\x20browser\x20aft' + 'er you could' + ' play as you' + ' until you s' + 'ign out.</sp' + 'an></div></l' + 'i>\n      </u' + 'l>')) + ('\n      <butt' + 'on type="but' + 'ton\x22\x20class=\x22' + 'wb-btn\x22\x20id=\x22' + 'wb-notice-ok' + '">Got it</bu' + 'tton>\n    </' + 'div>');
  let _0x36554d = () => {
    try {
      localStorage['setItem'](O, '1');
    } catch {}_0x3649ae['classList']['add']('closing'), setTimeout(() => _0x3649ae['remove'](), 0x8c), document['removeEventL' + 'istener']('keydown', _0x40837d);
  }, _0x40837d = _0x567c1d => {
    _0x1fedfb['DQbog'](_0x567c1d['key'], 'Escape') && _0x36554d();
  };
  _0x3649ae['addEventList' + 'ener']('click', _0x52ad5a => {
    (_0x52ad5a['target'] === _0x3649ae || _0x52ad5a['target']['id'] === 'wb-notice-ok') && _0x36554d();
  }), document['addEventList' + 'ener']('keydown', _0x40837d), document['body']['appendChild'](_0x3649ae), _0x3649ae['querySelecto' + 'r']('#wb-notice-o' + 'k')['focus']();
}
function N(_0x53cf32) {
  let _0x35a3be = document['querySelecto' + 'r']('.wb-help');
  if (!_0x53cf32) {
    _0x35a3be?.['remove']();
    return;
  }
  _0x35a3be || (_0x35a3be = document['createElemen' + 't']('button'), _0x35a3be['type'] = 'button', _0x35a3be['className'] = 'wb-help', _0x35a3be['innerHTML'] = j['help'] + 'Sign-in help', _0x35a3be['addEventList' + 'ener']('click', M), document['body']['appendChild'](_0x35a3be));
}
function P(_0x57100f) {
  try {
    if (window['parent'] === window) return;
    window['parent']['document']['body']['classList']['toggle']('game-running', _0x57100f), window['parent']['dispatchEven' + 't'](new CustomEvent('achroma-game', {
      'detail': _0x57100f
    }));
  } catch {}
}
window['addEventList' + 'ener']('pagehide', () => P(!0x1)), window['addEventList' + 'ener']('message', _0x28d43c => {
  const _0xce8b2a = {
    'nnXWA': function(_0x53b3cf, _0x4a2f17) {
      return _0x53b3cf === _0x4a2f17;
    }, 'Pommc': function(_0x20f1d2, _0x13abd0) {
      return _0x20f1d2 === _0x13abd0;
    }, 'TKaSE': function(_0xd01d90) {
      return _0xd01d90();
    }, 'fOZnj': function(_0x293d24) {
      return _0x293d24();
    }
  };
  let _0x456c64 = g ? z: _0x5c08e6(), _0x1a2201 = d && _0x28d43c['source'] === d['contentWindo' + 'w'];
  if (!_0x456c64 || !_0x1a2201 && _0x28d43c['origin'] !== _0x456c64) return;
  let _0x4b7597 = _0x28d43c['data'];
  if (g && _0x4b7597?.['type'] === 'webblox:auth' && (_0x4b7597['mode'] === 'login' || _0xce8b2a['nnXWA'](_0x4b7597['mode'], 'signup'))) {
    L = !0x1, T(_0x4b7597['mode']);
    return;
  }
  if (_0xce8b2a['nnXWA'](_0x4b7597?.['type'], 'webblox:stat') && (_0x4b7597['e'] === 'play' || _0xce8b2a['Pommc'](_0x4b7597['e'], 'exit'))) {
    _(_0x4b7597['e'], {
      'p': _0x4b7597['p'], 'r': _0x4b7597['r'], 's': _0x4b7597['s']
    }), P(_0x4b7597['e'] === 'play');
    return;
  }
  if (_0xce8b2a['Pommc'](_0x4b7597?.['type'], 'webblox:sign' + 'ed-in')) {
    if (_0xce8b2a['TKaSE'](c)) {
      y = !0x0, b = 'ready-jar', clearInterval(v);
      return;
    }
    b = '', _0xce8b2a['fOZnj'](R);
    return;
  }
  _0x4b7597?.['type'] === 'webblox:sign' + 'ed-out' && (y = !0x1, b = '', clearInterval(v), v = setInterval(R, 0x9c4), R());
});
var F = !0x1, I = null, L = !0x1;
async function R() {
  const _0x45c097 = {
    'glFDd': function(_0x5a9ddc, _0x1c22b2) {
      return _0x5a9ddc || _0x1c22b2;
    }
  };
  if (!_0x45c097['glFDd'](y, F)) {
    F = !0x0;
    try {
      await(g ? B(): V());
    } finally {
      F = !0x1;
    }
  }
}
var z = ((() => {
  if (!/^(localhost|127\.0\.0\.1)$/['test'](location['hostname'])) return location['origin'];
  try {
    return new URL('')['origin'];
  } catch {
    return '';
  }
})());
async function B() {
  const _0x1d92ec = {
    'WFNDC': function(_0x315e8b) {
      return _0x315e8b();
    }, 'ZhlTZ': function(_0x589d7e, _0xa8e5c3) {
      return _0x589d7e !== _0xa8e5c3;
    }, 'QeubO': function(_0x2ff418, _0x449835) {
      return _0x2ff418(_0x449835);
    }
  };
  let _0x6f68c4 = z;
  if (!_0x6f68c4) {
    E();
    return;
  }
  let _0x4faad6;
  try {
    _0x4faad6 = await fetch(_0x6f68c4 + '/whoami' + (m ? '?embed=1': ''), {
      'cache': 'no-store'
    })['then'](_0x3931d5 => _0x3931d5['json']());
  } catch {
    h('failed'), _0x1d92ec['WFNDC'](E);
    return;
  }
  if (h('ok'), _0x4faad6['loggedIn']) {
    C();
    return;
  }
  let _0x735b50 = await _0x2fbc56()['catch'](() => null);
  if (_0x735b50 && _0x1d92ec['ZhlTZ'](_0x735b50, I)) {
    if (await fetch(_0x6f68c4 + ('/api/quicklo' + 'gin/import'), {
      'method': 'POST', 'headers': {
        'content-type': 'application/' + 'json'
      }, 'body': JSON['stringify']({
        'token': _0x735b50
      })
    })['then'](_0x4b093f => _0x4b093f['ok'])['catch'](() => !0x1)) {
      _0x1d92ec['WFNDC'](C);
      return;
    }
    I = _0x735b50;
  }
  if (b !== 'auth') {
    if (!L && window['parent'] !== window && window['parent']['achromaBindP' + 'roxyFrame']) {
      T('login');
      return;
    }
    b !== 'signin:' && (b = 'signin:', _0x1d92ec['QeubO'](_, 'signin'), p['innerHTML'] = '', p['appendChild'](f('quicklogin', 'Sign in', 'cross-origin' + '-isolated;\x20c' + 'lipboard-wri' + 'te')), N(!0x0), k() || M());
  }
}
async function V() {
  const _0x2381e0 = {
    'WwAix': function(_0x47889c) {
      return _0x47889c();
    }, 'XAgtc': function(_0x2338cc) {
      return _0x2338cc();
    }, 'LKRLs': function(_0x141bd8, _0x1d9fa5) {
      return _0x141bd8(_0x1d9fa5);
    }
  };
  if (!_0x5c08e6() && !await _0x2381e0['WwAix'](_0x11e192)) {
    E();
    return;
  }
  let _0x193f73;
  try {
    _0x193f73 = await _0x1078ec({
      'type': 'jar:status'
    });
  } catch {
    await _0x11e192({
      'fresh': !0x0
    }), E();
    return;
  }
  if (_0x193f73['ok'] && _0x193f73['signedIn']) {
    _0x2381e0['WwAix'](C);
    return;
  }
  let _0x268970 = await _0x2381e0['XAgtc'](_0x2fbc56);
  if (_0x268970 && _0x268970 !== I) {
    if ((await _0x2381e0['LKRLs'](_0x1078ec, {
      'type': 'jar:set', 'token': _0x268970
    })['catch'](_0x364b75 => ({
      'ok': !0x1, 'error': _0x364b75['message']
    })))['ok']) {
      C();
      return;
    }
    I = _0x268970;
  }
  D();
}
p['addEventList' + 'ener']('click', _0x48e381 => {
  const _0x37105f = {
    'xPCSk': function(_0x49f9ba) {
      return _0x49f9ba();
    }, 'HsFrb': function(_0x1b7823, _0x256ad0) {
      return _0x1b7823(_0x256ad0);
    }
  };
  let _0x5cb4b1 = _0x48e381['target']['closest']('button');
  if (_0x5cb4b1) {
    if (_0x5cb4b1['id'] === 'retry' && (b = '', _0x37105f['xPCSk'](R)), _0x5cb4b1['closest']?.('#auth-back') && (L = !0x0, b = '', R()), _0x5cb4b1['closest']?.('#auth-signup')) {
      T('signup');
      return;
    }
    if (_0x5cb4b1['closest']?.('#auth-login')) {
      _0x37105f['HsFrb'](T, 'login');
      return;
    }
  }
});
var H = 'achroma-robl' + 'ox-wp-host', U = _0x47d688 => String(_0x47d688 || '')['split'](',')['map'](_0x554f18 => {
  try {
    return new URL(_0x554f18['trim']())['origin'];
  } catch {
    return '';
  }
})['filter'](Boolean), W = ['https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app', 'https://achr' + 'oma-fwd-z3ls' + 'yp5uwq-nw.a.' + 'run.app', 'https://api.' + 'drfrost.site', 'https://api.' + 'mathsrevisio' + 'n.site', 'https://api.' + 'englishrevis' + 'ion.site', 'https://api.' + 'biologyrevis' + 'ion.site', 'https://api.' + 'kerboodle.sh' + 'op', 'https://api.' + 'classroom.la' + 't', 'https://api.' + 'googleclassr' + 'oom.one'];
function G(_0x152a99, _0x4b0dde = 0x1388) {
  const _0x103d2a = {
    'rPprF': function(_0x59f7a0, _0x480d41, _0x30ca41) {
      return _0x59f7a0(_0x480d41, _0x30ca41);
    }
  };
  let _0x2144bd = new AbortController(), _0x6c5f65 = _0x103d2a['rPprF'](setTimeout, () => _0x2144bd['abort'](), _0x4b0dde);
  return fetch(_0x152a99 + '/_rbx/ping', {
    'cache': 'no-store', 'credentials': 'omit', 'signal': _0x2144bd['signal']
  })['then'](_0x37ef34 => _0x37ef34['status'] === 0xcc)['catch'](() => !0x1)['finally'](() => clearTimeout(_0x6c5f65));
}
async function K(_0x591e36) {
  return await G(_0x591e36) && n(_0x591e36);
}
var q = _0x2a9549 => new Promise(_0x5e17ef => {
  const _0xf761bc = {
    'JqHoB': function(_0x26a3c8, _0x5f22c1) {
      return _0x26a3c8 === _0x5f22c1;
    }
  };
  let _0x125abb = _0x2a9549['length'];
  _0x125abb || _0x5e17ef('');
  for (let _0x1a4ba9 of _0x2a9549) K(_0x1a4ba9)['then'](_0x766dad => {
    _0x766dad ? _0x5e17ef(_0x1a4ba9): _0xf761bc['JqHoB'](--_0x125abb, 0x0) && _0x5e17ef('');
  });
});
async function J() {
  let _0x2f8302 = null;
  try {
    _0x2f8302 = window['__achromaGat' + 'e'] || window['parent']['__achromaGat' + 'e'] || window['top']['__achromaGat' + 'e'];
  } catch {}let _0x5d7637 = await Promise['race']([Promise['resolve'](_0x2f8302)['catch'](() => null), new Promise(_0x1a4305 => setTimeout(_0x1a4305, 0x2710))]);
  try {
    return new URL(_0x5d7637 || localStorage['getItem']('achroma-port' + 'able-api'))['origin'];
  } catch {
    return '';
  }
}
async function Y() {
  const _0x28f105 = {
    'dNIDo': function(_0x52621b, _0xcbc2b2) {
      return _0x52621b !== _0xcbc2b2;
    }
  };
  let _0x59debb = await J();
  if (_0x59debb && await K(_0x59debb)) return _0x59debb;
  let _0x414a93 = '';
  try {
    _0x414a93 = localStorage['getItem'](H) || '';
  } catch {}if (_0x414a93 && _0x28f105['dNIDo'](_0x414a93, _0x59debb) && await K(_0x414a93)) return _0x414a93;
  let _0x562f83 = [...new Set([...U('https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app,https:' + '//achroma-fw' + 'd-z3lsyp5uwq' + '-nw.a.run.ap' + 'p,https://st' + 'atic.bsfa.in' + 'fo,https://a' + 'pi.oberonqua' + 'rries.com,ht' + 'tps://api.ch' + 'anka.com,htt' + 'ps://api.opo' + 'rtuna.cl,htt' + 'ps://api.non' + 'destructivet' + 'esting.ca,ht' + 'tps://api.fi' + 'zicamedicala' + '.ro,https://' + 'api.centrodi' + 'agnosticogen' + 'etico.com,ht' + 'tps://api.kj' + 'e.us,https:/' + '/api.robot-a' + 'gachado.com,' + 'https://api.' + 'bldpa.com,ht' + 'tps://api.te' + 'chstep2.com,' + 'https://api.' + 'xyloraeducat' + 'ion.org,http' + 's://api.ryan' + 'jlowe.us,htt' + 'ps://api.gz-' + 'associates.c' + 'om,https://a' + 'pi.keybusine' + 'ssconnection' + '.com,https:/' + '/api.alora-o' + 'ne.com,https' + '://api.penet' + 'is.com,https' + '://api.spf50' + 'krem.com,htt' + 'ps://api.tup' + 'lantaforma.c' + 'om,https://a' + 'pi.fotografl' + 'ar.com,https' + '://api.shor.' + 'ch,https://a' + 'pi.tenspot.n' + 'et,https://a' + 'pi.rymconstr' + 'ucciones.cl,' + 'https://api.' + 'bsfa.info,ht' + 'tps://api.ju' + 'rematoz.com,' + 'https://api.' + 'whatastupidi' + 'dea.com,http' + 's://api.alcr' + 'b.ru,https:/' + '/api.shredst' + 'reet.com,htt' + 'ps://api.gar' + 'nier-audebou' + 'rg.org,https' + '://api.fysio' + 'motion.se,ht' + 'tps://api.se' + 'xualidadesro' + 'sario.com.ar' + ',https://api' + '.vaizer.cl'), ...W])]['filter'](_0x1dbe9f => _0x1dbe9f !== location['origin'] && _0x1dbe9f !== _0x59debb), _0x2b51a8 = U('https://ach-' + 'api.duckdns.' + 'org,https://' + 'classwork90.' + 'duckdns.org,' + 'https://math' + 'class10.duck' + 'dns.org,http' + 's://notesbox' + '17.duckdns.o' + 'rg,https://s' + 'tudyhall42.d' + 'uckdns.org,h' + 'ttps://maths' + 'tudies.gcore' + 'cdn.com,http' + 's://bikesens' + 'e.org')['filter'](_0x5dc3ab => _0x5dc3ab !== location['origin'] && _0x5dc3ab !== _0x59debb && !_0x562f83['includes'](_0x5dc3ab)), _0xe876b8 = await q(_0x562f83) || await q(_0x2b51a8);
  if (_0xe876b8) try {
    localStorage['setItem'](H, _0xe876b8);
  } catch {}return _0xe876b8;
}
function X(_0x1a920a) {
  return new Promise(_0xc9e919 => {
    let _0x9bc832 = document['createElemen' + 't']('iframe');
    _0x9bc832['style']['cssText'] = 'position:abs' + 'olute;width:' + '1px;height:1' + 'px;opacity:0' + ';pointer-eve' + 'nts:none;bor' + 'der:0', _0x9bc832['setAttribute']('aria-hidden', 'true'), _0x9bc832['tabIndex'] = -0x1, _0x9bc832['allow'] = 'cross-origin' + '-isolated';
    let _0x27708c = _0x16fea4 => {
      clearTimeout(_0x23e4be), window['removeEventL' + 'istener']('message', _0x13aec5), _0x9bc832['remove'](), _0xc9e919(_0x16fea4);
    }, _0x13aec5 = _0x50fa43 => {
      _0x50fa43['source'] === _0x9bc832['contentWindo' + 'w'] && _0x50fa43['data']?.['type'] === 'rbx:can-isol' + 'ate' && _0x27708c(!!_0x50fa43['data']['iso']);
    }, _0x23e4be = setTimeout(() => _0x27708c(null), 0x1388);
    window['addEventList' + 'ener']('message', _0x13aec5), _0x9bc832['src'] = _0x1a920a + ('/webplay/che' + 'ck'), document['body']['appendChild'](_0x9bc832);
  });
}
async function Z(_0x25ba73) {
  let _0x3aa0e5 = await X(_0x25ba73);
  if (_0x3aa0e5 !== null) return _0x3aa0e5;
  let _0x1ee67f = navigator['userAgentDat' + 'a']?.['brands']?.['find'](_0x50a3f1 => _0x50a3f1['brand'] === 'Chromium');
  return!!_0x1ee67f && Number(_0x1ee67f['version']) >= 0x89 && !navigator['userAgentDat' + 'a']['mobile'];
}
function Q(_0x43518c) {
  return new Promise(_0x3533c9 => {
    const _0x3eca15 = {
      'Kegum': function(_0x57e153, _0x48c7fa) {
        return _0x57e153(_0x48c7fa);
      }, 'pEFwx': function(_0x36a945, _0x158a05) {
        return _0x36a945 !== _0x158a05;
      }
    };
    let _0x8a106d = new URLSearchParams(location['search'])['get']('placeId'), _0x549fe2 = document['createElemen' + 't']('iframe');
    _0x549fe2['className'] = 'wb-frame', _0x549fe2['title'] = 'Roblox', _0x549fe2['setAttribute']('allow', 'cross-origin' + '-isolated; c' + 'lipboard-wri' + 'te; fullscre' + 'en; autoplay' + '; gamepad'), _0x549fe2['style']['visibility'] = 'hidden', _0x549fe2['src'] = _0x43518c + ('/#achroma-em' + 'bed=roblox') + (/^\d{1,20}$/['test'](_0x8a106d || '') ? ':' + _0x8a106d: '');
    let _0x165f99 = !0x1, _0xd60854 = _0x52a16b => {
      _0x165f99 || (_0x165f99 = !0x0, _0x3eca15['Kegum'](clearTimeout, _0x56305b), _0x52a16b ? (b = 'embed', document['querySelecto' + 'r']('.wb-wrap')?.['remove'](), _0x549fe2['style']['visibility'] = ''): (window['removeEventL' + 'istener']('message', _0x648ac6), _0x549fe2['remove']()), _0x3533c9(_0x52a16b));
    }, _0x648ac6 = _0x5d7d71 => {
      if (_0x5d7d71['origin'] !== _0x43518c || _0x3eca15['pEFwx'](_0x5d7d71['data']?.['type'], 'achroma-embe' + 'd')) return;
      let {
        state: _0x200ff7
      }
      = _0x5d7d71['data'];
      _0x200ff7 === 'ok' ? _0xd60854(!0x0): _0x200ff7 === 'failed' ? _0xd60854(!0x1): (_0x200ff7 === 'playing' || _0x200ff7 === 'stopped') && P(_0x200ff7 === 'playing');
    }, _0x56305b = setTimeout(() => _0xd60854(!0x1), 0x7530);
    window['addEventList' + 'ener']('message', _0x648ac6), p['appendChild'](_0x549fe2);
  });
}
async function $() {
  const _0x2df475 = {
    'HSMvE': function(_0x5481c6, _0x33b659) {
      return _0x5481c6(_0x33b659);
    }, 'qazdG': function(_0x423929) {
      return _0x423929();
    }
  };
  S('finding', '<h1>Roblox</' + 'h1><p>Findin' + 'g\x20a\x20Roblox\x20s' + 'erver…</p>');
  let _0x2469a2 = await Y();
  if (_0x2469a2 && await _0x2df475['HSMvE'](Z, _0x2469a2) && await Q(_0x2469a2)) return;
  let _0x3b1bee = !_0x2469a2 && await _0x176800(), _0x4c9e01;
  if (_0x2469a2) {
    let _0x513304 = new URLSearchParams(location['search'])['get']('placeId');
    _0x4c9e01 = _0x2469a2 + ('/#achroma-ta' + 'b=roblox') + (/^\d{1,20}$/['test'](_0x513304 || '') ? ':' + _0x513304: '');
  } else {
    if (_0x3b1bee) {
      let _0x2d5b1b = null;
      try {
        _0x2d5b1b = window['__achromaGat' + 'e'] || window['parent'] !== window && window['parent']['__achromaGat' + 'e'] || window['top'] !== window && window['top']['__achromaGat' + 'e'] || null;
      } catch {}_0x2d5b1b && await Promise['race']([Promise['resolve'](_0x2d5b1b)['catch'](() => null), new Promise(_0x1d91cc => setTimeout(_0x1d91cc, 0x1770))]), _0x4c9e01 = l('signin.svg');
    } else {
      _0x2df475['qazdG'](E), setTimeout(() => {
        b = '', $();
      }, 0x3a98);
      return;
    }
  }
  S('portable', '\n    <h1>Rob' + 'lox opens in' + '\x20its\x20own\x20tab' + '</h1>\n    <p' + '>' + (_0x3b1bee ? 'Roblox is bu' + 'ndled with t' + 'his copy. Si' + 'gn\x20in\x20there\x20' + 'with a code,' + '\x20then\x20play\x20a' + 's usual.': 'This browser' + ' can\'t show ' + 'Roblox insid' + 'e this page.' + ' Sign in wit' + 'h\x20your\x20usern' + 'ame and pass' + 'word in the ' + 'new tab.') + ('</p>\x0a\x20\x20\x20\x20<bu' + 'tton class="' + 'wb-btn" id="' + 'wp-open" typ' + 'e="button">O' + 'pen Roblox</' + 'button>\n    ' + '<p\x20class=\x22wb' + '-note" id="w' + 'p-note" hidd' + 'en>Nothing\x20o' + 'pened? Allow' + ' pop-ups for' + ' this site, ' + 'or <a href="') + x(_0x4c9e01) + ('\x22\x20target=\x22_b' + 'lank\x22\x20rel=\x22n' + 'oopener\x22>ope' + 'n it here</a' + '>.</p>')), p['querySelecto' + 'r']('#wp-open')?.['addEventList' + 'ener']('click', () => {
    _('portable-ope' + 'n');
    let _0x54f15f = window['open'](_0x4c9e01, '_blank');
    if (_0x54f15f) try {
      _0x54f15f['opener'] = null;
    } catch {}else p['querySelecto' + 'r']('#wp-note')?.['removeAttrib' + 'ute']('hidden');
  });
}
_('open'), _0x1daadc ? $(): _0x176800()['finally'](() => {
  R(), v = setInterval(R, 0x9c4);
});

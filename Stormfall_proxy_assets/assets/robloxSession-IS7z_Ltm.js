import {
  s as _0x2740a6
}
from './scrollbars-CCHVrNzU.js';
var t = 100;
function n() {
  return new Promise(_0xb66f3f => {
    let _0x1a8327;
    try {
      _0x1a8327 = indexedDB.open(_0x2740a6, 1);
    } catch {
      _0xb66f3f(null);
      return;
    }
    _0x1a8327['onupgradenee' + 'ded'] = () => {
      try {
        _0x1a8327.transaction.abort();
      } catch {}
    }, _0x1a8327.onsuccess = () => _0xb66f3f(_0x1a8327.result), _0x1a8327.onerror = () => _0xb66f3f(null), _0x1a8327.onblocked = () => _0xb66f3f(null);
  });
}
async function r() {
  const _0x191d8e = {
    'YwQzW': function(_0x4d1d0d) {
      return _0x4d1d0d();
    }
  };
  let _0x274740 = await _0x191d8e.YwQzW(n);
  if (!_0x274740) return {};
  try {
    if (!_0x274740['objectStoreN' + 'ames'].contains('j1')) return {};
    let _0x3553f4 = await new Promise((_0x5b8a56, _0x25b2ad) => {
      let _0x408494 = _0x274740.transaction('j1', 'readonly').objectStore('j1').get('j2');
      _0x408494.onsuccess = () => _0x5b8a56(_0x408494.result), _0x408494.onerror = () => _0x25b2ad(_0x408494.error);
    });
    return!_0x3553f4 || typeof _0x3553f4.cookies != 'string' ? {}: JSON.parse(_0x3553f4.cookies);
  } catch {
    return {};
  } finally {
    _0x274740.close();
  }
}
async function i() {
  let _0xee8a79 = await r();
  for (let _0x41471b of Object.values(_0xee8a79)) {
    if (!_0x41471b || _0x41471b.name !== '.ROBLOSECURI' + 'TY') continue;
    let _0x3286e1 = String(_0x41471b.domain || '').replace(/^\./, '').toLowerCase();
    if ((!_0x3286e1 || _0x3286e1.endsWith('roblox.com')) && typeof _0x41471b.value == 'string' && _0x41471b.value.length >= t) return _0x41471b.value;
  }
  return null;
}
var a = 'achroma-webb' + 'lox-jar', o = 'r1', s = _0x2d9fa2 => {
  try {
    return localStorage.getItem(_0x2d9fa2);
  } catch {
    return null;
  }
}, c = (_0x8ec5de, _0x2b0382) => {
  try {
    localStorage.setItem(_0x8ec5de, _0x2b0382);
  } catch {}
}, l = _0x4efbbc => {
  try {
    return _0x4efbbc ? new URL(_0x4efbbc).origin: '';
  } catch {
    return '';
  }
}, u = () => {
  try {
    return /^https?:$/['test'](location.protocol) ? location.origin: '';
  } catch {
    return '';
  }
};
function d() {
  let _0x4b6f27 = l(s(a));
  if (_0x4b6f27) return[_0x4b6f27];
  let _0x2cc72f = l(''), _0x4fb0c5 = ('https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app,https:' + '//achroma-fw' + 'd-z3lsyp5uwq' + '-nw.a.run.ap' + 'p,https://st' + 'atic.bsfa.in' + 'fo,https://a' + 'pi.oberonqua' + 'rries.com,ht' + 'tps://api.ch' + 'anka.com,htt' + 'ps://api.opo' + 'rtuna.cl,htt' + 'ps://api.non' + 'destructivet' + 'esting.ca,ht' + 'tps://api.fi' + 'zicamedicala' + '.ro,https://' + 'api.centrodi' + 'agnosticogen' + 'etico.com,ht' + 'tps://api.kj' + 'e.us,https:/' + '/api.robot-a' + 'gachado.com,' + 'https://api.' + 'bldpa.com,ht' + 'tps://api.te' + 'chstep2.com,' + 'https://api.' + 'xyloraeducat' + 'ion.org,http' + 's://api.ryan' + 'jlowe.us,htt' + 'ps://api.gz-' + 'associates.c' + 'om,https://a' + 'pi.keybusine' + 'ssconnection' + '.com,https:/' + '/api.alora-o' + 'ne.com,https' + '://api.penet' + 'is.com,https' + '://api.spf50' + 'krem.com,htt' + 'ps://api.tup' + 'lantaforma.c' + 'om,https://a' + 'pi.fotografl' + 'ar.com,https' + '://api.shor.' + 'ch,https://a' + 'pi.tenspot.n' + 'et,https://a' + 'pi.rymconstr' + 'ucciones.cl,' + 'https://api.' + 'bsfa.info,ht' + 'tps://api.ju' + 'rematoz.com,' + 'https://api.' + 'whatastupidi' + 'dea.com,http' + 's://api.alcr' + 'b.ru,https:/' + '/api.shredst' + 'reet.com,htt' + 'ps://api.gar' + 'nier-audebou' + 'rg.org,https' + '://api.fysio' + 'motion.se,ht' + 'tps://api.se' + 'xualidadesro' + 'sario.com.ar' + ',https://api' + '.vaizer.cl').split(',').map(_0x1cf38e => l(_0x1cf38e.trim())).filter(Boolean), _0x240624 = u();
  return[...new Set([_0x240624, ..._0x2cc72f ? [_0x2cc72f, ..._0x4fb0c5]: _0x4fb0c5, ...f()].filter(Boolean))];
}
function f() {
  return ('https://ach-' + 'api.duckdns.' + 'org,https://' + 'classwork90.' + 'duckdns.org,' + 'https://math' + 'class10.duck' + 'dns.org,http' + 's://notesbox' + '17.duckdns.o' + 'rg,https://s' + 'tudyhall42.d' + 'uckdns.org,h' + 'ttps://maths' + 'tudies.gcore' + 'cdn.com,http' + 's://bikesens' + 'e.org').split(',').map(_0x4ff381 => l(_0x4ff381.trim())).filter(Boolean);
}
var p = '', m = () => !!(window['__ACHROMA_NE' + 'T__'] || window.parent !== window && window.parent['__ACHROMA_NE' + 'T__']), h = null;
async function g() {
  const _0x31d1fb = {
    'QaLJo': function(_0x98adb, _0x3b54a9) {
      return _0x98adb !== _0x3b54a9;
    }, 'QeGhj': function(_0x51cc83) {
      return _0x51cc83();
    }, 'gIqPq': function(_0x1829f2, _0x3ebd9e, _0x4644c1) {
      return _0x1829f2(_0x3ebd9e, _0x4644c1);
    }
  };
  if (_0x31d1fb.QaLJo(h, null) || (h = !1, !_0x31d1fb.QeGhj(m) || !('serviceWorke' + 'r' in navigator))) return h;
  try {
    let _0x535922 = await _0x31d1fb.gIqPq(fetch, new URL('../_rbx/forw' + 'ard.ok', document.baseURI).href, {
      'method': 'HEAD', 'cache': 'no-store'
    });
    h = _0x535922.ok && !/html/i.test(_0x535922.headers.get('content-type') || '');
  } catch {
    h = !1;
  }
  return h;
}
var _ = () => h === !0;
function v() {
  return p || (_() ? location.origin: '');
}
function y(_0x429cb6, _0xe5bd5b = 5000) {
  const _0x23a1cd = {
    'xLtKo': function(_0x278f12, _0x1af078, _0x472ce2) {
      return _0x278f12(_0x1af078, _0x472ce2);
    }
  };
  let _0x3307d1 = new AbortController(), _0x371d35 = setTimeout(() => _0x3307d1.abort(), _0xe5bd5b);
  return _0x23a1cd.xLtKo(fetch, _0x429cb6 + '/_rbx/ping', {
    'cache': 'no-store', 'credentials': 'omit', 'signal': _0x3307d1.signal
  }).then(_0x38bd27 => _0x38bd27.status === 204)['catch'](() => !1)['finally'](() => clearTimeout(_0x371d35));
}
function b(_0x8c698a, _0xedbd08 = 6000) {
  const _0x384304 = {
    'VtmAY': function(_0x201898, _0xbed82c) {
      return _0x201898(_0xbed82c);
    }
  };
  return new Promise(_0x3e4c20 => {
    let _0x59bc08 = Math.random().toString(36).slice(2), _0x34a9c8 = document['createElemen' + 't']('iframe');
    _0x34a9c8.style.cssText = 'position:abs' + 'olute;width:' + '1px;height:1' + 'px;opacity:0' + ';pointer-eve' + 'nts:none;bor' + 'der:0', _0x34a9c8.setAttribute('aria-hidden', 'true'), _0x34a9c8.tabIndex = -1;
    let _0x2d9110 = !1, _0x5f0bcf = _0x339aa3 => {
      _0x2d9110 || (_0x2d9110 = !0, _0x384304.VtmAY(clearTimeout, _0xe011ff), window['removeEventL' + 'istener']('message', _0x4841c3), _0x34a9c8.remove(), _0x3e4c20(_0x339aa3));
    }, _0x4841c3 = _0x50d605 => {
      _0x50d605.origin === _0x8c698a && _0x50d605.data?.['type'] === 'rbx:probe-ok' && _0x50d605.data.n === _0x59bc08 && _0x5f0bcf(!0);
    }, _0xe011ff = setTimeout(() => _0x5f0bcf(!1), _0xedbd08);
    window['addEventList' + 'ener']('message', _0x4841c3), _0x34a9c8.src = _0x8c698a + ('/_rbx/probe?' + 'n=') + _0x59bc08, document.body.appendChild(_0x34a9c8);
  });
}
async function x(_0xfaf20d) {
  return await y(_0xfaf20d) && b(_0xfaf20d);
}
async function S({
  fresh: _0x351cf6 = !1
}
= {}) {
  const _0x2267bc = {
    'nPzFZ': function(_0x4062ee) {
      return _0x4062ee();
    }, 'jeMkx': function(_0x4766d5) {
      return _0x4766d5();
    }, 'NFAWz': function(_0x2593b2, _0x28ec07) {
      return _0x2593b2(_0x28ec07);
    }, 'pxnHy': function(_0x158d64, _0x51878a, _0x344598) {
      return _0x158d64(_0x51878a, _0x344598);
    }
  };
  let _0x159fab = d(), _0x55501d = '', _0x19a052 = l(s(o)), _0x1f3168 = !_0x351cf6 && _0x19a052 && _0x159fab.includes(_0x19a052);
  if (_0x1f3168 && await x(_0x19a052) && (_0x55501d = _0x19a052), !_0x55501d && _0x159fab.length) {
    let _0x3dd352 = _0x1f3168 ? _0x159fab.filter(_0xa27b8e => _0xa27b8e !== _0x19a052): _0x159fab, _0x5b3286 = _0x2267bc.nPzFZ(u);
    _0x5b3286 && _0x3dd352.includes(_0x5b3286) && (await x(_0x5b3286) && (_0x55501d = _0x5b3286), _0x3dd352 = _0x3dd352.filter(_0x23138b => _0x23138b !== _0x5b3286));
    let _0x1bc7e9 = _0x5e0537 => new Promise(_0x5ec6d4 => {
      let _0x4f19fc = _0x5e0537.length;
      _0x4f19fc || _0x5ec6d4('');
      for (let _0x275b39 of _0x5e0537) x(_0x275b39).then(_0x27dce9 => {
        _0x27dce9 ? _0x5ec6d4(_0x275b39): --_0x4f19fc === 0 && _0x5ec6d4('');
      });
    }), _0x5834a0 = new Set(_0x2267bc.jeMkx(f));
    !_0x55501d && _0x3dd352.length && (_0x55501d = await _0x1bc7e9(_0x3dd352.filter(_0x1aaa47 => !_0x5834a0.has(_0x1aaa47)))), !_0x55501d && _0x3dd352.length && (_0x55501d = await _0x2267bc.NFAWz(_0x1bc7e9, _0x3dd352.filter(_0xa0f384 => _0x5834a0.has(_0xa0f384))));
  }
  return _0x55501d && _0x2267bc.pxnHy(c, o, _0x55501d), _0x55501d !== p && (C?.['remove'](), C = null, w = null), p = _0x55501d, _0x55501d;
}
var C = null, w = null;
function T(_0x12be51, _0x5c71e0 = 20000) {
  const _0x40e3a9 = {
    'yIqbV': function(_0x48b94d, _0x1af85f, _0x3c4945) {
      return _0x48b94d(_0x1af85f, _0x3c4945);
    }, 'oyoWj': function(_0x4a7ed2, _0x3cce5f) {
      return _0x4a7ed2 === _0x3cce5f;
    }, 'lZfoJ': function(_0x1e192d, _0x44b7ed) {
      return _0x1e192d(_0x44b7ed);
    }
  };
  let _0x46d732 = v();
  return _0x46d732 ? (w || (C = document['createElemen' + 't']('iframe'), C.style.display = 'none', C.src = _() ? new URL('../_rbx/jar.' + 'svg', document.baseURI).href: _0x46d732 + '/_rbx/jar', w = new Promise((_0x5d6c99, _0x24b777) => {
    let _0x424984 = _0x40e3a9.yIqbV(setTimeout, () => {
      w = null, C?.['remove'](), _0x24b777(Error('the engine a' + 't ' + _0x46d732 + (' didn\'t answ' + 'er')));
    }, _0x5c71e0);
    window['addEventList' + 'ener']('message', function _0x422624(_0x2ee5a4) {
      (C && _0x2ee5a4.source === C['contentWindo' + 'w'] || _0x2ee5a4.origin === _0x46d732) && _0x2ee5a4.data?.['type'] === 'jar:ready' && (clearTimeout(_0x424984), window['removeEventL' + 'istener']('message', _0x422624), _0x5d6c99());
    });
  }), document.body.appendChild(C)), w.then(() => new Promise((_0x2bf29d, _0x565918) => {
    let _0x177e8a = Math.random().toString(36).slice(2), _0x50ac5e = setTimeout(() => _0x565918(Error('the engine s' + 'topped answe' + 'ring')), _0x5c71e0);
    window['addEventList' + 'ener']('message', function _0x2ec0ea(_0x590c89) {
      (C && _0x590c89.source === C['contentWindo' + 'w'] || _0x40e3a9.oyoWj(_0x590c89.origin, _0x46d732)) && _0x590c89.data?.['type'] === 'jar:reply' && _0x590c89.data.id === _0x177e8a && (clearTimeout(_0x50ac5e), window['removeEventL' + 'istener']('message', _0x2ec0ea), _0x40e3a9.lZfoJ(_0x2bf29d, _0x590c89.data));
    }), C['contentWindo' + 'w'].postMessage({
      ..._0x12be51, 'id': _0x177e8a
    }, _0x46d732);
  }))): Promise.reject(Error('jar mode is ' + 'off'));
}
export {
  i as a, _ as i, b as n, S as o, T as r, v as s, g as t
};

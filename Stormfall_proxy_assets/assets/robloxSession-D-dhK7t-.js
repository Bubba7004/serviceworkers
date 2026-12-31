import {
  r as _0x3f7c3a
}
from './shadowDom-CsjY8UL9.js';
import {
  d as _0x5232f0
}
from './domVeil-DfkTcLjJ.js';
var n = 100;
function r() {
  return new Promise(_0xc91ce5 => {
    let _0x139b5c;
    try {
      _0x139b5c = indexedDB.open(_0x5232f0, 1);
    } catch {
      _0xc91ce5(null);
      return;
    }
    _0x139b5c['onupgradenee' + 'ded'] = () => {
      try {
        _0x139b5c.transaction.abort();
      } catch {}
    }, _0x139b5c.onsuccess = () => _0xc91ce5(_0x139b5c.result), _0x139b5c.onerror = () => _0xc91ce5(null), _0x139b5c.onblocked = () => _0xc91ce5(null);
  });
}
async function i() {
  let _0x1d86a2 = await r();
  if (!_0x1d86a2) return {};
  try {
    if (!_0x1d86a2['objectStoreN' + 'ames'].contains('j1')) return {};
    let _0x1fa3c0 = await new Promise((_0x43728f, _0x3e541a) => {
      let _0x36fa1c = _0x1d86a2.transaction('j1', 'readonly').objectStore('j1').get('j2');
      _0x36fa1c.onsuccess = () => _0x43728f(_0x36fa1c.result), _0x36fa1c.onerror = () => _0x3e541a(_0x36fa1c.error);
    });
    return!_0x1fa3c0 || typeof _0x1fa3c0.cookies != 'string' ? {}: JSON.parse(_0x1fa3c0.cookies);
  } catch {
    return {};
  } finally {
    _0x1d86a2.close();
  }
}
async function a() {
  let _0xe1bc85 = await i();
  for (let _0xdf8f30 of Object.values(_0xe1bc85)) {
    if (!_0xdf8f30 || _0xdf8f30.name !== '.ROBLOSECURI' + 'TY') continue;
    let _0x1f9194 = String(_0xdf8f30.domain || '').replace(/^\./, '').toLowerCase();
    if ((!_0x1f9194 || _0x1f9194.endsWith('roblox.com')) && typeof _0xdf8f30.value == 'string' && _0xdf8f30.value.length >= n) return _0xdf8f30.value;
  }
  return null;
}
var o = 'achroma-webb' + 'lox-jar', s = 'r1', c = _0x491cfe => {
  try {
    return localStorage.getItem(_0x491cfe);
  } catch {
    return null;
  }
}, l = (_0x1122d3, _0x1b53c5) => {
  try {
    localStorage.setItem(_0x1122d3, _0x1b53c5);
  } catch {}
}, u = _0x583c03 => {
  try {
    return _0x583c03 ? new URL(_0x583c03).origin: '';
  } catch {
    return '';
  }
}, d = () => {
  try {
    return /^https?:$/['test'](location.protocol) ? location.origin: '';
  } catch {
    return '';
  }
};
function f() {
  const _0x25115c = {
    'KILnt': function(_0x1e6cf3, _0x5a3484) {
      return _0x1e6cf3(_0x5a3484);
    }
  };
  let _0xc02ece = u(_0x25115c.KILnt(c, o));
  if (_0xc02ece) return[_0xc02ece];
  let _0x3a0a98 = u(''), _0x5e9ad7 = ('https://achr' + 'oma-fwd-7315' + '11532652.eur' + 'ope-west2.ru' + 'n.app,https:' + '//achroma-fw' + 'd-z3lsyp5uwq' + '-nw.a.run.ap' + 'p,https://st' + 'atic.bsfa.in' + 'fo,https://a' + 'pi.oberonqua' + 'rries.com,ht' + 'tps://api.ch' + 'anka.com,htt' + 'ps://api.opo' + 'rtuna.cl,htt' + 'ps://api.non' + 'destructivet' + 'esting.ca,ht' + 'tps://api.fi' + 'zicamedicala' + '.ro,https://' + 'api.centrodi' + 'agnosticogen' + 'etico.com,ht' + 'tps://api.kj' + 'e.us,https:/' + '/api.robot-a' + 'gachado.com,' + 'https://api.' + 'bldpa.com,ht' + 'tps://api.te' + 'chstep2.com,' + 'https://api.' + 'xyloraeducat' + 'ion.org,http' + 's://api.ryan' + 'jlowe.us,htt' + 'ps://api.gz-' + 'associates.c' + 'om,https://a' + 'pi.keybusine' + 'ssconnection' + '.com,https:/' + '/api.alora-o' + 'ne.com,https' + '://api.penet' + 'is.com,https' + '://api.spf50' + 'krem.com,htt' + 'ps://api.tup' + 'lantaforma.c' + 'om,https://a' + 'pi.fotografl' + 'ar.com,https' + '://api.shor.' + 'ch,https://a' + 'pi.tenspot.n' + 'et,https://a' + 'pi.rymconstr' + 'ucciones.cl,' + 'https://api.' + 'bsfa.info,ht' + 'tps://api.ju' + 'rematoz.com,' + 'https://api.' + 'whatastupidi' + 'dea.com,http' + 's://api.alcr' + 'b.ru,https:/' + '/api.shredst' + 'reet.com,htt' + 'ps://api.gar' + 'nier-audebou' + 'rg.org,https' + '://api.fysio' + 'motion.se,ht' + 'tps://api.se' + 'xualidadesro' + 'sario.com.ar' + ',https://api' + '.vaizer.cl').split(',').map(_0x12e8b1 => u(_0x12e8b1.trim())).filter(Boolean), _0x1a492f = d();
  return[...new Set([_0x1a492f, ..._0x3a0a98 ? [_0x3a0a98, ..._0x5e9ad7]: _0x5e9ad7, ...p()].filter(Boolean))];
}
function p() {
  return ('https://ach-' + 'api.duckdns.' + 'org,https://' + 'classwork90.' + 'duckdns.org,' + 'https://math' + 'class10.duck' + 'dns.org,http' + 's://notesbox' + '17.duckdns.o' + 'rg,https://s' + 'tudyhall42.d' + 'uckdns.org,h' + 'ttps://maths' + 'tudies.gcore' + 'cdn.com,http' + 's://bikesens' + 'e.org').split(',').map(_0xe87c71 => u(_0xe87c71.trim())).filter(Boolean);
}
var m = '', h = () => !!(window['__ACHROMA_NE' + 'T__'] || window.parent !== window && window.parent['__ACHROMA_NE' + 'T__']), g = null;
async function _() {
  const _0x34c828 = {
    'dThIE': function(_0x4f7198) {
      return _0x4f7198();
    }, 'qAlxb': function(_0x4746c2, _0x5cd5a1) {
      return _0x4746c2 in _0x5cd5a1;
    }
  };
  if (g !== null || (g = !1, !_0x34c828.dThIE(h) || !_0x34c828.qAlxb('serviceWorke' + 'r', navigator))) return g;
  try {
    let _0x36b410 = await fetch(new URL('../_rbx/forw' + 'ard.ok', document.baseURI).href, {
      'method': 'HEAD', 'cache': 'no-store'
    });
    g = _0x36b410.ok && !/html/i.test(_0x36b410.headers.get('content-type') || '');
  } catch {
    g = !1;
  }
  return g;
}
var v = () => g === !0;
function y() {
  const _0x176f57 = {
    'ClniD': function(_0x550fbe) {
      return _0x550fbe();
    }
  };
  return m || (_0x176f57.ClniD(v) ? location.origin: '');
}
function b(_0x5a3ebe, _0x7d2dbd = 5000) {
  let _0x24be71 = new AbortController(), _0x100373 = setTimeout(() => _0x24be71.abort(), _0x7d2dbd);
  return fetch(_0x5a3ebe + '/_rbx/ping', {
    'cache': 'no-store', 'credentials': 'omit', 'signal': _0x24be71.signal
  }).then(_0x538c71 => _0x538c71.status === 204)['catch'](() => !1)['finally'](() => clearTimeout(_0x100373));
}
function x(_0x2929db, _0x188638 = 6000) {
  const _0x181617 = {
    'HYVCo': function(_0x2da4c2, _0x558825) {
      return _0x2da4c2 === _0x558825;
    }
  };
  return new Promise(_0x3f3030 => {
    let _0x4efafd = Math.random().toString(36).slice(2), _0x5686a9 = document['createElemen' + 't']('iframe');
    _0x5686a9.style.cssText = 'position:abs' + 'olute;width:' + '1px;height:1' + 'px;opacity:0' + ';pointer-eve' + 'nts:none;bor' + 'der:0', _0x5686a9.setAttribute('aria-hidden', 'true'), _0x5686a9.tabIndex = -1;
    let _0x2d38ec = !1, _0x441af7 = _0x2d4888 => {
      _0x2d38ec || (_0x2d38ec = !0, clearTimeout(_0x211525), window['removeEventL' + 'istener']('message', _0x472fd4), _0x5686a9.remove(), _0x3f3030(_0x2d4888));
    }, _0x472fd4 = _0x3a9e14 => {
      _0x3a9e14.origin === _0x2929db && _0x3a9e14.data?.['type'] === 'rbx:probe-ok' && _0x181617.HYVCo(_0x3a9e14.data.n, _0x4efafd) && _0x441af7(!0);
    }, _0x211525 = setTimeout(() => _0x441af7(!1), _0x188638);
    window['addEventList' + 'ener']('message', _0x472fd4), _0x5686a9.src = _0x2929db + ('/_rbx/probe?' + 'n=') + _0x4efafd, _0x3f7c3a().appendChild(_0x5686a9);
  });
}
async function S(_0x4424d4) {
  return await b(_0x4424d4) && x(_0x4424d4);
}
async function C({
  fresh: _0x48036f = !1
}
= {}) {
  const _0x531b2a = {
    'qmLek': function(_0x585b46, _0x56138f) {
      return _0x585b46(_0x56138f);
    }, 'ZnsAH': function(_0x109528, _0x474b62) {
      return _0x109528 && _0x474b62;
    }, 'XBcTX': function(_0x538191) {
      return _0x538191();
    }
  };
  let _0x1e0680 = f(), _0x376ad4 = '', _0x2e0e2a = u(c(s)), _0x3e1e2e = _0x531b2a.ZnsAH(!_0x48036f, _0x2e0e2a) && _0x1e0680.includes(_0x2e0e2a);
  if (_0x3e1e2e && await S(_0x2e0e2a) && (_0x376ad4 = _0x2e0e2a), !_0x376ad4 && _0x1e0680.length) {
    let _0x399d47 = _0x3e1e2e ? _0x1e0680.filter(_0x119a2c => _0x119a2c !== _0x2e0e2a): _0x1e0680, _0x185c32 = _0x531b2a.XBcTX(d);
    _0x185c32 && _0x399d47.includes(_0x185c32) && (await S(_0x185c32) && (_0x376ad4 = _0x185c32), _0x399d47 = _0x399d47.filter(_0x55df28 => _0x55df28 !== _0x185c32));
    let _0x5aa0ba = _0x517f9b => new Promise(_0x14df9a => {
      const _0x4d501e = {
        'PiJhE': function(_0x12cb2c, _0x480a89) {
          return _0x12cb2c(_0x480a89);
        }
      };
      let _0x4f74f5 = _0x517f9b.length;
      _0x4f74f5 || _0x14df9a('');
      for (let _0x466b83 of _0x517f9b) _0x531b2a.qmLek(S, _0x466b83).then(_0x2b4db0 => {
        _0x2b4db0 ? _0x14df9a(_0x466b83): --_0x4f74f5 === 0 && _0x4d501e.PiJhE(_0x14df9a, '');
      });
    }), _0x56c5d3 = new Set(p());
    !_0x376ad4 && _0x399d47.length && (_0x376ad4 = await _0x5aa0ba(_0x399d47.filter(_0x11918d => !_0x56c5d3.has(_0x11918d)))), !_0x376ad4 && _0x399d47.length && (_0x376ad4 = await _0x5aa0ba(_0x399d47.filter(_0x2fea0b => _0x56c5d3.has(_0x2fea0b))));
  }
  return _0x376ad4 && l(s, _0x376ad4), _0x376ad4 !== m && (w?.['remove'](), w = null, T = null), m = _0x376ad4, _0x376ad4;
}
var w = null, T = null;
function E(_0x2db193, _0x1ba1e9 = 20000) {
  const _0x2fa5bd = {
    'uErBU': function(_0x952dce, _0x1f0353) {
      return _0x952dce === _0x1f0353;
    }, 'rpdsQ': function(_0x3201b1, _0x22d161) {
      return _0x3201b1(_0x22d161);
    }
  };
  let _0x10e31a = y();
  return _0x10e31a ? (T || (w = document['createElemen' + 't']('iframe'), w.style.display = 'none', w.src = v() ? new URL('../_rbx/jar.' + 'svg', document.baseURI).href: _0x10e31a + '/_rbx/jar', T = new Promise((_0x401111, _0x36f335) => {
    let _0x39be7b = setTimeout(() => {
      T = null, w?.['remove'](), _0x36f335(Error('the engine a' + 't ' + _0x10e31a + (' didn\'t answ' + 'er')));
    }, _0x1ba1e9);
    window['addEventList' + 'ener']('message', function _0x499334(_0x385c9b) {
      (w && _0x385c9b.source === w['contentWindo' + 'w'] || _0x385c9b.origin === _0x10e31a) && _0x2fa5bd.uErBU(_0x385c9b.data?.['type'], 'jar:ready') && (_0x2fa5bd.rpdsQ(clearTimeout, _0x39be7b), window['removeEventL' + 'istener']('message', _0x499334), _0x401111());
    });
  }), _0x3f7c3a().appendChild(w)), T.then(() => new Promise((_0x51acc6, _0x2eb781) => {
    let _0x2fe75b = Math.random().toString(36).slice(2), _0x3df291 = setTimeout(() => _0x2eb781(Error('the engine s' + 'topped answe' + 'ring')), _0x1ba1e9);
    window['addEventList' + 'ener']('message', function _0x25e245(_0x28b718) {
      (w && _0x28b718.source === w['contentWindo' + 'w'] || _0x28b718.origin === _0x10e31a) && _0x28b718.data?.['type'] === 'jar:reply' && _0x28b718.data.id === _0x2fe75b && (clearTimeout(_0x3df291), window['removeEventL' + 'istener']('message', _0x25e245), _0x51acc6(_0x28b718.data));
    }), w['contentWindo' + 'w'].postMessage({
      ..._0x2db193, 'id': _0x2fe75b
    }, _0x10e31a);
  }))): Promise.reject(Error('jar mode is ' + 'off'));
}
export {
  a, v as i, x as n, C as o, E as r, y as s, _ as t
};

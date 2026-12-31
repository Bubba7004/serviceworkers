var e = /^#[0-9a-f]{6}$/i, t = [['Honey', '#cddc69,#ffc' + '42e'], ['Dusk', '#5b21ff,#ff4' + 'fa3'], ['Lagoon', '#00c2ff,#5a1' + 'bff'], ['Ember', '#ff5a1f,#a80' + '03f'], ['Aurora', '#00d68f,#135' + '5ff'], ['Cherry', '#ff2d55,#4a0' + '018'], ['Midnight', '#1b2a6b,#050' + '60f'], ['Gold', '#ffb300,#8a2' + 'b00'], ['Forest', '#1faa59,#062' + '81a'], ['Cotton', '#ffc2e2,#c5d' + '8ff'], ['Peach', '#ffd9b8,#ffb' + '3c7'], ['Mint', '#c9f7e1,#bfe' + '6ff'], ['Mono', '#4a4a4a,#050' + '505']], n = _0x34eaa8 => _0x34eaa8 <= 0.04045 ? _0x34eaa8 / 12.92: ((_0x34eaa8 + 0.055) / 1.055)**2.4, r = _0x538159 => _0x538159 <= 0.0031308 ? _0x538159 * 12.92: 1.055 * _0x538159**(1 / 2.4) - 0.055;
function i(_0x3717f2) {
  const _0x2535cc = {
    'SUesr': function(_0x230748, _0x22366f) {
      return _0x230748 * _0x22366f;
    }, 'ywQdc': function(_0x271726, _0x21cfa9) {
      return _0x271726 * _0x21cfa9;
    }, 'NfMRL': function(_0x54d522, _0xe9f953) {
      return _0x54d522 + _0xe9f953;
    }, 'kiajJ': function(_0x41d3be, _0x99fc4d) {
      return _0x41d3be + _0x99fc4d;
    }, 'EPxwa': function(_0x3043d6, _0x5ecbe2) {
      return _0x3043d6 * _0x5ecbe2;
    }, 'qdIUj': function(_0x1d7222, _0x3724de) {
      return _0x1d7222 * _0x3724de;
    }
  };
  let[_0x287b9e, _0x35a883, _0x51262e] = [1, 3, 5].map(_0x431ede => n(parseInt(_0x3717f2.slice(_0x431ede, _0x431ede + 2), 16) / 255)), _0x45c58e = Math.cbrt(_0x2535cc.SUesr(0.4122214708, _0x287b9e) + _0x2535cc.ywQdc(0.5363325363, _0x35a883) + 0.0514459929 * _0x51262e), _0x36375c = Math.cbrt(_0x2535cc.NfMRL(0.2119034982 * _0x287b9e + 0.6806995451 * _0x35a883, 0.1073969566 * _0x51262e)), _0x34f02e = Math.cbrt(_0x2535cc.kiajJ(0.0883024619 * _0x287b9e + _0x2535cc.EPxwa(0.2817188376, _0x35a883), 0.6299787005 * _0x51262e));
  return[0.2104542553 * _0x45c58e + 0.793617785 * _0x36375c - 0.0040720468 * _0x34f02e, _0x2535cc.NfMRL(1.9779984951 * _0x45c58e - _0x2535cc.SUesr(2.428592205, _0x36375c), 0.4505937099 * _0x34f02e), _0x2535cc.qdIUj(0.0259040371, _0x45c58e) + 0.7827717662 * _0x36375c - 0.808675766 * _0x34f02e];
}
function a([_0x5dd559, _0x553f84, _0x1960c6]) {
  const _0x56700d = {
    'rwDPQ': function(_0x4e2890, _0x5be760) {
      return _0x4e2890**_0x5be760;
    }, 'SKHLL': function(_0x2defaa, _0x37503f) {
      return _0x2defaa + _0x37503f;
    }, 'IjMBh': function(_0x5ef060, _0x32a1cc) {
      return _0x5ef060 * _0x32a1cc;
    }, 'HSBsL': function(_0x2c9d63, _0x5ccdc4) {
      return _0x2c9d63 + _0x5ccdc4;
    }, 'ZyNup': function(_0x2585ee, _0x2edecb) {
      return _0x2585ee * _0x2edecb;
    }
  };
  let _0x4fc31f = _0x56700d.rwDPQ(_0x56700d.SKHLL(_0x5dd559 + 0.3963377774 * _0x553f84, 0.2158037573 * _0x1960c6), 3), _0x106995 = (_0x5dd559 - 0.1055613458 * _0x553f84 - 0.0638541728 * _0x1960c6)**3, _0x279d7e = (_0x5dd559 - 0.0894841775 * _0x553f84 - _0x56700d.IjMBh(1.291485548, _0x1960c6))**3;
  return[4.0767416621 * _0x4fc31f - 3.3077115913 * _0x106995 + 0.2309699292 * _0x279d7e, _0x56700d.HSBsL(-1.2684380046 * _0x4fc31f, 2.6097574011 * _0x106995) - 0.3413193965 * _0x279d7e, -0.0041960863 * _0x4fc31f - _0x56700d.ZyNup(0.7034186147, _0x106995) + 1.707614701 * _0x279d7e];
}
function o(_0x2b737a) {
  let[_0x4405e9, _0x215d4a, _0x56fc54] = _0x2b737a, _0xb4a244 = a([_0x4405e9, _0x215d4a, _0x56fc54]);
  for (let _0x36f41a = 0; _0x36f41a < 40 && _0xb4a244.some(_0x5d8c11 => _0x5d8c11 < -0.0005 || _0x5d8c11 > 1.0005); _0x36f41a++) _0x215d4a *= 0.95, _0x56fc54 *= 0.95, _0xb4a244 = a([_0x4405e9, _0x215d4a, _0x56fc54]);
  return '#' + _0xb4a244.map(_0x20d06c => Math.round(r(Math.min(1, Math.max(0, _0x20d06c))) * 255).toString(16).padStart(2, '0')).join('');
}
var s = 0.6, c = _0x1a1665 => [1, 3, 5].map(_0x372d28 => parseInt(_0x1a1665.slice(_0x372d28, _0x372d28 + 2), 16)), l = (_0x115dd1, _0x1a2275) => c(_0x115dd1).map(_0x1156c0 => Math.round(_0x1156c0 * 0.4 + _0x1a2275 * s));
function u(_0x2be4ad) {
  const _0x293158 = {
    'rsGJK': function(_0x11f820, _0x2b79b1) {
      return _0x11f820(_0x2b79b1);
    }
  };
  let[_0x556737, _0x1a4aeb] = _0x293158.rsGJK(String, _0x2be4ad || '').split(',');
  return e.test(_0x556737) && e.test(_0x1a4aeb || '') ? [_0x556737, _0x1a4aeb]: null;
}
function d(_0x561307) {
  const _0xed93c0 = {
    'qDJhU': function(_0x5da8ee, _0x5e26a9) {
      return _0x5da8ee(_0x5e26a9);
    }, 'OviPu': function(_0x126a3e, _0x9ef8c7) {
      return _0x126a3e / _0x9ef8c7;
    }, 'rvdDj': function(_0x395199, _0x395ba1) {
      return _0x395199 + _0x395ba1;
    }
  };
  let _0x3aeede = _0xed93c0.qDJhU(u, _0x561307);
  if (!_0x3aeede) return null;
  let[_0x1fc968, _0x3cd949] = _0x3aeede, [_0x3f0211, _0x56bb1d] = _0x3aeede.map(i), _0x5e016b = _0xed93c0.OviPu(_0xed93c0.rvdDj(_0x3f0211[0], _0x56bb1d[0]), 2) > 0.72, [_0x2c23dd, _0x1bd88c] = _0x3aeede.map(_0x4f1114 => l(_0x4f1114, _0x5e016b ? 255: 0)), _0x305a6e = _0x2dc5a3 => 'rgb(' + _0x2dc5a3.map(Math.round).join(',') + ')', _0x2b0dfd = o([Math.min(_0x3f0211[0], _0x5e016b ? 0.36: 0.52), _0x3f0211[1], _0x3f0211[2]]);
  return {
    'light': _0x5e016b, 'vars': {
      '--pt-edge': 'linear-gradi' + 'ent(180deg, ' + _0x1fc968 + ', ' + _0x3cd949 + ')', '--pt-in': 'linear-gradi' + 'ent(180deg, ' + _0x305a6e(_0x2c23dd) + ', ' + _0x305a6e(_0x1bd88c) + ')', '--pt-ring': _0x305a6e(_0x2c23dd.map((_0x1760e2, _0x424fe5) => _0x1760e2 * 0.75 + _0x1bd88c[_0x424fe5] * 0.25)), '--pt-ink': _0x5e016b ? '0,0,0': '255,255,255', '--pt-box': '255,255,255', '--pt-box-a': _0x5e016b ? '.42': '.07', '--pt-button': _0x2b0dfd
    }
  };
}
var f = ['--pt-edge', '--pt-in', '--pt-ring', '--pt-ink', '--pt-box', '--pt-box-a', '--pt-button'];
function p(_0x45d67a, _0x444729) {
  let _0x10bc9f = d(_0x444729);
  _0x45d67a.classList.toggle('themed', !!_0x10bc9f), _0x45d67a.classList.toggle('themed-light', !!_0x10bc9f?.['light']);
  for (let _0x10dfde of f) _0x10bc9f ? _0x45d67a.style.setProperty(_0x10dfde, _0x10bc9f.vars[_0x10dfde]): _0x45d67a.style['removeProper' + 'ty'](_0x10dfde);
}
var m = _0x182de9 => u(_0x182de9)?.[0] || null;
function h(_0x74f8ff, _0x27d13e, _0x239d3a) {
  const _0x186b1d = {
    'dcFIC': function(_0x4129c3, _0x3b52c3) {
      return _0x4129c3(_0x3b52c3);
    }
  };
  if (_0x186b1d.dcFIC(d, _0x27d13e)?.['light'] && _0x239d3a.length && _0x239d3a.every(_0xfafa5a => /^#[0-9a-f]{6}$/i.test(_0xfafa5a) && [1, 3, 5].every(_0x309cd0 => parseInt(_0xfafa5a.slice(_0x309cd0, _0x309cd0 + 2), 16) > 225))) {
    for (let _0x533bab of['color', 'backgroundIm' + 'age', 'webkitBackgr' + 'oundClip', 'backgroundCl' + 'ip', 'webkitTextFi' + 'llColor']) _0x74f8ff.style[_0x533bab] = '';
    _0x74f8ff.classList.remove('name-shine', 'name-glow');
  }
}
var g = (_0x243016, _0x43aca6) => (_0x43aca6?.['gradient'] || [_0x43aca6?.['color'] || _0x243016?.['color'], _0x43aca6?.['color'] ? null: _0x243016?.['color2']]).filter(Boolean), _ = (_0x5383b2, _0x495c17 = !1) => '/api/chat/sh' + 'op-assets/fr' + 'ames/' + _0x5383b2 + (_0x495c17 ? '-still': '') + '.webp';
function v(_0x38f954, _0x8af535) {
  let _0x45b113 = !!_0x8af535 && /^[a-z0-9-]+$/['test'](_0x8af535);
  _0x38f954.classList.toggle('framed', _0x45b113), _0x45b113 ? _0x38f954.style.setProperty('--pt-frame', 'url(' + _(_0x8af535) + ')'): _0x38f954.style['removeProper' + 'ty']('--pt-frame');
}
function y(_0x239a52) {
  (_0x239a52['_effectTimer' + 's'] || []).forEach(clearTimeout), _0x239a52['_effectTimer' + 's'] = [], _0x239a52._effectToken = (_0x239a52._effectToken || 0) + 1;
}
function b(_0xc42e42) {
  if (!_0xc42e42) return Promise.resolve();
  let _0x1585f4 = new Image();
  return _0x1585f4.src = _0xc42e42.src, _0x1585f4.decode()['catch'](() => {});
}
function x(_0x9d0181, _0x184fac, _0x4b2e05) {
  const _0x3d1524 = {
    'TnXAD': function(_0x586ee6, _0x13abee) {
      return _0x586ee6 === _0x13abee;
    }, 'zNzBy': function(_0x11e32a, _0x24fb6f, _0x412983) {
      return _0x11e32a(_0x24fb6f, _0x412983);
    }
  };
  _0x9d0181._effectToken === _0x4b2e05 && (_0x9d0181.style.opacity = '1', _0x9d0181.src = _0x184fac.src, _0x9d0181['_effectTimer' + 's'].push(setTimeout(() => {
    _0x3d1524.TnXAD(_0x9d0181._effectToken, _0x4b2e05) && (_0x9d0181.style.opacity = '0', _0x9d0181['_effectTimer' + 's'].push(_0x3d1524.zNzBy(setTimeout, () => x(_0x9d0181, _0x184fac, _0x4b2e05), _0x184fac.loopDelay || 0)));
  }, _0x184fac.duration)));
}
async function S(_0x3da3f5, _0x414bf1) {
  y(_0x3da3f5);
  let _0x5a2d63 = _0x414bf1?.['profile_effe' + 'ct_layers'];
  if (!_0x5a2d63 || !_0x5a2d63.length) {
    _0x3da3f5.hidden = !0, _0x3da3f5['removeAttrib' + 'ute']('src');
    return;
  }
  let _0x347ded = _0x5a2d63[0].light === void 0 ? _0x5a2d63[0].src.includes('/shop-assets' + '/fx/'): !!_0x5a2d63[0].light;
  _0x3da3f5.classList.toggle('is-light', _0x347ded);
  let _0x296b6c = _0x3da3f5._effectToken, _0x4de279 = _0x5a2d63.find(_0x51a495 => !_0x51a495.loop), _0x5396fc = _0x5a2d63.find(_0x58dbd3 => _0x58dbd3.loop);
  _0x3da3f5.hidden = !0;
  let _0x5ef18d = b(_0x5396fc);
  await(_0x4de279 ? b(_0x4de279): _0x5ef18d), _0x3da3f5._effectToken === _0x296b6c && (_0x3da3f5.hidden = !1, _0x3da3f5.style.opacity = '1', _0x4de279 ? (_0x3da3f5.src = _0x4de279.src, _0x3da3f5['_effectTimer' + 's'].push(setTimeout(() => {
    if (_0x3da3f5._effectToken === _0x296b6c && (_0x3da3f5.style.opacity = '0', _0x5396fc)) {
      let _0x57e3cb = Math.max(0, _0x5396fc.start - _0x4de279.duration);
      _0x3da3f5['_effectTimer' + 's'].push(setTimeout(() => x(_0x3da3f5, _0x5396fc, _0x296b6c), _0x57e3cb));
    }
  }, _0x4de279.duration))): _0x5396fc && _0x3da3f5['_effectTimer' + 's'].push(setTimeout(() => x(_0x3da3f5, _0x5396fc, _0x296b6c), _0x5396fc.start || 0)));
}
var C = new Set(['Compagnon', 'Ribes', 'Sinistre']);
function w(_0x4a22b7) {
  const _0x223ce7 = {
    'wXPtc': function(_0x574c72, _0x37813) {
      return _0x574c72(_0x37813);
    }
  };
  if (C.has(_0x4a22b7)) return;
  C.add(_0x4a22b7);
  let _0x502993 = document['createElemen' + 't']('link');
  _0x502993.rel = 'stylesheet', _0x502993.href = 'https://font' + 's.googleapis' + '.com/css2?fa' + 'mily=' + _0x223ce7.wXPtc(encodeURIComponent, _0x4a22b7) + ('&display=swa' + 'p'), document.head.appendChild(_0x502993);
}
var T = {
  'shine': ['name-shine'], 'glow': ['name-glow'], 'radiant': ['name-shine', 'name-glow']
}, E = '#c9c9c9';
function D(_0x3a479f, _0x466fd3, _0x2abd65, _0x235c0a) {
  _0x3a479f.classList.remove('name-shine', 'name-glow'), _0x3a479f.style.fontFamily = '', _0x3a479f.style['fontSynthesi' + 's'] = '', _0x3a479f.style['removeProper' + 'ty']('--name-fill'), _0x3a479f.style['removeProper' + 'ty']('--name-tint'), _0x466fd3?.['font'] && (w(_0x466fd3.font), _0x3a479f.style.fontFamily = '"' + _0x466fd3.font + ('", "Inter", ' + 'sans-serif'), _0x3a479f.style['fontSynthesi' + 's'] = 'none');
  let _0x3f67a0 = T[_0x466fd3?.['effect']];
  _0x3f67a0 && (_0x3a479f.classList.add(..._0x3f67a0), _0x3a479f.style.setProperty('--name-fill', _0x2abd65), _0x3a479f.style.setProperty('--name-tint', _0x235c0a || '#ffffff'));
}
function O(_0x3cd201, _0x23142b) {
  if (_0x3cd201) return 'linear-gradi' + 'ent(90deg, ' + _0x3cd201.join(', ') + ')';
  let _0x107cbb = _0x23142b || E;
  return 'linear-gradi' + 'ent(' + _0x107cbb + ', ' + _0x107cbb + ')';
}
export {
  t as a, _ as c, h as d, m as f, y as i, g as l, O as n, v as o, d as p, S as r, p as s, D as t, u
};

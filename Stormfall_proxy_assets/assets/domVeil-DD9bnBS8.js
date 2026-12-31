0, (function() {
  const _0x4999e2 = {
    'LjOtV': function(_0x252c56, _0x3ebbd9) {
      return _0x252c56 === _0x3ebbd9;
    }, 'qzCfc': function(_0x5595cd, _0x137e3f, _0x464c08) {
      return _0x5595cd(_0x137e3f, _0x464c08);
    }
  };
  let _0x1ec5b2 = document['createElemen' + 't']('link').relList;
  if (_0x1ec5b2 && _0x1ec5b2.supports && _0x1ec5b2.supports('modulepreloa' + 'd')) return;
  for (let _0x455e6c of document['querySelecto' + 'rAll']('link[rel="mo' + 'dulepreload"' + ']')) _0xd15f2e(_0x455e6c);
  new MutationObserver(_0x2e31b7 => {
    for (let _0x49f16c of _0x2e31b7) if (_0x49f16c.type === 'childList') {
      for (let _0x41a71f of _0x49f16c.addedNodes) _0x41a71f.tagName === 'LINK' && _0x41a71f.rel === 'modulepreloa' + 'd' && _0xd15f2e(_0x41a71f);
    }
  }).observe(document, {
    'childList': !0, 'subtree': !0
  });
  function _0x249c57(_0x126b68) {
    let _0x120f6b = {};
    return _0x126b68.integrity && (_0x120f6b.integrity = _0x126b68.integrity), _0x126b68['referrerPoli' + 'cy'] && (_0x120f6b['referrerPoli' + 'cy'] = _0x126b68['referrerPoli' + 'cy']), _0x120f6b.credentials = _0x4999e2.LjOtV(_0x126b68.crossOrigin, 'use-credenti' + 'als') ? 'include': _0x126b68.crossOrigin === 'anonymous' ? 'omit': 'same-origin', _0x120f6b;
  }
  function _0xd15f2e(_0x5236ac) {
    if (_0x5236ac.ep) return;
    _0x5236ac.ep = !0;
    let _0x131a9b = _0x249c57(_0x5236ac);
    _0x4999e2.qzCfc(fetch, _0x5236ac.href, _0x131a9b);
  }
}());
var e = 'off', t = 'http://www.w' + '3.org/1999/x' + 'html';
function n(_0x2dccf2) {
  let _0x395aeb = document['documentElem' + 'ent'];
  return _0x395aeb && _0x395aeb.namespaceURI === 'http://www.w' + '3.org/2000/s' + 'vg' ? document['createElemen' + 'tNS'](t, _0x2dccf2): document['createElemen' + 't'](_0x2dccf2);
}
function r() {
  if (document.body) return document.body;
  let _0x331811 = document['querySelecto' + 'r'] && document['querySelecto' + 'r']('foreignObjec' + 't');
  return _0x331811 && _0x331811['firstElement' + 'Child'] ? _0x331811['firstElement' + 'Child']: document['documentElem' + 'ent'];
}
var i = new WeakMap(), a = 0, o = 0, s = {
  'enabled': !1, 'passes': 0, 'veiled': 0, 'rules': 0
};
typeof window < 'u' && (window['__ACHROMA_VE' + 'IL__'] = s);
function c(_0x210ab6) {
  const _0x4befc7 = {
    'RziOn': function(_0x5854bb, _0xad7b7b) {
      return _0x5854bb !== _0xad7b7b;
    }
  };
  let _0x147a8a = '';
  return _0x210ab6.fontStyle && _0x210ab6.fontStyle !== 'normal' && (_0x147a8a += _0x210ab6.fontStyle + ' '), _0x210ab6.fontVariant && _0x210ab6.fontVariant !== 'normal' && (_0x147a8a += _0x210ab6.fontVariant + ' '), _0x210ab6.fontWeight && _0x210ab6.fontWeight !== '400' && (_0x147a8a += _0x210ab6.fontWeight + ' '), _0x210ab6.fontStretch && _0x210ab6.fontStretch !== '100%' && _0x4befc7.RziOn(_0x210ab6.fontStretch, 'normal') && (_0x147a8a += _0x210ab6.fontStretch + ' '), _0x147a8a += (_0x210ab6.fontSize || '16px') + ' ', _0x147a8a += _0x210ab6.fontFamily || 'sans-serif', _0x147a8a.trim();
}
function l(_0x502cdf, _0x937a21) {
  const _0x51e249 = {
    'AKUWi': function(_0x50ec72, _0x26117b) {
      return _0x50ec72 === _0x26117b;
    }
  };
  return!_0x937a21 || _0x937a21 === 'none' ? _0x502cdf: _0x937a21 === 'uppercase' ? _0x502cdf.toUpperCase(): _0x937a21 === 'lowercase' ? _0x502cdf.toLowerCase(): _0x51e249.AKUWi(_0x937a21, 'capitalize') ? _0x502cdf.replace(/(^|\s)(\S)/g, (_0x3b1fe9, _0x1dd1c3, _0x5eb5d0) => _0x1dd1c3 + _0x5eb5d0.toUpperCase()): _0x502cdf;
}
function u(_0x781981, _0x215389, _0x1cbadf, _0x384ff2, _0x186390) {
  const _0x581003 = {
    'szWBr': function(_0x10c77e, _0x5d3efc) {
      return _0x10c77e !== _0x5d3efc;
    }, 'WOizB': function(_0x42eef9, _0x3898d8) {
      return _0x42eef9 in _0x3898d8;
    }
  };
  let _0xddce4a = n('canvas'), _0x11285d = Math.min(window['devicePixelR' + 'atio'] || 1, 2);
  _0xddce4a.width = Math.max(1, Math.ceil(_0x1cbadf * _0x11285d)), _0xddce4a.height = Math.max(1, Math.ceil(_0x384ff2 * _0x11285d)), _0xddce4a.style.width = _0x1cbadf + 'px', _0xddce4a.style.height = _0x384ff2 + 'px';
  let _0x400847 = _0xddce4a.getContext('2d');
  _0x400847.scale(_0x11285d, _0x11285d), _0x400847.font = c(_0x215389), _0x400847.textBaseline = 'alphabetic', _0x400847.textAlign = 'left', _0x400847.fillStyle = _0x215389['webkitTextFi' + 'llColor'] && _0x581003.szWBr(_0x215389['webkitTextFi' + 'llColor'], _0x215389.color) ? _0x215389['webkitTextFi' + 'llColor']: _0x215389.color;
  let _0x4225e5 = _0x215389['letterSpacin' + 'g'] === 'normal' ? 0: parseFloat(_0x215389['letterSpacin' + 'g']) || 0;
  if (_0x4225e5 && _0x581003.WOizB('letterSpacin' + 'g', _0x400847)) _0x400847['letterSpacin' + 'g'] = _0x4225e5 + 'px', _0x400847.fillText(_0x781981, 0, _0x186390);
  else {
    if (_0x4225e5) {
      let _0x48c3e8 = 0;
      for (let _0x22d4fb of _0x781981) _0x400847.fillText(_0x22d4fb, _0x48c3e8, _0x186390), _0x48c3e8 += _0x400847.measureText(_0x22d4fb).width + _0x4225e5;
    } else _0x400847.fillText(_0x781981, 0, _0x186390);
  }
  return _0xddce4a;
}
var d = null, f = null, p = !1, m = new Map(), h = '_q' + Math.random().toString(36).slice(2, 8) + '_', g = 0, _ = ['[data-veil-t' + 'ext]::before' + '{content:att' + 'r(data-veil-' + 'text)}', '.va{position' + ':absolute!im' + 'portant;widt' + 'h:1px!import' + 'ant;height:1' + 'px!important' + ';margin:-1px' + '!important;', 'padding:0!im' + 'portant;bord' + 'er:0!importa' + 'nt;overflow:' + 'hidden!impor' + 'tant;clip:re' + 'ct(0 0 0 0)!' + 'important;', 'clip-path:in' + 'set(50%)!imp' + 'ortant;white' + '-space:nowra' + 'p!important;' + 'pointer-even' + 'ts:none!impo' + 'rtant}'].join('');
function v() {
  d || (d = n('style'), d.setAttribute('data-x', ''), d.textContent = _, (document.head || r()).appendChild(d), f = d.sheet, p = !!(f && f.insertRule));
}
function y(_0x5cf7b8) {
  const _0x17825d = {
    'tFnml': function(_0x3f200c, _0x9af847) {
      return _0x3f200c < _0x9af847;
    }, 'snuOA': function(_0x11d7d0, _0x3cf3a5) {
      return _0x11d7d0 === _0x3cf3a5;
    }
  };
  let _0x2d9083 = '"';
  for (let _0x2ccf17 of _0x5cf7b8) {
    let _0x52a929 = _0x2ccf17.codePointAt(0);
    _0x2d9083 += _0x2ccf17 === '"' || _0x2ccf17 === '\\' ? '\\' + _0x2ccf17: _0x17825d.tFnml(_0x52a929, 32) || _0x17825d.snuOA(_0x52a929, 127) ? '\\' + _0x52a929.toString(16) + ' ': _0x2ccf17;
  }
  return _0x2d9083 + '"';
}
function b(_0x1fa065) {
  const _0x47fd0e = {
    'avqlS': function(_0x5b8a1f, _0x5cd3a6) {
      return _0x5b8a1f + _0x5cd3a6;
    }, 'BKecF': function(_0x2f5546, _0x538266) {
      return _0x2f5546(_0x538266);
    }
  };
  if (p) {
    let _0x380856 = m.get(_0x1fa065);
    if (_0x380856) return {
      'cls': _0x380856, 'cssOk': !0
    };
    let _0x36b2f5 = h + ++g;
    try {
      return f.insertRule('.' + _0x36b2f5 + ('{all:unset!i' + 'mportant}'), f.cssRules.length), f.insertRule(_0x47fd0e.avqlS('.', _0x36b2f5) + ('::before{con' + 'tent:') + _0x47fd0e.BKecF(y, _0x1fa065) + ' !important}', f.cssRules.length), m.set(_0x1fa065, _0x36b2f5), o += 1, s.rules = o, {
        'cls': _0x36b2f5, 'cssOk': !0
      };
    } catch {
      p = !1;
    }
  }
  return {
    'cls': null, 'cssOk': !1
  };
}
function x(_0x188f10) {
  let _0x1ef966 = [];
  for (let _0x1b8d1e of _0x188f10.childNodes) _0x1b8d1e.nodeType === 3 && _0x1ef966.push(_0x1b8d1e);
  return _0x1ef966;
}
function S(_0x31dc04) {
  let _0x522fc9 = document.createRange();
  _0x522fc9['selectNodeCo' + 'ntents'](_0x31dc04);
  let _0x102d86 = Array.from(_0x522fc9['getClientRec' + 'ts']()).filter(_0xd7ec76 => _0xd7ec76.width > 0 || _0xd7ec76.height > 0);
  return _0x522fc9.detach && _0x522fc9.detach(), _0x102d86;
}
function C(_0x25beb8) {
  return!_0x25beb8 || _0x25beb8.nodeType !== 1 ? !1: !!(_0x25beb8.offsetWidth || _0x25beb8.offsetHeight || _0x25beb8['getClientRec' + 'ts']().length);
}
function w(_0x35438d, _0x37eecd, _0x104870) {
  const _0x9c1a8 = {
    'FqfaT': function(_0x30d5c9, _0x3fa778) {
      return _0x30d5c9 + _0x3fa778;
    }, 'jDqKs': function(_0xdbc0d3, _0x352f8b) {
      return _0xdbc0d3 + _0x352f8b;
    }, 'pbfsy': function(_0x179aa1, _0x48ce8e) {
      return _0x179aa1 + _0x48ce8e;
    }
  };
  let _0x54ef50 = i.get(_0x37eecd), _0x5a97a0 = _0x37eecd.nodeValue, _0x369541 = !!(_0x54ef50 && _0x5a97a0 === ''), _0x18b50f = _0x369541 ? _0x54ef50.text: _0x5a97a0;
  if (!_0x18b50f || !_0x18b50f.trim() || _0x369541 && _0x104870.mode !== 'canvas' && _0x54ef50.carrier && _0x54ef50.carrier.parentNode === _0x35438d || _0x369541 && !_0x54ef50.carrier && !C(_0x35438d)) return null;
  let _0x2e0686 = getComputedStyle(_0x35438d), _0x4ff9e9 = l(_0x18b50f, _0x2e0686['textTransfor' + 'm']), _0x4a8633 = _0x9c1a8.FqfaT(_0x9c1a8.jDqKs(_0x9c1a8.pbfsy(_0x4ff9e9 + '|', _0x2e0686.fontSize), '|') + _0x2e0686.fontFamily + '|' + _0x2e0686.fontWeight + '|' + _0x2e0686.color + '|' + _0x2e0686['letterSpacin' + 'g'] + '|', _0x2e0686.textAlign) + '|' + _0x2e0686['textTransfor' + 'm'];
  return _0x54ef50 && _0x369541 && _0x54ef50.sig === _0x4a8633 && _0x54ef50.carrier && _0x54ef50.carrier.isConnected && _0x35438d.contains(_0x54ef50.carrier) ? null: {
    'el': _0x35438d, 'node': _0x37eecd, 'prev': _0x54ef50, 'blanked': _0x369541, 'text': _0x18b50f, 'shown': _0x4ff9e9, 'sig': _0x4a8633, 'cs': _0x2e0686, 'rendered': C(_0x35438d)
  };
}
function T(_0x468780, _0x541e6c) {
  const _0x1c1f97 = {
    'TKEnY': function(_0x18020e, _0x2ace8e) {
      return _0x18020e(_0x2ace8e);
    }, 'BPxsd': function(_0x31b33d, _0x576446) {
      return _0x31b33d * _0x576446;
    }, 'nRrop': function(_0x75da4d, _0x481b13) {
      return _0x75da4d / _0x481b13;
    }, 'CUkqM': function(_0x88046, _0x30ea29) {
      return _0x88046(_0x30ea29);
    }
  };
  let {
    el: _0x40d7b0, node: _0x20a7bf, prev: _0x5f3e64, blanked: _0x2869e6, text: _0x4f28a3, shown: _0x1cfb00, sig: _0x52c94b, cs: _0x624d43, rendered: _0x534723
  }
  = _0x468780;
  if (_0x5f3e64 && (_0x5f3e64.carrier && _0x5f3e64.carrier.parentNode && _0x5f3e64.carrier.parentNode.removeChild(_0x5f3e64.carrier), _0x5f3e64.a11y && _0x5f3e64.a11y.parentNode && _0x5f3e64.a11y.parentNode.removeChild(_0x5f3e64.a11y)), !_0x534723) return _0x2869e6 || (_0x20a7bf.nodeValue = '', i.set(_0x20a7bf, {
    'text': _0x4f28a3, 'shown': _0x1cfb00, 'sig': _0x52c94b, 'rects': null, 'carrier': null, 'a11y': null
  })), !1;
  let _0x44b986 = _0x541e6c.mode === 'canvas', _0x1d0726 = null;
  if (_0x44b986 && (_0x1d0726 = _0x2869e6 ? _0x5f3e64.rects: S(_0x20a7bf), !_0x1d0726 || !_0x1d0726.length)) return _0x20a7bf.nodeValue = '', i.set(_0x20a7bf, {
    'text': _0x4f28a3, 'shown': _0x1cfb00, 'sig': _0x52c94b, 'rects': null, 'carrier': null, 'a11y': null
  }), !1;
  let _0x36db1c, _0x2f55a8 = null;
  if (_0x44b986 && _0x1d0726.length <= 1) {
    let _0xa48f40 = n('canvas').getContext('2d');
    _0xa48f40.font = c(_0x624d43);
    let _0x1996d6 = _0xa48f40.measureText(_0x1cfb00), _0x5d43ba = _0x1c1f97.TKEnY(parseFloat, _0x624d43.fontSize) || 16, _0x4d7186 = _0x1996d6['fontBounding' + 'BoxAscent'] || _0x1996d6['actualBoundi' + 'ngBoxAscent'] || _0x1c1f97.BPxsd(_0x5d43ba, 0.8), _0x25c345 = _0x1996d6['fontBounding' + 'BoxDescent'] || _0x1996d6['actualBoundi' + 'ngBoxDescent'] || _0x5d43ba * 0.2, _0x381b7f = Math.max(1, Math.ceil(_0x1996d6.width + 1)), _0x460b6e = parseFloat(_0x624d43.lineHeight) || _0x5d43ba * 1.2, _0x2f7d32 = Math.max(1, Math.ceil(_0x460b6e));
    _0x36db1c = u(_0x1cfb00, _0x624d43, _0x381b7f, _0x2f7d32, _0x1c1f97.nRrop(_0x2f7d32 - (_0x4d7186 + _0x25c345), 2) + _0x4d7186), _0x36db1c.setAttribute('aria-hidden', 'true'), _0x36db1c.setAttribute('data-v', '1'), _0x36db1c.style.display = 'inline-block', _0x36db1c.style['verticalAlig' + 'n'] = _0x624d43['verticalAlig' + 'n'] || 'baseline', _0x36db1c.style.overflow = 'hidden', _0x36db1c.style.maxWidth = 'none';
    let _0x324ec9 = b(_0x1cfb00);
    _0x2f55a8 = _0x1c1f97.CUkqM(n, 'span'), _0x2f55a8.className = (_0x324ec9.cls ? _0x324ec9.cls + ' ': '') + 'va', _0x324ec9.cssOk || _0x2f55a8.setAttribute('data-veil-te' + 'xt', _0x1cfb00), _0x2f55a8.setAttribute('data-v', '1');
  } else {
    let _0x53472f = b(_0x1cfb00);
    _0x36db1c = n('span'), _0x36db1c.className = _0x53472f.cls || '', _0x53472f.cssOk || _0x36db1c.setAttribute('data-veil-te' + 'xt', _0x1cfb00), _0x36db1c.setAttribute('data-v', '1');
  }
  return _0x40d7b0.insertBefore(_0x36db1c, _0x20a7bf), _0x2f55a8 && _0x40d7b0.insertBefore(_0x2f55a8, _0x20a7bf), _0x20a7bf.nodeValue = '', a += 1, i.set(_0x20a7bf, {
    'text': _0x4f28a3, 'shown': _0x1cfb00, 'sig': _0x52c94b, 'rects': _0x1d0726, 'carrier': _0x36db1c, 'a11y': _0x2f55a8
  }), !0;
}
function E(_0x99602c) {
  const _0x172f6b = {
    'bETeW': function(_0x4b0e0d, _0x12023f) {
      return _0x4b0e0d === _0x12023f;
    }
  };
  if (!_0x99602c || !_0x99602c['querySelecto' + 'rAll']) return 0;
  let _0xa6f098 = _0x99602c['querySelecto' + 'rAll']('[data-v]'), _0x18f195 = 0;
  for (let _0x2f4db7 = 0; _0x2f4db7 < _0xa6f098.length; _0x2f4db7 += 1) {
    let _0x4f3c7a = _0xa6f098[_0x2f4db7], _0x26c462 = _0x4f3c7a.nextSibling;
    _0x26c462 && _0x26c462.nodeType === 1 && _0x172f6b.bETeW(_0x26c462.getAttribute('data-v'), '1') && !i.get(_0x26c462.nextSibling) && (_0x26c462 = _0x26c462.nextSibling);
    let _0x56cfbb = _0x26c462 && _0x26c462.nodeType === 3 ? i.get(_0x26c462): null;
    _0x56cfbb && _0x56cfbb.carrier === _0x4f3c7a || _0x4f3c7a.parentNode && (_0x4f3c7a.parentNode.removeChild(_0x4f3c7a), _0x18f195 += 1);
  }
  return _0x18f195;
}
var D = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'CANVAS', 'SVG', 'IFRAME', 'TITLE']);
function O(_0x2db6ec) {
  let _0x4f88f5 = _0x2db6ec && _0x2db6ec.tagName;
  return!_0x4f88f5 || D.has(_0x4f88f5.toUpperCase());
}
function k(_0x2a2a0a, _0x19fcbe, _0x5b6bc8) {
  if (_0x2a2a0a && _0x2a2a0a.nodeType === 1 && _0x2a2a0a.isConnected && !(_0x2a2a0a.dataset && _0x2a2a0a.dataset.veil === e) && !O(_0x2a2a0a)) for (let _0x4f5306 of x(_0x2a2a0a)) {
    let _0x10255d = w(_0x2a2a0a, _0x4f5306, _0x19fcbe);
    _0x10255d && _0x5b6bc8.push(_0x10255d);
  }
}
var A = ['alt', 'title', 'aria-label', 'aria-descrip' + 'tion', 'aria-valuete' + 'xt', 'aria-roledes' + 'cription', 'data-mw'];
function j(_0x322ff1) {
  const _0x1d3164 = {
    'MfZDd': function(_0x50f896, _0x3f90eb) {
      return _0x50f896 < _0x3f90eb;
    }
  };
  for (let _0x1696d4 = 0; _0x1d3164.MfZDd(_0x1696d4, A.length); _0x1696d4 += 1) {
    let _0x590d86 = A[_0x1696d4];
    _0x322ff1.hasAttribute(_0x590d86) && _0x322ff1['removeAttrib' + 'ute'](_0x590d86);
  }
}
function M() {
  if (!document['querySelecto' + 'rAll']) return;
  let _0x5b506a = document['querySelecto' + 'rAll']('meta[name],m' + 'eta[property' + ']');
  for (let _0x1da4b0 = 0; _0x1da4b0 < _0x5b506a.length; _0x1da4b0 += 1) {
    let _0x14a5a1 = _0x5b506a[_0x1da4b0], _0x5da6bc = (_0x14a5a1.getAttribute('name') || _0x14a5a1.getAttribute('property') || '').toLowerCase();
    /(^|:)(description|title)$/['test'](_0x5da6bc) && _0x14a5a1.hasAttribute('content') && _0x14a5a1['removeAttrib' + 'ute']('content');
  }
}
function N() {
  let _0x517dd7 = document['querySelecto' + 'r'] && document['querySelecto' + 'r']('title');
  if (!_0x517dd7) return 0;
  let _0x29a7b6 = 0;
  for (let _0x1a9fa9 of x(_0x517dd7)) {
    let _0x137495 = i.get(_0x1a9fa9), _0x4ae918 = !!(_0x137495 && _0x1a9fa9.nodeValue === ''), _0x1f81fd = _0x4ae918 ? _0x137495.text: _0x1a9fa9.nodeValue;
    _0x1f81fd && _0x1f81fd.trim() && (_0x4ae918 || (_0x1a9fa9.nodeValue = '', i.set(_0x1a9fa9, {
      'text': _0x1f81fd, 'shown': _0x1f81fd, 'sig': '', 'rects': null, 'carrier': null, 'a11y': null
    })), _0x29a7b6 += 1);
  }
  return _0x29a7b6;
}
function P(_0x34d235, _0x69f0de) {
  const _0x44edd9 = {
    'BqjEE': function(_0x4dbcb6, _0x2bd9cd) {
      return _0x4dbcb6(_0x2bd9cd);
    }, 'dxzmb': function(_0x3ccb47, _0x32feec) {
      return _0x3ccb47(_0x32feec);
    }, 'hZOVC': function(_0x549806) {
      return _0x549806();
    }
  };
  let _0x2c240d = _0x34d235 || r();
  if (!_0x2c240d) return 0;
  v(), _0x69f0de && _0x69f0de.maskTitle && N(), _0x69f0de && _0x69f0de.scrubAttrs && M();
  let _0x59e7e1 = [], _0x3b0ee9 = _0x376392 => {
    if (_0x376392.nodeType !== 1 || (_0x69f0de && _0x69f0de.scrubAttrs && j(_0x376392), _0x44edd9.BqjEE(O, _0x376392)) || _0x376392.dataset && _0x376392.dataset.veil === e) return;
    _0x59e7e1.push(_0x376392);
    let _0x4eefa5 = _0x376392.childNodes;
    for (let _0x281ce4 = 0; _0x281ce4 < _0x4eefa5.length; _0x281ce4 += 1) _0x4eefa5[_0x281ce4].nodeType === 1 && _0x3b0ee9(_0x4eefa5[_0x281ce4]);
  };
  _0x44edd9.BqjEE(_0x3b0ee9, _0x2c240d);
  let _0x525646 = [];
  for (let _0x2e11a5 = 0; _0x2e11a5 < _0x59e7e1.length; _0x2e11a5 += 1) k(_0x59e7e1[_0x2e11a5], _0x69f0de, _0x525646);
  let _0x1b66b5 = 0;
  for (let _0x511903 = 0; _0x511903 < _0x525646.length; _0x511903 += 1) T(_0x525646[_0x511903], _0x69f0de) && (_0x1b66b5 += 1);
  return _0x44edd9.dxzmb(E, _0x2c240d), s.passes += 1, s.veiled = _0x44edd9.hZOVC(L), _0x1b66b5;
}
function F(_0x3aba83) {
  const _0x3c5142 = {
    'HOSyx': function(_0x36a6b7, _0x5f4950) {
      return _0x36a6b7 === _0x5f4950;
    }, 'QRMGE': function(_0x5ab9a8, _0x299c55) {
      return _0x5ab9a8 === _0x299c55;
    }
  };
  if (!_0x3aba83) return '';
  if (_0x3aba83.nodeType === 3) {
    let _0x44970f = i.get(_0x3aba83);
    return _0x44970f && _0x3aba83.nodeValue === '' ? _0x44970f.text: _0x3aba83.nodeValue;
  }
  let _0x563ab3 = '';
  for (let _0x18e50f of _0x3aba83.childNodes)(_0x3c5142.HOSyx(_0x18e50f.nodeType, 3) || _0x3c5142.QRMGE(_0x18e50f.nodeType, 1) && _0x18e50f.getAttribute('data-v') !== '1') && (_0x563ab3 += F(_0x18e50f));
  return _0x563ab3;
}
function I(_0x384360) {
  let _0x26c6d0 = _0x384360.cloneNode(!0), _0x2775b7 = (_0x436725, _0x1819b4) => {
    let _0x219e40 = Array.from(_0x436725.childNodes), _0x4bc568 = Array.from(_0x1819b4.childNodes);
    _0x219e40.forEach((_0x503f64, _0x1be219) => {
      _0x503f64.nodeType === 3 ? _0x4bc568[_0x1be219].nodeValue = F(_0x503f64): _0x503f64.nodeType === 1 && (_0x503f64.getAttribute('data-v') === '1' ? _0x4bc568[_0x1be219].remove(): _0x2775b7(_0x503f64, _0x4bc568[_0x1be219]));
    });
  };
  return _0x2775b7(_0x384360, _0x26c6d0), _0x26c6d0.innerHTML;
}
function L() {
  return a;
}
var R = null, z = null, B = !1, V = new Set(), H = {
  'mode': 'auto'
};
function U(_0x241e17) {
  const _0x2f7575 = {
    'CcVHC': function(_0x3e57ce) {
      return _0x3e57ce();
    }
  };
  _0x241e17 && V.add(_0x241e17), !B && (B = !0, Promise.resolve().then(() => {
    B = !1;
    let _0x51a3f9 = V;
    if (V = new Set(), _0x51a3f9.size) {
      if (_0x51a3f9.size > 40) {
        let _0x289fa4 = _0x2f7575.CcVHC(r);
        _0x289fa4 && P(_0x289fa4, H);
        return;
      }
      for (let _0x154d3d of _0x51a3f9) _0x154d3d && _0x154d3d.isConnected && P(_0x154d3d, H);
    }
  }));
}
function W(_0x52d83b) {
  const _0x36a74c = {
    'RgGNS': function(_0x557167, _0x1aaef0) {
      return _0x557167 === _0x1aaef0;
    }, 'hJpEN': function(_0x3d0351, _0x383126) {
      return _0x3d0351(_0x383126);
    }, 'ijfio': function(_0xca7284) {
      return _0xca7284();
    }, 'UcJyB': function(_0x432a01, _0x533fd7, _0x2196bf) {
      return _0x432a01(_0x533fd7, _0x2196bf);
    }
  };
  let _0x115286 = _0x52d83b || {};
  if (_0x115286.enabled === !1 || typeof window < 'u' && window['__ACHROMA_NO' + '_VEIL__']) return () => {};
  H = {
    'mode': _0x115286.mode || 'auto', 'maskTitle': !!_0x115286.maskTitle, 'scrubAttrs': !!_0x115286.scrubAttrs
  }, s.enabled = !0;
  let _0x4eacb0 = () => {
    let _0x2c3ac7 = r();
    _0x2c3ac7 && P(_0x2c3ac7, H);
  }, _0x2a4e03 = !!_0x115286.waitForDom && document.readyState === 'loading', _0x3e8c8b = !_0x2a4e03, _0x3b5e06 = () => {
    _0x3e8c8b && U(r());
  }, _0x999781 = () => {
    _0x3e8c8b ? U(r()): _0x466b6d(!0);
  }, _0x466b6d = _0x454935 => {
    _0x3e8c8b = !0, v(), R || (R = new MutationObserver(_0x4981de => {
      if (_0x3e8c8b) {
        for (let _0x31fa2e of _0x4981de) if (_0x31fa2e.type === 'characterDat' + 'a') {
          let _0x132bfa = _0x31fa2e.target['parentElemen' + 't'];
          _0x132bfa && U(_0x132bfa);
        } else {
          if (_0x31fa2e.type === 'childList') {
            for (let _0x5433ed of _0x31fa2e.addedNodes) _0x5433ed.nodeType === 1 ? U(_0x5433ed): _0x36a74c.RgGNS(_0x5433ed.nodeType, 3) && _0x5433ed['parentElemen' + 't'] && _0x36a74c.hJpEN(U, _0x5433ed['parentElemen' + 't']);
            _0x31fa2e.removedNodes.length && _0x31fa2e.target && _0x31fa2e.target.nodeType === 1 && U(_0x31fa2e.target);
          } else _0x31fa2e.type === 'attributes' && U(_0x31fa2e.target);
        }
      }
    }), R.observe(document['documentElem' + 'ent'], {
      'childList': !0, 'subtree': !0, 'characterData': !0, 'attributes': !0, 'attributeFilter': ['class', 'style', 'hidden']
    })), _0x454935 ? _0x4eacb0(): U(_0x36a74c.ijfio(r));
  };
  return _0x2a4e03 ? document['addEventList' + 'ener']('DOMContentLo' + 'aded', () => {
    _0x36a74c.UcJyB(setTimeout, () => {
      _0x3e8c8b || _0x36a74c.hJpEN(_0x466b6d, !0);
    }, 0);
  }, {
    'once': !0
  }): _0x466b6d(!1), document['addEventList' + 'ener']('DOMContentLo' + 'aded', _0x3b5e06), window['addEventList' + 'ener']('load', _0x999781, {
    'once': !0
  }), window['addEventList' + 'ener']('resize', _0x3b5e06), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x3b5e06), document.fonts && document.fonts.ready && document.fonts.ready.then(() => {
    _0x3e8c8b && U(r());
  }, () => {}), z === null && (z = setInterval(() => {
    if (!_0x3e8c8b || document.hidden) return;
    let _0x793e99 = r();
    _0x793e99 && P(_0x793e99, H);
  }, 1500)), () => {
    R &&= (R.disconnect(), null), z !== null && (_0x36a74c.hJpEN(clearInterval, z), z = null), window['removeEventL' + 'istener']('resize', _0x3b5e06), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x3b5e06), window['removeEventL' + 'istener']('load', _0x999781), document['removeEventL' + 'istener']('DOMContentLo' + 'aded', _0x3b5e06);
  };
}
export {
  I as n, F as r, W as t
};

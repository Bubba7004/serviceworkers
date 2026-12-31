0, (function() {
  const _0x1a4f39 = {
    'txknt': function(_0x3c5868, _0x518709) {
      return _0x3c5868(_0x518709);
    }, 'tutCn': function(_0x3e69c4, _0x512ff2, _0x5dfcb4) {
      return _0x3e69c4(_0x512ff2, _0x5dfcb4);
    }, 'rQSer': function(_0x448abd, _0x21415b) {
      return _0x448abd(_0x21415b);
    }
  };
  let _0x1b2c1a = document['createElemen' + 't']('link').relList;
  if (_0x1b2c1a && _0x1b2c1a.supports && _0x1b2c1a.supports('modulepreloa' + 'd')) return;
  for (let _0x510d22 of document['querySelecto' + 'rAll']('link[rel="mo' + 'dulepreload"' + ']')) _0x1a4f39.rQSer(_0x8c8a2e, _0x510d22);
  new MutationObserver(_0x283563 => {
    for (let _0x238376 of _0x283563) if (_0x238376.type === 'childList') {
      for (let _0x59f039 of _0x238376.addedNodes) _0x59f039.tagName === 'LINK' && _0x59f039.rel === 'modulepreloa' + 'd' && _0x8c8a2e(_0x59f039);
    }
  }).observe(document, {
    'childList': !0, 'subtree': !0
  });
  function _0x179c98(_0x109b19) {
    let _0x198a38 = {};
    return _0x109b19.integrity && (_0x198a38.integrity = _0x109b19.integrity), _0x109b19['referrerPoli' + 'cy'] && (_0x198a38['referrerPoli' + 'cy'] = _0x109b19['referrerPoli' + 'cy']), _0x198a38.credentials = _0x109b19.crossOrigin === 'use-credenti' + 'als' ? 'include': _0x109b19.crossOrigin === 'anonymous' ? 'omit': 'same-origin', _0x198a38;
  }
  function _0x8c8a2e(_0x4e9672) {
    if (_0x4e9672.ep) return;
    _0x4e9672.ep = !0;
    let _0x1645da = _0x1a4f39.txknt(_0x179c98, _0x4e9672);
    _0x1a4f39.tutCn(fetch, _0x4e9672.href, _0x1645da);
  }
}());
var e = {
  'host': null, 'root': null, 'mount': null, 'overlay': null, 'sheet': null, 'styles': new Map(), 'seenSheets': new WeakSet(), 'queued': !1
};
function t(_0x1d9879) {
  const _0x278c91 = {
    'dyJTJ': function(_0x3dbc77, _0x5184bb) {
      return _0x3dbc77 < _0x5184bb;
    }, 'vAstW': function(_0x7f7b, _0x48f7f6) {
      return _0x7f7b === _0x48f7f6;
    }
  };
  let _0xb35d7d = [], _0x70359b = 0, _0x31b283 = '', _0xb17f96 = 0;
  for (let _0x3bc19d = 0; _0x278c91.dyJTJ(_0x3bc19d, _0x1d9879.length); _0x3bc19d++) {
    let _0x35abe4 = _0x1d9879[_0x3bc19d];
    if (_0x31b283) {
      _0x35abe4 === '\\' ? _0x3bc19d++: _0x35abe4 === _0x31b283 && (_0x31b283 = '');
      continue;
    }
    if (_0x35abe4 === '"' || _0x278c91.vAstW(_0x35abe4, '\'')) {
      _0x31b283 = _0x35abe4;
      continue;
    }
    _0x35abe4 === '(' || _0x35abe4 === '[' ? _0x70359b++: _0x35abe4 === ')' || _0x35abe4 === ']' ? _0x70359b = Math.max(0, _0x70359b - 1): _0x35abe4 === ',' && _0x70359b === 0 && (_0xb35d7d.push(_0x1d9879.slice(_0xb17f96, _0x3bc19d)), _0xb17f96 = _0x3bc19d + 1);
  }
  return _0xb35d7d.push(_0x1d9879.slice(_0xb17f96)), _0xb35d7d;
}
function n(_0x58d0dd) {
  const _0x1ed6b9 = {
    'VSFvY': function(_0x4986ab, _0x46b5b1) {
      return _0x4986ab + _0x46b5b1;
    }, 'LyTfr': function(_0x6c0c01, _0x3be8af) {
      return _0x6c0c01 + _0x3be8af;
    }
  };
  let _0x22a1e5 = t(_0x58d0dd), _0x43a593 = new Set();
  for (let _0x211119 of _0x22a1e5) {
    let _0xf091aa = _0x211119.trim();
    if (!_0xf091aa) continue;
    _0xf091aa = _0xf091aa.replace(/#root:not\(:empty\)/g, ':host'), _0xf091aa = _0xf091aa.replace(/(^|[\s>+~,(])(?:html|body|:root|#root)(?=[\s>+~.:#[),]|$)/g, '$1:host');
    let _0x2302ab = '(?:\\.[\\w-]+|' + '#[\\w-]+|\\[[^' + '\\]]*\\])*';
    for (let _0x582aee = 0; _0x582aee < 4; _0x582aee++) {
      let _0x4b3e98 = _0xf091aa;
      if (_0xf091aa = _0xf091aa.replace(RegExp(_0x1ed6b9.VSFvY(_0x1ed6b9.LyTfr('(:host)(' + _0x2302ab, ')\\s+(?:[>+~]' + '\\s*)?:host(') + _0x2302ab, ')'), 'g'), '$1$2$3'), _0xf091aa === _0x4b3e98) break;
    }
    _0xf091aa = _0xf091aa.replace(/:host:not\(:empty\)/g, ':host'), _0x43a593.add(_0xf091aa);
  }
  return[..._0x43a593].join(', ');
}
function r(_0x5447e6) {
  const _0x44a8da = {
    'LgopV': function(_0x21d317, _0x20e2f9) {
      return _0x21d317(_0x20e2f9);
    }, 'VSTtW': function(_0x1a6291, _0x5b5281) {
      return _0x1a6291 + _0x5b5281;
    }, 'lJMkc': function(_0x5e9924, _0x5d3435) {
      return _0x5e9924 + _0x5d3435;
    }
  };
  if (_0x5447e6.selectorText !== void 0 && _0x5447e6.style) {
    let _0x1ef9c8 = _0x44a8da.LgopV(n, _0x5447e6.selectorText), _0x1365cb = _0x5447e6.style.cssText || '';
    return _0x5447e6.cssRules && _0x5447e6.cssRules.length && (_0x1365cb += _0x44a8da.VSTtW(' ', [..._0x5447e6.cssRules].map(r).join(' '))), _0x1ef9c8 + ' { ' + _0x1365cb + ' }';
  }
  if (_0x5447e6.cssRules && _0x5447e6.cssRules.length) {
    let _0x3c6e9e = _0x5447e6.cssText || '', _0x34a62f = _0x3c6e9e.indexOf('{');
    return _0x44a8da.lJMkc(_0x44a8da.lJMkc(_0x34a62f >= 0 ? _0x3c6e9e.slice(0, _0x34a62f + 1): _0x3c6e9e, '\n') + [..._0x5447e6.cssRules].map(r).join('\n'), '\n}');
  }
  return _0x5447e6.cssText || '';
}
function i(_0x2c4d90) {
  let _0x193cdd;
  try {
    _0x193cdd = _0x2c4d90.cssRules;
  } catch {
    return '';
  }
  if (!_0x193cdd) return '';
  let _0x12850d = '';
  for (let _0x2107b9 of _0x193cdd) _0x12850d += r(_0x2107b9) + '\n';
  return _0x12850d;
}
function a() {
  if (!e.root) return;
  let _0x56f08f = '';
  for (let _0x1f9456 of e.styles.values()) _0x56f08f += _0x1f9456 + '\n';
  let _0x3d9202 = e.sheet ||= new CSSStyleSheet();
  try {
    _0x3d9202.replaceSync(_0x56f08f);
  } catch {
    try {
      _0x3d9202.replaceSync(_0x56f08f.replace(/\/\*[\s\S]*?\*\//g, ''));
    } catch {}
  }
  e['root']['adoptedStyle' + 'Sheets'] = [_0x3d9202];
}
function o() {
  e['queued'] || (e['queued'] = !0x0, queueMicrotask(() => {
    e['queued'] = !0x1, a();
  }));
}
function s(_0x108d6f, _0x81f93e) {
  const _0x36d5f5 = {
    'TpceA': function(_0x29758a, _0xccc3ac) {
      return _0x29758a(_0xccc3ac);
    }, 'sEUyi': function(_0x57dc39) {
      return _0x57dc39();
    }
  };
  if (!_0x81f93e || e['seenSheets']['has'](_0x81f93e)) return;
  let _0x34a938 = _0x36d5f5['TpceA'](i, _0x81f93e);
  _0x34a938['trim']() && (e['seenSheets']['add'](_0x81f93e), e['styles']['set'](_0x108d6f, _0x34a938), _0x36d5f5['sEUyi'](o));
}
function c() {
  for (let _0x31c64d of document['querySelecto' + 'rAll']('link[rel=\x22st' + 'ylesheet"]')) {
    if (e['seenSheets']['has'](_0x31c64d)) continue;
    let _0x40c1aa = null, _0x8b3753 = !0x1;
    try {
      _0x40c1aa = _0x31c64d['sheet'], _0x8b3753 = !!(_0x40c1aa && _0x40c1aa['cssRules'] && _0x40c1aa['cssRules']['length']);
    } catch {
      _0x8b3753 = !0x1;
    }
    _0x8b3753 ? (e['seenSheets']['add'](_0x31c64d), s(_0x31c64d, _0x40c1aa)): _0x31c64d['__achromaSha' + 'dowWatch'] || (_0x31c64d['__achromaSha' + 'dowWatch'] = !0x0, _0x31c64d['addEventList' + 'ener']('load', () => {
      e['seenSheets']['delete'](_0x31c64d), c();
    }, {
      'once': !0x0
    }));
  }
  for (let _0x5ce9d7 of document['querySelecto' + 'rAll']('style')) {
    let _0x233c88 = '';
    try {
      _0x233c88 = _0x5ce9d7['sheet'] ? i(_0x5ce9d7['sheet']): _0x5ce9d7['textContent'] || '';
    } catch {
      _0x233c88 = _0x5ce9d7['textContent'] || '';
    }
    _0x233c88['trim']() && e['styles']['get'](_0x5ce9d7) !== _0x233c88 && (e['seenSheets']['add'](_0x5ce9d7), e['styles']['set'](_0x5ce9d7, _0x233c88), o());
  }
}
function l() {
  if (document['__achromaSha' + 'dowShim']) return;
  document['__achromaSha' + 'dowShim'] = !0x0;
  let _0x382125 = () => e['root'], _0x4cb042 = Document['prototype']['getElementBy' + 'Id'];
  document['getElementBy' + 'Id'] = function(_0x13c738) {
    let _0x5e2743 = _0x4cb042['call'](this, _0x13c738);
    if (_0x5e2743) return _0x5e2743;
    let _0x34d83b = _0x382125();
    return _0x34d83b ? _0x34d83b['getElementBy' + 'Id'](_0x13c738): null;
  };
  let _0x5c8133 = Document['prototype']['querySelecto' + 'r'];
  document['querySelecto' + 'r'] = function(_0xa3cd77) {
    let _0x13a6c0 = _0x5c8133['call'](this, _0xa3cd77);
    if (_0x13a6c0) return _0x13a6c0;
    let _0x5b0eec = _0x382125();
    if (!_0x5b0eec) return null;
    try {
      return _0x5b0eec['querySelecto' + 'r'](_0xa3cd77);
    } catch {
      return null;
    }
  };
  let _0x4b780f = Document['prototype']['querySelecto' + 'rAll'];
  document['querySelecto' + 'rAll'] = function(_0x169457) {
    let _0x43a93f = [];
    try {
      _0x43a93f = [..._0x4b780f['call'](this, _0x169457)];
    } catch {
      _0x43a93f = [];
    }
    let _0xa21c81 = _0x382125();
    if (!_0xa21c81) return _0x43a93f;
    let _0x47d988 = [];
    try {
      _0x47d988 = [..._0xa21c81['querySelecto' + 'rAll'](_0x169457)];
    } catch {
      _0x47d988 = [];
    }
    return _0x47d988['length'] ? _0x43a93f['length'] ? [...new Set([..._0x43a93f, ..._0x47d988])]: _0x47d988: _0x43a93f;
  };
}
function u() {
  if (!e['host']) return;
  let _0x3e282d = new Set();
  for (let _0x5b0fde of document['documentElem' + 'ent']['classList']) _0x3e282d['add'](_0x5b0fde);
  if (document['body']) {
    for (let _0x132610 of document['body']['classList']) _0x3e282d['add'](_0x132610);
  }
  e['host']['className'] = [..._0x3e282d]['join']('\x20');
}
function d() {
  const _0x2a60be = {
    'hMxYM': function(_0x1cf7e7) {
      return _0x1cf7e7();
    }
  };
  if (e['root']) return e;
  let _0x29e3b4 = document['getElementBy' + 'Id']('root');
  if (!_0x29e3b4) throw Error('No #root to ' + 'put the shad' + 'ow\x20root\x20on');
  let _0x22d5e5 = _0x29e3b4['shadowRoot'] || _0x29e3b4['attachShadow']({
    'mode': 'open'
  }), _0x54d60c = document['createElemen' + 't']('div');
  _0x54d60c['id'] = 'achroma-app', _0x54d60c['style']['cssText'] = 'width:100%;h' + 'eight:100%;m' + 'in-height:0;', _0x22d5e5['appendChild'](_0x54d60c);
  let _0x4badc4 = document['createElemen' + 't']('div');
  _0x4badc4['id'] = 'achroma-over' + 'lay', _0x4badc4['style']['display'] = 'contents', _0x22d5e5['appendChild'](_0x4badc4), e['host'] = _0x29e3b4, e['root'] = _0x22d5e5, e['mount'] = _0x54d60c, e['overlay'] = _0x4badc4, l(), u();
  let _0x439757 = new MutationObserver(u);
  return _0x439757['observe'](document['documentElem' + 'ent'], {
    'attributes': !0x0, 'attributeFilter': ['class']
  }), document['body'] && _0x439757['observe'](document['body'], {
    'attributes': !0x0, 'attributeFilter': ['class']
  }), _0x2a60be['hMxYM'](c), new MutationObserver(() => c())['observe'](document['head'] || document['documentElem' + 'ent'], {
    'childList': !0x0, 'subtree': !0x0, 'characterData': !0x0
  }), e;
}
function f() {
  return d()['mount'];
}
function p() {
  return d()['overlay'];
}
export {
  f as n, p as r, d as t
};

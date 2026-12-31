0, (function() {
  const _0x1e3921 = {
    'noAxx': function(_0x37ac3a, _0x42a93a) {
      return _0x37ac3a === _0x42a93a;
    }, 'cpjGK': function(_0x2196f0, _0x231ed7) {
      return _0x2196f0 === _0x231ed7;
    }
  };
  let _0x442fdc = document['createElemen' + 't']('link').relList;
  if (_0x442fdc && _0x442fdc.supports && _0x442fdc.supports('modulepreloa' + 'd')) return;
  for (let _0x12bb8d of document['querySelecto' + 'rAll']('link[rel="mo' + 'dulepreload"' + ']')) _0x4d725(_0x12bb8d);
  new MutationObserver(_0x43c295 => {
    for (let _0x2ac533 of _0x43c295) if (_0x1e3921.noAxx(_0x2ac533.type, 'childList')) {
      for (let _0xe1926e of _0x2ac533.addedNodes) _0xe1926e.tagName === 'LINK' && _0x1e3921.cpjGK(_0xe1926e.rel, 'modulepreloa' + 'd') && _0x4d725(_0xe1926e);
    }
  }).observe(document, {
    'childList': !0, 'subtree': !0
  });
  function _0x96bf1e(_0x138a82) {
    let _0x4a77d0 = {};
    return _0x138a82.integrity && (_0x4a77d0.integrity = _0x138a82.integrity), _0x138a82['referrerPoli' + 'cy'] && (_0x4a77d0['referrerPoli' + 'cy'] = _0x138a82['referrerPoli' + 'cy']), _0x4a77d0.credentials = _0x138a82.crossOrigin === 'use-credenti' + 'als' ? 'include': _0x138a82.crossOrigin === 'anonymous' ? 'omit': 'same-origin', _0x4a77d0;
  }
  function _0x4d725(_0x284611) {
    if (_0x284611.ep) return;
    _0x284611.ep = !0;
    let _0x206930 = _0x96bf1e(_0x284611);
    fetch(_0x284611.href, _0x206930);
  }
}());
var e = {
  'host': null, 'root': null, 'mount': null, 'overlay': null, 'sheet': null, 'styles': new Map(), 'seenSheets': new WeakSet(), 'queued': !1
};
function t(_0x4e48b7) {
  const _0x1613e2 = {
    'oyyXG': function(_0x664c2d, _0x53b71f) {
      return _0x664c2d === _0x53b71f;
    }, 'UHTdg': function(_0x29fed3, _0x35af53) {
      return _0x29fed3 === _0x35af53;
    }, 'SwrAG': function(_0x54bff6, _0x41df7a) {
      return _0x54bff6 === _0x41df7a;
    }
  };
  let _0x25dafa = [], _0x440bef = 0, _0x3c9294 = '', _0x1cc8c2 = 0;
  for (let _0x128878 = 0; _0x128878 < _0x4e48b7.length; _0x128878++) {
    let _0x219d02 = _0x4e48b7[_0x128878];
    if (_0x3c9294) {
      _0x219d02 === '\\' ? _0x128878++: _0x219d02 === _0x3c9294 && (_0x3c9294 = '');
      continue;
    }
    if (_0x1613e2.oyyXG(_0x219d02, '"') || _0x219d02 === '\'') {
      _0x3c9294 = _0x219d02;
      continue;
    }
    _0x1613e2.UHTdg(_0x219d02, '(') || _0x219d02 === '[' ? _0x440bef++: _0x219d02 === ')' || _0x219d02 === ']' ? _0x440bef = Math.max(0, _0x440bef - 1): _0x1613e2.SwrAG(_0x219d02, ',') && _0x440bef === 0 && (_0x25dafa.push(_0x4e48b7.slice(_0x1cc8c2, _0x128878)), _0x1cc8c2 = _0x128878 + 1);
  }
  return _0x25dafa.push(_0x4e48b7.slice(_0x1cc8c2)), _0x25dafa;
}
function n(_0x21b755) {
  return _0x21b755.replace(/:host((?:\.[\w-]+|#[\w-]+|\[[^\]]*\]|:(?:not|is|where|has)\((?:[^()]|\([^()]*\))*\))+)/g, (_0x185225, _0x101a0f) => {
    let _0x527774 = [], _0x5566c8 = _0x101a0f.replace(/:has\((?:[^()]|\([^()]*\))*\)/g, _0x32ac86 => (_0x527774.push(_0x32ac86), ''));
    return (_0x5566c8 ? ':host(' + _0x5566c8 + ')': ':host') + (_0x527774.length ? ' #achroma-ap' + 'p' + _0x527774.join(''): '');
  });
}
function r(_0x3d1d19) {
  let _0x27992b = t(_0x3d1d19), _0x3587e9 = new Set();
  for (let _0x44caf5 of _0x27992b) {
    let _0x56eb75 = _0x44caf5.trim();
    if (!_0x56eb75) continue;
    _0x56eb75 = _0x56eb75.replace(/#root:not\(:empty\)/g, ':host'), _0x56eb75 = _0x56eb75.replace(/(^|[\s>+~,(])(?:html|body|:root|#root)(?=[\s>+~.:#[),]|$)/g, '$1:host');
    let _0x160581 = '(?:\\.[\\w-]+|' + '#[\\w-]+|\\[[^' + '\\]]*\\]|:(?:n' + 'ot|is|where|' + 'has)\\((?:[^(' + ')]|\\([^()]*\\' + '))*\\))*';
    for (let _0x4f1066 = 0; _0x4f1066 < 4; _0x4f1066++) {
      let _0x530495 = _0x56eb75;
      if (_0x56eb75 = _0x56eb75.replace(RegExp('(:host)(' + _0x160581 + (')\\s+(?:[>+~]' + '\\s*)?:host(') + _0x160581 + ')', 'g'), '$1$2$3'), _0x56eb75 === _0x530495) break;
    }
    _0x56eb75 = _0x56eb75.replace(/:host:not\(:empty\)/g, ':host'), _0x3587e9.add(n(_0x56eb75));
  }
  return[..._0x3587e9].join(', ');
}
function i(_0x4f86ca) {
  const _0x4a9463 = {
    'PceLI': function(_0x139cce, _0x27be9f) {
      return _0x139cce !== _0x27be9f;
    }, 'xIuWV': function(_0x48d076, _0x4ed545) {
      return _0x48d076(_0x4ed545);
    }, 'CHUQO': function(_0x2a15bd, _0x46f281) {
      return _0x2a15bd + _0x46f281;
    }, 'tLIUM': function(_0x26f275, _0x31959d) {
      return _0x26f275 >= _0x31959d;
    }, 'bjcng': function(_0x572da1, _0x12630f) {
      return _0x572da1 + _0x12630f;
    }
  };
  if (_0x4a9463.PceLI(_0x4f86ca.selectorText, void 0) && _0x4f86ca.style) {
    let _0x188d14 = _0x4a9463.xIuWV(r, _0x4f86ca.selectorText), _0x222b23 = _0x4f86ca.style.cssText || '';
    return _0x4f86ca.cssRules && _0x4f86ca.cssRules.length && (_0x222b23 += ' ' + [..._0x4f86ca.cssRules].map(i).join(' ')), _0x4a9463.CHUQO(_0x188d14, ' { ') + _0x222b23 + ' }';
  }
  if (_0x4f86ca.cssRules && _0x4f86ca.cssRules.length) {
    let _0x720d55 = _0x4f86ca.cssText || '', _0x2e0d26 = _0x720d55.indexOf('{');
    return (_0x4a9463.tLIUM(_0x2e0d26, 0) ? _0x720d55.slice(0, _0x4a9463.bjcng(_0x2e0d26, 1)): _0x720d55) + '\n' + [..._0x4f86ca.cssRules].map(i).join('\n') + '\n}';
  }
  return _0x4f86ca.cssText || '';
}
function a(_0x1a7e20) {
  const _0x20e2e7 = {
    'TwzJv': function(_0x24c4fc, _0x19e3d4) {
      return _0x24c4fc + _0x19e3d4;
    }
  };
  let _0x43a024;
  try {
    _0x43a024 = _0x1a7e20.cssRules;
  } catch {
    return '';
  }
  if (!_0x43a024) return '';
  let _0x5c746f = '';
  for (let _0x541583 of _0x43a024) _0x5c746f += _0x20e2e7.TwzJv(i(_0x541583), '\n');
  return _0x5c746f;
}
function o() {
  if (!e.root) return;
  let _0x1bae55 = '';
  for (let _0x4b840e of e.styles.values()) _0x1bae55 += _0x4b840e + '\n';
  let _0x14d3c0 = e.sheet ||= new CSSStyleSheet();
  try {
    _0x14d3c0.replaceSync(_0x1bae55);
  } catch {
    try {
      _0x14d3c0.replaceSync(_0x1bae55.replace(/\/\*[\s\S]*?\*\//g, ''));
    } catch {}
  }
  e['root']['adoptedStyle' + 'Sheets'] = [_0x14d3c0];
}
function s() {
  const _0x137efb = {
    'BgYRF': function(_0x2fd8ce, _0x15726c) {
      return _0x2fd8ce(_0x15726c);
    }
  };
  e['queued'] || (e['queued'] = !0x0, _0x137efb['BgYRF'](queueMicrotask, () => {
    e['queued'] = !0x1, o();
  }));
}
function c(_0x961d99, _0x3d0ca3) {
  if (!_0x3d0ca3 || e['seenSheets']['has'](_0x3d0ca3)) return;
  let _0x5f02be = a(_0x3d0ca3);
  _0x5f02be['trim']() && (e['seenSheets']['add'](_0x3d0ca3), e['styles']['set'](_0x961d99, _0x5f02be), s());
}
function l() {
  for (let _0x2b18b0 of document['querySelecto' + 'rAll']('link[rel="st' + 'ylesheet"]')) {
    if (e['seenSheets']['has'](_0x2b18b0)) continue;
    let _0x5f0479 = null, _0x5f3dc8 = !0x1;
    try {
      _0x5f0479 = _0x2b18b0['sheet'], _0x5f3dc8 = !!(_0x5f0479 && _0x5f0479['cssRules'] && _0x5f0479['cssRules']['length']);
    } catch {
      _0x5f3dc8 = !0x1;
    }
    _0x5f3dc8 ? (e['seenSheets']['add'](_0x2b18b0), c(_0x2b18b0, _0x5f0479)): _0x2b18b0['__achromaSha' + 'dowWatch'] || (_0x2b18b0['__achromaSha' + 'dowWatch'] = !0x0, _0x2b18b0['addEventList' + 'ener']('load', () => {
      e['seenSheets']['delete'](_0x2b18b0), l();
    }, {
      'once': !0x0
    }));
  }
  for (let _0x3e8447 of document['querySelecto' + 'rAll']('style')) {
    let _0x352a25 = '';
    try {
      _0x352a25 = _0x3e8447['sheet'] ? a(_0x3e8447['sheet']): _0x3e8447['textContent'] || '';
    } catch {
      _0x352a25 = _0x3e8447['textContent'] || '';
    }
    _0x352a25['trim']() && e['styles']['get'](_0x3e8447) !== _0x352a25 && (e['seenSheets']['add'](_0x3e8447), e['styles']['set'](_0x3e8447, _0x352a25), s());
  }
}
function u() {
  if (document['__achromaSha' + 'dowShim']) return;
  document['__achromaSha' + 'dowShim'] = !0x0;
  let _0x16e09d = () => e['root'], _0xbccd37 = Document['prototype']['getElementBy' + 'Id'];
  document['getElementBy' + 'Id'] = function(_0x92dfe8) {
    let _0xe4236a = _0xbccd37['call'](this, _0x92dfe8);
    if (_0xe4236a) return _0xe4236a;
    let _0xa1af63 = _0x16e09d();
    return _0xa1af63 ? _0xa1af63['getElementBy' + 'Id'](_0x92dfe8): null;
  };
  let _0x5b98e = Document['prototype']['querySelecto' + 'r'];
  document['querySelecto' + 'r'] = function(_0xaf39a1) {
    let _0x16a5a7 = _0x5b98e['call'](this, _0xaf39a1);
    if (_0x16a5a7) return _0x16a5a7;
    let _0x18efa7 = _0x16e09d();
    if (!_0x18efa7) return null;
    try {
      return _0x18efa7['querySelecto' + 'r'](_0xaf39a1);
    } catch {
      return null;
    }
  };
  let _0x10e64e = Document['prototype']['querySelecto' + 'rAll'];
  document['querySelecto' + 'rAll'] = function(_0x1d39a3) {
    let _0x5ec2d1 = [];
    try {
      _0x5ec2d1 = [..._0x10e64e['call'](this, _0x1d39a3)];
    } catch {
      _0x5ec2d1 = [];
    }
    let _0x31ffab = _0x16e09d();
    if (!_0x31ffab) return _0x5ec2d1;
    let _0x343f52 = [];
    try {
      _0x343f52 = [..._0x31ffab['querySelecto' + 'rAll'](_0x1d39a3)];
    } catch {
      _0x343f52 = [];
    }
    return _0x343f52['length'] ? _0x5ec2d1['length'] ? [...new Set([..._0x5ec2d1, ..._0x343f52])]: _0x343f52: _0x5ec2d1;
  };
}
function d() {
  const _0x3ada6f = {
    'xBWdP': function(_0x23fabe, _0x3f8426) {
      return _0x23fabe || _0x3f8426;
    }
  };
  if (Event['prototype']['__achromaTar' + 'get']) return;
  Object['defineProper' + 'ty'](Event['prototype'], '__achromaTar' + 'get', {
    'value': !0x0
  });
  let _0x58975f = Object['getOwnProper' + 'tyDescriptor'](Event['prototype'], 'target');
  Object['defineProper' + 'ty'](Event['prototype'], 'target', {
    ..._0x58975f, 'get'() {
      let _0x36e940 = _0x58975f['get']['call'](this);
      if (!_0x36e940 || _0x36e940 !== e['host']) return _0x36e940;
      let _0x234842 = null;
      for (let _0x176d11 of this['composedPath']()) {
        if (_0x176d11 === e['root']) return _0x3ada6f['xBWdP'](_0x234842, _0x36e940);
        _0x176d11 instanceof ShadowRoot ? _0x234842 = null: _0x234842 ||= _0x176d11;
      }
      return _0x36e940;
    }
  });
  let _0x26bb9f = Object['getOwnProper' + 'tyDescriptor'](Document['prototype'], 'activeElemen' + 't');
  Object['defineProper' + 'ty'](document, 'activeElemen' + 't', {
    'configurable': !0x0, 'get'() {
      let _0x1bf5ec = _0x26bb9f['get']['call'](document);
      return _0x1bf5ec && _0x1bf5ec === e['host'] && e['root']['activeElemen' + 't'] || _0x1bf5ec;
    }
  });
}
function f() {
  if (!e['host']) return;
  let _0x381684 = new Set();
  for (let _0x5d0398 of document['documentElem' + 'ent']['classList']) _0x381684['add'](_0x5d0398);
  if (document['body']) {
    for (let _0xcfd3e9 of document['body']['classList']) _0x381684['add'](_0xcfd3e9);
  }
  e['host']['className'] = [..._0x381684]['join']('\x20');
}
function p() {
  const _0x3daec7 = {
    'eWlQL': function(_0x2b0bea) {
      return _0x2b0bea();
    }
  };
  if (e['root']) return e;
  let _0x58c787 = document['getElementBy' + 'Id']('root');
  if (!_0x58c787) throw Error('No #root to ' + 'put\x20the\x20shad' + 'ow root on');
  let _0x2715f5 = _0x58c787['shadowRoot'] || _0x58c787['attachShadow']({
    'mode': 'open'
  }), _0x560c9f = document['createElemen' + 't']('div');
  _0x560c9f['id'] = 'achroma-app', _0x560c9f['style']['cssText'] = 'width:100%;h' + 'eight:100%;m' + 'in-height:0;', _0x2715f5['appendChild'](_0x560c9f);
  let _0xfafae1 = document['createElemen' + 't']('div');
  _0xfafae1['id'] = 'achroma-over' + 'lay', _0xfafae1['style']['display'] = 'contents', _0x2715f5['appendChild'](_0xfafae1), e['host'] = _0x58c787, e['root'] = _0x2715f5, e['mount'] = _0x560c9f, e['overlay'] = _0xfafae1, u(), d(), _0x3daec7['eWlQL'](f);
  let _0x13c67d = new MutationObserver(f);
  return _0x13c67d['observe'](document['documentElem' + 'ent'], {
    'attributes': !0x0, 'attributeFilter': ['class']
  }), document['body'] && _0x13c67d['observe'](document['body'], {
    'attributes': !0x0, 'attributeFilter': ['class']
  }), l(), new MutationObserver(() => l())['observe'](document['head'] || document['documentElem' + 'ent'], {
    'childList': !0x0, 'subtree': !0x0, 'characterData': !0x0
  }), e;
}
function m() {
  return p()['mount'];
}
function h() {
  return p()['overlay'];
}
export {
  m as n, h as r, p as t
};

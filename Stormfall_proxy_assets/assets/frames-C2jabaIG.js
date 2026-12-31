var e = [], t = new WeakSet(), n = new Set(), r = new Map();
function i(_0x389d85) {
  const _0x2761f0 = {
    'DYdLh': function(_0x280131, _0x47c639) {
      return _0x280131 - _0x47c639;
    }
  };
  for (let _0x22900d = _0x2761f0.DYdLh(e.length, 1); _0x22900d >= 0; _0x22900d--) {
    let _0xed8fa6 = e[_0x22900d].ref.deref(), _0x473647 = !1;
    try {
      _0x473647 = !!_0xed8fa6 && !!_0xed8fa6.defaultView;
    } catch {}if (!_0x473647) {
      e.splice(_0x22900d, 1);
      continue;
    }
    _0x389d85(_0xed8fa6, e[_0x22900d].toTop);
  }
}
function a(_0x11d7fe, _0x1a43a1) {
  const _0x597a93 = {
    'iKzLY': function(_0x1afbe8, _0x3e835f, _0x3b6511) {
      return _0x1afbe8(_0x3e835f, _0x3b6511);
    }, 'PhjnD': function(_0x825449, _0x6d6498) {
      return _0x825449 + _0x6d6498;
    }
  };
  let _0x1e7cd6;
  try {
    _0x1e7cd6 = Array.from(_0x11d7fe['querySelecto' + 'rAll']('iframe, fram' + 'e'));
    let _0xf9a39a = _0x11d7fe['getElementBy' + 'Id']('page-frame-h' + 'ost');
    _0xf9a39a?.['shadowRoot'] && _0x1e7cd6.push(..._0xf9a39a.shadowRoot['querySelecto' + 'rAll']('iframe, fram' + 'e'));
  } catch {
    return;
  }
  for (let _0x2d5b76 of _0x1e7cd6) {
    let _0x348685 = () => {
      try {
        s(_0x2d5b76['contentWindo' + 'w'], (_0xd5d5a4, _0x2616ac) => {
          let _0x4ca0bb = _0x2d5b76['getBoundingC' + 'lientRect']();
          return _0x597a93.iKzLY(_0x1a43a1, _0x4ca0bb.left + _0x2d5b76.clientLeft + _0xd5d5a4, _0x597a93.PhjnD(_0x4ca0bb.top + _0x2d5b76.clientTop, _0x2616ac));
        });
      } catch {}
    };
    _0x2d5b76['__achromaFra' + 'mes'] || (_0x2d5b76['__achromaFra' + 'mes'] = !0, _0x2d5b76['addEventList' + 'ener']('load', _0x348685)), _0x348685();
  }
}
function o(_0x53d176, _0x140de5) {
  const _0x42ee84 = {
    'LgDUm': function(_0x18ce33, _0x32f6fc, _0x58f6b3) {
      return _0x18ce33(_0x32f6fc, _0x58f6b3);
    }
  };
  if (r.has(_0x53d176) || !n.size) return;
  let _0x3f2dd9 = 0;
  try {
    let _0x59a62c = new _0x53d176.defaultView[('MutationObse') + ('rver')](() => {
      _0x3f2dd9 ||= _0x42ee84.LgDUm(setTimeout, () => {
        _0x3f2dd9 = 0, a(_0x53d176, _0x140de5);
      }, 300);
    });
    _0x59a62c.observe(_0x53d176['documentElem' + 'ent'], {
      'childList': !0, 'subtree': !0
    }), r.set(_0x53d176, _0x59a62c);
  } catch {}
}
function s(_0x399e51, _0x4138f2) {
  const _0xb07498 = {
    'UWSuv': function(_0xc6068c, _0x140da0, _0x17de6d) {
      return _0xc6068c(_0x140da0, _0x17de6d);
    }
  };
  let _0x3fcf96;
  try {
    _0x3fcf96 = _0x399e51.document;
  } catch {
    return;
  }
  if (_0x3fcf96 && !t.has(_0x3fcf96)) {
    t.add(_0x3fcf96), e.push({
      'ref': new WeakRef(_0x3fcf96), 'toTop': _0x4138f2
    });
    for (let _0x3e4064 of n) try {
      _0x3e4064(_0x3fcf96, _0x4138f2);
    } catch {}o(_0x3fcf96, _0x4138f2), _0xb07498.UWSuv(a, _0x3fcf96, _0x4138f2);
  }
}
typeof window < 'u' && window['addEventList' + 'ener']('achroma-page' + '-frame', () => {
  i((_0x52f87b, _0x2329e8) => {
    try {
      a(_0x52f87b, _0x2329e8);
    } catch {}
  });
});
function c(_0x5b3af9) {
  const _0x2a407f = {
    'bghpi': function(_0x23320a, _0x41c513, _0x13ad29) {
      return _0x23320a(_0x41c513, _0x13ad29);
    }, 'HZpUJ': function(_0x5c5e92, _0x356d9b) {
      return _0x5c5e92(_0x356d9b);
    }
  };
  let _0x1bde57 = !n.size;
  return n.add(_0x5b3af9), e.length ? (_0x2a407f.HZpUJ(i, (_0x57fb04, _0x1f89d3) => {
    try {
      _0x5b3af9(_0x57fb04, _0x1f89d3);
    } catch {}
  }), _0x1bde57 && i((_0x360ef3, _0x26e032) => {
    _0x2a407f.bghpi(o, _0x360ef3, _0x26e032), a(_0x360ef3, _0x26e032);
  })): s(window, (_0x307534, _0x375f0e) => ({
    'x': _0x307534, 'y': _0x375f0e
  })), () => {
    if (n['delete'](_0x5b3af9), !n.size) {
      for (let _0x13bc63 of r.values()) _0x13bc63.disconnect();
      r.clear();
    }
  };
}
export {
  c as t
};

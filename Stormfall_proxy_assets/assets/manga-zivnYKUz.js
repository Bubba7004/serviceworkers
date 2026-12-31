import {
  i as _0x3fbf0e, n as _0x3437c1, t as _0x112fc0
}
from './jsx-runtime-BVee80cW.js';
import {
  n as _0x4d1630
}
from './shadowDom-hCbmuUOz.js';
import {
  t as _0x1c3ce6
}
from './domVeil-DfkTcLjJ.js';
import {
  i as _0x39cbd5
}
from './mobileNav-DfBSlVaV.js';
import {
  t as _0x3ff5b
}
from './createLucideIcon-DPgenhey.js';
import {
  n as _0x56874b, t as _0x3aab3c
}
from './chevron-down-IHC0MHrO.js';
import {
  t as _0x588b22
}
from './chevron-left-BFfAvvwC.js';
import {
  t as _0x188578
}
from './chevron-right-B9SwfZgc.js';
import {
  t as _0x377ee9
}
from './heart-jsY3cepu.js';
import {
  t as _0x537bed
}
from './play-D8E7WZLt.js';
import {
  t as _0x36e3a1
}
from './search-BZR6U7Zk.js';
import {
  n as _0x123a30
}
from './mangaSource-ktswdj1A.js';
import {
  o as _0x5592c7
}
from './cursors-DdW1yf-a.js';
import './veilEntry-C-cCG-qO.js';
import {
  t as _0x229a01
}
from './DrawerToggle-BXPODz31.js';
var _ = _0x3ff5b('ArrowDownUp', [['path', {
  'd': 'm3 16 4 4 4-' + '4', 'key': '1co6wj'
}], ['path', {
  'd': 'M7 20V4', 'key': '1yoxec'
}], ['path', {
  'd': 'm21 8-4-4-4 ' + '4', 'key': '1c9v7m'
}], ['path', {
  'd': 'M17 4v16', 'key': '7dpous'
}]]), v = _0x3ff5b('ArrowRight', [['path', {
  'd': 'M5 12h14', 'key': '1ays0h'
}], ['path', {
  'd': 'm12 5 7 7-7 ' + '7', 'key': 'xquz4c'
}]]), y = _0x3ff5b('Compass', [['path', {
  'd': 'm16.24 7.76-' + '1.804 5.411a' + '2 2 0 0 1-1.' + '265 1.265L7.' + '76 16.24l1.8' + '04-5.411a2 2' + ' 0 0 1 1.265' + '-1.265z', 'key': '9ktpf1'
}], ['circle', {
  'cx': '12', 'cy': '12', 'r': '10', 'key': '1mglay'
}]]), b = _0x3ff5b('Library', [['path', {
  'd': 'm16 6 4 14', 'key': 'ji33uf'
}], ['path', {
  'd': 'M12 6v14', 'key': '1n7gus'
}], ['path', {
  'd': 'M8 8v12', 'key': '1gg7y9'
}], ['path', {
  'd': 'M4 4v16', 'key': '6qkkli'
}]]), x = _0x3ff5b('RotateCw', [['path', {
  'd': 'M21 12a9 9 0' + ' 1 1-9-9c2.5' + '2 0 4.93 1 6' + '.74 2.74L21 ' + '8', 'key': '1p45f6'
}], ['path', {
  'd': 'M21 3v5h-5', 'key': '1q7to0'
}]]), S = _0x3437c1(), C = _0x3fbf0e(), w = _0x112fc0();
function T({
  value: _0x81a7ba, options: _0x5d6876, onChange: _0x373818, label: _0x48d9b5
}) {
  const _0x480a68 = {
    'dIYeD': function(_0x2d743d, _0x12fd87) {
      return _0x2d743d === _0x12fd87;
    }, 'mSjOG': function(_0x4e676b, _0x1c3ff5) {
      return _0x4e676b(_0x1c3ff5);
    }
  };
  let[_0x3ade68, _0x1868b3] = (0, C.useState)(!1), _0x154627 = (0, C.useRef)(null);
  (0, C.useEffect)(() => {
    const _0x3796dc = {
      'iEsdZ': function(_0x5497ee, _0x3fb568) {
        return _0x480a68.dIYeD(_0x5497ee, _0x3fb568);
      }
    };
    if (!_0x3ade68) return;
    _0x154627.current['querySelecto' + 'r']('.selected')?.['scrollIntoVi' + 'ew']({
      'block': 'nearest'
    });
    let _0x3764c8 = _0x5368a9 => {
      _0x154627.current?.['contains'](_0x5368a9.target) || _0x1868b3(!1);
    }, _0x218627 = _0x690fa => {
      _0x3796dc.iEsdZ(_0x690fa.key, 'Escape') && (_0x690fa['stopPropagat' + 'ion'](), _0x1868b3(!1));
    };
    return document['addEventList' + 'ener']('mousedown', _0x3764c8), document['addEventList' + 'ener']('keydown', _0x218627, !0), () => {
      document['removeEventL' + 'istener']('mousedown', _0x3764c8), document['removeEventL' + 'istener']('keydown', _0x218627, !0);
    };
  }, [_0x3ade68]);
  let _0x19ccee = _0x7aeef6 => {
    _0x1868b3(!1), _0x7aeef6 !== _0x81a7ba && _0x480a68.mSjOG(_0x373818, _0x7aeef6);
  };
  return (0, w.jsxs)('div', {
    'className': 'source-picke' + 'r' + (_0x3ade68 ? ' open': ''), 'ref': _0x154627, 'children': [(0, w.jsxs)('button', {
      'type': 'button', 'className': 'source-picke' + 'r-trigger', 'aria-haspopup': 'listbox', 'aria-expanded': _0x3ade68, 'aria-label': _0x48d9b5, 'onClick': () => _0x1868b3(_0x4978c7 => !_0x4978c7), 'children': [(0, w.jsx)('span', {
        'className': 'source-picke' + 'r-label', 'children': _0x5d6876.find(_0x5df18a => _0x5df18a.value === _0x81a7ba)?.['label']
      }), (0, w.jsx)(_0x3aab3c, {
        'className': 'chevron-icon', 'aria-hidden': 'true'
      })]
    }), (0, w.jsx)('ul', {
      'className': 'source-picke' + 'r-menu', 'role': 'listbox', 'aria-label': _0x48d9b5, 'inert': !_0x3ade68, 'children': _0x5d6876.map(_0x55e670 => (0, w.jsx)('li', {
        'role': 'option', 'tabIndex': 0, 'aria-selected': _0x55e670.value === _0x81a7ba, 'className': 'source-picke' + 'r-option' + (_0x55e670.value === _0x81a7ba ? ' selected': ''), 'onClick': () => _0x19ccee(_0x55e670.value), 'onKeyDown': _0x1ee584 => {
          _0x1ee584.key === 'Enter' && _0x19ccee(_0x55e670.value);
        }, 'children': _0x55e670.label
      }, _0x55e670.value))
    })]
  });
}
var E = 'achroma-mang' + 'a-reader';
function D() {
  let _0xa89306 = null;
  try {
    _0xa89306 = JSON.parse(localStorage.getItem(E) || 'null');
  } catch {}return {
    'layout': _0xa89306?.['layout'] === 'pages' ? 'pages': 'scroll', 'dir': _0xa89306?.['dir'] === 'ltr' ? 'ltr': 'rtl'
  };
}
var O = _0x4de6e8 => _0x4de6e8.number == null ? _0x4de6e8.title || 'Chapter': 'Chapter ' + _0x4de6e8.number;
function k({
  p: _0x236073, n: _0x208f0c, eager: _0x2da515
}) {
  let[_0xd45c6f, _0x15c14e] = (0, C.useState)(0), [_0x5cf00d, _0x5073af] = (0, C.useState)(''), _0x3f3bc3 = _0x236073.width && _0x236073.height ? _0x236073.width + ' / ' + _0x236073.height: _0x5cf00d === 'loaded' ? void 0: '2 / 3';
  return (0, w.jsx)('div', {
    'className': 'mg-sheet', 'data-page': _0x208f0c, 'style': {
      'aspectRatio': _0x3f3bc3
    }, 'children': _0x5cf00d === 'failed' ? (0, w.jsxs)('button', {
      'type': 'button', 'className': 'playlist-add', 'onClick': () => {
        _0x5073af(''), _0x15c14e(_0x5cbdc7 => _0x5cbdc7 + 1);
      }, 'children': ['Page ', _0x208f0c, ' didn’t load' + '. Try again', (0, w.jsx)(x, {
        'aria-hidden': 'true'
      })]
    }): (0, w.jsx)('img', {
      'src': _0x236073.src, 'alt': 'Page ' + _0x208f0c, 'loading': _0x2da515 ? 'eager': 'lazy', 'decoding': 'async', 'draggable': !1, 'onLoad': () => _0x5073af('loaded'), 'onError': () => _0x5073af('failed')
    }, _0xd45c6f)
  });
}
function A({
  title: _0x938044, chapter: _0xfbec72, page: _0xad11, onPage: _0x63560, onClose: _0x25c351
}) {
  const _0x139734 = {
    'dflrN': function(_0x4920c2, _0x1326e1) {
      return _0x4920c2(_0x1326e1);
    }, 'SwKOC': function(_0x21b969, _0x5abace) {
      return _0x21b969(_0x5abace);
    }, 'oFhuT': function(_0x501342, _0x5e6c38) {
      return _0x501342 >= _0x5e6c38;
    }, 'rzPFV': function(_0x44a62a, _0x1f613c) {
      return _0x44a62a + _0x1f613c;
    }, 'GkYDw': function(_0x4041f2, _0x22dbf1) {
      return _0x4041f2 + _0x22dbf1;
    }, 'SlWgL': function(_0x8937c, _0x4372f9, _0x52f7c1) {
      return _0x8937c(_0x4372f9, _0x52f7c1);
    }, 'DwOQt': function(_0x414de3, _0x2c9416) {
      return _0x414de3 === _0x2c9416;
    }, 'tkuPn': function(_0x417e2e, _0x53a918) {
      return _0x417e2e == _0x53a918;
    }, 'Kcsry': function(_0x1b255c, _0x1af0a5) {
      return _0x1b255c / _0x1af0a5;
    }, 'swcME': function(_0x1c3f84, _0x1960d1) {
      return _0x1c3f84(_0x1960d1);
    }, 'fwtCX': function(_0x56c2b0, _0x748964) {
      return _0x56c2b0 >= _0x748964;
    }, 'TYsxU': function(_0x537a38, _0x4ad429) {
      return _0x537a38 - _0x4ad429;
    }, 'VCxyX': function(_0x25a154, _0x11520d) {
      return _0x25a154 - _0x11520d;
    }, 'JLSCl': function(_0x391528, _0x30b339) {
      return _0x391528 >= _0x30b339;
    }
  };
  let[_0x43db8f, _0x3f92fb] = (0, C.useState)(D), [_0x424fa4, _0x2362ee] = (0, C.useState)(_0xfbec72), [_0x3f22ec, _0x5a7f4d] = (0, C.useState)(null), [_0x22b86c, _0x599e06] = (0, C.useState)(_0xad11), [_0x4f40b1, _0xf6875c] = (0, C.useState)(''), [_0x3b7033, _0x5254c3] = (0, C.useState)(0), _0x162dd1 = (0, C.useRef)(null), _0xd0d1b4 = (0, C.useRef)(_0xad11), {
    layout: _0x574b4e, dir: _0x44e105
  }
  = _0x43db8f, _0x3c1925 = _0x3f22ec?.['length'] || 0, _0x15d753 = _0x3debc3 => _0x3f92fb(_0x1f62ab => {
    let _0x526a38 = {
      ..._0x1f62ab, ..._0x3debc3
    };
    try {
      localStorage.setItem(E, JSON.stringify(_0x526a38));
    } catch {}return _0x526a38;
  }), _0x2369a6 = _0x938044.chapters.findIndex(_0x645635 => _0x645635.id === _0x424fa4.id), _0x5e6d5d = _0x139734.fwtCX(_0x2369a6, 0) && _0x2369a6 < _0x139734.TYsxU(_0x938044.chapters.length, 1) ? _0x938044.chapters[_0x2369a6 + 1]: void 0, _0x1cb4ad = _0x2369a6 > 0 ? _0x938044.chapters[_0x139734.VCxyX(_0x2369a6, 1)]: void 0, _0x2146cb = (0, C.useCallback)((_0x43dcb1, _0x10816f = 1) => {
    _0xd0d1b4.current = _0x10816f, _0x5a7f4d(null), _0x599e06(1), _0x2362ee(_0x43dcb1);
  }, []);
  (0, C.useEffect)(() => {
    let _0x11e19f = !0;
    return _0xf6875c(''), _0x123a30.pages(_0x938044.id, _0x424fa4.id).then(_0x4249ab => {
      if (_0x11e19f) {
        if (!_0x4249ab.length) {
          _0xf6875c('This chapter' + ' has no page' + 's.');
          return;
        }
        _0x599e06(_0xd0d1b4.current === 'last' ? _0x4249ab.length: Math.min(_0xd0d1b4.current, _0x4249ab.length)), _0x5a7f4d(_0x4249ab);
      }
    })['catch'](_0xab2fab => _0x11e19f && _0xf6875c(_0xab2fab.message)), () => {
      _0x11e19f = !1;
    };
  }, [_0x938044.id, _0x424fa4.id, _0x3b7033]), (0, C.useEffect)(() => {
    _0x3c1925 && _0x63560(_0x938044, _0x424fa4, _0x22b86c, _0x3c1925);
  }, [_0x22b86c, _0x3c1925, _0x424fa4]);
  let _0x1024d8 = _0x4eea0c => {
    _0x574b4e === 'scroll' && _0x162dd1.current['querySelecto' + 'r']('[data-page="' + _0x4eea0c + '"]')?.['scrollIntoVi' + 'ew']();
  }, _0x6634ba = _0x4c1b42 => {
    if (!_0x3c1925) return;
    let _0x103e66 = _0x22b86c + _0x4c1b42;
    _0x103e66 < 1 || _0x103e66 > _0x3c1925 || (_0x139734.dflrN(_0x599e06, _0x103e66), _0x1024d8(_0x103e66));
  };
  (0, C.useEffect)(() => {
    _0x3f22ec && (_0x162dd1.current.focus({
      'preventScroll': !0
    }), _0x139734.SwKOC(_0x1024d8, _0x22b86c));
  }, [_0x3f22ec, _0x574b4e]);
  let _0x93ccad = () => {
    let _0x3ddef8 = _0x162dd1.current;
    if (_0x574b4e !== 'scroll' || !_0x3f22ec) return;
    let _0xdf71e6 = _0x139734.oFhuT(_0x139734.rzPFV(_0x3ddef8.scrollTop, _0x3ddef8.clientHeight), _0x3ddef8.scrollHeight - 40), _0x257bdb = _0x3ddef8['getBoundingC' + 'lientRect']().top + _0x3ddef8.clientHeight / 2, _0x1287b9 = _0x3ddef8['querySelecto' + 'rAll']('[data-page]'), _0x3f03d8 = 0, _0x5db86e = _0x1287b9.length - 1;
    for (; _0x3f03d8 < _0x5db86e; ) {
      let _0x3b38c3 = _0x139734.GkYDw(_0x3f03d8 + _0x5db86e, 1) >> 1;
      _0x1287b9[_0x3b38c3]['getBoundingC' + 'lientRect']().top <= _0x257bdb ? _0x3f03d8 = _0x3b38c3: _0x5db86e = _0x3b38c3 - 1;
    }
    _0x599e06(_0xdf71e6 ? _0x1287b9.length: _0x3f03d8 + 1);
  }, _0x42f236 = (0, C.useCallback)(_0x2bbec9 => {
    if (!_0x3c1925) return;
    let _0x1f5cae = _0x139734.rzPFV(_0x22b86c, _0x2bbec9);
    _0x1f5cae > _0x3c1925 ? _0x5e6d5d && _0x2146cb(_0x5e6d5d): _0x1f5cae < 1 ? _0x1cb4ad && _0x139734.SlWgL(_0x2146cb, _0x1cb4ad, 'last'): _0x599e06(_0x1f5cae);
  }, [_0x22b86c, _0x3c1925, _0x5e6d5d, _0x1cb4ad, _0x2146cb]);
  (0, C.useEffect)(() => {
    const _0x1d6c53 = {
      'nUJsk': function(_0x29b0c7) {
        return _0x29b0c7();
      }, 'FxQyZ': function(_0x5109c6, _0x8d8f70) {
        return _0x5109c6 !== _0x8d8f70;
      }, 'zpryK': function(_0x46c32e, _0xb88db) {
        return _0x46c32e(_0xb88db);
      }, 'iZJyy': function(_0x8110cd, _0x43a42c) {
        return _0x139734.DwOQt(_0x8110cd, _0x43a42c);
      }, 'EbPOX': function(_0x3e7309, _0x47b589) {
        return _0x3e7309 === _0x47b589;
      }
    };
    let _0x140811 = _0x2911ec => {
      if (_0x2911ec.key === 'Escape') {
        _0x1d6c53.nUJsk(_0x25c351);
        return;
      }
      _0x1d6c53.FxQyZ(_0x574b4e, 'pages') || _0x2911ec.ctrlKey || _0x2911ec.metaKey || _0x2911ec.altKey || _0x2911ec.target.type === 'range' || ((_0x2911ec.key === 'ArrowLeft' || _0x2911ec.key === 'ArrowRight') && (_0x2911ec['preventDefau' + 'lt'](), _0x1d6c53.zpryK(_0x42f236, _0x2911ec.key === 'ArrowRight' == _0x1d6c53.iZJyy(_0x44e105, 'ltr') ? 1: -1)), _0x2911ec.key === ' ' && _0x1d6c53.EbPOX(_0x2911ec.target, _0x162dd1.current) && (_0x2911ec['preventDefau' + 'lt'](), _0x42f236(_0x2911ec.shiftKey ? -1: 1)));
    };
    return window['addEventList' + 'ener']('keydown', _0x140811), () => window['removeEventL' + 'istener']('keydown', _0x140811);
  }, [_0x574b4e, _0x44e105, _0x42f236, _0x25c351]);
  let _0x57c078 = _0x89c999 => {
    if (_0x574b4e !== 'pages' || _0x89c999.target.closest('button')) return;
    let _0x2dd735 = _0x162dd1.current['getBoundingC' + 'lientRect']();
    _0x42f236(_0x139734.tkuPn(_0x89c999.clientX > _0x2dd735.left + _0x139734.Kcsry(_0x2dd735.width, 2), _0x44e105 === 'ltr') ? 1: -1);
  };
  (0, C.useEffect)(() => {
    _0x574b4e === 'pages' && _0x3f22ec && _0x3f22ec.slice(_0x22b86c, _0x139734.GkYDw(_0x22b86c, 2)).forEach(_0x1a7010 => {
      new Image().src = _0x1a7010.src;
    });
  }, [_0x574b4e, _0x3f22ec, _0x22b86c]);
  let _0x90b93b = _0x574b4e === 'pages' && _0x44e105 === 'rtl';
  return (0, w.jsxs)(w.Fragment, {
    'children': [(0, w.jsxs)('header', {
      'className': 'music-topbar' + ' mg-bar', 'children': [(0, w.jsx)('div', {
        'className': 'row-nav', 'children': (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Back to chap' + 'ters', 'title': 'Back to chap' + 'ters', 'onClick': _0x25c351, 'children': (0, w.jsx)(_0x56874b, {})
        })
      }), (0, w.jsx)('h1', {
        'className': 'mg-bar-title', 'children': _0x938044.title
      }), (0, w.jsxs)('div', {
        'className': 'row-nav mg-b' + 'ar-chapter', 'children': [(0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Previous cha' + 'pter', 'title': 'Previous cha' + 'pter', 'disabled': !_0x1cb4ad, 'onClick': () => _0x2146cb(_0x1cb4ad), 'children': (0, w.jsx)(_0x588b22, {})
        }), (0, w.jsx)(T, {
          'label': 'Chapter', 'value': _0x424fa4.id, 'onChange': _0x483569 => _0x2146cb(_0x938044.chapters.find(_0x2439b9 => _0x2439b9.id === _0x483569)), 'options': _0x938044.chapters.map(_0x24a847 => ({
            'value': _0x24a847.id, 'label': O(_0x24a847)
          }))
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Next chapter', 'title': 'Next chapter', 'disabled': !_0x5e6d5d, 'onClick': () => _0x2146cb(_0x5e6d5d), 'children': (0, w.jsx)(_0x188578, {})
        })]
      }), _0x574b4e === 'pages' && (0, w.jsx)('button', {
        'type': 'button', 'className': 'games-fav-to' + 'ggle', 'aria-label': _0x90b93b ? 'Reading righ' + 't to left': 'Reading left' + ' to right', 'title': _0x90b93b ? 'Reading righ' + 't to left': 'Reading left' + ' to right', 'onClick': () => _0x15d753({
          'dir': _0x90b93b ? 'ltr': 'rtl'
        }), 'children': _0x90b93b ? (0, w.jsx)(_0x56874b, {}): (0, w.jsx)(v, {})
      }), (0, w.jsxs)('div', {
        'className': 'mode-toggle', 'data-mode': _0x574b4e, 'role': 'radiogroup', 'aria-label': 'Layout', 'children': [(0, w.jsx)('div', {
          'className': 'mode-toggle-' + 'thumb'
        }), [['scroll', 'Scroll'], ['pages', 'Pages']].map(([_0x12bf09, _0x316768]) => (0, w.jsx)('button', {
          'type': 'button', 'role': 'radio', 'aria-checked': _0x574b4e === _0x12bf09, 'className': 'mode-toggle-' + 'option' + (_0x574b4e === _0x12bf09 ? ' selected': ''), 'onClick': () => _0x15d753({
            'layout': _0x12bf09
          }), 'children': _0x316768
        }, _0x12bf09))]
      })]
    }), (0, w.jsx)('div', {
      'className': 'music-conten' + 't mg-view ' + _0x574b4e, 'ref': _0x162dd1, 'tabIndex': -1, 'onScroll': _0x93ccad, 'onClick': _0x57c078, 'children': _0x4f40b1 ? (0, w.jsxs)('div', {
        'className': 'music-placeh' + 'older', 'children': [(0, w.jsx)('p', {
          'children': _0x4f40b1
        }), (0, w.jsx)('button', {
          'type': 'button', 'className': 'playlist-add', 'onClick': () => _0x5254c3(_0x161928 => _0x161928 + 1), 'children': 'Try again'
        })]
      }): _0x3f22ec ? _0x139734.DwOQt(_0x574b4e, 'pages') ? (0, w.jsx)(k, {
        'p': _0x3f22ec[_0x22b86c - 1], 'n': _0x22b86c, 'eager': !0
      }, _0x424fa4.id + '-' + _0x22b86c): (0, w.jsxs)(w.Fragment, {
        'children': [_0x3f22ec.map((_0x11db17, _0x30b141) => (0, w.jsx)(k, {
          'p': _0x11db17, 'n': _0x30b141 + 1, 'eager': Math.abs(_0x30b141 + 1 - _0x22b86c) < 3
        }, _0x424fa4.id + '-' + _0x30b141)), (0, w.jsxs)('button', {
          'type': 'button', 'className': 'new-playlist' + '-btn mg-next', 'onClick': () => _0x5e6d5d ? _0x2146cb(_0x5e6d5d): _0x25c351(), 'children': [_0x5e6d5d ? 'Next: ' + O(_0x5e6d5d): 'Back to chap' + 'ters', _0x5e6d5d && (0, w.jsx)(_0x188578, {
            'aria-hidden': 'true'
          })]
        })]
      }): (0, w.jsx)('div', {
        'className': 'music-placeh' + 'older', 'children': (0, w.jsx)('p', {
          'children': 'Loading…'
        })
      })
    }), (0, w.jsxs)('div', {
      'className': 'np-seek-row ' + 'mg-seek', 'dir': _0x90b93b ? 'rtl': 'ltr', 'children': [(0, w.jsx)('button', {
        'type': 'button', 'className': 'mg-page-btn', 'aria-label': 'Previous pag' + 'e', 'title': 'Previous pag' + 'e', 'disabled': !_0x3c1925 || _0x22b86c <= 1, 'onClick': () => _0x6634ba(-1), 'children': _0x90b93b ? (0, w.jsx)(_0x188578, {
          'aria-hidden': 'true'
        }): (0, w.jsx)(_0x588b22, {
          'aria-hidden': 'true'
        })
      }), (0, w.jsx)('span', {
        'className': 'player-time', 'children': _0x3c1925 ? _0x22b86c: ''
      }), (0, w.jsx)('input', {
        'type': 'range', 'min': '1', 'max': Math.max(_0x3c1925, 1), 'value': _0x3c1925 ? _0x22b86c: 1, 'disabled': !_0x3c1925, 'aria-label': 'Page', 'onChange': _0x1588e1 => {
          let _0x164076 = _0x139734.swcME(Number, _0x1588e1.target.value);
          _0x599e06(_0x164076), _0x1024d8(_0x164076);
        }
      }), (0, w.jsx)('span', {
        'className': 'player-time', 'children': _0x3c1925 || ''
      }), (0, w.jsx)('button', {
        'type': 'button', 'className': 'mg-page-btn', 'aria-label': 'Next page', 'title': 'Next page', 'disabled': !_0x3c1925 || _0x139734.JLSCl(_0x22b86c, _0x3c1925), 'onClick': () => _0x6634ba(1), 'children': _0x90b93b ? (0, w.jsx)(_0x588b22, {
          'aria-hidden': 'true'
        }): (0, w.jsx)(_0x188578, {
          'aria-hidden': 'true'
        })
      })]
    })]
  });
}
var j = 'achroma-mang' + 'a-progress', M = 'achroma-mang' + 'a-library', N = 'achroma-mang' + 'a-read', P = 60, F = 500;
function I(_0x2b6c83, _0x473576) {
  try {
    let _0x3690dc = JSON.parse(localStorage.getItem(_0x2b6c83) || 'null');
    return _0x3690dc && typeof _0x3690dc == 'object' && Array.isArray(_0x3690dc) === Array.isArray(_0x473576) ? _0x3690dc: _0x473576;
  } catch {
    return _0x473576;
  }
}
function L(_0x4f23a4, _0x492dbe) {
  try {
    localStorage.setItem(_0x4f23a4, JSON.stringify(_0x492dbe));
  } catch {}return _0x492dbe;
}
var R = ({
  id: _0x5e6408, title: _0x49eb60, cover: _0x1c515f, year: _0x124853, status: _0x59d183, genres: _0xcbb2cd, latest: _0x41390a
}) => ({
  'id': _0x5e6408, 'title': _0x49eb60, 'cover': _0x1c515f, 'year': _0x124853, 'status': _0x59d183, 'genres': _0xcbb2cd, 'latest': _0x41390a
}), z = _0x45253f => _0x45253f.number == null ? _0x45253f.title || 'Chapter': 'Chapter ' + _0x45253f.number, B = _0xcedc71 => _0xcedc71 ? new Date(_0xcedc71)['toLocaleDate' + 'String'](void 0, {
  'day': 'numeric', 'month': 'short', 'year': 'numeric'
}): '', V = _0xa6322b => _0xa6322b.number == null ? 'Page ' + _0xa6322b.page + ' of ' + _0xa6322b.pages: _0xa6322b.page >= _0xa6322b.pages ? 'Finished cha' + 'pter ' + _0xa6322b.number: 'Chapter ' + _0xa6322b.number + ', page ' + _0xa6322b.page;
function H({
  src: _0x276dff
}) {
  let[_0xf368ac, _0x2072d2] = (0, C.useState)(!1);
  return _0x276dff ? (0, w.jsx)('img', {
    'src': _0x276dff, 'alt': '', 'loading': 'lazy', 'decoding': 'async', 'className': _0xf368ac ? 'loaded': '', 'onLoad': () => _0x2072d2(!0)
  }): null;
}
function U({
  t: _0x99c453, sub: _0x338acd, onOpen: _0x43a881
}) {
  return (0, w.jsxs)('button', {
    'type': 'button', 'className': 'music-card', 'onClick': () => _0x43a881(_0x99c453), 'children': [(0, w.jsx)('span', {
      'className': 'card-art', 'children': (0, w.jsx)(H, {
        'src': _0x99c453.cover
      })
    }), (0, w.jsxs)('span', {
      'className': 'card-info', 'children': [(0, w.jsx)('span', {
        'className': 'card-title', 'children': _0x99c453.title
      }), (0, w.jsx)('span', {
        'className': 'card-artist', 'children': _0x338acd ?? (_0x99c453.latest ? 'Chapter ' + _0x99c453.latest: _0x99c453.status)
      })]
    })]
  });
}
function W({
  title: _0x5325be, onAll: _0x49ea2c, children: _0x43cb3f
}) {
  const _0x3afb03 = {
    'vTUYg': function(_0x417603, _0x5207bb) {
      return _0x417603(_0x5207bb);
    }, 'hjNIk': function(_0x132c26, _0x4ff5f3) {
      return _0x132c26 < _0x4ff5f3;
    }
  };
  let _0x298bfe = (0, C.useRef)(null), [_0x46cf3d, _0x2d07bf] = (0, C.useState)({
    'start': !0, 'end': !1
  }), _0x2f2ca5 = () => {
    let _0x4d23e2 = _0x298bfe.current;
    _0x4d23e2 && _0x3afb03.vTUYg(_0x2d07bf, {
      'start': _0x3afb03.hjNIk(_0x4d23e2.scrollLeft, 4), 'end': _0x4d23e2.scrollLeft + _0x4d23e2.clientWidth > _0x4d23e2.scrollWidth - 4
    });
  };
  (0, C.useEffect)(() => (_0x2f2ca5(), window['addEventList' + 'ener']('resize', _0x2f2ca5), () => window['removeEventL' + 'istener']('resize', _0x2f2ca5)), [_0x43cb3f]);
  let _0x24cc42 = _0x50ed49 => _0x298bfe.current.scrollBy({
    'left': _0x50ed49 * _0x298bfe.current.clientWidth * 0.8
  });
  return (0, w.jsxs)('section', {
    'className': 'music-sectio' + 'n', 'children': [(0, w.jsxs)('div', {
      'className': 'music-sectio' + 'n-head', 'children': [(0, w.jsx)('h2', {
        'children': _0x5325be
      }), (0, w.jsxs)('div', {
        'className': 'row-nav', 'children': [_0x49ea2c && (0, w.jsx)('span', {
          'className': 'mg-all', 'children': (0, w.jsx)('button', {
            'type': 'button', 'className': 'playlist-add', 'onClick': _0x49ea2c, 'children': 'See all'
          })
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Scroll left', 'disabled': _0x46cf3d.start, 'onClick': () => _0x24cc42(-1), 'children': (0, w.jsx)(_0x588b22, {})
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Scroll right', 'disabled': _0x46cf3d.end, 'onClick': () => _0x24cc42(1), 'children': (0, w.jsx)(_0x188578, {})
        })]
      })]
    }), (0, w.jsx)('div', {
      'className': 'music-row', 'ref': _0x298bfe, 'onScroll': _0x2f2ca5, 'children': _0x43cb3f
    })]
  });
}
function G() {
  return[0, 1].map(_0x48f31f => (0, w.jsxs)('div', {
    'className': 'music-skel-s' + 'ection', 'aria-busy': 'true', 'children': [(0, w.jsx)('div', {
      'className': 'music-skel-h' + 'eading'
    }), (0, w.jsx)('div', {
      'className': 'music-row', 'children': Array.from({
        'length': 7
      }, (_0x3f683b, _0x1bf425) => (0, w.jsxs)('div', {
        'className': 'skel-card', 'children': [(0, w.jsx)('div', {
          'className': 'skel-art'
        }), (0, w.jsx)('div', {
          'className': 'skel-line w-' + '70'
        }), (0, w.jsx)('div', {
          'className': 'skel-line w-' + '45'
        })]
      }, _0x1bf425))
    })]
  }, _0x48f31f));
}
var K = ({
  icon: _0x6bd326, children: _0x2a40af
}) => (0, w.jsxs)('div', {
  'className': 'music-placeh' + 'older', 'children': [(0, w.jsx)(_0x6bd326, {
    'aria-hidden': 'true'
  }), _0x2a40af]
});
function q({
  row: _0x5e33ee, onOpen: _0x5e7652
}) {
  let[_0x2109c0, _0x571816] = (0, C.useState)({
    'items': [], 'page': 0, 'more': !0, 'error': ''
  }), _0x25f761 = (0, C.useRef)(!1), _0x3ddf61 = (0, C.useRef)(null);
  return (0, C.useEffect)(() => {
    let _0x5e5aa5 = new IntersectionObserver(async([_0x3dffde]) => {
      if (_0x3dffde['isIntersecti' + 'ng'] && _0x2109c0.more && !_0x25f761.current) {
        _0x25f761.current = !0;
        try {
          let _0x2084fa = _0x2109c0.page + 1, _0x263c7d = await _0x123a30.browse(_0x5e33ee.id, _0x2084fa), _0x42efa3 = new Set(_0x2109c0.items.map(_0x5ea1ee => _0x5ea1ee.id));
          _0x25f761.current = !1, _0x571816({
            'items': [..._0x2109c0.items, ..._0x263c7d.items.filter(_0x27034b => !_0x42efa3.has(_0x27034b.id))], 'page': _0x2084fa, 'more': _0x263c7d.more, 'error': ''
          });
        } catch (_0x32d784) {
          _0x25f761.current = !1, _0x571816(_0x539538 => ({
            ..._0x539538, 'more': !1, 'error': _0x32d784.message
          }));
        }
      }
    }, {
      'rootMargin': '600px'
    });
    return _0x5e5aa5.observe(_0x3ddf61.current), () => _0x5e5aa5.disconnect();
  }, [_0x2109c0, _0x5e33ee.id]), (0, w.jsxs)('section', {
    'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
      'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
        'children': _0x5e33ee.title
      })
    }), (0, w.jsx)('div', {
      'className': 'music-grid', 'children': _0x2109c0.items.map(_0xe85c6b => (0, w.jsx)(U, {
        't': _0xe85c6b, 'onOpen': _0x5e7652
      }, _0xe85c6b.id))
    }), (0, w.jsx)('div', {
      'ref': _0x3ddf61, 'className': 'mg-note', 'children': _0x2109c0.error || (_0x2109c0.more ? 'Loading…': '')
    })]
  });
}
function J({
  base: _0x544206, at: _0x3c1bce, read: _0xe3ea36, inLibrary: _0x34a412, onToggle: _0xb964a3, onRead: _0x57fd6e
}) {
  const _0x4e411d = {
    'aCjcn': function(_0x21367f, _0x2e0a3b) {
      return _0x21367f >= _0x2e0a3b;
    }, 'MJGaj': function(_0x589e97, _0x4dd9e3) {
      return _0x589e97 === _0x4dd9e3;
    }
  };
  let[_0x242074, _0x3985bc] = (0, C.useState)(null), [_0x171b1c, _0x4133c9] = (0, C.useState)(''), [_0x1be685, _0x326652] = (0, C.useState)(!0);
  (0, C.useEffect)(() => {
    let _0x1df6aa = !0;
    return _0x123a30.title(_0x544206.id).then(_0x7007d9 => _0x1df6aa && _0x3985bc(_0x7007d9))['catch'](_0x19ef5f => _0x1df6aa && _0x4133c9(_0x19ef5f.message)), () => {
      _0x1df6aa = !1;
    };
  }, [_0x544206.id]);
  let _0x3e3eed = _0x242074 || _0x544206, _0x10cd64 = _0x242074?.['chapters'] || [], _0x48222a = (0, C.useMemo)(() => _0x1be685 ? _0x10cd64: [..._0x10cd64].reverse(), [_0x10cd64, _0x1be685]), _0x253a3e = (0, C.useMemo)(() => new Set(_0xe3ea36), [_0xe3ea36]), _0x1ea0f2 = _0x3c1bce ? _0x10cd64.findIndex(_0x404b0c => _0x404b0c.id === _0x3c1bce.chapter): -1, _0x3f9303 = _0x1ea0f2 >= 0 && _0x4e411d.aCjcn(_0x3c1bce.page, _0x3c1bce.pages), _0x19d954 = _0x1ea0f2 < 0 ? null: _0x3f9303 ? _0x10cd64[_0x1ea0f2 + 1]: _0x10cd64[_0x1ea0f2], _0x3e8a43 = _0x19d954 || (_0x3f9303 ? _0x10cd64[_0x10cd64.length - 1]: _0x10cd64[0]), _0x37f690 = _0x19d954 ? 'Continue ' + z(_0x19d954).toLowerCase(): _0x3f9303 ? 'Read the lat' + 'est chapter ' + 'again': 'Start readin' + 'g';
  return (0, w.jsxs)(w.Fragment, {
    'children': [(0, w.jsxs)('div', {
      'className': 'playlist-hea' + 'der mg-heade' + 'r', 'children': [(0, w.jsx)('span', {
        'className': 'mg-cover', 'children': _0x3e3eed.cover && (0, w.jsx)('img', {
          'src': _0x3e3eed.cover, 'alt': ''
        })
      }), (0, w.jsxs)('div', {
        'className': 'playlist-hea' + 'ding', 'children': [(0, w.jsx)('h2', {
          'children': _0x3e3eed.title
        }), (0, w.jsx)('p', {
          'className': 'playlist-met' + 'a', 'children': [_0x242074?.['author'], _0x3e3eed.status, _0x3e3eed.year, _0x3e3eed.genres?.['join'](', ')].filter(Boolean).join(' · ')
        }), _0x242074?.['overview'] && (0, w.jsx)('p', {
          'className': 'mg-about', 'children': _0x242074.overview
        })]
      }), (0, w.jsxs)('div', {
        'className': 'mg-actions', 'children': [(0, w.jsx)('button', {
          'type': 'button', 'className': 'games-fav-to' + 'ggle' + (_0x34a412 ? ' on': ''), 'aria-pressed': _0x34a412, 'aria-label': 'Your Library', 'title': _0x34a412 ? 'Remove from ' + 'Your Library': 'Add to Your ' + 'Library', 'onClick': () => _0xb964a3(_0x3e3eed), 'children': (0, w.jsx)(_0x377ee9, {
            'aria-hidden': 'true'
          })
        }), (0, w.jsx)('button', {
          'type': 'button', 'className': 'playlist-pla' + 'y-btn', 'disabled': !_0x3e8a43, 'aria-label': _0x37f690, 'title': _0x37f690, 'onClick': () => _0x57fd6e(_0x242074, _0x3e8a43), 'children': (0, w.jsx)(_0x537bed, {
            'aria-hidden': 'true'
          })
        })]
      })]
    }), _0x171b1c || !_0x242074 || !_0x10cd64.length ? (0, w.jsx)('p', {
      'className': 'mg-note', 'children': _0x171b1c || (_0x242074 ? 'No chapters ' + 'yet.': 'Loading…')
    }): (0, w.jsxs)(w.Fragment, {
      'children': [(0, w.jsxs)('div', {
        'className': 'playlist-lab' + 'el mg-label', 'children': [(0, w.jsxs)('span', {
          'children': [_0x10cd64.length, ' ', _0x4e411d.MJGaj(_0x10cd64.length, 1) ? 'chapter': 'chapters']
        }), (0, w.jsxs)('button', {
          'type': 'button', 'className': 'playlist-add', 'onClick': () => _0x326652(_0x4bf5e2 => !_0x4bf5e2), 'children': [_0x1be685 ? 'Oldest first': 'Newest first', (0, w.jsx)(_, {
            'aria-hidden': 'true'
          })]
        })]
      }), (0, w.jsx)('div', {
        'className': 'playlist-tra' + 'ck-list', 'children': _0x48222a.map(_0xc8f3d8 => {
          let _0x5c0395 = _0xc8f3d8.id === _0x19d954?.['id'];
          return (0, w.jsxs)('button', {
            'type': 'button', 'className': 'track-tile m' + 'g-chapter' + (_0x5c0395 ? ' current': '') + (_0x253a3e.has(_0xc8f3d8.id) ? ' read': ''), 'onClick': () => _0x57fd6e(_0x242074, _0xc8f3d8), 'children': [(0, w.jsx)('span', {
              'className': 'tile-title', 'children': z(_0xc8f3d8)
            }), (0, w.jsx)('span', {
              'className': 'tile-artist', 'children': _0xc8f3d8.number == null ? '': _0xc8f3d8.title
            }), (0, w.jsx)('span', {
              'className': 'tile-time', 'children': _0x5c0395 && !_0x3f9303 ? 'Page ' + _0x3c1bce.page + ' of ' + _0x3c1bce.pages: _0x253a3e.has(_0xc8f3d8.id) ? 'Read': B(_0xc8f3d8.date)
            })]
          }, _0xc8f3d8.id);
        })
      })]
    })]
  });
}
function Y() {
  const _0x1d86ff = {
    'fnfBu': function(_0x35b0d3, _0x37bed5) {
      return _0x35b0d3(_0x37bed5);
    }, 'EiuRl': function(_0x583dc8, _0x47f0b9) {
      return _0x583dc8(_0x47f0b9);
    }, 'CJfLS': function(_0x187eef, _0x3fbe16, _0x384046) {
      return _0x187eef(_0x3fbe16, _0x384046);
    }
  };
  let[_0x493f9d, _0x59e612] = (0, C.useState)({
    'name': 'browse'
  }), [_0x37b0fd, _0x1cc187] = (0, C.useState)(null), [_0x4d04b5, _0x5a1fe9] = (0, C.useState)(''), [_0xc90b9e, _0x2dba5c] = (0, C.useState)(''), [_0x16fa4e, _0x1b9401] = (0, C.useState)(null), [_0x7e67f4, _0x13006a] = (0, C.useState)(null), [_0x16c3c3, _0x20ef32] = (0, C.useState)(() => I(j, [])), [_0x4dea62, _0x56743f] = (0, C.useState)(() => I(M, [])), [_0x3441d9, _0x4b2373] = (0, C.useState)(() => I(N, {})), _0x3ae0a1 = (0, C.useRef)(null), _0x425971 = (0, C.useCallback)(() => {
    _0x123a30 && (_0x5a1fe9(''), _0x123a30.home().then(_0x1cc187)['catch'](_0x20e887 => _0x5a1fe9(_0x20e887.message)));
  }, []);
  (0, C.useEffect)(_0x425971, [_0x425971]), (0, C.useEffect)(() => _0x39cbd5({
    'nav': '.sidebar-nav' + '-item, .side' + 'bar-playlist' + '-item'
  }), []), (0, C.useEffect)(() => {
    const _0x21b3c2 = {
      'iPHqz': function(_0x13685c, _0x58b7f4, _0x48f9e1) {
        return _0x13685c(_0x58b7f4, _0x48f9e1);
      }, 'UCUmC': function(_0x3cc1ef, _0x1af805) {
        return _0x3cc1ef === _0x1af805;
      }, 'iBUBq': function(_0x56adec, _0x1ebebd) {
        return _0x56adec === _0x1ebebd;
      }, 'MIylf': function(_0x76be24, _0x27c250) {
        return _0x1d86ff.fnfBu(_0x76be24, _0x27c250);
      }
    };
    let _0x41cf00 = _0xf3b6d6 => {
      (_0xf3b6d6.key === j || _0xf3b6d6.key === null) && _0x20ef32(_0x21b3c2.iPHqz(I, j, [])), (_0xf3b6d6.key === M || _0x21b3c2.UCUmC(_0xf3b6d6.key, null)) && _0x56743f(I(M, [])), (_0xf3b6d6.key === N || _0x21b3c2.iBUBq(_0xf3b6d6.key, null)) && _0x21b3c2.MIylf(_0x4b2373, I(N, {}));
    };
    return window['addEventList' + 'ener']('storage', _0x41cf00), () => window['removeEventL' + 'istener']('storage', _0x41cf00);
  }, []);
  let _0x209cdc = _0xc90b9e.trim(), _0x17aec0 = _0x493f9d.name === 'library';
  (0, C.useEffect)(() => {
    if (!_0x209cdc || _0x17aec0 || !_0x123a30) {
      _0x1b9401(null);
      return;
    }
    let _0x45d09f = !0, _0x142f36 = setTimeout(() => {
      _0x123a30.search(_0x209cdc).then(_0x599da9 => _0x45d09f && _0x1b9401({
        'q': _0x209cdc, 'items': _0x599da9
      }))['catch'](_0x3b53f5 => _0x45d09f && _0x1b9401({
        'q': _0x209cdc, 'items': [], 'error': _0x3b53f5.message
      }));
    }, 300);
    return () => {
      _0x45d09f = !1, clearTimeout(_0x142f36);
    };
  }, [_0x209cdc, _0x17aec0]);
  let _0x10a5df = _0x6931b9 => {
    _0x13006a(null), _0x2dba5c(''), _0x59e612(_0x6931b9), _0x3ae0a1.current?.['scrollTo'](0, 0);
  }, _0x519d14 = _0x33f2ba => _0x10a5df({
    'name': 'title', 'title': _0x33f2ba
  }), _0x3ede15 = _0x443b4d => _0x16c3c3.find(_0x40b6b4 => _0x40b6b4.id === _0x443b4d) || null, _0x1d170f = _0x3a9f25 => _0x4dea62.some(_0x31cf8f => _0x31cf8f.id === _0x3a9f25), _0x5f8514 = _0x1455f2 => _0x56743f(L(M, _0x1d170f(_0x1455f2.id) ? I(M, []).filter(_0x5a549f => _0x5a549f.id !== _0x1455f2.id): [R(_0x1455f2), ...I(M, []).filter(_0x40c9c3 => _0x40c9c3.id !== _0x1455f2.id)].slice(0, F))), _0x3f4b45 = (_0x13979b, _0x3b1ba8) => {
    let _0x2ae09b = _0x3ede15(_0x13979b.id);
    _0x13006a({
      'title': _0x13979b, 'chapter': _0x3b1ba8, 'page': _0x2ae09b?.['chapter'] === _0x3b1ba8.id && _0x2ae09b.page < _0x2ae09b.pages ? _0x2ae09b.page: 1
    });
  }, _0x3e57ac = (0, C.useCallback)((_0x5f3764, _0x4e441a, _0x1f3724, _0x20aeb3) => {
    let _0x9e3032 = {
      ...R(_0x5f3764), 'chapter': _0x4e441a.id, 'number': _0x4e441a.number, 'page': _0x1f3724, 'pages': _0x20aeb3, 'updated': Date.now()
    };
    if (_0x1d86ff.EiuRl(_0x20ef32, L(j, [_0x9e3032, ..._0x1d86ff.CJfLS(I, j, []).filter(_0x5324b1 => _0x5324b1.id !== _0x5f3764.id)].slice(0, P))), _0x1f3724 < _0x20aeb3) return;
    let _0x30965c = I(N, {});
    _0x30965c[_0x5f3764.id]?.['includes'](_0x4e441a.id) || _0x4b2373(L(N, {
      ..._0x30965c, [_0x5f3764.id]: [..._0x30965c[_0x5f3764.id] || [], _0x4e441a.id]
    }));
  }, []), _0x16f1a8 = (0, C.useCallback)(() => _0x13006a(null), []), _0x382008 = _0x209cdc ? _0x4dea62.filter(_0x5bbc71 => _0x5bbc71.title.toLowerCase().includes(_0x209cdc.toLowerCase())): _0x4dea62, _0x43b791 = (_0x4f4e76, _0x11f73b, _0x31117a) => (0, w.jsxs)('button', {
    'type': 'button', 'className': 'sidebar-nav-' + 'item' + (_0x493f9d.name === _0x4f4e76 ? ' active': ''), 'onClick': () => _0x10a5df({
      'name': _0x4f4e76
    }), 'children': [(0, w.jsx)(_0x31117a, {
      'aria-hidden': 'true'
    }), (0, w.jsx)('span', {
      'className': 'sidebar-labe' + 'l-text', 'children': _0x11f73b
    })]
  });
  return (0, w.jsxs)('div', {
    'className': 'music-shell ' + 'mg', 'children': [(0, w.jsx)(_0x229a01, {
      'name': 'nav', 'label': 'Menu', 'className': 'drawer-fab'
    }), (0, w.jsxs)('aside', {
      'className': 'music-sideba' + 'r mg-sidebar', 'data-drawer': 'nav', 'children': [(0, w.jsx)('div', {
        'className': 'sidebar-head' + 'ing', 'children': 'Manga'
      }), (0, w.jsxs)('nav', {
        'className': 'sidebar-nav', 'aria-label': 'Manga naviga' + 'tion', 'children': [_0x43b791('browse', 'Browse', y), _0x43b791('library', 'Your Library', b)]
      }), _0x16c3c3.length > 0 && (0, w.jsxs)(w.Fragment, {
        'children': [(0, w.jsx)('div', {
          'className': 'sidebar-divi' + 'der'
        }), (0, w.jsx)('div', {
          'className': 'playlist-lab' + 'el', 'children': (0, w.jsx)('span', {
            'children': 'Reading'
          })
        }), (0, w.jsx)('ul', {
          'className': 'sidebar-play' + 'lists', 'children': _0x16c3c3.slice(0, 12).map(_0x370125 => (0, w.jsx)('li', {
            'className': 'sidebar-play' + 'list-row', 'children': (0, w.jsx)('button', {
              'type': 'button', 'className': 'sidebar-play' + 'list-item', 'title': V(_0x370125), 'onClick': () => _0x519d14(_0x370125), 'children': _0x370125.title
            })
          }, _0x370125.id))
        })]
      })]
    }), (0, w.jsx)('main', {
      'className': 'music-main', 'children': _0x7e67f4 ? (0, w.jsx)(A, {
        'title': _0x7e67f4.title, 'chapter': _0x7e67f4.chapter, 'page': _0x7e67f4.page, 'onPage': _0x3e57ac, 'onClose': _0x16f1a8
      }, _0x7e67f4.title.id): (0, w.jsxs)(w.Fragment, {
        'children': [(0, w.jsx)('header', {
          'className': 'music-topbar', 'children': (0, w.jsxs)('div', {
            'className': 'music-search', 'children': [(0, w.jsx)(_0x36e3a1, {
              'aria-hidden': 'true'
            }), (0, w.jsx)('input', {
              'type': 'text', 'value': _0xc90b9e, 'autoComplete': 'off', 'onChange': _0x46e314 => _0x2dba5c(_0x46e314.target.value), 'placeholder': _0x17aec0 ? 'Search your ' + 'library...': 'Search manga' + '...'
            })]
          })
        }), (0, w.jsx)('section', {
          'className': 'music-conten' + 't', 'ref': _0x3ae0a1, 'children': (0, w.jsx)('div', {
            'className': 'music-view', 'children': ((() => {
              if (!_0x123a30) return (0, w.jsx)(K, {
                'icon': y, 'children': (0, w.jsx)('p', {
                  'children': 'Manga isn’t ' + 'available ye' + 't.'
                })
              });
              if (_0x16fa4e && _0x209cdc) return _0x16fa4e.items.length ? (0, w.jsxs)('section', {
                'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
                  'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
                    'children': 'Results'
                  })
                }), (0, w.jsx)('div', {
                  'className': 'music-grid', 'children': _0x16fa4e.items.map(_0x2feccf => (0, w.jsx)(U, {
                    't': _0x2feccf, 'onOpen': _0x519d14
                  }, _0x2feccf.id))
                })]
              }): (0, w.jsx)(K, {
                'icon': _0x36e3a1, 'children': (0, w.jsx)('p', {
                  'children': _0x16fa4e.error || 'Nothing matc' + 'hes “' + _0x16fa4e.q + '”.'
                })
              });
              if (_0x17aec0) return _0x382008.length ? (0, w.jsxs)('section', {
                'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
                  'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
                    'children': 'Your Library'
                  })
                }), (0, w.jsx)('div', {
                  'className': 'music-grid', 'children': _0x382008.map(_0x46a10b => {
                    let _0x26a653 = _0x3ede15(_0x46a10b.id);
                    return (0, w.jsx)(U, {
                      't': _0x46a10b, 'sub': _0x26a653 ? V(_0x26a653): 'Not started', 'onOpen': _0x519d14
                    }, _0x46a10b.id);
                  })
                })]
              }): (0, w.jsx)(K, {
                'icon': b, 'children': (0, w.jsx)('p', {
                  'children': _0x4dea62.length ? 'Nothing in y' + 'our library ' + 'matches “' + _0x209cdc + '”.': 'Manga you li' + 'ke will show' + ' up here.'
                })
              });
              if (_0x493f9d.name === 'all') return (0, w.jsx)(q, {
                'row': _0x493f9d.row, 'onOpen': _0x519d14
              }, _0x493f9d.row.id);
              if (_0x493f9d.name === 'title') {
                let {
                  title: _0x5b8bea
                }
                = _0x493f9d;
                return (0, w.jsx)(J, {
                  'base': _0x5b8bea, 'at': _0x3ede15(_0x5b8bea.id), 'read': _0x3441d9[_0x5b8bea.id], 'inLibrary': _0x1d170f(_0x5b8bea.id), 'onToggle': _0x5f8514, 'onRead': _0x3f4b45
                }, _0x5b8bea.id);
              }
              return _0x4d04b5 ? (0, w.jsxs)(K, {
                'icon': y, 'children': [(0, w.jsx)('p', {
                  'children': _0x4d04b5
                }), (0, w.jsx)('button', {
                  'type': 'button', 'className': 'playlist-add', 'onClick': _0x425971, 'children': 'Try again'
                })]
              }): _0x37b0fd ? (0, w.jsxs)(w.Fragment, {
                'children': [_0x16c3c3.length > 0 && (0, w.jsx)(W, {
                  'title': 'Continue Rea' + 'ding', 'children': _0x16c3c3.map(_0x168193 => (0, w.jsx)(U, {
                    't': _0x168193, 'sub': V(_0x168193), 'onOpen': _0x519d14
                  }, _0x168193.id))
                }), _0x37b0fd.map(_0x515236 => (0, w.jsx)(W, {
                  'title': _0x515236.title, 'onAll': () => _0x10a5df({
                    'name': 'all', 'row': _0x515236
                  }), 'children': _0x515236.items.map(_0x34b368 => (0, w.jsx)(U, {
                    't': _0x34b368, 'onOpen': _0x519d14
                  }, _0x34b368.id))
                }, _0x515236.id))]
              }): (0, w.jsx)(G, {});
            })())
          })
        })]
      })
    })]
  });
}
_0x5592c7(), _0x1c3ce6({
  'mode': 'auto'
}), (0, S.createRoot)(_0x4d1630()).render((0, w.jsx)(Y, {}));

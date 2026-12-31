import {
  i as _0x4108ce, n as _0x105d85, t as _0x3e06d1
}
from './jsx-runtime-BVee80cW.js';
import {
  n as _0x445ef3
}
from './shadowDom-CsjY8UL9.js';
import {
  t as _0x2c478b
}
from './domVeil-DfkTcLjJ.js';
import {
  i as _0x265a30
}
from './mobileNav-CSI7VNvU.js';
import {
  t as _0x11ce7c
}
from './createLucideIcon-DPgenhey.js';
import {
  n as _0x37e5aa, t as _0x151cab
}
from './chevron-down-IHC0MHrO.js';
import {
  t as _0x5db2c4
}
from './chevron-left-BFfAvvwC.js';
import {
  t as _0x2fd10f
}
from './chevron-right-B9SwfZgc.js';
import {
  t as _0x2c6fea
}
from './heart-jsY3cepu.js';
import {
  t as _0x538690
}
from './play-D8E7WZLt.js';
import {
  t as _0x224f60
}
from './search-BZR6U7Zk.js';
import {
  n as _0x2e268d
}
from './mangaSource-ktswdj1A.js';
import {
  o as _0x562171
}
from './cursors-DdW1yf-a.js';
import './veilEntry-C-cCG-qO.js';
import {
  t as _0x2af16f
}
from './DrawerToggle-BXPODz31.js';
var _ = _0x11ce7c('ArrowDownUp', [['path', {
  'd': 'm3 16 4 4 4-' + '4', 'key': '1co6wj'
}], ['path', {
  'd': 'M7 20V4', 'key': '1yoxec'
}], ['path', {
  'd': 'm21 8-4-4-4 ' + '4', 'key': '1c9v7m'
}], ['path', {
  'd': 'M17 4v16', 'key': '7dpous'
}]]), v = _0x11ce7c('ArrowRight', [['path', {
  'd': 'M5 12h14', 'key': '1ays0h'
}], ['path', {
  'd': 'm12 5 7 7-7 ' + '7', 'key': 'xquz4c'
}]]), y = _0x11ce7c('Compass', [['path', {
  'd': 'm16.24 7.76-' + '1.804 5.411a' + '2 2 0 0 1-1.' + '265 1.265L7.' + '76 16.24l1.8' + '04-5.411a2 2' + ' 0 0 1 1.265' + '-1.265z', 'key': '9ktpf1'
}], ['circle', {
  'cx': '12', 'cy': '12', 'r': '10', 'key': '1mglay'
}]]), b = _0x11ce7c('Library', [['path', {
  'd': 'm16 6 4 14', 'key': 'ji33uf'
}], ['path', {
  'd': 'M12 6v14', 'key': '1n7gus'
}], ['path', {
  'd': 'M8 8v12', 'key': '1gg7y9'
}], ['path', {
  'd': 'M4 4v16', 'key': '6qkkli'
}]]), x = _0x11ce7c('RotateCw', [['path', {
  'd': 'M21 12a9 9 0' + ' 1 1-9-9c2.5' + '2 0 4.93 1 6' + '.74 2.74L21 ' + '8', 'key': '1p45f6'
}], ['path', {
  'd': 'M21 3v5h-5', 'key': '1q7to0'
}]]), S = _0x105d85(), C = _0x4108ce(), w = _0x3e06d1();
function T({
  value: _0x5e624a, options: _0x3d2d52, onChange: _0x8b301f, label: _0x52d61b
}) {
  let[_0x4e76e8, _0x536a8b] = (0, C.useState)(!1), _0x39f420 = (0, C.useRef)(null);
  (0, C.useEffect)(() => {
    if (!_0x4e76e8) return;
    _0x39f420.current['querySelecto' + 'r']('.selected')?.['scrollIntoVi' + 'ew']({
      'block': 'nearest'
    });
    let _0x54ccc2 = _0x288f56 => {
      _0x39f420.current?.['contains'](_0x288f56.target) || _0x536a8b(!1);
    }, _0xb2e900 = _0xc28d44 => {
      _0xc28d44.key === 'Escape' && (_0xc28d44['stopPropagat' + 'ion'](), _0x536a8b(!1));
    };
    return document['addEventList' + 'ener']('mousedown', _0x54ccc2), document['addEventList' + 'ener']('keydown', _0xb2e900, !0), () => {
      document['removeEventL' + 'istener']('mousedown', _0x54ccc2), document['removeEventL' + 'istener']('keydown', _0xb2e900, !0);
    };
  }, [_0x4e76e8]);
  let _0x4b4492 = _0x20db99 => {
    _0x536a8b(!1), _0x20db99 !== _0x5e624a && _0x8b301f(_0x20db99);
  };
  return (0, w.jsxs)('div', {
    'className': 'source-picke' + 'r' + (_0x4e76e8 ? ' open': ''), 'ref': _0x39f420, 'children': [(0, w.jsxs)('button', {
      'type': 'button', 'className': 'source-picke' + 'r-trigger', 'aria-haspopup': 'listbox', 'aria-expanded': _0x4e76e8, 'aria-label': _0x52d61b, 'onClick': () => _0x536a8b(_0x8d3bbf => !_0x8d3bbf), 'children': [(0, w.jsx)('span', {
        'className': 'source-picke' + 'r-label', 'children': _0x3d2d52.find(_0x4f3668 => _0x4f3668.value === _0x5e624a)?.['label']
      }), (0, w.jsx)(_0x151cab, {
        'className': 'chevron-icon', 'aria-hidden': 'true'
      })]
    }), (0, w.jsx)('ul', {
      'className': 'source-picke' + 'r-menu', 'role': 'listbox', 'aria-label': _0x52d61b, 'inert': !_0x4e76e8, 'children': _0x3d2d52.map(_0x391096 => (0, w.jsx)('li', {
        'role': 'option', 'tabIndex': 0, 'aria-selected': _0x391096.value === _0x5e624a, 'className': 'source-picke' + 'r-option' + (_0x391096.value === _0x5e624a ? ' selected': ''), 'onClick': () => _0x4b4492(_0x391096.value), 'onKeyDown': _0x340ed2 => {
          _0x340ed2.key === 'Enter' && _0x4b4492(_0x391096.value);
        }, 'children': _0x391096.label
      }, _0x391096.value))
    })]
  });
}
var E = 'achroma-mang' + 'a-reader';
function D() {
  let _0x1eec00 = null;
  try {
    _0x1eec00 = JSON.parse(localStorage.getItem(E) || 'null');
  } catch {}return {
    'layout': _0x1eec00?.['layout'] === 'pages' ? 'pages': 'scroll', 'dir': _0x1eec00?.['dir'] === 'ltr' ? 'ltr': 'rtl'
  };
}
var O = _0x3dc0a3 => _0x3dc0a3.number == null ? _0x3dc0a3.title || 'Chapter': 'Chapter ' + _0x3dc0a3.number;
function k({
  p: _0x4f9a14, n: _0x3716ce, eager: _0x1301aa
}) {
  const _0x1bae81 = {
    'kMjHv': function(_0x51ac87, _0x36cb79) {
      return _0x51ac87(_0x36cb79);
    }
  };
  let[_0x488667, _0x99800c] = (0, C.useState)(0), [_0xa683ba, _0x58f2b7] = (0, C.useState)(''), _0x3784b2 = _0x4f9a14.width && _0x4f9a14.height ? _0x4f9a14.width + ' / ' + _0x4f9a14.height: _0xa683ba === 'loaded' ? void 0: '2 / 3';
  return (0, w.jsx)('div', {
    'className': 'mg-sheet', 'data-page': _0x3716ce, 'style': {
      'aspectRatio': _0x3784b2
    }, 'children': _0xa683ba === 'failed' ? (0, w.jsxs)('button', {
      'type': 'button', 'className': 'playlist-add', 'onClick': () => {
        _0x58f2b7(''), _0x1bae81.kMjHv(_0x99800c, _0x117b4a => _0x117b4a + 1);
      }, 'children': ['Page ', _0x3716ce, ' didn’t load' + '. Try again', (0, w.jsx)(x, {
        'aria-hidden': 'true'
      })]
    }): (0, w.jsx)('img', {
      'src': _0x4f9a14.src, 'alt': 'Page ' + _0x3716ce, 'loading': _0x1301aa ? 'eager': 'lazy', 'decoding': 'async', 'draggable': !1, 'onLoad': () => _0x58f2b7('loaded'), 'onError': () => _0x58f2b7('failed')
    }, _0x488667)
  });
}
function A({
  title: _0x4fa225, chapter: _0x326faa, page: _0x48d2c0, onPage: _0x5ebe73, onClose: _0x5889a1
}) {
  const _0x37961e = {
    'ibpKw': function(_0x4342ac, _0x589cc0) {
      return _0x4342ac(_0x589cc0);
    }, 'oIDed': function(_0x2c3f67, _0x1dc9af) {
      return _0x2c3f67 > _0x1dc9af;
    }, 'TGkTg': function(_0x38721e, _0x58bc63) {
      return _0x38721e >> _0x58bc63;
    }, 'kXeiq': function(_0x2db436, _0x284994) {
      return _0x2db436 < _0x284994;
    }, 'ocJhv': function(_0x31c476, _0x3c342d) {
      return _0x31c476 / _0x3c342d;
    }, 'MAaoH': function(_0x1f9389, _0x333789) {
      return _0x1f9389 + _0x333789;
    }, 'yRWqJ': function(_0x482cd4, _0x3bed9b) {
      return _0x482cd4 - _0x3bed9b;
    }, 'cTRCB': function(_0x38d188, _0x2f0099) {
      return _0x38d188 === _0x2f0099;
    }, 'jwmYU': function(_0x2e89f7, _0x90c009) {
      return _0x2e89f7 <= _0x90c009;
    }
  };
  let[_0x537a85, _0x523309] = (0, C.useState)(D), [_0x1fb078, _0x552558] = (0, C.useState)(_0x326faa), [_0x76c85, _0x3a8a93] = (0, C.useState)(null), [_0x4d271c, _0x25b466] = (0, C.useState)(_0x48d2c0), [_0x34b59e, _0x2ff01b] = (0, C.useState)(''), [_0x1e9729, _0x58a23b] = (0, C.useState)(0), _0x2fc189 = (0, C.useRef)(null), _0x3af683 = (0, C.useRef)(_0x48d2c0), {
    layout: _0x52ce15, dir: _0x32a4d2
  }
  = _0x537a85, _0x3d3db6 = _0x76c85?.['length'] || 0, _0x2ebc89 = _0x5188cc => _0x523309(_0x33a456 => {
    let _0x1c9170 = {
      ..._0x33a456, ..._0x5188cc
    };
    try {
      localStorage.setItem(E, JSON.stringify(_0x1c9170));
    } catch {}return _0x1c9170;
  }), _0x5a6986 = _0x4fa225.chapters.findIndex(_0xd31a8f => _0xd31a8f.id === _0x1fb078.id), _0x345bb7 = _0x5a6986 >= 0 && _0x5a6986 < _0x4fa225.chapters.length - 1 ? _0x4fa225.chapters[_0x37961e.MAaoH(_0x5a6986, 1)]: void 0, _0x4423b7 = _0x5a6986 > 0 ? _0x4fa225.chapters[_0x37961e.yRWqJ(_0x5a6986, 1)]: void 0, _0x990472 = (0, C.useCallback)((_0x111c53, _0x34023a = 1) => {
    _0x3af683.current = _0x34023a, _0x3a8a93(null), _0x25b466(1), _0x37961e.ibpKw(_0x552558, _0x111c53);
  }, []);
  (0, C.useEffect)(() => {
    let _0x583451 = !0;
    return _0x2ff01b(''), _0x2e268d.pages(_0x4fa225.id, _0x1fb078.id).then(_0x1145ba => {
      if (_0x583451) {
        if (!_0x1145ba.length) {
          _0x2ff01b('This chapter' + ' has no page' + 's.');
          return;
        }
        _0x25b466(_0x3af683.current === 'last' ? _0x1145ba.length: Math.min(_0x3af683.current, _0x1145ba.length)), _0x3a8a93(_0x1145ba);
      }
    })['catch'](_0x25dc5f => _0x583451 && _0x2ff01b(_0x25dc5f.message)), () => {
      _0x583451 = !1;
    };
  }, [_0x4fa225.id, _0x1fb078.id, _0x1e9729]), (0, C.useEffect)(() => {
    _0x3d3db6 && _0x5ebe73(_0x4fa225, _0x1fb078, _0x4d271c, _0x3d3db6);
  }, [_0x4d271c, _0x3d3db6, _0x1fb078]);
  let _0x1480cb = _0x34ec4b => {
    _0x52ce15 === 'scroll' && _0x2fc189.current['querySelecto' + 'r']('[data-page="' + _0x34ec4b + '"]')?.['scrollIntoVi' + 'ew']();
  }, _0x590487 = _0x294851 => {
    if (!_0x3d3db6) return;
    let _0x1d6816 = _0x4d271c + _0x294851;
    _0x1d6816 < 1 || _0x37961e.oIDed(_0x1d6816, _0x3d3db6) || (_0x25b466(_0x1d6816), _0x1480cb(_0x1d6816));
  };
  (0, C.useEffect)(() => {
    _0x76c85 && (_0x2fc189.current.focus({
      'preventScroll': !0
    }), _0x1480cb(_0x4d271c));
  }, [_0x76c85, _0x52ce15]);
  let _0x325795 = () => {
    let _0x13ae43 = _0x2fc189.current;
    if (_0x52ce15 !== 'scroll' || !_0x76c85) return;
    let _0x39a42b = _0x13ae43.scrollTop + _0x13ae43.clientHeight >= _0x13ae43.scrollHeight - 40, _0x230a8c = _0x13ae43['getBoundingC' + 'lientRect']().top + _0x13ae43.clientHeight / 2, _0x34d139 = _0x13ae43['querySelecto' + 'rAll']('[data-page]'), _0x1b982a = 0, _0x2d51b3 = _0x34d139.length - 1;
    for (; _0x1b982a < _0x2d51b3; ) {
      let _0x38de35 = _0x37961e.TGkTg(_0x1b982a + _0x2d51b3 + 1, 1);
      _0x34d139[_0x38de35]['getBoundingC' + 'lientRect']().top <= _0x230a8c ? _0x1b982a = _0x38de35: _0x2d51b3 = _0x38de35 - 1;
    }
    _0x25b466(_0x39a42b ? _0x34d139.length: _0x1b982a + 1);
  }, _0x27b930 = (0, C.useCallback)(_0x49cf42 => {
    if (!_0x3d3db6) return;
    let _0x5edea7 = _0x4d271c + _0x49cf42;
    _0x5edea7 > _0x3d3db6 ? _0x345bb7 && _0x990472(_0x345bb7): _0x37961e.kXeiq(_0x5edea7, 1) ? _0x4423b7 && _0x990472(_0x4423b7, 'last'): _0x37961e.ibpKw(_0x25b466, _0x5edea7);
  }, [_0x4d271c, _0x3d3db6, _0x345bb7, _0x4423b7, _0x990472]);
  (0, C.useEffect)(() => {
    let _0x4ac84a = _0x4e0f0f => {
      if (_0x4e0f0f.key === 'Escape') {
        _0x5889a1();
        return;
      }
      _0x52ce15 !== 'pages' || _0x4e0f0f.ctrlKey || _0x4e0f0f.metaKey || _0x4e0f0f.altKey || _0x4e0f0f.target.type === 'range' || ((_0x4e0f0f.key === 'ArrowLeft' || _0x4e0f0f.key === 'ArrowRight') && (_0x4e0f0f['preventDefau' + 'lt'](), _0x27b930(_0x4e0f0f.key === 'ArrowRight' == (_0x32a4d2 === 'ltr') ? 1: -1)), _0x4e0f0f.key === ' ' && _0x4e0f0f.target === _0x2fc189.current && (_0x4e0f0f['preventDefau' + 'lt'](), _0x37961e.ibpKw(_0x27b930, _0x4e0f0f.shiftKey ? -1: 1)));
    };
    return window['addEventList' + 'ener']('keydown', _0x4ac84a), () => window['removeEventL' + 'istener']('keydown', _0x4ac84a);
  }, [_0x52ce15, _0x32a4d2, _0x27b930, _0x5889a1]);
  let _0x21d631 = _0x58ddab => {
    if (_0x52ce15 !== 'pages' || _0x58ddab.target.closest('button')) return;
    let _0x1a9a3d = _0x2fc189.current['getBoundingC' + 'lientRect']();
    _0x27b930(_0x58ddab.clientX > _0x1a9a3d.left + _0x37961e.ocJhv(_0x1a9a3d.width, 2) == (_0x32a4d2 === 'ltr') ? 1: -1);
  };
  (0, C.useEffect)(() => {
    _0x52ce15 === 'pages' && _0x76c85 && _0x76c85.slice(_0x4d271c, _0x4d271c + 2).forEach(_0x4df9a2 => {
      new Image().src = _0x4df9a2.src;
    });
  }, [_0x52ce15, _0x76c85, _0x4d271c]);
  let _0xe61e3c = _0x52ce15 === 'pages' && _0x32a4d2 === 'rtl';
  return (0, w.jsxs)(w.Fragment, {
    'children': [(0, w.jsxs)('header', {
      'className': 'music-topbar' + ' mg-bar', 'children': [(0, w.jsx)('div', {
        'className': 'row-nav', 'children': (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Back to chap' + 'ters', 'title': 'Back to chap' + 'ters', 'onClick': _0x5889a1, 'children': (0, w.jsx)(_0x37e5aa, {})
        })
      }), (0, w.jsx)('h1', {
        'className': 'mg-bar-title', 'children': _0x4fa225.title
      }), (0, w.jsxs)('div', {
        'className': 'row-nav mg-b' + 'ar-chapter', 'children': [(0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Previous cha' + 'pter', 'title': 'Previous cha' + 'pter', 'disabled': !_0x4423b7, 'onClick': () => _0x990472(_0x4423b7), 'children': (0, w.jsx)(_0x5db2c4, {})
        }), (0, w.jsx)(T, {
          'label': 'Chapter', 'value': _0x1fb078.id, 'onChange': _0xe7881d => _0x990472(_0x4fa225.chapters.find(_0x4f101f => _0x4f101f.id === _0xe7881d)), 'options': _0x4fa225.chapters.map(_0x308e32 => ({
            'value': _0x308e32.id, 'label': O(_0x308e32)
          }))
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Next chapter', 'title': 'Next chapter', 'disabled': !_0x345bb7, 'onClick': () => _0x990472(_0x345bb7), 'children': (0, w.jsx)(_0x2fd10f, {})
        })]
      }), _0x52ce15 === 'pages' && (0, w.jsx)('button', {
        'type': 'button', 'className': 'games-fav-to' + 'ggle', 'aria-label': _0xe61e3c ? 'Reading righ' + 't to left': 'Reading left' + ' to right', 'title': _0xe61e3c ? 'Reading righ' + 't to left': 'Reading left' + ' to right', 'onClick': () => _0x2ebc89({
          'dir': _0xe61e3c ? 'ltr': 'rtl'
        }), 'children': _0xe61e3c ? (0, w.jsx)(_0x37e5aa, {}): (0, w.jsx)(v, {})
      }), (0, w.jsxs)('div', {
        'className': 'mode-toggle', 'data-mode': _0x52ce15, 'role': 'radiogroup', 'aria-label': 'Layout', 'children': [(0, w.jsx)('div', {
          'className': 'mode-toggle-' + 'thumb'
        }), [['scroll', 'Scroll'], ['pages', 'Pages']].map(([_0x7dc0bd, _0x2d9993]) => (0, w.jsx)('button', {
          'type': 'button', 'role': 'radio', 'aria-checked': _0x52ce15 === _0x7dc0bd, 'className': 'mode-toggle-' + 'option' + (_0x52ce15 === _0x7dc0bd ? ' selected': ''), 'onClick': () => _0x2ebc89({
            'layout': _0x7dc0bd
          }), 'children': _0x2d9993
        }, _0x7dc0bd))]
      })]
    }), (0, w.jsx)('div', {
      'className': 'music-conten' + 't mg-view ' + _0x52ce15, 'ref': _0x2fc189, 'tabIndex': -1, 'onScroll': _0x325795, 'onClick': _0x21d631, 'children': _0x34b59e ? (0, w.jsxs)('div', {
        'className': 'music-placeh' + 'older', 'children': [(0, w.jsx)('p', {
          'children': _0x34b59e
        }), (0, w.jsx)('button', {
          'type': 'button', 'className': 'playlist-add', 'onClick': () => _0x58a23b(_0x591619 => _0x591619 + 1), 'children': 'Try again'
        })]
      }): _0x76c85 ? _0x37961e.cTRCB(_0x52ce15, 'pages') ? (0, w.jsx)(k, {
        'p': _0x76c85[_0x4d271c - 1], 'n': _0x4d271c, 'eager': !0
      }, _0x1fb078.id + '-' + _0x4d271c): (0, w.jsxs)(w.Fragment, {
        'children': [_0x76c85.map((_0x5b88d5, _0xba3ff3) => (0, w.jsx)(k, {
          'p': _0x5b88d5, 'n': _0xba3ff3 + 1, 'eager': Math.abs(_0xba3ff3 + 1 - _0x4d271c) < 3
        }, _0x1fb078.id + '-' + _0xba3ff3)), (0, w.jsxs)('button', {
          'type': 'button', 'className': 'new-playlist' + '-btn mg-next', 'onClick': () => _0x345bb7 ? _0x990472(_0x345bb7): _0x5889a1(), 'children': [_0x345bb7 ? 'Next: ' + O(_0x345bb7): 'Back to chap' + 'ters', _0x345bb7 && (0, w.jsx)(_0x2fd10f, {
            'aria-hidden': 'true'
          })]
        })]
      }): (0, w.jsx)('div', {
        'className': 'music-placeh' + 'older', 'children': (0, w.jsx)('p', {
          'children': 'Loading…'
        })
      })
    }), (0, w.jsxs)('div', {
      'className': 'np-seek-row ' + 'mg-seek', 'dir': _0xe61e3c ? 'rtl': 'ltr', 'children': [(0, w.jsx)('button', {
        'type': 'button', 'className': 'mg-page-btn', 'aria-label': 'Previous pag' + 'e', 'title': 'Previous pag' + 'e', 'disabled': !_0x3d3db6 || _0x37961e.jwmYU(_0x4d271c, 1), 'onClick': () => _0x590487(-1), 'children': _0xe61e3c ? (0, w.jsx)(_0x2fd10f, {
          'aria-hidden': 'true'
        }): (0, w.jsx)(_0x5db2c4, {
          'aria-hidden': 'true'
        })
      }), (0, w.jsx)('span', {
        'className': 'player-time', 'children': _0x3d3db6 ? _0x4d271c: ''
      }), (0, w.jsx)('input', {
        'type': 'range', 'min': '1', 'max': Math.max(_0x3d3db6, 1), 'value': _0x3d3db6 ? _0x4d271c: 1, 'disabled': !_0x3d3db6, 'aria-label': 'Page', 'onChange': _0x43b809 => {
          let _0x162133 = Number(_0x43b809.target.value);
          _0x25b466(_0x162133), _0x1480cb(_0x162133);
        }
      }), (0, w.jsx)('span', {
        'className': 'player-time', 'children': _0x3d3db6 || ''
      }), (0, w.jsx)('button', {
        'type': 'button', 'className': 'mg-page-btn', 'aria-label': 'Next page', 'title': 'Next page', 'disabled': !_0x3d3db6 || _0x4d271c >= _0x3d3db6, 'onClick': () => _0x590487(1), 'children': _0xe61e3c ? (0, w.jsx)(_0x5db2c4, {
          'aria-hidden': 'true'
        }): (0, w.jsx)(_0x2fd10f, {
          'aria-hidden': 'true'
        })
      })]
    })]
  });
}
var j = 'achroma-mang' + 'a-progress', M = 'achroma-mang' + 'a-library', N = 'achroma-mang' + 'a-read', P = 60, F = 500;
function I(_0x4fa7e9, _0x181418) {
  try {
    let _0x5aa6fe = JSON.parse(localStorage.getItem(_0x4fa7e9) || 'null');
    return _0x5aa6fe && typeof _0x5aa6fe == 'object' && Array.isArray(_0x5aa6fe) === Array.isArray(_0x181418) ? _0x5aa6fe: _0x181418;
  } catch {
    return _0x181418;
  }
}
function L(_0x48807c, _0x358070) {
  try {
    localStorage.setItem(_0x48807c, JSON.stringify(_0x358070));
  } catch {}return _0x358070;
}
var R = ({
  id: _0x119e02, title: _0x4913a8, cover: _0x1e14d3, year: _0x4d9cc6, status: _0x22faa0, genres: _0x177459, latest: _0xaaf797
}) => ({
  'id': _0x119e02, 'title': _0x4913a8, 'cover': _0x1e14d3, 'year': _0x4d9cc6, 'status': _0x22faa0, 'genres': _0x177459, 'latest': _0xaaf797
}), z = _0x5e0831 => _0x5e0831.number == null ? _0x5e0831.title || 'Chapter': 'Chapter ' + _0x5e0831.number, B = _0x5c4bf2 => _0x5c4bf2 ? new Date(_0x5c4bf2)['toLocaleDate' + 'String'](void 0, {
  'day': 'numeric', 'month': 'short', 'year': 'numeric'
}): '', V = _0x5ed008 => _0x5ed008.number == null ? 'Page ' + _0x5ed008.page + ' of ' + _0x5ed008.pages: _0x5ed008.page >= _0x5ed008.pages ? 'Finished cha' + 'pter ' + _0x5ed008.number: 'Chapter ' + _0x5ed008.number + ', page ' + _0x5ed008.page;
function H({
  src: _0x157ace
}) {
  let[_0x14b12d, _0x2942ed] = (0, C.useState)(!1);
  return _0x157ace ? (0, w.jsx)('img', {
    'src': _0x157ace, 'alt': '', 'loading': 'lazy', 'decoding': 'async', 'className': _0x14b12d ? 'loaded': '', 'onLoad': () => _0x2942ed(!0)
  }): null;
}
function U({
  t: _0x589524, sub: _0x1c8b34, onOpen: _0x4328dd
}) {
  return (0, w.jsxs)('button', {
    'type': 'button', 'className': 'music-card', 'onClick': () => _0x4328dd(_0x589524), 'children': [(0, w.jsx)('span', {
      'className': 'card-art', 'children': (0, w.jsx)(H, {
        'src': _0x589524.cover
      })
    }), (0, w.jsxs)('span', {
      'className': 'card-info', 'children': [(0, w.jsx)('span', {
        'className': 'card-title', 'children': _0x589524.title
      }), (0, w.jsx)('span', {
        'className': 'card-artist', 'children': _0x1c8b34 ?? (_0x589524.latest ? 'Chapter ' + _0x589524.latest: _0x589524.status)
      })]
    })]
  });
}
function W({
  title: _0x335c51, onAll: _0x23f7f2, children: _0x2e360a
}) {
  const _0x585e33 = {
    'rHpHu': function(_0x4470bb, _0x10d727) {
      return _0x4470bb < _0x10d727;
    }
  };
  let _0x5b05b4 = (0, C.useRef)(null), [_0x433287, _0x51de07] = (0, C.useState)({
    'start': !0, 'end': !1
  }), _0x48a489 = () => {
    let _0x436181 = _0x5b05b4.current;
    _0x436181 && _0x51de07({
      'start': _0x585e33.rHpHu(_0x436181.scrollLeft, 4), 'end': _0x436181.scrollLeft + _0x436181.clientWidth > _0x436181.scrollWidth - 4
    });
  };
  (0, C.useEffect)(() => (_0x48a489(), window['addEventList' + 'ener']('resize', _0x48a489), () => window['removeEventL' + 'istener']('resize', _0x48a489)), [_0x2e360a]);
  let _0x2fd25e = _0x50003c => _0x5b05b4.current.scrollBy({
    'left': _0x50003c * _0x5b05b4.current.clientWidth * 0.8
  });
  return (0, w.jsxs)('section', {
    'className': 'music-sectio' + 'n', 'children': [(0, w.jsxs)('div', {
      'className': 'music-sectio' + 'n-head', 'children': [(0, w.jsx)('h2', {
        'children': _0x335c51
      }), (0, w.jsxs)('div', {
        'className': 'row-nav', 'children': [_0x23f7f2 && (0, w.jsx)('span', {
          'className': 'mg-all', 'children': (0, w.jsx)('button', {
            'type': 'button', 'className': 'playlist-add', 'onClick': _0x23f7f2, 'children': 'See all'
          })
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Scroll left', 'disabled': _0x433287.start, 'onClick': () => _0x2fd25e(-1), 'children': (0, w.jsx)(_0x5db2c4, {})
        }), (0, w.jsx)('button', {
          'type': 'button', 'aria-label': 'Scroll right', 'disabled': _0x433287.end, 'onClick': () => _0x2fd25e(1), 'children': (0, w.jsx)(_0x2fd10f, {})
        })]
      })]
    }), (0, w.jsx)('div', {
      'className': 'music-row', 'ref': _0x5b05b4, 'onScroll': _0x48a489, 'children': _0x2e360a
    })]
  });
}
function G() {
  return[0, 1].map(_0x52a302 => (0, w.jsxs)('div', {
    'className': 'music-skel-s' + 'ection', 'aria-busy': 'true', 'children': [(0, w.jsx)('div', {
      'className': 'music-skel-h' + 'eading'
    }), (0, w.jsx)('div', {
      'className': 'music-row', 'children': Array.from({
        'length': 7
      }, (_0x45feb4, _0x30c86a) => (0, w.jsxs)('div', {
        'className': 'skel-card', 'children': [(0, w.jsx)('div', {
          'className': 'skel-art'
        }), (0, w.jsx)('div', {
          'className': 'skel-line w-' + '70'
        }), (0, w.jsx)('div', {
          'className': 'skel-line w-' + '45'
        })]
      }, _0x30c86a))
    })]
  }, _0x52a302));
}
var K = ({
  icon: _0x448e3b, children: _0x10255d
}) => (0, w.jsxs)('div', {
  'className': 'music-placeh' + 'older', 'children': [(0, w.jsx)(_0x448e3b, {
    'aria-hidden': 'true'
  }), _0x10255d]
});
function q({
  row: _0x7a66a3, onOpen: _0x39e436
}) {
  let[_0x46603d, _0x5608e0] = (0, C.useState)({
    'items': [], 'page': 0, 'more': !0, 'error': ''
  }), _0x2d220c = (0, C.useRef)(!1), _0x4244b1 = (0, C.useRef)(null);
  return (0, C.useEffect)(() => {
    let _0x5a7eaa = new IntersectionObserver(async([_0xd7c9a]) => {
      if (_0xd7c9a['isIntersecti' + 'ng'] && _0x46603d.more && !_0x2d220c.current) {
        _0x2d220c.current = !0;
        try {
          let _0x45c74f = _0x46603d.page + 1, _0x3b9912 = await _0x2e268d.browse(_0x7a66a3.id, _0x45c74f), _0x275fb2 = new Set(_0x46603d.items.map(_0x2014b4 => _0x2014b4.id));
          _0x2d220c.current = !1, _0x5608e0({
            'items': [..._0x46603d.items, ..._0x3b9912.items.filter(_0x1c4e33 => !_0x275fb2.has(_0x1c4e33.id))], 'page': _0x45c74f, 'more': _0x3b9912.more, 'error': ''
          });
        } catch (_0x44c390) {
          _0x2d220c.current = !1, _0x5608e0(_0x46f9d7 => ({
            ..._0x46f9d7, 'more': !1, 'error': _0x44c390.message
          }));
        }
      }
    }, {
      'rootMargin': '600px'
    });
    return _0x5a7eaa.observe(_0x4244b1.current), () => _0x5a7eaa.disconnect();
  }, [_0x46603d, _0x7a66a3.id]), (0, w.jsxs)('section', {
    'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
      'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
        'children': _0x7a66a3.title
      })
    }), (0, w.jsx)('div', {
      'className': 'music-grid', 'children': _0x46603d.items.map(_0x56b809 => (0, w.jsx)(U, {
        't': _0x56b809, 'onOpen': _0x39e436
      }, _0x56b809.id))
    }), (0, w.jsx)('div', {
      'ref': _0x4244b1, 'className': 'mg-note', 'children': _0x46603d.error || (_0x46603d.more ? 'Loading…': '')
    })]
  });
}
function J({
  base: _0x3f1736, at: _0x14c417, read: _0x11f8aa, inLibrary: _0x30397d, onToggle: _0x2e4eba, onRead: _0x58feca
}) {
  const _0x2fc585 = {
    'NZtrp': function(_0x4ac871, _0x2a0c29) {
      return _0x4ac871(_0x2a0c29);
    }
  };
  let[_0x2f45cb, _0x4ce8e9] = (0, C.useState)(null), [_0x3f3b89, _0x4b4a01] = (0, C.useState)(''), [_0x5f4f60, _0x3c8613] = (0, C.useState)(!0);
  (0, C.useEffect)(() => {
    let _0x2ed990 = !0;
    return _0x2e268d.title(_0x3f1736.id).then(_0x383f23 => _0x2ed990 && _0x4ce8e9(_0x383f23))['catch'](_0x242727 => _0x2ed990 && _0x4b4a01(_0x242727.message)), () => {
      _0x2ed990 = !1;
    };
  }, [_0x3f1736.id]);
  let _0x2c882c = _0x2f45cb || _0x3f1736, _0xdd02c3 = _0x2f45cb?.['chapters'] || [], _0x38c7bb = (0, C.useMemo)(() => _0x5f4f60 ? _0xdd02c3: [..._0xdd02c3].reverse(), [_0xdd02c3, _0x5f4f60]), _0xfe891d = (0, C.useMemo)(() => new Set(_0x11f8aa), [_0x11f8aa]), _0x1a15b2 = _0x14c417 ? _0xdd02c3.findIndex(_0x4014ac => _0x4014ac.id === _0x14c417.chapter): -1, _0x1ab9ac = _0x1a15b2 >= 0 && _0x14c417.page >= _0x14c417.pages, _0x1bb2f4 = _0x1a15b2 < 0 ? null: _0x1ab9ac ? _0xdd02c3[_0x1a15b2 + 1]: _0xdd02c3[_0x1a15b2], _0x329eb7 = _0x1bb2f4 || (_0x1ab9ac ? _0xdd02c3[_0xdd02c3.length - 1]: _0xdd02c3[0]), _0x4a6597 = _0x1bb2f4 ? 'Continue ' + z(_0x1bb2f4).toLowerCase(): _0x1ab9ac ? 'Read the lat' + 'est chapter ' + 'again': 'Start readin' + 'g';
  return (0, w.jsxs)(w.Fragment, {
    'children': [(0, w.jsxs)('div', {
      'className': 'playlist-hea' + 'der mg-heade' + 'r', 'children': [(0, w.jsx)('span', {
        'className': 'mg-cover', 'children': _0x2c882c.cover && (0, w.jsx)('img', {
          'src': _0x2c882c.cover, 'alt': ''
        })
      }), (0, w.jsxs)('div', {
        'className': 'playlist-hea' + 'ding', 'children': [(0, w.jsx)('h2', {
          'children': _0x2c882c.title
        }), (0, w.jsx)('p', {
          'className': 'playlist-met' + 'a', 'children': [_0x2f45cb?.['author'], _0x2c882c.status, _0x2c882c.year, _0x2c882c.genres?.['join'](', ')].filter(Boolean).join(' · ')
        }), _0x2f45cb?.['overview'] && (0, w.jsx)('p', {
          'className': 'mg-about', 'children': _0x2f45cb.overview
        })]
      }), (0, w.jsxs)('div', {
        'className': 'mg-actions', 'children': [(0, w.jsx)('button', {
          'type': 'button', 'className': 'games-fav-to' + 'ggle' + (_0x30397d ? ' on': ''), 'aria-pressed': _0x30397d, 'aria-label': 'Your Library', 'title': _0x30397d ? 'Remove from ' + 'Your Library': 'Add to Your ' + 'Library', 'onClick': () => _0x2e4eba(_0x2c882c), 'children': (0, w.jsx)(_0x2c6fea, {
            'aria-hidden': 'true'
          })
        }), (0, w.jsx)('button', {
          'type': 'button', 'className': 'playlist-pla' + 'y-btn', 'disabled': !_0x329eb7, 'aria-label': _0x4a6597, 'title': _0x4a6597, 'onClick': () => _0x58feca(_0x2f45cb, _0x329eb7), 'children': (0, w.jsx)(_0x538690, {
            'aria-hidden': 'true'
          })
        })]
      })]
    }), _0x3f3b89 || !_0x2f45cb || !_0xdd02c3.length ? (0, w.jsx)('p', {
      'className': 'mg-note', 'children': _0x3f3b89 || (_0x2f45cb ? 'No chapters ' + 'yet.': 'Loading…')
    }): (0, w.jsxs)(w.Fragment, {
      'children': [(0, w.jsxs)('div', {
        'className': 'playlist-lab' + 'el mg-label', 'children': [(0, w.jsxs)('span', {
          'children': [_0xdd02c3.length, ' ', _0xdd02c3.length === 1 ? 'chapter': 'chapters']
        }), (0, w.jsxs)('button', {
          'type': 'button', 'className': 'playlist-add', 'onClick': () => _0x3c8613(_0x591365 => !_0x591365), 'children': [_0x5f4f60 ? 'Oldest first': 'Newest first', (0, w.jsx)(_, {
            'aria-hidden': 'true'
          })]
        })]
      }), (0, w.jsx)('div', {
        'className': 'playlist-tra' + 'ck-list', 'children': _0x38c7bb.map(_0x253608 => {
          let _0x37fdef = _0x253608.id === _0x1bb2f4?.['id'];
          return (0, w.jsxs)('button', {
            'type': 'button', 'className': 'track-tile m' + 'g-chapter' + (_0x37fdef ? ' current': '') + (_0xfe891d.has(_0x253608.id) ? ' read': ''), 'onClick': () => _0x58feca(_0x2f45cb, _0x253608), 'children': [(0, w.jsx)('span', {
              'className': 'tile-title', 'children': _0x2fc585.NZtrp(z, _0x253608)
            }), (0, w.jsx)('span', {
              'className': 'tile-artist', 'children': _0x253608.number == null ? '': _0x253608.title
            }), (0, w.jsx)('span', {
              'className': 'tile-time', 'children': _0x37fdef && !_0x1ab9ac ? 'Page ' + _0x14c417.page + ' of ' + _0x14c417.pages: _0xfe891d.has(_0x253608.id) ? 'Read': B(_0x253608.date)
            })]
          }, _0x253608.id);
        })
      })]
    })]
  });
}
function Y() {
  const _0xdf80bd = {
    'wdouc': function(_0x2a0446, _0x185ec5) {
      return _0x2a0446(_0x185ec5);
    }, 'ZEBDC': function(_0x457c90, _0x2b4dd1, _0x15275b) {
      return _0x457c90(_0x2b4dd1, _0x15275b);
    }, 'bGmmr': function(_0x17fbac, _0x67904e) {
      return _0x17fbac(_0x67904e);
    }, 'sqbex': function(_0x4b43e8, _0x44b761, _0x171e29) {
      return _0x4b43e8(_0x44b761, _0x171e29);
    }, 'FQPUQ': function(_0x409273, _0x36c52e, _0x576a6b, _0x4b16a2) {
      return _0x409273(_0x36c52e, _0x576a6b, _0x4b16a2);
    }, 'uzqxk': function(_0x1b808c, _0x561098, _0x25506f, _0x77249) {
      return _0x1b808c(_0x561098, _0x25506f, _0x77249);
    }
  };
  let[_0x5ee072, _0x4dfbb9] = (0, C.useState)({
    'name': 'browse'
  }), [_0x3e8fc1, _0x1be9b0] = (0, C.useState)(null), [_0x54514b, _0x29c564] = (0, C.useState)(''), [_0x35c187, _0x5ea05d] = (0, C.useState)(''), [_0x3071e6, _0x222a56] = (0, C.useState)(null), [_0x33c06e, _0x10334e] = (0, C.useState)(null), [_0x3c9192, _0x527a73] = (0, C.useState)(() => I(j, [])), [_0x4a9d9c, _0x4177ac] = (0, C.useState)(() => I(M, [])), [_0xf33098, _0x57c70d] = (0, C.useState)(() => I(N, {})), _0x2bfc3d = (0, C.useRef)(null), _0x4dfec7 = (0, C.useCallback)(() => {
    _0x2e268d && (_0x29c564(''), _0x2e268d.home().then(_0x1be9b0)['catch'](_0x1cff76 => _0x29c564(_0x1cff76.message)));
  }, []);
  (0, C.useEffect)(_0x4dfec7, [_0x4dfec7]), (0, C.useEffect)(() => _0x265a30({
    'nav': '.sidebar-nav' + '-item, .side' + 'bar-playlist' + '-item'
  }), []), (0, C.useEffect)(() => {
    const _0x29ab9e = {
      'HvoWT': function(_0x3b19e4, _0x5b3b41, _0x3a7bee) {
        return _0x3b19e4(_0x5b3b41, _0x3a7bee);
      }
    };
    let _0x1a5086 = _0x4c5d06 => {
      (_0x4c5d06.key === j || _0x4c5d06.key === null) && _0x527a73(_0x29ab9e.HvoWT(I, j, [])), (_0x4c5d06.key === M || _0x4c5d06.key === null) && _0x4177ac(I(M, [])), (_0x4c5d06.key === N || _0x4c5d06.key === null) && _0x57c70d(_0x29ab9e.HvoWT(I, N, {}));
    };
    return window['addEventList' + 'ener']('storage', _0x1a5086), () => window['removeEventL' + 'istener']('storage', _0x1a5086);
  }, []);
  let _0x2a4be3 = _0x35c187.trim(), _0x3ecd01 = _0x5ee072.name === 'library';
  (0, C.useEffect)(() => {
    if (!_0x2a4be3 || _0x3ecd01 || !_0x2e268d) {
      _0xdf80bd.wdouc(_0x222a56, null);
      return;
    }
    let _0x433dc5 = !0, _0x2e9b89 = _0xdf80bd.ZEBDC(setTimeout, () => {
      _0x2e268d.search(_0x2a4be3).then(_0x45628d => _0x433dc5 && _0x222a56({
        'q': _0x2a4be3, 'items': _0x45628d
      }))['catch'](_0xea7d9b => _0x433dc5 && _0x222a56({
        'q': _0x2a4be3, 'items': [], 'error': _0xea7d9b.message
      }));
    }, 300);
    return () => {
      _0x433dc5 = !1, _0xdf80bd.wdouc(clearTimeout, _0x2e9b89);
    };
  }, [_0x2a4be3, _0x3ecd01]);
  let _0x3869a2 = _0x53df5a => {
    _0x10334e(null), _0x5ea05d(''), _0x4dfbb9(_0x53df5a), _0x2bfc3d.current?.['scrollTo'](0, 0);
  }, _0x5ada7f = _0x5c3a5d => _0x3869a2({
    'name': 'title', 'title': _0x5c3a5d
  }), _0x5e39e9 = _0x2c6299 => _0x3c9192.find(_0x47e920 => _0x47e920.id === _0x2c6299) || null, _0x5679c1 = _0xb125f1 => _0x4a9d9c.some(_0x5b56b2 => _0x5b56b2.id === _0xb125f1), _0x4d2445 = _0x5a413f => _0x4177ac(L(M, _0x5679c1(_0x5a413f.id) ? I(M, []).filter(_0x14df0f => _0x14df0f.id !== _0x5a413f.id): [R(_0x5a413f), ...I(M, []).filter(_0x1e8e42 => _0x1e8e42.id !== _0x5a413f.id)].slice(0, F))), _0x483074 = (_0x345b4c, _0xfe68ca) => {
    let _0xa0c573 = _0xdf80bd.bGmmr(_0x5e39e9, _0x345b4c.id);
    _0x10334e({
      'title': _0x345b4c, 'chapter': _0xfe68ca, 'page': _0xa0c573?.['chapter'] === _0xfe68ca.id && _0xa0c573.page < _0xa0c573.pages ? _0xa0c573.page: 1
    });
  }, _0x38e69b = (0, C.useCallback)((_0x58efd6, _0x29f4e8, _0x39457d, _0x2b35d3) => {
    let _0x30d915 = {
      ...R(_0x58efd6), 'chapter': _0x29f4e8.id, 'number': _0x29f4e8.number, 'page': _0x39457d, 'pages': _0x2b35d3, 'updated': Date.now()
    };
    if (_0xdf80bd.bGmmr(_0x527a73, L(j, [_0x30d915, ...I(j, []).filter(_0x180639 => _0x180639.id !== _0x58efd6.id)].slice(0, P))), _0x39457d < _0x2b35d3) return;
    let _0x57be2d = I(N, {});
    _0x57be2d[_0x58efd6.id]?.['includes'](_0x29f4e8.id) || _0x57c70d(_0xdf80bd.sqbex(L, N, {
      ..._0x57be2d, [_0x58efd6.id]: [..._0x57be2d[_0x58efd6.id] || [], _0x29f4e8.id]
    }));
  }, []), _0x1624f1 = (0, C.useCallback)(() => _0x10334e(null), []), _0xc5c420 = _0x2a4be3 ? _0x4a9d9c.filter(_0x16b2da => _0x16b2da.title.toLowerCase().includes(_0x2a4be3.toLowerCase())): _0x4a9d9c, _0x4b8355 = (_0x146844, _0x306fa6, _0x1a1a9b) => (0, w.jsxs)('button', {
    'type': 'button', 'className': 'sidebar-nav-' + 'item' + (_0x5ee072.name === _0x146844 ? ' active': ''), 'onClick': () => _0x3869a2({
      'name': _0x146844
    }), 'children': [(0, w.jsx)(_0x1a1a9b, {
      'aria-hidden': 'true'
    }), (0, w.jsx)('span', {
      'className': 'sidebar-labe' + 'l-text', 'children': _0x306fa6
    })]
  });
  return (0, w.jsxs)('div', {
    'className': 'music-shell ' + 'mg', 'children': [(0, w.jsx)(_0x2af16f, {
      'name': 'nav', 'label': 'Menu', 'className': 'drawer-fab'
    }), (0, w.jsxs)('aside', {
      'className': 'music-sideba' + 'r mg-sidebar', 'data-drawer': 'nav', 'children': [(0, w.jsx)('div', {
        'className': 'sidebar-head' + 'ing', 'children': 'Manga'
      }), (0, w.jsxs)('nav', {
        'className': 'sidebar-nav', 'aria-label': 'Manga naviga' + 'tion', 'children': [_0xdf80bd.FQPUQ(_0x4b8355, 'browse', 'Browse', y), _0xdf80bd.uzqxk(_0x4b8355, 'library', 'Your Library', b)]
      }), _0x3c9192.length > 0 && (0, w.jsxs)(w.Fragment, {
        'children': [(0, w.jsx)('div', {
          'className': 'sidebar-divi' + 'der'
        }), (0, w.jsx)('div', {
          'className': 'playlist-lab' + 'el', 'children': (0, w.jsx)('span', {
            'children': 'Reading'
          })
        }), (0, w.jsx)('ul', {
          'className': 'sidebar-play' + 'lists', 'children': _0x3c9192.slice(0, 12).map(_0xf0796 => (0, w.jsx)('li', {
            'className': 'sidebar-play' + 'list-row', 'children': (0, w.jsx)('button', {
              'type': 'button', 'className': 'sidebar-play' + 'list-item', 'title': V(_0xf0796), 'onClick': () => _0x5ada7f(_0xf0796), 'children': _0xf0796.title
            })
          }, _0xf0796.id))
        })]
      })]
    }), (0, w.jsx)('main', {
      'className': 'music-main', 'children': _0x33c06e ? (0, w.jsx)(A, {
        'title': _0x33c06e.title, 'chapter': _0x33c06e.chapter, 'page': _0x33c06e.page, 'onPage': _0x38e69b, 'onClose': _0x1624f1
      }, _0x33c06e.title.id): (0, w.jsxs)(w.Fragment, {
        'children': [(0, w.jsx)('header', {
          'className': 'music-topbar', 'children': (0, w.jsxs)('div', {
            'className': 'music-search', 'children': [(0, w.jsx)(_0x224f60, {
              'aria-hidden': 'true'
            }), (0, w.jsx)('input', {
              'type': 'text', 'value': _0x35c187, 'autoComplete': 'off', 'onChange': _0x5cc25e => _0x5ea05d(_0x5cc25e.target.value), 'placeholder': _0x3ecd01 ? 'Search your ' + 'library...': 'Search manga' + '...'
            })]
          })
        }), (0, w.jsx)('section', {
          'className': 'music-conten' + 't', 'ref': _0x2bfc3d, 'children': (0, w.jsx)('div', {
            'className': 'music-view', 'children': ((() => {
              if (!_0x2e268d) return (0, w.jsx)(K, {
                'icon': y, 'children': (0, w.jsx)('p', {
                  'children': 'Manga isn’t ' + 'available ye' + 't.'
                })
              });
              if (_0x3071e6 && _0x2a4be3) return _0x3071e6.items.length ? (0, w.jsxs)('section', {
                'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
                  'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
                    'children': 'Results'
                  })
                }), (0, w.jsx)('div', {
                  'className': 'music-grid', 'children': _0x3071e6.items.map(_0x207868 => (0, w.jsx)(U, {
                    't': _0x207868, 'onOpen': _0x5ada7f
                  }, _0x207868.id))
                })]
              }): (0, w.jsx)(K, {
                'icon': _0x224f60, 'children': (0, w.jsx)('p', {
                  'children': _0x3071e6.error || 'Nothing matc' + 'hes “' + _0x3071e6.q + '”.'
                })
              });
              if (_0x3ecd01) return _0xc5c420.length ? (0, w.jsxs)('section', {
                'className': 'music-sectio' + 'n', 'children': [(0, w.jsx)('div', {
                  'className': 'music-sectio' + 'n-head', 'children': (0, w.jsx)('h2', {
                    'children': 'Your Library'
                  })
                }), (0, w.jsx)('div', {
                  'className': 'music-grid', 'children': _0xc5c420.map(_0x42da7d => {
                    let _0x5bc57a = _0x5e39e9(_0x42da7d.id);
                    return (0, w.jsx)(U, {
                      't': _0x42da7d, 'sub': _0x5bc57a ? V(_0x5bc57a): 'Not started', 'onOpen': _0x5ada7f
                    }, _0x42da7d.id);
                  })
                })]
              }): (0, w.jsx)(K, {
                'icon': b, 'children': (0, w.jsx)('p', {
                  'children': _0x4a9d9c.length ? 'Nothing in y' + 'our library ' + 'matches “' + _0x2a4be3 + '”.': 'Manga you li' + 'ke will show' + ' up here.'
                })
              });
              if (_0x5ee072.name === 'all') return (0, w.jsx)(q, {
                'row': _0x5ee072.row, 'onOpen': _0x5ada7f
              }, _0x5ee072.row.id);
              if (_0x5ee072.name === 'title') {
                let {
                  title: _0x1edf6b
                }
                = _0x5ee072;
                return (0, w.jsx)(J, {
                  'base': _0x1edf6b, 'at': _0x5e39e9(_0x1edf6b.id), 'read': _0xf33098[_0x1edf6b.id], 'inLibrary': _0x5679c1(_0x1edf6b.id), 'onToggle': _0x4d2445, 'onRead': _0x483074
                }, _0x1edf6b.id);
              }
              return _0x54514b ? (0, w.jsxs)(K, {
                'icon': y, 'children': [(0, w.jsx)('p', {
                  'children': _0x54514b
                }), (0, w.jsx)('button', {
                  'type': 'button', 'className': 'playlist-add', 'onClick': _0x4dfec7, 'children': 'Try again'
                })]
              }): _0x3e8fc1 ? (0, w.jsxs)(w.Fragment, {
                'children': [_0x3c9192.length > 0 && (0, w.jsx)(W, {
                  'title': 'Continue Rea' + 'ding', 'children': _0x3c9192.map(_0x6a4bf6 => (0, w.jsx)(U, {
                    't': _0x6a4bf6, 'sub': V(_0x6a4bf6), 'onOpen': _0x5ada7f
                  }, _0x6a4bf6.id))
                }), _0x3e8fc1.map(_0x1d135d => (0, w.jsx)(W, {
                  'title': _0x1d135d.title, 'onAll': () => _0x3869a2({
                    'name': 'all', 'row': _0x1d135d
                  }), 'children': _0x1d135d.items.map(_0x55d642 => (0, w.jsx)(U, {
                    't': _0x55d642, 'onOpen': _0x5ada7f
                  }, _0x55d642.id))
                }, _0x1d135d.id))]
              }): (0, w.jsx)(G, {});
            })())
          })
        })]
      })
    })]
  });
}
_0x562171(), _0x2c478b({
  'mode': 'auto'
}), (0, S.createRoot)(_0x445ef3()).render((0, w.jsx)(Y, {}));

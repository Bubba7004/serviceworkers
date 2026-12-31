import {
  i as _0x404865, n as _0xd899e6, t as _0x572390
}
from './jsx-runtime-BVee80cW.js';
import {
  n as _0x41953b
}
from './shadowDom-hCbmuUOz.js';
import {
  t as _0x4b0ec5
}
from './domVeil-DfkTcLjJ.js';
import {
  o as _0x5ba9a2
}
from './cursors-DdW1yf-a.js';
import './veilEntry-C-cCG-qO.js';
var o = _0x404865(), s = _0xd899e6(), c = _0x572390(), l = 4000, u = 20000;
function d() {
  return (0, c.jsxs)('svg', {
    'viewBox': '0 0 24 24', 'aria-hidden': 'true', 'children': [(0, c.jsx)('rect', {
      'width': '20', 'height': '14', 'x': '2', 'y': '3', 'rx': '2'
    }), (0, c.jsx)('line', {
      'x1': '8', 'x2': '16', 'y1': '21', 'y2': '21'
    }), (0, c.jsx)('line', {
      'x1': '12', 'x2': '12', 'y1': '17', 'y2': '21'
    })]
  });
}
function f() {
  return (0, c.jsxs)('svg', {
    'viewBox': '0 0 24 24', 'aria-hidden': 'true', 'children': [(0, c.jsx)('path', {
      'd': 'M3 6h18'
    }), (0, c.jsx)('path', {
      'd': 'M19 6v14c0 1' + '-1 2-2 2H7c-' + '1 0-2-1-2-2V' + '6'
    }), (0, c.jsx)('path', {
      'd': 'M8 6V4c0-1 1' + '-2 2-2h4c1 0' + ' 2 1 2 2v2'
    }), (0, c.jsx)('line', {
      'x1': '10', 'x2': '10', 'y1': '11', 'y2': '17'
    }), (0, c.jsx)('line', {
      'x1': '14', 'x2': '14', 'y1': '11', 'y2': '17'
    })]
  });
}
async function p(_0x53c900, _0x560a85 = '') {
  const _0x32a0ba = {
    'VtIta': function(_0x48d1a5, _0x552360, _0x71b997) {
      return _0x48d1a5(_0x552360, _0x71b997);
    }
  };
  let _0x56dd2f = await _0x32a0ba.VtIta(fetch, '/api/vms' + _0x560a85, {
    'method': _0x53c900
  }), _0x3b2ca4 = await _0x56dd2f.json()['catch'](() => ({}));
  if (!_0x56dd2f.ok) throw Error(_0x3b2ca4.error || 'Request fail' + 'ed (' + _0x56dd2f.status + ')');
  return _0x3b2ca4;
}
function m() {
  if (document['visibilitySt' + 'ate'] !== 'visible') return!1;
  try {
    let _0x54e916 = window.frameElement;
    if (_0x54e916 && !_0x54e916.classList.contains('active')) return!1;
  } catch {}return!0;
}
var h = {
  'idle': 'Your VM was ' + 'closed after' + ' 10 minutes ' + 'of inactivit' + 'y.', 'closed': 'Your VM was ' + 'closed.', 'ended': 'Your VM sess' + 'ion ended.'
}, g = _0x504d49 => _0x504d49 ? 'In queue — p' + 'osition ' + _0x504d49: 'In queue...';
function _() {
  const _0x35c40c = {
    'QimZq': function(_0x11e1eb, _0x56129a) {
      return _0x11e1eb(_0x56129a);
    }, 'qhCkH': function(_0x1385d1, _0x27d832) {
      return _0x1385d1(_0x27d832);
    }, 'lPnfD': function(_0x20bfe6, _0x416b61) {
      return _0x20bfe6(_0x416b61);
    }, 'Qeayn': function(_0x4401a0, _0x1fc8c9) {
      return _0x4401a0 === _0x1fc8c9;
    }, 'cIyFy': function(_0x57367c) {
      return _0x57367c();
    }, 'jFXjO': function(_0x2d5504, _0x182723) {
      return _0x2d5504 === _0x182723;
    }, 'ekhZI': function(_0x29df8d, _0x2c5432) {
      return _0x29df8d === _0x2c5432;
    }
  };
  let[_0x3ec690, _0x501639] = (0, o.useState)('starting'), [_0x2d1b72, _0x4c2c61] = (0, o.useState)(null), [_0x41375d, _0x27101c] = (0, o.useState)(''), [_0x364b30, _0x24092f] = (0, o.useState)(!1), _0x1cd1e8 = (0, o.useRef)(!0), _0x10340a = ((() => {
    if (_0x2d1b72?.['url']) try {
      let _0x1c3dfd = new URL(_0x2d1b72.url, location.origin);
      return /^\/o?vm\//['test'](_0x1c3dfd['pathname']) ? _0x1c3dfd['pathname'] + _0x1c3dfd['search']: _0x2d1b72['url'];
    } catch {
      return;
    }
  })()), _0x153bb6 = (0x0, o['useCallback'])(_0x44e0d7 => {
    _0x1cd1e8['current'] && (_0x35c40c['QimZq'](_0x4c2c61, _0x44e0d7), _0x44e0d7 && (_0x44e0d7['status'] === 'waiting' ? _0x501639('waiting'): _0x44e0d7['status'] === 'queued' ? _0x501639('queued'): _0x44e0d7['url'] && _0x35c40c['QimZq'](_0x501639, 'live')));
  }, []), _0x51af99 = (0x0, o['useCallback'])(_0x294790 => {
    _0x1cd1e8['current'] && (_0x27101c(_0x294790['message'] || 'Couldn\'t sta' + 'rt a VM.'), _0x501639('failed'));
  }, []), _0x269ffd = (0x0, o['useCallback'])(async() => {
    _0x35c40c['qhCkH'](_0x501639, 'starting'), _0x27101c('');
    try {
      _0x153bb6((await _0x35c40c['lPnfD'](p, 'POST'))['vm']);
    } catch (_0x4567f2) {
      _0x35c40c['qhCkH'](_0x51af99, _0x4567f2);
    }
  }, [_0x153bb6, _0x51af99]);
  (0x0, o['useEffect'])(() => (_0x1cd1e8['current'] = !0x0, _0x269ffd(), () => {
    _0x1cd1e8['current'] = !0x1;
  }), [_0x269ffd]), (0x0, o['useEffect'])(() => {
    if (_0x3ec690 !== 'waiting' && _0x3ec690 !== 'queued') return;
    let _0x176100 = setInterval(async() => {
      try {
        let _0x1727ea = _0x35c40c['Qeayn'](_0x3ec690, 'waiting') ? (await _0x35c40c['qhCkH'](p, 'POST'))['vm']: (await p('GET', '/queue'))['vm'];
        _0x1727ea ? _0x153bb6(_0x1727ea): _0x35c40c['cIyFy'](_0x269ffd);
      } catch (_0x33639d) {
        _0x51af99(_0x33639d);
      }
    }, l);
    return () => clearInterval(_0x176100);
  }, [_0x3ec690, _0x153bb6, _0x51af99, _0x269ffd]), (0x0, o['useEffect'])(() => {
    const _0x16c391 = {
      'UIcCH': function(_0x5cd106, _0x5db594) {
        return _0x5cd106(_0x5db594);
      }
    };
    if (_0x3ec690 !== 'live') return;
    let _0xfbef61 = async() => {
      try {
        let _0x431b4d = await p('GET', '?active=' + +!!m());
        !_0x431b4d['vm'] && _0x1cd1e8['current'] && (_0x27101c(h[_0x431b4d['ended']] || h['ended']), _0x16c391['UIcCH'](_0x501639, 'ended'));
      } catch {}
    }, _0xec30ad = setInterval(_0xfbef61, u), _0x604095 = () => {
      m() && _0xfbef61();
    };
    return document['addEventList' + 'ener']('visibilitych' + 'ange', _0x604095), () => {
      clearInterval(_0xec30ad), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x604095);
    };
  }, [_0x3ec690]), (0x0, o['useEffect'])(() => {
    let _0x2bc26a = () => {
      fetch('/api/vms/clo' + 'se', {
        'method': 'POST', 'keepalive': !0x0
      })['catch'](() => {});
    };
    return window['addEventList' + 'ener']('pagehide', _0x2bc26a), () => window['removeEventL' + 'istener']('pagehide', _0x2bc26a);
  }, []);
  async function _0x1bf139() {
    _0x35c40c['qhCkH'](_0x24092f, !0x0);
    try {
      await p('DELETE'), _0x27101c('VM deleted.'), _0x35c40c['QimZq'](_0x501639, 'ended');
    } catch (_0x57431b) {
      _0x51af99(_0x57431b);
    } finally {
      _0x24092f(!0x1);
    }
  }
  if (_0x35c40c['jFXjO'](_0x3ec690, 'live') && _0x2d1b72?.['url']) return (0x0, c['jsxs'])('div', {
    'className': 'vms-page vms' + '-page-live', 'children': [(0x0, c['jsxs'])('div', {
      'className': 'vms-toolbar', 'children': [(0x0, c['jsxs'])('span', {
        'className': 'vms-toolbar-' + 'name', 'children': [(0x0, c['jsx'])(d, {}), _0x2d1b72['name'] || 'Virtual mach' + 'ine']
      }), (0x0, c['jsx'])('div', {
        'className': 'vms-toolbar-' + 'actions', 'children': (0x0, c['jsx'])('button', {
          'className': 'vms-icon-btn' + '\x20vms-icon-bt' + 'n-danger', 'type': 'button', 'onClick': _0x1bf139, 'disabled': _0x364b30, 'title': 'Delete VM', 'aria-label': 'Delete VM', 'children': (0x0, c['jsx'])(f, {})
        })
      })]
    }), (0x0, c['jsx'])('iframe', {
      'src': _0x10340a, 'className': 'vms-frame', 'title': 'Virtual\x20mach' + 'ine', 'allow': 'clipboard-re' + 'ad; clipboar' + 'd-write; ful' + 'lscreen;\x20aut' + 'oplay; keybo' + 'ard-map; poi' + 'nter-lock; m' + 'icrophone;\x20c' + 'amera', 'allowFullScreen': !0x0
    })]
  });
  let _0x41d7f4 = _0x3ec690 === 'failed' || _0x3ec690 === 'ended', _0x11e4ed = {
    'starting': 'Starting\x20you' + 'r\x20VM...', 'waiting': g(_0x2d1b72?.['position']), 'queued': g(_0x2d1b72?.['position'])
  }
  [_0x3ec690] || _0x41375d;
  return (0x0, c['jsx'])('div', {
    'className': 'vms-page', 'children': (0x0, c['jsxs'])('div', {
      'className': 'vms-status' + (_0x35c40c['ekhZI'](_0x3ec690, 'failed') ? ' vms-status-' + 'failed': ''), 'children': [(0x0, c['jsx'])('div', {
        'className': 'vms-status-a' + 'rt', 'children': (0x0, c['jsx'])(d, {})
      }), (0x0, c['jsx'])('p', {
        'className': 'vms-status-n' + 'ame', 'children': 'Virtual mach' + 'ine'
      }), (0x0, c['jsxs'])('div', {
        'className': 'vms-status-l' + 'ine', 'children': [!_0x41d7f4 && (0x0, c['jsx'])('span', {
          'className': 'vms-spinner'
        }), (0x0, c['jsx'])('p', {
          'className': 'vms-status-t' + 'ext', 'children': _0x11e4ed
        })]
      }), _0x41d7f4 && (0x0, c['jsx'])('button', {
        'className': 'vms-btn', 'type': 'button', 'onClick': _0x269ffd, 'children': _0x3ec690 === 'failed' ? 'Try\x20again': 'Start a new ' + 'VM'
      })]
    })
  });
}
_0x5ba9a2(), _0x4b0ec5({
  'mode': 'auto'
}), (0x0, s['createRoot'])(_0x41953b())['render']((0x0, c['jsx'])(_, {}));

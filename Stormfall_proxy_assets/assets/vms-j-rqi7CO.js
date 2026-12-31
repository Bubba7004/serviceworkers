import {
  n as _0x40076b, r as _0x2cc860, t as _0x66ee2
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x165037
}
from './domVeil-DD9bnBS8.js';
import './scrollbars-CCHVrNzU.js';
import {
  o as _0x3d6218
}
from './cursors-BFyAg_cc.js';
import './veilEntry-CLAu87ge.js';
var a = _0x2cc860(), o = _0x40076b(), s = _0x66ee2(), c = 4000, l = 20000;
function u() {
  return (0, s.jsxs)('svg', {
    'viewBox': '0 0 24 24', 'aria-hidden': 'true', 'children': [(0, s.jsx)('rect', {
      'width': '20', 'height': '14', 'x': '2', 'y': '3', 'rx': '2'
    }), (0, s.jsx)('line', {
      'x1': '8', 'x2': '16', 'y1': '21', 'y2': '21'
    }), (0, s.jsx)('line', {
      'x1': '12', 'x2': '12', 'y1': '17', 'y2': '21'
    })]
  });
}
function d() {
  return (0, s.jsxs)('svg', {
    'viewBox': '0 0 24 24', 'aria-hidden': 'true', 'children': [(0, s.jsx)('path', {
      'd': 'M3 6h18'
    }), (0, s.jsx)('path', {
      'd': 'M19 6v14c0 1' + '-1 2-2 2H7c-' + '1 0-2-1-2-2V' + '6'
    }), (0, s.jsx)('path', {
      'd': 'M8 6V4c0-1 1' + '-2 2-2h4c1 0' + ' 2 1 2 2v2'
    }), (0, s.jsx)('line', {
      'x1': '10', 'x2': '10', 'y1': '11', 'y2': '17'
    }), (0, s.jsx)('line', {
      'x1': '14', 'x2': '14', 'y1': '11', 'y2': '17'
    })]
  });
}
async function f(_0x5d0336, _0x33438d = '') {
  let _0x28138f = await fetch('/api/vms' + _0x33438d, {
    'method': _0x5d0336
  }), _0x5e3be6 = await _0x28138f.json()['catch'](() => ({}));
  if (!_0x28138f.ok) throw Error(_0x5e3be6.error || 'Request fail' + 'ed (' + _0x28138f.status + ')');
  return _0x5e3be6;
}
function p() {
  if (document['visibilitySt' + 'ate'] !== 'visible') return!1;
  try {
    let _0x2e6de8 = window.frameElement;
    if (_0x2e6de8 && !_0x2e6de8.classList.contains('active')) return!1;
  } catch {}return!0;
}
var m = {
  'idle': 'Your VM was ' + 'closed after' + ' 10 minutes ' + 'of inactivit' + 'y.', 'closed': 'Your VM was ' + 'closed.', 'ended': 'Your VM sess' + 'ion ended.'
}, h = _0x572b47 => _0x572b47 ? 'In queue — p' + 'osition ' + _0x572b47: 'In queue...';
function g() {
  const _0x341db3 = {
    'uuYpq': function(_0x58dc8c, _0x193003) {
      return _0x58dc8c === _0x193003;
    }, 'gnqpv': function(_0x9a4173, _0x522a0b) {
      return _0x9a4173 === _0x522a0b;
    }, 'gRFxw': function(_0x43d6a0, _0x2e08f7) {
      return _0x43d6a0 !== _0x2e08f7;
    }, 'EkIpf': function(_0x436c14, _0x3e632b) {
      return _0x436c14(_0x3e632b);
    }, 'nhXvG': function(_0x131422, _0x42b0c4) {
      return _0x131422 + _0x42b0c4;
    }
  };
  let[_0x4eb2d0, _0x4fae7f] = (0, a.useState)('starting'), [_0x4cbb42, _0x38efa9] = (0, a.useState)(null), [_0x3d87ab, _0x1f2f99] = (0, a.useState)(''), [_0x104374, _0x43fa5f] = (0, a.useState)(!1), _0x1ff8f1 = (0, a.useRef)(!0), _0x44115d = ((() => {
    if (_0x4cbb42?.['url']) try {
      let _0x3b78f2 = new URL(_0x4cbb42.url, location.origin);
      return /^\/o?vm\//['test'](_0x3b78f2['pathname']) ? _0x3b78f2['pathname'] + _0x3b78f2['search']: _0x4cbb42['url'];
    } catch {
      return;
    }
  })()), _0x378ab7 = (0x0, a['useCallback'])(_0x4d7935 => {
    _0x1ff8f1['current'] && (_0x38efa9(_0x4d7935), _0x4d7935 && (_0x341db3['uuYpq'](_0x4d7935['status'], 'waiting') ? _0x4fae7f('waiting'): _0x341db3['gnqpv'](_0x4d7935['status'], 'queued') ? _0x4fae7f('queued'): _0x4d7935['url'] && _0x4fae7f('live')));
  }, []), _0x263acd = (0x0, a['useCallback'])(_0x1e2e70 => {
    _0x1ff8f1['current'] && (_0x1f2f99(_0x1e2e70['message'] || 'Couldn\'t sta' + 'rt a VM.'), _0x4fae7f('failed'));
  }, []), _0xfec815 = (0x0, a['useCallback'])(async() => {
    _0x4fae7f('starting'), _0x1f2f99('');
    try {
      _0x378ab7((await f('POST'))['vm']);
    } catch (_0x5ab3f9) {
      _0x263acd(_0x5ab3f9);
    }
  }, [_0x378ab7, _0x263acd]);
  (0x0, a['useEffect'])(() => (_0x1ff8f1['current'] = !0x0, _0xfec815(), () => {
    _0x1ff8f1['current'] = !0x1;
  }), [_0xfec815]), (0x0, a['useEffect'])(() => {
    if (_0x4eb2d0 !== 'waiting' && _0x4eb2d0 !== 'queued') return;
    let _0x4bbdc2 = setInterval(async() => {
      try {
        let _0x3a52dc = _0x4eb2d0 === 'waiting' ? (await f('POST'))['vm']: (await f('GET', '/queue'))['vm'];
        _0x3a52dc ? _0x378ab7(_0x3a52dc): _0xfec815();
      } catch (_0x29227f) {
        _0x263acd(_0x29227f);
      }
    }, c);
    return () => clearInterval(_0x4bbdc2);
  }, [_0x4eb2d0, _0x378ab7, _0x263acd, _0xfec815]), (0x0, a['useEffect'])(() => {
    if (_0x341db3['gRFxw'](_0x4eb2d0, 'live')) return;
    let _0x4b96b4 = async() => {
      try {
        let _0x178f5e = await f('GET', '?active=' + +!!p());
        !_0x178f5e['vm'] && _0x1ff8f1['current'] && (_0x1f2f99(m[_0x178f5e['ended']] || m['ended']), _0x4fae7f('ended'));
      } catch {}
    }, _0x150300 = setInterval(_0x4b96b4, l), _0x1feb8c = () => {
      p() && _0x4b96b4();
    };
    return document['addEventList' + 'ener']('visibilitych' + 'ange', _0x1feb8c), () => {
      clearInterval(_0x150300), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x1feb8c);
    };
  }, [_0x4eb2d0]), (0x0, a['useEffect'])(() => {
    let _0x16486f = () => {
      fetch('/api/vms/clo' + 'se', {
        'method': 'POST', 'keepalive': !0x0
      })['catch'](() => {});
    };
    return window['addEventList' + 'ener']('pagehide', _0x16486f), () => window['removeEventL' + 'istener']('pagehide', _0x16486f);
  }, []);
  async function _0x4f05a9() {
    _0x43fa5f(!0x0);
    try {
      await f('DELETE'), _0x1f2f99('VM deleted.'), _0x4fae7f('ended');
    } catch (_0x1e22ca) {
      _0x341db3['EkIpf'](_0x263acd, _0x1e22ca);
    } finally {
      _0x43fa5f(!0x1);
    }
  }
  if (_0x4eb2d0 === 'live' && _0x4cbb42?.['url']) return (0x0, s['jsxs'])('div', {
    'className': 'vms-page vms' + '-page-live', 'children': [(0x0, s['jsxs'])('div', {
      'className': 'vms-toolbar', 'children': [(0x0, s['jsxs'])('span', {
        'className': 'vms-toolbar-' + 'name', 'children': [(0x0, s['jsx'])(u, {}), _0x4cbb42['name'] || 'Virtual mach' + 'ine']
      }), (0x0, s['jsx'])('div', {
        'className': 'vms-toolbar-' + 'actions', 'children': (0x0, s['jsx'])('button', {
          'className': 'vms-icon-btn' + ' vms-icon-bt' + 'n-danger', 'type': 'button', 'onClick': _0x4f05a9, 'disabled': _0x104374, 'title': 'Delete VM', 'aria-label': 'Delete\x20VM', 'children': (0x0, s['jsx'])(d, {})
        })
      })]
    }), (0x0, s['jsx'])('iframe', {
      'src': _0x44115d, 'className': 'vms-frame', 'title': 'Virtual mach' + 'ine', 'allow': 'clipboard-re' + 'ad; clipboar' + 'd-write; ful' + 'lscreen; aut' + 'oplay;\x20keybo' + 'ard-map; poi' + 'nter-lock; m' + 'icrophone;\x20c' + 'amera', 'allowFullScreen': !0x0
    })]
  });
  let _0x33750f = _0x4eb2d0 === 'failed' || _0x4eb2d0 === 'ended', _0x847a04 = {
    'starting': 'Starting you' + 'r VM...', 'waiting': h(_0x4cbb42?.['position']), 'queued': h(_0x4cbb42?.['position'])
  }
  [_0x4eb2d0] || _0x3d87ab;
  return (0x0, s['jsx'])('div', {
    'className': 'vms-page', 'children': (0x0, s['jsxs'])('div', {
      'className': _0x341db3['nhXvG']('vms-status', _0x4eb2d0 === 'failed' ? ' vms-status-' + 'failed': ''), 'children': [(0x0, s['jsx'])('div', {
        'className': 'vms-status-a' + 'rt', 'children': (0x0, s['jsx'])(u, {})
      }), (0x0, s['jsx'])('p', {
        'className': 'vms-status-n' + 'ame', 'children': 'Virtual\x20mach' + 'ine'
      }), (0x0, s['jsxs'])('div', {
        'className': 'vms-status-l' + 'ine', 'children': [!_0x33750f && (0x0, s['jsx'])('span', {
          'className': 'vms-spinner'
        }), (0x0, s['jsx'])('p', {
          'className': 'vms-status-t' + 'ext', 'children': _0x847a04
        })]
      }), _0x33750f && (0x0, s['jsx'])('button', {
        'className': 'vms-btn', 'type': 'button', 'onClick': _0xfec815, 'children': _0x4eb2d0 === 'failed' ? 'Try again': 'Start a new ' + 'VM'
      })]
    })
  });
}
_0x3d6218(), _0x165037({
  'mode': 'auto'
}), (0x0, o['createRoot'])(document['getElementBy' + 'Id']('root'))['render']((0x0, s['jsx'])(g, {}));

import {
  i as _0x4e251f, n as _0x92b668, t as _0x518538
}
from './jsx-runtime-BVee80cW.js';
import {
  n as _0xe5512f
}
from './shadowDom-CsjY8UL9.js';
import {
  t as _0x1916e7
}
from './domVeil-DfkTcLjJ.js';
import {
  o as _0x5ec414
}
from './cursors-DdW1yf-a.js';
import './veilEntry-C-cCG-qO.js';
var o = _0x4e251f(), s = _0x92b668(), c = _0x518538(), l = 4000, u = 20000;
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
async function p(_0x2e08a0, _0x11ac2f = '') {
  let _0x570f0c = await fetch('/api/vms' + _0x11ac2f, {
    'method': _0x2e08a0
  }), _0x1a295b = await _0x570f0c.json()['catch'](() => ({}));
  if (!_0x570f0c.ok) throw Error(_0x1a295b.error || 'Request fail' + 'ed (' + _0x570f0c.status + ')');
  return _0x1a295b;
}
function m() {
  if (document['visibilitySt' + 'ate'] !== 'visible') return!1;
  try {
    let _0x4e0273 = window.frameElement;
    if (_0x4e0273 && !_0x4e0273.classList.contains('active')) return!1;
  } catch {}return!0;
}
var h = {
  'idle': 'Your VM was ' + 'closed after' + ' 10 minutes ' + 'of inactivit' + 'y.', 'closed': 'Your VM was ' + 'closed.', 'ended': 'Your VM sess' + 'ion ended.'
}, g = _0x31e9cf => _0x31e9cf ? 'In queue — p' + 'osition ' + _0x31e9cf: 'In queue...';
function _() {
  const _0x5e279a = {
    'lLUoj': function(_0xa78775, _0x2cf466) {
      return _0xa78775 === _0x2cf466;
    }, 'axyTJ': function(_0x469f5a, _0x24b189) {
      return _0x469f5a === _0x24b189;
    }, 'YaUXv': function(_0x1d0d20, _0x45bdc3) {
      return _0x1d0d20(_0x45bdc3);
    }, 'jzQur': function(_0x455890, _0x1c044a) {
      return _0x455890 !== _0x1c044a;
    }, 'PIVIh': function(_0x492d9f) {
      return _0x492d9f();
    }, 'nELfq': function(_0x28408a, _0x103e0c, _0x2280d7) {
      return _0x28408a(_0x103e0c, _0x2280d7);
    }, 'hheFJ': function(_0x27365b, _0x3d90fb) {
      return _0x27365b(_0x3d90fb);
    }
  };
  let[_0x18be85, _0x3fce00] = (0, o.useState)('starting'), [_0x4fa837, _0x5e7e67] = (0, o.useState)(null), [_0x36c7c7, _0x5a9c00] = (0, o.useState)(''), [_0x31017b, _0x39ffc2] = (0, o.useState)(!1), _0x3c3f2f = (0, o.useRef)(!0), _0x15bcf8 = ((() => {
    if (_0x4fa837?.['url']) try {
      let _0x581af1 = new URL(_0x4fa837.url, location.origin);
      return /^\/o?vm\//['test'](_0x581af1['pathname']) ? _0x581af1['pathname'] + _0x581af1['search']: _0x4fa837['url'];
    } catch {
      return;
    }
  })()), _0x253274 = (0x0, o['useCallback'])(_0x160f15 => {
    _0x3c3f2f['current'] && (_0x5e7e67(_0x160f15), _0x160f15 && (_0x5e279a['lLUoj'](_0x160f15['status'], 'waiting') ? _0x3fce00('waiting'): _0x5e279a['axyTJ'](_0x160f15['status'], 'queued') ? _0x3fce00('queued'): _0x160f15['url'] && _0x5e279a['YaUXv'](_0x3fce00, 'live')));
  }, []), _0x2b8c5e = (0x0, o['useCallback'])(_0x3d8c54 => {
    _0x3c3f2f['current'] && (_0x5a9c00(_0x3d8c54['message'] || 'Couldn\x27t\x20sta' + 'rt a VM.'), _0x3fce00('failed'));
  }, []), _0x31ac37 = (0x0, o['useCallback'])(async() => {
    _0x3fce00('starting'), _0x5a9c00('');
    try {
      _0x5e279a['YaUXv'](_0x253274, (await p('POST'))['vm']);
    } catch (_0x26c4c0) {
      _0x2b8c5e(_0x26c4c0);
    }
  }, [_0x253274, _0x2b8c5e]);
  (0x0, o['useEffect'])(() => (_0x3c3f2f['current'] = !0x0, _0x31ac37(), () => {
    _0x3c3f2f['current'] = !0x1;
  }), [_0x31ac37]), (0x0, o['useEffect'])(() => {
    const _0x30b6fd = {
      'OWUEE': function(_0x3aefb0) {
        return _0x3aefb0();
      }
    };
    if (_0x18be85 !== 'waiting' && _0x5e279a['jzQur'](_0x18be85, 'queued')) return;
    let _0x2a9752 = setInterval(async() => {
      try {
        let _0xd2adfd = _0x18be85 === 'waiting' ? (await p('POST'))['vm']: (await p('GET', '/queue'))['vm'];
        _0xd2adfd ? _0x253274(_0xd2adfd): _0x30b6fd['OWUEE'](_0x31ac37);
      } catch (_0x661a97) {
        _0x2b8c5e(_0x661a97);
      }
    }, l);
    return () => clearInterval(_0x2a9752);
  }, [_0x18be85, _0x253274, _0x2b8c5e, _0x31ac37]), (0x0, o['useEffect'])(() => {
    const _0x1d5505 = {
      'hJlOC': function(_0x593873) {
        return _0x593873();
      }, 'pDamc': function(_0x3c162d, _0x22fb4e) {
        return _0x3c162d(_0x22fb4e);
      }
    };
    if (_0x18be85 !== 'live') return;
    let _0x1d53e0 = async() => {
      try {
        let _0x5e1f5f = await p('GET', '?active=' + +!!_0x1d5505['hJlOC'](m));
        !_0x5e1f5f['vm'] && _0x3c3f2f['current'] && (_0x5a9c00(h[_0x5e1f5f['ended']] || h['ended']), _0x1d5505['pDamc'](_0x3fce00, 'ended'));
      } catch {}
    }, _0x44425a = _0x5e279a['nELfq'](setInterval, _0x1d53e0, u), _0x121cd0 = () => {
      _0x5e279a['PIVIh'](m) && _0x1d53e0();
    };
    return document['addEventList' + 'ener']('visibilitych' + 'ange', _0x121cd0), () => {
      clearInterval(_0x44425a), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x121cd0);
    };
  }, [_0x18be85]), (0x0, o['useEffect'])(() => {
    let _0x457c81 = () => {
      fetch('/api/vms/clo' + 'se', {
        'method': 'POST', 'keepalive': !0x0
      })['catch'](() => {});
    };
    return window['addEventList' + 'ener']('pagehide', _0x457c81), () => window['removeEventL' + 'istener']('pagehide', _0x457c81);
  }, []);
  async function _0x1f460d() {
    _0x39ffc2(!0x0);
    try {
      await _0x5e279a['hheFJ'](p, 'DELETE'), _0x5a9c00('VM deleted.'), _0x3fce00('ended');
    } catch (_0x5746d2) {
      _0x2b8c5e(_0x5746d2);
    } finally {
      _0x5e279a['YaUXv'](_0x39ffc2, !0x1);
    }
  }
  if (_0x18be85 === 'live' && _0x4fa837?.['url']) return (0x0, c['jsxs'])('div', {
    'className': 'vms-page\x20vms' + '-page-live', 'children': [(0x0, c['jsxs'])('div', {
      'className': 'vms-toolbar', 'children': [(0x0, c['jsxs'])('span', {
        'className': 'vms-toolbar-' + 'name', 'children': [(0x0, c['jsx'])(d, {}), _0x4fa837['name'] || 'Virtual mach' + 'ine']
      }), (0x0, c['jsx'])('div', {
        'className': 'vms-toolbar-' + 'actions', 'children': (0x0, c['jsx'])('button', {
          'className': 'vms-icon-btn' + ' vms-icon-bt' + 'n-danger', 'type': 'button', 'onClick': _0x1f460d, 'disabled': _0x31017b, 'title': 'Delete VM', 'aria-label': 'Delete VM', 'children': (0x0, c['jsx'])(f, {})
        })
      })]
    }), (0x0, c['jsx'])('iframe', {
      'src': _0x15bcf8, 'className': 'vms-frame', 'title': 'Virtual\x20mach' + 'ine', 'allow': 'clipboard-re' + 'ad; clipboar' + 'd-write; ful' + 'lscreen;\x20aut' + 'oplay; keybo' + 'ard-map; poi' + 'nter-lock;\x20m' + 'icrophone;\x20c' + 'amera', 'allowFullScreen': !0x0
    })]
  });
  let _0x39dcee = _0x18be85 === 'failed' || _0x18be85 === 'ended', _0xc2a2db = {
    'starting': 'Starting\x20you' + 'r\x20VM...', 'waiting': _0x5e279a['hheFJ'](g, _0x4fa837?.['position']), 'queued': g(_0x4fa837?.['position'])
  }
  [_0x18be85] || _0x36c7c7;
  return (0x0, c['jsx'])('div', {
    'className': 'vms-page', 'children': (0x0, c['jsxs'])('div', {
      'className': 'vms-status' + (_0x18be85 === 'failed' ? ' vms-status-' + 'failed': ''), 'children': [(0x0, c['jsx'])('div', {
        'className': 'vms-status-a' + 'rt', 'children': (0x0, c['jsx'])(d, {})
      }), (0x0, c['jsx'])('p', {
        'className': 'vms-status-n' + 'ame', 'children': 'Virtual mach' + 'ine'
      }), (0x0, c['jsxs'])('div', {
        'className': 'vms-status-l' + 'ine', 'children': [!_0x39dcee && (0x0, c['jsx'])('span', {
          'className': 'vms-spinner'
        }), (0x0, c['jsx'])('p', {
          'className': 'vms-status-t' + 'ext', 'children': _0xc2a2db
        })]
      }), _0x39dcee && (0x0, c['jsx'])('button', {
        'className': 'vms-btn', 'type': 'button', 'onClick': _0x31ac37, 'children': _0x18be85 === 'failed' ? 'Try again': 'Start a new ' + 'VM'
      })]
    })
  });
}
_0x5ec414(), _0x1916e7({
  'mode': 'auto'
}), (0x0, s['createRoot'])(_0xe5512f())['render']((0x0, c['jsx'])(_, {}));

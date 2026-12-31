import {
  a as _0xa4348e
}
from './mobileNav-BKgLNIF-.js';
var t = 'https://shut' + 'tletv.pk/', n = {
  'url': t, 'displayUrl': 'app://movies', 'label': 'Movies', 'icon': 'clapperboard'
};
function r(_0x10f014, {
  anchor: _0x5bd9e5, suggest: _0x30c229, onPick: _0x3f191b, portal: _0xd8a1f0 = !1
}) {
  const _0x3b0870 = {
    'UxApW': function(_0x4e72de, _0x2d483b) {
      return _0x4e72de + _0x2d483b;
    }, 'BmJas': function(_0x5269e9) {
      return _0x5269e9();
    }, 'EKTTp': function(_0xce4652, _0x5f4e29) {
      return _0xce4652 === _0x5f4e29;
    }
  };
  let _0x4a60b6 = document['createElemen' + 't']('div');
  _0x4a60b6.className = 'search-sugge' + 'st', _0x4a60b6.setAttribute('role', 'listbox'), _0x4a60b6.hidden = !0, _0xd8a1f0 && _0x4a60b6.classList.add('search-sugge' + 'st-portal'), (_0xd8a1f0 ? document.body: _0x5bd9e5).appendChild(_0x4a60b6);
  let _0x594461 = [], _0x58ecf5 = -1, _0x2914eb = !1;
  function _0x1b01e1() {
    _0x2914eb = !1, _0x4a60b6.hidden = !0, _0x58ecf5 = -1;
  }
  function _0x34014d() {
    let _0x2ce776 = _0x5bd9e5['getBoundingC' + 'lientRect'](), _0x30c3e1 = _0x2ce776.top > window.innerHeight / 2;
    _0x4a60b6.style.left = _0x2ce776.left + 'px', _0x4a60b6.style.width = _0x2ce776.width + 'px', _0x4a60b6.style.top = _0x30c3e1 ? 'auto': _0x3b0870.UxApW(_0x2ce776.bottom, 6) + 'px', _0x4a60b6.style.bottom = _0x30c3e1 ? window.innerHeight - _0x2ce776.top + 6 + 'px': 'auto';
  }
  function _0x2ba8e9(_0x417c3a) {
    _0x58ecf5 = _0x417c3a, [..._0x4a60b6.children].forEach((_0x982596, _0x22925d) => _0x982596.classList.toggle('active', _0x22925d === _0x417c3a));
  }
  function _0x4ce30d(_0x15aa93) {
    _0x3b0870.BmJas(_0x1b01e1), _0x3f191b(_0x15aa93);
  }
  function _0x4ded3a() {
    let _0x5373e4 = _0x10f014.value.trim();
    _0x594461 = _0x30c229(_0x5373e4), _0x58ecf5 = -1, _0x4a60b6.innerHTML = '', _0x4a60b6.hidden = !_0x594461.length;
    let _0x40f8d4 = _0x5373e4.toLowerCase();
    _0x594461.forEach(_0x9af49c => {
      const _0x951300 = {
        'AbEVH': function(_0x473e26, _0x17c861) {
          return _0x473e26(_0x17c861);
        }
      };
      let _0x441848 = document['createElemen' + 't']('button');
      _0x441848.type = 'button', _0x441848.className = 'search-sugge' + 'st-option', _0x441848.setAttribute('role', 'option'), _0x441848.tabIndex = -1;
      let _0x4f12f0 = document['createElemen' + 't']('span');
      _0x4f12f0.className = 'search-sugge' + 'st-lead', _0x4f12f0.innerHTML = _0x9af49c.lead || '';
      let _0x2b0b4d = document['createElemen' + 't']('span');
      _0x2b0b4d.className = 'search-sugge' + 'st-text';
      let _0x58d975 = _0x40f8d4 ? _0x9af49c.text.toLowerCase().indexOf(_0x40f8d4): -1;
      if (_0x58d975 >= 0) {
        let _0x36c5fc = document['createElemen' + 't']('span');
        _0x36c5fc.className = 'search-sugge' + 'st-typed', _0x36c5fc.textContent = _0x9af49c.text.slice(_0x58d975, _0x58d975 + _0x5373e4.length), _0x2b0b4d.append(_0x9af49c.text.slice(0, _0x58d975), _0x36c5fc, _0x9af49c.text.slice(_0x58d975 + _0x5373e4.length));
      } else _0x2b0b4d.textContent = _0x9af49c.text;
      _0x441848.append(_0x4f12f0, _0x2b0b4d), _0x441848['addEventList' + 'ener']('mousedown', _0x1fe3bb => {
        _0x1fe3bb['preventDefau' + 'lt'](), _0x951300.AbEVH(_0x4ce30d, _0x9af49c);
      }), _0x4a60b6.appendChild(_0x441848);
    }), _0xd8a1f0 && _0x594461.length && _0x34014d();
  }
  let _0x51aa3c = () => {
    _0x2914eb = !0, _0x4ded3a();
  };
  return _0x10f014['addEventList' + 'ener']('input', _0x51aa3c), _0x10f014['addEventList' + 'ener']('click', _0x51aa3c), _0x10f014['addEventList' + 'ener']('blur', _0x1b01e1), _0xd8a1f0 && window['addEventList' + 'ener']('resize', () => {
    _0x4a60b6.hidden || _0x34014d();
  }), _0x10f014['addEventList' + 'ener']('keydown', _0xec3df4 => {
    if (!_0x4a60b6.hidden) {
      if (_0xec3df4.key === 'ArrowDown' || _0xec3df4.key === 'ArrowUp') {
        _0xec3df4['preventDefau' + 'lt']();
        let _0x3b74e9 = _0x3b0870.EKTTp(_0xec3df4.key, 'ArrowDown') ? 1: -1;
        _0x2ba8e9((_0x58ecf5 + _0x3b74e9 + _0x594461.length + +(_0x58ecf5 < 0 && _0x3b74e9 < 0)) % _0x594461.length);
      } else _0xec3df4.key === 'Escape' ? (_0xec3df4['preventDefau' + 'lt'](), _0xec3df4['stopImmediat' + 'ePropagation'](), _0x1b01e1()): _0xec3df4.key === 'Enter' && _0x58ecf5 >= 0 ? (_0xec3df4['preventDefau' + 'lt'](), _0xec3df4['stopImmediat' + 'ePropagation'](), _0x4ce30d(_0x594461[_0x58ecf5])): (_0xec3df4.key === 'Enter' || _0xec3df4.key === 'Tab') && _0x1b01e1();
    }
  }, !0), {
    'hide': _0x1b01e1, 'refresh'() {
      _0x2914eb && _0x58ecf5 < 0 && _0x4ded3a();
    }
  };
}
function i(_0x53afe6, _0x22b1a2 = 6) {
  let _0x3bfad9 = () => {
    try {
      return JSON.parse(localStorage.getItem(_0x53afe6) || '[]').filter(_0x3c4f8f => typeof _0x3c4f8f == 'string').slice(0, _0x22b1a2);
    } catch {
      return[];
    }
  };
  return {
    'list': _0x3bfad9, 'add': _0x306174 => {
      let _0x2337bb = _0x306174.trim().toLowerCase();
      if (!(_0x2337bb.length < 2)) try {
        localStorage.setItem(_0x53afe6, JSON.stringify([_0x2337bb, ..._0x3bfad9().filter(_0x3cd5e4 => _0x3cd5e4 !== _0x2337bb)].slice(0, _0x22b1a2)));
      } catch {}
    }
  };
}
var a = null, o = 110, s = 12, c = 8, l = () => window.matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)').matches;
async function u(_0xffed81) {
  try {
    await navigator.clipboard.writeText(_0xffed81);
  } catch {
    let _0x1518ca = document['createElemen' + 't']('textarea');
    _0x1518ca.value = _0xffed81, _0x1518ca.style.cssText = 'position:fix' + 'ed;opacity:0', document.body.appendChild(_0x1518ca), _0x1518ca.select(), document.execCommand('copy'), _0x1518ca.remove();
  }
}
function d() {
  a && a();
}
function f(_0x2b3736, _0x2275a7, _0xbb5109) {
  const _0x296889 = {
    'euKZh': function(_0x488665, _0x5d7494) {
      return _0x488665 === _0x5d7494;
    }, 'BcAgg': function(_0x1fc79f, _0x3518b3) {
      return _0x1fc79f < _0x3518b3;
    }, 'itehx': function(_0x5e180c, _0x4d00c9) {
      return _0x5e180c(_0x4d00c9);
    }, 'vgUzI': function(_0x205d80) {
      return _0x205d80();
    }
  };
  _0x296889.vgUzI(d);
  let _0x1c5a20 = document['activeElemen' + 't'], _0xf0c3a7 = document['createElemen' + 't']('div');
  _0xf0c3a7.className = 'ctx-menu', _0xf0c3a7.setAttribute('role', 'menu'), _0xf0c3a7.tabIndex = -1;
  let _0x271cb2 = _0x5833e0 => _0x3edc10 => {
    _0x3edc10['preventDefau' + 'lt'](), _0x323e18(!1), _0x5833e0();
  };
  _0xbb5109.filter((_0x311798, _0x59e81b) => !_0x311798.sep || _0x59e81b && !_0xbb5109[_0x59e81b - 1].sep && _0x59e81b < _0xbb5109.length - 1).forEach(_0x496bb3 => {
    if (_0x496bb3.sep) {
      let _0x5d0ac2 = document['createElemen' + 't']('div');
      _0x5d0ac2.className = 'ctx-sep', _0xf0c3a7.appendChild(_0x5d0ac2);
    } else {
      if (_0x496bb3.reactions) {
        let _0x314f22 = document['createElemen' + 't']('div');
        _0x314f22.className = 'ctx-reaction' + 's', _0x496bb3.reactions.forEach(_0x241537 => {
          let _0x5a5e2c = document['createElemen' + 't']('button');
          _0x5a5e2c.type = 'button', _0x5a5e2c.className = 'ctx-reaction', _0x5a5e2c.setAttribute('role', 'menuitem'), _0x5a5e2c.setAttribute('aria-label', 'React with ' + _0x241537.label), _0x5a5e2c.innerHTML = _0x241537.html, _0x5a5e2c['addEventList' + 'ener']('click', _0x271cb2(_0x241537.onPick)), _0x314f22.appendChild(_0x5a5e2c);
        }), _0xf0c3a7.appendChild(_0x314f22);
      } else {
        let _0x183a14 = document['createElemen' + 't']('button');
        _0x183a14.type = 'button', _0x183a14.className = 'ctx-item' + (_0x496bb3.danger ? ' ctx-item-da' + 'nger': ''), _0x183a14.setAttribute('role', 'menuitem'), _0x183a14.innerHTML = _0x496bb3.icon || '';
        let _0x486757 = document['createElemen' + 't']('span');
        _0x486757.textContent = _0x496bb3.label, _0x183a14.appendChild(_0x486757), _0x183a14['addEventList' + 'ener']('click', _0x271cb2(_0x496bb3.onSelect)), _0xf0c3a7.appendChild(_0x183a14);
      }
    }
  });
  let _0x32a25f = _0xa4348e(), _0x3678f3 = null;
  if (_0x32a25f) {
    _0xf0c3a7.classList.add('ctx-sheet'), _0x3678f3 = document['createElemen' + 't']('div'), _0x3678f3.className = 'ctx-shade', document.body.appendChild(_0x3678f3);
    let _0x31523e = 0, _0x3ff143 = 0;
    _0xf0c3a7['addEventList' + 'ener']('touchstart', _0x5b1e41 => {
      _0x31523e = _0x5b1e41.touches[0].clientY, _0x3ff143 = 0;
    }, {
      'passive': !0
    }), _0xf0c3a7['addEventList' + 'ener']('touchmove', _0x19bb26 => {
      if (_0xf0c3a7.scrollTop > 0) {
        _0x31523e = _0x19bb26.touches[0].clientY;
        return;
      }
      _0x3ff143 = Math.max(0, _0x19bb26.touches[0].clientY - _0x31523e), _0xf0c3a7.style.transition = 'none', _0xf0c3a7.style.transform = _0x3ff143 ? 'translateY(' + _0x3ff143 + 'px)': '';
    }, {
      'passive': !0
    }), _0xf0c3a7['addEventList' + 'ener']('touchend', () => {
      _0xf0c3a7.style.transition = '', _0x3ff143 > 70 ? _0x323e18(!1): _0xf0c3a7.style.transform = '';
    });
    try {
      navigator.vibrate?.(10);
    } catch {}
  }
  document.body.appendChild(_0xf0c3a7);
  let _0x4d259b = _0xf0c3a7['getBoundingC' + 'lientRect'](), _0x49eae7 = _0x2b3736 + _0x4d259b.width + 8 > window.innerWidth ? _0x2b3736 - _0x4d259b.width: _0x2b3736, _0x270573 = _0x2275a7 + _0x4d259b.height + 8 > window.innerHeight ? _0x2275a7 - _0x4d259b.height: _0x2275a7, _0x1e42b0 = Math.max(8, _0x49eae7), _0x411c0a = Math.max(8, _0x270573);
  _0x32a25f || (_0xf0c3a7.style.left = _0x1e42b0 + 'px', _0xf0c3a7.style.top = _0x411c0a + 'px', _0xf0c3a7.style['transformOri' + 'gin'] = _0x2b3736 - _0x1e42b0 + 'px ' + (_0x2275a7 - _0x411c0a) + 'px'), _0x32a25f || [..._0xf0c3a7.children].forEach((_0x2b54ea, _0x55f137) => {
    _0x2b54ea.style['animationDel' + 'ay'] = Math.min(_0x55f137, c) * s + 'ms';
  }), _0xf0c3a7.focus({
    'preventScroll': !0
  });
  let _0x2a037f = () => [..._0xf0c3a7['querySelecto' + 'rAll']('button')];
  function _0x10d856(_0x508a31) {
    if (_0x296889.euKZh(_0x508a31.key, 'Escape')) _0x508a31['preventDefau' + 'lt'](), _0x508a31['stopPropagat' + 'ion'](), _0x323e18(!0);
    else {
      if (_0x508a31.key === 'ArrowDown' || _0x508a31.key === 'ArrowUp') {
        _0x508a31['preventDefau' + 'lt']();
        let _0x385192 = _0x2a037f(), _0x5dbf23 = _0x385192.indexOf(document['activeElemen' + 't']), _0x10227b = _0x508a31.key === 'ArrowDown' ? 1: -1;
        _0x385192[_0x296889.BcAgg(_0x5dbf23, 0) ? _0x10227b > 0 ? 0: _0x385192.length - 1: (_0x5dbf23 + _0x10227b + _0x385192.length) % _0x385192.length].focus();
      } else _0x508a31.key === 'Tab' && _0x296889.itehx(_0x323e18, !0);
    }
  }
  function _0x3a6164(_0x46b11f) {
    _0xf0c3a7.contains(_0x46b11f.target) || _0x323e18(!1);
  }
  function _0x2257af() {
    _0x323e18(!1);
  }
  let _0x3bd291 = window.innerWidth;
  function _0xba2654() {
    window.innerWidth !== _0x3bd291 && _0x323e18(!1);
  }
  function _0x323e18(_0x5e2a70) {
    a === _0x355eb5 && (a = null, _0xf0c3a7.classList.add('ctx-menu-clo' + 'sing'), _0x3678f3?.['classList'].add('ctx-shade-cl' + 'osing'), setTimeout(() => {
      _0xf0c3a7.remove(), _0x3678f3?.['remove']();
    }, _0x296889.vgUzI(l) ? 0: _0x32a25f ? 180: o), document['removeEventL' + 'istener']('keydown', _0x10d856, !0), document['removeEventL' + 'istener']('pointerdown', _0x3a6164, !0), window['removeEventL' + 'istener']('blur', _0x2257af), window['removeEventL' + 'istener']('resize', _0xba2654), document['removeEventL' + 'istener']('wheel', _0x2257af, !0), _0x5e2a70 && _0x1c5a20?.['focus'] && _0x1c5a20.focus({
      'preventScroll': !0
    }));
  }
  let _0x355eb5 = () => _0x323e18(!1);
  a = _0x355eb5, document['addEventList' + 'ener']('keydown', _0x10d856, !0), document['addEventList' + 'ener']('pointerdown', _0x3a6164, !0), window['addEventList' + 'ener']('blur', _0x2257af), window['addEventList' + 'ener']('resize', _0xba2654), document['addEventList' + 'ener']('wheel', _0x2257af, {
    'capture': !0, 'passive': !0
  });
}
function p({
  client: _0x4d6658 = '', ringsOnly: _0x10b8f0 = !1, onEvent: _0x2aed5a, onOpen: _0x4c8341, onClose: _0x2ee1c8
}) {
  const _0x2790fe = {
    'gBsAL': function(_0x466f62, _0x5572e3) {
      return _0x466f62(_0x5572e3);
    }, 'iAxEA': function(_0x26eda6) {
      return _0x26eda6?.();
    }, 'vIyVx': function(_0x40364b, _0x15cb01) {
      return _0x40364b >= _0x15cb01;
    }
  };
  let _0x5035ec = !1, _0x12bf00 = null, _0x11a311 = 1000, _0xe4479 = null;
  async function _0x263939() {
    if (_0x5035ec) return;
    _0x12bf00 = new AbortController();
    let _0x5811e1 = new URLSearchParams();
    _0x4d6658 && _0x5811e1.set('client', _0x4d6658), _0x10b8f0 && _0x5811e1.set('rings', '1');
    try {
      let _0x18ae3d = await fetch('/api/chat/vo' + 'ice/events?' + _0x5811e1, {
        'cache': 'no-store', 'signal': _0x12bf00.signal, 'headers': {
          'Accept': 'text/event-s' + 'tream'
        }
      });
      if (_0x18ae3d.status === 401) {
        _0x5035ec = !0;
        return;
      }
      if (!_0x18ae3d.ok || !_0x18ae3d.body) throw _0x2790fe.gBsAL(Error, 'voice events' + ' ' + _0x18ae3d.status);
      _0x11a311 = 1000, _0x2790fe.iAxEA(_0x4c8341);
      let _0x27af23 = _0x18ae3d.body.getReader(), _0xef7d74 = new TextDecoder(), _0x20167a = '';
      for (; ; ) {
        let {
          value: _0x1e0d12, done: _0xefb2c8
        }
        = await _0x27af23.read();
        if (_0xefb2c8) break;
        _0x20167a += _0xef7d74.decode(_0x1e0d12, {
          'stream': !0
        });
        let _0x10ae82;
        for (; _0x2790fe.vIyVx(_0x10ae82 = _0x20167a.indexOf('\n\n'), 0); ) {
          let _0x19f600 = _0x20167a.slice(0, _0x10ae82);
          _0x20167a = _0x20167a.slice(_0x10ae82 + 2);
          let _0x158bb4 = 'message', _0x278e36 = '';
          if (_0x19f600.split('\n').forEach(_0x66d9b8 => {
            _0x66d9b8.startsWith('event:') ? _0x158bb4 = _0x66d9b8.slice(6).trim(): _0x66d9b8.startsWith('data:') && (_0x278e36 += _0x66d9b8.slice(5).trim());
          }), _0x278e36) try {
            _0x2aed5a(_0x158bb4, JSON.parse(_0x278e36));
          } catch (_0x45b294) {
            console.error('voice event', _0x158bb4, _0x45b294);
          }
        }
      }
    } catch {
      if (_0x5035ec) return;
    }
    _0x5035ec || (_0x2ee1c8?.(), _0xe4479 = setTimeout(_0x263939, _0x11a311), _0x11a311 = Math.min(_0x11a311 * 2, 15000));
  }
  return _0x263939(), {
    'stop'() {
      _0x5035ec = !0, clearTimeout(_0xe4479), _0x12bf00?.['abort']();
    }
  };
}
function m() {
  return Array.from(crypto['getRandomVal' + 'ues'](new Uint8Array(12)), _0x134dfd => _0x134dfd.toString(36).padStart(2, '0')).join('').slice(0, 20);
}
function h(_0x2bc5b2, _0xf9a23e, _0x458bd3 = {}) {
  const _0x468d8e = {
    'QAHHB': function(_0x47f5a3, _0x46e5f2) {
      return _0x47f5a3 || _0x46e5f2;
    }
  };
  return fetch('/api/chat/vo' + 'ice/' + _0x2bc5b2, {
    'method': 'POST', 'headers': {
      'Content-Type': 'application/' + 'json'
    }, 'body': JSON.stringify(_0x468d8e.QAHHB(_0xf9a23e, {})), ..._0x458bd3
  }).then(async _0x29bb86 => {
    let _0x4cabab = await _0x29bb86.json()['catch'](() => ({}));
    if (!_0x29bb86.ok) throw Error(_0x4cabab.error || 'Something we' + 'nt wrong.');
    return _0x4cabab;
  });
}
export {
  u as a, i as c, d as i, n as l, p as n, f as o, h as r, r as s, m as t, t as u
};

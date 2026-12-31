import {
  r as _0x2066b7
}
from './shadowDom-CsjY8UL9.js';
import {
  o as _0x4f76c7
}
from './domVeil-DfkTcLjJ.js';
import {
  a as _0x1e21ee
}
from './mobileNav-CSI7VNvU.js';
var r = 'https://shut' + 'tletv.pk/', i = {
  'url': r, 'displayUrl': 'app://movies', 'label': 'Movies', 'icon': 'clapperboard'
};
function a(_0x4a2e61, {
  anchor: _0x53351b, suggest: _0x444132, onPick: _0x11c76f, portal: _0x3746e2 = !1
}) {
  const _0x2f6bb4 = {
    'vHtdQ': function(_0x36adef, _0x427dd8) {
      return _0x36adef + _0x427dd8;
    }, 'JplLE': function(_0x449914, _0x3899fe) {
      return _0x449914 === _0x3899fe;
    }, 'BMLGm': function(_0x492b42, _0x10882b) {
      return _0x492b42 < _0x10882b;
    }
  };
  let _0x58b88a = document['createElemen' + 't']('div');
  _0x58b88a.className = 'search-sugge' + 'st', _0x58b88a.setAttribute('role', 'listbox'), _0x58b88a.hidden = !0, _0x3746e2 && _0x58b88a.classList.add('search-sugge' + 'st-portal'), (_0x3746e2 ? _0x2066b7(): _0x53351b).appendChild(_0x58b88a);
  let _0x38e522 = [], _0x303b7c = -1, _0x27c3be = !1;
  function _0x1834cf() {
    _0x27c3be = !1, _0x58b88a.hidden = !0, _0x303b7c = -1;
  }
  function _0xc86876() {
    let _0x16eafa = _0x53351b['getBoundingC' + 'lientRect'](), _0x401334 = _0x16eafa.top > window.innerHeight / 2;
    _0x58b88a.style.left = _0x16eafa.left + 'px', _0x58b88a.style.width = _0x16eafa.width + 'px', _0x58b88a.style.top = _0x401334 ? 'auto': _0x2f6bb4.vHtdQ(_0x16eafa.bottom, 6) + 'px', _0x58b88a.style.bottom = _0x401334 ? window.innerHeight - _0x16eafa.top + 6 + 'px': 'auto';
  }
  function _0x273c90(_0x1dea08) {
    _0x303b7c = _0x1dea08, [..._0x58b88a.children].forEach((_0x3ed285, _0x4a37d7) => _0x3ed285.classList.toggle('active', _0x4a37d7 === _0x1dea08));
  }
  function _0xe8cd82(_0x37c345) {
    _0x1834cf(), _0x11c76f(_0x37c345);
  }
  function _0x18d102() {
    let _0xa2c153 = _0x4a2e61.value.trim();
    _0x38e522 = _0x444132(_0xa2c153), _0x303b7c = -1, _0x58b88a.innerHTML = '', _0x58b88a.hidden = !_0x38e522.length;
    let _0x37061f = _0xa2c153.toLowerCase();
    _0x38e522.forEach(_0x11e5e5 => {
      let _0x1d97f5 = document['createElemen' + 't']('button');
      _0x1d97f5.type = 'button', _0x1d97f5.className = 'search-sugge' + 'st-option', _0x1d97f5.setAttribute('role', 'option'), _0x1d97f5.tabIndex = -1;
      let _0x294958 = document['createElemen' + 't']('span');
      _0x294958.className = 'search-sugge' + 'st-lead', _0x294958.innerHTML = _0x11e5e5.lead || '';
      let _0x1b246b = document['createElemen' + 't']('span');
      _0x1b246b.className = 'search-sugge' + 'st-text';
      let _0xe16ef = _0x37061f ? _0x11e5e5.text.toLowerCase().indexOf(_0x37061f): -1;
      if (_0xe16ef >= 0) {
        let _0x37dd0c = document['createElemen' + 't']('span');
        _0x37dd0c.className = 'search-sugge' + 'st-typed', _0x37dd0c.textContent = _0x11e5e5.text.slice(_0xe16ef, _0xe16ef + _0xa2c153.length), _0x1b246b.append(_0x11e5e5.text.slice(0, _0xe16ef), _0x37dd0c, _0x11e5e5.text.slice(_0xe16ef + _0xa2c153.length));
      } else _0x1b246b.textContent = _0x11e5e5.text;
      _0x1d97f5.append(_0x294958, _0x1b246b), _0x1d97f5['addEventList' + 'ener']('mousedown', _0x179854 => {
        _0x179854['preventDefau' + 'lt'](), _0xe8cd82(_0x11e5e5);
      }), _0x58b88a.appendChild(_0x1d97f5);
    }), _0x3746e2 && _0x38e522.length && _0xc86876();
  }
  let _0x83010c = () => {
    _0x27c3be = !0, _0x18d102();
  };
  return _0x4a2e61['addEventList' + 'ener']('input', _0x83010c), _0x4a2e61['addEventList' + 'ener']('click', _0x83010c), _0x4a2e61['addEventList' + 'ener']('blur', _0x1834cf), _0x3746e2 && window['addEventList' + 'ener']('resize', () => {
    _0x58b88a.hidden || _0xc86876();
  }), _0x4a2e61['addEventList' + 'ener']('keydown', _0x4de600 => {
    if (!_0x58b88a.hidden) {
      if (_0x4de600.key === 'ArrowDown' || _0x2f6bb4.JplLE(_0x4de600.key, 'ArrowUp')) {
        _0x4de600['preventDefau' + 'lt']();
        let _0x319c85 = _0x4de600.key === 'ArrowDown' ? 1: -1;
        _0x273c90((_0x303b7c + _0x319c85 + _0x38e522.length + +(_0x303b7c < 0 && _0x319c85 < 0)) % _0x38e522.length);
      } else _0x4de600.key === 'Escape' ? (_0x4de600['preventDefau' + 'lt'](), _0x4de600['stopImmediat' + 'ePropagation'](), _0x1834cf()): _0x4de600.key === 'Enter' && _0x303b7c >= 0 ? (_0x4de600['preventDefau' + 'lt'](), _0x4de600['stopImmediat' + 'ePropagation'](), _0xe8cd82(_0x38e522[_0x303b7c])): (_0x4de600.key === 'Enter' || _0x4de600.key === 'Tab') && _0x1834cf();
    }
  }, !0), {
    'hide': _0x1834cf, 'refresh'() {
      _0x27c3be && _0x2f6bb4.BMLGm(_0x303b7c, 0) && _0x18d102();
    }
  };
}
function o(_0x12ef04, _0x1c1322 = 6) {
  let _0x2574cc = () => {
    try {
      return JSON.parse(localStorage.getItem(_0x12ef04) || '[]').filter(_0x5d6f36 => typeof _0x5d6f36 == 'string').slice(0, _0x1c1322);
    } catch {
      return[];
    }
  };
  return {
    'list': _0x2574cc, 'add': _0x470f95 => {
      let _0x22848c = _0x470f95.trim().toLowerCase();
      if (!(_0x22848c.length < 2)) try {
        localStorage.setItem(_0x12ef04, JSON.stringify([_0x22848c, ..._0x2574cc().filter(_0x49e366 => _0x49e366 !== _0x22848c)].slice(0, _0x1c1322)));
      } catch {}
    }
  };
}
var s = null, c = 110, l = 12, u = 8, d = () => window.matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)').matches;
async function f(_0x8a754e) {
  const _0x4176af = {
    'YgCdD': function(_0x1c9fe5) {
      return _0x1c9fe5();
    }
  };
  try {
    await navigator.clipboard.writeText(_0x8a754e);
  } catch {
    let _0x477991 = document['createElemen' + 't']('textarea');
    _0x477991.value = _0x8a754e, _0x477991.style.cssText = 'position:fix' + 'ed;opacity:0', _0x4176af.YgCdD(_0x2066b7).appendChild(_0x477991), _0x477991.select(), document.execCommand('copy'), _0x477991.remove();
  }
}
function p() {
  const _0x9e33be = {
    'FVaIe': function(_0x5c01f1) {
      return _0x5c01f1();
    }
  };
  s && _0x9e33be.FVaIe(s);
}
function m(_0x29e1b0, _0xcc56ae, _0x2c594d) {
  const _0xc63345 = {
    'bbSXX': function(_0xb97222, _0x2d87f4) {
      return _0xb97222(_0x2d87f4);
    }, 'CezhG': function(_0x22199a, _0x5c87cd) {
      return _0x22199a > _0x5c87cd;
    }, 'kpvzw': function(_0x2ead88, _0x537fda) {
      return _0x2ead88 + _0x537fda;
    }, 'lakAL': function(_0x27ea4f, _0xb230b3) {
      return _0x27ea4f(_0xb230b3);
    }, 'fzhcQ': function(_0x520b36, _0x404a0c) {
      return _0x520b36(_0x404a0c);
    }, 'QNexo': function(_0x39bba1) {
      return _0x39bba1();
    }, 'BNbXS': function(_0x28c490, _0x565449) {
      return _0x28c490 > _0x565449;
    }, 'FqBrP': function(_0x2ce31e, _0x4d6b5a) {
      return _0x2ce31e + _0x4d6b5a;
    }, 'SDtru': function(_0x35a484, _0x678892) {
      return _0x35a484 - _0x678892;
    }
  };
  _0xc63345.QNexo(p);
  let _0x3439a7 = document['activeElemen' + 't'], _0x20e78c = document['createElemen' + 't']('div');
  _0x20e78c.className = 'ctx-menu', _0x20e78c.setAttribute('role', 'menu'), _0x20e78c.tabIndex = -1;
  let _0x535145 = _0x4a9b93 => _0x38e6a7 => {
    _0x38e6a7['preventDefau' + 'lt'](), _0x3ba1aa(!1), _0x4a9b93();
  };
  _0x2c594d.filter((_0x52199f, _0x3b2336) => !_0x52199f.sep || _0x3b2336 && !_0x2c594d[_0x3b2336 - 1].sep && _0x3b2336 < _0x2c594d.length - 1).forEach(_0x1fb37b => {
    if (_0x1fb37b.sep) {
      let _0x1654f3 = document['createElemen' + 't']('div');
      _0x1654f3.className = 'ctx-sep', _0x20e78c.appendChild(_0x1654f3);
    } else {
      if (_0x1fb37b.reactions) {
        let _0x4322e4 = document['createElemen' + 't']('div');
        _0x4322e4.className = 'ctx-reaction' + 's', _0x1fb37b.reactions.forEach(_0x130a7c => {
          let _0x157f8c = document['createElemen' + 't']('button');
          _0x157f8c.type = 'button', _0x157f8c.className = 'ctx-reaction', _0x157f8c.setAttribute('role', 'menuitem'), _0x157f8c.setAttribute('aria-label', 'React with ' + _0x130a7c.label), _0x157f8c.innerHTML = _0x130a7c.html, _0x157f8c['addEventList' + 'ener']('click', _0x535145(_0x130a7c.onPick)), _0x4322e4.appendChild(_0x157f8c);
        }), _0x20e78c.appendChild(_0x4322e4);
      } else {
        let _0x5f785a = document['createElemen' + 't']('button');
        _0x5f785a.type = 'button', _0x5f785a.className = 'ctx-item' + (_0x1fb37b.danger ? ' ctx-item-da' + 'nger': ''), _0x5f785a.setAttribute('role', 'menuitem'), _0x5f785a.innerHTML = _0x1fb37b.icon || '';
        let _0x57e623 = document['createElemen' + 't']('span');
        _0x57e623.textContent = _0x1fb37b.label, _0x5f785a.appendChild(_0x57e623), _0x5f785a['addEventList' + 'ener']('click', _0xc63345.bbSXX(_0x535145, _0x1fb37b.onSelect)), _0x20e78c.appendChild(_0x5f785a);
      }
    }
  });
  let _0x2b0f0e = _0x1e21ee(), _0x5c2ad3 = null;
  if (_0x2b0f0e) {
    _0x20e78c.classList.add('ctx-sheet'), _0x5c2ad3 = document['createElemen' + 't']('div'), _0x5c2ad3.className = 'ctx-shade', _0x2066b7().appendChild(_0x5c2ad3);
    let _0x45af50 = 0, _0x39f847 = 0;
    _0x20e78c['addEventList' + 'ener']('touchstart', _0x4b2d66 => {
      _0x45af50 = _0x4b2d66.touches[0].clientY, _0x39f847 = 0;
    }, {
      'passive': !0
    }), _0x20e78c['addEventList' + 'ener']('touchmove', _0x7da173 => {
      if (_0x20e78c.scrollTop > 0) {
        _0x45af50 = _0x7da173.touches[0].clientY;
        return;
      }
      _0x39f847 = Math.max(0, _0x7da173.touches[0].clientY - _0x45af50), _0x20e78c.style.transition = 'none', _0x20e78c.style.transform = _0x39f847 ? 'translateY(' + _0x39f847 + 'px)': '';
    }, {
      'passive': !0
    }), _0x20e78c['addEventList' + 'ener']('touchend', () => {
      _0x20e78c.style.transition = '', _0x39f847 > 70 ? _0x3ba1aa(!1): _0x20e78c.style.transform = '';
    });
    try {
      navigator.vibrate?.(10);
    } catch {}
  }
  _0x2066b7().appendChild(_0x20e78c);
  let _0x50466a = _0x20e78c['getBoundingC' + 'lientRect'](), _0x111f8e = _0xc63345.BNbXS(_0xc63345.FqBrP(_0x29e1b0 + _0x50466a.width, 8), window.innerWidth) ? _0xc63345.SDtru(_0x29e1b0, _0x50466a.width): _0x29e1b0, _0x4dec04 = _0xcc56ae + _0x50466a.height + 8 > window.innerHeight ? _0xcc56ae - _0x50466a.height: _0xcc56ae, _0x1184a6 = Math.max(8, _0x111f8e), _0x3375bc = Math.max(8, _0x4dec04);
  _0x2b0f0e || (_0x20e78c.style.left = _0x1184a6 + 'px', _0x20e78c.style.top = _0x3375bc + 'px', _0x20e78c.style['transformOri' + 'gin'] = _0x29e1b0 - _0x1184a6 + 'px ' + (_0xcc56ae - _0x3375bc) + 'px'), _0x2b0f0e || [..._0x20e78c.children].forEach((_0x215b8e, _0x403b49) => {
    _0x215b8e.style['animationDel' + 'ay'] = Math.min(_0x403b49, u) * l + 'ms';
  }), _0x20e78c.focus({
    'preventScroll': !0
  });
  let _0x2a4719 = () => [..._0x20e78c['querySelecto' + 'rAll']('button')];
  function _0x584ef8(_0x27bc78) {
    if (_0x27bc78.key === 'Escape') _0x27bc78['preventDefau' + 'lt'](), _0x27bc78['stopPropagat' + 'ion'](), _0x3ba1aa(!0);
    else {
      if (_0x27bc78.key === 'ArrowDown' || _0x27bc78.key === 'ArrowUp') {
        _0x27bc78['preventDefau' + 'lt']();
        let _0x7fc653 = _0x2a4719(), _0x32c25 = _0x7fc653.indexOf(document['activeElemen' + 't']), _0x225933 = _0x27bc78.key === 'ArrowDown' ? 1: -1;
        _0x7fc653[_0x32c25 < 0 ? _0xc63345.CezhG(_0x225933, 0) ? 0: _0x7fc653.length - 1: (_0xc63345.kpvzw(_0x32c25, _0x225933) + _0x7fc653.length) % _0x7fc653.length].focus();
      } else _0x27bc78.key === 'Tab' && _0x3ba1aa(!0);
    }
  }
  function _0x1017e2(_0x32a8ea) {
    _0x20e78c.contains(_0x32a8ea.target) || _0xc63345.lakAL(_0x3ba1aa, !1);
  }
  function _0x449d4c() {
    _0xc63345.fzhcQ(_0x3ba1aa, !1);
  }
  let _0xedffbf = window.innerWidth;
  function _0x22686f() {
    window.innerWidth !== _0xedffbf && _0x3ba1aa(!1);
  }
  function _0x3ba1aa(_0x312df3) {
    s === _0x37ec18 && (s = null, _0x20e78c.classList.add('ctx-menu-clo' + 'sing'), _0x5c2ad3?.['classList'].add('ctx-shade-cl' + 'osing'), setTimeout(() => {
      _0x20e78c.remove(), _0x5c2ad3?.['remove']();
    }, d() ? 0: _0x2b0f0e ? 180: c), document['removeEventL' + 'istener']('keydown', _0x584ef8, !0), document['removeEventL' + 'istener']('pointerdown', _0x1017e2, !0), window['removeEventL' + 'istener']('blur', _0x449d4c), window['removeEventL' + 'istener']('resize', _0x22686f), document['removeEventL' + 'istener']('wheel', _0x449d4c, !0), _0x312df3 && _0x3439a7?.['focus'] && _0x3439a7.focus({
      'preventScroll': !0
    }));
  }
  let _0x37ec18 = () => _0x3ba1aa(!1);
  s = _0x37ec18, document['addEventList' + 'ener']('keydown', _0x584ef8, !0), document['addEventList' + 'ener']('pointerdown', _0x1017e2, !0), window['addEventList' + 'ener']('blur', _0x449d4c), window['addEventList' + 'ener']('resize', _0x22686f), document['addEventList' + 'ener']('wheel', _0x449d4c, {
    'capture': !0, 'passive': !0
  });
}
function h(_0x5a9805, _0xce41f7) {
  const _0x55b87b = {
    'xkWqr': function(_0x397756, _0x3c4d1a, _0x24090c) {
      return _0x397756(_0x3c4d1a, _0x24090c);
    }
  };
  let _0x355f20 = 'message', _0x16dda2 = '';
  if (_0x5a9805.split('\n').forEach(_0x59bad8 => {
    _0x59bad8.startsWith('event:') ? _0x355f20 = _0x59bad8.slice(6).trim(): _0x59bad8.startsWith('data:') && (_0x16dda2 += _0x59bad8.slice(5).trim());
  }), _0x16dda2) try {
    _0x55b87b.xkWqr(_0xce41f7, _0x355f20, JSON.parse(_0x16dda2));
  } catch (_0xeeb787) {
    console.error('voice event', _0x355f20, _0xeeb787);
  }
}
function g({
  client: _0x21c198 = '', ringsOnly: _0x302347 = !1, onEvent: _0x7f0b3d, onOpen: _0x16db36, onClose: _0xad1be5
}) {
  const _0x5e5f05 = {
    'yavnc': function(_0x86199b, _0xce199e) {
      return _0x86199b === _0xce199e;
    }, 'wymLH': function(_0x43c728, _0xc758e1) {
      return _0x43c728 >= _0xc758e1;
    }, 'ieJrz': function(_0xa7bfde, _0x5e81a6, _0x445ae6) {
      return _0xa7bfde(_0x5e81a6, _0x445ae6);
    }
  };
  let _0x113294 = !1, _0x3842e6 = null, _0x196cd3 = 1000, _0x5afe9d = null;
  async function _0x3b110a() {
    if (_0x113294) return;
    _0x3842e6 = new AbortController();
    let _0x428f30 = new URLSearchParams();
    _0x21c198 && _0x428f30.set('client', _0x21c198), _0x302347 && _0x428f30.set('rings', '1');
    try {
      let _0x2c4077 = await fetch('/api/chat/vo' + 'ice/events?' + _0x428f30, {
        'cache': 'no-store', 'signal': _0x3842e6.signal, 'headers': {
          'Accept': 'text/event-s' + 'tream'
        }
      });
      if (_0x5e5f05.yavnc(_0x2c4077.status, 401)) {
        _0x113294 = !0;
        return;
      }
      if (!_0x2c4077.ok || !_0x2c4077.body) throw Error('voice events' + ' ' + _0x2c4077.status);
      _0x196cd3 = 1000, _0x16db36?.();
      let _0x597ee8 = _0x2c4077.body.getReader(), _0x3779fe = new TextDecoder(), _0x3caf9d = '';
      for (; ; ) {
        let {
          value: _0x23779b, done: _0x2e45cd
        }
        = await _0x597ee8.read();
        if (_0x2e45cd) break;
        _0x3caf9d += _0x3779fe.decode(_0x23779b, {
          'stream': !0
        });
        let _0x553d9c;
        for (; _0x5e5f05.wymLH(_0x553d9c = _0x3caf9d.indexOf('\n\n'), 0); ) {
          let _0x1aaca6 = _0x3caf9d.slice(0, _0x553d9c);
          _0x3caf9d = _0x3caf9d.slice(_0x553d9c + 2), _0x5e5f05.ieJrz(h, _0x1aaca6, _0x7f0b3d);
        }
      }
    } catch {
      if (_0x113294) return;
    }
    _0x113294 || (_0xad1be5?.(), _0x5afe9d = setTimeout(_0x3b110a, _0x196cd3), _0x196cd3 = Math.min(_0x196cd3 * 2, 15000));
  }
  return _0x3b110a(), {
    'stop'() {
      _0x113294 = !0, clearTimeout(_0x5afe9d), _0x3842e6?.['abort']();
    }
  };
}
var _ = 'achroma-no-w' + 's', v = 1800000, y = 10000, b = 3000, x = null, S = 0;
function C() {
  const _0x1fcb3e = {
    'wblVA': function(_0x5d50ff, _0x39a3f1) {
      return _0x5d50ff != _0x39a3f1;
    }
  };
  if (_0x1fcb3e.wblVA(typeof WebSocket, 'function') || !/^https?:$/['test'](location.protocol)) return!0;
  try {
    return Date.now() - Number(sessionStorage.getItem(_) || 0) < v;
  } catch {
    return!1;
  }
}
function w(_0x5e2a4b) {
  const _0xaa561b = {
    'HkBmB': function(_0x4ae957, _0x1fa565) {
      return _0x4ae957(_0x1fa565);
    }, 'yxozD': function(_0x2a7a91, _0x5d44d5) {
      return _0x2a7a91 === _0x5d44d5;
    }, 'LNNvS': function(_0x5ccda2) {
      return _0x5ccda2();
    }, 'OZTDJ': function(_0x20eab3, _0x16f8b5, _0x18e25d) {
      return _0x20eab3(_0x16f8b5, _0x18e25d);
    }
  };
  let {
    client: _0x28132e = '', ringsOnly: _0x1b34d1 = !1, guest: _0x3e8f88 = !1, onEvent: _0x2a6290, onOpen: _0x28a048, onClose: _0x2a513d
  }
  = _0x5e2a4b, _0x3a12cc = !1, _0x47b0c4 = null, _0x3919de = null, _0x23e9e6 = null, _0x1aa83a = 1000, _0x413fcb = 0;
  function _0x185119() {
    _0x3a12cc || _0x3e8f88 || (_0x47b0c4 = g(_0x5e2a4b));
  }
  function _0x21d5f2() {
    const _0x1f3631 = {
      'ZiISr': function(_0x1febca, _0x256730) {
        return _0x1febca(_0x256730);
      }
    };
    if (_0x3a12cc) return;
    if (_0xaa561b.LNNvS(C)) {
      _0x185119();
      return;
    }
    let _0xe0aa12 = new URLSearchParams();
    _0x28132e && _0xe0aa12.set('client', _0x28132e), (_0x1b34d1 || _0x3e8f88) && _0xe0aa12.set('rings', '1');
    let _0x2efe04;
    try {
      _0x2efe04 = new WebSocket(location.origin.replace(/^http/, 'ws') + ('/api/chat/vo' + 'ice/ws?') + _0xe0aa12);
    } catch {
      _0x413fcb = 9, _0x5dee6e(!1);
      return;
    }
    _0x3919de = _0x2efe04;
    let _0x29d5a3 = new Map();
    _0x2efe04.waiting = _0x29d5a3;
    let _0xf199f6 = !1, _0x3d6a72 = setTimeout(() => {
      _0xf199f6 || (_0x413fcb = 9, _0x2efe04.close());
    }, b);
    _0x2efe04.onopen = () => {
      _0xf199f6 = !0, _0x413fcb = 0, clearTimeout(_0x3d6a72), x = _0x2efe04, _0x2efe04.steady = setTimeout(() => {
        _0x1aa83a = 1000;
      }, 10000), _0x28a048?.();
    }, _0x2efe04.onmessage = _0xd6b192 => {
      if (typeof _0xd6b192.data != 'string') return;
      if (_0xd6b192.data[0] !== '{') {
        h(_0xd6b192.data, _0x2a6290);
        return;
      }
      let _0x2f41d1;
      try {
        _0x2f41d1 = JSON.parse(_0xd6b192.data);
      } catch {
        return;
      }
      let _0x460043 = _0x29d5a3.get(_0x2f41d1.i);
      _0x460043 && (_0x29d5a3['delete'](_0x2f41d1.i), _0x1f3631.ZiISr(_0x460043, {
        'status': _0x2f41d1.s, 'body': _0x2f41d1.b
      }));
    }, _0x2efe04.onclose = () => {
      _0xaa561b.HkBmB(clearTimeout, _0x3d6a72), _0xaa561b.HkBmB(clearTimeout, _0x2efe04.steady), _0xaa561b.yxozD(x, _0x2efe04) && (x = null), _0x29d5a3.forEach(_0xc1383c => _0xc1383c(null)), _0x29d5a3.clear(), _0x3919de === _0x2efe04 && (_0x3919de = null), _0x5dee6e(_0xf199f6);
    };
  }
  function _0x5dee6e(_0x3eac16) {
    if (!_0x3a12cc) {
      if (_0x3eac16) _0x2a513d?.();
      else {
        if (++_0x413fcb >= 2) {
          try {
            sessionStorage.setItem(_, String(Date.now()));
          } catch {}_0x185119();
          return;
        }
      }
      _0x23e9e6 = _0xaa561b.OZTDJ(setTimeout, _0x21d5f2, _0x1aa83a * (0.5 + Math.random())), _0x1aa83a = Math.min(_0x1aa83a * 2, 15000);
    }
  }
  return _0x21d5f2(), {
    'stop'() {
      _0x3a12cc = !0, clearTimeout(_0x23e9e6), _0x47b0c4?.['stop'](), _0x3919de?.['close']();
    }
  };
}
async function T(_0x4746a2, _0x44fc77, _0x2a5760) {
  const _0x55dc85 = {
    'NENoJ': function(_0x352d40, _0x40957d) {
      return _0x352d40 + _0x40957d;
    }, 'DHPGU': function(_0x1e4d7a, _0x31888d) {
      return _0x1e4d7a === _0x31888d;
    }
  };
  let _0xf0fd5f = x;
  if (!_0xf0fd5f) try {
    _0xf0fd5f = window.top['__achromaLiv' + 'eSocket']?.() || null;
  } catch {}if (_0xf0fd5f && _0xf0fd5f.readyState === 1) {
    let _0x4eaca3 = _0x55dc85.NENoJ(++S * 2, _0x55dc85.DHPGU(window.top, window) ? 0: 1), _0x1a8950 = await new Promise(_0xdc2562 => {
      const _0x58736c = {
        'aabWi': function(_0x172e3a, _0x5d0464) {
          return _0x172e3a(_0x5d0464);
        }
      };
      let _0x2790be = setTimeout(() => {
        _0xf0fd5f.waiting['delete'](_0x4eaca3), _0xdc2562(null);
      }, y);
      _0xf0fd5f.waiting.set(_0x4eaca3, _0x56e8c1 => {
        clearTimeout(_0x2790be), _0x58736c.aabWi(_0xdc2562, _0x56e8c1);
      });
      try {
        _0xf0fd5f.send(JSON.stringify({
          'i': _0x4eaca3, 'm': _0x4746a2, 'p': _0x44fc77, 'b': _0x2a5760, 'a': _0x4f76c7() || void 0
        }));
      } catch {
        clearTimeout(_0x2790be), _0xf0fd5f.waiting['delete'](_0x4eaca3), _0xdc2562(null);
      }
    });
    if (_0x1a8950 && ![403, 404, 429].includes(_0x1a8950.status)) return {
      'ok': _0x1a8950.status < 300, 'status': _0x1a8950.status, 'data': _0x1a8950.body
    };
  }
  let _0x404b57 = await fetch('/api/chat' + _0x44fc77, {
    'method': _0x4746a2, 'cache': 'no-store', 'keepalive': _0x4746a2 !== 'GET', ..._0x2a5760 === void 0 ? {}: {
      'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON.stringify(_0x2a5760)
    }
  });
  return {
    'ok': _0x404b57.ok, 'status': _0x404b57.status, 'data': await _0x404b57.json()['catch'](() => null)
  };
}
typeof window < 'u' && window.top === window && (window['__achromaLiv' + 'eSocket'] = () => x);
function E() {
  return Array.from(crypto['getRandomVal' + 'ues'](new Uint8Array(12)), _0x340b86 => _0x340b86.toString(36).padStart(2, '0')).join('').slice(0, 20);
}
function D(_0x679472, _0x265deb, _0x584941 = {}) {
  const _0x32c472 = {
    'WNDrJ': function(_0x2c993b, _0x105f05) {
      return _0x2c993b(_0x105f05);
    }, 'BdeNC': function(_0x3f273d, _0xb887ba) {
      return _0x3f273d || _0xb887ba;
    }
  };
  return fetch('/api/chat/vo' + 'ice/' + _0x679472, {
    'method': 'POST', 'headers': {
      'Content-Type': 'application/' + 'json'
    }, 'body': JSON.stringify(_0x32c472.BdeNC(_0x265deb, {})), ..._0x584941
  }).then(async _0x589737 => {
    let _0x594a39 = await _0x589737.json()['catch'](() => ({}));
    if (!_0x589737.ok) throw _0x32c472.WNDrJ(Error, _0x594a39.error || 'Something we' + 'nt wrong.');
    return _0x594a39;
  });
}
export {
  p as a, a as c, r as d, D as i, o as l, E as n, f as o, w as r, m as s, T as t, i as u
};

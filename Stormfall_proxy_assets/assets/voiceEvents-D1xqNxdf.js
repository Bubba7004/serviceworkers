import {
  r as _0x3a9840
}
from './shadowDom-hCbmuUOz.js';
import {
  o as _0x3547e8
}
from './domVeil-DfkTcLjJ.js';
import {
  a as _0x1cb875
}
from './mobileNav-DfBSlVaV.js';
var r = 'https://shut' + 'tletv.pk/', i = {
  'url': r, 'displayUrl': 'app://movies', 'label': 'Movies', 'icon': 'clapperboard'
};
function a(_0x5aa54e, {
  anchor: _0x3093a6, suggest: _0x10a41a, onPick: _0x11ed8d, portal: _0x564d60 = !1
}) {
  const _0xe5b578 = {
    'dAnNQ': function(_0x5100fa, _0x47cbaa) {
      return _0x5100fa + _0x47cbaa;
    }, 'ltzvZ': function(_0x142061, _0x497f09) {
      return _0x142061 < _0x497f09;
    }
  };
  let _0xb90e9c = document['createElemen' + 't']('div');
  _0xb90e9c.className = 'search-sugge' + 'st', _0xb90e9c.setAttribute('role', 'listbox'), _0xb90e9c.hidden = !0, _0x564d60 && _0xb90e9c.classList.add('search-sugge' + 'st-portal'), (_0x564d60 ? _0x3a9840(): _0x3093a6).appendChild(_0xb90e9c);
  let _0x2fc070 = [], _0x2ad31e = -1, _0x325a9d = !1;
  function _0x262424() {
    _0x325a9d = !1, _0xb90e9c.hidden = !0, _0x2ad31e = -1;
  }
  function _0x39fd30() {
    let _0x2f62d4 = _0x3093a6['getBoundingC' + 'lientRect'](), _0x330186 = _0x2f62d4.top > window.innerHeight / 2;
    _0xb90e9c.style.left = _0x2f62d4.left + 'px', _0xb90e9c.style.width = _0x2f62d4.width + 'px', _0xb90e9c.style.top = _0x330186 ? 'auto': _0xe5b578.dAnNQ(_0x2f62d4.bottom, 6) + 'px', _0xb90e9c.style.bottom = _0x330186 ? window.innerHeight - _0x2f62d4.top + 6 + 'px': 'auto';
  }
  function _0x15013d(_0x9ad2b1) {
    _0x2ad31e = _0x9ad2b1, [..._0xb90e9c.children].forEach((_0x182661, _0x2ea786) => _0x182661.classList.toggle('active', _0x2ea786 === _0x9ad2b1));
  }
  function _0x1ec73c(_0x5a4b96) {
    _0x262424(), _0x11ed8d(_0x5a4b96);
  }
  function _0x15ec89() {
    const _0x2de7a8 = {
      'TLTVh': function(_0x36cd6b, _0x11b14c) {
        return _0xe5b578.dAnNQ(_0x36cd6b, _0x11b14c);
      }
    };
    let _0x2cbf38 = _0x5aa54e.value.trim();
    _0x2fc070 = _0x10a41a(_0x2cbf38), _0x2ad31e = -1, _0xb90e9c.innerHTML = '', _0xb90e9c.hidden = !_0x2fc070.length;
    let _0x2c0b09 = _0x2cbf38.toLowerCase();
    _0x2fc070.forEach(_0x3a6364 => {
      let _0x247da6 = document['createElemen' + 't']('button');
      _0x247da6.type = 'button', _0x247da6.className = 'search-sugge' + 'st-option', _0x247da6.setAttribute('role', 'option'), _0x247da6.tabIndex = -1;
      let _0x1aa417 = document['createElemen' + 't']('span');
      _0x1aa417.className = 'search-sugge' + 'st-lead', _0x1aa417.innerHTML = _0x3a6364.lead || '';
      let _0x1aa574 = document['createElemen' + 't']('span');
      _0x1aa574.className = 'search-sugge' + 'st-text';
      let _0x3fe757 = _0x2c0b09 ? _0x3a6364.text.toLowerCase().indexOf(_0x2c0b09): -1;
      if (_0x3fe757 >= 0) {
        let _0x124af0 = document['createElemen' + 't']('span');
        _0x124af0.className = 'search-sugge' + 'st-typed', _0x124af0.textContent = _0x3a6364.text.slice(_0x3fe757, _0x2de7a8.TLTVh(_0x3fe757, _0x2cbf38.length)), _0x1aa574.append(_0x3a6364.text.slice(0, _0x3fe757), _0x124af0, _0x3a6364.text.slice(_0x3fe757 + _0x2cbf38.length));
      } else _0x1aa574.textContent = _0x3a6364.text;
      _0x247da6.append(_0x1aa417, _0x1aa574), _0x247da6['addEventList' + 'ener']('mousedown', _0x27968a => {
        _0x27968a['preventDefau' + 'lt'](), _0x1ec73c(_0x3a6364);
      }), _0xb90e9c.appendChild(_0x247da6);
    }), _0x564d60 && _0x2fc070.length && _0x39fd30();
  }
  let _0x16f2a2 = () => {
    _0x325a9d = !0, _0x15ec89();
  };
  return _0x5aa54e['addEventList' + 'ener']('input', _0x16f2a2), _0x5aa54e['addEventList' + 'ener']('click', _0x16f2a2), _0x5aa54e['addEventList' + 'ener']('blur', _0x262424), _0x564d60 && window['addEventList' + 'ener']('resize', () => {
    _0xb90e9c.hidden || _0x39fd30();
  }), _0x5aa54e['addEventList' + 'ener']('keydown', _0x162a61 => {
    if (!_0xb90e9c.hidden) {
      if (_0x162a61.key === 'ArrowDown' || _0x162a61.key === 'ArrowUp') {
        _0x162a61['preventDefau' + 'lt']();
        let _0x2aa030 = _0x162a61.key === 'ArrowDown' ? 1: -1;
        _0x15013d((_0xe5b578.dAnNQ(_0x2ad31e + _0x2aa030, _0x2fc070.length) + +(_0xe5b578.ltzvZ(_0x2ad31e, 0) && _0x2aa030 < 0)) % _0x2fc070.length);
      } else _0x162a61.key === 'Escape' ? (_0x162a61['preventDefau' + 'lt'](), _0x162a61['stopImmediat' + 'ePropagation'](), _0x262424()): _0x162a61.key === 'Enter' && _0x2ad31e >= 0 ? (_0x162a61['preventDefau' + 'lt'](), _0x162a61['stopImmediat' + 'ePropagation'](), _0x1ec73c(_0x2fc070[_0x2ad31e])): (_0x162a61.key === 'Enter' || _0x162a61.key === 'Tab') && _0x262424();
    }
  }, !0), {
    'hide': _0x262424, 'refresh'() {
      _0x325a9d && _0x2ad31e < 0 && _0x15ec89();
    }
  };
}
function o(_0xbb75a0, _0x157866 = 6) {
  const _0x32a4dd = {
    'qbCnv': function(_0x1c3535) {
      return _0x1c3535();
    }
  };
  let _0xb690b9 = () => {
    try {
      return JSON.parse(localStorage.getItem(_0xbb75a0) || '[]').filter(_0x4812f7 => typeof _0x4812f7 == 'string').slice(0, _0x157866);
    } catch {
      return[];
    }
  };
  return {
    'list': _0xb690b9, 'add': _0x428938 => {
      let _0x449e6e = _0x428938.trim().toLowerCase();
      if (!(_0x449e6e.length < 2)) try {
        localStorage.setItem(_0xbb75a0, JSON.stringify([_0x449e6e, ..._0x32a4dd.qbCnv(_0xb690b9).filter(_0x48e737 => _0x48e737 !== _0x449e6e)].slice(0, _0x157866)));
      } catch {}
    }
  };
}
var s = null, c = 110, l = 12, u = 8, d = () => window.matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)').matches;
async function f(_0x1fd97c) {
  const _0x4cb9d5 = {
    'xRloZ': function(_0x294a57) {
      return _0x294a57();
    }
  };
  try {
    await navigator.clipboard.writeText(_0x1fd97c);
  } catch {
    let _0x55bd5c = document['createElemen' + 't']('textarea');
    _0x55bd5c.value = _0x1fd97c, _0x55bd5c.style.cssText = 'position:fix' + 'ed;opacity:0', _0x4cb9d5.xRloZ(_0x3a9840).appendChild(_0x55bd5c), _0x55bd5c.select(), document.execCommand('copy'), _0x55bd5c.remove();
  }
}
function p() {
  const _0x4064c9 = {
    'LvBje': function(_0xce8486) {
      return _0xce8486();
    }
  };
  s && _0x4064c9.LvBje(s);
}
function m(_0x40c163, _0x3ce6c9, _0x322615) {
  const _0x535d41 = {
    'ukVSj': function(_0x396a42) {
      return _0x396a42();
    }, 'ltlLU': function(_0x2aff80, _0x14acd2) {
      return _0x2aff80 === _0x14acd2;
    }, 'QvVGh': function(_0x2bd2f2, _0x2ae3c7) {
      return _0x2bd2f2 !== _0x2ae3c7;
    }, 'YqmFr': function(_0x1c3487) {
      return _0x1c3487();
    }, 'hNwVa': function(_0x146d33, _0x4ba5f8) {
      return _0x146d33 + _0x4ba5f8;
    }, 'AOAvk': function(_0xf6a34b, _0x27a7dd) {
      return _0xf6a34b - _0x27a7dd;
    }
  };
  _0x535d41.YqmFr(p);
  let _0x5dd95e = document['activeElemen' + 't'], _0x3530cb = document['createElemen' + 't']('div');
  _0x3530cb.className = 'ctx-menu', _0x3530cb.setAttribute('role', 'menu'), _0x3530cb.tabIndex = -1;
  let _0x485202 = _0x8824e8 => _0x1181be => {
    _0x1181be['preventDefau' + 'lt'](), _0x37b1fd(!1), _0x535d41.ukVSj(_0x8824e8);
  };
  _0x322615.filter((_0x3c7771, _0x1e03f1) => !_0x3c7771.sep || _0x1e03f1 && !_0x322615[_0x1e03f1 - 1].sep && _0x1e03f1 < _0x322615.length - 1).forEach(_0x4afbdd => {
    if (_0x4afbdd.sep) {
      let _0x4423a5 = document['createElemen' + 't']('div');
      _0x4423a5.className = 'ctx-sep', _0x3530cb.appendChild(_0x4423a5);
    } else {
      if (_0x4afbdd.reactions) {
        let _0x3f1066 = document['createElemen' + 't']('div');
        _0x3f1066.className = 'ctx-reaction' + 's', _0x4afbdd.reactions.forEach(_0x2c4b24 => {
          let _0x51cbe2 = document['createElemen' + 't']('button');
          _0x51cbe2.type = 'button', _0x51cbe2.className = 'ctx-reaction', _0x51cbe2.setAttribute('role', 'menuitem'), _0x51cbe2.setAttribute('aria-label', 'React with ' + _0x2c4b24.label), _0x51cbe2.innerHTML = _0x2c4b24.html, _0x51cbe2['addEventList' + 'ener']('click', _0x485202(_0x2c4b24.onPick)), _0x3f1066.appendChild(_0x51cbe2);
        }), _0x3530cb.appendChild(_0x3f1066);
      } else {
        let _0x59fa33 = document['createElemen' + 't']('button');
        _0x59fa33.type = 'button', _0x59fa33.className = 'ctx-item' + (_0x4afbdd.danger ? ' ctx-item-da' + 'nger': ''), _0x59fa33.setAttribute('role', 'menuitem'), _0x59fa33.innerHTML = _0x4afbdd.icon || '';
        let _0x16ca07 = document['createElemen' + 't']('span');
        _0x16ca07.textContent = _0x4afbdd.label, _0x59fa33.appendChild(_0x16ca07), _0x59fa33['addEventList' + 'ener']('click', _0x485202(_0x4afbdd.onSelect)), _0x3530cb.appendChild(_0x59fa33);
      }
    }
  });
  let _0x4d52a2 = _0x1cb875(), _0x442c8a = null;
  if (_0x4d52a2) {
    _0x3530cb.classList.add('ctx-sheet'), _0x442c8a = document['createElemen' + 't']('div'), _0x442c8a.className = 'ctx-shade', _0x535d41.YqmFr(_0x3a9840).appendChild(_0x442c8a);
    let _0x595ef7 = 0, _0x5adc1c = 0;
    _0x3530cb['addEventList' + 'ener']('touchstart', _0x536cd5 => {
      _0x595ef7 = _0x536cd5.touches[0].clientY, _0x5adc1c = 0;
    }, {
      'passive': !0
    }), _0x3530cb['addEventList' + 'ener']('touchmove', _0x1be8d4 => {
      if (_0x3530cb.scrollTop > 0) {
        _0x595ef7 = _0x1be8d4.touches[0].clientY;
        return;
      }
      _0x5adc1c = Math.max(0, _0x1be8d4.touches[0].clientY - _0x595ef7), _0x3530cb.style.transition = 'none', _0x3530cb.style.transform = _0x5adc1c ? 'translateY(' + _0x5adc1c + 'px)': '';
    }, {
      'passive': !0
    }), _0x3530cb['addEventList' + 'ener']('touchend', () => {
      _0x3530cb.style.transition = '', _0x5adc1c > 70 ? _0x37b1fd(!1): _0x3530cb.style.transform = '';
    });
    try {
      navigator.vibrate?.(10);
    } catch {}
  }
  _0x3a9840().appendChild(_0x3530cb);
  let _0x7d9fca = _0x3530cb['getBoundingC' + 'lientRect'](), _0x246570 = _0x535d41.hNwVa(_0x40c163, _0x7d9fca.width) + 8 > window.innerWidth ? _0x40c163 - _0x7d9fca.width: _0x40c163, _0x2c8b7f = _0x3ce6c9 + _0x7d9fca.height + 8 > window.innerHeight ? _0x3ce6c9 - _0x7d9fca.height: _0x3ce6c9, _0x23334d = Math.max(8, _0x246570), _0x584cd9 = Math.max(8, _0x2c8b7f);
  _0x4d52a2 || (_0x3530cb.style.left = _0x23334d + 'px', _0x3530cb.style.top = _0x584cd9 + 'px', _0x3530cb.style['transformOri' + 'gin'] = _0x40c163 - _0x23334d + 'px ' + _0x535d41.AOAvk(_0x3ce6c9, _0x584cd9) + 'px'), _0x4d52a2 || [..._0x3530cb.children].forEach((_0x5ca13a, _0x39892f) => {
    _0x5ca13a.style['animationDel' + 'ay'] = Math.min(_0x39892f, u) * l + 'ms';
  }), _0x3530cb.focus({
    'preventScroll': !0
  });
  let _0x434591 = () => [..._0x3530cb['querySelecto' + 'rAll']('button')];
  function _0x2ddb35(_0xc73775) {
    if (_0xc73775.key === 'Escape') _0xc73775['preventDefau' + 'lt'](), _0xc73775['stopPropagat' + 'ion'](), _0x37b1fd(!0);
    else {
      if (_0xc73775.key === 'ArrowDown' || _0x535d41.ltlLU(_0xc73775.key, 'ArrowUp')) {
        _0xc73775['preventDefau' + 'lt']();
        let _0x6043ef = _0x434591(), _0x299ea3 = _0x6043ef.indexOf(document['activeElemen' + 't']), _0x4158fa = _0xc73775.key === 'ArrowDown' ? 1: -1;
        _0x6043ef[_0x299ea3 < 0 ? _0x4158fa > 0 ? 0: _0x6043ef.length - 1: (_0x299ea3 + _0x4158fa + _0x6043ef.length) % _0x6043ef.length].focus();
      } else _0xc73775.key === 'Tab' && _0x37b1fd(!0);
    }
  }
  function _0x36beac(_0x412451) {
    _0x3530cb.contains(_0x412451.target) || _0x37b1fd(!1);
  }
  function _0x4609a4() {
    _0x37b1fd(!1);
  }
  let _0xd4b199 = window.innerWidth;
  function _0x4fcf6e() {
    _0x535d41.QvVGh(window.innerWidth, _0xd4b199) && _0x37b1fd(!1);
  }
  function _0x37b1fd(_0x4be18d) {
    s === _0xe67766 && (s = null, _0x3530cb.classList.add('ctx-menu-clo' + 'sing'), _0x442c8a?.['classList'].add('ctx-shade-cl' + 'osing'), setTimeout(() => {
      _0x3530cb.remove(), _0x442c8a?.['remove']();
    }, d() ? 0: _0x4d52a2 ? 180: c), document['removeEventL' + 'istener']('keydown', _0x2ddb35, !0), document['removeEventL' + 'istener']('pointerdown', _0x36beac, !0), window['removeEventL' + 'istener']('blur', _0x4609a4), window['removeEventL' + 'istener']('resize', _0x4fcf6e), document['removeEventL' + 'istener']('wheel', _0x4609a4, !0), _0x4be18d && _0x5dd95e?.['focus'] && _0x5dd95e.focus({
      'preventScroll': !0
    }));
  }
  let _0xe67766 = () => _0x37b1fd(!1);
  s = _0xe67766, document['addEventList' + 'ener']('keydown', _0x2ddb35, !0), document['addEventList' + 'ener']('pointerdown', _0x36beac, !0), window['addEventList' + 'ener']('blur', _0x4609a4), window['addEventList' + 'ener']('resize', _0x4fcf6e), document['addEventList' + 'ener']('wheel', _0x4609a4, {
    'capture': !0, 'passive': !0
  });
}
function h(_0xfab376, _0x4deaef) {
  let _0x530c23 = 'message', _0x41424b = '';
  if (_0xfab376.split('\n').forEach(_0x7a0369 => {
    _0x7a0369.startsWith('event:') ? _0x530c23 = _0x7a0369.slice(6).trim(): _0x7a0369.startsWith('data:') && (_0x41424b += _0x7a0369.slice(5).trim());
  }), _0x41424b) try {
    _0x4deaef(_0x530c23, JSON.parse(_0x41424b));
  } catch (_0x480936) {
    console.error('voice event', _0x530c23, _0x480936);
  }
}
function g({
  client: _0x5d97a3 = '', ringsOnly: _0x5a6563 = !1, onEvent: _0x56c964, onOpen: _0x50b4b9, onClose: _0x4e60f8
}) {
  const _0x7d2d28 = {
    'FrPNK': function(_0x1b1fab, _0x235b0b) {
      return _0x1b1fab + _0x235b0b;
    }, 'jnptv': function(_0x12fb50) {
      return _0x12fb50?.();
    }, 'GabtI': function(_0x4570d3, _0x4c3900) {
      return _0x4570d3(_0x4c3900);
    }
  };
  let _0x26af1e = !1, _0x4faefa = null, _0x3379a4 = 1000, _0xe2c6a9 = null;
  async function _0x5196ee() {
    if (_0x26af1e) return;
    _0x4faefa = new AbortController();
    let _0x1985d7 = new URLSearchParams();
    _0x5d97a3 && _0x1985d7.set('client', _0x5d97a3), _0x5a6563 && _0x1985d7.set('rings', '1');
    try {
      let _0x52ca09 = await fetch('/api/chat/vo' + 'ice/events?' + _0x1985d7, {
        'cache': 'no-store', 'signal': _0x4faefa.signal, 'headers': {
          'Accept': 'text/event-s' + 'tream'
        }
      });
      if (_0x52ca09.status === 401) {
        _0x26af1e = !0;
        return;
      }
      if (!_0x52ca09.ok || !_0x52ca09.body) throw Error('voice events' + ' ' + _0x52ca09.status);
      _0x3379a4 = 1000, _0x50b4b9?.();
      let _0x2bf448 = _0x52ca09.body.getReader(), _0x323468 = new TextDecoder(), _0x537d17 = '';
      for (; ; ) {
        let {
          value: _0x2ff687, done: _0x118ea0
        }
        = await _0x2bf448.read();
        if (_0x118ea0) break;
        _0x537d17 += _0x323468.decode(_0x2ff687, {
          'stream': !0
        });
        let _0x3d65b3;
        for (; (_0x3d65b3 = _0x537d17.indexOf('\n\n')) >= 0; ) {
          let _0x453f5c = _0x537d17.slice(0, _0x3d65b3);
          _0x537d17 = _0x537d17.slice(_0x7d2d28.FrPNK(_0x3d65b3, 2)), h(_0x453f5c, _0x56c964);
        }
      }
    } catch {
      if (_0x26af1e) return;
    }
    _0x26af1e || (_0x7d2d28.jnptv(_0x4e60f8), _0xe2c6a9 = setTimeout(_0x5196ee, _0x3379a4), _0x3379a4 = Math.min(_0x3379a4 * 2, 15000));
  }
  return _0x5196ee(), {
    'stop'() {
      _0x26af1e = !0, _0x7d2d28.GabtI(clearTimeout, _0xe2c6a9), _0x4faefa?.['abort']();
    }
  };
}
var _ = 'achroma-no-w' + 's', v = 1800000, y = 10000, b = 3000, x = null, S = 0;
function C() {
  const _0x4d54c8 = {
    'VJNkY': function(_0x10c231, _0x10f611) {
      return _0x10c231 != _0x10f611;
    }, 'coymu': function(_0x1ed93d, _0x40977e) {
      return _0x1ed93d < _0x40977e;
    }, 'MIRZe': function(_0x575463, _0x28dc6a) {
      return _0x575463 - _0x28dc6a;
    }, 'NSEoJ': function(_0x186919, _0x2e97bf) {
      return _0x186919(_0x2e97bf);
    }
  };
  if (_0x4d54c8.VJNkY(typeof WebSocket, 'function') || !/^https?:$/['test'](location.protocol)) return!0;
  try {
    return _0x4d54c8.coymu(_0x4d54c8.MIRZe(Date.now(), _0x4d54c8.NSEoJ(Number, sessionStorage.getItem(_) || 0)), v);
  } catch {
    return!1;
  }
}
function w(_0x22a2bb) {
  const _0x43754c = {
    'GxRDp': function(_0x3dd56d) {
      return _0x3dd56d();
    }, 'DQblv': function(_0x30699a, _0x42e396) {
      return _0x30699a * _0x42e396;
    }, 'WcMlT': function(_0x311810, _0x22ede0) {
      return _0x311810(_0x22ede0);
    }
  };
  let {
    client: _0x1066b2 = '', ringsOnly: _0xf7d8b7 = !1, guest: _0x1705c7 = !1, onEvent: _0x62bb97, onOpen: _0x4dabd9, onClose: _0x3f323a
  }
  = _0x22a2bb, _0x534c80 = !1, _0x54cc97 = null, _0x53b3e1 = null, _0x5dad7f = null, _0x3b10e1 = 1000, _0x4ce487 = 0;
  function _0x4312d6() {
    _0x534c80 || _0x1705c7 || (_0x54cc97 = g(_0x22a2bb));
  }
  function _0x3eb356() {
    const _0x3565bb = {
      'fltsW': function(_0x2b37bf, _0x41e922, _0x41ac1e) {
        return _0x2b37bf(_0x41e922, _0x41ac1e);
      }, 'WJooA': function(_0x1bc59d, _0x177196) {
        return _0x1bc59d != _0x177196;
      }
    };
    if (_0x534c80) return;
    if (_0x43754c.GxRDp(C)) {
      _0x4312d6();
      return;
    }
    let _0x92784e = new URLSearchParams();
    _0x1066b2 && _0x92784e.set('client', _0x1066b2), (_0xf7d8b7 || _0x1705c7) && _0x92784e.set('rings', '1');
    let _0x480b15;
    try {
      _0x480b15 = new WebSocket(location.origin.replace(/^http/, 'ws') + ('/api/chat/vo' + 'ice/ws?') + _0x92784e);
    } catch {
      _0x4ce487 = 9, _0x5293d0(!1);
      return;
    }
    _0x53b3e1 = _0x480b15;
    let _0x5ddda7 = new Map();
    _0x480b15.waiting = _0x5ddda7;
    let _0x58fba5 = !1, _0x27e0ba = setTimeout(() => {
      _0x58fba5 || (_0x4ce487 = 9, _0x480b15.close());
    }, b);
    _0x480b15.onopen = () => {
      _0x58fba5 = !0, _0x4ce487 = 0, clearTimeout(_0x27e0ba), x = _0x480b15, _0x480b15.steady = _0x3565bb.fltsW(setTimeout, () => {
        _0x3b10e1 = 1000;
      }, 10000), _0x4dabd9?.();
    }, _0x480b15.onmessage = _0x58e927 => {
      if (_0x3565bb.WJooA(typeof _0x58e927.data, 'string')) return;
      if (_0x58e927.data[0] !== '{') {
        h(_0x58e927.data, _0x62bb97);
        return;
      }
      let _0x35c939;
      try {
        _0x35c939 = JSON.parse(_0x58e927.data);
      } catch {
        return;
      }
      let _0x4cff9c = _0x5ddda7.get(_0x35c939.i);
      _0x4cff9c && (_0x5ddda7['delete'](_0x35c939.i), _0x4cff9c({
        'status': _0x35c939.s, 'body': _0x35c939.b
      }));
    }, _0x480b15.onclose = () => {
      clearTimeout(_0x27e0ba), clearTimeout(_0x480b15.steady), x === _0x480b15 && (x = null), _0x5ddda7.forEach(_0x112ba6 => _0x112ba6(null)), _0x5ddda7.clear(), _0x53b3e1 === _0x480b15 && (_0x53b3e1 = null), _0x5293d0(_0x58fba5);
    };
  }
  function _0x5293d0(_0x553cf2) {
    if (!_0x534c80) {
      if (_0x553cf2) _0x3f323a?.();
      else {
        if (++_0x4ce487 >= 2) {
          try {
            sessionStorage.setItem(_, String(Date.now()));
          } catch {}_0x4312d6();
          return;
        }
      }
      _0x5dad7f = setTimeout(_0x3eb356, _0x43754c.DQblv(_0x3b10e1, 0.5 + Math.random())), _0x3b10e1 = Math.min(_0x3b10e1 * 2, 15000);
    }
  }
  return _0x3eb356(), {
    'stop'() {
      _0x534c80 = !0, _0x43754c.WcMlT(clearTimeout, _0x5dad7f), _0x54cc97?.['stop'](), _0x53b3e1?.['close']();
    }
  };
}
async function T(_0x3590b2, _0x2ba0ea, _0x4bbe27) {
  const _0x3228d8 = {
    'eNDza': function(_0x4cf870) {
      return _0x4cf870();
    }, 'iDQpZ': function(_0x172cbd, _0x1bde2c) {
      return _0x172cbd(_0x1bde2c);
    }, 'lkCmh': function(_0x3cab33, _0x572676) {
      return _0x3cab33 * _0x572676;
    }, 'WIBYk': function(_0x1562a1, _0x579533) {
      return _0x1562a1 !== _0x579533;
    }
  };
  let _0xc1be31 = x;
  if (!_0xc1be31) try {
    _0xc1be31 = window.top['__achromaLiv' + 'eSocket']?.() || null;
  } catch {}if (_0xc1be31 && _0xc1be31.readyState === 1) {
    let _0x3aa83b = _0x3228d8.lkCmh(++S, 2) + (window.top === window ? 0: 1), _0x3c807f = await new Promise(_0x577b97 => {
      let _0x254979 = setTimeout(() => {
        _0xc1be31.waiting['delete'](_0x3aa83b), _0x577b97(null);
      }, y);
      _0xc1be31.waiting.set(_0x3aa83b, _0x1685cc => {
        clearTimeout(_0x254979), _0x577b97(_0x1685cc);
      });
      try {
        _0xc1be31.send(JSON.stringify({
          'i': _0x3aa83b, 'm': _0x3590b2, 'p': _0x2ba0ea, 'b': _0x4bbe27, 'a': _0x3228d8.eNDza(_0x3547e8) || void 0
        }));
      } catch {
        _0x3228d8.iDQpZ(clearTimeout, _0x254979), _0xc1be31.waiting['delete'](_0x3aa83b), _0x3228d8.iDQpZ(_0x577b97, null);
      }
    });
    if (_0x3c807f && ![403, 404, 429].includes(_0x3c807f.status)) return {
      'ok': _0x3c807f.status < 300, 'status': _0x3c807f.status, 'data': _0x3c807f.body
    };
  }
  let _0x276de8 = await fetch('/api/chat' + _0x2ba0ea, {
    'method': _0x3590b2, 'cache': 'no-store', 'keepalive': _0x3228d8.WIBYk(_0x3590b2, 'GET'), ..._0x4bbe27 === void 0 ? {}: {
      'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON.stringify(_0x4bbe27)
    }
  });
  return {
    'ok': _0x276de8.ok, 'status': _0x276de8.status, 'data': await _0x276de8.json()['catch'](() => null)
  };
}
typeof window < 'u' && window.top === window && (window['__achromaLiv' + 'eSocket'] = () => x);
function E() {
  return Array.from(crypto['getRandomVal' + 'ues'](new Uint8Array(12)), _0x291632 => _0x291632.toString(36).padStart(2, '0')).join('').slice(0, 20);
}
function D(_0x39e9d1, _0x45f569, _0x2b3887 = {}) {
  const _0x193a7a = {
    'nErxU': function(_0xb19c31, _0x1651d4) {
      return _0xb19c31(_0x1651d4);
    }, 'uchFO': function(_0x399230, _0x32bd22, _0x4ba37f) {
      return _0x399230(_0x32bd22, _0x4ba37f);
    }
  };
  return _0x193a7a.uchFO(fetch, '/api/chat/vo' + 'ice/' + _0x39e9d1, {
    'method': 'POST', 'headers': {
      'Content-Type': 'application/' + 'json'
    }, 'body': JSON.stringify(_0x45f569 || {}), ..._0x2b3887
  }).then(async _0x36450b => {
    let _0x466661 = await _0x36450b.json()['catch'](() => ({}));
    if (!_0x36450b.ok) throw _0x193a7a.nErxU(Error, _0x466661.error || 'Something we' + 'nt wrong.');
    return _0x466661;
  });
}
export {
  p as a, a as c, r as d, D as i, o as l, E as n, f as o, w as r, m as s, T as t, i as u
};

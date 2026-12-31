import {
  r as _0x2bd9c6
}
from './shadowDom-CsjY8UL9.js';
var t = '(max-width: ' + '760px), (max' + '-width: 960p' + 'x) and (max-' + 'height: 500p' + 'x) and (poin' + 'ter: coarse)', n = () => window.matchMedia(t).matches, r = /^drawer-.+-open$/;
function i() {
  [...document.body.classList].filter(_0x17e8b7 => r.test(_0x17e8b7)).forEach(_0x55d6a3 => document.body.classList.remove(_0x55d6a3));
}
function a(_0x29c4c0, _0x46e806) {
  const _0x59d289 = {
    'KecEp': function(_0x2e83ef) {
      return _0x2e83ef();
    }
  };
  let _0x282ad1 = 'drawer-' + _0x29c4c0 + '-open', _0x5a0295 = _0x46e806 ?? !document.body.classList.contains(_0x282ad1);
  _0x59d289.KecEp(i), _0x5a0295 && document.body.classList.add(_0x282ad1);
}
function o(_0x4a736a) {
  const _0x3c53fc = {
    'AiZEC': function(_0xa75289, _0x15823e) {
      return _0xa75289 && _0x15823e;
    }, 'rDdnW': function(_0x3ff56b, _0x5318f2, _0x4150f5) {
      return _0x3ff56b(_0x5318f2, _0x4150f5);
    }
  };
  let _0x2ec750 = document['querySelecto' + 'r']('.drawer-back' + 'drop');
  _0x2ec750 || (_0x2ec750 = document['createElemen' + 't']('div'), _0x2ec750.className = 'drawer-backd' + 'rop', _0x2ec750.setAttribute('aria-hidden', 'true'), _0x2bd9c6().appendChild(_0x2ec750));
  let _0x399383 = _0x66563b => {
    let _0x4940fb = _0x66563b.target.closest('[data-drawer' + '-toggle]');
    if (_0x4940fb) {
      a(_0x4940fb.getAttribute('data-drawer-' + 'toggle'));
      return;
    }
    if (_0x66563b.target === _0x2ec750) {
      i();
      return;
    }
    for (let[_0x42874b, _0x3e1f3d]of Object.entries(_0x4a736a)) {
      let {
        on: _0x5e861b, keep: _0x478aa4
      }
      = typeof _0x3e1f3d == 'string' ? {
        'on': _0x3e1f3d
      }
      : _0x3e1f3d;
      if (!_0x5e861b || !document.body.classList.contains('drawer-' + _0x42874b + '-open') || _0x478aa4 && _0x66563b.target.closest(_0x478aa4)) continue;
      let _0x4a1789 = document['querySelecto' + 'r']('[data-drawer' + '="' + _0x42874b + '"]'), _0xdad05 = _0x66563b.target.closest(_0x5e861b);
      _0x3c53fc.AiZEC(_0x4a1789, _0xdad05) && _0x4a1789.contains(_0xdad05) && _0x3c53fc.rDdnW(setTimeout, i, 0);
    }
  }, _0x69616f = _0x284787 => {
    _0x284787.key === 'Escape' && i();
  }, _0x44633e = window.matchMedia(t), _0x18afff = () => {
    _0x44633e.matches || i();
  };
  return document['addEventList' + 'ener']('click', _0x399383), document['addEventList' + 'ener']('keydown', _0x69616f), _0x44633e['addEventList' + 'ener']('change', _0x18afff), () => {
    document['removeEventL' + 'istener']('click', _0x399383), document['removeEventL' + 'istener']('keydown', _0x69616f), _0x44633e['removeEventL' + 'istener']('change', _0x18afff);
  };
}
function s() {
  const _0x3503d9 = {
    'jMBWc': function(_0x365924, _0x13af54) {
      return _0x365924 - _0x13af54;
    }, 'VPfFS': function(_0x37ad5f, _0x436f7d) {
      return _0x37ad5f - _0x436f7d;
    }
  };
  let _0x371f89 = () => {
    let _0x522515 = document['activeElemen' + 't'];
    for (; _0x522515?.['shadowRoot']?.['activeElemen' + 't']; ) _0x522515 = _0x522515.shadowRoot['activeElemen' + 't'];
    return _0x522515;
  }, _0xb5bce3 = window['visualViewpo' + 'rt'];
  if (!_0xb5bce3) return () => {};
  let _0x4e1fa1 = document['documentElem' + 'ent'], _0x50ddb9 = window.matchMedia(t), _0x1c1722 = 0, _0x5ea643 = 0, _0x3d1909 = () => {
    let _0x5e92a0 = window.innerHeight;
    window.innerWidth !== _0x1c1722 && (_0x1c1722 = window.innerWidth, _0x5ea643 = 0), _0x5ea643 = Math.max(_0x5ea643, _0x5e92a0);
    let _0x358fb6 = Math.max(0, Math.round(_0x3503d9.jMBWc(_0x5e92a0 - _0xb5bce3.height, _0xb5bce3.offsetTop))), _0x1292c3 = (_0x5e92a0 - _0xb5bce3.height > 60 || _0x3503d9.VPfFS(_0x5ea643, _0x5e92a0) > 150) && _0xb5bce3.scale < 1.05 && _0x50ddb9.matches && _0x371f89()?.['tagName'] === 'IFRAME';
    _0x4e1fa1.style.setProperty('--kb', _0x358fb6 + 'px'), _0x4e1fa1.style.setProperty('--vv-top', Math.max(0, Math.round(_0xb5bce3.offsetTop)) + 'px'), document.body.classList.toggle('keyboard-ope' + 'n', _0x358fb6 > 60), document.body.classList.toggle('typing-in-pa' + 'ge', _0x1292c3);
  }, _0x871d59 = () => setTimeout(_0x3d1909, 0);
  return _0xb5bce3['addEventList' + 'ener']('resize', _0x3d1909), _0xb5bce3['addEventList' + 'ener']('scroll', _0x3d1909), window['addEventList' + 'ener']('resize', _0x3d1909), window['addEventList' + 'ener']('blur', _0x871d59), window['addEventList' + 'ener']('focus', _0x871d59), _0x3d1909(), () => {
    _0xb5bce3['removeEventL' + 'istener']('resize', _0x3d1909), _0xb5bce3['removeEventL' + 'istener']('scroll', _0x3d1909), window['removeEventL' + 'istener']('resize', _0x3d1909), window['removeEventL' + 'istener']('blur', _0x871d59), window['removeEventL' + 'istener']('focus', _0x871d59), _0x4e1fa1.style['removeProper' + 'ty']('--kb'), _0x4e1fa1.style['removeProper' + 'ty']('--vv-top'), document.body.classList.remove('keyboard-ope' + 'n', 'typing-in-pa' + 'ge');
  };
}
export {
  n as a, o as i, i as n, a as o, s as r, t
};

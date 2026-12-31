import {
  r as _0xb80b67
}
from './shadowDom-hCbmuUOz.js';
var t = '(max-width: ' + '760px), (max' + '-width: 960p' + 'x) and (max-' + 'height: 500p' + 'x) and (poin' + 'ter: coarse)', n = () => window.matchMedia(t).matches, r = /^drawer-.+-open$/;
function i() {
  [...document.body.classList].filter(_0x3378a2 => r.test(_0x3378a2)).forEach(_0x23ba9c => document.body.classList.remove(_0x23ba9c));
}
function a(_0x3ca48a, _0x1c4dc5) {
  let _0x3fd253 = 'drawer-' + _0x3ca48a + '-open', _0x4f4388 = _0x1c4dc5 ?? !document.body.classList.contains(_0x3fd253);
  i(), _0x4f4388 && document.body.classList.add(_0x3fd253);
}
function o(_0x34bf39) {
  const _0x5283f6 = {
    'cZwOx': function(_0x510958, _0xbdbfa4) {
      return _0x510958 === _0xbdbfa4;
    }
  };
  let _0x590549 = document['querySelecto' + 'r']('.drawer-back' + 'drop');
  _0x590549 || (_0x590549 = document['createElemen' + 't']('div'), _0x590549.className = 'drawer-backd' + 'rop', _0x590549.setAttribute('aria-hidden', 'true'), _0xb80b67().appendChild(_0x590549));
  let _0x528931 = _0x3b4931 => {
    let _0x11b997 = _0x3b4931.target.closest('[data-drawer' + '-toggle]');
    if (_0x11b997) {
      a(_0x11b997.getAttribute('data-drawer-' + 'toggle'));
      return;
    }
    if (_0x5283f6.cZwOx(_0x3b4931.target, _0x590549)) {
      i();
      return;
    }
    for (let[_0x197dbf, _0x126ee8]of Object.entries(_0x34bf39)) {
      let {
        on: _0x41d830, keep: _0x5e48d2
      }
      = typeof _0x126ee8 == 'string' ? {
        'on': _0x126ee8
      }
      : _0x126ee8;
      if (!_0x41d830 || !document.body.classList.contains('drawer-' + _0x197dbf + '-open') || _0x5e48d2 && _0x3b4931.target.closest(_0x5e48d2)) continue;
      let _0x4fc037 = document['querySelecto' + 'r']('[data-drawer' + '="' + _0x197dbf + '"]'), _0x35c470 = _0x3b4931.target.closest(_0x41d830);
      _0x4fc037 && _0x35c470 && _0x3b4931.composedPath().includes(_0x4fc037) && setTimeout(i, 0);
    }
  }, _0x5f0fe5 = _0x556e1e => {
    _0x556e1e.key === 'Escape' && i();
  }, _0x13f833 = window.matchMedia(t), _0x157f8a = () => {
    _0x13f833.matches || i();
  };
  return document['addEventList' + 'ener']('click', _0x528931), document['addEventList' + 'ener']('keydown', _0x5f0fe5), _0x13f833['addEventList' + 'ener']('change', _0x157f8a), () => {
    document['removeEventL' + 'istener']('click', _0x528931), document['removeEventL' + 'istener']('keydown', _0x5f0fe5), _0x13f833['removeEventL' + 'istener']('change', _0x157f8a);
  };
}
function s() {
  const _0x109917 = {
    'MCDie': function(_0x2a1ba4, _0xacde03) {
      return _0x2a1ba4 > _0xacde03;
    }, 'aMIcK': function(_0x5d5965, _0x55d116) {
      return _0x5d5965 > _0x55d116;
    }
  };
  let _0x139b4d = () => {
    let _0xe2dd50 = document['activeElemen' + 't'];
    for (; _0xe2dd50?.['shadowRoot']?.['activeElemen' + 't']; ) _0xe2dd50 = _0xe2dd50.shadowRoot['activeElemen' + 't'];
    return _0xe2dd50;
  }, _0xb55801 = window['visualViewpo' + 'rt'];
  if (!_0xb55801) return () => {};
  let _0x32135c = document['documentElem' + 'ent'], _0x456f24 = window.matchMedia(t), _0xfe8223 = 0, _0x104b6c = 0, _0x20e01b = () => {
    let _0x148217 = window.innerHeight;
    window.innerWidth !== _0xfe8223 && (_0xfe8223 = window.innerWidth, _0x104b6c = 0), _0x104b6c = Math.max(_0x104b6c, _0x148217);
    let _0x1513a7 = Math.max(0, Math.round(_0x148217 - _0xb55801.height - _0xb55801.offsetTop)), _0xfe4fc6 = (_0x148217 - _0xb55801.height > 60 || _0x109917.MCDie(_0x104b6c - _0x148217, 150)) && _0xb55801.scale < 1.05 && _0x456f24.matches && _0x139b4d()?.['tagName'] === 'IFRAME';
    _0x32135c.style.setProperty('--kb', _0x1513a7 + 'px'), _0x32135c.style.setProperty('--vv-top', Math.max(0, Math.round(_0xb55801.offsetTop)) + 'px'), document.body.classList.toggle('keyboard-ope' + 'n', _0x109917.aMIcK(_0x1513a7, 60)), document.body.classList.toggle('typing-in-pa' + 'ge', _0xfe4fc6);
  }, _0x2a87aa = () => setTimeout(_0x20e01b, 0);
  return _0xb55801['addEventList' + 'ener']('resize', _0x20e01b), _0xb55801['addEventList' + 'ener']('scroll', _0x20e01b), window['addEventList' + 'ener']('resize', _0x20e01b), window['addEventList' + 'ener']('blur', _0x2a87aa), window['addEventList' + 'ener']('focus', _0x2a87aa), _0x20e01b(), () => {
    _0xb55801['removeEventL' + 'istener']('resize', _0x20e01b), _0xb55801['removeEventL' + 'istener']('scroll', _0x20e01b), window['removeEventL' + 'istener']('resize', _0x20e01b), window['removeEventL' + 'istener']('blur', _0x2a87aa), window['removeEventL' + 'istener']('focus', _0x2a87aa), _0x32135c.style['removeProper' + 'ty']('--kb'), _0x32135c.style['removeProper' + 'ty']('--vv-top'), document.body.classList.remove('keyboard-ope' + 'n', 'typing-in-pa' + 'ge');
  };
}
export {
  n as a, o as i, i as n, a as o, s as r, t
};

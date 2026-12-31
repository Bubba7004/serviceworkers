var e = '(max-width: ' + '760px), (max' + '-width: 960p' + 'x) and (max-' + 'height: 500p' + 'x) and (poin' + 'ter: coarse)', t = () => window.matchMedia(e).matches, n = /^drawer-.+-open$/;
function r() {
  [...document.body.classList].filter(_0x48599 => n.test(_0x48599)).forEach(_0x52f889 => document.body.classList.remove(_0x52f889));
}
function i(_0x3bc058, _0x4f2faf) {
  let _0x2362d4 = 'drawer-' + _0x3bc058 + '-open', _0x2150fa = _0x4f2faf ?? !document.body.classList.contains(_0x2362d4);
  r(), _0x2150fa && document.body.classList.add(_0x2362d4);
}
function a(_0x145c6d) {
  const _0x3e34fb = {
    'ZejuO': function(_0x4e09ad, _0xcba69b) {
      return _0x4e09ad === _0xcba69b;
    }, 'JcEBo': function(_0xfca8fa, _0x311cbc) {
      return _0xfca8fa == _0x311cbc;
    }
  };
  let _0x2451e0 = document['querySelecto' + 'r']('.drawer-back' + 'drop');
  _0x2451e0 || (_0x2451e0 = document['createElemen' + 't']('div'), _0x2451e0.className = 'drawer-backd' + 'rop', _0x2451e0.setAttribute('aria-hidden', 'true'), document.body.appendChild(_0x2451e0));
  let _0x18d0f2 = _0x47fb25 => {
    let _0x41a5d7 = _0x47fb25.target.closest('[data-drawer' + '-toggle]');
    if (_0x41a5d7) {
      i(_0x41a5d7.getAttribute('data-drawer-' + 'toggle'));
      return;
    }
    if (_0x3e34fb.ZejuO(_0x47fb25.target, _0x2451e0)) {
      r();
      return;
    }
    for (let[_0x52ee2c, _0x4add9d]of Object.entries(_0x145c6d)) {
      let {
        on: _0xe63a88, keep: _0x18557e
      }
      = _0x3e34fb.JcEBo(typeof _0x4add9d, 'string') ? {
        'on': _0x4add9d
      }
      : _0x4add9d;
      if (!_0xe63a88 || !document.body.classList.contains('drawer-' + _0x52ee2c + '-open') || _0x18557e && _0x47fb25.target.closest(_0x18557e)) continue;
      let _0x477aa9 = document['querySelecto' + 'r']('[data-drawer' + '="' + _0x52ee2c + '"]'), _0x5a09c6 = _0x47fb25.target.closest(_0xe63a88);
      _0x477aa9 && _0x5a09c6 && _0x477aa9.contains(_0x5a09c6) && setTimeout(r, 0);
    }
  }, _0x1d28d0 = _0x1ced13 => {
    _0x1ced13.key === 'Escape' && r();
  }, _0x321028 = window.matchMedia(e), _0x5dab5d = () => {
    _0x321028.matches || r();
  };
  return document['addEventList' + 'ener']('click', _0x18d0f2), document['addEventList' + 'ener']('keydown', _0x1d28d0), _0x321028['addEventList' + 'ener']('change', _0x5dab5d), () => {
    document['removeEventL' + 'istener']('click', _0x18d0f2), document['removeEventL' + 'istener']('keydown', _0x1d28d0), _0x321028['removeEventL' + 'istener']('change', _0x5dab5d);
  };
}
function o() {
  const _0x455c86 = {
    'jHPfw': function(_0x2dd9e6, _0x5916e7) {
      return _0x2dd9e6 < _0x5916e7;
    }
  };
  let _0x1bcf59 = () => {
    let _0x4a30bf = document['activeElemen' + 't'];
    for (; _0x4a30bf?.['shadowRoot']?.['activeElemen' + 't']; ) _0x4a30bf = _0x4a30bf.shadowRoot['activeElemen' + 't'];
    return _0x4a30bf;
  }, _0x151f41 = window['visualViewpo' + 'rt'];
  if (!_0x151f41) return () => {};
  let _0x188014 = document['documentElem' + 'ent'], _0x3b125b = window.matchMedia(e), _0x4f3840 = 0, _0xe35bf2 = 0, _0x49accd = () => {
    let _0x4850a6 = window.innerHeight;
    window.innerWidth !== _0x4f3840 && (_0x4f3840 = window.innerWidth, _0xe35bf2 = 0), _0xe35bf2 = Math.max(_0xe35bf2, _0x4850a6);
    let _0x586bee = Math.max(0, Math.round(_0x4850a6 - _0x151f41.height - _0x151f41.offsetTop)), _0x39745a = (_0x4850a6 - _0x151f41.height > 60 || _0xe35bf2 - _0x4850a6 > 150) && _0x455c86.jHPfw(_0x151f41.scale, 1.05) && _0x3b125b.matches && _0x1bcf59()?.['tagName'] === 'IFRAME';
    _0x188014.style.setProperty('--kb', _0x586bee + 'px'), _0x188014.style.setProperty('--vv-top', Math.max(0, Math.round(_0x151f41.offsetTop)) + 'px'), document.body.classList.toggle('keyboard-ope' + 'n', _0x586bee > 60), document.body.classList.toggle('typing-in-pa' + 'ge', _0x39745a);
  }, _0x4b758a = () => setTimeout(_0x49accd, 0);
  return _0x151f41['addEventList' + 'ener']('resize', _0x49accd), _0x151f41['addEventList' + 'ener']('scroll', _0x49accd), window['addEventList' + 'ener']('resize', _0x49accd), window['addEventList' + 'ener']('blur', _0x4b758a), window['addEventList' + 'ener']('focus', _0x4b758a), _0x49accd(), () => {
    _0x151f41['removeEventL' + 'istener']('resize', _0x49accd), _0x151f41['removeEventL' + 'istener']('scroll', _0x49accd), window['removeEventL' + 'istener']('resize', _0x49accd), window['removeEventL' + 'istener']('blur', _0x4b758a), window['removeEventL' + 'istener']('focus', _0x4b758a), _0x188014.style['removeProper' + 'ty']('--kb'), _0x188014.style['removeProper' + 'ty']('--vv-top'), document.body.classList.remove('keyboard-ope' + 'n', 'typing-in-pa' + 'ge');
  };
}
export {
  t as a, a as i, r as n, i as o, o as r, e as t
};

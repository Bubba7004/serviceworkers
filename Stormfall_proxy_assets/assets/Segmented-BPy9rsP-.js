import {
  i as _0x47f008, t
}
from './jsx-runtime-BVee80cW.js';
var n = _0x47f008(), r = t();
function i({
  className: _0x56a151, ..._0x762de7
}) {
  const _0x4a467a = {
    'FIOjy': function(_0x4dbff5, _0x36a615) {
      return _0x4dbff5 + _0x36a615;
    }
  };
  let _0x7daed5 = (0, n.useRef)(null);
  return (0, n['useLayoutEff' + 'ect'])(() => {
    const _0xf4ab54 = {
      'vNSOA': function(_0x640f87, _0xa9ac18) {
        return _0x4a467a.FIOjy(_0x640f87, _0xa9ac18);
      }, 'sFeXC': function(_0x387bfb, _0x120040) {
        return _0x387bfb + _0x120040;
      }, 'Svgjx': function(_0x19b78f, _0x3463db) {
        return _0x19b78f - _0x3463db;
      }
    };
    let _0x431eee = _0x7daed5.current;
    function _0x86e5fc() {
      let _0x1ce053 = _0x431eee['querySelecto' + 'r'](':scope > but' + 'ton.selected');
      if (!_0x1ce053?.['offsetWidth']) {
        _0x431eee['removeAttrib' + 'ute']('data-ready');
        return;
      }
      let _0x1a1fc8 = _0x1ce053.offsetLeft, _0x459c35 = _0x1ce053.offsetTop, _0x490ff7 = _0x1ce053.offsetWidth, _0x3581cf = _0x1ce053.offsetHeight;
      _0x431eee.style.setProperty('--slide-x', _0x1a1fc8 + 'px'), _0x431eee.style.setProperty('--slide-y', _0x459c35 + 'px'), _0x431eee.style.setProperty('--slide-widt' + 'h', _0x490ff7 + 'px'), _0x431eee.style.setProperty('--slide-heig' + 'ht', _0xf4ab54.vNSOA(_0x3581cf, 'px')), _0x431eee.dataset.ready = '';
      let _0x593c97 = _0xf4ab54.sFeXC(_0x1a1fc8 + _0x490ff7 - _0x431eee.clientWidth, 3);
      (_0x1a1fc8 - 3 < _0x431eee.scrollLeft || _0x593c97 > _0x431eee.scrollLeft) && _0x431eee.scrollTo({
        'left': _0x1a1fc8 - 3 < _0x431eee.scrollLeft ? _0xf4ab54.Svgjx(_0x1a1fc8, 3): _0x593c97, 'behavior': matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)').matches ? 'instant': 'smooth'
      });
    }
    let _0x3fe3e9 = new ResizeObserver(_0x86e5fc), _0x53be0d = () => {
      _0x3fe3e9.disconnect(), _0x3fe3e9.observe(_0x431eee);
      for (let _0x1f24c3 of _0x431eee.children) _0x3fe3e9.observe(_0x1f24c3);
      _0x86e5fc();
    };
    _0x53be0d();
    let _0x1a6993 = new MutationObserver(_0x4509fd => _0x4509fd.some(_0x471607 => _0x471607.type === 'childList') ? _0x53be0d(): _0x86e5fc());
    return _0x1a6993.observe(_0x431eee, {
      'childList': !0, 'subtree': !0, 'attributes': !0, 'attributeFilter': ['class', 'hidden']
    }), () => {
      _0x3fe3e9.disconnect(), _0x1a6993.disconnect();
    };
  }, []), (0, r.jsx)('div', {
    'ref': _0x7daed5, 'className': _0x56a151 + ' segmented', ..._0x762de7
  });
}
export {
  i as t
};

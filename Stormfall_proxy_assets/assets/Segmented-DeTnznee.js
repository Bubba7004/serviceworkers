import {
  r as _0xb82ab7, t
}
from './jsx-runtime-asHndjer.js';
var n = _0xb82ab7(), r = t();
function i({
  className: _0x4d5499, ..._0x133483
}) {
  const _0x346a8a = {
    'RrYct': function(_0x1e6d57, _0x382a36) {
      return _0x1e6d57 + _0x382a36;
    }, 'tXZRP': function(_0x123b04, _0x44797d) {
      return _0x123b04 > _0x44797d;
    }
  };
  let _0x43c6be = (0, n.useRef)(null);
  return (0, n['useLayoutEff' + 'ect'])(() => {
    let _0x42d03b = _0x43c6be.current;
    function _0x3c0b43() {
      let _0x309785 = _0x42d03b['querySelecto' + 'r'](':scope > but' + 'ton.selected');
      if (!_0x309785?.['offsetWidth']) {
        _0x42d03b['removeAttrib' + 'ute']('data-ready');
        return;
      }
      let _0x3fcc0d = _0x309785.offsetLeft, _0x3f62f2 = _0x309785.offsetTop, _0x1d9db3 = _0x309785.offsetWidth, _0x3f618c = _0x309785.offsetHeight;
      _0x42d03b.style.setProperty('--slide-x', _0x3fcc0d + 'px'), _0x42d03b.style.setProperty('--slide-y', _0x3f62f2 + 'px'), _0x42d03b.style.setProperty('--slide-widt' + 'h', _0x1d9db3 + 'px'), _0x42d03b.style.setProperty('--slide-heig' + 'ht', _0x3f618c + 'px'), _0x42d03b.dataset.ready = '';
      let _0x5381f4 = _0x346a8a.RrYct(_0x3fcc0d + _0x1d9db3 - _0x42d03b.clientWidth, 3);
      (_0x3fcc0d - 3 < _0x42d03b.scrollLeft || _0x346a8a.tXZRP(_0x5381f4, _0x42d03b.scrollLeft)) && _0x42d03b.scrollTo({
        'left': _0x3fcc0d - 3 < _0x42d03b.scrollLeft ? _0x3fcc0d - 3: _0x5381f4, 'behavior': matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)').matches ? 'instant': 'smooth'
      });
    }
    let _0x33071e = new ResizeObserver(_0x3c0b43), _0x549a9e = () => {
      _0x33071e.disconnect(), _0x33071e.observe(_0x42d03b);
      for (let _0x35e8c7 of _0x42d03b.children) _0x33071e.observe(_0x35e8c7);
      _0x3c0b43();
    };
    _0x549a9e();
    let _0xd41e2c = new MutationObserver(_0xa60d38 => _0xa60d38.some(_0x5503d2 => _0x5503d2.type === 'childList') ? _0x549a9e(): _0x3c0b43());
    return _0xd41e2c.observe(_0x42d03b, {
      'childList': !0, 'subtree': !0, 'attributes': !0, 'attributeFilter': ['class', 'hidden']
    }), () => {
      _0x33071e.disconnect(), _0xd41e2c.disconnect();
    };
  }, []), (0, r.jsx)('div', {
    'ref': _0x43c6be, 'className': _0x4d5499 + ' segmented', ..._0x133483
  });
}
export {
  i as t
};

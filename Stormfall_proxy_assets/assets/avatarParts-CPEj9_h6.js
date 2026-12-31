import {
  i as _0xc43999, t
}
from './jsx-runtime-BVee80cW.js';
var n = _0xc43999(), r = t();
function i(_0x51ef19) {
  if (_0x51ef19?.['avatar_image']) return '/api/chat/av' + 'atars/' + encodeURIComponent(_0x51ef19.avatar_image);
  let _0x464e4b = _0x51ef19?.['avatar_style'] || 'blobs', _0x4004a8 = _0x51ef19?.['avatar_seed'] || _0x51ef19?.['username'] || '';
  return 'https://api.' + 'dicebear.com' + '/10.x/' + _0x464e4b + '/svg?seed=' + encodeURIComponent(_0x4004a8);
}
function a(_0x3f5682) {
  const _0xe5e4a4 = {
    'uopoc': function(_0x406393, _0x3346b5) {
      return _0x406393 >>> _0x3346b5;
    }, 'FWnuN': function(_0x1f3c22, _0x6ef53e) {
      return _0x1f3c22 + _0x6ef53e;
    }
  };
  let _0x101adb = 0;
  for (let _0x843cd9 = 0; _0x843cd9 < _0x3f5682.length; _0x843cd9++) _0x101adb = _0xe5e4a4.uopoc(_0xe5e4a4.FWnuN(_0x101adb * 31, _0x3f5682.charCodeAt(_0x843cd9)), 0);
  return _0x101adb % 360;
}
function o({
  user: _0x38784b
}) {
  let[_0x148534, _0x15dd69] = (0, n.useState)(!1), _0x30278c = _0x38784b?.['username'] || '?', _0x5043c6 = i(_0x38784b);
  return (0, n.useEffect)(() => _0x15dd69(!1), [_0x5043c6]), (0, r.jsxs)('span', {
    'className': 'avatar-clip', 'children': [(0, r.jsx)('span', {
      'className': 'avatar-fallb' + 'ack', 'style': {
        'background': 'hsl(' + a(_0x30278c) + ' 70% 72%)'
      }, 'children': _0x30278c.slice(0, 1).toUpperCase()
    }), !_0x148534 && (0, r.jsx)('img', {
      'className': 'avatar-img', 'src': _0x5043c6, 'alt': '', 'onError': () => _0x15dd69(!0)
    })]
  });
}
function s({
  url: _0x18eed7
}) {
  return _0x18eed7 ? (0, r.jsx)('img', {
    'className': 'avatar-decor' + 'ation', 'src': _0x18eed7, 'alt': '', 'loading': 'lazy'
  }): null;
}
export {
  s as n, i as r, o as t
};

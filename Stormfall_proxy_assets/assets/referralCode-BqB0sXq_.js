import {
  t as _0x1dcf5a
}
from './createLucideIcon-DPgenhey.js';
var t = _0x1dcf5a('KeyRound', [['path', {
  'd': 'M2.586 17.41' + '4A2 2 0 0 0 ' + '2 18.828V21a' + '1 1 0 0 0 1 ' + '1h3a1 1 0 0 ' + '0 1-1v-1a1 1' + ' 0 0 1 1-1h1' + 'a1 1 0 0 0 1' + '-1v-1a1 1 0 ' + '0 1 1-1h.172' + 'a2 2 0 0 0 1' + '.414-.586l.8' + '14-.814a6.5 ' + '6.5 0 1 0-4-' + '4z', 'key': '1s6t7t'
}], ['circle', {
  'cx': '16.5', 'cy': '7.5', 'r': '.5', 'fill': 'currentColor', 'key': 'w0ekpg'
}]]), n = _0x1dcf5a('ShieldAlert', [['path', {
  'd': 'M20 13c0 5-3' + '.5 7.5-7.66 ' + '8.95a1 1 0 0' + ' 1-.67-.01C7' + '.5 20.5 4 18' + ' 4 13V6a1 1 ' + '0 0 1 1-1c2 ' + '0 4.5-1.2 6.' + '24-2.72a1.17' + ' 1.17 0 0 1 ' + '1.52 0C14.51' + ' 3.81 17 5 1' + '9 5a1 1 0 0 ' + '1 1 1z', 'key': 'oel41y'
}], ['path', {
  'd': 'M12 8v4', 'key': '1got3b'
}], ['path', {
  'd': 'M12 16h.01', 'key': '1drbdi'
}]]), r = 'achroma-ref', i = 30;
function a(_0x389219 = location.search) {
  try {
    let _0x33c5f0 = new URLSearchParams(_0x389219).get('ref');
    _0x33c5f0 && /^[a-z0-9]{4,12}$/i.test(_0x33c5f0) && localStorage.setItem(r, JSON.stringify({
      'code': _0x33c5f0.toLowerCase(), 'at': Date.now()
    }));
  } catch {}
}
function o() {
  try {
    let _0x34c27e = JSON.parse(localStorage.getItem(r) || 'null');
    if (_0x34c27e && Date.now() - _0x34c27e.at < i * 86400000) return _0x34c27e.code;
  } catch {}return null;
}
export {
  t as i, a as n, n as r, o as t
};

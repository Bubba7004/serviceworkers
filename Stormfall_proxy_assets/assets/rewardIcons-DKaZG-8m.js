var e = 'M8.5 14.5A2.' + '5 2.5 0 0 0 ' + '11 12c0-1.38' + '-.5-2-1-3-1.' + '072-2.143-.2' + '24-4.054 2-6' + ' .5 2.5 2 4.' + '9 4 6.5 2 1.' + '6 3 3.5 3 5.' + '5a7 7 0 1 1-' + '14 0c0-1.153' + '.433-2.294 1' + '-3a2.5 2.5 0' + ' 0 0 2.5 2.5' + 'z', t = [['0%', '#ef4444'], ['50%', '#f97316'], ['100%', '#fbbf24']], n = [['0%', '#e0f2fe'], ['50%', '#7dd3fc'], ['100%', '#3b82f6']], r = 'achroma-rewa' + 'rd-defs', i = 'achroma-flam' + 'e-gradient', a = 'achroma-ice-' + 'gradient';
function o(_0x48e7b6 = document) {
  var _0x4b483e = {
    'NLXYY': function(_0xae89a2, _0x1919cc, _0x1876fe) {
      return _0xae89a2(_0x1919cc, _0x1876fe);
    }
  };
  if (_0x48e7b6['getElementBy' + 'Id'](r)) return;
  let _0x5ce6f2 = _0x48e7b6['createElemen' + 'tNS']('http://www.w' + '3.org/2000/s' + 'vg', 'svg');
  _0x5ce6f2.id = r, _0x5ce6f2.setAttribute('width', '0'), _0x5ce6f2.setAttribute('height', '0'), _0x5ce6f2.setAttribute('aria-hidden', 'true'), _0x5ce6f2.style.position = 'absolute';
  let _0x468f53 = (_0x534bfe, _0xe579b8) => '<linearGradi' + 'ent id="' + _0x534bfe + ('" x1="0" y1=' + '"0" x2="0.35' + '" y2="1">') + _0xe579b8.map(([_0x5be414, _0x2b96ba]) => '<stop offset' + '="' + _0x5be414 + ('" stop-color' + '="') + _0x2b96ba + '"/>').join('') + ('</linearGrad' + 'ient>');
  _0x5ce6f2.innerHTML = '<defs>' + _0x4b483e.NLXYY(_0x468f53, i, t) + _0x468f53(a, n) + '</defs>', _0x48e7b6.body.appendChild(_0x5ce6f2);
}
function s(_0x3a37d7 = '', _0x136170 = !1) {
  return o(), '<svg class="' + _0x3a37d7 + ('" viewBox="0' + ' 0 24 24" ar' + 'ia-hidden="t' + 'rue"><path d' + '="') + e + ('" fill="url(' + '#') + (_0x136170 ? a: i) + ')"/></svg>';
}
var c = 'M12 6.8C12.6' + '7 10.93 12.6' + '7 10.93 16.8' + ' 11.6C12.67 ' + '12.27 12.67 ' + '12.27 12 16.' + '4C11.33 12.2' + '7 11.33 12.2' + '7 7.2 11.6C1' + '1.33 10.93 1' + '1.33 10.93 1' + '2 6.8Z';
function l(_0x4d3b53) {
  return '<defs><linea' + 'rGradient id' + '="' + _0x4d3b53 + ('-rim" x1="0"' + ' y1="0" x2="' + '0" y2="1"><s' + 'top offset="' + '0" stop-colo' + 'r="#ffffff"/' + '><stop offse' + 't="1" stop-c' + 'olor="#b8b8b' + '8"/></linear' + 'Gradient><li' + 'nearGradient' + ' id="') + _0x4d3b53 + ('-face" x1="0' + '" y1="0" x2=' + '"0" y2="1"><' + 'stop offset=' + '"0" stop-col' + 'or="#bdbdbd"' + '/><stop offs' + 'et="1" stop-' + 'color="#ecec' + 'ec"/></linea' + 'rGradient></' + 'defs><circle' + ' cx="12" cy=' + '"12.9" r="10' + '" fill="#616' + '161"/><circl' + 'e cx="12" cy' + '="11.6" r="1' + '0" fill="url' + '(#') + _0x4d3b53 + ('-rim)"/><cir' + 'cle cx="12" ' + 'cy="11.6" r=' + '"7.4" fill="' + 'url(#') + _0x4d3b53 + ('-face)"/><pa' + 'th d="') + c + ('" fill="#fff' + 'fff"/>');
}
var u = 0;
function d(_0xadca77 = '') {
  return '<svg class="' + _0xadca77 + ('" viewBox="0' + ' 0 24 24" ar' + 'ia-hidden="t' + 'rue">') + l('achroma-coin' + '-' + ++u) + '</svg>';
}
export {
  l as a, d as i, t as n, s as o, n as r, e as t
};

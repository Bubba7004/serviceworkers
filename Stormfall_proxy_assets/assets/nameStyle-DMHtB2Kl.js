var e = new Set(['Compagnon', 'Ribes', 'Sinistre']);
function t(_0x1b3472) {
  if (e.has(_0x1b3472)) return;
  e.add(_0x1b3472);
  let _0x47ef88 = document['createElemen' + 't']('link');
  _0x47ef88.rel = 'stylesheet', _0x47ef88.href = 'https://font' + 's.googleapis' + '.com/css2?fa' + 'mily=' + encodeURIComponent(_0x1b3472) + ('&display=swa' + 'p'), document.head.appendChild(_0x47ef88);
}
var n = {
  'shine': ['name-shine'], 'glow': ['name-glow'], 'radiant': ['name-shine', 'name-glow']
}, r = '#c9c9c9';
function i(_0x37e6dc, _0x37624f, _0x5ac4eb, _0x2c8669) {
  _0x37e6dc.classList.remove('name-shine', 'name-glow'), _0x37e6dc.style.fontFamily = '', _0x37e6dc.style['fontSynthesi' + 's'] = '', _0x37e6dc.style['removeProper' + 'ty']('--name-fill'), _0x37e6dc.style['removeProper' + 'ty']('--name-tint'), _0x37624f?.['font'] && (t(_0x37624f.font), _0x37e6dc.style.fontFamily = '"' + _0x37624f.font + ('", "Inter", ' + 'sans-serif'), _0x37e6dc.style['fontSynthesi' + 's'] = 'none');
  let _0x528777 = n[_0x37624f?.['effect']];
  _0x528777 && (_0x37e6dc.classList.add(..._0x528777), _0x37e6dc.style.setProperty('--name-fill', _0x5ac4eb), _0x37e6dc.style.setProperty('--name-tint', _0x2c8669 || '#ffffff'));
}
function a(_0x2e7e03, _0x180ef4) {
  if (_0x2e7e03) return 'linear-gradi' + 'ent(90deg, ' + _0x2e7e03.join(', ') + ')';
  let _0x4e5df0 = _0x180ef4 || r;
  return 'linear-gradi' + 'ent(' + _0x4e5df0 + ', ' + _0x4e5df0 + ')';
}
export {
  a as n, i as t
};

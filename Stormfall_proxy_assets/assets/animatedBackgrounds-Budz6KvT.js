var e = 'achroma-anim' + 'ated-bg', t = [{
  'id': 'none', 'name': 'None (theme ' + 'video)', 'swatch': 'repeating-li' + 'near-gradien' + 't(45deg, #2a' + '2a2a 0 3px, ' + '#111 3px 6px' + ')'
}, {
  'id': 'aurora', 'name': 'Aurora', 'swatch': 'linear-gradi' + 'ent(135deg, ' + '#3b1d8f, #7c' + '3aed, #2563e' + 'b)'
}, {
  'id': 'plasma', 'name': 'Plasma', 'swatch': 'radial-gradi' + 'ent(circle a' + 't 35% 35%, #' + 'c4b5fd, #6d2' + '8d9 60%, #1e' + '1b4b)'
}, {
  'id': 'silk', 'name': 'Silk', 'swatch': 'linear-gradi' + 'ent(160deg, ' + '#6b5b95, #2e' + '2640 55%, #9' + 'd8fc4)'
}, {
  'id': 'threads', 'name': 'Threads', 'swatch': 'repeating-li' + 'near-gradien' + 't(115deg, #0' + 'b0b12 0 4px,' + ' #8b7cf6 4px' + ' 5px)'
}, {
  'id': 'galaxy', 'name': 'Galaxy', 'swatch': 'radial-gradi' + 'ent(circle a' + 't 60% 40%, #' + 'ffffff 0 1px' + ', #312e81 2p' + 'x, #050510 7' + '0%)'
}, {
  'id': 'beams', 'name': 'Beams', 'swatch': 'repeating-li' + 'near-gradien' + 't(120deg, #0' + 'a0a14 0 5px,' + ' #a78bfa 5px' + ' 7px)'
}, {
  'id': 'prism', 'name': 'Prism', 'swatch': 'conic-gradie' + 'nt(from 90de' + 'g, #7c3aed, ' + '#2563eb, #c0' + '84fc, #7c3ae' + 'd)'
}, {
  'id': 'particles', 'name': 'Particles', 'swatch': 'radial-gradi' + 'ent(circle a' + 't 30% 30%, #' + 'fff 0 1px, t' + 'ransparent 2' + 'px), radial-' + 'gradient(cir' + 'cle at 70% 6' + '0%, #c4b5fd ' + '0 1px, trans' + 'parent 2px),' + ' #0b0b14'
}, {
  'id': 'ghostfibers', 'name': 'Ghost Fibers', 'swatch': 'conic-gradie' + 'nt(from 200d' + 'eg, #1e1b4b,' + ' #8b5cf6, #1' + 'e1b4b, #6366' + 'f1, #1e1b4b)'
}, {
  'id': 'fluxlines', 'name': 'Flux Lines', 'swatch': 'repeating-ra' + 'dial-gradien' + 't(circle at ' + '50% 120%, #0' + 'b0b14 0 4px,' + ' #818cf8 4px' + ' 5px)'
}, {
  'id': 'lightpillar', 'name': 'Light Pillar', 'swatch': 'linear-gradi' + 'ent(180deg, ' + '#5227ff, #ff' + '9ffc)'
}];
function n() {
  let _0x2c5d66 = 'none';
  try {
    _0x2c5d66 = localStorage.getItem('achroma-anim' + 'ated-bg') || 'none';
  } catch {}return t.find(_0x4942d5 => _0x4942d5.id === _0x2c5d66) || t[0];
}
function r(_0x3968fa) {
  try {
    _0x3968fa === 'none' ? localStorage.removeItem(e): localStorage.setItem(e, _0x3968fa);
  } catch {}
}
export {
  r as i, e as n, n as r, t
};

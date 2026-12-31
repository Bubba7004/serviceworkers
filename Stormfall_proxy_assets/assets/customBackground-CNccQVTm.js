import {
  i as _0x18585a
}
from './jsx-runtime-BVee80cW.js';
import {
  f as _0x5f2016
}
from './domVeil-DfkTcLjJ.js';
var n = _0x18585a(), r = Number(navigator['hardwareConc' + 'urrency']) || 8, i = Number(navigator.deviceMemory) || 8, a = r <= 4 || i <= 4, o;
function s() {
  if (o !== void 0) return o;
  try {
    let _0x24c68d = document['createElemen' + 't']('canvas'), _0x537ade = _0x24c68d.getContext('webgl2') || _0x24c68d.getContext('webgl');
    if (!_0x537ade) return o = !0, o;
    let _0x1ab0ea = '';
    try {
      let _0x50e9ac = _0x537ade.getExtension('WEBGL_debug_' + 'renderer_inf' + 'o');
      _0x1ab0ea = String(_0x50e9ac && _0x537ade.getParameter(_0x50e9ac['UNMASKED_REN' + 'DERER_WEBGL']) || _0x537ade.getParameter(_0x537ade.RENDERER) || '');
    } catch {}o = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(_0x1ab0ea);
    let _0x59b247 = _0x537ade.getExtension('WEBGL_lose_c' + 'ontext');
    _0x59b247 && _0x59b247.loseContext();
  } catch {
    o = !0;
  }
  return o;
}
var c = 'achroma-anim' + 'ated-bg', l = [{
  'id': 'none', 'name': 'None (theme ' + 'video)', 'swatch': 'repeating-li' + 'near-gradien' + 't(45deg, #2a' + '2a2a 0 3px, ' + '#111 3px 6px' + ')'
}, {
  'id': 'custom', 'name': 'Custom', 'swatch': '#1a1a1a'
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
function u() {
  let _0x17aed1 = 'none';
  try {
    _0x17aed1 = localStorage.getItem('achroma-anim' + 'ated-bg') || 'none';
  } catch {}return l.find(_0x1f5aa6 => _0x1f5aa6.id === _0x17aed1) || l[0];
}
function d(_0x30456e) {
  try {
    _0x30456e === 'none' ? localStorage.removeItem(c): localStorage.setItem(c, _0x30456e);
  } catch {}
}
var f = 'custom', p = 'image/png,im' + 'age/jpeg,ima' + 'ge/webp,imag' + 'e/gif,image/' + 'avif', m = a ? 1600: 2560, h = 41943040;
function g(_0x36013a, _0x3c69d0) {
  return new Promise((_0xbd20b2, _0x29a217) => {
    let _0x556291 = indexedDB.open(_0x5f2016, 1);
    _0x556291['onupgradenee' + 'ded'] = () => _0x556291.result['createObject' + 'Store']('p1'), _0x556291.onerror = () => _0x29a217(_0x556291.error), _0x556291.onsuccess = () => {
      const _0x51045b = {
        'cYPQr': function(_0x1f41f4, _0x1aca65) {
          return _0x1f41f4(_0x1aca65);
        }
      };
      let _0x484e85 = _0x556291.result, _0x3a2235 = _0x484e85.transaction('p1', _0x36013a), _0x30a48e = _0x3c69d0(_0x3a2235.objectStore('p1'));
      _0x3a2235.oncomplete = () => {
        _0x484e85.close(), _0x51045b.cYPQr(_0xbd20b2, _0x30a48e.result);
      }, _0x3a2235.onerror = _0x3a2235.onabort = () => {
        _0x484e85.close(), _0x29a217(_0x3a2235.error);
      };
    };
  });
}
var _ = new Set();
function v() {
  const _0x4a70da = {
    'XrZNL': function(_0x629ed4, _0x3d85e1) {
      return _0x629ed4(_0x3d85e1);
    }
  };
  try {
    localStorage.setItem('p3', _0x4a70da.XrZNL(String, Date.now()));
  } catch {}_.forEach(_0x164245 => _0x164245());
}
function y(_0x4a0c9c) {
  const _0x13b686 = {
    'LXsYo': function(_0x11aa50, _0x549a14) {
      return _0x11aa50 + _0x549a14;
    }, 'IOTZM': function(_0x25ebe6, _0x1e85c6) {
      return _0x25ebe6 / _0x1e85c6;
    }
  };
  let _0x429f38 = document['createElemen' + 't']('canvas');
  _0x429f38.width = _0x429f38.height = 16;
  let _0x35b953 = _0x429f38.getContext('2d', {
    'willReadFrequently': !0
  });
  _0x35b953.drawImage(_0x4a0c9c, 0, 0, 16, 16);
  let _0x12fe3b = _0x35b953.getImageData(0, 0, 16, 16).data, _0x4882f1 = 0;
  for (let _0xd21a76 = 0; _0xd21a76 < _0x12fe3b.length; _0xd21a76 += 4) _0x4882f1 += _0x13b686.LXsYo(0.2126 * _0x12fe3b[_0xd21a76], 0.7152 * _0x12fe3b[_0xd21a76 + 1]) + 0.0722 * _0x12fe3b[_0xd21a76 + 2];
  return Math.round((0.2 + 0.4 * (_0x13b686.IOTZM(_0x4882f1, 256) / 255)) * 100) / 100;
}
async function b(_0x13b6bd) {
  const _0x185f9e = {
    'rhMKD': function(_0x35e60c, _0x1a0f12) {
      return _0x35e60c / _0x1a0f12;
    }, 'fpxXz': function(_0x312bd1, _0x8cdd67, _0x211348) {
      return _0x312bd1(_0x8cdd67, _0x211348);
    }
  };
  if (_0x13b6bd.size > h) return 'That picture' + ' is too larg' + 'e. The limit' + ' is 40 MB.';
  let _0x47daee = URL['createObject' + 'URL'](_0x13b6bd), _0xfa3509, _0x539e54;
  try {
    let _0x4bf2a8 = new Image();
    _0x4bf2a8.src = _0x47daee, await _0x4bf2a8.decode();
    let _0x2619db = Math.min(1, _0x185f9e.rhMKD(m, Math.max(_0x4bf2a8.naturalWidth, _0x4bf2a8['naturalHeigh' + 't']))), _0x1c9616 = document['createElemen' + 't']('canvas');
    _0x1c9616.width = Math.max(1, Math.round(_0x4bf2a8.naturalWidth * _0x2619db)), _0x1c9616.height = Math.max(1, Math.round(_0x4bf2a8['naturalHeigh' + 't'] * _0x2619db));
    let _0x3fc091 = _0x1c9616.getContext('2d');
    if (_0x3fc091.fillStyle = '#000', _0x3fc091.fillRect(0, 0, _0x1c9616.width, _0x1c9616.height), _0x3fc091['imageSmoothi' + 'ngQuality'] = 'high', _0x3fc091.drawImage(_0x4bf2a8, 0, 0, _0x1c9616.width, _0x1c9616.height), _0x539e54 = y(_0x1c9616), _0xfa3509 = await new Promise(_0x101c66 => _0x1c9616.toBlob(_0x101c66, 'image/jpeg', 0.88)), !_0xfa3509) throw Error('no picture');
  } catch {
    return 'That file co' + 'uldn’t be op' + 'ened. Use a ' + 'PNG, JPEG, W' + 'ebP or GIF p' + 'icture.';
  } finally {
    URL['revokeObject' + 'URL'](_0x47daee);
  }
  try {
    await _0x185f9e.fpxXz(g, 'readwrite', _0x49bea2 => _0x49bea2.put({
      'blob': _0xfa3509, 'dim': _0x539e54
    }, 'p2'));
  } catch {
    return 'Your browser' + ' didn’t have' + ' room to sav' + 'e that pictu' + 're.';
  }
  return v(), '';
}
async function x() {
  try {
    await g('readwrite', _0x39c393 => _0x39c393['delete']('p2'));
  } catch {}v();
}
function S(_0x1d10ad = !0) {
  let[_0x1869d7, _0x432ef1] = (0, n.useState)(void 0);
  return (0, n.useEffect)(() => {
    const _0x196d64 = {
      'jLZHq': function(_0x2c1fd0, _0x2ee997, _0x2060d2) {
        return _0x2c1fd0(_0x2ee997, _0x2060d2);
      }, 'oMldy': function(_0x41c65c, _0x55ce23) {
        return _0x41c65c === _0x55ce23;
      }
    };
    if (!_0x1d10ad) {
      _0x432ef1(void 0);
      return;
    }
    let _0x1409c2 = !0, _0x57ca1b = 0, _0x4397b3 = '', _0x502196 = async() => {
      let _0x4517dd = ++_0x57ca1b, _0xdc001a = await g('readonly', _0x4e731d => _0x4e731d.get('p2'))['catch'](() => null);
      if (!_0x1409c2 || _0x4517dd !== _0x57ca1b) return;
      let _0x2332b7 = _0x4397b3;
      _0x4397b3 = _0xdc001a?.['blob'] ? URL['createObject' + 'URL'](_0xdc001a.blob): '', _0x432ef1(_0x4397b3 ? {
        'url': _0x4397b3, 'dim': _0xdc001a.dim
      }
      : null), _0x2332b7 && _0x196d64.jLZHq(setTimeout, () => URL['revokeObject' + 'URL'](_0x2332b7), 1000);
    }, _0x51f1a0 = _0x21eda3 => {
      (_0x196d64.oMldy(_0x21eda3.key, 'p3') || _0x21eda3.key === null) && _0x502196();
    };
    return _0x502196(), _.add(_0x502196), window['addEventList' + 'ener']('storage', _0x51f1a0), () => {
      _0x1409c2 = !1, _['delete'](_0x502196), window['removeEventL' + 'istener']('storage', _0x51f1a0), _0x4397b3 && URL['revokeObject' + 'URL'](_0x4397b3);
    };
  }, [_0x1d10ad]), _0x1869d7;
}
var C = _0x25bcbc => 'linear-gradi' + 'ent(rgba( ' + '0, 0, ' + _0x25bcbc.dim + ('), rgba(0, 0' + ', 0, ') + _0x25bcbc.dim + (')), center /' + ' cover no-re' + 'peat url(') + _0x25bcbc.url + ')';
function w(_0x1c4f8) {
  let _0x4549d3 = document['createElemen' + 't']('input');
  _0x4549d3.type = 'file', _0x4549d3.accept = p, _0x4549d3.onchange = async() => {
    _0x4549d3.files[0] && _0x1c4f8(await b(_0x4549d3.files[0]));
  }, _0x4549d3.click();
}
export {
  S as a, u as c, s as d, x as i, d as l, w as n, l as o, C as r, c as s, f as t, a as u
};

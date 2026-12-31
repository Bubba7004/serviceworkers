import {
  i as _0x37d73a, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x5c6129
}
from './shell-DFEDs_Hm.js';
var r = _0x37d73a(), i = t(), a = 1.4, o = 64, s = [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114], c = [0.701, -0.587, -0.114, -0.299, 0.413, -0.114, -0.3, -0.588, 0.886], l = [0.168, -0.331, 0.5, 0.328, 0.035, -0.5, -0.497, 0.296, 0.201], u = '#version 300' + ' es\nvoid mai' + 'n() {\n  vec2' + ' p = vec2(fl' + 'oat((gl_Vert' + 'exID << 1) &' + ' 2), float(g' + 'l_VertexID &' + ' 2));\n  gl_P' + 'osition = ve' + 'c4(p * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', d = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uResolut' + 'ion;\nuniform' + ' mat3 uRay;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form vec2 uO' + 'ffset;\nunifo' + 'rm float uCo' + 'lorFreq;\nuni' + 'form float u' + 'CenterShift;' + '\nuniform flo' + 'at uInvBaseH' + 'alf;\nuniform' + ' float uInvH' + 'eight;\nunifo' + 'rm float uMi' + 'nAxis;\nunifo' + 'rm float uPx' + 'Scale;\nunifo' + 'rm sampler2D' + ' uPalette;\nu' + 'niform int u' + 'UsePalette;\n' + 'uniform floa' + 't uTime;\nuni' + 'form float u' + 'Noise;\nunifo' + 'rm float uSa' + 'turation;\nun' + 'iform mat3 u' + 'Hue;\nuniform' + ' int uUseHue' + ';\nuniform fl' + 'oat uLight;\n' + 'uniform floa' + 't uNeutral;\n' + 'out vec4 out' + 'Color;\n\ncons' + 't vec4 PHASE' + '_COS = vec4(' + '1.0, 0.54030' + '23058681398,' + ' -0.41614683' + '65471424, -0' + '.98999249660' + '04454);\ncons' + 't vec4 PHASE' + '_SIN = vec4(' + '0.0, 0.84147' + '09848078965,' + ' 0.909297426' + '8256817, 0.1' + '411200080598' + '672);\n\nfloat' + ' rand(vec2 c' + 'o) {\n  retur' + 'n fract(sin(' + 'dot(co, vec2' + '(12.9898, 78' + '.233))) * 43' + '758.5453123)' + ';\n}\n\nfloat p' + 'yramid(vec3 ' + 'p) {\n  vec3 ' + 'q = vec3(abs' + '(p.x) * uInv' + 'BaseHalf, ab' + 's(p.y) * uIn' + 'vHeight, abs' + '(p.z) * uInv' + 'BaseHalf);\n ' + ' return max(' + '(q.x + q.y +' + ' q.z - 1.0) ' + '* uMinAxis *' + ' 0.577350269' + '1896258, -p.' + 'y);\n}\n\nvec3 ' + 'grad' + ('e(vec3 col, ' + 'vec2 seed) {' + '\n  col += (r' + 'and(seed) - ' + '0.5) * uNois' + 'e;\n  col = c' + 'lamp(col, 0.' + '0, 1.0);\n  f' + 'loat L = dot' + '(col, vec3(0' + '.2126, 0.715' + '2, 0.0722));' + '\n  col = cla' + 'mp(mix(vec3(' + 'L), col, uSa' + 'turation), 0' + '.0, 1.0);\n  ' + 'if (uUseHue ' + '== 1) col = ' + 'clamp(uHue *' + ' col, 0.0, 1' + '.0);\n  retur' + 'n col;\n}\n\nvo' + 'id main() {\n' + '  vec2 f = (' + 'gl_FragCoord' + '.xy - 0.5 * ' + 'uResolution ' + '- uOffset) *' + ' uPxScale;\n ' + ' vec3 origin' + ' = uRay * ve' + 'c3(f, 0.0);\n' + '  vec3 axis ' + '= uRay[2];\n ' + ' float z = 5' + '.0;\n  vec4 o' + ' = vec4(0.0)' + ';\n  for (int' + ' i = 0; i < ' + '100; i++) {\n' + '    vec3 p =' + ' origin + ax' + 'is * z;\n    ' + 'float d = 0.' + '1 + 0.2 * ab' + 's(pyramid(p ' + '+ vec3(0.0, ' + 'uCenterShift' + ', 0.0)));\n  ' + '  z -= d;\n  ' + '  float phas' + 'e = (p.y + z' + ') * uColorFr' + 'eq;\n    vec4' + ' band = sin(' + 'phase) * PHA' + 'SE_COS + cos' + '(phase) * PH' + 'ASE_SIN + 1.' + '0;\n    if (u' + 'UsePalette =' + '= 1) band.rg' + 'b = texture(' + 'uPalette, ve' + 'c2(phase * 0' + '.15915494309' + '189535, 0.5)' + ').rgb * 2.0;' + '\n    o += ba' + 'nd / d;\n  }\n' + '  vec4 raw =' + ' o * o * uGl' + 'ow / 1e5;\n  ' + 'vec4 e = exp' + '(2.0 * raw);' + '\n  vec4 mapp' + 'ed = (e - 1.' + '0) / (e + 1.' + '0);\n  vec2 s' + 'eed = gl_Fra' + 'gCoord.xy + ' + 'vec2(uTime);' + '\n  i') + ('f (uLight > ' + '0.5) {\n    f' + 'loat peak = ' + 'max(raw.r, m' + 'ax(raw.g, ra' + 'w.b));\n    v' + 'ec3 hue = gr' + 'ade(raw.rgb ' + '/ max(peak, ' + '1e-6), seed)' + ';\n    vec3 i' + 'nk = pow(hue' + ', vec3(1.5))' + ' * mix(0.86,' + ' 0.32, uNeut' + 'ral);\n    fl' + 'oat strength' + ' = max(mappe' + 'd.r, max(map' + 'ped.g, mappe' + 'd.b)) * mapp' + 'ed.a;\n    fl' + 'oat cover = ' + 'clamp(streng' + 'th * 0.95 + ' + '(rand(seed.y' + 'x) - 0.5) * ' + 'uNoise * 0.5' + ', 0.0, 1.0);' + '\n    outColo' + 'r = vec4(ink' + ' * cover, co' + 'ver);\n  } el' + 'se {\n    out' + 'Color = vec4' + '(grade(mappe' + 'd.rgb, seed)' + ' * mapped.a,' + ' mapped.a);\n' + '  }\n}'), f = (_0x529d44, _0x2cf5eb, _0x32696f) => Math.min(_0x32696f, Math.max(_0x2cf5eb, _0x529d44)), p = (_0x1a2ad5, _0xdbb951, _0x4cb56e) => {
  let _0x3f4721 = _0x1a2ad5.createShader(_0xdbb951);
  return _0x3f4721 ? (_0x1a2ad5.shaderSource(_0x3f4721, _0x4cb56e), _0x1a2ad5['compileShade' + 'r'](_0x3f4721), _0x1a2ad5['getShaderPar' + 'ameter'](_0x3f4721, _0x1a2ad5['COMPILE_STAT' + 'US']) ? _0x3f4721: (_0x1a2ad5.deleteShader(_0x3f4721), null)): null;
}, m = _0x330fe1 => {
  let _0x4a32a3 = p(_0x330fe1, _0x330fe1['VERTEX_SHADE' + 'R'], u), _0x3b3ec2 = p(_0x330fe1, _0x330fe1['FRAGMENT_SHA' + 'DER'], d), _0x5db07d = _0x330fe1['createProgra' + 'm']();
  if (!_0x4a32a3 || !_0x3b3ec2 || !_0x5db07d) return null;
  if (_0x330fe1.attachShader(_0x5db07d, _0x4a32a3), _0x330fe1.attachShader(_0x5db07d, _0x3b3ec2), _0x330fe1.linkProgram(_0x5db07d), _0x330fe1.deleteShader(_0x4a32a3), _0x330fe1.deleteShader(_0x3b3ec2), !_0x330fe1['getProgramPa' + 'rameter'](_0x5db07d, _0x330fe1.LINK_STATUS)) return _0x330fe1['deleteProgra' + 'm'](_0x5db07d), null;
  let _0x2701da = {}, _0x265fc5 = _0x330fe1['getProgramPa' + 'rameter'](_0x5db07d, _0x330fe1['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x37e63a = 0; _0x37e63a < _0x265fc5; _0x37e63a++) {
    let _0x5b79d2 = _0x330fe1['getActiveUni' + 'form'](_0x5db07d, _0x37e63a);
    _0x5b79d2 && (_0x2701da[_0x5b79d2.name] = _0x330fe1['getUniformLo' + 'cation'](_0x5db07d, _0x5b79d2.name));
  }
  return {
    'program': _0x5db07d, 'uniforms': _0x2701da
  };
}, h = (_0x493f90, _0x572bf5, _0x70efa7) => {
  const _0x3326b5 = {
    'TeMYz': function(_0x26a2c7, _0x17295a) {
      return _0x26a2c7 * _0x17295a;
    }, 'nPihK': function(_0x47dad4, _0x33752b) {
      return _0x47dad4 + _0x33752b;
    }, 'hqFTF': function(_0xdf9ea5, _0x33d6d3) {
      return _0xdf9ea5 * _0x33d6d3;
    }
  };
  let _0x452e04 = Math.cos(_0x493f90), _0x1f0b83 = Math.sin(_0x493f90), _0x311d77 = Math.cos(_0x572bf5), _0x59d39d = Math.sin(_0x572bf5), _0x448e3a = Math.cos(_0x70efa7), _0x5e2baf = Math.sin(_0x70efa7);
  return[_0x452e04 * _0x448e3a + _0x3326b5.TeMYz(_0x1f0b83, _0x59d39d) * _0x5e2baf, _0x311d77 * _0x5e2baf, _0x3326b5.nPihK(-_0x1f0b83 * _0x448e3a, _0x452e04 * _0x59d39d * _0x5e2baf), _0x3326b5.nPihK(-_0x452e04 * _0x5e2baf, _0x1f0b83 * _0x59d39d * _0x448e3a), _0x3326b5.hqFTF(_0x311d77, _0x448e3a), _0x1f0b83 * _0x5e2baf + _0x3326b5.TeMYz(_0x452e04 * _0x59d39d, _0x448e3a), _0x1f0b83 * _0x311d77, -_0x59d39d, _0x452e04 * _0x311d77];
}, g = (_0x25afa5, _0x21e2f6) => {
  const _0x5bd684 = {
    'xgoFJ': function(_0x5b7988, _0x3416eb) {
      return _0x5b7988 < _0x3416eb;
    }, 'CuGCJ': function(_0x49eff6, _0x5c6811) {
      return _0x49eff6 * _0x5c6811;
    }, 'YFOoZ': function(_0x4e3ffb, _0x4eda77) {
      return _0x4e3ffb + _0x4eda77;
    }
  };
  let _0x10e5e7 = Array(9);
  for (let _0x3d4a29 = 0; _0x3d4a29 < 3; _0x3d4a29++) for (let _0x4bb47d = 0; _0x5bd684.xgoFJ(_0x4bb47d, 3); _0x4bb47d++) _0x10e5e7[_0x3d4a29 * 3 + _0x4bb47d] = _0x5bd684.CuGCJ(_0x25afa5[_0x4bb47d], _0x21e2f6[_0x5bd684.CuGCJ(_0x3d4a29, 3)]) + _0x25afa5[3 + _0x4bb47d] * _0x21e2f6[_0x3d4a29 * 3 + 1] + _0x25afa5[6 + _0x4bb47d] * _0x21e2f6[_0x5bd684.YFOoZ(_0x3d4a29 * 3, 2)];
  return _0x10e5e7;
}, _ = ({
  height: _0x49d136 = 3.5, baseWidth: _0x5a30b0 = 5.5, animationType: _0x336222 = 'rotate', glow: _0x2206a3 = 1, offset: _0x25c84a, noise: _0x3c393f = 0, scale: _0x485cc2 = 3.6, hueShift: _0x6829e1 = 0, colorFrequency: _0x1d5a3a = 1, colors: _0x5284d7, saturation: _0x4a0bec = 1.5, timeScale: _0x1e56fd = 0.5, interactive: _0x163e3c = !0, hoverStrength: _0x5d89af = 2, inertia: _0x5bf88f = 0.05, intro: _0x556ca4 = !0, resolution: _0x3d0e5c = 0.5, lightMode: _0x2c02b3 = !1, dpr: _0x2916e7, className: _0x5922c6 = '', style: _0x3d0a39, ..._0x461bbb
}) => {
  const _0x345ac6 = {
    'VKMuF': function(_0x197366, _0x15cfd5) {
      return _0x197366 + _0x15cfd5;
    }, 'qmyON': function(_0x2e338f, _0x53130b) {
      return _0x2e338f !== _0x53130b;
    }, 'TvYQU': function(_0x35cb46, _0x542867, _0x3be9ff, _0x48e6a1) {
      return _0x35cb46(_0x542867, _0x3be9ff, _0x48e6a1);
    }, 'vTgOR': function(_0x2a4ed5, _0x2f0ee5) {
      return _0x2a4ed5 / _0x2f0ee5;
    }, 'KoOoR': function(_0x2fa4fb, _0x3f6577) {
      return _0x2fa4fb * _0x3f6577;
    }, 'ibczu': function(_0x2473ed) {
      return _0x2473ed();
    }, 'AyEqk': function(_0x2fc7c8, _0x22c0fb) {
      return _0x2fc7c8 && _0x22c0fb;
    }, 'NCMsa': function(_0x14d29d, _0x3628f0) {
      return _0x14d29d > _0x3628f0;
    }, 'EMleS': function(_0x7fa30a, _0x158e57) {
      return _0x7fa30a <= _0x158e57;
    }, 'WFrEf': function(_0x4f13fa, _0x376198) {
      return _0x4f13fa || _0x376198;
    }, 'BuDqN': function(_0x4ac4db, _0x4e0e5a) {
      return _0x4ac4db || _0x4e0e5a;
    }
  };
  let _0x1bbf46 = (0, r.useRef)(null), _0x1db766 = (0, r.useRef)(null), _0x5a5688 = (0, r.useRef)(null), _0x5e0047 = Array.isArray(_0x5284d7) ? _0x5284d7.filter(Boolean).slice(0, 8): [], _0x37312b = {
    'height': Math.max(0.1, _0x49d136), 'baseWidth': Math.max(0.1, _0x5a30b0), 'animationType': _0x336222 === 'rotate3d' ? '3drotate': _0x336222, 'glow': Math.max(0, _0x2206a3), 'offsetX': _0x25c84a?.['x'] ?? 0, 'offsetY': _0x25c84a?.['y'] ?? 0, 'noise': Math.max(0, _0x3c393f), 'scale': Math.max(0.1, _0x485cc2), 'hueShift': _0x345ac6.BuDqN(_0x6829e1, 0) * Math.PI / 180, 'colorFrequency': Math.max(0, _0x1d5a3a), 'colors': _0x5e0047, 'saturation': Math.max(0, _0x4a0bec), 'timeScale': Math.max(0, _0x1e56fd), 'interactive': _0x163e3c, 'hoverStrength': Math.max(0, _0x5d89af), 'inertia': _0x345ac6.TvYQU(f, _0x5bf88f, 0.001, 1), 'intro': _0x556ca4, 'resolution': f(_0x3d0e5c, 0.25, 1), 'lightMode': _0x2c02b3, 'dpr': _0x2916e7
  }, _0x157773 = (0, r.useRef)(_0x37312b);
  return _0x157773.current = _0x37312b, (0, r.useEffect)(() => {
    const _0x347abe = {
      'tZgvq': function(_0x1c3926, _0x49fad3) {
        return _0x1c3926 * _0x49fad3;
      }, 'RtHGq': function(_0x7c4012, _0x4d003e) {
        return _0x345ac6.VKMuF(_0x7c4012, _0x4d003e);
      }, 'aQVJS': function(_0x4cb744, _0x8615de) {
        return _0x4cb744 * _0x8615de;
      }, 'ahuVU': function(_0x3909b5, _0x9b4a78) {
        return _0x3909b5 * _0x9b4a78;
      }, 'FZmtC': function(_0x2a3ae1, _0x3b625c) {
        return _0x2a3ae1 > _0x3b625c;
      }, 'wShCk': function(_0x4618c6, _0x53ad3d) {
        return _0x4618c6 / _0x53ad3d;
      }, 'IKHBA': function(_0xd2020d, _0x3fb1a2) {
        return _0x345ac6.EMleS(_0xd2020d, _0x3fb1a2);
      }, 'nVAOR': function(_0x41d06a) {
        return _0x41d06a();
      }
    };
    let _0x255fc5 = _0x1bbf46.current, _0x1cec8a = _0x1db766.current, _0x962db3 = _0x1cec8a?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0x345ac6.WFrEf(!_0x255fc5, !_0x1cec8a) || !_0x962db3) return;
    let _0x76655d = m(_0x962db3);
    if (!_0x76655d) return;
    let _0x59196a = _0x76655d.uniforms, _0x3cbd26 = _0x962db3['createVertex' + 'Array'](), _0x3714dd = _0x962db3['createTextur' + 'e']();
    _0x962db3.bindTexture(_0x962db3.TEXTURE_2D, _0x3714dd), _0x962db3['texParameter' + 'i'](_0x962db3.TEXTURE_2D, _0x962db3['TEXTURE_MIN_' + 'FILTER'], _0x962db3.LINEAR), _0x962db3['texParameter' + 'i'](_0x962db3.TEXTURE_2D, _0x962db3['TEXTURE_MAG_' + 'FILTER'], _0x962db3.LINEAR), _0x962db3['texParameter' + 'i'](_0x962db3.TEXTURE_2D, _0x962db3['TEXTURE_WRAP' + '_S'], _0x962db3.REPEAT), _0x962db3['texParameter' + 'i'](_0x962db3.TEXTURE_2D, _0x962db3['TEXTURE_WRAP' + '_T'], _0x962db3['CLAMP_TO_EDG' + 'E']), _0x962db3.texImage2D(_0x962db3.TEXTURE_2D, 0, _0x962db3.RGBA8, o, 1, 0, _0x962db3.RGBA, _0x962db3['UNSIGNED_BYT' + 'E'], null);
    let _0x5de615 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x5f282c = _0x58b16c => {
      if (!_0x5de615) return[255, 255, 255];
      _0x5de615.clearRect(0, 0, 1, 1), _0x5de615.fillStyle = '#000000', _0x5de615.fillStyle = String(_0x58b16c), _0x5de615.fillRect(0, 0, 1, 1);
      let[_0xc18ee1, _0x574ecd, _0xce547a] = _0x5de615.getImageData(0, 0, 1, 1).data;
      return[_0xc18ee1, _0x574ecd, _0xce547a];
    }, _0x104bd1 = '', _0x52c10e = 0, _0x28c89e = _0x2a529b => {
      let _0xa92d82 = _0x2a529b.join(',');
      if (_0xa92d82 === _0x104bd1 || (_0x104bd1 = _0xa92d82, _0x52c10e = 0, !_0x2a529b.length)) return;
      let _0x365cb2 = _0x2a529b.map(_0x5f282c);
      _0x52c10e = 1 - _0x365cb2.reduce((_0x184cb1, [_0x25da07, _0x49e039, _0x560076]) => {
        let _0x24e981 = Math.max(_0x25da07, _0x49e039, _0x560076);
        return _0x184cb1 + (_0x24e981 > 0 ? (_0x24e981 - Math.min(_0x25da07, _0x49e039, _0x560076)) / _0x24e981: 0);
      }, 0) / _0x365cb2.length;
      let _0x92a9f4 = new Uint8Array(256);
      for (let _0x1d7660 = 0; _0x1d7660 < o; _0x1d7660++) {
        let _0x25f8cb = _0x1d7660 / o * _0x365cb2.length, _0x4e3206 = Math.floor(_0x25f8cb), _0x2ee92f = _0x365cb2[_0x4e3206 % _0x365cb2.length], _0xd491ff = _0x365cb2[(_0x4e3206 + 1) % _0x365cb2.length], _0x5a4487 = _0x25f8cb - _0x4e3206, _0x2ba121 = _0x5a4487 * _0x5a4487 * (3 - 2 * _0x5a4487);
        for (let _0xe49fb2 = 0; _0xe49fb2 < 3; _0xe49fb2++) _0x92a9f4[_0x1d7660 * 4 + _0xe49fb2] = Math.round(_0x2ee92f[_0xe49fb2] + (_0xd491ff[_0xe49fb2] - _0x2ee92f[_0xe49fb2]) * _0x2ba121);
        _0x92a9f4[_0x345ac6.VKMuF(_0x1d7660 * 4, 3)] = 255;
      }
      _0x962db3.bindTexture(_0x962db3.TEXTURE_2D, _0x3714dd), _0x962db3['texSubImage2' + 'D'](_0x962db3.TEXTURE_2D, 0, 0, 0, o, 1, _0x962db3.RGBA, _0x962db3['UNSIGNED_BYT' + 'E'], _0x92a9f4);
    }, _0xecbebf = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x29a9a2 = {
      'width': 1, 'height': 1, 'scale': 1
    }, _0x52fb4a = {
      'yaw': 0, 'pitch': 0, 'roll': 0
    }, _0x331eb5 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x1cc3b0 = 0, _0x49efa3 = _0x157773.current.intro && !_0xecbebf ? 0: 1, _0x499b30 = 0, _0x2c55b1 = 0, _0x41af5a = !0, _0xb258c3 = _0x5aed61 => {
      let _0x26e927 = h(_0x52fb4a.yaw, _0x52fb4a.pitch, _0x52fb4a.roll);
      if (_0x5aed61['animationTyp' + 'e'] === 'rotate') {
        let _0x438525 = _0x347abe.tZgvq(_0x1cc3b0, _0x5aed61.timeScale), _0x5e68cc = Math.cos(_0x438525), _0x3503b3 = Math.cos(_0x347abe.RtHGq(_0x438525, 33));
        return g(_0x26e927, [_0x5e68cc, 0, Math.cos(_0x438525 + 11), 0, 1, 0, _0x3503b3, 0, _0x5e68cc]);
      }
      if (_0x5aed61['animationTyp' + 'e'] === '3drotate') {
        let _0x571645 = _0x1cc3b0 * _0x5aed61.timeScale;
        return g(_0x26e927, h(_0x571645 * 0.55, Math.sin(_0x347abe.tZgvq(_0x571645, 0.6) + 0.6) * 0.6, Math.sin(_0x571645 * 0.35 + 1.9) * 0.5));
      }
      return _0x26e927;
    }, _0x27a674 = () => {
      let _0x1f654e = _0x157773.current;
      _0x28c89e(_0x1f654e.colors);
      let _0x445f7d = _0x1f654e.baseWidth * 0.5, _0x4e1250 = _0x347abe.aQVJS(_0x49efa3 * _0x49efa3, 3 - _0x347abe.tZgvq(2, _0x49efa3)), _0x144de8 = Math.cos(_0x1f654e.hueShift), _0x28980e = Math.sin(_0x1f654e.hueShift);
      _0x962db3['bindVertexAr' + 'ray'](_0x3cbd26), _0x962db3.viewport(0, 0, _0x1cec8a.width, _0x1cec8a.height), _0x962db3.useProgram(_0x76655d.program), _0x962db3.uniform2f(_0x59196a.uResolution, _0x1cec8a.width, _0x1cec8a.height), _0x962db3['uniformMatri' + 'x3fv'](_0x59196a.uRay, !1, _0xb258c3(_0x1f654e)), _0x962db3.uniform1f(_0x59196a.uGlow, _0x347abe.aQVJS(_0x1f654e.glow, _0x4e1250) * _0x4e1250), _0x962db3.uniform2f(_0x59196a.uOffset, _0x1f654e.offsetX * _0x29a9a2.scale, -_0x1f654e.offsetY * _0x29a9a2.scale), _0x962db3.uniform1f(_0x59196a.uColorFreq, _0x1f654e['colorFrequen' + 'cy']), _0x962db3.uniform1f(_0x59196a.uCenterShift, _0x347abe.tZgvq(_0x1f654e.height, 0.25)), _0x962db3.uniform1f(_0x59196a.uInvBaseHalf, 1 / _0x445f7d), _0x962db3.uniform1f(_0x59196a.uInvHeight, 1 / _0x1f654e.height), _0x962db3.uniform1f(_0x59196a.uMinAxis, Math.min(_0x445f7d, _0x1f654e.height)), _0x962db3.uniform1f(_0x59196a.uPxScale, 1 / (_0x347abe.ahuVU(_0x1cec8a.height, 0.1) * _0x1f654e.scale)), _0x962db3['activeTextur' + 'e'](_0x962db3.TEXTURE0), _0x962db3.bindTexture(_0x962db3.TEXTURE_2D, _0x3714dd), _0x962db3.uniform1i(_0x59196a.uPalette, 0), _0x962db3.uniform1i(_0x59196a.uUsePalette, +!!_0x1f654e.colors.length), _0x962db3.uniform1f(_0x59196a.uTime, _0x1cc3b0), _0x962db3.uniform1f(_0x59196a.uNoise, _0x1f654e.noise), _0x962db3.uniform1f(_0x59196a.uSaturation, _0x1f654e.saturation), _0x962db3['uniformMatri' + 'x3fv'](_0x59196a.uHue, !1, s.map((_0x1162fc, _0x2e6cea) => _0x1162fc + c[_0x2e6cea] * _0x144de8 + l[_0x2e6cea] * _0x28980e)), _0x962db3.uniform1i(_0x59196a.uUseHue, +_0x347abe.FZmtC(Math.abs(_0x1f654e.hueShift), 0.0001)), _0x962db3.uniform1f(_0x59196a.uLight, +!!_0x1f654e.lightMode), _0x962db3.uniform1f(_0x59196a.uNeutral, _0x52c10e), _0x962db3.drawArrays(_0x962db3.TRIANGLES, 0, 3);
    }, _0x5ab479 = () => {
      let _0x353e6b = _0x157773.current;
      _0x29a9a2.width = Math.max(1, _0x255fc5.clientWidth), _0x29a9a2.height = Math.max(1, _0x255fc5.clientHeight), _0x29a9a2.scale = Math.min(_0x353e6b.dpr || window['devicePixelR' + 'atio'] || 1, 2) * _0x353e6b.resolution, _0x1cec8a.width = Math.max(1, Math.round(_0x29a9a2.width * _0x29a9a2.scale)), _0x1cec8a.height = Math.max(1, Math.round(_0x29a9a2.height * _0x29a9a2.scale)), _0x27a674(), _0x2044d2();
    }, _0x45c8c3 = _0x4420f2 => {
      if (_0x499b30 = 0, !_0x41af5a || document.hidden) return;
      let _0x54d3b9 = _0x157773.current;
      if (_0x345ac6.qmyON(Math.round(_0x29a9a2.width * Math.min(_0x54d3b9.dpr || window['devicePixelR' + 'atio'] || 1, 2) * _0x54d3b9.resolution), _0x1cec8a.width)) {
        _0x5ab479();
        return;
      }
      let _0x56e518 = _0x2c55b1 ? _0x345ac6.TvYQU(f, _0x345ac6.vTgOR(_0x4420f2 - _0x2c55b1, 1000), 0.001, 0.05): 1 / 60;
      _0x2c55b1 = _0x4420f2, _0xecbebf || (_0x1cc3b0 += _0x56e518), _0x49efa3 < 1 && (_0x49efa3 = Math.min(1, _0x49efa3 + _0x56e518 / a));
      let _0x2a0222 = _0x54d3b9['animationTyp' + 'e'] === 'hover', _0x2a151b = _0x331eb5.inside && !_0xecbebf && (_0x2a0222 || _0x54d3b9.interactive), _0x223160 = (_0x2a0222 ? 0.6: 0.09) * _0x54d3b9['hoverStrengt' + 'h'], _0x42f5f6 = _0x2a151b ? -_0x331eb5.x * _0x223160: 0, _0x18136a = _0x2a151b ? _0x331eb5.y * _0x223160: 0, _0x45290d = 1 - (1 - _0x54d3b9.inertia)**_0x345ac6.KoOoR(_0x56e518, 60);
      _0x52fb4a.yaw += (_0x42f5f6 - _0x52fb4a.yaw) * _0x45290d, _0x52fb4a.pitch += (_0x18136a - _0x52fb4a.pitch) * _0x45290d, _0x52fb4a.roll += (0 - _0x52fb4a.roll) * (1 - 0.9**(_0x56e518 * 60)), _0x345ac6.ibczu(_0x27a674);
      let _0x4350ef = Math.abs(_0x42f5f6 - _0x52fb4a.yaw) + Math.abs(_0x18136a - _0x52fb4a.pitch) + Math.abs(_0x52fb4a.roll) > 0.0001;
      _0x345ac6.AyEqk(!_0xecbebf, !_0x2a0222) && _0x54d3b9['animationTyp' + 'e'] !== 'static' && _0x54d3b9.timeScale > 0 || _0x4350ef || _0x49efa3 < 1 || !_0xecbebf && _0x345ac6.NCMsa(_0x54d3b9.noise, 0) ? _0x499b30 = requestAnimationFrame(_0x45c8c3): _0x2c55b1 = 0;
    };
    function _0x2044d2() {
      !_0x499b30 && _0x41af5a && !document.hidden && (_0x499b30 = requestAnimationFrame(_0x45c8c3));
    }
    let _0x15d3ee = _0x43debe => {
      let _0x14b6f1 = _0x255fc5['getBoundingC' + 'lientRect'](), _0xd035f1 = _0x347abe.wShCk(_0x43debe.clientX - _0x14b6f1.left, Math.max(1, _0x14b6f1.width)) * 2 - 1, _0x374f03 = (_0x43debe.clientY - _0x14b6f1.top) / Math.max(1, _0x14b6f1.height) * 2 - 1;
      _0x331eb5.inside = _0x347abe.IKHBA(Math.abs(_0xd035f1), 1) && Math.abs(_0x374f03) <= 1, _0x331eb5.x = f(_0xd035f1, -1, 1), _0x331eb5.y = f(_0x374f03, -1, 1);
      let _0x550739 = _0x157773.current;
      (_0x550739.interactive || _0x550739['animationTyp' + 'e'] === 'hover') && _0x2044d2();
    }, _0x2dc456 = () => {
      _0x331eb5.inside = !1, _0x2044d2();
    }, _0x26867a = () => {
      _0x2c55b1 = 0, _0x347abe.nVAOR(_0x2044d2);
    }, _0x5023c6 = new ResizeObserver(_0x5ab479);
    _0x5023c6.observe(_0x255fc5);
    let _0x2a2169 = new IntersectionObserver(_0x14da0a => {
      _0x41af5a = _0x14da0a.some(_0x25ec75 => _0x25ec75['isIntersecti' + 'ng']), _0x41af5a && (_0x2c55b1 = 0, _0x345ac6.ibczu(_0x2044d2));
    });
    return _0x2a2169.observe(_0x255fc5), window['addEventList' + 'ener']('pointermove', _0x15d3ee, {
      'passive': !0
    }), window['addEventList' + 'ener']('blur', _0x2dc456), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x2dc456), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x26867a), _0x345ac6.ibczu(_0x5ab479), _0x5a5688.current = _0x2044d2, () => {
      cancelAnimationFrame(_0x499b30), _0x5a5688.current = null, _0x5023c6.disconnect(), _0x2a2169.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x15d3ee), window['removeEventL' + 'istener']('blur', _0x2dc456), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x2dc456), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x26867a), _0x962db3['deleteTextur' + 'e'](_0x3714dd), _0x962db3['deleteVertex' + 'Array'](_0x3cbd26), _0x962db3['deleteProgra' + 'm'](_0x76655d.program), _0x962db3.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x5a5688.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x1bbf46, 'className': 'prism' + (_0x5922c6 ? ' ' + _0x5922c6: ''), 'style': _0x3d0a39, ..._0x461bbb, 'children': (0, i.jsx)(_0x5c6129, {
      'canvasRef': _0x1db766, 'className': 'prism-canvas'
    })
  });
};
export {
  _ as default
};

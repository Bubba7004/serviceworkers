import {
  r as _0x41e4ba, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x48fc1c
}
from './shell-Cuk7I4Qz.js';
var r = _0x41e4ba(), i = t(), a = 1.4, o = 64, s = [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114], c = [0.701, -0.587, -0.114, -0.299, 0.413, -0.114, -0.3, -0.588, 0.886], l = [0.168, -0.331, 0.5, 0.328, 0.035, -0.5, -0.497, 0.296, 0.201], u = '#version 300' + ' es\nvoid mai' + 'n() {\n  vec2' + ' p = vec2(fl' + 'oat((gl_Vert' + 'exID << 1) &' + ' 2), float(g' + 'l_VertexID &' + ' 2));\n  gl_P' + 'osition = ve' + 'c4(p * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', d = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uResolut' + 'ion;\nuniform' + ' mat3 uRay;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form vec2 uO' + 'ffset;\nunifo' + 'rm float uCo' + 'lorFreq;\nuni' + 'form float u' + 'CenterShift;' + '\nuniform flo' + 'at uInvBaseH' + 'alf;\nuniform' + ' float uInvH' + 'eight;\nunifo' + 'rm float uMi' + 'nAxis;\nunifo' + 'rm float uPx' + 'Scale;\nunifo' + 'rm sampler2D' + ' uPalette;\nu' + 'niform int u' + 'UsePalette;\n' + 'uniform floa' + 't uTime;\nuni' + 'form float u' + 'Noise;\nunifo' + 'rm float uSa' + 'turation;\nun' + 'iform mat3 u' + 'Hue;\nuniform' + ' int uUseHue' + ';\nuniform fl' + 'oat uLight;\n' + 'uniform floa' + 't uNeutral;\n' + 'out vec4 out' + 'Color;\n\ncons' + 't vec4 PHASE' + '_COS = vec4(' + '1.0, 0.54030' + '23058681398,' + ' -0.41614683' + '65471424, -0' + '.98999249660' + '04454);\ncons' + 't vec4 PHASE' + '_SIN = vec4(' + '0.0, 0.84147' + '09848078965,' + ' 0.909297426' + '8256817, 0.1' + '411200080598' + '672);\n\nfloat' + ' rand(vec2 c' + 'o) {\n  retur' + 'n fract(sin(' + 'dot(co, vec2' + '(12.9898, 78' + '.233))) * 43' + '758.5453123)' + ';\n}\n\nfloat p' + 'yramid(vec3 ' + 'p) {\n  vec3 ' + 'q = vec3(abs' + '(p.x) * uInv' + 'BaseHalf, ab' + 's(p.y) * uIn' + 'vHeight, abs' + '(p.z) * uInv' + 'BaseHalf);\n ' + ' return max(' + '(q.x + q.y +' + ' q.z - 1.0) ' + '* uMinAxis *' + ' 0.577350269' + '1896258, -p.' + 'y);\n}\n\nvec3 ' + 'grad' + ('e(vec3 col, ' + 'vec2 seed) {' + '\n  col += (r' + 'and(seed) - ' + '0.5) * uNois' + 'e;\n  col = c' + 'lamp(col, 0.' + '0, 1.0);\n  f' + 'loat L = dot' + '(col, vec3(0' + '.2126, 0.715' + '2, 0.0722));' + '\n  col = cla' + 'mp(mix(vec3(' + 'L), col, uSa' + 'turation), 0' + '.0, 1.0);\n  ' + 'if (uUseHue ' + '== 1) col = ' + 'clamp(uHue *' + ' col, 0.0, 1' + '.0);\n  retur' + 'n col;\n}\n\nvo' + 'id main() {\n' + '  vec2 f = (' + 'gl_FragCoord' + '.xy - 0.5 * ' + 'uResolution ' + '- uOffset) *' + ' uPxScale;\n ' + ' vec3 origin' + ' = uRay * ve' + 'c3(f, 0.0);\n' + '  vec3 axis ' + '= uRay[2];\n ' + ' float z = 5' + '.0;\n  vec4 o' + ' = vec4(0.0)' + ';\n  for (int' + ' i = 0; i < ' + '100; i++) {\n' + '    vec3 p =' + ' origin + ax' + 'is * z;\n    ' + 'float d = 0.' + '1 + 0.2 * ab' + 's(pyramid(p ' + '+ vec3(0.0, ' + 'uCenterShift' + ', 0.0)));\n  ' + '  z -= d;\n  ' + '  float phas' + 'e = (p.y + z' + ') * uColorFr' + 'eq;\n    vec4' + ' band = sin(' + 'phase) * PHA' + 'SE_COS + cos' + '(phase) * PH' + 'ASE_SIN + 1.' + '0;\n    if (u' + 'UsePalette =' + '= 1) band.rg' + 'b = texture(' + 'uPalette, ve' + 'c2(phase * 0' + '.15915494309' + '189535, 0.5)' + ').rgb * 2.0;' + '\n    o += ba' + 'nd / d;\n  }\n' + '  vec4 raw =' + ' o * o * uGl' + 'ow / 1e5;\n  ' + 'vec4 e = exp' + '(2.0 * raw);' + '\n  vec4 mapp' + 'ed = (e - 1.' + '0) / (e + 1.' + '0);\n  vec2 s' + 'eed = gl_Fra' + 'gCoord.xy + ' + 'vec2(uTime);' + '\n  i') + ('f (uLight > ' + '0.5) {\n    f' + 'loat peak = ' + 'max(raw.r, m' + 'ax(raw.g, ra' + 'w.b));\n    v' + 'ec3 hue = gr' + 'ade(raw.rgb ' + '/ max(peak, ' + '1e-6), seed)' + ';\n    vec3 i' + 'nk = pow(hue' + ', vec3(1.5))' + ' * mix(0.86,' + ' 0.32, uNeut' + 'ral);\n    fl' + 'oat strength' + ' = max(mappe' + 'd.r, max(map' + 'ped.g, mappe' + 'd.b)) * mapp' + 'ed.a;\n    fl' + 'oat cover = ' + 'clamp(streng' + 'th * 0.95 + ' + '(rand(seed.y' + 'x) - 0.5) * ' + 'uNoise * 0.5' + ', 0.0, 1.0);' + '\n    outColo' + 'r = vec4(ink' + ' * cover, co' + 'ver);\n  } el' + 'se {\n    out' + 'Color = vec4' + '(grade(mappe' + 'd.rgb, seed)' + ' * mapped.a,' + ' mapped.a);\n' + '  }\n}'), f = (_0x33327c, _0x52d753, _0x1ea996) => Math.min(_0x1ea996, Math.max(_0x52d753, _0x33327c)), p = (_0x2ce4ac, _0x1301fe, _0x3d8585) => {
  let _0x24f5d4 = _0x2ce4ac.createShader(_0x1301fe);
  return _0x24f5d4 ? (_0x2ce4ac.shaderSource(_0x24f5d4, _0x3d8585), _0x2ce4ac['compileShade' + 'r'](_0x24f5d4), _0x2ce4ac['getShaderPar' + 'ameter'](_0x24f5d4, _0x2ce4ac['COMPILE_STAT' + 'US']) ? _0x24f5d4: (_0x2ce4ac.deleteShader(_0x24f5d4), null)): null;
}, m = _0x48a5b8 => {
  let _0x50b00c = p(_0x48a5b8, _0x48a5b8['VERTEX_SHADE' + 'R'], u), _0x3e919c = p(_0x48a5b8, _0x48a5b8['FRAGMENT_SHA' + 'DER'], d), _0x3ad043 = _0x48a5b8['createProgra' + 'm']();
  if (!_0x50b00c || !_0x3e919c || !_0x3ad043) return null;
  if (_0x48a5b8.attachShader(_0x3ad043, _0x50b00c), _0x48a5b8.attachShader(_0x3ad043, _0x3e919c), _0x48a5b8.linkProgram(_0x3ad043), _0x48a5b8.deleteShader(_0x50b00c), _0x48a5b8.deleteShader(_0x3e919c), !_0x48a5b8['getProgramPa' + 'rameter'](_0x3ad043, _0x48a5b8.LINK_STATUS)) return _0x48a5b8['deleteProgra' + 'm'](_0x3ad043), null;
  let _0xaac6bb = {}, _0x581821 = _0x48a5b8['getProgramPa' + 'rameter'](_0x3ad043, _0x48a5b8['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x2e4306 = 0; _0x2e4306 < _0x581821; _0x2e4306++) {
    let _0x29180e = _0x48a5b8['getActiveUni' + 'form'](_0x3ad043, _0x2e4306);
    _0x29180e && (_0xaac6bb[_0x29180e.name] = _0x48a5b8['getUniformLo' + 'cation'](_0x3ad043, _0x29180e.name));
  }
  return {
    'program': _0x3ad043, 'uniforms': _0xaac6bb
  };
}, h = (_0x2ffbe2, _0x3dd603, _0x143292) => {
  const _0x496bca = {
    'yaCVk': function(_0x6446f8, _0x11e595) {
      return _0x6446f8 + _0x11e595;
    }, 'ZPLMg': function(_0x2ae31a, _0x5442a7) {
      return _0x2ae31a * _0x5442a7;
    }
  };
  let _0x6380bd = Math.cos(_0x2ffbe2), _0x404805 = Math.sin(_0x2ffbe2), _0x1c1968 = Math.cos(_0x3dd603), _0x482422 = Math.sin(_0x3dd603), _0x2d4ed0 = Math.cos(_0x143292), _0x3ecc38 = Math.sin(_0x143292);
  return[_0x6380bd * _0x2d4ed0 + _0x404805 * _0x482422 * _0x3ecc38, _0x1c1968 * _0x3ecc38, _0x496bca.yaCVk(_0x496bca.ZPLMg(-_0x404805, _0x2d4ed0), _0x6380bd * _0x482422 * _0x3ecc38), -_0x6380bd * _0x3ecc38 + _0x404805 * _0x482422 * _0x2d4ed0, _0x1c1968 * _0x2d4ed0, _0x496bca.ZPLMg(_0x404805, _0x3ecc38) + _0x6380bd * _0x482422 * _0x2d4ed0, _0x404805 * _0x1c1968, -_0x482422, _0x6380bd * _0x1c1968];
}, g = (_0x5965ac, _0x542669) => {
  const _0x4a6ffc = {
    'QMHtS': function(_0x4d1c48, _0x2c2a5b) {
      return _0x4d1c48 * _0x2c2a5b;
    }
  };
  let _0x22917e = Array(9);
  for (let _0x564dfa = 0; _0x564dfa < 3; _0x564dfa++) for (let _0x4a520a = 0; _0x4a520a < 3; _0x4a520a++) _0x22917e[_0x564dfa * 3 + _0x4a520a] = _0x5965ac[_0x4a520a] * _0x542669[_0x564dfa * 3] + _0x5965ac[3 + _0x4a520a] * _0x542669[_0x564dfa * 3 + 1] + _0x5965ac[6 + _0x4a520a] * _0x542669[_0x4a6ffc.QMHtS(_0x564dfa, 3) + 2];
  return _0x22917e;
}, _ = ({
  height: _0x55429b = 3.5, baseWidth: _0x5b30c3 = 5.5, animationType: _0x1ea61a = 'rotate', glow: _0x351d49 = 1, offset: _0x3878bc, noise: _0x58a813 = 0, scale: _0x49f6da = 3.6, hueShift: _0x4557ca = 0, colorFrequency: _0x482c0e = 1, colors: _0x59430c, saturation: _0xb31896 = 1.5, timeScale: _0x431959 = 0.5, interactive: _0x3cf092 = !0, hoverStrength: _0x33f84c = 2, inertia: _0x1dd3e9 = 0.05, intro: _0x16dac1 = !0, resolution: _0x344691 = 0.5, lightMode: _0x33ba9b = !1, dpr: _0x100c62, className: _0x4bd2b4 = '', style: _0x16f599, ..._0x568564
}) => {
  const _0x34df19 = {
    'Atxcv': function(_0x19a4ba, _0x1317f9, _0x378bb2, _0x1c0ea7) {
      return _0x19a4ba(_0x1317f9, _0x378bb2, _0x1c0ea7);
    }, 'oKLbd': function(_0x22ee34, _0x2bb2d7, _0x8f7fd8) {
      return _0x22ee34(_0x2bb2d7, _0x8f7fd8);
    }, 'ZdYkY': function(_0x18700c, _0x47d401) {
      return _0x18700c + _0x47d401;
    }, 'zQIeA': function(_0x305eaa, _0x3da4b4) {
      return _0x305eaa * _0x3da4b4;
    }, 'doNVN': function(_0x12223f, _0x33ca98) {
      return _0x12223f / _0x33ca98;
    }, 'OozCP': function(_0x9a0b4d, _0x3f77e5) {
      return _0x9a0b4d < _0x3f77e5;
    }, 'EYnqM': function(_0x51b350, _0x2d8ae3) {
      return _0x51b350 * _0x2d8ae3;
    }, 'jujId': function(_0x4d2977, _0x526bae) {
      return _0x4d2977 + _0x526bae;
    }, 'BOMYm': function(_0x2845e9, _0x2a41b4) {
      return _0x2845e9 - _0x2a41b4;
    }, 'wyUkL': function(_0x4dd1b6, _0x24e49f) {
      return _0x4dd1b6 * _0x24e49f;
    }, 'vBhhv': function(_0x4bdfea, _0x2c0a01) {
      return _0x4bdfea <= _0x2c0a01;
    }, 'bBJEF': function(_0x3c1458, _0x4076bf) {
      return _0x3c1458(_0x4076bf);
    }, 'swfmW': function(_0x4d3329, _0x175a96) {
      return _0x4d3329(_0x175a96);
    }, 'HTmiw': function(_0x16fd3c, _0x5d7dce) {
      return _0x16fd3c === _0x5d7dce;
    }, 'RzOns': function(_0xc835b5, _0x1996c8, _0x33e903, _0x4e5938) {
      return _0xc835b5(_0x1996c8, _0x33e903, _0x4e5938);
    }
  };
  let _0x4be7ee = (0, r.useRef)(null), _0x463cd2 = (0, r.useRef)(null), _0x2da75b = (0, r.useRef)(null), _0xb9fd35 = Array.isArray(_0x59430c) ? _0x59430c.filter(Boolean).slice(0, 8): [], _0x47799c = {
    'height': Math.max(0.1, _0x55429b), 'baseWidth': Math.max(0.1, _0x5b30c3), 'animationType': _0x34df19.HTmiw(_0x1ea61a, 'rotate3d') ? '3drotate': _0x1ea61a, 'glow': Math.max(0, _0x351d49), 'offsetX': _0x3878bc?.['x'] ?? 0, 'offsetY': _0x3878bc?.['y'] ?? 0, 'noise': Math.max(0, _0x58a813), 'scale': Math.max(0.1, _0x49f6da), 'hueShift': (_0x4557ca || 0) * Math.PI / 180, 'colorFrequency': Math.max(0, _0x482c0e), 'colors': _0xb9fd35, 'saturation': Math.max(0, _0xb31896), 'timeScale': Math.max(0, _0x431959), 'interactive': _0x3cf092, 'hoverStrength': Math.max(0, _0x33f84c), 'inertia': f(_0x1dd3e9, 0.001, 1), 'intro': _0x16dac1, 'resolution': _0x34df19.RzOns(f, _0x344691, 0.25, 1), 'lightMode': _0x33ba9b, 'dpr': _0x100c62
  }, _0x4befe8 = (0, r.useRef)(_0x47799c);
  return _0x4befe8.current = _0x47799c, (0, r.useEffect)(() => {
    const _0x5e9e7e = {
      'MdERr': function(_0x293aae, _0x59501b) {
        return _0x293aae + _0x59501b;
      }, 'KgFnN': function(_0x3ad646, _0x4076b4) {
        return _0x3ad646 / _0x4076b4;
      }, 'oWdpZ': function(_0x2812c8, _0x22ae3d) {
        return _0x2812c8 + _0x22ae3d;
      }, 'wgEKz': function(_0x25d699, _0x3c0ea7) {
        return _0x25d699 * _0x3c0ea7;
      }, 'XXbss': function(_0x1d7990) {
        return _0x1d7990();
      }, 'fXaBi': function(_0x5e4085) {
        return _0x5e4085();
      }, 'IkSqp': function(_0x1263d5, _0x8d8b86) {
        return _0x34df19.bBJEF(_0x1263d5, _0x8d8b86);
      }
    };
    let _0x2d8cd7 = _0x4be7ee.current, _0x5586dc = _0x463cd2.current, _0x3be494 = _0x5586dc?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x2d8cd7 || !_0x5586dc || !_0x3be494) return;
    let _0x4ea385 = _0x34df19.swfmW(m, _0x3be494);
    if (!_0x4ea385) return;
    let _0x1eed21 = _0x4ea385.uniforms, _0xe30b0b = _0x3be494['createVertex' + 'Array'](), _0xcb2ecf = _0x3be494['createTextur' + 'e']();
    _0x3be494.bindTexture(_0x3be494.TEXTURE_2D, _0xcb2ecf), _0x3be494['texParameter' + 'i'](_0x3be494.TEXTURE_2D, _0x3be494['TEXTURE_MIN_' + 'FILTER'], _0x3be494.LINEAR), _0x3be494['texParameter' + 'i'](_0x3be494.TEXTURE_2D, _0x3be494['TEXTURE_MAG_' + 'FILTER'], _0x3be494.LINEAR), _0x3be494['texParameter' + 'i'](_0x3be494.TEXTURE_2D, _0x3be494['TEXTURE_WRAP' + '_S'], _0x3be494.REPEAT), _0x3be494['texParameter' + 'i'](_0x3be494.TEXTURE_2D, _0x3be494['TEXTURE_WRAP' + '_T'], _0x3be494['CLAMP_TO_EDG' + 'E']), _0x3be494.texImage2D(_0x3be494.TEXTURE_2D, 0, _0x3be494.RGBA8, o, 1, 0, _0x3be494.RGBA, _0x3be494['UNSIGNED_BYT' + 'E'], null);
    let _0x2ff9be = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x3f4a1e = _0x40359c => {
      if (!_0x2ff9be) return[255, 255, 255];
      _0x2ff9be.clearRect(0, 0, 1, 1), _0x2ff9be.fillStyle = '#000000', _0x2ff9be.fillStyle = String(_0x40359c), _0x2ff9be.fillRect(0, 0, 1, 1);
      let[_0x5ba89d, _0x1f9242, _0x4ed4a0] = _0x2ff9be.getImageData(0, 0, 1, 1).data;
      return[_0x5ba89d, _0x1f9242, _0x4ed4a0];
    }, _0x4b0aee = '', _0x211d5e = 0, _0x518d6f = _0x431c6c => {
      const _0x42ddba = {
        'dTKCt': function(_0x4eb6a5, _0x543b4a) {
          return _0x5e9e7e.MdERr(_0x4eb6a5, _0x543b4a);
        }, 'orDcU': function(_0x2d62dd, _0x16963d) {
          return _0x2d62dd > _0x16963d;
        }
      };
      let _0x6b1c8f = _0x431c6c.join(',');
      if (_0x6b1c8f === _0x4b0aee || (_0x4b0aee = _0x6b1c8f, _0x211d5e = 0, !_0x431c6c.length)) return;
      let _0x216be2 = _0x431c6c.map(_0x3f4a1e);
      _0x211d5e = 1 - _0x5e9e7e.KgFnN(_0x216be2.reduce((_0x72e203, [_0x2b3591, _0xc3716e, _0x231da9]) => {
        let _0x111286 = Math.max(_0x2b3591, _0xc3716e, _0x231da9);
        return _0x42ddba.dTKCt(_0x72e203, _0x42ddba.orDcU(_0x111286, 0) ? (_0x111286 - Math.min(_0x2b3591, _0xc3716e, _0x231da9)) / _0x111286: 0);
      }, 0), _0x216be2.length);
      let _0x32c7be = new Uint8Array(256);
      for (let _0x100934 = 0; _0x100934 < o; _0x100934++) {
        let _0x46a2f5 = _0x5e9e7e.KgFnN(_0x100934, o) * _0x216be2.length, _0x3f3db8 = Math.floor(_0x46a2f5), _0x2b5a22 = _0x216be2[_0x3f3db8 % _0x216be2.length], _0x354203 = _0x216be2[_0x5e9e7e.oWdpZ(_0x3f3db8, 1) % _0x216be2.length], _0x29bca8 = _0x46a2f5 - _0x3f3db8, _0x4d62bb = _0x29bca8 * _0x29bca8 * (3 - _0x5e9e7e.wgEKz(2, _0x29bca8));
        for (let _0xf72dc4 = 0; _0xf72dc4 < 3; _0xf72dc4++) _0x32c7be[_0x100934 * 4 + _0xf72dc4] = Math.round(_0x2b5a22[_0xf72dc4] + (_0x354203[_0xf72dc4] - _0x2b5a22[_0xf72dc4]) * _0x4d62bb);
        _0x32c7be[_0x100934 * 4 + 3] = 255;
      }
      _0x3be494.bindTexture(_0x3be494.TEXTURE_2D, _0xcb2ecf), _0x3be494['texSubImage2' + 'D'](_0x3be494.TEXTURE_2D, 0, 0, 0, o, 1, _0x3be494.RGBA, _0x3be494['UNSIGNED_BYT' + 'E'], _0x32c7be);
    }, _0x2d2cd8 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x21a18f = {
      'width': 1, 'height': 1, 'scale': 1
    }, _0x24b7ff = {
      'yaw': 0, 'pitch': 0, 'roll': 0
    }, _0x48fd1c = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x210cb7 = 0, _0x57cb32 = _0x4befe8.current.intro && !_0x2d2cd8 ? 0: 1, _0x34a051 = 0, _0x5548a4 = 0, _0x4f7855 = !0, _0x5aa956 = _0x59cc67 => {
      let _0x196c6f = _0x34df19.Atxcv(h, _0x24b7ff.yaw, _0x24b7ff.pitch, _0x24b7ff.roll);
      if (_0x59cc67['animationTyp' + 'e'] === 'rotate') {
        let _0x3df67f = _0x210cb7 * _0x59cc67.timeScale, _0x5cf36e = Math.cos(_0x3df67f), _0x32e1c0 = Math.cos(_0x3df67f + 33);
        return g(_0x196c6f, [_0x5cf36e, 0, Math.cos(_0x3df67f + 11), 0, 1, 0, _0x32e1c0, 0, _0x5cf36e]);
      }
      if (_0x59cc67['animationTyp' + 'e'] === '3drotate') {
        let _0x4efacf = _0x210cb7 * _0x59cc67.timeScale;
        return _0x34df19.oKLbd(g, _0x196c6f, h(_0x4efacf * 0.55, Math.sin(_0x34df19.ZdYkY(_0x34df19.zQIeA(_0x4efacf, 0.6), 0.6)) * 0.6, Math.sin(_0x4efacf * 0.35 + 1.9) * 0.5));
      }
      return _0x196c6f;
    }, _0x1d7d87 = () => {
      let _0xc05173 = _0x4befe8.current;
      _0x518d6f(_0xc05173.colors);
      let _0x450f60 = _0xc05173.baseWidth * 0.5, _0x122a76 = _0x57cb32 * _0x57cb32 * (3 - _0x5e9e7e.wgEKz(2, _0x57cb32)), _0x5992cc = Math.cos(_0xc05173.hueShift), _0x54e3bb = Math.sin(_0xc05173.hueShift);
      _0x3be494['bindVertexAr' + 'ray'](_0xe30b0b), _0x3be494.viewport(0, 0, _0x5586dc.width, _0x5586dc.height), _0x3be494.useProgram(_0x4ea385.program), _0x3be494.uniform2f(_0x1eed21.uResolution, _0x5586dc.width, _0x5586dc.height), _0x3be494['uniformMatri' + 'x3fv'](_0x1eed21.uRay, !1, _0x5aa956(_0xc05173)), _0x3be494.uniform1f(_0x1eed21.uGlow, _0x5e9e7e.wgEKz(_0xc05173.glow, _0x122a76) * _0x122a76), _0x3be494.uniform2f(_0x1eed21.uOffset, _0xc05173.offsetX * _0x21a18f.scale, -_0xc05173.offsetY * _0x21a18f.scale), _0x3be494.uniform1f(_0x1eed21.uColorFreq, _0xc05173['colorFrequen' + 'cy']), _0x3be494.uniform1f(_0x1eed21.uCenterShift, _0xc05173.height * 0.25), _0x3be494.uniform1f(_0x1eed21.uInvBaseHalf, 1 / _0x450f60), _0x3be494.uniform1f(_0x1eed21.uInvHeight, 1 / _0xc05173.height), _0x3be494.uniform1f(_0x1eed21.uMinAxis, Math.min(_0x450f60, _0xc05173.height)), _0x3be494.uniform1f(_0x1eed21.uPxScale, 1 / (_0x5586dc.height * 0.1 * _0xc05173.scale)), _0x3be494['activeTextur' + 'e'](_0x3be494.TEXTURE0), _0x3be494.bindTexture(_0x3be494.TEXTURE_2D, _0xcb2ecf), _0x3be494.uniform1i(_0x1eed21.uPalette, 0), _0x3be494.uniform1i(_0x1eed21.uUsePalette, +!!_0xc05173.colors.length), _0x3be494.uniform1f(_0x1eed21.uTime, _0x210cb7), _0x3be494.uniform1f(_0x1eed21.uNoise, _0xc05173.noise), _0x3be494.uniform1f(_0x1eed21.uSaturation, _0xc05173.saturation), _0x3be494['uniformMatri' + 'x3fv'](_0x1eed21.uHue, !1, s.map((_0xa0389a, _0x4e1460) => _0xa0389a + c[_0x4e1460] * _0x5992cc + l[_0x4e1460] * _0x54e3bb)), _0x3be494.uniform1i(_0x1eed21.uUseHue, +(Math.abs(_0xc05173.hueShift) > 0.0001)), _0x3be494.uniform1f(_0x1eed21.uLight, +!!_0xc05173.lightMode), _0x3be494.uniform1f(_0x1eed21.uNeutral, _0x211d5e), _0x3be494.drawArrays(_0x3be494.TRIANGLES, 0, 3);
    }, _0x48c1f0 = () => {
      let _0x14f433 = _0x4befe8.current;
      _0x21a18f.width = Math.max(1, _0x2d8cd7.clientWidth), _0x21a18f.height = Math.max(1, _0x2d8cd7.clientHeight), _0x21a18f.scale = Math.min(_0x14f433.dpr || window['devicePixelR' + 'atio'] || 1, 2) * _0x14f433.resolution, _0x5586dc.width = Math.max(1, Math.round(_0x21a18f.width * _0x21a18f.scale)), _0x5586dc.height = Math.max(1, Math.round(_0x21a18f.height * _0x21a18f.scale)), _0x5e9e7e.XXbss(_0x1d7d87), _0x5e9e7e.fXaBi(_0x1b91cd);
    }, _0xcb446d = _0x560229 => {
      if (_0x34a051 = 0, !_0x4f7855 || document.hidden) return;
      let _0x2e7fd6 = _0x4befe8.current;
      if (Math.round(_0x21a18f.width * Math.min(_0x2e7fd6.dpr || window['devicePixelR' + 'atio'] || 1, 2) * _0x2e7fd6.resolution) !== _0x5586dc.width) {
        _0x48c1f0();
        return;
      }
      let _0x673ba7 = _0x5548a4 ? f((_0x560229 - _0x5548a4) / 1000, 0.001, 0.05): _0x34df19.doNVN(1, 60);
      _0x5548a4 = _0x560229, _0x2d2cd8 || (_0x210cb7 += _0x673ba7), _0x34df19.OozCP(_0x57cb32, 1) && (_0x57cb32 = Math.min(1, _0x57cb32 + _0x673ba7 / a));
      let _0x38be13 = _0x2e7fd6['animationTyp' + 'e'] === 'hover', _0x2d7a87 = _0x48fd1c.inside && !_0x2d2cd8 && (_0x38be13 || _0x2e7fd6.interactive), _0x482875 = (_0x38be13 ? 0.6: 0.09) * _0x2e7fd6['hoverStrengt' + 'h'], _0x1616f0 = _0x2d7a87 ? -_0x48fd1c.x * _0x482875: 0, _0x3fef75 = _0x2d7a87 ? _0x48fd1c.y * _0x482875: 0, _0x543a60 = 1 - (1 - _0x2e7fd6.inertia)**(_0x673ba7 * 60);
      _0x24b7ff.yaw += (_0x1616f0 - _0x24b7ff.yaw) * _0x543a60, _0x24b7ff.pitch += _0x34df19.zQIeA(_0x3fef75 - _0x24b7ff.pitch, _0x543a60), _0x24b7ff.roll += _0x34df19.EYnqM(0 - _0x24b7ff.roll, 1 - 0.9**_0x34df19.zQIeA(_0x673ba7, 60)), _0x1d7d87();
      let _0x93cd6f = _0x34df19.jujId(Math.abs(_0x1616f0 - _0x24b7ff.yaw) + Math.abs(_0x3fef75 - _0x24b7ff.pitch), Math.abs(_0x24b7ff.roll)) > 0.0001;
      !_0x2d2cd8 && !_0x38be13 && _0x2e7fd6['animationTyp' + 'e'] !== 'static' && _0x2e7fd6.timeScale > 0 || _0x93cd6f || _0x57cb32 < 1 || !_0x2d2cd8 && _0x2e7fd6.noise > 0 ? _0x34a051 = requestAnimationFrame(_0xcb446d): _0x5548a4 = 0;
    };
    function _0x1b91cd() {
      !_0x34a051 && _0x4f7855 && !document.hidden && (_0x34a051 = _0x5e9e7e.IkSqp(requestAnimationFrame, _0xcb446d));
    }
    let _0x12e229 = _0x4b5231 => {
      let _0x372e61 = _0x2d8cd7['getBoundingC' + 'lientRect'](), _0x58df43 = _0x34df19.BOMYm(_0x4b5231.clientX, _0x372e61.left) / Math.max(1, _0x372e61.width) * 2 - 1, _0x2024fe = _0x34df19.wyUkL(_0x34df19.doNVN(_0x4b5231.clientY - _0x372e61.top, Math.max(1, _0x372e61.height)), 2) - 1;
      _0x48fd1c.inside = Math.abs(_0x58df43) <= 1 && _0x34df19.vBhhv(Math.abs(_0x2024fe), 1), _0x48fd1c.x = _0x34df19.Atxcv(f, _0x58df43, -1, 1), _0x48fd1c.y = f(_0x2024fe, -1, 1);
      let _0x4a5201 = _0x4befe8.current;
      (_0x4a5201.interactive || _0x4a5201['animationTyp' + 'e'] === 'hover') && _0x1b91cd();
    }, _0x2ab559 = () => {
      _0x48fd1c.inside = !1, _0x1b91cd();
    }, _0x52a2af = () => {
      _0x5548a4 = 0, _0x1b91cd();
    }, _0x2b350f = new ResizeObserver(_0x48c1f0);
    _0x2b350f.observe(_0x2d8cd7);
    let _0x8dca29 = new IntersectionObserver(_0x56f487 => {
      _0x4f7855 = _0x56f487.some(_0x58595d => _0x58595d['isIntersecti' + 'ng']), _0x4f7855 && (_0x5548a4 = 0, _0x1b91cd());
    });
    return _0x8dca29.observe(_0x2d8cd7), window['addEventList' + 'ener']('pointermove', _0x12e229, {
      'passive': !0
    }), window['addEventList' + 'ener']('blur', _0x2ab559), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x2ab559), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x52a2af), _0x48c1f0(), _0x2da75b.current = _0x1b91cd, () => {
      cancelAnimationFrame(_0x34a051), _0x2da75b.current = null, _0x2b350f.disconnect(), _0x8dca29.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x12e229), window['removeEventL' + 'istener']('blur', _0x2ab559), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x2ab559), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x52a2af), _0x3be494['deleteTextur' + 'e'](_0xcb2ecf), _0x3be494['deleteVertex' + 'Array'](_0xe30b0b), _0x3be494['deleteProgra' + 'm'](_0x4ea385.program), _0x3be494.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x2da75b.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x4be7ee, 'className': 'prism' + (_0x4bd2b4 ? ' ' + _0x4bd2b4: ''), 'style': _0x16f599, ..._0x568564, 'children': (0, i.jsx)(_0x48fc1c, {
      'canvasRef': _0x463cd2, 'className': 'prism-canvas'
    })
  });
};
export {
  _ as default
};

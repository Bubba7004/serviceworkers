import {
  i as _0x4323bb, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x6e2696
}
from './shell-1OUqMGnN.js';
var r = _0x4323bb(), i = t(), a = 1.4, o = 64, s = [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114], c = [0.701, -0.587, -0.114, -0.299, 0.413, -0.114, -0.3, -0.588, 0.886], l = [0.168, -0.331, 0.5, 0.328, 0.035, -0.5, -0.497, 0.296, 0.201], u = '#version 300' + ' es\nvoid mai' + 'n() {\n  vec2' + ' p = vec2(fl' + 'oat((gl_Vert' + 'exID << 1) &' + ' 2), float(g' + 'l_VertexID &' + ' 2));\n  gl_P' + 'osition = ve' + 'c4(p * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', d = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uResolut' + 'ion;\nuniform' + ' mat3 uRay;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form vec2 uO' + 'ffset;\nunifo' + 'rm float uCo' + 'lorFreq;\nuni' + 'form float u' + 'CenterShift;' + '\nuniform flo' + 'at uInvBaseH' + 'alf;\nuniform' + ' float uInvH' + 'eight;\nunifo' + 'rm float uMi' + 'nAxis;\nunifo' + 'rm float uPx' + 'Scale;\nunifo' + 'rm sampler2D' + ' uPalette;\nu' + 'niform int u' + 'UsePalette;\n' + 'uniform floa' + 't uTime;\nuni' + 'form float u' + 'Noise;\nunifo' + 'rm float uSa' + 'turation;\nun' + 'iform mat3 u' + 'Hue;\nuniform' + ' int uUseHue' + ';\nuniform fl' + 'oat uLight;\n' + 'uniform floa' + 't uNeutral;\n' + 'out vec4 out' + 'Color;\n\ncons' + 't vec4 PHASE' + '_COS = vec4(' + '1.0, 0.54030' + '23058681398,' + ' -0.41614683' + '65471424, -0' + '.98999249660' + '04454);\ncons' + 't vec4 PHASE' + '_SIN = vec4(' + '0.0, 0.84147' + '09848078965,' + ' 0.909297426' + '8256817, 0.1' + '411200080598' + '672);\n\nfloat' + ' rand(vec2 c' + 'o) {\n  retur' + 'n fract(sin(' + 'dot(co, vec2' + '(12.9898, 78' + '.233))) * 43' + '758.5453123)' + ';\n}\n\nfloat p' + 'yramid(vec3 ' + 'p) {\n  vec3 ' + 'q = vec3(abs' + '(p.x) * uInv' + 'BaseHalf, ab' + 's(p.y) * uIn' + 'vHeight, abs' + '(p.z) * uInv' + 'BaseHalf);\n ' + ' return max(' + '(q.x + q.y +' + ' q.z - 1.0) ' + '* uMinAxis *' + ' 0.577350269' + '1896258, -p.' + 'y);\n}\n\nvec3 ' + 'grad' + ('e(vec3 col, ' + 'vec2 seed) {' + '\n  col += (r' + 'and(seed) - ' + '0.5) * uNois' + 'e;\n  col = c' + 'lamp(col, 0.' + '0, 1.0);\n  f' + 'loat L = dot' + '(col, vec3(0' + '.2126, 0.715' + '2, 0.0722));' + '\n  col = cla' + 'mp(mix(vec3(' + 'L), col, uSa' + 'turation), 0' + '.0, 1.0);\n  ' + 'if (uUseHue ' + '== 1) col = ' + 'clamp(uHue *' + ' col, 0.0, 1' + '.0);\n  retur' + 'n col;\n}\n\nvo' + 'id main() {\n' + '  vec2 f = (' + 'gl_FragCoord' + '.xy - 0.5 * ' + 'uResolution ' + '- uOffset) *' + ' uPxScale;\n ' + ' vec3 origin' + ' = uRay * ve' + 'c3(f, 0.0);\n' + '  vec3 axis ' + '= uRay[2];\n ' + ' float z = 5' + '.0;\n  vec4 o' + ' = vec4(0.0)' + ';\n  for (int' + ' i = 0; i < ' + '100; i++) {\n' + '    vec3 p =' + ' origin + ax' + 'is * z;\n    ' + 'float d = 0.' + '1 + 0.2 * ab' + 's(pyramid(p ' + '+ vec3(0.0, ' + 'uCenterShift' + ', 0.0)));\n  ' + '  z -= d;\n  ' + '  float phas' + 'e = (p.y + z' + ') * uColorFr' + 'eq;\n    vec4' + ' band = sin(' + 'phase) * PHA' + 'SE_COS + cos' + '(phase) * PH' + 'ASE_SIN + 1.' + '0;\n    if (u' + 'UsePalette =' + '= 1) band.rg' + 'b = texture(' + 'uPalette, ve' + 'c2(phase * 0' + '.15915494309' + '189535, 0.5)' + ').rgb * 2.0;' + '\n    o += ba' + 'nd / d;\n  }\n' + '  vec4 raw =' + ' o * o * uGl' + 'ow / 1e5;\n  ' + 'vec4 e = exp' + '(2.0 * raw);' + '\n  vec4 mapp' + 'ed = (e - 1.' + '0) / (e + 1.' + '0);\n  vec2 s' + 'eed = gl_Fra' + 'gCoord.xy + ' + 'vec2(uTime);' + '\n  i') + ('f (uLight > ' + '0.5) {\n    f' + 'loat peak = ' + 'max(raw.r, m' + 'ax(raw.g, ra' + 'w.b));\n    v' + 'ec3 hue = gr' + 'ade(raw.rgb ' + '/ max(peak, ' + '1e-6), seed)' + ';\n    vec3 i' + 'nk = pow(hue' + ', vec3(1.5))' + ' * mix(0.86,' + ' 0.32, uNeut' + 'ral);\n    fl' + 'oat strength' + ' = max(mappe' + 'd.r, max(map' + 'ped.g, mappe' + 'd.b)) * mapp' + 'ed.a;\n    fl' + 'oat cover = ' + 'clamp(streng' + 'th * 0.95 + ' + '(rand(seed.y' + 'x) - 0.5) * ' + 'uNoise * 0.5' + ', 0.0, 1.0);' + '\n    outColo' + 'r = vec4(ink' + ' * cover, co' + 'ver);\n  } el' + 'se {\n    out' + 'Color = vec4' + '(grade(mappe' + 'd.rgb, seed)' + ' * mapped.a,' + ' mapped.a);\n' + '  }\n}'), f = (_0x2e066a, _0xbdcaba, _0x2c4112) => Math.min(_0x2c4112, Math.max(_0xbdcaba, _0x2e066a)), p = (_0x1a68a9, _0x48a4a3, _0x4bc9c4) => {
  let _0xbac778 = _0x1a68a9.createShader(_0x48a4a3);
  return _0xbac778 ? (_0x1a68a9.shaderSource(_0xbac778, _0x4bc9c4), _0x1a68a9['compileShade' + 'r'](_0xbac778), _0x1a68a9['getShaderPar' + 'ameter'](_0xbac778, _0x1a68a9['COMPILE_STAT' + 'US']) ? _0xbac778: (_0x1a68a9.deleteShader(_0xbac778), null)): null;
}, m = _0x368a4b => {
  let _0x49e093 = p(_0x368a4b, _0x368a4b['VERTEX_SHADE' + 'R'], u), _0x163e83 = p(_0x368a4b, _0x368a4b['FRAGMENT_SHA' + 'DER'], d), _0x41abd3 = _0x368a4b['createProgra' + 'm']();
  if (!_0x49e093 || !_0x163e83 || !_0x41abd3) return null;
  if (_0x368a4b.attachShader(_0x41abd3, _0x49e093), _0x368a4b.attachShader(_0x41abd3, _0x163e83), _0x368a4b.linkProgram(_0x41abd3), _0x368a4b.deleteShader(_0x49e093), _0x368a4b.deleteShader(_0x163e83), !_0x368a4b['getProgramPa' + 'rameter'](_0x41abd3, _0x368a4b.LINK_STATUS)) return _0x368a4b['deleteProgra' + 'm'](_0x41abd3), null;
  let _0x2feed5 = {}, _0x5db66f = _0x368a4b['getProgramPa' + 'rameter'](_0x41abd3, _0x368a4b['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x25a50d = 0; _0x25a50d < _0x5db66f; _0x25a50d++) {
    let _0x356c86 = _0x368a4b['getActiveUni' + 'form'](_0x41abd3, _0x25a50d);
    _0x356c86 && (_0x2feed5[_0x356c86.name] = _0x368a4b['getUniformLo' + 'cation'](_0x41abd3, _0x356c86.name));
  }
  return {
    'program': _0x41abd3, 'uniforms': _0x2feed5
  };
}, h = (_0x1b5b11, _0x5be93e, _0x3d0669) => {
  const _0x5df9db = {
    'wyGzZ': function(_0x4402a8, _0x435ccb) {
      return _0x4402a8 * _0x435ccb;
    }
  };
  let _0x350958 = Math.cos(_0x1b5b11), _0x394d42 = Math.sin(_0x1b5b11), _0x317a92 = Math.cos(_0x5be93e), _0x4cd588 = Math.sin(_0x5be93e), _0x2b9b68 = Math.cos(_0x3d0669), _0x584ee5 = Math.sin(_0x3d0669);
  return[_0x350958 * _0x2b9b68 + _0x394d42 * _0x4cd588 * _0x584ee5, _0x317a92 * _0x584ee5, -_0x394d42 * _0x2b9b68 + _0x350958 * _0x4cd588 * _0x584ee5, -_0x350958 * _0x584ee5 + _0x394d42 * _0x4cd588 * _0x2b9b68, _0x5df9db.wyGzZ(_0x317a92, _0x2b9b68), _0x394d42 * _0x584ee5 + _0x350958 * _0x4cd588 * _0x2b9b68, _0x394d42 * _0x317a92, -_0x4cd588, _0x350958 * _0x317a92];
}, g = (_0x538c3d, _0xecdb43) => {
  const _0x428004 = {
    'XSHTb': function(_0x31cf69, _0x293c01) {
      return _0x31cf69 * _0x293c01;
    }
  };
  let _0x405a56 = Array(9);
  for (let _0x6bd7e6 = 0; _0x6bd7e6 < 3; _0x6bd7e6++) for (let _0x4802fe = 0; _0x4802fe < 3; _0x4802fe++) _0x405a56[_0x6bd7e6 * 3 + _0x4802fe] = _0x538c3d[_0x4802fe] * _0xecdb43[_0x6bd7e6 * 3] + _0x428004.XSHTb(_0x538c3d[3 + _0x4802fe], _0xecdb43[_0x428004.XSHTb(_0x6bd7e6, 3) + 1]) + _0x538c3d[6 + _0x4802fe] * _0xecdb43[_0x6bd7e6 * 3 + 2];
  return _0x405a56;
}, _ = ({
  height: _0x5799e6 = 3.5, baseWidth: _0x565f72 = 5.5, animationType: _0x15919c = 'rotate', glow: _0x2f9e18 = 1, offset: _0x2ea0f8, noise: _0x4cb987 = 0, scale: _0x3055bf = 3.6, hueShift: _0x185405 = 0, colorFrequency: _0xdf83ec = 1, colors: _0x183cc6, saturation: _0x18163f = 1.5, timeScale: _0x18bb33 = 0.5, interactive: _0x54071a = !0, hoverStrength: _0x3aeb3f = 2, inertia: _0x4f01f9 = 0.05, intro: _0xd659d2 = !0, resolution: _0x3b7d53 = 0.5, lightMode: _0x119055 = !1, dpr: _0x24effc, className: _0x54a3e8 = '', style: _0x2f4c1a, ..._0x31c8b3
}) => {
  const _0xaffaf3 = {
    'JouOI': function(_0x2ee6a0, _0x4648c5) {
      return _0x2ee6a0 % _0x4648c5;
    }, 'RNHaH': function(_0xcba35a, _0xd412c3) {
      return _0xcba35a + _0xd412c3;
    }, 'lKzbR': function(_0x387094, _0x19226e) {
      return _0x387094 * _0x19226e;
    }, 'uRnVO': function(_0x3fb671, _0x28b5b9) {
      return _0x3fb671 < _0x28b5b9;
    }, 'qFbnz': function(_0x5a4507, _0x1122ca) {
      return _0x5a4507 + _0x1122ca;
    }, 'fBlDG': function(_0x3f8800, _0x1a73cf) {
      return _0x3f8800 * _0x1a73cf;
    }, 'oDCsn': function(_0x12c2fd, _0x333369) {
      return _0x12c2fd * _0x333369;
    }, 'lJJxU': function(_0x231cb6, _0x17b08c) {
      return _0x231cb6 !== _0x17b08c;
    }, 'vbrTs': function(_0x5c64dd, _0x57b7dc) {
      return _0x5c64dd - _0x57b7dc;
    }, 'AbYgu': function(_0x4df5d9, _0x3d598a) {
      return _0x4df5d9 !== _0x3d598a;
    }, 'dbyNs': function(_0x43ddb3, _0x52ff1c) {
      return _0x43ddb3 > _0x52ff1c;
    }, 'Vsirt': function(_0x4db06c, _0x1f40e9) {
      return _0x4db06c(_0x1f40e9);
    }, 'nVWmW': function(_0x5bf234, _0xc5ca4d) {
      return _0x5bf234 || _0xc5ca4d;
    }, 'BfvQy': function(_0x1b773b, _0x5751b9, _0x27fcbd, _0x1cfe68) {
      return _0x1b773b(_0x5751b9, _0x27fcbd, _0x1cfe68);
    }
  };
  let _0x331402 = (0, r.useRef)(null), _0x4820ed = (0, r.useRef)(null), _0x36fc3d = (0, r.useRef)(null), _0x3abe19 = Array.isArray(_0x183cc6) ? _0x183cc6.filter(Boolean).slice(0, 8): [], _0x40f3e5 = {
    'height': Math.max(0.1, _0x5799e6), 'baseWidth': Math.max(0.1, _0x565f72), 'animationType': _0x15919c === 'rotate3d' ? '3drotate': _0x15919c, 'glow': Math.max(0, _0x2f9e18), 'offsetX': _0x2ea0f8?.['x'] ?? 0, 'offsetY': _0x2ea0f8?.['y'] ?? 0, 'noise': Math.max(0, _0x4cb987), 'scale': Math.max(0.1, _0x3055bf), 'hueShift': (_0x185405 || 0) * Math.PI / 180, 'colorFrequency': Math.max(0, _0xdf83ec), 'colors': _0x3abe19, 'saturation': Math.max(0, _0x18163f), 'timeScale': Math.max(0, _0x18bb33), 'interactive': _0x54071a, 'hoverStrength': Math.max(0, _0x3aeb3f), 'inertia': _0xaffaf3.BfvQy(f, _0x4f01f9, 0.001, 1), 'intro': _0xd659d2, 'resolution': f(_0x3b7d53, 0.25, 1), 'lightMode': _0x119055, 'dpr': _0x24effc
  }, _0x4f8d1d = (0, r.useRef)(_0x40f3e5);
  return _0x4f8d1d.current = _0x40f3e5, (0, r.useEffect)(() => {
    const _0x3641b1 = {
      'WiSLW': function(_0x13c726, _0x5497ca) {
        return _0xaffaf3.Vsirt(_0x13c726, _0x5497ca);
      }, 'OTdje': function(_0x3af6cb, _0x5d7a2e) {
        return _0x3af6cb - _0x5d7a2e;
      }, 'TpWSx': function(_0x29d1d1, _0x2230ce) {
        return _0x29d1d1(_0x2230ce);
      }, 'wBAHK': function(_0x5da10c, _0x58adcd) {
        return _0x5da10c * _0x58adcd;
      }, 'RyyUl': function(_0x426f91, _0x79bf1e) {
        return _0x426f91 * _0x79bf1e;
      }, 'Patcn': function(_0x7df965) {
        return _0x7df965();
      }
    };
    let _0x185790 = _0x331402.current, _0x43dc82 = _0x4820ed.current, _0x3d2240 = _0x43dc82?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0xaffaf3.nVWmW(!_0x185790, !_0x43dc82) || !_0x3d2240) return;
    let _0x235474 = m(_0x3d2240);
    if (!_0x235474) return;
    let _0x3a599c = _0x235474.uniforms, _0x564c0d = _0x3d2240['createVertex' + 'Array'](), _0x20ed13 = _0x3d2240['createTextur' + 'e']();
    _0x3d2240.bindTexture(_0x3d2240.TEXTURE_2D, _0x20ed13), _0x3d2240['texParameter' + 'i'](_0x3d2240.TEXTURE_2D, _0x3d2240['TEXTURE_MIN_' + 'FILTER'], _0x3d2240.LINEAR), _0x3d2240['texParameter' + 'i'](_0x3d2240.TEXTURE_2D, _0x3d2240['TEXTURE_MAG_' + 'FILTER'], _0x3d2240.LINEAR), _0x3d2240['texParameter' + 'i'](_0x3d2240.TEXTURE_2D, _0x3d2240['TEXTURE_WRAP' + '_S'], _0x3d2240.REPEAT), _0x3d2240['texParameter' + 'i'](_0x3d2240.TEXTURE_2D, _0x3d2240['TEXTURE_WRAP' + '_T'], _0x3d2240['CLAMP_TO_EDG' + 'E']), _0x3d2240.texImage2D(_0x3d2240.TEXTURE_2D, 0, _0x3d2240.RGBA8, o, 1, 0, _0x3d2240.RGBA, _0x3d2240['UNSIGNED_BYT' + 'E'], null);
    let _0xcd7524 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x392e10 = _0x497fbd => {
      if (!_0xcd7524) return[255, 255, 255];
      _0xcd7524.clearRect(0, 0, 1, 1), _0xcd7524.fillStyle = '#000000', _0xcd7524.fillStyle = _0x3641b1.WiSLW(String, _0x497fbd), _0xcd7524.fillRect(0, 0, 1, 1);
      let[_0x51af7f, _0x1ef8d7, _0x3943d1] = _0xcd7524.getImageData(0, 0, 1, 1).data;
      return[_0x51af7f, _0x1ef8d7, _0x3943d1];
    }, _0x4d7f7e = '', _0x469807 = 0, _0x4dae1c = _0x2b9b67 => {
      let _0x474ee3 = _0x2b9b67.join(',');
      if (_0x474ee3 === _0x4d7f7e || (_0x4d7f7e = _0x474ee3, _0x469807 = 0, !_0x2b9b67.length)) return;
      let _0x28a177 = _0x2b9b67.map(_0x392e10);
      _0x469807 = 1 - _0x28a177.reduce((_0x56d9ab, [_0x12f2d8, _0x3f064a, _0x513da7]) => {
        let _0x8dec50 = Math.max(_0x12f2d8, _0x3f064a, _0x513da7);
        return _0x56d9ab + (_0x8dec50 > 0 ? _0x3641b1.OTdje(_0x8dec50, Math.min(_0x12f2d8, _0x3f064a, _0x513da7)) / _0x8dec50: 0);
      }, 0) / _0x28a177.length;
      let _0x10ec42 = new Uint8Array(256);
      for (let _0x3fa6f3 = 0; _0x3fa6f3 < o; _0x3fa6f3++) {
        let _0x3bca89 = _0x3fa6f3 / o * _0x28a177.length, _0x24c9f6 = Math.floor(_0x3bca89), _0x296ecd = _0x28a177[_0xaffaf3.JouOI(_0x24c9f6, _0x28a177.length)], _0xd76d6c = _0x28a177[_0xaffaf3.JouOI(_0xaffaf3.RNHaH(_0x24c9f6, 1), _0x28a177.length)], _0x1c1c1d = _0x3bca89 - _0x24c9f6, _0x4e89f8 = _0xaffaf3.lKzbR(_0x1c1c1d, _0x1c1c1d) * (3 - 2 * _0x1c1c1d);
        for (let _0x3404e3 = 0; _0xaffaf3.uRnVO(_0x3404e3, 3); _0x3404e3++) _0x10ec42[_0x3fa6f3 * 4 + _0x3404e3] = Math.round(_0xaffaf3.qFbnz(_0x296ecd[_0x3404e3], (_0xd76d6c[_0x3404e3] - _0x296ecd[_0x3404e3]) * _0x4e89f8));
        _0x10ec42[_0xaffaf3.fBlDG(_0x3fa6f3, 4) + 3] = 255;
      }
      _0x3d2240.bindTexture(_0x3d2240.TEXTURE_2D, _0x20ed13), _0x3d2240['texSubImage2' + 'D'](_0x3d2240.TEXTURE_2D, 0, 0, 0, o, 1, _0x3d2240.RGBA, _0x3d2240['UNSIGNED_BYT' + 'E'], _0x10ec42);
    }, _0x260086 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x33fc15 = {
      'width': 1, 'height': 1, 'scale': 1
    }, _0x47fe58 = {
      'yaw': 0, 'pitch': 0, 'roll': 0
    }, _0x34163d = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x55a0de = 0, _0x38485b = _0x4f8d1d.current.intro && !_0x260086 ? 0: 1, _0x187dc6 = 0, _0x22ff10 = 0, _0x8d0af0 = !0, _0x2810fe = _0x1e2f2f => {
      let _0x4434a7 = h(_0x47fe58.yaw, _0x47fe58.pitch, _0x47fe58.roll);
      if (_0x1e2f2f['animationTyp' + 'e'] === 'rotate') {
        let _0x29ad0a = _0x55a0de * _0x1e2f2f.timeScale, _0xaa370b = Math.cos(_0x29ad0a), _0x2160cb = Math.cos(_0x29ad0a + 33);
        return g(_0x4434a7, [_0xaa370b, 0, Math.cos(_0x29ad0a + 11), 0, 1, 0, _0x2160cb, 0, _0xaa370b]);
      }
      if (_0x1e2f2f['animationTyp' + 'e'] === '3drotate') {
        let _0x786a7e = _0x55a0de * _0x1e2f2f.timeScale;
        return g(_0x4434a7, h(_0x786a7e * 0.55, Math.sin(_0x786a7e * 0.6 + 0.6) * 0.6, Math.sin(_0x786a7e * 0.35 + 1.9) * 0.5));
      }
      return _0x4434a7;
    }, _0x575002 = () => {
      let _0x34167c = _0x4f8d1d.current;
      _0x3641b1.TpWSx(_0x4dae1c, _0x34167c.colors);
      let _0x58c8b0 = _0x34167c.baseWidth * 0.5, _0x482860 = _0x3641b1.wBAHK(_0x38485b * _0x38485b, 3 - _0x3641b1.RyyUl(2, _0x38485b)), _0x379cf6 = Math.cos(_0x34167c.hueShift), _0x507618 = Math.sin(_0x34167c.hueShift);
      _0x3d2240['bindVertexAr' + 'ray'](_0x564c0d), _0x3d2240.viewport(0, 0, _0x43dc82.width, _0x43dc82.height), _0x3d2240.useProgram(_0x235474.program), _0x3d2240.uniform2f(_0x3a599c.uResolution, _0x43dc82.width, _0x43dc82.height), _0x3d2240['uniformMatri' + 'x3fv'](_0x3a599c.uRay, !1, _0x2810fe(_0x34167c)), _0x3d2240.uniform1f(_0x3a599c.uGlow, _0x3641b1.wBAHK(_0x34167c.glow, _0x482860) * _0x482860), _0x3d2240.uniform2f(_0x3a599c.uOffset, _0x34167c.offsetX * _0x33fc15.scale, -_0x34167c.offsetY * _0x33fc15.scale), _0x3d2240.uniform1f(_0x3a599c.uColorFreq, _0x34167c['colorFrequen' + 'cy']), _0x3d2240.uniform1f(_0x3a599c.uCenterShift, _0x34167c.height * 0.25), _0x3d2240.uniform1f(_0x3a599c.uInvBaseHalf, 1 / _0x58c8b0), _0x3d2240.uniform1f(_0x3a599c.uInvHeight, 1 / _0x34167c.height), _0x3d2240.uniform1f(_0x3a599c.uMinAxis, Math.min(_0x58c8b0, _0x34167c.height)), _0x3d2240.uniform1f(_0x3a599c.uPxScale, 1 / _0x3641b1.RyyUl(_0x43dc82.height * 0.1, _0x34167c.scale)), _0x3d2240['activeTextur' + 'e'](_0x3d2240.TEXTURE0), _0x3d2240.bindTexture(_0x3d2240.TEXTURE_2D, _0x20ed13), _0x3d2240.uniform1i(_0x3a599c.uPalette, 0), _0x3d2240.uniform1i(_0x3a599c.uUsePalette, +!!_0x34167c.colors.length), _0x3d2240.uniform1f(_0x3a599c.uTime, _0x55a0de), _0x3d2240.uniform1f(_0x3a599c.uNoise, _0x34167c.noise), _0x3d2240.uniform1f(_0x3a599c.uSaturation, _0x34167c.saturation), _0x3d2240['uniformMatri' + 'x3fv'](_0x3a599c.uHue, !1, s.map((_0x56c322, _0x14b739) => _0x56c322 + c[_0x14b739] * _0x379cf6 + l[_0x14b739] * _0x507618)), _0x3d2240.uniform1i(_0x3a599c.uUseHue, +(Math.abs(_0x34167c.hueShift) > 0.0001)), _0x3d2240.uniform1f(_0x3a599c.uLight, +!!_0x34167c.lightMode), _0x3d2240.uniform1f(_0x3a599c.uNeutral, _0x469807), _0x3d2240.drawArrays(_0x3d2240.TRIANGLES, 0, 3);
    }, _0x251e05 = () => {
      let _0x3a8fba = _0x4f8d1d.current;
      _0x33fc15.width = Math.max(1, _0x185790.clientWidth), _0x33fc15.height = Math.max(1, _0x185790.clientHeight), _0x33fc15.scale = _0xaffaf3.oDCsn(Math.min(_0x3a8fba.dpr || window['devicePixelR' + 'atio'] || 1, 2), _0x3a8fba.resolution), _0x43dc82.width = Math.max(1, Math.round(_0x33fc15.width * _0x33fc15.scale)), _0x43dc82.height = Math.max(1, Math.round(_0x33fc15.height * _0x33fc15.scale)), _0x575002(), _0x172187();
    }, _0x40bd54 = _0x254686 => {
      if (_0x187dc6 = 0, !_0x8d0af0 || document.hidden) return;
      let _0x619f16 = _0x4f8d1d.current;
      if (_0xaffaf3.lJJxU(Math.round(_0x33fc15.width * Math.min(_0x619f16.dpr || window['devicePixelR' + 'atio'] || 1, 2) * _0x619f16.resolution), _0x43dc82.width)) {
        _0x251e05();
        return;
      }
      let _0x453b55 = _0x22ff10 ? f((_0x254686 - _0x22ff10) / 1000, 0.001, 0.05): 1 / 60;
      _0x22ff10 = _0x254686, _0x260086 || (_0x55a0de += _0x453b55), _0x38485b < 1 && (_0x38485b = Math.min(1, _0x38485b + _0x453b55 / a));
      let _0x24edbd = _0x619f16['animationTyp' + 'e'] === 'hover', _0x2e94a8 = _0x34163d.inside && !_0x260086 && (_0x24edbd || _0x619f16.interactive), _0xa0c7e = (_0x24edbd ? 0.6: 0.09) * _0x619f16['hoverStrengt' + 'h'], _0x4c76b6 = _0x2e94a8 ? -_0x34163d.x * _0xa0c7e: 0, _0x32ffc2 = _0x2e94a8 ? _0x34163d.y * _0xa0c7e: 0, _0x4d2928 = 1 - (1 - _0x619f16.inertia)**(_0x453b55 * 60);
      _0x47fe58.yaw += _0xaffaf3.oDCsn(_0x4c76b6 - _0x47fe58.yaw, _0x4d2928), _0x47fe58.pitch += _0xaffaf3.lKzbR(_0xaffaf3.vbrTs(_0x32ffc2, _0x47fe58.pitch), _0x4d2928), _0x47fe58.roll += (0 - _0x47fe58.roll) * (1 - 0.9**(_0x453b55 * 60)), _0x575002();
      let _0x158870 = Math.abs(_0x4c76b6 - _0x47fe58.yaw) + Math.abs(_0x32ffc2 - _0x47fe58.pitch) + Math.abs(_0x47fe58.roll) > 0.0001;
      !_0x260086 && !_0x24edbd && _0xaffaf3.AbYgu(_0x619f16['animationTyp' + 'e'], 'static') && _0xaffaf3.dbyNs(_0x619f16.timeScale, 0) || _0x158870 || _0x38485b < 1 || !_0x260086 && _0x619f16.noise > 0 ? _0x187dc6 = _0xaffaf3.Vsirt(requestAnimationFrame, _0x40bd54): _0x22ff10 = 0;
    };
    function _0x172187() {
      !_0x187dc6 && _0x8d0af0 && !document.hidden && (_0x187dc6 = requestAnimationFrame(_0x40bd54));
    }
    let _0x54df45 = _0x2c6a5d => {
      let _0x584131 = _0x185790['getBoundingC' + 'lientRect'](), _0xbeedd5 = _0xaffaf3.vbrTs(_0x2c6a5d.clientX, _0x584131.left) / Math.max(1, _0x584131.width) * 2 - 1, _0x5f0fff = (_0x2c6a5d.clientY - _0x584131.top) / Math.max(1, _0x584131.height) * 2 - 1;
      _0x34163d.inside = Math.abs(_0xbeedd5) <= 1 && Math.abs(_0x5f0fff) <= 1, _0x34163d.x = f(_0xbeedd5, -1, 1), _0x34163d.y = f(_0x5f0fff, -1, 1);
      let _0x517b65 = _0x4f8d1d.current;
      (_0x517b65.interactive || _0x517b65['animationTyp' + 'e'] === 'hover') && _0x172187();
    }, _0x5ea401 = () => {
      _0x34163d.inside = !1, _0x3641b1.Patcn(_0x172187);
    }, _0xd726c1 = () => {
      _0x22ff10 = 0, _0x172187();
    }, _0x4aeb99 = new ResizeObserver(_0x251e05);
    _0x4aeb99.observe(_0x185790);
    let _0x1a5177 = new IntersectionObserver(_0x19db06 => {
      _0x8d0af0 = _0x19db06.some(_0x374fd9 => _0x374fd9['isIntersecti' + 'ng']), _0x8d0af0 && (_0x22ff10 = 0, _0x3641b1.Patcn(_0x172187));
    });
    return _0x1a5177.observe(_0x185790), window['addEventList' + 'ener']('pointermove', _0x54df45, {
      'passive': !0
    }), window['addEventList' + 'ener']('blur', _0x5ea401), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x5ea401), document['addEventList' + 'ener']('visibilitych' + 'ange', _0xd726c1), _0x251e05(), _0x36fc3d.current = _0x172187, () => {
      cancelAnimationFrame(_0x187dc6), _0x36fc3d.current = null, _0x4aeb99.disconnect(), _0x1a5177.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x54df45), window['removeEventL' + 'istener']('blur', _0x5ea401), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x5ea401), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0xd726c1), _0x3d2240['deleteTextur' + 'e'](_0x20ed13), _0x3d2240['deleteVertex' + 'Array'](_0x564c0d), _0x3d2240['deleteProgra' + 'm'](_0x235474.program), _0x3d2240.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x36fc3d.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x331402, 'className': 'prism' + (_0x54a3e8 ? ' ' + _0x54a3e8: ''), 'style': _0x2f4c1a, ..._0x31c8b3, 'children': (0, i.jsx)(_0x6e2696, {
      'canvasRef': _0x4820ed, 'className': 'prism-canvas'
    })
  });
};
export {
  _ as default
};

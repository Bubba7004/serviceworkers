import {
  r as _0x3937a8, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x59b44f
}
from './shell-Cuk7I4Qz.js';
var r = _0x3937a8(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '\nuniform vec' + '2 uView;\nuni' + 'form float u' + 'Scale;\nunifo' + 'rm float uRo' + 'tation;\nunif' + 'orm float uT' + 'ime;\nuniform' + ' float uWave' + ';\nuniform fl' + 'oat uRipple;' + '\nuniform flo' + 'at uFold;\nun' + 'iform vec2 u' + 'Shift;\nunifo' + 'rm vec4 uPoi' + 'nter;\nunifor' + 'm vec2 uDrag' + ';\nuniform ve' + 'c4 uWaves[4]' + ';\n\nconst flo' + 'at e = 2.718' + '281828459045' + '23536;\n\nfloa' + 't noise(vec2' + ' texCoord) {' + '\n  float G =' + ' e;\n  vec2 r' + ' = (G * sin(' + 'G * texCoord' + '));\n  return' + ' fract(r.x *' + ' r.y * (1.0 ' + '+ texCoord.x' + '));\n}\n\nvec2 ' + 'rotateUvs(ve' + 'c2 uv, float' + ' angle) {\n  ' + 'float c = co' + 's(angle);\n  ' + 'float s = si' + 'n(angle);\n  ' + 'mat2 rot = m' + 'at2(c, -s, s' + ', c);\n  retu' + 'rn rot * uv;' + '\n}\n\nvec2 ben' + 'd(vec2 uv) {' + '\n  vec2 aspe' + 'ct = vec2(uV' + 'iew.x / uVie' + 'w.y, 1.0);\n ' + ' vec2 offset' + ' = (uv - uPo' + 'inter.xy) * ' + 'aspect;\n  fl' + 'oat touch = ' + 'uPointer.z *' + ' exp(-dot(of' + 'fset, offset' + ') / (uPointe' + 'r.w * uPoint' + 'er.w));\n  uv' + ' -= uDrag * ' + 'touch;\n  for' + ' (int i = 0;' + ' i < 4; i++)' + ' {\n    vec4 ' + 'wave = uWave' + 's[i];\n    if' + ' (wave.w <= ' + '0.0) continu' + 'e;\n    vec2 ' + 'q = (uv - wa' + 've.xy) * asp' + 'ect;\n    flo' + 'at dist = le' + 'ngth(q);\n   ' + ' float front' + ' = dist - wa' + 've.z;\n    fl' + 'oat ring = e' + 'xp(-front * ' + 'fron' + ('t * 60.0) * ' + 'wave.w;\n    ' + 'uv += q / ma' + 'x(dist, 0.00' + '01) / aspect' + ' * ring * 0.' + '034 * sin(fr' + 'ont * 34.0);' + '\n  }\n  retur' + 'n uv;\n}\n\nflo' + 'at silk(vec2' + ' vUv) {\n  ve' + 'c2 uv = rota' + 'teUvs(vUv * ' + 'uScale, uRot' + 'ation);\n  ve' + 'c2 tex = uv ' + '* uScale + u' + 'Shift;\n  flo' + 'at tOffset =' + ' uTime;\n  te' + 'x.y += 0.03 ' + '* uWave * si' + 'n(8.0 * tex.' + 'x - tOffset)' + ';\n  return 0' + '.6 + 0.4 * u' + 'Fold * sin(5' + '.0 * (tex.x ' + '+ tex.y + co' + 's(3.0 * tex.' + 'x + 5.0 * te' + 'x.y) + 0.02 ' + '* tOffset) +' + ' uRipple * s' + 'in(20.0 * (t' + 'ex.x + tex.y' + ' - 0.1 * tOf' + 'fset)));\n}\n'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nout vec4 ou' + 'tColor;\n\nvoi' + 'd main() {\n ' + ' vec2 vUv = ' + 'gl_FragCoord' + '.xy / uView;' + '\n  float pat' + 'tern = silk(' + 'bend(vUv));\n' + '  float n = ' + 'clamp((patte' + 'rn - 0.2) / ' + '0.8, 0.0, 1.' + '0);\n  outCol' + 'or = vec4(po' + 'w(n, 6.0), 0' + '.0, 0.0, 1.0' + ');\n}'), c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nuniform sam' + 'pler2D uBloo' + 'm;\nuniform v' + 'ec3 uColor;\n' + 'uniform vec3' + ' uSheenColor' + ';\nuniform fl' + 'oat uNoiseIn' + 'tensity;\nuni' + 'form float u' + 'Depth;\nunifo' + 'rm float uSh' + 'een;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uLightMo' + 'de;\nuniform ' + 'vec3 uLight;' + '\nuniform vec' + '2 uStep;\nuni' + 'form float u' + 'Presence;\nun' + 'iform float ' + 'uFade;\nout v' + 'ec4 outColor' + ';\n\nfloat smo' + 'otherstep01(' + 'float t) {\n ' + ' t = clamp(t' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvec3' + ' softClip(ve' + 'c3 c) {\n  ve' + 'c3 over = ma' + 'x(c - 0.75, ' + '0.0);\n  retu' + 'rn min(c, 0.' + '75) + 0.25 *' + ' (1.0 - exp(' + '-over * 4.0)' + ');\n}\n\nvoid m' + 'ain() {\n  ve' + 'c2 vUv = gl_' + 'FragCoord.xy' + ' / uView;\n  ' + 'vec2 coord =' + ' bend(vUv);\n' + '  float patt' + 'ern = silk(c' + 'oord);\n  flo' + 'at rnd = noi' + 'se(gl_FragCo' + 'ord.xy);\n  f' + 'loat n = cla' + 'mp((pattern ' + '- 0.2) / 0.8' + ', 0.0, 1.0);' + '\n\n  float gx' + ' = silk(coor' + 'd + vec2(uSt' + 'ep.x, 0.0)) ' + '- pattern;\n ' + ' float gy = ' + 'silk(coord +' + ' vec2(0.0, u' + 'Step.y)) - p' + 'attern;\n  ve' + 'c3 normal = ' + 'normalize(ve' + 'c3(-gx * 26.' + '0, -gy * 26.' + '0, 1.0));\n  ' + 'vec3 toLight' + ' = normalize' + '(vec3(uLight' + '.xy, 0.85));' + '\n  float rel' + 'ief = 1.0 + ' + '(dot(normal,' + ' toL' + ('ight) - toLi' + 'ght.z) * 1.8' + ' * uDepth;\n ' + ' vec3 halfwa' + 'y = normaliz' + 'e(toLight + ' + 'vec3(0.0, 0.' + '0, 1.0));\n  ' + 'float gloss ' + '= pow(max(do' + 't(normal, ha' + 'lfway), 0.0)' + ', 48.0) * sm' + 'oothstep(0.2' + '5, 0.85, n);' + '\n  float cre' + 'st = pow(n, ' + '5.0);\n  floa' + 't shine = (g' + 'loss * 0.85 ' + '+ crest * 0.' + '4) * uSheen ' + '* (1.0 + uLi' + 'ght.z * 0.6)' + ';\n\n  float b' + 'loom = 0.0;\n' + '  if (uGlow ' + '> 0.0) {\n   ' + ' bloom += te' + 'xtureLod(uBl' + 'oom, vUv, 1.' + '0).r * 0.35;' + '\n    bloom +' + '= textureLod' + '(uBloom, vUv' + ', 2.0).r * 0' + '.3;\n    bloo' + 'm += texture' + 'Lod(uBloom, ' + 'vUv, 3.0).r ' + '* 0.2;\n    b' + 'loom += text' + 'ureLod(uBloo' + 'm, vUv, 4.0)' + '.r * 0.15;\n ' + ' }\n\n  vec3 r' + 'esult;\n  if ' + '(uLightMode ' + '> 0.5) {\n   ' + ' float fold ' + '= smoothstep' + '(0.28, 0.9, ' + 'pattern);\n  ' + '  float spec' + 'ular = smoot' + 'hstep(0.72, ' + '0.98, patter' + 'n);\n    vec3' + ' shadowColor' + ' = uColor * ' + '(0.72 - 0.12' + ' * uDepth);\n' + '    vec3 bod' + 'yColor = min' + '(uColor * 1.' + '18, vec3(1.0' + '));\n    vec3' + ' lightBase =' + ' mix(shadowC' + 'olor, bodyCo' + 'lor, fold) *' + ' mix(1.0, re' + 'lief, 0.6);\n' + '    lightBas' + 'e = mix(ligh' + 'tBase, vec3(' + '1.0), clamp(' + 'specular * 0' + '.92 + shine ' + '* 0.22 + blo' + 'om * uGlow *' + ' 0.2, 0.0, 1' + '.0));\n    fl' + 'oat ') + ('fineNoise = ' + 'noise(gl_Fra' + 'gCoord.xy * ' + '0.63 + vec2(' + '17.0, 41.0))' + ';\n    float ' + 'grainSignal ' + '= (rnd + fin' + 'eNoise - 1.0' + ');\n    float' + ' grainStreng' + 'th = clamp(u' + 'NoiseIntensi' + 'ty * 0.038, ' + '0.0, 0.16);\n' + '    result =' + ' clamp(light' + 'Base + grain' + 'Signal * gra' + 'inStrength, ' + '0.0, 1.0);\n ' + ' } else {\n  ' + '  float grai' + 'n = rnd / 15' + '.0 * uNoiseI' + 'ntensity;\n  ' + '  float floo' + 'rValue = mix' + '(0.2, 0.03, ' + 'uDepth);\n   ' + ' float curve' + ' = uDepth > ' + '0.0 ? pow(n,' + ' 1.0 + 1.4 *' + ' uDepth) : n' + ';\n    float ' + 'shade = uDep' + 'th > 0.0 ? f' + 'loorValue + ' + '(1.0 - floor' + 'Value) * cur' + 've : pattern' + ';\n    vec3 t' + 'one = mix(uC' + 'olor, pow(uC' + 'olor, vec3(1' + '.45)), (1.0 ' + '- n) * uDept' + 'h);\n    vec3' + ' lit = tone ' + '* shade * re' + 'lief - vec3(' + 'grain);\n    ' + 'vec3 tint = ' + 'mix(uColor, ' + 'uSheenColor,' + ' 0.8);\n    v' + 'ec3 extra = ' + 'tint * (shin' + 'e + bloom * ' + 'uGlow * 0.55' + ');\n    float' + ' blend = cla' + 'mp((uSheen +' + ' uGlow) * 4.' + '0, 0.0, 1.0)' + ';\n    result' + ' = mix(clamp' + '(lit, 0.0, 1' + '.0), clamp(s' + 'oftClip(lit ' + '+ extra), 0.' + '0, 1.0), ble' + 'nd);\n  }\n\n  ' + 'float edge =' + ' uFade * 0.5' + ';\n  float ma' + 'sk = 1.0;\n  ' + 'if (edge > 0' + '.0) {\n    ma' + 'sk = smoothe' + 'rstep01(vUv.' + 'x / edge) * ' + 'smoo') + ('therstep01((' + '1.0 - vUv.x)' + ' / edge);\n  ' + '  mask *= sm' + 'ootherstep01' + '(vUv.y / edg' + 'e) * smoothe' + 'rstep01((1.0' + ' - vUv.y) / ' + 'edge);\n  }\n ' + ' float alpha' + ' = uPresence' + ' * mask;\n  o' + 'utColor = ve' + 'c4(result * ' + 'alpha, alpha' + ');\n}')), l = 2.2, u = 1.6, d = 1.6, f = [-0.55, 0.7], p = Math.hypot(f[0], f[1]), m = (_0x2a1cf0, _0x5d1ecf, _0x3fe273) => Math.min(_0x3fe273, Math.max(_0x5d1ecf, _0x2a1cf0)), h = _0x3c5a85 => _0x3c5a85 * _0x3c5a85 * _0x3c5a85 * (_0x3c5a85 * (_0x3c5a85 * 6 - 15) + 10), g = _0x1fbf37 => {
  const _0x2a0067 = {
    'bDGxj': function(_0x5760ba, _0x33cd8c) {
      return _0x5760ba + _0x33cd8c;
    }, 'WmzGY': function(_0x29fc4e, _0x35b7a9) {
      return _0x29fc4e - _0x35b7a9;
    }
  };
  let _0x889bd5 = Number(_0x1fbf37) || 0;
  if (!_0x889bd5) return[0, 0];
  let _0x366fcc = _0x55dc2c => {
    let _0xeb36c = Math.sin(_0x2a0067.bDGxj(_0x889bd5 * 12.9898, _0x55dc2c * 78.233)) * 43758.5453;
    return _0x2a0067.WmzGY(_0xeb36c - Math.floor(_0xeb36c), 0.5);
  };
  return[_0x366fcc(1) * 6, _0x366fcc(2) * 6];
}, _ = (_0xab45ec, _0x4fd74a, _0x308667) => {
  let _0x2c7438 = _0xab45ec.createShader(_0x4fd74a);
  return _0x2c7438 ? (_0xab45ec.shaderSource(_0x2c7438, _0x308667), _0xab45ec['compileShade' + 'r'](_0x2c7438), _0xab45ec['getShaderPar' + 'ameter'](_0x2c7438, _0xab45ec['COMPILE_STAT' + 'US']) ? _0x2c7438: (_0xab45ec.deleteShader(_0x2c7438), null)): null;
}, v = (_0xab236a, _0x44d318) => {
  const _0x18c1ac = {
    'ICRuY': function(_0x5a121c, _0x6b334f, _0x51747d, _0x39d975) {
      return _0x5a121c(_0x6b334f, _0x51747d, _0x39d975);
    }, 'UpqHO': function(_0x98ef7c, _0x6f427c) {
      return _0x98ef7c || _0x6f427c;
    }
  };
  let _0x20dd82 = _(_0xab236a, _0xab236a['VERTEX_SHADE' + 'R'], a), _0x48d1a6 = _0x18c1ac.ICRuY(_, _0xab236a, _0xab236a['FRAGMENT_SHA' + 'DER'], _0x44d318), _0x2fb063 = _0xab236a['createProgra' + 'm']();
  if (_0x18c1ac.UpqHO(!_0x20dd82, !_0x48d1a6) || !_0x2fb063) return null;
  if (_0xab236a.attachShader(_0x2fb063, _0x20dd82), _0xab236a.attachShader(_0x2fb063, _0x48d1a6), _0xab236a['bindAttribLo' + 'cation'](_0x2fb063, 0, 'aPosition'), _0xab236a.linkProgram(_0x2fb063), _0xab236a.deleteShader(_0x20dd82), _0xab236a.deleteShader(_0x48d1a6), !_0xab236a['getProgramPa' + 'rameter'](_0x2fb063, _0xab236a.LINK_STATUS)) return _0xab236a['deleteProgra' + 'm'](_0x2fb063), null;
  let _0x2c42eb = {}, _0x219758 = _0xab236a['getProgramPa' + 'rameter'](_0x2fb063, _0xab236a['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x3da73b = 0; _0x3da73b < _0x219758; _0x3da73b++) {
    let _0x233a7e = _0xab236a['getActiveUni' + 'form'](_0x2fb063, _0x3da73b);
    _0x233a7e && (_0x2c42eb[_0x233a7e.name.replace(/\[0\]$/, '')] = _0xab236a['getUniformLo' + 'cation'](_0x2fb063, _0x233a7e.name));
  }
  return {
    'program': _0x2fb063, 'uniforms': _0x2c42eb
  };
}, y = ({
  speed: _0x3108e3 = 5, scale: _0xa028bb = 1, color: _0xfa30f5 = '#7B7481', sheenColor: _0x8f729d = '#ffffff', noiseIntensity: _0x20f5cd = 1.5, rotation: _0x554050 = 0, sheen: _0x49c2dc = 0.5, depth: _0x678ffa = 0.5, glow: _0x10da7e = 0.3, ripple: _0x4681f0 = 1, wave: _0x13fd99 = 1, variation: _0x55ab1b = 0, mouseInteraction: _0x5274a9 = !0, interactionStrength: _0x20aa5c = 1, clickRipple: _0x1f9b7f = !0, intro: _0x321e2c = !0, fade: _0x5e3135 = 0, lightMode: _0xa8bdbd = !1, paused: _0x1b4d83 = !1, dpr: _0x1e9606, className: _0x19e7b2 = '', style: _0x24e6fb
}) => {
  const _0x322881 = {
    'AcBxc': function(_0xbea1fa, _0xf64f13) {
      return _0xbea1fa !== _0xf64f13;
    }, 'YxMRu': function(_0x1d95a8, _0x48f517) {
      return _0x1d95a8**_0x48f517;
    }, 'GeQTW': function(_0x238a68, _0x2ae21b) {
      return _0x238a68 - _0x2ae21b;
    }, 'RPFVr': function(_0x4348da, _0x4c7032, _0x2c03be) {
      return _0x4348da(_0x4c7032, _0x2c03be);
    }, 'Iecmk': function(_0x26802a, _0x4e4a16) {
      return _0x26802a * _0x4e4a16;
    }, 'sVtJu': function(_0x3c1208, _0xd0c804) {
      return _0x3c1208 + _0xd0c804;
    }, 'pwELz': function(_0x5cd29d, _0x5ab5db) {
      return _0x5cd29d / _0x5ab5db;
    }, 'lYdzP': function(_0x286751, _0x25069c) {
      return _0x286751 < _0x25069c;
    }, 'sJgUl': function(_0x18a533, _0x4d6256) {
      return _0x18a533 / _0x4d6256;
    }, 'TRhNH': function(_0x19d3ae, _0x1d41b6) {
      return _0x19d3ae * _0x1d41b6;
    }, 'NjJTr': function(_0x5e8c24, _0x59fd4d) {
      return _0x5e8c24 > _0x59fd4d;
    }, 'nIdEK': function(_0x2d62ae, _0x140b3d) {
      return _0x2d62ae > _0x140b3d;
    }, 'wrqLf': function(_0x5e6454, _0x488d7c) {
      return _0x5e6454 + _0x488d7c;
    }, 'llyMY': function(_0x20c3e0, _0x40a4f6) {
      return _0x20c3e0(_0x40a4f6);
    }, 'RHSya': function(_0x267460) {
      return _0x267460();
    }, 'ebwTj': function(_0x475127, _0x1c711b) {
      return _0x475127 >= _0x1c711b;
    }
  };
  let _0x3b6416 = (0, r.useRef)(null), _0x2978dd = (0, r.useRef)(null), _0x129330 = (0, r.useRef)(null), _0x221ea0 = (0, r.useRef)(null);
  return _0x221ea0.current = {
    'speed': _0x3108e3, 'scale': _0xa028bb, 'color': String(_0xfa30f5), 'sheenColor': String(_0x8f729d), 'noiseIntensity': Math.max(0, _0x20f5cd), 'rotation': _0x554050, 'sheen': Math.max(0, _0x49c2dc), 'depth': m(_0x678ffa, 0, 1), 'glow': Math.max(0, _0x10da7e), 'ripple': Math.max(0, _0x4681f0), 'wave': Math.max(0, _0x13fd99), 'variation': _0x55ab1b, 'mouseInteraction': _0x5274a9, 'interactionStrength': Math.max(0, _0x20aa5c), 'clickRipple': _0x1f9b7f, 'intro': _0x321e2c, 'fade': m(_0x5e3135, 0, 1), 'lightMode': _0xa8bdbd, 'paused': _0x1b4d83, 'dpr': _0x1e9606
  }, (0, r.useEffect)(() => {
    const _0x2d7f60 = {
      'aYgal': function(_0x32e50b, _0x1fcf2d) {
        return _0x322881.llyMY(_0x32e50b, _0x1fcf2d);
      }, 'EEMjf': function(_0x3e38b0, _0x413a8f) {
        return _0x3e38b0 * _0x413a8f;
      }, 'jajak': function(_0x8271a2, _0x77dfe6) {
        return _0x8271a2 / _0x77dfe6;
      }, 'DYBQI': function(_0x59c370, _0x408790) {
        return _0x59c370 - _0x408790;
      }, 'LJUbe': function(_0x87cee9, _0x30fbdf) {
        return _0x322881.ebwTj(_0x87cee9, _0x30fbdf);
      }, 'praoe': function(_0x395b94, _0x33edce) {
        return _0x395b94 <= _0x33edce;
      }, 'yFZBE': function(_0xf8ed5, _0x192d44) {
        return _0x322881.llyMY(_0xf8ed5, _0x192d44);
      }
    };
    let _0x1307a6 = _0x3b6416.current, _0xf973d5 = _0x2978dd.current, _0x56c7ed = _0xf973d5?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x1307a6 || !_0xf973d5 || !_0x56c7ed) return;
    let _0x5ac973 = v(_0x56c7ed, s), _0x2d1ead = v(_0x56c7ed, c);
    if (!_0x5ac973 || !_0x2d1ead) return;
    let _0x15d73a = _0x56c7ed.createBuffer(), _0x1576d2 = _0x56c7ed['createVertex' + 'Array']();
    _0x56c7ed['bindVertexAr' + 'ray'](_0x1576d2), _0x56c7ed.bindBuffer(_0x56c7ed.ARRAY_BUFFER, _0x15d73a), _0x56c7ed.bufferData(_0x56c7ed.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x56c7ed.STATIC_DRAW), _0x56c7ed['enableVertex' + 'AttribArray'](0), _0x56c7ed['vertexAttrib' + 'Pointer'](0, 2, _0x56c7ed.FLOAT, !1, 0, 0);
    let _0x5b127a = _0x56c7ed['createTextur' + 'e'](), _0x4a58c0 = _0x56c7ed['createFrameb' + 'uffer'](), _0x56db51 = {
      'width': 0, 'height': 0
    }, _0x31038e = (_0xeb8ed, _0x50768f) => {
      (_0x56db51.width !== _0xeb8ed || _0x322881.AcBxc(_0x56db51.height, _0x50768f)) && (_0x56db51.width = _0xeb8ed, _0x56db51.height = _0x50768f, _0x56c7ed.bindTexture(_0x56c7ed.TEXTURE_2D, _0x5b127a), _0x56c7ed.texImage2D(_0x56c7ed.TEXTURE_2D, 0, _0x56c7ed.RGBA8, _0xeb8ed, _0x50768f, 0, _0x56c7ed.RGBA, _0x56c7ed['UNSIGNED_BYT' + 'E'], null), _0x56c7ed['texParameter' + 'i'](_0x56c7ed.TEXTURE_2D, _0x56c7ed['TEXTURE_MIN_' + 'FILTER'], _0x56c7ed['LINEAR_MIPMA' + 'P_LINEAR']), _0x56c7ed['texParameter' + 'i'](_0x56c7ed.TEXTURE_2D, _0x56c7ed['TEXTURE_MAG_' + 'FILTER'], _0x56c7ed.LINEAR), _0x56c7ed['texParameter' + 'i'](_0x56c7ed.TEXTURE_2D, _0x56c7ed['TEXTURE_WRAP' + '_S'], _0x56c7ed['CLAMP_TO_EDG' + 'E']), _0x56c7ed['texParameter' + 'i'](_0x56c7ed.TEXTURE_2D, _0x56c7ed['TEXTURE_WRAP' + '_T'], _0x56c7ed['CLAMP_TO_EDG' + 'E']), _0x56c7ed['bindFramebuf' + 'fer'](_0x56c7ed.FRAMEBUFFER, _0x4a58c0), _0x56c7ed['framebufferT' + 'exture2D'](_0x56c7ed.FRAMEBUFFER, _0x56c7ed['COLOR_ATTACH' + 'MENT0'], _0x56c7ed.TEXTURE_2D, _0x5b127a, 0));
    }, _0x143f87 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x56ba4c = new Map(), _0x537c05 = _0x3c4703 => {
      if (_0x56ba4c.has(_0x3c4703)) return _0x56ba4c.get(_0x3c4703);
      let _0x53bdef = [1, 1, 1];
      if (_0x143f87) {
        _0x143f87.clearRect(0, 0, 1, 1), _0x143f87.fillStyle = '#ffffff', _0x143f87.fillStyle = _0x3c4703, _0x143f87.fillRect(0, 0, 1, 1);
        let[_0x105c97, _0x16722f, _0x35b76d] = _0x143f87.getImageData(0, 0, 1, 1).data;
        _0x53bdef = [_0x105c97 / 255, _0x16722f / 255, _0x35b76d / 255];
      }
      return _0x56ba4c.set(_0x3c4703, _0x53bdef), _0x53bdef;
    }, _0x579025 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x5c3a47 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x4fbc0b = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x53f186 = [], _0x2282fc = new Float32Array(16), _0x5d2a05 = {
      'flow': 0, 'intro': _0x221ea0.current.intro && !_0x579025 ? 0: 1, 'touch': 0, 'x': 0, 'y': 0, 'dragX': 0, 'dragY': 0, 'lightX': f[0], 'lightY': f[1]
    }, _0x29145a = 0, _0x340691 = 0, _0x45d9a0 = !0, _0x1f8f6f = (_0x46e820, _0x26befe, _0x5bfc7e, _0x310c79, _0x44c9e1) => {
      let[_0x1fbab4, _0x2f9090] = _0x2d7f60.aYgal(g, _0x310c79.variation);
      _0x56c7ed.uniform2f(_0x46e820.uView, _0x26befe, _0x5bfc7e), _0x56c7ed.uniform1f(_0x46e820.uScale, _0x310c79.scale), _0x56c7ed.uniform1f(_0x46e820.uRotation, _0x310c79.rotation), _0x56c7ed.uniform1f(_0x46e820.uTime, _0x5d2a05.flow - u * (1 - _0x44c9e1)), _0x56c7ed.uniform1f(_0x46e820.uWave, _0x310c79.wave), _0x56c7ed.uniform1f(_0x46e820.uRipple, _0x310c79.ripple), _0x56c7ed.uniform1f(_0x46e820.uFold, 0.25 + 0.75 * _0x44c9e1), _0x56c7ed.uniform2f(_0x46e820.uShift, _0x1fbab4, _0x2f9090), _0x56c7ed.uniform4f(_0x46e820.uPointer, _0x5d2a05.x / _0x5c3a47.width, 1 - _0x5d2a05.y / _0x5c3a47.height, _0x5d2a05.touch * _0x310c79['interactionS' + 'trength'], 0.32), _0x56c7ed.uniform2f(_0x46e820.uDrag, _0x5d2a05.dragX, _0x5d2a05.dragY), _0x56c7ed.uniform4fv(_0x46e820.uWaves, _0x2282fc);
    }, _0x5377c4 = () => {
      let _0x1a0435 = _0x221ea0.current, _0x30347d = h(_0x5d2a05.intro), _0x148a30 = 1 - _0x322881.YxMRu(_0x322881.GeQTW(1, _0x5d2a05.intro), 3);
      _0x56c7ed['bindVertexAr' + 'ray'](_0x1576d2), _0x2282fc.fill(0), _0x53f186.slice(-4).forEach((_0x4f1a4c, _0x2827ab) => {
        _0x2282fc.set([_0x4f1a4c.x, _0x4f1a4c.y, _0x2d7f60.EEMjf(_0x4f1a4c.age, 0.6), Math.exp(_0x2d7f60.jajak(-_0x4f1a4c.age, d * 0.45))], _0x2827ab * 4);
      }), _0x1a0435.glow > 0 && (_0x322881.RPFVr(_0x31038e, Math.max(1, Math.round(_0xf973d5.width / 4)), Math.max(1, Math.round(_0xf973d5.height / 4))), _0x56c7ed['bindFramebuf' + 'fer'](_0x56c7ed.FRAMEBUFFER, _0x4a58c0), _0x56c7ed.viewport(0, 0, _0x56db51.width, _0x56db51.height), _0x56c7ed.useProgram(_0x5ac973.program), _0x1f8f6f(_0x5ac973.uniforms, _0x56db51.width, _0x56db51.height, _0x1a0435, _0x30347d), _0x56c7ed.drawArrays(_0x56c7ed.TRIANGLES, 0, 3), _0x56c7ed.bindTexture(_0x56c7ed.TEXTURE_2D, _0x5b127a), _0x56c7ed['generateMipm' + 'ap'](_0x56c7ed.TEXTURE_2D));
      let _0x145142 = _0x2d1ead.uniforms;
      _0x56c7ed['bindFramebuf' + 'fer'](_0x56c7ed.FRAMEBUFFER, null), _0x56c7ed.viewport(0, 0, _0xf973d5.width, _0xf973d5.height), _0x56c7ed.useProgram(_0x2d1ead.program), _0x1f8f6f(_0x145142, _0xf973d5.width, _0xf973d5.height, _0x1a0435, _0x30347d), _0x56c7ed.uniform3fv(_0x145142.uColor, _0x537c05(_0x1a0435.color)), _0x56c7ed.uniform3fv(_0x145142.uSheenColor, _0x537c05(_0x1a0435.sheenColor)), _0x56c7ed.uniform1f(_0x145142['uNoiseIntens' + 'ity'], _0x1a0435['noiseIntensi' + 'ty']), _0x56c7ed.uniform1f(_0x145142.uDepth, _0x1a0435.depth), _0x56c7ed.uniform1f(_0x145142.uSheen, _0x1a0435.sheen), _0x56c7ed.uniform1f(_0x145142.uGlow, _0x1a0435.glow), _0x56c7ed.uniform1f(_0x145142.uLightMode, +!!_0x1a0435.lightMode), _0x56c7ed.uniform3f(_0x145142.uLight, _0x5d2a05.lightX, _0x5d2a05.lightY, _0x5d2a05.touch * _0x1a0435['interactionS' + 'trength']), _0x56c7ed.uniform2f(_0x145142.uStep, _0x5c3a47.ratio / _0xf973d5.width, _0x5c3a47.ratio / _0xf973d5.height), _0x56c7ed.uniform1f(_0x145142.uPresence, _0x148a30), _0x56c7ed.uniform1f(_0x145142.uFade, _0x1a0435.fade), _0x56c7ed['activeTextur' + 'e'](_0x56c7ed.TEXTURE0), _0x56c7ed.bindTexture(_0x56c7ed.TEXTURE_2D, _0x5b127a), _0x56c7ed.uniform1i(_0x145142.uBloom, 0), _0x56c7ed.drawArrays(_0x56c7ed.TRIANGLES, 0, 3);
    }, _0x3c3507 = _0xdb4c32 => {
      if (_0x29145a = 0, !_0x45d9a0 || document.hidden) return;
      let _0x4d0ffb = _0x221ea0.current, _0x49ee18 = _0x340691 ? Math.min(0.05, _0x322881.GeQTW(_0xdb4c32, _0x340691) / 1000): 1 / 60;
      _0x340691 = _0xdb4c32;
      let _0x427ebe = !_0x4d0ffb.paused && !_0x579025 && _0x4d0ffb.speed !== 0;
      _0x427ebe && (_0x5d2a05.flow += _0x322881.Iecmk(_0x49ee18, 0.1) * _0x4d0ffb.speed), !_0x4d0ffb.intro || _0x579025 ? _0x5d2a05.intro = 1: _0x5d2a05.intro < 1 && (_0x5d2a05.intro = Math.min(1, _0x322881.sVtJu(_0x5d2a05.intro, _0x322881.pwELz(_0x49ee18, l))));
      let _0x26f64b = _0x4d0ffb['mouseInterac' + 'tion'] && _0x4fbc0b.inside && !_0x579025;
      _0x26f64b && _0x322881.lYdzP(_0x5d2a05.touch, 0.01) && (_0x5d2a05.x = _0x4fbc0b.x, _0x5d2a05.y = _0x4fbc0b.y);
      let _0x24e25b = 1 - Math.exp(-_0x49ee18 * 10), _0x106d1d = _0x5d2a05.x, _0x4bb0dd = _0x5d2a05.y;
      _0x5d2a05.x += (_0x4fbc0b.x - _0x5d2a05.x) * _0x24e25b, _0x5d2a05.y += (_0x4fbc0b.y - _0x5d2a05.y) * _0x24e25b;
      let _0x58f744 = (_0x5d2a05.x - _0x106d1d) / Math.max(_0x49ee18, 0.001) / _0x5c3a47.height, _0x45b83c = _0x322881.sJgUl((_0x5d2a05.y - _0x4bb0dd) / Math.max(_0x49ee18, 0.001), _0x5c3a47.height), _0x49b325 = 1 - Math.exp(-_0x49ee18 * 4);
      _0x5d2a05.dragX += (m(_0x58f744 * 0.03, -0.06, 0.06) - _0x5d2a05.dragX) * _0x49b325, _0x5d2a05.dragY += _0x322881.Iecmk(m(_0x322881.TRhNH(-_0x45b83c, 0.03), -0.06, 0.06) - _0x5d2a05.dragY, _0x49b325), _0x5d2a05.touch += (+!!_0x26f64b - _0x5d2a05.touch) * (1 - Math.exp(-_0x49ee18 * (_0x26f64b ? 3.5: 1.4)));
      let _0xe17df3 = f[0], _0x5d80d5 = f[1];
      if (_0x26f64b) {
        let _0x248211 = (_0x4fbc0b.x / _0x5c3a47.width - 0.5) * (_0x5c3a47.width / _0x5c3a47.height), _0x592887 = 0.5 - _0x4fbc0b.y / _0x5c3a47.height, _0x34efbb = Math.hypot(_0x248211, _0x592887);
        _0x34efbb > 0.04 ? (_0xe17df3 = _0x248211 / _0x34efbb * p, _0x5d80d5 = _0x322881.TRhNH(_0x592887 / _0x34efbb, p)): (_0xe17df3 = _0x5d2a05.lightX, _0x5d80d5 = _0x5d2a05.lightY);
      }
      let _0xe6462e = 1 - Math.exp(_0x322881.TRhNH(-_0x49ee18, 3));
      _0x5d2a05.lightX += (_0xe17df3 - _0x5d2a05.lightX) * _0xe6462e, _0x5d2a05.lightY += (_0x5d80d5 - _0x5d2a05.lightY) * _0xe6462e;
      for (let _0x1dd0df = _0x53f186.length - 1; _0x1dd0df >= 0; _0x1dd0df--) _0x53f186[_0x1dd0df].age += _0x49ee18, _0x53f186[_0x1dd0df].age > d * 2.5 && _0x53f186.splice(_0x1dd0df, 1);
      _0x5377c4();
      let _0x2bf5a1 = _0x5d2a05.intro < 1 || _0x322881.NjJTr(_0x53f186.length, 0) || _0x322881.nIdEK(Math.abs(+!!_0x26f64b - _0x5d2a05.touch), 0.002) || _0x322881.wrqLf(Math.abs(_0x5d2a05.dragX), Math.abs(_0x5d2a05.dragY)) > 0.0002 || Math.abs(_0x4fbc0b.x - _0x5d2a05.x) + Math.abs(_0x4fbc0b.y - _0x5d2a05.y) > 0.3 || _0x322881.sVtJu(Math.abs(_0x322881.GeQTW(_0xe17df3, _0x5d2a05.lightX)), Math.abs(_0x5d80d5 - _0x5d2a05.lightY)) > 0.001;
      _0x427ebe || _0x2bf5a1 ? _0x29145a = requestAnimationFrame(_0x3c3507): _0x340691 = 0;
    }, _0x101459 = () => {
      !_0x29145a && _0x45d9a0 && !document.hidden && (_0x29145a = _0x322881.llyMY(requestAnimationFrame, _0x3c3507));
    }, _0x1cc8c8 = () => {
      let _0x23cc48 = _0x221ea0.current, _0x211ca5 = Math.max(1, _0x1307a6.clientWidth), _0x2a35d3 = Math.max(1, _0x1307a6.clientHeight), _0x949f0d = Math.min(_0x23cc48.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x5c3a47.width = _0x211ca5, _0x5c3a47.height = _0x2a35d3, _0x5c3a47.ratio = _0x949f0d, _0xf973d5.width = Math.max(1, Math.round(_0x211ca5 * _0x949f0d)), _0xf973d5.height = Math.max(1, Math.round(_0x2a35d3 * _0x949f0d)), _0x29145a || _0x5377c4(), _0x101459();
    }, _0xe0a2a4 = _0x343e91 => {
      let _0x5014eb = _0x1307a6['getBoundingC' + 'lientRect'](), _0x513076 = _0x2d7f60.DYBQI(_0x343e91.clientX, _0x5014eb.left), _0x3fa776 = _0x343e91.clientY - _0x5014eb.top;
      return {
        'x': _0x513076, 'y': _0x3fa776, 'inside': _0x513076 >= 0 && _0x2d7f60.LJUbe(_0x3fa776, 0) && _0x2d7f60.praoe(_0x513076, _0x5014eb.width) && _0x3fa776 <= _0x5014eb.height
      };
    }, _0x16b8d2 = _0x46c41a => {
      let _0x354584 = _0xe0a2a4(_0x46c41a);
      _0x4fbc0b.x = _0x354584.x, _0x4fbc0b.y = _0x354584.y, _0x4fbc0b.inside = _0x354584.inside, _0x101459();
    }, _0x3f71b7 = _0x56597e => {
      if (!_0x221ea0.current.clickRipple || _0x579025) return;
      let _0x22097f = _0x2d7f60.yFZBE(_0xe0a2a4, _0x56597e);
      _0x22097f.inside && (_0x53f186.push({
        'x': _0x22097f.x / _0x5c3a47.width, 'y': 1 - _0x22097f.y / _0x5c3a47.height, 'age': 0
      }), _0x53f186.length > 4 && _0x53f186.shift(), _0x101459());
    }, _0x26099e = () => {
      _0x4fbc0b.inside = !1, _0x101459();
    }, _0x4c3993 = () => {
      _0x340691 = 0, _0x101459();
    }, _0x30476a = new ResizeObserver(_0x1cc8c8);
    _0x30476a.observe(_0x1307a6);
    let _0x48e320 = new IntersectionObserver(_0x3d5ee8 => {
      _0x45d9a0 = _0x3d5ee8.some(_0x30e4e7 => _0x30e4e7['isIntersecti' + 'ng']), _0x45d9a0 && (_0x340691 = 0, _0x101459());
    });
    _0x48e320.observe(_0x1307a6), window['addEventList' + 'ener']('pointermove', _0x16b8d2, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x3f71b7, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x26099e), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x4c3993), _0x1cc8c8();
    let _0x497589 = _0x221ea0.current.dpr;
    return _0x129330.current = () => {
      let _0x290b2c = _0x221ea0.current;
      if (_0x290b2c.dpr !== _0x497589) {
        _0x497589 = _0x290b2c.dpr, _0x322881.RHSya(_0x1cc8c8);
        return;
      }
      _0x29145a || _0x5377c4(), _0x101459();
    }, () => {
      cancelAnimationFrame(_0x29145a), _0x129330.current = null, _0x30476a.disconnect(), _0x48e320.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x16b8d2), window['removeEventL' + 'istener']('pointerdown', _0x3f71b7), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x26099e), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x4c3993), _0x56c7ed['deleteTextur' + 'e'](_0x5b127a), _0x56c7ed['deleteFrameb' + 'uffer'](_0x4a58c0), _0x56c7ed['deleteProgra' + 'm'](_0x5ac973.program), _0x56c7ed['deleteProgra' + 'm'](_0x2d1ead.program), _0x56c7ed.deleteBuffer(_0x15d73a), _0x56c7ed['deleteVertex' + 'Array'](_0x1576d2), _0x56c7ed.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x129330.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x3b6416, 'className': 'silk-contain' + 'er' + (_0x19e7b2 ? ' ' + _0x19e7b2: ''), 'style': _0x24e6fb, 'children': (0, i.jsx)(_0x59b44f, {
      'canvasRef': _0x2978dd, 'className': 'silk-canvas'
    })
  });
};
export {
  y as default
};

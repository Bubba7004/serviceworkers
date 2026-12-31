import {
  i as _0x5eb6c6, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x57ffb1
}
from './shell-1OUqMGnN.js';
var r = _0x5eb6c6(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '\nuniform vec' + '2 uView;\nuni' + 'form float u' + 'Scale;\nunifo' + 'rm float uRo' + 'tation;\nunif' + 'orm float uT' + 'ime;\nuniform' + ' float uWave' + ';\nuniform fl' + 'oat uRipple;' + '\nuniform flo' + 'at uFold;\nun' + 'iform vec2 u' + 'Shift;\nunifo' + 'rm vec4 uPoi' + 'nter;\nunifor' + 'm vec2 uDrag' + ';\nuniform ve' + 'c4 uWaves[4]' + ';\n\nconst flo' + 'at e = 2.718' + '281828459045' + '23536;\n\nfloa' + 't noise(vec2' + ' texCoord) {' + '\n  float G =' + ' e;\n  vec2 r' + ' = (G * sin(' + 'G * texCoord' + '));\n  return' + ' fract(r.x *' + ' r.y * (1.0 ' + '+ texCoord.x' + '));\n}\n\nvec2 ' + 'rotateUvs(ve' + 'c2 uv, float' + ' angle) {\n  ' + 'float c = co' + 's(angle);\n  ' + 'float s = si' + 'n(angle);\n  ' + 'mat2 rot = m' + 'at2(c, -s, s' + ', c);\n  retu' + 'rn rot * uv;' + '\n}\n\nvec2 ben' + 'd(vec2 uv) {' + '\n  vec2 aspe' + 'ct = vec2(uV' + 'iew.x / uVie' + 'w.y, 1.0);\n ' + ' vec2 offset' + ' = (uv - uPo' + 'inter.xy) * ' + 'aspect;\n  fl' + 'oat touch = ' + 'uPointer.z *' + ' exp(-dot(of' + 'fset, offset' + ') / (uPointe' + 'r.w * uPoint' + 'er.w));\n  uv' + ' -= uDrag * ' + 'touch;\n  for' + ' (int i = 0;' + ' i < 4; i++)' + ' {\n    vec4 ' + 'wave = uWave' + 's[i];\n    if' + ' (wave.w <= ' + '0.0) continu' + 'e;\n    vec2 ' + 'q = (uv - wa' + 've.xy) * asp' + 'ect;\n    flo' + 'at dist = le' + 'ngth(q);\n   ' + ' float front' + ' = dist - wa' + 've.z;\n    fl' + 'oat ring = e' + 'xp(-front * ' + 'fron' + ('t * 60.0) * ' + 'wave.w;\n    ' + 'uv += q / ma' + 'x(dist, 0.00' + '01) / aspect' + ' * ring * 0.' + '034 * sin(fr' + 'ont * 34.0);' + '\n  }\n  retur' + 'n uv;\n}\n\nflo' + 'at silk(vec2' + ' vUv) {\n  ve' + 'c2 uv = rota' + 'teUvs(vUv * ' + 'uScale, uRot' + 'ation);\n  ve' + 'c2 tex = uv ' + '* uScale + u' + 'Shift;\n  flo' + 'at tOffset =' + ' uTime;\n  te' + 'x.y += 0.03 ' + '* uWave * si' + 'n(8.0 * tex.' + 'x - tOffset)' + ';\n  return 0' + '.6 + 0.4 * u' + 'Fold * sin(5' + '.0 * (tex.x ' + '+ tex.y + co' + 's(3.0 * tex.' + 'x + 5.0 * te' + 'x.y) + 0.02 ' + '* tOffset) +' + ' uRipple * s' + 'in(20.0 * (t' + 'ex.x + tex.y' + ' - 0.1 * tOf' + 'fset)));\n}\n'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nout vec4 ou' + 'tColor;\n\nvoi' + 'd main() {\n ' + ' vec2 vUv = ' + 'gl_FragCoord' + '.xy / uView;' + '\n  float pat' + 'tern = silk(' + 'bend(vUv));\n' + '  float n = ' + 'clamp((patte' + 'rn - 0.2) / ' + '0.8, 0.0, 1.' + '0);\n  outCol' + 'or = vec4(po' + 'w(n, 6.0), 0' + '.0, 0.0, 1.0' + ');\n}'), c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nuniform sam' + 'pler2D uBloo' + 'm;\nuniform v' + 'ec3 uColor;\n' + 'uniform vec3' + ' uSheenColor' + ';\nuniform fl' + 'oat uNoiseIn' + 'tensity;\nuni' + 'form float u' + 'Depth;\nunifo' + 'rm float uSh' + 'een;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uLightMo' + 'de;\nuniform ' + 'vec3 uLight;' + '\nuniform vec' + '2 uStep;\nuni' + 'form float u' + 'Presence;\nun' + 'iform float ' + 'uFade;\nout v' + 'ec4 outColor' + ';\n\nfloat smo' + 'otherstep01(' + 'float t) {\n ' + ' t = clamp(t' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvec3' + ' softClip(ve' + 'c3 c) {\n  ve' + 'c3 over = ma' + 'x(c - 0.75, ' + '0.0);\n  retu' + 'rn min(c, 0.' + '75) + 0.25 *' + ' (1.0 - exp(' + '-over * 4.0)' + ');\n}\n\nvoid m' + 'ain() {\n  ve' + 'c2 vUv = gl_' + 'FragCoord.xy' + ' / uView;\n  ' + 'vec2 coord =' + ' bend(vUv);\n' + '  float patt' + 'ern = silk(c' + 'oord);\n  flo' + 'at rnd = noi' + 'se(gl_FragCo' + 'ord.xy);\n  f' + 'loat n = cla' + 'mp((pattern ' + '- 0.2) / 0.8' + ', 0.0, 1.0);' + '\n\n  float gx' + ' = silk(coor' + 'd + vec2(uSt' + 'ep.x, 0.0)) ' + '- pattern;\n ' + ' float gy = ' + 'silk(coord +' + ' vec2(0.0, u' + 'Step.y)) - p' + 'attern;\n  ve' + 'c3 normal = ' + 'normalize(ve' + 'c3(-gx * 26.' + '0, -gy * 26.' + '0, 1.0));\n  ' + 'vec3 toLight' + ' = normalize' + '(vec3(uLight' + '.xy, 0.85));' + '\n  float rel' + 'ief = 1.0 + ' + '(dot(normal,' + ' toL' + ('ight) - toLi' + 'ght.z) * 1.8' + ' * uDepth;\n ' + ' vec3 halfwa' + 'y = normaliz' + 'e(toLight + ' + 'vec3(0.0, 0.' + '0, 1.0));\n  ' + 'float gloss ' + '= pow(max(do' + 't(normal, ha' + 'lfway), 0.0)' + ', 48.0) * sm' + 'oothstep(0.2' + '5, 0.85, n);' + '\n  float cre' + 'st = pow(n, ' + '5.0);\n  floa' + 't shine = (g' + 'loss * 0.85 ' + '+ crest * 0.' + '4) * uSheen ' + '* (1.0 + uLi' + 'ght.z * 0.6)' + ';\n\n  float b' + 'loom = 0.0;\n' + '  if (uGlow ' + '> 0.0) {\n   ' + ' bloom += te' + 'xtureLod(uBl' + 'oom, vUv, 1.' + '0).r * 0.35;' + '\n    bloom +' + '= textureLod' + '(uBloom, vUv' + ', 2.0).r * 0' + '.3;\n    bloo' + 'm += texture' + 'Lod(uBloom, ' + 'vUv, 3.0).r ' + '* 0.2;\n    b' + 'loom += text' + 'ureLod(uBloo' + 'm, vUv, 4.0)' + '.r * 0.15;\n ' + ' }\n\n  vec3 r' + 'esult;\n  if ' + '(uLightMode ' + '> 0.5) {\n   ' + ' float fold ' + '= smoothstep' + '(0.28, 0.9, ' + 'pattern);\n  ' + '  float spec' + 'ular = smoot' + 'hstep(0.72, ' + '0.98, patter' + 'n);\n    vec3' + ' shadowColor' + ' = uColor * ' + '(0.72 - 0.12' + ' * uDepth);\n' + '    vec3 bod' + 'yColor = min' + '(uColor * 1.' + '18, vec3(1.0' + '));\n    vec3' + ' lightBase =' + ' mix(shadowC' + 'olor, bodyCo' + 'lor, fold) *' + ' mix(1.0, re' + 'lief, 0.6);\n' + '    lightBas' + 'e = mix(ligh' + 'tBase, vec3(' + '1.0), clamp(' + 'specular * 0' + '.92 + shine ' + '* 0.22 + blo' + 'om * uGlow *' + ' 0.2, 0.0, 1' + '.0));\n    fl' + 'oat ') + ('fineNoise = ' + 'noise(gl_Fra' + 'gCoord.xy * ' + '0.63 + vec2(' + '17.0, 41.0))' + ';\n    float ' + 'grainSignal ' + '= (rnd + fin' + 'eNoise - 1.0' + ');\n    float' + ' grainStreng' + 'th = clamp(u' + 'NoiseIntensi' + 'ty * 0.038, ' + '0.0, 0.16);\n' + '    result =' + ' clamp(light' + 'Base + grain' + 'Signal * gra' + 'inStrength, ' + '0.0, 1.0);\n ' + ' } else {\n  ' + '  float grai' + 'n = rnd / 15' + '.0 * uNoiseI' + 'ntensity;\n  ' + '  float floo' + 'rValue = mix' + '(0.2, 0.03, ' + 'uDepth);\n   ' + ' float curve' + ' = uDepth > ' + '0.0 ? pow(n,' + ' 1.0 + 1.4 *' + ' uDepth) : n' + ';\n    float ' + 'shade = uDep' + 'th > 0.0 ? f' + 'loorValue + ' + '(1.0 - floor' + 'Value) * cur' + 've : pattern' + ';\n    vec3 t' + 'one = mix(uC' + 'olor, pow(uC' + 'olor, vec3(1' + '.45)), (1.0 ' + '- n) * uDept' + 'h);\n    vec3' + ' lit = tone ' + '* shade * re' + 'lief - vec3(' + 'grain);\n    ' + 'vec3 tint = ' + 'mix(uColor, ' + 'uSheenColor,' + ' 0.8);\n    v' + 'ec3 extra = ' + 'tint * (shin' + 'e + bloom * ' + 'uGlow * 0.55' + ');\n    float' + ' blend = cla' + 'mp((uSheen +' + ' uGlow) * 4.' + '0, 0.0, 1.0)' + ';\n    result' + ' = mix(clamp' + '(lit, 0.0, 1' + '.0), clamp(s' + 'oftClip(lit ' + '+ extra), 0.' + '0, 1.0), ble' + 'nd);\n  }\n\n  ' + 'float edge =' + ' uFade * 0.5' + ';\n  float ma' + 'sk = 1.0;\n  ' + 'if (edge > 0' + '.0) {\n    ma' + 'sk = smoothe' + 'rstep01(vUv.' + 'x / edge) * ' + 'smoo') + ('therstep01((' + '1.0 - vUv.x)' + ' / edge);\n  ' + '  mask *= sm' + 'ootherstep01' + '(vUv.y / edg' + 'e) * smoothe' + 'rstep01((1.0' + ' - vUv.y) / ' + 'edge);\n  }\n ' + ' float alpha' + ' = uPresence' + ' * mask;\n  o' + 'utColor = ve' + 'c4(result * ' + 'alpha, alpha' + ');\n}')), l = 2.2, u = 1.6, d = 1.6, f = [-0.55, 0.7], p = Math.hypot(f[0], f[1]), m = (_0x34201f, _0x5037ff, _0x2a53bb) => Math.min(_0x2a53bb, Math.max(_0x5037ff, _0x34201f)), h = _0x4b48e7 => _0x4b48e7 * _0x4b48e7 * _0x4b48e7 * (_0x4b48e7 * (_0x4b48e7 * 6 - 15) + 10), g = _0x20f143 => {
  const _0x218d1a = {
    'SQqQC': function(_0xd9d028, _0x21b7f4) {
      return _0xd9d028 - _0x21b7f4;
    }, 'ygwYE': function(_0x1dcb49, _0x15cce6) {
      return _0x1dcb49 * _0x15cce6;
    }
  };
  let _0x3a0d3a = Number(_0x20f143) || 0;
  if (!_0x3a0d3a) return[0, 0];
  let _0x9a88cf = _0x5c5a08 => {
    let _0x548c0f = Math.sin(_0x3a0d3a * 12.9898 + _0x5c5a08 * 78.233) * 43758.5453;
    return _0x218d1a.SQqQC(_0x548c0f, Math.floor(_0x548c0f)) - 0.5;
  };
  return[_0x9a88cf(1) * 6, _0x218d1a.ygwYE(_0x9a88cf(2), 6)];
}, _ = (_0x4ab07d, _0x9b2bd, _0x4a3654) => {
  let _0x4a6944 = _0x4ab07d.createShader(_0x9b2bd);
  return _0x4a6944 ? (_0x4ab07d.shaderSource(_0x4a6944, _0x4a3654), _0x4ab07d['compileShade' + 'r'](_0x4a6944), _0x4ab07d['getShaderPar' + 'ameter'](_0x4a6944, _0x4ab07d['COMPILE_STAT' + 'US']) ? _0x4a6944: (_0x4ab07d.deleteShader(_0x4a6944), null)): null;
}, v = (_0x5160e1, _0x39a122) => {
  let _0x5d3f26 = _(_0x5160e1, _0x5160e1['VERTEX_SHADE' + 'R'], a), _0x22cb0e = _(_0x5160e1, _0x5160e1['FRAGMENT_SHA' + 'DER'], _0x39a122), _0x25468f = _0x5160e1['createProgra' + 'm']();
  if (!_0x5d3f26 || !_0x22cb0e || !_0x25468f) return null;
  if (_0x5160e1.attachShader(_0x25468f, _0x5d3f26), _0x5160e1.attachShader(_0x25468f, _0x22cb0e), _0x5160e1['bindAttribLo' + 'cation'](_0x25468f, 0, 'aPosition'), _0x5160e1.linkProgram(_0x25468f), _0x5160e1.deleteShader(_0x5d3f26), _0x5160e1.deleteShader(_0x22cb0e), !_0x5160e1['getProgramPa' + 'rameter'](_0x25468f, _0x5160e1.LINK_STATUS)) return _0x5160e1['deleteProgra' + 'm'](_0x25468f), null;
  let _0x206d4f = {}, _0x8084a4 = _0x5160e1['getProgramPa' + 'rameter'](_0x25468f, _0x5160e1['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x332ae1 = 0; _0x332ae1 < _0x8084a4; _0x332ae1++) {
    let _0x490381 = _0x5160e1['getActiveUni' + 'form'](_0x25468f, _0x332ae1);
    _0x490381 && (_0x206d4f[_0x490381.name.replace(/\[0\]$/, '')] = _0x5160e1['getUniformLo' + 'cation'](_0x25468f, _0x490381.name));
  }
  return {
    'program': _0x25468f, 'uniforms': _0x206d4f
  };
}, y = ({
  speed: _0x5d58fc = 5, scale: _0x25e1e1 = 1, color: _0x493749 = '#7B7481', sheenColor: _0x4353f8 = '#ffffff', noiseIntensity: _0x2a806f = 1.5, rotation: _0x2431c1 = 0, sheen: _0x5854d8 = 0.5, depth: _0x25b963 = 0.5, glow: _0x4e2576 = 0.3, ripple: _0x5b972a = 1, wave: _0x1c95a2 = 1, variation: _0xa82ca7 = 0, mouseInteraction: _0x206a8b = !0, interactionStrength: _0x36b8b8 = 1, clickRipple: _0x42d731 = !0, intro: _0x2c9b82 = !0, fade: _0x3f5bb8 = 0, lightMode: _0x1d347e = !1, paused: _0x12596b = !1, dpr: _0x3f18af, className: _0x18cf54 = '', style: _0x2c84fc
}) => {
  const _0x26198a = {
    'KyJke': function(_0xbc3a10, _0x4ed787) {
      return _0xbc3a10 * _0x4ed787;
    }, 'zjXpD': function(_0x2577ad, _0x4499aa) {
      return _0x2577ad - _0x4499aa;
    }, 'SXVRl': function(_0xa8669, _0x175787, _0xb9caa4) {
      return _0xa8669(_0x175787, _0xb9caa4);
    }, 'iUIZo': function(_0x27900a, _0x27e4c9, _0x37dfec, _0xd4b7dd, _0x1732ae, _0x134259) {
      return _0x27900a(_0x27e4c9, _0x37dfec, _0xd4b7dd, _0x1732ae, _0x134259);
    }, 'qjDZL': function(_0x1aacb2, _0x2a4b5c) {
      return _0x1aacb2 / _0x2a4b5c;
    }, 'oHnIL': function(_0x4063e8, _0x4b00ca) {
      return _0x4063e8 && _0x4b00ca;
    }, 'VabZo': function(_0xbbb75c, _0x2ea553) {
      return _0xbbb75c >= _0x2ea553;
    }, 'SDxKv': function(_0x11900f, _0x3c8e9f) {
      return _0x11900f(_0x3c8e9f);
    }, 'JknGV': function(_0xdfe20f, _0x48d89e) {
      return _0xdfe20f > _0x48d89e;
    }, 'AodsE': function(_0x35d26d, _0x5efcfe) {
      return _0x35d26d !== _0x5efcfe;
    }, 'eIVJS': function(_0x27327f, _0xff622a) {
      return _0x27327f > _0xff622a;
    }, 'QQmbz': function(_0x135925, _0x4ae7cc) {
      return _0x135925 || _0x4ae7cc;
    }, 'YDzgX': function(_0x147be0) {
      return _0x147be0();
    }, 'XhMlA': function(_0x1698e6, _0xac5534) {
      return _0x1698e6(_0xac5534);
    }
  };
  let _0x459c85 = (0, r.useRef)(null), _0x594d80 = (0, r.useRef)(null), _0x3f8c9c = (0, r.useRef)(null), _0x4e77f1 = (0, r.useRef)(null);
  return _0x4e77f1.current = {
    'speed': _0x5d58fc, 'scale': _0x25e1e1, 'color': _0x26198a.XhMlA(String, _0x493749), 'sheenColor': String(_0x4353f8), 'noiseIntensity': Math.max(0, _0x2a806f), 'rotation': _0x2431c1, 'sheen': Math.max(0, _0x5854d8), 'depth': m(_0x25b963, 0, 1), 'glow': Math.max(0, _0x4e2576), 'ripple': Math.max(0, _0x5b972a), 'wave': Math.max(0, _0x1c95a2), 'variation': _0xa82ca7, 'mouseInteraction': _0x206a8b, 'interactionStrength': Math.max(0, _0x36b8b8), 'clickRipple': _0x42d731, 'intro': _0x2c9b82, 'fade': m(_0x3f5bb8, 0, 1), 'lightMode': _0x1d347e, 'paused': _0x12596b, 'dpr': _0x3f18af
  }, (0, r.useEffect)(() => {
    const _0x461553 = {
      'NoQqN': function(_0x343bb1, _0x31c47a) {
        return _0x343bb1 / _0x31c47a;
      }, 'xKnpY': function(_0x26852d, _0x5867c8) {
        return _0x26852d / _0x5867c8;
      }, 'peqTr': function(_0x1b622d, _0x3c41ab) {
        return _0x1b622d / _0x3c41ab;
      }, 'Qjits': function(_0x33d660, _0x46e1dc) {
        return _0x26198a.AodsE(_0x33d660, _0x46e1dc);
      }, 'NTJvO': function(_0x46913e, _0x57d379) {
        return _0x26198a.KyJke(_0x46913e, _0x57d379);
      }, 'HBjsc': function(_0x5b325b, _0x2baace) {
        return _0x5b325b / _0x2baace;
      }, 'ZPqwh': function(_0x692574, _0x4c0bc9) {
        return _0x692574 - _0x4c0bc9;
      }, 'dMkqL': function(_0x35ab19, _0xc59503) {
        return _0x26198a.zjXpD(_0x35ab19, _0xc59503);
      }, 'hOkTm': function(_0x16e9b6, _0x3f8b1a) {
        return _0x16e9b6 - _0x3f8b1a;
      }, 'BRDvU': function(_0x412b34, _0x4e6345, _0x2d0e4c, _0x2df149) {
        return _0x412b34(_0x4e6345, _0x2d0e4c, _0x2df149);
      }, 'ZGxwJ': function(_0x3bd4ac, _0x31dcad) {
        return _0x3bd4ac / _0x31dcad;
      }, 'DkgJW': function(_0x4d1d62, _0x4de0d3) {
        return _0x26198a.zjXpD(_0x4d1d62, _0x4de0d3);
      }, 'mhWNr': function(_0x3934c0, _0x11ee63) {
        return _0x26198a.eIVJS(_0x3934c0, _0x11ee63);
      }, 'BNaND': function(_0x5b98ff, _0x3eeeb5) {
        return _0x5b98ff + _0x3eeeb5;
      }, 'Nfosl': function(_0x33081b, _0x514b10) {
        return _0x33081b - _0x514b10;
      }, 'pStAK': function(_0x5ca465, _0x426564) {
        return _0x5ca465 + _0x426564;
      }
    };
    let _0x1b7f67 = _0x459c85.current, _0x41898e = _0x594d80.current, _0x1218ad = _0x41898e?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (_0x26198a.QQmbz(!_0x1b7f67, !_0x41898e) || !_0x1218ad) return;
    let _0x4352b7 = v(_0x1218ad, s), _0x1ec31c = _0x26198a.SXVRl(v, _0x1218ad, c);
    if (!_0x4352b7 || !_0x1ec31c) return;
    let _0x3044f1 = _0x1218ad.createBuffer(), _0xd850f0 = _0x1218ad['createVertex' + 'Array']();
    _0x1218ad['bindVertexAr' + 'ray'](_0xd850f0), _0x1218ad.bindBuffer(_0x1218ad.ARRAY_BUFFER, _0x3044f1), _0x1218ad.bufferData(_0x1218ad.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x1218ad.STATIC_DRAW), _0x1218ad['enableVertex' + 'AttribArray'](0), _0x1218ad['vertexAttrib' + 'Pointer'](0, 2, _0x1218ad.FLOAT, !1, 0, 0);
    let _0x461f95 = _0x1218ad['createTextur' + 'e'](), _0x378fad = _0x1218ad['createFrameb' + 'uffer'](), _0x52f0f8 = {
      'width': 0, 'height': 0
    }, _0x1a5a97 = (_0x23dcd5, _0x5226a7) => {
      (_0x52f0f8.width !== _0x23dcd5 || _0x52f0f8.height !== _0x5226a7) && (_0x52f0f8.width = _0x23dcd5, _0x52f0f8.height = _0x5226a7, _0x1218ad.bindTexture(_0x1218ad.TEXTURE_2D, _0x461f95), _0x1218ad.texImage2D(_0x1218ad.TEXTURE_2D, 0, _0x1218ad.RGBA8, _0x23dcd5, _0x5226a7, 0, _0x1218ad.RGBA, _0x1218ad['UNSIGNED_BYT' + 'E'], null), _0x1218ad['texParameter' + 'i'](_0x1218ad.TEXTURE_2D, _0x1218ad['TEXTURE_MIN_' + 'FILTER'], _0x1218ad['LINEAR_MIPMA' + 'P_LINEAR']), _0x1218ad['texParameter' + 'i'](_0x1218ad.TEXTURE_2D, _0x1218ad['TEXTURE_MAG_' + 'FILTER'], _0x1218ad.LINEAR), _0x1218ad['texParameter' + 'i'](_0x1218ad.TEXTURE_2D, _0x1218ad['TEXTURE_WRAP' + '_S'], _0x1218ad['CLAMP_TO_EDG' + 'E']), _0x1218ad['texParameter' + 'i'](_0x1218ad.TEXTURE_2D, _0x1218ad['TEXTURE_WRAP' + '_T'], _0x1218ad['CLAMP_TO_EDG' + 'E']), _0x1218ad['bindFramebuf' + 'fer'](_0x1218ad.FRAMEBUFFER, _0x378fad), _0x1218ad['framebufferT' + 'exture2D'](_0x1218ad.FRAMEBUFFER, _0x1218ad['COLOR_ATTACH' + 'MENT0'], _0x1218ad.TEXTURE_2D, _0x461f95, 0));
    }, _0x579dbf = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x43add2 = new Map(), _0x27e0a1 = _0x311de9 => {
      if (_0x43add2.has(_0x311de9)) return _0x43add2.get(_0x311de9);
      let _0x23e68f = [1, 1, 1];
      if (_0x579dbf) {
        _0x579dbf.clearRect(0, 0, 1, 1), _0x579dbf.fillStyle = '#ffffff', _0x579dbf.fillStyle = _0x311de9, _0x579dbf.fillRect(0, 0, 1, 1);
        let[_0x12514f, _0x82c9f9, _0x1209b3] = _0x579dbf.getImageData(0, 0, 1, 1).data;
        _0x23e68f = [_0x12514f / 255, _0x461553.NoQqN(_0x82c9f9, 255), _0x461553.xKnpY(_0x1209b3, 255)];
      }
      return _0x43add2.set(_0x311de9, _0x23e68f), _0x23e68f;
    }, _0x53c6dc = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x4c1481 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x5e751d = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x2960e1 = [], _0x223b88 = new Float32Array(16), _0xde9805 = {
      'flow': 0, 'intro': _0x4e77f1.current.intro && !_0x53c6dc ? 0: 1, 'touch': 0, 'x': 0, 'y': 0, 'dragX': 0, 'dragY': 0, 'lightX': f[0], 'lightY': f[1]
    }, _0x141ce0 = 0, _0xf78a29 = 0, _0x4927ed = !0, _0x2b7c83 = (_0x3cc95b, _0x547071, _0x2827ba, _0x1834a2, _0x13e964) => {
      let[_0x21d377, _0x4fdc29] = g(_0x1834a2.variation);
      _0x1218ad.uniform2f(_0x3cc95b.uView, _0x547071, _0x2827ba), _0x1218ad.uniform1f(_0x3cc95b.uScale, _0x1834a2.scale), _0x1218ad.uniform1f(_0x3cc95b.uRotation, _0x1834a2.rotation), _0x1218ad.uniform1f(_0x3cc95b.uTime, _0xde9805.flow - u * (1 - _0x13e964)), _0x1218ad.uniform1f(_0x3cc95b.uWave, _0x1834a2.wave), _0x1218ad.uniform1f(_0x3cc95b.uRipple, _0x1834a2.ripple), _0x1218ad.uniform1f(_0x3cc95b.uFold, 0.25 + _0x26198a.KyJke(0.75, _0x13e964)), _0x1218ad.uniform2f(_0x3cc95b.uShift, _0x21d377, _0x4fdc29), _0x1218ad.uniform4f(_0x3cc95b.uPointer, _0xde9805.x / _0x4c1481.width, _0x26198a.zjXpD(1, _0xde9805.y / _0x4c1481.height), _0xde9805.touch * _0x1834a2['interactionS' + 'trength'], 0.32), _0x1218ad.uniform2f(_0x3cc95b.uDrag, _0xde9805.dragX, _0xde9805.dragY), _0x1218ad.uniform4fv(_0x3cc95b.uWaves, _0x223b88);
    }, _0x23d14b = () => {
      let _0x5da148 = _0x4e77f1.current, _0x2b396f = h(_0xde9805.intro), _0x2e81d8 = 1 - (1 - _0xde9805.intro)**3;
      _0x1218ad['bindVertexAr' + 'ray'](_0xd850f0), _0x223b88.fill(0), _0x2960e1.slice(-4).forEach((_0xe9f83b, _0x26d501) => {
        _0x223b88.set([_0xe9f83b.x, _0xe9f83b.y, _0xe9f83b.age * 0.6, Math.exp(-_0xe9f83b.age / (d * 0.45))], _0x26d501 * 4);
      }), _0x5da148.glow > 0 && (_0x26198a.SXVRl(_0x1a5a97, Math.max(1, Math.round(_0x41898e.width / 4)), Math.max(1, Math.round(_0x41898e.height / 4))), _0x1218ad['bindFramebuf' + 'fer'](_0x1218ad.FRAMEBUFFER, _0x378fad), _0x1218ad.viewport(0, 0, _0x52f0f8.width, _0x52f0f8.height), _0x1218ad.useProgram(_0x4352b7.program), _0x26198a.iUIZo(_0x2b7c83, _0x4352b7.uniforms, _0x52f0f8.width, _0x52f0f8.height, _0x5da148, _0x2b396f), _0x1218ad.drawArrays(_0x1218ad.TRIANGLES, 0, 3), _0x1218ad.bindTexture(_0x1218ad.TEXTURE_2D, _0x461f95), _0x1218ad['generateMipm' + 'ap'](_0x1218ad.TEXTURE_2D));
      let _0x74f222 = _0x1ec31c.uniforms;
      _0x1218ad['bindFramebuf' + 'fer'](_0x1218ad.FRAMEBUFFER, null), _0x1218ad.viewport(0, 0, _0x41898e.width, _0x41898e.height), _0x1218ad.useProgram(_0x1ec31c.program), _0x2b7c83(_0x74f222, _0x41898e.width, _0x41898e.height, _0x5da148, _0x2b396f), _0x1218ad.uniform3fv(_0x74f222.uColor, _0x27e0a1(_0x5da148.color)), _0x1218ad.uniform3fv(_0x74f222.uSheenColor, _0x27e0a1(_0x5da148.sheenColor)), _0x1218ad.uniform1f(_0x74f222['uNoiseIntens' + 'ity'], _0x5da148['noiseIntensi' + 'ty']), _0x1218ad.uniform1f(_0x74f222.uDepth, _0x5da148.depth), _0x1218ad.uniform1f(_0x74f222.uSheen, _0x5da148.sheen), _0x1218ad.uniform1f(_0x74f222.uGlow, _0x5da148.glow), _0x1218ad.uniform1f(_0x74f222.uLightMode, +!!_0x5da148.lightMode), _0x1218ad.uniform3f(_0x74f222.uLight, _0xde9805.lightX, _0xde9805.lightY, _0xde9805.touch * _0x5da148['interactionS' + 'trength']), _0x1218ad.uniform2f(_0x74f222.uStep, _0x26198a.qjDZL(_0x4c1481.ratio, _0x41898e.width), _0x4c1481.ratio / _0x41898e.height), _0x1218ad.uniform1f(_0x74f222.uPresence, _0x2e81d8), _0x1218ad.uniform1f(_0x74f222.uFade, _0x5da148.fade), _0x1218ad['activeTextur' + 'e'](_0x1218ad.TEXTURE0), _0x1218ad.bindTexture(_0x1218ad.TEXTURE_2D, _0x461f95), _0x1218ad.uniform1i(_0x74f222.uBloom, 0), _0x1218ad.drawArrays(_0x1218ad.TRIANGLES, 0, 3);
    }, _0x31e2bf = _0x2d4ce7 => {
      if (_0x141ce0 = 0, !_0x4927ed || document.hidden) return;
      let _0x5bab42 = _0x4e77f1.current, _0x18670e = _0xf78a29 ? Math.min(0.05, _0x461553.peqTr(_0x2d4ce7 - _0xf78a29, 1000)): 1 / 60;
      _0xf78a29 = _0x2d4ce7;
      let _0x42ebc8 = !_0x5bab42.paused && !_0x53c6dc && _0x461553.Qjits(_0x5bab42.speed, 0);
      _0x42ebc8 && (_0xde9805.flow += _0x461553.NTJvO(_0x18670e, 0.1) * _0x5bab42.speed), !_0x5bab42.intro || _0x53c6dc ? _0xde9805.intro = 1: _0xde9805.intro < 1 && (_0xde9805.intro = Math.min(1, _0xde9805.intro + _0x461553.HBjsc(_0x18670e, l)));
      let _0x615cf0 = _0x5bab42['mouseInterac' + 'tion'] && _0x5e751d.inside && !_0x53c6dc;
      _0x615cf0 && _0xde9805.touch < 0.01 && (_0xde9805.x = _0x5e751d.x, _0xde9805.y = _0x5e751d.y);
      let _0x5d0e84 = _0x461553.ZPqwh(1, Math.exp(-_0x18670e * 10)), _0x223365 = _0xde9805.x, _0xf3c2d5 = _0xde9805.y;
      _0xde9805.x += _0x461553.dMkqL(_0x5e751d.x, _0xde9805.x) * _0x5d0e84, _0xde9805.y += _0x461553.hOkTm(_0x5e751d.y, _0xde9805.y) * _0x5d0e84;
      let _0x37c229 = _0x461553.NoQqN(_0xde9805.x - _0x223365, Math.max(_0x18670e, 0.001)) / _0x4c1481.height, _0xca57cd = _0x461553.xKnpY(_0x461553.dMkqL(_0xde9805.y, _0xf3c2d5) / Math.max(_0x18670e, 0.001), _0x4c1481.height), _0x1b3fe8 = 1 - Math.exp(-_0x18670e * 4);
      _0xde9805.dragX += (_0x461553.BRDvU(m, _0x37c229 * 0.03, -0.06, 0.06) - _0xde9805.dragX) * _0x1b3fe8, _0xde9805.dragY += (m(-_0xca57cd * 0.03, -0.06, 0.06) - _0xde9805.dragY) * _0x1b3fe8, _0xde9805.touch += (+!!_0x615cf0 - _0xde9805.touch) * (1 - Math.exp(_0x461553.NTJvO(-_0x18670e, _0x615cf0 ? 3.5: 1.4)));
      let _0x11dcf6 = f[0], _0x3a6741 = f[1];
      if (_0x615cf0) {
        let _0x187339 = (_0x5e751d.x / _0x4c1481.width - 0.5) * (_0x4c1481.width / _0x4c1481.height), _0x17143c = 0.5 - _0x461553.ZGxwJ(_0x5e751d.y, _0x4c1481.height), _0x4dd86e = Math.hypot(_0x187339, _0x17143c);
        _0x4dd86e > 0.04 ? (_0x11dcf6 = _0x187339 / _0x4dd86e * p, _0x3a6741 = _0x17143c / _0x4dd86e * p): (_0x11dcf6 = _0xde9805.lightX, _0x3a6741 = _0xde9805.lightY);
      }
      let _0x178f48 = 1 - Math.exp(-_0x18670e * 3);
      _0xde9805.lightX += (_0x11dcf6 - _0xde9805.lightX) * _0x178f48, _0xde9805.lightY += _0x461553.DkgJW(_0x3a6741, _0xde9805.lightY) * _0x178f48;
      for (let _0x42a75b = _0x2960e1.length - 1; _0x42a75b >= 0; _0x42a75b--) _0x2960e1[_0x42a75b].age += _0x18670e, _0x461553.mhWNr(_0x2960e1[_0x42a75b].age, d * 2.5) && _0x2960e1.splice(_0x42a75b, 1);
      _0x23d14b();
      let _0x5e35a2 = _0xde9805.intro < 1 || _0x461553.mhWNr(_0x2960e1.length, 0) || Math.abs(+!!_0x615cf0 - _0xde9805.touch) > 0.002 || Math.abs(_0xde9805.dragX) + Math.abs(_0xde9805.dragY) > 0.0002 || _0x461553.BNaND(Math.abs(_0x5e751d.x - _0xde9805.x), Math.abs(_0x461553.Nfosl(_0x5e751d.y, _0xde9805.y))) > 0.3 || _0x461553.pStAK(Math.abs(_0x11dcf6 - _0xde9805.lightX), Math.abs(_0x3a6741 - _0xde9805.lightY)) > 0.001;
      _0x42ebc8 || _0x5e35a2 ? _0x141ce0 = requestAnimationFrame(_0x31e2bf): _0xf78a29 = 0;
    }, _0x2b6476 = () => {
      _0x26198a.oHnIL(!_0x141ce0, _0x4927ed) && !document.hidden && (_0x141ce0 = requestAnimationFrame(_0x31e2bf));
    }, _0x2560b2 = () => {
      let _0x52131a = _0x4e77f1.current, _0x1b5558 = Math.max(1, _0x1b7f67.clientWidth), _0x389204 = Math.max(1, _0x1b7f67.clientHeight), _0x686fa4 = Math.min(_0x52131a.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x4c1481.width = _0x1b5558, _0x4c1481.height = _0x389204, _0x4c1481.ratio = _0x686fa4, _0x41898e.width = Math.max(1, Math.round(_0x1b5558 * _0x686fa4)), _0x41898e.height = Math.max(1, Math.round(_0x461553.NTJvO(_0x389204, _0x686fa4))), _0x141ce0 || _0x23d14b(), _0x2b6476();
    }, _0x41865d = _0x1bf524 => {
      let _0x1f7b5e = _0x1b7f67['getBoundingC' + 'lientRect'](), _0x1c97ab = _0x1bf524.clientX - _0x1f7b5e.left, _0x12f71b = _0x1bf524.clientY - _0x1f7b5e.top;
      return {
        'x': _0x1c97ab, 'y': _0x12f71b, 'inside': _0x26198a.VabZo(_0x1c97ab, 0) && _0x12f71b >= 0 && _0x1c97ab <= _0x1f7b5e.width && _0x12f71b <= _0x1f7b5e.height
      };
    }, _0x48b1e1 = _0xd4733b => {
      let _0x555901 = _0x41865d(_0xd4733b);
      _0x5e751d.x = _0x555901.x, _0x5e751d.y = _0x555901.y, _0x5e751d.inside = _0x555901.inside, _0x2b6476();
    }, _0x386d64 = _0x478632 => {
      if (!_0x4e77f1.current.clickRipple || _0x53c6dc) return;
      let _0x357a6a = _0x26198a.SDxKv(_0x41865d, _0x478632);
      _0x357a6a.inside && (_0x2960e1.push({
        'x': _0x357a6a.x / _0x4c1481.width, 'y': _0x26198a.zjXpD(1, _0x357a6a.y / _0x4c1481.height), 'age': 0
      }), _0x26198a.JknGV(_0x2960e1.length, 4) && _0x2960e1.shift(), _0x2b6476());
    }, _0x3ccc92 = () => {
      _0x5e751d.inside = !1, _0x2b6476();
    }, _0x2a38a8 = () => {
      _0xf78a29 = 0, _0x2b6476();
    }, _0x1368af = new ResizeObserver(_0x2560b2);
    _0x1368af.observe(_0x1b7f67);
    let _0x51972a = new IntersectionObserver(_0x303bd5 => {
      _0x4927ed = _0x303bd5.some(_0x56bfe0 => _0x56bfe0['isIntersecti' + 'ng']), _0x4927ed && (_0xf78a29 = 0, _0x2b6476());
    });
    _0x51972a.observe(_0x1b7f67), window['addEventList' + 'ener']('pointermove', _0x48b1e1, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x386d64, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x3ccc92), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x2a38a8), _0x26198a.YDzgX(_0x2560b2);
    let _0x3e31ae = _0x4e77f1.current.dpr;
    return _0x3f8c9c.current = () => {
      let _0x429844 = _0x4e77f1.current;
      if (_0x429844.dpr !== _0x3e31ae) {
        _0x3e31ae = _0x429844.dpr, _0x2560b2();
        return;
      }
      _0x141ce0 || _0x23d14b(), _0x2b6476();
    }, () => {
      cancelAnimationFrame(_0x141ce0), _0x3f8c9c.current = null, _0x1368af.disconnect(), _0x51972a.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x48b1e1), window['removeEventL' + 'istener']('pointerdown', _0x386d64), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x3ccc92), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x2a38a8), _0x1218ad['deleteTextur' + 'e'](_0x461f95), _0x1218ad['deleteFrameb' + 'uffer'](_0x378fad), _0x1218ad['deleteProgra' + 'm'](_0x4352b7.program), _0x1218ad['deleteProgra' + 'm'](_0x1ec31c.program), _0x1218ad.deleteBuffer(_0x3044f1), _0x1218ad['deleteVertex' + 'Array'](_0xd850f0), _0x1218ad.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x3f8c9c.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x459c85, 'className': 'silk-contain' + 'er' + (_0x18cf54 ? ' ' + _0x18cf54: ''), 'style': _0x2c84fc, 'children': (0, i.jsx)(_0x57ffb1, {
      'canvasRef': _0x594d80, 'className': 'silk-canvas'
    })
  });
};
export {
  y as default
};

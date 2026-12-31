import {
  i as _0x5ee873, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x3c10bf
}
from './shell-DFEDs_Hm.js';
var r = _0x5ee873(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '\nuniform vec' + '2 uView;\nuni' + 'form float u' + 'Scale;\nunifo' + 'rm float uRo' + 'tation;\nunif' + 'orm float uT' + 'ime;\nuniform' + ' float uWave' + ';\nuniform fl' + 'oat uRipple;' + '\nuniform flo' + 'at uFold;\nun' + 'iform vec2 u' + 'Shift;\nunifo' + 'rm vec4 uPoi' + 'nter;\nunifor' + 'm vec2 uDrag' + ';\nuniform ve' + 'c4 uWaves[4]' + ';\n\nconst flo' + 'at e = 2.718' + '281828459045' + '23536;\n\nfloa' + 't noise(vec2' + ' texCoord) {' + '\n  float G =' + ' e;\n  vec2 r' + ' = (G * sin(' + 'G * texCoord' + '));\n  return' + ' fract(r.x *' + ' r.y * (1.0 ' + '+ texCoord.x' + '));\n}\n\nvec2 ' + 'rotateUvs(ve' + 'c2 uv, float' + ' angle) {\n  ' + 'float c = co' + 's(angle);\n  ' + 'float s = si' + 'n(angle);\n  ' + 'mat2 rot = m' + 'at2(c, -s, s' + ', c);\n  retu' + 'rn rot * uv;' + '\n}\n\nvec2 ben' + 'd(vec2 uv) {' + '\n  vec2 aspe' + 'ct = vec2(uV' + 'iew.x / uVie' + 'w.y, 1.0);\n ' + ' vec2 offset' + ' = (uv - uPo' + 'inter.xy) * ' + 'aspect;\n  fl' + 'oat touch = ' + 'uPointer.z *' + ' exp(-dot(of' + 'fset, offset' + ') / (uPointe' + 'r.w * uPoint' + 'er.w));\n  uv' + ' -= uDrag * ' + 'touch;\n  for' + ' (int i = 0;' + ' i < 4; i++)' + ' {\n    vec4 ' + 'wave = uWave' + 's[i];\n    if' + ' (wave.w <= ' + '0.0) continu' + 'e;\n    vec2 ' + 'q = (uv - wa' + 've.xy) * asp' + 'ect;\n    flo' + 'at dist = le' + 'ngth(q);\n   ' + ' float front' + ' = dist - wa' + 've.z;\n    fl' + 'oat ring = e' + 'xp(-front * ' + 'fron' + ('t * 60.0) * ' + 'wave.w;\n    ' + 'uv += q / ma' + 'x(dist, 0.00' + '01) / aspect' + ' * ring * 0.' + '034 * sin(fr' + 'ont * 34.0);' + '\n  }\n  retur' + 'n uv;\n}\n\nflo' + 'at silk(vec2' + ' vUv) {\n  ve' + 'c2 uv = rota' + 'teUvs(vUv * ' + 'uScale, uRot' + 'ation);\n  ve' + 'c2 tex = uv ' + '* uScale + u' + 'Shift;\n  flo' + 'at tOffset =' + ' uTime;\n  te' + 'x.y += 0.03 ' + '* uWave * si' + 'n(8.0 * tex.' + 'x - tOffset)' + ';\n  return 0' + '.6 + 0.4 * u' + 'Fold * sin(5' + '.0 * (tex.x ' + '+ tex.y + co' + 's(3.0 * tex.' + 'x + 5.0 * te' + 'x.y) + 0.02 ' + '* tOffset) +' + ' uRipple * s' + 'in(20.0 * (t' + 'ex.x + tex.y' + ' - 0.1 * tOf' + 'fset)));\n}\n'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nout vec4 ou' + 'tColor;\n\nvoi' + 'd main() {\n ' + ' vec2 vUv = ' + 'gl_FragCoord' + '.xy / uView;' + '\n  float pat' + 'tern = silk(' + 'bend(vUv));\n' + '  float n = ' + 'clamp((patte' + 'rn - 0.2) / ' + '0.8, 0.0, 1.' + '0);\n  outCol' + 'or = vec4(po' + 'w(n, 6.0), 0' + '.0, 0.0, 1.0' + ');\n}'), c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n' + o + ('\nuniform sam' + 'pler2D uBloo' + 'm;\nuniform v' + 'ec3 uColor;\n' + 'uniform vec3' + ' uSheenColor' + ';\nuniform fl' + 'oat uNoiseIn' + 'tensity;\nuni' + 'form float u' + 'Depth;\nunifo' + 'rm float uSh' + 'een;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uLightMo' + 'de;\nuniform ' + 'vec3 uLight;' + '\nuniform vec' + '2 uStep;\nuni' + 'form float u' + 'Presence;\nun' + 'iform float ' + 'uFade;\nout v' + 'ec4 outColor' + ';\n\nfloat smo' + 'otherstep01(' + 'float t) {\n ' + ' t = clamp(t' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvec3' + ' softClip(ve' + 'c3 c) {\n  ve' + 'c3 over = ma' + 'x(c - 0.75, ' + '0.0);\n  retu' + 'rn min(c, 0.' + '75) + 0.25 *' + ' (1.0 - exp(' + '-over * 4.0)' + ');\n}\n\nvoid m' + 'ain() {\n  ve' + 'c2 vUv = gl_' + 'FragCoord.xy' + ' / uView;\n  ' + 'vec2 coord =' + ' bend(vUv);\n' + '  float patt' + 'ern = silk(c' + 'oord);\n  flo' + 'at rnd = noi' + 'se(gl_FragCo' + 'ord.xy);\n  f' + 'loat n = cla' + 'mp((pattern ' + '- 0.2) / 0.8' + ', 0.0, 1.0);' + '\n\n  float gx' + ' = silk(coor' + 'd + vec2(uSt' + 'ep.x, 0.0)) ' + '- pattern;\n ' + ' float gy = ' + 'silk(coord +' + ' vec2(0.0, u' + 'Step.y)) - p' + 'attern;\n  ve' + 'c3 normal = ' + 'normalize(ve' + 'c3(-gx * 26.' + '0, -gy * 26.' + '0, 1.0));\n  ' + 'vec3 toLight' + ' = normalize' + '(vec3(uLight' + '.xy, 0.85));' + '\n  float rel' + 'ief = 1.0 + ' + '(dot(normal,' + ' toL' + ('ight) - toLi' + 'ght.z) * 1.8' + ' * uDepth;\n ' + ' vec3 halfwa' + 'y = normaliz' + 'e(toLight + ' + 'vec3(0.0, 0.' + '0, 1.0));\n  ' + 'float gloss ' + '= pow(max(do' + 't(normal, ha' + 'lfway), 0.0)' + ', 48.0) * sm' + 'oothstep(0.2' + '5, 0.85, n);' + '\n  float cre' + 'st = pow(n, ' + '5.0);\n  floa' + 't shine = (g' + 'loss * 0.85 ' + '+ crest * 0.' + '4) * uSheen ' + '* (1.0 + uLi' + 'ght.z * 0.6)' + ';\n\n  float b' + 'loom = 0.0;\n' + '  if (uGlow ' + '> 0.0) {\n   ' + ' bloom += te' + 'xtureLod(uBl' + 'oom, vUv, 1.' + '0).r * 0.35;' + '\n    bloom +' + '= textureLod' + '(uBloom, vUv' + ', 2.0).r * 0' + '.3;\n    bloo' + 'm += texture' + 'Lod(uBloom, ' + 'vUv, 3.0).r ' + '* 0.2;\n    b' + 'loom += text' + 'ureLod(uBloo' + 'm, vUv, 4.0)' + '.r * 0.15;\n ' + ' }\n\n  vec3 r' + 'esult;\n  if ' + '(uLightMode ' + '> 0.5) {\n   ' + ' float fold ' + '= smoothstep' + '(0.28, 0.9, ' + 'pattern);\n  ' + '  float spec' + 'ular = smoot' + 'hstep(0.72, ' + '0.98, patter' + 'n);\n    vec3' + ' shadowColor' + ' = uColor * ' + '(0.72 - 0.12' + ' * uDepth);\n' + '    vec3 bod' + 'yColor = min' + '(uColor * 1.' + '18, vec3(1.0' + '));\n    vec3' + ' lightBase =' + ' mix(shadowC' + 'olor, bodyCo' + 'lor, fold) *' + ' mix(1.0, re' + 'lief, 0.6);\n' + '    lightBas' + 'e = mix(ligh' + 'tBase, vec3(' + '1.0), clamp(' + 'specular * 0' + '.92 + shine ' + '* 0.22 + blo' + 'om * uGlow *' + ' 0.2, 0.0, 1' + '.0));\n    fl' + 'oat ') + ('fineNoise = ' + 'noise(gl_Fra' + 'gCoord.xy * ' + '0.63 + vec2(' + '17.0, 41.0))' + ';\n    float ' + 'grainSignal ' + '= (rnd + fin' + 'eNoise - 1.0' + ');\n    float' + ' grainStreng' + 'th = clamp(u' + 'NoiseIntensi' + 'ty * 0.038, ' + '0.0, 0.16);\n' + '    result =' + ' clamp(light' + 'Base + grain' + 'Signal * gra' + 'inStrength, ' + '0.0, 1.0);\n ' + ' } else {\n  ' + '  float grai' + 'n = rnd / 15' + '.0 * uNoiseI' + 'ntensity;\n  ' + '  float floo' + 'rValue = mix' + '(0.2, 0.03, ' + 'uDepth);\n   ' + ' float curve' + ' = uDepth > ' + '0.0 ? pow(n,' + ' 1.0 + 1.4 *' + ' uDepth) : n' + ';\n    float ' + 'shade = uDep' + 'th > 0.0 ? f' + 'loorValue + ' + '(1.0 - floor' + 'Value) * cur' + 've : pattern' + ';\n    vec3 t' + 'one = mix(uC' + 'olor, pow(uC' + 'olor, vec3(1' + '.45)), (1.0 ' + '- n) * uDept' + 'h);\n    vec3' + ' lit = tone ' + '* shade * re' + 'lief - vec3(' + 'grain);\n    ' + 'vec3 tint = ' + 'mix(uColor, ' + 'uSheenColor,' + ' 0.8);\n    v' + 'ec3 extra = ' + 'tint * (shin' + 'e + bloom * ' + 'uGlow * 0.55' + ');\n    float' + ' blend = cla' + 'mp((uSheen +' + ' uGlow) * 4.' + '0, 0.0, 1.0)' + ';\n    result' + ' = mix(clamp' + '(lit, 0.0, 1' + '.0), clamp(s' + 'oftClip(lit ' + '+ extra), 0.' + '0, 1.0), ble' + 'nd);\n  }\n\n  ' + 'float edge =' + ' uFade * 0.5' + ';\n  float ma' + 'sk = 1.0;\n  ' + 'if (edge > 0' + '.0) {\n    ma' + 'sk = smoothe' + 'rstep01(vUv.' + 'x / edge) * ' + 'smoo') + ('therstep01((' + '1.0 - vUv.x)' + ' / edge);\n  ' + '  mask *= sm' + 'ootherstep01' + '(vUv.y / edg' + 'e) * smoothe' + 'rstep01((1.0' + ' - vUv.y) / ' + 'edge);\n  }\n ' + ' float alpha' + ' = uPresence' + ' * mask;\n  o' + 'utColor = ve' + 'c4(result * ' + 'alpha, alpha' + ');\n}')), l = 2.2, u = 1.6, d = 1.6, f = [-0.55, 0.7], p = Math.hypot(f[0], f[1]), m = (_0x22aef2, _0x240238, _0x4e06ed) => Math.min(_0x4e06ed, Math.max(_0x240238, _0x22aef2)), h = _0x27cf5a => _0x27cf5a * _0x27cf5a * _0x27cf5a * (_0x27cf5a * (_0x27cf5a * 6 - 15) + 10), g = _0x5a3dfb => {
  const _0x28ca1b = {
    'quDcz': function(_0x1c1390, _0x5e43ec) {
      return _0x1c1390 * _0x5e43ec;
    }, 'NDoUE': function(_0x485214, _0x4f9bb5) {
      return _0x485214 - _0x4f9bb5;
    }, 'LvzYA': function(_0x5d619c, _0x267d78) {
      return _0x5d619c * _0x267d78;
    }
  };
  let _0x1ecab2 = Number(_0x5a3dfb) || 0;
  if (!_0x1ecab2) return[0, 0];
  let _0x4f25dc = _0x5cdf97 => {
    let _0x3ffd7b = Math.sin(_0x28ca1b.quDcz(_0x1ecab2, 12.9898) + _0x5cdf97 * 78.233) * 43758.5453;
    return _0x28ca1b.NDoUE(_0x3ffd7b - Math.floor(_0x3ffd7b), 0.5);
  };
  return[_0x4f25dc(1) * 6, _0x28ca1b.LvzYA(_0x4f25dc(2), 6)];
}, _ = (_0xc36983, _0x24437a, _0x389ccd) => {
  let _0x29a101 = _0xc36983.createShader(_0x24437a);
  return _0x29a101 ? (_0xc36983.shaderSource(_0x29a101, _0x389ccd), _0xc36983['compileShade' + 'r'](_0x29a101), _0xc36983['getShaderPar' + 'ameter'](_0x29a101, _0xc36983['COMPILE_STAT' + 'US']) ? _0x29a101: (_0xc36983.deleteShader(_0x29a101), null)): null;
}, v = (_0x258970, _0x906cfe) => {
  const _0x3e241c = {
    'QpGjX': function(_0x5a28fe, _0x4373c6) {
      return _0x5a28fe || _0x4373c6;
    }
  };
  let _0x3e79ae = _(_0x258970, _0x258970['VERTEX_SHADE' + 'R'], a), _0x427d3c = _(_0x258970, _0x258970['FRAGMENT_SHA' + 'DER'], _0x906cfe), _0x3c6998 = _0x258970['createProgra' + 'm']();
  if (_0x3e241c.QpGjX(!_0x3e79ae, !_0x427d3c) || !_0x3c6998) return null;
  if (_0x258970.attachShader(_0x3c6998, _0x3e79ae), _0x258970.attachShader(_0x3c6998, _0x427d3c), _0x258970['bindAttribLo' + 'cation'](_0x3c6998, 0, 'aPosition'), _0x258970.linkProgram(_0x3c6998), _0x258970.deleteShader(_0x3e79ae), _0x258970.deleteShader(_0x427d3c), !_0x258970['getProgramPa' + 'rameter'](_0x3c6998, _0x258970.LINK_STATUS)) return _0x258970['deleteProgra' + 'm'](_0x3c6998), null;
  let _0x2f57b7 = {}, _0x416d42 = _0x258970['getProgramPa' + 'rameter'](_0x3c6998, _0x258970['ACTIVE_UNIFO' + 'RMS']);
  for (let _0xefdb76 = 0; _0xefdb76 < _0x416d42; _0xefdb76++) {
    let _0x4c5a4c = _0x258970['getActiveUni' + 'form'](_0x3c6998, _0xefdb76);
    _0x4c5a4c && (_0x2f57b7[_0x4c5a4c.name.replace(/\[0\]$/, '')] = _0x258970['getUniformLo' + 'cation'](_0x3c6998, _0x4c5a4c.name));
  }
  return {
    'program': _0x3c6998, 'uniforms': _0x2f57b7
  };
}, y = ({
  speed: _0x5af3e9 = 5, scale: _0x503549 = 1, color: _0x4bee59 = '#7B7481', sheenColor: _0x1dc8a6 = '#ffffff', noiseIntensity: _0x18a3c8 = 1.5, rotation: _0x4a53bc = 0, sheen: _0x23cdfb = 0.5, depth: _0x1031a7 = 0.5, glow: _0x1033bc = 0.3, ripple: _0x5bd546 = 1, wave: _0x174ece = 1, variation: _0xe3ca54 = 0, mouseInteraction: _0x532868 = !0, interactionStrength: _0x4f82fa = 1, clickRipple: _0x55e82e = !0, intro: _0xb371f = !0, fade: _0x28bc55 = 0, lightMode: _0x19052c = !1, paused: _0x502987 = !1, dpr: _0x314e67, className: _0x58a670 = '', style: _0x461131
}) => {
  const _0x4c7283 = {
    'qijzH': function(_0x1a5a3c, _0x2f136a) {
      return _0x1a5a3c !== _0x2f136a;
    }, 'KYZIx': function(_0x5dda76, _0x200165) {
      return _0x5dda76 / _0x200165;
    }, 'aKDdc': function(_0x24801a, _0x827dbf) {
      return _0x24801a / _0x827dbf;
    }, 'ZLuuv': function(_0xdbd663, _0x4f6ae5) {
      return _0xdbd663 - _0x4f6ae5;
    }, 'ThdvR': function(_0x603408, _0x427176) {
      return _0x603408 * _0x427176;
    }, 'ITIVD': function(_0x5c154a, _0x121c46) {
      return _0x5c154a - _0x121c46;
    }, 'FGmeK': function(_0x2a49f9, _0x35693b) {
      return _0x2a49f9 > _0x35693b;
    }, 'tCxhW': function(_0x5d0d05, _0x43b744) {
      return _0x5d0d05 || _0x43b744;
    }, 'BcPxQ': function(_0x2773de) {
      return _0x2773de();
    }, 'OzuXl': function(_0x261580) {
      return _0x261580();
    }, 'TUabY': function(_0x4b29d6, _0x1e0f68, _0x8e2ea0) {
      return _0x4b29d6(_0x1e0f68, _0x8e2ea0);
    }, 'bOPAD': function(_0xb1f576, _0x508504) {
      return _0xb1f576 || _0x508504;
    }
  };
  let _0x2a13e0 = (0, r.useRef)(null), _0xdb0b20 = (0, r.useRef)(null), _0x2de88d = (0, r.useRef)(null), _0x28f93f = (0, r.useRef)(null);
  return _0x28f93f.current = {
    'speed': _0x5af3e9, 'scale': _0x503549, 'color': String(_0x4bee59), 'sheenColor': String(_0x1dc8a6), 'noiseIntensity': Math.max(0, _0x18a3c8), 'rotation': _0x4a53bc, 'sheen': Math.max(0, _0x23cdfb), 'depth': m(_0x1031a7, 0, 1), 'glow': Math.max(0, _0x1033bc), 'ripple': Math.max(0, _0x5bd546), 'wave': Math.max(0, _0x174ece), 'variation': _0xe3ca54, 'mouseInteraction': _0x532868, 'interactionStrength': Math.max(0, _0x4f82fa), 'clickRipple': _0x55e82e, 'intro': _0xb371f, 'fade': m(_0x28bc55, 0, 1), 'lightMode': _0x19052c, 'paused': _0x502987, 'dpr': _0x314e67
  }, (0, r.useEffect)(() => {
    const _0x369ee0 = {
      'LRSiM': function(_0x217a20, _0xa421d2) {
        return _0x217a20 * _0xa421d2;
      }, 'idSvn': function(_0x175a0d, _0x5d520c) {
        return _0x175a0d * _0x5d520c;
      }, 'VEKIN': function(_0x292a62, _0x2da621) {
        return _0x292a62**_0x2da621;
      }, 'MLWvi': function(_0x336117, _0xa9b755) {
        return _0x336117 - _0xa9b755;
      }, 'bakCD': function(_0x3b15a6, _0x4f077c) {
        return _0x3b15a6 > _0x4f077c;
      }, 'NSUAV': function(_0x2daad6, _0x57d3ba) {
        return _0x2daad6 && _0x57d3ba;
      }, 'PyzWV': function(_0x21d59f, _0x5701a8) {
        return _0x21d59f / _0x5701a8;
      }, 'GTmcY': function(_0x1611a6, _0x110753) {
        return _0x4c7283.FGmeK(_0x1611a6, _0x110753);
      }, 'zfYQo': function(_0x933042) {
        return _0x933042();
      }
    };
    let _0x5dffa7 = _0x2a13e0.current, _0x3a8f9f = _0xdb0b20.current, _0x3562bc = _0x3a8f9f?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x5dffa7 || !_0x3a8f9f || !_0x3562bc) return;
    let _0x429a4b = v(_0x3562bc, s), _0x5ec2f9 = _0x4c7283.TUabY(v, _0x3562bc, c);
    if (_0x4c7283.bOPAD(!_0x429a4b, !_0x5ec2f9)) return;
    let _0x529865 = _0x3562bc.createBuffer(), _0x1693ed = _0x3562bc['createVertex' + 'Array']();
    _0x3562bc['bindVertexAr' + 'ray'](_0x1693ed), _0x3562bc.bindBuffer(_0x3562bc.ARRAY_BUFFER, _0x529865), _0x3562bc.bufferData(_0x3562bc.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x3562bc.STATIC_DRAW), _0x3562bc['enableVertex' + 'AttribArray'](0), _0x3562bc['vertexAttrib' + 'Pointer'](0, 2, _0x3562bc.FLOAT, !1, 0, 0);
    let _0x1b283e = _0x3562bc['createTextur' + 'e'](), _0x125970 = _0x3562bc['createFrameb' + 'uffer'](), _0x53c15b = {
      'width': 0, 'height': 0
    }, _0x12f56c = (_0x2d34f6, _0xa6d03) => {
      (_0x4c7283.qijzH(_0x53c15b.width, _0x2d34f6) || _0x53c15b.height !== _0xa6d03) && (_0x53c15b.width = _0x2d34f6, _0x53c15b.height = _0xa6d03, _0x3562bc.bindTexture(_0x3562bc.TEXTURE_2D, _0x1b283e), _0x3562bc.texImage2D(_0x3562bc.TEXTURE_2D, 0, _0x3562bc.RGBA8, _0x2d34f6, _0xa6d03, 0, _0x3562bc.RGBA, _0x3562bc['UNSIGNED_BYT' + 'E'], null), _0x3562bc['texParameter' + 'i'](_0x3562bc.TEXTURE_2D, _0x3562bc['TEXTURE_MIN_' + 'FILTER'], _0x3562bc['LINEAR_MIPMA' + 'P_LINEAR']), _0x3562bc['texParameter' + 'i'](_0x3562bc.TEXTURE_2D, _0x3562bc['TEXTURE_MAG_' + 'FILTER'], _0x3562bc.LINEAR), _0x3562bc['texParameter' + 'i'](_0x3562bc.TEXTURE_2D, _0x3562bc['TEXTURE_WRAP' + '_S'], _0x3562bc['CLAMP_TO_EDG' + 'E']), _0x3562bc['texParameter' + 'i'](_0x3562bc.TEXTURE_2D, _0x3562bc['TEXTURE_WRAP' + '_T'], _0x3562bc['CLAMP_TO_EDG' + 'E']), _0x3562bc['bindFramebuf' + 'fer'](_0x3562bc.FRAMEBUFFER, _0x125970), _0x3562bc['framebufferT' + 'exture2D'](_0x3562bc.FRAMEBUFFER, _0x3562bc['COLOR_ATTACH' + 'MENT0'], _0x3562bc.TEXTURE_2D, _0x1b283e, 0));
    }, _0x410e22 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x16e3d1 = new Map(), _0x5473e5 = _0x430c9c => {
      if (_0x16e3d1.has(_0x430c9c)) return _0x16e3d1.get(_0x430c9c);
      let _0x4264da = [1, 1, 1];
      if (_0x410e22) {
        _0x410e22.clearRect(0, 0, 1, 1), _0x410e22.fillStyle = '#ffffff', _0x410e22.fillStyle = _0x430c9c, _0x410e22.fillRect(0, 0, 1, 1);
        let[_0x396e48, _0x5aeaea, _0x5e4f39] = _0x410e22.getImageData(0, 0, 1, 1).data;
        _0x4264da = [_0x396e48 / 255, _0x5aeaea / 255, _0x5e4f39 / 255];
      }
      return _0x16e3d1.set(_0x430c9c, _0x4264da), _0x4264da;
    }, _0x4eac17 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x2a399c = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x40829c = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x4520ef = [], _0x22e4ef = new Float32Array(16), _0x23f384 = {
      'flow': 0, 'intro': _0x28f93f.current.intro && !_0x4eac17 ? 0: 1, 'touch': 0, 'x': 0, 'y': 0, 'dragX': 0, 'dragY': 0, 'lightX': f[0], 'lightY': f[1]
    }, _0x198ab7 = 0, _0x50750c = 0, _0x160e07 = !0, _0xf36040 = (_0x4363a5, _0x3b7c45, _0x3adfa0, _0x15564b, _0x3c7e1c) => {
      let[_0x351ccc, _0x39e8ce] = g(_0x15564b.variation);
      _0x3562bc.uniform2f(_0x4363a5.uView, _0x3b7c45, _0x3adfa0), _0x3562bc.uniform1f(_0x4363a5.uScale, _0x15564b.scale), _0x3562bc.uniform1f(_0x4363a5.uRotation, _0x15564b.rotation), _0x3562bc.uniform1f(_0x4363a5.uTime, _0x23f384.flow - u * (1 - _0x3c7e1c)), _0x3562bc.uniform1f(_0x4363a5.uWave, _0x15564b.wave), _0x3562bc.uniform1f(_0x4363a5.uRipple, _0x15564b.ripple), _0x3562bc.uniform1f(_0x4363a5.uFold, 0.25 + _0x369ee0.LRSiM(0.75, _0x3c7e1c)), _0x3562bc.uniform2f(_0x4363a5.uShift, _0x351ccc, _0x39e8ce), _0x3562bc.uniform4f(_0x4363a5.uPointer, _0x23f384.x / _0x2a399c.width, 1 - _0x23f384.y / _0x2a399c.height, _0x369ee0.idSvn(_0x23f384.touch, _0x15564b['interactionS' + 'trength']), 0.32), _0x3562bc.uniform2f(_0x4363a5.uDrag, _0x23f384.dragX, _0x23f384.dragY), _0x3562bc.uniform4fv(_0x4363a5.uWaves, _0x22e4ef);
    }, _0x43d97a = () => {
      let _0x2de911 = _0x28f93f.current, _0xc95444 = h(_0x23f384.intro), _0x194841 = 1 - _0x369ee0.VEKIN(_0x369ee0.MLWvi(1, _0x23f384.intro), 3);
      _0x3562bc['bindVertexAr' + 'ray'](_0x1693ed), _0x22e4ef.fill(0), _0x4520ef.slice(-4).forEach((_0x90c6bf, _0x24e382) => {
        _0x22e4ef.set([_0x90c6bf.x, _0x90c6bf.y, _0x90c6bf.age * 0.6, Math.exp(-_0x90c6bf.age / (d * 0.45))], _0x24e382 * 4);
      }), _0x369ee0.bakCD(_0x2de911.glow, 0) && (_0x12f56c(Math.max(1, Math.round(_0x3a8f9f.width / 4)), Math.max(1, Math.round(_0x3a8f9f.height / 4))), _0x3562bc['bindFramebuf' + 'fer'](_0x3562bc.FRAMEBUFFER, _0x125970), _0x3562bc.viewport(0, 0, _0x53c15b.width, _0x53c15b.height), _0x3562bc.useProgram(_0x429a4b.program), _0xf36040(_0x429a4b.uniforms, _0x53c15b.width, _0x53c15b.height, _0x2de911, _0xc95444), _0x3562bc.drawArrays(_0x3562bc.TRIANGLES, 0, 3), _0x3562bc.bindTexture(_0x3562bc.TEXTURE_2D, _0x1b283e), _0x3562bc['generateMipm' + 'ap'](_0x3562bc.TEXTURE_2D));
      let _0x335042 = _0x5ec2f9.uniforms;
      _0x3562bc['bindFramebuf' + 'fer'](_0x3562bc.FRAMEBUFFER, null), _0x3562bc.viewport(0, 0, _0x3a8f9f.width, _0x3a8f9f.height), _0x3562bc.useProgram(_0x5ec2f9.program), _0xf36040(_0x335042, _0x3a8f9f.width, _0x3a8f9f.height, _0x2de911, _0xc95444), _0x3562bc.uniform3fv(_0x335042.uColor, _0x5473e5(_0x2de911.color)), _0x3562bc.uniform3fv(_0x335042.uSheenColor, _0x5473e5(_0x2de911.sheenColor)), _0x3562bc.uniform1f(_0x335042['uNoiseIntens' + 'ity'], _0x2de911['noiseIntensi' + 'ty']), _0x3562bc.uniform1f(_0x335042.uDepth, _0x2de911.depth), _0x3562bc.uniform1f(_0x335042.uSheen, _0x2de911.sheen), _0x3562bc.uniform1f(_0x335042.uGlow, _0x2de911.glow), _0x3562bc.uniform1f(_0x335042.uLightMode, +!!_0x2de911.lightMode), _0x3562bc.uniform3f(_0x335042.uLight, _0x23f384.lightX, _0x23f384.lightY, _0x23f384.touch * _0x2de911['interactionS' + 'trength']), _0x3562bc.uniform2f(_0x335042.uStep, _0x2a399c.ratio / _0x3a8f9f.width, _0x2a399c.ratio / _0x3a8f9f.height), _0x3562bc.uniform1f(_0x335042.uPresence, _0x194841), _0x3562bc.uniform1f(_0x335042.uFade, _0x2de911.fade), _0x3562bc['activeTextur' + 'e'](_0x3562bc.TEXTURE0), _0x3562bc.bindTexture(_0x3562bc.TEXTURE_2D, _0x1b283e), _0x3562bc.uniform1i(_0x335042.uBloom, 0), _0x3562bc.drawArrays(_0x3562bc.TRIANGLES, 0, 3);
    }, _0x1d4685 = _0x44f456 => {
      if (_0x198ab7 = 0, !_0x160e07 || document.hidden) return;
      let _0x37cee6 = _0x28f93f.current, _0x56b18a = _0x50750c ? Math.min(0.05, _0x4c7283.KYZIx(_0x44f456 - _0x50750c, 1000)): 1 / 60;
      _0x50750c = _0x44f456;
      let _0x543df1 = !_0x37cee6.paused && !_0x4eac17 && _0x37cee6.speed !== 0;
      _0x543df1 && (_0x23f384.flow += _0x56b18a * 0.1 * _0x37cee6.speed), !_0x37cee6.intro || _0x4eac17 ? _0x23f384.intro = 1: _0x23f384.intro < 1 && (_0x23f384.intro = Math.min(1, _0x23f384.intro + _0x56b18a / l));
      let _0x4047d7 = _0x37cee6['mouseInterac' + 'tion'] && _0x40829c.inside && !_0x4eac17;
      _0x4047d7 && _0x23f384.touch < 0.01 && (_0x23f384.x = _0x40829c.x, _0x23f384.y = _0x40829c.y);
      let _0x5cb8a2 = 1 - Math.exp(-_0x56b18a * 10), _0x163c79 = _0x23f384.x, _0x46eb58 = _0x23f384.y;
      _0x23f384.x += (_0x40829c.x - _0x23f384.x) * _0x5cb8a2, _0x23f384.y += (_0x40829c.y - _0x23f384.y) * _0x5cb8a2;
      let _0x24b251 = _0x4c7283.KYZIx(_0x23f384.x - _0x163c79, Math.max(_0x56b18a, 0.001)) / _0x2a399c.height, _0x523683 = _0x4c7283.aKDdc((_0x23f384.y - _0x46eb58) / Math.max(_0x56b18a, 0.001), _0x2a399c.height), _0xd9ad53 = 1 - Math.exp(-_0x56b18a * 4);
      _0x23f384.dragX += (m(_0x24b251 * 0.03, -0.06, 0.06) - _0x23f384.dragX) * _0xd9ad53, _0x23f384.dragY += (m(-_0x523683 * 0.03, -0.06, 0.06) - _0x23f384.dragY) * _0xd9ad53, _0x23f384.touch += _0x4c7283.ZLuuv(+!!_0x4047d7, _0x23f384.touch) * (1 - Math.exp(_0x4c7283.ThdvR(-_0x56b18a, _0x4047d7 ? 3.5: 1.4)));
      let _0x3fb48a = f[0], _0x334749 = f[1];
      if (_0x4047d7) {
        let _0x20427b = (_0x4c7283.KYZIx(_0x40829c.x, _0x2a399c.width) - 0.5) * (_0x2a399c.width / _0x2a399c.height), _0x42dd22 = 0.5 - _0x40829c.y / _0x2a399c.height, _0x3efc38 = Math.hypot(_0x20427b, _0x42dd22);
        _0x3efc38 > 0.04 ? (_0x3fb48a = _0x20427b / _0x3efc38 * p, _0x334749 = _0x42dd22 / _0x3efc38 * p): (_0x3fb48a = _0x23f384.lightX, _0x334749 = _0x23f384.lightY);
      }
      let _0x733fe6 = 1 - Math.exp(-_0x56b18a * 3);
      _0x23f384.lightX += (_0x3fb48a - _0x23f384.lightX) * _0x733fe6, _0x23f384.lightY += _0x4c7283.ThdvR(_0x334749 - _0x23f384.lightY, _0x733fe6);
      for (let _0x2e7f7a = _0x4c7283.ZLuuv(_0x4520ef.length, 1); _0x2e7f7a >= 0; _0x2e7f7a--) _0x4520ef[_0x2e7f7a].age += _0x56b18a, _0x4520ef[_0x2e7f7a].age > d * 2.5 && _0x4520ef.splice(_0x2e7f7a, 1);
      _0x43d97a();
      let _0x2f23b0 = _0x23f384.intro < 1 || _0x4520ef.length > 0 || Math.abs(+!!_0x4047d7 - _0x23f384.touch) > 0.002 || Math.abs(_0x23f384.dragX) + Math.abs(_0x23f384.dragY) > 0.0002 || Math.abs(_0x4c7283.ITIVD(_0x40829c.x, _0x23f384.x)) + Math.abs(_0x40829c.y - _0x23f384.y) > 0.3 || _0x4c7283.FGmeK(Math.abs(_0x3fb48a - _0x23f384.lightX) + Math.abs(_0x334749 - _0x23f384.lightY), 0.001);
      _0x4c7283.tCxhW(_0x543df1, _0x2f23b0) ? _0x198ab7 = requestAnimationFrame(_0x1d4685): _0x50750c = 0;
    }, _0x508ffa = () => {
      _0x369ee0.NSUAV(!_0x198ab7, _0x160e07) && !document.hidden && (_0x198ab7 = requestAnimationFrame(_0x1d4685));
    }, _0x3a8e2f = () => {
      let _0x2fe0c2 = _0x28f93f.current, _0x2ff77f = Math.max(1, _0x5dffa7.clientWidth), _0x123e05 = Math.max(1, _0x5dffa7.clientHeight), _0x5c2eba = Math.min(_0x2fe0c2.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x2a399c.width = _0x2ff77f, _0x2a399c.height = _0x123e05, _0x2a399c.ratio = _0x5c2eba, _0x3a8f9f.width = Math.max(1, Math.round(_0x2ff77f * _0x5c2eba)), _0x3a8f9f.height = Math.max(1, Math.round(_0x123e05 * _0x5c2eba)), _0x198ab7 || _0x43d97a(), _0x508ffa();
    }, _0x16780d = _0x2366cb => {
      let _0x182114 = _0x5dffa7['getBoundingC' + 'lientRect'](), _0x3c1075 = _0x2366cb.clientX - _0x182114.left, _0x3fbfad = _0x4c7283.ITIVD(_0x2366cb.clientY, _0x182114.top);
      return {
        'x': _0x3c1075, 'y': _0x3fbfad, 'inside': _0x3c1075 >= 0 && _0x3fbfad >= 0 && _0x3c1075 <= _0x182114.width && _0x3fbfad <= _0x182114.height
      };
    }, _0x4bf8af = _0x29a207 => {
      let _0x121833 = _0x16780d(_0x29a207);
      _0x40829c.x = _0x121833.x, _0x40829c.y = _0x121833.y, _0x40829c.inside = _0x121833.inside, _0x508ffa();
    }, _0x158be1 = _0x4a6554 => {
      if (!_0x28f93f.current.clickRipple || _0x4eac17) return;
      let _0xf0eaf9 = _0x16780d(_0x4a6554);
      _0xf0eaf9.inside && (_0x4520ef.push({
        'x': _0x369ee0.PyzWV(_0xf0eaf9.x, _0x2a399c.width), 'y': 1 - _0xf0eaf9.y / _0x2a399c.height, 'age': 0
      }), _0x369ee0.GTmcY(_0x4520ef.length, 4) && _0x4520ef.shift(), _0x508ffa());
    }, _0x4cc398 = () => {
      _0x40829c.inside = !1, _0x369ee0.zfYQo(_0x508ffa);
    }, _0x3ec2eb = () => {
      _0x50750c = 0, _0x508ffa();
    }, _0x3e9c66 = new ResizeObserver(_0x3a8e2f);
    _0x3e9c66.observe(_0x5dffa7);
    let _0x43bc3a = new IntersectionObserver(_0x9dfccf => {
      _0x160e07 = _0x9dfccf.some(_0x2af22c => _0x2af22c['isIntersecti' + 'ng']), _0x160e07 && (_0x50750c = 0, _0x508ffa());
    });
    _0x43bc3a.observe(_0x5dffa7), window['addEventList' + 'ener']('pointermove', _0x4bf8af, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x158be1, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x4cc398), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x3ec2eb), _0x3a8e2f();
    let _0x288b94 = _0x28f93f.current.dpr;
    return _0x2de88d.current = () => {
      let _0x17f3b6 = _0x28f93f.current;
      if (_0x17f3b6.dpr !== _0x288b94) {
        _0x288b94 = _0x17f3b6.dpr, _0x3a8e2f();
        return;
      }
      _0x198ab7 || _0x4c7283.BcPxQ(_0x43d97a), _0x4c7283.OzuXl(_0x508ffa);
    }, () => {
      cancelAnimationFrame(_0x198ab7), _0x2de88d.current = null, _0x3e9c66.disconnect(), _0x43bc3a.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x4bf8af), window['removeEventL' + 'istener']('pointerdown', _0x158be1), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x4cc398), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x3ec2eb), _0x3562bc['deleteTextur' + 'e'](_0x1b283e), _0x3562bc['deleteFrameb' + 'uffer'](_0x125970), _0x3562bc['deleteProgra' + 'm'](_0x429a4b.program), _0x3562bc['deleteProgra' + 'm'](_0x5ec2f9.program), _0x3562bc.deleteBuffer(_0x529865), _0x3562bc['deleteVertex' + 'Array'](_0x1693ed), _0x3562bc.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x2de88d.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x2a13e0, 'className': 'silk-contain' + 'er' + (_0x58a670 ? ' ' + _0x58a670: ''), 'style': _0x461131, 'children': (0, i.jsx)(_0x3c10bf, {
      'canvasRef': _0xdb0b20, 'className': 'silk-canvas'
    })
  });
};
export {
  y as default
};

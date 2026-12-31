import {
  i as _0x37e22f, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x1214de
}
from './shell-DFEDs_Hm.js';
var r = _0x37e22f(), i = t(), a = 5, o = 3, s = 2.4, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec3 ' + 'uStops[' + a + ('];\nuniform i' + 'nt uStopCoun' + 't;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uBlen' + 'd;\nuniform f' + 'loat uHeight' + ';\nuniform fl' + 'oat uScale;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form float u' + 'Brightness;\n' + 'uniform int ' + 'uLayers;\nuni' + 'form float u' + 'Flip;\nunifor' + 'm vec3 uPoin' + 'ter;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uLight' + 'Mode;\nout ve' + 'c4 outColor;' + '\n\nvec3 permu' + 'te(vec3 x) {' + '\n  return mo' + 'd(((x * 34.0' + ') + 1.0) * x' + ', 289.0);\n}\n' + '\nfloat snois' + 'e(vec2 v) {\n' + '  const vec4' + ' C = vec4(0.' + '211324865405' + '187, 0.36602' + '5403784439, ' + '-0.577350269' + '189626, 0.02' + '439024390243' + '9);\n  vec2 i' + ' = floor(v +' + ' dot(v, C.yy' + '));\n  vec2 x' + '0 = v - i + ' + 'dot(i, C.xx)' + ';\n  vec2 i1 ' + '= (x0.x > x0' + '.y) ? vec2(1' + '.0, 0.0) : v' + 'ec2(0.0, 1.0' + ');\n  vec4 x1' + '2 = x0.xyxy ' + '+ C.xxzz;\n  ' + 'x12.xy -= i1' + ';\n  i = mod(' + 'i, 289.0);\n ' + ' vec3 p = pe' + 'rmute(permut' + 'e(i.y + vec3' + '(0.0, i1.y, ' + '1.0)) + i.x ' + '+ vec3(0.0, ' + 'i1.x, 1.0));' + '\n  vec3 m = ' + 'max(0.5 - ve' + 'c3(dot(x0, x' + '0), dot(x12.' + 'xy, x12.xy),' + ' dot(x12.zw,' + ' x12.zw)), 0' + '.0);\n  m = m' + ' * m;\n  m = ' + 'm * m;\n  vec' + '3 x = 2.0 * ' + 'fract(p * C.' + 'www) - 1.0;\n' + '  vec3 h = a' + 'bs(x) - 0.5;' + '\n  vec3 ox =' + ' flo' + ('or(x + 0.5);' + '\n  vec3 a0 =' + ' x - ox;\n  m' + ' *= 1.792842' + '91400159 - 0' + '.85373472095' + '314 * (a0 * ' + 'a0 + h * h);' + '\n  vec3 g;\n ' + ' g.x = a0.x ' + '* x0.x + h.x' + ' * x0.y;\n  g' + '.yz = a0.yz ' + '* x12.xz + h' + '.yz * x12.yw' + ';\n  return 1' + '30.0 * dot(m' + ', g);\n}\n\nflo' + 'at smoothers' + 'tep(float ed' + 'ge0, float e' + 'dge1, float ' + 'x) {\n  float' + ' t = clamp((' + 'x - edge0) /' + ' (edge1 - ed' + 'ge0), 0.0, 1' + '.0);\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'vec3 oklabTo' + 'Linear(vec3 ' + 'c) {\n  float' + ' l = c.x + 0' + '.3963377774 ' + '* c.y + 0.21' + '58037573 * c' + '.z;\n  float ' + 'm = c.x - 0.' + '1055613458 *' + ' c.y - 0.063' + '8541728 * c.' + 'z;\n  float s' + ' = c.x - 0.0' + '894841775 * ' + 'c.y - 1.2914' + '855480 * c.z' + ';\n  l = l * ' + 'l * l;\n  m =' + ' m * m * m;\n' + '  s = s * s ' + '* s;\n  retur' + 'n vec3(\n    ' + '4.0767416621' + ' * l - 3.307' + '7115913 * m ' + '+ 0.23096992' + '92 * s,\n    ' + '-1.268438004' + '6 * l + 2.60' + '97574011 * m' + ' - 0.3413193' + '965 * s,\n   ' + ' -0.00419608' + '63 * l - 0.7' + '034186147 * ' + 'm + 1.707614' + '7010 * s\n  )' + ';\n}\n\nvec3 to' + 'Srgb(vec3 c)' + ' {\n  c = cla' + 'mp(c, 0.0, 1' + '.0);\n  retur' + 'n mix(c * 12' + '.92, 1.055 *' + ' pow(c, vec3' + '(1.0 / 2.4))' + ' - 0.055, st' + 'ep(0.0031308' + ', c));\n}\n\nve' + 'c3 ramp(floa' + 't t)') + (' {\n  float x' + ' = clamp(t, ' + '0.0, 1.0) * ' + 'float(uStopC' + 'ount - 1);\n ' + ' int i = int' + '(min(floor(x' + '), float(uSt' + 'opCount - 2)' + '));\n  float ' + 'f = x - floa' + 't(i);\n  f = ' + 'f * f * (3.0' + ' - 2.0 * f);' + '\n  vec3 lch ' + '= mix(uStops' + '[i], uStops[' + 'i + 1], f);\n' + '  lch.x = mi' + 'x(lch.x, min' + '(lch.x, 0.7)' + ', uLightMode' + ');\n  return ' + 'toSrgb(oklab' + 'ToLinear(vec' + '3(lch.x, lch' + '.y * cos(lch' + '.z), lch.y *' + ' sin(lch.z))' + '));\n}\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nvoid main' + '() {\n  vec2 ' + 'frag = gl_Fr' + 'agCoord.xy;\n' + '  float y = ' + '1.0 - frag.y' + ' / uResoluti' + 'on.y;\n  y = ' + 'mix(y, 1.0 -' + ' y, uFlip);\n' + '  float u = ' + 'frag.x / uRe' + 'solution.x;\n' + '  float X = ' + '(frag.x - uR' + 'esolution.x ' + '* 0.5) / uRe' + 'solution.y;\n' + '  float t = ' + 'uTime;\n  flo' + 'at reach = u' + 'Pointer.z * ' + 'exp(-pow((X ' + '- uPointer.x' + ') / 0.38, 2.' + '0));\n\n  vec3' + ' glow = vec3' + '(0.0);\n  flo' + 'at cover = 0' + '.0;\n  for (i' + 'nt k = 0; k ' + '< ')) + o + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'layer = floa' + 't(k);\n    fl' + 'oat seed = l' + 'ayer * 13.7;' + '\n    float p' + 'ace = t * (1' + '.0 - layer *' + ' 0.18);\n    ' + 'float warp =' + ' snoise(vec2' + '(X * 0.45 * ' + 'uScale + pac' + 'e * 0.02 + s' + 'eed, pace * ' + '0.05 + seed)' + ');\n    float' + ' wave = snoi' + 'se(vec2(X * ' + '0.75 * uScal' + 'e + warp * 0' + '.35 - pace *' + ' 0.03 + seed' + ', pace * 0.0' + '7 - seed)) *' + ' 0.72\n      ' + '+ snoise(vec' + '2(X * 1.6 * ' + 'uScale + war' + 'p * 0.5 + pa' + 'ce * 0.04 - ' + 'seed, pace *' + ' 0.1 + seed ' + '* 0.5)) * 0.' + '28;\n    floa' + 't hem = uHei' + 'ght + layer ' + '* 0.07 + wav' + 'e * 0.15 * u' + 'Amplitude;\n ' + '   hem += re' + 'ach * 0.08 *' + ' (layer < 0.' + '5 ? 1.0 : 0.' + '4);\n    hem ' + '= mix(-0.25,' + ' hem, uRevea' + 'l);\n\n    flo' + 'at soft = (0' + '.04 + uBlend' + ' * 0.16) * (' + '1.0 + layer ' + '* 0.9);\n    ' + 'float rise =' + ' hem - y;\n  ' + '  float low ' + '= -soft - uG' + 'low * 0.14;\n' + '    float hi' + 'gh = 0.26 + ' + 'soft * 0.6;\n' + '    float bo' + 'dy = pow(smo' + 'otherstep(lo' + 'w, high, ris' + 'e), 1.5 + uG' + 'low * 0.6);\n' + '    float lo' + 'bes = 0.86 +' + ' 0.14 * snoi' + 'se(vec2(X * ' + '0.9 * uScale' + ' - pace * 0.' + '025 + seed, ' + 'y * 0.3 + pa' + 'ce * 0.04));' + '\n    float a' + 'lpha = body ' + '* lobes * (l' + 'ayer < 0.5 ?' + ' 1.0' + (' : 0.32 / la' + 'yer);\n    al' + 'pha = clamp(' + 'alpha * (1.0' + ' + reach * 0' + '.25 * smooth' + 'erstep(0.9, ' + '0.0, abs(y -' + ' hem))), 0.0' + ', 1.0);\n\n   ' + ' vec3 tint =' + ' ramp(u + 0.' + '05 * sin(pac' + 'e * 0.08 + l' + 'ayer * 2.3) ' + '+ layer * 0.' + '1 + max(rise' + ', 0.0) * 0.0' + '5);\n    glow' + ' = 1.0 - (1.' + '0 - glow) * ' + '(1.0 - tint ' + '* alpha);\n  ' + '  cover = 1.' + '0 - (1.0 - c' + 'over) * (1.0' + ' - alpha);\n ' + ' }\n\n  float ' + 'fade = smoot' + 'herstep(0.0,' + ' 0.7, uRevea' + 'l) * uOpacit' + 'y;\n  float s' + 'trength = cl' + 'amp(uBrightn' + 'ess, 0.0, 2.' + '0);\n  glow *' + '= fade * min' + '(strength, 1' + '.0);\n  cover' + ' *= fade * m' + 'in(strength,' + ' 1.0);\n  glo' + 'w = 1.0 - po' + 'w(1.0 - glow' + ', vec3(max(s' + 'trength, 1.0' + ')));\n  float' + ' dither = (h' + 'ash(frag) - ' + '0.5) / 255.0' + ';\n\n  if (uLi' + 'ghtMode > 0.' + '5) {\n    vec' + '3 tint = cov' + 'er > 0.0001 ' + '? glow / cov' + 'er : vec3(0.' + '0);\n    cove' + 'r *= smoothe' + 'rstep(0.0, 0' + '.25, cover);' + '\n    float a' + 'lpha = cover' + ' * 0.7;\n    ' + 'outColor = v' + 'ec4(tint * a' + 'lpha + dithe' + 'r, clamp(alp' + 'ha + dither,' + ' 0.0, 1.0));' + '\n    return;' + '\n  }\n  outCo' + 'lor = vec4(g' + 'low + dither' + ', clamp(cove' + 'r + dither, ' + '0.0, 1.0));\n' + '}')), u = (_0x1ef620, _0x273662, _0x16f441) => Math.min(_0x16f441, Math.max(_0x273662, _0x1ef620)), d = _0x13d704 => {
  const _0x375dbf = {
    'znHse': function(_0xf08149, _0x3a0e01) {
      return _0xf08149 + _0x3a0e01;
    }, 'frGkk': function(_0x55f6fe, _0x155fb8) {
      return _0x55f6fe * _0x155fb8;
    }, 'etrfW': function(_0x2ce4b2, _0x4d36f6) {
      return _0x2ce4b2 * _0x4d36f6;
    }, 'uXmOD': function(_0x41c61f, _0x30b0bc) {
      return _0x41c61f - _0x30b0bc;
    }, 'AdgRh': function(_0x211fcc, _0x1221d2) {
      return _0x211fcc * _0x1221d2;
    }
  };
  let[_0x171918, _0x734cda, _0x27f18b] = _0x13d704.map(_0x46c25f => _0x46c25f <= 0.04045 ? _0x46c25f / 12.92: ((_0x46c25f + 0.055) / 1.055)**2.4), _0x4c730b = Math.cbrt(_0x375dbf.znHse(0.4122214708 * _0x171918 + _0x375dbf.frGkk(0.5363325363, _0x734cda), 0.0514459929 * _0x27f18b)), _0xd63b3 = Math.cbrt(0.2119034982 * _0x171918 + 0.6806995451 * _0x734cda + 0.1073969566 * _0x27f18b), _0x40d0f7 = Math.cbrt(_0x375dbf.etrfW(0.0883024619, _0x171918) + 0.2817188376 * _0x734cda + 0.6299787005 * _0x27f18b), _0xc48819 = [_0x375dbf.uXmOD(0.2104542553 * _0x4c730b + _0x375dbf.frGkk(0.793617785, _0xd63b3), 0.0040720468 * _0x40d0f7), 1.9779984951 * _0x4c730b - 2.428592205 * _0xd63b3 + 0.4505937099 * _0x40d0f7, 0.0259040371 * _0x4c730b + _0x375dbf.AdgRh(0.7827717662, _0xd63b3) - 0.808675766 * _0x40d0f7];
  return[_0xc48819[0], Math.hypot(_0xc48819[1], _0xc48819[2]), Math.atan2(_0xc48819[2], _0xc48819[1])];
}, f = _0x5d237a => {
  const _0x3bb911 = {
    'hdPin': function(_0x1ef54f, _0x3b43b8) {
      return _0x1ef54f - _0x3b43b8;
    }, 'ahxRy': function(_0x41b241, _0x48d1fd) {
      return _0x41b241 * _0x48d1fd;
    }
  };
  let _0x590bf6 = _0x5d237a.findIndex(_0x158463 => _0x158463[1] > 0.02), _0x59701a = _0x590bf6 === -1 ? 0: _0x5d237a[_0x590bf6][2];
  return _0x5d237a.map(_0x32e91b => {
    let _0x554439 = _0x32e91b[1] > 0.02 ? _0x32e91b[2]: _0x59701a;
    for (; _0x3bb911.hdPin(_0x554439, _0x59701a) > Math.PI; ) _0x554439 -= Math.PI * 2;
    for (; _0x554439 - _0x59701a < -Math.PI; ) _0x554439 += _0x3bb911.ahxRy(Math.PI, 2);
    return _0x59701a = _0x554439, [_0x32e91b[0], _0x32e91b[1], _0x554439];
  });
}, p = (_0x4916f8, _0x18bd4f, _0x522cbe) => {
  let _0x480c63 = _0x4916f8.createShader(_0x18bd4f);
  return _0x480c63 ? (_0x4916f8.shaderSource(_0x480c63, _0x522cbe), _0x4916f8['compileShade' + 'r'](_0x480c63), _0x4916f8['getShaderPar' + 'ameter'](_0x480c63, _0x4916f8['COMPILE_STAT' + 'US']) ? _0x480c63: (_0x4916f8.deleteShader(_0x480c63), null)): null;
}, m = _0x3fbf8c => {
  let _0x42d74f = p(_0x3fbf8c, _0x3fbf8c['VERTEX_SHADE' + 'R'], c), _0x20a51a = p(_0x3fbf8c, _0x3fbf8c['FRAGMENT_SHA' + 'DER'], l), _0x2e695d = _0x3fbf8c['createProgra' + 'm']();
  if (!_0x42d74f || !_0x20a51a || !_0x2e695d) return null;
  if (_0x3fbf8c.attachShader(_0x2e695d, _0x42d74f), _0x3fbf8c.attachShader(_0x2e695d, _0x20a51a), _0x3fbf8c['bindAttribLo' + 'cation'](_0x2e695d, 0, 'aPosition'), _0x3fbf8c.linkProgram(_0x2e695d), _0x3fbf8c.deleteShader(_0x42d74f), _0x3fbf8c.deleteShader(_0x20a51a), !_0x3fbf8c['getProgramPa' + 'rameter'](_0x2e695d, _0x3fbf8c.LINK_STATUS)) return _0x3fbf8c['deleteProgra' + 'm'](_0x2e695d), null;
  let _0x14eb4d = {}, _0x4328d8 = _0x3fbf8c['getProgramPa' + 'rameter'](_0x2e695d, _0x3fbf8c['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x4927a4 = 0; _0x4927a4 < _0x4328d8; _0x4927a4++) {
    let _0x53d609 = _0x3fbf8c['getActiveUni' + 'form'](_0x2e695d, _0x4927a4);
    _0x53d609 && (_0x14eb4d[_0x53d609.name.replace('[0]', '')] = _0x3fbf8c['getUniformLo' + 'cation'](_0x2e695d, _0x53d609.name));
  }
  return {
    'program': _0x2e695d, 'uniforms': _0x14eb4d
  };
}, h = ({
  colorStops: _0x4dc94b = ['#5227FF', '#7cff67', '#5227FF'], amplitude: _0x1cf87a = 1, blend: _0xc614f3 = 0.5, speed: _0x35f1c9 = 1, time: _0xa4bd7e, height: _0x33a6c6 = 0.45, scale: _0x46a5a0 = 1, glow: _0x22eb89 = 0.6, brightness: _0x41aa87 = 1, layers: _0x31724d = 1, direction: _0x5e4348 = 'top', mouseInteraction: _0x49e92f = !0, intro: _0x1f00d7 = !0, opacity: _0x5cb938 = 1, lightMode: _0x3d045e = !1, paused: _0x252f29 = !1, dpr: _0x5bed74, className: _0x2daee1 = '', style: _0x28fe89
}) => {
  const _0xaf091a = {
    'TPRIT': function(_0x37fd3e, _0x390510) {
      return _0x37fd3e / _0x390510;
    }, 'eLzke': function(_0x120924, _0x4b7050) {
      return _0x120924 - _0x4b7050;
    }, 'ZURwc': function(_0x1e1bfa, _0x1f7345) {
      return _0x1e1bfa !== _0x1f7345;
    }, 'PGBjN': function(_0x4da5ae) {
      return _0x4da5ae();
    }, 'TDzqT': function(_0x4a1de6, _0x83ba73) {
      return _0x4a1de6(_0x83ba73);
    }, 'usNRM': function(_0x31238b, _0x49dd8d) {
      return _0x31238b >= _0x49dd8d;
    }
  };
  let _0x4e6644 = (0, r.useRef)(null), _0xfd534e = (0, r.useRef)(null), _0x4582ec = (0, r.useRef)(null), _0x45d48f = (Array.isArray(_0x4dc94b) ? _0x4dc94b: []).filter(Boolean).map(String).slice(0, a), _0x4d6d19 = {
    'stops': _0xaf091a.usNRM(_0x45d48f.length, 2) ? _0x45d48f: _0x45d48f.length === 1 ? [_0x45d48f[0], _0x45d48f[0]]: ['#5227FF', '#7cff67'], 'amplitude': Math.max(0, _0x1cf87a), 'blend': u(_0xc614f3, 0, 1), 'speed': _0x35f1c9, 'time': _0xa4bd7e, 'height': u(_0x33a6c6, 0, 1), 'scale': Math.max(0.1, _0x46a5a0), 'glow': Math.max(0, _0x22eb89), 'brightness': Math.max(0, _0x41aa87), 'layers': u(Math.round(_0x31724d), 1, o), 'flip': +(_0x5e4348 === 'bottom'), 'mouseInteraction': _0x49e92f, 'intro': _0x1f00d7, 'opacity': u(_0x5cb938, 0, 1), 'lightMode': _0x3d045e, 'paused': _0x252f29, 'dpr': _0x5bed74
  }, _0x19eefd = (0, r.useRef)(_0x4d6d19);
  return _0x19eefd.current = _0x4d6d19, (0, r.useEffect)(() => {
    const _0x1c1bbb = {
      'jiAiZ': function(_0x453b5e, _0x5ba58d) {
        return _0x453b5e / _0x5ba58d;
      }, 'qoHFs': function(_0x3b31e0, _0xc3b5a8) {
        return _0x3b31e0 * _0xc3b5a8;
      }, 'XUYJG': function(_0x1746d1, _0x54245f) {
        return _0x1746d1 - _0x54245f;
      }
    };
    let _0x22ea8c = _0x4e6644.current, _0x52e435 = _0xfd534e.current, _0x54ec83 = _0x52e435?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x22ea8c || !_0x52e435 || !_0x54ec83) return;
    let _0x209c07 = _0xaf091a.TDzqT(m, _0x54ec83);
    if (!_0x209c07) return;
    let _0x52feba = _0x209c07.uniforms, _0x14ad88 = _0x54ec83.createBuffer(), _0xb4c78a = _0x54ec83['createVertex' + 'Array']();
    _0x54ec83['bindVertexAr' + 'ray'](_0xb4c78a), _0x54ec83.bindBuffer(_0x54ec83.ARRAY_BUFFER, _0x14ad88), _0x54ec83.bufferData(_0x54ec83.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x54ec83.STATIC_DRAW), _0x54ec83['enableVertex' + 'AttribArray'](0), _0x54ec83['vertexAttrib' + 'Pointer'](0, 2, _0x54ec83.FLOAT, !1, 0, 0);
    let _0x50eb94 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x3cc5ee = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x56e966 = new Map(), _0x3a7097 = _0x185966 => {
      if (_0x56e966.has(_0x185966)) return _0x56e966.get(_0x185966);
      let _0x1d5939 = [1, 1, 1];
      if (_0x50eb94) {
        _0x50eb94.clearRect(0, 0, 1, 1), _0x50eb94.fillStyle = '#ffffff', _0x50eb94.fillStyle = _0x185966, _0x50eb94.fillRect(0, 0, 1, 1);
        let[_0x615694, _0x484ecd, _0x18be01] = _0x50eb94.getImageData(0, 0, 1, 1).data;
        _0x1d5939 = [_0xaf091a.TPRIT(_0x615694, 255), _0x484ecd / 255, _0x18be01 / 255];
      }
      return _0x56e966.set(_0x185966, _0x1d5939), _0x1d5939;
    }, _0x210e21 = new Float32Array(15), _0x2af7a6 = {
      'width': 1, 'height': 1
    }, _0x3bea8d = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x1aed7d = {
      'clock': 0, 'px': 0, 'py': 0.5, 'reach': 0, 'reveal': _0x19eefd.current.intro && !_0x3cc5ee ? 0: 1
    }, _0x448ac4 = 0, _0x293cc1 = 0, _0x385d74 = !0, _0x17f238 = () => {
      let _0x3ed221 = _0x19eefd.current;
      f(_0x3ed221.stops.map(_0x298967 => d(_0x3a7097(_0x298967)))).forEach((_0x406ad4, _0x6531e8) => _0x210e21.set(_0x406ad4, _0x6531e8 * 3));
      let _0x35ba3f = _0x1aed7d.reveal;
      _0x54ec83.viewport(0, 0, _0x52e435.width, _0x52e435.height), _0x54ec83.useProgram(_0x209c07.program), _0x54ec83['bindVertexAr' + 'ray'](_0xb4c78a), _0x54ec83.uniform2f(_0x52feba.uResolution, _0x52e435.width, _0x52e435.height), _0x54ec83.uniform1f(_0x52feba.uTime, _0x3ed221.time === void 0 ? _0x1aed7d.clock: _0x3ed221.time * _0x3ed221.speed * 0.1), _0x54ec83.uniform3fv(_0x52feba.uStops, _0x210e21), _0x54ec83.uniform1i(_0x52feba.uStopCount, _0x3ed221.stops.length), _0x54ec83.uniform1f(_0x52feba.uAmplitude, _0x3ed221.amplitude), _0x54ec83.uniform1f(_0x52feba.uBlend, _0x3ed221.blend), _0x54ec83.uniform1f(_0x52feba.uHeight, _0x3ed221.height), _0x54ec83.uniform1f(_0x52feba.uScale, _0x3ed221.scale), _0x54ec83.uniform1f(_0x52feba.uGlow, _0x3ed221.glow), _0x54ec83.uniform1f(_0x52feba.uBrightness, _0x3ed221.brightness), _0x54ec83.uniform1i(_0x52feba.uLayers, _0x3ed221.layers), _0x54ec83.uniform1f(_0x52feba.uFlip, _0x3ed221.flip), _0x54ec83.uniform3f(_0x52feba.uPointer, _0x1aed7d.px, _0x1aed7d.py, _0x1aed7d.reach), _0x54ec83.uniform1f(_0x52feba.uReveal, 1 - (1 - _0x35ba3f)**3), _0x54ec83.uniform1f(_0x52feba.uOpacity, _0x3ed221.opacity), _0x54ec83.uniform1f(_0x52feba.uLightMode, +!!_0x3ed221.lightMode), _0x54ec83.drawArrays(_0x54ec83.TRIANGLES, 0, 3);
    }, _0x46f15f = _0x536d1a => {
      if (_0x448ac4 = 0, !_0x385d74 || document.hidden) return;
      let _0x14395f = _0x19eefd.current, _0x464422 = _0x293cc1 ? u(_0x1c1bbb.jiAiZ(_0x536d1a - _0x293cc1, 1000), 0.0005, 0.05): 1 / 60;
      if (_0x293cc1 = _0x536d1a, _0x14395f.paused) {
        _0x1aed7d.reveal = 1, _0x17f238(), _0x293cc1 = 0;
        return;
      }
      let _0x292c5a = +!_0x3cc5ee;
      _0x1aed7d.clock += _0x1c1bbb.qoHFs(_0x464422 * _0x14395f.speed, _0x292c5a);
      let _0x1f8c66 = _0x14395f['mouseInterac' + 'tion'] && _0x3bea8d.inside && !_0x3cc5ee, _0x348c06 = 1 - Math.exp(-_0x464422 / 0.6);
      if (_0x1f8c66) {
        let _0x125812 = (_0x3bea8d.x - _0x2af7a6.width / 2) / _0x2af7a6.height, _0x76011f = _0x14395f.flip ? 1 - _0x3bea8d.y / _0x2af7a6.height: _0x3bea8d.y / _0x2af7a6.height;
        _0x1aed7d.px += (_0x125812 - _0x1aed7d.px) * _0x348c06, _0x1aed7d.py += _0x1c1bbb.XUYJG(_0x76011f, _0x1aed7d.py) * _0x348c06;
      }
      _0x1aed7d.reach += (+!!_0x1f8c66 - _0x1aed7d.reach) * (1 - Math.exp(-_0x464422 / (_0x1f8c66 ? 0.9: 1.4))), !_0x14395f.intro || _0x3cc5ee ? _0x1aed7d.reveal = 1: _0x1aed7d.reveal < 1 && (_0x1aed7d.reveal = Math.min(1, _0x1aed7d.reveal + _0x464422 / s)), _0x17f238(), _0x448ac4 = requestAnimationFrame(_0x46f15f);
    }, _0x229645 = () => {
      !_0x448ac4 && _0x385d74 && !document.hidden && (_0x448ac4 = requestAnimationFrame(_0x46f15f));
    }, _0x43fe80 = () => {
      let _0x15a03f = _0x19eefd.current, _0x7444fb = Math.max(1, _0x22ea8c.clientWidth), _0x2c3a00 = Math.max(1, _0x22ea8c.clientHeight), _0x302244 = Math.min(_0x15a03f.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x2af7a6.width = _0x7444fb, _0x2af7a6.height = _0x2c3a00, _0x52e435.width = Math.max(1, Math.round(_0x7444fb * _0x302244)), _0x52e435.height = Math.max(1, Math.round(_0x2c3a00 * _0x302244)), _0x17f238(), _0x229645();
    }, _0x4f8ccc = _0xd89552 => {
      let _0x21f94e = _0x22ea8c['getBoundingC' + 'lientRect']();
      _0x3bea8d.x = _0xd89552.clientX - _0x21f94e.left, _0x3bea8d.y = _0xd89552.clientY - _0x21f94e.top;
      let _0xed24f5 = _0x3bea8d.inside;
      if (_0x3bea8d.inside = _0x3bea8d.x >= 0 && _0x3bea8d.y >= 0 && _0x3bea8d.x <= _0x21f94e.width && _0x3bea8d.y <= _0x21f94e.height, _0x3bea8d.inside && !_0xed24f5) {
        let _0x476a0b = _0x19eefd.current;
        _0x1aed7d.px = (_0x3bea8d.x - _0x21f94e.width / 2) / Math.max(1, _0x21f94e.height), _0x1aed7d.py = _0x476a0b.flip ? _0xaf091a.eLzke(1, _0xaf091a.TPRIT(_0x3bea8d.y, Math.max(1, _0x21f94e.height))): _0x3bea8d.y / Math.max(1, _0x21f94e.height);
      }
      _0x19eefd.current.paused || _0x229645();
    }, _0x528e48 = _0x5a64a1 => {
      _0xaf091a.ZURwc(_0x5a64a1.pointerType, 'mouse') && (_0x3bea8d.inside = !1);
    }, _0x2f0f36 = () => {
      _0x3bea8d.inside = !1;
    }, _0xf6a419 = () => {
      _0x293cc1 = 0, _0x229645();
    }, _0x373749 = new ResizeObserver(_0x43fe80);
    _0x373749.observe(_0x22ea8c);
    let _0x86b9df = new IntersectionObserver(_0x1afbcd => {
      _0x385d74 = _0x1afbcd.some(_0xbbab78 => _0xbbab78['isIntersecti' + 'ng']), _0x385d74 && (_0x293cc1 = 0, _0xaf091a.PGBjN(_0x229645));
    });
    _0x86b9df.observe(_0x22ea8c), window['addEventList' + 'ener']('pointermove', _0x4f8ccc, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x4f8ccc, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x528e48, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x528e48, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x2f0f36), document['addEventList' + 'ener']('visibilitych' + 'ange', _0xf6a419), _0x43fe80();
    let _0x3c338b = _0x19eefd.current.dpr;
    return _0x4582ec.current = () => {
      let _0xa8a258 = _0x19eefd.current;
      if (_0xa8a258.dpr !== _0x3c338b) {
        _0x3c338b = _0xa8a258.dpr, _0x43fe80();
        return;
      }
      _0x448ac4 || _0x17f238(), _0x229645();
    }, () => {
      cancelAnimationFrame(_0x448ac4), _0x4582ec.current = null, _0x373749.disconnect(), _0x86b9df.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x4f8ccc), window['removeEventL' + 'istener']('pointerdown', _0x4f8ccc), window['removeEventL' + 'istener']('pointerup', _0x528e48), window['removeEventL' + 'istener']('pointercance' + 'l', _0x528e48), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x2f0f36), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0xf6a419), _0x54ec83['deleteProgra' + 'm'](_0x209c07.program), _0x54ec83.deleteBuffer(_0x14ad88), _0x54ec83['deleteVertex' + 'Array'](_0xb4c78a), _0x54ec83.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x4582ec.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x4e6644, 'className': 'aurora-conta' + 'iner' + (_0x2daee1 ? ' ' + _0x2daee1: ''), 'style': _0x28fe89, 'children': (0, i.jsx)(_0x1214de, {
      'canvasRef': _0xfd534e, 'className': 'aurora-canva' + 's'
    })
  });
};
export {
  h as default
};

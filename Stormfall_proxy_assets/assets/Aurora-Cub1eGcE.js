import {
  r as _0x1aab4e, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x97e3fd
}
from './shell-Cuk7I4Qz.js';
var r = _0x1aab4e(), i = t(), a = 5, o = 3, s = 2.4, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec3 ' + 'uStops[' + a + ('];\nuniform i' + 'nt uStopCoun' + 't;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uBlen' + 'd;\nuniform f' + 'loat uHeight' + ';\nuniform fl' + 'oat uScale;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form float u' + 'Brightness;\n' + 'uniform int ' + 'uLayers;\nuni' + 'form float u' + 'Flip;\nunifor' + 'm vec3 uPoin' + 'ter;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uLight' + 'Mode;\nout ve' + 'c4 outColor;' + '\n\nvec3 permu' + 'te(vec3 x) {' + '\n  return mo' + 'd(((x * 34.0' + ') + 1.0) * x' + ', 289.0);\n}\n' + '\nfloat snois' + 'e(vec2 v) {\n' + '  const vec4' + ' C = vec4(0.' + '211324865405' + '187, 0.36602' + '5403784439, ' + '-0.577350269' + '189626, 0.02' + '439024390243' + '9);\n  vec2 i' + ' = floor(v +' + ' dot(v, C.yy' + '));\n  vec2 x' + '0 = v - i + ' + 'dot(i, C.xx)' + ';\n  vec2 i1 ' + '= (x0.x > x0' + '.y) ? vec2(1' + '.0, 0.0) : v' + 'ec2(0.0, 1.0' + ');\n  vec4 x1' + '2 = x0.xyxy ' + '+ C.xxzz;\n  ' + 'x12.xy -= i1' + ';\n  i = mod(' + 'i, 289.0);\n ' + ' vec3 p = pe' + 'rmute(permut' + 'e(i.y + vec3' + '(0.0, i1.y, ' + '1.0)) + i.x ' + '+ vec3(0.0, ' + 'i1.x, 1.0));' + '\n  vec3 m = ' + 'max(0.5 - ve' + 'c3(dot(x0, x' + '0), dot(x12.' + 'xy, x12.xy),' + ' dot(x12.zw,' + ' x12.zw)), 0' + '.0);\n  m = m' + ' * m;\n  m = ' + 'm * m;\n  vec' + '3 x = 2.0 * ' + 'fract(p * C.' + 'www) - 1.0;\n' + '  vec3 h = a' + 'bs(x) - 0.5;' + '\n  vec3 ox =' + ' flo' + ('or(x + 0.5);' + '\n  vec3 a0 =' + ' x - ox;\n  m' + ' *= 1.792842' + '91400159 - 0' + '.85373472095' + '314 * (a0 * ' + 'a0 + h * h);' + '\n  vec3 g;\n ' + ' g.x = a0.x ' + '* x0.x + h.x' + ' * x0.y;\n  g' + '.yz = a0.yz ' + '* x12.xz + h' + '.yz * x12.yw' + ';\n  return 1' + '30.0 * dot(m' + ', g);\n}\n\nflo' + 'at smoothers' + 'tep(float ed' + 'ge0, float e' + 'dge1, float ' + 'x) {\n  float' + ' t = clamp((' + 'x - edge0) /' + ' (edge1 - ed' + 'ge0), 0.0, 1' + '.0);\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'vec3 oklabTo' + 'Linear(vec3 ' + 'c) {\n  float' + ' l = c.x + 0' + '.3963377774 ' + '* c.y + 0.21' + '58037573 * c' + '.z;\n  float ' + 'm = c.x - 0.' + '1055613458 *' + ' c.y - 0.063' + '8541728 * c.' + 'z;\n  float s' + ' = c.x - 0.0' + '894841775 * ' + 'c.y - 1.2914' + '855480 * c.z' + ';\n  l = l * ' + 'l * l;\n  m =' + ' m * m * m;\n' + '  s = s * s ' + '* s;\n  retur' + 'n vec3(\n    ' + '4.0767416621' + ' * l - 3.307' + '7115913 * m ' + '+ 0.23096992' + '92 * s,\n    ' + '-1.268438004' + '6 * l + 2.60' + '97574011 * m' + ' - 0.3413193' + '965 * s,\n   ' + ' -0.00419608' + '63 * l - 0.7' + '034186147 * ' + 'm + 1.707614' + '7010 * s\n  )' + ';\n}\n\nvec3 to' + 'Srgb(vec3 c)' + ' {\n  c = cla' + 'mp(c, 0.0, 1' + '.0);\n  retur' + 'n mix(c * 12' + '.92, 1.055 *' + ' pow(c, vec3' + '(1.0 / 2.4))' + ' - 0.055, st' + 'ep(0.0031308' + ', c));\n}\n\nve' + 'c3 ramp(floa' + 't t)') + (' {\n  float x' + ' = clamp(t, ' + '0.0, 1.0) * ' + 'float(uStopC' + 'ount - 1);\n ' + ' int i = int' + '(min(floor(x' + '), float(uSt' + 'opCount - 2)' + '));\n  float ' + 'f = x - floa' + 't(i);\n  f = ' + 'f * f * (3.0' + ' - 2.0 * f);' + '\n  vec3 lch ' + '= mix(uStops' + '[i], uStops[' + 'i + 1], f);\n' + '  lch.x = mi' + 'x(lch.x, min' + '(lch.x, 0.7)' + ', uLightMode' + ');\n  return ' + 'toSrgb(oklab' + 'ToLinear(vec' + '3(lch.x, lch' + '.y * cos(lch' + '.z), lch.y *' + ' sin(lch.z))' + '));\n}\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nvoid main' + '() {\n  vec2 ' + 'frag = gl_Fr' + 'agCoord.xy;\n' + '  float y = ' + '1.0 - frag.y' + ' / uResoluti' + 'on.y;\n  y = ' + 'mix(y, 1.0 -' + ' y, uFlip);\n' + '  float u = ' + 'frag.x / uRe' + 'solution.x;\n' + '  float X = ' + '(frag.x - uR' + 'esolution.x ' + '* 0.5) / uRe' + 'solution.y;\n' + '  float t = ' + 'uTime;\n  flo' + 'at reach = u' + 'Pointer.z * ' + 'exp(-pow((X ' + '- uPointer.x' + ') / 0.38, 2.' + '0));\n\n  vec3' + ' glow = vec3' + '(0.0);\n  flo' + 'at cover = 0' + '.0;\n  for (i' + 'nt k = 0; k ' + '< ')) + o + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'layer = floa' + 't(k);\n    fl' + 'oat seed = l' + 'ayer * 13.7;' + '\n    float p' + 'ace = t * (1' + '.0 - layer *' + ' 0.18);\n    ' + 'float warp =' + ' snoise(vec2' + '(X * 0.45 * ' + 'uScale + pac' + 'e * 0.02 + s' + 'eed, pace * ' + '0.05 + seed)' + ');\n    float' + ' wave = snoi' + 'se(vec2(X * ' + '0.75 * uScal' + 'e + warp * 0' + '.35 - pace *' + ' 0.03 + seed' + ', pace * 0.0' + '7 - seed)) *' + ' 0.72\n      ' + '+ snoise(vec' + '2(X * 1.6 * ' + 'uScale + war' + 'p * 0.5 + pa' + 'ce * 0.04 - ' + 'seed, pace *' + ' 0.1 + seed ' + '* 0.5)) * 0.' + '28;\n    floa' + 't hem = uHei' + 'ght + layer ' + '* 0.07 + wav' + 'e * 0.15 * u' + 'Amplitude;\n ' + '   hem += re' + 'ach * 0.08 *' + ' (layer < 0.' + '5 ? 1.0 : 0.' + '4);\n    hem ' + '= mix(-0.25,' + ' hem, uRevea' + 'l);\n\n    flo' + 'at soft = (0' + '.04 + uBlend' + ' * 0.16) * (' + '1.0 + layer ' + '* 0.9);\n    ' + 'float rise =' + ' hem - y;\n  ' + '  float low ' + '= -soft - uG' + 'low * 0.14;\n' + '    float hi' + 'gh = 0.26 + ' + 'soft * 0.6;\n' + '    float bo' + 'dy = pow(smo' + 'otherstep(lo' + 'w, high, ris' + 'e), 1.5 + uG' + 'low * 0.6);\n' + '    float lo' + 'bes = 0.86 +' + ' 0.14 * snoi' + 'se(vec2(X * ' + '0.9 * uScale' + ' - pace * 0.' + '025 + seed, ' + 'y * 0.3 + pa' + 'ce * 0.04));' + '\n    float a' + 'lpha = body ' + '* lobes * (l' + 'ayer < 0.5 ?' + ' 1.0' + (' : 0.32 / la' + 'yer);\n    al' + 'pha = clamp(' + 'alpha * (1.0' + ' + reach * 0' + '.25 * smooth' + 'erstep(0.9, ' + '0.0, abs(y -' + ' hem))), 0.0' + ', 1.0);\n\n   ' + ' vec3 tint =' + ' ramp(u + 0.' + '05 * sin(pac' + 'e * 0.08 + l' + 'ayer * 2.3) ' + '+ layer * 0.' + '1 + max(rise' + ', 0.0) * 0.0' + '5);\n    glow' + ' = 1.0 - (1.' + '0 - glow) * ' + '(1.0 - tint ' + '* alpha);\n  ' + '  cover = 1.' + '0 - (1.0 - c' + 'over) * (1.0' + ' - alpha);\n ' + ' }\n\n  float ' + 'fade = smoot' + 'herstep(0.0,' + ' 0.7, uRevea' + 'l) * uOpacit' + 'y;\n  float s' + 'trength = cl' + 'amp(uBrightn' + 'ess, 0.0, 2.' + '0);\n  glow *' + '= fade * min' + '(strength, 1' + '.0);\n  cover' + ' *= fade * m' + 'in(strength,' + ' 1.0);\n  glo' + 'w = 1.0 - po' + 'w(1.0 - glow' + ', vec3(max(s' + 'trength, 1.0' + ')));\n  float' + ' dither = (h' + 'ash(frag) - ' + '0.5) / 255.0' + ';\n\n  if (uLi' + 'ghtMode > 0.' + '5) {\n    vec' + '3 tint = cov' + 'er > 0.0001 ' + '? glow / cov' + 'er : vec3(0.' + '0);\n    cove' + 'r *= smoothe' + 'rstep(0.0, 0' + '.25, cover);' + '\n    float a' + 'lpha = cover' + ' * 0.7;\n    ' + 'outColor = v' + 'ec4(tint * a' + 'lpha + dithe' + 'r, clamp(alp' + 'ha + dither,' + ' 0.0, 1.0));' + '\n    return;' + '\n  }\n  outCo' + 'lor = vec4(g' + 'low + dither' + ', clamp(cove' + 'r + dither, ' + '0.0, 1.0));\n' + '}')), u = (_0x265a0d, _0x4eb74a, _0x3b15e9) => Math.min(_0x3b15e9, Math.max(_0x4eb74a, _0x265a0d)), d = _0x8458f4 => {
  const _0x1b2df2 = {
    'RBOJn': function(_0xe9e86b, _0x439ef0) {
      return _0xe9e86b * _0x439ef0;
    }, 'PFzzV': function(_0x968d70, _0x3f719b) {
      return _0x968d70 * _0x3f719b;
    }, 'tPOKJ': function(_0x5fa992, _0x57848d) {
      return _0x5fa992 * _0x57848d;
    }, 'YsfuV': function(_0x2d9c1e, _0x52d680) {
      return _0x2d9c1e + _0x52d680;
    }
  };
  let[_0x207e30, _0x4ad407, _0x48bf2f] = _0x8458f4.map(_0x2d87c7 => _0x2d87c7 <= 0.04045 ? _0x2d87c7 / 12.92: ((_0x2d87c7 + 0.055) / 1.055)**2.4), _0xfc29ff = Math.cbrt(0.4122214708 * _0x207e30 + 0.5363325363 * _0x4ad407 + 0.0514459929 * _0x48bf2f), _0x4eb8cf = Math.cbrt(0.2119034982 * _0x207e30 + 0.6806995451 * _0x4ad407 + 0.1073969566 * _0x48bf2f), _0xd58c65 = Math.cbrt(_0x1b2df2.RBOJn(0.0883024619, _0x207e30) + _0x1b2df2.PFzzV(0.2817188376, _0x4ad407) + 0.6299787005 * _0x48bf2f), _0x2fa621 = [0.2104542553 * _0xfc29ff + _0x1b2df2.tPOKJ(0.793617785, _0x4eb8cf) - 0.0040720468 * _0xd58c65, 1.9779984951 * _0xfc29ff - 2.428592205 * _0x4eb8cf + 0.4505937099 * _0xd58c65, _0x1b2df2.YsfuV(0.0259040371 * _0xfc29ff, 0.7827717662 * _0x4eb8cf) - 0.808675766 * _0xd58c65];
  return[_0x2fa621[0], Math.hypot(_0x2fa621[1], _0x2fa621[2]), Math.atan2(_0x2fa621[2], _0x2fa621[1])];
}, f = _0x4d698a => {
  const _0x409029 = {
    'UmWEb': function(_0x582d40, _0x41c417) {
      return _0x582d40 - _0x41c417;
    }
  };
  let _0x3c0652 = _0x4d698a.findIndex(_0x12ef91 => _0x12ef91[1] > 0.02), _0xe9ce6d = _0x3c0652 === -1 ? 0: _0x4d698a[_0x3c0652][2];
  return _0x4d698a.map(_0xa7d982 => {
    let _0xc64be5 = _0xa7d982[1] > 0.02 ? _0xa7d982[2]: _0xe9ce6d;
    for (; _0x409029.UmWEb(_0xc64be5, _0xe9ce6d) > Math.PI; ) _0xc64be5 -= Math.PI * 2;
    for (; _0xc64be5 - _0xe9ce6d < -Math.PI; ) _0xc64be5 += Math.PI * 2;
    return _0xe9ce6d = _0xc64be5, [_0xa7d982[0], _0xa7d982[1], _0xc64be5];
  });
}, p = (_0x4ce15a, _0x5c643e, _0x59fc73) => {
  let _0x2ee8f5 = _0x4ce15a.createShader(_0x5c643e);
  return _0x2ee8f5 ? (_0x4ce15a.shaderSource(_0x2ee8f5, _0x59fc73), _0x4ce15a['compileShade' + 'r'](_0x2ee8f5), _0x4ce15a['getShaderPar' + 'ameter'](_0x2ee8f5, _0x4ce15a['COMPILE_STAT' + 'US']) ? _0x2ee8f5: (_0x4ce15a.deleteShader(_0x2ee8f5), null)): null;
}, m = _0x2fcce8 => {
  const _0x3dbd25 = {
    'IgWbz': function(_0x6eae8b, _0x3fc08d) {
      return _0x6eae8b < _0x3fc08d;
    }
  };
  let _0xe86769 = p(_0x2fcce8, _0x2fcce8['VERTEX_SHADE' + 'R'], c), _0x4c35c3 = p(_0x2fcce8, _0x2fcce8['FRAGMENT_SHA' + 'DER'], l), _0x1a7c7c = _0x2fcce8['createProgra' + 'm']();
  if (!_0xe86769 || !_0x4c35c3 || !_0x1a7c7c) return null;
  if (_0x2fcce8.attachShader(_0x1a7c7c, _0xe86769), _0x2fcce8.attachShader(_0x1a7c7c, _0x4c35c3), _0x2fcce8['bindAttribLo' + 'cation'](_0x1a7c7c, 0, 'aPosition'), _0x2fcce8.linkProgram(_0x1a7c7c), _0x2fcce8.deleteShader(_0xe86769), _0x2fcce8.deleteShader(_0x4c35c3), !_0x2fcce8['getProgramPa' + 'rameter'](_0x1a7c7c, _0x2fcce8.LINK_STATUS)) return _0x2fcce8['deleteProgra' + 'm'](_0x1a7c7c), null;
  let _0x2509da = {}, _0x4217cd = _0x2fcce8['getProgramPa' + 'rameter'](_0x1a7c7c, _0x2fcce8['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x4afcd0 = 0; _0x3dbd25.IgWbz(_0x4afcd0, _0x4217cd); _0x4afcd0++) {
    let _0x305f43 = _0x2fcce8['getActiveUni' + 'form'](_0x1a7c7c, _0x4afcd0);
    _0x305f43 && (_0x2509da[_0x305f43.name.replace('[0]', '')] = _0x2fcce8['getUniformLo' + 'cation'](_0x1a7c7c, _0x305f43.name));
  }
  return {
    'program': _0x1a7c7c, 'uniforms': _0x2509da
  };
}, h = ({
  colorStops: _0x3a1bca = ['#5227FF', '#7cff67', '#5227FF'], amplitude: _0x22bdeb = 1, blend: _0x28d1cb = 0.5, speed: _0x235b4b = 1, time: _0x5121f6, height: _0xd56109 = 0.45, scale: _0xb4e63f = 1, glow: _0x40c4e7 = 0.6, brightness: _0x2fcecc = 1, layers: _0x35740b = 1, direction: _0x470639 = 'top', mouseInteraction: _0x34c3e9 = !0, intro: _0x31bf07 = !0, opacity: _0x3f9ef3 = 1, lightMode: _0x29f2d7 = !1, paused: _0x6169d8 = !1, dpr: _0x347b8f, className: _0x4e5391 = '', style: _0x1abcf5
}) => {
  const _0x3dfb6e = {
    'QemBl': function(_0x3fce72, _0x559b0d) {
      return _0x3fce72 / _0x559b0d;
    }, 'LQDub': function(_0x17382c, _0x1b63bd) {
      return _0x17382c * _0x1b63bd;
    }, 'pFmso': function(_0x4f5203, _0x2ce5ae) {
      return _0x4f5203**_0x2ce5ae;
    }, 'LkhjG': function(_0x315989, _0x4a358b, _0x20760c, _0x1b1038) {
      return _0x315989(_0x4a358b, _0x20760c, _0x1b1038);
    }, 'arDmD': function(_0x49fd30, _0x398ec1) {
      return _0x49fd30 / _0x398ec1;
    }, 'CieEn': function(_0x1cdb20, _0x284e03) {
      return _0x1cdb20 - _0x284e03;
    }, 'HeBFQ': function(_0x26e6ff, _0x12e666) {
      return _0x26e6ff * _0x12e666;
    }, 'JXiEu': function(_0x12a446, _0xed3f93) {
      return _0x12a446 + _0xed3f93;
    }, 'oixSN': function(_0x1651d8, _0x913237) {
      return _0x1651d8 <= _0x913237;
    }, 'ShdSx': function(_0x51c224, _0x16a088) {
      return _0x51c224 / _0x16a088;
    }, 'NxfVw': function(_0x38f3f4, _0x2c3faa) {
      return _0x38f3f4 - _0x2c3faa;
    }, 'orfBn': function(_0x5de28b) {
      return _0x5de28b();
    }, 'WhRYy': function(_0xc59fed, _0x228fd0, _0x111f89, _0xe653ea) {
      return _0xc59fed(_0x228fd0, _0x111f89, _0xe653ea);
    }
  };
  let _0x4377fa = (0, r.useRef)(null), _0x445672 = (0, r.useRef)(null), _0x474f70 = (0, r.useRef)(null), _0x21a27a = (Array.isArray(_0x3a1bca) ? _0x3a1bca: []).filter(Boolean).map(String).slice(0, a), _0x4dc8ed = {
    'stops': _0x21a27a.length >= 2 ? _0x21a27a: _0x21a27a.length === 1 ? [_0x21a27a[0], _0x21a27a[0]]: ['#5227FF', '#7cff67'], 'amplitude': Math.max(0, _0x22bdeb), 'blend': u(_0x28d1cb, 0, 1), 'speed': _0x235b4b, 'time': _0x5121f6, 'height': u(_0xd56109, 0, 1), 'scale': Math.max(0.1, _0xb4e63f), 'glow': Math.max(0, _0x40c4e7), 'brightness': Math.max(0, _0x2fcecc), 'layers': _0x3dfb6e.WhRYy(u, Math.round(_0x35740b), 1, o), 'flip': +(_0x470639 === 'bottom'), 'mouseInteraction': _0x34c3e9, 'intro': _0x31bf07, 'opacity': u(_0x3f9ef3, 0, 1), 'lightMode': _0x29f2d7, 'paused': _0x6169d8, 'dpr': _0x347b8f
  }, _0x99aab2 = (0, r.useRef)(_0x4dc8ed);
  return _0x99aab2.current = _0x4dc8ed, (0, r.useEffect)(() => {
    const _0x322e39 = {
      'MopfE': function(_0x1c5dc9, _0x293d10) {
        return _0x1c5dc9 !== _0x293d10;
      }, 'SybzK': function(_0x22a002) {
        return _0x22a002();
      }
    };
    let _0x3b4688 = _0x4377fa.current, _0x3a8c8d = _0x445672.current, _0x68665 = _0x3a8c8d?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x3b4688 || !_0x3a8c8d || !_0x68665) return;
    let _0x304c29 = m(_0x68665);
    if (!_0x304c29) return;
    let _0x19b8af = _0x304c29.uniforms, _0x2b2c91 = _0x68665.createBuffer(), _0x1a0d69 = _0x68665['createVertex' + 'Array']();
    _0x68665['bindVertexAr' + 'ray'](_0x1a0d69), _0x68665.bindBuffer(_0x68665.ARRAY_BUFFER, _0x2b2c91), _0x68665.bufferData(_0x68665.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x68665.STATIC_DRAW), _0x68665['enableVertex' + 'AttribArray'](0), _0x68665['vertexAttrib' + 'Pointer'](0, 2, _0x68665.FLOAT, !1, 0, 0);
    let _0x3ffbad = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x498ae6 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x467eee = new Map(), _0x4003f4 = _0xf74f4a => {
      if (_0x467eee.has(_0xf74f4a)) return _0x467eee.get(_0xf74f4a);
      let _0x6efa5c = [1, 1, 1];
      if (_0x3ffbad) {
        _0x3ffbad.clearRect(0, 0, 1, 1), _0x3ffbad.fillStyle = '#ffffff', _0x3ffbad.fillStyle = _0xf74f4a, _0x3ffbad.fillRect(0, 0, 1, 1);
        let[_0x485365, _0x5c0f94, _0x550fdb] = _0x3ffbad.getImageData(0, 0, 1, 1).data;
        _0x6efa5c = [_0x3dfb6e.QemBl(_0x485365, 255), _0x5c0f94 / 255, _0x550fdb / 255];
      }
      return _0x467eee.set(_0xf74f4a, _0x6efa5c), _0x6efa5c;
    }, _0x181531 = new Float32Array(15), _0x57c31e = {
      'width': 1, 'height': 1
    }, _0x359630 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x91083b = {
      'clock': 0, 'px': 0, 'py': 0.5, 'reach': 0, 'reveal': _0x99aab2.current.intro && !_0x498ae6 ? 0: 1
    }, _0x20df6c = 0, _0x4576fa = 0, _0x334cda = !0, _0x5db715 = () => {
      let _0x13765c = _0x99aab2.current;
      f(_0x13765c.stops.map(_0x3f0d7c => d(_0x4003f4(_0x3f0d7c)))).forEach((_0x130ae2, _0x77129a) => _0x181531.set(_0x130ae2, _0x77129a * 3));
      let _0x215ffe = _0x91083b.reveal;
      _0x68665.viewport(0, 0, _0x3a8c8d.width, _0x3a8c8d.height), _0x68665.useProgram(_0x304c29.program), _0x68665['bindVertexAr' + 'ray'](_0x1a0d69), _0x68665.uniform2f(_0x19b8af.uResolution, _0x3a8c8d.width, _0x3a8c8d.height), _0x68665.uniform1f(_0x19b8af.uTime, _0x13765c.time === void 0 ? _0x91083b.clock: _0x3dfb6e.LQDub(_0x13765c.time, _0x13765c.speed) * 0.1), _0x68665.uniform3fv(_0x19b8af.uStops, _0x181531), _0x68665.uniform1i(_0x19b8af.uStopCount, _0x13765c.stops.length), _0x68665.uniform1f(_0x19b8af.uAmplitude, _0x13765c.amplitude), _0x68665.uniform1f(_0x19b8af.uBlend, _0x13765c.blend), _0x68665.uniform1f(_0x19b8af.uHeight, _0x13765c.height), _0x68665.uniform1f(_0x19b8af.uScale, _0x13765c.scale), _0x68665.uniform1f(_0x19b8af.uGlow, _0x13765c.glow), _0x68665.uniform1f(_0x19b8af.uBrightness, _0x13765c.brightness), _0x68665.uniform1i(_0x19b8af.uLayers, _0x13765c.layers), _0x68665.uniform1f(_0x19b8af.uFlip, _0x13765c.flip), _0x68665.uniform3f(_0x19b8af.uPointer, _0x91083b.px, _0x91083b.py, _0x91083b.reach), _0x68665.uniform1f(_0x19b8af.uReveal, 1 - _0x3dfb6e.pFmso(1 - _0x215ffe, 3)), _0x68665.uniform1f(_0x19b8af.uOpacity, _0x13765c.opacity), _0x68665.uniform1f(_0x19b8af.uLightMode, +!!_0x13765c.lightMode), _0x68665.drawArrays(_0x68665.TRIANGLES, 0, 3);
    }, _0x4e3021 = _0x29e31b => {
      if (_0x20df6c = 0, !_0x334cda || document.hidden) return;
      let _0x588cb8 = _0x99aab2.current, _0x13cc74 = _0x4576fa ? _0x3dfb6e.LkhjG(u, (_0x29e31b - _0x4576fa) / 1000, 0.0005, 0.05): 1 / 60;
      if (_0x4576fa = _0x29e31b, _0x588cb8.paused) {
        _0x91083b.reveal = 1, _0x5db715(), _0x4576fa = 0;
        return;
      }
      let _0x261edf = +!_0x498ae6;
      _0x91083b.clock += _0x13cc74 * _0x588cb8.speed * _0x261edf;
      let _0x2d3854 = _0x588cb8['mouseInterac' + 'tion'] && _0x359630.inside && !_0x498ae6, _0x56f624 = 1 - Math.exp(-_0x13cc74 / 0.6);
      if (_0x2d3854) {
        let _0x34dc14 = (_0x359630.x - _0x57c31e.width / 2) / _0x57c31e.height, _0x3eed8e = _0x588cb8.flip ? 1 - _0x3dfb6e.arDmD(_0x359630.y, _0x57c31e.height): _0x359630.y / _0x57c31e.height;
        _0x91083b.px += (_0x34dc14 - _0x91083b.px) * _0x56f624, _0x91083b.py += _0x3dfb6e.CieEn(_0x3eed8e, _0x91083b.py) * _0x56f624;
      }
      _0x91083b.reach += _0x3dfb6e.HeBFQ(+!!_0x2d3854 - _0x91083b.reach, 1 - Math.exp(-_0x13cc74 / (_0x2d3854 ? 0.9: 1.4))), !_0x588cb8.intro || _0x498ae6 ? _0x91083b.reveal = 1: _0x91083b.reveal < 1 && (_0x91083b.reveal = Math.min(1, _0x3dfb6e.JXiEu(_0x91083b.reveal, _0x13cc74 / s))), _0x5db715(), _0x20df6c = requestAnimationFrame(_0x4e3021);
    }, _0x47c24d = () => {
      !_0x20df6c && _0x334cda && !document.hidden && (_0x20df6c = requestAnimationFrame(_0x4e3021));
    }, _0x405d03 = () => {
      let _0x506323 = _0x99aab2.current, _0x288f47 = Math.max(1, _0x3b4688.clientWidth), _0xc72cbd = Math.max(1, _0x3b4688.clientHeight), _0x1d1b21 = Math.min(_0x506323.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x57c31e.width = _0x288f47, _0x57c31e.height = _0xc72cbd, _0x3a8c8d.width = Math.max(1, Math.round(_0x288f47 * _0x1d1b21)), _0x3a8c8d.height = Math.max(1, Math.round(_0xc72cbd * _0x1d1b21)), _0x5db715(), _0x47c24d();
    }, _0x17f887 = _0x133a9b => {
      let _0x3e5a70 = _0x3b4688['getBoundingC' + 'lientRect']();
      _0x359630.x = _0x133a9b.clientX - _0x3e5a70.left, _0x359630.y = _0x3dfb6e.CieEn(_0x133a9b.clientY, _0x3e5a70.top);
      let _0x44bb9b = _0x359630.inside;
      if (_0x359630.inside = _0x359630.x >= 0 && _0x359630.y >= 0 && _0x3dfb6e.oixSN(_0x359630.x, _0x3e5a70.width) && _0x359630.y <= _0x3e5a70.height, _0x359630.inside && !_0x44bb9b) {
        let _0x513288 = _0x99aab2.current;
        _0x91083b.px = _0x3dfb6e.ShdSx(_0x3dfb6e.NxfVw(_0x359630.x, _0x3e5a70.width / 2), Math.max(1, _0x3e5a70.height)), _0x91083b.py = _0x513288.flip ? _0x3dfb6e.NxfVw(1, _0x359630.y / Math.max(1, _0x3e5a70.height)): _0x359630.y / Math.max(1, _0x3e5a70.height);
      }
      _0x99aab2.current.paused || _0x3dfb6e.orfBn(_0x47c24d);
    }, _0x659393 = _0x224995 => {
      _0x322e39.MopfE(_0x224995.pointerType, 'mouse') && (_0x359630.inside = !1);
    }, _0x93465d = () => {
      _0x359630.inside = !1;
    }, _0x424c6e = () => {
      _0x4576fa = 0, _0x47c24d();
    }, _0xd0e473 = new ResizeObserver(_0x405d03);
    _0xd0e473.observe(_0x3b4688);
    let _0x3d83ef = new IntersectionObserver(_0x119f55 => {
      _0x334cda = _0x119f55.some(_0x2d171b => _0x2d171b['isIntersecti' + 'ng']), _0x334cda && (_0x4576fa = 0, _0x47c24d());
    });
    _0x3d83ef.observe(_0x3b4688), window['addEventList' + 'ener']('pointermove', _0x17f887, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x17f887, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x659393, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x659393, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x93465d), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x424c6e), _0x405d03();
    let _0x34de1d = _0x99aab2.current.dpr;
    return _0x474f70.current = () => {
      let _0x1e52c4 = _0x99aab2.current;
      if (_0x1e52c4.dpr !== _0x34de1d) {
        _0x34de1d = _0x1e52c4.dpr, _0x322e39.SybzK(_0x405d03);
        return;
      }
      _0x20df6c || _0x5db715(), _0x47c24d();
    }, () => {
      cancelAnimationFrame(_0x20df6c), _0x474f70.current = null, _0xd0e473.disconnect(), _0x3d83ef.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x17f887), window['removeEventL' + 'istener']('pointerdown', _0x17f887), window['removeEventL' + 'istener']('pointerup', _0x659393), window['removeEventL' + 'istener']('pointercance' + 'l', _0x659393), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x93465d), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x424c6e), _0x68665['deleteProgra' + 'm'](_0x304c29.program), _0x68665.deleteBuffer(_0x2b2c91), _0x68665['deleteVertex' + 'Array'](_0x1a0d69), _0x68665.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x474f70.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x4377fa, 'className': 'aurora-conta' + 'iner' + (_0x4e5391 ? ' ' + _0x4e5391: ''), 'style': _0x1abcf5, 'children': (0, i.jsx)(_0x97e3fd, {
      'canvasRef': _0x445672, 'className': 'aurora-canva' + 's'
    })
  });
};
export {
  h as default
};

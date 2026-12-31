import {
  i as _0x22ea05, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x4c62b1
}
from './shell-1OUqMGnN.js';
var r = _0x22ea05(), i = t(), a = 5, o = 3, s = 2.4, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec3 ' + 'uStops[' + a + ('];\nuniform i' + 'nt uStopCoun' + 't;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uBlen' + 'd;\nuniform f' + 'loat uHeight' + ';\nuniform fl' + 'oat uScale;\n' + 'uniform floa' + 't uGlow;\nuni' + 'form float u' + 'Brightness;\n' + 'uniform int ' + 'uLayers;\nuni' + 'form float u' + 'Flip;\nunifor' + 'm vec3 uPoin' + 'ter;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uLight' + 'Mode;\nout ve' + 'c4 outColor;' + '\n\nvec3 permu' + 'te(vec3 x) {' + '\n  return mo' + 'd(((x * 34.0' + ') + 1.0) * x' + ', 289.0);\n}\n' + '\nfloat snois' + 'e(vec2 v) {\n' + '  const vec4' + ' C = vec4(0.' + '211324865405' + '187, 0.36602' + '5403784439, ' + '-0.577350269' + '189626, 0.02' + '439024390243' + '9);\n  vec2 i' + ' = floor(v +' + ' dot(v, C.yy' + '));\n  vec2 x' + '0 = v - i + ' + 'dot(i, C.xx)' + ';\n  vec2 i1 ' + '= (x0.x > x0' + '.y) ? vec2(1' + '.0, 0.0) : v' + 'ec2(0.0, 1.0' + ');\n  vec4 x1' + '2 = x0.xyxy ' + '+ C.xxzz;\n  ' + 'x12.xy -= i1' + ';\n  i = mod(' + 'i, 289.0);\n ' + ' vec3 p = pe' + 'rmute(permut' + 'e(i.y + vec3' + '(0.0, i1.y, ' + '1.0)) + i.x ' + '+ vec3(0.0, ' + 'i1.x, 1.0));' + '\n  vec3 m = ' + 'max(0.5 - ve' + 'c3(dot(x0, x' + '0), dot(x12.' + 'xy, x12.xy),' + ' dot(x12.zw,' + ' x12.zw)), 0' + '.0);\n  m = m' + ' * m;\n  m = ' + 'm * m;\n  vec' + '3 x = 2.0 * ' + 'fract(p * C.' + 'www) - 1.0;\n' + '  vec3 h = a' + 'bs(x) - 0.5;' + '\n  vec3 ox =' + ' flo' + ('or(x + 0.5);' + '\n  vec3 a0 =' + ' x - ox;\n  m' + ' *= 1.792842' + '91400159 - 0' + '.85373472095' + '314 * (a0 * ' + 'a0 + h * h);' + '\n  vec3 g;\n ' + ' g.x = a0.x ' + '* x0.x + h.x' + ' * x0.y;\n  g' + '.yz = a0.yz ' + '* x12.xz + h' + '.yz * x12.yw' + ';\n  return 1' + '30.0 * dot(m' + ', g);\n}\n\nflo' + 'at smoothers' + 'tep(float ed' + 'ge0, float e' + 'dge1, float ' + 'x) {\n  float' + ' t = clamp((' + 'x - edge0) /' + ' (edge1 - ed' + 'ge0), 0.0, 1' + '.0);\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'vec3 oklabTo' + 'Linear(vec3 ' + 'c) {\n  float' + ' l = c.x + 0' + '.3963377774 ' + '* c.y + 0.21' + '58037573 * c' + '.z;\n  float ' + 'm = c.x - 0.' + '1055613458 *' + ' c.y - 0.063' + '8541728 * c.' + 'z;\n  float s' + ' = c.x - 0.0' + '894841775 * ' + 'c.y - 1.2914' + '855480 * c.z' + ';\n  l = l * ' + 'l * l;\n  m =' + ' m * m * m;\n' + '  s = s * s ' + '* s;\n  retur' + 'n vec3(\n    ' + '4.0767416621' + ' * l - 3.307' + '7115913 * m ' + '+ 0.23096992' + '92 * s,\n    ' + '-1.268438004' + '6 * l + 2.60' + '97574011 * m' + ' - 0.3413193' + '965 * s,\n   ' + ' -0.00419608' + '63 * l - 0.7' + '034186147 * ' + 'm + 1.707614' + '7010 * s\n  )' + ';\n}\n\nvec3 to' + 'Srgb(vec3 c)' + ' {\n  c = cla' + 'mp(c, 0.0, 1' + '.0);\n  retur' + 'n mix(c * 12' + '.92, 1.055 *' + ' pow(c, vec3' + '(1.0 / 2.4))' + ' - 0.055, st' + 'ep(0.0031308' + ', c));\n}\n\nve' + 'c3 ramp(floa' + 't t)') + (' {\n  float x' + ' = clamp(t, ' + '0.0, 1.0) * ' + 'float(uStopC' + 'ount - 1);\n ' + ' int i = int' + '(min(floor(x' + '), float(uSt' + 'opCount - 2)' + '));\n  float ' + 'f = x - floa' + 't(i);\n  f = ' + 'f * f * (3.0' + ' - 2.0 * f);' + '\n  vec3 lch ' + '= mix(uStops' + '[i], uStops[' + 'i + 1], f);\n' + '  lch.x = mi' + 'x(lch.x, min' + '(lch.x, 0.7)' + ', uLightMode' + ');\n  return ' + 'toSrgb(oklab' + 'ToLinear(vec' + '3(lch.x, lch' + '.y * cos(lch' + '.z), lch.y *' + ' sin(lch.z))' + '));\n}\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nvoid main' + '() {\n  vec2 ' + 'frag = gl_Fr' + 'agCoord.xy;\n' + '  float y = ' + '1.0 - frag.y' + ' / uResoluti' + 'on.y;\n  y = ' + 'mix(y, 1.0 -' + ' y, uFlip);\n' + '  float u = ' + 'frag.x / uRe' + 'solution.x;\n' + '  float X = ' + '(frag.x - uR' + 'esolution.x ' + '* 0.5) / uRe' + 'solution.y;\n' + '  float t = ' + 'uTime;\n  flo' + 'at reach = u' + 'Pointer.z * ' + 'exp(-pow((X ' + '- uPointer.x' + ') / 0.38, 2.' + '0));\n\n  vec3' + ' glow = vec3' + '(0.0);\n  flo' + 'at cover = 0' + '.0;\n  for (i' + 'nt k = 0; k ' + '< ')) + o + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'layer = floa' + 't(k);\n    fl' + 'oat seed = l' + 'ayer * 13.7;' + '\n    float p' + 'ace = t * (1' + '.0 - layer *' + ' 0.18);\n    ' + 'float warp =' + ' snoise(vec2' + '(X * 0.45 * ' + 'uScale + pac' + 'e * 0.02 + s' + 'eed, pace * ' + '0.05 + seed)' + ');\n    float' + ' wave = snoi' + 'se(vec2(X * ' + '0.75 * uScal' + 'e + warp * 0' + '.35 - pace *' + ' 0.03 + seed' + ', pace * 0.0' + '7 - seed)) *' + ' 0.72\n      ' + '+ snoise(vec' + '2(X * 1.6 * ' + 'uScale + war' + 'p * 0.5 + pa' + 'ce * 0.04 - ' + 'seed, pace *' + ' 0.1 + seed ' + '* 0.5)) * 0.' + '28;\n    floa' + 't hem = uHei' + 'ght + layer ' + '* 0.07 + wav' + 'e * 0.15 * u' + 'Amplitude;\n ' + '   hem += re' + 'ach * 0.08 *' + ' (layer < 0.' + '5 ? 1.0 : 0.' + '4);\n    hem ' + '= mix(-0.25,' + ' hem, uRevea' + 'l);\n\n    flo' + 'at soft = (0' + '.04 + uBlend' + ' * 0.16) * (' + '1.0 + layer ' + '* 0.9);\n    ' + 'float rise =' + ' hem - y;\n  ' + '  float low ' + '= -soft - uG' + 'low * 0.14;\n' + '    float hi' + 'gh = 0.26 + ' + 'soft * 0.6;\n' + '    float bo' + 'dy = pow(smo' + 'otherstep(lo' + 'w, high, ris' + 'e), 1.5 + uG' + 'low * 0.6);\n' + '    float lo' + 'bes = 0.86 +' + ' 0.14 * snoi' + 'se(vec2(X * ' + '0.9 * uScale' + ' - pace * 0.' + '025 + seed, ' + 'y * 0.3 + pa' + 'ce * 0.04));' + '\n    float a' + 'lpha = body ' + '* lobes * (l' + 'ayer < 0.5 ?' + ' 1.0' + (' : 0.32 / la' + 'yer);\n    al' + 'pha = clamp(' + 'alpha * (1.0' + ' + reach * 0' + '.25 * smooth' + 'erstep(0.9, ' + '0.0, abs(y -' + ' hem))), 0.0' + ', 1.0);\n\n   ' + ' vec3 tint =' + ' ramp(u + 0.' + '05 * sin(pac' + 'e * 0.08 + l' + 'ayer * 2.3) ' + '+ layer * 0.' + '1 + max(rise' + ', 0.0) * 0.0' + '5);\n    glow' + ' = 1.0 - (1.' + '0 - glow) * ' + '(1.0 - tint ' + '* alpha);\n  ' + '  cover = 1.' + '0 - (1.0 - c' + 'over) * (1.0' + ' - alpha);\n ' + ' }\n\n  float ' + 'fade = smoot' + 'herstep(0.0,' + ' 0.7, uRevea' + 'l) * uOpacit' + 'y;\n  float s' + 'trength = cl' + 'amp(uBrightn' + 'ess, 0.0, 2.' + '0);\n  glow *' + '= fade * min' + '(strength, 1' + '.0);\n  cover' + ' *= fade * m' + 'in(strength,' + ' 1.0);\n  glo' + 'w = 1.0 - po' + 'w(1.0 - glow' + ', vec3(max(s' + 'trength, 1.0' + ')));\n  float' + ' dither = (h' + 'ash(frag) - ' + '0.5) / 255.0' + ';\n\n  if (uLi' + 'ghtMode > 0.' + '5) {\n    vec' + '3 tint = cov' + 'er > 0.0001 ' + '? glow / cov' + 'er : vec3(0.' + '0);\n    cove' + 'r *= smoothe' + 'rstep(0.0, 0' + '.25, cover);' + '\n    float a' + 'lpha = cover' + ' * 0.7;\n    ' + 'outColor = v' + 'ec4(tint * a' + 'lpha + dithe' + 'r, clamp(alp' + 'ha + dither,' + ' 0.0, 1.0));' + '\n    return;' + '\n  }\n  outCo' + 'lor = vec4(g' + 'low + dither' + ', clamp(cove' + 'r + dither, ' + '0.0, 1.0));\n' + '}')), u = (_0x4c5435, _0x3cae69, _0x4f99b9) => Math.min(_0x4f99b9, Math.max(_0x3cae69, _0x4c5435)), d = _0x3780fe => {
  const _0x48a7eb = {
    'NbDRQ': function(_0x478548, _0x29a505) {
      return _0x478548 + _0x29a505;
    }, 'LfAak': function(_0x3a37ad, _0x43762a) {
      return _0x3a37ad * _0x43762a;
    }, 'Rbllb': function(_0x3b69ff, _0x52ab05) {
      return _0x3b69ff - _0x52ab05;
    }
  };
  let[_0x3e09e0, _0x4aefc0, _0x198e46] = _0x3780fe.map(_0x597d1f => _0x597d1f <= 0.04045 ? _0x597d1f / 12.92: ((_0x597d1f + 0.055) / 1.055)**2.4), _0x1b5fae = Math.cbrt(0.4122214708 * _0x3e09e0 + 0.5363325363 * _0x4aefc0 + 0.0514459929 * _0x198e46), _0x3a78f0 = Math.cbrt(_0x48a7eb.NbDRQ(0.2119034982 * _0x3e09e0 + 0.6806995451 * _0x4aefc0, 0.1073969566 * _0x198e46)), _0x3233c9 = Math.cbrt(0.0883024619 * _0x3e09e0 + 0.2817188376 * _0x4aefc0 + 0.6299787005 * _0x198e46), _0x2e0968 = [0.2104542553 * _0x1b5fae + 0.793617785 * _0x3a78f0 - _0x48a7eb.LfAak(0.0040720468, _0x3233c9), _0x48a7eb.NbDRQ(_0x48a7eb.Rbllb(1.9779984951 * _0x1b5fae, 2.428592205 * _0x3a78f0), 0.4505937099 * _0x3233c9), 0.0259040371 * _0x1b5fae + 0.7827717662 * _0x3a78f0 - 0.808675766 * _0x3233c9];
  return[_0x2e0968[0], Math.hypot(_0x2e0968[1], _0x2e0968[2]), Math.atan2(_0x2e0968[2], _0x2e0968[1])];
}, f = _0x34e3f0 => {
  let _0x583a54 = _0x34e3f0.findIndex(_0x2076a7 => _0x2076a7[1] > 0.02), _0x2cccf2 = _0x583a54 === -1 ? 0: _0x34e3f0[_0x583a54][2];
  return _0x34e3f0.map(_0x325719 => {
    let _0x128dd1 = _0x325719[1] > 0.02 ? _0x325719[2]: _0x2cccf2;
    for (; _0x128dd1 - _0x2cccf2 > Math.PI; ) _0x128dd1 -= Math.PI * 2;
    for (; _0x128dd1 - _0x2cccf2 < -Math.PI; ) _0x128dd1 += Math.PI * 2;
    return _0x2cccf2 = _0x128dd1, [_0x325719[0], _0x325719[1], _0x128dd1];
  });
}, p = (_0x38685b, _0x4d6375, _0x5cdfd1) => {
  let _0x1a1d2d = _0x38685b.createShader(_0x4d6375);
  return _0x1a1d2d ? (_0x38685b.shaderSource(_0x1a1d2d, _0x5cdfd1), _0x38685b['compileShade' + 'r'](_0x1a1d2d), _0x38685b['getShaderPar' + 'ameter'](_0x1a1d2d, _0x38685b['COMPILE_STAT' + 'US']) ? _0x1a1d2d: (_0x38685b.deleteShader(_0x1a1d2d), null)): null;
}, m = _0x3abe27 => {
  const _0x160c34 = {
    'SxjTy': function(_0x2cf1b4, _0x3cbbd5) {
      return _0x2cf1b4 || _0x3cbbd5;
    }, 'eJmQR': function(_0x172ea8, _0x1711ee) {
      return _0x172ea8 < _0x1711ee;
    }
  };
  let _0x33199f = p(_0x3abe27, _0x3abe27['VERTEX_SHADE' + 'R'], c), _0xf4b73e = p(_0x3abe27, _0x3abe27['FRAGMENT_SHA' + 'DER'], l), _0x436be0 = _0x3abe27['createProgra' + 'm']();
  if (_0x160c34.SxjTy(!_0x33199f, !_0xf4b73e) || !_0x436be0) return null;
  if (_0x3abe27.attachShader(_0x436be0, _0x33199f), _0x3abe27.attachShader(_0x436be0, _0xf4b73e), _0x3abe27['bindAttribLo' + 'cation'](_0x436be0, 0, 'aPosition'), _0x3abe27.linkProgram(_0x436be0), _0x3abe27.deleteShader(_0x33199f), _0x3abe27.deleteShader(_0xf4b73e), !_0x3abe27['getProgramPa' + 'rameter'](_0x436be0, _0x3abe27.LINK_STATUS)) return _0x3abe27['deleteProgra' + 'm'](_0x436be0), null;
  let _0x3a20da = {}, _0x8e0cb3 = _0x3abe27['getProgramPa' + 'rameter'](_0x436be0, _0x3abe27['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x13c8f7 = 0; _0x160c34.eJmQR(_0x13c8f7, _0x8e0cb3); _0x13c8f7++) {
    let _0x1a7a60 = _0x3abe27['getActiveUni' + 'form'](_0x436be0, _0x13c8f7);
    _0x1a7a60 && (_0x3a20da[_0x1a7a60.name.replace('[0]', '')] = _0x3abe27['getUniformLo' + 'cation'](_0x436be0, _0x1a7a60.name));
  }
  return {
    'program': _0x436be0, 'uniforms': _0x3a20da
  };
}, h = ({
  colorStops: _0x5ac356 = ['#5227FF', '#7cff67', '#5227FF'], amplitude: _0x1f8432 = 1, blend: _0x49434a = 0.5, speed: _0x2bb9d5 = 1, time: _0x3a100c, height: _0x389736 = 0.45, scale: _0x5abe62 = 1, glow: _0x406c61 = 0.6, brightness: _0x3a2720 = 1, layers: _0x58b0a2 = 1, direction: _0x55b467 = 'top', mouseInteraction: _0x493842 = !0, intro: _0x38bbd3 = !0, opacity: _0x1e633c = 1, lightMode: _0x50dc60 = !1, paused: _0x3345d0 = !1, dpr: _0x14df13, className: _0x4fb66b = '', style: _0x431945
}) => {
  const _0x2e1708 = {
    'zhsjl': function(_0x36b792, _0x153f7c) {
      return _0x36b792 - _0x153f7c;
    }, 'bgzVq': function(_0x9c8fc8, _0x24b902) {
      return _0x9c8fc8 / _0x24b902;
    }, 'Lsant': function(_0x4802d7, _0x20279e) {
      return _0x4802d7 * _0x20279e;
    }, 'UWLJI': function(_0x4bc7d5, _0x2c16c5) {
      return _0x4bc7d5 - _0x2c16c5;
    }, 'uKIHD': function(_0x256c4a, _0x1be6f9) {
      return _0x256c4a / _0x1be6f9;
    }, 'THhqw': function(_0x461cb2, _0x45fa08) {
      return _0x461cb2 - _0x45fa08;
    }, 'GyPFP': function(_0x5679b8, _0x5f27bb) {
      return _0x5679b8(_0x5f27bb);
    }, 'AUtmk': function(_0x13869d) {
      return _0x13869d();
    }, 'FsCwQ': function(_0x55d3a3, _0x27cfea) {
      return _0x55d3a3 <= _0x27cfea;
    }, 'zfRkk': function(_0x38169e, _0x1b48ad, _0x31ad0f, _0x3e0b76) {
      return _0x38169e(_0x1b48ad, _0x31ad0f, _0x3e0b76);
    }
  };
  let _0xdf2dc9 = (0, r.useRef)(null), _0x3c922e = (0, r.useRef)(null), _0x356f44 = (0, r.useRef)(null), _0xa173eb = (Array.isArray(_0x5ac356) ? _0x5ac356: []).filter(Boolean).map(String).slice(0, a), _0x24a032 = {
    'stops': _0xa173eb.length >= 2 ? _0xa173eb: _0xa173eb.length === 1 ? [_0xa173eb[0], _0xa173eb[0]]: ['#5227FF', '#7cff67'], 'amplitude': Math.max(0, _0x1f8432), 'blend': u(_0x49434a, 0, 1), 'speed': _0x2bb9d5, 'time': _0x3a100c, 'height': _0x2e1708.zfRkk(u, _0x389736, 0, 1), 'scale': Math.max(0.1, _0x5abe62), 'glow': Math.max(0, _0x406c61), 'brightness': Math.max(0, _0x3a2720), 'layers': u(Math.round(_0x58b0a2), 1, o), 'flip': +(_0x55b467 === 'bottom'), 'mouseInteraction': _0x493842, 'intro': _0x38bbd3, 'opacity': u(_0x1e633c, 0, 1), 'lightMode': _0x50dc60, 'paused': _0x3345d0, 'dpr': _0x14df13
  }, _0xa4ee9f = (0, r.useRef)(_0x24a032);
  return _0xa4ee9f.current = _0x24a032, (0, r.useEffect)(() => {
    const _0x449e4a = {
      'yVCiP': function(_0xeda9c2, _0x54a587) {
        return _0xeda9c2 / _0x54a587;
      }, 'RLmYJ': function(_0x27ac10, _0x3dc8c) {
        return _0x27ac10 / _0x3dc8c;
      }, 'jyWiJ': function(_0x436d8d, _0xc524f1) {
        return _0x2e1708.FsCwQ(_0x436d8d, _0xc524f1);
      }
    };
    let _0x22b2a6 = _0xdf2dc9.current, _0x4b178c = _0x3c922e.current, _0x33963b = _0x4b178c?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x22b2a6 || !_0x4b178c || !_0x33963b) return;
    let _0x264892 = m(_0x33963b);
    if (!_0x264892) return;
    let _0x68258c = _0x264892.uniforms, _0x384291 = _0x33963b.createBuffer(), _0x29bdb1 = _0x33963b['createVertex' + 'Array']();
    _0x33963b['bindVertexAr' + 'ray'](_0x29bdb1), _0x33963b.bindBuffer(_0x33963b.ARRAY_BUFFER, _0x384291), _0x33963b.bufferData(_0x33963b.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x33963b.STATIC_DRAW), _0x33963b['enableVertex' + 'AttribArray'](0), _0x33963b['vertexAttrib' + 'Pointer'](0, 2, _0x33963b.FLOAT, !1, 0, 0);
    let _0x347b1b = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x5dc81a = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x3be15a = new Map(), _0x58788a = _0x3e3549 => {
      if (_0x3be15a.has(_0x3e3549)) return _0x3be15a.get(_0x3e3549);
      let _0x1490be = [1, 1, 1];
      if (_0x347b1b) {
        _0x347b1b.clearRect(0, 0, 1, 1), _0x347b1b.fillStyle = '#ffffff', _0x347b1b.fillStyle = _0x3e3549, _0x347b1b.fillRect(0, 0, 1, 1);
        let[_0x2f0f6c, _0x55c098, _0x5734e7] = _0x347b1b.getImageData(0, 0, 1, 1).data;
        _0x1490be = [_0x2f0f6c / 255, _0x449e4a.yVCiP(_0x55c098, 255), _0x449e4a.RLmYJ(_0x5734e7, 255)];
      }
      return _0x3be15a.set(_0x3e3549, _0x1490be), _0x1490be;
    }, _0x252219 = new Float32Array(15), _0x5b815f = {
      'width': 1, 'height': 1
    }, _0x12c668 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x31bff3 = {
      'clock': 0, 'px': 0, 'py': 0.5, 'reach': 0, 'reveal': _0xa4ee9f.current.intro && !_0x5dc81a ? 0: 1
    }, _0x4cc9c9 = 0, _0x3fd5c8 = 0, _0x3099ea = !0, _0x1fe14a = () => {
      let _0x54a8c6 = _0xa4ee9f.current;
      f(_0x54a8c6.stops.map(_0x1931b4 => d(_0x58788a(_0x1931b4)))).forEach((_0x178be5, _0x5e6652) => _0x252219.set(_0x178be5, _0x5e6652 * 3));
      let _0x46e1a4 = _0x31bff3.reveal;
      _0x33963b.viewport(0, 0, _0x4b178c.width, _0x4b178c.height), _0x33963b.useProgram(_0x264892.program), _0x33963b['bindVertexAr' + 'ray'](_0x29bdb1), _0x33963b.uniform2f(_0x68258c.uResolution, _0x4b178c.width, _0x4b178c.height), _0x33963b.uniform1f(_0x68258c.uTime, _0x54a8c6.time === void 0 ? _0x31bff3.clock: _0x54a8c6.time * _0x54a8c6.speed * 0.1), _0x33963b.uniform3fv(_0x68258c.uStops, _0x252219), _0x33963b.uniform1i(_0x68258c.uStopCount, _0x54a8c6.stops.length), _0x33963b.uniform1f(_0x68258c.uAmplitude, _0x54a8c6.amplitude), _0x33963b.uniform1f(_0x68258c.uBlend, _0x54a8c6.blend), _0x33963b.uniform1f(_0x68258c.uHeight, _0x54a8c6.height), _0x33963b.uniform1f(_0x68258c.uScale, _0x54a8c6.scale), _0x33963b.uniform1f(_0x68258c.uGlow, _0x54a8c6.glow), _0x33963b.uniform1f(_0x68258c.uBrightness, _0x54a8c6.brightness), _0x33963b.uniform1i(_0x68258c.uLayers, _0x54a8c6.layers), _0x33963b.uniform1f(_0x68258c.uFlip, _0x54a8c6.flip), _0x33963b.uniform3f(_0x68258c.uPointer, _0x31bff3.px, _0x31bff3.py, _0x31bff3.reach), _0x33963b.uniform1f(_0x68258c.uReveal, 1 - _0x2e1708.zhsjl(1, _0x46e1a4)**3), _0x33963b.uniform1f(_0x68258c.uOpacity, _0x54a8c6.opacity), _0x33963b.uniform1f(_0x68258c.uLightMode, +!!_0x54a8c6.lightMode), _0x33963b.drawArrays(_0x33963b.TRIANGLES, 0, 3);
    }, _0x38eda3 = _0x5b2f06 => {
      if (_0x4cc9c9 = 0, !_0x3099ea || document.hidden) return;
      let _0x3a362b = _0xa4ee9f.current, _0x6fd0b1 = _0x3fd5c8 ? u(_0x2e1708.bgzVq(_0x5b2f06 - _0x3fd5c8, 1000), 0.0005, 0.05): _0x2e1708.bgzVq(1, 60);
      if (_0x3fd5c8 = _0x5b2f06, _0x3a362b.paused) {
        _0x31bff3.reveal = 1, _0x1fe14a(), _0x3fd5c8 = 0;
        return;
      }
      let _0x95d1b2 = +!_0x5dc81a;
      _0x31bff3.clock += _0x2e1708.Lsant(_0x6fd0b1, _0x3a362b.speed) * _0x95d1b2;
      let _0xb8001 = _0x3a362b['mouseInterac' + 'tion'] && _0x12c668.inside && !_0x5dc81a, _0x221b23 = 1 - Math.exp(-_0x6fd0b1 / 0.6);
      if (_0xb8001) {
        let _0x23f215 = (_0x12c668.x - _0x5b815f.width / 2) / _0x5b815f.height, _0xbb78e9 = _0x3a362b.flip ? _0x2e1708.UWLJI(1, _0x2e1708.uKIHD(_0x12c668.y, _0x5b815f.height)): _0x12c668.y / _0x5b815f.height;
        _0x31bff3.px += _0x2e1708.THhqw(_0x23f215, _0x31bff3.px) * _0x221b23, _0x31bff3.py += (_0xbb78e9 - _0x31bff3.py) * _0x221b23;
      }
      _0x31bff3.reach += (+!!_0xb8001 - _0x31bff3.reach) * (1 - Math.exp(_0x2e1708.uKIHD(-_0x6fd0b1, _0xb8001 ? 0.9: 1.4))), !_0x3a362b.intro || _0x5dc81a ? _0x31bff3.reveal = 1: _0x31bff3.reveal < 1 && (_0x31bff3.reveal = Math.min(1, _0x31bff3.reveal + _0x6fd0b1 / s)), _0x1fe14a(), _0x4cc9c9 = requestAnimationFrame(_0x38eda3);
    }, _0x2239cc = () => {
      !_0x4cc9c9 && _0x3099ea && !document.hidden && (_0x4cc9c9 = _0x2e1708.GyPFP(requestAnimationFrame, _0x38eda3));
    }, _0x164948 = () => {
      let _0xa79dc8 = _0xa4ee9f.current, _0x2bbae6 = Math.max(1, _0x22b2a6.clientWidth), _0x57473e = Math.max(1, _0x22b2a6.clientHeight), _0x342423 = Math.min(_0xa79dc8.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x5b815f.width = _0x2bbae6, _0x5b815f.height = _0x57473e, _0x4b178c.width = Math.max(1, Math.round(_0x2bbae6 * _0x342423)), _0x4b178c.height = Math.max(1, Math.round(_0x57473e * _0x342423)), _0x1fe14a(), _0x2239cc();
    }, _0x400ae0 = _0x12f0d7 => {
      let _0x4806b1 = _0x22b2a6['getBoundingC' + 'lientRect']();
      _0x12c668.x = _0x12f0d7.clientX - _0x4806b1.left, _0x12c668.y = _0x12f0d7.clientY - _0x4806b1.top;
      let _0x33b40d = _0x12c668.inside;
      if (_0x12c668.inside = _0x12c668.x >= 0 && _0x12c668.y >= 0 && _0x12c668.x <= _0x4806b1.width && _0x449e4a.jyWiJ(_0x12c668.y, _0x4806b1.height), _0x12c668.inside && !_0x33b40d) {
        let _0x5084f6 = _0xa4ee9f.current;
        _0x31bff3.px = (_0x12c668.x - _0x4806b1.width / 2) / Math.max(1, _0x4806b1.height), _0x31bff3.py = _0x5084f6.flip ? 1 - _0x12c668.y / Math.max(1, _0x4806b1.height): _0x449e4a.yVCiP(_0x12c668.y, Math.max(1, _0x4806b1.height));
      }
      _0xa4ee9f.current.paused || _0x2239cc();
    }, _0x5e9eac = _0x3606ff => {
      _0x3606ff.pointerType !== 'mouse' && (_0x12c668.inside = !1);
    }, _0x5aa99c = () => {
      _0x12c668.inside = !1;
    }, _0x594129 = () => {
      _0x3fd5c8 = 0, _0x2239cc();
    }, _0x178707 = new ResizeObserver(_0x164948);
    _0x178707.observe(_0x22b2a6);
    let _0x25ffe4 = new IntersectionObserver(_0x1d8c20 => {
      _0x3099ea = _0x1d8c20.some(_0x9411e8 => _0x9411e8['isIntersecti' + 'ng']), _0x3099ea && (_0x3fd5c8 = 0, _0x2239cc());
    });
    _0x25ffe4.observe(_0x22b2a6), window['addEventList' + 'ener']('pointermove', _0x400ae0, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x400ae0, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x5e9eac, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x5e9eac, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x5aa99c), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x594129), _0x164948();
    let _0xb4ae35 = _0xa4ee9f.current.dpr;
    return _0x356f44.current = () => {
      let _0x2df8c1 = _0xa4ee9f.current;
      if (_0x2df8c1.dpr !== _0xb4ae35) {
        _0xb4ae35 = _0x2df8c1.dpr, _0x164948();
        return;
      }
      _0x4cc9c9 || _0x2e1708.AUtmk(_0x1fe14a), _0x2e1708.AUtmk(_0x2239cc);
    }, () => {
      cancelAnimationFrame(_0x4cc9c9), _0x356f44.current = null, _0x178707.disconnect(), _0x25ffe4.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x400ae0), window['removeEventL' + 'istener']('pointerdown', _0x400ae0), window['removeEventL' + 'istener']('pointerup', _0x5e9eac), window['removeEventL' + 'istener']('pointercance' + 'l', _0x5e9eac), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x5aa99c), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x594129), _0x33963b['deleteProgra' + 'm'](_0x264892.program), _0x33963b.deleteBuffer(_0x384291), _0x33963b['deleteVertex' + 'Array'](_0x29bdb1), _0x33963b.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x356f44.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0xdf2dc9, 'className': 'aurora-conta' + 'iner' + (_0x4fb66b ? ' ' + _0x4fb66b: ''), 'style': _0x431945, 'children': (0, i.jsx)(_0x4c62b1, {
      'canvasRef': _0x3c922e, 'className': 'aurora-canva' + 's'
    })
  });
};
export {
  h as default
};

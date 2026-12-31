import {
  i as _0x427cbb, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x23669e
}
from './shell-1OUqMGnN.js';
var r = _0x427cbb(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uTime;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform ve' + 'c2 uTarget;\n' + 'uniform vec2' + ' uRot;\nunifo' + 'rm vec2 uPil' + 'larRot;\nunif' + 'orm vec2 uWa' + 've;\nuniform ' + 'float uShift' + ';\nuniform fl' + 'oat uPillarW' + 'idth;\nunifor' + 'm float uPil' + 'larHeight;\nu' + 'niform int u' + 'Detail;\nunif' + 'orm vec3 uTo' + 'pColor;\nunif' + 'orm vec3 uBo' + 'ttomColor;\nu' + 'niform float' + ' uGlowAmount' + ';\nuniform fl' + 'oat uWidthNo' + 'rm;\nout vec4' + ' outColor;\n\n' + 'void main() ' + '{\n  vec2 vUv' + ' = gl_FragCo' + 'ord.xy / uTa' + 'rget;\n  vec2' + ' uv = (vUv *' + ' 2.0 - 1.0) ' + '* vec2(uReso' + 'lution.x / u' + 'Resolution.y' + ', 1.0);\n  uv' + '.x -= uShift' + ';\n  uv = vec' + '2(uPillarRot' + '.x * uv.x - ' + 'uPillarRot.y' + ' * uv.y, uPi' + 'llarRot.y * ' + 'uv.x + uPill' + 'arRot.x * uv' + '.y);\n\n  vec3' + ' ro = vec3(0' + '.0, 0.0, -10' + '.0);\n  vec3 ' + 'rd = normali' + 'ze(vec3(uv, ' + '1.0));\n  vec' + '3 origin = v' + 'ec3(uRot.x *' + ' ro.x - uRot' + '.y * ro.z, r' + 'o.y, uRot.y ' + '* ro.x + uRo' + 't.x * ro.z);' + '\n  vec3 dir ' + '= vec3(uRot.' + 'x * rd.x - u' + 'Rot.y * rd.z' + ', rd.y, uRot' + '.y * rd.x + ' + 'uRot.x * rd.' + 'z);\n\n  float' + ' glow = 0.0;' + '\n  float lif' + 't = 0.0;\n  f' + 'loat t = 0.1' + ';\n  for (int' + ' i = 0; i < ' + '80; i++) {\n ' + '   vec3 p = ' + 'orig' + ('in + dir * t' + ';\n    vec3 q' + ' = p;\n    q.' + 'y = p.y * uP' + 'illarHeight ' + '+ uTime;\n\n  ' + '  float freq' + ' = 1.0;\n    ' + 'float amp = ' + '1.0;\n    for' + ' (int j = 0;' + ' j < 6; j++)' + ' {\n      if ' + '(j >= uDetai' + 'l) break;\n  ' + '    q.xz = v' + 'ec2(uWave.y ' + '* q.x - uWav' + 'e.x * q.z, u' + 'Wave.x * q.x' + ' + uWave.y *' + ' q.z);\n     ' + ' q += cos(q.' + 'zxy * freq -' + ' uTime * flo' + 'at(j) * 2.0)' + ' * amp;\n    ' + '  freq *= 2.' + '0;\n      amp' + ' *= 0.5;\n   ' + ' }\n\n    floa' + 't d = length' + '(cos(q.xz)) ' + '- 0.2;\n    f' + 'loat bound =' + ' length(p.xz' + ') - uPillarW' + 'idth;\n    fl' + 'oat h = max(' + '4.0 - abs(d ' + '- bound), 0.' + '0);\n    d = ' + 'max(d, bound' + ') + h * h * ' + '0.015625;\n  ' + '  d = abs(d)' + ' * 0.15 + 0.' + '01;\n\n    flo' + 'at weight = ' + '1.0 / d;\n   ' + ' glow += wei' + 'ght;\n    lif' + 't += clamp((' + '15.0 - p.y) ' + '/ 30.0, 0.0,' + ' 1.0) * weig' + 'ht;\n\n    t +' + '= d;\n    if ' + '(t > 50.0) b' + 'reak;\n  }\n\n ' + ' vec3 col = ' + 'tanh((uBotto' + 'mColor * glo' + 'w + (uTopCol' + 'or - uBottom' + 'Color) * lif' + 't) * uGlowAm' + 'ount / uWidt' + 'hNorm);\n  fl' + 'oat peak = m' + 'ax(col.r, ma' + 'x(col.g, col' + '.b));\n  outC' + 'olor = vec4(' + 'col, smooths' + 'tep(0.62, 1.' + '0, peak));\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uField' + 'Size;\nunifor' + 'm vec2 uView' + ';\nuniform ve' + 'c2 uAspect;\n' + 'uniform vec2' + ' uPillarRot;' + '\nuniform flo' + 'at uShift;\nu' + 'niform float' + ' uIntensity;' + '\nuniform flo' + 'at uNoiseInt' + 'ensity;\nunif' + 'orm float uL' + 'ightMode;\nun' + 'iform float ' + 'uNeutral;\nun' + 'iform float ' + 'uBloom;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uFlare' + ';\nuniform ve' + 'c4 uPulses[3' + '];\nout vec4 ' + 'outColor;\n\nv' + 'ec3 tap(vec2' + ' uv) {\n  ret' + 'urn textureL' + 'od(uField, u' + 'v, 0.0).rgb;' + '\n}\n\nvec3 bic' + 'ubic(vec2 uv' + ') {\n  vec2 p' + 'osition = uv' + ' * uFieldSiz' + 'e;\n  vec2 ce' + 'nter = floor' + '(position - ' + '0.5) + 0.5;\n' + '  vec2 f = p' + 'osition - ce' + 'nter;\n  vec2' + ' w0 = f * (-' + '0.5 + f * (1' + '.0 - 0.5 * f' + '));\n  vec2 w' + '1 = 1.0 + f ' + '* f * (-2.5 ' + '+ 1.5 * f);\n' + '  vec2 w2 = ' + 'f * (0.5 + f' + ' * (2.0 - 1.' + '5 * f));\n  v' + 'ec2 w3 = f *' + ' f * (-0.5 +' + ' 0.5 * f);\n ' + ' vec2 w12 = ' + 'w1 + w2;\n  v' + 'ec2 t0 = (ce' + 'nter - 1.0) ' + '/ uFieldSize' + ';\n  vec2 t3 ' + '= (center + ' + '2.0) / uFiel' + 'dSize;\n  vec' + '2 t12 = (cen' + 'ter + w2 / w' + '12) / uField' + 'Size;\n  vec3' + ' result = ve' + 'c3(0.0);\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't0.y' + (')) * w0.x * ' + 'w0.y;\n  resu' + 'lt += tap(ve' + 'c2(t12.x, t0' + '.y)) * w12.x' + ' * w0.y;\n  r' + 'esult += tap' + '(vec2(t3.x, ' + 't0.y)) * w3.' + 'x * w0.y;\n  ' + 'result += ta' + 'p(vec2(t0.x,' + ' t12.y)) * w' + '0.x * w12.y;' + '\n  result +=' + ' tap(vec2(t1' + '2.x, t12.y))' + ' * w12.x * w' + '12.y;\n  resu' + 'lt += tap(ve' + 'c2(t3.x, t12' + '.y)) * w3.x ' + '* w12.y;\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't3.y)) * w0.' + 'x * w3.y;\n  ' + 'result += ta' + 'p(vec2(t12.x' + ', t3.y)) * w' + '12.x * w3.y;' + '\n  result +=' + ' tap(vec2(t3' + '.x, t3.y)) *' + ' w3.x * w3.y' + ';\n  return m' + 'ax(result, 0' + '.0);\n}\n\nfloa' + 't smootherst' + 'ep01(float t' + ') {\n  t = cl' + 'amp(t, 0.0, ' + '1.0);\n  retu' + 'rn t * t * t' + ' * (t * (t *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec2 uv' + ' = gl_FragCo' + 'ord.xy / uVi' + 'ew;\n  vec3 c' + 'ol = bicubic' + '(uv);\n\n  if ' + '(uBloom > 0.' + '0) {\n    vec' + '4 l3 = textu' + 'reLod(uField' + ', uv, 3.0);\n' + '    vec4 l4 ' + '= textureLod' + '(uField, uv,' + ' 4.0);\n    v' + 'ec4 l5 = tex' + 'tureLod(uFie' + 'ld, uv, 5.0)' + ';\n    vec4 l' + '6 = textureL' + 'od(uField, u' + 'v, 6.0);\n   ' + ' float halo ' + '= l3.a * 0.3' + ' + l4.a * 0.' + '3 + l5.a * 0' + '.25 + l6.a *' + ' 0.15;\n    v' + 'ec3 tint = l' + '4.rgb + l5.r' + 'gb;\n    tint' + ' /= max(max(' + 'tint.r, max(' + 'tint.g, tint' + '.b)), 0.001)' + ';\n  ') + ('  vec3 glow ' + '= clamp(tint' + ' * halo * uB' + 'loom * 1.1, ' + '0.0, 1.0);\n ' + '   col = 1.0' + ' - (1.0 - cl' + 'amp(col, 0.0' + ', 1.0)) * (1' + '.0 - glow);\n' + '  }\n\n  vec2 ' + 'p = (uv * 2.' + '0 - 1.0) * u' + 'Aspect;\n  p.' + 'x -= uShift;' + '\n  float axi' + 's = uPillarR' + 'ot.y * p.x +' + ' uPillarRot.' + 'x * p.y;\n\n  ' + 'float boost ' + '= 0.0;\n  for' + ' (int i = 0;' + ' i < 3; i++)' + ' {\n    vec4 ' + 'pulse = uPul' + 'ses[i];\n    ' + 'if (pulse.y ' + '<= 0.0) cont' + 'inue;\n    fl' + 'oat offset =' + ' (axis - pul' + 'se.x) / 0.24' + ';\n    boost ' + '+= exp(-offs' + 'et * offset)' + ' * pulse.y;\n' + '  }\n  float ' + 'head = (axis' + ' - uReveal +' + ' 0.35) / 0.3' + ';\n  boost +=' + ' exp(-head *' + ' head) * uFl' + 'are;\n  float' + ' lum = max(c' + 'ol.r, max(co' + 'l.g, col.b))' + ';\n  col += m' + 'ix(col, vec3' + '(lum), 0.45)' + ' * boost * 1' + '.8;\n\n  col -' + '= fract(sin(' + 'dot(gl_FragC' + 'oord.xy, vec' + '2(12.9898, 7' + '8.233))) * 4' + '3758.5453) /' + ' 15.0 * uNoi' + 'seIntensity;' + '\n  vec3 resu' + 'lt = clamp(c' + 'ol * uIntens' + 'ity, 0.0, 1.' + '0);\n\n  float' + ' mask = smoo' + 'thstep(uReve' + 'al, uReveal ' + '- 0.9, axis)' + ';\n  float ed' + 'ge = uFade *' + ' 0.5;\n  if (' + 'edge > 0.0) ' + '{\n    mask *' + '= smootherst' + 'ep01(uv.x / ' + 'edge) * smoo' + 'therstep01((' + '1.0 - uv.x) ' + '/ edge);\n   ' + ' mask *= smo' + 'otherstep01(' + 'uv.y') + (' / edge) * s' + 'mootherstep0' + '1((1.0 - uv.' + 'y) / edge);\n' + '  }\n\n  if (u' + 'LightMode > ' + '0.5) {\n    f' + 'loat energy ' + '= max(result' + '.r, max(resu' + 'lt.g, result' + '.b));\n    ve' + 'c3 hue = res' + 'ult / max(en' + 'ergy, 0.001)' + ';\n    float ' + 'coverage = s' + 'moothstep(0.' + '025, 0.95, e' + 'nergy);\n    ' + 'hue = pow(cl' + 'amp(hue, 0.0' + ', 1.0), vec3' + '(1.25));\n   ' + ' vec3 tinted' + ' = mix(vec3(' + '1.0), hue, c' + 'overage * 0.' + '94 * mask);\n' + '    vec3 ink' + ' = vec3(1.0)' + ' - pow(resul' + 't, vec3(1.6)' + ') * 0.85 * m' + 'ask;\n    res' + 'ult = mix(ti' + 'nted, ink, u' + 'Neutral);\n  ' + '} else {\n   ' + ' result *= m' + 'ask;\n  }\n  o' + 'utColor = ve' + 'c4(result, 1' + '.0);\n}'), c = {
  'low': 0.35, 'medium': 0.5, 'high': 0.6
}, l = 2.1, u = 1.4, d = 0.25, f = (_0x47b08f, _0xe896ac, _0x18b98a) => Math.min(_0x18b98a, Math.max(_0xe896ac, _0x47b08f)), p = _0x54a029 => 1 - (1 - _0x54a029)**3, m = _0x83c371 => _0x83c371 * _0x83c371 * _0x83c371 * (_0x83c371 * (_0x83c371 * 6 - 15) + 10), h = (_0x381835, _0x4769e0, _0xe90e46) => {
  let _0x1412fe = _0x381835.createShader(_0x4769e0);
  return _0x1412fe ? (_0x381835.shaderSource(_0x1412fe, _0xe90e46), _0x381835['compileShade' + 'r'](_0x1412fe), _0x381835['getShaderPar' + 'ameter'](_0x1412fe, _0x381835['COMPILE_STAT' + 'US']) ? _0x1412fe: (_0x381835.deleteShader(_0x1412fe), null)): null;
}, g = (_0x1b2130, _0x49b163) => {
  let _0x39c7b3 = h(_0x1b2130, _0x1b2130['VERTEX_SHADE' + 'R'], a), _0x4db65d = h(_0x1b2130, _0x1b2130['FRAGMENT_SHA' + 'DER'], _0x49b163), _0x1c8fa0 = _0x1b2130['createProgra' + 'm']();
  if (!_0x39c7b3 || !_0x4db65d || !_0x1c8fa0) return null;
  if (_0x1b2130.attachShader(_0x1c8fa0, _0x39c7b3), _0x1b2130.attachShader(_0x1c8fa0, _0x4db65d), _0x1b2130['bindAttribLo' + 'cation'](_0x1c8fa0, 0, 'aPosition'), _0x1b2130.linkProgram(_0x1c8fa0), _0x1b2130.deleteShader(_0x39c7b3), _0x1b2130.deleteShader(_0x4db65d), !_0x1b2130['getProgramPa' + 'rameter'](_0x1c8fa0, _0x1b2130.LINK_STATUS)) return _0x1b2130['deleteProgra' + 'm'](_0x1c8fa0), null;
  let _0x23a1fa = {}, _0x49394a = _0x1b2130['getProgramPa' + 'rameter'](_0x1c8fa0, _0x1b2130['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x4d0367 = 0; _0x4d0367 < _0x49394a; _0x4d0367++) {
    let _0x3ce7b0 = _0x1b2130['getActiveUni' + 'form'](_0x1c8fa0, _0x4d0367);
    _0x3ce7b0 && (_0x23a1fa[_0x3ce7b0.name.replace(/\[0\]$/, '')] = _0x1b2130['getUniformLo' + 'cation'](_0x1c8fa0, _0x3ce7b0.name));
  }
  return {
    'program': _0x1c8fa0, 'uniforms': _0x23a1fa
  };
}, _ = ({
  topColor: _0x29d822 = '#5227FF', bottomColor: _0x3ebb36 = '#FF9FFC', intensity: _0x354395 = 1, rotationSpeed: _0x4f99d1 = 0.3, flow: _0x87d601 = 1, interactive: _0x1e66e7 = !0, clickPulse: _0x2819b5 = !0, glowAmount: _0x239e0f = 0.002, bloom: _0x120ab0 = 0.5, pillarWidth: _0x27b52e = 3, pillarHeight: _0x326966 = 0.4, pillarRotation: _0x5959a0 = 25, twist: _0x1e3675 = 0.4, detail: _0x27d2d1 = 4, noiseIntensity: _0x37198b = 0.5, fade: _0x71843a = 0, intro: _0x34b274 = !0, mixBlendMode: _0x3ac157 = 'screen', quality: _0xfb1894 = 'high', resolution: _0x55a5c5, lightMode: _0x2e7c1c = !1, paused: _0x1e5592 = !1, className: _0x5e490c = '', style: _0x5f51e6
}) => {
  const _0x1af973 = {
    'MsdMk': function(_0x29731c, _0x466c7c) {
      return _0x29731c / _0x466c7c;
    }, 'kqtPx': function(_0x459819, _0x359ae1) {
      return _0x459819 * _0x359ae1;
    }, 'EUdtz': function(_0x4e691e, _0x2dca7e) {
      return _0x4e691e(_0x2dca7e);
    }, 'dORVV': function(_0xfcb981, _0x377ff0) {
      return _0xfcb981(_0x377ff0);
    }, 'DkNuG': function(_0x222d5b, _0x5b8083) {
      return _0x222d5b * _0x5b8083;
    }, 'RStkU': function(_0x41affd, _0x3eede6) {
      return _0x41affd * _0x3eede6;
    }, 'LPQek': function(_0x19a648, _0xdd1e7b) {
      return _0x19a648 + _0xdd1e7b;
    }, 'BxfeP': function(_0x1cbc8b, _0x22c369) {
      return _0x1cbc8b * _0x22c369;
    }, 'FFtjY': function(_0x3a2753, _0x228f3c, _0x4bc3af, _0x4b1ea4) {
      return _0x3a2753(_0x228f3c, _0x4bc3af, _0x4b1ea4);
    }, 'rUvwD': function(_0x58477c, _0x2669f9) {
      return _0x58477c + _0x2669f9;
    }, 'rsnlg': function(_0x34b76e, _0x2b4de0) {
      return _0x34b76e >= _0x2b4de0;
    }, 'gSyKJ': function(_0x38cb5a, _0xc7924e) {
      return _0x38cb5a >= _0xc7924e;
    }, 'yRfFH': function(_0x4cf0fb, _0x449032) {
      return _0x4cf0fb <= _0x449032;
    }, 'TesOg': function(_0x496ee9, _0x3595e6) {
      return _0x496ee9(_0x3595e6);
    }, 'KRYpy': function(_0x58329f, _0x3e13f9) {
      return _0x58329f !== _0x3e13f9;
    }, 'IfIGK': function(_0x16a027, _0x294544) {
      return _0x16a027 || _0x294544;
    }, 'CmeCF': function(_0xc61e73, _0x337670) {
      return _0xc61e73(_0x337670);
    }, 'rNmLu': function(_0x295750) {
      return _0x295750();
    }
  };
  let _0x499dda = (0, r.useRef)(null), _0x390af2 = (0, r.useRef)(null), _0x3cb5ac = (0, r.useRef)(null), _0x17d30c = (0, r.useRef)(null), [_0x5c8cef, _0xc98aa2] = (0, r.useState)(0);
  return _0x17d30c.current = {
    'topColor': String(_0x29d822), 'bottomColor': _0x1af973.EUdtz(String, _0x3ebb36), 'intensity': Math.max(0, _0x354395), 'rotationSpeed': _0x4f99d1, 'flow': _0x87d601, 'interactive': _0x1e66e7, 'clickPulse': _0x2819b5, 'glowAmount': Math.max(0, _0x239e0f), 'bloom': Math.max(0, _0x120ab0), 'pillarWidth': Math.max(0.05, _0x27b52e), 'pillarHeight': _0x326966, 'pillarRotation': _0x5959a0, 'twist': _0x1e3675, 'detail': Math.round(f(_0x27d2d1, 1, 6)), 'noiseIntensity': Math.max(0, _0x37198b), 'fade': f(_0x71843a, 0, 1), 'intro': _0x34b274, 'scale': f(_0x55a5c5 ?? c[_0xfb1894] ?? c.high, d, 2), 'lightMode': _0x2e7c1c, 'paused': _0x1e5592
  }, (0, r.useEffect)(() => {
    const _0x55f369 = {
      'wQtRv': function(_0x1e3213, _0x217066) {
        return _0x1e3213 > _0x217066;
      }, 'yATFz': function(_0x4fdfb5, _0x365458) {
        return _0x4fdfb5 * _0x365458;
      }, 'VaGBw': function(_0xbceb95, _0x2c02a4) {
        return _0xbceb95 - _0x2c02a4;
      }, 'doBtQ': function(_0x3b1506, _0x1e3349) {
        return _0x1af973.KRYpy(_0x3b1506, _0x1e3349);
      }, 'ycFZo': function(_0x4dd3c9, _0x45c5fe) {
        return _0x4dd3c9 / _0x45c5fe;
      }, 'tURXT': function(_0x1b7310, _0x54482f) {
        return _0x1b7310 >= _0x54482f;
      }, 'IPfFF': function(_0xd0ebe3, _0x2c732d) {
        return _0x1af973.IfIGK(_0xd0ebe3, _0x2c732d);
      }, 'EgqWr': function(_0x5cd856, _0x288928) {
        return _0x1af973.CmeCF(_0x5cd856, _0x288928);
      }, 'cifiG': function(_0x13a748) {
        return _0x13a748();
      }, 'OlfnE': function(_0x4a8d4e) {
        return _0x4a8d4e();
      }
    };
    let _0x22bc35 = _0x499dda.current, _0x5763d3 = _0x390af2.current, _0x35e924 = _0x5763d3?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x22bc35 || !_0x5763d3 || !_0x35e924) return;
    let _0x486c41 = !!_0x35e924.getExtension('EXT_color_bu' + 'ffer_float'), _0x3717e1 = g(_0x35e924, o), _0x45a871 = g(_0x35e924, s);
    if (!_0x3717e1 || !_0x45a871) return;
    let _0x2407cc = _0x370343 => {
      _0x370343['preventDefau' + 'lt']();
    }, _0x4fb12f = () => _0xc98aa2(_0x2616d4 => _0x2616d4 + 1);
    _0x5763d3['addEventList' + 'ener']('webglcontext' + 'lost', _0x2407cc), _0x5763d3['addEventList' + 'ener']('webglcontext' + 'restored', _0x4fb12f);
    let _0x2e64e2 = _0x35e924.createBuffer(), _0x3e9243 = _0x35e924['createVertex' + 'Array']();
    _0x35e924['bindVertexAr' + 'ray'](_0x3e9243), _0x35e924.bindBuffer(_0x35e924.ARRAY_BUFFER, _0x2e64e2), _0x35e924.bufferData(_0x35e924.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x35e924.STATIC_DRAW), _0x35e924['enableVertex' + 'AttribArray'](0), _0x35e924['vertexAttrib' + 'Pointer'](0, 2, _0x35e924.FLOAT, !1, 0, 0);
    let _0x44e9ea = null, _0x4a46f5 = _0x35e924['createFrameb' + 'uffer'](), _0x141c22 = {
      'width': 0, 'height': 0
    }, _0x580054 = (_0x60811e, _0x24d81c) => {
      if (_0x141c22.width === _0x60811e && _0x141c22.height === _0x24d81c) return;
      _0x141c22.width = _0x60811e, _0x141c22.height = _0x24d81c, _0x44e9ea && _0x35e924['deleteTextur' + 'e'](_0x44e9ea), _0x44e9ea = _0x35e924['createTextur' + 'e'](), _0x35e924.bindTexture(_0x35e924.TEXTURE_2D, _0x44e9ea);
      let _0x2e485b = Math.floor(Math.log2(Math.max(_0x60811e, _0x24d81c))) + 1;
      _0x35e924.texStorage2D(_0x35e924.TEXTURE_2D, _0x2e485b, _0x486c41 ? _0x35e924.RGBA16F: _0x35e924.RGBA8, _0x60811e, _0x24d81c), _0x35e924['texParameter' + 'i'](_0x35e924.TEXTURE_2D, _0x35e924['TEXTURE_MIN_' + 'FILTER'], _0x35e924['LINEAR_MIPMA' + 'P_LINEAR']), _0x35e924['texParameter' + 'i'](_0x35e924.TEXTURE_2D, _0x35e924['TEXTURE_MAG_' + 'FILTER'], _0x35e924.LINEAR), _0x35e924['texParameter' + 'i'](_0x35e924.TEXTURE_2D, _0x35e924['TEXTURE_WRAP' + '_S'], _0x35e924['CLAMP_TO_EDG' + 'E']), _0x35e924['texParameter' + 'i'](_0x35e924.TEXTURE_2D, _0x35e924['TEXTURE_WRAP' + '_T'], _0x35e924['CLAMP_TO_EDG' + 'E']), _0x35e924['bindFramebuf' + 'fer'](_0x35e924.FRAMEBUFFER, _0x4a46f5), _0x35e924['framebufferT' + 'exture2D'](_0x35e924.FRAMEBUFFER, _0x35e924['COLOR_ATTACH' + 'MENT0'], _0x35e924.TEXTURE_2D, _0x44e9ea, 0);
    }, _0x661160 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x284a1f = new Map(), _0x3c8da0 = _0x25054e => {
      if (_0x284a1f.has(_0x25054e)) return _0x284a1f.get(_0x25054e);
      let _0x54cf65 = [1, 1, 1];
      if (_0x661160) {
        _0x661160.clearRect(0, 0, 1, 1), _0x661160.fillStyle = '#ffffff', _0x661160.fillStyle = _0x25054e, _0x661160.fillRect(0, 0, 1, 1);
        let[_0x2d8a78, _0x4fcbf0, _0x34b3c8] = _0x661160.getImageData(0, 0, 1, 1).data;
        _0x54cf65 = [_0x1af973.MsdMk(_0x2d8a78, 255), _0x4fcbf0 / 255, _0x34b3c8 / 255];
      }
      return _0x284a1f.set(_0x25054e, _0x54cf65), _0x54cf65;
    }, _0x3529f1 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x25d776 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x1d8bad = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x1a6d20 = [], _0x2842a3 = new Float32Array(12), _0x2ee557 = {
      'clock': 0, 'intro': _0x17d30c.current.intro && !_0x3529f1 ? 0: 1, 'touch': 0, 'spin': 0, 'lean': 0, 'shift': 0, 'governor': 1, 'slow': 0, 'quick': 0
    }, _0x2e4dab = 0, _0x164002 = 0, _0x30f606 = !0, _0x3b65be = (_0x111a78, _0x2cef3d, _0xd0e53) => {
      let _0x1884d3 = _0x25d776.width / _0x25d776.height, _0x3e7bf4 = (_0x111a78 / _0x25d776.width * 2 - 1) * _0x1884d3 - _0x2ee557.shift, _0x3f8902 = 1 - _0x1af973.MsdMk(_0x2cef3d, _0x25d776.height) * 2;
      return Math.sin(_0xd0e53) * _0x3e7bf4 + Math.cos(_0xd0e53) * _0x3f8902;
    }, _0x50fbd8 = () => {
      let _0x45ee4a = _0x17d30c.current, _0x3812fe = Math.max(d, _0x45ee4a.scale * _0x2ee557.governor), _0xd1d82d = Math.max(1, Math.round(_0x1af973.kqtPx(_0x25d776.width, _0x3812fe))), _0xe9e022 = Math.max(1, Math.round(_0x25d776.height * _0x3812fe));
      _0x580054(_0xd1d82d, _0xe9e022);
      let _0x49c00c = _0x1af973.EUdtz(m, _0x2ee557.intro), _0x8e9860 = _0x1af973.dORVV(p, _0x2ee557.intro), _0x425e8a = (_0x45ee4a['pillarRotati' + 'on'] + _0x2ee557.lean) * Math.PI / 180, _0x2bb8c2 = _0x1af973.kqtPx(_0x2ee557.clock, 0.3) + _0x2ee557.spin, _0xf713a3 = _0x1af973.DkNuG(_0x45ee4a.pillarWidth, 0.3 + 0.7 * _0x49c00c);
      _0x35e924['bindVertexAr' + 'ray'](_0x3e9243);
      let _0x2f8f30 = _0x3717e1.uniforms;
      _0x35e924['bindFramebuf' + 'fer'](_0x35e924.FRAMEBUFFER, _0x4a46f5), _0x35e924.viewport(0, 0, _0x141c22.width, _0x141c22.height), _0x35e924.useProgram(_0x3717e1.program), _0x35e924.uniform1f(_0x2f8f30.uTime, _0x2ee557.clock * _0x45ee4a.flow), _0x35e924.uniform2f(_0x2f8f30.uResolution, _0x25d776.width, _0x25d776.height), _0x35e924.uniform2f(_0x2f8f30.uTarget, _0x141c22.width, _0x141c22.height), _0x35e924.uniform2f(_0x2f8f30.uRot, Math.cos(_0x2bb8c2), Math.sin(_0x2bb8c2)), _0x35e924.uniform2f(_0x2f8f30.uPillarRot, Math.cos(_0x425e8a), Math.sin(_0x425e8a)), _0x35e924.uniform2f(_0x2f8f30.uWave, Math.sin(_0x45ee4a.twist), Math.cos(_0x45ee4a.twist)), _0x35e924.uniform1f(_0x2f8f30.uShift, _0x2ee557.shift), _0x35e924.uniform1f(_0x2f8f30.uPillarWidth, _0xf713a3), _0x35e924.uniform1f(_0x2f8f30['uPillarHeigh' + 't'], _0x45ee4a.pillarHeight), _0x35e924.uniform1i(_0x2f8f30.uDetail, _0x45ee4a.detail), _0x35e924.uniform3fv(_0x2f8f30.uTopColor, _0x3c8da0(_0x45ee4a.topColor)), _0x35e924.uniform3fv(_0x2f8f30.uBottomColor, _0x3c8da0(_0x45ee4a.bottomColor)), _0x35e924.uniform1f(_0x2f8f30.uGlowAmount, _0x45ee4a.glowAmount), _0x35e924.uniform1f(_0x2f8f30.uWidthNorm, _0xf713a3 / 3), _0x35e924.drawArrays(_0x35e924.TRIANGLES, 0, 3), _0x35e924.bindTexture(_0x35e924.TEXTURE_2D, _0x44e9ea), _0x45ee4a.bloom > 0 && _0x35e924['generateMipm' + 'ap'](_0x35e924.TEXTURE_2D), _0x2842a3.fill(0), _0x1a6d20.forEach((_0x453a47, _0x5e1af8) => {
        _0x2842a3.set([_0x453a47.axis + _0x453a47.age * 1.7, Math.exp(-_0x453a47.age / (u * 0.45)), 0, 0], _0x5e1af8 * 4);
      });
      let _0x5ea743 = _0x45a871.uniforms;
      _0x35e924['bindFramebuf' + 'fer'](_0x35e924.FRAMEBUFFER, null), _0x35e924.viewport(0, 0, _0x5763d3.width, _0x5763d3.height), _0x35e924.useProgram(_0x45a871.program), _0x35e924['activeTextur' + 'e'](_0x35e924.TEXTURE0), _0x35e924.bindTexture(_0x35e924.TEXTURE_2D, _0x44e9ea), _0x35e924.uniform1i(_0x5ea743.uField, 0), _0x35e924.uniform2f(_0x5ea743.uFieldSize, _0x141c22.width, _0x141c22.height), _0x35e924.uniform2f(_0x5ea743.uView, _0x5763d3.width, _0x5763d3.height), _0x35e924.uniform2f(_0x5ea743.uAspect, _0x25d776.width / _0x25d776.height, 1), _0x35e924.uniform2f(_0x5ea743.uPillarRot, Math.cos(_0x425e8a), Math.sin(_0x425e8a)), _0x35e924.uniform1f(_0x5ea743.uShift, _0x2ee557.shift), _0x35e924.uniform1f(_0x5ea743.uIntensity, _0x1af973.RStkU(_0x45ee4a.intensity, 0.15 + 0.85 * _0x8e9860) * _0x1af973.LPQek(1, _0x1af973.BxfeP(0.12, _0x2ee557.touch))), _0x35e924.uniform1f(_0x5ea743['uNoiseIntens' + 'ity'], _0x45ee4a['noiseIntensi' + 'ty']), _0x35e924.uniform1f(_0x5ea743.uLightMode, +!!_0x45ee4a.lightMode);
      let _0x3f7ea3 = _0xa2851c => Math.max(..._0xa2851c) - Math.min(..._0xa2851c), _0x5c024a = Math.max(_0x3f7ea3(_0x3c8da0(_0x45ee4a.topColor)), _0x3f7ea3(_0x3c8da0(_0x45ee4a.bottomColor)));
      _0x35e924.uniform1f(_0x5ea743.uNeutral, 1 - _0x1af973.FFtjY(f, (_0x5c024a - 0.08) / 0.12, 0, 1)), _0x35e924.uniform1f(_0x5ea743.uBloom, _0x45ee4a.bloom), _0x35e924.uniform1f(_0x5ea743.uFade, _0x45ee4a.fade);
      let _0x513e39 = _0x1af973.rUvwD(_0x1af973.MsdMk(_0x25d776.width, _0x25d776.height), 1.2);
      _0x35e924.uniform1f(_0x5ea743.uReveal, _0x1af973.rsnlg(_0x2ee557.intro, 1) ? 10000: -_0x513e39 + _0x8e9860 * (_0x513e39 * 2 + 1.2)), _0x35e924.uniform1f(_0x5ea743.uFlare, _0x1af973.gSyKJ(_0x2ee557.intro, 1) ? 0: (1 - _0x8e9860) * 1.3 * Math.min(1, _0x2ee557.intro * 8)), _0x35e924.uniform4fv(_0x5ea743.uPulses, _0x2842a3), _0x35e924.drawArrays(_0x35e924.TRIANGLES, 0, 3);
    }, _0x11c235 = _0x2cdfb5 => {
      _0x55f369.wQtRv(_0x2cdfb5, 1 / 40) ? (_0x2ee557.slow += 1, _0x2ee557.quick = 0): _0x2cdfb5 < 1 / 55 && (_0x2ee557.quick += 1, _0x2ee557.slow = 0), _0x2ee557.slow > 20 ? (_0x2ee557.governor = Math.max(0.5, _0x2ee557.governor * 0.85), _0x2ee557.slow = 0): _0x2ee557.quick > 180 && _0x2ee557.governor < 1 && (_0x2ee557.governor = Math.min(1, _0x55f369.yATFz(_0x2ee557.governor, 1.1)), _0x2ee557.quick = 0);
    }, _0x236db7 = _0x22081e => {
      if (_0x2e4dab = 0, !_0x30f606 || document.hidden) return;
      let _0x24af8b = _0x17d30c.current, _0x947013 = _0x164002 ? Math.min(0.05, _0x55f369.VaGBw(_0x22081e, _0x164002) / 1000): 1 / 60;
      _0x164002 && _0x11c235((_0x22081e - _0x164002) / 1000), _0x164002 = _0x22081e;
      let _0x58f511 = !_0x24af8b.paused && !_0x3529f1 && _0x55f369.doBtQ(_0x24af8b['rotationSpee' + 'd'], 0);
      _0x58f511 && (_0x2ee557.clock += _0x947013 * 0.96 * _0x24af8b['rotationSpee' + 'd']), !_0x24af8b.intro || _0x3529f1 ? _0x2ee557.intro = 1: _0x2ee557.intro < 1 && (_0x2ee557.intro = Math.min(1, _0x2ee557.intro + _0x55f369.ycFZo(_0x947013, l)));
      let _0xf06b65 = _0x24af8b.interactive && _0x1d8bad.inside && !_0x3529f1, _0x1a6860 = _0xf06b65 ? _0x1d8bad.x / _0x25d776.width - 0.5: 0, _0x11c933 = 1 - Math.exp(-_0x947013 * 2.4);
      _0x2ee557.spin += (_0x1a6860 * 1.4 - _0x2ee557.spin) * _0x11c933, _0x2ee557.lean += (_0x1a6860 * 9 - _0x2ee557.lean) * _0x11c933, _0x2ee557.shift += (_0x55f369.yATFz(_0x1a6860 * 0.35, _0x55f369.ycFZo(_0x25d776.width, _0x25d776.height)) - _0x2ee557.shift) * _0x11c933, _0x2ee557.touch += (+!!_0xf06b65 - _0x2ee557.touch) * (1 - Math.exp(-_0x947013 * 3));
      for (let _0x45b5f2 = _0x1a6d20.length - 1; _0x55f369.tURXT(_0x45b5f2, 0); _0x45b5f2--) _0x1a6d20[_0x45b5f2].age += _0x947013, _0x1a6d20[_0x45b5f2].age > u * 2.2 && _0x1a6d20.splice(_0x45b5f2, 1);
      _0x50fbd8();
      let _0x290eda = _0x2ee557.intro < 1 || _0x1a6d20.length > 0 || Math.abs(_0x1a6860 * 1.4 - _0x2ee557.spin) > 0.0005 || Math.abs(+!!_0xf06b65 - _0x2ee557.touch) > 0.002;
      _0x55f369.IPfFF(_0x58f511, _0x290eda) ? _0x2e4dab = requestAnimationFrame(_0x236db7): _0x164002 = 0;
    }, _0x19ae92 = () => {
      !_0x2e4dab && _0x30f606 && !document.hidden && (_0x2e4dab = _0x55f369.EgqWr(requestAnimationFrame, _0x236db7));
    }, _0x5d38e9 = () => {
      let _0x566314 = Math.max(1, _0x22bc35.clientWidth), _0x1ffd2c = Math.max(1, _0x22bc35.clientHeight), _0x4ceed4 = Math.min(window['devicePixelR' + 'atio'] || 1, 2);
      _0x25d776.width = _0x566314, _0x25d776.height = _0x1ffd2c, _0x25d776.ratio = _0x4ceed4, _0x5763d3.width = Math.max(1, Math.round(_0x566314 * _0x4ceed4)), _0x5763d3.height = Math.max(1, Math.round(_0x1ffd2c * _0x4ceed4)), _0x2e4dab || _0x50fbd8(), _0x19ae92();
    }, _0xe1fac8 = _0x26ca98 => {
      let _0x2a4cba = _0x22bc35['getBoundingC' + 'lientRect'](), _0x181946 = _0x26ca98.clientX - _0x2a4cba.left, _0x2ec27b = _0x26ca98.clientY - _0x2a4cba.top;
      return {
        'x': _0x181946, 'y': _0x2ec27b, 'inside': _0x181946 >= 0 && _0x2ec27b >= 0 && _0x181946 <= _0x2a4cba.width && _0x1af973.yRfFH(_0x2ec27b, _0x2a4cba.height)
      };
    }, _0x56fe3f = _0x47c779 => {
      let _0x3187d5 = _0x1af973.TesOg(_0xe1fac8, _0x47c779);
      _0x1d8bad.x = _0x3187d5.x, _0x1d8bad.y = _0x3187d5.y, _0x1d8bad.inside = _0x3187d5.inside, _0x19ae92();
    }, _0xe29e7 = _0x19be1e => {
      let _0x1f189c = _0x17d30c.current;
      if (!_0x1f189c.clickPulse || _0x3529f1) return;
      let _0x220fe5 = _0xe1fac8(_0x19be1e);
      if (!_0x220fe5.inside) return;
      let _0x4983c1 = (_0x1f189c['pillarRotati' + 'on'] + _0x2ee557.lean) * Math.PI / 180;
      _0x1a6d20.push({
        'axis': _0x3b65be(_0x220fe5.x, _0x220fe5.y, _0x4983c1), 'age': 0
      }), _0x1a6d20.length > 3 && _0x1a6d20.shift(), _0x19ae92();
    }, _0x2baada = () => {
      _0x1d8bad.inside = !1, _0x19ae92();
    }, _0x2626c4 = () => {
      _0x164002 = 0, _0x55f369.cifiG(_0x19ae92);
    }, _0x1198d6 = new ResizeObserver(_0x5d38e9);
    _0x1198d6.observe(_0x22bc35);
    let _0x1fe2c5 = new IntersectionObserver(_0x3c4b4c => {
      _0x30f606 = _0x3c4b4c.some(_0x1ad554 => _0x1ad554['isIntersecti' + 'ng']), _0x30f606 && (_0x164002 = 0, _0x19ae92());
    });
    return _0x1fe2c5.observe(_0x22bc35), window['addEventList' + 'ener']('pointermove', _0x56fe3f, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0xe29e7, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x2baada), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x2626c4), _0x1af973.rNmLu(_0x5d38e9), _0x3cb5ac.current = () => {
      _0x2e4dab || _0x55f369.OlfnE(_0x50fbd8), _0x19ae92();
    }, () => {
      cancelAnimationFrame(_0x2e4dab), _0x3cb5ac.current = null, _0x5763d3['removeEventL' + 'istener']('webglcontext' + 'lost', _0x2407cc), _0x5763d3['removeEventL' + 'istener']('webglcontext' + 'restored', _0x4fb12f), _0x1198d6.disconnect(), _0x1fe2c5.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x56fe3f), window['removeEventL' + 'istener']('pointerdown', _0xe29e7), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x2baada), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x2626c4), _0x44e9ea && _0x35e924['deleteTextur' + 'e'](_0x44e9ea), _0x35e924['deleteFrameb' + 'uffer'](_0x4a46f5), _0x35e924['deleteProgra' + 'm'](_0x3717e1.program), _0x35e924['deleteProgra' + 'm'](_0x45a871.program), _0x35e924.deleteBuffer(_0x2e64e2), _0x35e924['deleteVertex' + 'Array'](_0x3e9243), _0x35e924['isContextLos' + 't']() || _0x35e924.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, [_0x5c8cef]), (0, r.useEffect)(() => {
    _0x3cb5ac.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x499dda, 'className': 'light-pillar' + '-container' + (_0x5e490c ? ' ' + _0x5e490c: ''), 'style': {
      'mixBlendMode': _0x3ac157, ..._0x5f51e6
    }, 'children': (0, i.jsx)(_0x23669e, {
      'canvasRef': _0x390af2, 'className': 'light-pillar' + '-canvas'
    })
  });
};
export {
  _ as default
};

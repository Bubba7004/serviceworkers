import {
  i as _0x3fff6c, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x3aee64
}
from './shell-DFEDs_Hm.js';
var r = _0x3fff6c(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uTime;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform ve' + 'c2 uTarget;\n' + 'uniform vec2' + ' uRot;\nunifo' + 'rm vec2 uPil' + 'larRot;\nunif' + 'orm vec2 uWa' + 've;\nuniform ' + 'float uShift' + ';\nuniform fl' + 'oat uPillarW' + 'idth;\nunifor' + 'm float uPil' + 'larHeight;\nu' + 'niform int u' + 'Detail;\nunif' + 'orm vec3 uTo' + 'pColor;\nunif' + 'orm vec3 uBo' + 'ttomColor;\nu' + 'niform float' + ' uGlowAmount' + ';\nuniform fl' + 'oat uWidthNo' + 'rm;\nout vec4' + ' outColor;\n\n' + 'void main() ' + '{\n  vec2 vUv' + ' = gl_FragCo' + 'ord.xy / uTa' + 'rget;\n  vec2' + ' uv = (vUv *' + ' 2.0 - 1.0) ' + '* vec2(uReso' + 'lution.x / u' + 'Resolution.y' + ', 1.0);\n  uv' + '.x -= uShift' + ';\n  uv = vec' + '2(uPillarRot' + '.x * uv.x - ' + 'uPillarRot.y' + ' * uv.y, uPi' + 'llarRot.y * ' + 'uv.x + uPill' + 'arRot.x * uv' + '.y);\n\n  vec3' + ' ro = vec3(0' + '.0, 0.0, -10' + '.0);\n  vec3 ' + 'rd = normali' + 'ze(vec3(uv, ' + '1.0));\n  vec' + '3 origin = v' + 'ec3(uRot.x *' + ' ro.x - uRot' + '.y * ro.z, r' + 'o.y, uRot.y ' + '* ro.x + uRo' + 't.x * ro.z);' + '\n  vec3 dir ' + '= vec3(uRot.' + 'x * rd.x - u' + 'Rot.y * rd.z' + ', rd.y, uRot' + '.y * rd.x + ' + 'uRot.x * rd.' + 'z);\n\n  float' + ' glow = 0.0;' + '\n  float lif' + 't = 0.0;\n  f' + 'loat t = 0.1' + ';\n  for (int' + ' i = 0; i < ' + '80; i++) {\n ' + '   vec3 p = ' + 'orig' + ('in + dir * t' + ';\n    vec3 q' + ' = p;\n    q.' + 'y = p.y * uP' + 'illarHeight ' + '+ uTime;\n\n  ' + '  float freq' + ' = 1.0;\n    ' + 'float amp = ' + '1.0;\n    for' + ' (int j = 0;' + ' j < 6; j++)' + ' {\n      if ' + '(j >= uDetai' + 'l) break;\n  ' + '    q.xz = v' + 'ec2(uWave.y ' + '* q.x - uWav' + 'e.x * q.z, u' + 'Wave.x * q.x' + ' + uWave.y *' + ' q.z);\n     ' + ' q += cos(q.' + 'zxy * freq -' + ' uTime * flo' + 'at(j) * 2.0)' + ' * amp;\n    ' + '  freq *= 2.' + '0;\n      amp' + ' *= 0.5;\n   ' + ' }\n\n    floa' + 't d = length' + '(cos(q.xz)) ' + '- 0.2;\n    f' + 'loat bound =' + ' length(p.xz' + ') - uPillarW' + 'idth;\n    fl' + 'oat h = max(' + '4.0 - abs(d ' + '- bound), 0.' + '0);\n    d = ' + 'max(d, bound' + ') + h * h * ' + '0.015625;\n  ' + '  d = abs(d)' + ' * 0.15 + 0.' + '01;\n\n    flo' + 'at weight = ' + '1.0 / d;\n   ' + ' glow += wei' + 'ght;\n    lif' + 't += clamp((' + '15.0 - p.y) ' + '/ 30.0, 0.0,' + ' 1.0) * weig' + 'ht;\n\n    t +' + '= d;\n    if ' + '(t > 50.0) b' + 'reak;\n  }\n\n ' + ' vec3 col = ' + 'tanh((uBotto' + 'mColor * glo' + 'w + (uTopCol' + 'or - uBottom' + 'Color) * lif' + 't) * uGlowAm' + 'ount / uWidt' + 'hNorm);\n  fl' + 'oat peak = m' + 'ax(col.r, ma' + 'x(col.g, col' + '.b));\n  outC' + 'olor = vec4(' + 'col, smooths' + 'tep(0.62, 1.' + '0, peak));\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uField' + 'Size;\nunifor' + 'm vec2 uView' + ';\nuniform ve' + 'c2 uAspect;\n' + 'uniform vec2' + ' uPillarRot;' + '\nuniform flo' + 'at uShift;\nu' + 'niform float' + ' uIntensity;' + '\nuniform flo' + 'at uNoiseInt' + 'ensity;\nunif' + 'orm float uL' + 'ightMode;\nun' + 'iform float ' + 'uNeutral;\nun' + 'iform float ' + 'uBloom;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uFlare' + ';\nuniform ve' + 'c4 uPulses[3' + '];\nout vec4 ' + 'outColor;\n\nv' + 'ec3 tap(vec2' + ' uv) {\n  ret' + 'urn textureL' + 'od(uField, u' + 'v, 0.0).rgb;' + '\n}\n\nvec3 bic' + 'ubic(vec2 uv' + ') {\n  vec2 p' + 'osition = uv' + ' * uFieldSiz' + 'e;\n  vec2 ce' + 'nter = floor' + '(position - ' + '0.5) + 0.5;\n' + '  vec2 f = p' + 'osition - ce' + 'nter;\n  vec2' + ' w0 = f * (-' + '0.5 + f * (1' + '.0 - 0.5 * f' + '));\n  vec2 w' + '1 = 1.0 + f ' + '* f * (-2.5 ' + '+ 1.5 * f);\n' + '  vec2 w2 = ' + 'f * (0.5 + f' + ' * (2.0 - 1.' + '5 * f));\n  v' + 'ec2 w3 = f *' + ' f * (-0.5 +' + ' 0.5 * f);\n ' + ' vec2 w12 = ' + 'w1 + w2;\n  v' + 'ec2 t0 = (ce' + 'nter - 1.0) ' + '/ uFieldSize' + ';\n  vec2 t3 ' + '= (center + ' + '2.0) / uFiel' + 'dSize;\n  vec' + '2 t12 = (cen' + 'ter + w2 / w' + '12) / uField' + 'Size;\n  vec3' + ' result = ve' + 'c3(0.0);\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't0.y' + (')) * w0.x * ' + 'w0.y;\n  resu' + 'lt += tap(ve' + 'c2(t12.x, t0' + '.y)) * w12.x' + ' * w0.y;\n  r' + 'esult += tap' + '(vec2(t3.x, ' + 't0.y)) * w3.' + 'x * w0.y;\n  ' + 'result += ta' + 'p(vec2(t0.x,' + ' t12.y)) * w' + '0.x * w12.y;' + '\n  result +=' + ' tap(vec2(t1' + '2.x, t12.y))' + ' * w12.x * w' + '12.y;\n  resu' + 'lt += tap(ve' + 'c2(t3.x, t12' + '.y)) * w3.x ' + '* w12.y;\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't3.y)) * w0.' + 'x * w3.y;\n  ' + 'result += ta' + 'p(vec2(t12.x' + ', t3.y)) * w' + '12.x * w3.y;' + '\n  result +=' + ' tap(vec2(t3' + '.x, t3.y)) *' + ' w3.x * w3.y' + ';\n  return m' + 'ax(result, 0' + '.0);\n}\n\nfloa' + 't smootherst' + 'ep01(float t' + ') {\n  t = cl' + 'amp(t, 0.0, ' + '1.0);\n  retu' + 'rn t * t * t' + ' * (t * (t *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec2 uv' + ' = gl_FragCo' + 'ord.xy / uVi' + 'ew;\n  vec3 c' + 'ol = bicubic' + '(uv);\n\n  if ' + '(uBloom > 0.' + '0) {\n    vec' + '4 l3 = textu' + 'reLod(uField' + ', uv, 3.0);\n' + '    vec4 l4 ' + '= textureLod' + '(uField, uv,' + ' 4.0);\n    v' + 'ec4 l5 = tex' + 'tureLod(uFie' + 'ld, uv, 5.0)' + ';\n    vec4 l' + '6 = textureL' + 'od(uField, u' + 'v, 6.0);\n   ' + ' float halo ' + '= l3.a * 0.3' + ' + l4.a * 0.' + '3 + l5.a * 0' + '.25 + l6.a *' + ' 0.15;\n    v' + 'ec3 tint = l' + '4.rgb + l5.r' + 'gb;\n    tint' + ' /= max(max(' + 'tint.r, max(' + 'tint.g, tint' + '.b)), 0.001)' + ';\n  ') + ('  vec3 glow ' + '= clamp(tint' + ' * halo * uB' + 'loom * 1.1, ' + '0.0, 1.0);\n ' + '   col = 1.0' + ' - (1.0 - cl' + 'amp(col, 0.0' + ', 1.0)) * (1' + '.0 - glow);\n' + '  }\n\n  vec2 ' + 'p = (uv * 2.' + '0 - 1.0) * u' + 'Aspect;\n  p.' + 'x -= uShift;' + '\n  float axi' + 's = uPillarR' + 'ot.y * p.x +' + ' uPillarRot.' + 'x * p.y;\n\n  ' + 'float boost ' + '= 0.0;\n  for' + ' (int i = 0;' + ' i < 3; i++)' + ' {\n    vec4 ' + 'pulse = uPul' + 'ses[i];\n    ' + 'if (pulse.y ' + '<= 0.0) cont' + 'inue;\n    fl' + 'oat offset =' + ' (axis - pul' + 'se.x) / 0.24' + ';\n    boost ' + '+= exp(-offs' + 'et * offset)' + ' * pulse.y;\n' + '  }\n  float ' + 'head = (axis' + ' - uReveal +' + ' 0.35) / 0.3' + ';\n  boost +=' + ' exp(-head *' + ' head) * uFl' + 'are;\n  float' + ' lum = max(c' + 'ol.r, max(co' + 'l.g, col.b))' + ';\n  col += m' + 'ix(col, vec3' + '(lum), 0.45)' + ' * boost * 1' + '.8;\n\n  col -' + '= fract(sin(' + 'dot(gl_FragC' + 'oord.xy, vec' + '2(12.9898, 7' + '8.233))) * 4' + '3758.5453) /' + ' 15.0 * uNoi' + 'seIntensity;' + '\n  vec3 resu' + 'lt = clamp(c' + 'ol * uIntens' + 'ity, 0.0, 1.' + '0);\n\n  float' + ' mask = smoo' + 'thstep(uReve' + 'al, uReveal ' + '- 0.9, axis)' + ';\n  float ed' + 'ge = uFade *' + ' 0.5;\n  if (' + 'edge > 0.0) ' + '{\n    mask *' + '= smootherst' + 'ep01(uv.x / ' + 'edge) * smoo' + 'therstep01((' + '1.0 - uv.x) ' + '/ edge);\n   ' + ' mask *= smo' + 'otherstep01(' + 'uv.y') + (' / edge) * s' + 'mootherstep0' + '1((1.0 - uv.' + 'y) / edge);\n' + '  }\n\n  if (u' + 'LightMode > ' + '0.5) {\n    f' + 'loat energy ' + '= max(result' + '.r, max(resu' + 'lt.g, result' + '.b));\n    ve' + 'c3 hue = res' + 'ult / max(en' + 'ergy, 0.001)' + ';\n    float ' + 'coverage = s' + 'moothstep(0.' + '025, 0.95, e' + 'nergy);\n    ' + 'hue = pow(cl' + 'amp(hue, 0.0' + ', 1.0), vec3' + '(1.25));\n   ' + ' vec3 tinted' + ' = mix(vec3(' + '1.0), hue, c' + 'overage * 0.' + '94 * mask);\n' + '    vec3 ink' + ' = vec3(1.0)' + ' - pow(resul' + 't, vec3(1.6)' + ') * 0.85 * m' + 'ask;\n    res' + 'ult = mix(ti' + 'nted, ink, u' + 'Neutral);\n  ' + '} else {\n   ' + ' result *= m' + 'ask;\n  }\n  o' + 'utColor = ve' + 'c4(result, 1' + '.0);\n}'), c = {
  'low': 0.35, 'medium': 0.5, 'high': 0.6
}, l = 2.1, u = 1.4, d = 0.25, f = (_0x1636bb, _0x380383, _0x3022b9) => Math.min(_0x3022b9, Math.max(_0x380383, _0x1636bb)), p = _0x41ed0a => 1 - (1 - _0x41ed0a)**3, m = _0x265f22 => _0x265f22 * _0x265f22 * _0x265f22 * (_0x265f22 * (_0x265f22 * 6 - 15) + 10), h = (_0x27f08e, _0x449661, _0x5ea698) => {
  let _0x585199 = _0x27f08e.createShader(_0x449661);
  return _0x585199 ? (_0x27f08e.shaderSource(_0x585199, _0x5ea698), _0x27f08e['compileShade' + 'r'](_0x585199), _0x27f08e['getShaderPar' + 'ameter'](_0x585199, _0x27f08e['COMPILE_STAT' + 'US']) ? _0x585199: (_0x27f08e.deleteShader(_0x585199), null)): null;
}, g = (_0x5ae4e2, _0x1ac90b) => {
  let _0x26dd88 = h(_0x5ae4e2, _0x5ae4e2['VERTEX_SHADE' + 'R'], a), _0x136fd3 = h(_0x5ae4e2, _0x5ae4e2['FRAGMENT_SHA' + 'DER'], _0x1ac90b), _0x4e8c16 = _0x5ae4e2['createProgra' + 'm']();
  if (!_0x26dd88 || !_0x136fd3 || !_0x4e8c16) return null;
  if (_0x5ae4e2.attachShader(_0x4e8c16, _0x26dd88), _0x5ae4e2.attachShader(_0x4e8c16, _0x136fd3), _0x5ae4e2['bindAttribLo' + 'cation'](_0x4e8c16, 0, 'aPosition'), _0x5ae4e2.linkProgram(_0x4e8c16), _0x5ae4e2.deleteShader(_0x26dd88), _0x5ae4e2.deleteShader(_0x136fd3), !_0x5ae4e2['getProgramPa' + 'rameter'](_0x4e8c16, _0x5ae4e2.LINK_STATUS)) return _0x5ae4e2['deleteProgra' + 'm'](_0x4e8c16), null;
  let _0x2d476e = {}, _0x5a3152 = _0x5ae4e2['getProgramPa' + 'rameter'](_0x4e8c16, _0x5ae4e2['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x399212 = 0; _0x399212 < _0x5a3152; _0x399212++) {
    let _0x57952f = _0x5ae4e2['getActiveUni' + 'form'](_0x4e8c16, _0x399212);
    _0x57952f && (_0x2d476e[_0x57952f.name.replace(/\[0\]$/, '')] = _0x5ae4e2['getUniformLo' + 'cation'](_0x4e8c16, _0x57952f.name));
  }
  return {
    'program': _0x4e8c16, 'uniforms': _0x2d476e
  };
}, _ = ({
  topColor: _0x10b84f = '#5227FF', bottomColor: _0x4a2c9c = '#FF9FFC', intensity: _0x201e95 = 1, rotationSpeed: _0xac3cb4 = 0.3, flow: _0x3739be = 1, interactive: _0x5c15fb = !0, clickPulse: _0x2d41a7 = !0, glowAmount: _0x4860f2 = 0.002, bloom: _0x15eb0a = 0.5, pillarWidth: _0x201b94 = 3, pillarHeight: _0x1b3580 = 0.4, pillarRotation: _0x306958 = 25, twist: _0x4769af = 0.4, detail: _0x19a483 = 4, noiseIntensity: _0x9aba45 = 0.5, fade: _0xa83191 = 0, intro: _0x4331f5 = !0, mixBlendMode: _0x14ac1b = 'screen', quality: _0x2617f7 = 'high', resolution: _0x119197, lightMode: _0x590d1b = !1, paused: _0x11cfb6 = !1, className: _0x2b8aad = '', style: _0x54a62c
}) => {
  const _0x468ea6 = {
    'tmhrm': function(_0x29335b, _0x300407) {
      return _0x29335b / _0x300407;
    }, 'STUNX': function(_0x211d01, _0x44c1ab) {
      return _0x211d01 * _0x44c1ab;
    }, 'aZSQY': function(_0x349483, _0xf5f10b) {
      return _0x349483 * _0xf5f10b;
    }, 'yBsAZ': function(_0x254488, _0x4ff8a6) {
      return _0x254488 * _0x4ff8a6;
    }, 'QnwpP': function(_0x2940cc, _0x2ec596) {
      return _0x2940cc + _0x2ec596;
    }, 'YWqCu': function(_0x564ce5, _0xd63da0) {
      return _0x564ce5 - _0xd63da0;
    }, 'UlIqj': function(_0x28d3f7, _0xd2c9d9) {
      return _0x28d3f7 - _0xd2c9d9;
    }, 'FjTon': function(_0x48b52d, _0x25f87a) {
      return _0x48b52d < _0x25f87a;
    }, 'mrvEW': function(_0x3b837c) {
      return _0x3b837c();
    }, 'QlSYq': function(_0x4664ca, _0x951455) {
      return _0x4664ca * _0x951455;
    }, 'AhCNd': function(_0x221ebd, _0x222e41) {
      return _0x221ebd < _0x222e41;
    }, 'GWvhd': function(_0x40f1f6, _0x2bebc5) {
      return _0x40f1f6 || _0x2bebc5;
    }, 'PvAsa': function(_0x45de2e, _0x34febe, _0x4428eb) {
      return _0x45de2e(_0x34febe, _0x4428eb);
    }, 'FyioM': function(_0x410012, _0x38f8a9) {
      return _0x410012(_0x38f8a9);
    }, 'gZmic': function(_0x7667dc, _0x3982d1, _0x12c9dd, _0x423559) {
      return _0x7667dc(_0x3982d1, _0x12c9dd, _0x423559);
    }
  };
  let _0x295bf0 = (0, r.useRef)(null), _0x22aff6 = (0, r.useRef)(null), _0x2f925b = (0, r.useRef)(null), _0x4d8707 = (0, r.useRef)(null), [_0x444ca4, _0x3ad6e3] = (0, r.useState)(0);
  return _0x4d8707.current = {
    'topColor': _0x468ea6.FyioM(String, _0x10b84f), 'bottomColor': String(_0x4a2c9c), 'intensity': Math.max(0, _0x201e95), 'rotationSpeed': _0xac3cb4, 'flow': _0x3739be, 'interactive': _0x5c15fb, 'clickPulse': _0x2d41a7, 'glowAmount': Math.max(0, _0x4860f2), 'bloom': Math.max(0, _0x15eb0a), 'pillarWidth': Math.max(0.05, _0x201b94), 'pillarHeight': _0x1b3580, 'pillarRotation': _0x306958, 'twist': _0x4769af, 'detail': Math.round(f(_0x19a483, 1, 6)), 'noiseIntensity': Math.max(0, _0x9aba45), 'fade': _0x468ea6.gZmic(f, _0xa83191, 0, 1), 'intro': _0x4331f5, 'scale': f(_0x119197 ?? c[_0x2617f7] ?? c.high, d, 2), 'lightMode': _0x590d1b, 'paused': _0x11cfb6
  }, (0, r.useEffect)(() => {
    const _0x210571 = {
      'uHZcg': function(_0x1f1bcd, _0x1207c4) {
        return _0x1f1bcd - _0x1207c4;
      }, 'yfSGs': function(_0x3aacd1, _0xbf239d) {
        return _0x468ea6.QlSYq(_0x3aacd1, _0xbf239d);
      }, 'TBNzw': function(_0x2dfe6f, _0x18f5a0) {
        return _0x468ea6.AhCNd(_0x2dfe6f, _0x18f5a0);
      }, 'Acdhp': function(_0x13e335) {
        return _0x13e335();
      }, 'NsNNo': function(_0x3784ee, _0x13d8b7) {
        return _0x3784ee(_0x13d8b7);
      }, 'SulYA': function(_0xc47fa4, _0x3ea349) {
        return _0xc47fa4 + _0x3ea349;
      }, 'PQRNY': function(_0x236fa2, _0x24e0ea, _0x163344, _0x47f99a) {
        return _0x236fa2(_0x24e0ea, _0x163344, _0x47f99a);
      }
    };
    let _0x73754e = _0x295bf0.current, _0x156046 = _0x22aff6.current, _0x4bf548 = _0x156046?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (_0x468ea6.GWvhd(!_0x73754e, !_0x156046) || !_0x4bf548) return;
    let _0x4c262d = !!_0x4bf548.getExtension('EXT_color_bu' + 'ffer_float'), _0x19f1e5 = g(_0x4bf548, o), _0x226569 = _0x468ea6.PvAsa(g, _0x4bf548, s);
    if (!_0x19f1e5 || !_0x226569) return;
    let _0x59e95f = _0x2139fe => {
      _0x2139fe['preventDefau' + 'lt']();
    }, _0x1edd84 = () => _0x3ad6e3(_0x44ab58 => _0x44ab58 + 1);
    _0x156046['addEventList' + 'ener']('webglcontext' + 'lost', _0x59e95f), _0x156046['addEventList' + 'ener']('webglcontext' + 'restored', _0x1edd84);
    let _0x7c1bbe = _0x4bf548.createBuffer(), _0x53fa71 = _0x4bf548['createVertex' + 'Array']();
    _0x4bf548['bindVertexAr' + 'ray'](_0x53fa71), _0x4bf548.bindBuffer(_0x4bf548.ARRAY_BUFFER, _0x7c1bbe), _0x4bf548.bufferData(_0x4bf548.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x4bf548.STATIC_DRAW), _0x4bf548['enableVertex' + 'AttribArray'](0), _0x4bf548['vertexAttrib' + 'Pointer'](0, 2, _0x4bf548.FLOAT, !1, 0, 0);
    let _0x6cff34 = null, _0x347a5e = _0x4bf548['createFrameb' + 'uffer'](), _0x24b7ec = {
      'width': 0, 'height': 0
    }, _0x408808 = (_0x361b31, _0x384cf1) => {
      if (_0x24b7ec.width === _0x361b31 && _0x24b7ec.height === _0x384cf1) return;
      _0x24b7ec.width = _0x361b31, _0x24b7ec.height = _0x384cf1, _0x6cff34 && _0x4bf548['deleteTextur' + 'e'](_0x6cff34), _0x6cff34 = _0x4bf548['createTextur' + 'e'](), _0x4bf548.bindTexture(_0x4bf548.TEXTURE_2D, _0x6cff34);
      let _0x9c036c = Math.floor(Math.log2(Math.max(_0x361b31, _0x384cf1))) + 1;
      _0x4bf548.texStorage2D(_0x4bf548.TEXTURE_2D, _0x9c036c, _0x4c262d ? _0x4bf548.RGBA16F: _0x4bf548.RGBA8, _0x361b31, _0x384cf1), _0x4bf548['texParameter' + 'i'](_0x4bf548.TEXTURE_2D, _0x4bf548['TEXTURE_MIN_' + 'FILTER'], _0x4bf548['LINEAR_MIPMA' + 'P_LINEAR']), _0x4bf548['texParameter' + 'i'](_0x4bf548.TEXTURE_2D, _0x4bf548['TEXTURE_MAG_' + 'FILTER'], _0x4bf548.LINEAR), _0x4bf548['texParameter' + 'i'](_0x4bf548.TEXTURE_2D, _0x4bf548['TEXTURE_WRAP' + '_S'], _0x4bf548['CLAMP_TO_EDG' + 'E']), _0x4bf548['texParameter' + 'i'](_0x4bf548.TEXTURE_2D, _0x4bf548['TEXTURE_WRAP' + '_T'], _0x4bf548['CLAMP_TO_EDG' + 'E']), _0x4bf548['bindFramebuf' + 'fer'](_0x4bf548.FRAMEBUFFER, _0x347a5e), _0x4bf548['framebufferT' + 'exture2D'](_0x4bf548.FRAMEBUFFER, _0x4bf548['COLOR_ATTACH' + 'MENT0'], _0x4bf548.TEXTURE_2D, _0x6cff34, 0);
    }, _0x5b7776 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0xd1574d = new Map(), _0x11e092 = _0x157d79 => {
      if (_0xd1574d.has(_0x157d79)) return _0xd1574d.get(_0x157d79);
      let _0x56b8c7 = [1, 1, 1];
      if (_0x5b7776) {
        _0x5b7776.clearRect(0, 0, 1, 1), _0x5b7776.fillStyle = '#ffffff', _0x5b7776.fillStyle = _0x157d79, _0x5b7776.fillRect(0, 0, 1, 1);
        let[_0x269161, _0x64db0b, _0x1232c9] = _0x5b7776.getImageData(0, 0, 1, 1).data;
        _0x56b8c7 = [_0x468ea6.tmhrm(_0x269161, 255), _0x64db0b / 255, _0x468ea6.tmhrm(_0x1232c9, 255)];
      }
      return _0xd1574d.set(_0x157d79, _0x56b8c7), _0x56b8c7;
    }, _0x39e386 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x513383 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x208e81 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x4c5497 = [], _0x29a289 = new Float32Array(12), _0x5d7a65 = {
      'clock': 0, 'intro': _0x4d8707.current.intro && !_0x39e386 ? 0: 1, 'touch': 0, 'spin': 0, 'lean': 0, 'shift': 0, 'governor': 1, 'slow': 0, 'quick': 0
    }, _0x332b21 = 0, _0x5cdfc5 = 0, _0xa7ddc8 = !0, _0x4b7a28 = (_0x429ac4, _0x3d2df9, _0x18b65a) => {
      let _0x17a674 = _0x513383.width / _0x513383.height, _0xfb387e = (_0x429ac4 / _0x513383.width * 2 - 1) * _0x17a674 - _0x5d7a65.shift, _0x4df15f = _0x210571.uHZcg(1, _0x3d2df9 / _0x513383.height * 2);
      return _0x210571.yfSGs(Math.sin(_0x18b65a), _0xfb387e) + Math.cos(_0x18b65a) * _0x4df15f;
    }, _0x28f7aa = () => {
      const _0x1490de = {
        'uJboz': function(_0x308e23, _0x3c5d34) {
          return _0x308e23 / _0x3c5d34;
        }
      };
      let _0x588a04 = _0x4d8707.current, _0x561cbe = Math.max(d, _0x468ea6.STUNX(_0x588a04.scale, _0x5d7a65.governor)), _0xe5ea95 = Math.max(1, Math.round(_0x513383.width * _0x561cbe)), _0x99555b = Math.max(1, Math.round(_0x513383.height * _0x561cbe));
      _0x408808(_0xe5ea95, _0x99555b);
      let _0x2447a5 = m(_0x5d7a65.intro), _0x1fb4d4 = p(_0x5d7a65.intro), _0x4cefb7 = _0x468ea6.aZSQY(_0x588a04['pillarRotati' + 'on'] + _0x5d7a65.lean, Math.PI) / 180, _0x5644fe = _0x5d7a65.clock * 0.3 + _0x5d7a65.spin, _0x3ccfce = _0x588a04.pillarWidth * (0.3 + 0.7 * _0x2447a5);
      _0x4bf548['bindVertexAr' + 'ray'](_0x53fa71);
      let _0x111231 = _0x19f1e5.uniforms;
      _0x4bf548['bindFramebuf' + 'fer'](_0x4bf548.FRAMEBUFFER, _0x347a5e), _0x4bf548.viewport(0, 0, _0x24b7ec.width, _0x24b7ec.height), _0x4bf548.useProgram(_0x19f1e5.program), _0x4bf548.uniform1f(_0x111231.uTime, _0x468ea6.yBsAZ(_0x5d7a65.clock, _0x588a04.flow)), _0x4bf548.uniform2f(_0x111231.uResolution, _0x513383.width, _0x513383.height), _0x4bf548.uniform2f(_0x111231.uTarget, _0x24b7ec.width, _0x24b7ec.height), _0x4bf548.uniform2f(_0x111231.uRot, Math.cos(_0x5644fe), Math.sin(_0x5644fe)), _0x4bf548.uniform2f(_0x111231.uPillarRot, Math.cos(_0x4cefb7), Math.sin(_0x4cefb7)), _0x4bf548.uniform2f(_0x111231.uWave, Math.sin(_0x588a04.twist), Math.cos(_0x588a04.twist)), _0x4bf548.uniform1f(_0x111231.uShift, _0x5d7a65.shift), _0x4bf548.uniform1f(_0x111231.uPillarWidth, _0x3ccfce), _0x4bf548.uniform1f(_0x111231['uPillarHeigh' + 't'], _0x588a04.pillarHeight), _0x4bf548.uniform1i(_0x111231.uDetail, _0x588a04.detail), _0x4bf548.uniform3fv(_0x111231.uTopColor, _0x11e092(_0x588a04.topColor)), _0x4bf548.uniform3fv(_0x111231.uBottomColor, _0x11e092(_0x588a04.bottomColor)), _0x4bf548.uniform1f(_0x111231.uGlowAmount, _0x588a04.glowAmount), _0x4bf548.uniform1f(_0x111231.uWidthNorm, _0x468ea6.tmhrm(_0x3ccfce, 3)), _0x4bf548.drawArrays(_0x4bf548.TRIANGLES, 0, 3), _0x4bf548.bindTexture(_0x4bf548.TEXTURE_2D, _0x6cff34), _0x588a04.bloom > 0 && _0x4bf548['generateMipm' + 'ap'](_0x4bf548.TEXTURE_2D), _0x29a289.fill(0), _0x4c5497.forEach((_0xe008c5, _0x51f99a) => {
        _0x29a289.set([_0xe008c5.axis + _0xe008c5.age * 1.7, Math.exp(_0x1490de.uJboz(-_0xe008c5.age, u * 0.45)), 0, 0], _0x51f99a * 4);
      });
      let _0xcf0c24 = _0x226569.uniforms;
      _0x4bf548['bindFramebuf' + 'fer'](_0x4bf548.FRAMEBUFFER, null), _0x4bf548.viewport(0, 0, _0x156046.width, _0x156046.height), _0x4bf548.useProgram(_0x226569.program), _0x4bf548['activeTextur' + 'e'](_0x4bf548.TEXTURE0), _0x4bf548.bindTexture(_0x4bf548.TEXTURE_2D, _0x6cff34), _0x4bf548.uniform1i(_0xcf0c24.uField, 0), _0x4bf548.uniform2f(_0xcf0c24.uFieldSize, _0x24b7ec.width, _0x24b7ec.height), _0x4bf548.uniform2f(_0xcf0c24.uView, _0x156046.width, _0x156046.height), _0x4bf548.uniform2f(_0xcf0c24.uAspect, _0x513383.width / _0x513383.height, 1), _0x4bf548.uniform2f(_0xcf0c24.uPillarRot, Math.cos(_0x4cefb7), Math.sin(_0x4cefb7)), _0x4bf548.uniform1f(_0xcf0c24.uShift, _0x5d7a65.shift), _0x4bf548.uniform1f(_0xcf0c24.uIntensity, _0x468ea6.aZSQY(_0x588a04.intensity * _0x468ea6.QnwpP(0.15, 0.85 * _0x1fb4d4), _0x468ea6.QnwpP(1, 0.12 * _0x5d7a65.touch))), _0x4bf548.uniform1f(_0xcf0c24['uNoiseIntens' + 'ity'], _0x588a04['noiseIntensi' + 'ty']), _0x4bf548.uniform1f(_0xcf0c24.uLightMode, +!!_0x588a04.lightMode);
      let _0x3caf75 = _0x348e3c => Math.max(..._0x348e3c) - Math.min(..._0x348e3c), _0x4704d8 = Math.max(_0x3caf75(_0x11e092(_0x588a04.topColor)), _0x3caf75(_0x11e092(_0x588a04.bottomColor)));
      _0x4bf548.uniform1f(_0xcf0c24.uNeutral, _0x468ea6.YWqCu(1, f((_0x4704d8 - 0.08) / 0.12, 0, 1))), _0x4bf548.uniform1f(_0xcf0c24.uBloom, _0x588a04.bloom), _0x4bf548.uniform1f(_0xcf0c24.uFade, _0x588a04.fade);
      let _0x5d4205 = _0x513383.width / _0x513383.height + 1.2;
      _0x4bf548.uniform1f(_0xcf0c24.uReveal, _0x5d7a65.intro >= 1 ? 10000: -_0x5d4205 + _0x1fb4d4 * (_0x5d4205 * 2 + 1.2)), _0x4bf548.uniform1f(_0xcf0c24.uFlare, _0x5d7a65.intro >= 1 ? 0: _0x468ea6.UlIqj(1, _0x1fb4d4) * 1.3 * Math.min(1, _0x468ea6.aZSQY(_0x5d7a65.intro, 8))), _0x4bf548.uniform4fv(_0xcf0c24.uPulses, _0x29a289), _0x4bf548.drawArrays(_0x4bf548.TRIANGLES, 0, 3);
    }, _0x186229 = _0x2ae8c9 => {
      _0x2ae8c9 > 1 / 40 ? (_0x5d7a65.slow += 1, _0x5d7a65.quick = 0): _0x210571.TBNzw(_0x2ae8c9, 1 / 55) && (_0x5d7a65.quick += 1, _0x5d7a65.slow = 0), _0x5d7a65.slow > 20 ? (_0x5d7a65.governor = Math.max(0.5, _0x5d7a65.governor * 0.85), _0x5d7a65.slow = 0): _0x5d7a65.quick > 180 && _0x210571.TBNzw(_0x5d7a65.governor, 1) && (_0x5d7a65.governor = Math.min(1, _0x5d7a65.governor * 1.1), _0x5d7a65.quick = 0);
    }, _0xeff1ef = _0x4aaa9c => {
      if (_0x332b21 = 0, !_0xa7ddc8 || document.hidden) return;
      let _0x478620 = _0x4d8707.current, _0x1de6ad = _0x5cdfc5 ? Math.min(0.05, (_0x4aaa9c - _0x5cdfc5) / 1000): 1 / 60;
      _0x5cdfc5 && _0x186229((_0x4aaa9c - _0x5cdfc5) / 1000), _0x5cdfc5 = _0x4aaa9c;
      let _0x2569e5 = !_0x478620.paused && !_0x39e386 && _0x478620['rotationSpee' + 'd'] !== 0;
      _0x2569e5 && (_0x5d7a65.clock += _0x1de6ad * 0.96 * _0x478620['rotationSpee' + 'd']), !_0x478620.intro || _0x39e386 ? _0x5d7a65.intro = 1: _0x5d7a65.intro < 1 && (_0x5d7a65.intro = Math.min(1, _0x5d7a65.intro + _0x1de6ad / l));
      let _0x2a8bdb = _0x478620.interactive && _0x208e81.inside && !_0x39e386, _0x2bfe2e = _0x2a8bdb ? _0x208e81.x / _0x513383.width - 0.5: 0, _0x1f92de = 1 - Math.exp(_0x468ea6.STUNX(-_0x1de6ad, 2.4));
      _0x5d7a65.spin += (_0x2bfe2e * 1.4 - _0x5d7a65.spin) * _0x1f92de, _0x5d7a65.lean += (_0x468ea6.yBsAZ(_0x2bfe2e, 9) - _0x5d7a65.lean) * _0x1f92de, _0x5d7a65.shift += (_0x2bfe2e * 0.35 * (_0x513383.width / _0x513383.height) - _0x5d7a65.shift) * _0x1f92de, _0x5d7a65.touch += _0x468ea6.aZSQY(+!!_0x2a8bdb - _0x5d7a65.touch, 1 - Math.exp(-_0x1de6ad * 3));
      for (let _0x38153b = _0x4c5497.length - 1; _0x38153b >= 0; _0x38153b--) _0x4c5497[_0x38153b].age += _0x1de6ad, _0x4c5497[_0x38153b].age > u * 2.2 && _0x4c5497.splice(_0x38153b, 1);
      _0x28f7aa();
      let _0x56625d = _0x468ea6.FjTon(_0x5d7a65.intro, 1) || _0x4c5497.length > 0 || Math.abs(_0x2bfe2e * 1.4 - _0x5d7a65.spin) > 0.0005 || Math.abs(+!!_0x2a8bdb - _0x5d7a65.touch) > 0.002;
      _0x2569e5 || _0x56625d ? _0x332b21 = requestAnimationFrame(_0xeff1ef): _0x5cdfc5 = 0;
    }, _0x3e8eaa = () => {
      !_0x332b21 && _0xa7ddc8 && !document.hidden && (_0x332b21 = requestAnimationFrame(_0xeff1ef));
    }, _0x32a55a = () => {
      let _0x1ab351 = Math.max(1, _0x73754e.clientWidth), _0xd22e44 = Math.max(1, _0x73754e.clientHeight), _0x37e505 = Math.min(window['devicePixelR' + 'atio'] || 1, 2);
      _0x513383.width = _0x1ab351, _0x513383.height = _0xd22e44, _0x513383.ratio = _0x37e505, _0x156046.width = Math.max(1, Math.round(_0x1ab351 * _0x37e505)), _0x156046.height = Math.max(1, Math.round(_0x468ea6.STUNX(_0xd22e44, _0x37e505))), _0x332b21 || _0x28f7aa(), _0x3e8eaa();
    }, _0x246f4a = _0xb6d654 => {
      let _0x4f6d0e = _0x73754e['getBoundingC' + 'lientRect'](), _0x1f3f7c = _0xb6d654.clientX - _0x4f6d0e.left, _0x5116d9 = _0xb6d654.clientY - _0x4f6d0e.top;
      return {
        'x': _0x1f3f7c, 'y': _0x5116d9, 'inside': _0x1f3f7c >= 0 && _0x5116d9 >= 0 && _0x1f3f7c <= _0x4f6d0e.width && _0x5116d9 <= _0x4f6d0e.height
      };
    }, _0x47811c = _0x14b712 => {
      let _0xfdb2a7 = _0x246f4a(_0x14b712);
      _0x208e81.x = _0xfdb2a7.x, _0x208e81.y = _0xfdb2a7.y, _0x208e81.inside = _0xfdb2a7.inside, _0x210571.Acdhp(_0x3e8eaa);
    }, _0x254a6d = _0x5d8989 => {
      let _0x380a59 = _0x4d8707.current;
      if (!_0x380a59.clickPulse || _0x39e386) return;
      let _0x5e7379 = _0x210571.NsNNo(_0x246f4a, _0x5d8989);
      if (!_0x5e7379.inside) return;
      let _0x4a591a = _0x210571.SulYA(_0x380a59['pillarRotati' + 'on'], _0x5d7a65.lean) * Math.PI / 180;
      _0x4c5497.push({
        'axis': _0x210571.PQRNY(_0x4b7a28, _0x5e7379.x, _0x5e7379.y, _0x4a591a), 'age': 0
      }), _0x4c5497.length > 3 && _0x4c5497.shift(), _0x3e8eaa();
    }, _0x35991e = () => {
      _0x208e81.inside = !1, _0x3e8eaa();
    }, _0x233051 = () => {
      _0x5cdfc5 = 0, _0x3e8eaa();
    }, _0x195b71 = new ResizeObserver(_0x32a55a);
    _0x195b71.observe(_0x73754e);
    let _0x5c519c = new IntersectionObserver(_0xb45568 => {
      _0xa7ddc8 = _0xb45568.some(_0x4b0a23 => _0x4b0a23['isIntersecti' + 'ng']), _0xa7ddc8 && (_0x5cdfc5 = 0, _0x468ea6.mrvEW(_0x3e8eaa));
    });
    return _0x5c519c.observe(_0x73754e), window['addEventList' + 'ener']('pointermove', _0x47811c, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x254a6d, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x35991e), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x233051), _0x32a55a(), _0x2f925b.current = () => {
      _0x332b21 || _0x28f7aa(), _0x3e8eaa();
    }, () => {
      cancelAnimationFrame(_0x332b21), _0x2f925b.current = null, _0x156046['removeEventL' + 'istener']('webglcontext' + 'lost', _0x59e95f), _0x156046['removeEventL' + 'istener']('webglcontext' + 'restored', _0x1edd84), _0x195b71.disconnect(), _0x5c519c.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x47811c), window['removeEventL' + 'istener']('pointerdown', _0x254a6d), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x35991e), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x233051), _0x6cff34 && _0x4bf548['deleteTextur' + 'e'](_0x6cff34), _0x4bf548['deleteFrameb' + 'uffer'](_0x347a5e), _0x4bf548['deleteProgra' + 'm'](_0x19f1e5.program), _0x4bf548['deleteProgra' + 'm'](_0x226569.program), _0x4bf548.deleteBuffer(_0x7c1bbe), _0x4bf548['deleteVertex' + 'Array'](_0x53fa71), _0x4bf548['isContextLos' + 't']() || _0x4bf548.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, [_0x444ca4]), (0, r.useEffect)(() => {
    _0x2f925b.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x295bf0, 'className': 'light-pillar' + '-container' + (_0x2b8aad ? ' ' + _0x2b8aad: ''), 'style': {
      'mixBlendMode': _0x14ac1b, ..._0x54a62c
    }, 'children': (0, i.jsx)(_0x3aee64, {
      'canvasRef': _0x22aff6, 'className': 'light-pillar' + '-canvas'
    })
  });
};
export {
  _ as default
};

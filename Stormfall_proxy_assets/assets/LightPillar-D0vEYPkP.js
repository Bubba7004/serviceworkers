import {
  r as _0x215c4c, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x2c77f7
}
from './shell-Cuk7I4Qz.js';
var r = _0x215c4c(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uTime;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform ve' + 'c2 uTarget;\n' + 'uniform vec2' + ' uRot;\nunifo' + 'rm vec2 uPil' + 'larRot;\nunif' + 'orm vec2 uWa' + 've;\nuniform ' + 'float uShift' + ';\nuniform fl' + 'oat uPillarW' + 'idth;\nunifor' + 'm float uPil' + 'larHeight;\nu' + 'niform int u' + 'Detail;\nunif' + 'orm vec3 uTo' + 'pColor;\nunif' + 'orm vec3 uBo' + 'ttomColor;\nu' + 'niform float' + ' uGlowAmount' + ';\nuniform fl' + 'oat uWidthNo' + 'rm;\nout vec4' + ' outColor;\n\n' + 'void main() ' + '{\n  vec2 vUv' + ' = gl_FragCo' + 'ord.xy / uTa' + 'rget;\n  vec2' + ' uv = (vUv *' + ' 2.0 - 1.0) ' + '* vec2(uReso' + 'lution.x / u' + 'Resolution.y' + ', 1.0);\n  uv' + '.x -= uShift' + ';\n  uv = vec' + '2(uPillarRot' + '.x * uv.x - ' + 'uPillarRot.y' + ' * uv.y, uPi' + 'llarRot.y * ' + 'uv.x + uPill' + 'arRot.x * uv' + '.y);\n\n  vec3' + ' ro = vec3(0' + '.0, 0.0, -10' + '.0);\n  vec3 ' + 'rd = normali' + 'ze(vec3(uv, ' + '1.0));\n  vec' + '3 origin = v' + 'ec3(uRot.x *' + ' ro.x - uRot' + '.y * ro.z, r' + 'o.y, uRot.y ' + '* ro.x + uRo' + 't.x * ro.z);' + '\n  vec3 dir ' + '= vec3(uRot.' + 'x * rd.x - u' + 'Rot.y * rd.z' + ', rd.y, uRot' + '.y * rd.x + ' + 'uRot.x * rd.' + 'z);\n\n  float' + ' glow = 0.0;' + '\n  float lif' + 't = 0.0;\n  f' + 'loat t = 0.1' + ';\n  for (int' + ' i = 0; i < ' + '80; i++) {\n ' + '   vec3 p = ' + 'orig' + ('in + dir * t' + ';\n    vec3 q' + ' = p;\n    q.' + 'y = p.y * uP' + 'illarHeight ' + '+ uTime;\n\n  ' + '  float freq' + ' = 1.0;\n    ' + 'float amp = ' + '1.0;\n    for' + ' (int j = 0;' + ' j < 6; j++)' + ' {\n      if ' + '(j >= uDetai' + 'l) break;\n  ' + '    q.xz = v' + 'ec2(uWave.y ' + '* q.x - uWav' + 'e.x * q.z, u' + 'Wave.x * q.x' + ' + uWave.y *' + ' q.z);\n     ' + ' q += cos(q.' + 'zxy * freq -' + ' uTime * flo' + 'at(j) * 2.0)' + ' * amp;\n    ' + '  freq *= 2.' + '0;\n      amp' + ' *= 0.5;\n   ' + ' }\n\n    floa' + 't d = length' + '(cos(q.xz)) ' + '- 0.2;\n    f' + 'loat bound =' + ' length(p.xz' + ') - uPillarW' + 'idth;\n    fl' + 'oat h = max(' + '4.0 - abs(d ' + '- bound), 0.' + '0);\n    d = ' + 'max(d, bound' + ') + h * h * ' + '0.015625;\n  ' + '  d = abs(d)' + ' * 0.15 + 0.' + '01;\n\n    flo' + 'at weight = ' + '1.0 / d;\n   ' + ' glow += wei' + 'ght;\n    lif' + 't += clamp((' + '15.0 - p.y) ' + '/ 30.0, 0.0,' + ' 1.0) * weig' + 'ht;\n\n    t +' + '= d;\n    if ' + '(t > 50.0) b' + 'reak;\n  }\n\n ' + ' vec3 col = ' + 'tanh((uBotto' + 'mColor * glo' + 'w + (uTopCol' + 'or - uBottom' + 'Color) * lif' + 't) * uGlowAm' + 'ount / uWidt' + 'hNorm);\n  fl' + 'oat peak = m' + 'ax(col.r, ma' + 'x(col.g, col' + '.b));\n  outC' + 'olor = vec4(' + 'col, smooths' + 'tep(0.62, 1.' + '0, peak));\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uField' + 'Size;\nunifor' + 'm vec2 uView' + ';\nuniform ve' + 'c2 uAspect;\n' + 'uniform vec2' + ' uPillarRot;' + '\nuniform flo' + 'at uShift;\nu' + 'niform float' + ' uIntensity;' + '\nuniform flo' + 'at uNoiseInt' + 'ensity;\nunif' + 'orm float uL' + 'ightMode;\nun' + 'iform float ' + 'uNeutral;\nun' + 'iform float ' + 'uBloom;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uReve' + 'al;\nuniform ' + 'float uFlare' + ';\nuniform ve' + 'c4 uPulses[3' + '];\nout vec4 ' + 'outColor;\n\nv' + 'ec3 tap(vec2' + ' uv) {\n  ret' + 'urn textureL' + 'od(uField, u' + 'v, 0.0).rgb;' + '\n}\n\nvec3 bic' + 'ubic(vec2 uv' + ') {\n  vec2 p' + 'osition = uv' + ' * uFieldSiz' + 'e;\n  vec2 ce' + 'nter = floor' + '(position - ' + '0.5) + 0.5;\n' + '  vec2 f = p' + 'osition - ce' + 'nter;\n  vec2' + ' w0 = f * (-' + '0.5 + f * (1' + '.0 - 0.5 * f' + '));\n  vec2 w' + '1 = 1.0 + f ' + '* f * (-2.5 ' + '+ 1.5 * f);\n' + '  vec2 w2 = ' + 'f * (0.5 + f' + ' * (2.0 - 1.' + '5 * f));\n  v' + 'ec2 w3 = f *' + ' f * (-0.5 +' + ' 0.5 * f);\n ' + ' vec2 w12 = ' + 'w1 + w2;\n  v' + 'ec2 t0 = (ce' + 'nter - 1.0) ' + '/ uFieldSize' + ';\n  vec2 t3 ' + '= (center + ' + '2.0) / uFiel' + 'dSize;\n  vec' + '2 t12 = (cen' + 'ter + w2 / w' + '12) / uField' + 'Size;\n  vec3' + ' result = ve' + 'c3(0.0);\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't0.y' + (')) * w0.x * ' + 'w0.y;\n  resu' + 'lt += tap(ve' + 'c2(t12.x, t0' + '.y)) * w12.x' + ' * w0.y;\n  r' + 'esult += tap' + '(vec2(t3.x, ' + 't0.y)) * w3.' + 'x * w0.y;\n  ' + 'result += ta' + 'p(vec2(t0.x,' + ' t12.y)) * w' + '0.x * w12.y;' + '\n  result +=' + ' tap(vec2(t1' + '2.x, t12.y))' + ' * w12.x * w' + '12.y;\n  resu' + 'lt += tap(ve' + 'c2(t3.x, t12' + '.y)) * w3.x ' + '* w12.y;\n  r' + 'esult += tap' + '(vec2(t0.x, ' + 't3.y)) * w0.' + 'x * w3.y;\n  ' + 'result += ta' + 'p(vec2(t12.x' + ', t3.y)) * w' + '12.x * w3.y;' + '\n  result +=' + ' tap(vec2(t3' + '.x, t3.y)) *' + ' w3.x * w3.y' + ';\n  return m' + 'ax(result, 0' + '.0);\n}\n\nfloa' + 't smootherst' + 'ep01(float t' + ') {\n  t = cl' + 'amp(t, 0.0, ' + '1.0);\n  retu' + 'rn t * t * t' + ' * (t * (t *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec2 uv' + ' = gl_FragCo' + 'ord.xy / uVi' + 'ew;\n  vec3 c' + 'ol = bicubic' + '(uv);\n\n  if ' + '(uBloom > 0.' + '0) {\n    vec' + '4 l3 = textu' + 'reLod(uField' + ', uv, 3.0);\n' + '    vec4 l4 ' + '= textureLod' + '(uField, uv,' + ' 4.0);\n    v' + 'ec4 l5 = tex' + 'tureLod(uFie' + 'ld, uv, 5.0)' + ';\n    vec4 l' + '6 = textureL' + 'od(uField, u' + 'v, 6.0);\n   ' + ' float halo ' + '= l3.a * 0.3' + ' + l4.a * 0.' + '3 + l5.a * 0' + '.25 + l6.a *' + ' 0.15;\n    v' + 'ec3 tint = l' + '4.rgb + l5.r' + 'gb;\n    tint' + ' /= max(max(' + 'tint.r, max(' + 'tint.g, tint' + '.b)), 0.001)' + ';\n  ') + ('  vec3 glow ' + '= clamp(tint' + ' * halo * uB' + 'loom * 1.1, ' + '0.0, 1.0);\n ' + '   col = 1.0' + ' - (1.0 - cl' + 'amp(col, 0.0' + ', 1.0)) * (1' + '.0 - glow);\n' + '  }\n\n  vec2 ' + 'p = (uv * 2.' + '0 - 1.0) * u' + 'Aspect;\n  p.' + 'x -= uShift;' + '\n  float axi' + 's = uPillarR' + 'ot.y * p.x +' + ' uPillarRot.' + 'x * p.y;\n\n  ' + 'float boost ' + '= 0.0;\n  for' + ' (int i = 0;' + ' i < 3; i++)' + ' {\n    vec4 ' + 'pulse = uPul' + 'ses[i];\n    ' + 'if (pulse.y ' + '<= 0.0) cont' + 'inue;\n    fl' + 'oat offset =' + ' (axis - pul' + 'se.x) / 0.24' + ';\n    boost ' + '+= exp(-offs' + 'et * offset)' + ' * pulse.y;\n' + '  }\n  float ' + 'head = (axis' + ' - uReveal +' + ' 0.35) / 0.3' + ';\n  boost +=' + ' exp(-head *' + ' head) * uFl' + 'are;\n  float' + ' lum = max(c' + 'ol.r, max(co' + 'l.g, col.b))' + ';\n  col += m' + 'ix(col, vec3' + '(lum), 0.45)' + ' * boost * 1' + '.8;\n\n  col -' + '= fract(sin(' + 'dot(gl_FragC' + 'oord.xy, vec' + '2(12.9898, 7' + '8.233))) * 4' + '3758.5453) /' + ' 15.0 * uNoi' + 'seIntensity;' + '\n  vec3 resu' + 'lt = clamp(c' + 'ol * uIntens' + 'ity, 0.0, 1.' + '0);\n\n  float' + ' mask = smoo' + 'thstep(uReve' + 'al, uReveal ' + '- 0.9, axis)' + ';\n  float ed' + 'ge = uFade *' + ' 0.5;\n  if (' + 'edge > 0.0) ' + '{\n    mask *' + '= smootherst' + 'ep01(uv.x / ' + 'edge) * smoo' + 'therstep01((' + '1.0 - uv.x) ' + '/ edge);\n   ' + ' mask *= smo' + 'otherstep01(' + 'uv.y') + (' / edge) * s' + 'mootherstep0' + '1((1.0 - uv.' + 'y) / edge);\n' + '  }\n\n  if (u' + 'LightMode > ' + '0.5) {\n    f' + 'loat energy ' + '= max(result' + '.r, max(resu' + 'lt.g, result' + '.b));\n    ve' + 'c3 hue = res' + 'ult / max(en' + 'ergy, 0.001)' + ';\n    float ' + 'coverage = s' + 'moothstep(0.' + '025, 0.95, e' + 'nergy);\n    ' + 'hue = pow(cl' + 'amp(hue, 0.0' + ', 1.0), vec3' + '(1.25));\n   ' + ' vec3 tinted' + ' = mix(vec3(' + '1.0), hue, c' + 'overage * 0.' + '94 * mask);\n' + '    vec3 ink' + ' = vec3(1.0)' + ' - pow(resul' + 't, vec3(1.6)' + ') * 0.85 * m' + 'ask;\n    res' + 'ult = mix(ti' + 'nted, ink, u' + 'Neutral);\n  ' + '} else {\n   ' + ' result *= m' + 'ask;\n  }\n  o' + 'utColor = ve' + 'c4(result, 1' + '.0);\n}'), c = {
  'low': 0.35, 'medium': 0.5, 'high': 0.6
}, l = 2.1, u = 1.4, d = 0.25, f = (_0x26be00, _0x31f63e, _0x293a52) => Math.min(_0x293a52, Math.max(_0x31f63e, _0x26be00)), p = _0x4721b9 => 1 - (1 - _0x4721b9)**3, m = _0x46ee9e => _0x46ee9e * _0x46ee9e * _0x46ee9e * (_0x46ee9e * (_0x46ee9e * 6 - 15) + 10), h = (_0xdd7ccc, _0x46187b, _0x419029) => {
  let _0x4b8075 = _0xdd7ccc.createShader(_0x46187b);
  return _0x4b8075 ? (_0xdd7ccc.shaderSource(_0x4b8075, _0x419029), _0xdd7ccc['compileShade' + 'r'](_0x4b8075), _0xdd7ccc['getShaderPar' + 'ameter'](_0x4b8075, _0xdd7ccc['COMPILE_STAT' + 'US']) ? _0x4b8075: (_0xdd7ccc.deleteShader(_0x4b8075), null)): null;
}, g = (_0x5f807b, _0x545fb9) => {
  let _0x32daba = h(_0x5f807b, _0x5f807b['VERTEX_SHADE' + 'R'], a), _0x271105 = h(_0x5f807b, _0x5f807b['FRAGMENT_SHA' + 'DER'], _0x545fb9), _0x5527f0 = _0x5f807b['createProgra' + 'm']();
  if (!_0x32daba || !_0x271105 || !_0x5527f0) return null;
  if (_0x5f807b.attachShader(_0x5527f0, _0x32daba), _0x5f807b.attachShader(_0x5527f0, _0x271105), _0x5f807b['bindAttribLo' + 'cation'](_0x5527f0, 0, 'aPosition'), _0x5f807b.linkProgram(_0x5527f0), _0x5f807b.deleteShader(_0x32daba), _0x5f807b.deleteShader(_0x271105), !_0x5f807b['getProgramPa' + 'rameter'](_0x5527f0, _0x5f807b.LINK_STATUS)) return _0x5f807b['deleteProgra' + 'm'](_0x5527f0), null;
  let _0x1c1fce = {}, _0x4b80e7 = _0x5f807b['getProgramPa' + 'rameter'](_0x5527f0, _0x5f807b['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x4fb23f = 0; _0x4fb23f < _0x4b80e7; _0x4fb23f++) {
    let _0xd3ec9c = _0x5f807b['getActiveUni' + 'form'](_0x5527f0, _0x4fb23f);
    _0xd3ec9c && (_0x1c1fce[_0xd3ec9c.name.replace(/\[0\]$/, '')] = _0x5f807b['getUniformLo' + 'cation'](_0x5527f0, _0xd3ec9c.name));
  }
  return {
    'program': _0x5527f0, 'uniforms': _0x1c1fce
  };
}, _ = ({
  topColor: _0x2edcbf = '#5227FF', bottomColor: _0x1b37d0 = '#FF9FFC', intensity: _0x578357 = 1, rotationSpeed: _0x2fbefb = 0.3, flow: _0x3fa3a1 = 1, interactive: _0x214efc = !0, clickPulse: _0x383526 = !0, glowAmount: _0x2af57c = 0.002, bloom: _0x105bd9 = 0.5, pillarWidth: _0x50265a = 3, pillarHeight: _0x501759 = 0.4, pillarRotation: _0x3cbfb4 = 25, twist: _0x3153e9 = 0.4, detail: _0x27bf20 = 4, noiseIntensity: _0x250599 = 0.5, fade: _0xc70be1 = 0, intro: _0x539fd6 = !0, mixBlendMode: _0x34aa90 = 'screen', quality: _0x5adbb8 = 'high', resolution: _0x1b9fbd, lightMode: _0x38664e = !1, paused: _0x28fdf1 = !1, className: _0x59d743 = '', style: _0x7760be
}) => {
  const _0x4288c2 = {
    'abIZy': function(_0x740401, _0xd6c4ac) {
      return _0x740401 / _0xd6c4ac;
    }, 'BIFJd': function(_0x2c93bd, _0x4dd0b6) {
      return _0x2c93bd * _0x4dd0b6;
    }, 'HjKcb': function(_0x3e32cb, _0x15ca22) {
      return _0x3e32cb * _0x15ca22;
    }, 'TDQJZ': function(_0x3da954, _0x246316) {
      return _0x3da954 + _0x246316;
    }, 'YkKaE': function(_0x1c4b94, _0x8be7a3) {
      return _0x1c4b94(_0x8be7a3);
    }, 'mkrJK': function(_0x27710e, _0x1d6726) {
      return _0x27710e >= _0x1d6726;
    }, 'AYORO': function(_0x5a5859, _0x5b300c) {
      return _0x5a5859 - _0x5b300c;
    }, 'Fndzl': function(_0xe321df, _0x2bbbc4) {
      return _0xe321df > _0x2bbbc4;
    }, 'GuSMb': function(_0x11314f) {
      return _0x11314f();
    }, 'cXrjC': function(_0x4c5304, _0x9264a1) {
      return _0x4c5304 || _0x9264a1;
    }, 'HntgY': function(_0x5a6185, _0x163d44) {
      return _0x5a6185(_0x163d44);
    }, 'EHKuZ': function(_0x7355f6, _0x5bf119, _0x3eea31, _0x371ea9) {
      return _0x7355f6(_0x5bf119, _0x3eea31, _0x371ea9);
    }
  };
  let _0x262ad3 = (0, r.useRef)(null), _0x271315 = (0, r.useRef)(null), _0xd902e3 = (0, r.useRef)(null), _0x4b6b01 = (0, r.useRef)(null), [_0x3e570a, _0x20344d] = (0, r.useState)(0);
  return _0x4b6b01.current = {
    'topColor': _0x4288c2.HntgY(String, _0x2edcbf), 'bottomColor': String(_0x1b37d0), 'intensity': Math.max(0, _0x578357), 'rotationSpeed': _0x2fbefb, 'flow': _0x3fa3a1, 'interactive': _0x214efc, 'clickPulse': _0x383526, 'glowAmount': Math.max(0, _0x2af57c), 'bloom': Math.max(0, _0x105bd9), 'pillarWidth': Math.max(0.05, _0x50265a), 'pillarHeight': _0x501759, 'pillarRotation': _0x3cbfb4, 'twist': _0x3153e9, 'detail': Math.round(f(_0x27bf20, 1, 6)), 'noiseIntensity': Math.max(0, _0x250599), 'fade': _0x4288c2.EHKuZ(f, _0xc70be1, 0, 1), 'intro': _0x539fd6, 'scale': _0x4288c2.EHKuZ(f, _0x1b9fbd ?? c[_0x5adbb8] ?? c.high, d, 2), 'lightMode': _0x38664e, 'paused': _0x28fdf1
  }, (0, r.useEffect)(() => {
    const _0x350826 = {
      'JvRlt': function(_0x4e491e, _0x51b715) {
        return _0x4e491e / _0x51b715;
      }, 'AqwUD': function(_0x26f2fb, _0xeca9e9) {
        return _0x26f2fb - _0xeca9e9;
      }, 'ONEDL': function(_0x4f6de8, _0x1cc52f) {
        return _0x4f6de8 * _0x1cc52f;
      }, 'rUnIH': function(_0x522b35, _0x6859ae) {
        return _0x522b35 - _0x6859ae;
      }, 'AJseV': function(_0x51180a, _0x5546e7) {
        return _0x51180a(_0x5546e7);
      }, 'aUCBp': function(_0x5240b2, _0x3bf753) {
        return _0x5240b2 && _0x3bf753;
      }, 'lGaNE': function(_0x4704f4) {
        return _0x4704f4();
      }, 'Qwxvn': function(_0x44ff13, _0x41d039) {
        return _0x44ff13(_0x41d039);
      }
    };
    let _0x570114 = _0x262ad3.current, _0x149d90 = _0x271315.current, _0x2501c4 = _0x149d90?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (_0x4288c2.cXrjC(!_0x570114, !_0x149d90) || !_0x2501c4) return;
    let _0x3c6783 = !!_0x2501c4.getExtension('EXT_color_bu' + 'ffer_float'), _0x3b0cfe = g(_0x2501c4, o), _0x285c09 = g(_0x2501c4, s);
    if (!_0x3b0cfe || !_0x285c09) return;
    let _0x4d72b4 = _0x40c5da => {
      _0x40c5da['preventDefau' + 'lt']();
    }, _0x8d4190 = () => _0x20344d(_0x2e6516 => _0x2e6516 + 1);
    _0x149d90['addEventList' + 'ener']('webglcontext' + 'lost', _0x4d72b4), _0x149d90['addEventList' + 'ener']('webglcontext' + 'restored', _0x8d4190);
    let _0x520c03 = _0x2501c4.createBuffer(), _0x4dc901 = _0x2501c4['createVertex' + 'Array']();
    _0x2501c4['bindVertexAr' + 'ray'](_0x4dc901), _0x2501c4.bindBuffer(_0x2501c4.ARRAY_BUFFER, _0x520c03), _0x2501c4.bufferData(_0x2501c4.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x2501c4.STATIC_DRAW), _0x2501c4['enableVertex' + 'AttribArray'](0), _0x2501c4['vertexAttrib' + 'Pointer'](0, 2, _0x2501c4.FLOAT, !1, 0, 0);
    let _0x511047 = null, _0x13a3c0 = _0x2501c4['createFrameb' + 'uffer'](), _0x52ebb7 = {
      'width': 0, 'height': 0
    }, _0x2a7c57 = (_0x303bbb, _0x32c445) => {
      if (_0x52ebb7.width === _0x303bbb && _0x52ebb7.height === _0x32c445) return;
      _0x52ebb7.width = _0x303bbb, _0x52ebb7.height = _0x32c445, _0x511047 && _0x2501c4['deleteTextur' + 'e'](_0x511047), _0x511047 = _0x2501c4['createTextur' + 'e'](), _0x2501c4.bindTexture(_0x2501c4.TEXTURE_2D, _0x511047);
      let _0x26558c = Math.floor(Math.log2(Math.max(_0x303bbb, _0x32c445))) + 1;
      _0x2501c4.texStorage2D(_0x2501c4.TEXTURE_2D, _0x26558c, _0x3c6783 ? _0x2501c4.RGBA16F: _0x2501c4.RGBA8, _0x303bbb, _0x32c445), _0x2501c4['texParameter' + 'i'](_0x2501c4.TEXTURE_2D, _0x2501c4['TEXTURE_MIN_' + 'FILTER'], _0x2501c4['LINEAR_MIPMA' + 'P_LINEAR']), _0x2501c4['texParameter' + 'i'](_0x2501c4.TEXTURE_2D, _0x2501c4['TEXTURE_MAG_' + 'FILTER'], _0x2501c4.LINEAR), _0x2501c4['texParameter' + 'i'](_0x2501c4.TEXTURE_2D, _0x2501c4['TEXTURE_WRAP' + '_S'], _0x2501c4['CLAMP_TO_EDG' + 'E']), _0x2501c4['texParameter' + 'i'](_0x2501c4.TEXTURE_2D, _0x2501c4['TEXTURE_WRAP' + '_T'], _0x2501c4['CLAMP_TO_EDG' + 'E']), _0x2501c4['bindFramebuf' + 'fer'](_0x2501c4.FRAMEBUFFER, _0x13a3c0), _0x2501c4['framebufferT' + 'exture2D'](_0x2501c4.FRAMEBUFFER, _0x2501c4['COLOR_ATTACH' + 'MENT0'], _0x2501c4.TEXTURE_2D, _0x511047, 0);
    }, _0x5e1cdc = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x249951 = new Map(), _0x6833f6 = _0x112c09 => {
      if (_0x249951.has(_0x112c09)) return _0x249951.get(_0x112c09);
      let _0x34fdc5 = [1, 1, 1];
      if (_0x5e1cdc) {
        _0x5e1cdc.clearRect(0, 0, 1, 1), _0x5e1cdc.fillStyle = '#ffffff', _0x5e1cdc.fillStyle = _0x112c09, _0x5e1cdc.fillRect(0, 0, 1, 1);
        let[_0x9b4fd6, _0xc79865, _0x52da65] = _0x5e1cdc.getImageData(0, 0, 1, 1).data;
        _0x34fdc5 = [_0x4288c2.abIZy(_0x9b4fd6, 255), _0xc79865 / 255, _0x52da65 / 255];
      }
      return _0x249951.set(_0x112c09, _0x34fdc5), _0x34fdc5;
    }, _0x5e94ef = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x65fc68 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x5e5366 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x42461e = [], _0x2ce271 = new Float32Array(12), _0x5be733 = {
      'clock': 0, 'intro': _0x4b6b01.current.intro && !_0x5e94ef ? 0: 1, 'touch': 0, 'spin': 0, 'lean': 0, 'shift': 0, 'governor': 1, 'slow': 0, 'quick': 0
    }, _0x3b26ac = 0, _0x181bab = 0, _0x1a8f68 = !0, _0x125b5b = (_0x806559, _0x55e37a, _0x464c89) => {
      let _0x21f753 = _0x350826.JvRlt(_0x65fc68.width, _0x65fc68.height), _0x1b5d43 = _0x350826.AqwUD((_0x806559 / _0x65fc68.width * 2 - 1) * _0x21f753, _0x5be733.shift), _0x89e831 = 1 - _0x55e37a / _0x65fc68.height * 2;
      return Math.sin(_0x464c89) * _0x1b5d43 + Math.cos(_0x464c89) * _0x89e831;
    }, _0x518f62 = () => {
      let _0x43d8e9 = _0x4b6b01.current, _0x4f7530 = Math.max(d, _0x43d8e9.scale * _0x5be733.governor), _0x135f1a = Math.max(1, Math.round(_0x4288c2.BIFJd(_0x65fc68.width, _0x4f7530))), _0x255fc3 = Math.max(1, Math.round(_0x65fc68.height * _0x4f7530));
      _0x2a7c57(_0x135f1a, _0x255fc3);
      let _0x312d9f = m(_0x5be733.intro), _0x38dca9 = p(_0x5be733.intro), _0x16e424 = _0x4288c2.HjKcb(_0x43d8e9['pillarRotati' + 'on'] + _0x5be733.lean, Math.PI) / 180, _0x3ec11d = _0x4288c2.BIFJd(_0x5be733.clock, 0.3) + _0x5be733.spin, _0x46ab99 = _0x43d8e9.pillarWidth * _0x4288c2.TDQJZ(0.3, 0.7 * _0x312d9f);
      _0x2501c4['bindVertexAr' + 'ray'](_0x4dc901);
      let _0x33394e = _0x3b0cfe.uniforms;
      _0x2501c4['bindFramebuf' + 'fer'](_0x2501c4.FRAMEBUFFER, _0x13a3c0), _0x2501c4.viewport(0, 0, _0x52ebb7.width, _0x52ebb7.height), _0x2501c4.useProgram(_0x3b0cfe.program), _0x2501c4.uniform1f(_0x33394e.uTime, _0x5be733.clock * _0x43d8e9.flow), _0x2501c4.uniform2f(_0x33394e.uResolution, _0x65fc68.width, _0x65fc68.height), _0x2501c4.uniform2f(_0x33394e.uTarget, _0x52ebb7.width, _0x52ebb7.height), _0x2501c4.uniform2f(_0x33394e.uRot, Math.cos(_0x3ec11d), Math.sin(_0x3ec11d)), _0x2501c4.uniform2f(_0x33394e.uPillarRot, Math.cos(_0x16e424), Math.sin(_0x16e424)), _0x2501c4.uniform2f(_0x33394e.uWave, Math.sin(_0x43d8e9.twist), Math.cos(_0x43d8e9.twist)), _0x2501c4.uniform1f(_0x33394e.uShift, _0x5be733.shift), _0x2501c4.uniform1f(_0x33394e.uPillarWidth, _0x46ab99), _0x2501c4.uniform1f(_0x33394e['uPillarHeigh' + 't'], _0x43d8e9.pillarHeight), _0x2501c4.uniform1i(_0x33394e.uDetail, _0x43d8e9.detail), _0x2501c4.uniform3fv(_0x33394e.uTopColor, _0x6833f6(_0x43d8e9.topColor)), _0x2501c4.uniform3fv(_0x33394e.uBottomColor, _0x6833f6(_0x43d8e9.bottomColor)), _0x2501c4.uniform1f(_0x33394e.uGlowAmount, _0x43d8e9.glowAmount), _0x2501c4.uniform1f(_0x33394e.uWidthNorm, _0x46ab99 / 3), _0x2501c4.drawArrays(_0x2501c4.TRIANGLES, 0, 3), _0x2501c4.bindTexture(_0x2501c4.TEXTURE_2D, _0x511047), _0x43d8e9.bloom > 0 && _0x2501c4['generateMipm' + 'ap'](_0x2501c4.TEXTURE_2D), _0x2ce271.fill(0), _0x42461e.forEach((_0x156040, _0x1ce315) => {
        _0x2ce271.set([_0x156040.axis + _0x156040.age * 1.7, Math.exp(-_0x156040.age / (u * 0.45)), 0, 0], _0x1ce315 * 4);
      });
      let _0x453b6b = _0x285c09.uniforms;
      _0x2501c4['bindFramebuf' + 'fer'](_0x2501c4.FRAMEBUFFER, null), _0x2501c4.viewport(0, 0, _0x149d90.width, _0x149d90.height), _0x2501c4.useProgram(_0x285c09.program), _0x2501c4['activeTextur' + 'e'](_0x2501c4.TEXTURE0), _0x2501c4.bindTexture(_0x2501c4.TEXTURE_2D, _0x511047), _0x2501c4.uniform1i(_0x453b6b.uField, 0), _0x2501c4.uniform2f(_0x453b6b.uFieldSize, _0x52ebb7.width, _0x52ebb7.height), _0x2501c4.uniform2f(_0x453b6b.uView, _0x149d90.width, _0x149d90.height), _0x2501c4.uniform2f(_0x453b6b.uAspect, _0x65fc68.width / _0x65fc68.height, 1), _0x2501c4.uniform2f(_0x453b6b.uPillarRot, Math.cos(_0x16e424), Math.sin(_0x16e424)), _0x2501c4.uniform1f(_0x453b6b.uShift, _0x5be733.shift), _0x2501c4.uniform1f(_0x453b6b.uIntensity, _0x43d8e9.intensity * (0.15 + 0.85 * _0x38dca9) * (1 + 0.12 * _0x5be733.touch)), _0x2501c4.uniform1f(_0x453b6b['uNoiseIntens' + 'ity'], _0x43d8e9['noiseIntensi' + 'ty']), _0x2501c4.uniform1f(_0x453b6b.uLightMode, +!!_0x43d8e9.lightMode);
      let _0xae0301 = _0x20973b => Math.max(..._0x20973b) - Math.min(..._0x20973b), _0x2df47c = Math.max(_0xae0301(_0x4288c2.YkKaE(_0x6833f6, _0x43d8e9.topColor)), _0xae0301(_0x6833f6(_0x43d8e9.bottomColor)));
      _0x2501c4.uniform1f(_0x453b6b.uNeutral, 1 - f((_0x2df47c - 0.08) / 0.12, 0, 1)), _0x2501c4.uniform1f(_0x453b6b.uBloom, _0x43d8e9.bloom), _0x2501c4.uniform1f(_0x453b6b.uFade, _0x43d8e9.fade);
      let _0x28757a = _0x65fc68.width / _0x65fc68.height + 1.2;
      _0x2501c4.uniform1f(_0x453b6b.uReveal, _0x5be733.intro >= 1 ? 10000: -_0x28757a + _0x38dca9 * (_0x28757a * 2 + 1.2)), _0x2501c4.uniform1f(_0x453b6b.uFlare, _0x4288c2.mkrJK(_0x5be733.intro, 1) ? 0: _0x4288c2.AYORO(1, _0x38dca9) * 1.3 * Math.min(1, _0x5be733.intro * 8)), _0x2501c4.uniform4fv(_0x453b6b.uPulses, _0x2ce271), _0x2501c4.drawArrays(_0x2501c4.TRIANGLES, 0, 3);
    }, _0x66ef43 = _0x44ca1d => {
      _0x4288c2.Fndzl(_0x44ca1d, 1 / 40) ? (_0x5be733.slow += 1, _0x5be733.quick = 0): _0x44ca1d < _0x4288c2.abIZy(1, 55) && (_0x5be733.quick += 1, _0x5be733.slow = 0), _0x5be733.slow > 20 ? (_0x5be733.governor = Math.max(0.5, _0x4288c2.BIFJd(_0x5be733.governor, 0.85)), _0x5be733.slow = 0): _0x5be733.quick > 180 && _0x5be733.governor < 1 && (_0x5be733.governor = Math.min(1, _0x5be733.governor * 1.1), _0x5be733.quick = 0);
    }, _0xf54b68 = _0x146c99 => {
      if (_0x3b26ac = 0, !_0x1a8f68 || document.hidden) return;
      let _0x17e629 = _0x4b6b01.current, _0x510391 = _0x181bab ? Math.min(0.05, (_0x146c99 - _0x181bab) / 1000): 1 / 60;
      _0x181bab && _0x66ef43(_0x350826.JvRlt(_0x146c99 - _0x181bab, 1000)), _0x181bab = _0x146c99;
      let _0x3885eb = !_0x17e629.paused && !_0x5e94ef && _0x17e629['rotationSpee' + 'd'] !== 0;
      _0x3885eb && (_0x5be733.clock += _0x510391 * 0.96 * _0x17e629['rotationSpee' + 'd']), !_0x17e629.intro || _0x5e94ef ? _0x5be733.intro = 1: _0x5be733.intro < 1 && (_0x5be733.intro = Math.min(1, _0x5be733.intro + _0x510391 / l));
      let _0x40dee2 = _0x17e629.interactive && _0x5e5366.inside && !_0x5e94ef, _0x121454 = _0x40dee2 ? _0x5e5366.x / _0x65fc68.width - 0.5: 0, _0xd47863 = 1 - Math.exp(-_0x510391 * 2.4);
      _0x5be733.spin += (_0x121454 * 1.4 - _0x5be733.spin) * _0xd47863, _0x5be733.lean += (_0x121454 * 9 - _0x5be733.lean) * _0xd47863, _0x5be733.shift += (_0x121454 * 0.35 * _0x350826.JvRlt(_0x65fc68.width, _0x65fc68.height) - _0x5be733.shift) * _0xd47863, _0x5be733.touch += _0x350826.ONEDL(+!!_0x40dee2 - _0x5be733.touch, 1 - Math.exp(-_0x510391 * 3));
      for (let _0x5baeac = _0x350826.rUnIH(_0x42461e.length, 1); _0x5baeac >= 0; _0x5baeac--) _0x42461e[_0x5baeac].age += _0x510391, _0x42461e[_0x5baeac].age > u * 2.2 && _0x42461e.splice(_0x5baeac, 1);
      _0x518f62();
      let _0x3e4337 = _0x5be733.intro < 1 || _0x42461e.length > 0 || Math.abs(_0x121454 * 1.4 - _0x5be733.spin) > 0.0005 || Math.abs(+!!_0x40dee2 - _0x5be733.touch) > 0.002;
      _0x3885eb || _0x3e4337 ? _0x3b26ac = _0x350826.AJseV(requestAnimationFrame, _0xf54b68): _0x181bab = 0;
    }, _0x128b15 = () => {
      _0x350826.aUCBp(!_0x3b26ac, _0x1a8f68) && !document.hidden && (_0x3b26ac = requestAnimationFrame(_0xf54b68));
    }, _0x25e849 = () => {
      let _0xaef9e1 = Math.max(1, _0x570114.clientWidth), _0x56cc49 = Math.max(1, _0x570114.clientHeight), _0x43be2d = Math.min(window['devicePixelR' + 'atio'] || 1, 2);
      _0x65fc68.width = _0xaef9e1, _0x65fc68.height = _0x56cc49, _0x65fc68.ratio = _0x43be2d, _0x149d90.width = Math.max(1, Math.round(_0xaef9e1 * _0x43be2d)), _0x149d90.height = Math.max(1, Math.round(_0x350826.ONEDL(_0x56cc49, _0x43be2d))), _0x3b26ac || _0x350826.lGaNE(_0x518f62), _0x350826.lGaNE(_0x128b15);
    }, _0x493216 = _0x2deae9 => {
      let _0x2f9f38 = _0x570114['getBoundingC' + 'lientRect'](), _0x1d4093 = _0x2deae9.clientX - _0x2f9f38.left, _0x532f77 = _0x2deae9.clientY - _0x2f9f38.top;
      return {
        'x': _0x1d4093, 'y': _0x532f77, 'inside': _0x1d4093 >= 0 && _0x532f77 >= 0 && _0x1d4093 <= _0x2f9f38.width && _0x532f77 <= _0x2f9f38.height
      };
    }, _0x54642d = _0x5b11cc => {
      let _0x462bdf = _0x493216(_0x5b11cc);
      _0x5e5366.x = _0x462bdf.x, _0x5e5366.y = _0x462bdf.y, _0x5e5366.inside = _0x462bdf.inside, _0x128b15();
    }, _0x10409b = _0x20eba9 => {
      let _0x5f39d0 = _0x4b6b01.current;
      if (!_0x5f39d0.clickPulse || _0x5e94ef) return;
      let _0x1c4433 = _0x493216(_0x20eba9);
      if (!_0x1c4433.inside) return;
      let _0x407dbe = _0x350826.ONEDL(_0x5f39d0['pillarRotati' + 'on'] + _0x5be733.lean, Math.PI) / 180;
      _0x42461e.push({
        'axis': _0x125b5b(_0x1c4433.x, _0x1c4433.y, _0x407dbe), 'age': 0
      }), _0x42461e.length > 3 && _0x42461e.shift(), _0x128b15();
    }, _0x58369c = () => {
      _0x5e5366.inside = !1, _0x128b15();
    }, _0x3f6996 = () => {
      _0x181bab = 0, _0x4288c2.GuSMb(_0x128b15);
    }, _0x3a91be = new ResizeObserver(_0x25e849);
    _0x3a91be.observe(_0x570114);
    let _0x41e3da = new IntersectionObserver(_0x2c92ee => {
      _0x1a8f68 = _0x2c92ee.some(_0x267468 => _0x267468['isIntersecti' + 'ng']), _0x1a8f68 && (_0x181bab = 0, _0x128b15());
    });
    return _0x41e3da.observe(_0x570114), window['addEventList' + 'ener']('pointermove', _0x54642d, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x10409b, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x58369c), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x3f6996), _0x25e849(), _0xd902e3.current = () => {
      _0x3b26ac || _0x518f62(), _0x128b15();
    }, () => {
      _0x350826.Qwxvn(cancelAnimationFrame, _0x3b26ac), _0xd902e3.current = null, _0x149d90['removeEventL' + 'istener']('webglcontext' + 'lost', _0x4d72b4), _0x149d90['removeEventL' + 'istener']('webglcontext' + 'restored', _0x8d4190), _0x3a91be.disconnect(), _0x41e3da.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x54642d), window['removeEventL' + 'istener']('pointerdown', _0x10409b), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x58369c), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x3f6996), _0x511047 && _0x2501c4['deleteTextur' + 'e'](_0x511047), _0x2501c4['deleteFrameb' + 'uffer'](_0x13a3c0), _0x2501c4['deleteProgra' + 'm'](_0x3b0cfe.program), _0x2501c4['deleteProgra' + 'm'](_0x285c09.program), _0x2501c4.deleteBuffer(_0x520c03), _0x2501c4['deleteVertex' + 'Array'](_0x4dc901), _0x2501c4['isContextLos' + 't']() || _0x2501c4.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, [_0x3e570a]), (0, r.useEffect)(() => {
    _0xd902e3.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x262ad3, 'className': 'light-pillar' + '-container' + (_0x59d743 ? ' ' + _0x59d743: ''), 'style': {
      'mixBlendMode': _0x34aa90, ..._0x7760be
    }, 'children': (0, i.jsx)(_0x2c77f7, {
      'canvasRef': _0x271315, 'className': 'light-pillar' + '-canvas'
    })
  });
};
export {
  _ as default
};

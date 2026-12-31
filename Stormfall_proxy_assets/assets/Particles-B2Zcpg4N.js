import {
  r as _0x304b1a, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x62ca68
}
from './shell-Cuk7I4Qz.js';
var r = _0x304b1a(), i = t(), a = {
  'circle': 0, 'square': 1, 'ring': 2, 'sparkle': 3
}, o = {
  'parallax': 0, 'repel': 1, 'attract': 2
}, s = {
  'none': 0, 'up': 1, 'down': 2, 'forward': 3
}, c = 20000, l = 900, u = 9000, d = 4, f = 10, p = 1 / Math.tan(7.5 * Math.PI / 180), ee = 0.1, m = 100, h = 1.8, g = 1.5, _ = 520, te = 46, v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec3 aP' + 'osition;\nlay' + 'out(location' + ' = 2) in vec' + '4 aRandom;\nl' + 'ayout(locati' + 'on = 3) in v' + 'ec3 aColor;\n' + 'uniform mat3' + ' uRotation;\n' + 'uniform vec3' + ' uOffset;\nun' + 'iform float ' + 'uSpread;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uCam' + 'era;\nuniform' + ' float uAspe' + 'ct;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uRatio;\nun' + 'iform float ' + 'uSize;\nunifo' + 'rm float uRa' + 'ndomness;\nun' + 'iform float ' + 'uBlur;\nunifo' + 'rm float uFo' + 'cus;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uTwinkle' + ';\nuniform in' + 't uShape;\nun' + 'iform int uD' + 'rift;\nunifor' + 'm float uTra' + 'vel;\nuniform' + ' vec4 uPoint' + 'er;\nuniform ' + 'int uEffect;' + '\nuniform flo' + 'at uStrength' + ';\nuniform ve' + 'c4 uBursts[' + d + ('];\nuniform i' + 'nt uBurstCou' + 'nt;\nuniform ' + 'float uRevea' + 'l;\nout vec2 ' + 'vLocal;\nout ' + 'float vRadiu' + 's;\nout float' + ' vBlur;\nout ' + 'float vAlpha' + ';\nout float ' + 'vHalo;\nout f' + 'loat vSeed;\n' + 'out vec3 vCo' + 'lor;\n\nvec3 b' + 'ob(vec4 r, f' + 'loat t) {\n  ' + 'return vec3(' + '\n    sin(t *' + ' r.z + 6.28 ' + '* r.w) * mix' + '(0.1, 1.5, r' + '.x),\n    sin' + '(t * r.y + 6' + '.28 * r.x) *' + ' mix(0.1, 1.' + '5, r.w),\n   ' + ' sin(t * r.w' + ' + 6.28 * r.' + 'y) * mix(0.1' + ', 1.5, r.z)\n' + '  );\n}\n\nvoid' + ' main() {\n  ' + 'vec3 pos = a' + 'Position * u' + 'Spread;\n  po' + 's.z *= ') + f.toFixed(1) + (';\n  vec3 wob' + 'ble = bob(aR' + 'andom, uTime' + ');\n  vec3 wo' + 'rld = uRotat' + 'ion * pos + ' + 'uOffset + wo' + 'bble;\n  floa' + 't edge = 1.0' + ';\n  if (uDri' + 'ft == 1 || u' + 'Drift == 2) ' + '{\n    float ' + 'span = uSpre' + 'ad * 2.0 + 3' + '.0;\n    floa' + 't k = mod(aR' + 'andom.w * sp' + 'an + uOffset' + '.y + wobble.' + 'y + (uDrift ' + '== 1 ? uTrav' + 'el : -uTrave' + 'l), span);\n ' + '   world.y =' + ' k - span * ' + '0.5;\n    edg' + 'e = smoothst' + 'ep(0.0, span' + ' * 0.12, k) ' + '* smoothstep' + '(span, span ' + '* 0.88, k);\n' + '  } else if ' + '(uDrift == 3' + ') {\n    floa' + 't span = uSp' + 'read * ') + f.toFixed(1) + (' * 2.0 + 3.0' + ';\n    float ' + 'k = mod(aRan' + 'dom.y * span' + ' + uOffset.z' + ' + wobble.z ' + '+ uTravel, s' + 'pan);\n    wo' + 'rld.z = k - ' + 'span * 0.5;\n' + '    edge = s' + 'moothstep(0.' + '0, span * 0.' + '1, k);\n  }\n ' + ' vec3 view =' + ' world - vec' + '3(0.0, 0.0, ' + 'uCamera);\n  ' + 'float dist =' + ' length(view' + ');\n  float a' + 'head = -view' + '.z;\n  if (ah' + 'ead < ') + ee.toFixed(2) + ' || ahead > ' + m.toFixed(1) + (') {\n    gl_P' + 'osition = ve' + 'c4(2.0, 2.0,' + ' 2.0, 1.0);\n' + '    return;\n' + '  }\n  edge *' + '= smoothstep' + '(1.0, 4.0, a' + 'head);\n  vec' + '2 ndc = vec2' + '(view.x * ') + p.toFixed(6) + (' / uAspect, ' + 'view.y * ') + p.toFixed(6) + (') / ahead;\n ' + ' vec2 screen' + ' = (ndc * 0.' + '5 + 0.5) * u' + 'View;\n\n  vec' + '2 shift = ve' + 'c2(0.0);\n  f' + 'loat flash =' + ' 0.0;\n  if (' + 'uEffect != 0' + ' && uPointer' + '.z > 0.001) ' + '{\n    vec2 d' + 'elta = scree' + 'n - uPointer' + '.xy;\n    flo' + 'at reach = l' + 'ength(delta)' + ';\n    float ' + 'falloff = ex' + 'p(-dot(delta' + ', delta) / (' + 'uPointer.w *' + ' uPointer.w)' + ');\n    vec2 ' + 'away = reach' + ' > 0.001 ? d' + 'elta / reach' + ' : vec2(0.0)' + ';\n    shift ' + '+= (uEffect ' + '== 1 ? away ' + '* uPointer.w' + ' * 0.5 : -de' + 'lta * 0.6) *' + ' falloff * u' + 'Strength * u' + 'Pointer.z;\n ' + ' }\n  for (in' + 't i = 0; i <' + ' ') + d + ('; i++) {\n   ' + ' if (i >= uB' + 'urstCount) b' + 'reak;\n    ve' + 'c4 burst = u' + 'Bursts[i];\n ' + '   vec2 delt' + 'a = screen -' + ' burst.xy;\n ' + '   float rea' + 'ch = length(' + 'delta);\n    ' + 'float wave =' + ' exp(-pow((r' + 'each - burst' + '.z * ') + _.toFixed(1) + ') / ' + te.toFixed(1) + (', 2.0));\n   ' + ' vec2 away =' + ' reach > 0.0' + '01 ? delta /' + ' reach : vec' + '2(0.0);\n    ' + 'float fade =' + ' (1.0 - burs' + 't.z) * (1.0 ' + '- burst.z) *' + ' burst.w;\n  ' + '  shift += a' + 'way * wave *' + ' fade * 56.0' + ' * smoothste' + 'p(0.0, 30.0,' + ' reach);\n   ' + ' flash += wa' + 've * fade;\n ' + ' }\n  screen ' + '+= shift;\n\n ' + ' float diame' + 'ter = (uRand' + 'omness <= 0.' + '0 ? uSize : ' + 'uSize * (1.0' + ' + uRandomne' + 'ss * (aRando' + 'm.x - 0.5)) ' + '/ dist) * (1' + '.0 + min(fla' + 'sh, 1.0) * 0' + '.6);\n  float' + ' device = di' + 'ameter * uRa' + 'tio;\n  float' + ' radius = ma' + 'x(diameter, ' + '1.0 / uRatio' + ') * 0.5;\n  f' + 'loat coverag' + 'e = min(1.0,' + ' device * de' + 'vice);\n  flo' + 'at blur = uB' + 'lur * max(uF' + 'ocus - dist,' + ' 0.0) / max(' + 'dist, 1.0);\n' + '  float halo' + ' = uGlow > 0' + '.0 ? radius ' + '* 2.5 + 2.0 ' + ': 0.0;\n  flo' + 'at extent = ' + 'radius * (uS' + 'hape == 3 ? ' + '1.6 : 1.0) +' + ' blur + halo' + ' + 1.5;\n\n  f' + 'loat twinkle' + ' = 1.0 - uTw' + 'inkle * 0.6 ' + '* (0.5 + 0.5' + ' * sin(uTime' + ' * (6.0 + aR' + 'andom.y * 14' + '.0) + aRando' + 'm.w * 40.0))' + ';\n  float fa' + 'r = smoothst' + 'ep(') + m.toFixed(1) + ', ' + (m * 0.9).toFixed(1) + (', ahead);\n  ' + 'float focus ' + '= radius / (' + 'radius + blu' + 'r);\n  float ' + 'reveal = cla' + 'mp(uReveal *' + ' 1.6 - aRand' + 'om.z * 0.6, ' + '0.0, 1.0);\n\n' + '  vLocal = a' + 'Corner * ext' + 'ent;\n  vRadi' + 'us = radius;' + '\n  vBlur = b' + 'lur;\n  vHalo' + ' = halo;\n  v' + 'Seed = aRand' + 'om.y;\n  vAlp' + 'ha = min(1.0' + ', coverage *' + ' twinkle * (' + '1.0 + flash ' + '* 1.4)) * fa' + 'r * edge * m' + 'ax(focus, 0.' + '35) * reveal' + ' * reveal;\n ' + ' vColor = aC' + 'olor;\n  gl_P' + 'osition = ve' + 'c4((screen +' + ' aCorner * e' + 'xtent) / uVi' + 'ew * 2.0 - 1' + '.0, 0.0, 1.0' + ');\n}'), y = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform int ' + 'uShape;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uRati' + 'o;\nuniform f' + 'loat uTime;\n' + 'uniform floa' + 't uSoft;\nuni' + 'form float u' + 'Shimmer;\nuni' + 'form float u' + 'Opacity;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vBlur;\ni' + 'n float vAlp' + 'ha;\nin float' + ' vHalo;\nin f' + 'loat vSeed;\n' + 'in vec3 vCol' + 'or;\nout vec4' + ' outColor;\n\n' + 'float ray(ve' + 'c2 q, float ' + 'aa) {\n  floa' + 't width = 0.' + '14 * max(0.0' + ', 1.0 - q.x)' + ';\n  return (' + '1.0 - smooth' + 'step(width -' + ' aa, width +' + ' aa, q.y)) *' + ' step(q.x, 1' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'float soft =' + ' vBlur + 0.7' + ' / uRatio + ' + 'vRadius * uS' + 'oft;\n  float' + ' d = length(' + 'vLocal);\n  f' + 'loat shape;\n' + '  if (uShape' + ' == 1) {\n   ' + ' float box =' + ' max(abs(vLo' + 'cal.x), abs(' + 'vLocal.y));\n' + '    shape = ' + '1.0 - smooth' + 'step(vRadius' + ' * 0.86 - so' + 'ft, vRadius ' + '* 0.86 + sof' + 't, box);\n  }' + ' else if (uS' + 'hape == 2) {' + '\n    float e' + 'dge = max(vR' + 'adius * 0.22' + ', 0.6 / uRat' + 'io);\n    sha' + 'pe = 1.0 - s' + 'moothstep(ed' + 'ge - soft, e' + 'dge + soft, ' + 'abs(d - vRad' + 'ius * 0.8));' + '\n  } else if' + ' (uShape == ' + '3) {\n    flo' + 'at reach = v' + 'Radius * 1.6' + ';\n    vec2 q' + ' = a' + ('bs(vLocal) /' + ' max(reach, ' + '0.0001);\n   ' + ' float aa = ' + 'soft / max(r' + 'each, 0.0001' + ');\n    shape' + ' = max(max(r' + 'ay(q, aa), r' + 'ay(q.yx, aa)' + '), 1.0 - smo' + 'othstep(vRad' + 'ius * 0.32 -' + ' soft, vRadi' + 'us * 0.32 + ' + 'soft, d));\n ' + ' } else {\n  ' + '  shape = 1.' + '0 - smoothst' + 'ep(vRadius -' + ' soft, vRadi' + 'us + soft, d' + ');\n  }\n  flo' + 'at halo = vH' + 'alo > 0.0 ? ' + 'exp(-d / (vH' + 'alo * 0.35))' + ' * uGlow * 0' + '.4 : 0.0;\n  ' + 'float alpha ' + '= clamp(shap' + 'e + halo * (' + '1.0 - shape)' + ', 0.0, 1.0) ' + '* vAlpha * u' + 'Opacity * (1' + '.0 - uSoft);' + '\n  if (alpha' + ' < 0.002) di' + 'scard;\n  vec' + '2 uv = vLoca' + 'l / max(vRad' + 'ius * 2.0, 0' + '.0001) + 0.5' + ';\n  vec3 col' + 'or = clamp(v' + 'Color + uShi' + 'mmer * 0.2 *' + ' sin(uv.yxx ' + '+ uTime + vS' + 'eed * 6.28),' + ' 0.0, 1.0);\n' + '  outColor =' + ' vec4(color ' + '* alpha, alp' + 'ha);\n}'), b = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec4 aE' + 'nds;\nlayout(' + 'location = 2' + ') in vec4 aT' + 'int;\nuniform' + ' vec2 uView;' + '\nuniform flo' + 'at uRatio;\nu' + 'niform float' + ' uWidth;\nout' + ' float vAcro' + 'ss;\nout floa' + 't vHalf;\nout' + ' vec4 vTint;' + '\n\nvoid main(' + ') {\n  vec2 a' + ' = aEnds.xy;' + '\n  vec2 b = ' + 'aEnds.zw;\n  ' + 'vec2 along =' + ' b - a;\n  fl' + 'oat span = m' + 'ax(length(al' + 'ong), 0.0001' + ');\n  vec2 no' + 'rmal = vec2(' + '-along.y, al' + 'ong.x) / spa' + 'n;\n  float r' + 'each = uWidt' + 'h * 0.5 + 1.' + '0 / uRatio;\n' + '  vec2 point' + ' = mix(a, b,' + ' aCorner.x *' + ' 0.5 + 0.5) ' + '+ normal * a' + 'Corner.y * r' + 'each;\n  vAcr' + 'oss = aCorne' + 'r.y * reach;' + '\n  vHalf = u' + 'Width * 0.5;' + '\n  vTint = a' + 'Tint;\n  gl_P' + 'osition = ve' + 'c4(point / u' + 'View * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', x = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uRatio;' + '\nuniform flo' + 'at uOpacity;' + '\nin float vA' + 'cross;\nin fl' + 'oat vHalf;\ni' + 'n vec4 vTint' + ';\nout vec4 o' + 'utColor;\n\nvo' + 'id main() {\n' + '  float edge' + ' = 0.6 / uRa' + 'tio;\n  float' + ' cover = 1.0' + ' - smoothste' + 'p(vHalf - ed' + 'ge, vHalf + ' + 'edge, abs(vA' + 'cross));\n  f' + 'loat alpha =' + ' cover * vTi' + 'nt.a * uOpac' + 'ity;\n  outCo' + 'lor = vec4(v' + 'Tint.rgb * a' + 'lpha, alpha)' + ';\n}', S = (_0x20295e, _0x44a7d8, _0x5a31b1) => Math.min(_0x5a31b1, Math.max(_0x44a7d8, _0x20295e)), C = (_0x51472c, _0x56c425, _0x5a6ac7) => {
  let _0x2ab7fc = _0x51472c.createShader(_0x56c425);
  return _0x2ab7fc ? (_0x51472c.shaderSource(_0x2ab7fc, _0x5a6ac7), _0x51472c['compileShade' + 'r'](_0x2ab7fc), _0x51472c['getShaderPar' + 'ameter'](_0x2ab7fc, _0x51472c['COMPILE_STAT' + 'US']) ? _0x2ab7fc: (_0x51472c.deleteShader(_0x2ab7fc), null)): null;
}, w = (_0x593fa6, _0x425911, _0x2bd4d9) => {
  let _0x369fa3 = C(_0x593fa6, _0x593fa6['VERTEX_SHADE' + 'R'], _0x425911), _0x4d88fe = C(_0x593fa6, _0x593fa6['FRAGMENT_SHA' + 'DER'], _0x2bd4d9), _0x41633c = _0x593fa6['createProgra' + 'm']();
  if (!_0x369fa3 || !_0x4d88fe || !_0x41633c) return null;
  if (_0x593fa6.attachShader(_0x41633c, _0x369fa3), _0x593fa6.attachShader(_0x41633c, _0x4d88fe), _0x593fa6.linkProgram(_0x41633c), _0x593fa6.deleteShader(_0x369fa3), _0x593fa6.deleteShader(_0x4d88fe), !_0x593fa6['getProgramPa' + 'rameter'](_0x41633c, _0x593fa6.LINK_STATUS)) return _0x593fa6['deleteProgra' + 'm'](_0x41633c), null;
  let _0x51cc5a = {}, _0x2b45a0 = _0x593fa6['getProgramPa' + 'rameter'](_0x41633c, _0x593fa6['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x2e5355 = 0; _0x2e5355 < _0x2b45a0; _0x2e5355++) {
    let _0x90696f = _0x593fa6['getActiveUni' + 'form'](_0x41633c, _0x2e5355);
    _0x90696f && (_0x51cc5a[_0x90696f.name.replace('[0]', '')] = _0x593fa6['getUniformLo' + 'cation'](_0x41633c, _0x90696f.name));
  }
  return {
    'program': _0x41633c, 'uniforms': _0x51cc5a
  };
}, ne = _0x4b6de4 => {
  const _0x5cc351 = {
    'VZfQN': function(_0x48cd8a, _0x4237f3) {
      return _0x48cd8a | _0x4237f3;
    }
  };
  let _0x46de2c = _0x4b6de4 >>> 0;
  return () => {
    _0x46de2c = _0x46de2c + 1831565813 >>> 0;
    let _0x1c25c7 = _0x46de2c;
    return _0x1c25c7 = Math.imul(_0x1c25c7 ^ _0x1c25c7 >>> 15, _0x5cc351.VZfQN(_0x1c25c7, 1)), _0x1c25c7 ^= _0x1c25c7 + Math.imul(_0x1c25c7 ^ _0x1c25c7 >>> 7, _0x1c25c7 | 61), ((_0x1c25c7 ^ _0x1c25c7 >>> 14) >>> 0) / 4294967296;
  };
}, T = _0x552437 => 1 - (1 - S(_0x552437, 0, 1))**3, re = (_0x38d4a6, _0x360212) => (_0x38d4a6 % _0x360212 + _0x360212) % _0x360212, E = ({
  particleCount: _0xdaa40 = 200, particleSpread: _0xf74c7d = 10, speed: _0x1d2f87 = 0.1, particleColors: _0x4bf89a = ['#ffffff'], moveParticlesOnHover: _0x3b2273 = !0, particleHoverFactor: _0x54a9de = 1, alphaParticles: _0x22abfc = !1, particleBaseSize: _0x41ed83 = 100, sizeRandomness: _0x5da5a2 = 1, cameraDistance: _0x5431f9 = 20, disableRotation: _0x31c17c = !1, pixelRatio: _0x60fbd2, shape: _0x346361 = 'circle', glow: _0x308750 = 0.5, twinkle: _0x5a957d = 0.3, depthOfField: _0x5b2058 = 0, connections: _0x44e685 = !1, connectionDistance: _0x557875 = 110, hoverEffect: _0x1c9a88 = 'parallax', hoverRadius: _0x4c80d0 = 140, clickBurst: _0x53a3bd = !0, drift: _0x1b9895 = 'none', driftSpeed: _0xe4d323 = 1, variation: _0x5af463 = 0, intro: _0x3d8f1e = !0, opacity: _0x104b0d = 1, lightMode: _0x4adb43 = !1, paused: _0x3fbdce = !1, className: _0x2b33ed = '', style: _0x1e2bbb
}) => {
  const _0x124166 = {
    'cXZUo': function(_0x4c8fd7, _0x4ec96b, _0x566118) {
      return _0x4c8fd7(_0x4ec96b, _0x566118);
    }, 'ETOUe': function(_0x48f3cd, _0x4a72c9) {
      return _0x48f3cd < _0x4a72c9;
    }, 'NVcsf': function(_0x40a941, _0x2ce982) {
      return _0x40a941 + _0x2ce982;
    }, 'nvqaO': function(_0x308bb8, _0x47b97c) {
      return _0x308bb8 / _0x47b97c;
    }, 'zmxlB': function(_0x346147, _0x46c752) {
      return _0x346147 - _0x46c752;
    }, 'QWPIB': function(_0x2a57a7, _0x60386e) {
      return _0x2a57a7 <= _0x60386e;
    }, 'saDpW': function(_0x3de285, _0x197fdc) {
      return _0x3de285 >= _0x197fdc;
    }, 'LwVAN': function(_0x97866f, _0x2d3912) {
      return _0x97866f / _0x2d3912;
    }, 'mvgqQ': function(_0x25e8df, _0x1315fe) {
      return _0x25e8df * _0x1315fe;
    }, 'JSzCW': function(_0x29d7b6, _0x5e0064) {
      return _0x29d7b6 + _0x5e0064;
    }, 'ALDhk': function(_0x55ac1a, _0x156001) {
      return _0x55ac1a / _0x156001;
    }, 'rlgfG': function(_0x55d2db, _0x4132fb) {
      return _0x55d2db * _0x4132fb;
    }, 'pbknT': function(_0x8d29dc, _0x3a68c3) {
      return _0x8d29dc / _0x3a68c3;
    }, 'mwYJP': function(_0x26f7e4, _0x1172a7) {
      return _0x26f7e4 + _0x1172a7;
    }, 'mFwjt': function(_0x6ed68, _0x4a55dc) {
      return _0x6ed68 * _0x4a55dc;
    }, 'wDZeZ': function(_0x458191, _0x115f5f) {
      return _0x458191(_0x115f5f);
    }, 'GXPbo': function(_0x3d9eac, _0xfc3464) {
      return _0x3d9eac * _0xfc3464;
    }, 'VxjNe': function(_0xd17f99, _0x2db34d) {
      return _0xd17f99 * _0x2db34d;
    }, 'JSjgt': function(_0x5edbd8, _0x446d52) {
      return _0x5edbd8 * _0x446d52;
    }, 'IlPep': function(_0x49b1c1, _0x22c434) {
      return _0x49b1c1 * _0x22c434;
    }, 'pCNsC': function(_0x1df878, _0x2a0e77, _0x2e1a91, _0x1c4489) {
      return _0x1df878(_0x2a0e77, _0x2e1a91, _0x1c4489);
    }, 'lEGNq': function(_0x578e8d, _0x41ee7a) {
      return _0x578e8d / _0x41ee7a;
    }, 'LheHG': function(_0x583c8a, _0x216097) {
      return _0x583c8a || _0x216097;
    }, 'jDiOs': function(_0x555712, _0x253ad2, _0x2701ab, _0x4f4b9f) {
      return _0x555712(_0x253ad2, _0x2701ab, _0x4f4b9f);
    }
  };
  let _0x42e154 = (0, r.useRef)(null), _0x1b801a = (0, r.useRef)(null), _0x352007 = (0, r.useRef)(null), _0x39b00f = (Array.isArray(_0x4bf89a) ? _0x4bf89a: [_0x4bf89a]).filter(Boolean).map(String), _0x563db3 = {
    'count': S(Math.round(_0xdaa40), 1, c), 'spread': Math.max(0.1, _0xf74c7d), 'speed': _0x1d2f87, 'colors': _0x39b00f.length ? _0x39b00f: ['#ffffff'], 'mouse': _0x3b2273, 'hoverFactor': Math.max(0, _0x54a9de), 'soft': _0x22abfc, 'size': Math.max(0, _0x41ed83), 'randomness': Math.max(0, _0x5da5a2), 'camera': Math.max(1, _0x5431f9), 'rotate': !_0x31c17c, 'dpr': _0x60fbd2, 'shape': a[_0x346361] ?? 0, 'glow': Math.max(0, _0x308750), 'twinkle': S(_0x5a957d, 0, 1), 'depthOfField': Math.max(0, _0x5b2058), 'connections': _0x44e685, 'connectionDistance': Math.max(10, _0x557875), 'hoverEffect': o[_0x1c9a88] ?? 0, 'hoverRadius': Math.max(20, _0x4c80d0), 'clickBurst': _0x53a3bd, 'drift': s[_0x1b9895] ?? 0, 'driftSpeed': _0xe4d323, 'variation': Math.max(0, Math.round(_0x5af463)), 'intro': _0x3d8f1e, 'opacity': S(_0x104b0d, 0, 1), 'lightMode': _0x4adb43, 'paused': _0x3fbdce
  }, _0x249e7f = (0, r.useRef)(_0x563db3);
  return _0x249e7f.current = _0x563db3, (0, r.useEffect)(() => {
    const _0x114ac = {
      'EZGqM': function(_0x2e9f36, _0x465f82) {
        return _0x124166.GXPbo(_0x2e9f36, _0x465f82);
      }, 'YXDvO': function(_0x1a14f7, _0x163f8b) {
        return _0x1a14f7(_0x163f8b);
      }, 'VwdXP': function(_0x3dc761, _0x3fd642) {
        return _0x3dc761 + _0x3fd642;
      }, 'lWgvH': function(_0x6b0a40, _0x5eac29) {
        return _0x6b0a40 * _0x5eac29;
      }, 'PVRkN': function(_0x3885aa, _0x4a06dd) {
        return _0x3885aa < _0x4a06dd;
      }, 'LbfTm': function(_0x2632fe, _0x419b49) {
        return _0x2632fe - _0x419b49;
      }, 'yngiq': function(_0x57bda3) {
        return _0x57bda3();
      }, 'EkAnE': function(_0x4ae423) {
        return _0x4ae423();
      }, 'VzrKH': function(_0x37d619, _0x4b2f45) {
        return _0x37d619 * _0x4b2f45;
      }, 'jmUxr': function(_0x271be4, _0x38bc0e) {
        return _0x271be4 * _0x38bc0e;
      }, 'qUYRJ': function(_0x3fdb18, _0x5c5181) {
        return _0x124166.VxjNe(_0x3fdb18, _0x5c5181);
      }, 'kSQkt': function(_0x13b640, _0x5377f9) {
        return _0x13b640 * _0x5377f9;
      }, 'KFRYy': function(_0x2bf109, _0x44cf34) {
        return _0x2bf109 * _0x44cf34;
      }, 'IGJLg': function(_0x490c68, _0x52388c) {
        return _0x490c68 * _0x52388c;
      }, 'pSVYF': function(_0x5893ac, _0x5d2878) {
        return _0x5893ac / _0x5d2878;
      }, 'PPRfw': function(_0x4cd827, _0x4cfbf4) {
        return _0x4cd827 * _0x4cfbf4;
      }, 'gWGbI': function(_0x3ae132, _0x488460) {
        return _0x3ae132 + _0x488460;
      }, 'RxGLe': function(_0x8f6571, _0x4492a4) {
        return _0x124166.JSjgt(_0x8f6571, _0x4492a4);
      }, 'lyRee': function(_0x2f0ed, _0x2ab7f5, _0x16f66a) {
        return _0x2f0ed(_0x2ab7f5, _0x16f66a);
      }, 'hJUOE': function(_0x1c5bf7, _0x22d53b) {
        return _0x1c5bf7 + _0x22d53b;
      }, 'yBxNd': function(_0x5bba3a, _0x5a84be, _0x17f007, _0x4564a4) {
        return _0x5bba3a(_0x5a84be, _0x17f007, _0x4564a4);
      }, 'tKaGa': function(_0x5137e8, _0x1b7546) {
        return _0x5137e8 / _0x1b7546;
      }, 'yImuJ': function(_0x581e1e, _0x434af0) {
        return _0x124166.GXPbo(_0x581e1e, _0x434af0);
      }, 'lqnzC': function(_0x13254b, _0x19ce47) {
        return _0x13254b * _0x19ce47;
      }, 'hAYQr': function(_0x3b9b52, _0x41a2e0) {
        return _0x3b9b52 < _0x41a2e0;
      }, 'tpoOT': function(_0x18e1c5, _0x36b60d) {
        return _0x124166.LwVAN(_0x18e1c5, _0x36b60d);
      }, 'XgJTW': function(_0x5bcd2d, _0x1370b2) {
        return _0x124166.GXPbo(_0x5bcd2d, _0x1370b2);
      }, 'eApZa': function(_0x42cbd7, _0xaabf74) {
        return _0x42cbd7 * _0xaabf74;
      }, 'HBKfJ': function(_0x486238, _0x4ec9b9) {
        return _0x124166.VxjNe(_0x486238, _0x4ec9b9);
      }, 'BYnil': function(_0x257865, _0x3550f4) {
        return _0x124166.IlPep(_0x257865, _0x3550f4);
      }, 'xEkmW': function(_0x36804f, _0x2144e2) {
        return _0x124166.rlgfG(_0x36804f, _0x2144e2);
      }, 'ETInJ': function(_0x579c61, _0x4da7c5) {
        return _0x579c61 * _0x4da7c5;
      }, 'cPSTY': function(_0x22297c, _0x52c2d6) {
        return _0x22297c === _0x52c2d6;
      }, 'gCWiN': function(_0x184895, _0xb85ab1) {
        return _0x184895 - _0xb85ab1;
      }, 'wFiDH': function(_0x46a5b6, _0x539270, _0x1b8d3d, _0x4dac10) {
        return _0x46a5b6(_0x539270, _0x1b8d3d, _0x4dac10);
      }, 'bjzhf': function(_0x5f343b, _0x18e7c3) {
        return _0x5f343b - _0x18e7c3;
      }, 'iwMFH': function(_0x5a5f0e, _0x4c999f) {
        return _0x124166.zmxlB(_0x5a5f0e, _0x4c999f);
      }, 'KjlAy': function(_0x365210, _0x24609d, _0x194a78, _0x320eaa) {
        return _0x124166.pCNsC(_0x365210, _0x24609d, _0x194a78, _0x320eaa);
      }, 'pkSzF': function(_0x47f8c1, _0xea48e5) {
        return _0x124166.lEGNq(_0x47f8c1, _0xea48e5);
      }, 'UfrVc': function(_0x1b0590, _0x23ca7e) {
        return _0x1b0590 * _0x23ca7e;
      }, 'YoDoB': function(_0x37b7b4, _0x28a96e) {
        return _0x37b7b4 * _0x28a96e;
      }, 'vwMpl': function(_0x4f5c8b, _0x570e16) {
        return _0x4f5c8b - _0x570e16;
      }, 'tquCn': function(_0x35dbd4) {
        return _0x35dbd4();
      }, 'WJmbh': function(_0x4f8d6d) {
        return _0x4f8d6d();
      }, 'Tpiut': function(_0x4d5722, _0xd86073) {
        return _0x4d5722 > _0xd86073;
      }
    };
    let _0x154b00 = _0x42e154.current, _0xbd1e47 = _0x1b801a.current, _0x2e5bc5 = _0xbd1e47?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0x124166.LheHG(!_0x154b00, !_0xbd1e47) || !_0x2e5bc5) return;
    let _0x1ba055 = w(_0x2e5bc5, v, y), _0x2c185e = w(_0x2e5bc5, b, x);
    if (!_0x1ba055 || !_0x2c185e) return;
    let _0xbf075 = _0x2e5bc5.createBuffer();
    _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0xbf075), _0x2e5bc5.bufferData(_0x2e5bc5.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), _0x2e5bc5.STATIC_DRAW);
    let _0x3e8351 = _0x2e5bc5.createBuffer(), _0x695e03 = _0x2e5bc5.createBuffer(), _0x49021f = _0x2e5bc5.createBuffer(), _0x14819e = _0x2e5bc5['createVertex' + 'Array']();
    _0x2e5bc5['bindVertexAr' + 'ray'](_0x14819e), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0xbf075), _0x2e5bc5['enableVertex' + 'AttribArray'](0), _0x2e5bc5['vertexAttrib' + 'Pointer'](0, 2, _0x2e5bc5.FLOAT, !1, 0, 0);
    let _0x145219 = (_0x12526e, _0x112a6d, _0x2aec4f) => {
      _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0x12526e), _0x2e5bc5['enableVertex' + 'AttribArray'](_0x112a6d), _0x2e5bc5['vertexAttrib' + 'Pointer'](_0x112a6d, _0x2aec4f, _0x2e5bc5.FLOAT, !1, 0, 0), _0x2e5bc5['vertexAttrib' + 'Divisor'](_0x112a6d, 1);
    };
    _0x124166.jDiOs(_0x145219, _0x3e8351, 1, 3), _0x145219(_0x695e03, 2, 4), _0x124166.jDiOs(_0x145219, _0x49021f, 3, 3);
    let _0xf014a1 = _0x2e5bc5.createBuffer(), _0x454319 = new Float32Array(u * 8), _0x51b8bf = _0x2e5bc5['createVertex' + 'Array']();
    _0x2e5bc5['bindVertexAr' + 'ray'](_0x51b8bf), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0xbf075), _0x2e5bc5['enableVertex' + 'AttribArray'](0), _0x2e5bc5['vertexAttrib' + 'Pointer'](0, 2, _0x2e5bc5.FLOAT, !1, 0, 0), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0xf014a1), _0x2e5bc5.bufferData(_0x2e5bc5.ARRAY_BUFFER, _0x454319.byteLength, _0x2e5bc5.DYNAMIC_DRAW), _0x2e5bc5['enableVertex' + 'AttribArray'](1), _0x2e5bc5['vertexAttrib' + 'Pointer'](1, 4, _0x2e5bc5.FLOAT, !1, 32, 0), _0x2e5bc5['vertexAttrib' + 'Divisor'](1, 1), _0x2e5bc5['enableVertex' + 'AttribArray'](2), _0x2e5bc5['vertexAttrib' + 'Pointer'](2, 4, _0x2e5bc5.FLOAT, !1, 32, 16), _0x2e5bc5['vertexAttrib' + 'Divisor'](2, 1), _0x2e5bc5['bindVertexAr' + 'ray'](null);
    let _0x3ecf85 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x113f83 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x99b119 = new Map(), _0x34bc89 = _0x50f20b => {
      if (_0x99b119.has(_0x50f20b)) return _0x99b119.get(_0x50f20b);
      let _0x236bdb = [1, 1, 1];
      if (_0x3ecf85) {
        _0x3ecf85.clearRect(0, 0, 1, 1), _0x3ecf85.fillStyle = '#ffffff', _0x3ecf85.fillStyle = _0x50f20b, _0x3ecf85.fillRect(0, 0, 1, 1);
        let[_0x2b7b3e, _0x44838d, _0x4bc643] = _0x3ecf85.getImageData(0, 0, 1, 1).data;
        _0x236bdb = [_0x2b7b3e / 255, _0x44838d / 255, _0x4bc643 / 255];
      }
      return _0x99b119.set(_0x50f20b, _0x236bdb), _0x236bdb;
    }, _0xb61dff = _0x158d48 => {
      let _0x35b1dc = _0x158d48.map(_0xd39aad => _0xd39aad**2.2), _0x12f63e = _0x114ac.EZGqM(0.2126, _0x35b1dc[0]) + 0.7152 * _0x35b1dc[1] + 0.0722 * _0x35b1dc[2], _0x1505fa = Math.min(1, 0.06 / Math.max(_0x12f63e, 0.0001));
      return _0x35b1dc.map(_0x6376b8 => (_0x6376b8 * _0x1505fa)**(1 / 2.2));
    }, _0x7452b0 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x2dd849 = {
      'x': 0, 'y': 0, 'sx': 0, 'sy': 0, 'nx': 0, 'ny': 0, 'inside': !1, 'active': 0
    }, _0x1122d6 = {
      'clock': 0, 'spin': 0, 'travel': 0, 'offsetX': 0, 'offsetY': 0, 'reveal': _0x249e7f.current.intro && !_0x113f83 ? 0: 1
    }, _0x2ef786 = [], _0x56b6d2 = new Float32Array(16), _0x460c86 = {
      'key': '', 'count': 0, 'positions': new Float32Array(), 'randoms': new Float32Array(), 'colors': new Float32Array()
    }, _0x5c6b09 = {
      'x': new Float32Array(), 'y': new Float32Array(), 'ahead': new Float32Array(), 'alpha': new Float32Array()
    }, _0x19ebfd = 0, _0x25243c = 0, _0x1cd809 = !0, _0x57a932 = _0x494cd1 => {
      let _0x3f0a5e = _0x494cd1.count + '|' + _0x494cd1.variation + '|' + _0x494cd1.colors.join(',') + '|' + +!!_0x494cd1.lightMode;
      if (_0x3f0a5e === _0x460c86.key) return;
      _0x460c86.key = _0x3f0a5e;
      let _0x38f704 = _0x114ac.YXDvO(ne, _0x114ac.VwdXP(_0x114ac.lWgvH(_0x494cd1.variation, 7919), 1)), _0x636eab = _0x494cd1.count, _0x58745e = new Float32Array(_0x636eab * 3), _0x34bc39 = new Float32Array(_0x636eab * 4), _0x25419f = new Float32Array(_0x636eab * 3), _0xcae090 = _0x494cd1.colors.map(_0x564ba4 => _0x494cd1.lightMode ? _0xb61dff(_0x34bc89(_0x564ba4)): _0x34bc89(_0x564ba4));
      for (let _0x1d0b5d = 0; _0x114ac.PVRkN(_0x1d0b5d, _0x636eab); _0x1d0b5d++) {
        let _0xfd7531, _0x53ebe5, _0x371d50, _0x122186;
        do _0xfd7531 = _0x114ac.lWgvH(_0x38f704(), 2) - 1, _0x53ebe5 = _0x114ac.LbfTm(_0x38f704() * 2, 1), _0x371d50 = _0x38f704() * 2 - 1, _0x122186 = _0x114ac.lWgvH(_0xfd7531, _0xfd7531) + _0x53ebe5 * _0x53ebe5 + _0x371d50 * _0x371d50;
        while (_0x122186 > 1 || _0x122186 === 0);
        let _0x487d45 = Math.cbrt(_0x114ac.yngiq(_0x38f704));
        _0x58745e.set([_0xfd7531 * _0x487d45, _0x53ebe5 * _0x487d45, _0x371d50 * _0x487d45], _0x1d0b5d * 3), _0x34bc39.set([_0x38f704(), _0x114ac.EkAnE(_0x38f704), _0x38f704(), _0x114ac.yngiq(_0x38f704)], _0x1d0b5d * 4), _0x25419f.set(_0xcae090[Math.floor(_0x38f704() * _0xcae090.length)], _0x1d0b5d * 3);
      }
      _0x460c86.count = _0x636eab, _0x460c86.positions = _0x58745e, _0x460c86.randoms = _0x34bc39, _0x460c86.colors = _0x25419f;
      let _0x1b3180 = Math.min(_0x636eab, l);
      _0x5c6b09.x = new Float32Array(_0x1b3180), _0x5c6b09.y = new Float32Array(_0x1b3180), _0x5c6b09.ahead = new Float32Array(_0x1b3180), _0x5c6b09.alpha = new Float32Array(_0x1b3180), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0x3e8351), _0x2e5bc5.bufferData(_0x2e5bc5.ARRAY_BUFFER, _0x58745e, _0x2e5bc5.STATIC_DRAW), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0x695e03), _0x2e5bc5.bufferData(_0x2e5bc5.ARRAY_BUFFER, _0x34bc39, _0x2e5bc5.STATIC_DRAW), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0x49021f), _0x2e5bc5.bufferData(_0x2e5bc5.ARRAY_BUFFER, _0x25419f, _0x2e5bc5.STATIC_DRAW);
    }, _0x5ddabb = _0x1dee9a => {
      let _0x41087 = _0x1122d6.clock * 1000, _0x3dc52b = _0x1dee9a.rotate ? Math.sin(_0x41087 * 0.0002) * 0.1: 0, _0x106be6 = _0x1dee9a.rotate ? _0x114ac.VzrKH(Math.cos(_0x114ac.jmUxr(_0x41087, 0.0005)), 0.15): 0, _0x150456 = _0x1dee9a.rotate ? _0x1122d6.spin: 0, [_0x42043c, _0x1c0655, _0x540549, _0x402765, _0x349a07, _0x208f2d] = [Math.sin(_0x3dc52b), Math.cos(_0x3dc52b), Math.sin(_0x106be6), Math.cos(_0x106be6), Math.sin(_0x150456), Math.cos(_0x150456)];
      return[_0x114ac.VwdXP(_0x402765 * _0x208f2d, _0x540549 * _0x42043c * _0x349a07), _0x1c0655 * _0x349a07, _0x114ac.qUYRJ(-_0x540549, _0x208f2d) + _0x402765 * _0x42043c * _0x349a07, _0x114ac.kSQkt(-_0x402765, _0x349a07) + _0x540549 * _0x42043c * _0x208f2d, _0x1c0655 * _0x208f2d, _0x114ac.KFRYy(_0x540549, _0x349a07) + _0x402765 * _0x42043c * _0x208f2d, _0x114ac.kSQkt(_0x540549, _0x1c0655), -_0x42043c, _0x114ac.IGJLg(_0x402765, _0x1c0655)];
    }, _0x574987 = () => [_0x1122d6.offsetX, _0x1122d6.offsetY, -(1 - T(_0x1122d6.reveal)) * 70], _0x2bc0f1 = (_0x31becf, _0x5de781) => {
      let _0x1df5b4 = Math.min(_0x460c86.count, l), [_0x2ce639, _0x2e39d2, _0x40f9c5] = _0x574987(), _0x1297bd = _0x114ac.pSVYF(_0x7452b0.width, _0x7452b0.height), _0x4bbf01 = _0x1122d6.clock, _0x41e99b = _0x31becf.hoverRadius, _0x51f0bb = _0x31becf.hoverEffect === 0 ? 0: _0x2dd849.active, _0x516b44 = _0x31becf.spread * 2 + 3, _0x52dda2 = _0x31becf.spread * f * 2 + 3;
      for (let _0x2c2144 = 0; _0x2c2144 < _0x1df5b4; _0x2c2144++) {
        let _0x569d67 = _0x460c86.positions[_0x2c2144 * 3] * _0x31becf.spread, _0x5f0c50 = _0x460c86.positions[_0x114ac.VwdXP(_0x2c2144 * 3, 1)] * _0x31becf.spread, _0x2cbee9 = _0x114ac.PPRfw(_0x460c86.positions[_0x114ac.VzrKH(_0x2c2144, 3) + 2] * _0x31becf.spread, f), _0x4510b8 = _0x460c86.randoms[_0x2c2144 * 4], _0x1b0904 = _0x460c86.randoms[_0x2c2144 * 4 + 1], _0x2db3d8 = _0x460c86.randoms[_0x2c2144 * 4 + 2], _0x4c5c1f = _0x460c86.randoms[_0x2c2144 * 4 + 3], _0x1a4606 = Math.sin(_0x4bbf01 * _0x2db3d8 + 6.28 * _0x4c5c1f) * (0.1 + 1.4 * _0x4510b8), _0x8dfceb = Math.sin(_0x4bbf01 * _0x1b0904 + 6.28 * _0x4510b8) * (0.1 + 1.4 * _0x4c5c1f), _0x3475ad = Math.sin(_0x4bbf01 * _0x4c5c1f + 6.28 * _0x1b0904) * (0.1 + 1.4 * _0x2db3d8), _0x39eeb4 = _0x5de781[0] * _0x569d67 + _0x5de781[3] * _0x5f0c50 + _0x5de781[6] * _0x2cbee9 + _0x2ce639 + _0x1a4606, _0x2fdcea = _0x114ac.gWGbI(_0x114ac.RxGLe(_0x5de781[1], _0x569d67) + _0x5de781[4] * _0x5f0c50 + _0x5de781[7] * _0x2cbee9 + _0x2e39d2, _0x8dfceb), _0x5dd4e6 = _0x5de781[2] * _0x569d67 + _0x5de781[5] * _0x5f0c50 + _0x5de781[8] * _0x2cbee9 + _0x40f9c5 + _0x3475ad, _0x46255c = 1;
        if (_0x31becf.drift === 1 || _0x31becf.drift === 2) {
          let _0x48688d = _0x114ac.lyRee(re, _0x114ac.hJUOE(_0x4c5c1f * _0x516b44 + _0x2e39d2, _0x8dfceb) + (_0x31becf.drift === 1 ? _0x1122d6.travel: -_0x1122d6.travel), _0x516b44);
          _0x2fdcea = _0x48688d - _0x516b44 / 2;
          let _0x1b13e9 = S(_0x48688d / (_0x516b44 * 0.12), 0, 1), _0x5dd707 = S((_0x516b44 - _0x48688d) / (_0x516b44 * 0.12), 0, 1);
          _0x46255c = _0x1b13e9 * _0x1b13e9 * (3 - 2 * _0x1b13e9) * _0x5dd707 * _0x5dd707 * (3 - 2 * _0x5dd707);
        } else {
          if (_0x31becf.drift === 3) {
            let _0x24799f = re(_0x1b0904 * _0x52dda2 + _0x40f9c5 + _0x3475ad + _0x1122d6.travel, _0x52dda2);
            _0x5dd4e6 = _0x24799f - _0x52dda2 / 2;
            let _0x4c34e1 = _0x114ac.yBxNd(S, _0x114ac.tKaGa(_0x24799f, _0x52dda2 * 0.1), 0, 1);
            _0x46255c = _0x114ac.kSQkt(_0x114ac.yImuJ(_0x4c34e1, _0x4c34e1), 3 - _0x114ac.lqnzC(2, _0x4c34e1));
          }
        }
        let _0x1d0d28 = _0x31becf.camera - _0x5dd4e6;
        if (_0x114ac.hAYQr(_0x1d0d28, ee) || _0x1d0d28 > m) {
          _0x5c6b09.alpha[_0x2c2144] = 0;
          continue;
        }
        let _0x4b1566 = S(_0x114ac.tpoOT(_0x1d0d28 - 1, 3), 0, 1);
        _0x46255c *= _0x114ac.XgJTW(_0x114ac.KFRYy(_0x4b1566, _0x4b1566), 3 - 2 * _0x4b1566);
        let _0x5bdbe9 = _0x114ac.eApZa(_0x39eeb4 * p / _0x1297bd / _0x1d0d28, 0.5) * _0x7452b0.width + _0x7452b0.width / 2, _0x1bf43c = _0x114ac.HBKfJ(_0x2fdcea * p / _0x1d0d28 * 0.5, _0x7452b0.height) + _0x7452b0.height / 2, _0x528f53 = 0, _0x5da8fe = 0;
        if (_0x51f0bb > 0.001) {
          let _0x27d662 = _0x5bdbe9 - _0x2dd849.sx, _0x2389af = _0x1bf43c - _0x2dd849.sy, _0x439623 = Math.hypot(_0x27d662, _0x2389af), _0x385887 = _0x114ac.BYnil(Math.exp(-_0x114ac.hJUOE(_0x27d662 * _0x27d662, _0x2389af * _0x2389af) / (_0x41e99b * _0x41e99b)) * _0x31becf.hoverFactor, _0x51f0bb);
          _0x31becf.hoverEffect === 1 && _0x439623 > 0.001 ? (_0x528f53 += _0x114ac.RxGLe(_0x27d662 / _0x439623, _0x41e99b) * 0.5 * _0x385887, _0x5da8fe += _0x114ac.xEkmW(_0x114ac.ETInJ(_0x2389af / _0x439623 * _0x41e99b, 0.5), _0x385887)): _0x114ac.cPSTY(_0x31becf.hoverEffect, 2) && (_0x528f53 -= _0x114ac.RxGLe(_0x27d662 * 0.6, _0x385887), _0x5da8fe -= _0x2389af * 0.6 * _0x385887);
        }
        for (let _0x3d0e8e of _0x2ef786) {
          let _0x46af78 = _0x3d0e8e.age / g, _0x229fac = _0x114ac.gCWiN(_0x5bdbe9, _0x3d0e8e.x), _0xe42d16 = _0x114ac.gCWiN(_0x1bf43c, _0x3d0e8e.y), _0x217490 = Math.hypot(_0x229fac, _0xe42d16);
          if (_0x217490 < 0.001) continue;
          let _0x15b0a7 = Math.exp(-(_0x114ac.pSVYF(_0x217490 - _0x46af78 * _, te)**2)), _0x3551d1 = _0x114ac.wFiDH(S, _0x217490 / 30, 0, 1), _0x8e2617 = _0x114ac.RxGLe(_0x114ac.jmUxr(_0x15b0a7, 1 - _0x46af78) * (1 - _0x46af78), 56) * _0x3551d1 * _0x3551d1 * (3 - 2 * _0x3551d1);
          _0x528f53 += _0x114ac.RxGLe(_0x229fac / _0x217490, _0x8e2617), _0x5da8fe += _0xe42d16 / _0x217490 * _0x8e2617;
        }
        _0x5bdbe9 += _0x528f53, _0x1bf43c += _0x5da8fe;
        let _0x63897d = S(_0x114ac.bjzhf(m, _0x1d0d28) / (m - m * 0.9), 0, 1), _0x126586 = S(_0x114ac.iwMFH(_0x1122d6.reveal * 1.6, _0x2db3d8 * 0.6), 0, 1);
        _0x5c6b09.x[_0x2c2144] = _0x5bdbe9, _0x5c6b09.y[_0x2c2144] = _0x1bf43c, _0x5c6b09.ahead[_0x2c2144] = _0x1d0d28, _0x5c6b09.alpha[_0x2c2144] = _0x63897d * _0x63897d * (3 - 2 * _0x63897d) * _0x46255c * _0x126586 * _0x126586;
      }
      return _0x1df5b4;
    }, _0x17263f = (_0x125f10, _0x1c0847) => {
      let _0x4ad149 = _0x124166.cXZUo(_0x2bc0f1, _0x125f10, _0x1c0847), _0x37fc8c = _0x125f10['connectionDi' + 'stance'], _0x1a6edc = Math.max(1, Math.ceil(_0x7452b0.width / _0x37fc8c) + 2), _0x3014f7 = new Map();
      for (let _0x223e6d = 0; _0x124166.ETOUe(_0x223e6d, _0x4ad149); _0x223e6d++) {
        if (_0x5c6b09.alpha[_0x223e6d] < 0.02) continue;
        let _0x3905d0 = _0x124166.NVcsf(Math.floor(_0x124166.nvqaO(_0x5c6b09.y[_0x223e6d], _0x37fc8c)), 1) * _0x1a6edc + Math.floor(_0x5c6b09.x[_0x223e6d] / _0x37fc8c) + 1, _0x1927cb = _0x3014f7.get(_0x3905d0);
        _0x1927cb ? _0x1927cb.push(_0x223e6d): _0x3014f7.set(_0x3905d0, [_0x223e6d]);
      }
      let _0x41952a = 0, _0x3e8163 = _0x37fc8c * _0x37fc8c;
      for (let[_0x2d14b4, _0x484d0f]of _0x3014f7) for (let _0x290fdd of[0, 1, _0x1a6edc - 1, _0x1a6edc, _0x1a6edc + 1]) {
        let _0xc67ab = _0x290fdd === 0 ? _0x484d0f: _0x3014f7.get(_0x2d14b4 + _0x290fdd);
        if (_0xc67ab) for (let _0x5c1d5f = 0; _0x5c1d5f < _0x484d0f.length; _0x5c1d5f++) {
          let _0x10dff8 = _0x484d0f[_0x5c1d5f];
          for (let _0x494533 = _0x290fdd === 0 ? _0x5c1d5f + 1: 0; _0x494533 < _0xc67ab.length; _0x494533++) {
            let _0x11e3f6 = _0xc67ab[_0x494533], _0x1c7318 = _0x124166.zmxlB(_0x5c6b09.x[_0x10dff8], _0x5c6b09.x[_0x11e3f6]), _0x591acd = _0x5c6b09.y[_0x10dff8] - _0x5c6b09.y[_0x11e3f6], _0x24f890 = _0x124166.NVcsf(_0x1c7318 * _0x1c7318, _0x591acd * _0x591acd);
            if (_0x24f890 > _0x3e8163) continue;
            let _0x368ce4 = S(1 - Math.abs(_0x5c6b09.ahead[_0x10dff8] - _0x5c6b09.ahead[_0x11e3f6]) / 18, 0, 1);
            if (_0x124166.QWPIB(_0x368ce4, 0)) continue;
            if (_0x124166.saDpW(_0x41952a, u)) return _0x41952a;
            let _0x1874e5 = 1 - _0x124166.LwVAN(Math.sqrt(_0x24f890), _0x37fc8c), _0x4b12c7 = _0x124166.mvgqQ(_0x41952a, 8);
            _0x454319[_0x4b12c7] = _0x5c6b09.x[_0x10dff8], _0x454319[_0x4b12c7 + 1] = _0x5c6b09.y[_0x10dff8], _0x454319[_0x4b12c7 + 2] = _0x5c6b09.x[_0x11e3f6], _0x454319[_0x4b12c7 + 3] = _0x5c6b09.y[_0x11e3f6], _0x454319[_0x124166.JSzCW(_0x4b12c7, 4)] = _0x124166.ALDhk(_0x124166.NVcsf(_0x460c86.colors[_0x124166.rlgfG(_0x10dff8, 3)], _0x460c86.colors[_0x11e3f6 * 3]), 2), _0x454319[_0x4b12c7 + 5] = _0x124166.pbknT(_0x460c86.colors[_0x124166.mwYJP(_0x10dff8 * 3, 1)] + _0x460c86.colors[_0x11e3f6 * 3 + 1], 2), _0x454319[_0x4b12c7 + 6] = (_0x460c86.colors[_0x124166.mwYJP(_0x10dff8 * 3, 2)] + _0x460c86.colors[_0x124166.rlgfG(_0x11e3f6, 3) + 2]) / 2, _0x454319[_0x4b12c7 + 7] = _0x124166.rlgfG(_0x124166.mFwjt(_0x1874e5, _0x1874e5), _0x368ce4) * 0.7 * Math.min(_0x5c6b09.alpha[_0x10dff8], _0x5c6b09.alpha[_0x11e3f6]), _0x41952a++;
          }
        }
      }
      return _0x41952a;
    }, _0x18bdbb = () => {
      let _0x4574f0 = _0x249e7f.current;
      _0x114ac.YXDvO(_0x57a932, _0x4574f0);
      let _0x3ea252 = _0x5ddabb(_0x4574f0), [_0x497456, _0x446e6f, _0x39231] = _0x574987();
      if (_0x2e5bc5.viewport(0, 0, _0xbd1e47.width, _0xbd1e47.height), _0x2e5bc5.clearColor(0, 0, 0, 0), _0x2e5bc5.clear(_0x2e5bc5['COLOR_BUFFER' + '_BIT']), _0x2e5bc5.enable(_0x2e5bc5.BLEND), _0x2e5bc5.blendFunc(_0x2e5bc5.ONE, _0x2e5bc5['ONE_MINUS_SR' + 'C_ALPHA']), _0x4574f0.connections) {
        let _0x1280d5 = _0x17263f(_0x4574f0, _0x3ea252);
        _0x1280d5 && (_0x2e5bc5.useProgram(_0x2c185e.program), _0x2e5bc5['bindVertexAr' + 'ray'](_0x51b8bf), _0x2e5bc5.bindBuffer(_0x2e5bc5.ARRAY_BUFFER, _0xf014a1), _0x2e5bc5['bufferSubDat' + 'a'](_0x2e5bc5.ARRAY_BUFFER, 0, _0x454319.subarray(0, _0x1280d5 * 8)), _0x2e5bc5.uniform2f(_0x2c185e.uniforms.uView, _0x7452b0.width, _0x7452b0.height), _0x2e5bc5.uniform1f(_0x2c185e.uniforms.uRatio, _0x7452b0.ratio), _0x2e5bc5.uniform1f(_0x2c185e.uniforms.uWidth, 1), _0x2e5bc5.uniform1f(_0x2c185e.uniforms.uOpacity, _0x4574f0.opacity), _0x2e5bc5['drawArraysIn' + 'stanced'](_0x2e5bc5['TRIANGLE_STR' + 'IP'], 0, 4, _0x1280d5));
      }
      let _0x26000f = _0x1ba055.uniforms, _0x554a6 = 0;
      for (let _0x40930e = _0x114ac.LbfTm(_0x2ef786.length, 1); _0x40930e >= 0 && _0x114ac.hAYQr(_0x554a6, d); _0x40930e--) _0x56b6d2.set([_0x2ef786[_0x40930e].x, _0x2ef786[_0x40930e].y, _0x2ef786[_0x40930e].age / g, 1], _0x554a6 * 4), _0x554a6++;
      _0x2e5bc5.useProgram(_0x1ba055.program), _0x2e5bc5['bindVertexAr' + 'ray'](_0x14819e), _0x2e5bc5['uniformMatri' + 'x3fv'](_0x26000f.uRotation, !1, _0x3ea252), _0x2e5bc5.uniform3f(_0x26000f.uOffset, _0x497456, _0x446e6f, _0x39231), _0x2e5bc5.uniform1f(_0x26000f.uSpread, _0x4574f0.spread), _0x2e5bc5.uniform1f(_0x26000f.uTime, _0x1122d6.clock), _0x2e5bc5.uniform1f(_0x26000f.uCamera, _0x4574f0.camera), _0x2e5bc5.uniform1f(_0x26000f.uAspect, _0x7452b0.width / _0x7452b0.height), _0x2e5bc5.uniform2f(_0x26000f.uView, _0x7452b0.width, _0x7452b0.height), _0x2e5bc5.uniform1f(_0x26000f.uRatio, _0x7452b0.ratio), _0x2e5bc5.uniform1f(_0x26000f.uSize, _0x4574f0.size), _0x2e5bc5.uniform1f(_0x26000f.uRandomness, _0x4574f0.randomness), _0x2e5bc5.uniform1f(_0x26000f.uBlur, _0x4574f0.depthOfField * 14), _0x2e5bc5.uniform1f(_0x26000f.uFocus, _0x4574f0.camera + 14), _0x2e5bc5.uniform1f(_0x26000f.uGlow, _0x4574f0.lightMode ? _0x114ac.lWgvH(_0x4574f0.glow, 0.3): _0x4574f0.glow), _0x2e5bc5.uniform1f(_0x26000f.uTwinkle, _0x4574f0.twinkle), _0x2e5bc5.uniform1i(_0x26000f.uShape, _0x4574f0.shape), _0x2e5bc5.uniform1i(_0x26000f.uDrift, _0x4574f0.drift), _0x2e5bc5.uniform1f(_0x26000f.uTravel, _0x1122d6.travel), _0x2e5bc5.uniform4f(_0x26000f.uPointer, _0x2dd849.sx, _0x2dd849.sy, _0x2dd849.active, _0x4574f0.hoverRadius), _0x2e5bc5.uniform1i(_0x26000f.uEffect, _0x4574f0.hoverEffect), _0x2e5bc5.uniform1f(_0x26000f.uStrength, _0x4574f0.hoverFactor), _0x2e5bc5.uniform4fv(_0x26000f.uBursts, _0x56b6d2), _0x2e5bc5.uniform1i(_0x26000f.uBurstCount, _0x554a6), _0x2e5bc5.uniform1f(_0x26000f.uReveal, _0x1122d6.reveal), _0x2e5bc5.uniform1f(_0x26000f.uSoft, _0x4574f0.soft ? 0.2: 0), _0x2e5bc5.uniform1f(_0x26000f.uShimmer, +!_0x4574f0.lightMode), _0x2e5bc5.uniform1f(_0x26000f.uOpacity, _0x4574f0.opacity), _0x2e5bc5['drawArraysIn' + 'stanced'](_0x2e5bc5['TRIANGLE_STR' + 'IP'], 0, 4, _0x460c86.count), _0x2e5bc5['bindVertexAr' + 'ray'](null);
    }, _0x1ed546 = _0x57c2dd => {
      if (_0x19ebfd = 0, !_0x1cd809 || document.hidden) return;
      let _0xd77784 = _0x249e7f.current, _0x4fa8be = _0x25243c ? _0x114ac.KjlAy(S, _0x114ac.gCWiN(_0x57c2dd, _0x25243c) / 1000, 0.0005, 0.05): _0x114ac.pkSzF(1, 60);
      if (_0x25243c = _0x57c2dd, _0xd77784.paused) {
        _0x1122d6.reveal = 1, _0x18bdbb(), _0x25243c = 0;
        return;
      }
      let _0x4b41d2 = +!_0x113f83, _0x244e02 = _0x114ac.lWgvH(_0x4fa8be * _0xd77784.speed, _0x4b41d2);
      _0x1122d6.clock += _0x244e02, _0xd77784.rotate && (_0x1122d6.spin += _0x244e02 * 0.6), _0x1122d6.travel += _0x4fa8be * _0xd77784.driftSpeed * _0x4b41d2 * (_0x114ac.cPSTY(_0xd77784.drift, 3) ? 6: 0.9);
      let _0x27599f = _0xd77784.mouse && _0x2dd849.inside && !_0x113f83, _0x483f52 = 1 - Math.exp(-_0x4fa8be / 0.35), _0x135b9f = _0x27599f && _0x114ac.cPSTY(_0xd77784.hoverEffect, 0) ? _0xd77784.hoverFactor: 0;
      _0x1122d6.offsetX += _0x114ac.bjzhf(-_0x2dd849.nx * _0x135b9f, _0x1122d6.offsetX) * _0x483f52, _0x1122d6.offsetY += (_0x114ac.UfrVc(-_0x2dd849.ny, _0x135b9f) - _0x1122d6.offsetY) * _0x483f52, _0x2dd849.sx += _0x114ac.YoDoB(_0x2dd849.x - _0x2dd849.sx, _0x114ac.vwMpl(1, Math.exp(-_0x4fa8be / 0.06))), _0x2dd849.sy += (_0x2dd849.y - _0x2dd849.sy) * (1 - Math.exp(-_0x4fa8be / 0.06)), _0x2dd849.active += (+!!_0x27599f - _0x2dd849.active) * _0x114ac.LbfTm(1, Math.exp(-_0x4fa8be / 0.2));
      for (let _0x4df2c5 = _0x2ef786.length - 1; _0x4df2c5 >= 0; _0x4df2c5--) _0x2ef786[_0x4df2c5].age += _0x4fa8be, _0x2ef786[_0x4df2c5].age >= g && _0x2ef786.splice(_0x4df2c5, 1);
      !_0xd77784.intro || _0x113f83 ? _0x1122d6.reveal = 1: _0x1122d6.reveal < 1 && (_0x1122d6.reveal = Math.min(1, _0x1122d6.reveal + _0x4fa8be / h)), _0x114ac.tquCn(_0x18bdbb), _0x19ebfd = _0x114ac.YXDvO(requestAnimationFrame, _0x1ed546);
    }, _0xfe84e = () => {
      !_0x19ebfd && _0x1cd809 && !document.hidden && (_0x19ebfd = _0x124166.wDZeZ(requestAnimationFrame, _0x1ed546));
    }, _0x3a3c32 = () => {
      let _0x3101a1 = _0x249e7f.current, _0x7ed9c3 = Math.max(1, _0x154b00.clientWidth), _0x4d46bc = Math.max(1, _0x154b00.clientHeight), _0x187ad5 = Math.min(_0x3101a1.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x7452b0.width = _0x7ed9c3, _0x7452b0.height = _0x4d46bc, _0xbd1e47.width = Math.max(1, Math.round(_0x7ed9c3 * _0x187ad5)), _0xbd1e47.height = Math.max(1, Math.round(_0x4d46bc * _0x187ad5)), _0x7452b0.ratio = _0xbd1e47.width / _0x7ed9c3, _0x18bdbb(), _0xfe84e();
    }, _0x3bf610 = _0x50a6d8 => {
      let _0x18b911 = _0x154b00['getBoundingC' + 'lientRect'](), _0x3c753f = _0x50a6d8.clientX - _0x18b911.left, _0x472f29 = _0x50a6d8.clientY - _0x18b911.top, _0x13834b = _0x2dd849.inside;
      _0x2dd849.inside = _0x3c753f >= 0 && _0x472f29 >= 0 && _0x3c753f <= _0x18b911.width && _0x472f29 <= _0x18b911.height, _0x2dd849.x = _0x3c753f, _0x2dd849.y = _0x18b911.height - _0x472f29, _0x2dd849.nx = _0x3c753f / Math.max(1, _0x18b911.width) * 2 - 1, _0x2dd849.ny = -(_0x124166.mFwjt(_0x472f29 / Math.max(1, _0x18b911.height), 2) - 1), _0x2dd849.inside && !_0x13834b && (_0x2dd849.sx = _0x2dd849.x, _0x2dd849.sy = _0x2dd849.y);
    }, _0xcf1fd6 = _0x476755 => {
      _0x3bf610(_0x476755), _0x249e7f.current.paused || _0x114ac.WJmbh(_0xfe84e);
    }, _0x19c522 = _0x5e6925 => {
      let _0x55ec3f = _0x249e7f.current;
      _0x3bf610(_0x5e6925), _0x2dd849.inside && _0x55ec3f.clickBurst && !_0x55ec3f.paused && !_0x113f83 && (_0x2ef786.push({
        'x': _0x2dd849.x, 'y': _0x2dd849.y, 'age': 0
      }), _0x114ac.Tpiut(_0x2ef786.length, d) && _0x2ef786.shift(), _0x114ac.WJmbh(_0xfe84e));
    }, _0x35b074 = _0x3b9cdf => {
      _0x3b9cdf.pointerType !== 'mouse' && (_0x2dd849.inside = !1);
    }, _0x243a88 = () => {
      _0x2dd849.inside = !1;
    }, _0x218b71 = () => {
      _0x25243c = 0, _0xfe84e();
    }, _0x1117a0 = new ResizeObserver(_0x3a3c32);
    _0x1117a0.observe(_0x154b00);
    let _0x2e4d69 = new IntersectionObserver(_0x1471f7 => {
      _0x1cd809 = _0x1471f7.some(_0x39f5fd => _0x39f5fd['isIntersecti' + 'ng']), _0x1cd809 && (_0x25243c = 0, _0xfe84e());
    });
    _0x2e4d69.observe(_0x154b00), window['addEventList' + 'ener']('pointermove', _0xcf1fd6, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x19c522, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x35b074, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x35b074, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x243a88), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x218b71), _0x3a3c32();
    let _0x16db56 = _0x249e7f.current.dpr;
    return _0x352007.current = () => {
      let _0x1d8bf3 = _0x249e7f.current;
      if (_0x1d8bf3.dpr !== _0x16db56) {
        _0x16db56 = _0x1d8bf3.dpr, _0x3a3c32();
        return;
      }
      _0x19ebfd || _0x18bdbb(), _0xfe84e();
    }, () => {
      cancelAnimationFrame(_0x19ebfd), _0x352007.current = null, _0x1117a0.disconnect(), _0x2e4d69.disconnect(), window['removeEventL' + 'istener']('pointermove', _0xcf1fd6), window['removeEventL' + 'istener']('pointerdown', _0x19c522), window['removeEventL' + 'istener']('pointerup', _0x35b074), window['removeEventL' + 'istener']('pointercance' + 'l', _0x35b074), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x243a88), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x218b71), _0x2e5bc5['deleteProgra' + 'm'](_0x1ba055.program), _0x2e5bc5['deleteProgra' + 'm'](_0x2c185e.program), [_0xbf075, _0x3e8351, _0x695e03, _0x49021f, _0xf014a1].forEach(_0x4e3b44 => _0x2e5bc5.deleteBuffer(_0x4e3b44)), _0x2e5bc5['deleteVertex' + 'Array'](_0x14819e), _0x2e5bc5['deleteVertex' + 'Array'](_0x51b8bf), _0x2e5bc5.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x352007.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x42e154, 'className': 'particles-co' + 'ntainer' + (_0x2b33ed ? ' ' + _0x2b33ed: ''), 'style': _0x1e2bbb, 'children': (0, i.jsx)(_0x62ca68, {
      'canvasRef': _0x1b801a, 'className': 'particles-ca' + 'nvas'
    })
  });
};
export {
  E as default
};

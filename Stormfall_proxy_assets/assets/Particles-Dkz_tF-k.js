import {
  i as _0x1b1f6b, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x3346bb
}
from './shell-DFEDs_Hm.js';
var r = _0x1b1f6b(), i = t(), a = {
  'circle': 0, 'square': 1, 'ring': 2, 'sparkle': 3
}, o = {
  'parallax': 0, 'repel': 1, 'attract': 2
}, s = {
  'none': 0, 'up': 1, 'down': 2, 'forward': 3
}, c = 20000, l = 900, u = 9000, d = 4, f = 10, p = 1 / Math.tan(7.5 * Math.PI / 180), ee = 0.1, m = 100, h = 1.8, g = 1.5, _ = 520, te = 46, v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec3 aP' + 'osition;\nlay' + 'out(location' + ' = 2) in vec' + '4 aRandom;\nl' + 'ayout(locati' + 'on = 3) in v' + 'ec3 aColor;\n' + 'uniform mat3' + ' uRotation;\n' + 'uniform vec3' + ' uOffset;\nun' + 'iform float ' + 'uSpread;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uCam' + 'era;\nuniform' + ' float uAspe' + 'ct;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uRatio;\nun' + 'iform float ' + 'uSize;\nunifo' + 'rm float uRa' + 'ndomness;\nun' + 'iform float ' + 'uBlur;\nunifo' + 'rm float uFo' + 'cus;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uTwinkle' + ';\nuniform in' + 't uShape;\nun' + 'iform int uD' + 'rift;\nunifor' + 'm float uTra' + 'vel;\nuniform' + ' vec4 uPoint' + 'er;\nuniform ' + 'int uEffect;' + '\nuniform flo' + 'at uStrength' + ';\nuniform ve' + 'c4 uBursts[' + d + ('];\nuniform i' + 'nt uBurstCou' + 'nt;\nuniform ' + 'float uRevea' + 'l;\nout vec2 ' + 'vLocal;\nout ' + 'float vRadiu' + 's;\nout float' + ' vBlur;\nout ' + 'float vAlpha' + ';\nout float ' + 'vHalo;\nout f' + 'loat vSeed;\n' + 'out vec3 vCo' + 'lor;\n\nvec3 b' + 'ob(vec4 r, f' + 'loat t) {\n  ' + 'return vec3(' + '\n    sin(t *' + ' r.z + 6.28 ' + '* r.w) * mix' + '(0.1, 1.5, r' + '.x),\n    sin' + '(t * r.y + 6' + '.28 * r.x) *' + ' mix(0.1, 1.' + '5, r.w),\n   ' + ' sin(t * r.w' + ' + 6.28 * r.' + 'y) * mix(0.1' + ', 1.5, r.z)\n' + '  );\n}\n\nvoid' + ' main() {\n  ' + 'vec3 pos = a' + 'Position * u' + 'Spread;\n  po' + 's.z *= ') + f.toFixed(1) + (';\n  vec3 wob' + 'ble = bob(aR' + 'andom, uTime' + ');\n  vec3 wo' + 'rld = uRotat' + 'ion * pos + ' + 'uOffset + wo' + 'bble;\n  floa' + 't edge = 1.0' + ';\n  if (uDri' + 'ft == 1 || u' + 'Drift == 2) ' + '{\n    float ' + 'span = uSpre' + 'ad * 2.0 + 3' + '.0;\n    floa' + 't k = mod(aR' + 'andom.w * sp' + 'an + uOffset' + '.y + wobble.' + 'y + (uDrift ' + '== 1 ? uTrav' + 'el : -uTrave' + 'l), span);\n ' + '   world.y =' + ' k - span * ' + '0.5;\n    edg' + 'e = smoothst' + 'ep(0.0, span' + ' * 0.12, k) ' + '* smoothstep' + '(span, span ' + '* 0.88, k);\n' + '  } else if ' + '(uDrift == 3' + ') {\n    floa' + 't span = uSp' + 'read * ') + f.toFixed(1) + (' * 2.0 + 3.0' + ';\n    float ' + 'k = mod(aRan' + 'dom.y * span' + ' + uOffset.z' + ' + wobble.z ' + '+ uTravel, s' + 'pan);\n    wo' + 'rld.z = k - ' + 'span * 0.5;\n' + '    edge = s' + 'moothstep(0.' + '0, span * 0.' + '1, k);\n  }\n ' + ' vec3 view =' + ' world - vec' + '3(0.0, 0.0, ' + 'uCamera);\n  ' + 'float dist =' + ' length(view' + ');\n  float a' + 'head = -view' + '.z;\n  if (ah' + 'ead < ') + ee.toFixed(2) + ' || ahead > ' + m.toFixed(1) + (') {\n    gl_P' + 'osition = ve' + 'c4(2.0, 2.0,' + ' 2.0, 1.0);\n' + '    return;\n' + '  }\n  edge *' + '= smoothstep' + '(1.0, 4.0, a' + 'head);\n  vec' + '2 ndc = vec2' + '(view.x * ') + p.toFixed(6) + (' / uAspect, ' + 'view.y * ') + p.toFixed(6) + (') / ahead;\n ' + ' vec2 screen' + ' = (ndc * 0.' + '5 + 0.5) * u' + 'View;\n\n  vec' + '2 shift = ve' + 'c2(0.0);\n  f' + 'loat flash =' + ' 0.0;\n  if (' + 'uEffect != 0' + ' && uPointer' + '.z > 0.001) ' + '{\n    vec2 d' + 'elta = scree' + 'n - uPointer' + '.xy;\n    flo' + 'at reach = l' + 'ength(delta)' + ';\n    float ' + 'falloff = ex' + 'p(-dot(delta' + ', delta) / (' + 'uPointer.w *' + ' uPointer.w)' + ');\n    vec2 ' + 'away = reach' + ' > 0.001 ? d' + 'elta / reach' + ' : vec2(0.0)' + ';\n    shift ' + '+= (uEffect ' + '== 1 ? away ' + '* uPointer.w' + ' * 0.5 : -de' + 'lta * 0.6) *' + ' falloff * u' + 'Strength * u' + 'Pointer.z;\n ' + ' }\n  for (in' + 't i = 0; i <' + ' ') + d + ('; i++) {\n   ' + ' if (i >= uB' + 'urstCount) b' + 'reak;\n    ve' + 'c4 burst = u' + 'Bursts[i];\n ' + '   vec2 delt' + 'a = screen -' + ' burst.xy;\n ' + '   float rea' + 'ch = length(' + 'delta);\n    ' + 'float wave =' + ' exp(-pow((r' + 'each - burst' + '.z * ') + _.toFixed(1) + ') / ' + te.toFixed(1) + (', 2.0));\n   ' + ' vec2 away =' + ' reach > 0.0' + '01 ? delta /' + ' reach : vec' + '2(0.0);\n    ' + 'float fade =' + ' (1.0 - burs' + 't.z) * (1.0 ' + '- burst.z) *' + ' burst.w;\n  ' + '  shift += a' + 'way * wave *' + ' fade * 56.0' + ' * smoothste' + 'p(0.0, 30.0,' + ' reach);\n   ' + ' flash += wa' + 've * fade;\n ' + ' }\n  screen ' + '+= shift;\n\n ' + ' float diame' + 'ter = (uRand' + 'omness <= 0.' + '0 ? uSize : ' + 'uSize * (1.0' + ' + uRandomne' + 'ss * (aRando' + 'm.x - 0.5)) ' + '/ dist) * (1' + '.0 + min(fla' + 'sh, 1.0) * 0' + '.6);\n  float' + ' device = di' + 'ameter * uRa' + 'tio;\n  float' + ' radius = ma' + 'x(diameter, ' + '1.0 / uRatio' + ') * 0.5;\n  f' + 'loat coverag' + 'e = min(1.0,' + ' device * de' + 'vice);\n  flo' + 'at blur = uB' + 'lur * max(uF' + 'ocus - dist,' + ' 0.0) / max(' + 'dist, 1.0);\n' + '  float halo' + ' = uGlow > 0' + '.0 ? radius ' + '* 2.5 + 2.0 ' + ': 0.0;\n  flo' + 'at extent = ' + 'radius * (uS' + 'hape == 3 ? ' + '1.6 : 1.0) +' + ' blur + halo' + ' + 1.5;\n\n  f' + 'loat twinkle' + ' = 1.0 - uTw' + 'inkle * 0.6 ' + '* (0.5 + 0.5' + ' * sin(uTime' + ' * (6.0 + aR' + 'andom.y * 14' + '.0) + aRando' + 'm.w * 40.0))' + ';\n  float fa' + 'r = smoothst' + 'ep(') + m.toFixed(1) + ', ' + (m * 0.9).toFixed(1) + (', ahead);\n  ' + 'float focus ' + '= radius / (' + 'radius + blu' + 'r);\n  float ' + 'reveal = cla' + 'mp(uReveal *' + ' 1.6 - aRand' + 'om.z * 0.6, ' + '0.0, 1.0);\n\n' + '  vLocal = a' + 'Corner * ext' + 'ent;\n  vRadi' + 'us = radius;' + '\n  vBlur = b' + 'lur;\n  vHalo' + ' = halo;\n  v' + 'Seed = aRand' + 'om.y;\n  vAlp' + 'ha = min(1.0' + ', coverage *' + ' twinkle * (' + '1.0 + flash ' + '* 1.4)) * fa' + 'r * edge * m' + 'ax(focus, 0.' + '35) * reveal' + ' * reveal;\n ' + ' vColor = aC' + 'olor;\n  gl_P' + 'osition = ve' + 'c4((screen +' + ' aCorner * e' + 'xtent) / uVi' + 'ew * 2.0 - 1' + '.0, 0.0, 1.0' + ');\n}'), y = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform int ' + 'uShape;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uRati' + 'o;\nuniform f' + 'loat uTime;\n' + 'uniform floa' + 't uSoft;\nuni' + 'form float u' + 'Shimmer;\nuni' + 'form float u' + 'Opacity;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vBlur;\ni' + 'n float vAlp' + 'ha;\nin float' + ' vHalo;\nin f' + 'loat vSeed;\n' + 'in vec3 vCol' + 'or;\nout vec4' + ' outColor;\n\n' + 'float ray(ve' + 'c2 q, float ' + 'aa) {\n  floa' + 't width = 0.' + '14 * max(0.0' + ', 1.0 - q.x)' + ';\n  return (' + '1.0 - smooth' + 'step(width -' + ' aa, width +' + ' aa, q.y)) *' + ' step(q.x, 1' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'float soft =' + ' vBlur + 0.7' + ' / uRatio + ' + 'vRadius * uS' + 'oft;\n  float' + ' d = length(' + 'vLocal);\n  f' + 'loat shape;\n' + '  if (uShape' + ' == 1) {\n   ' + ' float box =' + ' max(abs(vLo' + 'cal.x), abs(' + 'vLocal.y));\n' + '    shape = ' + '1.0 - smooth' + 'step(vRadius' + ' * 0.86 - so' + 'ft, vRadius ' + '* 0.86 + sof' + 't, box);\n  }' + ' else if (uS' + 'hape == 2) {' + '\n    float e' + 'dge = max(vR' + 'adius * 0.22' + ', 0.6 / uRat' + 'io);\n    sha' + 'pe = 1.0 - s' + 'moothstep(ed' + 'ge - soft, e' + 'dge + soft, ' + 'abs(d - vRad' + 'ius * 0.8));' + '\n  } else if' + ' (uShape == ' + '3) {\n    flo' + 'at reach = v' + 'Radius * 1.6' + ';\n    vec2 q' + ' = a' + ('bs(vLocal) /' + ' max(reach, ' + '0.0001);\n   ' + ' float aa = ' + 'soft / max(r' + 'each, 0.0001' + ');\n    shape' + ' = max(max(r' + 'ay(q, aa), r' + 'ay(q.yx, aa)' + '), 1.0 - smo' + 'othstep(vRad' + 'ius * 0.32 -' + ' soft, vRadi' + 'us * 0.32 + ' + 'soft, d));\n ' + ' } else {\n  ' + '  shape = 1.' + '0 - smoothst' + 'ep(vRadius -' + ' soft, vRadi' + 'us + soft, d' + ');\n  }\n  flo' + 'at halo = vH' + 'alo > 0.0 ? ' + 'exp(-d / (vH' + 'alo * 0.35))' + ' * uGlow * 0' + '.4 : 0.0;\n  ' + 'float alpha ' + '= clamp(shap' + 'e + halo * (' + '1.0 - shape)' + ', 0.0, 1.0) ' + '* vAlpha * u' + 'Opacity * (1' + '.0 - uSoft);' + '\n  if (alpha' + ' < 0.002) di' + 'scard;\n  vec' + '2 uv = vLoca' + 'l / max(vRad' + 'ius * 2.0, 0' + '.0001) + 0.5' + ';\n  vec3 col' + 'or = clamp(v' + 'Color + uShi' + 'mmer * 0.2 *' + ' sin(uv.yxx ' + '+ uTime + vS' + 'eed * 6.28),' + ' 0.0, 1.0);\n' + '  outColor =' + ' vec4(color ' + '* alpha, alp' + 'ha);\n}'), b = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec4 aE' + 'nds;\nlayout(' + 'location = 2' + ') in vec4 aT' + 'int;\nuniform' + ' vec2 uView;' + '\nuniform flo' + 'at uRatio;\nu' + 'niform float' + ' uWidth;\nout' + ' float vAcro' + 'ss;\nout floa' + 't vHalf;\nout' + ' vec4 vTint;' + '\n\nvoid main(' + ') {\n  vec2 a' + ' = aEnds.xy;' + '\n  vec2 b = ' + 'aEnds.zw;\n  ' + 'vec2 along =' + ' b - a;\n  fl' + 'oat span = m' + 'ax(length(al' + 'ong), 0.0001' + ');\n  vec2 no' + 'rmal = vec2(' + '-along.y, al' + 'ong.x) / spa' + 'n;\n  float r' + 'each = uWidt' + 'h * 0.5 + 1.' + '0 / uRatio;\n' + '  vec2 point' + ' = mix(a, b,' + ' aCorner.x *' + ' 0.5 + 0.5) ' + '+ normal * a' + 'Corner.y * r' + 'each;\n  vAcr' + 'oss = aCorne' + 'r.y * reach;' + '\n  vHalf = u' + 'Width * 0.5;' + '\n  vTint = a' + 'Tint;\n  gl_P' + 'osition = ve' + 'c4(point / u' + 'View * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', x = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uRatio;' + '\nuniform flo' + 'at uOpacity;' + '\nin float vA' + 'cross;\nin fl' + 'oat vHalf;\ni' + 'n vec4 vTint' + ';\nout vec4 o' + 'utColor;\n\nvo' + 'id main() {\n' + '  float edge' + ' = 0.6 / uRa' + 'tio;\n  float' + ' cover = 1.0' + ' - smoothste' + 'p(vHalf - ed' + 'ge, vHalf + ' + 'edge, abs(vA' + 'cross));\n  f' + 'loat alpha =' + ' cover * vTi' + 'nt.a * uOpac' + 'ity;\n  outCo' + 'lor = vec4(v' + 'Tint.rgb * a' + 'lpha, alpha)' + ';\n}', S = (_0x1e87b8, _0xdc1d57, _0x5df58b) => Math.min(_0x5df58b, Math.max(_0xdc1d57, _0x1e87b8)), C = (_0x912657, _0x107167, _0x2526bd) => {
  let _0x57f93d = _0x912657.createShader(_0x107167);
  return _0x57f93d ? (_0x912657.shaderSource(_0x57f93d, _0x2526bd), _0x912657['compileShade' + 'r'](_0x57f93d), _0x912657['getShaderPar' + 'ameter'](_0x57f93d, _0x912657['COMPILE_STAT' + 'US']) ? _0x57f93d: (_0x912657.deleteShader(_0x57f93d), null)): null;
}, w = (_0x44a732, _0x1b2cf4, _0x46a2fd) => {
  const _0x2eae34 = {
    'PkNSP': function(_0x54adee, _0x396971) {
      return _0x54adee < _0x396971;
    }
  };
  let _0x1edb7a = C(_0x44a732, _0x44a732['VERTEX_SHADE' + 'R'], _0x1b2cf4), _0x229dce = C(_0x44a732, _0x44a732['FRAGMENT_SHA' + 'DER'], _0x46a2fd), _0x112221 = _0x44a732['createProgra' + 'm']();
  if (!_0x1edb7a || !_0x229dce || !_0x112221) return null;
  if (_0x44a732.attachShader(_0x112221, _0x1edb7a), _0x44a732.attachShader(_0x112221, _0x229dce), _0x44a732.linkProgram(_0x112221), _0x44a732.deleteShader(_0x1edb7a), _0x44a732.deleteShader(_0x229dce), !_0x44a732['getProgramPa' + 'rameter'](_0x112221, _0x44a732.LINK_STATUS)) return _0x44a732['deleteProgra' + 'm'](_0x112221), null;
  let _0x5b2798 = {}, _0x2884e8 = _0x44a732['getProgramPa' + 'rameter'](_0x112221, _0x44a732['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x18e1cd = 0; _0x2eae34.PkNSP(_0x18e1cd, _0x2884e8); _0x18e1cd++) {
    let _0x160be9 = _0x44a732['getActiveUni' + 'form'](_0x112221, _0x18e1cd);
    _0x160be9 && (_0x5b2798[_0x160be9.name.replace('[0]', '')] = _0x44a732['getUniformLo' + 'cation'](_0x112221, _0x160be9.name));
  }
  return {
    'program': _0x112221, 'uniforms': _0x5b2798
  };
}, ne = _0x21eb8e => {
  const _0x7c88bd = {
    'NJVzv': function(_0x1a1c6b, _0x1f8865) {
      return _0x1a1c6b >>> _0x1f8865;
    }, 'ntiCP': function(_0x5d0190, _0x28a9e0) {
      return _0x5d0190 | _0x28a9e0;
    }, 'KDyHw': function(_0x2feb67, _0xf0e1d7) {
      return _0x2feb67 + _0xf0e1d7;
    }, 'nXgkf': function(_0x4ac1a0, _0xd8f2a) {
      return _0x4ac1a0 >>> _0xd8f2a;
    }
  };
  let _0x3ed490 = _0x21eb8e >>> 0;
  return () => {
    _0x3ed490 = _0x3ed490 + 1831565813 >>> 0;
    let _0x141758 = _0x3ed490;
    return _0x141758 = Math.imul(_0x141758 ^ _0x7c88bd.NJVzv(_0x141758, 15), _0x7c88bd.ntiCP(_0x141758, 1)), _0x141758 ^= _0x7c88bd.KDyHw(_0x141758, Math.imul(_0x141758 ^ _0x141758 >>> 7, _0x7c88bd.ntiCP(_0x141758, 61))), _0x7c88bd.nXgkf(_0x141758 ^ _0x141758 >>> 14, 0) / 4294967296;
  };
}, T = _0x5be07e => 1 - (1 - S(_0x5be07e, 0, 1))**3, re = (_0x59ac4b, _0x4f714b) => (_0x59ac4b % _0x4f714b + _0x4f714b) % _0x4f714b, E = ({
  particleCount: _0x1079ee = 200, particleSpread: _0x3ba345 = 10, speed: _0x5151e6 = 0.1, particleColors: _0xcbf619 = ['#ffffff'], moveParticlesOnHover: _0x1d497f = !0, particleHoverFactor: _0x1959e6 = 1, alphaParticles: _0x1efd4b = !1, particleBaseSize: _0x5746e2 = 100, sizeRandomness: _0x42ab85 = 1, cameraDistance: _0x5b8093 = 20, disableRotation: _0x16ba82 = !1, pixelRatio: _0x42fab9, shape: _0x413840 = 'circle', glow: _0x18083c = 0.5, twinkle: _0x32faf9 = 0.3, depthOfField: _0xa18a38 = 0, connections: _0x2768a0 = !1, connectionDistance: _0x10ff52 = 110, hoverEffect: _0x272813 = 'parallax', hoverRadius: _0x3fcc22 = 140, clickBurst: _0x236440 = !0, drift: _0x2714e1 = 'none', driftSpeed: _0x3cb4c2 = 1, variation: _0xd4f1ba = 0, intro: _0x36e880 = !0, opacity: _0x57a3e3 = 1, lightMode: _0x31798a = !1, paused: _0x94a264 = !1, className: _0x187e9c = '', style: _0x272e28
}) => {
  const _0x1a82c3 = {
    'HPViq': function(_0x347b9f, _0x44c061) {
      return _0x347b9f / _0x44c061;
    }, 'ZLOil': function(_0x226882, _0x2dafd7) {
      return _0x226882 * _0x2dafd7;
    }, 'OfODl': function(_0x204751, _0x178484) {
      return _0x204751 * _0x178484;
    }, 'crcRn': function(_0x5a89b3, _0x5ba6b3) {
      return _0x5a89b3 * _0x5ba6b3;
    }, 'QxHAd': function(_0xab0b07, _0x12667b) {
      return _0xab0b07 + _0x12667b;
    }, 'rptOh': function(_0x5d4679, _0x5d2799) {
      return _0x5d4679 * _0x5d2799;
    }, 'AdhnT': function(_0x50618f, _0x36c826) {
      return _0x50618f * _0x36c826;
    }, 'FiBuu': function(_0x298f17, _0x236318) {
      return _0x298f17 + _0x236318;
    }, 'Xylui': function(_0x3b73b8, _0x4d96f3) {
      return _0x3b73b8 * _0x4d96f3;
    }, 'EMwsz': function(_0x20b992, _0x1f131f) {
      return _0x20b992 + _0x1f131f;
    }, 'eNCAa': function(_0x3eedbd, _0x4f515b) {
      return _0x3eedbd === _0x4f515b;
    }, 'MTrAJ': function(_0x214f84, _0x1c1a3b) {
      return _0x214f84 / _0x1c1a3b;
    }, 'IesWu': function(_0x1fea4f, _0x492071) {
      return _0x1fea4f - _0x492071;
    }, 'tChLQ': function(_0x361842, _0x519756) {
      return _0x361842 * _0x519756;
    }, 'mdfUe': function(_0x671b27, _0x5d8b00) {
      return _0x671b27 * _0x5d8b00;
    }, 'sLXcd': function(_0x233e5c, _0x2c97e2) {
      return _0x233e5c * _0x2c97e2;
    }, 'oyQJw': function(_0x517ecd, _0x575a7c) {
      return _0x517ecd < _0x575a7c;
    }, 'IwJgs': function(_0x31eda2, _0x113bbd, _0x265db6, _0x926ad5) {
      return _0x31eda2(_0x113bbd, _0x265db6, _0x926ad5);
    }, 'hDsSk': function(_0x4b7ea3, _0x560ee0) {
      return _0x4b7ea3 / _0x560ee0;
    }, 'VICfS': function(_0x2d1919, _0x450d47) {
      return _0x2d1919 * _0x450d47;
    }, 'XBVGn': function(_0x3f3f1f, _0x1b0c8e) {
      return _0x3f3f1f - _0x1b0c8e;
    }, 'xyNrM': function(_0x137a3b, _0xdc47a7) {
      return _0x137a3b === _0xdc47a7;
    }, 'vUDRv': function(_0x509005, _0x1bf01f) {
      return _0x509005 / _0x1bf01f;
    }, 'PkAic': function(_0x201f40, _0x388c7d) {
      return _0x201f40 - _0x388c7d;
    }, 'totGL': function(_0x56bd5f, _0xfd95e4) {
      return _0x56bd5f - _0xfd95e4;
    }, 'pckZV': function(_0x44aa8c, _0x54c392) {
      return _0x44aa8c - _0x54c392;
    }, 'huOuh': function(_0x41e56a, _0x307d37) {
      return _0x41e56a * _0x307d37;
    }, 'tplUV': function(_0x7f10d7, _0x5c9d75) {
      return _0x7f10d7 - _0x5c9d75;
    }, 'HHXqd': function(_0x3dfbba, _0x4cad02) {
      return _0x3dfbba < _0x4cad02;
    }, 'tuURk': function(_0x1fac7e, _0x23dc05) {
      return _0x1fac7e < _0x23dc05;
    }, 'CuBEG': function(_0x9cc23b, _0x12198e) {
      return _0x9cc23b / _0x12198e;
    }, 'maYOH': function(_0x15ea2b, _0x2b167e) {
      return _0x15ea2b > _0x2b167e;
    }, 'VNTxU': function(_0xfaac66, _0x2ed47) {
      return _0xfaac66 / _0x2ed47;
    }, 'XQmNx': function(_0x1c6ec9, _0xa00c7a) {
      return _0x1c6ec9 * _0xa00c7a;
    }, 'VJwkh': function(_0x2f9cdd, _0x41bfeb) {
      return _0x2f9cdd / _0x41bfeb;
    }, 'CdEJK': function(_0x5235d4, _0x2755e9) {
      return _0x5235d4 + _0x2755e9;
    }, 'FfpTi': function(_0x3c4e61, _0x1c3fe1) {
      return _0x3c4e61 * _0x1c3fe1;
    }, 'UMlUn': function(_0x397d61) {
      return _0x397d61();
    }, 'HavUS': function(_0x5c6dd1, _0x323985) {
      return _0x5c6dd1 > _0x323985;
    }, 'aEyhp': function(_0x49eb3a, _0x3caab5) {
      return _0x49eb3a * _0x3caab5;
    }
  };
  let _0x3be865 = (0, r.useRef)(null), _0x7c28b4 = (0, r.useRef)(null), _0x19b56f = (0, r.useRef)(null), _0x412cd7 = (Array.isArray(_0xcbf619) ? _0xcbf619: [_0xcbf619]).filter(Boolean).map(String), _0x1630bc = {
    'count': S(Math.round(_0x1079ee), 1, c), 'spread': Math.max(0.1, _0x3ba345), 'speed': _0x5151e6, 'colors': _0x412cd7.length ? _0x412cd7: ['#ffffff'], 'mouse': _0x1d497f, 'hoverFactor': Math.max(0, _0x1959e6), 'soft': _0x1efd4b, 'size': Math.max(0, _0x5746e2), 'randomness': Math.max(0, _0x42ab85), 'camera': Math.max(1, _0x5b8093), 'rotate': !_0x16ba82, 'dpr': _0x42fab9, 'shape': a[_0x413840] ?? 0, 'glow': Math.max(0, _0x18083c), 'twinkle': S(_0x32faf9, 0, 1), 'depthOfField': Math.max(0, _0xa18a38), 'connections': _0x2768a0, 'connectionDistance': Math.max(10, _0x10ff52), 'hoverEffect': o[_0x272813] ?? 0, 'hoverRadius': Math.max(20, _0x3fcc22), 'clickBurst': _0x236440, 'drift': s[_0x2714e1] ?? 0, 'driftSpeed': _0x3cb4c2, 'variation': Math.max(0, Math.round(_0xd4f1ba)), 'intro': _0x36e880, 'opacity': S(_0x57a3e3, 0, 1), 'lightMode': _0x31798a, 'paused': _0x94a264
  }, _0x266cf1 = (0, r.useRef)(_0x1630bc);
  return _0x266cf1.current = _0x1630bc, (0, r.useEffect)(() => {
    const _0x5b7045 = {
      'EHcFP': function(_0x2f7965, _0x40c5a7) {
        return _0x2f7965 / _0x40c5a7;
      }, 'ahLsn': function(_0x382318, _0x4faeb7) {
        return _0x382318 - _0x4faeb7;
      }, 'YZqNr': function(_0x4053d1, _0xf5c2eb) {
        return _0x4053d1 * _0xf5c2eb;
      }, 'HWICv': function(_0x4eff6b) {
        return _0x4eff6b();
      }, 'dRMbj': function(_0x12395a, _0x1be564) {
        return _0x12395a + _0x1be564;
      }, 'OpjTw': function(_0x16b183, _0x27fc8b) {
        return _0x16b183 * _0x27fc8b;
      }, 'PQERd': function(_0x375508, _0x17aabc) {
        return _0x1a82c3.HavUS(_0x375508, _0x17aabc);
      }, 'jxINu': function(_0x376773, _0x1efbc5) {
        return _0x376773 * _0x1efbc5;
      }, 'RtxTb': function(_0x599f20, _0x4a1b52) {
        return _0x599f20 * _0x4a1b52;
      }, 'YYAuL': function(_0x13a483, _0x24a17b) {
        return _0x13a483 * _0x24a17b;
      }, 'pAXDA': function(_0x289cc9, _0x322004) {
        return _0x289cc9 * _0x322004;
      }, 'FFOwz': function(_0x2da330, _0x207f85) {
        return _0x2da330 * _0x207f85;
      }, 'ltykM': function(_0x3eec27, _0x86f2e9) {
        return _0x3eec27 * _0x86f2e9;
      }, 'nBFMW': function(_0x2107f2, _0x4320f5) {
        return _0x2107f2 >= _0x4320f5;
      }, 'XhuiC': function(_0x2edd57, _0x49cfff) {
        return _0x1a82c3.aEyhp(_0x2edd57, _0x49cfff);
      }, 'tcmhC': function(_0x724afe, _0x466214) {
        return _0x724afe * _0x466214;
      }, 'qEkxz': function(_0x34423c, _0x4153fe) {
        return _0x34423c / _0x4153fe;
      }, 'mzpZI': function(_0x2a1aa3, _0x4cedf8) {
        return _0x1a82c3.xyNrM(_0x2a1aa3, _0x4cedf8);
      }, 'VEWPx': function(_0x4caec6, _0x36ab71) {
        return _0x1a82c3.tplUV(_0x4caec6, _0x36ab71);
      }, 'awlay': function(_0x4e4d36, _0x4b0b38) {
        return _0x4e4d36 - _0x4b0b38;
      }, 'laPWA': function(_0x18db34, _0x22609d) {
        return _0x18db34 / _0x22609d;
      }, 'PgBqB': function(_0x952780, _0x252a94) {
        return _0x952780 >= _0x252a94;
      }
    };
    let _0x4a6013 = _0x3be865.current, _0x4bda01 = _0x7c28b4.current, _0x55b439 = _0x4bda01?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x4a6013 || !_0x4bda01 || !_0x55b439) return;
    let _0x2962f2 = w(_0x55b439, v, y), _0xaa9187 = w(_0x55b439, b, x);
    if (!_0x2962f2 || !_0xaa9187) return;
    let _0x2548e7 = _0x55b439.createBuffer();
    _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x2548e7), _0x55b439.bufferData(_0x55b439.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), _0x55b439.STATIC_DRAW);
    let _0x3cf080 = _0x55b439.createBuffer(), _0x278a59 = _0x55b439.createBuffer(), _0x5c6e56 = _0x55b439.createBuffer(), _0x55862d = _0x55b439['createVertex' + 'Array']();
    _0x55b439['bindVertexAr' + 'ray'](_0x55862d), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x2548e7), _0x55b439['enableVertex' + 'AttribArray'](0), _0x55b439['vertexAttrib' + 'Pointer'](0, 2, _0x55b439.FLOAT, !1, 0, 0);
    let _0x36771f = (_0x1034f1, _0x10de5b, _0x3cc891) => {
      _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x1034f1), _0x55b439['enableVertex' + 'AttribArray'](_0x10de5b), _0x55b439['vertexAttrib' + 'Pointer'](_0x10de5b, _0x3cc891, _0x55b439.FLOAT, !1, 0, 0), _0x55b439['vertexAttrib' + 'Divisor'](_0x10de5b, 1);
    };
    _0x36771f(_0x3cf080, 1, 3), _0x36771f(_0x278a59, 2, 4), _0x1a82c3.IwJgs(_0x36771f, _0x5c6e56, 3, 3);
    let _0x56f9aa = _0x55b439.createBuffer(), _0x179bd8 = new Float32Array(u * 8), _0x3efe53 = _0x55b439['createVertex' + 'Array']();
    _0x55b439['bindVertexAr' + 'ray'](_0x3efe53), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x2548e7), _0x55b439['enableVertex' + 'AttribArray'](0), _0x55b439['vertexAttrib' + 'Pointer'](0, 2, _0x55b439.FLOAT, !1, 0, 0), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x56f9aa), _0x55b439.bufferData(_0x55b439.ARRAY_BUFFER, _0x179bd8.byteLength, _0x55b439.DYNAMIC_DRAW), _0x55b439['enableVertex' + 'AttribArray'](1), _0x55b439['vertexAttrib' + 'Pointer'](1, 4, _0x55b439.FLOAT, !1, 32, 0), _0x55b439['vertexAttrib' + 'Divisor'](1, 1), _0x55b439['enableVertex' + 'AttribArray'](2), _0x55b439['vertexAttrib' + 'Pointer'](2, 4, _0x55b439.FLOAT, !1, 32, 16), _0x55b439['vertexAttrib' + 'Divisor'](2, 1), _0x55b439['bindVertexAr' + 'ray'](null);
    let _0x2709b6 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x3f25fe = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0xbe248 = new Map(), _0x591b05 = _0x5b2b07 => {
      if (_0xbe248.has(_0x5b2b07)) return _0xbe248.get(_0x5b2b07);
      let _0x21a72c = [1, 1, 1];
      if (_0x2709b6) {
        _0x2709b6.clearRect(0, 0, 1, 1), _0x2709b6.fillStyle = '#ffffff', _0x2709b6.fillStyle = _0x5b2b07, _0x2709b6.fillRect(0, 0, 1, 1);
        let[_0x174a7f, _0x416e2d, _0x558e6f] = _0x2709b6.getImageData(0, 0, 1, 1).data;
        _0x21a72c = [_0x174a7f / 255, _0x416e2d / 255, _0x1a82c3.HPViq(_0x558e6f, 255)];
      }
      return _0xbe248.set(_0x5b2b07, _0x21a72c), _0x21a72c;
    }, _0x273b23 = _0x530b88 => {
      let _0x1b2b55 = _0x530b88.map(_0x33d115 => _0x33d115**2.2), _0xee56eb = 0.2126 * _0x1b2b55[0] + 0.7152 * _0x1b2b55[1] + 0.0722 * _0x1b2b55[2], _0x9db99b = Math.min(1, _0x5b7045.EHcFP(0.06, Math.max(_0xee56eb, 0.0001)));
      return _0x1b2b55.map(_0x450c24 => (_0x450c24 * _0x9db99b)**(1 / 2.2));
    }, _0x2f6d54 = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x12ff0b = {
      'x': 0, 'y': 0, 'sx': 0, 'sy': 0, 'nx': 0, 'ny': 0, 'inside': !1, 'active': 0
    }, _0x272512 = {
      'clock': 0, 'spin': 0, 'travel': 0, 'offsetX': 0, 'offsetY': 0, 'reveal': _0x266cf1.current.intro && !_0x3f25fe ? 0: 1
    }, _0x59d20f = [], _0x153480 = new Float32Array(16), _0x1e289f = {
      'key': '', 'count': 0, 'positions': new Float32Array(), 'randoms': new Float32Array(), 'colors': new Float32Array()
    }, _0xd24013 = {
      'x': new Float32Array(), 'y': new Float32Array(), 'ahead': new Float32Array(), 'alpha': new Float32Array()
    }, _0x26f03d = 0, _0x4348f5 = 0, _0x5b2e42 = !0, _0x3c2847 = _0x54b133 => {
      let _0x265377 = _0x54b133.count + '|' + _0x54b133.variation + '|' + _0x54b133.colors.join(',') + '|' + +!!_0x54b133.lightMode;
      if (_0x265377 === _0x1e289f.key) return;
      _0x1e289f.key = _0x265377;
      let _0x109cf9 = ne(_0x54b133.variation * 7919 + 1), _0x1d7935 = _0x54b133.count, _0x1682ab = new Float32Array(_0x1d7935 * 3), _0x1ef815 = new Float32Array(_0x1d7935 * 4), _0x487974 = new Float32Array(_0x1d7935 * 3), _0x5340a3 = _0x54b133.colors.map(_0x102ea5 => _0x54b133.lightMode ? _0x273b23(_0x591b05(_0x102ea5)): _0x591b05(_0x102ea5));
      for (let _0x3df657 = 0; _0x3df657 < _0x1d7935; _0x3df657++) {
        let _0x1420f7, _0x52b9c6, _0x23d01f, _0x406a0c;
        do _0x1420f7 = _0x5b7045.ahLsn(_0x109cf9() * 2, 1), _0x52b9c6 = _0x5b7045.ahLsn(_0x5b7045.YZqNr(_0x109cf9(), 2), 1), _0x23d01f = _0x5b7045.HWICv(_0x109cf9) * 2 - 1, _0x406a0c = _0x5b7045.dRMbj(_0x1420f7 * _0x1420f7 + _0x5b7045.OpjTw(_0x52b9c6, _0x52b9c6), _0x5b7045.YZqNr(_0x23d01f, _0x23d01f));
        while (_0x5b7045.PQERd(_0x406a0c, 1) || _0x406a0c === 0);
        let _0x1508d3 = Math.cbrt(_0x109cf9());
        _0x1682ab.set([_0x1420f7 * _0x1508d3, _0x5b7045.YZqNr(_0x52b9c6, _0x1508d3), _0x5b7045.YZqNr(_0x23d01f, _0x1508d3)], _0x3df657 * 3), _0x1ef815.set([_0x109cf9(), _0x5b7045.HWICv(_0x109cf9), _0x109cf9(), _0x109cf9()], _0x5b7045.OpjTw(_0x3df657, 4)), _0x487974.set(_0x5340a3[Math.floor(_0x109cf9() * _0x5340a3.length)], _0x3df657 * 3);
      }
      _0x1e289f.count = _0x1d7935, _0x1e289f.positions = _0x1682ab, _0x1e289f.randoms = _0x1ef815, _0x1e289f.colors = _0x487974;
      let _0x55c884 = Math.min(_0x1d7935, l);
      _0xd24013.x = new Float32Array(_0x55c884), _0xd24013.y = new Float32Array(_0x55c884), _0xd24013.ahead = new Float32Array(_0x55c884), _0xd24013.alpha = new Float32Array(_0x55c884), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x3cf080), _0x55b439.bufferData(_0x55b439.ARRAY_BUFFER, _0x1682ab, _0x55b439.STATIC_DRAW), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x278a59), _0x55b439.bufferData(_0x55b439.ARRAY_BUFFER, _0x1ef815, _0x55b439.STATIC_DRAW), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x5c6e56), _0x55b439.bufferData(_0x55b439.ARRAY_BUFFER, _0x487974, _0x55b439.STATIC_DRAW);
    }, _0x122930 = _0x4d0d51 => {
      let _0x26cea0 = _0x5b7045.jxINu(_0x272512.clock, 1000), _0x3be92d = _0x4d0d51.rotate ? _0x5b7045.YZqNr(Math.sin(_0x26cea0 * 0.0002), 0.1): 0, _0x519ee0 = _0x4d0d51.rotate ? _0x5b7045.RtxTb(Math.cos(_0x26cea0 * 0.0005), 0.15): 0, _0x5337c2 = _0x4d0d51.rotate ? _0x272512.spin: 0, [_0x116288, _0x22e4b9, _0x36c39d, _0x9a29be, _0x4374f1, _0x2c51c4] = [Math.sin(_0x3be92d), Math.cos(_0x3be92d), Math.sin(_0x519ee0), Math.cos(_0x519ee0), Math.sin(_0x5337c2), Math.cos(_0x5337c2)];
      return[_0x5b7045.OpjTw(_0x9a29be, _0x2c51c4) + _0x5b7045.YYAuL(_0x36c39d, _0x116288) * _0x4374f1, _0x5b7045.pAXDA(_0x22e4b9, _0x4374f1), -_0x36c39d * _0x2c51c4 + _0x9a29be * _0x116288 * _0x4374f1, -_0x9a29be * _0x4374f1 + _0x36c39d * _0x116288 * _0x2c51c4, _0x22e4b9 * _0x2c51c4, _0x36c39d * _0x4374f1 + _0x9a29be * _0x116288 * _0x2c51c4, _0x5b7045.FFOwz(_0x36c39d, _0x22e4b9), -_0x116288, _0x5b7045.ltykM(_0x9a29be, _0x22e4b9)];
    }, _0x4effd5 = () => [_0x272512.offsetX, _0x272512.offsetY, -(1 - T(_0x272512.reveal)) * 70], _0x1ade14 = (_0x23d8a4, _0x31cfda) => {
      let _0x50e83b = Math.min(_0x1e289f.count, l), [_0x52c95e, _0x134c86, _0x33ccc7] = _0x4effd5(), _0x47f55b = _0x2f6d54.width / _0x2f6d54.height, _0x1cdb64 = _0x272512.clock, _0x5d5341 = _0x23d8a4.hoverRadius, _0xfb999a = _0x23d8a4.hoverEffect === 0 ? 0: _0x12ff0b.active, _0x4e3177 = _0x23d8a4.spread * 2 + 3, _0x58b660 = _0x1a82c3.ZLOil(_0x23d8a4.spread * f, 2) + 3;
      for (let _0x22d427 = 0; _0x22d427 < _0x50e83b; _0x22d427++) {
        let _0x300395 = _0x1e289f.positions[_0x22d427 * 3] * _0x23d8a4.spread, _0x49f3ab = _0x1e289f.positions[_0x22d427 * 3 + 1] * _0x23d8a4.spread, _0x17b797 = _0x1a82c3.ZLOil(_0x1e289f.positions[_0x22d427 * 3 + 2] * _0x23d8a4.spread, f), _0x11f077 = _0x1e289f.randoms[_0x1a82c3.OfODl(_0x22d427, 4)], _0x474247 = _0x1e289f.randoms[_0x1a82c3.crcRn(_0x22d427, 4) + 1], _0xed07e9 = _0x1e289f.randoms[_0x22d427 * 4 + 2], _0x55735a = _0x1e289f.randoms[_0x1a82c3.QxHAd(_0x22d427 * 4, 3)], _0x176460 = Math.sin(_0x1cdb64 * _0xed07e9 + 6.28 * _0x55735a) * _0x1a82c3.QxHAd(0.1, 1.4 * _0x11f077), _0x59898d = _0x1a82c3.OfODl(Math.sin(_0x1cdb64 * _0x474247 + _0x1a82c3.rptOh(6.28, _0x11f077)), 0.1 + 1.4 * _0x55735a), _0x36744d = Math.sin(_0x1a82c3.AdhnT(_0x1cdb64, _0x55735a) + 6.28 * _0x474247) * (0.1 + 1.4 * _0xed07e9), _0x112919 = _0x31cfda[0] * _0x300395 + _0x31cfda[3] * _0x49f3ab + _0x31cfda[6] * _0x17b797 + _0x52c95e + _0x176460, _0x2dfe11 = _0x1a82c3.QxHAd(_0x1a82c3.FiBuu(_0x31cfda[1] * _0x300395, _0x1a82c3.Xylui(_0x31cfda[4], _0x49f3ab)) + _0x31cfda[7] * _0x17b797, _0x134c86) + _0x59898d, _0x42559c = _0x1a82c3.EMwsz(_0x31cfda[2] * _0x300395, _0x31cfda[5] * _0x49f3ab) + _0x31cfda[8] * _0x17b797 + _0x33ccc7 + _0x36744d, _0x5b6eaf = 1;
        if (_0x1a82c3.eNCAa(_0x23d8a4.drift, 1) || _0x23d8a4.drift === 2) {
          let _0x25e449 = re(_0x55735a * _0x4e3177 + _0x134c86 + _0x59898d + (_0x23d8a4.drift === 1 ? _0x272512.travel: -_0x272512.travel), _0x4e3177);
          _0x2dfe11 = _0x25e449 - _0x1a82c3.MTrAJ(_0x4e3177, 2);
          let _0x13e181 = S(_0x25e449 / (_0x4e3177 * 0.12), 0, 1), _0x2727e1 = S(_0x1a82c3.IesWu(_0x4e3177, _0x25e449) / _0x1a82c3.tChLQ(_0x4e3177, 0.12), 0, 1);
          _0x5b6eaf = _0x1a82c3.tChLQ(_0x1a82c3.tChLQ(_0x13e181, _0x13e181) * (3 - 2 * _0x13e181) * _0x2727e1, _0x2727e1) * (3 - 2 * _0x2727e1);
        } else {
          if (_0x23d8a4.drift === 3) {
            let _0x53e38d = re(_0x474247 * _0x58b660 + _0x33ccc7 + _0x36744d + _0x272512.travel, _0x58b660);
            _0x42559c = _0x53e38d - _0x58b660 / 2;
            let _0x4c0588 = S(_0x53e38d / _0x1a82c3.mdfUe(_0x58b660, 0.1), 0, 1);
            _0x5b6eaf = _0x1a82c3.sLXcd(_0x4c0588 * _0x4c0588, 3 - 2 * _0x4c0588);
          }
        }
        let _0x11c67d = _0x23d8a4.camera - _0x42559c;
        if (_0x1a82c3.oyQJw(_0x11c67d, ee) || _0x11c67d > m) {
          _0xd24013.alpha[_0x22d427] = 0;
          continue;
        }
        let _0x595dbb = _0x1a82c3.IwJgs(S, _0x1a82c3.hDsSk(_0x11c67d - 1, 3), 0, 1);
        _0x5b6eaf *= _0x595dbb * _0x595dbb * (3 - 2 * _0x595dbb);
        let _0xc1481 = _0x1a82c3.ZLOil(_0x112919, p) / _0x47f55b / _0x11c67d * 0.5 * _0x2f6d54.width + _0x2f6d54.width / 2, _0x502b51 = _0x1a82c3.VICfS(_0x2dfe11, p) / _0x11c67d * 0.5 * _0x2f6d54.height + _0x2f6d54.height / 2, _0xcc906e = 0, _0x34a1fa = 0;
        if (_0xfb999a > 0.001) {
          let _0x2d6fa7 = _0xc1481 - _0x12ff0b.sx, _0x2a1765 = _0x1a82c3.XBVGn(_0x502b51, _0x12ff0b.sy), _0x38b22d = Math.hypot(_0x2d6fa7, _0x2a1765), _0x4a91f4 = Math.exp(_0x1a82c3.HPViq(-(_0x2d6fa7 * _0x2d6fa7 + _0x2a1765 * _0x2a1765), _0x5d5341 * _0x5d5341)) * _0x23d8a4.hoverFactor * _0xfb999a;
          _0x1a82c3.xyNrM(_0x23d8a4.hoverEffect, 1) && _0x38b22d > 0.001 ? (_0xcc906e += _0x2d6fa7 / _0x38b22d * _0x5d5341 * 0.5 * _0x4a91f4, _0x34a1fa += _0x2a1765 / _0x38b22d * _0x5d5341 * 0.5 * _0x4a91f4): _0x23d8a4.hoverEffect === 2 && (_0xcc906e -= _0x1a82c3.OfODl(_0x2d6fa7, 0.6) * _0x4a91f4, _0x34a1fa -= _0x2a1765 * 0.6 * _0x4a91f4);
        }
        for (let _0x160798 of _0x59d20f) {
          let _0x505d7d = _0x1a82c3.hDsSk(_0x160798.age, g), _0x2bf608 = _0xc1481 - _0x160798.x, _0x2577b2 = _0x502b51 - _0x160798.y, _0x23a0d8 = Math.hypot(_0x2bf608, _0x2577b2);
          if (_0x23a0d8 < 0.001) continue;
          let _0x1db888 = Math.exp(-(_0x1a82c3.vUDRv(_0x23a0d8 - _0x505d7d * _, te)**2)), _0x4822cd = _0x1a82c3.IwJgs(S, _0x23a0d8 / 30, 0, 1), _0x5909e0 = _0x1db888 * _0x1a82c3.PkAic(1, _0x505d7d) * _0x1a82c3.totGL(1, _0x505d7d) * 56 * _0x4822cd * _0x4822cd * (3 - 2 * _0x4822cd);
          _0xcc906e += _0x2bf608 / _0x23a0d8 * _0x5909e0, _0x34a1fa += _0x2577b2 / _0x23a0d8 * _0x5909e0;
        }
        _0xc1481 += _0xcc906e, _0x502b51 += _0x34a1fa;
        let _0x509599 = _0x1a82c3.IwJgs(S, (m - _0x11c67d) / _0x1a82c3.pckZV(m, _0x1a82c3.huOuh(m, 0.9)), 0, 1), _0xd24692 = S(_0x272512.reveal * 1.6 - _0xed07e9 * 0.6, 0, 1);
        _0xd24013.x[_0x22d427] = _0xc1481, _0xd24013.y[_0x22d427] = _0x502b51, _0xd24013.ahead[_0x22d427] = _0x11c67d, _0xd24013.alpha[_0x22d427] = _0x509599 * _0x509599 * _0x1a82c3.tplUV(3, 2 * _0x509599) * _0x5b6eaf * _0xd24692 * _0xd24692;
      }
      return _0x50e83b;
    }, _0xae7fa1 = (_0x512c8e, _0x476d32) => {
      let _0x1a8478 = _0x1ade14(_0x512c8e, _0x476d32), _0x4ca30d = _0x512c8e['connectionDi' + 'stance'], _0x4262e8 = Math.max(1, Math.ceil(_0x2f6d54.width / _0x4ca30d) + 2), _0x5813bf = new Map();
      for (let _0x5474c5 = 0; _0x1a82c3.HHXqd(_0x5474c5, _0x1a8478); _0x5474c5++) {
        if (_0x1a82c3.tuURk(_0xd24013.alpha[_0x5474c5], 0.02)) continue;
        let _0x2ad234 = _0x1a82c3.Xylui(Math.floor(_0xd24013.y[_0x5474c5] / _0x4ca30d) + 1, _0x4262e8) + Math.floor(_0x1a82c3.CuBEG(_0xd24013.x[_0x5474c5], _0x4ca30d)) + 1, _0x344250 = _0x5813bf.get(_0x2ad234);
        _0x344250 ? _0x344250.push(_0x5474c5): _0x5813bf.set(_0x2ad234, [_0x5474c5]);
      }
      let _0x3ceaa1 = 0, _0x14bc43 = _0x4ca30d * _0x4ca30d;
      for (let[_0x37ea57, _0x46ec8c]of _0x5813bf) for (let _0x2e79ad of[0, 1, _0x4262e8 - 1, _0x4262e8, _0x4262e8 + 1]) {
        let _0x4cd28b = _0x2e79ad === 0 ? _0x46ec8c: _0x5813bf.get(_0x37ea57 + _0x2e79ad);
        if (_0x4cd28b) for (let _0x483efc = 0; _0x483efc < _0x46ec8c.length; _0x483efc++) {
          let _0x3c3f83 = _0x46ec8c[_0x483efc];
          for (let _0x4624b8 = _0x2e79ad === 0 ? _0x483efc + 1: 0; _0x4624b8 < _0x4cd28b.length; _0x4624b8++) {
            let _0x5d4000 = _0x4cd28b[_0x4624b8], _0x13b0db = _0x1a82c3.pckZV(_0xd24013.x[_0x3c3f83], _0xd24013.x[_0x5d4000]), _0x4b1d5f = _0xd24013.y[_0x3c3f83] - _0xd24013.y[_0x5d4000], _0x5dd3b7 = _0x13b0db * _0x13b0db + _0x4b1d5f * _0x4b1d5f;
            if (_0x1a82c3.maYOH(_0x5dd3b7, _0x14bc43)) continue;
            let _0x3708a7 = _0x1a82c3.IwJgs(S, 1 - Math.abs(_0xd24013.ahead[_0x3c3f83] - _0xd24013.ahead[_0x5d4000]) / 18, 0, 1);
            if (_0x3708a7 <= 0) continue;
            if (_0x3ceaa1 >= u) return _0x3ceaa1;
            let _0x22fa28 = 1 - _0x1a82c3.VNTxU(Math.sqrt(_0x5dd3b7), _0x4ca30d), _0x22e563 = _0x1a82c3.XQmNx(_0x3ceaa1, 8);
            _0x179bd8[_0x22e563] = _0xd24013.x[_0x3c3f83], _0x179bd8[_0x22e563 + 1] = _0xd24013.y[_0x3c3f83], _0x179bd8[_0x22e563 + 2] = _0xd24013.x[_0x5d4000], _0x179bd8[_0x22e563 + 3] = _0xd24013.y[_0x5d4000], _0x179bd8[_0x22e563 + 4] = (_0x1e289f.colors[_0x3c3f83 * 3] + _0x1e289f.colors[_0x5d4000 * 3]) / 2, _0x179bd8[_0x22e563 + 5] = _0x1a82c3.VJwkh(_0x1e289f.colors[_0x3c3f83 * 3 + 1] + _0x1e289f.colors[_0x5d4000 * 3 + 1], 2), _0x179bd8[_0x1a82c3.CdEJK(_0x22e563, 6)] = _0x1a82c3.HPViq(_0x1e289f.colors[_0x1a82c3.FfpTi(_0x3c3f83, 3) + 2] + _0x1e289f.colors[_0x5d4000 * 3 + 2], 2), _0x179bd8[_0x22e563 + 7] = _0x22fa28 * _0x22fa28 * _0x3708a7 * 0.7 * Math.min(_0xd24013.alpha[_0x3c3f83], _0xd24013.alpha[_0x5d4000]), _0x3ceaa1++;
          }
        }
      }
      return _0x3ceaa1;
    }, _0x656522 = () => {
      let _0x1fb616 = _0x266cf1.current;
      _0x3c2847(_0x1fb616);
      let _0x632106 = _0x122930(_0x1fb616), [_0xc88307, _0x49fb78, _0xa80484] = _0x4effd5();
      if (_0x55b439.viewport(0, 0, _0x4bda01.width, _0x4bda01.height), _0x55b439.clearColor(0, 0, 0, 0), _0x55b439.clear(_0x55b439['COLOR_BUFFER' + '_BIT']), _0x55b439.enable(_0x55b439.BLEND), _0x55b439.blendFunc(_0x55b439.ONE, _0x55b439['ONE_MINUS_SR' + 'C_ALPHA']), _0x1fb616.connections) {
        let _0x2c2f9a = _0xae7fa1(_0x1fb616, _0x632106);
        _0x2c2f9a && (_0x55b439.useProgram(_0xaa9187.program), _0x55b439['bindVertexAr' + 'ray'](_0x3efe53), _0x55b439.bindBuffer(_0x55b439.ARRAY_BUFFER, _0x56f9aa), _0x55b439['bufferSubDat' + 'a'](_0x55b439.ARRAY_BUFFER, 0, _0x179bd8.subarray(0, _0x2c2f9a * 8)), _0x55b439.uniform2f(_0xaa9187.uniforms.uView, _0x2f6d54.width, _0x2f6d54.height), _0x55b439.uniform1f(_0xaa9187.uniforms.uRatio, _0x2f6d54.ratio), _0x55b439.uniform1f(_0xaa9187.uniforms.uWidth, 1), _0x55b439.uniform1f(_0xaa9187.uniforms.uOpacity, _0x1fb616.opacity), _0x55b439['drawArraysIn' + 'stanced'](_0x55b439['TRIANGLE_STR' + 'IP'], 0, 4, _0x2c2f9a));
      }
      let _0x5c31e4 = _0x2962f2.uniforms, _0x3f4ac4 = 0;
      for (let _0x2942a8 = _0x59d20f.length - 1; _0x5b7045.nBFMW(_0x2942a8, 0) && _0x3f4ac4 < d; _0x2942a8--) _0x153480.set([_0x59d20f[_0x2942a8].x, _0x59d20f[_0x2942a8].y, _0x59d20f[_0x2942a8].age / g, 1], _0x3f4ac4 * 4), _0x3f4ac4++;
      _0x55b439.useProgram(_0x2962f2.program), _0x55b439['bindVertexAr' + 'ray'](_0x55862d), _0x55b439['uniformMatri' + 'x3fv'](_0x5c31e4.uRotation, !1, _0x632106), _0x55b439.uniform3f(_0x5c31e4.uOffset, _0xc88307, _0x49fb78, _0xa80484), _0x55b439.uniform1f(_0x5c31e4.uSpread, _0x1fb616.spread), _0x55b439.uniform1f(_0x5c31e4.uTime, _0x272512.clock), _0x55b439.uniform1f(_0x5c31e4.uCamera, _0x1fb616.camera), _0x55b439.uniform1f(_0x5c31e4.uAspect, _0x2f6d54.width / _0x2f6d54.height), _0x55b439.uniform2f(_0x5c31e4.uView, _0x2f6d54.width, _0x2f6d54.height), _0x55b439.uniform1f(_0x5c31e4.uRatio, _0x2f6d54.ratio), _0x55b439.uniform1f(_0x5c31e4.uSize, _0x1fb616.size), _0x55b439.uniform1f(_0x5c31e4.uRandomness, _0x1fb616.randomness), _0x55b439.uniform1f(_0x5c31e4.uBlur, _0x1fb616.depthOfField * 14), _0x55b439.uniform1f(_0x5c31e4.uFocus, _0x1fb616.camera + 14), _0x55b439.uniform1f(_0x5c31e4.uGlow, _0x1fb616.lightMode ? _0x1fb616.glow * 0.3: _0x1fb616.glow), _0x55b439.uniform1f(_0x5c31e4.uTwinkle, _0x1fb616.twinkle), _0x55b439.uniform1i(_0x5c31e4.uShape, _0x1fb616.shape), _0x55b439.uniform1i(_0x5c31e4.uDrift, _0x1fb616.drift), _0x55b439.uniform1f(_0x5c31e4.uTravel, _0x272512.travel), _0x55b439.uniform4f(_0x5c31e4.uPointer, _0x12ff0b.sx, _0x12ff0b.sy, _0x12ff0b.active, _0x1fb616.hoverRadius), _0x55b439.uniform1i(_0x5c31e4.uEffect, _0x1fb616.hoverEffect), _0x55b439.uniform1f(_0x5c31e4.uStrength, _0x1fb616.hoverFactor), _0x55b439.uniform4fv(_0x5c31e4.uBursts, _0x153480), _0x55b439.uniform1i(_0x5c31e4.uBurstCount, _0x3f4ac4), _0x55b439.uniform1f(_0x5c31e4.uReveal, _0x272512.reveal), _0x55b439.uniform1f(_0x5c31e4.uSoft, _0x1fb616.soft ? 0.2: 0), _0x55b439.uniform1f(_0x5c31e4.uShimmer, +!_0x1fb616.lightMode), _0x55b439.uniform1f(_0x5c31e4.uOpacity, _0x1fb616.opacity), _0x55b439['drawArraysIn' + 'stanced'](_0x55b439['TRIANGLE_STR' + 'IP'], 0, 4, _0x1e289f.count), _0x55b439['bindVertexAr' + 'ray'](null);
    }, _0x22b31d = _0x3e14d0 => {
      if (_0x26f03d = 0, !_0x5b2e42 || document.hidden) return;
      let _0xcd2e43 = _0x266cf1.current, _0x1b80ff = _0x4348f5 ? S(_0x5b7045.EHcFP(_0x3e14d0 - _0x4348f5, 1000), 0.0005, 0.05): _0x5b7045.EHcFP(1, 60);
      if (_0x4348f5 = _0x3e14d0, _0xcd2e43.paused) {
        _0x272512.reveal = 1, _0x656522(), _0x4348f5 = 0;
        return;
      }
      let _0x193d0b = +!_0x3f25fe, _0x35ccc6 = _0x5b7045.XhuiC(_0x1b80ff, _0xcd2e43.speed) * _0x193d0b;
      _0x272512.clock += _0x35ccc6, _0xcd2e43.rotate && (_0x272512.spin += _0x35ccc6 * 0.6), _0x272512.travel += _0x5b7045.tcmhC(_0x1b80ff, _0xcd2e43.driftSpeed) * _0x193d0b * (_0xcd2e43.drift === 3 ? 6: 0.9);
      let _0x1b9053 = _0xcd2e43.mouse && _0x12ff0b.inside && !_0x3f25fe, _0x448015 = 1 - Math.exp(_0x5b7045.qEkxz(-_0x1b80ff, 0.35)), _0x4438b3 = _0x1b9053 && _0x5b7045.mzpZI(_0xcd2e43.hoverEffect, 0) ? _0xcd2e43.hoverFactor: 0;
      _0x272512.offsetX += (_0x5b7045.XhuiC(-_0x12ff0b.nx, _0x4438b3) - _0x272512.offsetX) * _0x448015, _0x272512.offsetY += _0x5b7045.tcmhC(-_0x12ff0b.ny * _0x4438b3 - _0x272512.offsetY, _0x448015), _0x12ff0b.sx += _0x5b7045.ahLsn(_0x12ff0b.x, _0x12ff0b.sx) * _0x5b7045.VEWPx(1, Math.exp(-_0x1b80ff / 0.06)), _0x12ff0b.sy += (_0x12ff0b.y - _0x12ff0b.sy) * (1 - Math.exp(-_0x1b80ff / 0.06)), _0x12ff0b.active += _0x5b7045.tcmhC(+!!_0x1b9053 - _0x12ff0b.active, _0x5b7045.awlay(1, Math.exp(_0x5b7045.laPWA(-_0x1b80ff, 0.2))));
      for (let _0x8d807f = _0x59d20f.length - 1; _0x8d807f >= 0; _0x8d807f--) _0x59d20f[_0x8d807f].age += _0x1b80ff, _0x5b7045.PgBqB(_0x59d20f[_0x8d807f].age, g) && _0x59d20f.splice(_0x8d807f, 1);
      !_0xcd2e43.intro || _0x3f25fe ? _0x272512.reveal = 1: _0x272512.reveal < 1 && (_0x272512.reveal = Math.min(1, _0x272512.reveal + _0x1b80ff / h)), _0x656522(), _0x26f03d = requestAnimationFrame(_0x22b31d);
    }, _0x66fbea = () => {
      !_0x26f03d && _0x5b2e42 && !document.hidden && (_0x26f03d = requestAnimationFrame(_0x22b31d));
    }, _0x55d859 = () => {
      let _0x4080b9 = _0x266cf1.current, _0x1a2a71 = Math.max(1, _0x4a6013.clientWidth), _0x36da0d = Math.max(1, _0x4a6013.clientHeight), _0x44c1bf = Math.min(_0x4080b9.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x2f6d54.width = _0x1a2a71, _0x2f6d54.height = _0x36da0d, _0x4bda01.width = Math.max(1, Math.round(_0x1a2a71 * _0x44c1bf)), _0x4bda01.height = Math.max(1, Math.round(_0x36da0d * _0x44c1bf)), _0x2f6d54.ratio = _0x4bda01.width / _0x1a2a71, _0x656522(), _0x66fbea();
    }, _0x1e95b4 = _0x43213e => {
      let _0x447f51 = _0x4a6013['getBoundingC' + 'lientRect'](), _0x186d76 = _0x43213e.clientX - _0x447f51.left, _0x5811d3 = _0x43213e.clientY - _0x447f51.top, _0x3fcde8 = _0x12ff0b.inside;
      _0x12ff0b.inside = _0x186d76 >= 0 && _0x5811d3 >= 0 && _0x186d76 <= _0x447f51.width && _0x5811d3 <= _0x447f51.height, _0x12ff0b.x = _0x186d76, _0x12ff0b.y = _0x447f51.height - _0x5811d3, _0x12ff0b.nx = _0x186d76 / Math.max(1, _0x447f51.width) * 2 - 1, _0x12ff0b.ny = -(_0x5811d3 / Math.max(1, _0x447f51.height) * 2 - 1), _0x12ff0b.inside && !_0x3fcde8 && (_0x12ff0b.sx = _0x12ff0b.x, _0x12ff0b.sy = _0x12ff0b.y);
    }, _0x55380f = _0x1ec8a4 => {
      _0x1e95b4(_0x1ec8a4), _0x266cf1.current.paused || _0x66fbea();
    }, _0x35384e = _0x3cccbb => {
      let _0x39e4dd = _0x266cf1.current;
      _0x1e95b4(_0x3cccbb), _0x12ff0b.inside && _0x39e4dd.clickBurst && !_0x39e4dd.paused && !_0x3f25fe && (_0x59d20f.push({
        'x': _0x12ff0b.x, 'y': _0x12ff0b.y, 'age': 0
      }), _0x59d20f.length > d && _0x59d20f.shift(), _0x66fbea());
    }, _0x4f44cd = _0x1f409e => {
      _0x1f409e.pointerType !== 'mouse' && (_0x12ff0b.inside = !1);
    }, _0x524895 = () => {
      _0x12ff0b.inside = !1;
    }, _0x271223 = () => {
      _0x4348f5 = 0, _0x66fbea();
    }, _0x3afdf6 = new ResizeObserver(_0x55d859);
    _0x3afdf6.observe(_0x4a6013);
    let _0x417058 = new IntersectionObserver(_0x404fac => {
      _0x5b2e42 = _0x404fac.some(_0x4c87e0 => _0x4c87e0['isIntersecti' + 'ng']), _0x5b2e42 && (_0x4348f5 = 0, _0x1a82c3.UMlUn(_0x66fbea));
    });
    _0x417058.observe(_0x4a6013), window['addEventList' + 'ener']('pointermove', _0x55380f, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x35384e, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x4f44cd, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x4f44cd, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x524895), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x271223), _0x55d859();
    let _0x18381d = _0x266cf1.current.dpr;
    return _0x19b56f.current = () => {
      let _0x2c7b9c = _0x266cf1.current;
      if (_0x2c7b9c.dpr !== _0x18381d) {
        _0x18381d = _0x2c7b9c.dpr, _0x55d859();
        return;
      }
      _0x26f03d || _0x1a82c3.UMlUn(_0x656522), _0x66fbea();
    }, () => {
      cancelAnimationFrame(_0x26f03d), _0x19b56f.current = null, _0x3afdf6.disconnect(), _0x417058.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x55380f), window['removeEventL' + 'istener']('pointerdown', _0x35384e), window['removeEventL' + 'istener']('pointerup', _0x4f44cd), window['removeEventL' + 'istener']('pointercance' + 'l', _0x4f44cd), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x524895), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x271223), _0x55b439['deleteProgra' + 'm'](_0x2962f2.program), _0x55b439['deleteProgra' + 'm'](_0xaa9187.program), [_0x2548e7, _0x3cf080, _0x278a59, _0x5c6e56, _0x56f9aa].forEach(_0x23efca => _0x55b439.deleteBuffer(_0x23efca)), _0x55b439['deleteVertex' + 'Array'](_0x55862d), _0x55b439['deleteVertex' + 'Array'](_0x3efe53), _0x55b439.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x19b56f.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x3be865, 'className': 'particles-co' + 'ntainer' + (_0x187e9c ? ' ' + _0x187e9c: ''), 'style': _0x272e28, 'children': (0, i.jsx)(_0x3346bb, {
      'canvasRef': _0x7c28b4, 'className': 'particles-ca' + 'nvas'
    })
  });
};
export {
  E as default
};

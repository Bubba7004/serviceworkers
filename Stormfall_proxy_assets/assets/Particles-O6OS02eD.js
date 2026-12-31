import {
  i as _0x45ad75, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x25ea37
}
from './shell-1OUqMGnN.js';
var r = _0x45ad75(), i = t(), a = {
  'circle': 0, 'square': 1, 'ring': 2, 'sparkle': 3
}, o = {
  'parallax': 0, 'repel': 1, 'attract': 2
}, s = {
  'none': 0, 'up': 1, 'down': 2, 'forward': 3
}, c = 20000, l = 900, u = 9000, d = 4, f = 10, p = 1 / Math.tan(7.5 * Math.PI / 180), ee = 0.1, m = 100, h = 1.8, g = 1.5, _ = 520, te = 46, v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec3 aP' + 'osition;\nlay' + 'out(location' + ' = 2) in vec' + '4 aRandom;\nl' + 'ayout(locati' + 'on = 3) in v' + 'ec3 aColor;\n' + 'uniform mat3' + ' uRotation;\n' + 'uniform vec3' + ' uOffset;\nun' + 'iform float ' + 'uSpread;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uCam' + 'era;\nuniform' + ' float uAspe' + 'ct;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uRatio;\nun' + 'iform float ' + 'uSize;\nunifo' + 'rm float uRa' + 'ndomness;\nun' + 'iform float ' + 'uBlur;\nunifo' + 'rm float uFo' + 'cus;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uTwinkle' + ';\nuniform in' + 't uShape;\nun' + 'iform int uD' + 'rift;\nunifor' + 'm float uTra' + 'vel;\nuniform' + ' vec4 uPoint' + 'er;\nuniform ' + 'int uEffect;' + '\nuniform flo' + 'at uStrength' + ';\nuniform ve' + 'c4 uBursts[' + d + ('];\nuniform i' + 'nt uBurstCou' + 'nt;\nuniform ' + 'float uRevea' + 'l;\nout vec2 ' + 'vLocal;\nout ' + 'float vRadiu' + 's;\nout float' + ' vBlur;\nout ' + 'float vAlpha' + ';\nout float ' + 'vHalo;\nout f' + 'loat vSeed;\n' + 'out vec3 vCo' + 'lor;\n\nvec3 b' + 'ob(vec4 r, f' + 'loat t) {\n  ' + 'return vec3(' + '\n    sin(t *' + ' r.z + 6.28 ' + '* r.w) * mix' + '(0.1, 1.5, r' + '.x),\n    sin' + '(t * r.y + 6' + '.28 * r.x) *' + ' mix(0.1, 1.' + '5, r.w),\n   ' + ' sin(t * r.w' + ' + 6.28 * r.' + 'y) * mix(0.1' + ', 1.5, r.z)\n' + '  );\n}\n\nvoid' + ' main() {\n  ' + 'vec3 pos = a' + 'Position * u' + 'Spread;\n  po' + 's.z *= ') + f.toFixed(1) + (';\n  vec3 wob' + 'ble = bob(aR' + 'andom, uTime' + ');\n  vec3 wo' + 'rld = uRotat' + 'ion * pos + ' + 'uOffset + wo' + 'bble;\n  floa' + 't edge = 1.0' + ';\n  if (uDri' + 'ft == 1 || u' + 'Drift == 2) ' + '{\n    float ' + 'span = uSpre' + 'ad * 2.0 + 3' + '.0;\n    floa' + 't k = mod(aR' + 'andom.w * sp' + 'an + uOffset' + '.y + wobble.' + 'y + (uDrift ' + '== 1 ? uTrav' + 'el : -uTrave' + 'l), span);\n ' + '   world.y =' + ' k - span * ' + '0.5;\n    edg' + 'e = smoothst' + 'ep(0.0, span' + ' * 0.12, k) ' + '* smoothstep' + '(span, span ' + '* 0.88, k);\n' + '  } else if ' + '(uDrift == 3' + ') {\n    floa' + 't span = uSp' + 'read * ') + f.toFixed(1) + (' * 2.0 + 3.0' + ';\n    float ' + 'k = mod(aRan' + 'dom.y * span' + ' + uOffset.z' + ' + wobble.z ' + '+ uTravel, s' + 'pan);\n    wo' + 'rld.z = k - ' + 'span * 0.5;\n' + '    edge = s' + 'moothstep(0.' + '0, span * 0.' + '1, k);\n  }\n ' + ' vec3 view =' + ' world - vec' + '3(0.0, 0.0, ' + 'uCamera);\n  ' + 'float dist =' + ' length(view' + ');\n  float a' + 'head = -view' + '.z;\n  if (ah' + 'ead < ') + ee.toFixed(2) + ' || ahead > ' + m.toFixed(1) + (') {\n    gl_P' + 'osition = ve' + 'c4(2.0, 2.0,' + ' 2.0, 1.0);\n' + '    return;\n' + '  }\n  edge *' + '= smoothstep' + '(1.0, 4.0, a' + 'head);\n  vec' + '2 ndc = vec2' + '(view.x * ') + p.toFixed(6) + (' / uAspect, ' + 'view.y * ') + p.toFixed(6) + (') / ahead;\n ' + ' vec2 screen' + ' = (ndc * 0.' + '5 + 0.5) * u' + 'View;\n\n  vec' + '2 shift = ve' + 'c2(0.0);\n  f' + 'loat flash =' + ' 0.0;\n  if (' + 'uEffect != 0' + ' && uPointer' + '.z > 0.001) ' + '{\n    vec2 d' + 'elta = scree' + 'n - uPointer' + '.xy;\n    flo' + 'at reach = l' + 'ength(delta)' + ';\n    float ' + 'falloff = ex' + 'p(-dot(delta' + ', delta) / (' + 'uPointer.w *' + ' uPointer.w)' + ');\n    vec2 ' + 'away = reach' + ' > 0.001 ? d' + 'elta / reach' + ' : vec2(0.0)' + ';\n    shift ' + '+= (uEffect ' + '== 1 ? away ' + '* uPointer.w' + ' * 0.5 : -de' + 'lta * 0.6) *' + ' falloff * u' + 'Strength * u' + 'Pointer.z;\n ' + ' }\n  for (in' + 't i = 0; i <' + ' ') + d + ('; i++) {\n   ' + ' if (i >= uB' + 'urstCount) b' + 'reak;\n    ve' + 'c4 burst = u' + 'Bursts[i];\n ' + '   vec2 delt' + 'a = screen -' + ' burst.xy;\n ' + '   float rea' + 'ch = length(' + 'delta);\n    ' + 'float wave =' + ' exp(-pow((r' + 'each - burst' + '.z * ') + _.toFixed(1) + ') / ' + te.toFixed(1) + (', 2.0));\n   ' + ' vec2 away =' + ' reach > 0.0' + '01 ? delta /' + ' reach : vec' + '2(0.0);\n    ' + 'float fade =' + ' (1.0 - burs' + 't.z) * (1.0 ' + '- burst.z) *' + ' burst.w;\n  ' + '  shift += a' + 'way * wave *' + ' fade * 56.0' + ' * smoothste' + 'p(0.0, 30.0,' + ' reach);\n   ' + ' flash += wa' + 've * fade;\n ' + ' }\n  screen ' + '+= shift;\n\n ' + ' float diame' + 'ter = (uRand' + 'omness <= 0.' + '0 ? uSize : ' + 'uSize * (1.0' + ' + uRandomne' + 'ss * (aRando' + 'm.x - 0.5)) ' + '/ dist) * (1' + '.0 + min(fla' + 'sh, 1.0) * 0' + '.6);\n  float' + ' device = di' + 'ameter * uRa' + 'tio;\n  float' + ' radius = ma' + 'x(diameter, ' + '1.0 / uRatio' + ') * 0.5;\n  f' + 'loat coverag' + 'e = min(1.0,' + ' device * de' + 'vice);\n  flo' + 'at blur = uB' + 'lur * max(uF' + 'ocus - dist,' + ' 0.0) / max(' + 'dist, 1.0);\n' + '  float halo' + ' = uGlow > 0' + '.0 ? radius ' + '* 2.5 + 2.0 ' + ': 0.0;\n  flo' + 'at extent = ' + 'radius * (uS' + 'hape == 3 ? ' + '1.6 : 1.0) +' + ' blur + halo' + ' + 1.5;\n\n  f' + 'loat twinkle' + ' = 1.0 - uTw' + 'inkle * 0.6 ' + '* (0.5 + 0.5' + ' * sin(uTime' + ' * (6.0 + aR' + 'andom.y * 14' + '.0) + aRando' + 'm.w * 40.0))' + ';\n  float fa' + 'r = smoothst' + 'ep(') + m.toFixed(1) + ', ' + (m * 0.9).toFixed(1) + (', ahead);\n  ' + 'float focus ' + '= radius / (' + 'radius + blu' + 'r);\n  float ' + 'reveal = cla' + 'mp(uReveal *' + ' 1.6 - aRand' + 'om.z * 0.6, ' + '0.0, 1.0);\n\n' + '  vLocal = a' + 'Corner * ext' + 'ent;\n  vRadi' + 'us = radius;' + '\n  vBlur = b' + 'lur;\n  vHalo' + ' = halo;\n  v' + 'Seed = aRand' + 'om.y;\n  vAlp' + 'ha = min(1.0' + ', coverage *' + ' twinkle * (' + '1.0 + flash ' + '* 1.4)) * fa' + 'r * edge * m' + 'ax(focus, 0.' + '35) * reveal' + ' * reveal;\n ' + ' vColor = aC' + 'olor;\n  gl_P' + 'osition = ve' + 'c4((screen +' + ' aCorner * e' + 'xtent) / uVi' + 'ew * 2.0 - 1' + '.0, 0.0, 1.0' + ');\n}'), y = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform int ' + 'uShape;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uRati' + 'o;\nuniform f' + 'loat uTime;\n' + 'uniform floa' + 't uSoft;\nuni' + 'form float u' + 'Shimmer;\nuni' + 'form float u' + 'Opacity;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vBlur;\ni' + 'n float vAlp' + 'ha;\nin float' + ' vHalo;\nin f' + 'loat vSeed;\n' + 'in vec3 vCol' + 'or;\nout vec4' + ' outColor;\n\n' + 'float ray(ve' + 'c2 q, float ' + 'aa) {\n  floa' + 't width = 0.' + '14 * max(0.0' + ', 1.0 - q.x)' + ';\n  return (' + '1.0 - smooth' + 'step(width -' + ' aa, width +' + ' aa, q.y)) *' + ' step(q.x, 1' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'float soft =' + ' vBlur + 0.7' + ' / uRatio + ' + 'vRadius * uS' + 'oft;\n  float' + ' d = length(' + 'vLocal);\n  f' + 'loat shape;\n' + '  if (uShape' + ' == 1) {\n   ' + ' float box =' + ' max(abs(vLo' + 'cal.x), abs(' + 'vLocal.y));\n' + '    shape = ' + '1.0 - smooth' + 'step(vRadius' + ' * 0.86 - so' + 'ft, vRadius ' + '* 0.86 + sof' + 't, box);\n  }' + ' else if (uS' + 'hape == 2) {' + '\n    float e' + 'dge = max(vR' + 'adius * 0.22' + ', 0.6 / uRat' + 'io);\n    sha' + 'pe = 1.0 - s' + 'moothstep(ed' + 'ge - soft, e' + 'dge + soft, ' + 'abs(d - vRad' + 'ius * 0.8));' + '\n  } else if' + ' (uShape == ' + '3) {\n    flo' + 'at reach = v' + 'Radius * 1.6' + ';\n    vec2 q' + ' = a' + ('bs(vLocal) /' + ' max(reach, ' + '0.0001);\n   ' + ' float aa = ' + 'soft / max(r' + 'each, 0.0001' + ');\n    shape' + ' = max(max(r' + 'ay(q, aa), r' + 'ay(q.yx, aa)' + '), 1.0 - smo' + 'othstep(vRad' + 'ius * 0.32 -' + ' soft, vRadi' + 'us * 0.32 + ' + 'soft, d));\n ' + ' } else {\n  ' + '  shape = 1.' + '0 - smoothst' + 'ep(vRadius -' + ' soft, vRadi' + 'us + soft, d' + ');\n  }\n  flo' + 'at halo = vH' + 'alo > 0.0 ? ' + 'exp(-d / (vH' + 'alo * 0.35))' + ' * uGlow * 0' + '.4 : 0.0;\n  ' + 'float alpha ' + '= clamp(shap' + 'e + halo * (' + '1.0 - shape)' + ', 0.0, 1.0) ' + '* vAlpha * u' + 'Opacity * (1' + '.0 - uSoft);' + '\n  if (alpha' + ' < 0.002) di' + 'scard;\n  vec' + '2 uv = vLoca' + 'l / max(vRad' + 'ius * 2.0, 0' + '.0001) + 0.5' + ';\n  vec3 col' + 'or = clamp(v' + 'Color + uShi' + 'mmer * 0.2 *' + ' sin(uv.yxx ' + '+ uTime + vS' + 'eed * 6.28),' + ' 0.0, 1.0);\n' + '  outColor =' + ' vec4(color ' + '* alpha, alp' + 'ha);\n}'), b = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nlayout(lo' + 'cation = 0) ' + 'in vec2 aCor' + 'ner;\nlayout(' + 'location = 1' + ') in vec4 aE' + 'nds;\nlayout(' + 'location = 2' + ') in vec4 aT' + 'int;\nuniform' + ' vec2 uView;' + '\nuniform flo' + 'at uRatio;\nu' + 'niform float' + ' uWidth;\nout' + ' float vAcro' + 'ss;\nout floa' + 't vHalf;\nout' + ' vec4 vTint;' + '\n\nvoid main(' + ') {\n  vec2 a' + ' = aEnds.xy;' + '\n  vec2 b = ' + 'aEnds.zw;\n  ' + 'vec2 along =' + ' b - a;\n  fl' + 'oat span = m' + 'ax(length(al' + 'ong), 0.0001' + ');\n  vec2 no' + 'rmal = vec2(' + '-along.y, al' + 'ong.x) / spa' + 'n;\n  float r' + 'each = uWidt' + 'h * 0.5 + 1.' + '0 / uRatio;\n' + '  vec2 point' + ' = mix(a, b,' + ' aCorner.x *' + ' 0.5 + 0.5) ' + '+ normal * a' + 'Corner.y * r' + 'each;\n  vAcr' + 'oss = aCorne' + 'r.y * reach;' + '\n  vHalf = u' + 'Width * 0.5;' + '\n  vTint = a' + 'Tint;\n  gl_P' + 'osition = ve' + 'c4(point / u' + 'View * 2.0 -' + ' 1.0, 0.0, 1' + '.0);\n}', x = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform f' + 'loat uRatio;' + '\nuniform flo' + 'at uOpacity;' + '\nin float vA' + 'cross;\nin fl' + 'oat vHalf;\ni' + 'n vec4 vTint' + ';\nout vec4 o' + 'utColor;\n\nvo' + 'id main() {\n' + '  float edge' + ' = 0.6 / uRa' + 'tio;\n  float' + ' cover = 1.0' + ' - smoothste' + 'p(vHalf - ed' + 'ge, vHalf + ' + 'edge, abs(vA' + 'cross));\n  f' + 'loat alpha =' + ' cover * vTi' + 'nt.a * uOpac' + 'ity;\n  outCo' + 'lor = vec4(v' + 'Tint.rgb * a' + 'lpha, alpha)' + ';\n}', S = (_0x38e4b2, _0x5af2eb, _0x18dd7b) => Math.min(_0x18dd7b, Math.max(_0x5af2eb, _0x38e4b2)), C = (_0x53cebc, _0x26284f, _0x56c142) => {
  let _0x2fcb80 = _0x53cebc.createShader(_0x26284f);
  return _0x2fcb80 ? (_0x53cebc.shaderSource(_0x2fcb80, _0x56c142), _0x53cebc['compileShade' + 'r'](_0x2fcb80), _0x53cebc['getShaderPar' + 'ameter'](_0x2fcb80, _0x53cebc['COMPILE_STAT' + 'US']) ? _0x2fcb80: (_0x53cebc.deleteShader(_0x2fcb80), null)): null;
}, w = (_0x1bf936, _0x547d6e, _0x3e38e0) => {
  const _0x27e4f6 = {
    'Jkbre': function(_0x4c4058, _0x26d93e) {
      return _0x4c4058 || _0x26d93e;
    }
  };
  let _0xff370e = C(_0x1bf936, _0x1bf936['VERTEX_SHADE' + 'R'], _0x547d6e), _0x3b4acd = C(_0x1bf936, _0x1bf936['FRAGMENT_SHA' + 'DER'], _0x3e38e0), _0x879b07 = _0x1bf936['createProgra' + 'm']();
  if (_0x27e4f6.Jkbre(!_0xff370e, !_0x3b4acd) || !_0x879b07) return null;
  if (_0x1bf936.attachShader(_0x879b07, _0xff370e), _0x1bf936.attachShader(_0x879b07, _0x3b4acd), _0x1bf936.linkProgram(_0x879b07), _0x1bf936.deleteShader(_0xff370e), _0x1bf936.deleteShader(_0x3b4acd), !_0x1bf936['getProgramPa' + 'rameter'](_0x879b07, _0x1bf936.LINK_STATUS)) return _0x1bf936['deleteProgra' + 'm'](_0x879b07), null;
  let _0x5bf2df = {}, _0x4a39fa = _0x1bf936['getProgramPa' + 'rameter'](_0x879b07, _0x1bf936['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x1eded3 = 0; _0x1eded3 < _0x4a39fa; _0x1eded3++) {
    let _0x3e16b3 = _0x1bf936['getActiveUni' + 'form'](_0x879b07, _0x1eded3);
    _0x3e16b3 && (_0x5bf2df[_0x3e16b3.name.replace('[0]', '')] = _0x1bf936['getUniformLo' + 'cation'](_0x879b07, _0x3e16b3.name));
  }
  return {
    'program': _0x879b07, 'uniforms': _0x5bf2df
  };
}, ne = _0x178f64 => {
  const _0x3ecbaa = {
    'vfrdP': function(_0x572b5f, _0x8947e2) {
      return _0x572b5f >>> _0x8947e2;
    }, 'oAmcD': function(_0x168b38, _0x581276) {
      return _0x168b38 + _0x581276;
    }, 'dlNOT': function(_0x35f17e, _0x3cf43e) {
      return _0x35f17e / _0x3cf43e;
    }
  };
  let _0x52aede = _0x3ecbaa.vfrdP(_0x178f64, 0);
  return () => {
    _0x52aede = _0x3ecbaa.vfrdP(_0x3ecbaa.oAmcD(_0x52aede, 1831565813), 0);
    let _0x3a933f = _0x52aede;
    return _0x3a933f = Math.imul(_0x3a933f ^ _0x3a933f >>> 15, _0x3a933f | 1), _0x3a933f ^= _0x3a933f + Math.imul(_0x3a933f ^ _0x3a933f >>> 7, _0x3a933f | 61), _0x3ecbaa.dlNOT((_0x3a933f ^ _0x3a933f >>> 14) >>> 0, 4294967296);
  };
}, T = _0x20dcd0 => 1 - (1 - S(_0x20dcd0, 0, 1))**3, re = (_0x17483e, _0x33dcd6) => (_0x17483e % _0x33dcd6 + _0x33dcd6) % _0x33dcd6, E = ({
  particleCount: _0x5c5346 = 200, particleSpread: _0x4ccc8f = 10, speed: _0x496d22 = 0.1, particleColors: _0x2c15c4 = ['#ffffff'], moveParticlesOnHover: _0x104f63 = !0, particleHoverFactor: _0x53274a = 1, alphaParticles: _0x2dcd97 = !1, particleBaseSize: _0x492183 = 100, sizeRandomness: _0x482fad = 1, cameraDistance: _0x450a97 = 20, disableRotation: _0x5ad55d = !1, pixelRatio: _0x3d96db, shape: _0x30c32d = 'circle', glow: _0x387ba0 = 0.5, twinkle: _0x3282f9 = 0.3, depthOfField: _0x59910b = 0, connections: _0x4b4e68 = !1, connectionDistance: _0x341d9e = 110, hoverEffect: _0xeadc29 = 'parallax', hoverRadius: _0x269531 = 140, clickBurst: _0x29bb3d = !0, drift: _0x41e93a = 'none', driftSpeed: _0x464f98 = 1, variation: _0x20b65f = 0, intro: _0x526d92 = !0, opacity: _0x401bd0 = 1, lightMode: _0x326929 = !1, paused: _0x1ba30f = !1, className: _0xc53304 = '', style: _0x401e17
}) => {
  const _0x3030d4 = {
    'tSDPk': function(_0x50d0b7, _0x3d10bd) {
      return _0x50d0b7 + _0x3d10bd;
    }, 'ghIQh': function(_0x281180, _0x338e77) {
      return _0x281180 * _0x338e77;
    }, 'VHtaf': function(_0x2053fb, _0x1d346c) {
      return _0x2053fb + _0x1d346c;
    }, 'WwcTT': function(_0x563ff2, _0x4c595a) {
      return _0x563ff2 * _0x4c595a;
    }, 'qdema': function(_0x73ce0f, _0x5f5f5a) {
      return _0x73ce0f + _0x5f5f5a;
    }, 'cpRMt': function(_0x296ef2, _0xc5aea3) {
      return _0x296ef2 * _0xc5aea3;
    }, 'DBTRy': function(_0x9b41df, _0x2bf02f) {
      return _0x9b41df * _0x2bf02f;
    }, 'EbONu': function(_0x4ce7f2) {
      return _0x4ce7f2();
    }, 'ceBjW': function(_0x15a184, _0x2da692) {
      return _0x15a184 / _0x2da692;
    }, 'aynff': function(_0x577c6b, _0x5e6702) {
      return _0x577c6b + _0x5e6702;
    }, 'JuNOP': function(_0x535003, _0x2ea186) {
      return _0x535003 * _0x2ea186;
    }, 'MeUyr': function(_0x2d3a28, _0x5b04e1) {
      return _0x2d3a28 + _0x5b04e1;
    }, 'zwvXb': function(_0x46e54f, _0x3e9561) {
      return _0x46e54f * _0x3e9561;
    }, 'zIbhn': function(_0x1c0ea3, _0x5f4d95) {
      return _0x1c0ea3 === _0x5f4d95;
    }, 'AQiNA': function(_0x38a1fc, _0x4b8fc4, _0x3b478f) {
      return _0x38a1fc(_0x4b8fc4, _0x3b478f);
    }, 'sJTKd': function(_0xc66b28, _0x5ceed8) {
      return _0xc66b28 / _0x5ceed8;
    }, 'yUXmY': function(_0x4aa1d8, _0x4cc88f, _0x1a6fd2) {
      return _0x4aa1d8(_0x4cc88f, _0x1a6fd2);
    }, 'ieQSU': function(_0x19fb3f, _0x456997) {
      return _0x19fb3f - _0x456997;
    }, 'eXlOQ': function(_0x1426c3, _0x403277) {
      return _0x1426c3 * _0x403277;
    }, 'APJUB': function(_0x4cf48e, _0x1d89c0) {
      return _0x4cf48e - _0x1d89c0;
    }, 'YeQNI': function(_0x25bf23, _0x2c0acb) {
      return _0x25bf23 * _0x2c0acb;
    }, 'IcRHZ': function(_0x3bdb36, _0x415a0a) {
      return _0x3bdb36 === _0x415a0a;
    }, 'szRzu': function(_0x3023a8, _0x1143f5) {
      return _0x3023a8 * _0x1143f5;
    }, 'VFhfF': function(_0x2054d5, _0x231b15) {
      return _0x2054d5 * _0x231b15;
    }, 'lCNsV': function(_0xd9da07, _0x1c2cf1, _0x461db5, _0x16248a) {
      return _0xd9da07(_0x1c2cf1, _0x461db5, _0x16248a);
    }, 'NyTXG': function(_0xdedd41, _0x1ca36a, _0x3af434, _0x492771) {
      return _0xdedd41(_0x1ca36a, _0x3af434, _0x492771);
    }, 'zOvId': function(_0x4757ac, _0xb3a685) {
      return _0x4757ac * _0xb3a685;
    }, 'jzzFW': function(_0x31ad91, _0x1b0748) {
      return _0x31ad91 * _0x1b0748;
    }, 'YEWek': function(_0x36d93c, _0xd642a8) {
      return _0x36d93c * _0xd642a8;
    }, 'LKfiJ': function(_0x522e12, _0x165bf2) {
      return _0x522e12 + _0x165bf2;
    }, 'sClYm': function(_0x5eb9d6, _0x20f1df) {
      return _0x5eb9d6 < _0x20f1df;
    }, 'SdbUj': function(_0x2fee8a, _0x5c7f06) {
      return _0x2fee8a + _0x5c7f06;
    }, 'WOGMI': function(_0x8597d2, _0x384312) {
      return _0x8597d2 + _0x384312;
    }, 'PIAzm': function(_0x234c42, _0x2916f4) {
      return _0x234c42 / _0x2916f4;
    }, 'RgUsV': function(_0x32c88e, _0x5c0019) {
      return _0x32c88e + _0x5c0019;
    }, 'ZjuzK': function(_0x6a84af, _0x170f9a) {
      return _0x6a84af + _0x170f9a;
    }, 'DtccV': function(_0x1cba29, _0x13efad) {
      return _0x1cba29 + _0x13efad;
    }, 'MtuuX': function(_0x3ec181, _0x51f3af) {
      return _0x3ec181 * _0x51f3af;
    }, 'qRGIG': function(_0xa73013, _0x5731ba) {
      return _0xa73013 * _0x5731ba;
    }, 'nJCQB': function(_0x51d486, _0x508202) {
      return _0x51d486 === _0x508202;
    }, 'WdPnq': function(_0xf40757, _0x3c6953) {
      return _0xf40757 - _0x3c6953;
    }, 'chzjH': function(_0x328f4a, _0x27eb8a) {
      return _0x328f4a >= _0x27eb8a;
    }, 'Nscak': function(_0xd60680, _0x152a6c) {
      return _0xd60680 / _0x152a6c;
    }, 'ctdkA': function(_0x1ccecc, _0x4ce21e) {
      return _0x1ccecc(_0x4ce21e);
    }, 'zJWtQ': function(_0x204a7f, _0x265706) {
      return _0x204a7f > _0x265706;
    }, 'YlRYQ': function(_0x4c904f, _0x5d480c) {
      return _0x4c904f || _0x5d480c;
    }, 'rcjTJ': function(_0x350310, _0xb9ce12, _0x553500, _0x4d4769) {
      return _0x350310(_0xb9ce12, _0x553500, _0x4d4769);
    }, 'QLfCl': function(_0x8263cb, _0x535415, _0x446c02, _0x15a604) {
      return _0x8263cb(_0x535415, _0x446c02, _0x15a604);
    }
  };
  let _0x8d8b9 = (0, r.useRef)(null), _0x451686 = (0, r.useRef)(null), _0x52437f = (0, r.useRef)(null), _0x37e9ce = (Array.isArray(_0x2c15c4) ? _0x2c15c4: [_0x2c15c4]).filter(Boolean).map(String), _0x5e683b = {
    'count': S(Math.round(_0x5c5346), 1, c), 'spread': Math.max(0.1, _0x4ccc8f), 'speed': _0x496d22, 'colors': _0x37e9ce.length ? _0x37e9ce: ['#ffffff'], 'mouse': _0x104f63, 'hoverFactor': Math.max(0, _0x53274a), 'soft': _0x2dcd97, 'size': Math.max(0, _0x492183), 'randomness': Math.max(0, _0x482fad), 'camera': Math.max(1, _0x450a97), 'rotate': !_0x5ad55d, 'dpr': _0x3d96db, 'shape': a[_0x30c32d] ?? 0, 'glow': Math.max(0, _0x387ba0), 'twinkle': _0x3030d4.lCNsV(S, _0x3282f9, 0, 1), 'depthOfField': Math.max(0, _0x59910b), 'connections': _0x4b4e68, 'connectionDistance': Math.max(10, _0x341d9e), 'hoverEffect': o[_0xeadc29] ?? 0, 'hoverRadius': Math.max(20, _0x269531), 'clickBurst': _0x29bb3d, 'drift': s[_0x41e93a] ?? 0, 'driftSpeed': _0x464f98, 'variation': Math.max(0, Math.round(_0x20b65f)), 'intro': _0x526d92, 'opacity': S(_0x401bd0, 0, 1), 'lightMode': _0x326929, 'paused': _0x1ba30f
  }, _0x1eb626 = (0, r.useRef)(_0x5e683b);
  return _0x1eb626.current = _0x5e683b, (0, r.useEffect)(() => {
    const _0x489aad = {
      'eFdLo': function(_0x10bd7f, _0x3822d9) {
        return _0x10bd7f * _0x3822d9;
      }, 'zwYYp': function(_0x396863, _0x571012) {
        return _0x396863 - _0x571012;
      }, 'amMlu': function(_0xfd7674, _0xdead29) {
        return _0xfd7674 + _0xdead29;
      }, 'RiKMR': function(_0x5599cc, _0x17e0b0) {
        return _0x5599cc === _0x17e0b0;
      }, 'wFMfk': function(_0x108993, _0x4f9bb4) {
        return _0x108993 - _0x4f9bb4;
      }, 'UhygQ': function(_0xbdb87d) {
        return _0xbdb87d();
      }
    };
    let _0x286ed1 = _0x8d8b9.current, _0xfe189 = _0x451686.current, _0x543195 = _0xfe189?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0x3030d4.YlRYQ(!_0x286ed1, !_0xfe189) || !_0x543195) return;
    let _0x5e7852 = w(_0x543195, v, y), _0x338a9 = _0x3030d4.rcjTJ(w, _0x543195, b, x);
    if (!_0x5e7852 || !_0x338a9) return;
    let _0x47a0e0 = _0x543195.createBuffer();
    _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x47a0e0), _0x543195.bufferData(_0x543195.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), _0x543195.STATIC_DRAW);
    let _0x4a0c83 = _0x543195.createBuffer(), _0x522d43 = _0x543195.createBuffer(), _0x5226bc = _0x543195.createBuffer(), _0xed95d6 = _0x543195['createVertex' + 'Array']();
    _0x543195['bindVertexAr' + 'ray'](_0xed95d6), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x47a0e0), _0x543195['enableVertex' + 'AttribArray'](0), _0x543195['vertexAttrib' + 'Pointer'](0, 2, _0x543195.FLOAT, !1, 0, 0);
    let _0x16d63e = (_0x468b18, _0x1807f4, _0x368604) => {
      _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x468b18), _0x543195['enableVertex' + 'AttribArray'](_0x1807f4), _0x543195['vertexAttrib' + 'Pointer'](_0x1807f4, _0x368604, _0x543195.FLOAT, !1, 0, 0), _0x543195['vertexAttrib' + 'Divisor'](_0x1807f4, 1);
    };
    _0x16d63e(_0x4a0c83, 1, 3), _0x3030d4.QLfCl(_0x16d63e, _0x522d43, 2, 4), _0x16d63e(_0x5226bc, 3, 3);
    let _0x1e113f = _0x543195.createBuffer(), _0x4b2689 = new Float32Array(u * 8), _0x10c282 = _0x543195['createVertex' + 'Array']();
    _0x543195['bindVertexAr' + 'ray'](_0x10c282), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x47a0e0), _0x543195['enableVertex' + 'AttribArray'](0), _0x543195['vertexAttrib' + 'Pointer'](0, 2, _0x543195.FLOAT, !1, 0, 0), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x1e113f), _0x543195.bufferData(_0x543195.ARRAY_BUFFER, _0x4b2689.byteLength, _0x543195.DYNAMIC_DRAW), _0x543195['enableVertex' + 'AttribArray'](1), _0x543195['vertexAttrib' + 'Pointer'](1, 4, _0x543195.FLOAT, !1, 32, 0), _0x543195['vertexAttrib' + 'Divisor'](1, 1), _0x543195['enableVertex' + 'AttribArray'](2), _0x543195['vertexAttrib' + 'Pointer'](2, 4, _0x543195.FLOAT, !1, 32, 16), _0x543195['vertexAttrib' + 'Divisor'](2, 1), _0x543195['bindVertexAr' + 'ray'](null);
    let _0x151414 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0xcf5a93 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x577d0d = new Map(), _0x373063 = _0x56350f => {
      if (_0x577d0d.has(_0x56350f)) return _0x577d0d.get(_0x56350f);
      let _0x2102e1 = [1, 1, 1];
      if (_0x151414) {
        _0x151414.clearRect(0, 0, 1, 1), _0x151414.fillStyle = '#ffffff', _0x151414.fillStyle = _0x56350f, _0x151414.fillRect(0, 0, 1, 1);
        let[_0x1b7455, _0x533de9, _0x3b85e4] = _0x151414.getImageData(0, 0, 1, 1).data;
        _0x2102e1 = [_0x1b7455 / 255, _0x533de9 / 255, _0x3b85e4 / 255];
      }
      return _0x577d0d.set(_0x56350f, _0x2102e1), _0x2102e1;
    }, _0x3527c5 = _0x54052 => {
      let _0x43d434 = _0x54052.map(_0x315460 => _0x315460**2.2), _0x889d7 = _0x3030d4.tSDPk(0.2126 * _0x43d434[0] + _0x3030d4.ghIQh(0.7152, _0x43d434[1]), 0.0722 * _0x43d434[2]), _0x353dfa = Math.min(1, 0.06 / Math.max(_0x889d7, 0.0001));
      return _0x43d434.map(_0x1dc3f6 => (_0x1dc3f6 * _0x353dfa)**(1 / 2.2));
    }, _0x275aef = {
      'width': 1, 'height': 1, 'ratio': 1
    }, _0x2a8069 = {
      'x': 0, 'y': 0, 'sx': 0, 'sy': 0, 'nx': 0, 'ny': 0, 'inside': !1, 'active': 0
    }, _0x24d121 = {
      'clock': 0, 'spin': 0, 'travel': 0, 'offsetX': 0, 'offsetY': 0, 'reveal': _0x1eb626.current.intro && !_0xcf5a93 ? 0: 1
    }, _0x133024 = [], _0x47caa3 = new Float32Array(16), _0x48ebdf = {
      'key': '', 'count': 0, 'positions': new Float32Array(), 'randoms': new Float32Array(), 'colors': new Float32Array()
    }, _0x3b4672 = {
      'x': new Float32Array(), 'y': new Float32Array(), 'ahead': new Float32Array(), 'alpha': new Float32Array()
    }, _0xf57521 = 0, _0x4d1d36 = 0, _0xe9b2fb = !0, _0x568a20 = _0x4239f0 => {
      let _0x44602b = _0x4239f0.count + '|' + _0x4239f0.variation + '|' + _0x4239f0.colors.join(',') + '|' + +!!_0x4239f0.lightMode;
      if (_0x44602b === _0x48ebdf.key) return;
      _0x48ebdf.key = _0x44602b;
      let _0x5a0d86 = ne(_0x4239f0.variation * 7919 + 1), _0x549039 = _0x4239f0.count, _0x142a07 = new Float32Array(_0x549039 * 3), _0x1542c3 = new Float32Array(_0x489aad.eFdLo(_0x549039, 4)), _0x214fd1 = new Float32Array(_0x549039 * 3), _0x1c678f = _0x4239f0.colors.map(_0x255648 => _0x4239f0.lightMode ? _0x3527c5(_0x373063(_0x255648)): _0x373063(_0x255648));
      for (let _0x40f1ae = 0; _0x40f1ae < _0x549039; _0x40f1ae++) {
        let _0x2adbf9, _0x217e47, _0x30be61, _0x45271a;
        do _0x2adbf9 = _0x5a0d86() * 2 - 1, _0x217e47 = _0x489aad.eFdLo(_0x5a0d86(), 2) - 1, _0x30be61 = _0x489aad.zwYYp(_0x489aad.eFdLo(_0x5a0d86(), 2), 1), _0x45271a = _0x489aad.amMlu(_0x2adbf9 * _0x2adbf9, _0x217e47 * _0x217e47) + _0x30be61 * _0x30be61;
        while (_0x45271a > 1 || _0x489aad.RiKMR(_0x45271a, 0));
        let _0x29e33a = Math.cbrt(_0x5a0d86());
        _0x142a07.set([_0x2adbf9 * _0x29e33a, _0x217e47 * _0x29e33a, _0x30be61 * _0x29e33a], _0x40f1ae * 3), _0x1542c3.set([_0x5a0d86(), _0x5a0d86(), _0x5a0d86(), _0x5a0d86()], _0x40f1ae * 4), _0x214fd1.set(_0x1c678f[Math.floor(_0x5a0d86() * _0x1c678f.length)], _0x40f1ae * 3);
      }
      _0x48ebdf.count = _0x549039, _0x48ebdf.positions = _0x142a07, _0x48ebdf.randoms = _0x1542c3, _0x48ebdf.colors = _0x214fd1;
      let _0x5b714a = Math.min(_0x549039, l);
      _0x3b4672.x = new Float32Array(_0x5b714a), _0x3b4672.y = new Float32Array(_0x5b714a), _0x3b4672.ahead = new Float32Array(_0x5b714a), _0x3b4672.alpha = new Float32Array(_0x5b714a), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x4a0c83), _0x543195.bufferData(_0x543195.ARRAY_BUFFER, _0x142a07, _0x543195.STATIC_DRAW), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x522d43), _0x543195.bufferData(_0x543195.ARRAY_BUFFER, _0x1542c3, _0x543195.STATIC_DRAW), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x5226bc), _0x543195.bufferData(_0x543195.ARRAY_BUFFER, _0x214fd1, _0x543195.STATIC_DRAW);
    }, _0x105ef2 = _0x4101c2 => {
      let _0x37e2c8 = _0x24d121.clock * 1000, _0x80574d = _0x4101c2.rotate ? Math.sin(_0x37e2c8 * 0.0002) * 0.1: 0, _0x47e021 = _0x4101c2.rotate ? Math.cos(_0x37e2c8 * 0.0005) * 0.15: 0, _0x5c402b = _0x4101c2.rotate ? _0x24d121.spin: 0, [_0x1bf6ad, _0x2ea5bc, _0x244d5e, _0x5f2f48, _0x580fa7, _0x2bff7e] = [Math.sin(_0x80574d), Math.cos(_0x80574d), Math.sin(_0x47e021), Math.cos(_0x47e021), Math.sin(_0x5c402b), Math.cos(_0x5c402b)];
      return[_0x3030d4.VHtaf(_0x5f2f48 * _0x2bff7e, _0x244d5e * _0x1bf6ad * _0x580fa7), _0x2ea5bc * _0x580fa7, _0x3030d4.ghIQh(-_0x244d5e, _0x2bff7e) + _0x5f2f48 * _0x1bf6ad * _0x580fa7, _0x3030d4.ghIQh(-_0x5f2f48, _0x580fa7) + _0x3030d4.WwcTT(_0x244d5e, _0x1bf6ad) * _0x2bff7e, _0x2ea5bc * _0x2bff7e, _0x3030d4.qdema(_0x3030d4.cpRMt(_0x244d5e, _0x580fa7), _0x5f2f48 * _0x1bf6ad * _0x2bff7e), _0x3030d4.DBTRy(_0x244d5e, _0x2ea5bc), -_0x1bf6ad, _0x5f2f48 * _0x2ea5bc];
    }, _0x5bd192 = () => [_0x24d121.offsetX, _0x24d121.offsetY, -(1 - T(_0x24d121.reveal)) * 70], _0x2c3181 = (_0x13c7d8, _0x430dac) => {
      let _0x11eee5 = Math.min(_0x48ebdf.count, l), [_0x51f297, _0xd9886c, _0x17ad5c] = _0x3030d4.EbONu(_0x5bd192), _0x5f0013 = _0x3030d4.ceBjW(_0x275aef.width, _0x275aef.height), _0x368761 = _0x24d121.clock, _0x1e24cb = _0x13c7d8.hoverRadius, _0x280789 = _0x13c7d8.hoverEffect === 0 ? 0: _0x2a8069.active, _0x587c92 = _0x3030d4.DBTRy(_0x13c7d8.spread, 2) + 3, _0x267903 = _0x13c7d8.spread * f * 2 + 3;
      for (let _0x7c00e4 = 0; _0x7c00e4 < _0x11eee5; _0x7c00e4++) {
        let _0x50f615 = _0x48ebdf.positions[_0x7c00e4 * 3] * _0x13c7d8.spread, _0x2c725f = _0x48ebdf.positions[_0x3030d4.qdema(_0x7c00e4 * 3, 1)] * _0x13c7d8.spread, _0x3788cc = _0x48ebdf.positions[_0x7c00e4 * 3 + 2] * _0x13c7d8.spread * f, _0x2cbdaf = _0x48ebdf.randoms[_0x7c00e4 * 4], _0x4f3f71 = _0x48ebdf.randoms[_0x7c00e4 * 4 + 1], _0x5070fa = _0x48ebdf.randoms[_0x3030d4.aynff(_0x7c00e4 * 4, 2)], _0x47af1e = _0x48ebdf.randoms[_0x3030d4.JuNOP(_0x7c00e4, 4) + 3], _0x1573cb = _0x3030d4.cpRMt(Math.sin(_0x368761 * _0x5070fa + 6.28 * _0x47af1e), 0.1 + 1.4 * _0x2cbdaf), _0x1473d8 = Math.sin(_0x368761 * _0x4f3f71 + 6.28 * _0x2cbdaf) * (0.1 + 1.4 * _0x47af1e), _0x163490 = Math.sin(_0x368761 * _0x47af1e + _0x3030d4.ghIQh(6.28, _0x4f3f71)) * (0.1 + 1.4 * _0x5070fa), _0x1163b0 = _0x3030d4.MeUyr(_0x430dac[0] * _0x50f615 + _0x430dac[3] * _0x2c725f, _0x430dac[6] * _0x3788cc) + _0x51f297 + _0x1573cb, _0x579ca7 = _0x3030d4.qdema(_0x3030d4.JuNOP(_0x430dac[1], _0x50f615) + _0x430dac[4] * _0x2c725f + _0x430dac[7] * _0x3788cc + _0xd9886c, _0x1473d8), _0x474711 = _0x3030d4.MeUyr(_0x430dac[2] * _0x50f615 + _0x3030d4.zwvXb(_0x430dac[5], _0x2c725f) + _0x430dac[8] * _0x3788cc + _0x17ad5c, _0x163490), _0x54f5d9 = 1;
        if (_0x3030d4.zIbhn(_0x13c7d8.drift, 1) || _0x13c7d8.drift === 2) {
          let _0x16d745 = _0x3030d4.AQiNA(re, _0x3030d4.VHtaf(_0x47af1e * _0x587c92 + _0xd9886c, _0x1473d8) + (_0x3030d4.zIbhn(_0x13c7d8.drift, 1) ? _0x24d121.travel: -_0x24d121.travel), _0x587c92);
          _0x579ca7 = _0x16d745 - _0x587c92 / 2;
          let _0x54a24f = S(_0x16d745 / (_0x587c92 * 0.12), 0, 1), _0x194bf9 = S(_0x3030d4.sJTKd(_0x587c92 - _0x16d745, _0x587c92 * 0.12), 0, 1);
          _0x54f5d9 = _0x54a24f * _0x54a24f * (3 - 2 * _0x54a24f) * _0x194bf9 * _0x194bf9 * (3 - 2 * _0x194bf9);
        } else {
          if (_0x13c7d8.drift === 3) {
            let _0x6653a5 = _0x3030d4.yUXmY(re, _0x4f3f71 * _0x267903 + _0x17ad5c + _0x163490 + _0x24d121.travel, _0x267903);
            _0x474711 = _0x3030d4.ieQSU(_0x6653a5, _0x267903 / 2);
            let _0x4661d0 = S(_0x6653a5 / (_0x267903 * 0.1), 0, 1);
            _0x54f5d9 = _0x4661d0 * _0x4661d0 * (3 - _0x3030d4.JuNOP(2, _0x4661d0));
          }
        }
        let _0x42430a = _0x13c7d8.camera - _0x474711;
        if (_0x42430a < ee || _0x42430a > m) {
          _0x3b4672.alpha[_0x7c00e4] = 0;
          continue;
        }
        let _0x29e317 = S((_0x42430a - 1) / 3, 0, 1);
        _0x54f5d9 *= _0x29e317 * _0x29e317 * (3 - _0x3030d4.WwcTT(2, _0x29e317));
        let _0x9a121a = _0x3030d4.eXlOQ(_0x1163b0, p) / _0x5f0013 / _0x42430a * 0.5 * _0x275aef.width + _0x275aef.width / 2, _0x244b0f = _0x579ca7 * p / _0x42430a * 0.5 * _0x275aef.height + _0x275aef.height / 2, _0x1fe017 = 0, _0xcc5081 = 0;
        if (_0x280789 > 0.001) {
          let _0x28d1a1 = _0x3030d4.APJUB(_0x9a121a, _0x2a8069.sx), _0x5f2090 = _0x3030d4.ieQSU(_0x244b0f, _0x2a8069.sy), _0x12d488 = Math.hypot(_0x28d1a1, _0x5f2090), _0x531c7d = _0x3030d4.YeQNI(Math.exp(-(_0x28d1a1 * _0x28d1a1 + _0x5f2090 * _0x5f2090) / (_0x1e24cb * _0x1e24cb)), _0x13c7d8.hoverFactor) * _0x280789;
          _0x3030d4.IcRHZ(_0x13c7d8.hoverEffect, 1) && _0x12d488 > 0.001 ? (_0x1fe017 += _0x3030d4.szRzu(_0x28d1a1 / _0x12d488 * _0x1e24cb, 0.5) * _0x531c7d, _0xcc5081 += _0x5f2090 / _0x12d488 * _0x1e24cb * 0.5 * _0x531c7d): _0x13c7d8.hoverEffect === 2 && (_0x1fe017 -= _0x3030d4.VFhfF(_0x28d1a1, 0.6) * _0x531c7d, _0xcc5081 -= _0x5f2090 * 0.6 * _0x531c7d);
        }
        for (let _0x602bdb of _0x133024) {
          let _0x2276ae = _0x602bdb.age / g, _0x24147b = _0x9a121a - _0x602bdb.x, _0x2ce072 = _0x244b0f - _0x602bdb.y, _0x4edb54 = Math.hypot(_0x24147b, _0x2ce072);
          if (_0x4edb54 < 0.001) continue;
          let _0x3212ee = Math.exp(-(((_0x4edb54 - _0x3030d4.JuNOP(_0x2276ae, _)) / te)**2)), _0x580d0b = _0x3030d4.lCNsV(S, _0x4edb54 / 30, 0, 1), _0x2a8107 = _0x3212ee * (1 - _0x2276ae) * (1 - _0x2276ae) * 56 * _0x580d0b * _0x580d0b * (3 - 2 * _0x580d0b);
          _0x1fe017 += _0x24147b / _0x4edb54 * _0x2a8107, _0xcc5081 += _0x3030d4.szRzu(_0x2ce072 / _0x4edb54, _0x2a8107);
        }
        _0x9a121a += _0x1fe017, _0x244b0f += _0xcc5081;
        let _0x4dc973 = S((m - _0x42430a) / (m - m * 0.9), 0, 1), _0xa3c80b = _0x3030d4.NyTXG(S, _0x24d121.reveal * 1.6 - _0x3030d4.zOvId(_0x5070fa, 0.6), 0, 1);
        _0x3b4672.x[_0x7c00e4] = _0x9a121a, _0x3b4672.y[_0x7c00e4] = _0x244b0f, _0x3b4672.ahead[_0x7c00e4] = _0x42430a, _0x3b4672.alpha[_0x7c00e4] = _0x3030d4.jzzFW(_0x3030d4.YEWek(_0x4dc973 * _0x4dc973 * (3 - 2 * _0x4dc973), _0x54f5d9) * _0xa3c80b, _0xa3c80b);
      }
      return _0x11eee5;
    }, _0x12db1f = (_0x42a708, _0x48dd34) => {
      let _0x459a25 = _0x3030d4.AQiNA(_0x2c3181, _0x42a708, _0x48dd34), _0x1b4b5b = _0x42a708['connectionDi' + 'stance'], _0x2be6a5 = Math.max(1, _0x3030d4.LKfiJ(Math.ceil(_0x275aef.width / _0x1b4b5b), 2)), _0x107dec = new Map();
      for (let _0x3997ad = 0; _0x3030d4.sClYm(_0x3997ad, _0x459a25); _0x3997ad++) {
        if (_0x3b4672.alpha[_0x3997ad] < 0.02) continue;
        let _0x1de8f9 = _0x3030d4.SdbUj((Math.floor(_0x3b4672.y[_0x3997ad] / _0x1b4b5b) + 1) * _0x2be6a5, Math.floor(_0x3b4672.x[_0x3997ad] / _0x1b4b5b)) + 1, _0x384e79 = _0x107dec.get(_0x1de8f9);
        _0x384e79 ? _0x384e79.push(_0x3997ad): _0x107dec.set(_0x1de8f9, [_0x3997ad]);
      }
      let _0x5e62d3 = 0, _0x452385 = _0x1b4b5b * _0x1b4b5b;
      for (let[_0x5da170, _0x36d337]of _0x107dec) for (let _0x2129e0 of[0, 1, _0x3030d4.APJUB(_0x2be6a5, 1), _0x2be6a5, _0x2be6a5 + 1]) {
        let _0x446417 = _0x2129e0 === 0 ? _0x36d337: _0x107dec.get(_0x3030d4.WOGMI(_0x5da170, _0x2129e0));
        if (_0x446417) for (let _0x3889f9 = 0; _0x3030d4.sClYm(_0x3889f9, _0x36d337.length); _0x3889f9++) {
          let _0x547cc2 = _0x36d337[_0x3889f9];
          for (let _0x3ae273 = _0x2129e0 === 0 ? _0x3889f9 + 1: 0; _0x3ae273 < _0x446417.length; _0x3ae273++) {
            let _0x3bff38 = _0x446417[_0x3ae273], _0x5cf091 = _0x3b4672.x[_0x547cc2] - _0x3b4672.x[_0x3bff38], _0x2f35d7 = _0x3b4672.y[_0x547cc2] - _0x3b4672.y[_0x3bff38], _0x2d6f59 = _0x5cf091 * _0x5cf091 + _0x2f35d7 * _0x2f35d7;
            if (_0x2d6f59 > _0x452385) continue;
            let _0x2dae03 = S(1 - Math.abs(_0x3b4672.ahead[_0x547cc2] - _0x3b4672.ahead[_0x3bff38]) / 18, 0, 1);
            if (_0x2dae03 <= 0) continue;
            if (_0x5e62d3 >= u) return _0x5e62d3;
            let _0x4a229a = 1 - Math.sqrt(_0x2d6f59) / _0x1b4b5b, _0xb77e40 = _0x5e62d3 * 8;
            _0x4b2689[_0xb77e40] = _0x3b4672.x[_0x547cc2], _0x4b2689[_0xb77e40 + 1] = _0x3b4672.y[_0x547cc2], _0x4b2689[_0x3030d4.LKfiJ(_0xb77e40, 2)] = _0x3b4672.x[_0x3bff38], _0x4b2689[_0xb77e40 + 3] = _0x3b4672.y[_0x3bff38], _0x4b2689[_0xb77e40 + 4] = _0x3030d4.PIAzm(_0x3030d4.RgUsV(_0x48ebdf.colors[_0x547cc2 * 3], _0x48ebdf.colors[_0x3bff38 * 3]), 2), _0x4b2689[_0x3030d4.ZjuzK(_0xb77e40, 5)] = (_0x48ebdf.colors[_0x3030d4.MeUyr(_0x547cc2 * 3, 1)] + _0x48ebdf.colors[_0x3030d4.DtccV(_0x3bff38 * 3, 1)]) / 2, _0x4b2689[_0xb77e40 + 6] = (_0x48ebdf.colors[_0x547cc2 * 3 + 2] + _0x48ebdf.colors[_0x3030d4.MtuuX(_0x3bff38, 3) + 2]) / 2, _0x4b2689[_0xb77e40 + 7] = _0x3030d4.MtuuX(_0x4a229a * _0x4a229a * _0x2dae03, 0.7) * Math.min(_0x3b4672.alpha[_0x547cc2], _0x3b4672.alpha[_0x3bff38]), _0x5e62d3++;
          }
        }
      }
      return _0x5e62d3;
    }, _0x2c2dbc = () => {
      let _0x2d5029 = _0x1eb626.current;
      _0x568a20(_0x2d5029);
      let _0x1dee7e = _0x105ef2(_0x2d5029), [_0x96508, _0x4fb7ac, _0x53651a] = _0x5bd192();
      if (_0x543195.viewport(0, 0, _0xfe189.width, _0xfe189.height), _0x543195.clearColor(0, 0, 0, 0), _0x543195.clear(_0x543195['COLOR_BUFFER' + '_BIT']), _0x543195.enable(_0x543195.BLEND), _0x543195.blendFunc(_0x543195.ONE, _0x543195['ONE_MINUS_SR' + 'C_ALPHA']), _0x2d5029.connections) {
        let _0x4e5330 = _0x12db1f(_0x2d5029, _0x1dee7e);
        _0x4e5330 && (_0x543195.useProgram(_0x338a9.program), _0x543195['bindVertexAr' + 'ray'](_0x10c282), _0x543195.bindBuffer(_0x543195.ARRAY_BUFFER, _0x1e113f), _0x543195['bufferSubDat' + 'a'](_0x543195.ARRAY_BUFFER, 0, _0x4b2689.subarray(0, _0x4e5330 * 8)), _0x543195.uniform2f(_0x338a9.uniforms.uView, _0x275aef.width, _0x275aef.height), _0x543195.uniform1f(_0x338a9.uniforms.uRatio, _0x275aef.ratio), _0x543195.uniform1f(_0x338a9.uniforms.uWidth, 1), _0x543195.uniform1f(_0x338a9.uniforms.uOpacity, _0x2d5029.opacity), _0x543195['drawArraysIn' + 'stanced'](_0x543195['TRIANGLE_STR' + 'IP'], 0, 4, _0x4e5330));
      }
      let _0x5794c2 = _0x5e7852.uniforms, _0x235184 = 0;
      for (let _0x3ab042 = _0x489aad.wFMfk(_0x133024.length, 1); _0x3ab042 >= 0 && _0x235184 < d; _0x3ab042--) _0x47caa3.set([_0x133024[_0x3ab042].x, _0x133024[_0x3ab042].y, _0x133024[_0x3ab042].age / g, 1], _0x235184 * 4), _0x235184++;
      _0x543195.useProgram(_0x5e7852.program), _0x543195['bindVertexAr' + 'ray'](_0xed95d6), _0x543195['uniformMatri' + 'x3fv'](_0x5794c2.uRotation, !1, _0x1dee7e), _0x543195.uniform3f(_0x5794c2.uOffset, _0x96508, _0x4fb7ac, _0x53651a), _0x543195.uniform1f(_0x5794c2.uSpread, _0x2d5029.spread), _0x543195.uniform1f(_0x5794c2.uTime, _0x24d121.clock), _0x543195.uniform1f(_0x5794c2.uCamera, _0x2d5029.camera), _0x543195.uniform1f(_0x5794c2.uAspect, _0x275aef.width / _0x275aef.height), _0x543195.uniform2f(_0x5794c2.uView, _0x275aef.width, _0x275aef.height), _0x543195.uniform1f(_0x5794c2.uRatio, _0x275aef.ratio), _0x543195.uniform1f(_0x5794c2.uSize, _0x2d5029.size), _0x543195.uniform1f(_0x5794c2.uRandomness, _0x2d5029.randomness), _0x543195.uniform1f(_0x5794c2.uBlur, _0x489aad.eFdLo(_0x2d5029.depthOfField, 14)), _0x543195.uniform1f(_0x5794c2.uFocus, _0x2d5029.camera + 14), _0x543195.uniform1f(_0x5794c2.uGlow, _0x2d5029.lightMode ? _0x2d5029.glow * 0.3: _0x2d5029.glow), _0x543195.uniform1f(_0x5794c2.uTwinkle, _0x2d5029.twinkle), _0x543195.uniform1i(_0x5794c2.uShape, _0x2d5029.shape), _0x543195.uniform1i(_0x5794c2.uDrift, _0x2d5029.drift), _0x543195.uniform1f(_0x5794c2.uTravel, _0x24d121.travel), _0x543195.uniform4f(_0x5794c2.uPointer, _0x2a8069.sx, _0x2a8069.sy, _0x2a8069.active, _0x2d5029.hoverRadius), _0x543195.uniform1i(_0x5794c2.uEffect, _0x2d5029.hoverEffect), _0x543195.uniform1f(_0x5794c2.uStrength, _0x2d5029.hoverFactor), _0x543195.uniform4fv(_0x5794c2.uBursts, _0x47caa3), _0x543195.uniform1i(_0x5794c2.uBurstCount, _0x235184), _0x543195.uniform1f(_0x5794c2.uReveal, _0x24d121.reveal), _0x543195.uniform1f(_0x5794c2.uSoft, _0x2d5029.soft ? 0.2: 0), _0x543195.uniform1f(_0x5794c2.uShimmer, +!_0x2d5029.lightMode), _0x543195.uniform1f(_0x5794c2.uOpacity, _0x2d5029.opacity), _0x543195['drawArraysIn' + 'stanced'](_0x543195['TRIANGLE_STR' + 'IP'], 0, 4, _0x48ebdf.count), _0x543195['bindVertexAr' + 'ray'](null);
    }, _0x3f1708 = _0xc16a70 => {
      if (_0xf57521 = 0, !_0xe9b2fb || document.hidden) return;
      let _0xf5153 = _0x1eb626.current, _0x2bff5a = _0x4d1d36 ? _0x3030d4.lCNsV(S, _0x3030d4.sJTKd(_0xc16a70 - _0x4d1d36, 1000), 0.0005, 0.05): 1 / 60;
      if (_0x4d1d36 = _0xc16a70, _0xf5153.paused) {
        _0x24d121.reveal = 1, _0x2c2dbc(), _0x4d1d36 = 0;
        return;
      }
      let _0x255470 = +!_0xcf5a93, _0x1d7d91 = _0x3030d4.JuNOP(_0x2bff5a * _0xf5153.speed, _0x255470);
      _0x24d121.clock += _0x1d7d91, _0xf5153.rotate && (_0x24d121.spin += _0x3030d4.qRGIG(_0x1d7d91, 0.6)), _0x24d121.travel += _0x3030d4.JuNOP(_0x2bff5a * _0xf5153.driftSpeed, _0x255470) * (_0xf5153.drift === 3 ? 6: 0.9);
      let _0x11d23a = _0xf5153.mouse && _0x2a8069.inside && !_0xcf5a93, _0x1b1767 = 1 - Math.exp(-_0x2bff5a / 0.35), _0x2444d2 = _0x11d23a && _0x3030d4.nJCQB(_0xf5153.hoverEffect, 0) ? _0xf5153.hoverFactor: 0;
      _0x24d121.offsetX += (-_0x2a8069.nx * _0x2444d2 - _0x24d121.offsetX) * _0x1b1767, _0x24d121.offsetY += (-_0x2a8069.ny * _0x2444d2 - _0x24d121.offsetY) * _0x1b1767, _0x2a8069.sx += (_0x2a8069.x - _0x2a8069.sx) * (1 - Math.exp(-_0x2bff5a / 0.06)), _0x2a8069.sy += _0x3030d4.WdPnq(_0x2a8069.y, _0x2a8069.sy) * (1 - Math.exp(-_0x2bff5a / 0.06)), _0x2a8069.active += _0x3030d4.ieQSU(+!!_0x11d23a, _0x2a8069.active) * (1 - Math.exp(_0x3030d4.ceBjW(-_0x2bff5a, 0.2)));
      for (let _0x5d0659 = _0x3030d4.ieQSU(_0x133024.length, 1); _0x3030d4.chzjH(_0x5d0659, 0); _0x5d0659--) _0x133024[_0x5d0659].age += _0x2bff5a, _0x133024[_0x5d0659].age >= g && _0x133024.splice(_0x5d0659, 1);
      !_0xf5153.intro || _0xcf5a93 ? _0x24d121.reveal = 1: _0x24d121.reveal < 1 && (_0x24d121.reveal = Math.min(1, _0x24d121.reveal + _0x3030d4.Nscak(_0x2bff5a, h))), _0x2c2dbc(), _0xf57521 = requestAnimationFrame(_0x3f1708);
    }, _0x447cad = () => {
      !_0xf57521 && _0xe9b2fb && !document.hidden && (_0xf57521 = _0x3030d4.ctdkA(requestAnimationFrame, _0x3f1708));
    }, _0x1642cd = () => {
      let _0x475e07 = _0x1eb626.current, _0x510a29 = Math.max(1, _0x286ed1.clientWidth), _0x54583f = Math.max(1, _0x286ed1.clientHeight), _0x2a7c10 = Math.min(_0x475e07.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x275aef.width = _0x510a29, _0x275aef.height = _0x54583f, _0xfe189.width = Math.max(1, Math.round(_0x510a29 * _0x2a7c10)), _0xfe189.height = Math.max(1, Math.round(_0x54583f * _0x2a7c10)), _0x275aef.ratio = _0xfe189.width / _0x510a29, _0x2c2dbc(), _0x447cad();
    }, _0x4613d6 = _0x5a0ad7 => {
      let _0x43179a = _0x286ed1['getBoundingC' + 'lientRect'](), _0x248fe8 = _0x5a0ad7.clientX - _0x43179a.left, _0x8b36ed = _0x5a0ad7.clientY - _0x43179a.top, _0x532d79 = _0x2a8069.inside;
      _0x2a8069.inside = _0x248fe8 >= 0 && _0x8b36ed >= 0 && _0x248fe8 <= _0x43179a.width && _0x8b36ed <= _0x43179a.height, _0x2a8069.x = _0x248fe8, _0x2a8069.y = _0x3030d4.APJUB(_0x43179a.height, _0x8b36ed), _0x2a8069.nx = _0x248fe8 / Math.max(1, _0x43179a.width) * 2 - 1, _0x2a8069.ny = -(_0x8b36ed / Math.max(1, _0x43179a.height) * 2 - 1), _0x2a8069.inside && !_0x532d79 && (_0x2a8069.sx = _0x2a8069.x, _0x2a8069.sy = _0x2a8069.y);
    }, _0x443663 = _0x115f57 => {
      _0x4613d6(_0x115f57), _0x1eb626.current.paused || _0x447cad();
    }, _0x7d823 = _0x253902 => {
      let _0x2e381b = _0x1eb626.current;
      _0x4613d6(_0x253902), _0x2a8069.inside && _0x2e381b.clickBurst && !_0x2e381b.paused && !_0xcf5a93 && (_0x133024.push({
        'x': _0x2a8069.x, 'y': _0x2a8069.y, 'age': 0
      }), _0x3030d4.zJWtQ(_0x133024.length, d) && _0x133024.shift(), _0x447cad());
    }, _0x3e83b9 = _0x165862 => {
      _0x165862.pointerType !== 'mouse' && (_0x2a8069.inside = !1);
    }, _0x5d241 = () => {
      _0x2a8069.inside = !1;
    }, _0x2c9dbc = () => {
      _0x4d1d36 = 0, _0x447cad();
    }, _0x2fe883 = new ResizeObserver(_0x1642cd);
    _0x2fe883.observe(_0x286ed1);
    let _0xf87400 = new IntersectionObserver(_0x5d8211 => {
      _0xe9b2fb = _0x5d8211.some(_0x2d8a6c => _0x2d8a6c['isIntersecti' + 'ng']), _0xe9b2fb && (_0x4d1d36 = 0, _0x3030d4.EbONu(_0x447cad));
    });
    _0xf87400.observe(_0x286ed1), window['addEventList' + 'ener']('pointermove', _0x443663, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x7d823, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x3e83b9, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x3e83b9, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x5d241), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x2c9dbc), _0x1642cd();
    let _0x21b650 = _0x1eb626.current.dpr;
    return _0x52437f.current = () => {
      let _0x2a364f = _0x1eb626.current;
      if (_0x2a364f.dpr !== _0x21b650) {
        _0x21b650 = _0x2a364f.dpr, _0x1642cd();
        return;
      }
      _0xf57521 || _0x489aad.UhygQ(_0x2c2dbc), _0x447cad();
    }, () => {
      cancelAnimationFrame(_0xf57521), _0x52437f.current = null, _0x2fe883.disconnect(), _0xf87400.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x443663), window['removeEventL' + 'istener']('pointerdown', _0x7d823), window['removeEventL' + 'istener']('pointerup', _0x3e83b9), window['removeEventL' + 'istener']('pointercance' + 'l', _0x3e83b9), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x5d241), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x2c9dbc), _0x543195['deleteProgra' + 'm'](_0x5e7852.program), _0x543195['deleteProgra' + 'm'](_0x338a9.program), [_0x47a0e0, _0x4a0c83, _0x522d43, _0x5226bc, _0x1e113f].forEach(_0x209b6d => _0x543195.deleteBuffer(_0x209b6d)), _0x543195['deleteVertex' + 'Array'](_0xed95d6), _0x543195['deleteVertex' + 'Array'](_0x10c282), _0x543195.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x52437f.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x8d8b9, 'className': 'particles-co' + 'ntainer' + (_0xc53304 ? ' ' + _0xc53304: ''), 'style': _0x401e17, 'children': (0, i.jsx)(_0x25ea37, {
      'canvasRef': _0x451686, 'className': 'particles-ca' + 'nvas'
    })
  });
};
export {
  E as default
};

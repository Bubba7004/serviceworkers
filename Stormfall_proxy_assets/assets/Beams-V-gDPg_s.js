import {
  i as _0x30c68d, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x22518d
}
from './shell-DFEDs_Hm.js';
var r = _0x30c68d(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm vec2 uTu' + 'rn;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uWidth;\nu' + 'niform float' + ' uWave;\nunif' + 'orm float uD' + 'epth;\nunifor' + 'm float uRou' + 'gh;\nuniform ' + 'float uSeed;' + '\nuniform flo' + 'at uTwist;\nu' + 'niform vec3 ' + 'uLight;\nunif' + 'orm float uF' + 'ill;\nuniform' + ' float uCame' + 'ra;\nuniform ' + 'vec4 uPointe' + 'r;\nout vec4 ' + 'outColor;\n\nc' + 'onst float P' + 'I = 3.141592' + '653589793;\n\n' + 'vec4 permute' + '(vec4 x) {\n ' + ' return mod(' + '((x * 34.0) ' + '+ 1.0) * x, ' + '289.0);\n}\n\nv' + 'ec4 taylorIn' + 'vSqrt(vec4 r' + ') {\n  return' + ' 1.792842914' + '00159 - 0.85' + '373472095314' + ' * r;\n}\n\nvec' + '3 fade(vec3 ' + 't) {\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'float cnoise' + '(vec3 P) {\n ' + ' vec3 Pi0 = ' + 'floor(P);\n  ' + 'vec3 Pi1 = P' + 'i0 + vec3(1.' + '0);\n  Pi0 = ' + 'mod(Pi0, 289' + '.0);\n  Pi1 =' + ' mod(Pi1, 28' + '9.0);\n  vec3' + ' Pf0 = fract' + '(P);\n  vec3 ' + 'Pf1 = Pf0 - ' + 'vec3(1.0);\n ' + ' vec4 ix = v' + 'ec4(Pi0.x, P' + 'i1.x, Pi0.x,' + ' Pi1.x);\n  v' + 'ec4 iy = vec' + '4(Pi0.yy, Pi' + '1.yy);\n  vec' + '4 iz0 = Pi0.' + 'zzzz;\n  vec4' + ' iz1 = Pi1.z' + 'zzz;\n  vec4 ' + 'ixy = permut' + 'e(permute(ix' + ') + iy);\n  v' + 'ec4 ixy0 = p' + 'ermute(ixy +' + ' iz0' + (');\n  vec4 ix' + 'y1 = permute' + '(ixy + iz1);' + '\n  vec4 gx0 ' + '= ixy0 / 7.0' + ';\n  vec4 gy0' + ' = fract(flo' + 'or(gx0) / 7.' + '0) - 0.5;\n  ' + 'gx0 = fract(' + 'gx0);\n  vec4' + ' gz0 = vec4(' + '0.5) - abs(g' + 'x0) - abs(gy' + '0);\n  vec4 s' + 'z0 = step(gz' + '0, vec4(0.0)' + ');\n  gx0 -= ' + 'sz0 * (step(' + '0.0, gx0) - ' + '0.5);\n  gy0 ' + '-= sz0 * (st' + 'ep(0.0, gy0)' + ' - 0.5);\n  v' + 'ec4 gx1 = ix' + 'y1 / 7.0;\n  ' + 'vec4 gy1 = f' + 'ract(floor(g' + 'x1) / 7.0) -' + ' 0.5;\n  gx1 ' + '= fract(gx1)' + ';\n  vec4 gz1' + ' = vec4(0.5)' + ' - abs(gx1) ' + '- abs(gy1);\n' + '  vec4 sz1 =' + ' step(gz1, v' + 'ec4(0.0));\n ' + ' gx1 -= sz1 ' + '* (step(0.0,' + ' gx1) - 0.5)' + ';\n  gy1 -= s' + 'z1 * (step(0' + '.0, gy1) - 0' + '.5);\n  vec3 ' + 'g000 = vec3(' + 'gx0.x, gy0.x' + ', gz0.x);\n  ' + 'vec3 g100 = ' + 'vec3(gx0.y, ' + 'gy0.y, gz0.y' + ');\n  vec3 g0' + '10 = vec3(gx' + '0.z, gy0.z, ' + 'gz0.z);\n  ve' + 'c3 g110 = ve' + 'c3(gx0.w, gy' + '0.w, gz0.w);' + '\n  vec3 g001' + ' = vec3(gx1.' + 'x, gy1.x, gz' + '1.x);\n  vec3' + ' g101 = vec3' + '(gx1.y, gy1.' + 'y, gz1.y);\n ' + ' vec3 g011 =' + ' vec3(gx1.z,' + ' gy1.z, gz1.' + 'z);\n  vec3 g' + '111 = vec3(g' + 'x1.w, gy1.w,' + ' gz1.w);\n  v' + 'ec4 norm0 = ' + 'taylorInvSqr' + 't(vec4(dot(g' + '000, g000), ' + 'dot(g010, g0' + '10), dot(g10' + '0, g100), do' + 't(g110, g110' + ')));\n  g000 ' + '*= norm0.x;\n' + '  g010 *= no' + 'rm0.') + ('y;\n  g100 *=' + ' norm0.z;\n  ' + 'g110 *= norm' + '0.w;\n  vec4 ' + 'norm1 = tayl' + 'orInvSqrt(ve' + 'c4(dot(g001,' + ' g001), dot(' + 'g011, g011),' + ' dot(g101, g' + '101), dot(g1' + '11, g111)));' + '\n  g001 *= n' + 'orm1.x;\n  g0' + '11 *= norm1.' + 'y;\n  g101 *=' + ' norm1.z;\n  ' + 'g111 *= norm' + '1.w;\n  float' + ' n000 = dot(' + 'g000, Pf0);\n' + '  float n100' + ' = dot(g100,' + ' vec3(Pf1.x,' + ' Pf0.yz));\n ' + ' float n010 ' + '= dot(g010, ' + 'vec3(Pf0.x, ' + 'Pf1.y, Pf0.z' + '));\n  float ' + 'n110 = dot(g' + '110, vec3(Pf' + '1.xy, Pf0.z)' + ');\n  float n' + '001 = dot(g0' + '01, vec3(Pf0' + '.xy, Pf1.z))' + ';\n  float n1' + '01 = dot(g10' + '1, vec3(Pf1.' + 'x, Pf0.y, Pf' + '1.z));\n  flo' + 'at n011 = do' + 't(g011, vec3' + '(Pf0.x, Pf1.' + 'yz));\n  floa' + 't n111 = dot' + '(g111, Pf1);' + '\n  vec3 fade' + '_xyz = fade(' + 'Pf0);\n  vec4' + ' n_z = mix(v' + 'ec4(n000, n1' + '00, n010, n1' + '10), vec4(n0' + '01, n101, n0' + '11, n111), f' + 'ade_xyz.z);\n' + '  vec2 n_yz ' + '= mix(n_z.xy' + ', n_z.zw, fa' + 'de_xyz.y);\n ' + ' float n_xyz' + ' = mix(n_yz.' + 'x, n_yz.y, f' + 'ade_xyz.x);\n' + '  return 2.2' + ' * n_xyz;\n}\n' + '\nfloat laneH' + 'ash(float la' + 'ne) {\n  retu' + 'rn fract(sin' + '(lane * 91.3' + '458 + uSeed ' + '* 17.17) * 4' + '7453.5453);\n' + '}\n\nfloat lob' + 'e(float nh, ' + 'float nl, fl' + 'oat nv, floa' + 't vh, float ' + 'roughness) {' + '\n  float a =' + ' rou') + ('ghness * rou' + 'ghness;\n  fl' + 'oat a2 = a *' + ' a;\n  float ' + 'd = nh * nh ' + '* (a2 - 1.0)' + ' + 1.0;\n  fl' + 'oat distribu' + 'tion = a2 / ' + '(PI * d * d)' + ';\n  float gv' + ' = nl * sqrt' + '(nv * nv * (' + '1.0 - a2) + ' + 'a2);\n  float' + ' gl = nv * s' + 'qrt(nl * nl ' + '* (1.0 - a2)' + ' + a2);\n  fl' + 'oat visibili' + 'ty = 0.5 / m' + 'ax(gv + gl, ' + '0.0001);\n  f' + 'loat fresnel' + ' = 0.028 + 0' + '.972 * pow(1' + '.0 - vh, 5.0' + ');\n  return ' + 'distribution' + ' * visibilit' + 'y * fresnel ' + '* nl;\n}\n\nvec' + '2 glint(floa' + 't lane, vec2' + ' local) {\n  ' + 'float along ' + '= local.y / ' + 'uWave - lane' + 'Hash(lane) *' + ' 60.0;\n  flo' + 'at step = 0.' + '01;\n  float ' + 'slope = (cno' + 'ise(vec3(0.0' + ', along + st' + 'ep, uTime)) ' + '- cnoise(vec' + '3(0.0, along' + ' - step, uTi' + 'me))) / (2.0' + ' * step);\n  ' + 'slope *= 0.2' + ' * uDepth;\n ' + ' float spin ' + '= laneHash(l' + 'ane + 0.37);' + '\n  float til' + 't = ((spin -' + ' 0.5) * 0.5 ' + '+ sin(uTime ' + '* 2.1 + spin' + ' * 6.2831) *' + ' 0.06) * uTw' + 'ist;\n  vec3 ' + 'normal = nor' + 'malize(vec3(' + 'tilt, -slope' + ', 1.0));\n  v' + 'ec3 view = n' + 'ormalize(vec' + '3(-local, uC' + 'amera));\n  f' + 'loat nv = ma' + 'x(dot(normal' + ', view), 0.0' + '001);\n  vec3' + ' light = nor' + 'malize(uLigh' + 't);\n  vec3 h' + 'alfway = nor' + 'malize(light' + ' + view);\n  ' + 'float core =' + ' lob') + ('e(max(dot(no' + 'rmal, halfwa' + 'y), 0.0), ma' + 'x(dot(normal' + ', light), 0.' + '0), nv, max(' + 'dot(view, ha' + 'lfway), 0.0)' + ', uRough);\n ' + ' vec3 fill =' + ' normalize(v' + 'ec3(0.0, -uL' + 'ight.y * 1.2' + '5, uLight.z)' + ');\n  vec3 fi' + 'llHalf = nor' + 'malize(fill ' + '+ view);\n  c' + 'ore += uFill' + ' * lobe(max(' + 'dot(normal, ' + 'fillHalf), 0' + '.0), max(dot' + '(normal, fil' + 'l), 0.0), nv' + ', max(dot(vi' + 'ew, fillHalf' + '), 0.0), uRo' + 'ugh);\n  retu' + 'rn vec2(core' + ', core);\n}\n\n' + 'void main() ' + '{\n  vec2 css' + ' = gl_FragCo' + 'ord.xy * uSc' + 'ale;\n  vec2 ' + 'centered = c' + 'ss - uView *' + ' 0.5;\n  vec2' + ' local = mat' + '2(uTurn.x, -' + 'uTurn.y, uTu' + 'rn.y, uTurn.' + 'x) * centere' + 'd;\n\n  float ' + 'across = loc' + 'al.x / uWidt' + 'h + 0.5;\n  f' + 'loat lane = ' + 'floor(across' + ');\n  float u' + ' = across - ' + 'lane;\n  vec2' + ' value = gli' + 'nt(lane, loc' + 'al);\n\n  floa' + 't pixel = ma' + 'x(uScale.x, ' + 'uScale.y);\n ' + ' float seam ' + '= min(u, 1.0' + ' - u) * uWid' + 'th;\n  if (se' + 'am < pixel *' + ' 1.5) {\n    ' + 'float other ' + '= u < 0.5 ? ' + 'lane - 1.0 :' + ' lane + 1.0;' + '\n    float b' + 'lend = 0.5 *' + ' (1.0 - smoo' + 'thstep(0.0, ' + 'pixel * 1.5,' + ' seam));\n   ' + ' value = mix' + '(value, glin' + 't(other, loc' + 'al), blend);' + '\n  }\n\n  vec2' + ' toPointer =' + ' css - uPoin' + 'ter.xy;\n  fl' + 'oat ') + ('near = exp(-' + 'dot(toPointe' + 'r, toPointer' + ') / (2.0 * u' + 'Pointer.w * ' + 'uPointer.w))' + ' * uPointer.' + 'z;\n  value *' + '= 1.0 + near' + ' * 0.8;\n  fl' + 'oat hot = ma' + 'x(value.y - ' + '0.18, 0.0);\n' + '  outColor =' + ' vec4(value.' + 'x, value.y, ' + 'min(hot, 6.0' + '), 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uResol' + 'ution;\nunifo' + 'rm vec3 uCol' + 'or;\nuniform ' + 'vec3 uInk;\nu' + 'niform float' + ' uGain;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uPres' + 'ence;\nunifor' + 'm float uGra' + 'in;\nuniform ' + 'float uFade;' + '\nuniform flo' + 'at uOpacity;' + '\nuniform flo' + 'at uLightMod' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat random(' + 'vec2 st) {\n ' + ' return frac' + 't(sin(dot(st' + ', vec2(12.98' + '98, 78.233))' + ') * 43758.54' + '53123);\n}\n\nf' + 'loat grainNo' + 'ise(vec2 st)' + ' {\n  vec2 i ' + '= floor(st);' + '\n  vec2 f = ' + 'fract(st);\n ' + ' float a = r' + 'andom(i);\n  ' + 'float b = ra' + 'ndom(i + vec' + '2(1.0, 0.0))' + ';\n  float c ' + '= random(i +' + ' vec2(0.0, 1' + '.0));\n  floa' + 't d = random' + '(i + vec2(1.' + '0, 1.0));\n  ' + 'vec2 u = f *' + ' f * (3.0 - ' + '2.0 * f);\n  ' + 'return mix(a' + ', b, u.x) + ' + '(c - a) * u.' + 'y * (1.0 - u' + '.x) + (d - b' + ') * u.x * u.' + 'y;\n}\n\nvec3 a' + 'cesFilmic(ve' + 'c3 color) {\n' + '  const mat3' + ' inputMatrix' + ' = mat3(\n   ' + ' vec3(0.5971' + '9, 0.07600, ' + '0.02840),\n  ' + '  vec3(0.354' + '58, 0.90834,' + ' 0.13383),\n ' + '   vec3(0.04' + '823, 0.01566' + ', 0.83777)\n ' + ' );\n  const ' + 'mat3 outputM' + 'atrix = mat3' + '(\n    vec3(1' + '.60475, -0.1' + '0208, -0.003' + '27),\n    vec' + '3(-0' + ('.53108, 1.10' + '813, -0.0727' + '6),\n    vec3' + '(-0.07367, -' + '0.00605, 1.0' + '7602)\n  );\n ' + ' color = inp' + 'utMatrix * (' + 'color / 0.6)' + ';\n  vec3 a =' + ' color * (co' + 'lor + 0.0245' + '786) - 0.000' + '090537;\n  ve' + 'c3 b = color' + ' * (0.983729' + ' * color + 0' + '.4329510) + ' + '0.238081;\n  ' + 'color = outp' + 'utMatrix * (' + 'a / b);\n  re' + 'turn clamp(c' + 'olor, 0.0, 1' + '.0);\n}\n\nvec3' + ' toSrgb(vec3' + ' color) {\n  ' + 'return mix(c' + 'olor * 12.92' + ', 1.055 * po' + 'w(color, vec' + '3(1.0 / 2.4)' + ') - 0.055, s' + 'tep(vec3(0.0' + '031308), col' + 'or));\n}\n\nflo' + 'at feather(f' + 'loat x, floa' + 't edge) {\n  ' + 'float t = cl' + 'amp(x / max(' + 'edge, 0.0001' + '), 0.0, 1.0)' + ';\n  return t' + ' * t * t * (' + 't * (t * 6.0' + ' - 15.0) + 1' + '0.0);\n}\n\nvoi' + 'd main() {\n ' + ' vec2 uv = g' + 'l_FragCoord.' + 'xy / uResolu' + 'tion;\n  floa' + 't radiance =' + ' textureLod(' + 'uField, uv, ' + '0.0).r;\n  fl' + 'oat bloom = ' + '0.0;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 2.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 3.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 4.0).b * ' + '0.22;\n  bloo' + 'm += texture' + 'Lod(uField, ' + 'uv, 5.0).b *' + ' 0.18;\n\n  fl' + 'oat hot = te' + 'xtureLod(uFi' + 'eld, uv, 0.0' + ').g;\n  vec3 ' + 'light = uCol' + 'or * (radian' + 'ce + bloom *' + ' uGlow) * uG' + 'ain;') + ('\n  light += ' + 'mix(uColor, ' + 'vec3(1.0), 0' + '.7) * hot * ' + 'hot * 0.12 *' + ' uGain;\n  li' + 'ght *= uPres' + 'ence;\n  vec3' + ' color = toS' + 'rgb(acesFilm' + 'ic(light));\n' + '  color -= g' + 'rainNoise(gl' + '_FragCoord.x' + 'y) / 15.0 * ' + 'uGrain;\n  co' + 'lor = max(co' + 'lor, 0.0);\n\n' + '  float edge' + ' = uFade * 0' + '.5;\n  float ' + 'mask = feath' + 'er(uv.x, edg' + 'e) * feather' + '(1.0 - uv.x,' + ' edge) * fea' + 'ther(uv.y, e' + 'dge) * feath' + 'er(1.0 - uv.' + 'y, edge);\n  ' + 'mask *= uOpa' + 'city;\n  floa' + 't dither = (' + 'random(gl_Fr' + 'agCoord.yx +' + ' 31.7) - 0.5' + ') / 255.0;\n\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  if (uL' + 'ightMode > 0' + '.5) {\n    fl' + 'oat alpha = ' + 'clamp(peak *' + ' 0.9 + dithe' + 'r, 0.0, 1.0)' + ' * mask;\n   ' + ' outColor = ' + 'vec4(uInk * ' + 'alpha, alpha' + ');\n  } else ' + '{\n    color ' + '= clamp(colo' + 'r + dither, ' + '0.0, 1.0) * ' + 'mask;\n    ou' + 'tColor = vec' + '4(color, max' + '(color.r, ma' + 'x(color.g, c' + 'olor.b)));\n ' + ' }\n}'), c = 1.6, l = 1600000, u = (_0x21ef2e, _0xbd8cf5, _0x266733) => Math.min(_0x266733, Math.max(_0xbd8cf5, _0x21ef2e)), d = (_0x4abe98, _0x564e01, _0x519d72) => {
  let _0x44cac2 = _0x4abe98.createShader(_0x564e01);
  return _0x44cac2 ? (_0x4abe98.shaderSource(_0x44cac2, _0x519d72), _0x4abe98['compileShade' + 'r'](_0x44cac2), _0x4abe98['getShaderPar' + 'ameter'](_0x44cac2, _0x4abe98['COMPILE_STAT' + 'US']) ? _0x44cac2: (_0x4abe98.deleteShader(_0x44cac2), null)): null;
}, f = (_0x42c9c3, _0x5267cd) => {
  const _0x11d013 = {
    'AdHvG': function(_0x3347fc, _0x2b424d, _0x123ce6, _0x599fe4) {
      return _0x3347fc(_0x2b424d, _0x123ce6, _0x599fe4);
    }
  };
  let _0x45f5b5 = _0x11d013.AdHvG(d, _0x42c9c3, _0x42c9c3['VERTEX_SHADE' + 'R'], a), _0x26901b = d(_0x42c9c3, _0x42c9c3['FRAGMENT_SHA' + 'DER'], _0x5267cd), _0x47552e = _0x42c9c3['createProgra' + 'm']();
  if (!_0x45f5b5 || !_0x26901b || !_0x47552e) return null;
  if (_0x42c9c3.attachShader(_0x47552e, _0x45f5b5), _0x42c9c3.attachShader(_0x47552e, _0x26901b), _0x42c9c3['bindAttribLo' + 'cation'](_0x47552e, 0, 'aPosition'), _0x42c9c3.linkProgram(_0x47552e), _0x42c9c3.deleteShader(_0x45f5b5), _0x42c9c3.deleteShader(_0x26901b), !_0x42c9c3['getProgramPa' + 'rameter'](_0x47552e, _0x42c9c3.LINK_STATUS)) return _0x42c9c3['deleteProgra' + 'm'](_0x47552e), null;
  let _0x307345 = {}, _0x1da9fc = _0x42c9c3['getProgramPa' + 'rameter'](_0x47552e, _0x42c9c3['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x1910ef = 0; _0x1910ef < _0x1da9fc; _0x1910ef++) {
    let _0x2014d1 = _0x42c9c3['getActiveUni' + 'form'](_0x47552e, _0x1910ef);
    _0x2014d1 && (_0x307345[_0x2014d1.name] = _0x42c9c3['getUniformLo' + 'cation'](_0x47552e, _0x2014d1.name));
  }
  return {
    'program': _0x47552e, 'uniforms': _0x307345
  };
}, p = ({
  color: _0x9e777d = '#ffffff', beamWidth: _0x4d5297 = 140, rotation: _0x5c5aab = 30, speed: _0x37f863 = 1, waveLength: _0x2f9303 = 233, depth: _0x2e1351 = 1, sharpness: _0x54ff52 = 0.6, twist: _0x4f2b80 = 0, fillLight: _0xb71333 = 0.3, glow: _0x1e5e10 = 0.6, brightness: _0x3cec71 = 1.6, variation: _0x3c0d2c = 0, grain: _0x5482b0 = 0.35, quality: _0x3318e1 = 0.75, mouseInteraction: _0x38f97b = !0, mouseStrength: _0x428838 = 1, intro: _0x4138f4 = !0, fade: _0x5f169d = 0, opacity: _0x44dfb7 = 1, lightMode: _0x5df9ec = !1, backgroundColor: _0x5b5ef1, paused: _0x554600 = !1, dpr: _0x49ef44, className: _0x5938d6 = '', style: _0x5777b3, ..._0x5d1f0d
}) => {
  const _0xfce715 = {
    'snvCr': function(_0xa0d8a8, _0x3242bd) {
      return _0xa0d8a8 + _0x3242bd;
    }, 'THDvg': function(_0x2f669f, _0x33da7c) {
      return _0x2f669f * _0x33da7c;
    }, 'dtSXO': function(_0x1a83c1, _0x33be1c) {
      return _0x1a83c1 * _0x33be1c;
    }, 'ePdZu': function(_0x1df35d, _0x1f16ce) {
      return _0x1df35d / _0x1f16ce;
    }, 'JhPNa': function(_0x4807ac, _0x3fa681) {
      return _0x4807ac * _0x3fa681;
    }, 'dRRRp': function(_0x1f450f, _0x3a3344) {
      return _0x1f450f * _0x3a3344;
    }, 'DMkUy': function(_0x19445d, _0x34fd03) {
      return _0x19445d * _0x34fd03;
    }, 'Qjflg': function(_0x163a7a, _0x1f1e4f) {
      return _0x163a7a * _0x1f1e4f;
    }, 'oOyzF': function(_0x59a1b0) {
      return _0x59a1b0();
    }
  };
  let _0x1a7a2a = (0, r.useRef)(null), _0x359876 = (0, r.useRef)(null), _0x142c2a = (0, r.useRef)(null), _0xdf1a70 = {
    'color': String(_0x9e777d), 'beamWidth': Math.max(8, _0x4d5297), 'rotation': _0x5c5aab, 'speed': _0x37f863, 'waveLength': Math.max(20, _0x2f9303), 'depth': Math.max(0, _0x2e1351), 'sharpness': u(_0x54ff52, 0, 1), 'twist': u(_0x4f2b80, 0, 2), 'fillLight': u(_0xb71333, 0, 1.5), 'glow': Math.max(0, _0x1e5e10), 'brightness': Math.max(0, _0x3cec71), 'variation': Number(_0x3c0d2c) || 0, 'grain': Math.max(0, _0x5482b0), 'quality': u(_0x3318e1, 0.25, 1), 'mouseInteraction': _0x38f97b, 'mouseStrength': Math.max(0, _0x428838), 'intro': _0x4138f4, 'fade': u(_0x5f169d, 0, 1), 'opacity': u(_0x44dfb7, 0, 1), 'lightMode': _0x5df9ec, 'paused': _0x554600, 'dpr': _0x49ef44
  }, _0x4639df = (0, r.useRef)(_0xdf1a70);
  return _0x4639df.current = _0xdf1a70, (0, r.useEffect)(() => {
    const _0x2ee218 = {
      'oGfuH': function(_0x3c5b87, _0x6e4435) {
        return _0x3c5b87(_0x6e4435);
      }
    };
    let _0x413170 = _0x1a7a2a.current, _0x451132 = _0x359876.current, _0x23335b = _0x451132?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x413170 || !_0x451132 || !_0x23335b) return;
    let _0x3fbd97 = !!_0x23335b.getExtension('EXT_color_bu' + 'ffer_float'), _0x51355a = f(_0x23335b, o), _0x308312 = f(_0x23335b, s);
    if (!_0x51355a || !_0x308312) return;
    let _0xb69bbd = _0x23335b.createBuffer(), _0x3855a8 = _0x23335b['createVertex' + 'Array']();
    _0x23335b['bindVertexAr' + 'ray'](_0x3855a8), _0x23335b.bindBuffer(_0x23335b.ARRAY_BUFFER, _0xb69bbd), _0x23335b.bufferData(_0x23335b.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x23335b.STATIC_DRAW), _0x23335b['enableVertex' + 'AttribArray'](0), _0x23335b['vertexAttrib' + 'Pointer'](0, 2, _0x23335b.FLOAT, !1, 0, 0);
    let _0x1825d5 = null, _0xb12aae = _0x23335b['createFrameb' + 'uffer'](), _0x3d1daa = {
      'width': 0, 'height': 0
    }, _0x24093d = (_0x575816, _0x8a525b) => {
      if (_0x3d1daa.width === _0x575816 && _0x3d1daa.height === _0x8a525b) return;
      _0x3d1daa.width = _0x575816, _0x3d1daa.height = _0x8a525b, _0x1825d5 && _0x23335b['deleteTextur' + 'e'](_0x1825d5), _0x1825d5 = _0x23335b['createTextur' + 'e'](), _0x23335b.bindTexture(_0x23335b.TEXTURE_2D, _0x1825d5);
      let _0x46ac87 = Math.floor(Math.log2(Math.max(_0x575816, _0x8a525b))) + 1;
      _0x23335b.texStorage2D(_0x23335b.TEXTURE_2D, _0x46ac87, _0x3fbd97 ? _0x23335b.RGBA16F: _0x23335b.RGBA8, _0x575816, _0x8a525b), _0x23335b['texParameter' + 'i'](_0x23335b.TEXTURE_2D, _0x23335b['TEXTURE_MIN_' + 'FILTER'], _0x23335b['LINEAR_MIPMA' + 'P_LINEAR']), _0x23335b['texParameter' + 'i'](_0x23335b.TEXTURE_2D, _0x23335b['TEXTURE_MAG_' + 'FILTER'], _0x23335b.LINEAR), _0x23335b['texParameter' + 'i'](_0x23335b.TEXTURE_2D, _0x23335b['TEXTURE_WRAP' + '_S'], _0x23335b['CLAMP_TO_EDG' + 'E']), _0x23335b['texParameter' + 'i'](_0x23335b.TEXTURE_2D, _0x23335b['TEXTURE_WRAP' + '_T'], _0x23335b['CLAMP_TO_EDG' + 'E']), _0x23335b['bindFramebuf' + 'fer'](_0x23335b.FRAMEBUFFER, _0xb12aae), _0x23335b['framebufferT' + 'exture2D'](_0x23335b.FRAMEBUFFER, _0x23335b['COLOR_ATTACH' + 'MENT0'], _0x23335b.TEXTURE_2D, _0x1825d5, 0);
    }, _0x137fab = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x2ac717 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x251ad0 = new Map(), _0x12f41c = _0x32632d => {
      let _0x27f72d = _0x251ad0.get(_0x32632d);
      if (_0x27f72d) return _0x27f72d;
      let _0x53227c = [1, 1, 1];
      if (_0x137fab) {
        _0x137fab.clearRect(0, 0, 1, 1), _0x137fab.fillStyle = '#ffffff', _0x137fab.fillStyle = _0x32632d, _0x137fab.fillRect(0, 0, 1, 1);
        let[_0x272a02, _0x340c83, _0x520098] = _0x137fab.getImageData(0, 0, 1, 1).data;
        _0x53227c = [_0x272a02, _0x340c83, _0x520098].map(_0x2f6c35 => (_0x2f6c35 / 255)**2.2);
      }
      return _0x251ad0.set(_0x32632d, _0x53227c), _0x53227c;
    }, _0x2990e5 = {
      'width': 1, 'height': 1, 'fieldWidth': 1, 'fieldHeight': 1
    }, _0x482a21 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x1fba69 = {
      'clock': 0, 'intro': _0x4639df.current.intro && !_0x2ac717 ? 0: 1, 'reach': 0, 'x': 0, 'y': 0, 'lightY': 0
    }, _0x5dfe23 = 0, _0x246a04 = 0, _0x9fe027 = !0, _0x4ee35a = () => {
      let _0x2984b3 = _0x4639df.current, _0x12ee2d = _0x1fba69.intro * _0x1fba69.intro * _0x1fba69.intro * _0xfce715.snvCr(_0x1fba69.intro * (_0x1fba69.intro * 6 - 15), 10);
      _0x23335b['bindVertexAr' + 'ray'](_0x3855a8), _0x24093d(_0x2990e5.fieldWidth, _0x2990e5.fieldHeight);
      let _0x261394 = _0x2984b3.rotation * Math.PI / 180, _0x25af0a = (1 - _0x12ee2d) * -9, _0x34fd35 = _0x1fba69.reach * _0x2984b3['mouseStrengt' + 'h'], _0x453128 = _0x51355a.uniforms;
      _0x23335b['bindFramebuf' + 'fer'](_0x23335b.FRAMEBUFFER, _0xb12aae), _0x23335b.viewport(0, 0, _0x3d1daa.width, _0x3d1daa.height), _0x23335b.useProgram(_0x51355a.program), _0x23335b.uniform2f(_0x453128.uView, _0x2990e5.width, _0x2990e5.height), _0x23335b.uniform2f(_0x453128.uScale, _0x2990e5.width / _0x3d1daa.width, _0x2990e5.height / _0x3d1daa.height), _0x23335b.uniform2f(_0x453128.uTurn, Math.cos(_0x261394), Math.sin(_0x261394)), _0x23335b.uniform1f(_0x453128.uTime, _0x1fba69.clock * 0.12 % 289), _0x23335b.uniform1f(_0x453128.uWidth, _0x2984b3.beamWidth), _0x23335b.uniform1f(_0x453128.uWave, _0x2984b3.waveLength), _0x23335b.uniform1f(_0x453128.uDepth, _0x2984b3.depth), _0x23335b.uniform1f(_0x453128.uRough, 0.55 - _0x2984b3.sharpness * 0.5), _0x23335b.uniform1f(_0x453128.uSeed, _0x2984b3.variation), _0x23335b.uniform1f(_0x453128.uTwist, _0x2984b3.twist), _0x23335b.uniform1f(_0x453128.uFill, _0x2984b3.fillLight), _0x23335b.uniform3f(_0x453128.uLight, 0, 3 + _0x25af0a + _0xfce715.THDvg(_0x1fba69.lightY, _0x34fd35), 10), _0x23335b.uniform1f(_0x453128.uCamera, _0xfce715.dtSXO(_0x2990e5.height, 1.866)), _0x23335b.uniform4f(_0x453128.uPointer, _0x1fba69.x, _0x2990e5.height - _0x1fba69.y, _0x34fd35, _0xfce715.dtSXO(Math.max(_0x2990e5.height, _0x2990e5.width), 0.28)), _0x23335b.drawArrays(_0x23335b.TRIANGLES, 0, 3), _0x23335b.bindTexture(_0x23335b.TEXTURE_2D, _0x1825d5), _0x23335b['generateMipm' + 'ap'](_0x23335b.TEXTURE_2D);
      let _0x5c4c7d = _0x308312.uniforms, _0x4b524a = _0x12f41c(_0x2984b3.color), _0x2c1b23 = 0.2126 * _0x4b524a[0] + 0.7152 * _0x4b524a[1] + 0.0722 * _0x4b524a[2], _0x355fc6 = Math.min(1, 0.18 / Math.max(_0x2c1b23, 0.001)), _0x4f46c0 = _0x4b524a.map(_0x57f298 => Math.min(1, _0x57f298 * _0x355fc6)**(1 / 2.2));
      _0x23335b['bindFramebuf' + 'fer'](_0x23335b.FRAMEBUFFER, null), _0x23335b.viewport(0, 0, _0x451132.width, _0x451132.height), _0x23335b.useProgram(_0x308312.program), _0x23335b.uniform2f(_0x5c4c7d.uResolution, _0x451132.width, _0x451132.height), _0x23335b.uniform3fv(_0x5c4c7d.uColor, _0x4b524a), _0x23335b.uniform3fv(_0x5c4c7d.uInk, _0x4f46c0), _0x23335b.uniform1f(_0x5c4c7d.uGain, _0x2984b3.brightness), _0x23335b.uniform1f(_0x5c4c7d.uGlow, _0x2984b3.glow), _0x23335b.uniform1f(_0x5c4c7d.uPresence, _0x12ee2d), _0x23335b.uniform1f(_0x5c4c7d.uGrain, _0x2984b3.grain * 1.75), _0x23335b.uniform1f(_0x5c4c7d.uFade, _0x2984b3.fade), _0x23335b.uniform1f(_0x5c4c7d.uOpacity, _0x2984b3.opacity), _0x23335b.uniform1f(_0x5c4c7d.uLightMode, +!!_0x2984b3.lightMode), _0x23335b['activeTextur' + 'e'](_0x23335b.TEXTURE0), _0x23335b.bindTexture(_0x23335b.TEXTURE_2D, _0x1825d5), _0x23335b.uniform1i(_0x5c4c7d.uField, 0), _0x23335b.drawArrays(_0x23335b.TRIANGLES, 0, 3);
    }, _0x326eb7 = _0x30edda => {
      if (_0x5dfe23 = 0, !_0x9fe027 || document.hidden) return;
      let _0x1a1c79 = _0x4639df.current, _0x2bf71c = _0x246a04 ? Math.min(0.05, (_0x30edda - _0x246a04) / 1000): _0xfce715.ePdZu(1, 60);
      _0x246a04 = _0x30edda;
      let _0x24651e = !_0x1a1c79.paused && !_0x2ac717;
      _0x24651e && (_0x1fba69.clock += _0x2bf71c * _0x1a1c79.speed), !_0x1a1c79.intro || _0x2ac717 ? _0x1fba69.intro = 1: _0x1fba69.intro < 1 && (_0x1fba69.intro = Math.min(1, _0x1fba69.intro + _0x2bf71c / c));
      let _0x226915 = _0x1a1c79['mouseInterac' + 'tion'] && _0x482a21.inside && !_0x2ac717;
      _0x226915 && _0x1fba69.reach < 0.01 && (_0x1fba69.x = _0x482a21.x, _0x1fba69.y = _0x482a21.y);
      let _0x213974 = 1 - Math.exp(-_0x2bf71c * 7);
      _0x1fba69.x += (_0x482a21.x - _0x1fba69.x) * _0x213974, _0x1fba69.y += (_0x482a21.y - _0x1fba69.y) * _0x213974, _0x1fba69.reach += (+!!_0x226915 - _0x1fba69.reach) * (1 - Math.exp(-_0x2bf71c * (_0x226915 ? 3.2: 1.8)));
      let _0x336d65 = _0xfce715.THDvg(_0x1a1c79.rotation, Math.PI) / 180, _0x508718 = _0x1fba69.x - _0x2990e5.width / 2, _0x52ba2f = _0x2990e5.height / 2 - _0x1fba69.y, _0x488ebb = -Math.sin(_0x336d65) * _0x508718 + _0xfce715.JhPNa(Math.cos(_0x336d65), _0x52ba2f);
      _0x1fba69.lightY = u(_0xfce715.THDvg(_0x488ebb / (_0x2990e5.height * 0.5), 3), -4, 4), _0x4ee35a();
      let _0x5ebf0c = _0x1fba69.intro < 1 || Math.abs(+!!_0x226915 - _0x1fba69.reach) > 0.002 || Math.abs(_0x482a21.x - _0x1fba69.x) + Math.abs(_0x482a21.y - _0x1fba69.y) > 0.3;
      _0x24651e || _0x5ebf0c ? _0x5dfe23 = requestAnimationFrame(_0x326eb7): _0x246a04 = 0;
    }, _0x9e86fb = () => {
      !_0x5dfe23 && _0x9fe027 && !document.hidden && (_0x5dfe23 = requestAnimationFrame(_0x326eb7));
    }, _0x158724 = () => {
      let _0x292eb2 = _0x4639df.current, _0x139798 = Math.max(1, _0x413170.clientWidth), _0x29b514 = Math.max(1, _0x413170.clientHeight), _0x31ed90 = Math.min(_0x292eb2.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x2990e5.width = _0x139798, _0x2990e5.height = _0x29b514, _0x451132.width = Math.max(1, Math.round(_0xfce715.dRRRp(_0x139798, _0x31ed90))), _0x451132.height = Math.max(1, Math.round(_0x29b514 * _0x31ed90));
      let _0x1aa890 = _0x292eb2.quality * _0x31ed90;
      _0xfce715.JhPNa(_0xfce715.DMkUy(_0xfce715.Qjflg(_0x139798, _0x29b514), _0x1aa890), _0x1aa890) > l && (_0x1aa890 = Math.sqrt(l / (_0x139798 * _0x29b514))), _0x2990e5.fieldWidth = Math.max(1, Math.round(_0x139798 * _0x1aa890)), _0x2990e5.fieldHeight = Math.max(1, Math.round(_0x29b514 * _0x1aa890)), _0x5dfe23 || _0x4ee35a(), _0x9e86fb();
    }, _0x33e670 = _0x189695 => {
      let _0x3b18ea = _0x413170['getBoundingC' + 'lientRect']();
      _0x482a21.x = _0x189695.clientX - _0x3b18ea.left, _0x482a21.y = _0x189695.clientY - _0x3b18ea.top, _0x482a21.inside = _0x482a21.x >= 0 && _0x482a21.y >= 0 && _0x482a21.x <= _0x3b18ea.width && _0x482a21.y <= _0x3b18ea.height, _0x9e86fb();
    }, _0x5aeeff = () => {
      _0x482a21.inside = !1, _0x9e86fb();
    }, _0x420a73 = () => {
      _0x246a04 = 0, _0x9e86fb();
    }, _0x868eb1 = new ResizeObserver(_0x158724);
    _0x868eb1.observe(_0x413170);
    let _0x1735dc = new IntersectionObserver(_0x53b301 => {
      _0x9fe027 = _0x53b301.some(_0x19cb59 => _0x19cb59['isIntersecti' + 'ng']), _0x9fe027 && (_0x246a04 = 0, _0x9e86fb());
    });
    _0x1735dc.observe(_0x413170), window['addEventList' + 'ener']('pointermove', _0x33e670, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x5aeeff), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x420a73), _0xfce715.oOyzF(_0x158724);
    let _0x1d8160 = _0x4639df.current.quality, _0xa095dc = _0x4639df.current.dpr;
    return _0x142c2a.current = () => {
      let _0x1c7dd3 = _0x4639df.current;
      if (_0x1c7dd3.quality !== _0x1d8160 || _0x1c7dd3.dpr !== _0xa095dc) {
        _0x1d8160 = _0x1c7dd3.quality, _0xa095dc = _0x1c7dd3.dpr, _0x158724();
        return;
      }
      _0x5dfe23 || _0x4ee35a(), _0x9e86fb();
    }, () => {
      _0x2ee218.oGfuH(cancelAnimationFrame, _0x5dfe23), _0x142c2a.current = null, _0x868eb1.disconnect(), _0x1735dc.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x33e670), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x5aeeff), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x420a73), _0x1825d5 && _0x23335b['deleteTextur' + 'e'](_0x1825d5), _0x23335b['deleteFrameb' + 'uffer'](_0xb12aae), _0x23335b['deleteProgra' + 'm'](_0x51355a.program), _0x23335b['deleteProgra' + 'm'](_0x308312.program), _0x23335b.deleteBuffer(_0xb69bbd), _0x23335b['deleteVertex' + 'Array'](_0x3855a8), _0x23335b.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x142c2a.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x1a7a2a, 'className': 'beams-contai' + 'ner' + (_0x5938d6 ? ' ' + _0x5938d6: ''), 'style': _0x5b5ef1 ? {
      'background': _0x5b5ef1, ..._0x5777b3
    }
    : _0x5777b3, ..._0x5d1f0d, 'children': (0, i.jsx)(_0x22518d, {
      'canvasRef': _0x359876, 'className': 'beams-canvas'
    })
  });
};
export {
  p as Beams, p as default
};

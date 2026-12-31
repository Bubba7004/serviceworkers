import {
  r as _0x201720, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x1c3cb6
}
from './shell-Cuk7I4Qz.js';
var r = _0x201720(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm vec2 uTu' + 'rn;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uWidth;\nu' + 'niform float' + ' uWave;\nunif' + 'orm float uD' + 'epth;\nunifor' + 'm float uRou' + 'gh;\nuniform ' + 'float uSeed;' + '\nuniform flo' + 'at uTwist;\nu' + 'niform vec3 ' + 'uLight;\nunif' + 'orm float uF' + 'ill;\nuniform' + ' float uCame' + 'ra;\nuniform ' + 'vec4 uPointe' + 'r;\nout vec4 ' + 'outColor;\n\nc' + 'onst float P' + 'I = 3.141592' + '653589793;\n\n' + 'vec4 permute' + '(vec4 x) {\n ' + ' return mod(' + '((x * 34.0) ' + '+ 1.0) * x, ' + '289.0);\n}\n\nv' + 'ec4 taylorIn' + 'vSqrt(vec4 r' + ') {\n  return' + ' 1.792842914' + '00159 - 0.85' + '373472095314' + ' * r;\n}\n\nvec' + '3 fade(vec3 ' + 't) {\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'float cnoise' + '(vec3 P) {\n ' + ' vec3 Pi0 = ' + 'floor(P);\n  ' + 'vec3 Pi1 = P' + 'i0 + vec3(1.' + '0);\n  Pi0 = ' + 'mod(Pi0, 289' + '.0);\n  Pi1 =' + ' mod(Pi1, 28' + '9.0);\n  vec3' + ' Pf0 = fract' + '(P);\n  vec3 ' + 'Pf1 = Pf0 - ' + 'vec3(1.0);\n ' + ' vec4 ix = v' + 'ec4(Pi0.x, P' + 'i1.x, Pi0.x,' + ' Pi1.x);\n  v' + 'ec4 iy = vec' + '4(Pi0.yy, Pi' + '1.yy);\n  vec' + '4 iz0 = Pi0.' + 'zzzz;\n  vec4' + ' iz1 = Pi1.z' + 'zzz;\n  vec4 ' + 'ixy = permut' + 'e(permute(ix' + ') + iy);\n  v' + 'ec4 ixy0 = p' + 'ermute(ixy +' + ' iz0' + (');\n  vec4 ix' + 'y1 = permute' + '(ixy + iz1);' + '\n  vec4 gx0 ' + '= ixy0 / 7.0' + ';\n  vec4 gy0' + ' = fract(flo' + 'or(gx0) / 7.' + '0) - 0.5;\n  ' + 'gx0 = fract(' + 'gx0);\n  vec4' + ' gz0 = vec4(' + '0.5) - abs(g' + 'x0) - abs(gy' + '0);\n  vec4 s' + 'z0 = step(gz' + '0, vec4(0.0)' + ');\n  gx0 -= ' + 'sz0 * (step(' + '0.0, gx0) - ' + '0.5);\n  gy0 ' + '-= sz0 * (st' + 'ep(0.0, gy0)' + ' - 0.5);\n  v' + 'ec4 gx1 = ix' + 'y1 / 7.0;\n  ' + 'vec4 gy1 = f' + 'ract(floor(g' + 'x1) / 7.0) -' + ' 0.5;\n  gx1 ' + '= fract(gx1)' + ';\n  vec4 gz1' + ' = vec4(0.5)' + ' - abs(gx1) ' + '- abs(gy1);\n' + '  vec4 sz1 =' + ' step(gz1, v' + 'ec4(0.0));\n ' + ' gx1 -= sz1 ' + '* (step(0.0,' + ' gx1) - 0.5)' + ';\n  gy1 -= s' + 'z1 * (step(0' + '.0, gy1) - 0' + '.5);\n  vec3 ' + 'g000 = vec3(' + 'gx0.x, gy0.x' + ', gz0.x);\n  ' + 'vec3 g100 = ' + 'vec3(gx0.y, ' + 'gy0.y, gz0.y' + ');\n  vec3 g0' + '10 = vec3(gx' + '0.z, gy0.z, ' + 'gz0.z);\n  ve' + 'c3 g110 = ve' + 'c3(gx0.w, gy' + '0.w, gz0.w);' + '\n  vec3 g001' + ' = vec3(gx1.' + 'x, gy1.x, gz' + '1.x);\n  vec3' + ' g101 = vec3' + '(gx1.y, gy1.' + 'y, gz1.y);\n ' + ' vec3 g011 =' + ' vec3(gx1.z,' + ' gy1.z, gz1.' + 'z);\n  vec3 g' + '111 = vec3(g' + 'x1.w, gy1.w,' + ' gz1.w);\n  v' + 'ec4 norm0 = ' + 'taylorInvSqr' + 't(vec4(dot(g' + '000, g000), ' + 'dot(g010, g0' + '10), dot(g10' + '0, g100), do' + 't(g110, g110' + ')));\n  g000 ' + '*= norm0.x;\n' + '  g010 *= no' + 'rm0.') + ('y;\n  g100 *=' + ' norm0.z;\n  ' + 'g110 *= norm' + '0.w;\n  vec4 ' + 'norm1 = tayl' + 'orInvSqrt(ve' + 'c4(dot(g001,' + ' g001), dot(' + 'g011, g011),' + ' dot(g101, g' + '101), dot(g1' + '11, g111)));' + '\n  g001 *= n' + 'orm1.x;\n  g0' + '11 *= norm1.' + 'y;\n  g101 *=' + ' norm1.z;\n  ' + 'g111 *= norm' + '1.w;\n  float' + ' n000 = dot(' + 'g000, Pf0);\n' + '  float n100' + ' = dot(g100,' + ' vec3(Pf1.x,' + ' Pf0.yz));\n ' + ' float n010 ' + '= dot(g010, ' + 'vec3(Pf0.x, ' + 'Pf1.y, Pf0.z' + '));\n  float ' + 'n110 = dot(g' + '110, vec3(Pf' + '1.xy, Pf0.z)' + ');\n  float n' + '001 = dot(g0' + '01, vec3(Pf0' + '.xy, Pf1.z))' + ';\n  float n1' + '01 = dot(g10' + '1, vec3(Pf1.' + 'x, Pf0.y, Pf' + '1.z));\n  flo' + 'at n011 = do' + 't(g011, vec3' + '(Pf0.x, Pf1.' + 'yz));\n  floa' + 't n111 = dot' + '(g111, Pf1);' + '\n  vec3 fade' + '_xyz = fade(' + 'Pf0);\n  vec4' + ' n_z = mix(v' + 'ec4(n000, n1' + '00, n010, n1' + '10), vec4(n0' + '01, n101, n0' + '11, n111), f' + 'ade_xyz.z);\n' + '  vec2 n_yz ' + '= mix(n_z.xy' + ', n_z.zw, fa' + 'de_xyz.y);\n ' + ' float n_xyz' + ' = mix(n_yz.' + 'x, n_yz.y, f' + 'ade_xyz.x);\n' + '  return 2.2' + ' * n_xyz;\n}\n' + '\nfloat laneH' + 'ash(float la' + 'ne) {\n  retu' + 'rn fract(sin' + '(lane * 91.3' + '458 + uSeed ' + '* 17.17) * 4' + '7453.5453);\n' + '}\n\nfloat lob' + 'e(float nh, ' + 'float nl, fl' + 'oat nv, floa' + 't vh, float ' + 'roughness) {' + '\n  float a =' + ' rou') + ('ghness * rou' + 'ghness;\n  fl' + 'oat a2 = a *' + ' a;\n  float ' + 'd = nh * nh ' + '* (a2 - 1.0)' + ' + 1.0;\n  fl' + 'oat distribu' + 'tion = a2 / ' + '(PI * d * d)' + ';\n  float gv' + ' = nl * sqrt' + '(nv * nv * (' + '1.0 - a2) + ' + 'a2);\n  float' + ' gl = nv * s' + 'qrt(nl * nl ' + '* (1.0 - a2)' + ' + a2);\n  fl' + 'oat visibili' + 'ty = 0.5 / m' + 'ax(gv + gl, ' + '0.0001);\n  f' + 'loat fresnel' + ' = 0.028 + 0' + '.972 * pow(1' + '.0 - vh, 5.0' + ');\n  return ' + 'distribution' + ' * visibilit' + 'y * fresnel ' + '* nl;\n}\n\nvec' + '2 glint(floa' + 't lane, vec2' + ' local) {\n  ' + 'float along ' + '= local.y / ' + 'uWave - lane' + 'Hash(lane) *' + ' 60.0;\n  flo' + 'at step = 0.' + '01;\n  float ' + 'slope = (cno' + 'ise(vec3(0.0' + ', along + st' + 'ep, uTime)) ' + '- cnoise(vec' + '3(0.0, along' + ' - step, uTi' + 'me))) / (2.0' + ' * step);\n  ' + 'slope *= 0.2' + ' * uDepth;\n ' + ' float spin ' + '= laneHash(l' + 'ane + 0.37);' + '\n  float til' + 't = ((spin -' + ' 0.5) * 0.5 ' + '+ sin(uTime ' + '* 2.1 + spin' + ' * 6.2831) *' + ' 0.06) * uTw' + 'ist;\n  vec3 ' + 'normal = nor' + 'malize(vec3(' + 'tilt, -slope' + ', 1.0));\n  v' + 'ec3 view = n' + 'ormalize(vec' + '3(-local, uC' + 'amera));\n  f' + 'loat nv = ma' + 'x(dot(normal' + ', view), 0.0' + '001);\n  vec3' + ' light = nor' + 'malize(uLigh' + 't);\n  vec3 h' + 'alfway = nor' + 'malize(light' + ' + view);\n  ' + 'float core =' + ' lob') + ('e(max(dot(no' + 'rmal, halfwa' + 'y), 0.0), ma' + 'x(dot(normal' + ', light), 0.' + '0), nv, max(' + 'dot(view, ha' + 'lfway), 0.0)' + ', uRough);\n ' + ' vec3 fill =' + ' normalize(v' + 'ec3(0.0, -uL' + 'ight.y * 1.2' + '5, uLight.z)' + ');\n  vec3 fi' + 'llHalf = nor' + 'malize(fill ' + '+ view);\n  c' + 'ore += uFill' + ' * lobe(max(' + 'dot(normal, ' + 'fillHalf), 0' + '.0), max(dot' + '(normal, fil' + 'l), 0.0), nv' + ', max(dot(vi' + 'ew, fillHalf' + '), 0.0), uRo' + 'ugh);\n  retu' + 'rn vec2(core' + ', core);\n}\n\n' + 'void main() ' + '{\n  vec2 css' + ' = gl_FragCo' + 'ord.xy * uSc' + 'ale;\n  vec2 ' + 'centered = c' + 'ss - uView *' + ' 0.5;\n  vec2' + ' local = mat' + '2(uTurn.x, -' + 'uTurn.y, uTu' + 'rn.y, uTurn.' + 'x) * centere' + 'd;\n\n  float ' + 'across = loc' + 'al.x / uWidt' + 'h + 0.5;\n  f' + 'loat lane = ' + 'floor(across' + ');\n  float u' + ' = across - ' + 'lane;\n  vec2' + ' value = gli' + 'nt(lane, loc' + 'al);\n\n  floa' + 't pixel = ma' + 'x(uScale.x, ' + 'uScale.y);\n ' + ' float seam ' + '= min(u, 1.0' + ' - u) * uWid' + 'th;\n  if (se' + 'am < pixel *' + ' 1.5) {\n    ' + 'float other ' + '= u < 0.5 ? ' + 'lane - 1.0 :' + ' lane + 1.0;' + '\n    float b' + 'lend = 0.5 *' + ' (1.0 - smoo' + 'thstep(0.0, ' + 'pixel * 1.5,' + ' seam));\n   ' + ' value = mix' + '(value, glin' + 't(other, loc' + 'al), blend);' + '\n  }\n\n  vec2' + ' toPointer =' + ' css - uPoin' + 'ter.xy;\n  fl' + 'oat ') + ('near = exp(-' + 'dot(toPointe' + 'r, toPointer' + ') / (2.0 * u' + 'Pointer.w * ' + 'uPointer.w))' + ' * uPointer.' + 'z;\n  value *' + '= 1.0 + near' + ' * 0.8;\n  fl' + 'oat hot = ma' + 'x(value.y - ' + '0.18, 0.0);\n' + '  outColor =' + ' vec4(value.' + 'x, value.y, ' + 'min(hot, 6.0' + '), 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uResol' + 'ution;\nunifo' + 'rm vec3 uCol' + 'or;\nuniform ' + 'vec3 uInk;\nu' + 'niform float' + ' uGain;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uPres' + 'ence;\nunifor' + 'm float uGra' + 'in;\nuniform ' + 'float uFade;' + '\nuniform flo' + 'at uOpacity;' + '\nuniform flo' + 'at uLightMod' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat random(' + 'vec2 st) {\n ' + ' return frac' + 't(sin(dot(st' + ', vec2(12.98' + '98, 78.233))' + ') * 43758.54' + '53123);\n}\n\nf' + 'loat grainNo' + 'ise(vec2 st)' + ' {\n  vec2 i ' + '= floor(st);' + '\n  vec2 f = ' + 'fract(st);\n ' + ' float a = r' + 'andom(i);\n  ' + 'float b = ra' + 'ndom(i + vec' + '2(1.0, 0.0))' + ';\n  float c ' + '= random(i +' + ' vec2(0.0, 1' + '.0));\n  floa' + 't d = random' + '(i + vec2(1.' + '0, 1.0));\n  ' + 'vec2 u = f *' + ' f * (3.0 - ' + '2.0 * f);\n  ' + 'return mix(a' + ', b, u.x) + ' + '(c - a) * u.' + 'y * (1.0 - u' + '.x) + (d - b' + ') * u.x * u.' + 'y;\n}\n\nvec3 a' + 'cesFilmic(ve' + 'c3 color) {\n' + '  const mat3' + ' inputMatrix' + ' = mat3(\n   ' + ' vec3(0.5971' + '9, 0.07600, ' + '0.02840),\n  ' + '  vec3(0.354' + '58, 0.90834,' + ' 0.13383),\n ' + '   vec3(0.04' + '823, 0.01566' + ', 0.83777)\n ' + ' );\n  const ' + 'mat3 outputM' + 'atrix = mat3' + '(\n    vec3(1' + '.60475, -0.1' + '0208, -0.003' + '27),\n    vec' + '3(-0' + ('.53108, 1.10' + '813, -0.0727' + '6),\n    vec3' + '(-0.07367, -' + '0.00605, 1.0' + '7602)\n  );\n ' + ' color = inp' + 'utMatrix * (' + 'color / 0.6)' + ';\n  vec3 a =' + ' color * (co' + 'lor + 0.0245' + '786) - 0.000' + '090537;\n  ve' + 'c3 b = color' + ' * (0.983729' + ' * color + 0' + '.4329510) + ' + '0.238081;\n  ' + 'color = outp' + 'utMatrix * (' + 'a / b);\n  re' + 'turn clamp(c' + 'olor, 0.0, 1' + '.0);\n}\n\nvec3' + ' toSrgb(vec3' + ' color) {\n  ' + 'return mix(c' + 'olor * 12.92' + ', 1.055 * po' + 'w(color, vec' + '3(1.0 / 2.4)' + ') - 0.055, s' + 'tep(vec3(0.0' + '031308), col' + 'or));\n}\n\nflo' + 'at feather(f' + 'loat x, floa' + 't edge) {\n  ' + 'float t = cl' + 'amp(x / max(' + 'edge, 0.0001' + '), 0.0, 1.0)' + ';\n  return t' + ' * t * t * (' + 't * (t * 6.0' + ' - 15.0) + 1' + '0.0);\n}\n\nvoi' + 'd main() {\n ' + ' vec2 uv = g' + 'l_FragCoord.' + 'xy / uResolu' + 'tion;\n  floa' + 't radiance =' + ' textureLod(' + 'uField, uv, ' + '0.0).r;\n  fl' + 'oat bloom = ' + '0.0;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 2.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 3.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 4.0).b * ' + '0.22;\n  bloo' + 'm += texture' + 'Lod(uField, ' + 'uv, 5.0).b *' + ' 0.18;\n\n  fl' + 'oat hot = te' + 'xtureLod(uFi' + 'eld, uv, 0.0' + ').g;\n  vec3 ' + 'light = uCol' + 'or * (radian' + 'ce + bloom *' + ' uGlow) * uG' + 'ain;') + ('\n  light += ' + 'mix(uColor, ' + 'vec3(1.0), 0' + '.7) * hot * ' + 'hot * 0.12 *' + ' uGain;\n  li' + 'ght *= uPres' + 'ence;\n  vec3' + ' color = toS' + 'rgb(acesFilm' + 'ic(light));\n' + '  color -= g' + 'rainNoise(gl' + '_FragCoord.x' + 'y) / 15.0 * ' + 'uGrain;\n  co' + 'lor = max(co' + 'lor, 0.0);\n\n' + '  float edge' + ' = uFade * 0' + '.5;\n  float ' + 'mask = feath' + 'er(uv.x, edg' + 'e) * feather' + '(1.0 - uv.x,' + ' edge) * fea' + 'ther(uv.y, e' + 'dge) * feath' + 'er(1.0 - uv.' + 'y, edge);\n  ' + 'mask *= uOpa' + 'city;\n  floa' + 't dither = (' + 'random(gl_Fr' + 'agCoord.yx +' + ' 31.7) - 0.5' + ') / 255.0;\n\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  if (uL' + 'ightMode > 0' + '.5) {\n    fl' + 'oat alpha = ' + 'clamp(peak *' + ' 0.9 + dithe' + 'r, 0.0, 1.0)' + ' * mask;\n   ' + ' outColor = ' + 'vec4(uInk * ' + 'alpha, alpha' + ');\n  } else ' + '{\n    color ' + '= clamp(colo' + 'r + dither, ' + '0.0, 1.0) * ' + 'mask;\n    ou' + 'tColor = vec' + '4(color, max' + '(color.r, ma' + 'x(color.g, c' + 'olor.b)));\n ' + ' }\n}'), c = 1.6, l = 1600000, u = (_0x560de6, _0x2856df, _0x6b8294) => Math.min(_0x6b8294, Math.max(_0x2856df, _0x560de6)), d = (_0x440a42, _0x9a67e0, _0x312dba) => {
  let _0x1179bf = _0x440a42.createShader(_0x9a67e0);
  return _0x1179bf ? (_0x440a42.shaderSource(_0x1179bf, _0x312dba), _0x440a42['compileShade' + 'r'](_0x1179bf), _0x440a42['getShaderPar' + 'ameter'](_0x1179bf, _0x440a42['COMPILE_STAT' + 'US']) ? _0x1179bf: (_0x440a42.deleteShader(_0x1179bf), null)): null;
}, f = (_0x3cf2ca, _0x4653f3) => {
  const _0x5f08b4 = {
    'suJxe': function(_0x31c06b, _0x2ac611) {
      return _0x31c06b < _0x2ac611;
    }
  };
  let _0x46a5d7 = d(_0x3cf2ca, _0x3cf2ca['VERTEX_SHADE' + 'R'], a), _0x506443 = d(_0x3cf2ca, _0x3cf2ca['FRAGMENT_SHA' + 'DER'], _0x4653f3), _0x200efb = _0x3cf2ca['createProgra' + 'm']();
  if (!_0x46a5d7 || !_0x506443 || !_0x200efb) return null;
  if (_0x3cf2ca.attachShader(_0x200efb, _0x46a5d7), _0x3cf2ca.attachShader(_0x200efb, _0x506443), _0x3cf2ca['bindAttribLo' + 'cation'](_0x200efb, 0, 'aPosition'), _0x3cf2ca.linkProgram(_0x200efb), _0x3cf2ca.deleteShader(_0x46a5d7), _0x3cf2ca.deleteShader(_0x506443), !_0x3cf2ca['getProgramPa' + 'rameter'](_0x200efb, _0x3cf2ca.LINK_STATUS)) return _0x3cf2ca['deleteProgra' + 'm'](_0x200efb), null;
  let _0x3a6ef5 = {}, _0x3af24a = _0x3cf2ca['getProgramPa' + 'rameter'](_0x200efb, _0x3cf2ca['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x27f655 = 0; _0x5f08b4.suJxe(_0x27f655, _0x3af24a); _0x27f655++) {
    let _0x887ceb = _0x3cf2ca['getActiveUni' + 'form'](_0x200efb, _0x27f655);
    _0x887ceb && (_0x3a6ef5[_0x887ceb.name] = _0x3cf2ca['getUniformLo' + 'cation'](_0x200efb, _0x887ceb.name));
  }
  return {
    'program': _0x200efb, 'uniforms': _0x3a6ef5
  };
}, p = ({
  color: _0xb2ccfe = '#ffffff', beamWidth: _0x15695b = 140, rotation: _0x47c82b = 30, speed: _0x3cbe97 = 1, waveLength: _0x59313b = 233, depth: _0x596a5f = 1, sharpness: _0x28f036 = 0.6, twist: _0x5a396d = 0, fillLight: _0x5113a5 = 0.3, glow: _0x5b9d33 = 0.6, brightness: _0x528b50 = 1.6, variation: _0x3b4028 = 0, grain: _0x5f312f = 0.35, quality: _0x5d79e1 = 0.75, mouseInteraction: _0x31a2eb = !0, mouseStrength: _0x332dcb = 1, intro: _0x392953 = !0, fade: _0x477696 = 0, opacity: _0x2a9f5f = 1, lightMode: _0x3b55dc = !1, backgroundColor: _0x3ace15, paused: _0x29e667 = !1, dpr: _0x52e355, className: _0x4f981e = '', style: _0x4deeac, ..._0x5c13a5
}) => {
  const _0x3c51b0 = {
    'iCtXv': function(_0x485d09) {
      return _0x485d09();
    }, 'YzffQ': function(_0x7ef74e, _0x14cb8a) {
      return _0x7ef74e * _0x14cb8a;
    }, 'tYOaF': function(_0x2ddd3c, _0x237b07) {
      return _0x2ddd3c && _0x237b07;
    }, 'LzQeT': function(_0x16c0f0, _0x141014, _0x55faf0) {
      return _0x16c0f0(_0x141014, _0x55faf0);
    }, 'ZuvbF': function(_0x46f09c, _0x1b63d2) {
      return _0x46f09c(_0x1b63d2);
    }, 'ZmQAP': function(_0x566812, _0x4223bb, _0x3a0f4b, _0x2c8b77) {
      return _0x566812(_0x4223bb, _0x3a0f4b, _0x2c8b77);
    }
  };
  let _0x217ece = (0, r.useRef)(null), _0x10a821 = (0, r.useRef)(null), _0x28bedc = (0, r.useRef)(null), _0x170dcd = {
    'color': _0x3c51b0.ZuvbF(String, _0xb2ccfe), 'beamWidth': Math.max(8, _0x15695b), 'rotation': _0x47c82b, 'speed': _0x3cbe97, 'waveLength': Math.max(20, _0x59313b), 'depth': Math.max(0, _0x596a5f), 'sharpness': u(_0x28f036, 0, 1), 'twist': u(_0x5a396d, 0, 2), 'fillLight': u(_0x5113a5, 0, 1.5), 'glow': Math.max(0, _0x5b9d33), 'brightness': Math.max(0, _0x528b50), 'variation': Number(_0x3b4028) || 0, 'grain': Math.max(0, _0x5f312f), 'quality': u(_0x5d79e1, 0.25, 1), 'mouseInteraction': _0x31a2eb, 'mouseStrength': Math.max(0, _0x332dcb), 'intro': _0x392953, 'fade': u(_0x477696, 0, 1), 'opacity': _0x3c51b0.ZmQAP(u, _0x2a9f5f, 0, 1), 'lightMode': _0x3b55dc, 'paused': _0x29e667, 'dpr': _0x52e355
  }, _0x5dd343 = (0, r.useRef)(_0x170dcd);
  return _0x5dd343.current = _0x170dcd, (0, r.useEffect)(() => {
    const _0x2694d0 = {
      'uTmJS': function(_0x403fa6, _0x40aaa6) {
        return _0x403fa6 === _0x40aaa6;
      }, 'AhRtu': function(_0x56c96c, _0x1c83c1) {
        return _0x3c51b0.YzffQ(_0x56c96c, _0x1c83c1);
      }, 'qQYEG': function(_0x87fa7f, _0x4d96cf) {
        return _0x87fa7f * _0x4d96cf;
      }, 'hAzpE': function(_0x649fb0, _0x401f39) {
        return _0x649fb0 * _0x401f39;
      }, 'fbyue': function(_0x325526, _0x1e2c39) {
        return _0x325526 / _0x1e2c39;
      }, 'BuIvl': function(_0x2640a0, _0x338627) {
        return _0x2640a0 * _0x338627;
      }, 'zLHDX': function(_0x55629d, _0x33537f, _0x460ab7, _0xa44d20) {
        return _0x55629d(_0x33537f, _0x460ab7, _0xa44d20);
      }, 'GIObr': function(_0x1fd8b3, _0x4b666c) {
        return _0x1fd8b3 > _0x4b666c;
      }, 'wLhuS': function(_0xfffbfb, _0x433da3) {
        return _0x3c51b0.tYOaF(_0xfffbfb, _0x433da3);
      }, 'ucpJq': function(_0x53e855, _0x3a2dad) {
        return _0x53e855 > _0x3a2dad;
      }, 'uCCuL': function(_0x5e69cf) {
        return _0x5e69cf();
      }
    };
    let _0x5c50b2 = _0x217ece.current, _0x235a79 = _0x10a821.current, _0x42a7e4 = _0x235a79?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x5c50b2 || !_0x235a79 || !_0x42a7e4) return;
    let _0x424047 = !!_0x42a7e4.getExtension('EXT_color_bu' + 'ffer_float'), _0x284c81 = f(_0x42a7e4, o), _0x2307e7 = _0x3c51b0.LzQeT(f, _0x42a7e4, s);
    if (!_0x284c81 || !_0x2307e7) return;
    let _0x2888e4 = _0x42a7e4.createBuffer(), _0x4a6bbf = _0x42a7e4['createVertex' + 'Array']();
    _0x42a7e4['bindVertexAr' + 'ray'](_0x4a6bbf), _0x42a7e4.bindBuffer(_0x42a7e4.ARRAY_BUFFER, _0x2888e4), _0x42a7e4.bufferData(_0x42a7e4.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x42a7e4.STATIC_DRAW), _0x42a7e4['enableVertex' + 'AttribArray'](0), _0x42a7e4['vertexAttrib' + 'Pointer'](0, 2, _0x42a7e4.FLOAT, !1, 0, 0);
    let _0x2a2af1 = null, _0x122f86 = _0x42a7e4['createFrameb' + 'uffer'](), _0x1f95ca = {
      'width': 0, 'height': 0
    }, _0x531cd2 = (_0x497c4b, _0x37195e) => {
      if (_0x2694d0.uTmJS(_0x1f95ca.width, _0x497c4b) && _0x1f95ca.height === _0x37195e) return;
      _0x1f95ca.width = _0x497c4b, _0x1f95ca.height = _0x37195e, _0x2a2af1 && _0x42a7e4['deleteTextur' + 'e'](_0x2a2af1), _0x2a2af1 = _0x42a7e4['createTextur' + 'e'](), _0x42a7e4.bindTexture(_0x42a7e4.TEXTURE_2D, _0x2a2af1);
      let _0x1abf42 = Math.floor(Math.log2(Math.max(_0x497c4b, _0x37195e))) + 1;
      _0x42a7e4.texStorage2D(_0x42a7e4.TEXTURE_2D, _0x1abf42, _0x424047 ? _0x42a7e4.RGBA16F: _0x42a7e4.RGBA8, _0x497c4b, _0x37195e), _0x42a7e4['texParameter' + 'i'](_0x42a7e4.TEXTURE_2D, _0x42a7e4['TEXTURE_MIN_' + 'FILTER'], _0x42a7e4['LINEAR_MIPMA' + 'P_LINEAR']), _0x42a7e4['texParameter' + 'i'](_0x42a7e4.TEXTURE_2D, _0x42a7e4['TEXTURE_MAG_' + 'FILTER'], _0x42a7e4.LINEAR), _0x42a7e4['texParameter' + 'i'](_0x42a7e4.TEXTURE_2D, _0x42a7e4['TEXTURE_WRAP' + '_S'], _0x42a7e4['CLAMP_TO_EDG' + 'E']), _0x42a7e4['texParameter' + 'i'](_0x42a7e4.TEXTURE_2D, _0x42a7e4['TEXTURE_WRAP' + '_T'], _0x42a7e4['CLAMP_TO_EDG' + 'E']), _0x42a7e4['bindFramebuf' + 'fer'](_0x42a7e4.FRAMEBUFFER, _0x122f86), _0x42a7e4['framebufferT' + 'exture2D'](_0x42a7e4.FRAMEBUFFER, _0x42a7e4['COLOR_ATTACH' + 'MENT0'], _0x42a7e4.TEXTURE_2D, _0x2a2af1, 0);
    }, _0x4919cd = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x209d18 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x4577c2 = new Map(), _0x28ae12 = _0x81ec43 => {
      let _0x3704d8 = _0x4577c2.get(_0x81ec43);
      if (_0x3704d8) return _0x3704d8;
      let _0x1ad725 = [1, 1, 1];
      if (_0x4919cd) {
        _0x4919cd.clearRect(0, 0, 1, 1), _0x4919cd.fillStyle = '#ffffff', _0x4919cd.fillStyle = _0x81ec43, _0x4919cd.fillRect(0, 0, 1, 1);
        let[_0x13aec0, _0x1870a4, _0x23065a] = _0x4919cd.getImageData(0, 0, 1, 1).data;
        _0x1ad725 = [_0x13aec0, _0x1870a4, _0x23065a].map(_0x46b06a => (_0x46b06a / 255)**2.2);
      }
      return _0x4577c2.set(_0x81ec43, _0x1ad725), _0x1ad725;
    }, _0x3273f0 = {
      'width': 1, 'height': 1, 'fieldWidth': 1, 'fieldHeight': 1
    }, _0x2e803b = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x30d4bb = {
      'clock': 0, 'intro': _0x5dd343.current.intro && !_0x209d18 ? 0: 1, 'reach': 0, 'x': 0, 'y': 0, 'lightY': 0
    }, _0x69d84a = 0, _0x55b78c = 0, _0x189686 = !0, _0x1f478c = () => {
      let _0xbf9c94 = _0x5dd343.current, _0x1cd713 = _0x2694d0.AhRtu(_0x30d4bb.intro * _0x30d4bb.intro, _0x30d4bb.intro) * (_0x30d4bb.intro * (_0x30d4bb.intro * 6 - 15) + 10);
      _0x42a7e4['bindVertexAr' + 'ray'](_0x4a6bbf), _0x531cd2(_0x3273f0.fieldWidth, _0x3273f0.fieldHeight);
      let _0x3e4a96 = _0xbf9c94.rotation * Math.PI / 180, _0x28b1c3 = _0x2694d0.qQYEG(1 - _0x1cd713, -9), _0x27217f = _0x2694d0.AhRtu(_0x30d4bb.reach, _0xbf9c94['mouseStrengt' + 'h']), _0x559475 = _0x284c81.uniforms;
      _0x42a7e4['bindFramebuf' + 'fer'](_0x42a7e4.FRAMEBUFFER, _0x122f86), _0x42a7e4.viewport(0, 0, _0x1f95ca.width, _0x1f95ca.height), _0x42a7e4.useProgram(_0x284c81.program), _0x42a7e4.uniform2f(_0x559475.uView, _0x3273f0.width, _0x3273f0.height), _0x42a7e4.uniform2f(_0x559475.uScale, _0x3273f0.width / _0x1f95ca.width, _0x3273f0.height / _0x1f95ca.height), _0x42a7e4.uniform2f(_0x559475.uTurn, Math.cos(_0x3e4a96), Math.sin(_0x3e4a96)), _0x42a7e4.uniform1f(_0x559475.uTime, _0x30d4bb.clock * 0.12 % 289), _0x42a7e4.uniform1f(_0x559475.uWidth, _0xbf9c94.beamWidth), _0x42a7e4.uniform1f(_0x559475.uWave, _0xbf9c94.waveLength), _0x42a7e4.uniform1f(_0x559475.uDepth, _0xbf9c94.depth), _0x42a7e4.uniform1f(_0x559475.uRough, 0.55 - _0x2694d0.qQYEG(_0xbf9c94.sharpness, 0.5)), _0x42a7e4.uniform1f(_0x559475.uSeed, _0xbf9c94.variation), _0x42a7e4.uniform1f(_0x559475.uTwist, _0xbf9c94.twist), _0x42a7e4.uniform1f(_0x559475.uFill, _0xbf9c94.fillLight), _0x42a7e4.uniform3f(_0x559475.uLight, 0, 3 + _0x28b1c3 + _0x30d4bb.lightY * _0x27217f, 10), _0x42a7e4.uniform1f(_0x559475.uCamera, _0x3273f0.height * 1.866), _0x42a7e4.uniform4f(_0x559475.uPointer, _0x30d4bb.x, _0x3273f0.height - _0x30d4bb.y, _0x27217f, Math.max(_0x3273f0.height, _0x3273f0.width) * 0.28), _0x42a7e4.drawArrays(_0x42a7e4.TRIANGLES, 0, 3), _0x42a7e4.bindTexture(_0x42a7e4.TEXTURE_2D, _0x2a2af1), _0x42a7e4['generateMipm' + 'ap'](_0x42a7e4.TEXTURE_2D);
      let _0x32e227 = _0x2307e7.uniforms, _0x54656c = _0x28ae12(_0xbf9c94.color), _0x2def17 = 0.2126 * _0x54656c[0] + _0x2694d0.hAzpE(0.7152, _0x54656c[1]) + 0.0722 * _0x54656c[2], _0x48c200 = Math.min(1, 0.18 / Math.max(_0x2def17, 0.001)), _0x271ec7 = _0x54656c.map(_0x55a2d3 => Math.min(1, _0x55a2d3 * _0x48c200)**(1 / 2.2));
      _0x42a7e4['bindFramebuf' + 'fer'](_0x42a7e4.FRAMEBUFFER, null), _0x42a7e4.viewport(0, 0, _0x235a79.width, _0x235a79.height), _0x42a7e4.useProgram(_0x2307e7.program), _0x42a7e4.uniform2f(_0x32e227.uResolution, _0x235a79.width, _0x235a79.height), _0x42a7e4.uniform3fv(_0x32e227.uColor, _0x54656c), _0x42a7e4.uniform3fv(_0x32e227.uInk, _0x271ec7), _0x42a7e4.uniform1f(_0x32e227.uGain, _0xbf9c94.brightness), _0x42a7e4.uniform1f(_0x32e227.uGlow, _0xbf9c94.glow), _0x42a7e4.uniform1f(_0x32e227.uPresence, _0x1cd713), _0x42a7e4.uniform1f(_0x32e227.uGrain, _0xbf9c94.grain * 1.75), _0x42a7e4.uniform1f(_0x32e227.uFade, _0xbf9c94.fade), _0x42a7e4.uniform1f(_0x32e227.uOpacity, _0xbf9c94.opacity), _0x42a7e4.uniform1f(_0x32e227.uLightMode, +!!_0xbf9c94.lightMode), _0x42a7e4['activeTextur' + 'e'](_0x42a7e4.TEXTURE0), _0x42a7e4.bindTexture(_0x42a7e4.TEXTURE_2D, _0x2a2af1), _0x42a7e4.uniform1i(_0x32e227.uField, 0), _0x42a7e4.drawArrays(_0x42a7e4.TRIANGLES, 0, 3);
    }, _0x555b1a = _0x428e17 => {
      if (_0x69d84a = 0, !_0x189686 || document.hidden) return;
      let _0x3c041e = _0x5dd343.current, _0x3bab5d = _0x55b78c ? Math.min(0.05, (_0x428e17 - _0x55b78c) / 1000): 1 / 60;
      _0x55b78c = _0x428e17;
      let _0x1b295e = !_0x3c041e.paused && !_0x209d18;
      _0x1b295e && (_0x30d4bb.clock += _0x3bab5d * _0x3c041e.speed), !_0x3c041e.intro || _0x209d18 ? _0x30d4bb.intro = 1: _0x30d4bb.intro < 1 && (_0x30d4bb.intro = Math.min(1, _0x30d4bb.intro + _0x2694d0.fbyue(_0x3bab5d, c)));
      let _0x4ec092 = _0x3c041e['mouseInterac' + 'tion'] && _0x2e803b.inside && !_0x209d18;
      _0x4ec092 && _0x30d4bb.reach < 0.01 && (_0x30d4bb.x = _0x2e803b.x, _0x30d4bb.y = _0x2e803b.y);
      let _0x21d23b = 1 - Math.exp(-_0x3bab5d * 7);
      _0x30d4bb.x += _0x2694d0.qQYEG(_0x2e803b.x - _0x30d4bb.x, _0x21d23b), _0x30d4bb.y += (_0x2e803b.y - _0x30d4bb.y) * _0x21d23b, _0x30d4bb.reach += (+!!_0x4ec092 - _0x30d4bb.reach) * (1 - Math.exp(_0x2694d0.qQYEG(-_0x3bab5d, _0x4ec092 ? 3.2: 1.8)));
      let _0x4bf429 = _0x3c041e.rotation * Math.PI / 180, _0x200f64 = _0x30d4bb.x - _0x3273f0.width / 2, _0x4bd84b = _0x3273f0.height / 2 - _0x30d4bb.y, _0x4b2515 = -Math.sin(_0x4bf429) * _0x200f64 + _0x2694d0.BuIvl(Math.cos(_0x4bf429), _0x4bd84b);
      _0x30d4bb.lightY = _0x2694d0.zLHDX(u, _0x4b2515 / _0x2694d0.qQYEG(_0x3273f0.height, 0.5) * 3, -4, 4), _0x1f478c();
      let _0x228f51 = _0x30d4bb.intro < 1 || Math.abs(+!!_0x4ec092 - _0x30d4bb.reach) > 0.002 || _0x2694d0.GIObr(Math.abs(_0x2e803b.x - _0x30d4bb.x) + Math.abs(_0x2e803b.y - _0x30d4bb.y), 0.3);
      _0x1b295e || _0x228f51 ? _0x69d84a = requestAnimationFrame(_0x555b1a): _0x55b78c = 0;
    }, _0x221ba2 = () => {
      _0x2694d0.wLhuS(!_0x69d84a, _0x189686) && !document.hidden && (_0x69d84a = requestAnimationFrame(_0x555b1a));
    }, _0x5a7144 = () => {
      let _0x20fb69 = _0x5dd343.current, _0x1187af = Math.max(1, _0x5c50b2.clientWidth), _0x461cf1 = Math.max(1, _0x5c50b2.clientHeight), _0x440a18 = Math.min(_0x20fb69.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x3273f0.width = _0x1187af, _0x3273f0.height = _0x461cf1, _0x235a79.width = Math.max(1, Math.round(_0x1187af * _0x440a18)), _0x235a79.height = Math.max(1, Math.round(_0x2694d0.BuIvl(_0x461cf1, _0x440a18)));
      let _0x5139e8 = _0x20fb69.quality * _0x440a18;
      _0x2694d0.ucpJq(_0x1187af * _0x461cf1 * _0x5139e8 * _0x5139e8, l) && (_0x5139e8 = Math.sqrt(l / _0x2694d0.BuIvl(_0x1187af, _0x461cf1))), _0x3273f0.fieldWidth = Math.max(1, Math.round(_0x1187af * _0x5139e8)), _0x3273f0.fieldHeight = Math.max(1, Math.round(_0x461cf1 * _0x5139e8)), _0x69d84a || _0x2694d0.uCCuL(_0x1f478c), _0x221ba2();
    }, _0x3bb075 = _0x598efe => {
      let _0x3902b2 = _0x5c50b2['getBoundingC' + 'lientRect']();
      _0x2e803b.x = _0x598efe.clientX - _0x3902b2.left, _0x2e803b.y = _0x598efe.clientY - _0x3902b2.top, _0x2e803b.inside = _0x2e803b.x >= 0 && _0x2e803b.y >= 0 && _0x2e803b.x <= _0x3902b2.width && _0x2e803b.y <= _0x3902b2.height, _0x3c51b0.iCtXv(_0x221ba2);
    }, _0x47a172 = () => {
      _0x2e803b.inside = !1, _0x221ba2();
    }, _0x2c5497 = () => {
      _0x55b78c = 0, _0x221ba2();
    }, _0x5914d2 = new ResizeObserver(_0x5a7144);
    _0x5914d2.observe(_0x5c50b2);
    let _0x350572 = new IntersectionObserver(_0x4f76d3 => {
      _0x189686 = _0x4f76d3.some(_0x4e0104 => _0x4e0104['isIntersecti' + 'ng']), _0x189686 && (_0x55b78c = 0, _0x3c51b0.iCtXv(_0x221ba2));
    });
    _0x350572.observe(_0x5c50b2), window['addEventList' + 'ener']('pointermove', _0x3bb075, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x47a172), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x2c5497), _0x3c51b0.iCtXv(_0x5a7144);
    let _0x289ad3 = _0x5dd343.current.quality, _0x13ba15 = _0x5dd343.current.dpr;
    return _0x28bedc.current = () => {
      let _0x3e1622 = _0x5dd343.current;
      if (_0x3e1622.quality !== _0x289ad3 || _0x3e1622.dpr !== _0x13ba15) {
        _0x289ad3 = _0x3e1622.quality, _0x13ba15 = _0x3e1622.dpr, _0x2694d0.uCCuL(_0x5a7144);
        return;
      }
      _0x69d84a || _0x1f478c(), _0x221ba2();
    }, () => {
      cancelAnimationFrame(_0x69d84a), _0x28bedc.current = null, _0x5914d2.disconnect(), _0x350572.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x3bb075), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x47a172), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x2c5497), _0x2a2af1 && _0x42a7e4['deleteTextur' + 'e'](_0x2a2af1), _0x42a7e4['deleteFrameb' + 'uffer'](_0x122f86), _0x42a7e4['deleteProgra' + 'm'](_0x284c81.program), _0x42a7e4['deleteProgra' + 'm'](_0x2307e7.program), _0x42a7e4.deleteBuffer(_0x2888e4), _0x42a7e4['deleteVertex' + 'Array'](_0x4a6bbf), _0x42a7e4.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x28bedc.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x217ece, 'className': 'beams-contai' + 'ner' + (_0x4f981e ? ' ' + _0x4f981e: ''), 'style': _0x3ace15 ? {
      'background': _0x3ace15, ..._0x4deeac
    }
    : _0x4deeac, ..._0x5c13a5, 'children': (0, i.jsx)(_0x1c3cb6, {
      'canvasRef': _0x10a821, 'className': 'beams-canvas'
    })
  });
};
export {
  p as Beams, p as default
};

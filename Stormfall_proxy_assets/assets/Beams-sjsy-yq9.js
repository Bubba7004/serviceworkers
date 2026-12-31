import {
  i as _0x591ca5, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x965cec
}
from './shell-1OUqMGnN.js';
var r = _0x591ca5(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm vec2 uTu' + 'rn;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uWidth;\nu' + 'niform float' + ' uWave;\nunif' + 'orm float uD' + 'epth;\nunifor' + 'm float uRou' + 'gh;\nuniform ' + 'float uSeed;' + '\nuniform flo' + 'at uTwist;\nu' + 'niform vec3 ' + 'uLight;\nunif' + 'orm float uF' + 'ill;\nuniform' + ' float uCame' + 'ra;\nuniform ' + 'vec4 uPointe' + 'r;\nout vec4 ' + 'outColor;\n\nc' + 'onst float P' + 'I = 3.141592' + '653589793;\n\n' + 'vec4 permute' + '(vec4 x) {\n ' + ' return mod(' + '((x * 34.0) ' + '+ 1.0) * x, ' + '289.0);\n}\n\nv' + 'ec4 taylorIn' + 'vSqrt(vec4 r' + ') {\n  return' + ' 1.792842914' + '00159 - 0.85' + '373472095314' + ' * r;\n}\n\nvec' + '3 fade(vec3 ' + 't) {\n  retur' + 'n t * t * t ' + '* (t * (t * ' + '6.0 - 15.0) ' + '+ 10.0);\n}\n\n' + 'float cnoise' + '(vec3 P) {\n ' + ' vec3 Pi0 = ' + 'floor(P);\n  ' + 'vec3 Pi1 = P' + 'i0 + vec3(1.' + '0);\n  Pi0 = ' + 'mod(Pi0, 289' + '.0);\n  Pi1 =' + ' mod(Pi1, 28' + '9.0);\n  vec3' + ' Pf0 = fract' + '(P);\n  vec3 ' + 'Pf1 = Pf0 - ' + 'vec3(1.0);\n ' + ' vec4 ix = v' + 'ec4(Pi0.x, P' + 'i1.x, Pi0.x,' + ' Pi1.x);\n  v' + 'ec4 iy = vec' + '4(Pi0.yy, Pi' + '1.yy);\n  vec' + '4 iz0 = Pi0.' + 'zzzz;\n  vec4' + ' iz1 = Pi1.z' + 'zzz;\n  vec4 ' + 'ixy = permut' + 'e(permute(ix' + ') + iy);\n  v' + 'ec4 ixy0 = p' + 'ermute(ixy +' + ' iz0' + (');\n  vec4 ix' + 'y1 = permute' + '(ixy + iz1);' + '\n  vec4 gx0 ' + '= ixy0 / 7.0' + ';\n  vec4 gy0' + ' = fract(flo' + 'or(gx0) / 7.' + '0) - 0.5;\n  ' + 'gx0 = fract(' + 'gx0);\n  vec4' + ' gz0 = vec4(' + '0.5) - abs(g' + 'x0) - abs(gy' + '0);\n  vec4 s' + 'z0 = step(gz' + '0, vec4(0.0)' + ');\n  gx0 -= ' + 'sz0 * (step(' + '0.0, gx0) - ' + '0.5);\n  gy0 ' + '-= sz0 * (st' + 'ep(0.0, gy0)' + ' - 0.5);\n  v' + 'ec4 gx1 = ix' + 'y1 / 7.0;\n  ' + 'vec4 gy1 = f' + 'ract(floor(g' + 'x1) / 7.0) -' + ' 0.5;\n  gx1 ' + '= fract(gx1)' + ';\n  vec4 gz1' + ' = vec4(0.5)' + ' - abs(gx1) ' + '- abs(gy1);\n' + '  vec4 sz1 =' + ' step(gz1, v' + 'ec4(0.0));\n ' + ' gx1 -= sz1 ' + '* (step(0.0,' + ' gx1) - 0.5)' + ';\n  gy1 -= s' + 'z1 * (step(0' + '.0, gy1) - 0' + '.5);\n  vec3 ' + 'g000 = vec3(' + 'gx0.x, gy0.x' + ', gz0.x);\n  ' + 'vec3 g100 = ' + 'vec3(gx0.y, ' + 'gy0.y, gz0.y' + ');\n  vec3 g0' + '10 = vec3(gx' + '0.z, gy0.z, ' + 'gz0.z);\n  ve' + 'c3 g110 = ve' + 'c3(gx0.w, gy' + '0.w, gz0.w);' + '\n  vec3 g001' + ' = vec3(gx1.' + 'x, gy1.x, gz' + '1.x);\n  vec3' + ' g101 = vec3' + '(gx1.y, gy1.' + 'y, gz1.y);\n ' + ' vec3 g011 =' + ' vec3(gx1.z,' + ' gy1.z, gz1.' + 'z);\n  vec3 g' + '111 = vec3(g' + 'x1.w, gy1.w,' + ' gz1.w);\n  v' + 'ec4 norm0 = ' + 'taylorInvSqr' + 't(vec4(dot(g' + '000, g000), ' + 'dot(g010, g0' + '10), dot(g10' + '0, g100), do' + 't(g110, g110' + ')));\n  g000 ' + '*= norm0.x;\n' + '  g010 *= no' + 'rm0.') + ('y;\n  g100 *=' + ' norm0.z;\n  ' + 'g110 *= norm' + '0.w;\n  vec4 ' + 'norm1 = tayl' + 'orInvSqrt(ve' + 'c4(dot(g001,' + ' g001), dot(' + 'g011, g011),' + ' dot(g101, g' + '101), dot(g1' + '11, g111)));' + '\n  g001 *= n' + 'orm1.x;\n  g0' + '11 *= norm1.' + 'y;\n  g101 *=' + ' norm1.z;\n  ' + 'g111 *= norm' + '1.w;\n  float' + ' n000 = dot(' + 'g000, Pf0);\n' + '  float n100' + ' = dot(g100,' + ' vec3(Pf1.x,' + ' Pf0.yz));\n ' + ' float n010 ' + '= dot(g010, ' + 'vec3(Pf0.x, ' + 'Pf1.y, Pf0.z' + '));\n  float ' + 'n110 = dot(g' + '110, vec3(Pf' + '1.xy, Pf0.z)' + ');\n  float n' + '001 = dot(g0' + '01, vec3(Pf0' + '.xy, Pf1.z))' + ';\n  float n1' + '01 = dot(g10' + '1, vec3(Pf1.' + 'x, Pf0.y, Pf' + '1.z));\n  flo' + 'at n011 = do' + 't(g011, vec3' + '(Pf0.x, Pf1.' + 'yz));\n  floa' + 't n111 = dot' + '(g111, Pf1);' + '\n  vec3 fade' + '_xyz = fade(' + 'Pf0);\n  vec4' + ' n_z = mix(v' + 'ec4(n000, n1' + '00, n010, n1' + '10), vec4(n0' + '01, n101, n0' + '11, n111), f' + 'ade_xyz.z);\n' + '  vec2 n_yz ' + '= mix(n_z.xy' + ', n_z.zw, fa' + 'de_xyz.y);\n ' + ' float n_xyz' + ' = mix(n_yz.' + 'x, n_yz.y, f' + 'ade_xyz.x);\n' + '  return 2.2' + ' * n_xyz;\n}\n' + '\nfloat laneH' + 'ash(float la' + 'ne) {\n  retu' + 'rn fract(sin' + '(lane * 91.3' + '458 + uSeed ' + '* 17.17) * 4' + '7453.5453);\n' + '}\n\nfloat lob' + 'e(float nh, ' + 'float nl, fl' + 'oat nv, floa' + 't vh, float ' + 'roughness) {' + '\n  float a =' + ' rou') + ('ghness * rou' + 'ghness;\n  fl' + 'oat a2 = a *' + ' a;\n  float ' + 'd = nh * nh ' + '* (a2 - 1.0)' + ' + 1.0;\n  fl' + 'oat distribu' + 'tion = a2 / ' + '(PI * d * d)' + ';\n  float gv' + ' = nl * sqrt' + '(nv * nv * (' + '1.0 - a2) + ' + 'a2);\n  float' + ' gl = nv * s' + 'qrt(nl * nl ' + '* (1.0 - a2)' + ' + a2);\n  fl' + 'oat visibili' + 'ty = 0.5 / m' + 'ax(gv + gl, ' + '0.0001);\n  f' + 'loat fresnel' + ' = 0.028 + 0' + '.972 * pow(1' + '.0 - vh, 5.0' + ');\n  return ' + 'distribution' + ' * visibilit' + 'y * fresnel ' + '* nl;\n}\n\nvec' + '2 glint(floa' + 't lane, vec2' + ' local) {\n  ' + 'float along ' + '= local.y / ' + 'uWave - lane' + 'Hash(lane) *' + ' 60.0;\n  flo' + 'at step = 0.' + '01;\n  float ' + 'slope = (cno' + 'ise(vec3(0.0' + ', along + st' + 'ep, uTime)) ' + '- cnoise(vec' + '3(0.0, along' + ' - step, uTi' + 'me))) / (2.0' + ' * step);\n  ' + 'slope *= 0.2' + ' * uDepth;\n ' + ' float spin ' + '= laneHash(l' + 'ane + 0.37);' + '\n  float til' + 't = ((spin -' + ' 0.5) * 0.5 ' + '+ sin(uTime ' + '* 2.1 + spin' + ' * 6.2831) *' + ' 0.06) * uTw' + 'ist;\n  vec3 ' + 'normal = nor' + 'malize(vec3(' + 'tilt, -slope' + ', 1.0));\n  v' + 'ec3 view = n' + 'ormalize(vec' + '3(-local, uC' + 'amera));\n  f' + 'loat nv = ma' + 'x(dot(normal' + ', view), 0.0' + '001);\n  vec3' + ' light = nor' + 'malize(uLigh' + 't);\n  vec3 h' + 'alfway = nor' + 'malize(light' + ' + view);\n  ' + 'float core =' + ' lob') + ('e(max(dot(no' + 'rmal, halfwa' + 'y), 0.0), ma' + 'x(dot(normal' + ', light), 0.' + '0), nv, max(' + 'dot(view, ha' + 'lfway), 0.0)' + ', uRough);\n ' + ' vec3 fill =' + ' normalize(v' + 'ec3(0.0, -uL' + 'ight.y * 1.2' + '5, uLight.z)' + ');\n  vec3 fi' + 'llHalf = nor' + 'malize(fill ' + '+ view);\n  c' + 'ore += uFill' + ' * lobe(max(' + 'dot(normal, ' + 'fillHalf), 0' + '.0), max(dot' + '(normal, fil' + 'l), 0.0), nv' + ', max(dot(vi' + 'ew, fillHalf' + '), 0.0), uRo' + 'ugh);\n  retu' + 'rn vec2(core' + ', core);\n}\n\n' + 'void main() ' + '{\n  vec2 css' + ' = gl_FragCo' + 'ord.xy * uSc' + 'ale;\n  vec2 ' + 'centered = c' + 'ss - uView *' + ' 0.5;\n  vec2' + ' local = mat' + '2(uTurn.x, -' + 'uTurn.y, uTu' + 'rn.y, uTurn.' + 'x) * centere' + 'd;\n\n  float ' + 'across = loc' + 'al.x / uWidt' + 'h + 0.5;\n  f' + 'loat lane = ' + 'floor(across' + ');\n  float u' + ' = across - ' + 'lane;\n  vec2' + ' value = gli' + 'nt(lane, loc' + 'al);\n\n  floa' + 't pixel = ma' + 'x(uScale.x, ' + 'uScale.y);\n ' + ' float seam ' + '= min(u, 1.0' + ' - u) * uWid' + 'th;\n  if (se' + 'am < pixel *' + ' 1.5) {\n    ' + 'float other ' + '= u < 0.5 ? ' + 'lane - 1.0 :' + ' lane + 1.0;' + '\n    float b' + 'lend = 0.5 *' + ' (1.0 - smoo' + 'thstep(0.0, ' + 'pixel * 1.5,' + ' seam));\n   ' + ' value = mix' + '(value, glin' + 't(other, loc' + 'al), blend);' + '\n  }\n\n  vec2' + ' toPointer =' + ' css - uPoin' + 'ter.xy;\n  fl' + 'oat ') + ('near = exp(-' + 'dot(toPointe' + 'r, toPointer' + ') / (2.0 * u' + 'Pointer.w * ' + 'uPointer.w))' + ' * uPointer.' + 'z;\n  value *' + '= 1.0 + near' + ' * 0.8;\n  fl' + 'oat hot = ma' + 'x(value.y - ' + '0.18, 0.0);\n' + '  outColor =' + ' vec4(value.' + 'x, value.y, ' + 'min(hot, 6.0' + '), 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uFi' + 'eld;\nuniform' + ' vec2 uResol' + 'ution;\nunifo' + 'rm vec3 uCol' + 'or;\nuniform ' + 'vec3 uInk;\nu' + 'niform float' + ' uGain;\nunif' + 'orm float uG' + 'low;\nuniform' + ' float uPres' + 'ence;\nunifor' + 'm float uGra' + 'in;\nuniform ' + 'float uFade;' + '\nuniform flo' + 'at uOpacity;' + '\nuniform flo' + 'at uLightMod' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat random(' + 'vec2 st) {\n ' + ' return frac' + 't(sin(dot(st' + ', vec2(12.98' + '98, 78.233))' + ') * 43758.54' + '53123);\n}\n\nf' + 'loat grainNo' + 'ise(vec2 st)' + ' {\n  vec2 i ' + '= floor(st);' + '\n  vec2 f = ' + 'fract(st);\n ' + ' float a = r' + 'andom(i);\n  ' + 'float b = ra' + 'ndom(i + vec' + '2(1.0, 0.0))' + ';\n  float c ' + '= random(i +' + ' vec2(0.0, 1' + '.0));\n  floa' + 't d = random' + '(i + vec2(1.' + '0, 1.0));\n  ' + 'vec2 u = f *' + ' f * (3.0 - ' + '2.0 * f);\n  ' + 'return mix(a' + ', b, u.x) + ' + '(c - a) * u.' + 'y * (1.0 - u' + '.x) + (d - b' + ') * u.x * u.' + 'y;\n}\n\nvec3 a' + 'cesFilmic(ve' + 'c3 color) {\n' + '  const mat3' + ' inputMatrix' + ' = mat3(\n   ' + ' vec3(0.5971' + '9, 0.07600, ' + '0.02840),\n  ' + '  vec3(0.354' + '58, 0.90834,' + ' 0.13383),\n ' + '   vec3(0.04' + '823, 0.01566' + ', 0.83777)\n ' + ' );\n  const ' + 'mat3 outputM' + 'atrix = mat3' + '(\n    vec3(1' + '.60475, -0.1' + '0208, -0.003' + '27),\n    vec' + '3(-0' + ('.53108, 1.10' + '813, -0.0727' + '6),\n    vec3' + '(-0.07367, -' + '0.00605, 1.0' + '7602)\n  );\n ' + ' color = inp' + 'utMatrix * (' + 'color / 0.6)' + ';\n  vec3 a =' + ' color * (co' + 'lor + 0.0245' + '786) - 0.000' + '090537;\n  ve' + 'c3 b = color' + ' * (0.983729' + ' * color + 0' + '.4329510) + ' + '0.238081;\n  ' + 'color = outp' + 'utMatrix * (' + 'a / b);\n  re' + 'turn clamp(c' + 'olor, 0.0, 1' + '.0);\n}\n\nvec3' + ' toSrgb(vec3' + ' color) {\n  ' + 'return mix(c' + 'olor * 12.92' + ', 1.055 * po' + 'w(color, vec' + '3(1.0 / 2.4)' + ') - 0.055, s' + 'tep(vec3(0.0' + '031308), col' + 'or));\n}\n\nflo' + 'at feather(f' + 'loat x, floa' + 't edge) {\n  ' + 'float t = cl' + 'amp(x / max(' + 'edge, 0.0001' + '), 0.0, 1.0)' + ';\n  return t' + ' * t * t * (' + 't * (t * 6.0' + ' - 15.0) + 1' + '0.0);\n}\n\nvoi' + 'd main() {\n ' + ' vec2 uv = g' + 'l_FragCoord.' + 'xy / uResolu' + 'tion;\n  floa' + 't radiance =' + ' textureLod(' + 'uField, uv, ' + '0.0).r;\n  fl' + 'oat bloom = ' + '0.0;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 2.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 3.0).b * ' + '0.3;\n  bloom' + ' += textureL' + 'od(uField, u' + 'v, 4.0).b * ' + '0.22;\n  bloo' + 'm += texture' + 'Lod(uField, ' + 'uv, 5.0).b *' + ' 0.18;\n\n  fl' + 'oat hot = te' + 'xtureLod(uFi' + 'eld, uv, 0.0' + ').g;\n  vec3 ' + 'light = uCol' + 'or * (radian' + 'ce + bloom *' + ' uGlow) * uG' + 'ain;') + ('\n  light += ' + 'mix(uColor, ' + 'vec3(1.0), 0' + '.7) * hot * ' + 'hot * 0.12 *' + ' uGain;\n  li' + 'ght *= uPres' + 'ence;\n  vec3' + ' color = toS' + 'rgb(acesFilm' + 'ic(light));\n' + '  color -= g' + 'rainNoise(gl' + '_FragCoord.x' + 'y) / 15.0 * ' + 'uGrain;\n  co' + 'lor = max(co' + 'lor, 0.0);\n\n' + '  float edge' + ' = uFade * 0' + '.5;\n  float ' + 'mask = feath' + 'er(uv.x, edg' + 'e) * feather' + '(1.0 - uv.x,' + ' edge) * fea' + 'ther(uv.y, e' + 'dge) * feath' + 'er(1.0 - uv.' + 'y, edge);\n  ' + 'mask *= uOpa' + 'city;\n  floa' + 't dither = (' + 'random(gl_Fr' + 'agCoord.yx +' + ' 31.7) - 0.5' + ') / 255.0;\n\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  if (uL' + 'ightMode > 0' + '.5) {\n    fl' + 'oat alpha = ' + 'clamp(peak *' + ' 0.9 + dithe' + 'r, 0.0, 1.0)' + ' * mask;\n   ' + ' outColor = ' + 'vec4(uInk * ' + 'alpha, alpha' + ');\n  } else ' + '{\n    color ' + '= clamp(colo' + 'r + dither, ' + '0.0, 1.0) * ' + 'mask;\n    ou' + 'tColor = vec' + '4(color, max' + '(color.r, ma' + 'x(color.g, c' + 'olor.b)));\n ' + ' }\n}'), c = 1.6, l = 1600000, u = (_0x32d9c6, _0x30099c, _0x4b52af) => Math.min(_0x4b52af, Math.max(_0x30099c, _0x32d9c6)), d = (_0x4e045d, _0x473a7e, _0x74e368) => {
  let _0x443e08 = _0x4e045d.createShader(_0x473a7e);
  return _0x443e08 ? (_0x4e045d.shaderSource(_0x443e08, _0x74e368), _0x4e045d['compileShade' + 'r'](_0x443e08), _0x4e045d['getShaderPar' + 'ameter'](_0x443e08, _0x4e045d['COMPILE_STAT' + 'US']) ? _0x443e08: (_0x4e045d.deleteShader(_0x443e08), null)): null;
}, f = (_0x29b97e, _0x1b07da) => {
  const _0x2dad72 = {
    'pLBxL': function(_0x310c94, _0x4f3434, _0x51b2b8, _0x595bdb) {
      return _0x310c94(_0x4f3434, _0x51b2b8, _0x595bdb);
    }, 'qAaIX': function(_0x4d3488, _0x1e292c) {
      return _0x4d3488 < _0x1e292c;
    }
  };
  let _0x2587c1 = _0x2dad72.pLBxL(d, _0x29b97e, _0x29b97e['VERTEX_SHADE' + 'R'], a), _0x1f2e9f = _0x2dad72.pLBxL(d, _0x29b97e, _0x29b97e['FRAGMENT_SHA' + 'DER'], _0x1b07da), _0x57f951 = _0x29b97e['createProgra' + 'm']();
  if (!_0x2587c1 || !_0x1f2e9f || !_0x57f951) return null;
  if (_0x29b97e.attachShader(_0x57f951, _0x2587c1), _0x29b97e.attachShader(_0x57f951, _0x1f2e9f), _0x29b97e['bindAttribLo' + 'cation'](_0x57f951, 0, 'aPosition'), _0x29b97e.linkProgram(_0x57f951), _0x29b97e.deleteShader(_0x2587c1), _0x29b97e.deleteShader(_0x1f2e9f), !_0x29b97e['getProgramPa' + 'rameter'](_0x57f951, _0x29b97e.LINK_STATUS)) return _0x29b97e['deleteProgra' + 'm'](_0x57f951), null;
  let _0x31510f = {}, _0x49bcba = _0x29b97e['getProgramPa' + 'rameter'](_0x57f951, _0x29b97e['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x322800 = 0; _0x2dad72.qAaIX(_0x322800, _0x49bcba); _0x322800++) {
    let _0x673a62 = _0x29b97e['getActiveUni' + 'form'](_0x57f951, _0x322800);
    _0x673a62 && (_0x31510f[_0x673a62.name] = _0x29b97e['getUniformLo' + 'cation'](_0x57f951, _0x673a62.name));
  }
  return {
    'program': _0x57f951, 'uniforms': _0x31510f
  };
}, p = ({
  color: _0x4094d7 = '#ffffff', beamWidth: _0x11ad3f = 140, rotation: _0x56deeb = 30, speed: _0x2ef970 = 1, waveLength: _0x477c59 = 233, depth: _0x2e684a = 1, sharpness: _0x672160 = 0.6, twist: _0x53e1bf = 0, fillLight: _0x3aaf7b = 0.3, glow: _0x2e85a0 = 0.6, brightness: _0x185dc6 = 1.6, variation: _0x528d4e = 0, grain: _0x329480 = 0.35, quality: _0x173f76 = 0.75, mouseInteraction: _0x7ef3a5 = !0, mouseStrength: _0x76a075 = 1, intro: _0x524967 = !0, fade: _0x8d020f = 0, opacity: _0x4e24b3 = 1, lightMode: _0x35e6a3 = !1, backgroundColor: _0x1b5ae0, paused: _0x1b5437 = !1, dpr: _0x4fa958, className: _0x1fc120 = '', style: _0x36e207, ..._0x183925
}) => {
  const _0x51653d = {
    'Weyhq': function(_0x7ee0a7, _0x240f86) {
      return _0x7ee0a7 * _0x240f86;
    }, 'pFSfL': function(_0x3823dd, _0x465a27) {
      return _0x3823dd + _0x465a27;
    }, 'VKqKO': function(_0x7a0637, _0x18b682) {
      return _0x7a0637 / _0x18b682;
    }, 'sGCMJ': function(_0x279e9c, _0xb4fb41) {
      return _0x279e9c + _0xb4fb41;
    }, 'nLLWQ': function(_0x43321e, _0x186d01) {
      return _0x43321e - _0x186d01;
    }, 'FRoQZ': function(_0x99454a, _0x1e17e4) {
      return _0x99454a * _0x1e17e4;
    }, 'wnaHY': function(_0x397244) {
      return _0x397244();
    }, 'CjLun': function(_0x183eb1, _0x535e42) {
      return _0x183eb1 !== _0x535e42;
    }, 'ohMCw': function(_0x5530c9, _0x3830d0, _0x11fceb, _0xada290) {
      return _0x5530c9(_0x3830d0, _0x11fceb, _0xada290);
    }
  };
  let _0x2931cd = (0, r.useRef)(null), _0xa5339 = (0, r.useRef)(null), _0x130729 = (0, r.useRef)(null), _0x1fdc32 = {
    'color': String(_0x4094d7), 'beamWidth': Math.max(8, _0x11ad3f), 'rotation': _0x56deeb, 'speed': _0x2ef970, 'waveLength': Math.max(20, _0x477c59), 'depth': Math.max(0, _0x2e684a), 'sharpness': u(_0x672160, 0, 1), 'twist': u(_0x53e1bf, 0, 2), 'fillLight': u(_0x3aaf7b, 0, 1.5), 'glow': Math.max(0, _0x2e85a0), 'brightness': Math.max(0, _0x185dc6), 'variation': Number(_0x528d4e) || 0, 'grain': Math.max(0, _0x329480), 'quality': _0x51653d.ohMCw(u, _0x173f76, 0.25, 1), 'mouseInteraction': _0x7ef3a5, 'mouseStrength': Math.max(0, _0x76a075), 'intro': _0x524967, 'fade': u(_0x8d020f, 0, 1), 'opacity': u(_0x4e24b3, 0, 1), 'lightMode': _0x35e6a3, 'paused': _0x1b5437, 'dpr': _0x4fa958
  }, _0x39366e = (0, r.useRef)(_0x1fdc32);
  return _0x39366e.current = _0x1fdc32, (0, r.useEffect)(() => {
    const _0x4aa692 = {
      'TsibB': function(_0x22c7c9, _0x3e39e9) {
        return _0x22c7c9(_0x3e39e9);
      }
    };
    let _0x1f7a0a = _0x2931cd.current, _0x3891bf = _0xa5339.current, _0x59ec6c = _0x3891bf?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x1f7a0a || !_0x3891bf || !_0x59ec6c) return;
    let _0x45b544 = !!_0x59ec6c.getExtension('EXT_color_bu' + 'ffer_float'), _0x43769f = f(_0x59ec6c, o), _0x2e168d = f(_0x59ec6c, s);
    if (!_0x43769f || !_0x2e168d) return;
    let _0x43fe62 = _0x59ec6c.createBuffer(), _0x3df08a = _0x59ec6c['createVertex' + 'Array']();
    _0x59ec6c['bindVertexAr' + 'ray'](_0x3df08a), _0x59ec6c.bindBuffer(_0x59ec6c.ARRAY_BUFFER, _0x43fe62), _0x59ec6c.bufferData(_0x59ec6c.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x59ec6c.STATIC_DRAW), _0x59ec6c['enableVertex' + 'AttribArray'](0), _0x59ec6c['vertexAttrib' + 'Pointer'](0, 2, _0x59ec6c.FLOAT, !1, 0, 0);
    let _0x187263 = null, _0x4b2a44 = _0x59ec6c['createFrameb' + 'uffer'](), _0x54b772 = {
      'width': 0, 'height': 0
    }, _0x2e0452 = (_0xf45c6f, _0x567496) => {
      if (_0x54b772.width === _0xf45c6f && _0x54b772.height === _0x567496) return;
      _0x54b772.width = _0xf45c6f, _0x54b772.height = _0x567496, _0x187263 && _0x59ec6c['deleteTextur' + 'e'](_0x187263), _0x187263 = _0x59ec6c['createTextur' + 'e'](), _0x59ec6c.bindTexture(_0x59ec6c.TEXTURE_2D, _0x187263);
      let _0x30b6f9 = Math.floor(Math.log2(Math.max(_0xf45c6f, _0x567496))) + 1;
      _0x59ec6c.texStorage2D(_0x59ec6c.TEXTURE_2D, _0x30b6f9, _0x45b544 ? _0x59ec6c.RGBA16F: _0x59ec6c.RGBA8, _0xf45c6f, _0x567496), _0x59ec6c['texParameter' + 'i'](_0x59ec6c.TEXTURE_2D, _0x59ec6c['TEXTURE_MIN_' + 'FILTER'], _0x59ec6c['LINEAR_MIPMA' + 'P_LINEAR']), _0x59ec6c['texParameter' + 'i'](_0x59ec6c.TEXTURE_2D, _0x59ec6c['TEXTURE_MAG_' + 'FILTER'], _0x59ec6c.LINEAR), _0x59ec6c['texParameter' + 'i'](_0x59ec6c.TEXTURE_2D, _0x59ec6c['TEXTURE_WRAP' + '_S'], _0x59ec6c['CLAMP_TO_EDG' + 'E']), _0x59ec6c['texParameter' + 'i'](_0x59ec6c.TEXTURE_2D, _0x59ec6c['TEXTURE_WRAP' + '_T'], _0x59ec6c['CLAMP_TO_EDG' + 'E']), _0x59ec6c['bindFramebuf' + 'fer'](_0x59ec6c.FRAMEBUFFER, _0x4b2a44), _0x59ec6c['framebufferT' + 'exture2D'](_0x59ec6c.FRAMEBUFFER, _0x59ec6c['COLOR_ATTACH' + 'MENT0'], _0x59ec6c.TEXTURE_2D, _0x187263, 0);
    }, _0x1c5d26 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x56fd43 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x14a18f = new Map(), _0x37d2b5 = _0x432ad7 => {
      let _0x26da0b = _0x14a18f.get(_0x432ad7);
      if (_0x26da0b) return _0x26da0b;
      let _0x48c75c = [1, 1, 1];
      if (_0x1c5d26) {
        _0x1c5d26.clearRect(0, 0, 1, 1), _0x1c5d26.fillStyle = '#ffffff', _0x1c5d26.fillStyle = _0x432ad7, _0x1c5d26.fillRect(0, 0, 1, 1);
        let[_0x13b40c, _0x381986, _0x87a846] = _0x1c5d26.getImageData(0, 0, 1, 1).data;
        _0x48c75c = [_0x13b40c, _0x381986, _0x87a846].map(_0x275d90 => (_0x275d90 / 255)**2.2);
      }
      return _0x14a18f.set(_0x432ad7, _0x48c75c), _0x48c75c;
    }, _0x3abd37 = {
      'width': 1, 'height': 1, 'fieldWidth': 1, 'fieldHeight': 1
    }, _0x202882 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x9d382 = {
      'clock': 0, 'intro': _0x39366e.current.intro && !_0x56fd43 ? 0: 1, 'reach': 0, 'x': 0, 'y': 0, 'lightY': 0
    }, _0x21d0da = 0, _0x4afd74 = 0, _0x563d8b = !0, _0x4e5fc1 = () => {
      let _0x417ee6 = _0x39366e.current, _0x5663b9 = _0x51653d.Weyhq(_0x51653d.Weyhq(_0x9d382.intro * _0x9d382.intro, _0x9d382.intro), _0x51653d.pFSfL(_0x51653d.Weyhq(_0x9d382.intro, _0x9d382.intro * 6 - 15), 10));
      _0x59ec6c['bindVertexAr' + 'ray'](_0x3df08a), _0x2e0452(_0x3abd37.fieldWidth, _0x3abd37.fieldHeight);
      let _0xad5cf8 = _0x417ee6.rotation * Math.PI / 180, _0x5930f6 = (1 - _0x5663b9) * -9, _0x286888 = _0x9d382.reach * _0x417ee6['mouseStrengt' + 'h'], _0xa3be06 = _0x43769f.uniforms;
      _0x59ec6c['bindFramebuf' + 'fer'](_0x59ec6c.FRAMEBUFFER, _0x4b2a44), _0x59ec6c.viewport(0, 0, _0x54b772.width, _0x54b772.height), _0x59ec6c.useProgram(_0x43769f.program), _0x59ec6c.uniform2f(_0xa3be06.uView, _0x3abd37.width, _0x3abd37.height), _0x59ec6c.uniform2f(_0xa3be06.uScale, _0x3abd37.width / _0x54b772.width, _0x51653d.VKqKO(_0x3abd37.height, _0x54b772.height)), _0x59ec6c.uniform2f(_0xa3be06.uTurn, Math.cos(_0xad5cf8), Math.sin(_0xad5cf8)), _0x59ec6c.uniform1f(_0xa3be06.uTime, _0x51653d.Weyhq(_0x9d382.clock, 0.12) % 289), _0x59ec6c.uniform1f(_0xa3be06.uWidth, _0x417ee6.beamWidth), _0x59ec6c.uniform1f(_0xa3be06.uWave, _0x417ee6.waveLength), _0x59ec6c.uniform1f(_0xa3be06.uDepth, _0x417ee6.depth), _0x59ec6c.uniform1f(_0xa3be06.uRough, 0.55 - _0x417ee6.sharpness * 0.5), _0x59ec6c.uniform1f(_0xa3be06.uSeed, _0x417ee6.variation), _0x59ec6c.uniform1f(_0xa3be06.uTwist, _0x417ee6.twist), _0x59ec6c.uniform1f(_0xa3be06.uFill, _0x417ee6.fillLight), _0x59ec6c.uniform3f(_0xa3be06.uLight, 0, 3 + _0x5930f6 + _0x9d382.lightY * _0x286888, 10), _0x59ec6c.uniform1f(_0xa3be06.uCamera, _0x3abd37.height * 1.866), _0x59ec6c.uniform4f(_0xa3be06.uPointer, _0x9d382.x, _0x3abd37.height - _0x9d382.y, _0x286888, Math.max(_0x3abd37.height, _0x3abd37.width) * 0.28), _0x59ec6c.drawArrays(_0x59ec6c.TRIANGLES, 0, 3), _0x59ec6c.bindTexture(_0x59ec6c.TEXTURE_2D, _0x187263), _0x59ec6c['generateMipm' + 'ap'](_0x59ec6c.TEXTURE_2D);
      let _0x47a468 = _0x2e168d.uniforms, _0x48ea8d = _0x37d2b5(_0x417ee6.color), _0x3aa8fe = _0x51653d.sGCMJ(0.2126 * _0x48ea8d[0] + 0.7152 * _0x48ea8d[1], 0.0722 * _0x48ea8d[2]), _0x44a6b2 = Math.min(1, 0.18 / Math.max(_0x3aa8fe, 0.001)), _0x36d546 = _0x48ea8d.map(_0x343ea6 => Math.min(1, _0x343ea6 * _0x44a6b2)**(1 / 2.2));
      _0x59ec6c['bindFramebuf' + 'fer'](_0x59ec6c.FRAMEBUFFER, null), _0x59ec6c.viewport(0, 0, _0x3891bf.width, _0x3891bf.height), _0x59ec6c.useProgram(_0x2e168d.program), _0x59ec6c.uniform2f(_0x47a468.uResolution, _0x3891bf.width, _0x3891bf.height), _0x59ec6c.uniform3fv(_0x47a468.uColor, _0x48ea8d), _0x59ec6c.uniform3fv(_0x47a468.uInk, _0x36d546), _0x59ec6c.uniform1f(_0x47a468.uGain, _0x417ee6.brightness), _0x59ec6c.uniform1f(_0x47a468.uGlow, _0x417ee6.glow), _0x59ec6c.uniform1f(_0x47a468.uPresence, _0x5663b9), _0x59ec6c.uniform1f(_0x47a468.uGrain, _0x417ee6.grain * 1.75), _0x59ec6c.uniform1f(_0x47a468.uFade, _0x417ee6.fade), _0x59ec6c.uniform1f(_0x47a468.uOpacity, _0x417ee6.opacity), _0x59ec6c.uniform1f(_0x47a468.uLightMode, +!!_0x417ee6.lightMode), _0x59ec6c['activeTextur' + 'e'](_0x59ec6c.TEXTURE0), _0x59ec6c.bindTexture(_0x59ec6c.TEXTURE_2D, _0x187263), _0x59ec6c.uniform1i(_0x47a468.uField, 0), _0x59ec6c.drawArrays(_0x59ec6c.TRIANGLES, 0, 3);
    }, _0x52b9f9 = _0x14f284 => {
      if (_0x21d0da = 0, !_0x563d8b || document.hidden) return;
      let _0x23d0c7 = _0x39366e.current, _0x45d2f9 = _0x4afd74 ? Math.min(0.05, (_0x14f284 - _0x4afd74) / 1000): 1 / 60;
      _0x4afd74 = _0x14f284;
      let _0x1678a3 = !_0x23d0c7.paused && !_0x56fd43;
      _0x1678a3 && (_0x9d382.clock += _0x45d2f9 * _0x23d0c7.speed), !_0x23d0c7.intro || _0x56fd43 ? _0x9d382.intro = 1: _0x9d382.intro < 1 && (_0x9d382.intro = Math.min(1, _0x9d382.intro + _0x45d2f9 / c));
      let _0x28861d = _0x23d0c7['mouseInterac' + 'tion'] && _0x202882.inside && !_0x56fd43;
      _0x28861d && _0x9d382.reach < 0.01 && (_0x9d382.x = _0x202882.x, _0x9d382.y = _0x202882.y);
      let _0x30adee = 1 - Math.exp(_0x51653d.Weyhq(-_0x45d2f9, 7));
      _0x9d382.x += _0x51653d.Weyhq(_0x51653d.nLLWQ(_0x202882.x, _0x9d382.x), _0x30adee), _0x9d382.y += _0x51653d.FRoQZ(_0x202882.y - _0x9d382.y, _0x30adee), _0x9d382.reach += (+!!_0x28861d - _0x9d382.reach) * _0x51653d.nLLWQ(1, Math.exp(-_0x45d2f9 * (_0x28861d ? 3.2: 1.8)));
      let _0x1a6d86 = _0x23d0c7.rotation * Math.PI / 180, _0x11f102 = _0x9d382.x - _0x3abd37.width / 2, _0x1f22d3 = _0x3abd37.height / 2 - _0x9d382.y, _0x190182 = -Math.sin(_0x1a6d86) * _0x11f102 + _0x51653d.Weyhq(Math.cos(_0x1a6d86), _0x1f22d3);
      _0x9d382.lightY = u(_0x190182 / (_0x3abd37.height * 0.5) * 3, -4, 4), _0x4e5fc1();
      let _0xf6f46b = _0x9d382.intro < 1 || Math.abs(_0x51653d.nLLWQ(+!!_0x28861d, _0x9d382.reach)) > 0.002 || Math.abs(_0x202882.x - _0x9d382.x) + Math.abs(_0x202882.y - _0x9d382.y) > 0.3;
      _0x1678a3 || _0xf6f46b ? _0x21d0da = requestAnimationFrame(_0x52b9f9): _0x4afd74 = 0;
    }, _0x27c39d = () => {
      !_0x21d0da && _0x563d8b && !document.hidden && (_0x21d0da = requestAnimationFrame(_0x52b9f9));
    }, _0x2b070c = () => {
      let _0x62bb78 = _0x39366e.current, _0x464862 = Math.max(1, _0x1f7a0a.clientWidth), _0x3ac81d = Math.max(1, _0x1f7a0a.clientHeight), _0x2eda1a = Math.min(_0x62bb78.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x3abd37.width = _0x464862, _0x3abd37.height = _0x3ac81d, _0x3891bf.width = Math.max(1, Math.round(_0x464862 * _0x2eda1a)), _0x3891bf.height = Math.max(1, Math.round(_0x3ac81d * _0x2eda1a));
      let _0xb575b7 = _0x62bb78.quality * _0x2eda1a;
      _0x464862 * _0x3ac81d * _0xb575b7 * _0xb575b7 > l && (_0xb575b7 = Math.sqrt(l / (_0x464862 * _0x3ac81d))), _0x3abd37.fieldWidth = Math.max(1, Math.round(_0x464862 * _0xb575b7)), _0x3abd37.fieldHeight = Math.max(1, Math.round(_0x3ac81d * _0xb575b7)), _0x21d0da || _0x4e5fc1(), _0x27c39d();
    }, _0x1d57d6 = _0x3b5b05 => {
      let _0x12f951 = _0x1f7a0a['getBoundingC' + 'lientRect']();
      _0x202882.x = _0x3b5b05.clientX - _0x12f951.left, _0x202882.y = _0x3b5b05.clientY - _0x12f951.top, _0x202882.inside = _0x202882.x >= 0 && _0x202882.y >= 0 && _0x202882.x <= _0x12f951.width && _0x202882.y <= _0x12f951.height, _0x27c39d();
    }, _0x6e9444 = () => {
      _0x202882.inside = !1, _0x27c39d();
    }, _0x6f6734 = () => {
      _0x4afd74 = 0, _0x27c39d();
    }, _0x54eb3f = new ResizeObserver(_0x2b070c);
    _0x54eb3f.observe(_0x1f7a0a);
    let _0x4789cc = new IntersectionObserver(_0x5a0afe => {
      _0x563d8b = _0x5a0afe.some(_0x5ad72a => _0x5ad72a['isIntersecti' + 'ng']), _0x563d8b && (_0x4afd74 = 0, _0x51653d.wnaHY(_0x27c39d));
    });
    _0x4789cc.observe(_0x1f7a0a), window['addEventList' + 'ener']('pointermove', _0x1d57d6, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x6e9444), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x6f6734), _0x51653d.wnaHY(_0x2b070c);
    let _0x2f69ba = _0x39366e.current.quality, _0x2aef1e = _0x39366e.current.dpr;
    return _0x130729.current = () => {
      let _0x54d45f = _0x39366e.current;
      if (_0x51653d.CjLun(_0x54d45f.quality, _0x2f69ba) || _0x54d45f.dpr !== _0x2aef1e) {
        _0x2f69ba = _0x54d45f.quality, _0x2aef1e = _0x54d45f.dpr, _0x2b070c();
        return;
      }
      _0x21d0da || _0x4e5fc1(), _0x27c39d();
    }, () => {
      _0x4aa692.TsibB(cancelAnimationFrame, _0x21d0da), _0x130729.current = null, _0x54eb3f.disconnect(), _0x4789cc.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x1d57d6), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x6e9444), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x6f6734), _0x187263 && _0x59ec6c['deleteTextur' + 'e'](_0x187263), _0x59ec6c['deleteFrameb' + 'uffer'](_0x4b2a44), _0x59ec6c['deleteProgra' + 'm'](_0x43769f.program), _0x59ec6c['deleteProgra' + 'm'](_0x2e168d.program), _0x59ec6c.deleteBuffer(_0x43fe62), _0x59ec6c['deleteVertex' + 'Array'](_0x3df08a), _0x59ec6c.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x130729.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x2931cd, 'className': 'beams-contai' + 'ner' + (_0x1fc120 ? ' ' + _0x1fc120: ''), 'style': _0x1b5ae0 ? {
      'background': _0x1b5ae0, ..._0x36e207
    }
    : _0x36e207, ..._0x183925, 'children': (0, i.jsx)(_0x965cec, {
      'canvasRef': _0xa5339, 'className': 'beams-canvas'
    })
  });
};
export {
  p as Beams, p as default
};

import {
  i as _0x34ebd8, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x59eac6
}
from './shell-DFEDs_Hm.js';
var r = _0x34ebd8(), i = t(), a = 2400, o = 5, s = 2.6, c = 7.5, l = 0.56, u = 24, d = {
  'focus': 0, 'part': 1, 'none': 2
}, f = {
  'dots': 0, 'dashes': 0.45, 'lines': 1
}, p = {
  'depth': 0, 'along': 1, 'across': 2
}, m = [0, 0.75, 0.35], h = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], ee = [1, 0.5, 0.55], g = Math.PI / 180, _ = 1 / (2 * Math.tan(l / 2)), v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n', te = v + '\n' + ('\nuniform flo' + 'at uTime;\nun' + 'iform float ' + 'uTwist;\nunif' + 'orm float uR' + 'oll;\nuniform' + ' float uWave' + 's;\nuniform f' + 'loat uWidth;' + '\nuniform flo' + 'at uRibbon;\n' + 'uniform mat3' + ' uOrient;\nun' + 'iform float ' + 'uScale;\nunif' + 'orm vec4 uPl' + 'ace;\nuniform' + ' float uVolu' + 'me;\n\nfloat h' + 'ash11(float ' + 'n) {\n  retur' + 'n fract(sin(' + 'n * 91.3458)' + ' * 47453.545' + '3);\n}\n\nvec3 ' + 'centerLocal(' + 'float s) {\n ' + ' float t = u' + 'Time;\n  floa' + 't ph = uPlac' + 'e.w;\n  float' + ' x = s * ' + u.toFixed(1) + (';\n  float y ' + '= uWaves * (' + '0.52 * sin(x' + ' * 0.43 + t ' + '* 0.31 + ph)' + ' + 0.26 * si' + 'n(x * 0.79 -' + ' t * 0.23 + ' + '1.3 + ph * 0' + '.7)) + uPlac' + 'e.x + x * uP' + 'lace.z;\n  fl' + 'oat z = uWav' + 'es * 0.65 * ' + 'sin(x * 0.33' + ' + t * 0.19 ' + '+ 0.7 + ph *' + ' 1.3) + uPla' + 'ce.y;\n  retu' + 'rn vec3(x, y' + ', z);\n}\n\nflo' + 'at twistAt(f' + 'loat s, floa' + 't layer) {\n ' + ' float x = s' + ' * ') + u.toFixed(1) + (';\n  return u' + 'Twist * 0.48' + '3 * x + uRol' + 'l + uPlace.w' + ' * 0.6 + lay' + 'er * uVolume' + ' * 0.42 + 0.' + '5 * sin(x * ' + '0.26 + uTime' + ' * 0.27 + uP' + 'lace.w);\n}\n\n' + 'vec3 ribbonP' + 'oint(float s' + ', float v, f' + 'loat n, floa' + 't layer, out' + ' vec3 normal' + ') {\n  vec3 c' + '0 = centerLo' + 'cal(s);\n  ve' + 'c3 c1 = cent' + 'erLocal(s + ' + '0.004);\n  ve' + 'c3 tangent =' + ' normalize(c' + '1 - c0);\n  v' + 'ec3 up = vec' + '3(0.0, 1.0, ' + '0.0);\n  vec3' + ' n0 = normal' + 'ize(up - tan' + 'gent * dot(u' + 'p, tangent))' + ';\n  vec3 b0 ' + '= cross(tang' + 'ent, n0);\n  ' + 'float th = t' + 'wistAt(s, la' + 'yer);\n  vec3' + ' across = co' + 's(th) * n0 +' + ' sin(th) * b' + '0;\n  vec3 sh' + 'eet = -sin(t' + 'h) * n0 + co' + 's(th) * b0;\n' + '  float half' + 'Width = uWid' + 'th * (0.78 +' + ' 0.22 * cos(' + 's * 3.14159)' + ');\n  vec3 lo' + 'cal = c0 + a' + 'cross * v * ' + 'halfWidth + ' + 'sheet * (n +' + ' layer * uVo' + 'lume * 0.16)' + ' * halfWidth' + ';\n  normal =' + ' uOrient * s' + 'heet;\n  retu' + 'rn uOrient *' + ' (local * uS' + 'cale);\n}\n')) + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '3 uEye;\nunif' + 'orm vec2 uVi' + 'ewport;\nunif' + 'orm float uD' + 'pr;\nuniform ' + 'float uFiber' + 's;\nuniform f' + 'loat uDots;\n' + 'uniform floa' + 't uFlow;\nuni' + 'form float u' + 'Size;\nunifor' + 'm float uFoc' + 'us;\nuniform ' + 'float uDof;\n' + 'uniform floa' + 't uMaxCoc;\nu' + 'niform float' + ' uFocal;\nuni' + 'form float u' + 'Intro;\nunifo' + 'rm vec4 uPul' + 'se;\nuniform ' + 'vec4 uHover;' + '\nuniform flo' + 'at uPart;\nun' + 'iform float ' + 'uDotLength;\n' + 'uniform floa' + 't uSparkle;\n' + 'uniform floa' + 't uDepthSpre' + 'ad;\nuniform ' + 'float uGain;' + '\nuniform flo' + 'at uTips;\nun' + 'iform float ' + 'uTint;\nunifo' + 'rm float uGr' + 'adient;\nunif' + 'orm float uF' + 'old;\n\nout ve' + 'c2 vLocal;\no' + 'ut float vRa' + 'dius;\nout fl' + 'oat vSegment' + ';\nout vec3 v' + 'Light;\nout f' + 'loat vTint;\n' + '\nvec3 projec' + 't(vec3 world' + ', out float ' + 'depth) {\n  v' + 'ec4 clip = u' + 'ViewProj * v' + 'ec4(world, 1' + '.0);\n  depth' + ' = clip.w;\n ' + ' vec2 ndc = ' + 'clip.xy / cl' + 'ip.w;\n  retu' + 'rn vec3((ndc' + ' * 0.5 + 0.5' + ') * uViewpor' + 't, clip.w);\n' + '}\n\nvec2 part' + '(vec2 px) {\n' + '  if (uPart ' + '<= 0.0 || uH' + 'over.w <= 0.' + '0) return px' + ';\n  vec2 awa' + 'y = px - uHo' + 'ver.xy;\n  fl' + 'oat dist = l' + 'ength(away);' + '\n  float rad' + 'ius = uHover' + '.z;\n  float ' + 'push = uPart' + ' * u' + ('Hover.w * ra' + 'dius * 0.55 ' + '* exp(-dist ' + '* dist / (ra' + 'dius * radiu' + 's));\n  retur' + 'n px + away ' + '/ max(dist, ' + '1e-3) * push' + ' * smoothste' + 'p(0.0, radiu' + 's * 0.25, di' + 'st);\n}\n\nvoid' + ' main() {\n  ' + 'int perFiber' + ' = int(uDots' + ');\n  int fib' + 'er = gl_Inst' + 'anceID / per' + 'Fiber;\n  int' + ' bead = gl_I' + 'nstanceID - ' + 'fiber * perF' + 'iber;\n  floa' + 't fi = float' + '(fiber);\n  f' + 'loat fk = fl' + 'oat(bead);\n\n' + '  float seed' + ' = hash11(fi' + ' * 1.731 + u' + 'Ribbon * 17.' + '0);\n  float ' + 's = fract((f' + 'k + uFlow + ' + 'seed * uDots' + ') / uDots) -' + ' 0.5;\n  floa' + 't sNext = s ' + '+ 1.0 / uDot' + 's;\n  float l' + 'ayer = mod(f' + 'i, 3.0) - 1.' + '0;\n  float s' + 'lot = floor(' + 'fi / 3.0);\n ' + ' float perLa' + 'yer = max(fl' + 'oor(uFibers ' + '/ 3.0), 1.0)' + ';\n  float v ' + '= ((slot + 0' + '.5) / perLay' + 'er) * 2.0 - ' + '1.0 + (hash1' + '1(fi * 3.113' + ' + 4.0) - 0.' + '5) * (1.6 / ' + 'perLayer) + ' + 'layer * 0.12' + ' / perLayer;' + '\n  float dep' + 'thOffset = (' + 'hash11(fi * ' + '7.919 + 2.0)' + ' - 0.5) * uD' + 'epthSpread *' + ' (0.35 + 6.0' + ' * s * s);\n\n' + '  vec3 norma' + 'l;\n  vec3 wo' + 'rld = ribbon' + 'Point(s, v, ' + 'depthOffset,' + ' layer, norm' + 'al);\n  vec3 ' + 'nextNormal;\n' + '  vec3 nextW' + 'orld = ribbo' + 'nPoint(sNext' + ', v, depthOf' + 'fset, layer,' + ' nextNormal)' + ';\n\n ') + (' float depth' + ';\n  vec3 p0 ' + '= project(wo' + 'rld, depth);' + '\n  float nex' + 'tDepth;\n  ve' + 'c3 p1 = proj' + 'ect(nextWorl' + 'd, nextDepth' + ');\n  vec2 px' + ' = part(p0.x' + 'y);\n  vec2 p' + 'xNext = part' + '(p1.xy);\n\n  ' + 'float baseRa' + 'dius = max(0' + '.5 * uSize *' + ' uDpr * uFoc' + 'al / max(dep' + 'th, 0.1), 0.' + '45);\n  float' + ' coc = min(u' + 'Dof * abs(1.' + '0 - uFocus /' + ' max(depth, ' + '0.1)) * uVie' + 'wport.y * 0.' + '035, uMaxCoc' + ' * uDpr);\n  ' + 'float radius' + ' = baseRadiu' + 's + coc;\n  f' + 'loat spill =' + ' max(10.0 * ' + 'uDpr, baseRa' + 'dius);\n  flo' + 'at energy = ' + 'pow(baseRadi' + 'us / min(rad' + 'ius, spill),' + ' 1.25) * pow' + '(min(1.0, sp' + 'ill / radius' + '), 2.0);\n\n  ' + 'vec3 toEye =' + ' normalize(u' + 'Eye - world)' + ';\n  float fa' + 'cing = abs(d' + 'ot(normalize' + '(normal), to' + 'Eye));\n  flo' + 'at focalPx =' + ' uViewport.y' + ' * ')) + _.toFixed(5) + (' / max(depth' + ', 0.1);\n  fl' + 'oat widthPx ' + '= 2.0 * uWid' + 'th * uScale ' + '* focalPx;\n ' + ' float stack' + ' = (widthPx ' + '* facing + 2' + '.0 * baseRad' + 'ius) / (widt' + 'hPx + 2.0 * ' + 'baseRadius);' + '\n  float spa' + 'cingFace = l' + 'ength(nextWo' + 'rld - world)' + ' * focalPx;\n' + '  float trai' + 'l = (length(' + 'p1.xy - p0.x' + 'y) + 2.0 * b' + 'aseRadius) /' + ' (spacingFac' + 'e + 2.0 * ba' + 'seRadius);\n ' + ' float crowd' + ' = sqrt(clam' + 'p(stack * tr' + 'ail, 0.002, ' + '1.0));\n  flo' + 'at fold = po' + 'w(1.0 - faci' + 'ng, 6.0) * u' + 'Fold;\n  floa' + 't endFade = ' + 'smoothstep(0' + '.5, 0.4, abs' + '(s)) * smoot' + 'hstep(1.6, 4' + '.2, depth);\n' + '  float tipE' + 'nd = mix(0.6' + ', 0.06 + 0.2' + '6 * hash11(f' + 'i * 9.137 + ' + 'uPlace.w * 3' + '.0), uTips);' + '\n  float tip' + ' = exp(-pow(' + '(s - tipEnd)' + ' / 0.0065, 2' + '.0)) * uTips' + ';\n  endFade ' + '*= smoothste' + 'p(tipEnd + 0' + '.003, tipEnd' + ' - 0.001, s)' + ';\n  float ap' + 'pear = smoot' + 'hstep(0.0, 0' + '.12, uIntro ' + '* 1.3 - (s +' + ' 0.5) - seed' + ' * 0.12);\n  ' + 'float twinkl' + 'ePhase = has' + 'h11(fi * 13.' + '7 + fk * 0.9' + '17 + uRibbon' + ' * 3.0);\n  f' + 'loat twinkle' + ' = pow(max(s' + 'in(uTime * (' + '1.2 + 2.6 * ' + 'twinklePhase' + ') * 3.0 + tw' + 'inklePhase *' + ' 61.0), 0.0)' + ', 36.0) * uS' + 'parkle * (1.' + '0 - 0.85 * u' + 'DotLength);\n' + '  fl' + ('oat pulseGap' + ' = abs(s - u' + 'Pulse.x) - u' + 'Pulse.y * 0.' + '42;\n  float ' + 'pulse = uPul' + 'se.z * exp(-' + 'pulseGap * p' + 'ulseGap / 0.' + '0018) * (abs' + '(uPulse.w - ' + 'uRibbon) < 0' + '.5 ? 1.0 : 0' + '.35);\n  floa' + 't strength =' + ' mix(0.45, 1' + '.0, hash11(f' + 'i * 5.37 + 1' + '.0)) * mix(1' + '.0, 0.72, ab' + 's(layer) * u' + 'Volume);\n  f' + 'loat intensi' + 'ty = energy ' + '* crowd * st' + 'rength * end' + 'Fade * appea' + 'r * 0.8 * uG' + 'ain * (1.0 +' + ' fold * 7.0 ' + '+ twinkle * ' + '5.0 + pulse ' + '* 4.0 + tip ' + '* 7.0);\n  fl' + 'oat highligh' + 't = clamp(fo' + 'ld * 0.55 + ' + 'twinkle + pu' + 'lse + tip, 0' + '.0, 1.0);\n\n ' + ' vec2 segmen' + 't = (pxNext ' + '- px) * uDot' + 'Length;\n  fl' + 'oat segmentL' + 'ength = leng' + 'th(segment);' + '\n  intensity' + ' *= mix(1.0,' + ' (2.0 * radi' + 'us) / (segme' + 'ntLength + 2' + '.0 * radius)' + ' * 1.6, uDot' + 'Length);\n  v' + 'ec2 axis = s' + 'egmentLength' + ' > 1e-3 ? se' + 'gment / segm' + 'entLength : ' + 'vec2(1.0, 0.' + '0);\n  vec2 p' + 'erp = vec2(-' + 'axis.y, axis' + '.x);\n  vec2 ' + 'corner = vec' + '2(gl_VertexI' + 'D == 1 || gl' + '_VertexID ==' + ' 3 ? 1.0 : 0' + '.0, gl_Verte' + 'xID >= 2 ? 1' + '.0 : 0.0);\n ' + ' float along' + ' = mix(-radi' + 'us, segmentL' + 'ength + radi' + 'us, corner.x' + ');\n  float a' + 'cross = mix(' + '-radius, rad' + 'ius, corner.' + 'y);\n  vec2 p' + 'osit') + ('ion = px + a' + 'xis * along ' + '+ perp * acr' + 'oss;\n\n  vLoc' + 'al = vec2(al' + 'ong, across)' + ';\n  vRadius ' + '= radius;\n  ' + 'vSegment = s' + 'egmentLength' + ';\n  vLight =' + ' vec3(intens' + 'ity, highlig' + 'ht, coc / ma' + 'x(radius, 1e' + '-3));\n  floa' + 't depthTint ' + '= clamp(uTin' + 't + smoothst' + 'ep(uFocus, u' + 'Focus + 5.0,' + ' depth) * 0.' + '5, 0.0, 1.0)' + ';\n  vTint = ' + 'uGradient < ' + '0.5 ? depthT' + 'int : uGradi' + 'ent < 1.5 ? ' + 'smoothstep(-' + '0.42, 0.42, ' + 's) : clamp(v' + ' * 0.5 + 0.5' + ', 0.0, 1.0);' + '\n  if (inten' + 'sity < 0.000' + '5) position ' + '= vec2(-1e4)' + ';\n  gl_Posit' + 'ion = vec4(p' + 'osition / uV' + 'iewport * 2.' + '0 - 1.0, 0.0' + ', 1.0);\n}')), ne = v + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '2 uViewport;' + '\nuniform flo' + 'at uDpr;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uSiz' + 'e;\nuniform f' + 'loat uFocus;' + '\nuniform flo' + 'at uDof;\nuni' + 'form float u' + 'MaxCoc;\nunif' + 'orm float uF' + 'ocal;\nunifor' + 'm float uInt' + 'ro;\nuniform ' + 'float uSpark' + 'le;\nuniform ' + 'float uScale' + ';\nuniform fl' + 'oat uGradien' + 't;\nuniform f' + 'loat uGain;\n' + '\nout vec2 vL' + 'ocal;\nout fl' + 'oat vRadius;' + '\nout float v' + 'Segment;\nout' + ' vec3 vLight' + ';\nout float ' + 'vTint;\n\nfloa' + 't hash11(flo' + 'at n) {\n  re' + 'turn fract(s' + 'in(n * 91.34' + '58) * 47453.' + '5453);\n}\n\nvo' + 'id main() {\n' + '  float id =' + ' float(gl_In' + 'stanceID);\n ' + ' vec3 seed =' + ' vec3(hash11' + '(id * 1.37 +' + ' 0.3), hash1' + '1(id * 2.91 ' + '+ 1.7), hash' + '11(id * 4.17' + ' + 2.9));\n  ' + 'vec3 box = v' + 'ec3(9.0, 5.4' + ', 6.0);\n  ve' + 'c3 p = (seed' + ' - 0.5) * bo' + 'x;\n  p.z -= ' + '0.6;\n  p += ' + '0.18 * vec3(' + 'sin(uTime * ' + '0.21 + seed.' + 'x * 40.0), s' + 'in(uTime * 0' + '.17 + seed.y' + ' * 40.0), si' + 'n(uTime * 0.' + '13 + seed.z ' + '* 40.0));\n  ' + 'p *= mix(1.0' + ', uScale, 0.' + '5);\n  vec4 c' + 'lip = uViewP' + 'roj * vec4(p' + ', 1.0);\n  fl' + 'oat depth = ' + 'clip.w;\n  ve' + 'c2 px = (cli' + 'p.xy / clip.' + 'w * 0.5 + 0.' + '5) * uViewpo' + 'rt;\n  float ' + 'size = uSize' + ' * m' + ('ix(0.5, 1.4,' + ' hash11(id *' + ' 7.7));\n  fl' + 'oat baseRadi' + 'us = max(0.5' + ' * size * uD' + 'pr * uFocal ' + '/ max(depth,' + ' 0.1), 0.45)' + ';\n  float co' + 'c = min(uDof' + ' * abs(1.0 -' + ' uFocus / ma' + 'x(depth, 0.1' + ')) * uViewpo' + 'rt.y * 0.035' + ', uMaxCoc * ' + 'uDpr * 1.6);' + '\n  float rad' + 'ius = baseRa' + 'dius + coc;\n' + '  float spil' + 'l = max(10.0' + ' * uDpr, bas' + 'eRadius);\n  ' + 'float energy' + ' = pow(baseR' + 'adius / min(' + 'radius, spil' + 'l), 0.9) * p' + 'ow(min(1.0, ' + 'spill / radi' + 'us), 2.0);\n ' + ' float twink' + 'le = pow(max' + '(sin(uTime *' + ' (0.8 + 1.6 ' + '* seed.y) * ' + '2.0 + seed.z' + ' * 50.0), 0.' + '0), 8.0);\n  ' + 'float intens' + 'ity = energy' + ' * (0.35 + 0' + '.65 * twinkl' + 'e) * mix(0.4' + ', 1.0, seed.' + 'x) * smooths' + 'tep(0.3, 1.0' + ', uIntro) * ' + '(depth > 0.2' + ' ? 1.0 : 0.0' + ');\n  vec2 co' + 'rner = vec2(' + 'gl_VertexID ' + '== 1 || gl_V' + 'ertexID == 3' + ' ? 1.0 : 0.0' + ', gl_VertexI' + 'D >= 2 ? 1.0' + ' : 0.0) * 2.' + '0 - 1.0;\n  v' + 'ec2 position' + ' = px + corn' + 'er * radius;' + '\n  vLocal = ' + 'corner * rad' + 'ius;\n  vRadi' + 'us = radius;' + '\n  vSegment ' + '= 0.0;\n  vLi' + 'ght = vec3(i' + 'ntensity * 0' + '.8 * uGain, ' + '0.3 + 0.6 * ' + 'twinkle * uS' + 'parkle, coc ' + '/ max(radius' + ', 1e-3));\n  ' + 'vTint = uGra' + 'dient < 0.5 ' + '? 0.45 + 0.5' + '5 * seed.y :' + ' see') + ('d.y;\n  gl_Po' + 'sition = vec' + '4(position /' + ' uViewport *' + ' 2.0 - 1.0, ' + '0.0, 1.0);\n}')), y = v + ('\nuniform vec' + '3 uGlowColor' + ';\nuniform ve' + 'c3 uLineColo' + 'r;\nuniform v' + 'ec3 uSeconda' + 'ryColor;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vSegment' + ';\nin vec3 vL' + 'ight;\nin flo' + 'at vTint;\nou' + 't vec4 outCo' + 'lor;\nvoid ma' + 'in() {\n  flo' + 'at along = c' + 'lamp(vLocal.' + 'x, 0.0, vSeg' + 'ment);\n  flo' + 'at d = lengt' + 'h(vec2(vLoca' + 'l.x - along,' + ' vLocal.y));' + '\n  float rho' + ' = d / max(v' + 'Radius, 1e-3' + ');\n  if (rho' + ' > 1.0) disc' + 'ard;\n  float' + ' soft = clam' + 'p(2.6 / max(' + 'vRadius, 1e-' + '3), 0.14, 1.' + '0);\n  float ' + 'disk = 1.0 -' + ' smoothstep(' + '1.0 - soft, ' + '1.0, rho);\n ' + ' float bokeh' + ' = disk * (0' + '.94 + 0.08 *' + ' smoothstep(' + '0.55, 0.95, ' + 'rho));\n  flo' + 'at core = ex' + 'p(-rho * rho' + ' * 3.2);\n  f' + 'loat shape =' + ' mix(core, b' + 'okeh, smooth' + 'step(0.25, 0' + '.7, vLight.z' + '));\n  vec3 c' + 'olor = mix(m' + 'ix(uGlowColo' + 'r, uSecondar' + 'yColor, vTin' + 't), uLineCol' + 'or, vLight.y' + ');\n  outColo' + 'r = vec4(col' + 'or * shape *' + ' vLight.x, s' + 'hape * vLigh' + 't.x);\n}'), b = v + ('\nout vec2 vU' + 'v;\nvoid main' + '() {\n  vec2 ' + 'p = vec2(gl_' + 'VertexID == ' + '1 ? 3.0 : -1' + '.0, gl_Verte' + 'xID == 2 ? 3' + '.0 : -1.0);\n' + '  vUv = p * ' + '0.5 + 0.5;\n ' + ' gl_Position' + ' = vec4(p, 0' + '.0, 1.0);\n}'), x = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvec' + '3 pick(vec2 ' + 'uv) {\n  vec3' + ' c = texture' + '(uSource, uv' + ').rgb;\n  flo' + 'at peak = ma' + 'x(max(c.r, c' + '.g), c.b);\n ' + ' return c * ' + 'smoothstep(0' + '.35, 1.2, pe' + 'ak);\n}\nvoid ' + 'main() {\n  v' + 'ec2 o = uTex' + 'el;\n  vec3 c' + ' = pick(vUv ' + '+ vec2(-o.x,' + ' -o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, -o.y)' + ') + pick(vUv' + ' + vec2(-o.x' + ', o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, o.y))' + ';\n  outColor' + ' = vec4(c * ' + '0.25, 1.0);\n' + '}'), S = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v).rgb * 4.0' + ';\n  c += tex' + 'ture(uSource' + ', vUv + vec2' + '(-o.x, -o.y)' + ').rgb;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(o.x, -' + 'o.y)).rgb;\n ' + ' c += textur' + 'e(uSource, v' + 'Uv + vec2(-o' + '.x, o.y)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb;\n  outC' + 'olor = vec4(' + 'c / 8.0, 1.0' + ');\n}'), C = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v + vec2(-o.' + 'x * 2.0, 0.0' + ')).rgb;\n  c ' + '+= texture(u' + 'Source, vUv ' + '+ vec2(-o.x,' + ' o.y)).rgb *' + ' 2.0;\n  c +=' + ' texture(uSo' + 'urce, vUv + ' + 'vec2(0.0, o.' + 'y * 2.0)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb * 2.0;\n' + '  c += textu' + 're(uSource, ' + 'vUv + vec2(o' + '.x * 2.0, 0.' + '0)).rgb;\n  c' + ' += texture(' + 'uSource, vUv' + ' + vec2(o.x,' + ' -o.y)).rgb ' + '* 2.0;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(0.0, -' + 'o.y * 2.0)).' + 'rgb;\n  c += ' + 'texture(uSou' + 'rce, vUv + v' + 'ec2(-o.x, -o' + '.y)).rgb * 2' + '.0;\n  outCol' + 'or = vec4(c ' + '/ 12.0, 1.0)' + ';\n}'), re = v + ('\nuniform sam' + 'pler2D uScen' + 'e;\nuniform s' + 'ampler2D uBl' + 'oom;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uBrightn' + 'ess;\nuniform' + ' float uLigh' + 'tMode;\nunifo' + 'rm float uGr' + 'ain;\nuniform' + ' float uVign' + 'ette;\nunifor' + 'm float uFra' + 'me;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uDpr;\nin v' + 'ec2 vUv;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec2 p) ' + '{\n  vec3 q =' + ' fract(vec3(' + 'p.xyx) * 0.1' + '031);\n  q +=' + ' dot(q, q.yz' + 'x + 33.33);\n' + '  return fra' + 'ct((q.x + q.' + 'y) * q.z);\n}' + '\n\nfloat smoo' + 'ther(float x' + ') {\n  x = cl' + 'amp(x, 0.0, ' + '1.0);\n  retu' + 'rn x * x * x' + ' * (x * (x *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec4 sc' + 'ene = textur' + 'e(uScene, vU' + 'v);\n  vec3 b' + 'loom = textu' + 're(uBloom, v' + 'Uv).rgb;\n  v' + 'ec3 light = ' + '(scene.rgb +' + ' bloom * uGl' + 'ow) * uBrigh' + 'tness;\n  flo' + 'at reach = m' + 'ax(uVignette' + ' * 0.3, 1e-4' + ');\n  float m' + 'ask = uVigne' + 'tte > 0.0 ? ' + 'smoother(vUv' + '.x / reach) ' + '* smoother((' + '1.0 - vUv.x)' + ' / reach) * ' + 'smoother(vUv' + '.y / reach) ' + '* smoother((' + '1.0 - vUv.y)' + ' / reach) : ' + '1.0;\n  vec2 ' + 'cell = floor' + '(vUv * uView' + ' / max(uDpr,' + ' 1.0));\n  fl' + 'oat grain = ' + 'hash(cell + ' + 'uFrame * 17.' + '31) + hash(c' + 'ell * 1.31 +' + ' uFrame * 3.' + '7 + 9.1) - 1' + '.0;\n' + ('  if (uLight' + 'Mode > 0.5) ' + '{\n    float ' + 'amount = sce' + 'ne.a * uBrig' + 'htness;\n    ' + 'float ink = ' + '(1.0 - exp(-' + 'amount * 1.5' + ')) * mask;\n ' + '   ink = cla' + 'mp(ink * (1.' + '0 + grain * ' + 'uGrain * 2.0' + '), 0.0, 1.0)' + ';\n    vec3 h' + 'ue = clamp(s' + 'cene.rgb / m' + 'ax(scene.a, ' + '1e-4), 0.0, ' + '1.0);\n    ve' + 'c3 tone = hu' + 'e * mix(1.0,' + ' 0.72, clamp' + '(amount * 0.' + '35, 0.0, 1.0' + '));\n    outC' + 'olor = vec4(' + 'tone * ink, ' + 'ink);\n    re' + 'turn;\n  }\n  ' + 'vec3 color =' + ' (1.0 - exp(' + '-light * 1.2' + '5)) * mask;\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  color ' + '= max(color ' + '+ grain * uG' + 'rain * (0.25' + ' + 0.75 * sq' + 'rt(peak)), 0' + '.0);\n  outCo' + 'lor = vec4(c' + 'olor, max(co' + 'lor.r, max(c' + 'olor.g, colo' + 'r.b)));\n}')), ie = ('uTime.uTwist' + '.uRoll.uWave' + 's.uWidth.uRi' + 'bbon.uOrient' + '.uScale.uPla' + 'ce.uVolume.u' + 'ViewProj.uEy' + 'e.uViewport.' + 'uDpr.uFibers' + '.uDots.uFlow' + '.uSize.uFocu' + 's.uDof.uMaxC' + 'oc.uFocal.uI' + 'ntro.uPulse.' + 'uHover.uPart' + '.uDotLength.' + 'uSparkle.uDe' + 'pthSpread.uG' + 'ain.uTips.uT' + 'int.uGradien' + 't.uFold.uGlo' + 'wColor.uLine' + 'Color.uSecon' + 'daryColor').split('.'), ae = ['uViewProj', 'uViewport', 'uDpr', 'uTime', 'uSize', 'uFocus', 'uDof', 'uMaxCoc', 'uFocal', 'uIntro', 'uSparkle', 'uScale', 'uGradient', 'uGain', 'uGlowColor', 'uLineColor', 'uSecondaryCo' + 'lor'], w = ['uSource', 'uTexel'], oe = ['uScene', 'uBloom', 'uGlow', 'uBrightness', 'uLightMode', 'uGrain', 'uVignette', 'uFrame', 'uView', 'uDpr'], T = (_0x216b00, _0x4ba400, _0x570d27) => Math.min(_0x570d27, Math.max(_0x4ba400, _0x216b00)), E = (_0x502f0f, _0xa5160a, _0x39cd60) => {
  let _0x5bd68e = _0x502f0f.createShader(_0xa5160a);
  return _0x5bd68e ? (_0x502f0f.shaderSource(_0x5bd68e, _0x39cd60), _0x502f0f['compileShade' + 'r'](_0x5bd68e), _0x502f0f['getShaderPar' + 'ameter'](_0x5bd68e, _0x502f0f['COMPILE_STAT' + 'US']) ? _0x5bd68e: (_0x502f0f.deleteShader(_0x5bd68e), null)): null;
}, D = (_0x3bc57a, _0x218205, _0x5b2e6c, _0x4be89f) => {
  let _0x9380b9 = E(_0x3bc57a, _0x3bc57a['VERTEX_SHADE' + 'R'], _0x218205), _0x4bd3f7 = E(_0x3bc57a, _0x3bc57a['FRAGMENT_SHA' + 'DER'], _0x5b2e6c), _0x14a3d0 = _0x3bc57a['createProgra' + 'm']();
  if (!_0x9380b9 || !_0x4bd3f7 || !_0x14a3d0) return null;
  if (_0x3bc57a.attachShader(_0x14a3d0, _0x9380b9), _0x3bc57a.attachShader(_0x14a3d0, _0x4bd3f7), _0x3bc57a.linkProgram(_0x14a3d0), _0x3bc57a.deleteShader(_0x9380b9), _0x3bc57a.deleteShader(_0x4bd3f7), !_0x3bc57a['getProgramPa' + 'rameter'](_0x14a3d0, _0x3bc57a.LINK_STATUS)) return _0x3bc57a['deleteProgra' + 'm'](_0x14a3d0), null;
  let _0x258d30 = {};
  for (let _0x3f8689 of _0x4be89f) _0x258d30[_0x3f8689] = _0x3bc57a['getUniformLo' + 'cation'](_0x14a3d0, _0x3f8689);
  return {
    'program': _0x14a3d0, 'uniforms': _0x258d30
  };
}, se = (_0x58cd8b, _0x260f0c, _0x2ef151, _0x281a0a) => {
  const _0x3143b0 = {
    'XWPca': function(_0x3d66c1, _0x5dfb11) {
      return _0x3d66c1 / _0x5dfb11;
    }, 'ojVDn': function(_0x5322ee, _0x3764bd) {
      return _0x5322ee / _0x3764bd;
    }
  };
  let _0x45305e = _0x3143b0.XWPca(1, Math.tan(_0x58cd8b / 2)), _0xd7f227 = _0x3143b0.ojVDn(1, _0x2ef151 - _0x281a0a);
  return[_0x45305e / _0x260f0c, 0, 0, 0, 0, _0x45305e, 0, 0, 0, 0, (_0x281a0a + _0x2ef151) * _0xd7f227, -1, 0, 0, 2 * _0x281a0a * _0x2ef151 * _0xd7f227, 0];
}, ce = (_0x441d7f, _0x58ee59) => {
  const _0x1d50cf = {
    'mqXHO': function(_0x255bb0, _0xbb454f) {
      return _0x255bb0 + _0xbb454f;
    }, 'NxwbO': function(_0x458a34, _0x22065c) {
      return _0x458a34 * _0x22065c;
    }, 'uiPXL': function(_0x5402eb, _0x1b0bc6) {
      return _0x5402eb + _0x1b0bc6;
    }
  };
  let _0xbddba4 = Array(16);
  for (let _0x161041 = 0; _0x161041 < 4; _0x161041 += 1) for (let _0x1399a0 = 0; _0x1399a0 < 4; _0x1399a0 += 1) _0xbddba4[_0x161041 * 4 + _0x1399a0] = _0x1d50cf.mqXHO(_0x1d50cf.NxwbO(_0x441d7f[_0x1399a0], _0x58ee59[_0x161041 * 4]), _0x441d7f[4 + _0x1399a0] * _0x58ee59[_0x161041 * 4 + 1]) + _0x1d50cf.NxwbO(_0x441d7f[8 + _0x1399a0], _0x58ee59[_0x161041 * 4 + 2]) + _0x441d7f[_0x1d50cf.uiPXL(12, _0x1399a0)] * _0x58ee59[_0x161041 * 4 + 3];
  return _0xbddba4;
}, le = (_0x33337d, _0x50b715, _0x42e50d) => {
  const _0x19a69d = {
    'WDfiX': function(_0x4040c8, _0x44f605) {
      return _0x4040c8 < _0x44f605;
    }, 'jVTRa': function(_0x3b96fa, _0x13e8d9) {
      return _0x3b96fa * _0x13e8d9;
    }, 'tOjCS': function(_0x4c69ab, _0x2c6597) {
      return _0x4c69ab * _0x2c6597;
    }, 'pLrRu': function(_0x51fa8e, _0x55ec40) {
      return _0x51fa8e + _0x55ec40;
    }, 'nEaQD': function(_0x4ca065, _0x5863c3) {
      return _0x4ca065 * _0x5863c3;
    }, 'ueMkg': function(_0x27c07c, _0x200bfe, _0x56db07) {
      return _0x27c07c(_0x200bfe, _0x56db07);
    }
  };
  let _0x58a85a = Math.cos(_0x33337d), _0x25b259 = Math.sin(_0x33337d), _0x752b22 = Math.cos(_0x50b715), _0x5467e0 = Math.sin(_0x50b715), _0x1a0c72 = Math.cos(_0x42e50d), _0x5836c8 = Math.sin(_0x42e50d), _0x473d71 = [_0x58a85a, 0, -_0x25b259, 0, 1, 0, _0x25b259, 0, _0x58a85a], _0x9052c8 = [1, 0, 0, 0, _0x752b22, _0x5467e0, 0, -_0x5467e0, _0x752b22], _0x2569b5 = [_0x1a0c72, _0x5836c8, 0, -_0x5836c8, _0x1a0c72, 0, 0, 0, 1], _0x5a7ba5 = (_0x2e8e48, _0x59f4cf) => {
    let _0x5dd82b = Array(9);
    for (let _0x1a427d = 0; _0x1a427d < 3; _0x1a427d += 1) for (let _0xee380c = 0; _0x19a69d.WDfiX(_0xee380c, 3); _0xee380c += 1) _0x5dd82b[_0x1a427d * 3 + _0xee380c] = _0x19a69d.jVTRa(_0x2e8e48[_0xee380c], _0x59f4cf[_0x1a427d * 3]) + _0x19a69d.tOjCS(_0x2e8e48[_0x19a69d.pLrRu(3, _0xee380c)], _0x59f4cf[_0x1a427d * 3 + 1]) + _0x19a69d.nEaQD(_0x2e8e48[6 + _0xee380c], _0x59f4cf[_0x19a69d.pLrRu(_0x1a427d * 3, 2)]);
    return _0x5dd82b;
  };
  return _0x19a69d.ueMkg(_0x5a7ba5, _0x2569b5, _0x5a7ba5(_0x9052c8, _0x473d71));
}, ue = (_0x34373c, _0x2efb14) => [_0x34373c[0] * _0x2efb14[0] + _0x34373c[3] * _0x2efb14[1] + _0x34373c[6] * _0x2efb14[2], _0x34373c[1] * _0x2efb14[0] + _0x34373c[4] * _0x2efb14[1] + _0x34373c[7] * _0x2efb14[2], _0x34373c[2] * _0x2efb14[0] + _0x34373c[5] * _0x2efb14[1] + _0x34373c[8] * _0x2efb14[2]], O = ({
  glowColor: _0x1c6801 = '#8b5cf6', lineColor: _0x13a52b, secondaryColor: _0x5948f6, gradient: _0x46ec1d = 'depth', speed: _0x2c0cd9 = 0.5, scale: _0x5b310f = 1, rotation: _0x2c05b0 = 18, rollSpeed: _0x523b1a = 0.15, layers: _0x33d122 = 3, waves: _0x440f8d = 1, twist: _0x38cd65 = 1.2, threads: _0x4b4a61 = 72, volume: _0x2fc1d1 = 0.7, spread: _0x22f2ed = 1, density: _0x3f72fa = 1, thickness: _0x1c13a8 = 1, flow: _0x15c6bf = 0.4, fiberStyle: _0x1d01b3 = 'dots', tips: _0x59ab29 = 0, foldGlow: _0xcc8fd8 = 1, perspective: _0x528b3f = 0.65, depthOfField: _0x26d7df = 0.85, focusDepth: _0x5d5c67 = 0, particles: _0x414888 = 0.5, sparkle: _0x13dc32 = 0.5, glow: _0x562da8 = 0.8, brightness: _0x5f198f = 1, vignette: _0x14a727 = 0.3, grain: _0x2866d1 = 0.06, mouseInteraction: _0x26463a = !0, hoverEffect: _0x47b16f = 'focus', mouseStrength: _0x47d327 = 1, pulseOnClick: _0x4372c2 = !0, intro: _0x1082da = !0, lightMode: _0x37f097 = !1, paused: _0x3f4c8f = !1, dpr: _0x3e6947, ..._0x1f36d4
}) => {
  const _0x3e1641 = {
    'fZlJD': function(_0x2e4738, _0x550f5f) {
      return _0x2e4738 / _0x550f5f;
    }, 'kCBEf': function(_0x3d5528, _0x332596) {
      return _0x3d5528 + _0x332596;
    }, 'KzLYO': function(_0x231149, _0xe39503) {
      return _0x231149 * _0xe39503;
    }, 'iNiyw': function(_0x43d7ef, _0x222c9) {
      return _0x43d7ef / _0x222c9;
    }, 'WvEsI': function(_0x516b94, _0x32be0a) {
      return _0x516b94**_0x32be0a;
    }, 'MUUps': function(_0x33fa4c, _0x66bca2) {
      return _0x33fa4c / _0x66bca2;
    }, 'KbgPL': function(_0x44b074, _0x1c7fdf, _0x5f098d, _0x490f3a, _0x17503d) {
      return _0x44b074(_0x1c7fdf, _0x5f098d, _0x490f3a, _0x17503d);
    }, 'PYGYZ': function(_0x4e097e, _0x1feb0d) {
      return _0x4e097e - _0x1feb0d;
    }, 'Jogkr': function(_0x37e9d9, _0x5d7304) {
      return _0x37e9d9 * _0x5d7304;
    }, 'WHHLS': function(_0x1618aa, _0x3b72f0) {
      return _0x1618aa * _0x3b72f0;
    }, 'OYgOu': function(_0xfdd8d6, _0x3564f8) {
      return _0xfdd8d6 < _0x3564f8;
    }, 'VIIDo': function(_0x346c77, _0x1c356b) {
      return _0x346c77 / _0x1c356b;
    }, 'MBwfn': function(_0x20ec83, _0x13b588) {
      return _0x20ec83 - _0x13b588;
    }, 'sBnQJ': function(_0x2a40e0, _0xf8f935) {
      return _0x2a40e0 * _0xf8f935;
    }, 'FRwUG': function(_0x42cb05, _0x29d440) {
      return _0x42cb05 - _0x29d440;
    }, 'pxvAC': function(_0x10e7d3, _0x1279c5, _0x56370b, _0x51de83) {
      return _0x10e7d3(_0x1279c5, _0x56370b, _0x51de83);
    }, 'URGWd': function(_0x2e4c3c, _0x33110a) {
      return _0x2e4c3c - _0x33110a;
    }, 'WNmKM': function(_0x58e0ca, _0x12cb85) {
      return _0x58e0ca >= _0x12cb85;
    }, 'heHot': function(_0x17f7c7) {
      return _0x17f7c7();
    }, 'MQaBE': function(_0x319eb5, _0x2e6f33) {
      return _0x319eb5 instanceof _0x2e6f33;
    }, 'EhwJM': function(_0x42ec42, _0x443c59) {
      return _0x42ec42 - _0x443c59;
    }, 'zzBij': function(_0x54dfa9, _0x3431bb, _0x4d7a07, _0x58f572) {
      return _0x54dfa9(_0x3431bb, _0x4d7a07, _0x58f572);
    }, 'FkDFi': function(_0x1b0386) {
      return _0x1b0386();
    }, 'aNuWa': function(_0x5230ac) {
      return _0x5230ac();
    }, 'eCiux': function(_0x259227, _0x351218) {
      return _0x259227 * _0x351218;
    }, 'bqtiu': function(_0x53665c, _0x733a6b, _0x1c3f2d, _0x165031) {
      return _0x53665c(_0x733a6b, _0x1c3f2d, _0x165031);
    }, 'XfPOT': function(_0x1d96b0, _0x131c5b, _0x19aa5a, _0xdaa159) {
      return _0x1d96b0(_0x131c5b, _0x19aa5a, _0xdaa159);
    }
  };
  let _0x24aafb = (0, r.useRef)(null), _0x417d1d = (0, r.useRef)(null), _0x2c02e7 = (0, r.useRef)(null), _0x13b375 = {
    'glowColor': String(_0x1c6801), 'lineColor': _0x13a52b ? String(_0x13a52b): '', 'secondaryColor': _0x5948f6 ? String(_0x5948f6): '', 'gradient': p[_0x46ec1d] ?? 0, 'speed': Math.max(0, _0x2c0cd9), 'scale': T(_0x5b310f, 0.3, 3), 'rotation': _0x3e1641.eCiux(_0x2c05b0, g), 'rollSpeed': _0x523b1a, 'layers': T(Math.round(_0x33d122), 1, 3), 'waves': Math.max(0, _0x440f8d), 'twist': Math.max(0, _0x38cd65), 'threads': T(Math.round(_0x4b4a61), 6, 180), 'volume': T(_0x2fc1d1, 0, 2), 'spread': T(_0x22f2ed, 0.2, 3), 'density': T(_0x3f72fa, 0.2, 3), 'thickness': T(_0x1c13a8, 0.2, 4), 'flow': _0x15c6bf, 'dotLength': f[_0x1d01b3] ?? 0, 'tips': T(_0x59ab29, 0, 1), 'foldGlow': _0x3e1641.bqtiu(T, _0xcc8fd8, 0, 3), 'perspective': T(_0x528b3f, 0, 1), 'depthOfField': T(_0x26d7df, 0, 2), 'focusDepth': _0x3e1641.XfPOT(T, _0x5d5c67, -1, 1), 'particles': T(_0x414888, 0, 2), 'sparkle': T(_0x13dc32, 0, 2), 'glow': Math.max(0, _0x562da8), 'brightness': Math.max(0, _0x5f198f), 'vignette': T(_0x14a727, 0, 1), 'grain': Math.max(0, _0x2866d1), 'mouseInteraction': _0x26463a, 'hover': d[_0x47b16f] ?? 0, 'mouseStrength': Math.max(0, _0x47d327), 'pulseOnClick': _0x4372c2, 'intro': _0x1082da, 'lightMode': _0x37f097, 'paused': _0x3f4c8f, 'dpr': _0x3e6947
  }, _0x484088 = (0, r.useRef)(_0x13b375);
  _0x484088.current = _0x13b375, (0, r.useEffect)(() => {
    const _0x126fe5 = {
      'LgZrE': function(_0x56ebcb, _0x5745c8, _0x404831) {
        return _0x56ebcb(_0x5745c8, _0x404831);
      }, 'UwEUf': function(_0x1adc3b, _0x2031fe, _0x499f7b) {
        return _0x1adc3b(_0x2031fe, _0x499f7b);
      }, 'jOtAp': function(_0x4b2c28, _0xc0c088) {
        return _0x4b2c28 * _0xc0c088;
      }, 'iLbUB': function(_0x2f8e66, _0x2ec900) {
        return _0x2f8e66 * _0x2ec900;
      }, 'ZVwoC': function(_0x3cac38, _0x310507) {
        return _0x3cac38 * _0x310507;
      }, 'KkLMp': function(_0x32792e, _0x4cba36) {
        return _0x32792e * _0x4cba36;
      }, 'RSmOU': function(_0x24fc01, _0x3188d0) {
        return _0x24fc01 - _0x3188d0;
      }, 'JSmZE': function(_0x10c950, _0x33d7cb, _0x28ed49, _0x2a9c72) {
        return _0x10c950(_0x33d7cb, _0x28ed49, _0x2a9c72);
      }, 'gyQUw': function(_0xaf52fc, _0xcf990a) {
        return _0xaf52fc + _0xcf990a;
      }, 'dPWLo': function(_0x592df5, _0x4c9350) {
        return _0x592df5 && _0x4c9350;
      }, 'rUUwK': function(_0x4a4aaf) {
        return _0x4a4aaf();
      }
    };
    let _0x48304d = _0x24aafb.current, _0x2ef358 = _0x417d1d.current, _0x564f17 = _0x2ef358?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x48304d || !_0x2ef358 || !_0x564f17) return;
    let _0x3cd211 = !!_0x564f17.getExtension('EXT_color_bu' + 'ffer_float'), _0x8638b2 = D(_0x564f17, te, y, ie), _0x35d28f = D(_0x564f17, ne, y, ae), _0x1bcded = D(_0x564f17, b, x, w), _0x345d05 = D(_0x564f17, b, S, w), _0x2651b5 = _0x3e1641.KbgPL(D, _0x564f17, b, C, w), _0x5a4f9a = _0x3e1641.KbgPL(D, _0x564f17, b, re, oe);
    if (!_0x8638b2 || !_0x35d28f || !_0x1bcded || !_0x345d05 || !_0x2651b5 || !_0x5a4f9a) return;
    let _0xa12ce = _0x3cd211 ? _0x564f17.RGBA16F: _0x564f17.RGBA8, _0x4f9fa7 = () => ({
      'texture': null, 'framebuffer': _0x564f17['createFrameb' + 'uffer'](), 'width': 0, 'height': 0
    }), _0xc30a1c = (_0x4d81fe, _0x39d7be, _0x5f47e9) => {
      if (_0x4d81fe.texture && _0x4d81fe.width === _0x39d7be && _0x4d81fe.height === _0x5f47e9) return;
      _0x4d81fe.texture && _0x564f17['deleteTextur' + 'e'](_0x4d81fe.texture);
      let _0x290837 = _0x564f17['createTextur' + 'e']();
      _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, _0x290837), _0x564f17.texStorage2D(_0x564f17.TEXTURE_2D, 1, _0xa12ce, _0x39d7be, _0x5f47e9), _0x564f17['texParameter' + 'i'](_0x564f17.TEXTURE_2D, _0x564f17['TEXTURE_MIN_' + 'FILTER'], _0x564f17.LINEAR), _0x564f17['texParameter' + 'i'](_0x564f17.TEXTURE_2D, _0x564f17['TEXTURE_MAG_' + 'FILTER'], _0x564f17.LINEAR), _0x564f17['texParameter' + 'i'](_0x564f17.TEXTURE_2D, _0x564f17['TEXTURE_WRAP' + '_S'], _0x564f17['CLAMP_TO_EDG' + 'E']), _0x564f17['texParameter' + 'i'](_0x564f17.TEXTURE_2D, _0x564f17['TEXTURE_WRAP' + '_T'], _0x564f17['CLAMP_TO_EDG' + 'E']), _0x564f17['bindFramebuf' + 'fer'](_0x564f17.FRAMEBUFFER, _0x4d81fe.framebuffer), _0x564f17['framebufferT' + 'exture2D'](_0x564f17.FRAMEBUFFER, _0x564f17['COLOR_ATTACH' + 'MENT0'], _0x564f17.TEXTURE_2D, _0x290837, 0), _0x4d81fe.texture = _0x290837, _0x4d81fe.width = _0x39d7be, _0x4d81fe.height = _0x5f47e9;
    }, _0x2199df = _0x3e1641.aNuWa(_0x4f9fa7), _0x494b37 = Array.from({
      'length': o
    }, _0x4f9fa7), _0x4f4100 = _0x564f17['createVertex' + 'Array'](), _0x2ec78a = document['createElemen' + 't']('canvas');
    _0x2ec78a.width = 1, _0x2ec78a.height = 1;
    let _0x420a52 = _0x2ec78a.getContext('2d', {
      'willReadFrequently': !0
    }), _0x53d894 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x5729b9 = {
      'time': 0, 'roll': 0, 'flow': 0, 'frame': 0, 'intro': _0x484088.current.intro && !_0x53d894 ? 0: s, 'width': 1, 'height': 1, 'fit': 1, 'colorKey': '', 'glow': [0.55, 0.36, 0.96], 'line': [1, 0.85, 0.98], 'secondary': [0.44, 0.29, 0.77], 'pointer': {
        'x': 0, 'y': 0, 'inside': !1
      }, 'hover': {
        'x': 0, 'y': 0, 'presence': 0, 'placed': !1
      }, 'look': {
        'x': 0, 'y': 0, 'vx': 0, 'vy': 0
      }, 'focus': c + _0x484088.current.focusDepth * 3, 'pulse': {
        's': 0, 'age': 9, 'strength': 0, 'ribbon': 0
      }, 'camera': null
    }, _0x38cfe6 = 0, _0x1cf389 = 0, _0x10e71d = !0, _0x391110 = !0, _0x2538ec = (_0x359e21, _0x3f4b76) => {
      if (!_0x420a52 || !_0x359e21) return _0x3f4b76;
      let _0x358aba = /^[0-9a-f]{3,8}$/i.test(_0x359e21) ? '#' + _0x359e21: _0x359e21;
      _0x420a52.clearRect(0, 0, 1, 1), _0x420a52.fillStyle = '#000000', _0x420a52.fillStyle = _0x358aba, _0x420a52.fillRect(0, 0, 1, 1);
      let[_0x537836, _0x107414, _0x2fc67f] = _0x420a52.getImageData(0, 0, 1, 1).data;
      return[_0x537836 / 255, _0x107414 / 255, _0x2fc67f / 255];
    }, _0x345491 = _0x291122 => {
      let _0x3ac2e2 = _0x291122.glowColor + '|' + _0x291122.lineColor + '|' + _0x291122['secondaryCol' + 'or'] + '|' + _0x291122.lightMode;
      _0x3ac2e2 !== _0x5729b9.colorKey && (_0x5729b9.colorKey = _0x3ac2e2, _0x5729b9.glow = _0x126fe5.LgZrE(_0x2538ec, _0x291122.glowColor, [0.55, 0.36, 0.96]), _0x5729b9.secondary = _0x291122['secondaryCol' + 'or'] ? _0x2538ec(_0x291122['secondaryCol' + 'or'], _0x5729b9.glow): _0x5729b9.glow.map(_0x5dd82e => _0x5dd82e * 0.8), _0x291122.lineColor ? _0x5729b9.line = _0x126fe5.UwEUf(_0x2538ec, _0x291122.lineColor, _0x5729b9.glow): _0x5729b9.line = _0x291122.lightMode ? _0x5729b9.glow: _0x5729b9.glow.map(_0x529aca => _0x529aca + (1 - _0x529aca) * 0.72));
    }, _0xd6eb2c = (_0x5982fb, _0x26e334, _0x1d87e3, _0x113e9e) => {
      let _0x490e85 = h[_0x1d87e3], _0x14b972 = _0x490e85[3], _0x5cc346 = _0x5982fb * u;
      return[_0x5cc346, _0x113e9e * (0.52 * Math.sin(_0x126fe5.jOtAp(_0x5cc346, 0.43) + _0x26e334 * 0.31 + _0x14b972) + 0.26 * Math.sin(_0x5cc346 * 0.79 - _0x126fe5.iLbUB(_0x26e334, 0.23) + 1.3 + _0x14b972 * 0.7)) + _0x490e85[0] + _0x5cc346 * _0x490e85[2], _0x126fe5.ZVwoC(_0x113e9e * 0.65, Math.sin(_0x5cc346 * 0.33 + _0x126fe5.KkLMp(_0x26e334, 0.19) + 0.7 + _0x126fe5.iLbUB(_0x14b972, 1.3))) + _0x490e85[1]];
    }, _0xe6236b = _0x12cfb0 => {
      let _0x57943e = _0x3e1641.fZlJD(_0x5729b9.width, Math.max(_0x5729b9.height, 1)), _0x1fe027 = [0, 0, c], _0x5200bc = se(l, _0x57943e, 0.1, 60), _0x18f2b9 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -_0x1fe027[0], -_0x1fe027[1], -_0x1fe027[2], 1], _0x1b5ca8 = le(_0x3e1641.kCBEf(_0x12cfb0.perspective * 0.85, _0x5729b9.look.x * 0.22), 0.12 - _0x5729b9.look.y * 0.14, _0x12cfb0.rotation);
      return {
        'eye': _0x1fe027, 'viewProj': ce(_0x5200bc, _0x18f2b9), 'orient': _0x1b5ca8
      };
    }, _0x2a9462 = (_0x106b18, _0x28bc0b) => {
      let _0x11fa7f = _0x106b18.viewProj, _0x44e42f = _0x3e1641.KzLYO(_0x11fa7f[0], _0x28bc0b[0]) + _0x11fa7f[4] * _0x28bc0b[1] + _0x11fa7f[8] * _0x28bc0b[2] + _0x11fa7f[12], _0xc7bed6 = _0x3e1641.KzLYO(_0x11fa7f[1], _0x28bc0b[0]) + _0x11fa7f[5] * _0x28bc0b[1] + _0x11fa7f[9] * _0x28bc0b[2] + _0x11fa7f[13], _0x5535dc = _0x3e1641.kCBEf(_0x11fa7f[3] * _0x28bc0b[0], _0x11fa7f[7] * _0x28bc0b[1]) + _0x11fa7f[11] * _0x28bc0b[2] + _0x11fa7f[15];
      return {
        'x': (_0x44e42f / _0x5535dc * 0.5 + 0.5) * _0x5729b9.width, 'y': (0.5 - _0x3e1641.KzLYO(_0x3e1641.fZlJD(_0xc7bed6, _0x5535dc), 0.5)) * _0x5729b9.height, 'depth': _0x5535dc
      };
    }, _0x2c5518 = (_0x3c12cd, _0x10c529, _0x33630c) => {
      let _0x5380e1 = _0x5729b9.camera;
      if (!_0x5380e1) return null;
      let _0x3b6bcf = null;
      for (let _0x2c38ec = 0; _0x2c38ec < _0x3c12cd.layers; _0x2c38ec += 1) for (let _0x253a6f = 0; _0x253a6f <= 96; _0x253a6f += 1) {
        let _0x37399a = _0x126fe5.RSmOU(_0x253a6f / 96, 0.5), _0x4de6c4 = _0xd6eb2c(_0x37399a, _0x5729b9.time, _0x2c38ec, _0x3c12cd.waves).map(_0x2cabbd => _0x2cabbd * _0x3c12cd.scale * _0x5729b9.fit), _0x15d487 = ue(_0x5380e1.orient, _0x4de6c4), _0x280cd0 = _0x126fe5.UwEUf(_0x2a9462, _0x5380e1, _0x15d487), _0x3f2868 = Math.hypot(_0x280cd0.x - _0x10c529, _0x280cd0.y - _0x33630c);
        (!_0x3b6bcf || _0x3f2868 < _0x3b6bcf.gap) && (_0x3b6bcf = {
          'gap': _0x3f2868, 's': _0x37399a, 'ribbon': _0x2c38ec, 'depth': _0x280cd0.depth
        });
      }
      return _0x3b6bcf;
    }, _0x225e34 = () => {
      let _0x336852 = _0x484088.current, _0x2be9a7 = Math.max(1, _0x48304d.clientWidth), _0x331a17 = Math.max(1, _0x48304d.clientHeight), _0x39b836 = Math.min(_0x336852.dpr || window['devicePixelR' + 'atio'] || 1, 2), _0x445dba = Math.max(_0x2be9a7, _0x331a17) * _0x39b836, _0x36eb86 = _0x445dba > a ? _0x39b836 * a / _0x445dba: _0x39b836, _0x52df94 = Math.max(1, Math.round(_0x2be9a7 * _0x36eb86)), _0x58c398 = Math.max(1, Math.round(_0x331a17 * _0x36eb86));
      (_0x2ef358.width !== _0x52df94 || _0x2ef358.height !== _0x58c398) && (_0x2ef358.width = _0x52df94, _0x2ef358.height = _0x58c398), _0x5729b9.width = _0x2be9a7, _0x5729b9.height = _0x331a17, _0x5729b9.fit = T(_0x2be9a7 / _0x331a17 / 1.5, 0.6, 1), _0x976d6b();
    }, _0x27a53d = (_0x36b2bc, _0x55d690, _0x563949, _0x31c194) => {
      _0x564f17['bindFramebuf' + 'fer'](_0x564f17.FRAMEBUFFER, _0x55d690.framebuffer), _0x564f17.viewport(0, 0, _0x55d690.width, _0x55d690.height), _0x564f17.useProgram(_0x36b2bc.program), _0x564f17['activeTextur' + 'e'](_0x564f17.TEXTURE0), _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, _0x563949.texture), _0x564f17.uniform1i(_0x36b2bc.uniforms.uSource, 0), _0x564f17.uniform2f(_0x36b2bc.uniforms.uTexel, _0x31c194[0], _0x31c194[1]), _0x564f17.drawArrays(_0x564f17.TRIANGLES, 0, 3);
    }, _0x976d6b = () => {
      let _0x4e6249 = _0x484088.current;
      _0x345491(_0x4e6249);
      let _0x3f9d1f = _0xe6236b(_0x4e6249);
      _0x5729b9.camera = _0x3f9d1f;
      let _0xa779e8 = _0x3e1641.iNiyw(_0x2ef358.height, Math.max(_0x5729b9.height, 1)), _0x4b3b54 = _0x4e6249.paused || _0x53d894 ? 1: T(_0x5729b9.intro / s, 0, 1), _0x28fde9 = 1 - (1 - _0x4b3b54) * (1 - _0x4b3b54) * (1 - _0x4b3b54);
      _0xc30a1c(_0x2199df, _0x2ef358.width, _0x2ef358.height), _0x564f17['bindVertexAr' + 'ray'](_0x4f4100), _0x564f17['bindFramebuf' + 'fer'](_0x564f17.FRAMEBUFFER, _0x2199df.framebuffer), _0x564f17.viewport(0, 0, _0x2ef358.width, _0x2ef358.height), _0x564f17.clearColor(0, 0, 0, 0), _0x564f17.clear(_0x564f17['COLOR_BUFFER' + '_BIT']), _0x564f17.enable(_0x564f17.BLEND), _0x564f17.blendFunc(_0x564f17.ONE, _0x564f17.ONE);
      let _0x18f6c9 = Math.round(260 * _0x4e6249.density), _0x4c6c68 = 22 * T(Math.sqrt(56000 / (_0x3e1641.KzLYO(_0x4e6249.threads, _0x18f6c9) * _0x4e6249.layers)), 0.45, 1), _0x544087 = _0x3e1641.WvEsI(Math.max(0.8 * _0x4e6249.thickness, 0.45), 2) / 0.64, _0xc8e0df = (_0x3e1641.MUUps(_0x4e6249.threads, 72) * _0x4e6249.density * _0x544087)**-0.75;
      _0x564f17.useProgram(_0x8638b2.program);
      let _0x5a6a23 = _0x8638b2.uniforms;
      _0x564f17.uniform1f(_0x5a6a23.uTime, _0x5729b9.time), _0x564f17.uniform1f(_0x5a6a23.uTwist, _0x4e6249.twist), _0x564f17.uniform1f(_0x5a6a23.uRoll, _0x5729b9.roll), _0x564f17.uniform1f(_0x5a6a23.uWaves, _0x4e6249.waves), _0x564f17.uniform1f(_0x5a6a23.uWidth, 0.62 * _0x4e6249.spread), _0x564f17['uniformMatri' + 'x3fv'](_0x5a6a23.uOrient, !1, _0x3f9d1f.orient), _0x564f17.uniform1f(_0x5a6a23.uScale, _0x4e6249.scale * _0x5729b9.fit), _0x564f17['uniformMatri' + 'x4fv'](_0x5a6a23.uViewProj, !1, _0x3f9d1f.viewProj), _0x564f17.uniform3f(_0x5a6a23.uEye, _0x3f9d1f.eye[0], _0x3f9d1f.eye[1], _0x3f9d1f.eye[2]), _0x564f17.uniform2f(_0x5a6a23.uViewport, _0x2ef358.width, _0x2ef358.height), _0x564f17.uniform1f(_0x5a6a23.uDpr, _0xa779e8), _0x564f17.uniform1f(_0x5a6a23.uFibers, _0x4e6249.threads), _0x564f17.uniform1f(_0x5a6a23.uDots, _0x18f6c9), _0x564f17.uniform1f(_0x5a6a23.uFlow, _0x5729b9.flow), _0x564f17.uniform1f(_0x5a6a23.uSize, 1.6 * _0x4e6249.thickness), _0x564f17.uniform1f(_0x5a6a23.uFocus, _0x5729b9.focus), _0x564f17.uniform1f(_0x5a6a23.uDof, _0x4e6249.depthOfField), _0x564f17.uniform1f(_0x5a6a23.uMaxCoc, _0x4c6c68), _0x564f17.uniform1f(_0x5a6a23.uFocal, c), _0x564f17.uniform1f(_0x5a6a23.uIntro, _0x28fde9), _0x564f17.uniform4f(_0x5a6a23.uPulse, _0x5729b9.pulse.s, _0x5729b9.pulse.age, _0x5729b9.pulse.strength, _0x5729b9.pulse.ribbon), _0x564f17.uniform4f(_0x5a6a23.uHover, _0x3e1641.KzLYO(_0x5729b9.hover.x, _0xa779e8), (_0x5729b9.height - _0x5729b9.hover.y) * _0xa779e8, 140 * _0xa779e8, _0x5729b9.hover.presence * _0x4e6249['mouseStrengt' + 'h']), _0x564f17.uniform1f(_0x5a6a23.uPart, +(_0x4e6249.hover === 1)), _0x564f17.uniform1f(_0x5a6a23.uDotLength, _0x4e6249.dotLength), _0x564f17.uniform1f(_0x5a6a23.uSparkle, _0x4e6249.sparkle), _0x564f17.uniform1f(_0x5a6a23.uDepthSpread, 0.12), _0x564f17.uniform1f(_0x5a6a23.uVolume, _0x4e6249.volume), _0x564f17.uniform3f(_0x5a6a23.uGlowColor, _0x5729b9.glow[0], _0x5729b9.glow[1], _0x5729b9.glow[2]), _0x564f17.uniform3f(_0x5a6a23.uLineColor, _0x5729b9.line[0], _0x5729b9.line[1], _0x5729b9.line[2]), _0x564f17.uniform3f(_0x5a6a23['uSecondaryCo' + 'lor'], _0x5729b9.secondary[0], _0x5729b9.secondary[1], _0x5729b9.secondary[2]), _0x564f17.uniform1f(_0x5a6a23.uTips, _0x4e6249.tips), _0x564f17.uniform1f(_0x5a6a23.uGradient, _0x4e6249.gradient), _0x564f17.uniform1f(_0x5a6a23.uFold, _0x4e6249.foldGlow);
      for (let _0x1141e6 = 0; _0x1141e6 < _0x4e6249.layers; _0x1141e6 += 1) {
        let _0x2e3584 = h[_0x1141e6];
        _0x564f17.uniform1f(_0x5a6a23.uRibbon, _0x1141e6), _0x564f17.uniform4f(_0x5a6a23.uPlace, _0x2e3584[0], _0x2e3584[1], _0x2e3584[2], _0x2e3584[3]), _0x564f17.uniform1f(_0x5a6a23.uGain, ee[_0x1141e6] * _0xc8e0df), _0x564f17.uniform1f(_0x5a6a23.uTint, m[_0x1141e6]), _0x564f17['drawArraysIn' + 'stanced'](_0x564f17['TRIANGLE_STR' + 'IP'], 0, 4, _0x3e1641.KzLYO(_0x4e6249.threads, _0x18f6c9));
      }
      let _0x48ca03 = Math.round(420 * _0x4e6249.particles);
      if (_0x48ca03 > 0) {
        _0x564f17.useProgram(_0x35d28f.program);
        let _0x3c7579 = _0x35d28f.uniforms;
        _0x564f17['uniformMatri' + 'x4fv'](_0x3c7579.uViewProj, !1, _0x3f9d1f.viewProj), _0x564f17.uniform2f(_0x3c7579.uViewport, _0x2ef358.width, _0x2ef358.height), _0x564f17.uniform1f(_0x3c7579.uDpr, _0xa779e8), _0x564f17.uniform1f(_0x3c7579.uTime, _0x5729b9.time), _0x564f17.uniform1f(_0x3c7579.uSize, 2.2 * _0x4e6249.thickness), _0x564f17.uniform1f(_0x3c7579.uFocus, _0x5729b9.focus), _0x564f17.uniform1f(_0x3c7579.uDof, _0x4e6249.depthOfField), _0x564f17.uniform1f(_0x3c7579.uMaxCoc, 22), _0x564f17.uniform1f(_0x3c7579.uFocal, c), _0x564f17.uniform1f(_0x3c7579.uIntro, _0x28fde9), _0x564f17.uniform1f(_0x3c7579.uSparkle, _0x4e6249.sparkle), _0x564f17.uniform1f(_0x3c7579.uScale, _0x4e6249.scale * _0x5729b9.fit), _0x564f17.uniform1f(_0x3c7579.uGradient, _0x4e6249.gradient), _0x564f17.uniform1f(_0x3c7579.uGain, 1 / _0x4e6249.thickness), _0x564f17.uniform3f(_0x3c7579.uGlowColor, _0x5729b9.glow[0], _0x5729b9.glow[1], _0x5729b9.glow[2]), _0x564f17.uniform3f(_0x3c7579.uLineColor, _0x5729b9.line[0], _0x5729b9.line[1], _0x5729b9.line[2]), _0x564f17.uniform3f(_0x3c7579['uSecondaryCo' + 'lor'], _0x5729b9.secondary[0], _0x5729b9.secondary[1], _0x5729b9.secondary[2]), _0x564f17['drawArraysIn' + 'stanced'](_0x564f17['TRIANGLE_STR' + 'IP'], 0, 4, _0x48ca03);
      }
      _0x564f17.disable(_0x564f17.BLEND);
      let _0x204741 = _0x4e6249.glow > 0.001 && !_0x4e6249.lightMode;
      if (_0x564f17['bindVertexAr' + 'ray'](_0x4f4100), _0x204741) {
        _0x494b37.forEach((_0x440e42, _0x3df72b) => {
          _0x126fe5.JSmZE(_0xc30a1c, _0x440e42, Math.max(1, Math.round(_0x2ef358.width / 2**_0x126fe5.gyQUw(_0x3df72b, 1))), Math.max(1, Math.round(_0x2ef358.height / 2**(_0x3df72b + 1))));
        }), _0x27a53d(_0x1bcded, _0x494b37[0], _0x2199df, [0.5 / _0x2199df.width, _0x3e1641.MUUps(0.5, _0x2199df.height)]);
        for (let _0x5a455a = 1; _0x5a455a < o; _0x5a455a += 1) _0x3e1641.KbgPL(_0x27a53d, _0x345d05, _0x494b37[_0x5a455a], _0x494b37[_0x5a455a - 1], [1 / _0x494b37[_0x5a455a - 1].width, 1 / _0x494b37[_0x3e1641.PYGYZ(_0x5a455a, 1)].height]);
        _0x564f17.enable(_0x564f17.BLEND), _0x564f17.blendFunc(_0x564f17.ONE, _0x564f17.ONE);
        for (let _0x271ad4 = 4; _0x271ad4 > 0; --_0x271ad4) _0x27a53d(_0x2651b5, _0x494b37[_0x271ad4 - 1], _0x494b37[_0x271ad4], [_0x3e1641.MUUps(0.5, _0x494b37[_0x271ad4].width), 0.5 / _0x494b37[_0x271ad4].height]);
        _0x564f17.disable(_0x564f17.BLEND);
      }
      _0x564f17['bindFramebuf' + 'fer'](_0x564f17.FRAMEBUFFER, null), _0x564f17.viewport(0, 0, _0x2ef358.width, _0x2ef358.height), _0x564f17.clearColor(0, 0, 0, 0), _0x564f17.clear(_0x564f17['COLOR_BUFFER' + '_BIT']), _0x564f17.useProgram(_0x5a4f9a.program);
      let _0x317156 = _0x5a4f9a.uniforms;
      _0x564f17['activeTextur' + 'e'](_0x564f17.TEXTURE0), _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, _0x2199df.texture), _0x564f17['activeTextur' + 'e'](_0x564f17.TEXTURE1), _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, _0x204741 ? _0x494b37[0].texture: _0x2199df.texture), _0x564f17.uniform1i(_0x317156.uScene, 0), _0x564f17.uniform1i(_0x317156.uBloom, 1), _0x564f17.uniform1f(_0x317156.uGlow, _0x204741 ? _0x4e6249.glow: 0), _0x564f17.uniform1f(_0x317156.uBrightness, _0x4e6249.brightness), _0x564f17.uniform1f(_0x317156.uLightMode, +!!_0x4e6249.lightMode), _0x564f17.uniform1f(_0x317156.uGrain, _0x4e6249.grain), _0x564f17.uniform1f(_0x317156.uVignette, _0x4e6249.vignette), _0x564f17.uniform1f(_0x317156.uFrame, _0x5729b9.frame % 977), _0x564f17.uniform2f(_0x317156.uView, _0x2ef358.width, _0x2ef358.height), _0x564f17.uniform1f(_0x317156.uDpr, _0xa779e8), _0x564f17.drawArrays(_0x564f17.TRIANGLES, 0, 3), _0x564f17['activeTextur' + 'e'](_0x564f17.TEXTURE1), _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, null), _0x564f17['activeTextur' + 'e'](_0x564f17.TEXTURE0), _0x564f17.bindTexture(_0x564f17.TEXTURE_2D, null), _0x564f17['bindVertexAr' + 'ray'](null);
    }, _0x349122 = _0x58ff46 => {
      if (_0x38cfe6 = 0, !_0x391110 || !_0x10e71d || document.hidden) return;
      let _0x37a62c = _0x484088.current, _0x2e941c = _0x1cf389 ? (_0x58ff46 - _0x1cf389) / 1000: 1 / 60, _0x31b8fd = Math.min(0.05, _0x2e941c);
      _0x1cf389 = _0x58ff46;
      let _0x5fba52 = !_0x37a62c.paused && !_0x53d894;
      _0x5fba52 ? (_0x5729b9.frame += 1, _0x5729b9.time += _0x31b8fd * _0x37a62c.speed, _0x5729b9.roll += _0x3e1641.Jogkr(_0x31b8fd, _0x37a62c.speed) * _0x37a62c.rollSpeed, _0x5729b9.flow += _0x3e1641.WHHLS(_0x31b8fd, _0x37a62c.flow) * 12, _0x5729b9.intro += Math.min(_0x2e941c, 1)): _0x3e1641.OYgOu(_0x5729b9.intro, s) && (_0x5729b9.intro = s), _0x5729b9.pulse.age += _0x31b8fd, _0x5729b9.pulse.strength = Math.max(0, 1 - _0x5729b9.pulse.age / 1.8)**2;
      let {
        pointer: _0x41fff5, hover: _0x5a45f4, look: _0x41d593
      }
      = _0x5729b9, _0xc14e0b = _0x37a62c['mouseInterac' + 'tion'] && _0x41fff5.inside && !_0x53d894;
      _0xc14e0b && !_0x5a45f4.placed && (_0x5a45f4.x = _0x41fff5.x, _0x5a45f4.y = _0x41fff5.y, _0x5a45f4.placed = !0), _0x5a45f4.x += (_0x41fff5.x - _0x5a45f4.x) * (1 - Math.exp(_0x3e1641.VIIDo(-_0x31b8fd, 0.08))), _0x5a45f4.y += (_0x41fff5.y - _0x5a45f4.y) * (1 - Math.exp(_0x3e1641.iNiyw(-_0x31b8fd, 0.08)));
      let _0x10a60b = +!!_0xc14e0b;
      _0x5a45f4.presence += (_0x10a60b - _0x5a45f4.presence) * (1 - Math.exp(-_0x31b8fd / (_0x10a60b > _0x5a45f4.presence ? 0.3: 0.6))), !_0xc14e0b && _0x5a45f4.presence < 0.001 && (_0x5a45f4.placed = !1);
      let _0x1d2caa = _0xc14e0b ? (_0x41fff5.x / _0x5729b9.width - 0.5) * 0.5: 0, _0x1cfbe9 = _0xc14e0b ? _0x3e1641.MBwfn(0.5, _0x41fff5.y / _0x5729b9.height) * 0.5: 0;
      _0x41d593.vx += (_0x3e1641.Jogkr(30, _0x1d2caa - _0x41d593.x) - 11 * _0x41d593.vx) * _0x31b8fd, _0x41d593.vy += _0x3e1641.sBnQJ(_0x3e1641.FRwUG(30 * (_0x1cfbe9 - _0x41d593.y), 11 * _0x41d593.vy), _0x31b8fd), _0x41d593.x += _0x41d593.vx * _0x31b8fd, _0x41d593.y += _0x41d593.vy * _0x31b8fd;
      let _0x534072 = c + _0x37a62c.focusDepth * 3, _0x5e3ab5 = _0x534072;
      if (_0xc14e0b && _0x37a62c.hover === 0) {
        let _0x215c40 = _0x3e1641.pxvAC(_0x2c5518, _0x37a62c, _0x5a45f4.x, _0x5a45f4.y);
        _0x215c40 && (_0x5e3ab5 = _0x534072 + (_0x215c40.depth - _0x534072) * _0x5a45f4.presence * Math.min(1, _0x37a62c['mouseStrengt' + 'h']));
      }
      _0x5729b9.focus += (_0x5e3ab5 - _0x5729b9.focus) * (1 - Math.exp(-_0x31b8fd / 0.35)), _0x976d6b();
      let _0x533f4f = Math.abs(_0x3e1641.FRwUG(_0x10a60b, _0x5a45f4.presence)) > 0.002 || Math.abs(_0x1d2caa - _0x41d593.x) > 0.0002 || Math.abs(_0x3e1641.FRwUG(_0x1cfbe9, _0x41d593.y)) > 0.0002 || Math.abs(_0x5e3ab5 - _0x5729b9.focus) > 0.001 || _0x5729b9.pulse.strength > 0.001;
      _0x5fba52 || _0x533f4f ? _0x38cfe6 = requestAnimationFrame(_0x349122): _0x1cf389 = 0;
    }, _0x99e5dd = () => {
      _0x126fe5.dPWLo(!_0x38cfe6, _0x391110) && _0x10e71d && !document.hidden && (_0x38cfe6 = requestAnimationFrame(_0x349122));
    }, _0xb04313 = _0x8b069f => {
      let _0xfc2595 = _0x48304d['getBoundingC' + 'lientRect'](), _0xe22ccc = _0x3e1641.FRwUG(_0x8b069f.clientX, _0xfc2595.left), _0x28dab3 = _0x3e1641.URGWd(_0x8b069f.clientY, _0xfc2595.top);
      _0x5729b9.pointer.x = _0xe22ccc, _0x5729b9.pointer.y = _0x28dab3, _0x5729b9.pointer.inside = _0x3e1641.WNmKM(_0xe22ccc, 0) && _0x28dab3 >= 0 && _0xe22ccc <= _0xfc2595.width && _0x28dab3 <= _0xfc2595.height, _0x3e1641.heHot(_0x99e5dd);
    }, _0x2e424f = _0x25915a => {
      let _0x4989dc = _0x484088.current;
      if (!_0x4989dc['mouseInterac' + 'tion'] || !_0x4989dc.pulseOnClick || _0x25915a.button !== 0 || _0x53d894 || _0x3e1641.MQaBE(_0x25915a.target, Element) && _0x25915a.target.closest('a, button, i' + 'nput, textar' + 'ea, select, ' + 'label, [role' + '="button"]')) return;
      let _0x4ceffa = _0x48304d['getBoundingC' + 'lientRect'](), _0x327e72 = _0x3e1641.EhwJM(_0x25915a.clientX, _0x4ceffa.left), _0x2a88c5 = _0x25915a.clientY - _0x4ceffa.top;
      if (_0x327e72 < 0 || _0x2a88c5 < 0 || _0x327e72 > _0x4ceffa.width || _0x2a88c5 > _0x4ceffa.height) return;
      let _0x4a5277 = _0x3e1641.zzBij(_0x2c5518, _0x4989dc, _0x327e72, _0x2a88c5);
      _0x4a5277 && (_0x5729b9.pulse = {
        's': _0x4a5277.s, 'age': 0, 'strength': 1, 'ribbon': _0x4a5277.ribbon
      }), _0x3e1641.FkDFi(_0x99e5dd);
    }, _0x17be37 = () => {
      _0x5729b9.pointer.inside = !1, _0x99e5dd();
    }, _0x184675 = () => {
      _0x1cf389 = 0, _0x99e5dd();
    }, _0x3680ef = new ResizeObserver(_0x225e34);
    _0x3680ef.observe(_0x48304d);
    let _0x1c96c5 = new IntersectionObserver(_0xbcfabb => {
      _0x10e71d = _0xbcfabb.some(_0x302495 => _0x302495['isIntersecti' + 'ng']), _0x10e71d && (_0x1cf389 = 0, _0x126fe5.rUUwK(_0x99e5dd));
    });
    return _0x1c96c5.observe(_0x48304d), window['addEventList' + 'ener']('pointermove', _0xb04313, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x2e424f), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x17be37), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x184675), _0x225e34(), _0x99e5dd(), _0x2c02e7.current = () => {
      _0x38cfe6 || _0x976d6b(), _0x99e5dd();
    }, () => {
      _0x391110 = !1, cancelAnimationFrame(_0x38cfe6), _0x2c02e7.current = null, _0x3680ef.disconnect(), _0x1c96c5.disconnect(), window['removeEventL' + 'istener']('pointermove', _0xb04313), window['removeEventL' + 'istener']('pointerdown', _0x2e424f), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x17be37), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x184675), _0x564f17['deleteVertex' + 'Array'](_0x4f4100), [_0x2199df, ..._0x494b37].forEach(_0x3dff10 => {
        _0x3dff10.texture && _0x564f17['deleteTextur' + 'e'](_0x3dff10.texture), _0x564f17['deleteFrameb' + 'uffer'](_0x3dff10.framebuffer);
      }), [_0x8638b2, _0x35d28f, _0x1bcded, _0x345d05, _0x2651b5, _0x5a4f9a].forEach(_0x1b922d => _0x564f17['deleteProgra' + 'm'](_0x1b922d.program));
    };
  }, []), (0, r.useEffect)(() => {
    _0x2c02e7.current?.();
  });
  let {
    className: _0x4fb621 = '', ..._0x420c82
  }
  = _0x1f36d4;
  return (0, i.jsx)('div', {
    'ref': _0x24aafb, 'className': 'ghost-fibers' + '-container' + (_0x4fb621 ? ' ' + _0x4fb621: ''), ..._0x420c82, 'children': (0, i.jsx)(_0x59eac6, {
      'canvasRef': _0x417d1d, 'className': 'ghost-fibers' + '-canvas'
    })
  });
};
export {
  O as default
};

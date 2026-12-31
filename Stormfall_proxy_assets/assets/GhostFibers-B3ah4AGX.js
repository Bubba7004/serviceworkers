import {
  r as _0x2dd3af, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x4d166a
}
from './shell-Cuk7I4Qz.js';
var r = _0x2dd3af(), i = t(), a = 2400, o = 5, s = 2.6, c = 7.5, l = 0.56, u = 24, d = {
  'focus': 0, 'part': 1, 'none': 2
}, f = {
  'dots': 0, 'dashes': 0.45, 'lines': 1
}, p = {
  'depth': 0, 'along': 1, 'across': 2
}, m = [0, 0.75, 0.35], h = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], ee = [1, 0.5, 0.55], g = Math.PI / 180, _ = 1 / (2 * Math.tan(l / 2)), v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n', te = v + '\n' + ('\nuniform flo' + 'at uTime;\nun' + 'iform float ' + 'uTwist;\nunif' + 'orm float uR' + 'oll;\nuniform' + ' float uWave' + 's;\nuniform f' + 'loat uWidth;' + '\nuniform flo' + 'at uRibbon;\n' + 'uniform mat3' + ' uOrient;\nun' + 'iform float ' + 'uScale;\nunif' + 'orm vec4 uPl' + 'ace;\nuniform' + ' float uVolu' + 'me;\n\nfloat h' + 'ash11(float ' + 'n) {\n  retur' + 'n fract(sin(' + 'n * 91.3458)' + ' * 47453.545' + '3);\n}\n\nvec3 ' + 'centerLocal(' + 'float s) {\n ' + ' float t = u' + 'Time;\n  floa' + 't ph = uPlac' + 'e.w;\n  float' + ' x = s * ' + u.toFixed(1) + (';\n  float y ' + '= uWaves * (' + '0.52 * sin(x' + ' * 0.43 + t ' + '* 0.31 + ph)' + ' + 0.26 * si' + 'n(x * 0.79 -' + ' t * 0.23 + ' + '1.3 + ph * 0' + '.7)) + uPlac' + 'e.x + x * uP' + 'lace.z;\n  fl' + 'oat z = uWav' + 'es * 0.65 * ' + 'sin(x * 0.33' + ' + t * 0.19 ' + '+ 0.7 + ph *' + ' 1.3) + uPla' + 'ce.y;\n  retu' + 'rn vec3(x, y' + ', z);\n}\n\nflo' + 'at twistAt(f' + 'loat s, floa' + 't layer) {\n ' + ' float x = s' + ' * ') + u.toFixed(1) + (';\n  return u' + 'Twist * 0.48' + '3 * x + uRol' + 'l + uPlace.w' + ' * 0.6 + lay' + 'er * uVolume' + ' * 0.42 + 0.' + '5 * sin(x * ' + '0.26 + uTime' + ' * 0.27 + uP' + 'lace.w);\n}\n\n' + 'vec3 ribbonP' + 'oint(float s' + ', float v, f' + 'loat n, floa' + 't layer, out' + ' vec3 normal' + ') {\n  vec3 c' + '0 = centerLo' + 'cal(s);\n  ve' + 'c3 c1 = cent' + 'erLocal(s + ' + '0.004);\n  ve' + 'c3 tangent =' + ' normalize(c' + '1 - c0);\n  v' + 'ec3 up = vec' + '3(0.0, 1.0, ' + '0.0);\n  vec3' + ' n0 = normal' + 'ize(up - tan' + 'gent * dot(u' + 'p, tangent))' + ';\n  vec3 b0 ' + '= cross(tang' + 'ent, n0);\n  ' + 'float th = t' + 'wistAt(s, la' + 'yer);\n  vec3' + ' across = co' + 's(th) * n0 +' + ' sin(th) * b' + '0;\n  vec3 sh' + 'eet = -sin(t' + 'h) * n0 + co' + 's(th) * b0;\n' + '  float half' + 'Width = uWid' + 'th * (0.78 +' + ' 0.22 * cos(' + 's * 3.14159)' + ');\n  vec3 lo' + 'cal = c0 + a' + 'cross * v * ' + 'halfWidth + ' + 'sheet * (n +' + ' layer * uVo' + 'lume * 0.16)' + ' * halfWidth' + ';\n  normal =' + ' uOrient * s' + 'heet;\n  retu' + 'rn uOrient *' + ' (local * uS' + 'cale);\n}\n')) + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '3 uEye;\nunif' + 'orm vec2 uVi' + 'ewport;\nunif' + 'orm float uD' + 'pr;\nuniform ' + 'float uFiber' + 's;\nuniform f' + 'loat uDots;\n' + 'uniform floa' + 't uFlow;\nuni' + 'form float u' + 'Size;\nunifor' + 'm float uFoc' + 'us;\nuniform ' + 'float uDof;\n' + 'uniform floa' + 't uMaxCoc;\nu' + 'niform float' + ' uFocal;\nuni' + 'form float u' + 'Intro;\nunifo' + 'rm vec4 uPul' + 'se;\nuniform ' + 'vec4 uHover;' + '\nuniform flo' + 'at uPart;\nun' + 'iform float ' + 'uDotLength;\n' + 'uniform floa' + 't uSparkle;\n' + 'uniform floa' + 't uDepthSpre' + 'ad;\nuniform ' + 'float uGain;' + '\nuniform flo' + 'at uTips;\nun' + 'iform float ' + 'uTint;\nunifo' + 'rm float uGr' + 'adient;\nunif' + 'orm float uF' + 'old;\n\nout ve' + 'c2 vLocal;\no' + 'ut float vRa' + 'dius;\nout fl' + 'oat vSegment' + ';\nout vec3 v' + 'Light;\nout f' + 'loat vTint;\n' + '\nvec3 projec' + 't(vec3 world' + ', out float ' + 'depth) {\n  v' + 'ec4 clip = u' + 'ViewProj * v' + 'ec4(world, 1' + '.0);\n  depth' + ' = clip.w;\n ' + ' vec2 ndc = ' + 'clip.xy / cl' + 'ip.w;\n  retu' + 'rn vec3((ndc' + ' * 0.5 + 0.5' + ') * uViewpor' + 't, clip.w);\n' + '}\n\nvec2 part' + '(vec2 px) {\n' + '  if (uPart ' + '<= 0.0 || uH' + 'over.w <= 0.' + '0) return px' + ';\n  vec2 awa' + 'y = px - uHo' + 'ver.xy;\n  fl' + 'oat dist = l' + 'ength(away);' + '\n  float rad' + 'ius = uHover' + '.z;\n  float ' + 'push = uPart' + ' * u' + ('Hover.w * ra' + 'dius * 0.55 ' + '* exp(-dist ' + '* dist / (ra' + 'dius * radiu' + 's));\n  retur' + 'n px + away ' + '/ max(dist, ' + '1e-3) * push' + ' * smoothste' + 'p(0.0, radiu' + 's * 0.25, di' + 'st);\n}\n\nvoid' + ' main() {\n  ' + 'int perFiber' + ' = int(uDots' + ');\n  int fib' + 'er = gl_Inst' + 'anceID / per' + 'Fiber;\n  int' + ' bead = gl_I' + 'nstanceID - ' + 'fiber * perF' + 'iber;\n  floa' + 't fi = float' + '(fiber);\n  f' + 'loat fk = fl' + 'oat(bead);\n\n' + '  float seed' + ' = hash11(fi' + ' * 1.731 + u' + 'Ribbon * 17.' + '0);\n  float ' + 's = fract((f' + 'k + uFlow + ' + 'seed * uDots' + ') / uDots) -' + ' 0.5;\n  floa' + 't sNext = s ' + '+ 1.0 / uDot' + 's;\n  float l' + 'ayer = mod(f' + 'i, 3.0) - 1.' + '0;\n  float s' + 'lot = floor(' + 'fi / 3.0);\n ' + ' float perLa' + 'yer = max(fl' + 'oor(uFibers ' + '/ 3.0), 1.0)' + ';\n  float v ' + '= ((slot + 0' + '.5) / perLay' + 'er) * 2.0 - ' + '1.0 + (hash1' + '1(fi * 3.113' + ' + 4.0) - 0.' + '5) * (1.6 / ' + 'perLayer) + ' + 'layer * 0.12' + ' / perLayer;' + '\n  float dep' + 'thOffset = (' + 'hash11(fi * ' + '7.919 + 2.0)' + ' - 0.5) * uD' + 'epthSpread *' + ' (0.35 + 6.0' + ' * s * s);\n\n' + '  vec3 norma' + 'l;\n  vec3 wo' + 'rld = ribbon' + 'Point(s, v, ' + 'depthOffset,' + ' layer, norm' + 'al);\n  vec3 ' + 'nextNormal;\n' + '  vec3 nextW' + 'orld = ribbo' + 'nPoint(sNext' + ', v, depthOf' + 'fset, layer,' + ' nextNormal)' + ';\n\n ') + (' float depth' + ';\n  vec3 p0 ' + '= project(wo' + 'rld, depth);' + '\n  float nex' + 'tDepth;\n  ve' + 'c3 p1 = proj' + 'ect(nextWorl' + 'd, nextDepth' + ');\n  vec2 px' + ' = part(p0.x' + 'y);\n  vec2 p' + 'xNext = part' + '(p1.xy);\n\n  ' + 'float baseRa' + 'dius = max(0' + '.5 * uSize *' + ' uDpr * uFoc' + 'al / max(dep' + 'th, 0.1), 0.' + '45);\n  float' + ' coc = min(u' + 'Dof * abs(1.' + '0 - uFocus /' + ' max(depth, ' + '0.1)) * uVie' + 'wport.y * 0.' + '035, uMaxCoc' + ' * uDpr);\n  ' + 'float radius' + ' = baseRadiu' + 's + coc;\n  f' + 'loat spill =' + ' max(10.0 * ' + 'uDpr, baseRa' + 'dius);\n  flo' + 'at energy = ' + 'pow(baseRadi' + 'us / min(rad' + 'ius, spill),' + ' 1.25) * pow' + '(min(1.0, sp' + 'ill / radius' + '), 2.0);\n\n  ' + 'vec3 toEye =' + ' normalize(u' + 'Eye - world)' + ';\n  float fa' + 'cing = abs(d' + 'ot(normalize' + '(normal), to' + 'Eye));\n  flo' + 'at focalPx =' + ' uViewport.y' + ' * ')) + _.toFixed(5) + (' / max(depth' + ', 0.1);\n  fl' + 'oat widthPx ' + '= 2.0 * uWid' + 'th * uScale ' + '* focalPx;\n ' + ' float stack' + ' = (widthPx ' + '* facing + 2' + '.0 * baseRad' + 'ius) / (widt' + 'hPx + 2.0 * ' + 'baseRadius);' + '\n  float spa' + 'cingFace = l' + 'ength(nextWo' + 'rld - world)' + ' * focalPx;\n' + '  float trai' + 'l = (length(' + 'p1.xy - p0.x' + 'y) + 2.0 * b' + 'aseRadius) /' + ' (spacingFac' + 'e + 2.0 * ba' + 'seRadius);\n ' + ' float crowd' + ' = sqrt(clam' + 'p(stack * tr' + 'ail, 0.002, ' + '1.0));\n  flo' + 'at fold = po' + 'w(1.0 - faci' + 'ng, 6.0) * u' + 'Fold;\n  floa' + 't endFade = ' + 'smoothstep(0' + '.5, 0.4, abs' + '(s)) * smoot' + 'hstep(1.6, 4' + '.2, depth);\n' + '  float tipE' + 'nd = mix(0.6' + ', 0.06 + 0.2' + '6 * hash11(f' + 'i * 9.137 + ' + 'uPlace.w * 3' + '.0), uTips);' + '\n  float tip' + ' = exp(-pow(' + '(s - tipEnd)' + ' / 0.0065, 2' + '.0)) * uTips' + ';\n  endFade ' + '*= smoothste' + 'p(tipEnd + 0' + '.003, tipEnd' + ' - 0.001, s)' + ';\n  float ap' + 'pear = smoot' + 'hstep(0.0, 0' + '.12, uIntro ' + '* 1.3 - (s +' + ' 0.5) - seed' + ' * 0.12);\n  ' + 'float twinkl' + 'ePhase = has' + 'h11(fi * 13.' + '7 + fk * 0.9' + '17 + uRibbon' + ' * 3.0);\n  f' + 'loat twinkle' + ' = pow(max(s' + 'in(uTime * (' + '1.2 + 2.6 * ' + 'twinklePhase' + ') * 3.0 + tw' + 'inklePhase *' + ' 61.0), 0.0)' + ', 36.0) * uS' + 'parkle * (1.' + '0 - 0.85 * u' + 'DotLength);\n' + '  fl' + ('oat pulseGap' + ' = abs(s - u' + 'Pulse.x) - u' + 'Pulse.y * 0.' + '42;\n  float ' + 'pulse = uPul' + 'se.z * exp(-' + 'pulseGap * p' + 'ulseGap / 0.' + '0018) * (abs' + '(uPulse.w - ' + 'uRibbon) < 0' + '.5 ? 1.0 : 0' + '.35);\n  floa' + 't strength =' + ' mix(0.45, 1' + '.0, hash11(f' + 'i * 5.37 + 1' + '.0)) * mix(1' + '.0, 0.72, ab' + 's(layer) * u' + 'Volume);\n  f' + 'loat intensi' + 'ty = energy ' + '* crowd * st' + 'rength * end' + 'Fade * appea' + 'r * 0.8 * uG' + 'ain * (1.0 +' + ' fold * 7.0 ' + '+ twinkle * ' + '5.0 + pulse ' + '* 4.0 + tip ' + '* 7.0);\n  fl' + 'oat highligh' + 't = clamp(fo' + 'ld * 0.55 + ' + 'twinkle + pu' + 'lse + tip, 0' + '.0, 1.0);\n\n ' + ' vec2 segmen' + 't = (pxNext ' + '- px) * uDot' + 'Length;\n  fl' + 'oat segmentL' + 'ength = leng' + 'th(segment);' + '\n  intensity' + ' *= mix(1.0,' + ' (2.0 * radi' + 'us) / (segme' + 'ntLength + 2' + '.0 * radius)' + ' * 1.6, uDot' + 'Length);\n  v' + 'ec2 axis = s' + 'egmentLength' + ' > 1e-3 ? se' + 'gment / segm' + 'entLength : ' + 'vec2(1.0, 0.' + '0);\n  vec2 p' + 'erp = vec2(-' + 'axis.y, axis' + '.x);\n  vec2 ' + 'corner = vec' + '2(gl_VertexI' + 'D == 1 || gl' + '_VertexID ==' + ' 3 ? 1.0 : 0' + '.0, gl_Verte' + 'xID >= 2 ? 1' + '.0 : 0.0);\n ' + ' float along' + ' = mix(-radi' + 'us, segmentL' + 'ength + radi' + 'us, corner.x' + ');\n  float a' + 'cross = mix(' + '-radius, rad' + 'ius, corner.' + 'y);\n  vec2 p' + 'osit') + ('ion = px + a' + 'xis * along ' + '+ perp * acr' + 'oss;\n\n  vLoc' + 'al = vec2(al' + 'ong, across)' + ';\n  vRadius ' + '= radius;\n  ' + 'vSegment = s' + 'egmentLength' + ';\n  vLight =' + ' vec3(intens' + 'ity, highlig' + 'ht, coc / ma' + 'x(radius, 1e' + '-3));\n  floa' + 't depthTint ' + '= clamp(uTin' + 't + smoothst' + 'ep(uFocus, u' + 'Focus + 5.0,' + ' depth) * 0.' + '5, 0.0, 1.0)' + ';\n  vTint = ' + 'uGradient < ' + '0.5 ? depthT' + 'int : uGradi' + 'ent < 1.5 ? ' + 'smoothstep(-' + '0.42, 0.42, ' + 's) : clamp(v' + ' * 0.5 + 0.5' + ', 0.0, 1.0);' + '\n  if (inten' + 'sity < 0.000' + '5) position ' + '= vec2(-1e4)' + ';\n  gl_Posit' + 'ion = vec4(p' + 'osition / uV' + 'iewport * 2.' + '0 - 1.0, 0.0' + ', 1.0);\n}')), ne = v + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '2 uViewport;' + '\nuniform flo' + 'at uDpr;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uSiz' + 'e;\nuniform f' + 'loat uFocus;' + '\nuniform flo' + 'at uDof;\nuni' + 'form float u' + 'MaxCoc;\nunif' + 'orm float uF' + 'ocal;\nunifor' + 'm float uInt' + 'ro;\nuniform ' + 'float uSpark' + 'le;\nuniform ' + 'float uScale' + ';\nuniform fl' + 'oat uGradien' + 't;\nuniform f' + 'loat uGain;\n' + '\nout vec2 vL' + 'ocal;\nout fl' + 'oat vRadius;' + '\nout float v' + 'Segment;\nout' + ' vec3 vLight' + ';\nout float ' + 'vTint;\n\nfloa' + 't hash11(flo' + 'at n) {\n  re' + 'turn fract(s' + 'in(n * 91.34' + '58) * 47453.' + '5453);\n}\n\nvo' + 'id main() {\n' + '  float id =' + ' float(gl_In' + 'stanceID);\n ' + ' vec3 seed =' + ' vec3(hash11' + '(id * 1.37 +' + ' 0.3), hash1' + '1(id * 2.91 ' + '+ 1.7), hash' + '11(id * 4.17' + ' + 2.9));\n  ' + 'vec3 box = v' + 'ec3(9.0, 5.4' + ', 6.0);\n  ve' + 'c3 p = (seed' + ' - 0.5) * bo' + 'x;\n  p.z -= ' + '0.6;\n  p += ' + '0.18 * vec3(' + 'sin(uTime * ' + '0.21 + seed.' + 'x * 40.0), s' + 'in(uTime * 0' + '.17 + seed.y' + ' * 40.0), si' + 'n(uTime * 0.' + '13 + seed.z ' + '* 40.0));\n  ' + 'p *= mix(1.0' + ', uScale, 0.' + '5);\n  vec4 c' + 'lip = uViewP' + 'roj * vec4(p' + ', 1.0);\n  fl' + 'oat depth = ' + 'clip.w;\n  ve' + 'c2 px = (cli' + 'p.xy / clip.' + 'w * 0.5 + 0.' + '5) * uViewpo' + 'rt;\n  float ' + 'size = uSize' + ' * m' + ('ix(0.5, 1.4,' + ' hash11(id *' + ' 7.7));\n  fl' + 'oat baseRadi' + 'us = max(0.5' + ' * size * uD' + 'pr * uFocal ' + '/ max(depth,' + ' 0.1), 0.45)' + ';\n  float co' + 'c = min(uDof' + ' * abs(1.0 -' + ' uFocus / ma' + 'x(depth, 0.1' + ')) * uViewpo' + 'rt.y * 0.035' + ', uMaxCoc * ' + 'uDpr * 1.6);' + '\n  float rad' + 'ius = baseRa' + 'dius + coc;\n' + '  float spil' + 'l = max(10.0' + ' * uDpr, bas' + 'eRadius);\n  ' + 'float energy' + ' = pow(baseR' + 'adius / min(' + 'radius, spil' + 'l), 0.9) * p' + 'ow(min(1.0, ' + 'spill / radi' + 'us), 2.0);\n ' + ' float twink' + 'le = pow(max' + '(sin(uTime *' + ' (0.8 + 1.6 ' + '* seed.y) * ' + '2.0 + seed.z' + ' * 50.0), 0.' + '0), 8.0);\n  ' + 'float intens' + 'ity = energy' + ' * (0.35 + 0' + '.65 * twinkl' + 'e) * mix(0.4' + ', 1.0, seed.' + 'x) * smooths' + 'tep(0.3, 1.0' + ', uIntro) * ' + '(depth > 0.2' + ' ? 1.0 : 0.0' + ');\n  vec2 co' + 'rner = vec2(' + 'gl_VertexID ' + '== 1 || gl_V' + 'ertexID == 3' + ' ? 1.0 : 0.0' + ', gl_VertexI' + 'D >= 2 ? 1.0' + ' : 0.0) * 2.' + '0 - 1.0;\n  v' + 'ec2 position' + ' = px + corn' + 'er * radius;' + '\n  vLocal = ' + 'corner * rad' + 'ius;\n  vRadi' + 'us = radius;' + '\n  vSegment ' + '= 0.0;\n  vLi' + 'ght = vec3(i' + 'ntensity * 0' + '.8 * uGain, ' + '0.3 + 0.6 * ' + 'twinkle * uS' + 'parkle, coc ' + '/ max(radius' + ', 1e-3));\n  ' + 'vTint = uGra' + 'dient < 0.5 ' + '? 0.45 + 0.5' + '5 * seed.y :' + ' see') + ('d.y;\n  gl_Po' + 'sition = vec' + '4(position /' + ' uViewport *' + ' 2.0 - 1.0, ' + '0.0, 1.0);\n}')), y = v + ('\nuniform vec' + '3 uGlowColor' + ';\nuniform ve' + 'c3 uLineColo' + 'r;\nuniform v' + 'ec3 uSeconda' + 'ryColor;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vSegment' + ';\nin vec3 vL' + 'ight;\nin flo' + 'at vTint;\nou' + 't vec4 outCo' + 'lor;\nvoid ma' + 'in() {\n  flo' + 'at along = c' + 'lamp(vLocal.' + 'x, 0.0, vSeg' + 'ment);\n  flo' + 'at d = lengt' + 'h(vec2(vLoca' + 'l.x - along,' + ' vLocal.y));' + '\n  float rho' + ' = d / max(v' + 'Radius, 1e-3' + ');\n  if (rho' + ' > 1.0) disc' + 'ard;\n  float' + ' soft = clam' + 'p(2.6 / max(' + 'vRadius, 1e-' + '3), 0.14, 1.' + '0);\n  float ' + 'disk = 1.0 -' + ' smoothstep(' + '1.0 - soft, ' + '1.0, rho);\n ' + ' float bokeh' + ' = disk * (0' + '.94 + 0.08 *' + ' smoothstep(' + '0.55, 0.95, ' + 'rho));\n  flo' + 'at core = ex' + 'p(-rho * rho' + ' * 3.2);\n  f' + 'loat shape =' + ' mix(core, b' + 'okeh, smooth' + 'step(0.25, 0' + '.7, vLight.z' + '));\n  vec3 c' + 'olor = mix(m' + 'ix(uGlowColo' + 'r, uSecondar' + 'yColor, vTin' + 't), uLineCol' + 'or, vLight.y' + ');\n  outColo' + 'r = vec4(col' + 'or * shape *' + ' vLight.x, s' + 'hape * vLigh' + 't.x);\n}'), b = v + ('\nout vec2 vU' + 'v;\nvoid main' + '() {\n  vec2 ' + 'p = vec2(gl_' + 'VertexID == ' + '1 ? 3.0 : -1' + '.0, gl_Verte' + 'xID == 2 ? 3' + '.0 : -1.0);\n' + '  vUv = p * ' + '0.5 + 0.5;\n ' + ' gl_Position' + ' = vec4(p, 0' + '.0, 1.0);\n}'), x = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvec' + '3 pick(vec2 ' + 'uv) {\n  vec3' + ' c = texture' + '(uSource, uv' + ').rgb;\n  flo' + 'at peak = ma' + 'x(max(c.r, c' + '.g), c.b);\n ' + ' return c * ' + 'smoothstep(0' + '.35, 1.2, pe' + 'ak);\n}\nvoid ' + 'main() {\n  v' + 'ec2 o = uTex' + 'el;\n  vec3 c' + ' = pick(vUv ' + '+ vec2(-o.x,' + ' -o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, -o.y)' + ') + pick(vUv' + ' + vec2(-o.x' + ', o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, o.y))' + ';\n  outColor' + ' = vec4(c * ' + '0.25, 1.0);\n' + '}'), S = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v).rgb * 4.0' + ';\n  c += tex' + 'ture(uSource' + ', vUv + vec2' + '(-o.x, -o.y)' + ').rgb;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(o.x, -' + 'o.y)).rgb;\n ' + ' c += textur' + 'e(uSource, v' + 'Uv + vec2(-o' + '.x, o.y)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb;\n  outC' + 'olor = vec4(' + 'c / 8.0, 1.0' + ');\n}'), C = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v + vec2(-o.' + 'x * 2.0, 0.0' + ')).rgb;\n  c ' + '+= texture(u' + 'Source, vUv ' + '+ vec2(-o.x,' + ' o.y)).rgb *' + ' 2.0;\n  c +=' + ' texture(uSo' + 'urce, vUv + ' + 'vec2(0.0, o.' + 'y * 2.0)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb * 2.0;\n' + '  c += textu' + 're(uSource, ' + 'vUv + vec2(o' + '.x * 2.0, 0.' + '0)).rgb;\n  c' + ' += texture(' + 'uSource, vUv' + ' + vec2(o.x,' + ' -o.y)).rgb ' + '* 2.0;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(0.0, -' + 'o.y * 2.0)).' + 'rgb;\n  c += ' + 'texture(uSou' + 'rce, vUv + v' + 'ec2(-o.x, -o' + '.y)).rgb * 2' + '.0;\n  outCol' + 'or = vec4(c ' + '/ 12.0, 1.0)' + ';\n}'), re = v + ('\nuniform sam' + 'pler2D uScen' + 'e;\nuniform s' + 'ampler2D uBl' + 'oom;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uBrightn' + 'ess;\nuniform' + ' float uLigh' + 'tMode;\nunifo' + 'rm float uGr' + 'ain;\nuniform' + ' float uVign' + 'ette;\nunifor' + 'm float uFra' + 'me;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uDpr;\nin v' + 'ec2 vUv;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec2 p) ' + '{\n  vec3 q =' + ' fract(vec3(' + 'p.xyx) * 0.1' + '031);\n  q +=' + ' dot(q, q.yz' + 'x + 33.33);\n' + '  return fra' + 'ct((q.x + q.' + 'y) * q.z);\n}' + '\n\nfloat smoo' + 'ther(float x' + ') {\n  x = cl' + 'amp(x, 0.0, ' + '1.0);\n  retu' + 'rn x * x * x' + ' * (x * (x *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec4 sc' + 'ene = textur' + 'e(uScene, vU' + 'v);\n  vec3 b' + 'loom = textu' + 're(uBloom, v' + 'Uv).rgb;\n  v' + 'ec3 light = ' + '(scene.rgb +' + ' bloom * uGl' + 'ow) * uBrigh' + 'tness;\n  flo' + 'at reach = m' + 'ax(uVignette' + ' * 0.3, 1e-4' + ');\n  float m' + 'ask = uVigne' + 'tte > 0.0 ? ' + 'smoother(vUv' + '.x / reach) ' + '* smoother((' + '1.0 - vUv.x)' + ' / reach) * ' + 'smoother(vUv' + '.y / reach) ' + '* smoother((' + '1.0 - vUv.y)' + ' / reach) : ' + '1.0;\n  vec2 ' + 'cell = floor' + '(vUv * uView' + ' / max(uDpr,' + ' 1.0));\n  fl' + 'oat grain = ' + 'hash(cell + ' + 'uFrame * 17.' + '31) + hash(c' + 'ell * 1.31 +' + ' uFrame * 3.' + '7 + 9.1) - 1' + '.0;\n' + ('  if (uLight' + 'Mode > 0.5) ' + '{\n    float ' + 'amount = sce' + 'ne.a * uBrig' + 'htness;\n    ' + 'float ink = ' + '(1.0 - exp(-' + 'amount * 1.5' + ')) * mask;\n ' + '   ink = cla' + 'mp(ink * (1.' + '0 + grain * ' + 'uGrain * 2.0' + '), 0.0, 1.0)' + ';\n    vec3 h' + 'ue = clamp(s' + 'cene.rgb / m' + 'ax(scene.a, ' + '1e-4), 0.0, ' + '1.0);\n    ve' + 'c3 tone = hu' + 'e * mix(1.0,' + ' 0.72, clamp' + '(amount * 0.' + '35, 0.0, 1.0' + '));\n    outC' + 'olor = vec4(' + 'tone * ink, ' + 'ink);\n    re' + 'turn;\n  }\n  ' + 'vec3 color =' + ' (1.0 - exp(' + '-light * 1.2' + '5)) * mask;\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  color ' + '= max(color ' + '+ grain * uG' + 'rain * (0.25' + ' + 0.75 * sq' + 'rt(peak)), 0' + '.0);\n  outCo' + 'lor = vec4(c' + 'olor, max(co' + 'lor.r, max(c' + 'olor.g, colo' + 'r.b)));\n}')), ie = ('uTime.uTwist' + '.uRoll.uWave' + 's.uWidth.uRi' + 'bbon.uOrient' + '.uScale.uPla' + 'ce.uVolume.u' + 'ViewProj.uEy' + 'e.uViewport.' + 'uDpr.uFibers' + '.uDots.uFlow' + '.uSize.uFocu' + 's.uDof.uMaxC' + 'oc.uFocal.uI' + 'ntro.uPulse.' + 'uHover.uPart' + '.uDotLength.' + 'uSparkle.uDe' + 'pthSpread.uG' + 'ain.uTips.uT' + 'int.uGradien' + 't.uFold.uGlo' + 'wColor.uLine' + 'Color.uSecon' + 'daryColor').split('.'), ae = ['uViewProj', 'uViewport', 'uDpr', 'uTime', 'uSize', 'uFocus', 'uDof', 'uMaxCoc', 'uFocal', 'uIntro', 'uSparkle', 'uScale', 'uGradient', 'uGain', 'uGlowColor', 'uLineColor', 'uSecondaryCo' + 'lor'], w = ['uSource', 'uTexel'], oe = ['uScene', 'uBloom', 'uGlow', 'uBrightness', 'uLightMode', 'uGrain', 'uVignette', 'uFrame', 'uView', 'uDpr'], T = (_0x17a817, _0x36c3ce, _0x33d44b) => Math.min(_0x33d44b, Math.max(_0x36c3ce, _0x17a817)), E = (_0x57ffba, _0x2ad3f2, _0x52188c) => {
  let _0x2199fc = _0x57ffba.createShader(_0x2ad3f2);
  return _0x2199fc ? (_0x57ffba.shaderSource(_0x2199fc, _0x52188c), _0x57ffba['compileShade' + 'r'](_0x2199fc), _0x57ffba['getShaderPar' + 'ameter'](_0x2199fc, _0x57ffba['COMPILE_STAT' + 'US']) ? _0x2199fc: (_0x57ffba.deleteShader(_0x2199fc), null)): null;
}, D = (_0x4038f7, _0x254097, _0x1c5c4a, _0x1f6cba) => {
  const _0x41efd3 = {
    'csdoA': function(_0xcec611, _0x561447, _0xd4cb24, _0x482bb8) {
      return _0xcec611(_0x561447, _0xd4cb24, _0x482bb8);
    }
  };
  let _0x12a703 = E(_0x4038f7, _0x4038f7['VERTEX_SHADE' + 'R'], _0x254097), _0x363c0a = _0x41efd3.csdoA(E, _0x4038f7, _0x4038f7['FRAGMENT_SHA' + 'DER'], _0x1c5c4a), _0x2689e8 = _0x4038f7['createProgra' + 'm']();
  if (!_0x12a703 || !_0x363c0a || !_0x2689e8) return null;
  if (_0x4038f7.attachShader(_0x2689e8, _0x12a703), _0x4038f7.attachShader(_0x2689e8, _0x363c0a), _0x4038f7.linkProgram(_0x2689e8), _0x4038f7.deleteShader(_0x12a703), _0x4038f7.deleteShader(_0x363c0a), !_0x4038f7['getProgramPa' + 'rameter'](_0x2689e8, _0x4038f7.LINK_STATUS)) return _0x4038f7['deleteProgra' + 'm'](_0x2689e8), null;
  let _0x222196 = {};
  for (let _0x250c7d of _0x1f6cba) _0x222196[_0x250c7d] = _0x4038f7['getUniformLo' + 'cation'](_0x2689e8, _0x250c7d);
  return {
    'program': _0x2689e8, 'uniforms': _0x222196
  };
}, se = (_0x287400, _0x5595c8, _0x3cd89d, _0x543a0d) => {
  const _0x50201c = {
    'zQkTl': function(_0x3846d9, _0x2e922c) {
      return _0x3846d9 / _0x2e922c;
    }, 'wjTAF': function(_0x3dcee9, _0x3780bc) {
      return _0x3dcee9 + _0x3780bc;
    }
  };
  let _0x7df259 = _0x50201c.zQkTl(1, Math.tan(_0x287400 / 2)), _0x4eda48 = 1 / (_0x3cd89d - _0x543a0d);
  return[_0x7df259 / _0x5595c8, 0, 0, 0, 0, _0x7df259, 0, 0, 0, 0, _0x50201c.wjTAF(_0x543a0d, _0x3cd89d) * _0x4eda48, -1, 0, 0, 2 * _0x543a0d * _0x3cd89d * _0x4eda48, 0];
}, ce = (_0x168f5c, _0x39f60a) => {
  const _0x152871 = {
    'ofqjE': function(_0x2e0a0c, _0x4ea61c) {
      return _0x2e0a0c + _0x4ea61c;
    }
  };
  let _0x155c1a = Array(16);
  for (let _0x1fc0e3 = 0; _0x1fc0e3 < 4; _0x1fc0e3 += 1) for (let _0x50a4fa = 0; _0x50a4fa < 4; _0x50a4fa += 1) _0x155c1a[_0x1fc0e3 * 4 + _0x50a4fa] = _0x168f5c[_0x50a4fa] * _0x39f60a[_0x1fc0e3 * 4] + _0x168f5c[4 + _0x50a4fa] * _0x39f60a[_0x1fc0e3 * 4 + 1] + _0x168f5c[_0x152871.ofqjE(8, _0x50a4fa)] * _0x39f60a[_0x1fc0e3 * 4 + 2] + _0x168f5c[12 + _0x50a4fa] * _0x39f60a[_0x1fc0e3 * 4 + 3];
  return _0x155c1a;
}, le = (_0x4effb7, _0x3ff40e, _0x5c29fa) => {
  const _0x38955f = {
    'WxTjK': function(_0x269953, _0x11629e) {
      return _0x269953 < _0x11629e;
    }, 'ljxRz': function(_0x2ed2bd, _0x40403c) {
      return _0x2ed2bd + _0x40403c;
    }, 'FGVag': function(_0x4e787f, _0x4cc485) {
      return _0x4e787f * _0x4cc485;
    }, 'cvnHQ': function(_0x91d838, _0x26821e, _0x28516e) {
      return _0x91d838(_0x26821e, _0x28516e);
    }
  };
  let _0x404445 = Math.cos(_0x4effb7), _0x5bc567 = Math.sin(_0x4effb7), _0x4ccaf2 = Math.cos(_0x3ff40e), _0x3f2d6f = Math.sin(_0x3ff40e), _0x293df2 = Math.cos(_0x5c29fa), _0x32a033 = Math.sin(_0x5c29fa), _0x2f165b = [_0x404445, 0, -_0x5bc567, 0, 1, 0, _0x5bc567, 0, _0x404445], _0x40f355 = [1, 0, 0, 0, _0x4ccaf2, _0x3f2d6f, 0, -_0x3f2d6f, _0x4ccaf2], _0x198ac9 = [_0x293df2, _0x32a033, 0, -_0x32a033, _0x293df2, 0, 0, 0, 1], _0x15d1e2 = (_0x2c4ad8, _0x490278) => {
    let _0x39635b = Array(9);
    for (let _0x3d735e = 0; _0x3d735e < 3; _0x3d735e += 1) for (let _0x33b126 = 0; _0x38955f.WxTjK(_0x33b126, 3); _0x33b126 += 1) _0x39635b[_0x38955f.ljxRz(_0x3d735e * 3, _0x33b126)] = _0x38955f.FGVag(_0x2c4ad8[_0x33b126], _0x490278[_0x3d735e * 3]) + _0x2c4ad8[3 + _0x33b126] * _0x490278[_0x38955f.ljxRz(_0x3d735e * 3, 1)] + _0x2c4ad8[_0x38955f.ljxRz(6, _0x33b126)] * _0x490278[_0x38955f.FGVag(_0x3d735e, 3) + 2];
    return _0x39635b;
  };
  return _0x38955f.cvnHQ(_0x15d1e2, _0x198ac9, _0x15d1e2(_0x40f355, _0x2f165b));
}, ue = (_0x21573a, _0x1453a0) => [_0x21573a[0] * _0x1453a0[0] + _0x21573a[3] * _0x1453a0[1] + _0x21573a[6] * _0x1453a0[2], _0x21573a[1] * _0x1453a0[0] + _0x21573a[4] * _0x1453a0[1] + _0x21573a[7] * _0x1453a0[2], _0x21573a[2] * _0x1453a0[0] + _0x21573a[5] * _0x1453a0[1] + _0x21573a[8] * _0x1453a0[2]], O = ({
  glowColor: _0x1f2e92 = '#8b5cf6', lineColor: _0x35ed48, secondaryColor: _0x100b55, gradient: _0x1a47b9 = 'depth', speed: _0x444f88 = 0.5, scale: _0x441454 = 1, rotation: _0x20b679 = 18, rollSpeed: _0x21a6bc = 0.15, layers: _0x6a52c9 = 3, waves: _0x1c9a0e = 1, twist: _0x2776af = 1.2, threads: _0x473d9c = 72, volume: _0x3bb67f = 0.7, spread: _0x2e3ff8 = 1, density: _0x57a6d8 = 1, thickness: _0x22d8fa = 1, flow: _0x2c46cc = 0.4, fiberStyle: _0x3d498d = 'dots', tips: _0x4e55df = 0, foldGlow: _0x3eca98 = 1, perspective: _0x54ed39 = 0.65, depthOfField: _0x5b9e05 = 0.85, focusDepth: _0x127feb = 0, particles: _0x8d8c45 = 0.5, sparkle: _0x177424 = 0.5, glow: _0x598ed6 = 0.8, brightness: _0x3950fa = 1, vignette: _0xa9a770 = 0.3, grain: _0x48bbfc = 0.06, mouseInteraction: _0x46f36a = !0, hoverEffect: _0x38c57d = 'focus', mouseStrength: _0x42a820 = 1, pulseOnClick: _0x2d338c = !0, intro: _0x1a22ba = !0, lightMode: _0x2d257a = !1, paused: _0x2f26df = !1, dpr: _0x4614ff, ..._0x7912ab
}) => {
  const _0x5aa455 = {
    'WEwRL': function(_0x303a1b, _0x4420d3) {
      return _0x303a1b / _0x4420d3;
    }, 'fTTqA': function(_0x28a3eb, _0x9f81a3, _0x860c0) {
      return _0x28a3eb(_0x9f81a3, _0x860c0);
    }, 'TbYYP': function(_0x3885b6, _0x3875b6) {
      return _0x3885b6 + _0x3875b6;
    }, 'VOOIo': function(_0x2192eb, _0x2325d8) {
      return _0x2192eb + _0x2325d8;
    }, 'zlRJi': function(_0x5ba4b3, _0x2f6a35) {
      return _0x5ba4b3 * _0x2f6a35;
    }, 'UUHPJ': function(_0x2aaaa9, _0x40dc4b) {
      return _0x2aaaa9 * _0x40dc4b;
    }, 'wCqaB': function(_0x4d64ef, _0xe11794) {
      return _0x4d64ef + _0xe11794;
    }, 'RcnxZ': function(_0x2c8eb5, _0x34542f) {
      return _0x2c8eb5 + _0x34542f;
    }, 'bFBSv': function(_0x107369, _0x74725b) {
      return _0x107369 / _0x74725b;
    }, 'sjGsl': function(_0x5516ab, _0x1e98fe) {
      return _0x5516ab * _0x1e98fe;
    }, 'bZPZM': function(_0x3e3587, _0x5d752e) {
      return _0x3e3587**_0x5d752e;
    }, 'LwyGK': function(_0x552b10, _0x418d4d) {
      return _0x552b10(_0x418d4d);
    }, 'fFMcz': function(_0x3ef6fc, _0x19fbc4) {
      return _0x3ef6fc**_0x19fbc4;
    }, 'WetRk': function(_0x55a611, _0x2e5064) {
      return _0x55a611**_0x2e5064;
    }, 'bXAoQ': function(_0x33812a, _0x864a78) {
      return _0x33812a > _0x864a78;
    }, 'aKfbR': function(_0x441c8c, _0x110a47) {
      return _0x441c8c - _0x110a47;
    }, 'Ymyil': function(_0x2ff81d, _0x44a06b) {
      return _0x2ff81d >= _0x44a06b;
    }, 'yRCkN': function(_0x53a37a, _0x56f210) {
      return _0x53a37a instanceof _0x56f210;
    }, 'pfKWD': function(_0x2128b7, _0xd393dd) {
      return _0x2128b7 < _0xd393dd;
    }, 'iYxsk': function(_0x347508) {
      return _0x347508();
    }, 'fsZio': function(_0x2c13ae, _0x56540b) {
      return _0x2c13ae || _0x56540b;
    }, 'ddOnc': function(_0x169a51) {
      return _0x169a51();
    }, 'HNIDW': function(_0x4a6e58, _0x150ca2, _0x3b992f, _0x1db475) {
      return _0x4a6e58(_0x150ca2, _0x3b992f, _0x1db475);
    }, 'mPqoQ': function(_0x4fb1ca, _0x4f84b5, _0x1e2059, _0x3d4070) {
      return _0x4fb1ca(_0x4f84b5, _0x1e2059, _0x3d4070);
    }
  };
  let _0xd99791 = (0, r.useRef)(null), _0x47840d = (0, r.useRef)(null), _0x5d33b0 = (0, r.useRef)(null), _0x59e436 = {
    'glowColor': _0x5aa455.LwyGK(String, _0x1f2e92), 'lineColor': _0x35ed48 ? String(_0x35ed48): '', 'secondaryColor': _0x100b55 ? String(_0x100b55): '', 'gradient': p[_0x1a47b9] ?? 0, 'speed': Math.max(0, _0x444f88), 'scale': T(_0x441454, 0.3, 3), 'rotation': _0x20b679 * g, 'rollSpeed': _0x21a6bc, 'layers': T(Math.round(_0x6a52c9), 1, 3), 'waves': Math.max(0, _0x1c9a0e), 'twist': Math.max(0, _0x2776af), 'threads': _0x5aa455.HNIDW(T, Math.round(_0x473d9c), 6, 180), 'volume': T(_0x3bb67f, 0, 2), 'spread': T(_0x2e3ff8, 0.2, 3), 'density': _0x5aa455.HNIDW(T, _0x57a6d8, 0.2, 3), 'thickness': T(_0x22d8fa, 0.2, 4), 'flow': _0x2c46cc, 'dotLength': f[_0x3d498d] ?? 0, 'tips': T(_0x4e55df, 0, 1), 'foldGlow': T(_0x3eca98, 0, 3), 'perspective': T(_0x54ed39, 0, 1), 'depthOfField': T(_0x5b9e05, 0, 2), 'focusDepth': T(_0x127feb, -1, 1), 'particles': _0x5aa455.mPqoQ(T, _0x8d8c45, 0, 2), 'sparkle': T(_0x177424, 0, 2), 'glow': Math.max(0, _0x598ed6), 'brightness': Math.max(0, _0x3950fa), 'vignette': T(_0xa9a770, 0, 1), 'grain': Math.max(0, _0x48bbfc), 'mouseInteraction': _0x46f36a, 'hover': d[_0x38c57d] ?? 0, 'mouseStrength': Math.max(0, _0x42a820), 'pulseOnClick': _0x2d338c, 'intro': _0x1a22ba, 'lightMode': _0x2d257a, 'paused': _0x2f26df, 'dpr': _0x4614ff
  }, _0x46f9f5 = (0, r.useRef)(_0x59e436);
  _0x46f9f5.current = _0x59e436, (0, r.useEffect)(() => {
    const _0x3c3c0d = {
      'hBQBF': function(_0x1b9674, _0x305477) {
        return _0x1b9674 - _0x305477;
      }, 'bZylZ': function(_0x6814c1, _0x49ad7e) {
        return _0x6814c1 < _0x49ad7e;
      }, 'DlnVc': function(_0x3bfe68, _0x5c92b3) {
        return _0x3bfe68 * _0x5c92b3;
      }, 'eNiKr': function(_0x37df25, _0x17d814) {
        return _0x37df25 / _0x17d814;
      }, 'WbUJu': function(_0x8d5ccf, _0x31106a) {
        return _0x8d5ccf / _0x31106a;
      }, 'uNrFu': function(_0x1f6e7b, _0x5f19fb) {
        return _0x5aa455.bXAoQ(_0x1f6e7b, _0x5f19fb);
      }, 'XjbrC': function(_0x3b6d45, _0x462ab2) {
        return _0x3b6d45 / _0x462ab2;
      }, 'DxhdV': function(_0x420ca2, _0x3b1b3a) {
        return _0x420ca2 + _0x3b1b3a;
      }, 'LTZjC': function(_0x26b740) {
        return _0x26b740();
      }, 'KvaWf': function(_0x414178, _0x447eca) {
        return _0x414178 > _0x447eca;
      }, 'ZdOwQ': function(_0x1c7528, _0x5f7903) {
        return _0x1c7528(_0x5f7903);
      }, 'nBYfx': function(_0x42f6a8, _0x2ee26b) {
        return _0x42f6a8 && _0x2ee26b;
      }, 'NJdQK': function(_0x268ef8, _0x3f6eb1) {
        return _0x268ef8(_0x3f6eb1);
      }
    };
    let _0x4eecdd = _0xd99791.current, _0x283e8a = _0x47840d.current, _0x5891a5 = _0x283e8a?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0x5aa455.fsZio(!_0x4eecdd, !_0x283e8a) || !_0x5891a5) return;
    let _0x24fbc9 = !!_0x5891a5.getExtension('EXT_color_bu' + 'ffer_float'), _0x292242 = D(_0x5891a5, te, y, ie), _0x20ef66 = D(_0x5891a5, ne, y, ae), _0x415df2 = D(_0x5891a5, b, x, w), _0x2bb7de = D(_0x5891a5, b, S, w), _0x56087c = D(_0x5891a5, b, C, w), _0xba5cd5 = D(_0x5891a5, b, re, oe);
    if (!_0x292242 || !_0x20ef66 || !_0x415df2 || !_0x2bb7de || !_0x56087c || !_0xba5cd5) return;
    let _0x1bb764 = _0x24fbc9 ? _0x5891a5.RGBA16F: _0x5891a5.RGBA8, _0x3de2f0 = () => ({
      'texture': null, 'framebuffer': _0x5891a5['createFrameb' + 'uffer'](), 'width': 0, 'height': 0
    }), _0x27814a = (_0x1d7a1f, _0x23c70c, _0x591031) => {
      if (_0x1d7a1f.texture && _0x1d7a1f.width === _0x23c70c && _0x1d7a1f.height === _0x591031) return;
      _0x1d7a1f.texture && _0x5891a5['deleteTextur' + 'e'](_0x1d7a1f.texture);
      let _0x573e06 = _0x5891a5['createTextur' + 'e']();
      _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, _0x573e06), _0x5891a5.texStorage2D(_0x5891a5.TEXTURE_2D, 1, _0x1bb764, _0x23c70c, _0x591031), _0x5891a5['texParameter' + 'i'](_0x5891a5.TEXTURE_2D, _0x5891a5['TEXTURE_MIN_' + 'FILTER'], _0x5891a5.LINEAR), _0x5891a5['texParameter' + 'i'](_0x5891a5.TEXTURE_2D, _0x5891a5['TEXTURE_MAG_' + 'FILTER'], _0x5891a5.LINEAR), _0x5891a5['texParameter' + 'i'](_0x5891a5.TEXTURE_2D, _0x5891a5['TEXTURE_WRAP' + '_S'], _0x5891a5['CLAMP_TO_EDG' + 'E']), _0x5891a5['texParameter' + 'i'](_0x5891a5.TEXTURE_2D, _0x5891a5['TEXTURE_WRAP' + '_T'], _0x5891a5['CLAMP_TO_EDG' + 'E']), _0x5891a5['bindFramebuf' + 'fer'](_0x5891a5.FRAMEBUFFER, _0x1d7a1f.framebuffer), _0x5891a5['framebufferT' + 'exture2D'](_0x5891a5.FRAMEBUFFER, _0x5891a5['COLOR_ATTACH' + 'MENT0'], _0x5891a5.TEXTURE_2D, _0x573e06, 0), _0x1d7a1f.texture = _0x573e06, _0x1d7a1f.width = _0x23c70c, _0x1d7a1f.height = _0x591031;
    }, _0x16780f = _0x5aa455.ddOnc(_0x3de2f0), _0x17376e = Array.from({
      'length': o
    }, _0x3de2f0), _0x3333de = _0x5891a5['createVertex' + 'Array'](), _0x37c276 = document['createElemen' + 't']('canvas');
    _0x37c276.width = 1, _0x37c276.height = 1;
    let _0x548e1f = _0x37c276.getContext('2d', {
      'willReadFrequently': !0
    }), _0x76a1ad = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x1a247f = {
      'time': 0, 'roll': 0, 'flow': 0, 'frame': 0, 'intro': _0x46f9f5.current.intro && !_0x76a1ad ? 0: s, 'width': 1, 'height': 1, 'fit': 1, 'colorKey': '', 'glow': [0.55, 0.36, 0.96], 'line': [1, 0.85, 0.98], 'secondary': [0.44, 0.29, 0.77], 'pointer': {
        'x': 0, 'y': 0, 'inside': !1
      }, 'hover': {
        'x': 0, 'y': 0, 'presence': 0, 'placed': !1
      }, 'look': {
        'x': 0, 'y': 0, 'vx': 0, 'vy': 0
      }, 'focus': c + _0x46f9f5.current.focusDepth * 3, 'pulse': {
        's': 0, 'age': 9, 'strength': 0, 'ribbon': 0
      }, 'camera': null
    }, _0x20c09b = 0, _0x24e48e = 0, _0x3207e7 = !0, _0x5b748b = !0, _0x5a38cb = (_0x422170, _0xcbbc3f) => {
      if (!_0x548e1f || !_0x422170) return _0xcbbc3f;
      let _0x149f1f = /^[0-9a-f]{3,8}$/i.test(_0x422170) ? '#' + _0x422170: _0x422170;
      _0x548e1f.clearRect(0, 0, 1, 1), _0x548e1f.fillStyle = '#000000', _0x548e1f.fillStyle = _0x149f1f, _0x548e1f.fillRect(0, 0, 1, 1);
      let[_0x5c92c8, _0x20afa2, _0xba0d34] = _0x548e1f.getImageData(0, 0, 1, 1).data;
      return[_0x5c92c8 / 255, _0x5aa455.WEwRL(_0x20afa2, 255), _0xba0d34 / 255];
    }, _0x5d6950 = _0x826ddf => {
      let _0x24b4b7 = _0x826ddf.glowColor + '|' + _0x826ddf.lineColor + '|' + _0x826ddf['secondaryCol' + 'or'] + '|' + _0x826ddf.lightMode;
      _0x24b4b7 !== _0x1a247f.colorKey && (_0x1a247f.colorKey = _0x24b4b7, _0x1a247f.glow = _0x5aa455.fTTqA(_0x5a38cb, _0x826ddf.glowColor, [0.55, 0.36, 0.96]), _0x1a247f.secondary = _0x826ddf['secondaryCol' + 'or'] ? _0x5a38cb(_0x826ddf['secondaryCol' + 'or'], _0x1a247f.glow): _0x1a247f.glow.map(_0x373850 => _0x373850 * 0.8), _0x826ddf.lineColor ? _0x1a247f.line = _0x5a38cb(_0x826ddf.lineColor, _0x1a247f.glow): _0x1a247f.line = _0x826ddf.lightMode ? _0x1a247f.glow: _0x1a247f.glow.map(_0x950b4b => _0x950b4b + (1 - _0x950b4b) * 0.72));
    }, _0x262744 = (_0x2c8934, _0x4d7ef7, _0x50586c, _0x26a1dc) => {
      let _0x4c36f0 = h[_0x50586c], _0x21c83c = _0x4c36f0[3], _0x3b40c9 = _0x2c8934 * u;
      return[_0x3b40c9, _0x5aa455.TbYYP(_0x26a1dc * _0x5aa455.VOOIo(0.52 * Math.sin(_0x3b40c9 * 0.43 + _0x4d7ef7 * 0.31 + _0x21c83c), _0x5aa455.zlRJi(0.26, Math.sin(_0x5aa455.TbYYP(_0x3b40c9 * 0.79 - _0x5aa455.zlRJi(_0x4d7ef7, 0.23) + 1.3, _0x21c83c * 0.7)))), _0x4c36f0[0]) + _0x5aa455.UUHPJ(_0x3b40c9, _0x4c36f0[2]), _0x26a1dc * 0.65 * Math.sin(_0x5aa455.wCqaB(_0x3b40c9 * 0.33 + _0x4d7ef7 * 0.19, 0.7) + _0x21c83c * 1.3) + _0x4c36f0[1]];
    }, _0x5f8bf1 = _0x3cd7a0 => {
      let _0x19e823 = _0x1a247f.width / Math.max(_0x1a247f.height, 1), _0x103fb5 = [0, 0, c], _0x42f494 = se(l, _0x19e823, 0.1, 60), _0x174084 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -_0x103fb5[0], -_0x103fb5[1], -_0x103fb5[2], 1], _0x5a03b9 = le(_0x3cd7a0.perspective * 0.85 + _0x1a247f.look.x * 0.22, _0x3c3c0d.hBQBF(0.12, _0x1a247f.look.y * 0.14), _0x3cd7a0.rotation);
      return {
        'eye': _0x103fb5, 'viewProj': ce(_0x42f494, _0x174084), 'orient': _0x5a03b9
      };
    }, _0x3e9f72 = (_0x1d436e, _0x4ee62a) => {
      let _0x5c504a = _0x1d436e.viewProj, _0x3e5e6c = _0x5aa455.VOOIo(_0x5c504a[0] * _0x4ee62a[0] + _0x5c504a[4] * _0x4ee62a[1] + _0x5c504a[8] * _0x4ee62a[2], _0x5c504a[12]), _0x416da2 = _0x5aa455.RcnxZ(_0x5c504a[1] * _0x4ee62a[0] + _0x5c504a[5] * _0x4ee62a[1], _0x5aa455.UUHPJ(_0x5c504a[9], _0x4ee62a[2])) + _0x5c504a[13], _0xe32ebe = _0x5aa455.wCqaB(_0x5c504a[3] * _0x4ee62a[0] + _0x5c504a[7] * _0x4ee62a[1] + _0x5c504a[11] * _0x4ee62a[2], _0x5c504a[15]);
      return {
        'x': _0x5aa455.UUHPJ(_0x5aa455.bFBSv(_0x3e5e6c, _0xe32ebe) * 0.5 + 0.5, _0x1a247f.width), 'y': (0.5 - _0x416da2 / _0xe32ebe * 0.5) * _0x1a247f.height, 'depth': _0xe32ebe
      };
    }, _0x2604c3 = (_0x4f6b8e, _0x1264f1, _0x51b95c) => {
      let _0x132cb2 = _0x1a247f.camera;
      if (!_0x132cb2) return null;
      let _0x2f6efd = null;
      for (let _0x3c9024 = 0; _0x3c9024 < _0x4f6b8e.layers; _0x3c9024 += 1) for (let _0x293ec9 = 0; _0x293ec9 <= 96; _0x293ec9 += 1) {
        let _0xcd2c59 = _0x293ec9 / 96 - 0.5, _0x3051bc = _0x262744(_0xcd2c59, _0x1a247f.time, _0x3c9024, _0x4f6b8e.waves).map(_0x482cce => _0x482cce * _0x4f6b8e.scale * _0x1a247f.fit), _0x5e5625 = ue(_0x132cb2.orient, _0x3051bc), _0x3c08f5 = _0x3e9f72(_0x132cb2, _0x5e5625), _0x390b67 = Math.hypot(_0x3c08f5.x - _0x1264f1, _0x3c08f5.y - _0x51b95c);
        (!_0x2f6efd || _0x390b67 < _0x2f6efd.gap) && (_0x2f6efd = {
          'gap': _0x390b67, 's': _0xcd2c59, 'ribbon': _0x3c9024, 'depth': _0x3c08f5.depth
        });
      }
      return _0x2f6efd;
    }, _0x1d0674 = () => {
      let _0x475a47 = _0x46f9f5.current, _0x2f6350 = Math.max(1, _0x4eecdd.clientWidth), _0x3a5197 = Math.max(1, _0x4eecdd.clientHeight), _0x3c6e40 = Math.min(_0x475a47.dpr || window['devicePixelR' + 'atio'] || 1, 2), _0x56eeb7 = Math.max(_0x2f6350, _0x3a5197) * _0x3c6e40, _0x49314e = _0x56eeb7 > a ? _0x3c6e40 * a / _0x56eeb7: _0x3c6e40, _0x25dfcd = Math.max(1, Math.round(_0x5aa455.sjGsl(_0x2f6350, _0x49314e))), _0x47387e = Math.max(1, Math.round(_0x5aa455.UUHPJ(_0x3a5197, _0x49314e)));
      (_0x283e8a.width !== _0x25dfcd || _0x283e8a.height !== _0x47387e) && (_0x283e8a.width = _0x25dfcd, _0x283e8a.height = _0x47387e), _0x1a247f.width = _0x2f6350, _0x1a247f.height = _0x3a5197, _0x1a247f.fit = T(_0x5aa455.bFBSv(_0x2f6350, _0x3a5197) / 1.5, 0.6, 1), _0x316e09();
    }, _0x33b7c6 = (_0x4c433b, _0x53bd6d, _0x10644b, _0x3df5f2) => {
      _0x5891a5['bindFramebuf' + 'fer'](_0x5891a5.FRAMEBUFFER, _0x53bd6d.framebuffer), _0x5891a5.viewport(0, 0, _0x53bd6d.width, _0x53bd6d.height), _0x5891a5.useProgram(_0x4c433b.program), _0x5891a5['activeTextur' + 'e'](_0x5891a5.TEXTURE0), _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, _0x10644b.texture), _0x5891a5.uniform1i(_0x4c433b.uniforms.uSource, 0), _0x5891a5.uniform2f(_0x4c433b.uniforms.uTexel, _0x3df5f2[0], _0x3df5f2[1]), _0x5891a5.drawArrays(_0x5891a5.TRIANGLES, 0, 3);
    }, _0x316e09 = () => {
      const _0x4c30c4 = {
        'yAACM': function(_0x51628e, _0x11326e) {
          return _0x51628e + _0x11326e;
        }, 'FsFeX': function(_0xef90e8, _0x2c7b9c) {
          return _0x5aa455.bZPZM(_0xef90e8, _0x2c7b9c);
        }
      };
      let _0x75731b = _0x46f9f5.current;
      _0x5aa455.LwyGK(_0x5d6950, _0x75731b);
      let _0x39f8a1 = _0x5f8bf1(_0x75731b);
      _0x1a247f.camera = _0x39f8a1;
      let _0x5dbfb9 = _0x5aa455.WEwRL(_0x283e8a.height, Math.max(_0x1a247f.height, 1)), _0x12f5a5 = _0x75731b.paused || _0x76a1ad ? 1: T(_0x1a247f.intro / s, 0, 1), _0x56a22d = 1 - _0x5aa455.UUHPJ(1 - _0x12f5a5, 1 - _0x12f5a5) * (1 - _0x12f5a5);
      _0x27814a(_0x16780f, _0x283e8a.width, _0x283e8a.height), _0x5891a5['bindVertexAr' + 'ray'](_0x3333de), _0x5891a5['bindFramebuf' + 'fer'](_0x5891a5.FRAMEBUFFER, _0x16780f.framebuffer), _0x5891a5.viewport(0, 0, _0x283e8a.width, _0x283e8a.height), _0x5891a5.clearColor(0, 0, 0, 0), _0x5891a5.clear(_0x5891a5['COLOR_BUFFER' + '_BIT']), _0x5891a5.enable(_0x5891a5.BLEND), _0x5891a5.blendFunc(_0x5891a5.ONE, _0x5891a5.ONE);
      let _0x1b2c70 = Math.round(260 * _0x75731b.density), _0xfbe34b = _0x5aa455.UUHPJ(22, T(Math.sqrt(56000 / (_0x75731b.threads * _0x1b2c70 * _0x75731b.layers)), 0.45, 1)), _0x122b0b = _0x5aa455.fFMcz(Math.max(0.8 * _0x75731b.thickness, 0.45), 2) / 0.64, _0x117b08 = _0x5aa455.WetRk(_0x75731b.threads / 72 * _0x75731b.density * _0x122b0b, -0.75);
      _0x5891a5.useProgram(_0x292242.program);
      let _0x38022c = _0x292242.uniforms;
      _0x5891a5.uniform1f(_0x38022c.uTime, _0x1a247f.time), _0x5891a5.uniform1f(_0x38022c.uTwist, _0x75731b.twist), _0x5891a5.uniform1f(_0x38022c.uRoll, _0x1a247f.roll), _0x5891a5.uniform1f(_0x38022c.uWaves, _0x75731b.waves), _0x5891a5.uniform1f(_0x38022c.uWidth, _0x5aa455.zlRJi(0.62, _0x75731b.spread)), _0x5891a5['uniformMatri' + 'x3fv'](_0x38022c.uOrient, !1, _0x39f8a1.orient), _0x5891a5.uniform1f(_0x38022c.uScale, _0x75731b.scale * _0x1a247f.fit), _0x5891a5['uniformMatri' + 'x4fv'](_0x38022c.uViewProj, !1, _0x39f8a1.viewProj), _0x5891a5.uniform3f(_0x38022c.uEye, _0x39f8a1.eye[0], _0x39f8a1.eye[1], _0x39f8a1.eye[2]), _0x5891a5.uniform2f(_0x38022c.uViewport, _0x283e8a.width, _0x283e8a.height), _0x5891a5.uniform1f(_0x38022c.uDpr, _0x5dbfb9), _0x5891a5.uniform1f(_0x38022c.uFibers, _0x75731b.threads), _0x5891a5.uniform1f(_0x38022c.uDots, _0x1b2c70), _0x5891a5.uniform1f(_0x38022c.uFlow, _0x1a247f.flow), _0x5891a5.uniform1f(_0x38022c.uSize, 1.6 * _0x75731b.thickness), _0x5891a5.uniform1f(_0x38022c.uFocus, _0x1a247f.focus), _0x5891a5.uniform1f(_0x38022c.uDof, _0x75731b.depthOfField), _0x5891a5.uniform1f(_0x38022c.uMaxCoc, _0xfbe34b), _0x5891a5.uniform1f(_0x38022c.uFocal, c), _0x5891a5.uniform1f(_0x38022c.uIntro, _0x56a22d), _0x5891a5.uniform4f(_0x38022c.uPulse, _0x1a247f.pulse.s, _0x1a247f.pulse.age, _0x1a247f.pulse.strength, _0x1a247f.pulse.ribbon), _0x5891a5.uniform4f(_0x38022c.uHover, _0x5aa455.UUHPJ(_0x1a247f.hover.x, _0x5dbfb9), (_0x1a247f.height - _0x1a247f.hover.y) * _0x5dbfb9, 140 * _0x5dbfb9, _0x1a247f.hover.presence * _0x75731b['mouseStrengt' + 'h']), _0x5891a5.uniform1f(_0x38022c.uPart, +(_0x75731b.hover === 1)), _0x5891a5.uniform1f(_0x38022c.uDotLength, _0x75731b.dotLength), _0x5891a5.uniform1f(_0x38022c.uSparkle, _0x75731b.sparkle), _0x5891a5.uniform1f(_0x38022c.uDepthSpread, 0.12), _0x5891a5.uniform1f(_0x38022c.uVolume, _0x75731b.volume), _0x5891a5.uniform3f(_0x38022c.uGlowColor, _0x1a247f.glow[0], _0x1a247f.glow[1], _0x1a247f.glow[2]), _0x5891a5.uniform3f(_0x38022c.uLineColor, _0x1a247f.line[0], _0x1a247f.line[1], _0x1a247f.line[2]), _0x5891a5.uniform3f(_0x38022c['uSecondaryCo' + 'lor'], _0x1a247f.secondary[0], _0x1a247f.secondary[1], _0x1a247f.secondary[2]), _0x5891a5.uniform1f(_0x38022c.uTips, _0x75731b.tips), _0x5891a5.uniform1f(_0x38022c.uGradient, _0x75731b.gradient), _0x5891a5.uniform1f(_0x38022c.uFold, _0x75731b.foldGlow);
      for (let _0x51d88c = 0; _0x51d88c < _0x75731b.layers; _0x51d88c += 1) {
        let _0x3ce0a8 = h[_0x51d88c];
        _0x5891a5.uniform1f(_0x38022c.uRibbon, _0x51d88c), _0x5891a5.uniform4f(_0x38022c.uPlace, _0x3ce0a8[0], _0x3ce0a8[1], _0x3ce0a8[2], _0x3ce0a8[3]), _0x5891a5.uniform1f(_0x38022c.uGain, ee[_0x51d88c] * _0x117b08), _0x5891a5.uniform1f(_0x38022c.uTint, m[_0x51d88c]), _0x5891a5['drawArraysIn' + 'stanced'](_0x5891a5['TRIANGLE_STR' + 'IP'], 0, 4, _0x75731b.threads * _0x1b2c70);
      }
      let _0x34342d = Math.round(420 * _0x75731b.particles);
      if (_0x5aa455.bXAoQ(_0x34342d, 0)) {
        _0x5891a5.useProgram(_0x20ef66.program);
        let _0x373a3d = _0x20ef66.uniforms;
        _0x5891a5['uniformMatri' + 'x4fv'](_0x373a3d.uViewProj, !1, _0x39f8a1.viewProj), _0x5891a5.uniform2f(_0x373a3d.uViewport, _0x283e8a.width, _0x283e8a.height), _0x5891a5.uniform1f(_0x373a3d.uDpr, _0x5dbfb9), _0x5891a5.uniform1f(_0x373a3d.uTime, _0x1a247f.time), _0x5891a5.uniform1f(_0x373a3d.uSize, 2.2 * _0x75731b.thickness), _0x5891a5.uniform1f(_0x373a3d.uFocus, _0x1a247f.focus), _0x5891a5.uniform1f(_0x373a3d.uDof, _0x75731b.depthOfField), _0x5891a5.uniform1f(_0x373a3d.uMaxCoc, 22), _0x5891a5.uniform1f(_0x373a3d.uFocal, c), _0x5891a5.uniform1f(_0x373a3d.uIntro, _0x56a22d), _0x5891a5.uniform1f(_0x373a3d.uSparkle, _0x75731b.sparkle), _0x5891a5.uniform1f(_0x373a3d.uScale, _0x75731b.scale * _0x1a247f.fit), _0x5891a5.uniform1f(_0x373a3d.uGradient, _0x75731b.gradient), _0x5891a5.uniform1f(_0x373a3d.uGain, 1 / _0x75731b.thickness), _0x5891a5.uniform3f(_0x373a3d.uGlowColor, _0x1a247f.glow[0], _0x1a247f.glow[1], _0x1a247f.glow[2]), _0x5891a5.uniform3f(_0x373a3d.uLineColor, _0x1a247f.line[0], _0x1a247f.line[1], _0x1a247f.line[2]), _0x5891a5.uniform3f(_0x373a3d['uSecondaryCo' + 'lor'], _0x1a247f.secondary[0], _0x1a247f.secondary[1], _0x1a247f.secondary[2]), _0x5891a5['drawArraysIn' + 'stanced'](_0x5891a5['TRIANGLE_STR' + 'IP'], 0, 4, _0x34342d);
      }
      _0x5891a5.disable(_0x5891a5.BLEND);
      let _0x5a6772 = _0x5aa455.bXAoQ(_0x75731b.glow, 0.001) && !_0x75731b.lightMode;
      if (_0x5891a5['bindVertexAr' + 'ray'](_0x3333de), _0x5a6772) {
        _0x17376e.forEach((_0x43bbe5, _0x541202) => {
          _0x27814a(_0x43bbe5, Math.max(1, Math.round(_0x283e8a.width / 2**_0x4c30c4.yAACM(_0x541202, 1))), Math.max(1, Math.round(_0x283e8a.height / _0x4c30c4.FsFeX(2, _0x541202 + 1))));
        }), _0x33b7c6(_0x415df2, _0x17376e[0], _0x16780f, [0.5 / _0x16780f.width, 0.5 / _0x16780f.height]);
        for (let _0xa404c4 = 1; _0xa404c4 < o; _0xa404c4 += 1) _0x33b7c6(_0x2bb7de, _0x17376e[_0xa404c4], _0x17376e[_0xa404c4 - 1], [1 / _0x17376e[_0xa404c4 - 1].width, 1 / _0x17376e[_0xa404c4 - 1].height]);
        _0x5891a5.enable(_0x5891a5.BLEND), _0x5891a5.blendFunc(_0x5891a5.ONE, _0x5891a5.ONE);
        for (let _0x41ab1f = 4; _0x41ab1f > 0; --_0x41ab1f) _0x33b7c6(_0x56087c, _0x17376e[_0x5aa455.aKfbR(_0x41ab1f, 1)], _0x17376e[_0x41ab1f], [0.5 / _0x17376e[_0x41ab1f].width, _0x5aa455.WEwRL(0.5, _0x17376e[_0x41ab1f].height)]);
        _0x5891a5.disable(_0x5891a5.BLEND);
      }
      _0x5891a5['bindFramebuf' + 'fer'](_0x5891a5.FRAMEBUFFER, null), _0x5891a5.viewport(0, 0, _0x283e8a.width, _0x283e8a.height), _0x5891a5.clearColor(0, 0, 0, 0), _0x5891a5.clear(_0x5891a5['COLOR_BUFFER' + '_BIT']), _0x5891a5.useProgram(_0xba5cd5.program);
      let _0x2fbe5a = _0xba5cd5.uniforms;
      _0x5891a5['activeTextur' + 'e'](_0x5891a5.TEXTURE0), _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, _0x16780f.texture), _0x5891a5['activeTextur' + 'e'](_0x5891a5.TEXTURE1), _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, _0x5a6772 ? _0x17376e[0].texture: _0x16780f.texture), _0x5891a5.uniform1i(_0x2fbe5a.uScene, 0), _0x5891a5.uniform1i(_0x2fbe5a.uBloom, 1), _0x5891a5.uniform1f(_0x2fbe5a.uGlow, _0x5a6772 ? _0x75731b.glow: 0), _0x5891a5.uniform1f(_0x2fbe5a.uBrightness, _0x75731b.brightness), _0x5891a5.uniform1f(_0x2fbe5a.uLightMode, +!!_0x75731b.lightMode), _0x5891a5.uniform1f(_0x2fbe5a.uGrain, _0x75731b.grain), _0x5891a5.uniform1f(_0x2fbe5a.uVignette, _0x75731b.vignette), _0x5891a5.uniform1f(_0x2fbe5a.uFrame, _0x1a247f.frame % 977), _0x5891a5.uniform2f(_0x2fbe5a.uView, _0x283e8a.width, _0x283e8a.height), _0x5891a5.uniform1f(_0x2fbe5a.uDpr, _0x5dbfb9), _0x5891a5.drawArrays(_0x5891a5.TRIANGLES, 0, 3), _0x5891a5['activeTextur' + 'e'](_0x5891a5.TEXTURE1), _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, null), _0x5891a5['activeTextur' + 'e'](_0x5891a5.TEXTURE0), _0x5891a5.bindTexture(_0x5891a5.TEXTURE_2D, null), _0x5891a5['bindVertexAr' + 'ray'](null);
    }, _0x370d18 = _0xb2ac44 => {
      if (_0x20c09b = 0, !_0x5b748b || !_0x3207e7 || document.hidden) return;
      let _0x74ae3f = _0x46f9f5.current, _0xe98c01 = _0x24e48e ? _0x3c3c0d.hBQBF(_0xb2ac44, _0x24e48e) / 1000: 1 / 60, _0x3b9340 = Math.min(0.05, _0xe98c01);
      _0x24e48e = _0xb2ac44;
      let _0x3136de = !_0x74ae3f.paused && !_0x76a1ad;
      _0x3136de ? (_0x1a247f.frame += 1, _0x1a247f.time += _0x3b9340 * _0x74ae3f.speed, _0x1a247f.roll += _0x3b9340 * _0x74ae3f.speed * _0x74ae3f.rollSpeed, _0x1a247f.flow += _0x3b9340 * _0x74ae3f.flow * 12, _0x1a247f.intro += Math.min(_0xe98c01, 1)): _0x3c3c0d.bZylZ(_0x1a247f.intro, s) && (_0x1a247f.intro = s), _0x1a247f.pulse.age += _0x3b9340, _0x1a247f.pulse.strength = Math.max(0, 1 - _0x1a247f.pulse.age / 1.8)**2;
      let {
        pointer: _0x33be63, hover: _0x5bbc29, look: _0xe1c639
      }
      = _0x1a247f, _0x209f30 = _0x74ae3f['mouseInterac' + 'tion'] && _0x33be63.inside && !_0x76a1ad;
      _0x209f30 && !_0x5bbc29.placed && (_0x5bbc29.x = _0x33be63.x, _0x5bbc29.y = _0x33be63.y, _0x5bbc29.placed = !0), _0x5bbc29.x += _0x3c3c0d.DlnVc(_0x33be63.x - _0x5bbc29.x, 1 - Math.exp(-_0x3b9340 / 0.08)), _0x5bbc29.y += _0x3c3c0d.hBQBF(_0x33be63.y, _0x5bbc29.y) * (1 - Math.exp(_0x3c3c0d.eNiKr(-_0x3b9340, 0.08)));
      let _0x103300 = +!!_0x209f30;
      _0x5bbc29.presence += (_0x103300 - _0x5bbc29.presence) * (1 - Math.exp(_0x3c3c0d.WbUJu(-_0x3b9340, _0x3c3c0d.uNrFu(_0x103300, _0x5bbc29.presence) ? 0.3: 0.6))), !_0x209f30 && _0x5bbc29.presence < 0.001 && (_0x5bbc29.placed = !1);
      let _0x16bb24 = _0x209f30 ? (_0x3c3c0d.eNiKr(_0x33be63.x, _0x1a247f.width) - 0.5) * 0.5: 0, _0x1637c1 = _0x209f30 ? (0.5 - _0x3c3c0d.XjbrC(_0x33be63.y, _0x1a247f.height)) * 0.5: 0;
      _0xe1c639.vx += (30 * (_0x16bb24 - _0xe1c639.x) - 11 * _0xe1c639.vx) * _0x3b9340, _0xe1c639.vy += _0x3c3c0d.hBQBF(30 * _0x3c3c0d.hBQBF(_0x1637c1, _0xe1c639.y), 11 * _0xe1c639.vy) * _0x3b9340, _0xe1c639.x += _0xe1c639.vx * _0x3b9340, _0xe1c639.y += _0xe1c639.vy * _0x3b9340;
      let _0x1f5d89 = c + _0x74ae3f.focusDepth * 3, _0x151cd1 = _0x1f5d89;
      if (_0x209f30 && _0x74ae3f.hover === 0) {
        let _0x2bc4df = _0x2604c3(_0x74ae3f, _0x5bbc29.x, _0x5bbc29.y);
        _0x2bc4df && (_0x151cd1 = _0x3c3c0d.DxhdV(_0x1f5d89, _0x3c3c0d.DlnVc(_0x3c3c0d.hBQBF(_0x2bc4df.depth, _0x1f5d89) * _0x5bbc29.presence, Math.min(1, _0x74ae3f['mouseStrengt' + 'h']))));
      }
      _0x1a247f.focus += (_0x151cd1 - _0x1a247f.focus) * (1 - Math.exp(-_0x3b9340 / 0.35)), _0x3c3c0d.LTZjC(_0x316e09);
      let _0x369369 = Math.abs(_0x103300 - _0x5bbc29.presence) > 0.002 || _0x3c3c0d.KvaWf(Math.abs(_0x16bb24 - _0xe1c639.x), 0.0002) || Math.abs(_0x1637c1 - _0xe1c639.y) > 0.0002 || Math.abs(_0x151cd1 - _0x1a247f.focus) > 0.001 || _0x1a247f.pulse.strength > 0.001;
      _0x3136de || _0x369369 ? _0x20c09b = _0x3c3c0d.ZdOwQ(requestAnimationFrame, _0x370d18): _0x24e48e = 0;
    }, _0x4bbe79 = () => {
      _0x3c3c0d.nBYfx(!_0x20c09b, _0x5b748b) && _0x3207e7 && !document.hidden && (_0x20c09b = _0x3c3c0d.NJdQK(requestAnimationFrame, _0x370d18));
    }, _0x13d2b3 = _0x211e1a => {
      let _0x189518 = _0x4eecdd['getBoundingC' + 'lientRect'](), _0x3d4b13 = _0x211e1a.clientX - _0x189518.left, _0x7aca53 = _0x211e1a.clientY - _0x189518.top;
      _0x1a247f.pointer.x = _0x3d4b13, _0x1a247f.pointer.y = _0x7aca53, _0x1a247f.pointer.inside = _0x3d4b13 >= 0 && _0x5aa455.Ymyil(_0x7aca53, 0) && _0x3d4b13 <= _0x189518.width && _0x7aca53 <= _0x189518.height, _0x4bbe79();
    }, _0x52a3a9 = _0x221301 => {
      let _0x14c780 = _0x46f9f5.current;
      if (!_0x14c780['mouseInterac' + 'tion'] || !_0x14c780.pulseOnClick || _0x221301.button !== 0 || _0x76a1ad || _0x5aa455.yRCkN(_0x221301.target, Element) && _0x221301.target.closest('a, button, i' + 'nput, textar' + 'ea, select, ' + 'label, [role' + '="button"]')) return;
      let _0x117661 = _0x4eecdd['getBoundingC' + 'lientRect'](), _0x3148ec = _0x221301.clientX - _0x117661.left, _0x18dff2 = _0x221301.clientY - _0x117661.top;
      if (_0x5aa455.pfKWD(_0x3148ec, 0) || _0x18dff2 < 0 || _0x3148ec > _0x117661.width || _0x18dff2 > _0x117661.height) return;
      let _0x594c59 = _0x2604c3(_0x14c780, _0x3148ec, _0x18dff2);
      _0x594c59 && (_0x1a247f.pulse = {
        's': _0x594c59.s, 'age': 0, 'strength': 1, 'ribbon': _0x594c59.ribbon
      }), _0x4bbe79();
    }, _0x24bd80 = () => {
      _0x1a247f.pointer.inside = !1, _0x4bbe79();
    }, _0x424570 = () => {
      _0x24e48e = 0, _0x4bbe79();
    }, _0x4fa4e8 = new ResizeObserver(_0x1d0674);
    _0x4fa4e8.observe(_0x4eecdd);
    let _0x55396e = new IntersectionObserver(_0x96771 => {
      _0x3207e7 = _0x96771.some(_0x25d981 => _0x25d981['isIntersecti' + 'ng']), _0x3207e7 && (_0x24e48e = 0, _0x4bbe79());
    });
    return _0x55396e.observe(_0x4eecdd), window['addEventList' + 'ener']('pointermove', _0x13d2b3, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x52a3a9), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x24bd80), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x424570), _0x1d0674(), _0x4bbe79(), _0x5d33b0.current = () => {
      _0x20c09b || _0x316e09(), _0x5aa455.iYxsk(_0x4bbe79);
    }, () => {
      _0x5b748b = !1, cancelAnimationFrame(_0x20c09b), _0x5d33b0.current = null, _0x4fa4e8.disconnect(), _0x55396e.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x13d2b3), window['removeEventL' + 'istener']('pointerdown', _0x52a3a9), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x24bd80), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x424570), _0x5891a5['deleteVertex' + 'Array'](_0x3333de), [_0x16780f, ..._0x17376e].forEach(_0x199af1 => {
        _0x199af1.texture && _0x5891a5['deleteTextur' + 'e'](_0x199af1.texture), _0x5891a5['deleteFrameb' + 'uffer'](_0x199af1.framebuffer);
      }), [_0x292242, _0x20ef66, _0x415df2, _0x2bb7de, _0x56087c, _0xba5cd5].forEach(_0x208441 => _0x5891a5['deleteProgra' + 'm'](_0x208441.program));
    };
  }, []), (0, r.useEffect)(() => {
    _0x5d33b0.current?.();
  });
  let {
    className: _0x585350 = '', ..._0x43c22c
  }
  = _0x7912ab;
  return (0, i.jsx)('div', {
    'ref': _0xd99791, 'className': 'ghost-fibers' + '-container' + (_0x585350 ? ' ' + _0x585350: ''), ..._0x43c22c, 'children': (0, i.jsx)(_0x4d166a, {
      'canvasRef': _0x47840d, 'className': 'ghost-fibers' + '-canvas'
    })
  });
};
export {
  O as default
};

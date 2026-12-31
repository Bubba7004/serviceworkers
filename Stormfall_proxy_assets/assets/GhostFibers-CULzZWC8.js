import {
  i as _0x15d49f, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x34850f
}
from './shell-1OUqMGnN.js';
var r = _0x15d49f(), i = t(), a = 2400, o = 5, s = 2.6, c = 7.5, l = 0.56, u = 24, d = {
  'focus': 0, 'part': 1, 'none': 2
}, f = {
  'dots': 0, 'dashes': 0.45, 'lines': 1
}, p = {
  'depth': 0, 'along': 1, 'across': 2
}, m = [0, 0.75, 0.35], h = [[0, 0, 0, 0], [1.9, -4.6, -0.08, 2.4], [-1.05, 2, 0.12, 4.1]], ee = [1, 0.5, 0.55], g = Math.PI / 180, _ = 1 / (2 * Math.tan(l / 2)), v = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\n', te = v + '\n' + ('\nuniform flo' + 'at uTime;\nun' + 'iform float ' + 'uTwist;\nunif' + 'orm float uR' + 'oll;\nuniform' + ' float uWave' + 's;\nuniform f' + 'loat uWidth;' + '\nuniform flo' + 'at uRibbon;\n' + 'uniform mat3' + ' uOrient;\nun' + 'iform float ' + 'uScale;\nunif' + 'orm vec4 uPl' + 'ace;\nuniform' + ' float uVolu' + 'me;\n\nfloat h' + 'ash11(float ' + 'n) {\n  retur' + 'n fract(sin(' + 'n * 91.3458)' + ' * 47453.545' + '3);\n}\n\nvec3 ' + 'centerLocal(' + 'float s) {\n ' + ' float t = u' + 'Time;\n  floa' + 't ph = uPlac' + 'e.w;\n  float' + ' x = s * ' + u.toFixed(1) + (';\n  float y ' + '= uWaves * (' + '0.52 * sin(x' + ' * 0.43 + t ' + '* 0.31 + ph)' + ' + 0.26 * si' + 'n(x * 0.79 -' + ' t * 0.23 + ' + '1.3 + ph * 0' + '.7)) + uPlac' + 'e.x + x * uP' + 'lace.z;\n  fl' + 'oat z = uWav' + 'es * 0.65 * ' + 'sin(x * 0.33' + ' + t * 0.19 ' + '+ 0.7 + ph *' + ' 1.3) + uPla' + 'ce.y;\n  retu' + 'rn vec3(x, y' + ', z);\n}\n\nflo' + 'at twistAt(f' + 'loat s, floa' + 't layer) {\n ' + ' float x = s' + ' * ') + u.toFixed(1) + (';\n  return u' + 'Twist * 0.48' + '3 * x + uRol' + 'l + uPlace.w' + ' * 0.6 + lay' + 'er * uVolume' + ' * 0.42 + 0.' + '5 * sin(x * ' + '0.26 + uTime' + ' * 0.27 + uP' + 'lace.w);\n}\n\n' + 'vec3 ribbonP' + 'oint(float s' + ', float v, f' + 'loat n, floa' + 't layer, out' + ' vec3 normal' + ') {\n  vec3 c' + '0 = centerLo' + 'cal(s);\n  ve' + 'c3 c1 = cent' + 'erLocal(s + ' + '0.004);\n  ve' + 'c3 tangent =' + ' normalize(c' + '1 - c0);\n  v' + 'ec3 up = vec' + '3(0.0, 1.0, ' + '0.0);\n  vec3' + ' n0 = normal' + 'ize(up - tan' + 'gent * dot(u' + 'p, tangent))' + ';\n  vec3 b0 ' + '= cross(tang' + 'ent, n0);\n  ' + 'float th = t' + 'wistAt(s, la' + 'yer);\n  vec3' + ' across = co' + 's(th) * n0 +' + ' sin(th) * b' + '0;\n  vec3 sh' + 'eet = -sin(t' + 'h) * n0 + co' + 's(th) * b0;\n' + '  float half' + 'Width = uWid' + 'th * (0.78 +' + ' 0.22 * cos(' + 's * 3.14159)' + ');\n  vec3 lo' + 'cal = c0 + a' + 'cross * v * ' + 'halfWidth + ' + 'sheet * (n +' + ' layer * uVo' + 'lume * 0.16)' + ' * halfWidth' + ';\n  normal =' + ' uOrient * s' + 'heet;\n  retu' + 'rn uOrient *' + ' (local * uS' + 'cale);\n}\n')) + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '3 uEye;\nunif' + 'orm vec2 uVi' + 'ewport;\nunif' + 'orm float uD' + 'pr;\nuniform ' + 'float uFiber' + 's;\nuniform f' + 'loat uDots;\n' + 'uniform floa' + 't uFlow;\nuni' + 'form float u' + 'Size;\nunifor' + 'm float uFoc' + 'us;\nuniform ' + 'float uDof;\n' + 'uniform floa' + 't uMaxCoc;\nu' + 'niform float' + ' uFocal;\nuni' + 'form float u' + 'Intro;\nunifo' + 'rm vec4 uPul' + 'se;\nuniform ' + 'vec4 uHover;' + '\nuniform flo' + 'at uPart;\nun' + 'iform float ' + 'uDotLength;\n' + 'uniform floa' + 't uSparkle;\n' + 'uniform floa' + 't uDepthSpre' + 'ad;\nuniform ' + 'float uGain;' + '\nuniform flo' + 'at uTips;\nun' + 'iform float ' + 'uTint;\nunifo' + 'rm float uGr' + 'adient;\nunif' + 'orm float uF' + 'old;\n\nout ve' + 'c2 vLocal;\no' + 'ut float vRa' + 'dius;\nout fl' + 'oat vSegment' + ';\nout vec3 v' + 'Light;\nout f' + 'loat vTint;\n' + '\nvec3 projec' + 't(vec3 world' + ', out float ' + 'depth) {\n  v' + 'ec4 clip = u' + 'ViewProj * v' + 'ec4(world, 1' + '.0);\n  depth' + ' = clip.w;\n ' + ' vec2 ndc = ' + 'clip.xy / cl' + 'ip.w;\n  retu' + 'rn vec3((ndc' + ' * 0.5 + 0.5' + ') * uViewpor' + 't, clip.w);\n' + '}\n\nvec2 part' + '(vec2 px) {\n' + '  if (uPart ' + '<= 0.0 || uH' + 'over.w <= 0.' + '0) return px' + ';\n  vec2 awa' + 'y = px - uHo' + 'ver.xy;\n  fl' + 'oat dist = l' + 'ength(away);' + '\n  float rad' + 'ius = uHover' + '.z;\n  float ' + 'push = uPart' + ' * u' + ('Hover.w * ra' + 'dius * 0.55 ' + '* exp(-dist ' + '* dist / (ra' + 'dius * radiu' + 's));\n  retur' + 'n px + away ' + '/ max(dist, ' + '1e-3) * push' + ' * smoothste' + 'p(0.0, radiu' + 's * 0.25, di' + 'st);\n}\n\nvoid' + ' main() {\n  ' + 'int perFiber' + ' = int(uDots' + ');\n  int fib' + 'er = gl_Inst' + 'anceID / per' + 'Fiber;\n  int' + ' bead = gl_I' + 'nstanceID - ' + 'fiber * perF' + 'iber;\n  floa' + 't fi = float' + '(fiber);\n  f' + 'loat fk = fl' + 'oat(bead);\n\n' + '  float seed' + ' = hash11(fi' + ' * 1.731 + u' + 'Ribbon * 17.' + '0);\n  float ' + 's = fract((f' + 'k + uFlow + ' + 'seed * uDots' + ') / uDots) -' + ' 0.5;\n  floa' + 't sNext = s ' + '+ 1.0 / uDot' + 's;\n  float l' + 'ayer = mod(f' + 'i, 3.0) - 1.' + '0;\n  float s' + 'lot = floor(' + 'fi / 3.0);\n ' + ' float perLa' + 'yer = max(fl' + 'oor(uFibers ' + '/ 3.0), 1.0)' + ';\n  float v ' + '= ((slot + 0' + '.5) / perLay' + 'er) * 2.0 - ' + '1.0 + (hash1' + '1(fi * 3.113' + ' + 4.0) - 0.' + '5) * (1.6 / ' + 'perLayer) + ' + 'layer * 0.12' + ' / perLayer;' + '\n  float dep' + 'thOffset = (' + 'hash11(fi * ' + '7.919 + 2.0)' + ' - 0.5) * uD' + 'epthSpread *' + ' (0.35 + 6.0' + ' * s * s);\n\n' + '  vec3 norma' + 'l;\n  vec3 wo' + 'rld = ribbon' + 'Point(s, v, ' + 'depthOffset,' + ' layer, norm' + 'al);\n  vec3 ' + 'nextNormal;\n' + '  vec3 nextW' + 'orld = ribbo' + 'nPoint(sNext' + ', v, depthOf' + 'fset, layer,' + ' nextNormal)' + ';\n\n ') + (' float depth' + ';\n  vec3 p0 ' + '= project(wo' + 'rld, depth);' + '\n  float nex' + 'tDepth;\n  ve' + 'c3 p1 = proj' + 'ect(nextWorl' + 'd, nextDepth' + ');\n  vec2 px' + ' = part(p0.x' + 'y);\n  vec2 p' + 'xNext = part' + '(p1.xy);\n\n  ' + 'float baseRa' + 'dius = max(0' + '.5 * uSize *' + ' uDpr * uFoc' + 'al / max(dep' + 'th, 0.1), 0.' + '45);\n  float' + ' coc = min(u' + 'Dof * abs(1.' + '0 - uFocus /' + ' max(depth, ' + '0.1)) * uVie' + 'wport.y * 0.' + '035, uMaxCoc' + ' * uDpr);\n  ' + 'float radius' + ' = baseRadiu' + 's + coc;\n  f' + 'loat spill =' + ' max(10.0 * ' + 'uDpr, baseRa' + 'dius);\n  flo' + 'at energy = ' + 'pow(baseRadi' + 'us / min(rad' + 'ius, spill),' + ' 1.25) * pow' + '(min(1.0, sp' + 'ill / radius' + '), 2.0);\n\n  ' + 'vec3 toEye =' + ' normalize(u' + 'Eye - world)' + ';\n  float fa' + 'cing = abs(d' + 'ot(normalize' + '(normal), to' + 'Eye));\n  flo' + 'at focalPx =' + ' uViewport.y' + ' * ')) + _.toFixed(5) + (' / max(depth' + ', 0.1);\n  fl' + 'oat widthPx ' + '= 2.0 * uWid' + 'th * uScale ' + '* focalPx;\n ' + ' float stack' + ' = (widthPx ' + '* facing + 2' + '.0 * baseRad' + 'ius) / (widt' + 'hPx + 2.0 * ' + 'baseRadius);' + '\n  float spa' + 'cingFace = l' + 'ength(nextWo' + 'rld - world)' + ' * focalPx;\n' + '  float trai' + 'l = (length(' + 'p1.xy - p0.x' + 'y) + 2.0 * b' + 'aseRadius) /' + ' (spacingFac' + 'e + 2.0 * ba' + 'seRadius);\n ' + ' float crowd' + ' = sqrt(clam' + 'p(stack * tr' + 'ail, 0.002, ' + '1.0));\n  flo' + 'at fold = po' + 'w(1.0 - faci' + 'ng, 6.0) * u' + 'Fold;\n  floa' + 't endFade = ' + 'smoothstep(0' + '.5, 0.4, abs' + '(s)) * smoot' + 'hstep(1.6, 4' + '.2, depth);\n' + '  float tipE' + 'nd = mix(0.6' + ', 0.06 + 0.2' + '6 * hash11(f' + 'i * 9.137 + ' + 'uPlace.w * 3' + '.0), uTips);' + '\n  float tip' + ' = exp(-pow(' + '(s - tipEnd)' + ' / 0.0065, 2' + '.0)) * uTips' + ';\n  endFade ' + '*= smoothste' + 'p(tipEnd + 0' + '.003, tipEnd' + ' - 0.001, s)' + ';\n  float ap' + 'pear = smoot' + 'hstep(0.0, 0' + '.12, uIntro ' + '* 1.3 - (s +' + ' 0.5) - seed' + ' * 0.12);\n  ' + 'float twinkl' + 'ePhase = has' + 'h11(fi * 13.' + '7 + fk * 0.9' + '17 + uRibbon' + ' * 3.0);\n  f' + 'loat twinkle' + ' = pow(max(s' + 'in(uTime * (' + '1.2 + 2.6 * ' + 'twinklePhase' + ') * 3.0 + tw' + 'inklePhase *' + ' 61.0), 0.0)' + ', 36.0) * uS' + 'parkle * (1.' + '0 - 0.85 * u' + 'DotLength);\n' + '  fl' + ('oat pulseGap' + ' = abs(s - u' + 'Pulse.x) - u' + 'Pulse.y * 0.' + '42;\n  float ' + 'pulse = uPul' + 'se.z * exp(-' + 'pulseGap * p' + 'ulseGap / 0.' + '0018) * (abs' + '(uPulse.w - ' + 'uRibbon) < 0' + '.5 ? 1.0 : 0' + '.35);\n  floa' + 't strength =' + ' mix(0.45, 1' + '.0, hash11(f' + 'i * 5.37 + 1' + '.0)) * mix(1' + '.0, 0.72, ab' + 's(layer) * u' + 'Volume);\n  f' + 'loat intensi' + 'ty = energy ' + '* crowd * st' + 'rength * end' + 'Fade * appea' + 'r * 0.8 * uG' + 'ain * (1.0 +' + ' fold * 7.0 ' + '+ twinkle * ' + '5.0 + pulse ' + '* 4.0 + tip ' + '* 7.0);\n  fl' + 'oat highligh' + 't = clamp(fo' + 'ld * 0.55 + ' + 'twinkle + pu' + 'lse + tip, 0' + '.0, 1.0);\n\n ' + ' vec2 segmen' + 't = (pxNext ' + '- px) * uDot' + 'Length;\n  fl' + 'oat segmentL' + 'ength = leng' + 'th(segment);' + '\n  intensity' + ' *= mix(1.0,' + ' (2.0 * radi' + 'us) / (segme' + 'ntLength + 2' + '.0 * radius)' + ' * 1.6, uDot' + 'Length);\n  v' + 'ec2 axis = s' + 'egmentLength' + ' > 1e-3 ? se' + 'gment / segm' + 'entLength : ' + 'vec2(1.0, 0.' + '0);\n  vec2 p' + 'erp = vec2(-' + 'axis.y, axis' + '.x);\n  vec2 ' + 'corner = vec' + '2(gl_VertexI' + 'D == 1 || gl' + '_VertexID ==' + ' 3 ? 1.0 : 0' + '.0, gl_Verte' + 'xID >= 2 ? 1' + '.0 : 0.0);\n ' + ' float along' + ' = mix(-radi' + 'us, segmentL' + 'ength + radi' + 'us, corner.x' + ');\n  float a' + 'cross = mix(' + '-radius, rad' + 'ius, corner.' + 'y);\n  vec2 p' + 'osit') + ('ion = px + a' + 'xis * along ' + '+ perp * acr' + 'oss;\n\n  vLoc' + 'al = vec2(al' + 'ong, across)' + ';\n  vRadius ' + '= radius;\n  ' + 'vSegment = s' + 'egmentLength' + ';\n  vLight =' + ' vec3(intens' + 'ity, highlig' + 'ht, coc / ma' + 'x(radius, 1e' + '-3));\n  floa' + 't depthTint ' + '= clamp(uTin' + 't + smoothst' + 'ep(uFocus, u' + 'Focus + 5.0,' + ' depth) * 0.' + '5, 0.0, 1.0)' + ';\n  vTint = ' + 'uGradient < ' + '0.5 ? depthT' + 'int : uGradi' + 'ent < 1.5 ? ' + 'smoothstep(-' + '0.42, 0.42, ' + 's) : clamp(v' + ' * 0.5 + 0.5' + ', 0.0, 1.0);' + '\n  if (inten' + 'sity < 0.000' + '5) position ' + '= vec2(-1e4)' + ';\n  gl_Posit' + 'ion = vec4(p' + 'osition / uV' + 'iewport * 2.' + '0 - 1.0, 0.0' + ', 1.0);\n}')), ne = v + ('\nuniform mat' + '4 uViewProj;' + '\nuniform vec' + '2 uViewport;' + '\nuniform flo' + 'at uDpr;\nuni' + 'form float u' + 'Time;\nunifor' + 'm float uSiz' + 'e;\nuniform f' + 'loat uFocus;' + '\nuniform flo' + 'at uDof;\nuni' + 'form float u' + 'MaxCoc;\nunif' + 'orm float uF' + 'ocal;\nunifor' + 'm float uInt' + 'ro;\nuniform ' + 'float uSpark' + 'le;\nuniform ' + 'float uScale' + ';\nuniform fl' + 'oat uGradien' + 't;\nuniform f' + 'loat uGain;\n' + '\nout vec2 vL' + 'ocal;\nout fl' + 'oat vRadius;' + '\nout float v' + 'Segment;\nout' + ' vec3 vLight' + ';\nout float ' + 'vTint;\n\nfloa' + 't hash11(flo' + 'at n) {\n  re' + 'turn fract(s' + 'in(n * 91.34' + '58) * 47453.' + '5453);\n}\n\nvo' + 'id main() {\n' + '  float id =' + ' float(gl_In' + 'stanceID);\n ' + ' vec3 seed =' + ' vec3(hash11' + '(id * 1.37 +' + ' 0.3), hash1' + '1(id * 2.91 ' + '+ 1.7), hash' + '11(id * 4.17' + ' + 2.9));\n  ' + 'vec3 box = v' + 'ec3(9.0, 5.4' + ', 6.0);\n  ve' + 'c3 p = (seed' + ' - 0.5) * bo' + 'x;\n  p.z -= ' + '0.6;\n  p += ' + '0.18 * vec3(' + 'sin(uTime * ' + '0.21 + seed.' + 'x * 40.0), s' + 'in(uTime * 0' + '.17 + seed.y' + ' * 40.0), si' + 'n(uTime * 0.' + '13 + seed.z ' + '* 40.0));\n  ' + 'p *= mix(1.0' + ', uScale, 0.' + '5);\n  vec4 c' + 'lip = uViewP' + 'roj * vec4(p' + ', 1.0);\n  fl' + 'oat depth = ' + 'clip.w;\n  ve' + 'c2 px = (cli' + 'p.xy / clip.' + 'w * 0.5 + 0.' + '5) * uViewpo' + 'rt;\n  float ' + 'size = uSize' + ' * m' + ('ix(0.5, 1.4,' + ' hash11(id *' + ' 7.7));\n  fl' + 'oat baseRadi' + 'us = max(0.5' + ' * size * uD' + 'pr * uFocal ' + '/ max(depth,' + ' 0.1), 0.45)' + ';\n  float co' + 'c = min(uDof' + ' * abs(1.0 -' + ' uFocus / ma' + 'x(depth, 0.1' + ')) * uViewpo' + 'rt.y * 0.035' + ', uMaxCoc * ' + 'uDpr * 1.6);' + '\n  float rad' + 'ius = baseRa' + 'dius + coc;\n' + '  float spil' + 'l = max(10.0' + ' * uDpr, bas' + 'eRadius);\n  ' + 'float energy' + ' = pow(baseR' + 'adius / min(' + 'radius, spil' + 'l), 0.9) * p' + 'ow(min(1.0, ' + 'spill / radi' + 'us), 2.0);\n ' + ' float twink' + 'le = pow(max' + '(sin(uTime *' + ' (0.8 + 1.6 ' + '* seed.y) * ' + '2.0 + seed.z' + ' * 50.0), 0.' + '0), 8.0);\n  ' + 'float intens' + 'ity = energy' + ' * (0.35 + 0' + '.65 * twinkl' + 'e) * mix(0.4' + ', 1.0, seed.' + 'x) * smooths' + 'tep(0.3, 1.0' + ', uIntro) * ' + '(depth > 0.2' + ' ? 1.0 : 0.0' + ');\n  vec2 co' + 'rner = vec2(' + 'gl_VertexID ' + '== 1 || gl_V' + 'ertexID == 3' + ' ? 1.0 : 0.0' + ', gl_VertexI' + 'D >= 2 ? 1.0' + ' : 0.0) * 2.' + '0 - 1.0;\n  v' + 'ec2 position' + ' = px + corn' + 'er * radius;' + '\n  vLocal = ' + 'corner * rad' + 'ius;\n  vRadi' + 'us = radius;' + '\n  vSegment ' + '= 0.0;\n  vLi' + 'ght = vec3(i' + 'ntensity * 0' + '.8 * uGain, ' + '0.3 + 0.6 * ' + 'twinkle * uS' + 'parkle, coc ' + '/ max(radius' + ', 1e-3));\n  ' + 'vTint = uGra' + 'dient < 0.5 ' + '? 0.45 + 0.5' + '5 * seed.y :' + ' see') + ('d.y;\n  gl_Po' + 'sition = vec' + '4(position /' + ' uViewport *' + ' 2.0 - 1.0, ' + '0.0, 1.0);\n}')), y = v + ('\nuniform vec' + '3 uGlowColor' + ';\nuniform ve' + 'c3 uLineColo' + 'r;\nuniform v' + 'ec3 uSeconda' + 'ryColor;\nin ' + 'vec2 vLocal;' + '\nin float vR' + 'adius;\nin fl' + 'oat vSegment' + ';\nin vec3 vL' + 'ight;\nin flo' + 'at vTint;\nou' + 't vec4 outCo' + 'lor;\nvoid ma' + 'in() {\n  flo' + 'at along = c' + 'lamp(vLocal.' + 'x, 0.0, vSeg' + 'ment);\n  flo' + 'at d = lengt' + 'h(vec2(vLoca' + 'l.x - along,' + ' vLocal.y));' + '\n  float rho' + ' = d / max(v' + 'Radius, 1e-3' + ');\n  if (rho' + ' > 1.0) disc' + 'ard;\n  float' + ' soft = clam' + 'p(2.6 / max(' + 'vRadius, 1e-' + '3), 0.14, 1.' + '0);\n  float ' + 'disk = 1.0 -' + ' smoothstep(' + '1.0 - soft, ' + '1.0, rho);\n ' + ' float bokeh' + ' = disk * (0' + '.94 + 0.08 *' + ' smoothstep(' + '0.55, 0.95, ' + 'rho));\n  flo' + 'at core = ex' + 'p(-rho * rho' + ' * 3.2);\n  f' + 'loat shape =' + ' mix(core, b' + 'okeh, smooth' + 'step(0.25, 0' + '.7, vLight.z' + '));\n  vec3 c' + 'olor = mix(m' + 'ix(uGlowColo' + 'r, uSecondar' + 'yColor, vTin' + 't), uLineCol' + 'or, vLight.y' + ');\n  outColo' + 'r = vec4(col' + 'or * shape *' + ' vLight.x, s' + 'hape * vLigh' + 't.x);\n}'), b = v + ('\nout vec2 vU' + 'v;\nvoid main' + '() {\n  vec2 ' + 'p = vec2(gl_' + 'VertexID == ' + '1 ? 3.0 : -1' + '.0, gl_Verte' + 'xID == 2 ? 3' + '.0 : -1.0);\n' + '  vUv = p * ' + '0.5 + 0.5;\n ' + ' gl_Position' + ' = vec4(p, 0' + '.0, 1.0);\n}'), x = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvec' + '3 pick(vec2 ' + 'uv) {\n  vec3' + ' c = texture' + '(uSource, uv' + ').rgb;\n  flo' + 'at peak = ma' + 'x(max(c.r, c' + '.g), c.b);\n ' + ' return c * ' + 'smoothstep(0' + '.35, 1.2, pe' + 'ak);\n}\nvoid ' + 'main() {\n  v' + 'ec2 o = uTex' + 'el;\n  vec3 c' + ' = pick(vUv ' + '+ vec2(-o.x,' + ' -o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, -o.y)' + ') + pick(vUv' + ' + vec2(-o.x' + ', o.y)) + pi' + 'ck(vUv + vec' + '2(o.x, o.y))' + ';\n  outColor' + ' = vec4(c * ' + '0.25, 1.0);\n' + '}'), S = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v).rgb * 4.0' + ';\n  c += tex' + 'ture(uSource' + ', vUv + vec2' + '(-o.x, -o.y)' + ').rgb;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(o.x, -' + 'o.y)).rgb;\n ' + ' c += textur' + 'e(uSource, v' + 'Uv + vec2(-o' + '.x, o.y)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb;\n  outC' + 'olor = vec4(' + 'c / 8.0, 1.0' + ');\n}'), C = v + ('\nuniform sam' + 'pler2D uSour' + 'ce;\nuniform ' + 'vec2 uTexel;' + '\nin vec2 vUv' + ';\nout vec4 o' + 'utColor;\nvoi' + 'd main() {\n ' + ' vec2 o = uT' + 'exel;\n  vec3' + ' c = texture' + '(uSource, vU' + 'v + vec2(-o.' + 'x * 2.0, 0.0' + ')).rgb;\n  c ' + '+= texture(u' + 'Source, vUv ' + '+ vec2(-o.x,' + ' o.y)).rgb *' + ' 2.0;\n  c +=' + ' texture(uSo' + 'urce, vUv + ' + 'vec2(0.0, o.' + 'y * 2.0)).rg' + 'b;\n  c += te' + 'xture(uSourc' + 'e, vUv + vec' + '2(o.x, o.y))' + '.rgb * 2.0;\n' + '  c += textu' + 're(uSource, ' + 'vUv + vec2(o' + '.x * 2.0, 0.' + '0)).rgb;\n  c' + ' += texture(' + 'uSource, vUv' + ' + vec2(o.x,' + ' -o.y)).rgb ' + '* 2.0;\n  c +' + '= texture(uS' + 'ource, vUv +' + ' vec2(0.0, -' + 'o.y * 2.0)).' + 'rgb;\n  c += ' + 'texture(uSou' + 'rce, vUv + v' + 'ec2(-o.x, -o' + '.y)).rgb * 2' + '.0;\n  outCol' + 'or = vec4(c ' + '/ 12.0, 1.0)' + ';\n}'), re = v + ('\nuniform sam' + 'pler2D uScen' + 'e;\nuniform s' + 'ampler2D uBl' + 'oom;\nuniform' + ' float uGlow' + ';\nuniform fl' + 'oat uBrightn' + 'ess;\nuniform' + ' float uLigh' + 'tMode;\nunifo' + 'rm float uGr' + 'ain;\nuniform' + ' float uVign' + 'ette;\nunifor' + 'm float uFra' + 'me;\nuniform ' + 'vec2 uView;\n' + 'uniform floa' + 't uDpr;\nin v' + 'ec2 vUv;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec2 p) ' + '{\n  vec3 q =' + ' fract(vec3(' + 'p.xyx) * 0.1' + '031);\n  q +=' + ' dot(q, q.yz' + 'x + 33.33);\n' + '  return fra' + 'ct((q.x + q.' + 'y) * q.z);\n}' + '\n\nfloat smoo' + 'ther(float x' + ') {\n  x = cl' + 'amp(x, 0.0, ' + '1.0);\n  retu' + 'rn x * x * x' + ' * (x * (x *' + ' 6.0 - 15.0)' + ' + 10.0);\n}\n' + '\nvoid main()' + ' {\n  vec4 sc' + 'ene = textur' + 'e(uScene, vU' + 'v);\n  vec3 b' + 'loom = textu' + 're(uBloom, v' + 'Uv).rgb;\n  v' + 'ec3 light = ' + '(scene.rgb +' + ' bloom * uGl' + 'ow) * uBrigh' + 'tness;\n  flo' + 'at reach = m' + 'ax(uVignette' + ' * 0.3, 1e-4' + ');\n  float m' + 'ask = uVigne' + 'tte > 0.0 ? ' + 'smoother(vUv' + '.x / reach) ' + '* smoother((' + '1.0 - vUv.x)' + ' / reach) * ' + 'smoother(vUv' + '.y / reach) ' + '* smoother((' + '1.0 - vUv.y)' + ' / reach) : ' + '1.0;\n  vec2 ' + 'cell = floor' + '(vUv * uView' + ' / max(uDpr,' + ' 1.0));\n  fl' + 'oat grain = ' + 'hash(cell + ' + 'uFrame * 17.' + '31) + hash(c' + 'ell * 1.31 +' + ' uFrame * 3.' + '7 + 9.1) - 1' + '.0;\n' + ('  if (uLight' + 'Mode > 0.5) ' + '{\n    float ' + 'amount = sce' + 'ne.a * uBrig' + 'htness;\n    ' + 'float ink = ' + '(1.0 - exp(-' + 'amount * 1.5' + ')) * mask;\n ' + '   ink = cla' + 'mp(ink * (1.' + '0 + grain * ' + 'uGrain * 2.0' + '), 0.0, 1.0)' + ';\n    vec3 h' + 'ue = clamp(s' + 'cene.rgb / m' + 'ax(scene.a, ' + '1e-4), 0.0, ' + '1.0);\n    ve' + 'c3 tone = hu' + 'e * mix(1.0,' + ' 0.72, clamp' + '(amount * 0.' + '35, 0.0, 1.0' + '));\n    outC' + 'olor = vec4(' + 'tone * ink, ' + 'ink);\n    re' + 'turn;\n  }\n  ' + 'vec3 color =' + ' (1.0 - exp(' + '-light * 1.2' + '5)) * mask;\n' + '  float peak' + ' = max(color' + '.r, max(colo' + 'r.g, color.b' + '));\n  color ' + '= max(color ' + '+ grain * uG' + 'rain * (0.25' + ' + 0.75 * sq' + 'rt(peak)), 0' + '.0);\n  outCo' + 'lor = vec4(c' + 'olor, max(co' + 'lor.r, max(c' + 'olor.g, colo' + 'r.b)));\n}')), ie = ('uTime.uTwist' + '.uRoll.uWave' + 's.uWidth.uRi' + 'bbon.uOrient' + '.uScale.uPla' + 'ce.uVolume.u' + 'ViewProj.uEy' + 'e.uViewport.' + 'uDpr.uFibers' + '.uDots.uFlow' + '.uSize.uFocu' + 's.uDof.uMaxC' + 'oc.uFocal.uI' + 'ntro.uPulse.' + 'uHover.uPart' + '.uDotLength.' + 'uSparkle.uDe' + 'pthSpread.uG' + 'ain.uTips.uT' + 'int.uGradien' + 't.uFold.uGlo' + 'wColor.uLine' + 'Color.uSecon' + 'daryColor').split('.'), ae = ['uViewProj', 'uViewport', 'uDpr', 'uTime', 'uSize', 'uFocus', 'uDof', 'uMaxCoc', 'uFocal', 'uIntro', 'uSparkle', 'uScale', 'uGradient', 'uGain', 'uGlowColor', 'uLineColor', 'uSecondaryCo' + 'lor'], w = ['uSource', 'uTexel'], oe = ['uScene', 'uBloom', 'uGlow', 'uBrightness', 'uLightMode', 'uGrain', 'uVignette', 'uFrame', 'uView', 'uDpr'], T = (_0x31ff73, _0x942009, _0x45232d) => Math.min(_0x45232d, Math.max(_0x942009, _0x31ff73)), E = (_0x15374e, _0x39631d, _0x3de748) => {
  let _0x5d790c = _0x15374e.createShader(_0x39631d);
  return _0x5d790c ? (_0x15374e.shaderSource(_0x5d790c, _0x3de748), _0x15374e['compileShade' + 'r'](_0x5d790c), _0x15374e['getShaderPar' + 'ameter'](_0x5d790c, _0x15374e['COMPILE_STAT' + 'US']) ? _0x5d790c: (_0x15374e.deleteShader(_0x5d790c), null)): null;
}, D = (_0x3cedda, _0x19e708, _0x532419, _0x243362) => {
  const _0x25ea5f = {
    'YieGF': function(_0x4b91e5, _0xa24b0, _0x1d0a73, _0x395887) {
      return _0x4b91e5(_0xa24b0, _0x1d0a73, _0x395887);
    }
  };
  let _0x35d913 = E(_0x3cedda, _0x3cedda['VERTEX_SHADE' + 'R'], _0x19e708), _0x1cfb7e = _0x25ea5f.YieGF(E, _0x3cedda, _0x3cedda['FRAGMENT_SHA' + 'DER'], _0x532419), _0x23dffc = _0x3cedda['createProgra' + 'm']();
  if (!_0x35d913 || !_0x1cfb7e || !_0x23dffc) return null;
  if (_0x3cedda.attachShader(_0x23dffc, _0x35d913), _0x3cedda.attachShader(_0x23dffc, _0x1cfb7e), _0x3cedda.linkProgram(_0x23dffc), _0x3cedda.deleteShader(_0x35d913), _0x3cedda.deleteShader(_0x1cfb7e), !_0x3cedda['getProgramPa' + 'rameter'](_0x23dffc, _0x3cedda.LINK_STATUS)) return _0x3cedda['deleteProgra' + 'm'](_0x23dffc), null;
  let _0x51d70d = {};
  for (let _0x33450f of _0x243362) _0x51d70d[_0x33450f] = _0x3cedda['getUniformLo' + 'cation'](_0x23dffc, _0x33450f);
  return {
    'program': _0x23dffc, 'uniforms': _0x51d70d
  };
}, se = (_0x6abb9e, _0x3cec5e, _0x482310, _0x3e2559) => {
  const _0x440c58 = {
    'fFXen': function(_0x245d2d, _0xa060ec) {
      return _0x245d2d / _0xa060ec;
    }
  };
  let _0x39bdf1 = 1 / Math.tan(_0x6abb9e / 2), _0x32c4d4 = _0x440c58.fFXen(1, _0x482310 - _0x3e2559);
  return[_0x39bdf1 / _0x3cec5e, 0, 0, 0, 0, _0x39bdf1, 0, 0, 0, 0, (_0x3e2559 + _0x482310) * _0x32c4d4, -1, 0, 0, 2 * _0x3e2559 * _0x482310 * _0x32c4d4, 0];
}, ce = (_0x4ec05b, _0x30a0e6) => {
  const _0x1c1011 = {
    'mWvoJ': function(_0xc37aa5, _0x70fb21) {
      return _0xc37aa5(_0x70fb21);
    }, 'GCzoD': function(_0x42dbc8, _0x529337) {
      return _0x42dbc8 + _0x529337;
    }, 'JombR': function(_0x18a996, _0x569147) {
      return _0x18a996 + _0x569147;
    }
  };
  let _0x5d6283 = _0x1c1011.mWvoJ(Array, 16);
  for (let _0x31b88c = 0; _0x31b88c < 4; _0x31b88c += 1) for (let _0x5c9319 = 0; _0x5c9319 < 4; _0x5c9319 += 1) _0x5d6283[_0x31b88c * 4 + _0x5c9319] = _0x1c1011.GCzoD(_0x4ec05b[_0x5c9319] * _0x30a0e6[_0x31b88c * 4], _0x4ec05b[4 + _0x5c9319] * _0x30a0e6[_0x1c1011.JombR(_0x31b88c * 4, 1)]) + _0x4ec05b[8 + _0x5c9319] * _0x30a0e6[_0x1c1011.GCzoD(_0x31b88c * 4, 2)] + _0x4ec05b[12 + _0x5c9319] * _0x30a0e6[_0x31b88c * 4 + 3];
  return _0x5d6283;
}, le = (_0xb2f222, _0x4400ee, _0x344065) => {
  const _0x5354dc = {
    'WllGv': function(_0x196ace, _0x357b9d) {
      return _0x196ace + _0x357b9d;
    }, 'ppIoT': function(_0x39c4fd, _0x5b5833) {
      return _0x39c4fd * _0x5b5833;
    }
  };
  let _0x4a0410 = Math.cos(_0xb2f222), _0x5c99b1 = Math.sin(_0xb2f222), _0xe6b367 = Math.cos(_0x4400ee), _0x3a40a2 = Math.sin(_0x4400ee), _0xdb6e33 = Math.cos(_0x344065), _0x35eedf = Math.sin(_0x344065), _0x545dd5 = [_0x4a0410, 0, -_0x5c99b1, 0, 1, 0, _0x5c99b1, 0, _0x4a0410], _0x346fbe = [1, 0, 0, 0, _0xe6b367, _0x3a40a2, 0, -_0x3a40a2, _0xe6b367], _0x122235 = [_0xdb6e33, _0x35eedf, 0, -_0x35eedf, _0xdb6e33, 0, 0, 0, 1], _0x24872b = (_0x29c406, _0x14c82a) => {
    let _0xc04792 = Array(9);
    for (let _0x566a74 = 0; _0x566a74 < 3; _0x566a74 += 1) for (let _0x41827e = 0; _0x41827e < 3; _0x41827e += 1) _0xc04792[_0x566a74 * 3 + _0x41827e] = _0x5354dc.WllGv(_0x29c406[_0x41827e] * _0x14c82a[_0x566a74 * 3] + _0x29c406[3 + _0x41827e] * _0x14c82a[_0x566a74 * 3 + 1], _0x5354dc.ppIoT(_0x29c406[6 + _0x41827e], _0x14c82a[_0x566a74 * 3 + 2]));
    return _0xc04792;
  };
  return _0x24872b(_0x122235, _0x24872b(_0x346fbe, _0x545dd5));
}, ue = (_0x188165, _0xc71bd0) => [_0x188165[0] * _0xc71bd0[0] + _0x188165[3] * _0xc71bd0[1] + _0x188165[6] * _0xc71bd0[2], _0x188165[1] * _0xc71bd0[0] + _0x188165[4] * _0xc71bd0[1] + _0x188165[7] * _0xc71bd0[2], _0x188165[2] * _0xc71bd0[0] + _0x188165[5] * _0xc71bd0[1] + _0x188165[8] * _0xc71bd0[2]], O = ({
  glowColor: _0x2cfe9e = '#8b5cf6', lineColor: _0x226a68, secondaryColor: _0x5b47d9, gradient: _0x120448 = 'depth', speed: _0x51eaa6 = 0.5, scale: _0x4f70f0 = 1, rotation: _0x38eb0a = 18, rollSpeed: _0x15f4ed = 0.15, layers: _0x5887de = 3, waves: _0xeebfd4 = 1, twist: _0x27bc09 = 1.2, threads: _0x2be147 = 72, volume: _0x5045aa = 0.7, spread: _0x39efe4 = 1, density: _0x5e83d1 = 1, thickness: _0x5b9e69 = 1, flow: _0x96fcb2 = 0.4, fiberStyle: _0x3d275a = 'dots', tips: _0x5f1d6d = 0, foldGlow: _0x3b9e75 = 1, perspective: _0x5c60be = 0.65, depthOfField: _0x9b9997 = 0.85, focusDepth: _0x549abe = 0, particles: _0x5d4ec0 = 0.5, sparkle: _0x4400c0 = 0.5, glow: _0x2c71a2 = 0.8, brightness: _0x46a0f5 = 1, vignette: _0x107ca1 = 0.3, grain: _0x1d1e9b = 0.06, mouseInteraction: _0x4ce10a = !0, hoverEffect: _0x5dc7a3 = 'focus', mouseStrength: _0x2d2aaf = 1, pulseOnClick: _0x27f18a = !0, intro: _0x21e81c = !0, lightMode: _0x4f3cc8 = !1, paused: _0x4f42c5 = !1, dpr: _0x41e681, ..._0x4ad83f
}) => {
  const _0x16c040 = {
    'SMOdG': function(_0x55beab, _0x3e7403) {
      return _0x55beab === _0x3e7403;
    }, 'eqYeH': function(_0x584439, _0x20e9f8) {
      return _0x584439 + _0x20e9f8;
    }, 'wbQur': function(_0x68a0dc, _0x1759fe) {
      return _0x68a0dc * _0x1759fe;
    }, 'FPGlJ': function(_0xef28d9, _0x1a65a0, _0x373eca, _0x2742b2) {
      return _0xef28d9(_0x1a65a0, _0x373eca, _0x2742b2);
    }, 'WqhVA': function(_0x372242, _0x49b481) {
      return _0x372242 * _0x49b481;
    }, 'lJsjw': function(_0x498d97, _0x29164f, _0x3770dd) {
      return _0x498d97(_0x29164f, _0x3770dd);
    }, 'IliYs': function(_0x4cae0e) {
      return _0x4cae0e();
    }, 'sUCnF': function(_0x36d634, _0x1511b0) {
      return _0x36d634 + _0x1511b0;
    }, 'lbooq': function(_0x1070a1, _0x52ae07) {
      return _0x1070a1 - _0x52ae07;
    }, 'YhhKq': function(_0x4a3b26, _0x555e26) {
      return _0x4a3b26 <= _0x555e26;
    }, 'OVsqX': function(_0x39d164, _0x5a242b, _0x1d8ea9, _0x12b5f8) {
      return _0x39d164(_0x5a242b, _0x1d8ea9, _0x12b5f8);
    }, 'Ltioo': function(_0x4da4ee, _0x5abb8c, _0x3ed257, _0x332923, _0x45335a) {
      return _0x4da4ee(_0x5abb8c, _0x3ed257, _0x332923, _0x45335a);
    }, 'McLEf': function(_0x1c6348, _0x48e4e6) {
      return _0x1c6348 + _0x48e4e6;
    }, 'kvFnH': function(_0x1b36fa, _0x19b4f3, _0x45a4cb, _0x357276) {
      return _0x1b36fa(_0x19b4f3, _0x45a4cb, _0x357276);
    }, 'zJnxR': function(_0x276b87, _0x325fe4, _0x1dfd49, _0x2eb6e3) {
      return _0x276b87(_0x325fe4, _0x1dfd49, _0x2eb6e3);
    }, 'sfxEF': function(_0x1997e5, _0x1e245b, _0x41bb01, _0x386e1c) {
      return _0x1997e5(_0x1e245b, _0x41bb01, _0x386e1c);
    }, 'thFoQ': function(_0x361626, _0x31c13b, _0x5c1077, _0x5a01b6) {
      return _0x361626(_0x31c13b, _0x5c1077, _0x5a01b6);
    }
  };
  let _0x49bc6d = (0, r.useRef)(null), _0x15b61f = (0, r.useRef)(null), _0x3b1e56 = (0, r.useRef)(null), _0x541e4c = {
    'glowColor': String(_0x2cfe9e), 'lineColor': _0x226a68 ? String(_0x226a68): '', 'secondaryColor': _0x5b47d9 ? String(_0x5b47d9): '', 'gradient': p[_0x120448] ?? 0, 'speed': Math.max(0, _0x51eaa6), 'scale': T(_0x4f70f0, 0.3, 3), 'rotation': _0x38eb0a * g, 'rollSpeed': _0x15f4ed, 'layers': T(Math.round(_0x5887de), 1, 3), 'waves': Math.max(0, _0xeebfd4), 'twist': Math.max(0, _0x27bc09), 'threads': T(Math.round(_0x2be147), 6, 180), 'volume': T(_0x5045aa, 0, 2), 'spread': T(_0x39efe4, 0.2, 3), 'density': T(_0x5e83d1, 0.2, 3), 'thickness': T(_0x5b9e69, 0.2, 4), 'flow': _0x96fcb2, 'dotLength': f[_0x3d275a] ?? 0, 'tips': _0x16c040.kvFnH(T, _0x5f1d6d, 0, 1), 'foldGlow': _0x16c040.zJnxR(T, _0x3b9e75, 0, 3), 'perspective': T(_0x5c60be, 0, 1), 'depthOfField': T(_0x9b9997, 0, 2), 'focusDepth': _0x16c040.sfxEF(T, _0x549abe, -1, 1), 'particles': _0x16c040.thFoQ(T, _0x5d4ec0, 0, 2), 'sparkle': T(_0x4400c0, 0, 2), 'glow': Math.max(0, _0x2c71a2), 'brightness': Math.max(0, _0x46a0f5), 'vignette': T(_0x107ca1, 0, 1), 'grain': Math.max(0, _0x1d1e9b), 'mouseInteraction': _0x4ce10a, 'hover': d[_0x5dc7a3] ?? 0, 'mouseStrength': Math.max(0, _0x2d2aaf), 'pulseOnClick': _0x27f18a, 'intro': _0x21e81c, 'lightMode': _0x4f3cc8, 'paused': _0x4f42c5, 'dpr': _0x41e681
  }, _0x59774a = (0, r.useRef)(_0x541e4c);
  _0x59774a.current = _0x541e4c, (0, r.useEffect)(() => {
    const _0x242423 = {
      'ERWZx': function(_0x55256a, _0x1c4b56) {
        return _0x16c040.sUCnF(_0x55256a, _0x1c4b56);
      }, 'hzkWy': function(_0x55c6e5, _0x48314e) {
        return _0x55c6e5 * _0x48314e;
      }, 'THVxk': function(_0x372231, _0x5e634e) {
        return _0x372231 * _0x5e634e;
      }, 'nqXcv': function(_0x54ba8a, _0x1b724b) {
        return _0x54ba8a / _0x1b724b;
      }, 'ULrsS': function(_0x419aaf, _0x101870) {
        return _0x419aaf**_0x101870;
      }, 'IeweI': function(_0x190d65, _0x2a35d6) {
        return _0x190d65(_0x2a35d6);
      }, 'KAAaX': function(_0x14f626, _0x4ca6f7) {
        return _0x14f626 * _0x4ca6f7;
      }, 'YVGjD': function(_0x400705, _0x5be451) {
        return _0x400705 === _0x5be451;
      }, 'jbYfu': function(_0x30dea1, _0x124c06) {
        return _0x30dea1 < _0x124c06;
      }, 'CZDud': function(_0x5b4a1f, _0x54df71) {
        return _0x5b4a1f - _0x54df71;
      }, 'aBbUE': function(_0x31058a, _0x4375dc) {
        return _0x31058a / _0x4375dc;
      }, 'JdPFa': function(_0x3e3bd9, _0x4235d1) {
        return _0x3e3bd9 * _0x4235d1;
      }, 'PtupN': function(_0x3cc7ee, _0x22a109) {
        return _0x3cc7ee - _0x22a109;
      }, 'QjJxG': function(_0x3b1167, _0xf5d6f1) {
        return _0x3b1167 / _0xf5d6f1;
      }, 'iBpap': function(_0x2a77f2, _0x10626d) {
        return _0x2a77f2 > _0x10626d;
      }, 'Gjmaq': function(_0x1798b7, _0x3f4849) {
        return _0x16c040.lbooq(_0x1798b7, _0x3f4849);
      }, 'dZGvi': function(_0x260664, _0x307229) {
        return _0x260664 * _0x307229;
      }, 'rPinc': function(_0x279027, _0x128906) {
        return _0x279027 || _0x128906;
      }, 'oWHVX': function(_0x25bd50, _0x8f9990) {
        return _0x16c040.YhhKq(_0x25bd50, _0x8f9990);
      }, 'BcZsR': function(_0x316dfb, _0x5672ba, _0x384110, _0x13a37d) {
        return _0x16c040.OVsqX(_0x316dfb, _0x5672ba, _0x384110, _0x13a37d);
      }, 'snYAL': function(_0x51cfe1) {
        return _0x51cfe1();
      }
    };
    let _0x37375d = _0x49bc6d.current, _0x25bcac = _0x15b61f.current, _0x528a37 = _0x25bcac?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x37375d || !_0x25bcac || !_0x528a37) return;
    let _0x314a4b = !!_0x528a37.getExtension('EXT_color_bu' + 'ffer_float'), _0x3f9da6 = D(_0x528a37, te, y, ie), _0x16d17e = D(_0x528a37, ne, y, ae), _0x7d128c = D(_0x528a37, b, x, w), _0x5015a9 = D(_0x528a37, b, S, w), _0x13cde8 = D(_0x528a37, b, C, w), _0x5dba3a = _0x16c040.Ltioo(D, _0x528a37, b, re, oe);
    if (!_0x3f9da6 || !_0x16d17e || !_0x7d128c || !_0x5015a9 || !_0x13cde8 || !_0x5dba3a) return;
    let _0x2f41f8 = _0x314a4b ? _0x528a37.RGBA16F: _0x528a37.RGBA8, _0x3e3061 = () => ({
      'texture': null, 'framebuffer': _0x528a37['createFrameb' + 'uffer'](), 'width': 0, 'height': 0
    }), _0x2c59dd = (_0xeba641, _0x5d5cdb, _0x39ffc0) => {
      if (_0xeba641.texture && _0x16c040.SMOdG(_0xeba641.width, _0x5d5cdb) && _0xeba641.height === _0x39ffc0) return;
      _0xeba641.texture && _0x528a37['deleteTextur' + 'e'](_0xeba641.texture);
      let _0x30c84b = _0x528a37['createTextur' + 'e']();
      _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, _0x30c84b), _0x528a37.texStorage2D(_0x528a37.TEXTURE_2D, 1, _0x2f41f8, _0x5d5cdb, _0x39ffc0), _0x528a37['texParameter' + 'i'](_0x528a37.TEXTURE_2D, _0x528a37['TEXTURE_MIN_' + 'FILTER'], _0x528a37.LINEAR), _0x528a37['texParameter' + 'i'](_0x528a37.TEXTURE_2D, _0x528a37['TEXTURE_MAG_' + 'FILTER'], _0x528a37.LINEAR), _0x528a37['texParameter' + 'i'](_0x528a37.TEXTURE_2D, _0x528a37['TEXTURE_WRAP' + '_S'], _0x528a37['CLAMP_TO_EDG' + 'E']), _0x528a37['texParameter' + 'i'](_0x528a37.TEXTURE_2D, _0x528a37['TEXTURE_WRAP' + '_T'], _0x528a37['CLAMP_TO_EDG' + 'E']), _0x528a37['bindFramebuf' + 'fer'](_0x528a37.FRAMEBUFFER, _0xeba641.framebuffer), _0x528a37['framebufferT' + 'exture2D'](_0x528a37.FRAMEBUFFER, _0x528a37['COLOR_ATTACH' + 'MENT0'], _0x528a37.TEXTURE_2D, _0x30c84b, 0), _0xeba641.texture = _0x30c84b, _0xeba641.width = _0x5d5cdb, _0xeba641.height = _0x39ffc0;
    }, _0x31d07d = _0x3e3061(), _0x328e4d = Array.from({
      'length': o
    }, _0x3e3061), _0x5dac10 = _0x528a37['createVertex' + 'Array'](), _0x3ab3d8 = document['createElemen' + 't']('canvas');
    _0x3ab3d8.width = 1, _0x3ab3d8.height = 1;
    let _0x4b2d67 = _0x3ab3d8.getContext('2d', {
      'willReadFrequently': !0
    }), _0x344ae3 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x5dc40a = {
      'time': 0, 'roll': 0, 'flow': 0, 'frame': 0, 'intro': _0x59774a.current.intro && !_0x344ae3 ? 0: s, 'width': 1, 'height': 1, 'fit': 1, 'colorKey': '', 'glow': [0.55, 0.36, 0.96], 'line': [1, 0.85, 0.98], 'secondary': [0.44, 0.29, 0.77], 'pointer': {
        'x': 0, 'y': 0, 'inside': !1
      }, 'hover': {
        'x': 0, 'y': 0, 'presence': 0, 'placed': !1
      }, 'look': {
        'x': 0, 'y': 0, 'vx': 0, 'vy': 0
      }, 'focus': _0x16c040.McLEf(c, _0x59774a.current.focusDepth * 3), 'pulse': {
        's': 0, 'age': 9, 'strength': 0, 'ribbon': 0
      }, 'camera': null
    }, _0x37741d = 0, _0x55dc7e = 0, _0xda79af = !0, _0x5094f8 = !0, _0x359f9d = (_0x98d745, _0x23e44c) => {
      if (!_0x4b2d67 || !_0x98d745) return _0x23e44c;
      let _0x12378d = /^[0-9a-f]{3,8}$/i.test(_0x98d745) ? '#' + _0x98d745: _0x98d745;
      _0x4b2d67.clearRect(0, 0, 1, 1), _0x4b2d67.fillStyle = '#000000', _0x4b2d67.fillStyle = _0x12378d, _0x4b2d67.fillRect(0, 0, 1, 1);
      let[_0x583e1c, _0x44a819, _0x3714e3] = _0x4b2d67.getImageData(0, 0, 1, 1).data;
      return[_0x583e1c / 255, _0x44a819 / 255, _0x3714e3 / 255];
    }, _0x1011d7 = _0x218709 => {
      let _0x56232d = _0x218709.glowColor + '|' + _0x218709.lineColor + '|' + _0x218709['secondaryCol' + 'or'] + '|' + _0x218709.lightMode;
      _0x56232d !== _0x5dc40a.colorKey && (_0x5dc40a.colorKey = _0x56232d, _0x5dc40a.glow = _0x359f9d(_0x218709.glowColor, [0.55, 0.36, 0.96]), _0x5dc40a.secondary = _0x218709['secondaryCol' + 'or'] ? _0x359f9d(_0x218709['secondaryCol' + 'or'], _0x5dc40a.glow): _0x5dc40a.glow.map(_0x321c0d => _0x321c0d * 0.8), _0x218709.lineColor ? _0x5dc40a.line = _0x359f9d(_0x218709.lineColor, _0x5dc40a.glow): _0x5dc40a.line = _0x218709.lightMode ? _0x5dc40a.glow: _0x5dc40a.glow.map(_0x19198a => _0x19198a + (1 - _0x19198a) * 0.72));
    }, _0x1f8150 = (_0x5b3317, _0xf8d9fc, _0x10ddd4, _0x1ffe8e) => {
      let _0x10bd13 = h[_0x10ddd4], _0x5bba96 = _0x10bd13[3], _0x4259e1 = _0x5b3317 * u;
      return[_0x4259e1, _0x16c040.eqYeH(_0x1ffe8e * (0.52 * Math.sin(_0x4259e1 * 0.43 + _0xf8d9fc * 0.31 + _0x5bba96) + 0.26 * Math.sin(_0x4259e1 * 0.79 - _0xf8d9fc * 0.23 + 1.3 + _0x5bba96 * 0.7)) + _0x10bd13[0], _0x4259e1 * _0x10bd13[2]), _0x16c040.wbQur(_0x1ffe8e * 0.65, Math.sin(_0x4259e1 * 0.33 + _0xf8d9fc * 0.19 + 0.7 + _0x5bba96 * 1.3)) + _0x10bd13[1]];
    }, _0x39b10d = _0x38d8a0 => {
      let _0x1367f8 = _0x5dc40a.width / Math.max(_0x5dc40a.height, 1), _0x4681af = [0, 0, c], _0x1fc2e7 = se(l, _0x1367f8, 0.1, 60), _0x52f5bd = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -_0x4681af[0], -_0x4681af[1], -_0x4681af[2], 1], _0x3e1f0a = _0x16c040.FPGlJ(le, _0x38d8a0.perspective * 0.85 + _0x5dc40a.look.x * 0.22, 0.12 - _0x16c040.WqhVA(_0x5dc40a.look.y, 0.14), _0x38d8a0.rotation);
      return {
        'eye': _0x4681af, 'viewProj': ce(_0x1fc2e7, _0x52f5bd), 'orient': _0x3e1f0a
      };
    }, _0x285ad8 = (_0x3bdd84, _0x9627aa) => {
      let _0x1cb82d = _0x3bdd84.viewProj, _0x58c6e6 = _0x242423.ERWZx(_0x1cb82d[0] * _0x9627aa[0], _0x1cb82d[4] * _0x9627aa[1]) + _0x242423.hzkWy(_0x1cb82d[8], _0x9627aa[2]) + _0x1cb82d[12], _0x596d05 = _0x242423.ERWZx(_0x1cb82d[1] * _0x9627aa[0] + _0x1cb82d[5] * _0x9627aa[1], _0x242423.hzkWy(_0x1cb82d[9], _0x9627aa[2])) + _0x1cb82d[13], _0x2b1377 = _0x1cb82d[3] * _0x9627aa[0] + _0x1cb82d[7] * _0x9627aa[1] + _0x1cb82d[11] * _0x9627aa[2] + _0x1cb82d[15];
      return {
        'x': (_0x242423.THVxk(_0x242423.nqXcv(_0x58c6e6, _0x2b1377), 0.5) + 0.5) * _0x5dc40a.width, 'y': (0.5 - _0x596d05 / _0x2b1377 * 0.5) * _0x5dc40a.height, 'depth': _0x2b1377
      };
    }, _0x49b59c = (_0x20f4f9, _0x30477d, _0x28360f) => {
      let _0x528c26 = _0x5dc40a.camera;
      if (!_0x528c26) return null;
      let _0x32dcc1 = null;
      for (let _0x47ab89 = 0; _0x47ab89 < _0x20f4f9.layers; _0x47ab89 += 1) for (let _0x28a7f5 = 0; _0x28a7f5 <= 96; _0x28a7f5 += 1) {
        let _0x26aa1d = _0x28a7f5 / 96 - 0.5, _0x4b8b51 = _0x1f8150(_0x26aa1d, _0x5dc40a.time, _0x47ab89, _0x20f4f9.waves).map(_0x18059d => _0x18059d * _0x20f4f9.scale * _0x5dc40a.fit), _0x2fc0fd = _0x16c040.lJsjw(ue, _0x528c26.orient, _0x4b8b51), _0x376198 = _0x16c040.lJsjw(_0x285ad8, _0x528c26, _0x2fc0fd), _0x3317f5 = Math.hypot(_0x376198.x - _0x30477d, _0x376198.y - _0x28360f);
        (!_0x32dcc1 || _0x3317f5 < _0x32dcc1.gap) && (_0x32dcc1 = {
          'gap': _0x3317f5, 's': _0x26aa1d, 'ribbon': _0x47ab89, 'depth': _0x376198.depth
        });
      }
      return _0x32dcc1;
    }, _0x36d444 = () => {
      let _0x504ac9 = _0x59774a.current, _0x35d908 = Math.max(1, _0x37375d.clientWidth), _0x581fe1 = Math.max(1, _0x37375d.clientHeight), _0xd23a33 = Math.min(_0x504ac9.dpr || window['devicePixelR' + 'atio'] || 1, 2), _0x48f15b = _0x16c040.wbQur(Math.max(_0x35d908, _0x581fe1), _0xd23a33), _0x59e63f = _0x48f15b > a ? _0xd23a33 * a / _0x48f15b: _0xd23a33, _0xa8bd58 = Math.max(1, Math.round(_0x35d908 * _0x59e63f)), _0x3344f7 = Math.max(1, Math.round(_0x581fe1 * _0x59e63f));
      (_0x25bcac.width !== _0xa8bd58 || _0x25bcac.height !== _0x3344f7) && (_0x25bcac.width = _0xa8bd58, _0x25bcac.height = _0x3344f7), _0x5dc40a.width = _0x35d908, _0x5dc40a.height = _0x581fe1, _0x5dc40a.fit = T(_0x35d908 / _0x581fe1 / 1.5, 0.6, 1), _0xa7e4a5();
    }, _0xa2a106 = (_0x57da4a, _0x4c3375, _0x252b64, _0x407f30) => {
      _0x528a37['bindFramebuf' + 'fer'](_0x528a37.FRAMEBUFFER, _0x4c3375.framebuffer), _0x528a37.viewport(0, 0, _0x4c3375.width, _0x4c3375.height), _0x528a37.useProgram(_0x57da4a.program), _0x528a37['activeTextur' + 'e'](_0x528a37.TEXTURE0), _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, _0x252b64.texture), _0x528a37.uniform1i(_0x57da4a.uniforms.uSource, 0), _0x528a37.uniform2f(_0x57da4a.uniforms.uTexel, _0x407f30[0], _0x407f30[1]), _0x528a37.drawArrays(_0x528a37.TRIANGLES, 0, 3);
    }, _0xa7e4a5 = () => {
      let _0x14eaa8 = _0x59774a.current;
      _0x1011d7(_0x14eaa8);
      let _0x2dbf80 = _0x242423.IeweI(_0x39b10d, _0x14eaa8);
      _0x5dc40a.camera = _0x2dbf80;
      let _0x1016f0 = _0x242423.nqXcv(_0x25bcac.height, Math.max(_0x5dc40a.height, 1)), _0x6d3722 = _0x14eaa8.paused || _0x344ae3 ? 1: T(_0x5dc40a.intro / s, 0, 1), _0x2ad649 = 1 - (1 - _0x6d3722) * (1 - _0x6d3722) * (1 - _0x6d3722);
      _0x2c59dd(_0x31d07d, _0x25bcac.width, _0x25bcac.height), _0x528a37['bindVertexAr' + 'ray'](_0x5dac10), _0x528a37['bindFramebuf' + 'fer'](_0x528a37.FRAMEBUFFER, _0x31d07d.framebuffer), _0x528a37.viewport(0, 0, _0x25bcac.width, _0x25bcac.height), _0x528a37.clearColor(0, 0, 0, 0), _0x528a37.clear(_0x528a37['COLOR_BUFFER' + '_BIT']), _0x528a37.enable(_0x528a37.BLEND), _0x528a37.blendFunc(_0x528a37.ONE, _0x528a37.ONE);
      let _0x44790d = Math.round(260 * _0x14eaa8.density), _0xf29461 = 22 * T(Math.sqrt(_0x242423.nqXcv(56000, _0x242423.hzkWy(_0x14eaa8.threads, _0x44790d) * _0x14eaa8.layers)), 0.45, 1), _0x3a856b = Math.max(_0x242423.THVxk(0.8, _0x14eaa8.thickness), 0.45)**2 / 0.64, _0x1b6857 = (_0x14eaa8.threads / 72 * _0x14eaa8.density * _0x3a856b)**-0.75;
      _0x528a37.useProgram(_0x3f9da6.program);
      let _0x544bd3 = _0x3f9da6.uniforms;
      _0x528a37.uniform1f(_0x544bd3.uTime, _0x5dc40a.time), _0x528a37.uniform1f(_0x544bd3.uTwist, _0x14eaa8.twist), _0x528a37.uniform1f(_0x544bd3.uRoll, _0x5dc40a.roll), _0x528a37.uniform1f(_0x544bd3.uWaves, _0x14eaa8.waves), _0x528a37.uniform1f(_0x544bd3.uWidth, 0.62 * _0x14eaa8.spread), _0x528a37['uniformMatri' + 'x3fv'](_0x544bd3.uOrient, !1, _0x2dbf80.orient), _0x528a37.uniform1f(_0x544bd3.uScale, _0x14eaa8.scale * _0x5dc40a.fit), _0x528a37['uniformMatri' + 'x4fv'](_0x544bd3.uViewProj, !1, _0x2dbf80.viewProj), _0x528a37.uniform3f(_0x544bd3.uEye, _0x2dbf80.eye[0], _0x2dbf80.eye[1], _0x2dbf80.eye[2]), _0x528a37.uniform2f(_0x544bd3.uViewport, _0x25bcac.width, _0x25bcac.height), _0x528a37.uniform1f(_0x544bd3.uDpr, _0x1016f0), _0x528a37.uniform1f(_0x544bd3.uFibers, _0x14eaa8.threads), _0x528a37.uniform1f(_0x544bd3.uDots, _0x44790d), _0x528a37.uniform1f(_0x544bd3.uFlow, _0x5dc40a.flow), _0x528a37.uniform1f(_0x544bd3.uSize, 1.6 * _0x14eaa8.thickness), _0x528a37.uniform1f(_0x544bd3.uFocus, _0x5dc40a.focus), _0x528a37.uniform1f(_0x544bd3.uDof, _0x14eaa8.depthOfField), _0x528a37.uniform1f(_0x544bd3.uMaxCoc, _0xf29461), _0x528a37.uniform1f(_0x544bd3.uFocal, c), _0x528a37.uniform1f(_0x544bd3.uIntro, _0x2ad649), _0x528a37.uniform4f(_0x544bd3.uPulse, _0x5dc40a.pulse.s, _0x5dc40a.pulse.age, _0x5dc40a.pulse.strength, _0x5dc40a.pulse.ribbon), _0x528a37.uniform4f(_0x544bd3.uHover, _0x5dc40a.hover.x * _0x1016f0, (_0x5dc40a.height - _0x5dc40a.hover.y) * _0x1016f0, 140 * _0x1016f0, _0x242423.KAAaX(_0x5dc40a.hover.presence, _0x14eaa8['mouseStrengt' + 'h'])), _0x528a37.uniform1f(_0x544bd3.uPart, +_0x242423.YVGjD(_0x14eaa8.hover, 1)), _0x528a37.uniform1f(_0x544bd3.uDotLength, _0x14eaa8.dotLength), _0x528a37.uniform1f(_0x544bd3.uSparkle, _0x14eaa8.sparkle), _0x528a37.uniform1f(_0x544bd3.uDepthSpread, 0.12), _0x528a37.uniform1f(_0x544bd3.uVolume, _0x14eaa8.volume), _0x528a37.uniform3f(_0x544bd3.uGlowColor, _0x5dc40a.glow[0], _0x5dc40a.glow[1], _0x5dc40a.glow[2]), _0x528a37.uniform3f(_0x544bd3.uLineColor, _0x5dc40a.line[0], _0x5dc40a.line[1], _0x5dc40a.line[2]), _0x528a37.uniform3f(_0x544bd3['uSecondaryCo' + 'lor'], _0x5dc40a.secondary[0], _0x5dc40a.secondary[1], _0x5dc40a.secondary[2]), _0x528a37.uniform1f(_0x544bd3.uTips, _0x14eaa8.tips), _0x528a37.uniform1f(_0x544bd3.uGradient, _0x14eaa8.gradient), _0x528a37.uniform1f(_0x544bd3.uFold, _0x14eaa8.foldGlow);
      for (let _0x119108 = 0; _0x119108 < _0x14eaa8.layers; _0x119108 += 1) {
        let _0x1620b3 = h[_0x119108];
        _0x528a37.uniform1f(_0x544bd3.uRibbon, _0x119108), _0x528a37.uniform4f(_0x544bd3.uPlace, _0x1620b3[0], _0x1620b3[1], _0x1620b3[2], _0x1620b3[3]), _0x528a37.uniform1f(_0x544bd3.uGain, ee[_0x119108] * _0x1b6857), _0x528a37.uniform1f(_0x544bd3.uTint, m[_0x119108]), _0x528a37['drawArraysIn' + 'stanced'](_0x528a37['TRIANGLE_STR' + 'IP'], 0, 4, _0x242423.KAAaX(_0x14eaa8.threads, _0x44790d));
      }
      let _0x1cf287 = Math.round(420 * _0x14eaa8.particles);
      if (_0x1cf287 > 0) {
        _0x528a37.useProgram(_0x16d17e.program);
        let _0x2099cc = _0x16d17e.uniforms;
        _0x528a37['uniformMatri' + 'x4fv'](_0x2099cc.uViewProj, !1, _0x2dbf80.viewProj), _0x528a37.uniform2f(_0x2099cc.uViewport, _0x25bcac.width, _0x25bcac.height), _0x528a37.uniform1f(_0x2099cc.uDpr, _0x1016f0), _0x528a37.uniform1f(_0x2099cc.uTime, _0x5dc40a.time), _0x528a37.uniform1f(_0x2099cc.uSize, 2.2 * _0x14eaa8.thickness), _0x528a37.uniform1f(_0x2099cc.uFocus, _0x5dc40a.focus), _0x528a37.uniform1f(_0x2099cc.uDof, _0x14eaa8.depthOfField), _0x528a37.uniform1f(_0x2099cc.uMaxCoc, 22), _0x528a37.uniform1f(_0x2099cc.uFocal, c), _0x528a37.uniform1f(_0x2099cc.uIntro, _0x2ad649), _0x528a37.uniform1f(_0x2099cc.uSparkle, _0x14eaa8.sparkle), _0x528a37.uniform1f(_0x2099cc.uScale, _0x14eaa8.scale * _0x5dc40a.fit), _0x528a37.uniform1f(_0x2099cc.uGradient, _0x14eaa8.gradient), _0x528a37.uniform1f(_0x2099cc.uGain, 1 / _0x14eaa8.thickness), _0x528a37.uniform3f(_0x2099cc.uGlowColor, _0x5dc40a.glow[0], _0x5dc40a.glow[1], _0x5dc40a.glow[2]), _0x528a37.uniform3f(_0x2099cc.uLineColor, _0x5dc40a.line[0], _0x5dc40a.line[1], _0x5dc40a.line[2]), _0x528a37.uniform3f(_0x2099cc['uSecondaryCo' + 'lor'], _0x5dc40a.secondary[0], _0x5dc40a.secondary[1], _0x5dc40a.secondary[2]), _0x528a37['drawArraysIn' + 'stanced'](_0x528a37['TRIANGLE_STR' + 'IP'], 0, 4, _0x1cf287);
      }
      _0x528a37.disable(_0x528a37.BLEND);
      let _0x2fdfa6 = _0x14eaa8.glow > 0.001 && !_0x14eaa8.lightMode;
      if (_0x528a37['bindVertexAr' + 'ray'](_0x5dac10), _0x2fdfa6) {
        _0x328e4d.forEach((_0xb8b38e, _0x5694b6) => {
          _0x2c59dd(_0xb8b38e, Math.max(1, Math.round(_0x25bcac.width / _0x242423.ULrsS(2, _0x5694b6 + 1))), Math.max(1, Math.round(_0x25bcac.height / 2**(_0x5694b6 + 1))));
        }), _0xa2a106(_0x7d128c, _0x328e4d[0], _0x31d07d, [0.5 / _0x31d07d.width, 0.5 / _0x31d07d.height]);
        for (let _0xd09393 = 1; _0x242423.jbYfu(_0xd09393, o); _0xd09393 += 1) _0xa2a106(_0x5015a9, _0x328e4d[_0xd09393], _0x328e4d[_0xd09393 - 1], [1 / _0x328e4d[_0x242423.CZDud(_0xd09393, 1)].width, _0x242423.nqXcv(1, _0x328e4d[_0x242423.CZDud(_0xd09393, 1)].height)]);
        _0x528a37.enable(_0x528a37.BLEND), _0x528a37.blendFunc(_0x528a37.ONE, _0x528a37.ONE);
        for (let _0x547dfa = 4; _0x547dfa > 0; --_0x547dfa) _0xa2a106(_0x13cde8, _0x328e4d[_0x547dfa - 1], _0x328e4d[_0x547dfa], [0.5 / _0x328e4d[_0x547dfa].width, _0x242423.aBbUE(0.5, _0x328e4d[_0x547dfa].height)]);
        _0x528a37.disable(_0x528a37.BLEND);
      }
      _0x528a37['bindFramebuf' + 'fer'](_0x528a37.FRAMEBUFFER, null), _0x528a37.viewport(0, 0, _0x25bcac.width, _0x25bcac.height), _0x528a37.clearColor(0, 0, 0, 0), _0x528a37.clear(_0x528a37['COLOR_BUFFER' + '_BIT']), _0x528a37.useProgram(_0x5dba3a.program);
      let _0xed2cd5 = _0x5dba3a.uniforms;
      _0x528a37['activeTextur' + 'e'](_0x528a37.TEXTURE0), _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, _0x31d07d.texture), _0x528a37['activeTextur' + 'e'](_0x528a37.TEXTURE1), _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, _0x2fdfa6 ? _0x328e4d[0].texture: _0x31d07d.texture), _0x528a37.uniform1i(_0xed2cd5.uScene, 0), _0x528a37.uniform1i(_0xed2cd5.uBloom, 1), _0x528a37.uniform1f(_0xed2cd5.uGlow, _0x2fdfa6 ? _0x14eaa8.glow: 0), _0x528a37.uniform1f(_0xed2cd5.uBrightness, _0x14eaa8.brightness), _0x528a37.uniform1f(_0xed2cd5.uLightMode, +!!_0x14eaa8.lightMode), _0x528a37.uniform1f(_0xed2cd5.uGrain, _0x14eaa8.grain), _0x528a37.uniform1f(_0xed2cd5.uVignette, _0x14eaa8.vignette), _0x528a37.uniform1f(_0xed2cd5.uFrame, _0x5dc40a.frame % 977), _0x528a37.uniform2f(_0xed2cd5.uView, _0x25bcac.width, _0x25bcac.height), _0x528a37.uniform1f(_0xed2cd5.uDpr, _0x1016f0), _0x528a37.drawArrays(_0x528a37.TRIANGLES, 0, 3), _0x528a37['activeTextur' + 'e'](_0x528a37.TEXTURE1), _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, null), _0x528a37['activeTextur' + 'e'](_0x528a37.TEXTURE0), _0x528a37.bindTexture(_0x528a37.TEXTURE_2D, null), _0x528a37['bindVertexAr' + 'ray'](null);
    }, _0x492cdd = _0x3325be => {
      if (_0x37741d = 0, !_0x5094f8 || !_0xda79af || document.hidden) return;
      let _0x13bd0a = _0x59774a.current, _0x49f588 = _0x55dc7e ? (_0x3325be - _0x55dc7e) / 1000: 1 / 60, _0x598f5e = Math.min(0.05, _0x49f588);
      _0x55dc7e = _0x3325be;
      let _0x584de4 = !_0x13bd0a.paused && !_0x344ae3;
      _0x584de4 ? (_0x5dc40a.frame += 1, _0x5dc40a.time += _0x242423.JdPFa(_0x598f5e, _0x13bd0a.speed), _0x5dc40a.roll += _0x598f5e * _0x13bd0a.speed * _0x13bd0a.rollSpeed, _0x5dc40a.flow += _0x598f5e * _0x13bd0a.flow * 12, _0x5dc40a.intro += Math.min(_0x49f588, 1)): _0x5dc40a.intro < s && (_0x5dc40a.intro = s), _0x5dc40a.pulse.age += _0x598f5e, _0x5dc40a.pulse.strength = Math.max(0, _0x242423.PtupN(1, _0x5dc40a.pulse.age / 1.8))**2;
      let {
        pointer: _0x1c1a9b, hover: _0x52941c, look: _0x26a855
      }
      = _0x5dc40a, _0x505f78 = _0x13bd0a['mouseInterac' + 'tion'] && _0x1c1a9b.inside && !_0x344ae3;
      _0x505f78 && !_0x52941c.placed && (_0x52941c.x = _0x1c1a9b.x, _0x52941c.y = _0x1c1a9b.y, _0x52941c.placed = !0), _0x52941c.x += (_0x1c1a9b.x - _0x52941c.x) * (1 - Math.exp(_0x242423.QjJxG(-_0x598f5e, 0.08))), _0x52941c.y += (_0x1c1a9b.y - _0x52941c.y) * (1 - Math.exp(-_0x598f5e / 0.08));
      let _0x14459a = +!!_0x505f78;
      _0x52941c.presence += (_0x14459a - _0x52941c.presence) * (1 - Math.exp(-_0x598f5e / (_0x242423.iBpap(_0x14459a, _0x52941c.presence) ? 0.3: 0.6))), !_0x505f78 && _0x52941c.presence < 0.001 && (_0x52941c.placed = !1);
      let _0x42f812 = _0x505f78 ? (_0x1c1a9b.x / _0x5dc40a.width - 0.5) * 0.5: 0, _0x36d50b = _0x505f78 ? (0.5 - _0x1c1a9b.y / _0x5dc40a.height) * 0.5: 0;
      _0x26a855.vx += (_0x242423.KAAaX(30, _0x242423.Gjmaq(_0x42f812, _0x26a855.x)) - _0x242423.JdPFa(11, _0x26a855.vx)) * _0x598f5e, _0x26a855.vy += _0x242423.hzkWy(30 * (_0x36d50b - _0x26a855.y) - _0x242423.hzkWy(11, _0x26a855.vy), _0x598f5e), _0x26a855.x += _0x26a855.vx * _0x598f5e, _0x26a855.y += _0x242423.dZGvi(_0x26a855.vy, _0x598f5e);
      let _0x3e82ab = c + _0x13bd0a.focusDepth * 3, _0x5e76a7 = _0x3e82ab;
      if (_0x505f78 && _0x13bd0a.hover === 0) {
        let _0x510e16 = _0x49b59c(_0x13bd0a, _0x52941c.x, _0x52941c.y);
        _0x510e16 && (_0x5e76a7 = _0x3e82ab + (_0x510e16.depth - _0x3e82ab) * _0x52941c.presence * Math.min(1, _0x13bd0a['mouseStrengt' + 'h']));
      }
      _0x5dc40a.focus += (_0x5e76a7 - _0x5dc40a.focus) * (1 - Math.exp(-_0x598f5e / 0.35)), _0xa7e4a5();
      let _0xdf610c = Math.abs(_0x14459a - _0x52941c.presence) > 0.002 || Math.abs(_0x242423.CZDud(_0x42f812, _0x26a855.x)) > 0.0002 || Math.abs(_0x242423.PtupN(_0x36d50b, _0x26a855.y)) > 0.0002 || Math.abs(_0x5e76a7 - _0x5dc40a.focus) > 0.001 || _0x5dc40a.pulse.strength > 0.001;
      _0x242423.rPinc(_0x584de4, _0xdf610c) ? _0x37741d = requestAnimationFrame(_0x492cdd): _0x55dc7e = 0;
    }, _0x124b4b = () => {
      !_0x37741d && _0x5094f8 && _0xda79af && !document.hidden && (_0x37741d = requestAnimationFrame(_0x492cdd));
    }, _0x557fb0 = _0x17ab15 => {
      let _0x41a2d6 = _0x37375d['getBoundingC' + 'lientRect'](), _0xf958fa = _0x242423.PtupN(_0x17ab15.clientX, _0x41a2d6.left), _0x49fd7b = _0x17ab15.clientY - _0x41a2d6.top;
      _0x5dc40a.pointer.x = _0xf958fa, _0x5dc40a.pointer.y = _0x49fd7b, _0x5dc40a.pointer.inside = _0xf958fa >= 0 && _0x49fd7b >= 0 && _0xf958fa <= _0x41a2d6.width && _0x242423.oWHVX(_0x49fd7b, _0x41a2d6.height), _0x124b4b();
    }, _0x306e05 = _0x51df74 => {
      let _0xd30b4c = _0x59774a.current;
      if (!_0xd30b4c['mouseInterac' + 'tion'] || !_0xd30b4c.pulseOnClick || _0x51df74.button !== 0 || _0x344ae3 || _0x51df74.target instanceof Element && _0x51df74.target.closest('a, button, i' + 'nput, textar' + 'ea, select, ' + 'label, [role' + '="button"]')) return;
      let _0xeb040a = _0x37375d['getBoundingC' + 'lientRect'](), _0x1b95aa = _0x51df74.clientX - _0xeb040a.left, _0x30a214 = _0x51df74.clientY - _0xeb040a.top;
      if (_0x1b95aa < 0 || _0x30a214 < 0 || _0x1b95aa > _0xeb040a.width || _0x30a214 > _0xeb040a.height) return;
      let _0x31b09a = _0x242423.BcZsR(_0x49b59c, _0xd30b4c, _0x1b95aa, _0x30a214);
      _0x31b09a && (_0x5dc40a.pulse = {
        's': _0x31b09a.s, 'age': 0, 'strength': 1, 'ribbon': _0x31b09a.ribbon
      }), _0x124b4b();
    }, _0x43f069 = () => {
      _0x5dc40a.pointer.inside = !1, _0x124b4b();
    }, _0x360311 = () => {
      _0x55dc7e = 0, _0x124b4b();
    }, _0x4655aa = new ResizeObserver(_0x36d444);
    _0x4655aa.observe(_0x37375d);
    let _0x2242ef = new IntersectionObserver(_0x155191 => {
      _0xda79af = _0x155191.some(_0x1155ff => _0x1155ff['isIntersecti' + 'ng']), _0xda79af && (_0x55dc7e = 0, _0x242423.snYAL(_0x124b4b));
    });
    return _0x2242ef.observe(_0x37375d), window['addEventList' + 'ener']('pointermove', _0x557fb0, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x306e05), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x43f069), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x360311), _0x36d444(), _0x124b4b(), _0x3b1e56.current = () => {
      _0x37741d || _0x16c040.IliYs(_0xa7e4a5), _0x124b4b();
    }, () => {
      _0x5094f8 = !1, cancelAnimationFrame(_0x37741d), _0x3b1e56.current = null, _0x4655aa.disconnect(), _0x2242ef.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x557fb0), window['removeEventL' + 'istener']('pointerdown', _0x306e05), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x43f069), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x360311), _0x528a37['deleteVertex' + 'Array'](_0x5dac10), [_0x31d07d, ..._0x328e4d].forEach(_0x8bfe14 => {
        _0x8bfe14.texture && _0x528a37['deleteTextur' + 'e'](_0x8bfe14.texture), _0x528a37['deleteFrameb' + 'uffer'](_0x8bfe14.framebuffer);
      }), [_0x3f9da6, _0x16d17e, _0x7d128c, _0x5015a9, _0x13cde8, _0x5dba3a].forEach(_0x2a58d6 => _0x528a37['deleteProgra' + 'm'](_0x2a58d6.program));
    };
  }, []), (0, r.useEffect)(() => {
    _0x3b1e56.current?.();
  });
  let {
    className: _0x11eade = '', ..._0x52790a
  }
  = _0x4ad83f;
  return (0, i.jsx)('div', {
    'ref': _0x49bc6d, 'className': 'ghost-fibers' + '-container' + (_0x11eade ? ' ' + _0x11eade: ''), ..._0x52790a, 'children': (0, i.jsx)(_0x34850f, {
      'canvasRef': _0x15b61f, 'className': 'ghost-fibers' + '-canvas'
    })
  });
};
export {
  O as default
};

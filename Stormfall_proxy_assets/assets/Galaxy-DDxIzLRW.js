import {
  i as _0x5f0ba7, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x544d90
}
from './shell-1OUqMGnN.js';
var r = _0x5f0ba7(), i = t(), a = 8, o = 4, s = 2.2, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform floa' + 't uTime;\nuni' + 'form vec2 uR' + 'esolution;\nu' + 'niform vec2 ' + 'uFocal;\nunif' + 'orm vec2 uRo' + 'tation;\nunif' + 'orm float uG' + 'loss;\nunifor' + 'm float uDep' + 'th;\nuniform ' + 'float uDensi' + 'ty;\nuniform ' + 'float uHueSh' + 'ift;\nuniform' + ' float uSpee' + 'd;\nuniform v' + 'ec2 uMouse;\n' + 'uniform floa' + 't uStarGlow;' + '\nuniform flo' + 'at uFlareGai' + 'n;\nuniform f' + 'loat uSquash' + ';\nuniform fl' + 'oat uSaturat' + 'ion;\nuniform' + ' float uMous' + 'eRepulsion;\n' + 'uniform floa' + 't uTwinkleIn' + 'tensity;\nuni' + 'form float u' + 'RotationAngl' + 'e;\nuniform f' + 'loat uRepuls' + 'ionStrength;' + '\nuniform flo' + 'at uMouseAct' + 'iveFactor;\nu' + 'niform float' + ' uAutoCenter' + 'Repulsion;\nu' + 'niform int u' + 'Layers;\nunif' + 'orm vec3 uCo' + 'lors[' + o + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'float uWarp;' + '\nuniform flo' + 'at uReveal;\n' + 'uniform floa' + 't uMode;\nuni' + 'form vec3 uB' + 'ackground;\nu' + 'niform float' + ' uOpacity;\no' + 'ut vec4 outC' + 'olor;\n\n#defi' + 'ne STAR_COLO' + 'R_CUTOFF 0.2' + '\n#define MAT' + '45 mat2(0.70' + '71, -0.7071,' + ' 0.7071, 0.7' + '071)\n#define' + ' PERIOD 3.0\n' + '\nfloat Hash2' + '1(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nf' + 'loat tri(flo' + 'at x) {\n  re' + 'turn abs(fra' + 'ct(x) * 2.0 ' + '- 1.0);\n}\n\nf' + 'loat tris(fl' + 'oat x) {\n  f' + 'loat t = fra' + 'ct(x);\n  ret' + 'urn 1.0 - sm' + 'oothstep(0.0' + ', 1.0, abs(2' + '.0 * t - 1.0' + '));\n}\n\nfloat' + ' trisn(float' + ' x) {\n  floa' + 't t = fract(' + 'x);\n  return' + ' 2.0 * (1.0 ' + '- smoothstep' + '(0.0, 1.0, a' + 'bs(2.0 * t -' + ' 1.0))) - 1.' + '0;\n}\n\nvec3 h' + 'sv2rgb(vec3 ' + 'c) {\n  vec4 ' + 'K = vec4(1.0' + ', 2.0 / 3.0,' + ' 1.0 / 3.0, ' + '3.0);\n  vec3' + ' p = abs(fra' + 'ct(c.xxx + K' + '.xyz) * 6.0 ' + '- K.www);\n  ' + 'return c.z *' + ' mix(K.xxx, ' + 'clamp(p - K.' + 'xxx, 0.0, 1.' + '0), c.y);\n}\n' + '\nfloat Star(' + 'vec2 uv, flo' + 'at flare, ve' + 'c2 radial, f' + 'loat invReac' + 'h) {\n#ifdef ' + 'WARP\n  float' + ' along = dot' + '(uv, radial)' + ';\n  float d ' + '= sqrt(max(d' + 'ot(uv, uv) -' + ' uSq' + ('uash * along' + ' * along, 0.' + '0));\n#else\n ' + ' float d = l' + 'ength(uv);\n#' + 'endif\n  floa' + 't m = uStarG' + 'low / d;\n  f' + 'loat rays = ' + 'smoothstep(0' + '.0, 1.0, 1.0' + ' - abs(uv.x ' + '* uv.y * 100' + '0.0));\n  m +' + '= rays * fla' + 're * uFlareG' + 'ain;\n  uv *=' + ' MAT45;\n  ra' + 'ys = smooths' + 'tep(0.0, 1.0' + ', 1.0 - abs(' + 'uv.x * uv.y ' + '* 1000.0));\n' + '  m += rays ' + '* 0.3 * flar' + 'e * uFlareGa' + 'in;\n  m *= s' + 'moothstep(1.' + '0, 0.2, d * ' + 'invReach);\n#' + 'ifdef WARP\n ' + ' m *= mix(1.' + '0, smoothste' + 'p(1.0, 0.55,' + ' length(uv) ' + '* invReach),' + ' min(uWarp *' + ' 4.0, 1.0));' + '\n#endif\n  re' + 'turn m;\n}\n\nv' + 'ec3 StarLaye' + 'r(vec2 uv, v' + 'ec2 radial, ' + 'vec2 repelAt' + ', float push' + 'Cells, float' + ' spread) {\n ' + ' vec3 col = ' + 'vec3(0.0);\n ' + ' vec2 gv = f' + 'ract(uv) - 0' + '.5;\n  vec2 i' + 'd = floor(uv' + ');\n  for (in' + 't y = -1; y ' + '<= 1; y++) {' + '\n    for (in' + 't x = -1; x ' + '<= 1; x++) {' + '\n      vec2 ' + 'offset = vec' + '2(float(x), ' + 'float(y));\n ' + '     vec2 si' + ' = id + offs' + 'et;\n      fl' + 'oat seed = H' + 'ash21(si);\n ' + '     float s' + 'ize = fract(' + 'seed * 345.3' + '2);\n      fl' + 'oat glossLoc' + 'al = tri(uGl' + 'oss / (PERIO' + 'D * seed + 1' + '.0));\n      ' + 'float flareS' + 'ize = smooth' + 'step(0.9, 1.' + '0, size) * g' + 'lossLocal;\n\n' + '#ifdef PALET' + 'TE\n ') + ('     float p' + 'ick = Hash21' + '(si + 7.0) *' + ' float(uColo' + 'rCount);\n   ' + '   vec3 base' + ' = uColors[i' + 'nt(min(floor' + '(pick), floa' + 't(uColorCoun' + 't - 1)))];\n#' + 'else\n      f' + 'loat red = s' + 'moothstep(ST' + 'AR_COLOR_CUT' + 'OFF, 1.0, Ha' + 'sh21(si + 1.' + '0)) + STAR_C' + 'OLOR_CUTOFF;' + '\n      float' + ' blu = smoot' + 'hstep(STAR_C' + 'OLOR_CUTOFF,' + ' 1.0, Hash21' + '(si + 3.0)) ' + '+ STAR_COLOR' + '_CUTOFF;\n   ' + '   float grn' + ' = min(red, ' + 'blu) * seed;' + '\n      vec3 ' + 'base = vec3(' + 'red, grn, bl' + 'u);\n      fl' + 'oat hue = at' + 'an(base.g - ' + 'base.r, base' + '.b - base.r)' + ' / (2.0 * 3.' + '14159) + 0.5' + ';\n      hue ' + '= fract(hue ' + '+ uHueShift ' + '/ 360.0);\n  ' + '    float sa' + 't = length(b' + 'ase - vec3(d' + 'ot(base, vec' + '3(0.299, 0.5' + '87, 0.114)))' + ') * uSaturat' + 'ion;\n      f' + 'loat val = m' + 'ax(max(base.' + 'r, base.g), ' + 'base.b);\n   ' + '   base = hs' + 'v2rgb(vec3(h' + 'ue, sat, val' + '));\n#endif\n\n' + '      vec2 p' + 'ad = vec2(tr' + 'is(seed * 34' + '.0 + uTime *' + ' uSpeed / 10' + '.0), tris(se' + 'ed * 38.0 + ' + 'uTime * uSpe' + 'ed / 30.0)) ' + '- 0.5;\n     ' + ' vec2 shift ' + '= vec2(0.0);' + '\n      float' + ' invReach = ' + '1.0;\n#ifdef ' + 'REPEL\n      ' + 'vec2 away = ' + 'si + 0.5 + p' + 'ad - repelAt' + ';\n      floa' + 't dist = len' + 'gth(away);\n ' + '     float q' + ' = d') + ('ist * spread' + ';\n      floa' + 't cells = pu' + 'shCells * ex' + 'p(-q * q);\n ' + '     float m' + 'oved = cells' + ' * inversesq' + 'rt(1.0 + cel' + 'ls * cells *' + ' 2.78);\n    ' + '  shift = aw' + 'ay * (moved ' + '/ max(dist, ' + '0.0001));\n  ' + '    invReach' + ' = 1.0 / (1.' + '0 - moved);\n' + '#endif\n     ' + ' float star ' + '= Star(gv - ' + 'offset - pad' + ' - shift, fl' + 'areSize, rad' + 'ial, invReac' + 'h);\n      fl' + 'oat twinkle ' + '= trisn(uTim' + 'e * uSpeed +' + ' seed * 6.28' + '31) * 0.5 + ' + '1.0;\n      t' + 'winkle = mix' + '(1.0, twinkl' + 'e, uTwinkleI' + 'ntensity);\n ' + '     col += ' + 'star * twink' + 'le * size * ' + 'base;\n    }\n' + '  }\n  return' + ' col;\n}\n\nvoi' + 'd main() {\n ' + ' vec2 focalP' + 'x = uFocal *' + ' uResolution' + ';\n  vec2 uv ' + '= (gl_FragCo' + 'ord.xy - foc' + 'alPx) / uRes' + 'olution.y;\n ' + ' vec2 mouseN' + 'orm = uMouse' + ' - vec2(0.5)' + ';\n\n  vec2 re' + 'pelAt = vec2' + '(0.0);\n  flo' + 'at strength ' + '= 0.0;\n  flo' + 'at push = 0.' + '0;\n  if (uAu' + 'toCenterRepu' + 'lsion > 0.0)' + ' {\n    stren' + 'gth = uAutoC' + 'enterRepulsi' + 'on;\n    push' + ' = strength ' + '* 0.05;\n  } ' + 'else if (uMo' + 'useRepulsion' + ' > 0.5) {\n  ' + '  repelAt = ' + '(uMouse * uR' + 'esolution - ' + 'focalPx) / u' + 'Resolution.y' + ';\n    streng' + 'th = max(uRe' + 'pulsionStren' + 'gth, 0.0);\n ' + '   push = st' + 'rength * 0.0' + '5 * ') + ('uMouseActive' + 'Factor;\n  } ' + 'else {\n    u' + 'v += mouseNo' + 'rm * 0.1 * u' + 'MouseActiveF' + 'actor;\n  }\n ' + ' float radiu' + 's = 0.16 + 0' + '.04 * streng' + 'th;\n\n  vec2 ' + 'radial = len' + 'gth(uv) > 0.' + '0001 ? norma' + 'lize(uv) : v' + 'ec2(1.0, 0.0' + ');\n  float a' + 'ngle = uRota' + 'tionAngle;\n ' + ' uv = mat2(c' + 'os(angle), -' + 'sin(angle), ' + 'sin(angle), ' + 'cos(angle)) ' + '* uv;\n  uv =' + ' mat2(uRotat' + 'ion.x, -uRot' + 'ation.y, uRo' + 'tation.y, uR' + 'otation.x) *' + ' uv;\n  radia' + 'l = mat2(cos' + '(angle), -si' + 'n(angle), si' + 'n(angle), co' + 's(angle)) * ' + 'radial;\n  ra' + 'dial = mat2(' + 'uRotation.x,' + ' -uRotation.' + 'y, uRotation' + '.y, uRotatio' + 'n.x) * radia' + 'l;\n  repelAt' + ' = mat2(cos(' + 'angle), -sin' + '(angle), sin' + '(angle), cos' + '(angle)) * r' + 'epelAt;\n  re' + 'pelAt = mat2' + '(uRotation.x' + ', -uRotation' + '.y, uRotatio' + 'n.y, uRotati' + 'on.x) * repe' + 'lAt;\n\n  vec3' + ' col = vec3(' + '0.0);\n  floa' + 't layers = f' + 'loat(uLayers' + ');\n  for (in' + 't k = 0; k <' + ' ')) + a + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'i = float(k)' + ' / layers;\n ' + '   float dep' + 'th = fract(i' + ' + uDepth);\n' + '    float sc' + 'ale = mix(20' + '.0 * uDensit' + 'y, 0.5 * uDe' + 'nsity, depth' + ');\n    float' + ' fade = dept' + 'h * smoothst' + 'ep(1.0, 0.9,' + ' depth);\n   ' + ' vec2 offset' + ' = vec2(i * ' + '453.32);\n   ' + ' col += Star' + 'Layer(uv * s' + 'cale + offse' + 't, radial, r' + 'epelAt * sca' + 'le + offset,' + ' push * scal' + 'e, 1.0 / (sc' + 'ale * radius' + ')) * fade;\n ' + ' }\n  col *= ' + 'uReveal;\n\n  ' + 'if (uMode > ' + '1.5) {\n    v' + 'ec3 lit = co' + 'l * smoothst' + 'ep(0.0, 0.3,' + ' length(col)' + ');\n    float' + ' energy = ma' + 'x(max(lit.r,' + ' lit.g), lit' + '.b);\n    vec' + '3 tint = lit' + ' / max(energ' + 'y, 0.0001);\n' + '    vec3 ink' + ' = tint * (0' + '.16 / max(do' + 't(tint, vec3' + '(0.2126, 0.7' + '152, 0.0722)' + '), 0.16));\n ' + '   float cov' + 'erage = pow(' + 'min(energy *' + ' 1.3, 1.0), ' + '1.3) * 0.92 ' + '* uOpacity;\n' + '    outColor' + ' = uMode > 2' + '.5 ? vec4(in' + 'k * coverage' + ', coverage) ' + ': vec4(mix(u' + 'Background, ' + 'ink, coverag' + 'e), 1.0);\n  ' + '} else if (u' + 'Mode > 0.5) ' + '{\n    float ' + 'alpha = min(' + 'smoothstep(0' + '.0, 0.3, len' + 'gth(col)), 1' + '.0) * uOpaci' + 'ty;\n    outC' + 'olor = vec4(' + 'col * alpha,' + ' alpha);\n  }' + ' else {\n    ' + 'outC' + ('olor = vec4(' + 'mix(uBackgro' + 'und, col, uO' + 'pacity), 1.0' + ');\n  }\n}')), u = (_0x417f3b, _0x5cda44, _0xcfeb8d) => Math.min(_0xcfeb8d, Math.max(_0x5cda44, _0x417f3b)), d = (_0x1edc59, _0x1015a7, _0x54f304) => (_0x1edc59 ? 4: 0) + (_0x1015a7 ? 2: 0) + +!!_0x54f304, f = (_0x24eaf0, _0x27ae4f, _0x13c524, _0xc124e1) => {
  const _0x32c0b8 = {
    'awLAY': function(_0xb44bed, _0x5e043f) {
      return _0xb44bed || _0x5e043f;
    }
  };
  let _0x56ee14 = '' + (_0x27ae4f ? '#define PALE' + 'TTE\n': '') + (_0x13c524 ? '#define REPE' + 'L\n': '') + (_0xc124e1 ? '#define WARP' + '\n': ''), _0xf55e88 = _0x24eaf0['createProgra' + 'm'](), _0x4c8a3b = _0x24eaf0.createShader(_0x24eaf0['VERTEX_SHADE' + 'R']), _0x1d356c = _0x24eaf0.createShader(_0x24eaf0['FRAGMENT_SHA' + 'DER']);
  return _0x32c0b8.awLAY(!_0xf55e88, !_0x4c8a3b) || !_0x1d356c ? null: (_0x24eaf0.shaderSource(_0x4c8a3b, c), _0x24eaf0.shaderSource(_0x1d356c, l.replace('\n', '\n' + _0x56ee14)), _0x24eaf0['compileShade' + 'r'](_0x4c8a3b), _0x24eaf0['compileShade' + 'r'](_0x1d356c), _0x24eaf0.attachShader(_0xf55e88, _0x4c8a3b), _0x24eaf0.attachShader(_0xf55e88, _0x1d356c), _0x24eaf0['bindAttribLo' + 'cation'](_0xf55e88, 0, 'aPosition'), _0x24eaf0.linkProgram(_0xf55e88), _0x24eaf0.deleteShader(_0x4c8a3b), _0x24eaf0.deleteShader(_0x1d356c), _0xf55e88);
}, p = (_0x58f234, _0x384409) => {
  if (!_0x58f234['getProgramPa' + 'rameter'](_0x384409, _0x58f234.LINK_STATUS)) return null;
  let _0x57f4f1 = {}, _0x4ae212 = _0x58f234['getProgramPa' + 'rameter'](_0x384409, _0x58f234['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x41cf89 = 0; _0x41cf89 < _0x4ae212; _0x41cf89++) {
    let _0x56eec1 = _0x58f234['getActiveUni' + 'form'](_0x384409, _0x41cf89);
    _0x56eec1 && (_0x57f4f1[_0x56eec1.name.replace('[0]', '')] = _0x58f234['getUniformLo' + 'cation'](_0x384409, _0x56eec1.name));
  }
  return {
    'program': _0x384409, 'uniforms': _0x57f4f1
  };
}, m = ({
  focal: _0x21d104 = [0.5, 0.5], rotation: _0x198931 = [1, 0], starSpeed: _0x38597c = 0.5, density: _0x550d48 = 1, hueShift: _0x566082 = 140, disableAnimation: _0x55ba74 = !1, speed: _0x7886e2 = 1, mouseInteraction: _0x591744 = !0, glowIntensity: _0x2739db = 0.3, saturation: _0x2b228c = 0, mouseRepulsion: _0x402d66 = !0, repulsionStrength: _0x5cc7af = 2, twinkleIntensity: _0x368788 = 0.3, rotationSpeed: _0x5037e4 = 0.1, autoCenterRepulsion: _0x89eebb = 0, transparent: _0x50aa5f = !0, lightMode: _0x5eca07 = !1, starColors: _0x5b3498, starSize: _0x3d8d00 = 1, flareIntensity: _0x5ec0e3 = 1, layers: _0x8d40d1 = 4, direction: _0xb7bb90 = 'forward', clickWarp: _0x2198c6 = !0, intro: _0x5e7bc6 = !0, backgroundColor: _0x2d3ec9, opacity: _0x363fc7 = 1, dpr: _0x3af5d7, className: _0x33f931 = '', style: _0x3e000a, ..._0x13e452
}) => {
  const _0x5f14a6 = {
    'olQDs': function(_0x187bbd, _0x3b0ed3, _0x19c183, _0x2fcc56, _0x1805fc) {
      return _0x187bbd(_0x3b0ed3, _0x19c183, _0x2fcc56, _0x1805fc);
    }, 'SIRhH': function(_0x3715b1, _0x3b100c) {
      return _0x3715b1**_0x3b100c;
    }, 'TkIrY': function(_0x3f38ac, _0x4f9969) {
      return _0x3f38ac * _0x4f9969;
    }, 'tDiXO': function(_0x307b6c, _0x37a182) {
      return _0x307b6c + _0x37a182;
    }, 'npEwT': function(_0x201ff8, _0x520304) {
      return _0x201ff8 / _0x520304;
    }, 'XMTtE': function(_0x30b7df, _0x735269) {
      return _0x30b7df * _0x735269;
    }, 'Obrhe': function(_0x119e3c, _0x523f01) {
      return _0x119e3c * _0x523f01;
    }, 'MuVSQ': function(_0x4635de, _0x2e758b) {
      return _0x4635de * _0x2e758b;
    }, 'HQwEI': function(_0x43a2be, _0x2bea94) {
      return _0x43a2be - _0x2bea94;
    }, 'KDCBI': function(_0x123c3d, _0x5a201e) {
      return _0x123c3d - _0x5a201e;
    }, 'FTxvL': function(_0x1cc878, _0x19bc37) {
      return _0x1cc878 - _0x19bc37;
    }, 'wivsr': function(_0x533d36, _0x595e43) {
      return _0x533d36 > _0x595e43;
    }, 'DdKOk': function(_0x5bb7f3, _0x4fa445) {
      return _0x5bb7f3(_0x4fa445);
    }, 'zVMXf': function(_0x11afc6) {
      return _0x11afc6();
    }
  };
  let _0x47ae0a = (0, r.useRef)(null), _0x7bf45f = (0, r.useRef)(null), _0x5ae2c3 = (0, r.useRef)(null), _0x4cc6e9 = Array.isArray(_0x5b3498) ? _0x5b3498.filter(Boolean).slice(0, o): [], _0x4275ed = {
    'focal': Array.isArray(_0x21d104) ? _0x21d104: [0.5, 0.5], 'rotation': Array.isArray(_0x198931) ? _0x198931: [1, 0], 'starSpeed': _0x38597c, 'density': Math.max(0.01, _0x550d48), 'hueShift': _0x566082, 'disableAnimation': _0x55ba74, 'speed': _0x7886e2, 'mouseInteraction': _0x591744, 'glowIntensity': Math.max(0, _0x2739db), 'saturation': Math.max(0, _0x2b228c), 'mouseRepulsion': _0x402d66, 'repulsionStrength': _0x5cc7af, 'twinkleIntensity': u(_0x368788, 0, 1), 'rotationSpeed': _0x5037e4, 'autoCenterRepulsion': Math.max(0, _0x89eebb), 'transparent': _0x50aa5f, 'lightMode': _0x5eca07, 'palette': _0x4cc6e9, 'starSize': Math.max(0, _0x3d8d00), 'flareIntensity': Math.max(0, _0x5ec0e3), 'layers': u(Math.round(_0x8d40d1), 2, a), 'reverse': _0xb7bb90 === 'backward', 'clickWarp': _0x2198c6, 'intro': _0x5e7bc6, 'backgroundColor': _0x2d3ec9, 'opacity': u(_0x363fc7, 0, 1), 'dpr': _0x3af5d7
  }, _0x51c7ef = (0, r.useRef)(_0x4275ed);
  return _0x51c7ef.current = _0x4275ed, (0, r.useEffect)(() => {
    const _0x1b5415 = {
      'tqQzC': function(_0x1d19f2, _0x206b8e) {
        return _0x1d19f2 / _0x206b8e;
      }, 'FbJsg': function(_0x19cee9, _0x3bf286) {
        return _0x19cee9 >= _0x3bf286;
      }, 'WSiEG': function(_0x4d53a9, _0x50e178) {
        return _0x4d53a9 <= _0x50e178;
      }
    };
    let _0x5bc37c = _0x47ae0a.current, _0x4f5cd9 = _0x7bf45f.current, _0x34f85d = _0x4f5cd9?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x5bc37c || !_0x4f5cd9 || !_0x34f85d) return;
    let _0x41c064 = _0x34f85d.getExtension('KHR_parallel' + '_shader_comp' + 'ile'), _0x322d54 = new Map(), _0x1a1f04 = (_0x5de72a, _0x9e035e, _0x47b724) => {
      let _0x36cb54 = d(_0x5de72a, _0x9e035e, _0x47b724), _0x2b998b = _0x322d54.get(_0x36cb54);
      return _0x2b998b || (_0x2b998b = {
        'program': f(_0x34f85d, _0x5de72a, _0x9e035e, _0x47b724), 'linked': null, 'done': !1
      }, _0x322d54.set(_0x36cb54, _0x2b998b)), _0x2b998b;
    }, _0x57c74 = (_0x462bcc, _0x311fb7, _0x5c3fcd, _0x591437) => {
      let _0x2b1b60 = _0x1a1f04(_0x462bcc, _0x311fb7, _0x5c3fcd);
      if (!_0x2b1b60.done && _0x2b1b60.program) {
        if (!_0x591437 && _0x41c064 && !_0x34f85d['getProgramPa' + 'rameter'](_0x2b1b60.program, _0x41c064['COMPLETION_S' + 'TATUS_KHR'])) return null;
        _0x2b1b60.linked = p(_0x34f85d, _0x2b1b60.program), _0x2b1b60.done = !0;
      }
      return _0x2b1b60.linked;
    }, _0x378837 = _0x51c7ef.current;
    if (!_0x5f14a6.olQDs(_0x57c74, _0x378837.palette.length > 0, !1, !1, !0)) {
      _0x322d54.forEach(_0x29cca4 => _0x29cca4.program && _0x34f85d['deleteProgra' + 'm'](_0x29cca4.program));
      return;
    }
    let _0x4bee4a = _0x34f85d.createBuffer(), _0x17865e = _0x34f85d['createVertex' + 'Array']();
    _0x34f85d['bindVertexAr' + 'ray'](_0x17865e), _0x34f85d.bindBuffer(_0x34f85d.ARRAY_BUFFER, _0x4bee4a), _0x34f85d.bufferData(_0x34f85d.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x34f85d.STATIC_DRAW), _0x34f85d['enableVertex' + 'AttribArray'](0), _0x34f85d['vertexAttrib' + 'Pointer'](0, 2, _0x34f85d.FLOAT, !1, 0, 0);
    let _0x9df7a4 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x3b48b1 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x2db8b6 = new Map(), _0xbcebf5 = (_0x62a884, _0x3487f4) => {
      if (!_0x62a884) return _0x3487f4;
      let _0x956913 = String(_0x62a884);
      if (_0x2db8b6.has(_0x956913)) return _0x2db8b6.get(_0x956913);
      let _0x5221d0 = _0x3487f4;
      if (_0x9df7a4) {
        _0x9df7a4.clearRect(0, 0, 1, 1), _0x9df7a4.fillStyle = '#000000', _0x9df7a4.fillStyle = _0x956913, _0x9df7a4.fillRect(0, 0, 1, 1);
        let[_0x413b6d, _0xfe696c, _0x2e5e21] = _0x9df7a4.getImageData(0, 0, 1, 1).data;
        _0x5221d0 = [_0x413b6d / 255, _0xfe696c / 255, _0x1b5415.tqQzC(_0x2e5e21, 255)];
      }
      return _0x2db8b6.set(_0x956913, _0x5221d0), _0x5221d0;
    }, _0x5d47c8 = new Float32Array(12), _0x124549 = {
      'x': 0.5, 'y': 0.5, 'inside': !1
    }, _0x23ef01 = {
      'time': 0, 'gloss': 0, 'depth': 0, 'angle': 0, 'mx': 0.5, 'my': 0.5, 'active': 0, 'boost': 0, 'reveal': _0x51c7ef.current.intro && !_0x3b48b1 ? 0: 1
    }, _0x5355a1 = 0, _0x21889f = 0, _0x40f4ae = !0, _0x5f5379 = () => {
      let _0x5a9aea = _0x51c7ef.current;
      _0x5a9aea.palette.forEach((_0x50f9bf, _0x2e3edb) => _0x5d47c8.set(_0xbcebf5(_0x50f9bf, [1, 1, 1]), _0x2e3edb * 3));
      let _0x2aaeea = _0x5a9aea.lightMode ? _0x5a9aea.transparent ? 3: 2: +!!_0x5a9aea.transparent, _0x2760e8 = _0xbcebf5(_0x5a9aea['backgroundCo' + 'lor'], _0x5a9aea.lightMode ? [1, 1, 1]: [0, 0, 0]), _0x1d7d19 = _0x23ef01.reveal, _0xa19962 = _0x5a9aea.palette.length > 0, _0x5e8621 = _0x5a9aea['autoCenterRe' + 'pulsion'] > 0 || _0x5a9aea['mouseRepulsi' + 'on'] && _0x5a9aea['repulsionStr' + 'ength'] > 0 && _0x23ef01.active > 0, _0x50bfd2 = _0x23ef01.boost > 0, _0x5062a1 = _0x57c74(_0xa19962, !1, !1, !0);
      if (!_0x5062a1) return;
      let _0x8c67f1 = (_0x5e8621 || _0x50bfd2 ? _0x5f14a6.olQDs(_0x57c74, _0xa19962, _0x5e8621, _0x50bfd2, !1): null) ?? _0x5062a1, _0x128d6f = _0x8c67f1.uniforms;
      _0x34f85d.viewport(0, 0, _0x4f5cd9.width, _0x4f5cd9.height), _0x34f85d.useProgram(_0x8c67f1.program), _0x34f85d['bindVertexAr' + 'ray'](_0x17865e), _0x34f85d.uniform1f(_0x128d6f.uTime, _0x23ef01.time), _0x34f85d.uniform2f(_0x128d6f.uResolution, _0x4f5cd9.width, _0x4f5cd9.height), _0x34f85d.uniform2f(_0x128d6f.uFocal, _0x5a9aea.focal[0], _0x5a9aea.focal[1]), _0x34f85d.uniform2f(_0x128d6f.uRotation, _0x5a9aea.rotation[0], _0x5a9aea.rotation[1]), _0x34f85d.uniform1f(_0x128d6f.uGloss, _0x23ef01.gloss), _0x34f85d.uniform1f(_0x128d6f.uDepth, _0x23ef01.depth), _0x34f85d.uniform1f(_0x128d6f.uDensity, _0x5a9aea.density), _0x34f85d.uniform1f(_0x128d6f.uHueShift, _0x5a9aea.hueShift), _0x34f85d.uniform1f(_0x128d6f.uSpeed, _0x5a9aea.speed), _0x34f85d.uniform2f(_0x128d6f.uMouse, _0x23ef01.mx, _0x23ef01.my);
      let _0x4d8d52 = 1 + _0x23ef01.boost * 5;
      _0x34f85d.uniform1f(_0x128d6f.uStarGlow, 0.05 * _0x5a9aea['glowIntensit' + 'y'] * _0x5a9aea.starSize / _0x5f14a6.SIRhH(_0x4d8d52, 0.6)), _0x34f85d.uniform1f(_0x128d6f.uFlareGain, _0x5a9aea['glowIntensit' + 'y'] * _0x5a9aea['flareIntensi' + 'ty']), _0x34f85d.uniform1f(_0x128d6f.uSquash, 1 - 1 / _0x5f14a6.TkIrY(_0x4d8d52, _0x4d8d52)), _0x34f85d.uniform1f(_0x128d6f.uSaturation, _0x5a9aea.saturation), _0x34f85d.uniform1f(_0x128d6f['uMouseRepuls' + 'ion'], +!!_0x5a9aea['mouseRepulsi' + 'on']), _0x34f85d.uniform1f(_0x128d6f['uTwinkleInte' + 'nsity'], _0x5a9aea['twinkleInten' + 'sity']), _0x34f85d.uniform1f(_0x128d6f['uRotationAng' + 'le'], _0x23ef01.angle), _0x34f85d.uniform1f(_0x128d6f['uRepulsionSt' + 'rength'], _0x5a9aea['repulsionStr' + 'ength']), _0x34f85d.uniform1f(_0x128d6f['uMouseActive' + 'Factor'], _0x23ef01.active), _0x34f85d.uniform1f(_0x128d6f['uAutoCenterR' + 'epulsion'], _0x5a9aea['autoCenterRe' + 'pulsion']), _0x34f85d.uniform1i(_0x128d6f.uLayers, _0x5a9aea.layers), _0x34f85d.uniform3fv(_0x128d6f.uColors, _0x5d47c8), _0x34f85d.uniform1i(_0x128d6f.uColorCount, _0x5a9aea.palette.length), _0x34f85d.uniform1f(_0x128d6f.uWarp, _0x23ef01.boost);
      let _0x4e23b1 = Math.min(1, _0x1d7d19 / 0.35);
      _0x34f85d.uniform1f(_0x128d6f.uReveal, _0x4e23b1 * _0x4e23b1 * (3 - 2 * _0x4e23b1)), _0x34f85d.uniform1f(_0x128d6f.uMode, _0x2aaeea), _0x34f85d.uniform3fv(_0x128d6f.uBackground, _0x2760e8), _0x34f85d.uniform1f(_0x128d6f.uOpacity, _0x5a9aea.opacity), _0x34f85d.drawArrays(_0x34f85d.TRIANGLES, 0, 3);
    }, _0x3528ef = _0xd45d71 => {
      if (_0x5355a1 = 0, !_0x40f4ae || document.hidden) return;
      let _0x3b93e4 = _0x51c7ef.current, _0x73692b = _0x21889f ? u((_0xd45d71 - _0x21889f) / 1000, 0.0005, 0.05): 1 / 60;
      _0x21889f = _0xd45d71;
      let _0x768807 = _0x3b93e4['disableAnima' + 'tion'] || _0x3b48b1 ? 0: 1;
      _0x3b93e4.intro && !_0x3b48b1 && _0x23ef01.reveal < 1 ? (_0x23ef01.reveal = Math.min(1, _0x5f14a6.tDiXO(_0x23ef01.reveal, _0x5f14a6.npEwT(_0x73692b, s))), _0x23ef01.boost = Math.max(_0x23ef01.boost, (1 - _0x23ef01.reveal)**2 * 1.4)): (!_0x3b93e4.intro || _0x3b48b1) && (_0x23ef01.reveal = 1);
      let _0x2c73f8 = _0x3b93e4.starSpeed / 10 * (_0x3b93e4.reverse ? -1: 1);
      _0x23ef01.time += _0x73692b * _0x768807, _0x23ef01.gloss += _0x73692b * _0x2c73f8 * _0x768807, _0x23ef01.depth += _0x5f14a6.XMTtE(_0x5f14a6.Obrhe(_0x73692b, _0x2c73f8), _0x3b93e4.speed) * _0x768807 * (1 + _0x23ef01.boost * 14), _0x23ef01.angle += _0x5f14a6.MuVSQ(_0x73692b, _0x3b93e4['rotationSpee' + 'd']) * _0x768807, _0x23ef01.boost *= Math.exp(-_0x73692b * 1.3), _0x23ef01.boost < 0.001 && (_0x23ef01.boost = 0);
      let _0xed0440 = _0x5f14a6.HQwEI(1, Math.exp(-_0x73692b / 0.325)), _0x1440e8 = _0x3b93e4['mouseInterac' + 'tion'] && _0x124549.inside && !_0x3b48b1;
      _0x1440e8 && (_0x23ef01.mx += (_0x124549.x - _0x23ef01.mx) * _0xed0440, _0x23ef01.my += (_0x124549.y - _0x23ef01.my) * _0xed0440);
      let _0x30d846 = +!!_0x1440e8;
      _0x23ef01.active += _0x5f14a6.KDCBI(_0x30d846, _0x23ef01.active) * _0xed0440, Math.abs(_0x5f14a6.FTxvL(_0x30d846, _0x23ef01.active)) < 0.001 && (_0x23ef01.active = _0x30d846), _0x5f5379(), _0x768807 > 0 || _0x5f14a6.wivsr(_0x23ef01.boost, 0) || _0x23ef01.active !== _0x30d846 || _0x23ef01.reveal < 1 ? _0x5355a1 = requestAnimationFrame(_0x3528ef): _0x21889f = 0;
    }, _0x3b9653 = () => {
      !_0x5355a1 && _0x40f4ae && !document.hidden && (_0x5355a1 = requestAnimationFrame(_0x3528ef));
    }, _0x2c8c99 = () => {
      let _0x4a97f8 = _0x51c7ef.current, _0x71b305 = Math.max(1, _0x5bc37c.clientWidth), _0x45712d = Math.max(1, _0x5bc37c.clientHeight), _0x2b6979 = Math.min(_0x4a97f8.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x4f5cd9.width = Math.max(1, Math.round(_0x71b305 * _0x2b6979)), _0x4f5cd9.height = Math.max(1, Math.round(_0x45712d * _0x2b6979)), _0x5f5379(), _0x3b9653();
    }, _0x4ed058 = _0x101e60 => {
      let _0x1b3128 = _0x5bc37c['getBoundingC' + 'lientRect'](), _0x12e102 = _0x101e60.clientX - _0x1b3128.left, _0x48db14 = _0x101e60.clientY - _0x1b3128.top;
      _0x124549.inside = _0x12e102 >= 0 && _0x1b5415.FbJsg(_0x48db14, 0) && _0x1b5415.WSiEG(_0x12e102, _0x1b3128.width) && _0x48db14 <= _0x1b3128.height, _0x124549.x = _0x12e102 / Math.max(1, _0x1b3128.width), _0x124549.y = 1 - _0x1b5415.tqQzC(_0x48db14, Math.max(1, _0x1b3128.height));
    }, _0x5bf8d9 = _0x20789d => {
      _0x4ed058(_0x20789d), _0x3b9653();
    }, _0x59a6ed = _0x557e82 => {
      let _0x30345e = _0x51c7ef.current;
      _0x5f14a6.DdKOk(_0x4ed058, _0x557e82), _0x124549.inside && _0x30345e.clickWarp && !_0x3b48b1 && (_0x23ef01.boost = Math.min(1.6, _0x23ef01.boost + 1), _0x5f14a6.zVMXf(_0x3b9653));
    }, _0x27d62d = _0x16aeb2 => {
      _0x16aeb2.pointerType !== 'mouse' && (_0x124549.inside = !1);
    }, _0x4d1bbf = () => {
      _0x124549.inside = !1;
    }, _0x2a5549 = () => {
      _0x21889f = 0, _0x3b9653();
    }, _0x1608e5 = new ResizeObserver(_0x2c8c99);
    _0x1608e5.observe(_0x5bc37c);
    let _0x14fe17 = new IntersectionObserver(_0x2988ef => {
      _0x40f4ae = _0x2988ef.some(_0x346d4d => _0x346d4d['isIntersecti' + 'ng']), _0x40f4ae && (_0x21889f = 0, _0x3b9653());
    });
    _0x14fe17.observe(_0x5bc37c), window['addEventList' + 'ener']('pointermove', _0x5bf8d9, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x59a6ed, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x27d62d, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x27d62d, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x4d1bbf), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x2a5549), _0x2c8c99();
    let _0x5de6e0 = _0x378837['autoCenterRe' + 'pulsion'] > 0 || _0x378837['mouseInterac' + 'tion'] && _0x378837['mouseRepulsi' + 'on'], _0x166f30 = _0x378837.palette.length > 0;
    (_0x378837.clickWarp || _0x378837.intro) && _0x1a1f04(_0x166f30, !1, !0), _0x5de6e0 && _0x1a1f04(_0x166f30, !0, !1), _0x5de6e0 && _0x378837.clickWarp && _0x1a1f04(_0x166f30, !0, !0);
    let _0x5d2790 = _0x51c7ef.current.dpr;
    return _0x5ae2c3.current = () => {
      let _0x24e7ee = _0x51c7ef.current;
      if (_0x24e7ee.dpr !== _0x5d2790) {
        _0x5d2790 = _0x24e7ee.dpr, _0x2c8c99();
        return;
      }
      _0x5355a1 || _0x5f5379(), _0x3b9653();
    }, () => {
      cancelAnimationFrame(_0x5355a1), _0x5ae2c3.current = null, _0x1608e5.disconnect(), _0x14fe17.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x5bf8d9), window['removeEventL' + 'istener']('pointerdown', _0x59a6ed), window['removeEventL' + 'istener']('pointerup', _0x27d62d), window['removeEventL' + 'istener']('pointercance' + 'l', _0x27d62d), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x4d1bbf), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x2a5549), _0x322d54.forEach(_0x34f3b8 => _0x34f3b8.program && _0x34f85d['deleteProgra' + 'm'](_0x34f3b8.program)), _0x34f85d.deleteBuffer(_0x4bee4a), _0x34f85d['deleteVertex' + 'Array'](_0x17865e), _0x34f85d.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x5ae2c3.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x47ae0a, 'className': 'galaxy-conta' + 'iner' + (_0x33f931 ? ' ' + _0x33f931: ''), 'style': _0x3e000a, ..._0x13e452, 'children': (0, i.jsx)(_0x544d90, {
      'canvasRef': _0x7bf45f, 'className': 'galaxy-canva' + 's'
    })
  });
};
export {
  m as default
};

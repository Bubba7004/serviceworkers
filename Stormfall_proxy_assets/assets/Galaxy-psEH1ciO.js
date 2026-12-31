import {
  i as _0x100960, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x26b126
}
from './shell-DFEDs_Hm.js';
var r = _0x100960(), i = t(), a = 8, o = 4, s = 2.2, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform floa' + 't uTime;\nuni' + 'form vec2 uR' + 'esolution;\nu' + 'niform vec2 ' + 'uFocal;\nunif' + 'orm vec2 uRo' + 'tation;\nunif' + 'orm float uG' + 'loss;\nunifor' + 'm float uDep' + 'th;\nuniform ' + 'float uDensi' + 'ty;\nuniform ' + 'float uHueSh' + 'ift;\nuniform' + ' float uSpee' + 'd;\nuniform v' + 'ec2 uMouse;\n' + 'uniform floa' + 't uStarGlow;' + '\nuniform flo' + 'at uFlareGai' + 'n;\nuniform f' + 'loat uSquash' + ';\nuniform fl' + 'oat uSaturat' + 'ion;\nuniform' + ' float uMous' + 'eRepulsion;\n' + 'uniform floa' + 't uTwinkleIn' + 'tensity;\nuni' + 'form float u' + 'RotationAngl' + 'e;\nuniform f' + 'loat uRepuls' + 'ionStrength;' + '\nuniform flo' + 'at uMouseAct' + 'iveFactor;\nu' + 'niform float' + ' uAutoCenter' + 'Repulsion;\nu' + 'niform int u' + 'Layers;\nunif' + 'orm vec3 uCo' + 'lors[' + o + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'float uWarp;' + '\nuniform flo' + 'at uReveal;\n' + 'uniform floa' + 't uMode;\nuni' + 'form vec3 uB' + 'ackground;\nu' + 'niform float' + ' uOpacity;\no' + 'ut vec4 outC' + 'olor;\n\n#defi' + 'ne STAR_COLO' + 'R_CUTOFF 0.2' + '\n#define MAT' + '45 mat2(0.70' + '71, -0.7071,' + ' 0.7071, 0.7' + '071)\n#define' + ' PERIOD 3.0\n' + '\nfloat Hash2' + '1(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nf' + 'loat tri(flo' + 'at x) {\n  re' + 'turn abs(fra' + 'ct(x) * 2.0 ' + '- 1.0);\n}\n\nf' + 'loat tris(fl' + 'oat x) {\n  f' + 'loat t = fra' + 'ct(x);\n  ret' + 'urn 1.0 - sm' + 'oothstep(0.0' + ', 1.0, abs(2' + '.0 * t - 1.0' + '));\n}\n\nfloat' + ' trisn(float' + ' x) {\n  floa' + 't t = fract(' + 'x);\n  return' + ' 2.0 * (1.0 ' + '- smoothstep' + '(0.0, 1.0, a' + 'bs(2.0 * t -' + ' 1.0))) - 1.' + '0;\n}\n\nvec3 h' + 'sv2rgb(vec3 ' + 'c) {\n  vec4 ' + 'K = vec4(1.0' + ', 2.0 / 3.0,' + ' 1.0 / 3.0, ' + '3.0);\n  vec3' + ' p = abs(fra' + 'ct(c.xxx + K' + '.xyz) * 6.0 ' + '- K.www);\n  ' + 'return c.z *' + ' mix(K.xxx, ' + 'clamp(p - K.' + 'xxx, 0.0, 1.' + '0), c.y);\n}\n' + '\nfloat Star(' + 'vec2 uv, flo' + 'at flare, ve' + 'c2 radial, f' + 'loat invReac' + 'h) {\n#ifdef ' + 'WARP\n  float' + ' along = dot' + '(uv, radial)' + ';\n  float d ' + '= sqrt(max(d' + 'ot(uv, uv) -' + ' uSq' + ('uash * along' + ' * along, 0.' + '0));\n#else\n ' + ' float d = l' + 'ength(uv);\n#' + 'endif\n  floa' + 't m = uStarG' + 'low / d;\n  f' + 'loat rays = ' + 'smoothstep(0' + '.0, 1.0, 1.0' + ' - abs(uv.x ' + '* uv.y * 100' + '0.0));\n  m +' + '= rays * fla' + 're * uFlareG' + 'ain;\n  uv *=' + ' MAT45;\n  ra' + 'ys = smooths' + 'tep(0.0, 1.0' + ', 1.0 - abs(' + 'uv.x * uv.y ' + '* 1000.0));\n' + '  m += rays ' + '* 0.3 * flar' + 'e * uFlareGa' + 'in;\n  m *= s' + 'moothstep(1.' + '0, 0.2, d * ' + 'invReach);\n#' + 'ifdef WARP\n ' + ' m *= mix(1.' + '0, smoothste' + 'p(1.0, 0.55,' + ' length(uv) ' + '* invReach),' + ' min(uWarp *' + ' 4.0, 1.0));' + '\n#endif\n  re' + 'turn m;\n}\n\nv' + 'ec3 StarLaye' + 'r(vec2 uv, v' + 'ec2 radial, ' + 'vec2 repelAt' + ', float push' + 'Cells, float' + ' spread) {\n ' + ' vec3 col = ' + 'vec3(0.0);\n ' + ' vec2 gv = f' + 'ract(uv) - 0' + '.5;\n  vec2 i' + 'd = floor(uv' + ');\n  for (in' + 't y = -1; y ' + '<= 1; y++) {' + '\n    for (in' + 't x = -1; x ' + '<= 1; x++) {' + '\n      vec2 ' + 'offset = vec' + '2(float(x), ' + 'float(y));\n ' + '     vec2 si' + ' = id + offs' + 'et;\n      fl' + 'oat seed = H' + 'ash21(si);\n ' + '     float s' + 'ize = fract(' + 'seed * 345.3' + '2);\n      fl' + 'oat glossLoc' + 'al = tri(uGl' + 'oss / (PERIO' + 'D * seed + 1' + '.0));\n      ' + 'float flareS' + 'ize = smooth' + 'step(0.9, 1.' + '0, size) * g' + 'lossLocal;\n\n' + '#ifdef PALET' + 'TE\n ') + ('     float p' + 'ick = Hash21' + '(si + 7.0) *' + ' float(uColo' + 'rCount);\n   ' + '   vec3 base' + ' = uColors[i' + 'nt(min(floor' + '(pick), floa' + 't(uColorCoun' + 't - 1)))];\n#' + 'else\n      f' + 'loat red = s' + 'moothstep(ST' + 'AR_COLOR_CUT' + 'OFF, 1.0, Ha' + 'sh21(si + 1.' + '0)) + STAR_C' + 'OLOR_CUTOFF;' + '\n      float' + ' blu = smoot' + 'hstep(STAR_C' + 'OLOR_CUTOFF,' + ' 1.0, Hash21' + '(si + 3.0)) ' + '+ STAR_COLOR' + '_CUTOFF;\n   ' + '   float grn' + ' = min(red, ' + 'blu) * seed;' + '\n      vec3 ' + 'base = vec3(' + 'red, grn, bl' + 'u);\n      fl' + 'oat hue = at' + 'an(base.g - ' + 'base.r, base' + '.b - base.r)' + ' / (2.0 * 3.' + '14159) + 0.5' + ';\n      hue ' + '= fract(hue ' + '+ uHueShift ' + '/ 360.0);\n  ' + '    float sa' + 't = length(b' + 'ase - vec3(d' + 'ot(base, vec' + '3(0.299, 0.5' + '87, 0.114)))' + ') * uSaturat' + 'ion;\n      f' + 'loat val = m' + 'ax(max(base.' + 'r, base.g), ' + 'base.b);\n   ' + '   base = hs' + 'v2rgb(vec3(h' + 'ue, sat, val' + '));\n#endif\n\n' + '      vec2 p' + 'ad = vec2(tr' + 'is(seed * 34' + '.0 + uTime *' + ' uSpeed / 10' + '.0), tris(se' + 'ed * 38.0 + ' + 'uTime * uSpe' + 'ed / 30.0)) ' + '- 0.5;\n     ' + ' vec2 shift ' + '= vec2(0.0);' + '\n      float' + ' invReach = ' + '1.0;\n#ifdef ' + 'REPEL\n      ' + 'vec2 away = ' + 'si + 0.5 + p' + 'ad - repelAt' + ';\n      floa' + 't dist = len' + 'gth(away);\n ' + '     float q' + ' = d') + ('ist * spread' + ';\n      floa' + 't cells = pu' + 'shCells * ex' + 'p(-q * q);\n ' + '     float m' + 'oved = cells' + ' * inversesq' + 'rt(1.0 + cel' + 'ls * cells *' + ' 2.78);\n    ' + '  shift = aw' + 'ay * (moved ' + '/ max(dist, ' + '0.0001));\n  ' + '    invReach' + ' = 1.0 / (1.' + '0 - moved);\n' + '#endif\n     ' + ' float star ' + '= Star(gv - ' + 'offset - pad' + ' - shift, fl' + 'areSize, rad' + 'ial, invReac' + 'h);\n      fl' + 'oat twinkle ' + '= trisn(uTim' + 'e * uSpeed +' + ' seed * 6.28' + '31) * 0.5 + ' + '1.0;\n      t' + 'winkle = mix' + '(1.0, twinkl' + 'e, uTwinkleI' + 'ntensity);\n ' + '     col += ' + 'star * twink' + 'le * size * ' + 'base;\n    }\n' + '  }\n  return' + ' col;\n}\n\nvoi' + 'd main() {\n ' + ' vec2 focalP' + 'x = uFocal *' + ' uResolution' + ';\n  vec2 uv ' + '= (gl_FragCo' + 'ord.xy - foc' + 'alPx) / uRes' + 'olution.y;\n ' + ' vec2 mouseN' + 'orm = uMouse' + ' - vec2(0.5)' + ';\n\n  vec2 re' + 'pelAt = vec2' + '(0.0);\n  flo' + 'at strength ' + '= 0.0;\n  flo' + 'at push = 0.' + '0;\n  if (uAu' + 'toCenterRepu' + 'lsion > 0.0)' + ' {\n    stren' + 'gth = uAutoC' + 'enterRepulsi' + 'on;\n    push' + ' = strength ' + '* 0.05;\n  } ' + 'else if (uMo' + 'useRepulsion' + ' > 0.5) {\n  ' + '  repelAt = ' + '(uMouse * uR' + 'esolution - ' + 'focalPx) / u' + 'Resolution.y' + ';\n    streng' + 'th = max(uRe' + 'pulsionStren' + 'gth, 0.0);\n ' + '   push = st' + 'rength * 0.0' + '5 * ') + ('uMouseActive' + 'Factor;\n  } ' + 'else {\n    u' + 'v += mouseNo' + 'rm * 0.1 * u' + 'MouseActiveF' + 'actor;\n  }\n ' + ' float radiu' + 's = 0.16 + 0' + '.04 * streng' + 'th;\n\n  vec2 ' + 'radial = len' + 'gth(uv) > 0.' + '0001 ? norma' + 'lize(uv) : v' + 'ec2(1.0, 0.0' + ');\n  float a' + 'ngle = uRota' + 'tionAngle;\n ' + ' uv = mat2(c' + 'os(angle), -' + 'sin(angle), ' + 'sin(angle), ' + 'cos(angle)) ' + '* uv;\n  uv =' + ' mat2(uRotat' + 'ion.x, -uRot' + 'ation.y, uRo' + 'tation.y, uR' + 'otation.x) *' + ' uv;\n  radia' + 'l = mat2(cos' + '(angle), -si' + 'n(angle), si' + 'n(angle), co' + 's(angle)) * ' + 'radial;\n  ra' + 'dial = mat2(' + 'uRotation.x,' + ' -uRotation.' + 'y, uRotation' + '.y, uRotatio' + 'n.x) * radia' + 'l;\n  repelAt' + ' = mat2(cos(' + 'angle), -sin' + '(angle), sin' + '(angle), cos' + '(angle)) * r' + 'epelAt;\n  re' + 'pelAt = mat2' + '(uRotation.x' + ', -uRotation' + '.y, uRotatio' + 'n.y, uRotati' + 'on.x) * repe' + 'lAt;\n\n  vec3' + ' col = vec3(' + '0.0);\n  floa' + 't layers = f' + 'loat(uLayers' + ');\n  for (in' + 't k = 0; k <' + ' ')) + a + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'i = float(k)' + ' / layers;\n ' + '   float dep' + 'th = fract(i' + ' + uDepth);\n' + '    float sc' + 'ale = mix(20' + '.0 * uDensit' + 'y, 0.5 * uDe' + 'nsity, depth' + ');\n    float' + ' fade = dept' + 'h * smoothst' + 'ep(1.0, 0.9,' + ' depth);\n   ' + ' vec2 offset' + ' = vec2(i * ' + '453.32);\n   ' + ' col += Star' + 'Layer(uv * s' + 'cale + offse' + 't, radial, r' + 'epelAt * sca' + 'le + offset,' + ' push * scal' + 'e, 1.0 / (sc' + 'ale * radius' + ')) * fade;\n ' + ' }\n  col *= ' + 'uReveal;\n\n  ' + 'if (uMode > ' + '1.5) {\n    v' + 'ec3 lit = co' + 'l * smoothst' + 'ep(0.0, 0.3,' + ' length(col)' + ');\n    float' + ' energy = ma' + 'x(max(lit.r,' + ' lit.g), lit' + '.b);\n    vec' + '3 tint = lit' + ' / max(energ' + 'y, 0.0001);\n' + '    vec3 ink' + ' = tint * (0' + '.16 / max(do' + 't(tint, vec3' + '(0.2126, 0.7' + '152, 0.0722)' + '), 0.16));\n ' + '   float cov' + 'erage = pow(' + 'min(energy *' + ' 1.3, 1.0), ' + '1.3) * 0.92 ' + '* uOpacity;\n' + '    outColor' + ' = uMode > 2' + '.5 ? vec4(in' + 'k * coverage' + ', coverage) ' + ': vec4(mix(u' + 'Background, ' + 'ink, coverag' + 'e), 1.0);\n  ' + '} else if (u' + 'Mode > 0.5) ' + '{\n    float ' + 'alpha = min(' + 'smoothstep(0' + '.0, 0.3, len' + 'gth(col)), 1' + '.0) * uOpaci' + 'ty;\n    outC' + 'olor = vec4(' + 'col * alpha,' + ' alpha);\n  }' + ' else {\n    ' + 'outC' + ('olor = vec4(' + 'mix(uBackgro' + 'und, col, uO' + 'pacity), 1.0' + ');\n  }\n}')), u = (_0x262f12, _0x4b7ba5, _0x2ee197) => Math.min(_0x2ee197, Math.max(_0x4b7ba5, _0x262f12)), d = (_0x3f8e6e, _0x523c71, _0x5ea83f) => (_0x3f8e6e ? 4: 0) + (_0x523c71 ? 2: 0) + +!!_0x5ea83f, f = (_0x1896c5, _0x52b59e, _0x59c480, _0x43fcf7) => {
  const _0x32a9c5 = {
    'idWhA': function(_0x2cb473, _0x50a014) {
      return _0x2cb473 || _0x50a014;
    }
  };
  let _0x3195ad = '' + (_0x52b59e ? '#define PALE' + 'TTE\n': '') + (_0x59c480 ? '#define REPE' + 'L\n': '') + (_0x43fcf7 ? '#define WARP' + '\n': ''), _0x17a09e = _0x1896c5['createProgra' + 'm'](), _0x1594cf = _0x1896c5.createShader(_0x1896c5['VERTEX_SHADE' + 'R']), _0x2bbc45 = _0x1896c5.createShader(_0x1896c5['FRAGMENT_SHA' + 'DER']);
  return _0x32a9c5.idWhA(!_0x17a09e, !_0x1594cf) || !_0x2bbc45 ? null: (_0x1896c5.shaderSource(_0x1594cf, c), _0x1896c5.shaderSource(_0x2bbc45, l.replace('\n', '\n' + _0x3195ad)), _0x1896c5['compileShade' + 'r'](_0x1594cf), _0x1896c5['compileShade' + 'r'](_0x2bbc45), _0x1896c5.attachShader(_0x17a09e, _0x1594cf), _0x1896c5.attachShader(_0x17a09e, _0x2bbc45), _0x1896c5['bindAttribLo' + 'cation'](_0x17a09e, 0, 'aPosition'), _0x1896c5.linkProgram(_0x17a09e), _0x1896c5.deleteShader(_0x1594cf), _0x1896c5.deleteShader(_0x2bbc45), _0x17a09e);
}, p = (_0x3cb5e8, _0xfc4879) => {
  if (!_0x3cb5e8['getProgramPa' + 'rameter'](_0xfc4879, _0x3cb5e8.LINK_STATUS)) return null;
  let _0x459381 = {}, _0x10ad52 = _0x3cb5e8['getProgramPa' + 'rameter'](_0xfc4879, _0x3cb5e8['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x1d07ff = 0; _0x1d07ff < _0x10ad52; _0x1d07ff++) {
    let _0x284747 = _0x3cb5e8['getActiveUni' + 'form'](_0xfc4879, _0x1d07ff);
    _0x284747 && (_0x459381[_0x284747.name.replace('[0]', '')] = _0x3cb5e8['getUniformLo' + 'cation'](_0xfc4879, _0x284747.name));
  }
  return {
    'program': _0xfc4879, 'uniforms': _0x459381
  };
}, m = ({
  focal: _0x286bdc = [0.5, 0.5], rotation: _0x36b44c = [1, 0], starSpeed: _0x54b2f9 = 0.5, density: _0x56b01a = 1, hueShift: _0x1a56f8 = 140, disableAnimation: _0xfe900f = !1, speed: _0x41c446 = 1, mouseInteraction: _0x3b0d45 = !0, glowIntensity: _0x266462 = 0.3, saturation: _0x4dd833 = 0, mouseRepulsion: _0x454261 = !0, repulsionStrength: _0x5828a6 = 2, twinkleIntensity: _0x30eb76 = 0.3, rotationSpeed: _0x40cba0 = 0.1, autoCenterRepulsion: _0x4465da = 0, transparent: _0x4b11a0 = !0, lightMode: _0xfcd42d = !1, starColors: _0x48c117, starSize: _0x226214 = 1, flareIntensity: _0x284d6f = 1, layers: _0x3de79c = 4, direction: _0x9a5470 = 'forward', clickWarp: _0xb8c0d8 = !0, intro: _0x567f4a = !0, backgroundColor: _0x8ed6b3, opacity: _0x3b04c8 = 1, dpr: _0x5c0c9b, className: _0x352877 = '', style: _0xe56c42, ..._0x524c41
}) => {
  const _0x4853a8 = {
    'TdASe': function(_0x523676, _0x503ed1) {
      return _0x523676 / _0x503ed1;
    }, 'zKyfz': function(_0x100927, _0x2d8881) {
      return _0x100927 * _0x2d8881;
    }, 'KfsBJ': function(_0x56e2a7, _0x3ce3aa) {
      return _0x56e2a7 * _0x3ce3aa;
    }, 'VRHYj': function(_0x42ac56) {
      return _0x42ac56();
    }, 'JRoFp': function(_0x3addd0, _0xc80f63) {
      return _0x3addd0 > _0xc80f63;
    }, 'ziWvG': function(_0x2dd598, _0x4d719d) {
      return _0x2dd598 - _0x4d719d;
    }, 'XLUbO': function(_0x57eba1, _0x274aa5) {
      return _0x57eba1(_0x274aa5);
    }, 'zMcOr': function(_0x4a67e8) {
      return _0x4a67e8();
    }, 'hDuOv': function(_0x463fd9, _0x539321) {
      return _0x463fd9 > _0x539321;
    }, 'bLvsi': function(_0x1843ac, _0x16920d, _0x449c6b, _0x3eac07) {
      return _0x1843ac(_0x16920d, _0x449c6b, _0x3eac07);
    }
  };
  let _0x563234 = (0, r.useRef)(null), _0x119085 = (0, r.useRef)(null), _0x429590 = (0, r.useRef)(null), _0x11e15f = Array.isArray(_0x48c117) ? _0x48c117.filter(Boolean).slice(0, o): [], _0x3eac9d = {
    'focal': Array.isArray(_0x286bdc) ? _0x286bdc: [0.5, 0.5], 'rotation': Array.isArray(_0x36b44c) ? _0x36b44c: [1, 0], 'starSpeed': _0x54b2f9, 'density': Math.max(0.01, _0x56b01a), 'hueShift': _0x1a56f8, 'disableAnimation': _0xfe900f, 'speed': _0x41c446, 'mouseInteraction': _0x3b0d45, 'glowIntensity': Math.max(0, _0x266462), 'saturation': Math.max(0, _0x4dd833), 'mouseRepulsion': _0x454261, 'repulsionStrength': _0x5828a6, 'twinkleIntensity': u(_0x30eb76, 0, 1), 'rotationSpeed': _0x40cba0, 'autoCenterRepulsion': Math.max(0, _0x4465da), 'transparent': _0x4b11a0, 'lightMode': _0xfcd42d, 'palette': _0x11e15f, 'starSize': Math.max(0, _0x226214), 'flareIntensity': Math.max(0, _0x284d6f), 'layers': u(Math.round(_0x3de79c), 2, a), 'reverse': _0x9a5470 === 'backward', 'clickWarp': _0xb8c0d8, 'intro': _0x567f4a, 'backgroundColor': _0x8ed6b3, 'opacity': u(_0x3b04c8, 0, 1), 'dpr': _0x5c0c9b
  }, _0x81fb84 = (0, r.useRef)(_0x3eac9d);
  return _0x81fb84.current = _0x3eac9d, (0, r.useEffect)(() => {
    const _0x1cd3e2 = {
      'XUDWU': function(_0x1e5796, _0x1e3d1e) {
        return _0x1e5796 > _0x1e3d1e;
      }, 'oVMTV': function(_0x588d01, _0x4a6656, _0x367ee8, _0x24dc95, _0x11865c) {
        return _0x588d01(_0x4a6656, _0x367ee8, _0x24dc95, _0x11865c);
      }, 'ffTqv': function(_0x709f58, _0x3b5c3d) {
        return _0x709f58 * _0x3b5c3d;
      }, 'CvWFM': function(_0x470eb2, _0x37791f) {
        return _0x470eb2 - _0x37791f;
      }, 'pPPPl': function(_0x4094ea, _0x454591) {
        return _0x4853a8.TdASe(_0x4094ea, _0x454591);
      }, 'ufQHf': function(_0x28cde6, _0x3c7599) {
        return _0x28cde6 * _0x3c7599;
      }, 'ycZLL': function(_0x3445e7, _0x14b29d) {
        return _0x3445e7 >= _0x14b29d;
      }, 'PEsCR': function(_0x1d8f73, _0xff1d49) {
        return _0x4853a8.ziWvG(_0x1d8f73, _0xff1d49);
      }, 'pyDjr': function(_0x4bc523, _0x377cbd) {
        return _0x4bc523 / _0x377cbd;
      }, 'YzRoA': function(_0x25c1fc, _0x5ccb01) {
        return _0x4853a8.XLUbO(_0x25c1fc, _0x5ccb01);
      }, 'hogpt': function(_0x5341c8) {
        return _0x4853a8.zMcOr(_0x5341c8);
      }, 'ObjdQ': function(_0x9490c7) {
        return _0x9490c7();
      }
    };
    let _0x5a5672 = _0x563234.current, _0x53ba2f = _0x119085.current, _0x34c3ff = _0x53ba2f?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x5a5672 || !_0x53ba2f || !_0x34c3ff) return;
    let _0x320db1 = _0x34c3ff.getExtension('KHR_parallel' + '_shader_comp' + 'ile'), _0x4d50ba = new Map(), _0x25d498 = (_0x2a0df5, _0x47dd1b, _0x41e088) => {
      let _0x16beea = d(_0x2a0df5, _0x47dd1b, _0x41e088), _0x5735a4 = _0x4d50ba.get(_0x16beea);
      return _0x5735a4 || (_0x5735a4 = {
        'program': f(_0x34c3ff, _0x2a0df5, _0x47dd1b, _0x41e088), 'linked': null, 'done': !1
      }, _0x4d50ba.set(_0x16beea, _0x5735a4)), _0x5735a4;
    }, _0x296043 = (_0x41262c, _0x3589e2, _0x3114d0, _0x1be064) => {
      let _0x24f12e = _0x25d498(_0x41262c, _0x3589e2, _0x3114d0);
      if (!_0x24f12e.done && _0x24f12e.program) {
        if (!_0x1be064 && _0x320db1 && !_0x34c3ff['getProgramPa' + 'rameter'](_0x24f12e.program, _0x320db1['COMPLETION_S' + 'TATUS_KHR'])) return null;
        _0x24f12e.linked = p(_0x34c3ff, _0x24f12e.program), _0x24f12e.done = !0;
      }
      return _0x24f12e.linked;
    }, _0x30861c = _0x81fb84.current;
    if (!_0x296043(_0x30861c.palette.length > 0, !1, !1, !0)) {
      _0x4d50ba.forEach(_0x5076c4 => _0x5076c4.program && _0x34c3ff['deleteProgra' + 'm'](_0x5076c4.program));
      return;
    }
    let _0xcbe54f = _0x34c3ff.createBuffer(), _0x521b2f = _0x34c3ff['createVertex' + 'Array']();
    _0x34c3ff['bindVertexAr' + 'ray'](_0x521b2f), _0x34c3ff.bindBuffer(_0x34c3ff.ARRAY_BUFFER, _0xcbe54f), _0x34c3ff.bufferData(_0x34c3ff.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x34c3ff.STATIC_DRAW), _0x34c3ff['enableVertex' + 'AttribArray'](0), _0x34c3ff['vertexAttrib' + 'Pointer'](0, 2, _0x34c3ff.FLOAT, !1, 0, 0);
    let _0x5c46f2 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x32cdb7 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x16a3a0 = new Map(), _0x5e6947 = (_0x26bdf2, _0x4b0493) => {
      if (!_0x26bdf2) return _0x4b0493;
      let _0x25a9cc = String(_0x26bdf2);
      if (_0x16a3a0.has(_0x25a9cc)) return _0x16a3a0.get(_0x25a9cc);
      let _0x438f21 = _0x4b0493;
      if (_0x5c46f2) {
        _0x5c46f2.clearRect(0, 0, 1, 1), _0x5c46f2.fillStyle = '#000000', _0x5c46f2.fillStyle = _0x25a9cc, _0x5c46f2.fillRect(0, 0, 1, 1);
        let[_0xfc4d4c, _0x32da50, _0x52386d] = _0x5c46f2.getImageData(0, 0, 1, 1).data;
        _0x438f21 = [_0xfc4d4c / 255, _0x32da50 / 255, _0x52386d / 255];
      }
      return _0x16a3a0.set(_0x25a9cc, _0x438f21), _0x438f21;
    }, _0x1cc181 = new Float32Array(12), _0x2a6978 = {
      'x': 0.5, 'y': 0.5, 'inside': !1
    }, _0x2e73d2 = {
      'time': 0, 'gloss': 0, 'depth': 0, 'angle': 0, 'mx': 0.5, 'my': 0.5, 'active': 0, 'boost': 0, 'reveal': _0x81fb84.current.intro && !_0x32cdb7 ? 0: 1
    }, _0x3f15a1 = 0, _0x1a7684 = 0, _0x78477e = !0, _0xd99e08 = () => {
      let _0x8191f3 = _0x81fb84.current;
      _0x8191f3.palette.forEach((_0x3454b7, _0x12c88f) => _0x1cc181.set(_0x5e6947(_0x3454b7, [1, 1, 1]), _0x12c88f * 3));
      let _0x580530 = _0x8191f3.lightMode ? _0x8191f3.transparent ? 3: 2: +!!_0x8191f3.transparent, _0x50fe20 = _0x5e6947(_0x8191f3['backgroundCo' + 'lor'], _0x8191f3.lightMode ? [1, 1, 1]: [0, 0, 0]), _0x3c5e47 = _0x2e73d2.reveal, _0x467be0 = _0x8191f3.palette.length > 0, _0x1e2164 = _0x8191f3['autoCenterRe' + 'pulsion'] > 0 || _0x8191f3['mouseRepulsi' + 'on'] && _0x8191f3['repulsionStr' + 'ength'] > 0 && _0x1cd3e2.XUDWU(_0x2e73d2.active, 0), _0x4aa748 = _0x1cd3e2.XUDWU(_0x2e73d2.boost, 0), _0x52f0df = _0x1cd3e2.oVMTV(_0x296043, _0x467be0, !1, !1, !0);
      if (!_0x52f0df) return;
      let _0x192b88 = (_0x1e2164 || _0x4aa748 ? _0x296043(_0x467be0, _0x1e2164, _0x4aa748, !1): null) ?? _0x52f0df, _0x583b6b = _0x192b88.uniforms;
      _0x34c3ff.viewport(0, 0, _0x53ba2f.width, _0x53ba2f.height), _0x34c3ff.useProgram(_0x192b88.program), _0x34c3ff['bindVertexAr' + 'ray'](_0x521b2f), _0x34c3ff.uniform1f(_0x583b6b.uTime, _0x2e73d2.time), _0x34c3ff.uniform2f(_0x583b6b.uResolution, _0x53ba2f.width, _0x53ba2f.height), _0x34c3ff.uniform2f(_0x583b6b.uFocal, _0x8191f3.focal[0], _0x8191f3.focal[1]), _0x34c3ff.uniform2f(_0x583b6b.uRotation, _0x8191f3.rotation[0], _0x8191f3.rotation[1]), _0x34c3ff.uniform1f(_0x583b6b.uGloss, _0x2e73d2.gloss), _0x34c3ff.uniform1f(_0x583b6b.uDepth, _0x2e73d2.depth), _0x34c3ff.uniform1f(_0x583b6b.uDensity, _0x8191f3.density), _0x34c3ff.uniform1f(_0x583b6b.uHueShift, _0x8191f3.hueShift), _0x34c3ff.uniform1f(_0x583b6b.uSpeed, _0x8191f3.speed), _0x34c3ff.uniform2f(_0x583b6b.uMouse, _0x2e73d2.mx, _0x2e73d2.my);
      let _0x296fd5 = 1 + _0x2e73d2.boost * 5;
      _0x34c3ff.uniform1f(_0x583b6b.uStarGlow, _0x1cd3e2.ffTqv(0.05 * _0x8191f3['glowIntensit' + 'y'], _0x8191f3.starSize) / _0x296fd5**0.6), _0x34c3ff.uniform1f(_0x583b6b.uFlareGain, _0x1cd3e2.ffTqv(_0x8191f3['glowIntensit' + 'y'], _0x8191f3['flareIntensi' + 'ty'])), _0x34c3ff.uniform1f(_0x583b6b.uSquash, _0x1cd3e2.CvWFM(1, _0x1cd3e2.pPPPl(1, _0x296fd5 * _0x296fd5))), _0x34c3ff.uniform1f(_0x583b6b.uSaturation, _0x8191f3.saturation), _0x34c3ff.uniform1f(_0x583b6b['uMouseRepuls' + 'ion'], +!!_0x8191f3['mouseRepulsi' + 'on']), _0x34c3ff.uniform1f(_0x583b6b['uTwinkleInte' + 'nsity'], _0x8191f3['twinkleInten' + 'sity']), _0x34c3ff.uniform1f(_0x583b6b['uRotationAng' + 'le'], _0x2e73d2.angle), _0x34c3ff.uniform1f(_0x583b6b['uRepulsionSt' + 'rength'], _0x8191f3['repulsionStr' + 'ength']), _0x34c3ff.uniform1f(_0x583b6b['uMouseActive' + 'Factor'], _0x2e73d2.active), _0x34c3ff.uniform1f(_0x583b6b['uAutoCenterR' + 'epulsion'], _0x8191f3['autoCenterRe' + 'pulsion']), _0x34c3ff.uniform1i(_0x583b6b.uLayers, _0x8191f3.layers), _0x34c3ff.uniform3fv(_0x583b6b.uColors, _0x1cc181), _0x34c3ff.uniform1i(_0x583b6b.uColorCount, _0x8191f3.palette.length), _0x34c3ff.uniform1f(_0x583b6b.uWarp, _0x2e73d2.boost);
      let _0x3c0537 = Math.min(1, _0x3c5e47 / 0.35);
      _0x34c3ff.uniform1f(_0x583b6b.uReveal, _0x3c0537 * _0x3c0537 * (3 - 2 * _0x3c0537)), _0x34c3ff.uniform1f(_0x583b6b.uMode, _0x580530), _0x34c3ff.uniform3fv(_0x583b6b.uBackground, _0x50fe20), _0x34c3ff.uniform1f(_0x583b6b.uOpacity, _0x8191f3.opacity), _0x34c3ff.drawArrays(_0x34c3ff.TRIANGLES, 0, 3);
    }, _0x1401e0 = _0x18b0d5 => {
      if (_0x3f15a1 = 0, !_0x78477e || document.hidden) return;
      let _0x14f040 = _0x81fb84.current, _0x2f30b3 = _0x1a7684 ? u((_0x18b0d5 - _0x1a7684) / 1000, 0.0005, 0.05): 1 / 60;
      _0x1a7684 = _0x18b0d5;
      let _0x1c6782 = _0x14f040['disableAnima' + 'tion'] || _0x32cdb7 ? 0: 1;
      _0x14f040.intro && !_0x32cdb7 && _0x2e73d2.reveal < 1 ? (_0x2e73d2.reveal = Math.min(1, _0x2e73d2.reveal + _0x4853a8.TdASe(_0x2f30b3, s)), _0x2e73d2.boost = Math.max(_0x2e73d2.boost, _0x4853a8.zKyfz((1 - _0x2e73d2.reveal)**2, 1.4))): (!_0x14f040.intro || _0x32cdb7) && (_0x2e73d2.reveal = 1);
      let _0x33d12a = _0x14f040.starSpeed / 10 * (_0x14f040.reverse ? -1: 1);
      _0x2e73d2.time += _0x2f30b3 * _0x1c6782, _0x2e73d2.gloss += _0x2f30b3 * _0x33d12a * _0x1c6782, _0x2e73d2.depth += _0x2f30b3 * _0x33d12a * _0x14f040.speed * _0x1c6782 * (1 + _0x2e73d2.boost * 14), _0x2e73d2.angle += _0x4853a8.KfsBJ(_0x2f30b3 * _0x14f040['rotationSpee' + 'd'], _0x1c6782), _0x2e73d2.boost *= Math.exp(-_0x2f30b3 * 1.3), _0x2e73d2.boost < 0.001 && (_0x2e73d2.boost = 0);
      let _0x5e8fc4 = 1 - Math.exp(-_0x2f30b3 / 0.325), _0x46bcee = _0x14f040['mouseInterac' + 'tion'] && _0x2a6978.inside && !_0x32cdb7;
      _0x46bcee && (_0x2e73d2.mx += (_0x2a6978.x - _0x2e73d2.mx) * _0x5e8fc4, _0x2e73d2.my += (_0x2a6978.y - _0x2e73d2.my) * _0x5e8fc4);
      let _0x346751 = +!!_0x46bcee;
      _0x2e73d2.active += (_0x346751 - _0x2e73d2.active) * _0x5e8fc4, Math.abs(_0x346751 - _0x2e73d2.active) < 0.001 && (_0x2e73d2.active = _0x346751), _0x4853a8.VRHYj(_0xd99e08), _0x1c6782 > 0 || _0x4853a8.JRoFp(_0x2e73d2.boost, 0) || _0x2e73d2.active !== _0x346751 || _0x2e73d2.reveal < 1 ? _0x3f15a1 = requestAnimationFrame(_0x1401e0): _0x1a7684 = 0;
    }, _0x3d09db = () => {
      !_0x3f15a1 && _0x78477e && !document.hidden && (_0x3f15a1 = requestAnimationFrame(_0x1401e0));
    }, _0x43c53f = () => {
      let _0x493deb = _0x81fb84.current, _0x1b1f89 = Math.max(1, _0x5a5672.clientWidth), _0x1b38e2 = Math.max(1, _0x5a5672.clientHeight), _0x3039cc = Math.min(_0x493deb.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x53ba2f.width = Math.max(1, Math.round(_0x1b1f89 * _0x3039cc)), _0x53ba2f.height = Math.max(1, Math.round(_0x1cd3e2.ufQHf(_0x1b38e2, _0x3039cc))), _0xd99e08(), _0x3d09db();
    }, _0x33c006 = _0x20288a => {
      let _0x1359f9 = _0x5a5672['getBoundingC' + 'lientRect'](), _0x4de160 = _0x20288a.clientX - _0x1359f9.left, _0x5011d1 = _0x20288a.clientY - _0x1359f9.top;
      _0x2a6978.inside = _0x4de160 >= 0 && _0x1cd3e2.ycZLL(_0x5011d1, 0) && _0x4de160 <= _0x1359f9.width && _0x5011d1 <= _0x1359f9.height, _0x2a6978.x = _0x4de160 / Math.max(1, _0x1359f9.width), _0x2a6978.y = _0x1cd3e2.PEsCR(1, _0x1cd3e2.pyDjr(_0x5011d1, Math.max(1, _0x1359f9.height)));
    }, _0x4e1a84 = _0x54c78a => {
      _0x33c006(_0x54c78a), _0x3d09db();
    }, _0x8cc84c = _0xe3dc1f => {
      let _0x291c61 = _0x81fb84.current;
      _0x1cd3e2.YzRoA(_0x33c006, _0xe3dc1f), _0x2a6978.inside && _0x291c61.clickWarp && !_0x32cdb7 && (_0x2e73d2.boost = Math.min(1.6, _0x2e73d2.boost + 1), _0x3d09db());
    }, _0x35ada1 = _0x2fadf6 => {
      _0x2fadf6.pointerType !== 'mouse' && (_0x2a6978.inside = !1);
    }, _0x513f3a = () => {
      _0x2a6978.inside = !1;
    }, _0x44aae2 = () => {
      _0x1a7684 = 0, _0x3d09db();
    }, _0x3cf7e1 = new ResizeObserver(_0x43c53f);
    _0x3cf7e1.observe(_0x5a5672);
    let _0xcca89f = new IntersectionObserver(_0x2002ad => {
      _0x78477e = _0x2002ad.some(_0x5bf2ee => _0x5bf2ee['isIntersecti' + 'ng']), _0x78477e && (_0x1a7684 = 0, _0x1cd3e2.hogpt(_0x3d09db));
    });
    _0xcca89f.observe(_0x5a5672), window['addEventList' + 'ener']('pointermove', _0x4e1a84, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x8cc84c, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x35ada1, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x35ada1, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x513f3a), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x44aae2), _0x43c53f();
    let _0x176c09 = _0x30861c['autoCenterRe' + 'pulsion'] > 0 || _0x30861c['mouseInterac' + 'tion'] && _0x30861c['mouseRepulsi' + 'on'], _0x1a7ba2 = _0x4853a8.hDuOv(_0x30861c.palette.length, 0);
    (_0x30861c.clickWarp || _0x30861c.intro) && _0x25d498(_0x1a7ba2, !1, !0), _0x176c09 && _0x4853a8.bLvsi(_0x25d498, _0x1a7ba2, !0, !1), _0x176c09 && _0x30861c.clickWarp && _0x25d498(_0x1a7ba2, !0, !0);
    let _0x507ca5 = _0x81fb84.current.dpr;
    return _0x429590.current = () => {
      let _0x240c18 = _0x81fb84.current;
      if (_0x240c18.dpr !== _0x507ca5) {
        _0x507ca5 = _0x240c18.dpr, _0x43c53f();
        return;
      }
      _0x3f15a1 || _0x1cd3e2.ObjdQ(_0xd99e08), _0x3d09db();
    }, () => {
      cancelAnimationFrame(_0x3f15a1), _0x429590.current = null, _0x3cf7e1.disconnect(), _0xcca89f.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x4e1a84), window['removeEventL' + 'istener']('pointerdown', _0x8cc84c), window['removeEventL' + 'istener']('pointerup', _0x35ada1), window['removeEventL' + 'istener']('pointercance' + 'l', _0x35ada1), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x513f3a), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x44aae2), _0x4d50ba.forEach(_0x14f0fe => _0x14f0fe.program && _0x34c3ff['deleteProgra' + 'm'](_0x14f0fe.program)), _0x34c3ff.deleteBuffer(_0xcbe54f), _0x34c3ff['deleteVertex' + 'Array'](_0x521b2f), _0x34c3ff.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x429590.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x563234, 'className': 'galaxy-conta' + 'iner' + (_0x352877 ? ' ' + _0x352877: ''), 'style': _0xe56c42, ..._0x524c41, 'children': (0, i.jsx)(_0x26b126, {
      'canvasRef': _0x119085, 'className': 'galaxy-canva' + 's'
    })
  });
};
export {
  m as default
};

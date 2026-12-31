import {
  r as _0x59838b, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x5cd507
}
from './shell-Cuk7I4Qz.js';
var r = _0x59838b(), i = t(), a = 8, o = 4, s = 2.2, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform floa' + 't uTime;\nuni' + 'form vec2 uR' + 'esolution;\nu' + 'niform vec2 ' + 'uFocal;\nunif' + 'orm vec2 uRo' + 'tation;\nunif' + 'orm float uG' + 'loss;\nunifor' + 'm float uDep' + 'th;\nuniform ' + 'float uDensi' + 'ty;\nuniform ' + 'float uHueSh' + 'ift;\nuniform' + ' float uSpee' + 'd;\nuniform v' + 'ec2 uMouse;\n' + 'uniform floa' + 't uStarGlow;' + '\nuniform flo' + 'at uFlareGai' + 'n;\nuniform f' + 'loat uSquash' + ';\nuniform fl' + 'oat uSaturat' + 'ion;\nuniform' + ' float uMous' + 'eRepulsion;\n' + 'uniform floa' + 't uTwinkleIn' + 'tensity;\nuni' + 'form float u' + 'RotationAngl' + 'e;\nuniform f' + 'loat uRepuls' + 'ionStrength;' + '\nuniform flo' + 'at uMouseAct' + 'iveFactor;\nu' + 'niform float' + ' uAutoCenter' + 'Repulsion;\nu' + 'niform int u' + 'Layers;\nunif' + 'orm vec3 uCo' + 'lors[' + o + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'float uWarp;' + '\nuniform flo' + 'at uReveal;\n' + 'uniform floa' + 't uMode;\nuni' + 'form vec3 uB' + 'ackground;\nu' + 'niform float' + ' uOpacity;\no' + 'ut vec4 outC' + 'olor;\n\n#defi' + 'ne STAR_COLO' + 'R_CUTOFF 0.2' + '\n#define MAT' + '45 mat2(0.70' + '71, -0.7071,' + ' 0.7071, 0.7' + '071)\n#define' + ' PERIOD 3.0\n' + '\nfloat Hash2' + '1(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nf' + 'loat tri(flo' + 'at x) {\n  re' + 'turn abs(fra' + 'ct(x) * 2.0 ' + '- 1.0);\n}\n\nf' + 'loat tris(fl' + 'oat x) {\n  f' + 'loat t = fra' + 'ct(x);\n  ret' + 'urn 1.0 - sm' + 'oothstep(0.0' + ', 1.0, abs(2' + '.0 * t - 1.0' + '));\n}\n\nfloat' + ' trisn(float' + ' x) {\n  floa' + 't t = fract(' + 'x);\n  return' + ' 2.0 * (1.0 ' + '- smoothstep' + '(0.0, 1.0, a' + 'bs(2.0 * t -' + ' 1.0))) - 1.' + '0;\n}\n\nvec3 h' + 'sv2rgb(vec3 ' + 'c) {\n  vec4 ' + 'K = vec4(1.0' + ', 2.0 / 3.0,' + ' 1.0 / 3.0, ' + '3.0);\n  vec3' + ' p = abs(fra' + 'ct(c.xxx + K' + '.xyz) * 6.0 ' + '- K.www);\n  ' + 'return c.z *' + ' mix(K.xxx, ' + 'clamp(p - K.' + 'xxx, 0.0, 1.' + '0), c.y);\n}\n' + '\nfloat Star(' + 'vec2 uv, flo' + 'at flare, ve' + 'c2 radial, f' + 'loat invReac' + 'h) {\n#ifdef ' + 'WARP\n  float' + ' along = dot' + '(uv, radial)' + ';\n  float d ' + '= sqrt(max(d' + 'ot(uv, uv) -' + ' uSq' + ('uash * along' + ' * along, 0.' + '0));\n#else\n ' + ' float d = l' + 'ength(uv);\n#' + 'endif\n  floa' + 't m = uStarG' + 'low / d;\n  f' + 'loat rays = ' + 'smoothstep(0' + '.0, 1.0, 1.0' + ' - abs(uv.x ' + '* uv.y * 100' + '0.0));\n  m +' + '= rays * fla' + 're * uFlareG' + 'ain;\n  uv *=' + ' MAT45;\n  ra' + 'ys = smooths' + 'tep(0.0, 1.0' + ', 1.0 - abs(' + 'uv.x * uv.y ' + '* 1000.0));\n' + '  m += rays ' + '* 0.3 * flar' + 'e * uFlareGa' + 'in;\n  m *= s' + 'moothstep(1.' + '0, 0.2, d * ' + 'invReach);\n#' + 'ifdef WARP\n ' + ' m *= mix(1.' + '0, smoothste' + 'p(1.0, 0.55,' + ' length(uv) ' + '* invReach),' + ' min(uWarp *' + ' 4.0, 1.0));' + '\n#endif\n  re' + 'turn m;\n}\n\nv' + 'ec3 StarLaye' + 'r(vec2 uv, v' + 'ec2 radial, ' + 'vec2 repelAt' + ', float push' + 'Cells, float' + ' spread) {\n ' + ' vec3 col = ' + 'vec3(0.0);\n ' + ' vec2 gv = f' + 'ract(uv) - 0' + '.5;\n  vec2 i' + 'd = floor(uv' + ');\n  for (in' + 't y = -1; y ' + '<= 1; y++) {' + '\n    for (in' + 't x = -1; x ' + '<= 1; x++) {' + '\n      vec2 ' + 'offset = vec' + '2(float(x), ' + 'float(y));\n ' + '     vec2 si' + ' = id + offs' + 'et;\n      fl' + 'oat seed = H' + 'ash21(si);\n ' + '     float s' + 'ize = fract(' + 'seed * 345.3' + '2);\n      fl' + 'oat glossLoc' + 'al = tri(uGl' + 'oss / (PERIO' + 'D * seed + 1' + '.0));\n      ' + 'float flareS' + 'ize = smooth' + 'step(0.9, 1.' + '0, size) * g' + 'lossLocal;\n\n' + '#ifdef PALET' + 'TE\n ') + ('     float p' + 'ick = Hash21' + '(si + 7.0) *' + ' float(uColo' + 'rCount);\n   ' + '   vec3 base' + ' = uColors[i' + 'nt(min(floor' + '(pick), floa' + 't(uColorCoun' + 't - 1)))];\n#' + 'else\n      f' + 'loat red = s' + 'moothstep(ST' + 'AR_COLOR_CUT' + 'OFF, 1.0, Ha' + 'sh21(si + 1.' + '0)) + STAR_C' + 'OLOR_CUTOFF;' + '\n      float' + ' blu = smoot' + 'hstep(STAR_C' + 'OLOR_CUTOFF,' + ' 1.0, Hash21' + '(si + 3.0)) ' + '+ STAR_COLOR' + '_CUTOFF;\n   ' + '   float grn' + ' = min(red, ' + 'blu) * seed;' + '\n      vec3 ' + 'base = vec3(' + 'red, grn, bl' + 'u);\n      fl' + 'oat hue = at' + 'an(base.g - ' + 'base.r, base' + '.b - base.r)' + ' / (2.0 * 3.' + '14159) + 0.5' + ';\n      hue ' + '= fract(hue ' + '+ uHueShift ' + '/ 360.0);\n  ' + '    float sa' + 't = length(b' + 'ase - vec3(d' + 'ot(base, vec' + '3(0.299, 0.5' + '87, 0.114)))' + ') * uSaturat' + 'ion;\n      f' + 'loat val = m' + 'ax(max(base.' + 'r, base.g), ' + 'base.b);\n   ' + '   base = hs' + 'v2rgb(vec3(h' + 'ue, sat, val' + '));\n#endif\n\n' + '      vec2 p' + 'ad = vec2(tr' + 'is(seed * 34' + '.0 + uTime *' + ' uSpeed / 10' + '.0), tris(se' + 'ed * 38.0 + ' + 'uTime * uSpe' + 'ed / 30.0)) ' + '- 0.5;\n     ' + ' vec2 shift ' + '= vec2(0.0);' + '\n      float' + ' invReach = ' + '1.0;\n#ifdef ' + 'REPEL\n      ' + 'vec2 away = ' + 'si + 0.5 + p' + 'ad - repelAt' + ';\n      floa' + 't dist = len' + 'gth(away);\n ' + '     float q' + ' = d') + ('ist * spread' + ';\n      floa' + 't cells = pu' + 'shCells * ex' + 'p(-q * q);\n ' + '     float m' + 'oved = cells' + ' * inversesq' + 'rt(1.0 + cel' + 'ls * cells *' + ' 2.78);\n    ' + '  shift = aw' + 'ay * (moved ' + '/ max(dist, ' + '0.0001));\n  ' + '    invReach' + ' = 1.0 / (1.' + '0 - moved);\n' + '#endif\n     ' + ' float star ' + '= Star(gv - ' + 'offset - pad' + ' - shift, fl' + 'areSize, rad' + 'ial, invReac' + 'h);\n      fl' + 'oat twinkle ' + '= trisn(uTim' + 'e * uSpeed +' + ' seed * 6.28' + '31) * 0.5 + ' + '1.0;\n      t' + 'winkle = mix' + '(1.0, twinkl' + 'e, uTwinkleI' + 'ntensity);\n ' + '     col += ' + 'star * twink' + 'le * size * ' + 'base;\n    }\n' + '  }\n  return' + ' col;\n}\n\nvoi' + 'd main() {\n ' + ' vec2 focalP' + 'x = uFocal *' + ' uResolution' + ';\n  vec2 uv ' + '= (gl_FragCo' + 'ord.xy - foc' + 'alPx) / uRes' + 'olution.y;\n ' + ' vec2 mouseN' + 'orm = uMouse' + ' - vec2(0.5)' + ';\n\n  vec2 re' + 'pelAt = vec2' + '(0.0);\n  flo' + 'at strength ' + '= 0.0;\n  flo' + 'at push = 0.' + '0;\n  if (uAu' + 'toCenterRepu' + 'lsion > 0.0)' + ' {\n    stren' + 'gth = uAutoC' + 'enterRepulsi' + 'on;\n    push' + ' = strength ' + '* 0.05;\n  } ' + 'else if (uMo' + 'useRepulsion' + ' > 0.5) {\n  ' + '  repelAt = ' + '(uMouse * uR' + 'esolution - ' + 'focalPx) / u' + 'Resolution.y' + ';\n    streng' + 'th = max(uRe' + 'pulsionStren' + 'gth, 0.0);\n ' + '   push = st' + 'rength * 0.0' + '5 * ') + ('uMouseActive' + 'Factor;\n  } ' + 'else {\n    u' + 'v += mouseNo' + 'rm * 0.1 * u' + 'MouseActiveF' + 'actor;\n  }\n ' + ' float radiu' + 's = 0.16 + 0' + '.04 * streng' + 'th;\n\n  vec2 ' + 'radial = len' + 'gth(uv) > 0.' + '0001 ? norma' + 'lize(uv) : v' + 'ec2(1.0, 0.0' + ');\n  float a' + 'ngle = uRota' + 'tionAngle;\n ' + ' uv = mat2(c' + 'os(angle), -' + 'sin(angle), ' + 'sin(angle), ' + 'cos(angle)) ' + '* uv;\n  uv =' + ' mat2(uRotat' + 'ion.x, -uRot' + 'ation.y, uRo' + 'tation.y, uR' + 'otation.x) *' + ' uv;\n  radia' + 'l = mat2(cos' + '(angle), -si' + 'n(angle), si' + 'n(angle), co' + 's(angle)) * ' + 'radial;\n  ra' + 'dial = mat2(' + 'uRotation.x,' + ' -uRotation.' + 'y, uRotation' + '.y, uRotatio' + 'n.x) * radia' + 'l;\n  repelAt' + ' = mat2(cos(' + 'angle), -sin' + '(angle), sin' + '(angle), cos' + '(angle)) * r' + 'epelAt;\n  re' + 'pelAt = mat2' + '(uRotation.x' + ', -uRotation' + '.y, uRotatio' + 'n.y, uRotati' + 'on.x) * repe' + 'lAt;\n\n  vec3' + ' col = vec3(' + '0.0);\n  floa' + 't layers = f' + 'loat(uLayers' + ');\n  for (in' + 't k = 0; k <' + ' ')) + a + ('; k++) {\n   ' + ' if (k >= uL' + 'ayers) break' + ';\n    float ' + 'i = float(k)' + ' / layers;\n ' + '   float dep' + 'th = fract(i' + ' + uDepth);\n' + '    float sc' + 'ale = mix(20' + '.0 * uDensit' + 'y, 0.5 * uDe' + 'nsity, depth' + ');\n    float' + ' fade = dept' + 'h * smoothst' + 'ep(1.0, 0.9,' + ' depth);\n   ' + ' vec2 offset' + ' = vec2(i * ' + '453.32);\n   ' + ' col += Star' + 'Layer(uv * s' + 'cale + offse' + 't, radial, r' + 'epelAt * sca' + 'le + offset,' + ' push * scal' + 'e, 1.0 / (sc' + 'ale * radius' + ')) * fade;\n ' + ' }\n  col *= ' + 'uReveal;\n\n  ' + 'if (uMode > ' + '1.5) {\n    v' + 'ec3 lit = co' + 'l * smoothst' + 'ep(0.0, 0.3,' + ' length(col)' + ');\n    float' + ' energy = ma' + 'x(max(lit.r,' + ' lit.g), lit' + '.b);\n    vec' + '3 tint = lit' + ' / max(energ' + 'y, 0.0001);\n' + '    vec3 ink' + ' = tint * (0' + '.16 / max(do' + 't(tint, vec3' + '(0.2126, 0.7' + '152, 0.0722)' + '), 0.16));\n ' + '   float cov' + 'erage = pow(' + 'min(energy *' + ' 1.3, 1.0), ' + '1.3) * 0.92 ' + '* uOpacity;\n' + '    outColor' + ' = uMode > 2' + '.5 ? vec4(in' + 'k * coverage' + ', coverage) ' + ': vec4(mix(u' + 'Background, ' + 'ink, coverag' + 'e), 1.0);\n  ' + '} else if (u' + 'Mode > 0.5) ' + '{\n    float ' + 'alpha = min(' + 'smoothstep(0' + '.0, 0.3, len' + 'gth(col)), 1' + '.0) * uOpaci' + 'ty;\n    outC' + 'olor = vec4(' + 'col * alpha,' + ' alpha);\n  }' + ' else {\n    ' + 'outC' + ('olor = vec4(' + 'mix(uBackgro' + 'und, col, uO' + 'pacity), 1.0' + ');\n  }\n}')), u = (_0xdc795a, _0x5be820, _0x37d358) => Math.min(_0x37d358, Math.max(_0x5be820, _0xdc795a)), d = (_0x2e424f, _0x276d80, _0x96edf1) => (_0x2e424f ? 4: 0) + (_0x276d80 ? 2: 0) + +!!_0x96edf1, f = (_0x5185b3, _0x167a06, _0x2dc10e, _0x5685ba) => {
  let _0x5d8dce = '' + (_0x167a06 ? '#define PALE' + 'TTE\n': '') + (_0x2dc10e ? '#define REPE' + 'L\n': '') + (_0x5685ba ? '#define WARP' + '\n': ''), _0x1abc19 = _0x5185b3['createProgra' + 'm'](), _0x88e31b = _0x5185b3.createShader(_0x5185b3['VERTEX_SHADE' + 'R']), _0x4b46e7 = _0x5185b3.createShader(_0x5185b3['FRAGMENT_SHA' + 'DER']);
  return!_0x1abc19 || !_0x88e31b || !_0x4b46e7 ? null: (_0x5185b3.shaderSource(_0x88e31b, c), _0x5185b3.shaderSource(_0x4b46e7, l.replace('\n', '\n' + _0x5d8dce)), _0x5185b3['compileShade' + 'r'](_0x88e31b), _0x5185b3['compileShade' + 'r'](_0x4b46e7), _0x5185b3.attachShader(_0x1abc19, _0x88e31b), _0x5185b3.attachShader(_0x1abc19, _0x4b46e7), _0x5185b3['bindAttribLo' + 'cation'](_0x1abc19, 0, 'aPosition'), _0x5185b3.linkProgram(_0x1abc19), _0x5185b3.deleteShader(_0x88e31b), _0x5185b3.deleteShader(_0x4b46e7), _0x1abc19);
}, p = (_0x4a3dfa, _0x3637a8) => {
  if (!_0x4a3dfa['getProgramPa' + 'rameter'](_0x3637a8, _0x4a3dfa.LINK_STATUS)) return null;
  let _0x1e6ddb = {}, _0x9946f5 = _0x4a3dfa['getProgramPa' + 'rameter'](_0x3637a8, _0x4a3dfa['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x3e3758 = 0; _0x3e3758 < _0x9946f5; _0x3e3758++) {
    let _0x3d0ec2 = _0x4a3dfa['getActiveUni' + 'form'](_0x3637a8, _0x3e3758);
    _0x3d0ec2 && (_0x1e6ddb[_0x3d0ec2.name.replace('[0]', '')] = _0x4a3dfa['getUniformLo' + 'cation'](_0x3637a8, _0x3d0ec2.name));
  }
  return {
    'program': _0x3637a8, 'uniforms': _0x1e6ddb
  };
}, m = ({
  focal: _0x222fcd = [0.5, 0.5], rotation: _0x256ee8 = [1, 0], starSpeed: _0xd5db88 = 0.5, density: _0xaec897 = 1, hueShift: _0xf3fbb5 = 140, disableAnimation: _0x594ec7 = !1, speed: _0x54d088 = 1, mouseInteraction: _0x57bf1a = !0, glowIntensity: _0x4e85c8 = 0.3, saturation: _0x374e95 = 0, mouseRepulsion: _0x5183fb = !0, repulsionStrength: _0x52780e = 2, twinkleIntensity: _0x4adef9 = 0.3, rotationSpeed: _0x2b3b03 = 0.1, autoCenterRepulsion: _0x3ffc88 = 0, transparent: _0x4d3012 = !0, lightMode: _0xfd6393 = !1, starColors: _0x23dee4, starSize: _0x4ccff8 = 1, flareIntensity: _0x5e2827 = 1, layers: _0x1322e9 = 4, direction: _0x5e4cca = 'forward', clickWarp: _0x13e4bd = !0, intro: _0xeb58ef = !0, backgroundColor: _0x6c6f92, opacity: _0x299326 = 1, dpr: _0x4bdc37, className: _0x3b3365 = '', style: _0x140865, ..._0xb2f968
}) => {
  const _0x449dcb = {
    'OBaDJ': function(_0x215908, _0x585fac) {
      return _0x215908 * _0x585fac;
    }, 'VQESL': function(_0x4e64eb, _0x507ced) {
      return _0x4e64eb - _0x507ced;
    }, 'tELpx': function(_0x55ff47, _0x3180e6) {
      return _0x55ff47(_0x3180e6);
    }, 'OBAOZ': function(_0x43b958) {
      return _0x43b958();
    }, 'iVgHn': function(_0xcfb7ad, _0x4f543c) {
      return _0xcfb7ad / _0x4f543c;
    }, 'qUPJO': function(_0x1a09ac, _0x1dc724) {
      return _0x1a09ac || _0x1dc724;
    }, 'UiwZC': function(_0x45ce8d, _0x550436) {
      return _0x45ce8d > _0x550436;
    }
  };
  let _0x289202 = (0, r.useRef)(null), _0x50ec2b = (0, r.useRef)(null), _0x375ea8 = (0, r.useRef)(null), _0x341593 = Array.isArray(_0x23dee4) ? _0x23dee4.filter(Boolean).slice(0, o): [], _0x43c90f = {
    'focal': Array.isArray(_0x222fcd) ? _0x222fcd: [0.5, 0.5], 'rotation': Array.isArray(_0x256ee8) ? _0x256ee8: [1, 0], 'starSpeed': _0xd5db88, 'density': Math.max(0.01, _0xaec897), 'hueShift': _0xf3fbb5, 'disableAnimation': _0x594ec7, 'speed': _0x54d088, 'mouseInteraction': _0x57bf1a, 'glowIntensity': Math.max(0, _0x4e85c8), 'saturation': Math.max(0, _0x374e95), 'mouseRepulsion': _0x5183fb, 'repulsionStrength': _0x52780e, 'twinkleIntensity': u(_0x4adef9, 0, 1), 'rotationSpeed': _0x2b3b03, 'autoCenterRepulsion': Math.max(0, _0x3ffc88), 'transparent': _0x4d3012, 'lightMode': _0xfd6393, 'palette': _0x341593, 'starSize': Math.max(0, _0x4ccff8), 'flareIntensity': Math.max(0, _0x5e2827), 'layers': u(Math.round(_0x1322e9), 2, a), 'reverse': _0x5e4cca === 'backward', 'clickWarp': _0x13e4bd, 'intro': _0xeb58ef, 'backgroundColor': _0x6c6f92, 'opacity': u(_0x299326, 0, 1), 'dpr': _0x4bdc37
  }, _0x13d210 = (0, r.useRef)(_0x43c90f);
  return _0x13d210.current = _0x43c90f, (0, r.useEffect)(() => {
    const _0x20d063 = {
      'KQsZz': function(_0x70d3d5, _0x85b0e9, _0x424810, _0x90ab15) {
        return _0x70d3d5(_0x85b0e9, _0x424810, _0x90ab15);
      }, 'hpfTL': function(_0x2cf9ea, _0x53a4ea) {
        return _0x2cf9ea && _0x53a4ea;
      }, 'lVlwS': function(_0x425f63, _0x2569d8) {
        return _0x449dcb.iVgHn(_0x425f63, _0x2569d8);
      }, 'wVTWM': function(_0x2058ad, _0x5f3858) {
        return _0x2058ad**_0x5f3858;
      }, 'UEyTv': function(_0x51c51a, _0x1b4b5d) {
        return _0x51c51a * _0x1b4b5d;
      }, 'HZqPP': function(_0xfe547f, _0x5aad09) {
        return _0xfe547f / _0x5aad09;
      }, 'RHABr': function(_0x24eb74, _0x1ce503) {
        return _0x24eb74 * _0x1ce503;
      }, 'oCoMq': function(_0x4b1403, _0x2f4f79) {
        return _0x4b1403 - _0x2f4f79;
      }
    };
    let _0x254076 = _0x289202.current, _0x12dfe8 = _0x50ec2b.current, _0x4951f5 = _0x12dfe8?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (_0x449dcb.qUPJO(!_0x254076, !_0x12dfe8) || !_0x4951f5) return;
    let _0x3bd628 = _0x4951f5.getExtension('KHR_parallel' + '_shader_comp' + 'ile'), _0x4171e9 = new Map(), _0x5293fe = (_0x4e3b42, _0x281468, _0x2c6440) => {
      let _0x20d7f9 = _0x20d063.KQsZz(d, _0x4e3b42, _0x281468, _0x2c6440), _0x4adcf3 = _0x4171e9.get(_0x20d7f9);
      return _0x4adcf3 || (_0x4adcf3 = {
        'program': f(_0x4951f5, _0x4e3b42, _0x281468, _0x2c6440), 'linked': null, 'done': !1
      }, _0x4171e9.set(_0x20d7f9, _0x4adcf3)), _0x4adcf3;
    }, _0x121979 = (_0x1ac945, _0x47a618, _0x429b7a, _0x3f5685) => {
      let _0x1c8ec6 = _0x5293fe(_0x1ac945, _0x47a618, _0x429b7a);
      if (!_0x1c8ec6.done && _0x1c8ec6.program) {
        if (_0x20d063.hpfTL(!_0x3f5685, _0x3bd628) && !_0x4951f5['getProgramPa' + 'rameter'](_0x1c8ec6.program, _0x3bd628['COMPLETION_S' + 'TATUS_KHR'])) return null;
        _0x1c8ec6.linked = p(_0x4951f5, _0x1c8ec6.program), _0x1c8ec6.done = !0;
      }
      return _0x1c8ec6.linked;
    }, _0xb124a4 = _0x13d210.current;
    if (!_0x121979(_0x449dcb.UiwZC(_0xb124a4.palette.length, 0), !1, !1, !0)) {
      _0x4171e9.forEach(_0x574a9e => _0x574a9e.program && _0x4951f5['deleteProgra' + 'm'](_0x574a9e.program));
      return;
    }
    let _0x5a2f60 = _0x4951f5.createBuffer(), _0x42bb17 = _0x4951f5['createVertex' + 'Array']();
    _0x4951f5['bindVertexAr' + 'ray'](_0x42bb17), _0x4951f5.bindBuffer(_0x4951f5.ARRAY_BUFFER, _0x5a2f60), _0x4951f5.bufferData(_0x4951f5.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x4951f5.STATIC_DRAW), _0x4951f5['enableVertex' + 'AttribArray'](0), _0x4951f5['vertexAttrib' + 'Pointer'](0, 2, _0x4951f5.FLOAT, !1, 0, 0);
    let _0x3f7e92 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x20f96c = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x51d6b9 = new Map(), _0x5ec441 = (_0x8e82bc, _0x2a91d7) => {
      if (!_0x8e82bc) return _0x2a91d7;
      let _0x3b7b82 = String(_0x8e82bc);
      if (_0x51d6b9.has(_0x3b7b82)) return _0x51d6b9.get(_0x3b7b82);
      let _0x2d4d52 = _0x2a91d7;
      if (_0x3f7e92) {
        _0x3f7e92.clearRect(0, 0, 1, 1), _0x3f7e92.fillStyle = '#000000', _0x3f7e92.fillStyle = _0x3b7b82, _0x3f7e92.fillRect(0, 0, 1, 1);
        let[_0x498941, _0x2091b1, _0x5d6b6f] = _0x3f7e92.getImageData(0, 0, 1, 1).data;
        _0x2d4d52 = [_0x498941 / 255, _0x20d063.lVlwS(_0x2091b1, 255), _0x5d6b6f / 255];
      }
      return _0x51d6b9.set(_0x3b7b82, _0x2d4d52), _0x2d4d52;
    }, _0x4f49b7 = new Float32Array(12), _0x22fdf0 = {
      'x': 0.5, 'y': 0.5, 'inside': !1
    }, _0x5a94e7 = {
      'time': 0, 'gloss': 0, 'depth': 0, 'angle': 0, 'mx': 0.5, 'my': 0.5, 'active': 0, 'boost': 0, 'reveal': _0x13d210.current.intro && !_0x20f96c ? 0: 1
    }, _0x30d0a = 0, _0x57d023 = 0, _0x467736 = !0, _0x104d7e = () => {
      let _0x5c2e3e = _0x13d210.current;
      _0x5c2e3e.palette.forEach((_0x19bc16, _0x10a9a8) => _0x4f49b7.set(_0x5ec441(_0x19bc16, [1, 1, 1]), _0x10a9a8 * 3));
      let _0xc380e8 = _0x5c2e3e.lightMode ? _0x5c2e3e.transparent ? 3: 2: +!!_0x5c2e3e.transparent, _0x3a2247 = _0x5ec441(_0x5c2e3e['backgroundCo' + 'lor'], _0x5c2e3e.lightMode ? [1, 1, 1]: [0, 0, 0]), _0x2e5687 = _0x5a94e7.reveal, _0x128898 = _0x5c2e3e.palette.length > 0, _0x3bdac3 = _0x5c2e3e['autoCenterRe' + 'pulsion'] > 0 || _0x5c2e3e['mouseRepulsi' + 'on'] && _0x5c2e3e['repulsionStr' + 'ength'] > 0 && _0x5a94e7.active > 0, _0x3de925 = _0x5a94e7.boost > 0, _0x56d9ef = _0x121979(_0x128898, !1, !1, !0);
      if (!_0x56d9ef) return;
      let _0x5338d4 = (_0x3bdac3 || _0x3de925 ? _0x121979(_0x128898, _0x3bdac3, _0x3de925, !1): null) ?? _0x56d9ef, _0x282bac = _0x5338d4.uniforms;
      _0x4951f5.viewport(0, 0, _0x12dfe8.width, _0x12dfe8.height), _0x4951f5.useProgram(_0x5338d4.program), _0x4951f5['bindVertexAr' + 'ray'](_0x42bb17), _0x4951f5.uniform1f(_0x282bac.uTime, _0x5a94e7.time), _0x4951f5.uniform2f(_0x282bac.uResolution, _0x12dfe8.width, _0x12dfe8.height), _0x4951f5.uniform2f(_0x282bac.uFocal, _0x5c2e3e.focal[0], _0x5c2e3e.focal[1]), _0x4951f5.uniform2f(_0x282bac.uRotation, _0x5c2e3e.rotation[0], _0x5c2e3e.rotation[1]), _0x4951f5.uniform1f(_0x282bac.uGloss, _0x5a94e7.gloss), _0x4951f5.uniform1f(_0x282bac.uDepth, _0x5a94e7.depth), _0x4951f5.uniform1f(_0x282bac.uDensity, _0x5c2e3e.density), _0x4951f5.uniform1f(_0x282bac.uHueShift, _0x5c2e3e.hueShift), _0x4951f5.uniform1f(_0x282bac.uSpeed, _0x5c2e3e.speed), _0x4951f5.uniform2f(_0x282bac.uMouse, _0x5a94e7.mx, _0x5a94e7.my);
      let _0x27bea7 = 1 + _0x5a94e7.boost * 5;
      _0x4951f5.uniform1f(_0x282bac.uStarGlow, _0x449dcb.OBaDJ(0.05 * _0x5c2e3e['glowIntensit' + 'y'], _0x5c2e3e.starSize) / _0x27bea7**0.6), _0x4951f5.uniform1f(_0x282bac.uFlareGain, _0x5c2e3e['glowIntensit' + 'y'] * _0x5c2e3e['flareIntensi' + 'ty']), _0x4951f5.uniform1f(_0x282bac.uSquash, _0x449dcb.VQESL(1, 1 / (_0x27bea7 * _0x27bea7))), _0x4951f5.uniform1f(_0x282bac.uSaturation, _0x5c2e3e.saturation), _0x4951f5.uniform1f(_0x282bac['uMouseRepuls' + 'ion'], +!!_0x5c2e3e['mouseRepulsi' + 'on']), _0x4951f5.uniform1f(_0x282bac['uTwinkleInte' + 'nsity'], _0x5c2e3e['twinkleInten' + 'sity']), _0x4951f5.uniform1f(_0x282bac['uRotationAng' + 'le'], _0x5a94e7.angle), _0x4951f5.uniform1f(_0x282bac['uRepulsionSt' + 'rength'], _0x5c2e3e['repulsionStr' + 'ength']), _0x4951f5.uniform1f(_0x282bac['uMouseActive' + 'Factor'], _0x5a94e7.active), _0x4951f5.uniform1f(_0x282bac['uAutoCenterR' + 'epulsion'], _0x5c2e3e['autoCenterRe' + 'pulsion']), _0x4951f5.uniform1i(_0x282bac.uLayers, _0x5c2e3e.layers), _0x4951f5.uniform3fv(_0x282bac.uColors, _0x4f49b7), _0x4951f5.uniform1i(_0x282bac.uColorCount, _0x5c2e3e.palette.length), _0x4951f5.uniform1f(_0x282bac.uWarp, _0x5a94e7.boost);
      let _0xfa4c1d = Math.min(1, _0x2e5687 / 0.35);
      _0x4951f5.uniform1f(_0x282bac.uReveal, _0xfa4c1d * _0xfa4c1d * (3 - 2 * _0xfa4c1d)), _0x4951f5.uniform1f(_0x282bac.uMode, _0xc380e8), _0x4951f5.uniform3fv(_0x282bac.uBackground, _0x3a2247), _0x4951f5.uniform1f(_0x282bac.uOpacity, _0x5c2e3e.opacity), _0x4951f5.drawArrays(_0x4951f5.TRIANGLES, 0, 3);
    }, _0x5b350e = _0xf609ca => {
      if (_0x30d0a = 0, !_0x467736 || document.hidden) return;
      let _0x2498f8 = _0x13d210.current, _0x4dbe0a = _0x57d023 ? u((_0xf609ca - _0x57d023) / 1000, 0.0005, 0.05): 1 / 60;
      _0x57d023 = _0xf609ca;
      let _0x54357b = _0x2498f8['disableAnima' + 'tion'] || _0x20f96c ? 0: 1;
      _0x2498f8.intro && !_0x20f96c && _0x5a94e7.reveal < 1 ? (_0x5a94e7.reveal = Math.min(1, _0x5a94e7.reveal + _0x20d063.lVlwS(_0x4dbe0a, s)), _0x5a94e7.boost = Math.max(_0x5a94e7.boost, _0x20d063.wVTWM(1 - _0x5a94e7.reveal, 2) * 1.4)): (!_0x2498f8.intro || _0x20f96c) && (_0x5a94e7.reveal = 1);
      let _0x199380 = _0x20d063.UEyTv(_0x2498f8.starSpeed / 10, _0x2498f8.reverse ? -1: 1);
      _0x5a94e7.time += _0x4dbe0a * _0x54357b, _0x5a94e7.gloss += _0x4dbe0a * _0x199380 * _0x54357b, _0x5a94e7.depth += _0x20d063.UEyTv(_0x4dbe0a * _0x199380 * _0x2498f8.speed, _0x54357b) * (1 + _0x5a94e7.boost * 14), _0x5a94e7.angle += _0x4dbe0a * _0x2498f8['rotationSpee' + 'd'] * _0x54357b, _0x5a94e7.boost *= Math.exp(-_0x4dbe0a * 1.3), _0x5a94e7.boost < 0.001 && (_0x5a94e7.boost = 0);
      let _0x20da8a = 1 - Math.exp(_0x20d063.HZqPP(-_0x4dbe0a, 0.325)), _0x1d4313 = _0x2498f8['mouseInterac' + 'tion'] && _0x22fdf0.inside && !_0x20f96c;
      _0x1d4313 && (_0x5a94e7.mx += _0x20d063.RHABr(_0x22fdf0.x - _0x5a94e7.mx, _0x20da8a), _0x5a94e7.my += _0x20d063.oCoMq(_0x22fdf0.y, _0x5a94e7.my) * _0x20da8a);
      let _0x47cd99 = +!!_0x1d4313;
      _0x5a94e7.active += (_0x47cd99 - _0x5a94e7.active) * _0x20da8a, Math.abs(_0x47cd99 - _0x5a94e7.active) < 0.001 && (_0x5a94e7.active = _0x47cd99), _0x104d7e(), _0x54357b > 0 || _0x5a94e7.boost > 0 || _0x5a94e7.active !== _0x47cd99 || _0x5a94e7.reveal < 1 ? _0x30d0a = requestAnimationFrame(_0x5b350e): _0x57d023 = 0;
    }, _0x220404 = () => {
      !_0x30d0a && _0x467736 && !document.hidden && (_0x30d0a = requestAnimationFrame(_0x5b350e));
    }, _0x594ec0 = () => {
      let _0x3d776f = _0x13d210.current, _0x6f4158 = Math.max(1, _0x254076.clientWidth), _0x53599a = Math.max(1, _0x254076.clientHeight), _0x54441c = Math.min(_0x3d776f.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x12dfe8.width = Math.max(1, Math.round(_0x6f4158 * _0x54441c)), _0x12dfe8.height = Math.max(1, Math.round(_0x53599a * _0x54441c)), _0x104d7e(), _0x220404();
    }, _0x657ec2 = _0x30afc7 => {
      let _0x1cdfc2 = _0x254076['getBoundingC' + 'lientRect'](), _0x494a00 = _0x30afc7.clientX - _0x1cdfc2.left, _0x4a1b96 = _0x30afc7.clientY - _0x1cdfc2.top;
      _0x22fdf0.inside = _0x494a00 >= 0 && _0x4a1b96 >= 0 && _0x494a00 <= _0x1cdfc2.width && _0x4a1b96 <= _0x1cdfc2.height, _0x22fdf0.x = _0x494a00 / Math.max(1, _0x1cdfc2.width), _0x22fdf0.y = 1 - _0x20d063.lVlwS(_0x4a1b96, Math.max(1, _0x1cdfc2.height));
    }, _0x2672fe = _0x4ba9d5 => {
      _0x449dcb.tELpx(_0x657ec2, _0x4ba9d5), _0x220404();
    }, _0x1e167 = _0x3fcd96 => {
      let _0xd445bc = _0x13d210.current;
      _0x657ec2(_0x3fcd96), _0x22fdf0.inside && _0xd445bc.clickWarp && !_0x20f96c && (_0x5a94e7.boost = Math.min(1.6, _0x5a94e7.boost + 1), _0x449dcb.OBAOZ(_0x220404));
    }, _0x2a3bdd = _0x5cbd2e => {
      _0x5cbd2e.pointerType !== 'mouse' && (_0x22fdf0.inside = !1);
    }, _0x39570a = () => {
      _0x22fdf0.inside = !1;
    }, _0x40447c = () => {
      _0x57d023 = 0, _0x220404();
    }, _0x43fb61 = new ResizeObserver(_0x594ec0);
    _0x43fb61.observe(_0x254076);
    let _0x5bc841 = new IntersectionObserver(_0x4bf4d5 => {
      _0x467736 = _0x4bf4d5.some(_0x44c57d => _0x44c57d['isIntersecti' + 'ng']), _0x467736 && (_0x57d023 = 0, _0x220404());
    });
    _0x5bc841.observe(_0x254076), window['addEventList' + 'ener']('pointermove', _0x2672fe, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x1e167, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x2a3bdd, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x2a3bdd, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x39570a), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x40447c), _0x594ec0();
    let _0x5e37f9 = _0xb124a4['autoCenterRe' + 'pulsion'] > 0 || _0xb124a4['mouseInterac' + 'tion'] && _0xb124a4['mouseRepulsi' + 'on'], _0x3477b2 = _0x449dcb.UiwZC(_0xb124a4.palette.length, 0);
    (_0xb124a4.clickWarp || _0xb124a4.intro) && _0x5293fe(_0x3477b2, !1, !0), _0x5e37f9 && _0x5293fe(_0x3477b2, !0, !1), _0x5e37f9 && _0xb124a4.clickWarp && _0x5293fe(_0x3477b2, !0, !0);
    let _0xe8b290 = _0x13d210.current.dpr;
    return _0x375ea8.current = () => {
      let _0x18afe1 = _0x13d210.current;
      if (_0x18afe1.dpr !== _0xe8b290) {
        _0xe8b290 = _0x18afe1.dpr, _0x449dcb.OBAOZ(_0x594ec0);
        return;
      }
      _0x30d0a || _0x104d7e(), _0x220404();
    }, () => {
      cancelAnimationFrame(_0x30d0a), _0x375ea8.current = null, _0x43fb61.disconnect(), _0x5bc841.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x2672fe), window['removeEventL' + 'istener']('pointerdown', _0x1e167), window['removeEventL' + 'istener']('pointerup', _0x2a3bdd), window['removeEventL' + 'istener']('pointercance' + 'l', _0x2a3bdd), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x39570a), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x40447c), _0x4171e9.forEach(_0x2ec466 => _0x2ec466.program && _0x4951f5['deleteProgra' + 'm'](_0x2ec466.program)), _0x4951f5.deleteBuffer(_0x5a2f60), _0x4951f5['deleteVertex' + 'Array'](_0x42bb17), _0x4951f5.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x375ea8.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x289202, 'className': 'galaxy-conta' + 'iner' + (_0x3b3365 ? ' ' + _0x3b3365: ''), 'style': _0x140865, ..._0xb2f968, 'children': (0, i.jsx)(_0x5cd507, {
      'canvasRef': _0x50ec2b, 'className': 'galaxy-canva' + 's'
    })
  });
};
export {
  m as default
};

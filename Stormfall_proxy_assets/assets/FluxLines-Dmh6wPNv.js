import {
  i as _0x2ac10e, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x37948d
}
from './shell-DFEDs_Hm.js';
var r = _0x2ac10e(), i = t(), a = 8, o = 1.8, s = {
  'up': [0, 1], 'down': [0, -1], 'left': [-1, 0], 'right': [1, 0]
}, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec2 ' + 'uFlow;\nunifo' + 'rm float uSp' + 'eed;\nuniform' + ' float uScal' + 'e;\nuniform f' + 'loat uTurbul' + 'ence;\nunifor' + 'm float uFlu' + 'idity;\nunifo' + 'rm float uRi' + 'mWidth;\nunif' + 'orm float uS' + 'harpness;\nun' + 'iform float ' + 'uShimmer;\nun' + 'iform float ' + 'uGlow;\nunifo' + 'rm float uLi' + 'ne;\nuniform ' + 'float uMaxHa' + 'lf;\nuniform ' + 'vec3 uColors' + '[' + a + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'vec4 uMagnet' + ';\nuniform ve' + 'c4 uSwirl;\nu' + 'niform float' + ' uReveal;\nun' + 'iform float ' + 'uLight;\nunif' + 'orm float uO' + 'paque;\nunifo' + 'rm vec3 uBac' + 'kground;\nuni' + 'form float u' + 'Opacity;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec3 p3)' + ' {\n  p3 = fr' + 'act(p3 * 0.1' + '031);\n  p3 +' + '= dot(p3, p3' + '.zyx + 33.33' + ');\n  return ' + 'fract((p3.x ' + '+ p3.y) * p3' + '.z);\n}\n\nfloa' + 't smin(float' + ' a, float b,' + ' float k) {\n' + '  float r = ' + 'exp2(-a / k)' + ' + exp2(-b /' + ' k);\n  retur' + 'n -k * log2(' + 'r);\n}\n\nfloat' + ' sinlerp(flo' + 'at a, float ' + 'b, float w) ' + '{\n  return m' + 'ix(a, b, (si' + 'n(w * 3.1415' + '9265 - 3.141' + '59265 / 2.0)' + ' + 1.0) / 2.' + '0);\n}\n\nfloat' + ' vn(vec2 p, ' + 'float s, flo' + 'at seed) {\n ' + ' vec2 cellp ' + '= floor(p / ' + 's);\n  vec2 r' + 'elp = mod(p,' + ' s);\n  float' + ' g1 = hash(v' + 'ec3(cellp, s' + 'eed));\n  flo' + 'at g2 = hash' + '(vec3(cellp.' + 'x + 1.0, cel' + 'lp.y, seed))' + ';\n  float g3' + ' = hash(vec3' + '(cellp.x + 1' + '.0, cellp.y ' + '+ 1.0, seed)' + ');\n  float g' + '4 = hash(vec' + '3(cellp.x, c' + 'ellp.y + 1.0' + ', seed));\n  ' + 'float bx = s' + 'inlerp(g1, g' + '2, relp.x / ' + 's);\n  float ' + 'tx = sinlerp' + '(g4, g3, rel' + 'p.x / s);\n  ' + 'return sinle' + 'rp(bx, tx, r' + 'elp.y / s);\n' + '}\n\nfloat dbn' + '(vec' + ('2 p, float s' + ', float seed' + ') {\n  float ' + 'o = s / 2.0;' + '\n  float n0 ' + '= vn(p, s, s' + 'eed);\n  floa' + 't n1 = vn(p ' + '+ vec2(o, o)' + ', s, seed + ' + '0.1);\n  floa' + 't n2 = vn(p ' + '+ vec2(-o, o' + '), s, seed +' + ' 0.2);\n  flo' + 'at n3 = vn(p' + ' + vec2(o, -' + 'o), s, seed ' + '+ 0.3);\n  fl' + 'oat n4 = vn(' + 'p + vec2(-o,' + ' -o), s, see' + 'd + 0.4);\n  ' + 'return (2.0 ' + '* n0 + 1.5 *' + ' n1 + 1.25 *' + ' n2 + 1.125 ' + '* n3 + n4) /' + ' 7.0;\n}\n\n\nve' + 'c3 palette(f' + 'loat h) {\n  ' + 'float x = cl' + 'amp(h, 0.0, ' + '1.0) * float' + '(uColorCount' + ' - 1);\n  int' + ' i = int(flo' + 'or(x));\n  in' + 't j = min(i ' + '+ 1, uColorC' + 'ount - 1);\n ' + ' return mix(' + 'uColors[i], ' + 'uColors[j], ' + 'smoothstep(0' + '.0, 1.0, x -' + ' float(i)));' + '\n}\n\nvoid mai' + 'n() {\n  floa' + 't ref = 700.' + '0 / max(uSca' + 'le, 0.05);\n ' + ' vec2 frag =' + ' gl_FragCoor' + 'd.xy;\n  vec2' + ' toMagnet = ' + '(frag - uMag' + 'net.xy) / uR' + 'esolution.y;' + '\n  float pul' + 'l = uMagnet.' + 'z * exp(-dot' + '(toMagnet, t' + 'oMagnet) / (' + 'uMagnet.w * ' + 'uMagnet.w));' + '\n  if (pull ' + '> 0.001) {\n ' + '   float ang' + 'le = pull * ' + '0.55;\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uMa' + 'gnet.xy + ma' + 't2(c, s, -s,' + ' c) * (frag ' + '- uMagnet.xy' + ');\n  }\n  if ' + '(uSwirl.w > ' + '0.0) {\n    v' + 'ec2 ') + ('d = frag - u' + 'Swirl.xy;\n  ' + '  float reac' + 'h = uSwirl.z' + ';\n    float ' + 'angle = uSwi' + 'rl.w * exp(-' + 'dot(d, d) / ' + '(reach * rea' + 'ch));\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uSw' + 'irl.xy + mat' + '2(c, s, -s, ' + 'c) * d;\n  }\n' + '  vec2 p = f' + 'rag / uResol' + 'ution.y * re' + 'f;\n\n  float ' + 'spd = 200.0 ' + '* uSpeed;\n  ' + 'float t = uT' + 'ime;\n  vec2 ' + 'dir = uFlow;' + '\n  vec2 perp' + ' = vec2(-dir' + '.y, dir.x);\n' + '  float dist' + 'ort1 = vn(p ' + '+ perp * (t ' + '* spd), 60.0' + ', 10.0) * 50' + '.0 * uTurbul' + 'ence;\n  floa' + 't distort2 =' + ' vn(p - perp' + ' * (t * spd)' + ', 120.0, 15.' + '0) * 100.0 *' + ' uTurbulence' + ';\n  float pe' + 'aks = dbn(p ' + '+ distort1 +' + ' dir * (t * ' + 'spd * 0.5), ' + '40.0, 1.0);\n' + '  float peak' + 's2 = dbn(p +' + ' distort2 - ' + 'dir * (t * s' + 'pd * 0.5), 4' + '0.0, 0.0);\n ' + ' float field' + ' = smin(peak' + 's, peaks2, m' + 'ax(uFluidity' + ', 0.001));\n\n' + '  float slop' + 'e = length(v' + 'ec2(dFdx(fie' + 'ld), dFdy(fi' + 'eld)));\n  fl' + 'oat gap = ab' + 's(field - 0.' + '4);\n  float ' + 'pixels = gap' + ' / max(slope' + ', 1e-6);\n  f' + 'loat halfBan' + 'd = max(uRim' + 'Width, 0.001' + ') * 0.5;\n  f' + 'loat across ' + '= max(gap / ' + 'halfBand, pi' + 'xels / uMaxH' + 'alf);\n  floa' + 't band = 5.0' + ' * uRimWidth' + ' * (1.0 - ac' + 'ross') + (');\n  float r' + 'eveal = smoo' + 'thstep(0.2, ' + '0.85, pull);' + '\n  float shi' + 'mmer = vn(p ' + '+ dir * (t *' + ' spd * 0.5),' + ' 60.0, 12.0)' + ' * uShimmer ' + '* (1.0 - rev' + 'eal * 0.75);' + '\n  float lit' + ' = clamp(ban' + 'd - shimmer,' + ' 0.0, 1.0);\n' + '  float glow' + ' = pow(lit, ' + 'uSharpness) ' + '* uGlow * (1' + '.0 + reveal ' + '* 0.25);\n  f' + 'loat core = ' + 'uLine > 0.0 ' + '? smoothstep' + '(uLine + 0.7' + '5, uLine - 0' + '.75, pixels)' + ' * max(smoot' + 'hstep(0.08, ' + '0.6, glow), ' + 'reveal) : 0.' + '0;\n  float s' + 'hine = clamp' + '(glow, 0.0, ' + '1.0);\n  floa' + 't energy = m' + 'ax(shine * s' + 'hine, core *' + ' 0.85) * uRe' + 'veal;\n\n  flo' + 'at h = clamp' + '(0.5 + (peak' + 's - peaks2) ' + '* 0.8, 0.0, ' + '1.0);\n  vec3' + ' tint = pale' + 'tte(h);\n\n  i' + 'f (uLight > ' + '0.5) {\n    f' + 'loat chroma ' + '= max(tint.r' + ', max(tint.g' + ', tint.b)) -' + ' min(tint.r,' + ' min(tint.g,' + ' tint.b));\n ' + '   vec3 ink ' + '= mix(vec3(0' + '.07, 0.07, 0' + '.08), tint *' + ' 0.55, clamp' + '(chroma * 1.' + '6, 0.0, 1.0)' + ');\n    float' + ' cover = ene' + 'rgy * uOpaci' + 'ty;\n    outC' + 'olor = uOpaq' + 'ue > 0.5 ? v' + 'ec4(mix(uBac' + 'kground, ink' + ', cover), 1.' + '0) : vec4(in' + 'k * cover, c' + 'over);\n    r' + 'eturn;\n  }\n\n' + '  vec3 light' + ' = tint * en' + 'ergy * uOpac' + 'ity;\n  outCo' + 'lor = uOpaqu' + 'e > 0.5 ? ve' + 'c4(u') + ('Background +' + ' light, 1.0)' + ' : vec4(ligh' + 't, max(light' + '.r, max(ligh' + 't.g, light.b' + ')));\n}')), u = (_0x9a4cd6, _0x102d4a, _0x2a85b1) => Math.min(_0x2a85b1, Math.max(_0x102d4a, _0x9a4cd6)), d = (_0x5167ed, _0xc0462f, _0x447811) => {
  let _0x3d3eda = _0x5167ed.createShader(_0xc0462f);
  return _0x3d3eda ? (_0x5167ed.shaderSource(_0x3d3eda, _0x447811), _0x5167ed['compileShade' + 'r'](_0x3d3eda), _0x5167ed['getShaderPar' + 'ameter'](_0x3d3eda, _0x5167ed['COMPILE_STAT' + 'US']) ? _0x3d3eda: (_0x5167ed.deleteShader(_0x3d3eda), null)): null;
}, f = _0x33926d => {
  const _0x31a27a = {
    'vwYlt': function(_0x3bba82, _0x5e486c) {
      return _0x3bba82 < _0x5e486c;
    }
  };
  let _0x1f7b7e = d(_0x33926d, _0x33926d['VERTEX_SHADE' + 'R'], c), _0x4b3e5f = d(_0x33926d, _0x33926d['FRAGMENT_SHA' + 'DER'], l), _0x3d98a6 = _0x33926d['createProgra' + 'm']();
  if (!_0x1f7b7e || !_0x4b3e5f || !_0x3d98a6) return null;
  if (_0x33926d.attachShader(_0x3d98a6, _0x1f7b7e), _0x33926d.attachShader(_0x3d98a6, _0x4b3e5f), _0x33926d['bindAttribLo' + 'cation'](_0x3d98a6, 0, 'aPosition'), _0x33926d.linkProgram(_0x3d98a6), _0x33926d.deleteShader(_0x1f7b7e), _0x33926d.deleteShader(_0x4b3e5f), !_0x33926d['getProgramPa' + 'rameter'](_0x3d98a6, _0x33926d.LINK_STATUS)) return _0x33926d['deleteProgra' + 'm'](_0x3d98a6), null;
  let _0xaf1a1f = {}, _0x43e064 = _0x33926d['getProgramPa' + 'rameter'](_0x3d98a6, _0x33926d['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x2a55b4 = 0; _0x31a27a.vwYlt(_0x2a55b4, _0x43e064); _0x2a55b4++) {
    let _0x23298d = _0x33926d['getActiveUni' + 'form'](_0x3d98a6, _0x2a55b4);
    _0x23298d && (_0xaf1a1f[_0x23298d.name.replace('[0]', '')] = _0x33926d['getUniformLo' + 'cation'](_0x3d98a6, _0x23298d.name));
  }
  return {
    'program': _0x3d98a6, 'uniforms': _0xaf1a1f
  };
}, p = ({
  colors: _0x2b92dc = ['#ffffff', '#ffffff', '#ffffff'], speed: _0x594c6a = 0.5, scale: _0x1de07f = 1.6, turbulence: _0x55fc06 = 1, fluidity: _0x40d9a1 = 0.1, rimWidth: _0x2ebb4b = 0.2, sharpness: _0xeb0fd7 = 2.5, shimmer: _0x137fb3 = 1.5, glow: _0x3766d5 = 2, lineWidth: _0x2e921a = 1, flowDirection: _0xf1c4a5 = 'down', opacity: _0x5bfb85 = 1, mouseInteraction: _0x111d97 = !0, mouseStrength: _0x37249d = 1, mouseRadius: _0x19d112 = 0.35, mouseDampening: _0x10e91b = 0.15, clickSwirl: _0x4d18e7 = !0, intro: _0x3a55c2 = !0, lightMode: _0x4f5e78 = !1, transparent: _0x4f034d = !0, backgroundColor: _0x3ccfc3, paused: _0x4da76a = !1, dpr: _0x3d6cc4, mixBlendMode: _0x5f106a, className: _0x500eeb = '', style: _0x517a2b, ..._0x5a47d2
}) => {
  const _0x14d753 = {
    'vugWd': function(_0x3c7e6d, _0x403175) {
      return _0x3c7e6d * _0x403175;
    }, 'PqHsj': function(_0x91684a, _0x2b170a) {
      return _0x91684a / _0x2b170a;
    }, 'EQMkh': function(_0x566bcb, _0x1a0a29) {
      return _0x566bcb * _0x1a0a29;
    }, 'WXbXk': function(_0x3469c8, _0x3bde66) {
      return _0x3469c8 - _0x3bde66;
    }, 'MSiIL': function(_0x9d3d6a, _0x1308a4) {
      return _0x9d3d6a(_0x1308a4);
    }, 'ObeNb': function(_0x3c3ff4) {
      return _0x3c3ff4();
    }, 'EWQIF': function(_0x239201) {
      return _0x239201();
    }
  };
  let _0x4c47fb = (0, r.useRef)(null), _0x3965ff = (0, r.useRef)(null), _0x40ae0b = (0, r.useRef)(null), _0x4ab46f = {
    'colors': Array.isArray(_0x2b92dc) && _0x2b92dc.length ? _0x2b92dc.slice(0, a): ['#ffffff'], 'speed': _0x594c6a, 'scale': Math.max(0.05, _0x1de07f), 'turbulence': _0x55fc06, 'fluidity': Math.max(0.001, _0x40d9a1), 'rimWidth': Math.max(0.001, _0x2ebb4b), 'sharpness': Math.max(0.1, _0xeb0fd7), 'shimmer': Math.max(0, _0x137fb3), 'glow': Math.max(0, _0x3766d5), 'lineWidth': Math.max(0, _0x2e921a), 'flow': s[_0xf1c4a5] ?? s.down, 'opacity': u(_0x5bfb85, 0, 1), 'mouseInteraction': _0x111d97, 'mouseStrength': Math.max(0, _0x37249d), 'mouseRadius': Math.max(0.01, _0x19d112), 'mouseDampening': Math.max(0, _0x10e91b), 'clickSwirl': _0x4d18e7, 'intro': _0x3a55c2, 'lightMode': _0x4f5e78, 'transparent': _0x4f034d, 'backgroundColor': _0x3ccfc3, 'paused': _0x4da76a, 'dpr': _0x3d6cc4
  }, _0x538d7f = (0, r.useRef)(_0x4ab46f);
  return _0x538d7f.current = _0x4ab46f, (0, r.useEffect)(() => {
    const _0x1f4f24 = {
      'FHPjm': function(_0x6b87c1, _0x5fea57) {
        return _0x6b87c1 * _0x5fea57;
      }, 'jqzxY': function(_0x2ffff6, _0x117e61) {
        return _0x2ffff6 > _0x117e61;
      }, 'uNmfp': function(_0x58d3c6, _0x33062d) {
        return _0x58d3c6 !== _0x33062d;
      }, 'dZrwG': function(_0x46b850) {
        return _0x46b850();
      }, 'BGyFS': function(_0x24d8cb) {
        return _0x14d753.EWQIF(_0x24d8cb);
      }
    };
    let _0xf0f3bd = _0x4c47fb.current, _0x310695 = _0x3965ff.current, _0x49e6e1 = _0x310695?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0xf0f3bd || !_0x310695 || !_0x49e6e1) return;
    let _0x50c376 = f(_0x49e6e1);
    if (!_0x50c376) return;
    let _0x303173 = _0x50c376.uniforms, _0x2c909b = _0x49e6e1.createBuffer(), _0x142d1d = _0x49e6e1['createVertex' + 'Array']();
    _0x49e6e1['bindVertexAr' + 'ray'](_0x142d1d), _0x49e6e1.bindBuffer(_0x49e6e1.ARRAY_BUFFER, _0x2c909b), _0x49e6e1.bufferData(_0x49e6e1.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x49e6e1.STATIC_DRAW), _0x49e6e1['enableVertex' + 'AttribArray'](0), _0x49e6e1['vertexAttrib' + 'Pointer'](0, 2, _0x49e6e1.FLOAT, !1, 0, 0);
    let _0x59d341 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x427e87 = new Map(), _0x2376c2 = (_0x170568, _0x193eee) => {
      if (!_0x170568) return _0x193eee;
      let _0x3ba761 = String(_0x170568);
      if (_0x427e87.has(_0x3ba761)) return _0x427e87.get(_0x3ba761);
      let _0x2fe638 = _0x193eee;
      if (_0x59d341) {
        _0x59d341.clearRect(0, 0, 1, 1), _0x59d341.fillStyle = '#000000', _0x59d341.fillStyle = _0x3ba761, _0x59d341.fillRect(0, 0, 1, 1);
        let[_0x75fc9f, _0xe5d17d, _0x1ee87f] = _0x59d341.getImageData(0, 0, 1, 1).data;
        _0x2fe638 = [_0x75fc9f / 255, _0xe5d17d / 255, _0x1ee87f / 255];
      }
      return _0x427e87.set(_0x3ba761, _0x2fe638), _0x2fe638;
    }, _0x1e4ebf = new Float32Array(24), _0x30609f = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x3850fe = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x58034e = {
      'x': 0, 'y': 0, 'active': 0
    }, _0x5e22b6 = {
      'x': 0, 'y': 0, 'age': 10
    }, _0x5e955f = 0, _0x2b7817 = _0x538d7f.current.intro && !_0x30609f ? 0: 1, _0x17ebe9 = 0, _0x327a2a = 0, _0x477f11 = !0, _0x49b4cc = () => {
      let _0x40de20 = _0x538d7f.current, _0x50aeb7 = _0x310695.width / Math.max(1, _0xf0f3bd.clientWidth);
      _0x40de20.colors.forEach((_0xab58ca, _0x4b572a) => _0x1e4ebf.set(_0x2376c2(_0xab58ca, [1, 1, 1]), _0x4b572a * 3));
      let _0x2e25b2 = Math.min(1, _0x2b7817);
      _0x49e6e1.viewport(0, 0, _0x310695.width, _0x310695.height), _0x49e6e1.useProgram(_0x50c376.program), _0x49e6e1['bindVertexAr' + 'ray'](_0x142d1d), _0x49e6e1.uniform2f(_0x303173.uResolution, _0x310695.width, _0x310695.height), _0x49e6e1.uniform1f(_0x303173.uTime, _0x5e955f), _0x49e6e1.uniform2f(_0x303173.uFlow, _0x40de20.flow[0], _0x40de20.flow[1]), _0x49e6e1.uniform1f(_0x303173.uSpeed, _0x40de20.speed), _0x49e6e1.uniform1f(_0x303173.uScale, _0x40de20.scale), _0x49e6e1.uniform1f(_0x303173.uTurbulence, _0x40de20.turbulence), _0x49e6e1.uniform1f(_0x303173.uFluidity, _0x40de20.fluidity), _0x49e6e1.uniform1f(_0x303173.uRimWidth, _0x40de20.rimWidth), _0x49e6e1.uniform1f(_0x303173.uSharpness, _0x40de20.sharpness), _0x49e6e1.uniform1f(_0x303173.uShimmer, _0x40de20.shimmer), _0x49e6e1.uniform1f(_0x303173.uGlow, _0x40de20.glow), _0x49e6e1.uniform1f(_0x303173.uLine, _0x40de20.lineWidth * _0x50aeb7 * 0.5), _0x49e6e1.uniform1f(_0x303173.uMaxHalf, 28 * _0x50aeb7), _0x49e6e1.uniform3fv(_0x303173.uColors, _0x1e4ebf), _0x49e6e1.uniform1i(_0x303173.uColorCount, _0x40de20.colors.length), _0x49e6e1.uniform4f(_0x303173.uMagnet, _0x58034e.x, _0x58034e.y, _0x58034e.active * _0x40de20['mouseStrengt' + 'h'], _0x40de20.mouseRadius);
      let _0x299e34 = _0x5e22b6.age, _0x33aefd = _0x14d753.vugWd(1.9 * Math.min(1, _0x14d753.PqHsj(_0x299e34, 0.23)), Math.exp(-Math.max(0, _0x299e34 - 0.23) * 1.1));
      _0x49e6e1.uniform4f(_0x303173.uSwirl, _0x5e22b6.x, _0x5e22b6.y, _0x14d753.vugWd(_0x310695.height, 0.22) * (1 + _0x299e34 * 0.5), _0x299e34 < 6 ? _0x33aefd: 0), _0x49e6e1.uniform1f(_0x303173.uReveal, _0x14d753.EQMkh(_0x2e25b2 * _0x2e25b2, 3 - 2 * _0x2e25b2)), _0x49e6e1.uniform1f(_0x303173.uLight, +!!_0x40de20.lightMode), _0x49e6e1.uniform1f(_0x303173.uOpaque, +!_0x40de20.transparent), _0x49e6e1.uniform3fv(_0x303173.uBackground, _0x2376c2(_0x40de20['backgroundCo' + 'lor'], _0x40de20.lightMode ? [1, 1, 1]: [0.0706, 0.0588, 0.0902])), _0x49e6e1.uniform1f(_0x303173.uOpacity, _0x40de20.opacity), _0x49e6e1.drawArrays(_0x49e6e1.TRIANGLES, 0, 3);
    }, _0xef0d2b = _0x564667 => {
      if (_0x17ebe9 = 0, !_0x477f11 || document.hidden) return;
      let _0x2a409e = _0x538d7f.current, _0x9f56fa = _0x327a2a ? u((_0x564667 - _0x327a2a) / 1000, 0.0005, 0.05): 1 / 60;
      _0x327a2a = _0x564667;
      let _0x56ccbc = _0x2a409e.paused || _0x30609f ? 0: 1;
      _0x5e955f += _0x9f56fa * _0x56ccbc, _0x5e22b6.age += _0x9f56fa, _0x2a409e.intro && !_0x30609f && _0x2b7817 < 1 ? _0x2b7817 = Math.min(1, _0x2b7817 + _0x9f56fa / o): (!_0x2a409e.intro || _0x30609f) && (_0x2b7817 = 1);
      let _0x4ee14a = _0x2a409e['mouseInterac' + 'tion'] && _0x3850fe.inside, _0x52488b = _0x2a409e['mouseDampeni' + 'ng'] > 0 ? 1 - Math.exp(-_0x9f56fa / _0x2a409e['mouseDampeni' + 'ng']): 1;
      _0x4ee14a && (_0x58034e.x += (_0x3850fe.x - _0x58034e.x) * _0x52488b, _0x58034e.y += (_0x3850fe.y - _0x58034e.y) * _0x52488b);
      let _0x29b6b3 = +!!_0x4ee14a;
      _0x58034e.active += _0x1f4f24.FHPjm(_0x29b6b3 - _0x58034e.active, 1 - Math.exp(-_0x9f56fa / 0.3)), Math.abs(_0x29b6b3 - _0x58034e.active) < 0.001 && (_0x58034e.active = _0x29b6b3), _0x49b4cc(), _0x1f4f24.jqzxY(_0x56ccbc, 0) || _0x1f4f24.uNmfp(_0x58034e.active, _0x29b6b3) || _0x2b7817 < 1 || _0x5e22b6.age < 6 ? _0x17ebe9 = requestAnimationFrame(_0xef0d2b): _0x327a2a = 0;
    }, _0x41f2a1 = () => {
      !_0x17ebe9 && _0x477f11 && !document.hidden && (_0x17ebe9 = requestAnimationFrame(_0xef0d2b));
    }, _0x9a258f = () => {
      let _0x4a5fd6 = _0x538d7f.current, _0x6f613b = Math.max(1, _0xf0f3bd.clientWidth), _0x517349 = Math.max(1, _0xf0f3bd.clientHeight), _0x5a0390 = Math.min(_0x4a5fd6.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x310695.width = Math.max(1, Math.round(_0x6f613b * _0x5a0390)), _0x310695.height = Math.max(1, Math.round(_0x517349 * _0x5a0390)), _0x49b4cc(), _0x41f2a1();
    }, _0x3f7789 = _0x1c3890 => {
      let _0x4b38e1 = _0xf0f3bd['getBoundingC' + 'lientRect'](), _0x10d3e3 = _0x1c3890.clientX - _0x4b38e1.left, _0x42a45a = _0x1c3890.clientY - _0x4b38e1.top, _0x300159 = _0x310695.width / Math.max(1, _0x4b38e1.width);
      _0x3850fe.inside = _0x10d3e3 >= 0 && _0x42a45a >= 0 && _0x10d3e3 <= _0x4b38e1.width && _0x42a45a <= _0x4b38e1.height, _0x3850fe.x = _0x10d3e3 * _0x300159, _0x3850fe.y = _0x14d753.vugWd(_0x14d753.WXbXk(_0x4b38e1.height, _0x42a45a), _0x300159);
    }, _0x107a68 = _0x3febd9 => {
      let _0x241391 = _0x3850fe.inside;
      _0x14d753.MSiIL(_0x3f7789, _0x3febd9), _0x3850fe.inside && !_0x241391 && _0x58034e.active < 0.05 && (_0x58034e.x = _0x3850fe.x, _0x58034e.y = _0x3850fe.y), _0x41f2a1();
    }, _0x4deacd = _0x2756ae => {
      _0x107a68(_0x2756ae), _0x3850fe.inside && _0x538d7f.current.clickSwirl && !_0x30609f && (_0x5e22b6.x = _0x3850fe.x, _0x5e22b6.y = _0x3850fe.y, _0x5e22b6.age = 0, _0x1f4f24.dZrwG(_0x41f2a1));
    }, _0x2a401e = _0x23b4e6 => {
      _0x1f4f24.uNmfp(_0x23b4e6.pointerType, 'mouse') && (_0x3850fe.inside = !1);
    }, _0x57609c = () => {
      _0x3850fe.inside = !1;
    }, _0x270a98 = () => {
      _0x327a2a = 0, _0x41f2a1();
    }, _0x12e437 = new ResizeObserver(_0x9a258f);
    _0x12e437.observe(_0xf0f3bd);
    let _0xd2949 = new IntersectionObserver(_0xd08db5 => {
      _0x477f11 = _0xd08db5.some(_0x2396db => _0x2396db['isIntersecti' + 'ng']), _0x477f11 && (_0x327a2a = 0, _0x14d753.ObeNb(_0x41f2a1));
    });
    _0xd2949.observe(_0xf0f3bd), window['addEventList' + 'ener']('pointermove', _0x107a68, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x4deacd, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x2a401e, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x2a401e, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x57609c), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x270a98), _0x9a258f();
    let _0x4695e4 = _0x538d7f.current.dpr;
    return _0x40ae0b.current = () => {
      let _0x680685 = _0x538d7f.current;
      if (_0x680685.dpr !== _0x4695e4) {
        _0x4695e4 = _0x680685.dpr, _0x1f4f24.dZrwG(_0x9a258f);
        return;
      }
      _0x17ebe9 || _0x1f4f24.BGyFS(_0x49b4cc), _0x1f4f24.BGyFS(_0x41f2a1);
    }, () => {
      cancelAnimationFrame(_0x17ebe9), _0x40ae0b.current = null, _0x12e437.disconnect(), _0xd2949.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x107a68), window['removeEventL' + 'istener']('pointerdown', _0x4deacd), window['removeEventL' + 'istener']('pointerup', _0x2a401e), window['removeEventL' + 'istener']('pointercance' + 'l', _0x2a401e), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x57609c), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x270a98), _0x49e6e1['deleteProgra' + 'm'](_0x50c376.program), _0x49e6e1.deleteBuffer(_0x2c909b), _0x49e6e1['deleteVertex' + 'Array'](_0x142d1d), _0x49e6e1.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x40ae0b.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x4c47fb, 'className': 'flux-lines-c' + 'ontainer' + (_0x500eeb ? ' ' + _0x500eeb: ''), 'style': _0x5f106a ? {
      ..._0x517a2b, 'mixBlendMode': _0x5f106a
    }
    : _0x517a2b, ..._0x5a47d2, 'children': (0, i.jsx)(_0x37948d, {
      'canvasRef': _0x3965ff, 'className': 'flux-lines-c' + 'anvas'
    })
  });
};
export {
  p as default
};

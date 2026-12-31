import {
  r as _0x25011d, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x3b3ac9
}
from './shell-Cuk7I4Qz.js';
var r = _0x25011d(), i = t(), a = 8, o = 1.8, s = {
  'up': [0, 1], 'down': [0, -1], 'left': [-1, 0], 'right': [1, 0]
}, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec2 ' + 'uFlow;\nunifo' + 'rm float uSp' + 'eed;\nuniform' + ' float uScal' + 'e;\nuniform f' + 'loat uTurbul' + 'ence;\nunifor' + 'm float uFlu' + 'idity;\nunifo' + 'rm float uRi' + 'mWidth;\nunif' + 'orm float uS' + 'harpness;\nun' + 'iform float ' + 'uShimmer;\nun' + 'iform float ' + 'uGlow;\nunifo' + 'rm float uLi' + 'ne;\nuniform ' + 'float uMaxHa' + 'lf;\nuniform ' + 'vec3 uColors' + '[' + a + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'vec4 uMagnet' + ';\nuniform ve' + 'c4 uSwirl;\nu' + 'niform float' + ' uReveal;\nun' + 'iform float ' + 'uLight;\nunif' + 'orm float uO' + 'paque;\nunifo' + 'rm vec3 uBac' + 'kground;\nuni' + 'form float u' + 'Opacity;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec3 p3)' + ' {\n  p3 = fr' + 'act(p3 * 0.1' + '031);\n  p3 +' + '= dot(p3, p3' + '.zyx + 33.33' + ');\n  return ' + 'fract((p3.x ' + '+ p3.y) * p3' + '.z);\n}\n\nfloa' + 't smin(float' + ' a, float b,' + ' float k) {\n' + '  float r = ' + 'exp2(-a / k)' + ' + exp2(-b /' + ' k);\n  retur' + 'n -k * log2(' + 'r);\n}\n\nfloat' + ' sinlerp(flo' + 'at a, float ' + 'b, float w) ' + '{\n  return m' + 'ix(a, b, (si' + 'n(w * 3.1415' + '9265 - 3.141' + '59265 / 2.0)' + ' + 1.0) / 2.' + '0);\n}\n\nfloat' + ' vn(vec2 p, ' + 'float s, flo' + 'at seed) {\n ' + ' vec2 cellp ' + '= floor(p / ' + 's);\n  vec2 r' + 'elp = mod(p,' + ' s);\n  float' + ' g1 = hash(v' + 'ec3(cellp, s' + 'eed));\n  flo' + 'at g2 = hash' + '(vec3(cellp.' + 'x + 1.0, cel' + 'lp.y, seed))' + ';\n  float g3' + ' = hash(vec3' + '(cellp.x + 1' + '.0, cellp.y ' + '+ 1.0, seed)' + ');\n  float g' + '4 = hash(vec' + '3(cellp.x, c' + 'ellp.y + 1.0' + ', seed));\n  ' + 'float bx = s' + 'inlerp(g1, g' + '2, relp.x / ' + 's);\n  float ' + 'tx = sinlerp' + '(g4, g3, rel' + 'p.x / s);\n  ' + 'return sinle' + 'rp(bx, tx, r' + 'elp.y / s);\n' + '}\n\nfloat dbn' + '(vec' + ('2 p, float s' + ', float seed' + ') {\n  float ' + 'o = s / 2.0;' + '\n  float n0 ' + '= vn(p, s, s' + 'eed);\n  floa' + 't n1 = vn(p ' + '+ vec2(o, o)' + ', s, seed + ' + '0.1);\n  floa' + 't n2 = vn(p ' + '+ vec2(-o, o' + '), s, seed +' + ' 0.2);\n  flo' + 'at n3 = vn(p' + ' + vec2(o, -' + 'o), s, seed ' + '+ 0.3);\n  fl' + 'oat n4 = vn(' + 'p + vec2(-o,' + ' -o), s, see' + 'd + 0.4);\n  ' + 'return (2.0 ' + '* n0 + 1.5 *' + ' n1 + 1.25 *' + ' n2 + 1.125 ' + '* n3 + n4) /' + ' 7.0;\n}\n\n\nve' + 'c3 palette(f' + 'loat h) {\n  ' + 'float x = cl' + 'amp(h, 0.0, ' + '1.0) * float' + '(uColorCount' + ' - 1);\n  int' + ' i = int(flo' + 'or(x));\n  in' + 't j = min(i ' + '+ 1, uColorC' + 'ount - 1);\n ' + ' return mix(' + 'uColors[i], ' + 'uColors[j], ' + 'smoothstep(0' + '.0, 1.0, x -' + ' float(i)));' + '\n}\n\nvoid mai' + 'n() {\n  floa' + 't ref = 700.' + '0 / max(uSca' + 'le, 0.05);\n ' + ' vec2 frag =' + ' gl_FragCoor' + 'd.xy;\n  vec2' + ' toMagnet = ' + '(frag - uMag' + 'net.xy) / uR' + 'esolution.y;' + '\n  float pul' + 'l = uMagnet.' + 'z * exp(-dot' + '(toMagnet, t' + 'oMagnet) / (' + 'uMagnet.w * ' + 'uMagnet.w));' + '\n  if (pull ' + '> 0.001) {\n ' + '   float ang' + 'le = pull * ' + '0.55;\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uMa' + 'gnet.xy + ma' + 't2(c, s, -s,' + ' c) * (frag ' + '- uMagnet.xy' + ');\n  }\n  if ' + '(uSwirl.w > ' + '0.0) {\n    v' + 'ec2 ') + ('d = frag - u' + 'Swirl.xy;\n  ' + '  float reac' + 'h = uSwirl.z' + ';\n    float ' + 'angle = uSwi' + 'rl.w * exp(-' + 'dot(d, d) / ' + '(reach * rea' + 'ch));\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uSw' + 'irl.xy + mat' + '2(c, s, -s, ' + 'c) * d;\n  }\n' + '  vec2 p = f' + 'rag / uResol' + 'ution.y * re' + 'f;\n\n  float ' + 'spd = 200.0 ' + '* uSpeed;\n  ' + 'float t = uT' + 'ime;\n  vec2 ' + 'dir = uFlow;' + '\n  vec2 perp' + ' = vec2(-dir' + '.y, dir.x);\n' + '  float dist' + 'ort1 = vn(p ' + '+ perp * (t ' + '* spd), 60.0' + ', 10.0) * 50' + '.0 * uTurbul' + 'ence;\n  floa' + 't distort2 =' + ' vn(p - perp' + ' * (t * spd)' + ', 120.0, 15.' + '0) * 100.0 *' + ' uTurbulence' + ';\n  float pe' + 'aks = dbn(p ' + '+ distort1 +' + ' dir * (t * ' + 'spd * 0.5), ' + '40.0, 1.0);\n' + '  float peak' + 's2 = dbn(p +' + ' distort2 - ' + 'dir * (t * s' + 'pd * 0.5), 4' + '0.0, 0.0);\n ' + ' float field' + ' = smin(peak' + 's, peaks2, m' + 'ax(uFluidity' + ', 0.001));\n\n' + '  float slop' + 'e = length(v' + 'ec2(dFdx(fie' + 'ld), dFdy(fi' + 'eld)));\n  fl' + 'oat gap = ab' + 's(field - 0.' + '4);\n  float ' + 'pixels = gap' + ' / max(slope' + ', 1e-6);\n  f' + 'loat halfBan' + 'd = max(uRim' + 'Width, 0.001' + ') * 0.5;\n  f' + 'loat across ' + '= max(gap / ' + 'halfBand, pi' + 'xels / uMaxH' + 'alf);\n  floa' + 't band = 5.0' + ' * uRimWidth' + ' * (1.0 - ac' + 'ross') + (');\n  float r' + 'eveal = smoo' + 'thstep(0.2, ' + '0.85, pull);' + '\n  float shi' + 'mmer = vn(p ' + '+ dir * (t *' + ' spd * 0.5),' + ' 60.0, 12.0)' + ' * uShimmer ' + '* (1.0 - rev' + 'eal * 0.75);' + '\n  float lit' + ' = clamp(ban' + 'd - shimmer,' + ' 0.0, 1.0);\n' + '  float glow' + ' = pow(lit, ' + 'uSharpness) ' + '* uGlow * (1' + '.0 + reveal ' + '* 0.25);\n  f' + 'loat core = ' + 'uLine > 0.0 ' + '? smoothstep' + '(uLine + 0.7' + '5, uLine - 0' + '.75, pixels)' + ' * max(smoot' + 'hstep(0.08, ' + '0.6, glow), ' + 'reveal) : 0.' + '0;\n  float s' + 'hine = clamp' + '(glow, 0.0, ' + '1.0);\n  floa' + 't energy = m' + 'ax(shine * s' + 'hine, core *' + ' 0.85) * uRe' + 'veal;\n\n  flo' + 'at h = clamp' + '(0.5 + (peak' + 's - peaks2) ' + '* 0.8, 0.0, ' + '1.0);\n  vec3' + ' tint = pale' + 'tte(h);\n\n  i' + 'f (uLight > ' + '0.5) {\n    f' + 'loat chroma ' + '= max(tint.r' + ', max(tint.g' + ', tint.b)) -' + ' min(tint.r,' + ' min(tint.g,' + ' tint.b));\n ' + '   vec3 ink ' + '= mix(vec3(0' + '.07, 0.07, 0' + '.08), tint *' + ' 0.55, clamp' + '(chroma * 1.' + '6, 0.0, 1.0)' + ');\n    float' + ' cover = ene' + 'rgy * uOpaci' + 'ty;\n    outC' + 'olor = uOpaq' + 'ue > 0.5 ? v' + 'ec4(mix(uBac' + 'kground, ink' + ', cover), 1.' + '0) : vec4(in' + 'k * cover, c' + 'over);\n    r' + 'eturn;\n  }\n\n' + '  vec3 light' + ' = tint * en' + 'ergy * uOpac' + 'ity;\n  outCo' + 'lor = uOpaqu' + 'e > 0.5 ? ve' + 'c4(u') + ('Background +' + ' light, 1.0)' + ' : vec4(ligh' + 't, max(light' + '.r, max(ligh' + 't.g, light.b' + ')));\n}')), u = (_0x41af63, _0x49dbae, _0x415554) => Math.min(_0x415554, Math.max(_0x49dbae, _0x41af63)), d = (_0x4e6da1, _0xfe9a04, _0x5a3cad) => {
  let _0x32aaae = _0x4e6da1.createShader(_0xfe9a04);
  return _0x32aaae ? (_0x4e6da1.shaderSource(_0x32aaae, _0x5a3cad), _0x4e6da1['compileShade' + 'r'](_0x32aaae), _0x4e6da1['getShaderPar' + 'ameter'](_0x32aaae, _0x4e6da1['COMPILE_STAT' + 'US']) ? _0x32aaae: (_0x4e6da1.deleteShader(_0x32aaae), null)): null;
}, f = _0x4943 => {
  const _0x412137 = {
    'PZQEf': function(_0x17d4de, _0x4b139f) {
      return _0x17d4de < _0x4b139f;
    }
  };
  let _0x3f2818 = d(_0x4943, _0x4943['VERTEX_SHADE' + 'R'], c), _0x3574c3 = d(_0x4943, _0x4943['FRAGMENT_SHA' + 'DER'], l), _0x34a2e4 = _0x4943['createProgra' + 'm']();
  if (!_0x3f2818 || !_0x3574c3 || !_0x34a2e4) return null;
  if (_0x4943.attachShader(_0x34a2e4, _0x3f2818), _0x4943.attachShader(_0x34a2e4, _0x3574c3), _0x4943['bindAttribLo' + 'cation'](_0x34a2e4, 0, 'aPosition'), _0x4943.linkProgram(_0x34a2e4), _0x4943.deleteShader(_0x3f2818), _0x4943.deleteShader(_0x3574c3), !_0x4943['getProgramPa' + 'rameter'](_0x34a2e4, _0x4943.LINK_STATUS)) return _0x4943['deleteProgra' + 'm'](_0x34a2e4), null;
  let _0x4b794a = {}, _0x4a3796 = _0x4943['getProgramPa' + 'rameter'](_0x34a2e4, _0x4943['ACTIVE_UNIFO' + 'RMS']);
  for (let _0xdecceb = 0; _0x412137.PZQEf(_0xdecceb, _0x4a3796); _0xdecceb++) {
    let _0x70c56d = _0x4943['getActiveUni' + 'form'](_0x34a2e4, _0xdecceb);
    _0x70c56d && (_0x4b794a[_0x70c56d.name.replace('[0]', '')] = _0x4943['getUniformLo' + 'cation'](_0x34a2e4, _0x70c56d.name));
  }
  return {
    'program': _0x34a2e4, 'uniforms': _0x4b794a
  };
}, p = ({
  colors: _0x299b4b = ['#ffffff', '#ffffff', '#ffffff'], speed: _0x14a445 = 0.5, scale: _0x12b129 = 1.6, turbulence: _0x3e64a5 = 1, fluidity: _0x4e6284 = 0.1, rimWidth: _0x4fdf40 = 0.2, sharpness: _0x55f173 = 2.5, shimmer: _0x1866c7 = 1.5, glow: _0xed6d6a = 2, lineWidth: _0x1a41cd = 1, flowDirection: _0x2089f8 = 'down', opacity: _0x2d07c2 = 1, mouseInteraction: _0x1e44c9 = !0, mouseStrength: _0x25984b = 1, mouseRadius: _0x3dd580 = 0.35, mouseDampening: _0x5ac6a3 = 0.15, clickSwirl: _0x46fc2c = !0, intro: _0x2b9615 = !0, lightMode: _0xb629fa = !1, transparent: _0x5b6347 = !0, backgroundColor: _0x4ca2c1, paused: _0x52f9ae = !1, dpr: _0x22800a, mixBlendMode: _0x3c5555, className: _0x28f285 = '', style: _0x38bb91, ..._0x5d74d8
}) => {
  const _0xa93fc0 = {
    'nBEEa': function(_0x3bb5cb, _0xdd343f) {
      return _0x3bb5cb * _0xdd343f;
    }, 'ralsP': function(_0x496a16, _0x2ce42a) {
      return _0x496a16 * _0x2ce42a;
    }, 'LuveO': function(_0x38135f, _0x5d9164) {
      return _0x38135f * _0x5d9164;
    }, 'cyFtI': function(_0x55a869, _0x30e43d) {
      return _0x55a869 / _0x30e43d;
    }, 'IUTUT': function(_0x42d719, _0x18e900) {
      return _0x42d719 * _0x18e900;
    }, 'zuSgs': function(_0x3be51d, _0x347147) {
      return _0x3be51d * _0x347147;
    }, 'RWGXa': function(_0x20be5f, _0x1f46a0, _0x4d2941, _0x54df3f) {
      return _0x20be5f(_0x1f46a0, _0x4d2941, _0x54df3f);
    }, 'WLUal': function(_0x3657ca, _0x230b65) {
      return _0x3657ca * _0x230b65;
    }, 'ngJnD': function(_0x276761) {
      return _0x276761();
    }, 'viSHk': function(_0x310f68, _0x52c59f) {
      return _0x310f68 > _0x52c59f;
    }, 'rRNQo': function(_0xc0794e, _0x3fb352) {
      return _0xc0794e < _0x3fb352;
    }, 'eaocl': function(_0x11cdef, _0x20f84a) {
      return _0x11cdef * _0x20f84a;
    }, 'NRStf': function(_0x2e37eb, _0x4fa1f3) {
      return _0x2e37eb >= _0x4fa1f3;
    }, 'xOXxq': function(_0x5f3e4a, _0x14fde3) {
      return _0x5f3e4a <= _0x14fde3;
    }, 'lOwHp': function(_0x32b4b4, _0x2889ea) {
      return _0x32b4b4 - _0x2889ea;
    }, 'COCRo': function(_0x430e33, _0x174b80) {
      return _0x430e33 / _0x174b80;
    }
  };
  let _0x3f770e = (0, r.useRef)(null), _0x56195b = (0, r.useRef)(null), _0x224674 = (0, r.useRef)(null), _0x1ad97c = {
    'colors': Array.isArray(_0x299b4b) && _0x299b4b.length ? _0x299b4b.slice(0, a): ['#ffffff'], 'speed': _0x14a445, 'scale': Math.max(0.05, _0x12b129), 'turbulence': _0x3e64a5, 'fluidity': Math.max(0.001, _0x4e6284), 'rimWidth': Math.max(0.001, _0x4fdf40), 'sharpness': Math.max(0.1, _0x55f173), 'shimmer': Math.max(0, _0x1866c7), 'glow': Math.max(0, _0xed6d6a), 'lineWidth': Math.max(0, _0x1a41cd), 'flow': s[_0x2089f8] ?? s.down, 'opacity': u(_0x2d07c2, 0, 1), 'mouseInteraction': _0x1e44c9, 'mouseStrength': Math.max(0, _0x25984b), 'mouseRadius': Math.max(0.01, _0x3dd580), 'mouseDampening': Math.max(0, _0x5ac6a3), 'clickSwirl': _0x46fc2c, 'intro': _0x2b9615, 'lightMode': _0xb629fa, 'transparent': _0x5b6347, 'backgroundColor': _0x4ca2c1, 'paused': _0x52f9ae, 'dpr': _0x22800a
  }, _0x9b06ca = (0, r.useRef)(_0x1ad97c);
  return _0x9b06ca.current = _0x1ad97c, (0, r.useEffect)(() => {
    const _0x445db0 = {
      'QKRxL': function(_0x536425, _0x9c7fd2) {
        return _0xa93fc0.COCRo(_0x536425, _0x9c7fd2);
      }, 'aUcwK': function(_0x5c1f94) {
        return _0x5c1f94();
      }
    };
    let _0x10cff8 = _0x3f770e.current, _0x220c54 = _0x56195b.current, _0x62c9af = _0x220c54?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x10cff8 || !_0x220c54 || !_0x62c9af) return;
    let _0x1fc75c = f(_0x62c9af);
    if (!_0x1fc75c) return;
    let _0x5283cc = _0x1fc75c.uniforms, _0x382f71 = _0x62c9af.createBuffer(), _0x216612 = _0x62c9af['createVertex' + 'Array']();
    _0x62c9af['bindVertexAr' + 'ray'](_0x216612), _0x62c9af.bindBuffer(_0x62c9af.ARRAY_BUFFER, _0x382f71), _0x62c9af.bufferData(_0x62c9af.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x62c9af.STATIC_DRAW), _0x62c9af['enableVertex' + 'AttribArray'](0), _0x62c9af['vertexAttrib' + 'Pointer'](0, 2, _0x62c9af.FLOAT, !1, 0, 0);
    let _0x5a0955 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x127368 = new Map(), _0x24ce57 = (_0x267965, _0x12f48f) => {
      if (!_0x267965) return _0x12f48f;
      let _0x2983f2 = String(_0x267965);
      if (_0x127368.has(_0x2983f2)) return _0x127368.get(_0x2983f2);
      let _0x39b36d = _0x12f48f;
      if (_0x5a0955) {
        _0x5a0955.clearRect(0, 0, 1, 1), _0x5a0955.fillStyle = '#000000', _0x5a0955.fillStyle = _0x2983f2, _0x5a0955.fillRect(0, 0, 1, 1);
        let[_0x52e34b, _0x27a4bf, _0x3b5e38] = _0x5a0955.getImageData(0, 0, 1, 1).data;
        _0x39b36d = [_0x445db0.QKRxL(_0x52e34b, 255), _0x27a4bf / 255, _0x3b5e38 / 255];
      }
      return _0x127368.set(_0x2983f2, _0x39b36d), _0x39b36d;
    }, _0x480b7f = new Float32Array(24), _0x5a5e08 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x3e7da2 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x46cf1b = {
      'x': 0, 'y': 0, 'active': 0
    }, _0x20ab43 = {
      'x': 0, 'y': 0, 'age': 10
    }, _0x3a9caa = 0, _0x53e942 = _0x9b06ca.current.intro && !_0x5a5e08 ? 0: 1, _0x468503 = 0, _0x229cdf = 0, _0x476c59 = !0, _0x3c334d = () => {
      let _0x540472 = _0x9b06ca.current, _0x12a05b = _0x220c54.width / Math.max(1, _0x10cff8.clientWidth);
      _0x540472.colors.forEach((_0x463000, _0x26ef75) => _0x480b7f.set(_0x24ce57(_0x463000, [1, 1, 1]), _0x26ef75 * 3));
      let _0x1cd5d5 = Math.min(1, _0x53e942);
      _0x62c9af.viewport(0, 0, _0x220c54.width, _0x220c54.height), _0x62c9af.useProgram(_0x1fc75c.program), _0x62c9af['bindVertexAr' + 'ray'](_0x216612), _0x62c9af.uniform2f(_0x5283cc.uResolution, _0x220c54.width, _0x220c54.height), _0x62c9af.uniform1f(_0x5283cc.uTime, _0x3a9caa), _0x62c9af.uniform2f(_0x5283cc.uFlow, _0x540472.flow[0], _0x540472.flow[1]), _0x62c9af.uniform1f(_0x5283cc.uSpeed, _0x540472.speed), _0x62c9af.uniform1f(_0x5283cc.uScale, _0x540472.scale), _0x62c9af.uniform1f(_0x5283cc.uTurbulence, _0x540472.turbulence), _0x62c9af.uniform1f(_0x5283cc.uFluidity, _0x540472.fluidity), _0x62c9af.uniform1f(_0x5283cc.uRimWidth, _0x540472.rimWidth), _0x62c9af.uniform1f(_0x5283cc.uSharpness, _0x540472.sharpness), _0x62c9af.uniform1f(_0x5283cc.uShimmer, _0x540472.shimmer), _0x62c9af.uniform1f(_0x5283cc.uGlow, _0x540472.glow), _0x62c9af.uniform1f(_0x5283cc.uLine, _0xa93fc0.nBEEa(_0xa93fc0.ralsP(_0x540472.lineWidth, _0x12a05b), 0.5)), _0x62c9af.uniform1f(_0x5283cc.uMaxHalf, 28 * _0x12a05b), _0x62c9af.uniform3fv(_0x5283cc.uColors, _0x480b7f), _0x62c9af.uniform1i(_0x5283cc.uColorCount, _0x540472.colors.length), _0x62c9af.uniform4f(_0x5283cc.uMagnet, _0x46cf1b.x, _0x46cf1b.y, _0x46cf1b.active * _0x540472['mouseStrengt' + 'h'], _0x540472.mouseRadius);
      let _0x3aeee2 = _0x20ab43.age, _0x53568f = _0xa93fc0.LuveO(1.9 * Math.min(1, _0xa93fc0.cyFtI(_0x3aeee2, 0.23)), Math.exp(-Math.max(0, _0x3aeee2 - 0.23) * 1.1));
      _0x62c9af.uniform4f(_0x5283cc.uSwirl, _0x20ab43.x, _0x20ab43.y, _0xa93fc0.IUTUT(_0x220c54.height, 0.22) * (1 + _0x3aeee2 * 0.5), _0x3aeee2 < 6 ? _0x53568f: 0), _0x62c9af.uniform1f(_0x5283cc.uReveal, _0xa93fc0.zuSgs(_0xa93fc0.nBEEa(_0x1cd5d5, _0x1cd5d5), 3 - 2 * _0x1cd5d5)), _0x62c9af.uniform1f(_0x5283cc.uLight, +!!_0x540472.lightMode), _0x62c9af.uniform1f(_0x5283cc.uOpaque, +!_0x540472.transparent), _0x62c9af.uniform3fv(_0x5283cc.uBackground, _0x24ce57(_0x540472['backgroundCo' + 'lor'], _0x540472.lightMode ? [1, 1, 1]: [0.0706, 0.0588, 0.0902])), _0x62c9af.uniform1f(_0x5283cc.uOpacity, _0x540472.opacity), _0x62c9af.drawArrays(_0x62c9af.TRIANGLES, 0, 3);
    }, _0xeb4a2 = _0x1fd850 => {
      if (_0x468503 = 0, !_0x476c59 || document.hidden) return;
      let _0x12f295 = _0x9b06ca.current, _0x29e12f = _0x229cdf ? _0xa93fc0.RWGXa(u, (_0x1fd850 - _0x229cdf) / 1000, 0.0005, 0.05): _0xa93fc0.cyFtI(1, 60);
      _0x229cdf = _0x1fd850;
      let _0xcc3b97 = _0x12f295.paused || _0x5a5e08 ? 0: 1;
      _0x3a9caa += _0x29e12f * _0xcc3b97, _0x20ab43.age += _0x29e12f, _0x12f295.intro && !_0x5a5e08 && _0x53e942 < 1 ? _0x53e942 = Math.min(1, _0x53e942 + _0x29e12f / o): (!_0x12f295.intro || _0x5a5e08) && (_0x53e942 = 1);
      let _0x47dbff = _0x12f295['mouseInterac' + 'tion'] && _0x3e7da2.inside, _0x258f1e = _0x12f295['mouseDampeni' + 'ng'] > 0 ? 1 - Math.exp(-_0x29e12f / _0x12f295['mouseDampeni' + 'ng']): 1;
      _0x47dbff && (_0x46cf1b.x += _0xa93fc0.WLUal(_0x3e7da2.x - _0x46cf1b.x, _0x258f1e), _0x46cf1b.y += (_0x3e7da2.y - _0x46cf1b.y) * _0x258f1e);
      let _0x3dd95f = +!!_0x47dbff;
      _0x46cf1b.active += (_0x3dd95f - _0x46cf1b.active) * (1 - Math.exp(-_0x29e12f / 0.3)), Math.abs(_0x3dd95f - _0x46cf1b.active) < 0.001 && (_0x46cf1b.active = _0x3dd95f), _0xa93fc0.ngJnD(_0x3c334d), _0xa93fc0.viSHk(_0xcc3b97, 0) || _0x46cf1b.active !== _0x3dd95f || _0x53e942 < 1 || _0xa93fc0.rRNQo(_0x20ab43.age, 6) ? _0x468503 = requestAnimationFrame(_0xeb4a2): _0x229cdf = 0;
    }, _0x223c1e = () => {
      !_0x468503 && _0x476c59 && !document.hidden && (_0x468503 = requestAnimationFrame(_0xeb4a2));
    }, _0x313d9b = () => {
      let _0x4e7032 = _0x9b06ca.current, _0x5038c4 = Math.max(1, _0x10cff8.clientWidth), _0x1e7df7 = Math.max(1, _0x10cff8.clientHeight), _0x480dad = Math.min(_0x4e7032.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x220c54.width = Math.max(1, Math.round(_0xa93fc0.eaocl(_0x5038c4, _0x480dad))), _0x220c54.height = Math.max(1, Math.round(_0x1e7df7 * _0x480dad)), _0x3c334d(), _0xa93fc0.ngJnD(_0x223c1e);
    }, _0x1f2e3d = _0x190ef3 => {
      let _0x134816 = _0x10cff8['getBoundingC' + 'lientRect'](), _0x1cbeb9 = _0x190ef3.clientX - _0x134816.left, _0x5cdd6e = _0x190ef3.clientY - _0x134816.top, _0x266cd2 = _0x220c54.width / Math.max(1, _0x134816.width);
      _0x3e7da2.inside = _0xa93fc0.NRStf(_0x1cbeb9, 0) && _0x5cdd6e >= 0 && _0xa93fc0.xOXxq(_0x1cbeb9, _0x134816.width) && _0x5cdd6e <= _0x134816.height, _0x3e7da2.x = _0x1cbeb9 * _0x266cd2, _0x3e7da2.y = _0xa93fc0.LuveO(_0xa93fc0.lOwHp(_0x134816.height, _0x5cdd6e), _0x266cd2);
    }, _0x366469 = _0x33ea2b => {
      let _0x647f71 = _0x3e7da2.inside;
      _0x1f2e3d(_0x33ea2b), _0x3e7da2.inside && !_0x647f71 && _0x46cf1b.active < 0.05 && (_0x46cf1b.x = _0x3e7da2.x, _0x46cf1b.y = _0x3e7da2.y), _0x223c1e();
    }, _0x1e6648 = _0x2b089e => {
      _0x366469(_0x2b089e), _0x3e7da2.inside && _0x9b06ca.current.clickSwirl && !_0x5a5e08 && (_0x20ab43.x = _0x3e7da2.x, _0x20ab43.y = _0x3e7da2.y, _0x20ab43.age = 0, _0x223c1e());
    }, _0x4cce07 = _0x18aca8 => {
      _0x18aca8.pointerType !== 'mouse' && (_0x3e7da2.inside = !1);
    }, _0x1ca9d6 = () => {
      _0x3e7da2.inside = !1;
    }, _0x1e0cbd = () => {
      _0x229cdf = 0, _0x223c1e();
    }, _0x53d49d = new ResizeObserver(_0x313d9b);
    _0x53d49d.observe(_0x10cff8);
    let _0x756b88 = new IntersectionObserver(_0x375c88 => {
      _0x476c59 = _0x375c88.some(_0x8f58a3 => _0x8f58a3['isIntersecti' + 'ng']), _0x476c59 && (_0x229cdf = 0, _0x223c1e());
    });
    _0x756b88.observe(_0x10cff8), window['addEventList' + 'ener']('pointermove', _0x366469, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x1e6648, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x4cce07, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x4cce07, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x1ca9d6), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x1e0cbd), _0x313d9b();
    let _0x3799a8 = _0x9b06ca.current.dpr;
    return _0x224674.current = () => {
      let _0x486de7 = _0x9b06ca.current;
      if (_0x486de7.dpr !== _0x3799a8) {
        _0x3799a8 = _0x486de7.dpr, _0x313d9b();
        return;
      }
      _0x468503 || _0x3c334d(), _0x445db0.aUcwK(_0x223c1e);
    }, () => {
      cancelAnimationFrame(_0x468503), _0x224674.current = null, _0x53d49d.disconnect(), _0x756b88.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x366469), window['removeEventL' + 'istener']('pointerdown', _0x1e6648), window['removeEventL' + 'istener']('pointerup', _0x4cce07), window['removeEventL' + 'istener']('pointercance' + 'l', _0x4cce07), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x1ca9d6), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x1e0cbd), _0x62c9af['deleteProgra' + 'm'](_0x1fc75c.program), _0x62c9af.deleteBuffer(_0x382f71), _0x62c9af['deleteVertex' + 'Array'](_0x216612), _0x62c9af.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x224674.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x3f770e, 'className': 'flux-lines-c' + 'ontainer' + (_0x28f285 ? ' ' + _0x28f285: ''), 'style': _0x3c5555 ? {
      ..._0x38bb91, 'mixBlendMode': _0x3c5555
    }
    : _0x38bb91, ..._0x5d74d8, 'children': (0, i.jsx)(_0x3b3ac9, {
      'canvasRef': _0x56195b, 'className': 'flux-lines-c' + 'anvas'
    })
  });
};
export {
  p as default
};

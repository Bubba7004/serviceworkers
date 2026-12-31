import {
  i as _0xeeab51, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x33d6a4
}
from './shell-1OUqMGnN.js';
var r = _0xeeab51(), i = t(), a = 8, o = 1.8, s = {
  'up': [0, 1], 'down': [0, -1], 'left': [-1, 0], 'right': [1, 0]
}, c = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', l = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nprecision' + ' highp int;\n' + 'uniform vec2' + ' uResolution' + ';\nuniform fl' + 'oat uTime;\nu' + 'niform vec2 ' + 'uFlow;\nunifo' + 'rm float uSp' + 'eed;\nuniform' + ' float uScal' + 'e;\nuniform f' + 'loat uTurbul' + 'ence;\nunifor' + 'm float uFlu' + 'idity;\nunifo' + 'rm float uRi' + 'mWidth;\nunif' + 'orm float uS' + 'harpness;\nun' + 'iform float ' + 'uShimmer;\nun' + 'iform float ' + 'uGlow;\nunifo' + 'rm float uLi' + 'ne;\nuniform ' + 'float uMaxHa' + 'lf;\nuniform ' + 'vec3 uColors' + '[' + a + ('];\nuniform i' + 'nt uColorCou' + 'nt;\nuniform ' + 'vec4 uMagnet' + ';\nuniform ve' + 'c4 uSwirl;\nu' + 'niform float' + ' uReveal;\nun' + 'iform float ' + 'uLight;\nunif' + 'orm float uO' + 'paque;\nunifo' + 'rm vec3 uBac' + 'kground;\nuni' + 'form float u' + 'Opacity;\nout' + ' vec4 outCol' + 'or;\n\nfloat h' + 'ash(vec3 p3)' + ' {\n  p3 = fr' + 'act(p3 * 0.1' + '031);\n  p3 +' + '= dot(p3, p3' + '.zyx + 33.33' + ');\n  return ' + 'fract((p3.x ' + '+ p3.y) * p3' + '.z);\n}\n\nfloa' + 't smin(float' + ' a, float b,' + ' float k) {\n' + '  float r = ' + 'exp2(-a / k)' + ' + exp2(-b /' + ' k);\n  retur' + 'n -k * log2(' + 'r);\n}\n\nfloat' + ' sinlerp(flo' + 'at a, float ' + 'b, float w) ' + '{\n  return m' + 'ix(a, b, (si' + 'n(w * 3.1415' + '9265 - 3.141' + '59265 / 2.0)' + ' + 1.0) / 2.' + '0);\n}\n\nfloat' + ' vn(vec2 p, ' + 'float s, flo' + 'at seed) {\n ' + ' vec2 cellp ' + '= floor(p / ' + 's);\n  vec2 r' + 'elp = mod(p,' + ' s);\n  float' + ' g1 = hash(v' + 'ec3(cellp, s' + 'eed));\n  flo' + 'at g2 = hash' + '(vec3(cellp.' + 'x + 1.0, cel' + 'lp.y, seed))' + ';\n  float g3' + ' = hash(vec3' + '(cellp.x + 1' + '.0, cellp.y ' + '+ 1.0, seed)' + ');\n  float g' + '4 = hash(vec' + '3(cellp.x, c' + 'ellp.y + 1.0' + ', seed));\n  ' + 'float bx = s' + 'inlerp(g1, g' + '2, relp.x / ' + 's);\n  float ' + 'tx = sinlerp' + '(g4, g3, rel' + 'p.x / s);\n  ' + 'return sinle' + 'rp(bx, tx, r' + 'elp.y / s);\n' + '}\n\nfloat dbn' + '(vec' + ('2 p, float s' + ', float seed' + ') {\n  float ' + 'o = s / 2.0;' + '\n  float n0 ' + '= vn(p, s, s' + 'eed);\n  floa' + 't n1 = vn(p ' + '+ vec2(o, o)' + ', s, seed + ' + '0.1);\n  floa' + 't n2 = vn(p ' + '+ vec2(-o, o' + '), s, seed +' + ' 0.2);\n  flo' + 'at n3 = vn(p' + ' + vec2(o, -' + 'o), s, seed ' + '+ 0.3);\n  fl' + 'oat n4 = vn(' + 'p + vec2(-o,' + ' -o), s, see' + 'd + 0.4);\n  ' + 'return (2.0 ' + '* n0 + 1.5 *' + ' n1 + 1.25 *' + ' n2 + 1.125 ' + '* n3 + n4) /' + ' 7.0;\n}\n\n\nve' + 'c3 palette(f' + 'loat h) {\n  ' + 'float x = cl' + 'amp(h, 0.0, ' + '1.0) * float' + '(uColorCount' + ' - 1);\n  int' + ' i = int(flo' + 'or(x));\n  in' + 't j = min(i ' + '+ 1, uColorC' + 'ount - 1);\n ' + ' return mix(' + 'uColors[i], ' + 'uColors[j], ' + 'smoothstep(0' + '.0, 1.0, x -' + ' float(i)));' + '\n}\n\nvoid mai' + 'n() {\n  floa' + 't ref = 700.' + '0 / max(uSca' + 'le, 0.05);\n ' + ' vec2 frag =' + ' gl_FragCoor' + 'd.xy;\n  vec2' + ' toMagnet = ' + '(frag - uMag' + 'net.xy) / uR' + 'esolution.y;' + '\n  float pul' + 'l = uMagnet.' + 'z * exp(-dot' + '(toMagnet, t' + 'oMagnet) / (' + 'uMagnet.w * ' + 'uMagnet.w));' + '\n  if (pull ' + '> 0.001) {\n ' + '   float ang' + 'le = pull * ' + '0.55;\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uMa' + 'gnet.xy + ma' + 't2(c, s, -s,' + ' c) * (frag ' + '- uMagnet.xy' + ');\n  }\n  if ' + '(uSwirl.w > ' + '0.0) {\n    v' + 'ec2 ') + ('d = frag - u' + 'Swirl.xy;\n  ' + '  float reac' + 'h = uSwirl.z' + ';\n    float ' + 'angle = uSwi' + 'rl.w * exp(-' + 'dot(d, d) / ' + '(reach * rea' + 'ch));\n    fl' + 'oat c = cos(' + 'angle);\n    ' + 'float s = si' + 'n(angle);\n  ' + '  frag = uSw' + 'irl.xy + mat' + '2(c, s, -s, ' + 'c) * d;\n  }\n' + '  vec2 p = f' + 'rag / uResol' + 'ution.y * re' + 'f;\n\n  float ' + 'spd = 200.0 ' + '* uSpeed;\n  ' + 'float t = uT' + 'ime;\n  vec2 ' + 'dir = uFlow;' + '\n  vec2 perp' + ' = vec2(-dir' + '.y, dir.x);\n' + '  float dist' + 'ort1 = vn(p ' + '+ perp * (t ' + '* spd), 60.0' + ', 10.0) * 50' + '.0 * uTurbul' + 'ence;\n  floa' + 't distort2 =' + ' vn(p - perp' + ' * (t * spd)' + ', 120.0, 15.' + '0) * 100.0 *' + ' uTurbulence' + ';\n  float pe' + 'aks = dbn(p ' + '+ distort1 +' + ' dir * (t * ' + 'spd * 0.5), ' + '40.0, 1.0);\n' + '  float peak' + 's2 = dbn(p +' + ' distort2 - ' + 'dir * (t * s' + 'pd * 0.5), 4' + '0.0, 0.0);\n ' + ' float field' + ' = smin(peak' + 's, peaks2, m' + 'ax(uFluidity' + ', 0.001));\n\n' + '  float slop' + 'e = length(v' + 'ec2(dFdx(fie' + 'ld), dFdy(fi' + 'eld)));\n  fl' + 'oat gap = ab' + 's(field - 0.' + '4);\n  float ' + 'pixels = gap' + ' / max(slope' + ', 1e-6);\n  f' + 'loat halfBan' + 'd = max(uRim' + 'Width, 0.001' + ') * 0.5;\n  f' + 'loat across ' + '= max(gap / ' + 'halfBand, pi' + 'xels / uMaxH' + 'alf);\n  floa' + 't band = 5.0' + ' * uRimWidth' + ' * (1.0 - ac' + 'ross') + (');\n  float r' + 'eveal = smoo' + 'thstep(0.2, ' + '0.85, pull);' + '\n  float shi' + 'mmer = vn(p ' + '+ dir * (t *' + ' spd * 0.5),' + ' 60.0, 12.0)' + ' * uShimmer ' + '* (1.0 - rev' + 'eal * 0.75);' + '\n  float lit' + ' = clamp(ban' + 'd - shimmer,' + ' 0.0, 1.0);\n' + '  float glow' + ' = pow(lit, ' + 'uSharpness) ' + '* uGlow * (1' + '.0 + reveal ' + '* 0.25);\n  f' + 'loat core = ' + 'uLine > 0.0 ' + '? smoothstep' + '(uLine + 0.7' + '5, uLine - 0' + '.75, pixels)' + ' * max(smoot' + 'hstep(0.08, ' + '0.6, glow), ' + 'reveal) : 0.' + '0;\n  float s' + 'hine = clamp' + '(glow, 0.0, ' + '1.0);\n  floa' + 't energy = m' + 'ax(shine * s' + 'hine, core *' + ' 0.85) * uRe' + 'veal;\n\n  flo' + 'at h = clamp' + '(0.5 + (peak' + 's - peaks2) ' + '* 0.8, 0.0, ' + '1.0);\n  vec3' + ' tint = pale' + 'tte(h);\n\n  i' + 'f (uLight > ' + '0.5) {\n    f' + 'loat chroma ' + '= max(tint.r' + ', max(tint.g' + ', tint.b)) -' + ' min(tint.r,' + ' min(tint.g,' + ' tint.b));\n ' + '   vec3 ink ' + '= mix(vec3(0' + '.07, 0.07, 0' + '.08), tint *' + ' 0.55, clamp' + '(chroma * 1.' + '6, 0.0, 1.0)' + ');\n    float' + ' cover = ene' + 'rgy * uOpaci' + 'ty;\n    outC' + 'olor = uOpaq' + 'ue > 0.5 ? v' + 'ec4(mix(uBac' + 'kground, ink' + ', cover), 1.' + '0) : vec4(in' + 'k * cover, c' + 'over);\n    r' + 'eturn;\n  }\n\n' + '  vec3 light' + ' = tint * en' + 'ergy * uOpac' + 'ity;\n  outCo' + 'lor = uOpaqu' + 'e > 0.5 ? ve' + 'c4(u') + ('Background +' + ' light, 1.0)' + ' : vec4(ligh' + 't, max(light' + '.r, max(ligh' + 't.g, light.b' + ')));\n}')), u = (_0x4029bb, _0x406ba0, _0x1b244e) => Math.min(_0x1b244e, Math.max(_0x406ba0, _0x4029bb)), d = (_0x3d4711, _0x3f479b, _0x14575c) => {
  let _0xc7c467 = _0x3d4711.createShader(_0x3f479b);
  return _0xc7c467 ? (_0x3d4711.shaderSource(_0xc7c467, _0x14575c), _0x3d4711['compileShade' + 'r'](_0xc7c467), _0x3d4711['getShaderPar' + 'ameter'](_0xc7c467, _0x3d4711['COMPILE_STAT' + 'US']) ? _0xc7c467: (_0x3d4711.deleteShader(_0xc7c467), null)): null;
}, f = _0x504d88 => {
  const _0x51ae0d = {
    'wOSdU': function(_0x2c02f1, _0xb4179d) {
      return _0x2c02f1 || _0xb4179d;
    }, 'sDLia': function(_0x470fda, _0x50da50) {
      return _0x470fda < _0x50da50;
    }
  };
  let _0x5b71b6 = d(_0x504d88, _0x504d88['VERTEX_SHADE' + 'R'], c), _0x5b125f = d(_0x504d88, _0x504d88['FRAGMENT_SHA' + 'DER'], l), _0x849cf3 = _0x504d88['createProgra' + 'm']();
  if (_0x51ae0d.wOSdU(!_0x5b71b6, !_0x5b125f) || !_0x849cf3) return null;
  if (_0x504d88.attachShader(_0x849cf3, _0x5b71b6), _0x504d88.attachShader(_0x849cf3, _0x5b125f), _0x504d88['bindAttribLo' + 'cation'](_0x849cf3, 0, 'aPosition'), _0x504d88.linkProgram(_0x849cf3), _0x504d88.deleteShader(_0x5b71b6), _0x504d88.deleteShader(_0x5b125f), !_0x504d88['getProgramPa' + 'rameter'](_0x849cf3, _0x504d88.LINK_STATUS)) return _0x504d88['deleteProgra' + 'm'](_0x849cf3), null;
  let _0x2f7546 = {}, _0x5aaa3f = _0x504d88['getProgramPa' + 'rameter'](_0x849cf3, _0x504d88['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x8ec6a0 = 0; _0x51ae0d.sDLia(_0x8ec6a0, _0x5aaa3f); _0x8ec6a0++) {
    let _0x17fd27 = _0x504d88['getActiveUni' + 'form'](_0x849cf3, _0x8ec6a0);
    _0x17fd27 && (_0x2f7546[_0x17fd27.name.replace('[0]', '')] = _0x504d88['getUniformLo' + 'cation'](_0x849cf3, _0x17fd27.name));
  }
  return {
    'program': _0x849cf3, 'uniforms': _0x2f7546
  };
}, p = ({
  colors: _0x24c6f5 = ['#ffffff', '#ffffff', '#ffffff'], speed: _0x5ce70d = 0.5, scale: _0x177d06 = 1.6, turbulence: _0x29f03f = 1, fluidity: _0x51fa61 = 0.1, rimWidth: _0x209246 = 0.2, sharpness: _0x2c41e2 = 2.5, shimmer: _0x2f5193 = 1.5, glow: _0x2d9e44 = 2, lineWidth: _0x4898d0 = 1, flowDirection: _0x2630b4 = 'down', opacity: _0x68f20a = 1, mouseInteraction: _0x587ac9 = !0, mouseStrength: _0x59713b = 1, mouseRadius: _0x378952 = 0.35, mouseDampening: _0x13469e = 0.15, clickSwirl: _0x34eea3 = !0, intro: _0x45509b = !0, lightMode: _0x5d5aca = !1, transparent: _0x335312 = !0, backgroundColor: _0x16986e, paused: _0x2c929b = !1, dpr: _0x469a4e, mixBlendMode: _0x2827ea, className: _0x550939 = '', style: _0x4a3830, ..._0x4b53f3
}) => {
  const _0x584c83 = {
    'mEPCK': function(_0x464b43, _0x501f57) {
      return _0x464b43(_0x501f57);
    }, 'bmLXw': function(_0x393bb3, _0x15c7d3) {
      return _0x393bb3 / _0x15c7d3;
    }, 'aWrXK': function(_0x488e9f, _0x49c4fa) {
      return _0x488e9f * _0x49c4fa;
    }, 'GGdIZ': function(_0x306cf1, _0x4938fd) {
      return _0x306cf1 / _0x4938fd;
    }, 'sUVhh': function(_0x360ce0, _0x4351bb) {
      return _0x360ce0 < _0x4351bb;
    }, 'KOFJO': function(_0x5a6e41, _0x51b1d7) {
      return _0x5a6e41 - _0x51b1d7;
    }, 'OzlyT': function(_0x44c1a4, _0x54eeab) {
      return _0x44c1a4 * _0x54eeab;
    }, 'xLSCd': function(_0x5261e2, _0x56bebb, _0x24f03d) {
      return _0x5261e2(_0x56bebb, _0x24f03d);
    }, 'Ejfvi': function(_0x648584, _0x2b5740) {
      return _0x648584 && _0x2b5740;
    }, 'ZFEAF': function(_0x218bac, _0x29f43c) {
      return _0x218bac / _0x29f43c;
    }, 'EEuOc': function(_0x418d9e, _0xb95a8e) {
      return _0x418d9e(_0xb95a8e);
    }
  };
  let _0x237967 = (0, r.useRef)(null), _0x562c8d = (0, r.useRef)(null), _0x58af2d = (0, r.useRef)(null), _0x33b100 = {
    'colors': Array.isArray(_0x24c6f5) && _0x24c6f5.length ? _0x24c6f5.slice(0, a): ['#ffffff'], 'speed': _0x5ce70d, 'scale': Math.max(0.05, _0x177d06), 'turbulence': _0x29f03f, 'fluidity': Math.max(0.001, _0x51fa61), 'rimWidth': Math.max(0.001, _0x209246), 'sharpness': Math.max(0.1, _0x2c41e2), 'shimmer': Math.max(0, _0x2f5193), 'glow': Math.max(0, _0x2d9e44), 'lineWidth': Math.max(0, _0x4898d0), 'flow': s[_0x2630b4] ?? s.down, 'opacity': u(_0x68f20a, 0, 1), 'mouseInteraction': _0x587ac9, 'mouseStrength': Math.max(0, _0x59713b), 'mouseRadius': Math.max(0.01, _0x378952), 'mouseDampening': Math.max(0, _0x13469e), 'clickSwirl': _0x34eea3, 'intro': _0x45509b, 'lightMode': _0x5d5aca, 'transparent': _0x335312, 'backgroundColor': _0x16986e, 'paused': _0x2c929b, 'dpr': _0x469a4e
  }, _0x5aa120 = (0, r.useRef)(_0x33b100);
  return _0x5aa120.current = _0x33b100, (0, r.useEffect)(() => {
    const _0x24dca3 = {
      'BOEhU': function(_0x362bc1, _0xfec01a) {
        return _0x362bc1 < _0xfec01a;
      }, 'ENive': function(_0x574ffe, _0x1a9f07) {
        return _0x584c83.ZFEAF(_0x574ffe, _0x1a9f07);
      }, 'VdRwt': function(_0x482e67, _0x4281ef) {
        return _0x482e67 * _0x4281ef;
      }, 'ySPRx': function(_0x20ee23, _0x3b4bdd) {
        return _0x584c83.KOFJO(_0x20ee23, _0x3b4bdd);
      }, 'dCVcW': function(_0x527537, _0x4beed2) {
        return _0x527537 * _0x4beed2;
      }, 'VGPxk': function(_0x554765, _0x556419) {
        return _0x554765 - _0x556419;
      }
    };
    let _0x2906f3 = _0x237967.current, _0x4cb22b = _0x562c8d.current, _0x42e367 = _0x4cb22b?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x2906f3 || !_0x4cb22b || !_0x42e367) return;
    let _0x1b03bc = _0x584c83.EEuOc(f, _0x42e367);
    if (!_0x1b03bc) return;
    let _0x18d86f = _0x1b03bc.uniforms, _0xefbe36 = _0x42e367.createBuffer(), _0xa75dd0 = _0x42e367['createVertex' + 'Array']();
    _0x42e367['bindVertexAr' + 'ray'](_0xa75dd0), _0x42e367.bindBuffer(_0x42e367.ARRAY_BUFFER, _0xefbe36), _0x42e367.bufferData(_0x42e367.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x42e367.STATIC_DRAW), _0x42e367['enableVertex' + 'AttribArray'](0), _0x42e367['vertexAttrib' + 'Pointer'](0, 2, _0x42e367.FLOAT, !1, 0, 0);
    let _0x4aa5c0 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x38a944 = new Map(), _0x8b36bb = (_0x17c4d3, _0x215a6f) => {
      if (!_0x17c4d3) return _0x215a6f;
      let _0x3b4793 = _0x584c83.mEPCK(String, _0x17c4d3);
      if (_0x38a944.has(_0x3b4793)) return _0x38a944.get(_0x3b4793);
      let _0x5d4a71 = _0x215a6f;
      if (_0x4aa5c0) {
        _0x4aa5c0.clearRect(0, 0, 1, 1), _0x4aa5c0.fillStyle = '#000000', _0x4aa5c0.fillStyle = _0x3b4793, _0x4aa5c0.fillRect(0, 0, 1, 1);
        let[_0x2264ec, _0x143120, _0x284b0c] = _0x4aa5c0.getImageData(0, 0, 1, 1).data;
        _0x5d4a71 = [_0x2264ec / 255, _0x143120 / 255, _0x284b0c / 255];
      }
      return _0x38a944.set(_0x3b4793, _0x5d4a71), _0x5d4a71;
    }, _0x4351a2 = new Float32Array(24), _0x39cb3a = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x260987 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x5b8da6 = {
      'x': 0, 'y': 0, 'active': 0
    }, _0x4e418f = {
      'x': 0, 'y': 0, 'age': 10
    }, _0x1397b6 = 0, _0x45eaa5 = _0x5aa120.current.intro && !_0x39cb3a ? 0: 1, _0x2e5c57 = 0, _0x3ef4cd = 0, _0x38e984 = !0, _0x576a4b = () => {
      let _0x6eb066 = _0x5aa120.current, _0xdc9f6f = _0x584c83.bmLXw(_0x4cb22b.width, Math.max(1, _0x2906f3.clientWidth));
      _0x6eb066.colors.forEach((_0x5dca63, _0x473b0d) => _0x4351a2.set(_0x8b36bb(_0x5dca63, [1, 1, 1]), _0x473b0d * 3));
      let _0x11f824 = Math.min(1, _0x45eaa5);
      _0x42e367.viewport(0, 0, _0x4cb22b.width, _0x4cb22b.height), _0x42e367.useProgram(_0x1b03bc.program), _0x42e367['bindVertexAr' + 'ray'](_0xa75dd0), _0x42e367.uniform2f(_0x18d86f.uResolution, _0x4cb22b.width, _0x4cb22b.height), _0x42e367.uniform1f(_0x18d86f.uTime, _0x1397b6), _0x42e367.uniform2f(_0x18d86f.uFlow, _0x6eb066.flow[0], _0x6eb066.flow[1]), _0x42e367.uniform1f(_0x18d86f.uSpeed, _0x6eb066.speed), _0x42e367.uniform1f(_0x18d86f.uScale, _0x6eb066.scale), _0x42e367.uniform1f(_0x18d86f.uTurbulence, _0x6eb066.turbulence), _0x42e367.uniform1f(_0x18d86f.uFluidity, _0x6eb066.fluidity), _0x42e367.uniform1f(_0x18d86f.uRimWidth, _0x6eb066.rimWidth), _0x42e367.uniform1f(_0x18d86f.uSharpness, _0x6eb066.sharpness), _0x42e367.uniform1f(_0x18d86f.uShimmer, _0x6eb066.shimmer), _0x42e367.uniform1f(_0x18d86f.uGlow, _0x6eb066.glow), _0x42e367.uniform1f(_0x18d86f.uLine, _0x6eb066.lineWidth * _0xdc9f6f * 0.5), _0x42e367.uniform1f(_0x18d86f.uMaxHalf, 28 * _0xdc9f6f), _0x42e367.uniform3fv(_0x18d86f.uColors, _0x4351a2), _0x42e367.uniform1i(_0x18d86f.uColorCount, _0x6eb066.colors.length), _0x42e367.uniform4f(_0x18d86f.uMagnet, _0x5b8da6.x, _0x5b8da6.y, _0x5b8da6.active * _0x6eb066['mouseStrengt' + 'h'], _0x6eb066.mouseRadius);
      let _0x37756a = _0x4e418f.age, _0x5ca876 = _0x584c83.aWrXK(1.9 * Math.min(1, _0x584c83.GGdIZ(_0x37756a, 0.23)), Math.exp(-Math.max(0, _0x37756a - 0.23) * 1.1));
      _0x42e367.uniform4f(_0x18d86f.uSwirl, _0x4e418f.x, _0x4e418f.y, _0x584c83.aWrXK(_0x584c83.aWrXK(_0x4cb22b.height, 0.22), 1 + _0x37756a * 0.5), _0x584c83.sUVhh(_0x37756a, 6) ? _0x5ca876: 0), _0x42e367.uniform1f(_0x18d86f.uReveal, _0x11f824 * _0x11f824 * _0x584c83.KOFJO(3, _0x584c83.OzlyT(2, _0x11f824))), _0x42e367.uniform1f(_0x18d86f.uLight, +!!_0x6eb066.lightMode), _0x42e367.uniform1f(_0x18d86f.uOpaque, +!_0x6eb066.transparent), _0x42e367.uniform3fv(_0x18d86f.uBackground, _0x584c83.xLSCd(_0x8b36bb, _0x6eb066['backgroundCo' + 'lor'], _0x6eb066.lightMode ? [1, 1, 1]: [0.0706, 0.0588, 0.0902])), _0x42e367.uniform1f(_0x18d86f.uOpacity, _0x6eb066.opacity), _0x42e367.drawArrays(_0x42e367.TRIANGLES, 0, 3);
    }, _0x42b16a = _0x4459b7 => {
      if (_0x2e5c57 = 0, !_0x38e984 || document.hidden) return;
      let _0x272c3a = _0x5aa120.current, _0x4ab827 = _0x3ef4cd ? u((_0x4459b7 - _0x3ef4cd) / 1000, 0.0005, 0.05): 1 / 60;
      _0x3ef4cd = _0x4459b7;
      let _0x385cf7 = _0x272c3a.paused || _0x39cb3a ? 0: 1;
      _0x1397b6 += _0x4ab827 * _0x385cf7, _0x4e418f.age += _0x4ab827, _0x272c3a.intro && !_0x39cb3a && _0x24dca3.BOEhU(_0x45eaa5, 1) ? _0x45eaa5 = Math.min(1, _0x45eaa5 + _0x4ab827 / o): (!_0x272c3a.intro || _0x39cb3a) && (_0x45eaa5 = 1);
      let _0x30fe38 = _0x272c3a['mouseInterac' + 'tion'] && _0x260987.inside, _0x305ad9 = _0x272c3a['mouseDampeni' + 'ng'] > 0 ? 1 - Math.exp(_0x24dca3.ENive(-_0x4ab827, _0x272c3a['mouseDampeni' + 'ng'])): 1;
      _0x30fe38 && (_0x5b8da6.x += _0x24dca3.VdRwt(_0x24dca3.ySPRx(_0x260987.x, _0x5b8da6.x), _0x305ad9), _0x5b8da6.y += (_0x260987.y - _0x5b8da6.y) * _0x305ad9);
      let _0x447cae = +!!_0x30fe38;
      _0x5b8da6.active += _0x24dca3.ySPRx(_0x447cae, _0x5b8da6.active) * (1 - Math.exp(-_0x4ab827 / 0.3)), Math.abs(_0x447cae - _0x5b8da6.active) < 0.001 && (_0x5b8da6.active = _0x447cae), _0x576a4b(), _0x385cf7 > 0 || _0x5b8da6.active !== _0x447cae || _0x45eaa5 < 1 || _0x4e418f.age < 6 ? _0x2e5c57 = requestAnimationFrame(_0x42b16a): _0x3ef4cd = 0;
    }, _0x55a1c2 = () => {
      _0x584c83.Ejfvi(!_0x2e5c57, _0x38e984) && !document.hidden && (_0x2e5c57 = requestAnimationFrame(_0x42b16a));
    }, _0x1be0ce = () => {
      let _0x18c4e6 = _0x5aa120.current, _0x379fc8 = Math.max(1, _0x2906f3.clientWidth), _0x2ccbd1 = Math.max(1, _0x2906f3.clientHeight), _0x1e0dbc = Math.min(_0x18c4e6.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x4cb22b.width = Math.max(1, Math.round(_0x24dca3.dCVcW(_0x379fc8, _0x1e0dbc))), _0x4cb22b.height = Math.max(1, Math.round(_0x2ccbd1 * _0x1e0dbc)), _0x576a4b(), _0x55a1c2();
    }, _0x3a4522 = _0x3cd9aa => {
      let _0x57a3bc = _0x2906f3['getBoundingC' + 'lientRect'](), _0x49b061 = _0x24dca3.VGPxk(_0x3cd9aa.clientX, _0x57a3bc.left), _0x3b5d3a = _0x24dca3.ySPRx(_0x3cd9aa.clientY, _0x57a3bc.top), _0x4ba3f6 = _0x4cb22b.width / Math.max(1, _0x57a3bc.width);
      _0x260987.inside = _0x49b061 >= 0 && _0x3b5d3a >= 0 && _0x49b061 <= _0x57a3bc.width && _0x3b5d3a <= _0x57a3bc.height, _0x260987.x = _0x49b061 * _0x4ba3f6, _0x260987.y = (_0x57a3bc.height - _0x3b5d3a) * _0x4ba3f6;
    }, _0x123eed = _0x66f88 => {
      let _0xbd4a39 = _0x260987.inside;
      _0x3a4522(_0x66f88), _0x260987.inside && !_0xbd4a39 && _0x5b8da6.active < 0.05 && (_0x5b8da6.x = _0x260987.x, _0x5b8da6.y = _0x260987.y), _0x55a1c2();
    }, _0x1514c1 = _0x45145f => {
      _0x123eed(_0x45145f), _0x260987.inside && _0x5aa120.current.clickSwirl && !_0x39cb3a && (_0x4e418f.x = _0x260987.x, _0x4e418f.y = _0x260987.y, _0x4e418f.age = 0, _0x55a1c2());
    }, _0x18a556 = _0x1f19dd => {
      _0x1f19dd.pointerType !== 'mouse' && (_0x260987.inside = !1);
    }, _0x2ee09d = () => {
      _0x260987.inside = !1;
    }, _0x29515f = () => {
      _0x3ef4cd = 0, _0x55a1c2();
    }, _0x337885 = new ResizeObserver(_0x1be0ce);
    _0x337885.observe(_0x2906f3);
    let _0x10c60e = new IntersectionObserver(_0x3d6def => {
      _0x38e984 = _0x3d6def.some(_0x2c4c6e => _0x2c4c6e['isIntersecti' + 'ng']), _0x38e984 && (_0x3ef4cd = 0, _0x55a1c2());
    });
    _0x10c60e.observe(_0x2906f3), window['addEventList' + 'ener']('pointermove', _0x123eed, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerdown', _0x1514c1, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointerup', _0x18a556, {
      'passive': !0
    }), window['addEventList' + 'ener']('pointercance' + 'l', _0x18a556, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x2ee09d), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x29515f), _0x1be0ce();
    let _0x4234bb = _0x5aa120.current.dpr;
    return _0x58af2d.current = () => {
      let _0x51d95b = _0x5aa120.current;
      if (_0x51d95b.dpr !== _0x4234bb) {
        _0x4234bb = _0x51d95b.dpr, _0x1be0ce();
        return;
      }
      _0x2e5c57 || _0x576a4b(), _0x55a1c2();
    }, () => {
      cancelAnimationFrame(_0x2e5c57), _0x58af2d.current = null, _0x337885.disconnect(), _0x10c60e.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x123eed), window['removeEventL' + 'istener']('pointerdown', _0x1514c1), window['removeEventL' + 'istener']('pointerup', _0x18a556), window['removeEventL' + 'istener']('pointercance' + 'l', _0x18a556), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x2ee09d), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x29515f), _0x42e367['deleteProgra' + 'm'](_0x1b03bc.program), _0x42e367.deleteBuffer(_0xefbe36), _0x42e367['deleteVertex' + 'Array'](_0xa75dd0), _0x42e367.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x58af2d.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x237967, 'className': 'flux-lines-c' + 'ontainer' + (_0x550939 ? ' ' + _0x550939: ''), 'style': _0x2827ea ? {
      ..._0x4a3830, 'mixBlendMode': _0x2827ea
    }
    : _0x4a3830, ..._0x4b53f3, 'children': (0, i.jsx)(_0x33d6a4, {
      'canvasRef': _0x562c8d, 'className': 'flux-lines-c' + 'anvas'
    })
  });
};
export {
  p as default
};

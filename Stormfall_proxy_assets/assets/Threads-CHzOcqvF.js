import {
  r as _0x32dc4a, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x2d1b11
}
from './shell-Cuk7I4Qz.js';
var r = _0x32dc4a(), i = t(), a = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 a' + 'Point;\nunifo' + 'rm float uTi' + 'me;\nuniform ' + 'vec2 uResolu' + 'tion;\nunifor' + 'm vec2 uFram' + 'e;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uDist' + 'ance;\nunifor' + 'm vec2 uMous' + 'e;\nuniform f' + 'loat uCount;' + '\nuniform flo' + 'at uThicknes' + 's;\nuniform f' + 'loat uSoftne' + 'ss;\nuniform ' + 'float uWaves' + ';\nuniform fl' + 'oat uSplit;\n' + 'uniform floa' + 't uFray;\nuni' + 'form float u' + 'Seed;\nunifor' + 'm vec2 uTurn' + ';\nuniform ve' + 'c4 uPart;\nun' + 'iform float ' + 'uTaper;\nout ' + 'float vEdge;' + '\nout float v' + 'Band;\nout fl' + 'oat vDraw;\no' + 'ut float vAl' + 'pha;\nout flo' + 'at vIndex;\n\n' + 'float Perlin' + '2D(vec2 P) {' + '\n  vec2 Pi =' + ' floor(P);\n ' + ' vec4 Pf_Pfm' + 'in1 = P.xyxy' + ' - vec4(Pi, ' + 'Pi + 1.0);\n ' + ' vec4 Pt = v' + 'ec4(Pi.xy, P' + 'i.xy + 1.0);' + '\n  Pt = Pt -' + ' floor(Pt * ' + '(1.0 / 71.0)' + ') * 71.0;\n  ' + 'Pt += vec2(2' + '6.0, 161.0).' + 'xyxy;\n  Pt *' + '= Pt;\n  Pt =' + ' Pt.xzxz * P' + 't.yyww;\n  ve' + 'c4 hash_x = ' + 'fract(Pt * (' + '1.0 / 951.13' + '5664));\n  ve' + 'c4 hash_y = ' + 'fract(Pt * (' + '1.0 / 642.94' + '9883));\n  ve' + 'c4 grad_x = ' + 'hash_x - 0.4' + '9999;\n  vec4' + ' grad_y = ha' + 'sh_y - 0.499' + '99;\n  vec4 g' + 'rad_results ' + '= inversesqr' + 't(grad_x * g' + 'rad_x + grad' + '_y * grad_y)' + ' * (grad_x *' + ' Pf_' + ('Pfmin1.xzxz ' + '+ grad_y * P' + 'f_Pfmin1.yyw' + 'w);\n  grad_r' + 'esults *= 1.' + '414213562373' + '0950;\n  vec2' + ' blend = Pf_' + 'Pfmin1.xy * ' + 'Pf_Pfmin1.xy' + ' * Pf_Pfmin1' + '.xy * (Pf_Pf' + 'min1.xy * (P' + 'f_Pfmin1.xy ' + '* 6.0 - 15.0' + ') + 10.0);\n ' + ' vec4 blend2' + ' = vec4(blen' + 'd, vec2(1.0 ' + '- blend));\n ' + ' return dot(' + 'grad_results' + ', blend2.zxz' + 'x * blend2.w' + 'wyy);\n}\n\nvoi' + 'd main() {\n ' + ' float perc ' + '= float(gl_I' + 'nstanceID) /' + ' uCount;\n  f' + 'loat x = aPo' + 'int.x;\n  flo' + 'at pixel = 1' + '.0 / max(uRe' + 'solution.x, ' + 'uResolution.' + 'y);\n  float ' + 'splitPoint =' + ' uSplit + pe' + 'rc * uFray;\n' + '  float ampl' + 'itudeNormal ' + '= smoothstep' + '(splitPoint,' + ' max(0.7, sp' + 'litPoint + 0' + '.2), x);\n  f' + 'loat finalAm' + 'plitude = am' + 'plitudeNorma' + 'l * 0.5 * uA' + 'mplitude * (' + '1.0 + (uMous' + 'e.y - 0.5) *' + ' 0.2);\n  flo' + 'at timeScale' + 'd = uTime / ' + '10.0 + (uMou' + 'se.x - 0.5);' + '\n  float blu' + 'r = smoothst' + 'ep(splitPoin' + 't, splitPoin' + 't + 0.05, x)' + ' * perc;\n  f' + 'loat xnoise ' + '= mix(\n    P' + 'erlin2D(vec2' + '(timeScaled ' + '* 2.5 + uSee' + 'd, (x * uWav' + 'es + perc) *' + ' 2.5)),\n    ' + 'Perlin2D(vec' + '2(timeScaled' + ' * 3.5 + uSe' + 'ed, (x * uWa' + 'ves + timeSc' + 'aled) * 3.5)' + ') / 1.5,\n   ' + ' x * 0.3\n  )' + ';\n  float y ' + '= 0.5 + (per' + 'c - ') + ('0.5) * uDist' + 'ance + xnois' + 'e / 2.0 * fi' + 'nalAmplitude' + ';\n  vec2 loc' + 'al = vec2((x' + ' - 0.5) * uF' + 'rame.x, (y -' + ' 0.5) * uFra' + 'me.y);\n  if ' + '(uPart.z > 0' + '.0) {\n    ve' + 'c2 delta = l' + 'ocal - uPart' + '.xy;\n    flo' + 'at reach = u' + 'Part.w;\n    ' + 'float pull =' + ' exp(-dot(de' + 'lta, delta) ' + '/ (reach * r' + 'each));\n    ' + 'local.y += d' + 'elta.y * pul' + 'l * uPart.z;' + '\n  }\n  float' + ' width = 7.0' + ' * uThicknes' + 's * pixel * ' + '(1.0 - perc)' + ';\n  float ba' + 'nd = (width ' + '/ 2.0 + 10.0' + ' * uSoftness' + ' * pixel * b' + 'lur) * uFram' + 'e.y;\n  float' + ' draw = max(' + 'band, 1.0);\n' + '  local.y +=' + ' aPoint.y * ' + 'draw;\n  vec2' + ' turned = ve' + 'c2(local.x *' + ' uTurn.x - l' + 'ocal.y * uTu' + 'rn.y, local.' + 'x * uTurn.y ' + '+ local.y * ' + 'uTurn.x);\n  ' + 'gl_Position ' + '= vec4(turne' + 'd / (uResolu' + 'tion * 0.5),' + ' 0.0, 1.0);\n' + '  vEdge = aP' + 'oint.y * dra' + 'w;\n  vBand =' + ' band;\n  vDr' + 'aw = draw;\n ' + ' vAlpha = 1.' + '0 - smoothst' + 'ep(0.0, 1.0,' + ' pow(perc, 0' + '.3)) * uTape' + 'r;\n  vIndex ' + '= perc;\n}'), o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin float ' + 'vEdge;\nin fl' + 'oat vBand;\ni' + 'n float vDra' + 'w;\nin float ' + 'vAlpha;\nin f' + 'loat vIndex;' + '\nuniform vec' + '3 uColor;\nun' + 'iform vec3 u' + 'Accent;\nout ' + 'vec4 outColo' + 'r;\nvoid main' + '() {\n  float' + ' coverage = ' + '(1.0 - smoot' + 'hstep(0.0, v' + 'Draw, abs(vE' + 'dge))) * (vB' + 'and / vDraw)' + ' * vAlpha;\n ' + ' outColor = ' + 'vec4(mix(uCo' + 'lor, uAccent' + ', vIndex) * ' + 'coverage, co' + 'verage);\n}', s = '#version 300' + ' es\nin vec2 ' + 'aPosition;\no' + 'ut vec2 vUv;' + '\nvoid main()' + ' {\n  vUv = a' + 'Position * 0' + '.5 + 0.5;\n  ' + 'gl_Position ' + '= vec4(aPosi' + 'tion, 0.0, 1' + '.0);\n}', c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 v' + 'Uv;\nuniform ' + 'sampler2D uL' + 'ines;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uOpac' + 'ity;\nuniform' + ' float uCurv' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat smoothe' + 'rstep(float ' + 'edge, float ' + 'x) {\n  float' + ' t = clamp(x' + ' / edge, 0.0' + ', 1.0);\n  re' + 'turn t * t *' + ' t * (t * (t' + ' * 6.0 - 15.' + '0) + 10.0);\n' + '}\n\nvoid main' + '() {\n  vec4 ' + 'lines = text' + 'ure(uLines, ' + 'vUv);\n  floa' + 't alpha = li' + 'nes.a;\n  vec' + '3 color = al' + 'pha > 0.0001' + ' ? lines.rgb' + ' / alpha : v' + 'ec3(0.0);\n  ' + 'float mask =' + ' uOpacity;\n ' + ' if (uFade >' + ' 0.0) {\n    ' + 'vec2 px = vU' + 'v * uResolut' + 'ion;\n    flo' + 'at edge = uF' + 'ade * min(uR' + 'esolution.x,' + ' uResolution' + '.y) * 0.5;\n ' + '   mask *= s' + 'mootherstep(' + 'edge, px.x) ' + '* smootherst' + 'ep(edge, uRe' + 'solution.x -' + ' px.x);\n    ' + 'mask *= smoo' + 'therstep(edg' + 'e, px.y) * s' + 'mootherstep(' + 'edge, uResol' + 'ution.y - px' + '.y);\n  }\n  o' + 'utColor = ve' + 'c4(color * p' + 'ow(alpha, uC' + 'urve), alpha' + ') * mask;\n}', l = 1920, u = (_0x2c7676, _0x57365a, _0x56fc9f) => Math.min(_0x56fc9f, Math.max(_0x57365a, _0x2c7676)), d = (_0x47a733, _0x2f2185, _0x44c3cb) => {
  let _0x217472 = _0x47a733.createShader(_0x2f2185);
  return _0x217472 ? (_0x47a733.shaderSource(_0x217472, _0x44c3cb), _0x47a733['compileShade' + 'r'](_0x217472), _0x47a733['getShaderPar' + 'ameter'](_0x217472, _0x47a733['COMPILE_STAT' + 'US']) ? _0x217472: (_0x47a733.deleteShader(_0x217472), null)): null;
}, f = (_0x42beab, _0x5c638d, _0x586443) => {
  let _0x4bf926 = d(_0x42beab, _0x42beab['VERTEX_SHADE' + 'R'], _0x5c638d), _0x751a7b = d(_0x42beab, _0x42beab['FRAGMENT_SHA' + 'DER'], _0x586443), _0x257b6d = _0x42beab['createProgra' + 'm']();
  return!_0x4bf926 || !_0x751a7b || !_0x257b6d ? null: (_0x42beab.attachShader(_0x257b6d, _0x4bf926), _0x42beab.attachShader(_0x257b6d, _0x751a7b), _0x42beab.linkProgram(_0x257b6d), _0x42beab.deleteShader(_0x4bf926), _0x42beab.deleteShader(_0x751a7b), _0x42beab['getProgramPa' + 'rameter'](_0x257b6d, _0x42beab.LINK_STATUS) ? _0x257b6d: (_0x42beab['deleteProgra' + 'm'](_0x257b6d), null));
}, p = (_0x3c7982, _0x5094e7, _0x431af0) => {
  let _0x3e6f5a = {};
  for (let _0x29a33f of _0x431af0) _0x3e6f5a[_0x29a33f] = _0x3c7982['getUniformLo' + 'cation'](_0x5094e7, _0x29a33f);
  return _0x3e6f5a;
}, m = ({
  color: _0x552417 = [1, 1, 1], accentColor: _0x396f68, amplitude: _0x332ba5 = 1.7, distance: _0x57e056 = 0.4, enableMouseInteraction: _0x365a68 = !1, lineCount: _0xe6b09c = 90, thickness: _0x1ac213 = 0.6, softness: _0x4b9a9e = 1.3, speed: _0x3866d7 = 0.6, waves: _0x451c0f = 1.05, split: _0x46f5b4 = 0.04, fray: _0x2491e5 = 0.5, angle: _0x395fd2 = 25, seed: _0x46d2de = 0, parting: _0x468809 = 0, taper: _0x191483 = 0.85, brightness: _0x56c819 = 1.4, fade: _0x4d648f = 0, opacity: _0x2bfa0b = 1, paused: _0x5eb06b = !1, ..._0x4e1fd1
}) => {
  const _0x7e25e0 = {
    'hkvWQ': function(_0x440054, _0x39015e) {
      return _0x440054 * _0x39015e;
    }, 'ulDJM': function(_0x437102, _0x4791b5, _0xb4d4ce, _0x4dc501) {
      return _0x437102(_0x4791b5, _0xb4d4ce, _0x4dc501);
    }, 'Sokyo': function(_0x3e685f) {
      return _0x3e685f();
    }, 'gZkdE': function(_0xa8f09) {
      return _0xa8f09();
    }, 'nuqvr': function(_0xddc600) {
      return _0xddc600();
    }, 'NqUFw': function(_0x1376ff) {
      return _0x1376ff();
    }, 'xmwfd': function(_0x9ba52, _0x3b1acc) {
      return _0x9ba52 - _0x3b1acc;
    }, 'wxjKD': function(_0x18dc97, _0x4f8115) {
      return _0x18dc97 || _0x4f8115;
    }
  };
  let _0x178a3d = (0, r.useRef)(null), _0x33ea69 = (0, r.useRef)(null), _0x53ce19 = (0, r.useRef)(null), _0x24ec92 = {
    'color': _0x552417, 'accentColor': _0x396f68, 'colorKey': (Array.isArray(_0x552417) ? _0x552417.join(','): String(_0x552417)) + '|' + (Array.isArray(_0x396f68) ? _0x396f68.join(','): String(_0x396f68 ?? '')), 'amplitude': _0x332ba5, 'distance': _0x57e056, 'enableMouseInteraction': _0x365a68, 'lineCount': u(Math.round(_0xe6b09c), 1, 400), 'thickness': Math.max(0, _0x1ac213), 'softness': Math.max(0, _0x4b9a9e), 'speed': _0x3866d7, 'waves': Math.max(0, _0x451c0f), 'split': u(_0x46f5b4, 0, 1), 'fray': u(_0x2491e5, 0, 1), 'angle': _0x395fd2, 'seed': _0x46d2de, 'parting': u(_0x468809, 0, 1), 'taper': u(_0x191483, 0, 1), 'brightness': _0x7e25e0.ulDJM(u, _0x56c819, 0.25, 2), 'fade': u(_0x4d648f, 0, 1), 'opacity': u(_0x2bfa0b, 0, 1), 'paused': _0x5eb06b
  }, _0x27488f = (0, r.useRef)(_0x24ec92);
  _0x27488f.current = _0x24ec92, (0, r.useEffect)(() => {
    const _0x4bee96 = {
      'bAXoa': function(_0x579758, _0x4a995e) {
        return _0x579758(_0x4a995e);
      }, 'davps': function(_0x108b1b, _0x39093e) {
        return _0x108b1b(_0x39093e);
      }, 'JNREG': function(_0x1eb61c, _0x12c370) {
        return _0x1eb61c / _0x12c370;
      }, 'FkJAZ': function(_0x105e36, _0x3caee3) {
        return _0x105e36 * _0x3caee3;
      }, 'UIsCi': function(_0x434a1d, _0x11494f) {
        return _0x434a1d - _0x11494f;
      }, 'qExan': function(_0x35247b, _0x2c5267) {
        return _0x35247b / _0x2c5267;
      }, 'BKgLu': function(_0x57d8d1, _0x2ef0da) {
        return _0x57d8d1 > _0x2ef0da;
      }, 'OHGdy': function(_0x4830da, _0x306f4b) {
        return _0x4830da > _0x306f4b;
      }, 'ebQcX': function(_0x84b68a, _0x22b2c9) {
        return _0x7e25e0.xmwfd(_0x84b68a, _0x22b2c9);
      }, 'gfcpq': function(_0x207231, _0x328f05) {
        return _0x207231 || _0x328f05;
      }, 'Codbn': function(_0x501ecf, _0x489448) {
        return _0x501ecf >= _0x489448;
      }, 'fjPwO': function(_0x59b720) {
        return _0x59b720();
      }, 'THwYP': function(_0x4f8191) {
        return _0x4f8191();
      }
    };
    let _0x1c92c5 = _0x178a3d.current, _0x957409 = _0x33ea69.current, _0x134689 = _0x957409?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x1c92c5 || !_0x957409 || !_0x134689) return;
    let _0x2a23d3 = f(_0x134689, a, o), _0x43b619 = f(_0x134689, s, c);
    if (_0x7e25e0.wxjKD(!_0x2a23d3, !_0x43b619)) return;
    let _0x48e70c = p(_0x134689, _0x2a23d3, ['uTime', 'uResolution', 'uFrame', 'uAmplitude', 'uDistance', 'uMouse', 'uCount', 'uThickness', 'uSoftness', 'uWaves', 'uSplit', 'uFray', 'uSeed', 'uTurn', 'uPart', 'uTaper', 'uColor', 'uAccent']), _0x2268c0 = p(_0x134689, _0x43b619, ['uLines', 'uResolution', 'uFade', 'uOpacity', 'uCurve']), _0x359635 = _0x134689['createVertex' + 'Array'](), _0xeecc22 = _0x134689.createBuffer();
    _0x134689['bindVertexAr' + 'ray'](_0x359635), _0x134689.bindBuffer(_0x134689.ARRAY_BUFFER, _0xeecc22);
    let _0x1abf68 = _0x134689['getAttribLoc' + 'ation'](_0x2a23d3, 'aPoint');
    _0x134689['enableVertex' + 'AttribArray'](_0x1abf68), _0x134689['vertexAttrib' + 'Pointer'](_0x1abf68, 2, _0x134689.FLOAT, !1, 0, 0);
    let _0x18671d = _0x134689['createVertex' + 'Array'](), _0x2e637a = _0x134689.createBuffer();
    _0x134689['bindVertexAr' + 'ray'](_0x18671d), _0x134689.bindBuffer(_0x134689.ARRAY_BUFFER, _0x2e637a), _0x134689.bufferData(_0x134689.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x134689.STATIC_DRAW);
    let _0x147781 = _0x134689['getAttribLoc' + 'ation'](_0x43b619, 'aPosition');
    _0x134689['enableVertex' + 'AttribArray'](_0x147781), _0x134689['vertexAttrib' + 'Pointer'](_0x147781, 2, _0x134689.FLOAT, !1, 0, 0), _0x134689['bindVertexAr' + 'ray'](null);
    let _0x13e024 = _0x134689['createTextur' + 'e'](), _0x27f603 = _0x134689['createFrameb' + 'uffer']();
    _0x134689.bindTexture(_0x134689.TEXTURE_2D, _0x13e024), _0x134689['texParameter' + 'i'](_0x134689.TEXTURE_2D, _0x134689['TEXTURE_MIN_' + 'FILTER'], _0x134689.NEAREST), _0x134689['texParameter' + 'i'](_0x134689.TEXTURE_2D, _0x134689['TEXTURE_MAG_' + 'FILTER'], _0x134689.NEAREST), _0x134689['texParameter' + 'i'](_0x134689.TEXTURE_2D, _0x134689['TEXTURE_WRAP' + '_S'], _0x134689['CLAMP_TO_EDG' + 'E']), _0x134689['texParameter' + 'i'](_0x134689.TEXTURE_2D, _0x134689['TEXTURE_WRAP' + '_T'], _0x134689['CLAMP_TO_EDG' + 'E']);
    let _0x319bf4 = document['createElemen' + 't']('canvas');
    _0x319bf4.width = 1, _0x319bf4.height = 1;
    let _0x5c03bc = _0x319bf4.getContext('2d', {
      'willReadFrequently': !0
    }), _0x7bf0ea = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x9f6f8 = {
      'time': 0, 'width': 1, 'height': 1, 'segments': 0, 'colorKey': '', 'color': [1, 1, 1], 'accent': [1, 1, 1], 'mouse': [0.5, 0.5], 'targetMouse': [0.5, 0.5], 'pointer': [0, 0], 'targetPointer': [0, 0], 'presence': 0, 'inside': !1
    }, _0x12c30c = 0, _0x122da9 = 0, _0x5b7a29 = !0, _0x31be32 = !0, _0x30e73c = _0x42a747 => {
      if (Array.isArray(_0x42a747)) return[0, 1, 2].map(_0x157c4a => u(Number(_0x42a747[_0x157c4a] ?? 1), 0, 1));
      if (!_0x5c03bc) return[1, 1, 1];
      _0x5c03bc.clearRect(0, 0, 1, 1), _0x5c03bc.fillStyle = '#ffffff', _0x5c03bc.fillStyle = _0x4bee96.bAXoa(String, _0x42a747), _0x5c03bc.fillRect(0, 0, 1, 1);
      let[_0x1ad19f, _0x1d1cf3, _0x569d87] = _0x5c03bc.getImageData(0, 0, 1, 1).data;
      return[_0x1ad19f / 255, _0x1d1cf3 / 255, _0x569d87 / 255];
    }, _0x186fe9 = _0x50dce1 => {
      _0x50dce1.colorKey !== _0x9f6f8.colorKey && (_0x9f6f8.colorKey = _0x50dce1.colorKey, _0x9f6f8.color = _0x30e73c(_0x50dce1.color), _0x9f6f8.accent = _0x50dce1.accentColor === void 0 || _0x50dce1.accentColor === null ? _0x9f6f8.color: _0x30e73c(_0x50dce1.accentColor));
    }, _0x1387c5 = _0xd3d203 => {
      if (_0xd3d203 === _0x9f6f8.segments) return;
      _0x9f6f8.segments = _0xd3d203;
      let _0x1d9c04 = new Float32Array((_0xd3d203 + 1) * 4);
      for (let _0x14d75d = 0; _0x14d75d <= _0xd3d203; _0x14d75d++) {
        let _0x174b11 = _0x14d75d / _0xd3d203;
        _0x1d9c04.set([_0x174b11, -1, _0x174b11, 1], _0x14d75d * 4);
      }
      _0x134689.bindBuffer(_0x134689.ARRAY_BUFFER, _0xeecc22), _0x134689.bufferData(_0x134689.ARRAY_BUFFER, _0x1d9c04, _0x134689.STATIC_DRAW);
    }, _0xa0a99c = () => {
      let _0x3154a9 = Math.max(1, _0x1c92c5.clientWidth), _0x2bf9e9 = Math.max(1, _0x1c92c5.clientHeight), _0x4e0854 = Math.min(window['devicePixelR' + 'atio'] || 1, 2), _0x19f667 = Math.max(_0x3154a9, _0x2bf9e9) * _0x4e0854, _0x3823a9 = _0x19f667 > l ? _0x7e25e0.hkvWQ(_0x4e0854, l) / _0x19f667: _0x4e0854;
      _0x957409.width = Math.max(1, Math.round(_0x3154a9 * _0x3823a9)), _0x957409.height = Math.max(1, Math.round(_0x2bf9e9 * _0x3823a9)), _0x9f6f8.width = _0x3154a9, _0x9f6f8.height = _0x2bf9e9, _0x134689.bindTexture(_0x134689.TEXTURE_2D, _0x13e024), _0x134689.texImage2D(_0x134689.TEXTURE_2D, 0, _0x134689.RGBA, _0x957409.width, _0x957409.height, 0, _0x134689.RGBA, _0x134689['UNSIGNED_BYT' + 'E'], null), _0x134689['bindFramebuf' + 'fer'](_0x134689.FRAMEBUFFER, _0x27f603), _0x134689['framebufferT' + 'exture2D'](_0x134689.FRAMEBUFFER, _0x134689['COLOR_ATTACH' + 'MENT0'], _0x134689.TEXTURE_2D, _0x13e024, 0), _0x134689['bindFramebuf' + 'fer'](_0x134689.FRAMEBUFFER, null), _0x1387c5(_0x7e25e0.ulDJM(u, Math.round(_0x3154a9 / 3), 96, 640)), _0x7e25e0.Sokyo(_0x2f342f);
    }, _0x2f342f = () => {
      let _0x26c15d = _0x27488f.current;
      _0x4bee96.davps(_0x186fe9, _0x26c15d);
      let _0x3f5974 = _0x957409.width, _0x10cbf9 = _0x957409.height, _0x3b48aa = _0x4bee96.JNREG(_0x26c15d.angle * Math.PI, 180), _0x180188 = Math.cos(_0x3b48aa), _0x346c83 = Math.sin(_0x3b48aa), _0x557cfd = Math.abs(_0x4bee96.FkJAZ(_0x3f5974, _0x180188)) + Math.abs(_0x4bee96.FkJAZ(_0x10cbf9, _0x346c83)), _0x171e5e = Math.abs(_0x3f5974 * _0x346c83) + Math.abs(_0x10cbf9 * _0x180188), _0x5308b8 = _0x3f5974 / _0x9f6f8.width, _0x5f13ec = _0x26c15d['enableMouseI' + 'nteraction'] ? _0x9f6f8.mouse: [0.5, 0.5], _0x305f52 = _0x26c15d.parting * _0x9f6f8.presence * 2, _0x13ed38 = _0x9f6f8.pointer[0] * _0x5308b8, _0x188f6f = _0x9f6f8.pointer[1] * _0x5308b8, _0x47d42c = [_0x13ed38 * _0x180188 + _0x188f6f * _0x346c83, -_0x13ed38 * _0x346c83 + _0x188f6f * _0x180188];
      _0x134689['bindFramebuf' + 'fer'](_0x134689.FRAMEBUFFER, _0x27f603), _0x134689.viewport(0, 0, _0x3f5974, _0x10cbf9), _0x134689.clearColor(0, 0, 0, 0), _0x134689.clear(_0x134689['COLOR_BUFFER' + '_BIT']), _0x134689.enable(_0x134689.BLEND), _0x134689.blendFunc(_0x134689.ONE, _0x134689['ONE_MINUS_SR' + 'C_ALPHA']), _0x134689.useProgram(_0x2a23d3), _0x134689.uniform1f(_0x48e70c.uTime, _0x9f6f8.time), _0x134689.uniform2f(_0x48e70c.uResolution, _0x3f5974, _0x10cbf9), _0x134689.uniform2f(_0x48e70c.uFrame, _0x557cfd, _0x171e5e), _0x134689.uniform1f(_0x48e70c.uAmplitude, _0x26c15d.amplitude), _0x134689.uniform1f(_0x48e70c.uDistance, _0x26c15d.distance), _0x134689.uniform2f(_0x48e70c.uMouse, _0x5f13ec[0], _0x5f13ec[1]), _0x134689.uniform1f(_0x48e70c.uCount, _0x26c15d.lineCount), _0x134689.uniform1f(_0x48e70c.uThickness, _0x26c15d.thickness), _0x134689.uniform1f(_0x48e70c.uSoftness, _0x26c15d.softness), _0x134689.uniform1f(_0x48e70c.uWaves, _0x26c15d.waves), _0x134689.uniform1f(_0x48e70c.uSplit, _0x26c15d.split), _0x134689.uniform1f(_0x48e70c.uFray, _0x26c15d.fray), _0x134689.uniform1f(_0x48e70c.uSeed, _0x26c15d.seed * 13.37), _0x134689.uniform2f(_0x48e70c.uTurn, _0x180188, _0x346c83), _0x134689.uniform4f(_0x48e70c.uPart, _0x47d42c[0], _0x47d42c[1], _0x305f52, _0x4bee96.FkJAZ(Math.min(_0x3f5974, _0x10cbf9), 0.16)), _0x134689.uniform1f(_0x48e70c.uTaper, _0x26c15d.taper), _0x134689.uniform3f(_0x48e70c.uColor, _0x9f6f8.color[0], _0x9f6f8.color[1], _0x9f6f8.color[2]), _0x134689.uniform3f(_0x48e70c.uAccent, _0x9f6f8.accent[0], _0x9f6f8.accent[1], _0x9f6f8.accent[2]), _0x134689['bindVertexAr' + 'ray'](_0x359635), _0x134689['drawArraysIn' + 'stanced'](_0x134689['TRIANGLE_STR' + 'IP'], 0, (_0x9f6f8.segments + 1) * 2, _0x26c15d.lineCount), _0x134689['bindFramebuf' + 'fer'](_0x134689.FRAMEBUFFER, null), _0x134689.viewport(0, 0, _0x3f5974, _0x10cbf9), _0x134689.disable(_0x134689.BLEND), _0x134689.clear(_0x134689['COLOR_BUFFER' + '_BIT']), _0x134689.useProgram(_0x43b619), _0x134689['activeTextur' + 'e'](_0x134689.TEXTURE0), _0x134689.bindTexture(_0x134689.TEXTURE_2D, _0x13e024), _0x134689.uniform1i(_0x2268c0.uLines, 0), _0x134689.uniform2f(_0x2268c0.uResolution, _0x3f5974, _0x10cbf9), _0x134689.uniform1f(_0x2268c0.uFade, _0x26c15d.fade), _0x134689.uniform1f(_0x2268c0.uOpacity, _0x26c15d.opacity), _0x134689.uniform1f(_0x2268c0.uCurve, 2 / _0x26c15d.brightness), _0x134689['bindVertexAr' + 'ray'](_0x18671d), _0x134689.drawArrays(_0x134689.TRIANGLES, 0, 3), _0x134689['bindVertexAr' + 'ray'](null);
    }, _0x46243b = _0x1116a7 => {
      if (_0x12c30c = 0, !_0x31be32 || !_0x5b7a29 || document.hidden) return;
      let _0x46795b = _0x27488f.current, _0xeb85c7 = _0x122da9 ? Math.min(0.05, _0x4bee96.UIsCi(_0x1116a7, _0x122da9) / 1000): _0x4bee96.qExan(1, 60);
      _0x122da9 = _0x1116a7;
      let _0x1342d9 = !_0x46795b.paused && !_0x7bf0ea;
      _0x1342d9 && (_0x9f6f8.time += _0xeb85c7 * _0x46795b.speed);
      let _0xf96679 = 1 - Math.exp(-_0xeb85c7 * 3);
      _0x9f6f8.mouse[0] += (_0x9f6f8.targetMouse[0] - _0x9f6f8.mouse[0]) * _0xf96679, _0x9f6f8.mouse[1] += (_0x9f6f8.targetMouse[1] - _0x9f6f8.mouse[1]) * _0xf96679;
      let _0x5819bc = 1 - Math.exp(-_0xeb85c7 * 10);
      _0x9f6f8.pointer[0] += (_0x9f6f8['targetPointe' + 'r'][0] - _0x9f6f8.pointer[0]) * _0x5819bc, _0x9f6f8.pointer[1] += (_0x9f6f8['targetPointe' + 'r'][1] - _0x9f6f8.pointer[1]) * _0x5819bc, _0x9f6f8.presence += _0x4bee96.FkJAZ((_0x9f6f8.inside && _0x4bee96.BKgLu(_0x46795b.parting, 0) ? 1: 0) - _0x9f6f8.presence, 1 - Math.exp(-_0xeb85c7 * 4)), _0x2f342f();
      let _0x464452 = Math.abs(_0x9f6f8.targetMouse[0] - _0x9f6f8.mouse[0]) > 0.0005 || Math.abs(_0x9f6f8.targetMouse[1] - _0x9f6f8.mouse[1]) > 0.0005 || Math.abs(_0x9f6f8['targetPointe' + 'r'][0] - _0x9f6f8.pointer[0]) > 0.05 || Math.abs(_0x9f6f8['targetPointe' + 'r'][1] - _0x9f6f8.pointer[1]) > 0.05 || _0x4bee96.OHGdy(Math.abs(_0x4bee96.ebQcX(_0x9f6f8.inside && _0x46795b.parting > 0 ? 1: 0, _0x9f6f8.presence)), 0.002);
      _0x4bee96.gfcpq(_0x1342d9, _0x464452) ? _0x12c30c = requestAnimationFrame(_0x46243b): _0x122da9 = 0;
    }, _0x2a1256 = () => {
      !_0x12c30c && _0x31be32 && _0x5b7a29 && !document.hidden && (_0x12c30c = requestAnimationFrame(_0x46243b));
    }, _0x2f7617 = _0x438367 => {
      let _0x5a741b = _0x1c92c5['getBoundingC' + 'lientRect'](), _0x5d7bf5 = _0x4bee96.JNREG(_0x4bee96.UIsCi(_0x438367.clientX, _0x5a741b.left), Math.max(1, _0x5a741b.width)), _0x349c79 = (_0x438367.clientY - _0x5a741b.top) / Math.max(1, _0x5a741b.height), _0x2f5df4 = _0x5d7bf5 >= 0 && _0x5d7bf5 <= 1 && _0x4bee96.Codbn(_0x349c79, 0) && _0x349c79 <= 1;
      _0x2f5df4 ? (_0x9f6f8.targetMouse = [_0x5d7bf5, 1 - _0x349c79], _0x9f6f8['targetPointe' + 'r'] = [_0x438367.clientX - _0x5a741b.left - _0x4bee96.qExan(_0x5a741b.width, 2), _0x5a741b.height / 2 - _0x4bee96.ebQcX(_0x438367.clientY, _0x5a741b.top)], !_0x9f6f8.inside && _0x9f6f8.presence < 0.01 && (_0x9f6f8.pointer = [..._0x9f6f8['targetPointe' + 'r']])): _0x9f6f8.inside && (_0x9f6f8.targetMouse = [0.5, 0.5]), _0x9f6f8.inside = _0x2f5df4, _0x4bee96.fjPwO(_0x2a1256);
    }, _0x3467d3 = () => {
      _0x9f6f8.inside = !1, _0x9f6f8.targetMouse = [0.5, 0.5], _0x4bee96.THwYP(_0x2a1256);
    }, _0x4bcfc5 = () => {
      _0x122da9 = 0, _0x7e25e0.gZkdE(_0x2a1256);
    }, _0x4152d8 = new ResizeObserver(_0xa0a99c);
    _0x4152d8.observe(_0x1c92c5);
    let _0x25ee8c = new IntersectionObserver(_0x5deb2a => {
      _0x5b7a29 = _0x5deb2a.some(_0x497832 => _0x497832['isIntersecti' + 'ng']), _0x5b7a29 && (_0x122da9 = 0, _0x2a1256());
    });
    return _0x25ee8c.observe(_0x1c92c5), window['addEventList' + 'ener']('pointermove', _0x2f7617, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x3467d3), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x4bcfc5), _0xa0a99c(), _0x53ce19.current = () => {
      _0x12c30c || _0x7e25e0.nuqvr(_0x2f342f), _0x7e25e0.NqUFw(_0x2a1256);
    }, () => {
      _0x31be32 = !1, cancelAnimationFrame(_0x12c30c), _0x53ce19.current = null, _0x4152d8.disconnect(), _0x25ee8c.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x2f7617), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x3467d3), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x4bcfc5), _0x134689['deleteFrameb' + 'uffer'](_0x27f603), _0x134689['deleteTextur' + 'e'](_0x13e024), _0x134689.deleteBuffer(_0xeecc22), _0x134689.deleteBuffer(_0x2e637a), _0x134689['deleteVertex' + 'Array'](_0x359635), _0x134689['deleteVertex' + 'Array'](_0x18671d), _0x134689['deleteProgra' + 'm'](_0x2a23d3), _0x134689['deleteProgra' + 'm'](_0x43b619);
    };
  }, []), (0, r.useEffect)(() => {
    _0x53ce19.current?.();
  });
  let {
    className: _0x24c0ad = '', ..._0x5a7df2
  }
  = _0x4e1fd1;
  return (0, i.jsx)('div', {
    'ref': _0x178a3d, 'className': 'threads-cont' + 'ainer' + (_0x24c0ad ? ' ' + _0x24c0ad: ''), ..._0x5a7df2, 'children': (0, i.jsx)(_0x2d1b11, {
      'canvasRef': _0x33ea69, 'className': 'threads-canv' + 'as'
    })
  });
};
export {
  m as default
};

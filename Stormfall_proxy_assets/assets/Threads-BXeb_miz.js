import {
  i as _0x5c4def, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x362627
}
from './shell-1OUqMGnN.js';
var r = _0x5c4def(), i = t(), a = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 a' + 'Point;\nunifo' + 'rm float uTi' + 'me;\nuniform ' + 'vec2 uResolu' + 'tion;\nunifor' + 'm vec2 uFram' + 'e;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uDist' + 'ance;\nunifor' + 'm vec2 uMous' + 'e;\nuniform f' + 'loat uCount;' + '\nuniform flo' + 'at uThicknes' + 's;\nuniform f' + 'loat uSoftne' + 'ss;\nuniform ' + 'float uWaves' + ';\nuniform fl' + 'oat uSplit;\n' + 'uniform floa' + 't uFray;\nuni' + 'form float u' + 'Seed;\nunifor' + 'm vec2 uTurn' + ';\nuniform ve' + 'c4 uPart;\nun' + 'iform float ' + 'uTaper;\nout ' + 'float vEdge;' + '\nout float v' + 'Band;\nout fl' + 'oat vDraw;\no' + 'ut float vAl' + 'pha;\nout flo' + 'at vIndex;\n\n' + 'float Perlin' + '2D(vec2 P) {' + '\n  vec2 Pi =' + ' floor(P);\n ' + ' vec4 Pf_Pfm' + 'in1 = P.xyxy' + ' - vec4(Pi, ' + 'Pi + 1.0);\n ' + ' vec4 Pt = v' + 'ec4(Pi.xy, P' + 'i.xy + 1.0);' + '\n  Pt = Pt -' + ' floor(Pt * ' + '(1.0 / 71.0)' + ') * 71.0;\n  ' + 'Pt += vec2(2' + '6.0, 161.0).' + 'xyxy;\n  Pt *' + '= Pt;\n  Pt =' + ' Pt.xzxz * P' + 't.yyww;\n  ve' + 'c4 hash_x = ' + 'fract(Pt * (' + '1.0 / 951.13' + '5664));\n  ve' + 'c4 hash_y = ' + 'fract(Pt * (' + '1.0 / 642.94' + '9883));\n  ve' + 'c4 grad_x = ' + 'hash_x - 0.4' + '9999;\n  vec4' + ' grad_y = ha' + 'sh_y - 0.499' + '99;\n  vec4 g' + 'rad_results ' + '= inversesqr' + 't(grad_x * g' + 'rad_x + grad' + '_y * grad_y)' + ' * (grad_x *' + ' Pf_' + ('Pfmin1.xzxz ' + '+ grad_y * P' + 'f_Pfmin1.yyw' + 'w);\n  grad_r' + 'esults *= 1.' + '414213562373' + '0950;\n  vec2' + ' blend = Pf_' + 'Pfmin1.xy * ' + 'Pf_Pfmin1.xy' + ' * Pf_Pfmin1' + '.xy * (Pf_Pf' + 'min1.xy * (P' + 'f_Pfmin1.xy ' + '* 6.0 - 15.0' + ') + 10.0);\n ' + ' vec4 blend2' + ' = vec4(blen' + 'd, vec2(1.0 ' + '- blend));\n ' + ' return dot(' + 'grad_results' + ', blend2.zxz' + 'x * blend2.w' + 'wyy);\n}\n\nvoi' + 'd main() {\n ' + ' float perc ' + '= float(gl_I' + 'nstanceID) /' + ' uCount;\n  f' + 'loat x = aPo' + 'int.x;\n  flo' + 'at pixel = 1' + '.0 / max(uRe' + 'solution.x, ' + 'uResolution.' + 'y);\n  float ' + 'splitPoint =' + ' uSplit + pe' + 'rc * uFray;\n' + '  float ampl' + 'itudeNormal ' + '= smoothstep' + '(splitPoint,' + ' max(0.7, sp' + 'litPoint + 0' + '.2), x);\n  f' + 'loat finalAm' + 'plitude = am' + 'plitudeNorma' + 'l * 0.5 * uA' + 'mplitude * (' + '1.0 + (uMous' + 'e.y - 0.5) *' + ' 0.2);\n  flo' + 'at timeScale' + 'd = uTime / ' + '10.0 + (uMou' + 'se.x - 0.5);' + '\n  float blu' + 'r = smoothst' + 'ep(splitPoin' + 't, splitPoin' + 't + 0.05, x)' + ' * perc;\n  f' + 'loat xnoise ' + '= mix(\n    P' + 'erlin2D(vec2' + '(timeScaled ' + '* 2.5 + uSee' + 'd, (x * uWav' + 'es + perc) *' + ' 2.5)),\n    ' + 'Perlin2D(vec' + '2(timeScaled' + ' * 3.5 + uSe' + 'ed, (x * uWa' + 'ves + timeSc' + 'aled) * 3.5)' + ') / 1.5,\n   ' + ' x * 0.3\n  )' + ';\n  float y ' + '= 0.5 + (per' + 'c - ') + ('0.5) * uDist' + 'ance + xnois' + 'e / 2.0 * fi' + 'nalAmplitude' + ';\n  vec2 loc' + 'al = vec2((x' + ' - 0.5) * uF' + 'rame.x, (y -' + ' 0.5) * uFra' + 'me.y);\n  if ' + '(uPart.z > 0' + '.0) {\n    ve' + 'c2 delta = l' + 'ocal - uPart' + '.xy;\n    flo' + 'at reach = u' + 'Part.w;\n    ' + 'float pull =' + ' exp(-dot(de' + 'lta, delta) ' + '/ (reach * r' + 'each));\n    ' + 'local.y += d' + 'elta.y * pul' + 'l * uPart.z;' + '\n  }\n  float' + ' width = 7.0' + ' * uThicknes' + 's * pixel * ' + '(1.0 - perc)' + ';\n  float ba' + 'nd = (width ' + '/ 2.0 + 10.0' + ' * uSoftness' + ' * pixel * b' + 'lur) * uFram' + 'e.y;\n  float' + ' draw = max(' + 'band, 1.0);\n' + '  local.y +=' + ' aPoint.y * ' + 'draw;\n  vec2' + ' turned = ve' + 'c2(local.x *' + ' uTurn.x - l' + 'ocal.y * uTu' + 'rn.y, local.' + 'x * uTurn.y ' + '+ local.y * ' + 'uTurn.x);\n  ' + 'gl_Position ' + '= vec4(turne' + 'd / (uResolu' + 'tion * 0.5),' + ' 0.0, 1.0);\n' + '  vEdge = aP' + 'oint.y * dra' + 'w;\n  vBand =' + ' band;\n  vDr' + 'aw = draw;\n ' + ' vAlpha = 1.' + '0 - smoothst' + 'ep(0.0, 1.0,' + ' pow(perc, 0' + '.3)) * uTape' + 'r;\n  vIndex ' + '= perc;\n}'), o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin float ' + 'vEdge;\nin fl' + 'oat vBand;\ni' + 'n float vDra' + 'w;\nin float ' + 'vAlpha;\nin f' + 'loat vIndex;' + '\nuniform vec' + '3 uColor;\nun' + 'iform vec3 u' + 'Accent;\nout ' + 'vec4 outColo' + 'r;\nvoid main' + '() {\n  float' + ' coverage = ' + '(1.0 - smoot' + 'hstep(0.0, v' + 'Draw, abs(vE' + 'dge))) * (vB' + 'and / vDraw)' + ' * vAlpha;\n ' + ' outColor = ' + 'vec4(mix(uCo' + 'lor, uAccent' + ', vIndex) * ' + 'coverage, co' + 'verage);\n}', s = '#version 300' + ' es\nin vec2 ' + 'aPosition;\no' + 'ut vec2 vUv;' + '\nvoid main()' + ' {\n  vUv = a' + 'Position * 0' + '.5 + 0.5;\n  ' + 'gl_Position ' + '= vec4(aPosi' + 'tion, 0.0, 1' + '.0);\n}', c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 v' + 'Uv;\nuniform ' + 'sampler2D uL' + 'ines;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uOpac' + 'ity;\nuniform' + ' float uCurv' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat smoothe' + 'rstep(float ' + 'edge, float ' + 'x) {\n  float' + ' t = clamp(x' + ' / edge, 0.0' + ', 1.0);\n  re' + 'turn t * t *' + ' t * (t * (t' + ' * 6.0 - 15.' + '0) + 10.0);\n' + '}\n\nvoid main' + '() {\n  vec4 ' + 'lines = text' + 'ure(uLines, ' + 'vUv);\n  floa' + 't alpha = li' + 'nes.a;\n  vec' + '3 color = al' + 'pha > 0.0001' + ' ? lines.rgb' + ' / alpha : v' + 'ec3(0.0);\n  ' + 'float mask =' + ' uOpacity;\n ' + ' if (uFade >' + ' 0.0) {\n    ' + 'vec2 px = vU' + 'v * uResolut' + 'ion;\n    flo' + 'at edge = uF' + 'ade * min(uR' + 'esolution.x,' + ' uResolution' + '.y) * 0.5;\n ' + '   mask *= s' + 'mootherstep(' + 'edge, px.x) ' + '* smootherst' + 'ep(edge, uRe' + 'solution.x -' + ' px.x);\n    ' + 'mask *= smoo' + 'therstep(edg' + 'e, px.y) * s' + 'mootherstep(' + 'edge, uResol' + 'ution.y - px' + '.y);\n  }\n  o' + 'utColor = ve' + 'c4(color * p' + 'ow(alpha, uC' + 'urve), alpha' + ') * mask;\n}', l = 1920, u = (_0x40c724, _0x5397e2, _0x13f807) => Math.min(_0x13f807, Math.max(_0x5397e2, _0x40c724)), d = (_0x44a501, _0x5b1a73, _0x2eada9) => {
  let _0x5a40bb = _0x44a501.createShader(_0x5b1a73);
  return _0x5a40bb ? (_0x44a501.shaderSource(_0x5a40bb, _0x2eada9), _0x44a501['compileShade' + 'r'](_0x5a40bb), _0x44a501['getShaderPar' + 'ameter'](_0x5a40bb, _0x44a501['COMPILE_STAT' + 'US']) ? _0x5a40bb: (_0x44a501.deleteShader(_0x5a40bb), null)): null;
}, f = (_0x245259, _0x939da3, _0x5c77de) => {
  const _0x2fc510 = {
    'dyUiV': function(_0xb9a59d, _0x51ef00) {
      return _0xb9a59d || _0x51ef00;
    }
  };
  let _0x521559 = d(_0x245259, _0x245259['VERTEX_SHADE' + 'R'], _0x939da3), _0x130b04 = d(_0x245259, _0x245259['FRAGMENT_SHA' + 'DER'], _0x5c77de), _0x3b0fd2 = _0x245259['createProgra' + 'm']();
  return _0x2fc510.dyUiV(!_0x521559, !_0x130b04) || !_0x3b0fd2 ? null: (_0x245259.attachShader(_0x3b0fd2, _0x521559), _0x245259.attachShader(_0x3b0fd2, _0x130b04), _0x245259.linkProgram(_0x3b0fd2), _0x245259.deleteShader(_0x521559), _0x245259.deleteShader(_0x130b04), _0x245259['getProgramPa' + 'rameter'](_0x3b0fd2, _0x245259.LINK_STATUS) ? _0x3b0fd2: (_0x245259['deleteProgra' + 'm'](_0x3b0fd2), null));
}, p = (_0x2d3eb9, _0x5cc9f1, _0x288c26) => {
  let _0x882226 = {};
  for (let _0x469814 of _0x288c26) _0x882226[_0x469814] = _0x2d3eb9['getUniformLo' + 'cation'](_0x5cc9f1, _0x469814);
  return _0x882226;
}, m = ({
  color: _0x3dc73f = [1, 1, 1], accentColor: _0x147a84, amplitude: _0x5d4517 = 1.7, distance: _0x32c619 = 0.4, enableMouseInteraction: _0x26e83f = !1, lineCount: _0x12f254 = 90, thickness: _0x3e9435 = 0.6, softness: _0x4824ef = 1.3, speed: _0xf9a68f = 0.6, waves: _0x3b0d0b = 1.05, split: _0x342b79 = 0.04, fray: _0xb70c5c = 0.5, angle: _0x34c8af = 25, seed: _0x295acf = 0, parting: _0x4597f7 = 0, taper: _0x1e5f7c = 0.85, brightness: _0x2c3b72 = 1.4, fade: _0x324dfd = 0, opacity: _0x53f4a0 = 1, paused: _0x4e3a82 = !1, ..._0xa11ce0
}) => {
  const _0x58d8ac = {
    'tIZEa': function(_0x1142c2, _0x3bbab7) {
      return _0x1142c2 === _0x3bbab7;
    }, 'ytnWG': function(_0x1f0a42, _0x57b654) {
      return _0x1f0a42 && _0x57b654;
    }, 'zAZFs': function(_0x1ee702) {
      return _0x1ee702();
    }, 'eFNKL': function(_0x41b7be, _0x3d3518) {
      return _0x41b7be + _0x3d3518;
    }, 'OqbqM': function(_0x58615a, _0x37ae9d) {
      return _0x58615a - _0x37ae9d;
    }, 'DhVZh': function(_0x37d430, _0x36e387) {
      return _0x37d430 || _0x36e387;
    }, 'sbZzA': function(_0x3c4e4b, _0xbcf50c, _0x57201c, _0x502197) {
      return _0x3c4e4b(_0xbcf50c, _0x57201c, _0x502197);
    }, 'llVjN': function(_0x4de75c, _0x5529f7, _0x36df98, _0x4112f6) {
      return _0x4de75c(_0x5529f7, _0x36df98, _0x4112f6);
    }
  };
  let _0x98f2e1 = (0, r.useRef)(null), _0x48ffe4 = (0, r.useRef)(null), _0x12abca = (0, r.useRef)(null), _0x27039c = {
    'color': _0x3dc73f, 'accentColor': _0x147a84, 'colorKey': (Array.isArray(_0x3dc73f) ? _0x3dc73f.join(','): String(_0x3dc73f)) + '|' + (Array.isArray(_0x147a84) ? _0x147a84.join(','): String(_0x147a84 ?? '')), 'amplitude': _0x5d4517, 'distance': _0x32c619, 'enableMouseInteraction': _0x26e83f, 'lineCount': u(Math.round(_0x12f254), 1, 400), 'thickness': Math.max(0, _0x3e9435), 'softness': Math.max(0, _0x4824ef), 'speed': _0xf9a68f, 'waves': Math.max(0, _0x3b0d0b), 'split': u(_0x342b79, 0, 1), 'fray': u(_0xb70c5c, 0, 1), 'angle': _0x34c8af, 'seed': _0x295acf, 'parting': u(_0x4597f7, 0, 1), 'taper': u(_0x1e5f7c, 0, 1), 'brightness': u(_0x2c3b72, 0.25, 2), 'fade': _0x58d8ac.llVjN(u, _0x324dfd, 0, 1), 'opacity': _0x58d8ac.llVjN(u, _0x53f4a0, 0, 1), 'paused': _0x4e3a82
  }, _0x1a88ca = (0, r.useRef)(_0x27039c);
  _0x1a88ca.current = _0x27039c, (0, r.useEffect)(() => {
    const _0x795d2a = {
      'pBOnP': function(_0x560179, _0x55ceb7) {
        return _0x560179 / _0x55ceb7;
      }, 'hNhyh': function(_0x48e6c2, _0x3b7b71) {
        return _0x48e6c2 === _0x3b7b71;
      }, 'TTHog': function(_0x1890a3, _0x354206) {
        return _0x58d8ac.eFNKL(_0x1890a3, _0x354206);
      }, 'UrxaK': function(_0x2ab29b, _0x5a5c00) {
        return _0x2ab29b * _0x5a5c00;
      }, 'OeRhb': function(_0x28aadc, _0x137e44) {
        return _0x28aadc > _0x137e44;
      }, 'RgdXE': function(_0x107e8f, _0x5962c1) {
        return _0x107e8f + _0x5962c1;
      }, 'YLDak': function(_0x19df43, _0x5a360a) {
        return _0x19df43 - _0x5a360a;
      }, 'sHUfj': function(_0x2c1ac5, _0x140218) {
        return _0x2c1ac5 * _0x140218;
      }, 'yiRcY': function(_0x446f1d, _0x4698c6) {
        return _0x446f1d - _0x4698c6;
      }, 'PASFk': function(_0x34eed7, _0x5a6c86) {
        return _0x34eed7 || _0x5a6c86;
      }, 'EHSrh': function(_0x40d4ba, _0x5eb905) {
        return _0x40d4ba <= _0x5eb905;
      }, 'hcTsi': function(_0x14ce86, _0x23b20e) {
        return _0x58d8ac.OqbqM(_0x14ce86, _0x23b20e);
      }, 'ZPbrL': function(_0x24fe23) {
        return _0x24fe23();
      }, 'qarao': function(_0x2247b6) {
        return _0x2247b6();
      }
    };
    let _0x1bc7cd = _0x98f2e1.current, _0x39a740 = _0x48ffe4.current, _0x59263f = _0x39a740?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x1bc7cd || !_0x39a740 || !_0x59263f) return;
    let _0x31b106 = f(_0x59263f, a, o), _0x39e039 = f(_0x59263f, s, c);
    if (_0x58d8ac.DhVZh(!_0x31b106, !_0x39e039)) return;
    let _0x256100 = p(_0x59263f, _0x31b106, ['uTime', 'uResolution', 'uFrame', 'uAmplitude', 'uDistance', 'uMouse', 'uCount', 'uThickness', 'uSoftness', 'uWaves', 'uSplit', 'uFray', 'uSeed', 'uTurn', 'uPart', 'uTaper', 'uColor', 'uAccent']), _0x4a0027 = _0x58d8ac.sbZzA(p, _0x59263f, _0x39e039, ['uLines', 'uResolution', 'uFade', 'uOpacity', 'uCurve']), _0x3931c2 = _0x59263f['createVertex' + 'Array'](), _0x566722 = _0x59263f.createBuffer();
    _0x59263f['bindVertexAr' + 'ray'](_0x3931c2), _0x59263f.bindBuffer(_0x59263f.ARRAY_BUFFER, _0x566722);
    let _0x22c8c6 = _0x59263f['getAttribLoc' + 'ation'](_0x31b106, 'aPoint');
    _0x59263f['enableVertex' + 'AttribArray'](_0x22c8c6), _0x59263f['vertexAttrib' + 'Pointer'](_0x22c8c6, 2, _0x59263f.FLOAT, !1, 0, 0);
    let _0x15e24c = _0x59263f['createVertex' + 'Array'](), _0x2346e5 = _0x59263f.createBuffer();
    _0x59263f['bindVertexAr' + 'ray'](_0x15e24c), _0x59263f.bindBuffer(_0x59263f.ARRAY_BUFFER, _0x2346e5), _0x59263f.bufferData(_0x59263f.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x59263f.STATIC_DRAW);
    let _0x4d9e49 = _0x59263f['getAttribLoc' + 'ation'](_0x39e039, 'aPosition');
    _0x59263f['enableVertex' + 'AttribArray'](_0x4d9e49), _0x59263f['vertexAttrib' + 'Pointer'](_0x4d9e49, 2, _0x59263f.FLOAT, !1, 0, 0), _0x59263f['bindVertexAr' + 'ray'](null);
    let _0x4dd8e5 = _0x59263f['createTextur' + 'e'](), _0x4cf74a = _0x59263f['createFrameb' + 'uffer']();
    _0x59263f.bindTexture(_0x59263f.TEXTURE_2D, _0x4dd8e5), _0x59263f['texParameter' + 'i'](_0x59263f.TEXTURE_2D, _0x59263f['TEXTURE_MIN_' + 'FILTER'], _0x59263f.NEAREST), _0x59263f['texParameter' + 'i'](_0x59263f.TEXTURE_2D, _0x59263f['TEXTURE_MAG_' + 'FILTER'], _0x59263f.NEAREST), _0x59263f['texParameter' + 'i'](_0x59263f.TEXTURE_2D, _0x59263f['TEXTURE_WRAP' + '_S'], _0x59263f['CLAMP_TO_EDG' + 'E']), _0x59263f['texParameter' + 'i'](_0x59263f.TEXTURE_2D, _0x59263f['TEXTURE_WRAP' + '_T'], _0x59263f['CLAMP_TO_EDG' + 'E']);
    let _0x1c2ca6 = document['createElemen' + 't']('canvas');
    _0x1c2ca6.width = 1, _0x1c2ca6.height = 1;
    let _0x3b954f = _0x1c2ca6.getContext('2d', {
      'willReadFrequently': !0
    }), _0x1afea8 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x53f6df = {
      'time': 0, 'width': 1, 'height': 1, 'segments': 0, 'colorKey': '', 'color': [1, 1, 1], 'accent': [1, 1, 1], 'mouse': [0.5, 0.5], 'targetMouse': [0.5, 0.5], 'pointer': [0, 0], 'targetPointer': [0, 0], 'presence': 0, 'inside': !1
    }, _0x52e8db = 0, _0x4a2faf = 0, _0x27f94b = !0, _0x465ccd = !0, _0x3a6ec5 = _0x3c4edf => {
      if (Array.isArray(_0x3c4edf)) return[0, 1, 2].map(_0xd181c0 => u(Number(_0x3c4edf[_0xd181c0] ?? 1), 0, 1));
      if (!_0x3b954f) return[1, 1, 1];
      _0x3b954f.clearRect(0, 0, 1, 1), _0x3b954f.fillStyle = '#ffffff', _0x3b954f.fillStyle = String(_0x3c4edf), _0x3b954f.fillRect(0, 0, 1, 1);
      let[_0x505f4d, _0x241724, _0x148ac6] = _0x3b954f.getImageData(0, 0, 1, 1).data;
      return[_0x505f4d / 255, _0x241724 / 255, _0x795d2a.pBOnP(_0x148ac6, 255)];
    }, _0x34c109 = _0x467710 => {
      _0x467710.colorKey !== _0x53f6df.colorKey && (_0x53f6df.colorKey = _0x467710.colorKey, _0x53f6df.color = _0x3a6ec5(_0x467710.color), _0x53f6df.accent = _0x58d8ac.tIZEa(_0x467710.accentColor, void 0) || _0x467710.accentColor === null ? _0x53f6df.color: _0x3a6ec5(_0x467710.accentColor));
    }, _0x2195b4 = _0x2bf402 => {
      if (_0x795d2a.hNhyh(_0x2bf402, _0x53f6df.segments)) return;
      _0x53f6df.segments = _0x2bf402;
      let _0x3a802 = new Float32Array(_0x795d2a.TTHog(_0x2bf402, 1) * 4);
      for (let _0x5d737b = 0; _0x5d737b <= _0x2bf402; _0x5d737b++) {
        let _0x567b64 = _0x5d737b / _0x2bf402;
        _0x3a802.set([_0x567b64, -1, _0x567b64, 1], _0x5d737b * 4);
      }
      _0x59263f.bindBuffer(_0x59263f.ARRAY_BUFFER, _0x566722), _0x59263f.bufferData(_0x59263f.ARRAY_BUFFER, _0x3a802, _0x59263f.STATIC_DRAW);
    }, _0x55bd58 = () => {
      let _0x56883f = Math.max(1, _0x1bc7cd.clientWidth), _0x307107 = Math.max(1, _0x1bc7cd.clientHeight), _0x14effe = Math.min(window['devicePixelR' + 'atio'] || 1, 2), _0x2f9c7a = _0x795d2a.UrxaK(Math.max(_0x56883f, _0x307107), _0x14effe), _0x34b63a = _0x795d2a.OeRhb(_0x2f9c7a, l) ? _0x795d2a.UrxaK(_0x14effe, l) / _0x2f9c7a: _0x14effe;
      _0x39a740.width = Math.max(1, Math.round(_0x56883f * _0x34b63a)), _0x39a740.height = Math.max(1, Math.round(_0x307107 * _0x34b63a)), _0x53f6df.width = _0x56883f, _0x53f6df.height = _0x307107, _0x59263f.bindTexture(_0x59263f.TEXTURE_2D, _0x4dd8e5), _0x59263f.texImage2D(_0x59263f.TEXTURE_2D, 0, _0x59263f.RGBA, _0x39a740.width, _0x39a740.height, 0, _0x59263f.RGBA, _0x59263f['UNSIGNED_BYT' + 'E'], null), _0x59263f['bindFramebuf' + 'fer'](_0x59263f.FRAMEBUFFER, _0x4cf74a), _0x59263f['framebufferT' + 'exture2D'](_0x59263f.FRAMEBUFFER, _0x59263f['COLOR_ATTACH' + 'MENT0'], _0x59263f.TEXTURE_2D, _0x4dd8e5, 0), _0x59263f['bindFramebuf' + 'fer'](_0x59263f.FRAMEBUFFER, null), _0x2195b4(u(Math.round(_0x56883f / 3), 96, 640)), _0x470590();
    }, _0x470590 = () => {
      let _0x46e00b = _0x1a88ca.current;
      _0x34c109(_0x46e00b);
      let _0x82d531 = _0x39a740.width, _0x228a48 = _0x39a740.height, _0x8735bf = _0x46e00b.angle * Math.PI / 180, _0xcdc144 = Math.cos(_0x8735bf), _0x4c3a39 = Math.sin(_0x8735bf), _0xed1e31 = Math.abs(_0x82d531 * _0xcdc144) + Math.abs(_0x228a48 * _0x4c3a39), _0x50b0b1 = Math.abs(_0x82d531 * _0x4c3a39) + Math.abs(_0x228a48 * _0xcdc144), _0x1b209b = _0x82d531 / _0x53f6df.width, _0x30e512 = _0x46e00b['enableMouseI' + 'nteraction'] ? _0x53f6df.mouse: [0.5, 0.5], _0x16d2cc = _0x46e00b.parting * _0x53f6df.presence * 2, _0x4c9a72 = _0x53f6df.pointer[0] * _0x1b209b, _0x23a57d = _0x53f6df.pointer[1] * _0x1b209b, _0x36a97d = [_0x4c9a72 * _0xcdc144 + _0x23a57d * _0x4c3a39, _0x795d2a.RgdXE(-_0x4c9a72 * _0x4c3a39, _0x23a57d * _0xcdc144)];
      _0x59263f['bindFramebuf' + 'fer'](_0x59263f.FRAMEBUFFER, _0x4cf74a), _0x59263f.viewport(0, 0, _0x82d531, _0x228a48), _0x59263f.clearColor(0, 0, 0, 0), _0x59263f.clear(_0x59263f['COLOR_BUFFER' + '_BIT']), _0x59263f.enable(_0x59263f.BLEND), _0x59263f.blendFunc(_0x59263f.ONE, _0x59263f['ONE_MINUS_SR' + 'C_ALPHA']), _0x59263f.useProgram(_0x31b106), _0x59263f.uniform1f(_0x256100.uTime, _0x53f6df.time), _0x59263f.uniform2f(_0x256100.uResolution, _0x82d531, _0x228a48), _0x59263f.uniform2f(_0x256100.uFrame, _0xed1e31, _0x50b0b1), _0x59263f.uniform1f(_0x256100.uAmplitude, _0x46e00b.amplitude), _0x59263f.uniform1f(_0x256100.uDistance, _0x46e00b.distance), _0x59263f.uniform2f(_0x256100.uMouse, _0x30e512[0], _0x30e512[1]), _0x59263f.uniform1f(_0x256100.uCount, _0x46e00b.lineCount), _0x59263f.uniform1f(_0x256100.uThickness, _0x46e00b.thickness), _0x59263f.uniform1f(_0x256100.uSoftness, _0x46e00b.softness), _0x59263f.uniform1f(_0x256100.uWaves, _0x46e00b.waves), _0x59263f.uniform1f(_0x256100.uSplit, _0x46e00b.split), _0x59263f.uniform1f(_0x256100.uFray, _0x46e00b.fray), _0x59263f.uniform1f(_0x256100.uSeed, _0x46e00b.seed * 13.37), _0x59263f.uniform2f(_0x256100.uTurn, _0xcdc144, _0x4c3a39), _0x59263f.uniform4f(_0x256100.uPart, _0x36a97d[0], _0x36a97d[1], _0x16d2cc, Math.min(_0x82d531, _0x228a48) * 0.16), _0x59263f.uniform1f(_0x256100.uTaper, _0x46e00b.taper), _0x59263f.uniform3f(_0x256100.uColor, _0x53f6df.color[0], _0x53f6df.color[1], _0x53f6df.color[2]), _0x59263f.uniform3f(_0x256100.uAccent, _0x53f6df.accent[0], _0x53f6df.accent[1], _0x53f6df.accent[2]), _0x59263f['bindVertexAr' + 'ray'](_0x3931c2), _0x59263f['drawArraysIn' + 'stanced'](_0x59263f['TRIANGLE_STR' + 'IP'], 0, (_0x53f6df.segments + 1) * 2, _0x46e00b.lineCount), _0x59263f['bindFramebuf' + 'fer'](_0x59263f.FRAMEBUFFER, null), _0x59263f.viewport(0, 0, _0x82d531, _0x228a48), _0x59263f.disable(_0x59263f.BLEND), _0x59263f.clear(_0x59263f['COLOR_BUFFER' + '_BIT']), _0x59263f.useProgram(_0x39e039), _0x59263f['activeTextur' + 'e'](_0x59263f.TEXTURE0), _0x59263f.bindTexture(_0x59263f.TEXTURE_2D, _0x4dd8e5), _0x59263f.uniform1i(_0x4a0027.uLines, 0), _0x59263f.uniform2f(_0x4a0027.uResolution, _0x82d531, _0x228a48), _0x59263f.uniform1f(_0x4a0027.uFade, _0x46e00b.fade), _0x59263f.uniform1f(_0x4a0027.uOpacity, _0x46e00b.opacity), _0x59263f.uniform1f(_0x4a0027.uCurve, 2 / _0x46e00b.brightness), _0x59263f['bindVertexAr' + 'ray'](_0x15e24c), _0x59263f.drawArrays(_0x59263f.TRIANGLES, 0, 3), _0x59263f['bindVertexAr' + 'ray'](null);
    }, _0x1d3c78 = _0x1be08b => {
      if (_0x52e8db = 0, !_0x465ccd || !_0x27f94b || document.hidden) return;
      let _0x111b2f = _0x1a88ca.current, _0x3e72da = _0x4a2faf ? Math.min(0.05, (_0x1be08b - _0x4a2faf) / 1000): 1 / 60;
      _0x4a2faf = _0x1be08b;
      let _0x555495 = !_0x111b2f.paused && !_0x1afea8;
      _0x555495 && (_0x53f6df.time += _0x795d2a.UrxaK(_0x3e72da, _0x111b2f.speed));
      let _0x34ea6e = 1 - Math.exp(_0x795d2a.UrxaK(-_0x3e72da, 3));
      _0x53f6df.mouse[0] += _0x795d2a.UrxaK(_0x53f6df.targetMouse[0] - _0x53f6df.mouse[0], _0x34ea6e), _0x53f6df.mouse[1] += _0x795d2a.YLDak(_0x53f6df.targetMouse[1], _0x53f6df.mouse[1]) * _0x34ea6e;
      let _0x542427 = _0x795d2a.YLDak(1, Math.exp(_0x795d2a.sHUfj(-_0x3e72da, 10)));
      _0x53f6df.pointer[0] += _0x795d2a.UrxaK(_0x795d2a.yiRcY(_0x53f6df['targetPointe' + 'r'][0], _0x53f6df.pointer[0]), _0x542427), _0x53f6df.pointer[1] += (_0x53f6df['targetPointe' + 'r'][1] - _0x53f6df.pointer[1]) * _0x542427, _0x53f6df.presence += _0x795d2a.yiRcY(_0x53f6df.inside && _0x795d2a.OeRhb(_0x111b2f.parting, 0) ? 1: 0, _0x53f6df.presence) * (1 - Math.exp(-_0x3e72da * 4)), _0x470590();
      let _0x5701f1 = Math.abs(_0x53f6df.targetMouse[0] - _0x53f6df.mouse[0]) > 0.0005 || Math.abs(_0x53f6df.targetMouse[1] - _0x53f6df.mouse[1]) > 0.0005 || Math.abs(_0x53f6df['targetPointe' + 'r'][0] - _0x53f6df.pointer[0]) > 0.05 || Math.abs(_0x53f6df['targetPointe' + 'r'][1] - _0x53f6df.pointer[1]) > 0.05 || Math.abs((_0x53f6df.inside && _0x111b2f.parting > 0 ? 1: 0) - _0x53f6df.presence) > 0.002;
      _0x795d2a.PASFk(_0x555495, _0x5701f1) ? _0x52e8db = requestAnimationFrame(_0x1d3c78): _0x4a2faf = 0;
    }, _0x3d097d = () => {
      _0x58d8ac.ytnWG(!_0x52e8db, _0x465ccd) && _0x27f94b && !document.hidden && (_0x52e8db = requestAnimationFrame(_0x1d3c78));
    }, _0x41cd10 = _0x54403b => {
      let _0x383f0e = _0x1bc7cd['getBoundingC' + 'lientRect'](), _0x40cb8e = (_0x54403b.clientX - _0x383f0e.left) / Math.max(1, _0x383f0e.width), _0x1b9e8b = (_0x54403b.clientY - _0x383f0e.top) / Math.max(1, _0x383f0e.height), _0x2289e9 = _0x40cb8e >= 0 && _0x40cb8e <= 1 && _0x1b9e8b >= 0 && _0x795d2a.EHSrh(_0x1b9e8b, 1);
      _0x2289e9 ? (_0x53f6df.targetMouse = [_0x40cb8e, 1 - _0x1b9e8b], _0x53f6df['targetPointe' + 'r'] = [_0x795d2a.hcTsi(_0x54403b.clientX - _0x383f0e.left, _0x383f0e.width / 2), _0x795d2a.YLDak(_0x795d2a.pBOnP(_0x383f0e.height, 2), _0x54403b.clientY - _0x383f0e.top)], !_0x53f6df.inside && _0x53f6df.presence < 0.01 && (_0x53f6df.pointer = [..._0x53f6df['targetPointe' + 'r']])): _0x53f6df.inside && (_0x53f6df.targetMouse = [0.5, 0.5]), _0x53f6df.inside = _0x2289e9, _0x795d2a.ZPbrL(_0x3d097d);
    }, _0x4d025a = () => {
      _0x53f6df.inside = !1, _0x53f6df.targetMouse = [0.5, 0.5], _0x795d2a.qarao(_0x3d097d);
    }, _0x346553 = () => {
      _0x4a2faf = 0, _0x58d8ac.zAZFs(_0x3d097d);
    }, _0x434ce0 = new ResizeObserver(_0x55bd58);
    _0x434ce0.observe(_0x1bc7cd);
    let _0x5c9485 = new IntersectionObserver(_0x1a370e => {
      _0x27f94b = _0x1a370e.some(_0x1ab571 => _0x1ab571['isIntersecti' + 'ng']), _0x27f94b && (_0x4a2faf = 0, _0x3d097d());
    });
    return _0x5c9485.observe(_0x1bc7cd), window['addEventList' + 'ener']('pointermove', _0x41cd10, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x4d025a), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x346553), _0x55bd58(), _0x12abca.current = () => {
      _0x52e8db || _0x470590(), _0x3d097d();
    }, () => {
      _0x465ccd = !1, cancelAnimationFrame(_0x52e8db), _0x12abca.current = null, _0x434ce0.disconnect(), _0x5c9485.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x41cd10), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x4d025a), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x346553), _0x59263f['deleteFrameb' + 'uffer'](_0x4cf74a), _0x59263f['deleteTextur' + 'e'](_0x4dd8e5), _0x59263f.deleteBuffer(_0x566722), _0x59263f.deleteBuffer(_0x2346e5), _0x59263f['deleteVertex' + 'Array'](_0x3931c2), _0x59263f['deleteVertex' + 'Array'](_0x15e24c), _0x59263f['deleteProgra' + 'm'](_0x31b106), _0x59263f['deleteProgra' + 'm'](_0x39e039);
    };
  }, []), (0, r.useEffect)(() => {
    _0x12abca.current?.();
  });
  let {
    className: _0x33151c = '', ..._0xcc89dd
  }
  = _0xa11ce0;
  return (0, i.jsx)('div', {
    'ref': _0x98f2e1, 'className': 'threads-cont' + 'ainer' + (_0x33151c ? ' ' + _0x33151c: ''), ..._0xcc89dd, 'children': (0, i.jsx)(_0x362627, {
      'canvasRef': _0x48ffe4, 'className': 'threads-canv' + 'as'
    })
  });
};
export {
  m as default
};

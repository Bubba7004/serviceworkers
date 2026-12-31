import {
  i as _0x5abf0f, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x1d8620
}
from './shell-DFEDs_Hm.js';
var r = _0x5abf0f(), i = t(), a = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 a' + 'Point;\nunifo' + 'rm float uTi' + 'me;\nuniform ' + 'vec2 uResolu' + 'tion;\nunifor' + 'm vec2 uFram' + 'e;\nuniform f' + 'loat uAmplit' + 'ude;\nuniform' + ' float uDist' + 'ance;\nunifor' + 'm vec2 uMous' + 'e;\nuniform f' + 'loat uCount;' + '\nuniform flo' + 'at uThicknes' + 's;\nuniform f' + 'loat uSoftne' + 'ss;\nuniform ' + 'float uWaves' + ';\nuniform fl' + 'oat uSplit;\n' + 'uniform floa' + 't uFray;\nuni' + 'form float u' + 'Seed;\nunifor' + 'm vec2 uTurn' + ';\nuniform ve' + 'c4 uPart;\nun' + 'iform float ' + 'uTaper;\nout ' + 'float vEdge;' + '\nout float v' + 'Band;\nout fl' + 'oat vDraw;\no' + 'ut float vAl' + 'pha;\nout flo' + 'at vIndex;\n\n' + 'float Perlin' + '2D(vec2 P) {' + '\n  vec2 Pi =' + ' floor(P);\n ' + ' vec4 Pf_Pfm' + 'in1 = P.xyxy' + ' - vec4(Pi, ' + 'Pi + 1.0);\n ' + ' vec4 Pt = v' + 'ec4(Pi.xy, P' + 'i.xy + 1.0);' + '\n  Pt = Pt -' + ' floor(Pt * ' + '(1.0 / 71.0)' + ') * 71.0;\n  ' + 'Pt += vec2(2' + '6.0, 161.0).' + 'xyxy;\n  Pt *' + '= Pt;\n  Pt =' + ' Pt.xzxz * P' + 't.yyww;\n  ve' + 'c4 hash_x = ' + 'fract(Pt * (' + '1.0 / 951.13' + '5664));\n  ve' + 'c4 hash_y = ' + 'fract(Pt * (' + '1.0 / 642.94' + '9883));\n  ve' + 'c4 grad_x = ' + 'hash_x - 0.4' + '9999;\n  vec4' + ' grad_y = ha' + 'sh_y - 0.499' + '99;\n  vec4 g' + 'rad_results ' + '= inversesqr' + 't(grad_x * g' + 'rad_x + grad' + '_y * grad_y)' + ' * (grad_x *' + ' Pf_' + ('Pfmin1.xzxz ' + '+ grad_y * P' + 'f_Pfmin1.yyw' + 'w);\n  grad_r' + 'esults *= 1.' + '414213562373' + '0950;\n  vec2' + ' blend = Pf_' + 'Pfmin1.xy * ' + 'Pf_Pfmin1.xy' + ' * Pf_Pfmin1' + '.xy * (Pf_Pf' + 'min1.xy * (P' + 'f_Pfmin1.xy ' + '* 6.0 - 15.0' + ') + 10.0);\n ' + ' vec4 blend2' + ' = vec4(blen' + 'd, vec2(1.0 ' + '- blend));\n ' + ' return dot(' + 'grad_results' + ', blend2.zxz' + 'x * blend2.w' + 'wyy);\n}\n\nvoi' + 'd main() {\n ' + ' float perc ' + '= float(gl_I' + 'nstanceID) /' + ' uCount;\n  f' + 'loat x = aPo' + 'int.x;\n  flo' + 'at pixel = 1' + '.0 / max(uRe' + 'solution.x, ' + 'uResolution.' + 'y);\n  float ' + 'splitPoint =' + ' uSplit + pe' + 'rc * uFray;\n' + '  float ampl' + 'itudeNormal ' + '= smoothstep' + '(splitPoint,' + ' max(0.7, sp' + 'litPoint + 0' + '.2), x);\n  f' + 'loat finalAm' + 'plitude = am' + 'plitudeNorma' + 'l * 0.5 * uA' + 'mplitude * (' + '1.0 + (uMous' + 'e.y - 0.5) *' + ' 0.2);\n  flo' + 'at timeScale' + 'd = uTime / ' + '10.0 + (uMou' + 'se.x - 0.5);' + '\n  float blu' + 'r = smoothst' + 'ep(splitPoin' + 't, splitPoin' + 't + 0.05, x)' + ' * perc;\n  f' + 'loat xnoise ' + '= mix(\n    P' + 'erlin2D(vec2' + '(timeScaled ' + '* 2.5 + uSee' + 'd, (x * uWav' + 'es + perc) *' + ' 2.5)),\n    ' + 'Perlin2D(vec' + '2(timeScaled' + ' * 3.5 + uSe' + 'ed, (x * uWa' + 'ves + timeSc' + 'aled) * 3.5)' + ') / 1.5,\n   ' + ' x * 0.3\n  )' + ';\n  float y ' + '= 0.5 + (per' + 'c - ') + ('0.5) * uDist' + 'ance + xnois' + 'e / 2.0 * fi' + 'nalAmplitude' + ';\n  vec2 loc' + 'al = vec2((x' + ' - 0.5) * uF' + 'rame.x, (y -' + ' 0.5) * uFra' + 'me.y);\n  if ' + '(uPart.z > 0' + '.0) {\n    ve' + 'c2 delta = l' + 'ocal - uPart' + '.xy;\n    flo' + 'at reach = u' + 'Part.w;\n    ' + 'float pull =' + ' exp(-dot(de' + 'lta, delta) ' + '/ (reach * r' + 'each));\n    ' + 'local.y += d' + 'elta.y * pul' + 'l * uPart.z;' + '\n  }\n  float' + ' width = 7.0' + ' * uThicknes' + 's * pixel * ' + '(1.0 - perc)' + ';\n  float ba' + 'nd = (width ' + '/ 2.0 + 10.0' + ' * uSoftness' + ' * pixel * b' + 'lur) * uFram' + 'e.y;\n  float' + ' draw = max(' + 'band, 1.0);\n' + '  local.y +=' + ' aPoint.y * ' + 'draw;\n  vec2' + ' turned = ve' + 'c2(local.x *' + ' uTurn.x - l' + 'ocal.y * uTu' + 'rn.y, local.' + 'x * uTurn.y ' + '+ local.y * ' + 'uTurn.x);\n  ' + 'gl_Position ' + '= vec4(turne' + 'd / (uResolu' + 'tion * 0.5),' + ' 0.0, 1.0);\n' + '  vEdge = aP' + 'oint.y * dra' + 'w;\n  vBand =' + ' band;\n  vDr' + 'aw = draw;\n ' + ' vAlpha = 1.' + '0 - smoothst' + 'ep(0.0, 1.0,' + ' pow(perc, 0' + '.3)) * uTape' + 'r;\n  vIndex ' + '= perc;\n}'), o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin float ' + 'vEdge;\nin fl' + 'oat vBand;\ni' + 'n float vDra' + 'w;\nin float ' + 'vAlpha;\nin f' + 'loat vIndex;' + '\nuniform vec' + '3 uColor;\nun' + 'iform vec3 u' + 'Accent;\nout ' + 'vec4 outColo' + 'r;\nvoid main' + '() {\n  float' + ' coverage = ' + '(1.0 - smoot' + 'hstep(0.0, v' + 'Draw, abs(vE' + 'dge))) * (vB' + 'and / vDraw)' + ' * vAlpha;\n ' + ' outColor = ' + 'vec4(mix(uCo' + 'lor, uAccent' + ', vIndex) * ' + 'coverage, co' + 'verage);\n}', s = '#version 300' + ' es\nin vec2 ' + 'aPosition;\no' + 'ut vec2 vUv;' + '\nvoid main()' + ' {\n  vUv = a' + 'Position * 0' + '.5 + 0.5;\n  ' + 'gl_Position ' + '= vec4(aPosi' + 'tion, 0.0, 1' + '.0);\n}', c = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nin vec2 v' + 'Uv;\nuniform ' + 'sampler2D uL' + 'ines;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm float uF' + 'ade;\nuniform' + ' float uOpac' + 'ity;\nuniform' + ' float uCurv' + 'e;\nout vec4 ' + 'outColor;\n\nf' + 'loat smoothe' + 'rstep(float ' + 'edge, float ' + 'x) {\n  float' + ' t = clamp(x' + ' / edge, 0.0' + ', 1.0);\n  re' + 'turn t * t *' + ' t * (t * (t' + ' * 6.0 - 15.' + '0) + 10.0);\n' + '}\n\nvoid main' + '() {\n  vec4 ' + 'lines = text' + 'ure(uLines, ' + 'vUv);\n  floa' + 't alpha = li' + 'nes.a;\n  vec' + '3 color = al' + 'pha > 0.0001' + ' ? lines.rgb' + ' / alpha : v' + 'ec3(0.0);\n  ' + 'float mask =' + ' uOpacity;\n ' + ' if (uFade >' + ' 0.0) {\n    ' + 'vec2 px = vU' + 'v * uResolut' + 'ion;\n    flo' + 'at edge = uF' + 'ade * min(uR' + 'esolution.x,' + ' uResolution' + '.y) * 0.5;\n ' + '   mask *= s' + 'mootherstep(' + 'edge, px.x) ' + '* smootherst' + 'ep(edge, uRe' + 'solution.x -' + ' px.x);\n    ' + 'mask *= smoo' + 'therstep(edg' + 'e, px.y) * s' + 'mootherstep(' + 'edge, uResol' + 'ution.y - px' + '.y);\n  }\n  o' + 'utColor = ve' + 'c4(color * p' + 'ow(alpha, uC' + 'urve), alpha' + ') * mask;\n}', l = 1920, u = (_0x24e5a4, _0x1c783c, _0x3baed3) => Math.min(_0x3baed3, Math.max(_0x1c783c, _0x24e5a4)), d = (_0x18523b, _0x1f01e7, _0x5d7f27) => {
  let _0x372619 = _0x18523b.createShader(_0x1f01e7);
  return _0x372619 ? (_0x18523b.shaderSource(_0x372619, _0x5d7f27), _0x18523b['compileShade' + 'r'](_0x372619), _0x18523b['getShaderPar' + 'ameter'](_0x372619, _0x18523b['COMPILE_STAT' + 'US']) ? _0x372619: (_0x18523b.deleteShader(_0x372619), null)): null;
}, f = (_0xf726af, _0x23ae61, _0x4b1070) => {
  let _0x3f2286 = d(_0xf726af, _0xf726af['VERTEX_SHADE' + 'R'], _0x23ae61), _0x415241 = d(_0xf726af, _0xf726af['FRAGMENT_SHA' + 'DER'], _0x4b1070), _0x2b762f = _0xf726af['createProgra' + 'm']();
  return!_0x3f2286 || !_0x415241 || !_0x2b762f ? null: (_0xf726af.attachShader(_0x2b762f, _0x3f2286), _0xf726af.attachShader(_0x2b762f, _0x415241), _0xf726af.linkProgram(_0x2b762f), _0xf726af.deleteShader(_0x3f2286), _0xf726af.deleteShader(_0x415241), _0xf726af['getProgramPa' + 'rameter'](_0x2b762f, _0xf726af.LINK_STATUS) ? _0x2b762f: (_0xf726af['deleteProgra' + 'm'](_0x2b762f), null));
}, p = (_0x4d8140, _0x4d9367, _0x1da1f6) => {
  let _0x32e41b = {};
  for (let _0x3b41d5 of _0x1da1f6) _0x32e41b[_0x3b41d5] = _0x4d8140['getUniformLo' + 'cation'](_0x4d9367, _0x3b41d5);
  return _0x32e41b;
}, m = ({
  color: _0x3b3f15 = [1, 1, 1], accentColor: _0x16a28e, amplitude: _0x2b810c = 1.7, distance: _0x268955 = 0.4, enableMouseInteraction: _0x1ead04 = !1, lineCount: _0x121b87 = 90, thickness: _0x27fca5 = 0.6, softness: _0xa3132 = 1.3, speed: _0x4c8a18 = 0.6, waves: _0x285ccc = 1.05, split: _0x5614fe = 0.04, fray: _0x2d3ef9 = 0.5, angle: _0x1fb461 = 25, seed: _0xa9ca1e = 0, parting: _0x374689 = 0, taper: _0x4ec5a5 = 0.85, brightness: _0x23f698 = 1.4, fade: _0x231460 = 0, opacity: _0x652c95 = 1, paused: _0x46034a = !1, ..._0x545dbf
}) => {
  const _0x40d181 = {
    'vRRbg': function(_0x3701b7, _0x38efa6) {
      return _0x3701b7 * _0x38efa6;
    }, 'xRGCB': function(_0x70c54f, _0x3d991d) {
      return _0x70c54f * _0x3d991d;
    }, 'ZaSqA': function(_0x2c32c2, _0x3fb73b) {
      return _0x2c32c2(_0x3fb73b);
    }, 'RXSiu': function(_0x3e93eb, _0x5a0f43) {
      return _0x3e93eb(_0x5a0f43);
    }, 'gdOPg': function(_0x47a12a, _0x373dbb) {
      return _0x47a12a - _0x373dbb;
    }, 'XRUjq': function(_0x44c3cb, _0x5546a0) {
      return _0x44c3cb * _0x5546a0;
    }, 'IQRDv': function(_0x2c62a3, _0x434eec) {
      return _0x2c62a3 - _0x434eec;
    }, 'xnrVm': function(_0x46d47f, _0x2028ba) {
      return _0x46d47f * _0x2028ba;
    }, 'UHsiA': function(_0x41bed8, _0x2fb25e) {
      return _0x41bed8 - _0x2fb25e;
    }, 'aWlOk': function(_0x1659ae, _0x435c7b) {
      return _0x1659ae > _0x435c7b;
    }, 'eELAR': function(_0x5df4e8, _0x2e1ab7) {
      return _0x5df4e8 || _0x2e1ab7;
    }, 'XwFMS': function(_0x556d90, _0x16429c) {
      return _0x556d90 / _0x16429c;
    }, 'XEnHb': function(_0x2365bf, _0x1b2c43) {
      return _0x2365bf / _0x1b2c43;
    }, 'vuTyv': function(_0x1c6232) {
      return _0x1c6232();
    }, 'oEeye': function(_0x5709a0, _0x49f12e) {
      return _0x5709a0 === _0x49f12e;
    }, 'ofHkk': function(_0xda5279, _0x8b420a) {
      return _0xda5279 || _0x8b420a;
    }, 'vUYvH': function(_0x29bb02, _0x42729b, _0xe98718, _0x344b07) {
      return _0x29bb02(_0x42729b, _0xe98718, _0x344b07);
    }
  };
  let _0x94640c = (0, r.useRef)(null), _0x32f931 = (0, r.useRef)(null), _0x15e016 = (0, r.useRef)(null), _0x58d7d4 = {
    'color': _0x3b3f15, 'accentColor': _0x16a28e, 'colorKey': (Array.isArray(_0x3b3f15) ? _0x3b3f15.join(','): String(_0x3b3f15)) + '|' + (Array.isArray(_0x16a28e) ? _0x16a28e.join(','): String(_0x16a28e ?? '')), 'amplitude': _0x2b810c, 'distance': _0x268955, 'enableMouseInteraction': _0x1ead04, 'lineCount': u(Math.round(_0x121b87), 1, 400), 'thickness': Math.max(0, _0x27fca5), 'softness': Math.max(0, _0xa3132), 'speed': _0x4c8a18, 'waves': Math.max(0, _0x285ccc), 'split': u(_0x5614fe, 0, 1), 'fray': _0x40d181.vUYvH(u, _0x2d3ef9, 0, 1), 'angle': _0x1fb461, 'seed': _0xa9ca1e, 'parting': u(_0x374689, 0, 1), 'taper': u(_0x4ec5a5, 0, 1), 'brightness': u(_0x23f698, 0.25, 2), 'fade': _0x40d181.vUYvH(u, _0x231460, 0, 1), 'opacity': u(_0x652c95, 0, 1), 'paused': _0x46034a
  }, _0x27ba63 = (0, r.useRef)(_0x58d7d4);
  _0x27ba63.current = _0x58d7d4, (0, r.useEffect)(() => {
    const _0x1cd879 = {
      'sJGvQ': function(_0x70a2bb, _0x5ddcd3) {
        return _0x40d181.oEeye(_0x70a2bb, _0x5ddcd3);
      }
    };
    let _0x324f64 = _0x94640c.current, _0x42b890 = _0x32f931.current, _0x5b639f = _0x42b890?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1
    });
    if (!_0x324f64 || !_0x42b890 || !_0x5b639f) return;
    let _0x3aae13 = f(_0x5b639f, a, o), _0x2f83aa = f(_0x5b639f, s, c);
    if (_0x40d181.ofHkk(!_0x3aae13, !_0x2f83aa)) return;
    let _0x122696 = p(_0x5b639f, _0x3aae13, ['uTime', 'uResolution', 'uFrame', 'uAmplitude', 'uDistance', 'uMouse', 'uCount', 'uThickness', 'uSoftness', 'uWaves', 'uSplit', 'uFray', 'uSeed', 'uTurn', 'uPart', 'uTaper', 'uColor', 'uAccent']), _0x574fd6 = p(_0x5b639f, _0x2f83aa, ['uLines', 'uResolution', 'uFade', 'uOpacity', 'uCurve']), _0x1292eb = _0x5b639f['createVertex' + 'Array'](), _0x4d5fb7 = _0x5b639f.createBuffer();
    _0x5b639f['bindVertexAr' + 'ray'](_0x1292eb), _0x5b639f.bindBuffer(_0x5b639f.ARRAY_BUFFER, _0x4d5fb7);
    let _0x573ced = _0x5b639f['getAttribLoc' + 'ation'](_0x3aae13, 'aPoint');
    _0x5b639f['enableVertex' + 'AttribArray'](_0x573ced), _0x5b639f['vertexAttrib' + 'Pointer'](_0x573ced, 2, _0x5b639f.FLOAT, !1, 0, 0);
    let _0x495762 = _0x5b639f['createVertex' + 'Array'](), _0xc6ee94 = _0x5b639f.createBuffer();
    _0x5b639f['bindVertexAr' + 'ray'](_0x495762), _0x5b639f.bindBuffer(_0x5b639f.ARRAY_BUFFER, _0xc6ee94), _0x5b639f.bufferData(_0x5b639f.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x5b639f.STATIC_DRAW);
    let _0x34af5b = _0x5b639f['getAttribLoc' + 'ation'](_0x2f83aa, 'aPosition');
    _0x5b639f['enableVertex' + 'AttribArray'](_0x34af5b), _0x5b639f['vertexAttrib' + 'Pointer'](_0x34af5b, 2, _0x5b639f.FLOAT, !1, 0, 0), _0x5b639f['bindVertexAr' + 'ray'](null);
    let _0xec075 = _0x5b639f['createTextur' + 'e'](), _0x4984ab = _0x5b639f['createFrameb' + 'uffer']();
    _0x5b639f.bindTexture(_0x5b639f.TEXTURE_2D, _0xec075), _0x5b639f['texParameter' + 'i'](_0x5b639f.TEXTURE_2D, _0x5b639f['TEXTURE_MIN_' + 'FILTER'], _0x5b639f.NEAREST), _0x5b639f['texParameter' + 'i'](_0x5b639f.TEXTURE_2D, _0x5b639f['TEXTURE_MAG_' + 'FILTER'], _0x5b639f.NEAREST), _0x5b639f['texParameter' + 'i'](_0x5b639f.TEXTURE_2D, _0x5b639f['TEXTURE_WRAP' + '_S'], _0x5b639f['CLAMP_TO_EDG' + 'E']), _0x5b639f['texParameter' + 'i'](_0x5b639f.TEXTURE_2D, _0x5b639f['TEXTURE_WRAP' + '_T'], _0x5b639f['CLAMP_TO_EDG' + 'E']);
    let _0x4bc29e = document['createElemen' + 't']('canvas');
    _0x4bc29e.width = 1, _0x4bc29e.height = 1;
    let _0x11b4bc = _0x4bc29e.getContext('2d', {
      'willReadFrequently': !0
    }), _0x51466d = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x154203 = {
      'time': 0, 'width': 1, 'height': 1, 'segments': 0, 'colorKey': '', 'color': [1, 1, 1], 'accent': [1, 1, 1], 'mouse': [0.5, 0.5], 'targetMouse': [0.5, 0.5], 'pointer': [0, 0], 'targetPointer': [0, 0], 'presence': 0, 'inside': !1
    }, _0x38b562 = 0, _0x3d8999 = 0, _0x120eff = !0, _0x8ad762 = !0, _0x385f97 = _0x3025fc => {
      if (Array.isArray(_0x3025fc)) return[0, 1, 2].map(_0x51c25f => u(Number(_0x3025fc[_0x51c25f] ?? 1), 0, 1));
      if (!_0x11b4bc) return[1, 1, 1];
      _0x11b4bc.clearRect(0, 0, 1, 1), _0x11b4bc.fillStyle = '#ffffff', _0x11b4bc.fillStyle = String(_0x3025fc), _0x11b4bc.fillRect(0, 0, 1, 1);
      let[_0x2da1e2, _0x1c6341, _0x53e831] = _0x11b4bc.getImageData(0, 0, 1, 1).data;
      return[_0x2da1e2 / 255, _0x1c6341 / 255, _0x53e831 / 255];
    }, _0x585fa2 = _0x20864d => {
      _0x20864d.colorKey !== _0x154203.colorKey && (_0x154203.colorKey = _0x20864d.colorKey, _0x154203.color = _0x385f97(_0x20864d.color), _0x154203.accent = _0x1cd879.sJGvQ(_0x20864d.accentColor, void 0) || _0x1cd879.sJGvQ(_0x20864d.accentColor, null) ? _0x154203.color: _0x385f97(_0x20864d.accentColor));
    }, _0x1ed704 = _0x37f22d => {
      if (_0x37f22d === _0x154203.segments) return;
      _0x154203.segments = _0x37f22d;
      let _0x16f5ac = new Float32Array((_0x37f22d + 1) * 4);
      for (let _0xffd842 = 0; _0xffd842 <= _0x37f22d; _0xffd842++) {
        let _0x984c67 = _0xffd842 / _0x37f22d;
        _0x16f5ac.set([_0x984c67, -1, _0x984c67, 1], _0xffd842 * 4);
      }
      _0x5b639f.bindBuffer(_0x5b639f.ARRAY_BUFFER, _0x4d5fb7), _0x5b639f.bufferData(_0x5b639f.ARRAY_BUFFER, _0x16f5ac, _0x5b639f.STATIC_DRAW);
    }, _0x4dd5b2 = () => {
      let _0x48fb04 = Math.max(1, _0x324f64.clientWidth), _0x20ec5a = Math.max(1, _0x324f64.clientHeight), _0x383781 = Math.min(window['devicePixelR' + 'atio'] || 1, 2), _0x4288de = Math.max(_0x48fb04, _0x20ec5a) * _0x383781, _0x2aee6e = _0x4288de > l ? _0x40d181.vRRbg(_0x383781, l) / _0x4288de: _0x383781;
      _0x42b890.width = Math.max(1, Math.round(_0x40d181.xRGCB(_0x48fb04, _0x2aee6e))), _0x42b890.height = Math.max(1, Math.round(_0x20ec5a * _0x2aee6e)), _0x154203.width = _0x48fb04, _0x154203.height = _0x20ec5a, _0x5b639f.bindTexture(_0x5b639f.TEXTURE_2D, _0xec075), _0x5b639f.texImage2D(_0x5b639f.TEXTURE_2D, 0, _0x5b639f.RGBA, _0x42b890.width, _0x42b890.height, 0, _0x5b639f.RGBA, _0x5b639f['UNSIGNED_BYT' + 'E'], null), _0x5b639f['bindFramebuf' + 'fer'](_0x5b639f.FRAMEBUFFER, _0x4984ab), _0x5b639f['framebufferT' + 'exture2D'](_0x5b639f.FRAMEBUFFER, _0x5b639f['COLOR_ATTACH' + 'MENT0'], _0x5b639f.TEXTURE_2D, _0xec075, 0), _0x5b639f['bindFramebuf' + 'fer'](_0x5b639f.FRAMEBUFFER, null), _0x40d181.ZaSqA(_0x1ed704, u(Math.round(_0x48fb04 / 3), 96, 640)), _0x4aea30();
    }, _0x4aea30 = () => {
      let _0x1378a5 = _0x27ba63.current;
      _0x40d181.RXSiu(_0x585fa2, _0x1378a5);
      let _0x2fc851 = _0x42b890.width, _0x1e8646 = _0x42b890.height, _0x4b1a52 = _0x1378a5.angle * Math.PI / 180, _0x42977d = Math.cos(_0x4b1a52), _0x3730fb = Math.sin(_0x4b1a52), _0x59b361 = Math.abs(_0x2fc851 * _0x42977d) + Math.abs(_0x1e8646 * _0x3730fb), _0x217376 = Math.abs(_0x2fc851 * _0x3730fb) + Math.abs(_0x1e8646 * _0x42977d), _0x1e4a38 = _0x2fc851 / _0x154203.width, _0x27ca2b = _0x1378a5['enableMouseI' + 'nteraction'] ? _0x154203.mouse: [0.5, 0.5], _0x173613 = _0x1378a5.parting * _0x154203.presence * 2, _0x5ce576 = _0x154203.pointer[0] * _0x1e4a38, _0x1c3376 = _0x154203.pointer[1] * _0x1e4a38, _0x45bd70 = [_0x5ce576 * _0x42977d + _0x1c3376 * _0x3730fb, -_0x5ce576 * _0x3730fb + _0x1c3376 * _0x42977d];
      _0x5b639f['bindFramebuf' + 'fer'](_0x5b639f.FRAMEBUFFER, _0x4984ab), _0x5b639f.viewport(0, 0, _0x2fc851, _0x1e8646), _0x5b639f.clearColor(0, 0, 0, 0), _0x5b639f.clear(_0x5b639f['COLOR_BUFFER' + '_BIT']), _0x5b639f.enable(_0x5b639f.BLEND), _0x5b639f.blendFunc(_0x5b639f.ONE, _0x5b639f['ONE_MINUS_SR' + 'C_ALPHA']), _0x5b639f.useProgram(_0x3aae13), _0x5b639f.uniform1f(_0x122696.uTime, _0x154203.time), _0x5b639f.uniform2f(_0x122696.uResolution, _0x2fc851, _0x1e8646), _0x5b639f.uniform2f(_0x122696.uFrame, _0x59b361, _0x217376), _0x5b639f.uniform1f(_0x122696.uAmplitude, _0x1378a5.amplitude), _0x5b639f.uniform1f(_0x122696.uDistance, _0x1378a5.distance), _0x5b639f.uniform2f(_0x122696.uMouse, _0x27ca2b[0], _0x27ca2b[1]), _0x5b639f.uniform1f(_0x122696.uCount, _0x1378a5.lineCount), _0x5b639f.uniform1f(_0x122696.uThickness, _0x1378a5.thickness), _0x5b639f.uniform1f(_0x122696.uSoftness, _0x1378a5.softness), _0x5b639f.uniform1f(_0x122696.uWaves, _0x1378a5.waves), _0x5b639f.uniform1f(_0x122696.uSplit, _0x1378a5.split), _0x5b639f.uniform1f(_0x122696.uFray, _0x1378a5.fray), _0x5b639f.uniform1f(_0x122696.uSeed, _0x1378a5.seed * 13.37), _0x5b639f.uniform2f(_0x122696.uTurn, _0x42977d, _0x3730fb), _0x5b639f.uniform4f(_0x122696.uPart, _0x45bd70[0], _0x45bd70[1], _0x173613, Math.min(_0x2fc851, _0x1e8646) * 0.16), _0x5b639f.uniform1f(_0x122696.uTaper, _0x1378a5.taper), _0x5b639f.uniform3f(_0x122696.uColor, _0x154203.color[0], _0x154203.color[1], _0x154203.color[2]), _0x5b639f.uniform3f(_0x122696.uAccent, _0x154203.accent[0], _0x154203.accent[1], _0x154203.accent[2]), _0x5b639f['bindVertexAr' + 'ray'](_0x1292eb), _0x5b639f['drawArraysIn' + 'stanced'](_0x5b639f['TRIANGLE_STR' + 'IP'], 0, (_0x154203.segments + 1) * 2, _0x1378a5.lineCount), _0x5b639f['bindFramebuf' + 'fer'](_0x5b639f.FRAMEBUFFER, null), _0x5b639f.viewport(0, 0, _0x2fc851, _0x1e8646), _0x5b639f.disable(_0x5b639f.BLEND), _0x5b639f.clear(_0x5b639f['COLOR_BUFFER' + '_BIT']), _0x5b639f.useProgram(_0x2f83aa), _0x5b639f['activeTextur' + 'e'](_0x5b639f.TEXTURE0), _0x5b639f.bindTexture(_0x5b639f.TEXTURE_2D, _0xec075), _0x5b639f.uniform1i(_0x574fd6.uLines, 0), _0x5b639f.uniform2f(_0x574fd6.uResolution, _0x2fc851, _0x1e8646), _0x5b639f.uniform1f(_0x574fd6.uFade, _0x1378a5.fade), _0x5b639f.uniform1f(_0x574fd6.uOpacity, _0x1378a5.opacity), _0x5b639f.uniform1f(_0x574fd6.uCurve, 2 / _0x1378a5.brightness), _0x5b639f['bindVertexAr' + 'ray'](_0x495762), _0x5b639f.drawArrays(_0x5b639f.TRIANGLES, 0, 3), _0x5b639f['bindVertexAr' + 'ray'](null);
    }, _0x4c7837 = _0x32fb17 => {
      if (_0x38b562 = 0, !_0x8ad762 || !_0x120eff || document.hidden) return;
      let _0x2c1c7b = _0x27ba63.current, _0x333cdb = _0x3d8999 ? Math.min(0.05, _0x40d181.gdOPg(_0x32fb17, _0x3d8999) / 1000): 1 / 60;
      _0x3d8999 = _0x32fb17;
      let _0x107fed = !_0x2c1c7b.paused && !_0x51466d;
      _0x107fed && (_0x154203.time += _0x40d181.XRUjq(_0x333cdb, _0x2c1c7b.speed));
      let _0x411834 = _0x40d181.IQRDv(1, Math.exp(_0x40d181.xnrVm(-_0x333cdb, 3)));
      _0x154203.mouse[0] += (_0x154203.targetMouse[0] - _0x154203.mouse[0]) * _0x411834, _0x154203.mouse[1] += (_0x154203.targetMouse[1] - _0x154203.mouse[1]) * _0x411834;
      let _0x1ff413 = 1 - Math.exp(-_0x333cdb * 10);
      _0x154203.pointer[0] += (_0x154203['targetPointe' + 'r'][0] - _0x154203.pointer[0]) * _0x1ff413, _0x154203.pointer[1] += (_0x154203['targetPointe' + 'r'][1] - _0x154203.pointer[1]) * _0x1ff413, _0x154203.presence += ((_0x154203.inside && _0x2c1c7b.parting > 0 ? 1: 0) - _0x154203.presence) * (1 - Math.exp(-_0x333cdb * 4)), _0x4aea30();
      let _0x2a6071 = Math.abs(_0x154203.targetMouse[0] - _0x154203.mouse[0]) > 0.0005 || Math.abs(_0x154203.targetMouse[1] - _0x154203.mouse[1]) > 0.0005 || Math.abs(_0x154203['targetPointe' + 'r'][0] - _0x154203.pointer[0]) > 0.05 || Math.abs(_0x40d181.UHsiA(_0x154203['targetPointe' + 'r'][1], _0x154203.pointer[1])) > 0.05 || Math.abs((_0x154203.inside && _0x40d181.aWlOk(_0x2c1c7b.parting, 0) ? 1: 0) - _0x154203.presence) > 0.002;
      _0x40d181.eELAR(_0x107fed, _0x2a6071) ? _0x38b562 = requestAnimationFrame(_0x4c7837): _0x3d8999 = 0;
    }, _0x3ff5b8 = () => {
      !_0x38b562 && _0x8ad762 && _0x120eff && !document.hidden && (_0x38b562 = _0x40d181.RXSiu(requestAnimationFrame, _0x4c7837));
    }, _0x29df39 = _0x47fefd => {
      let _0x4340b7 = _0x324f64['getBoundingC' + 'lientRect'](), _0x69720a = _0x40d181.XwFMS(_0x47fefd.clientX - _0x4340b7.left, Math.max(1, _0x4340b7.width)), _0x3df818 = (_0x47fefd.clientY - _0x4340b7.top) / Math.max(1, _0x4340b7.height), _0x24dcc2 = _0x69720a >= 0 && _0x69720a <= 1 && _0x3df818 >= 0 && _0x3df818 <= 1;
      _0x24dcc2 ? (_0x154203.targetMouse = [_0x69720a, 1 - _0x3df818], _0x154203['targetPointe' + 'r'] = [_0x47fefd.clientX - _0x4340b7.left - _0x4340b7.width / 2, _0x40d181.XEnHb(_0x4340b7.height, 2) - (_0x47fefd.clientY - _0x4340b7.top)], !_0x154203.inside && _0x154203.presence < 0.01 && (_0x154203.pointer = [..._0x154203['targetPointe' + 'r']])): _0x154203.inside && (_0x154203.targetMouse = [0.5, 0.5]), _0x154203.inside = _0x24dcc2, _0x3ff5b8();
    }, _0xe3630c = () => {
      _0x154203.inside = !1, _0x154203.targetMouse = [0.5, 0.5], _0x40d181.vuTyv(_0x3ff5b8);
    }, _0xf2f217 = () => {
      _0x3d8999 = 0, _0x40d181.vuTyv(_0x3ff5b8);
    }, _0x30ba28 = new ResizeObserver(_0x4dd5b2);
    _0x30ba28.observe(_0x324f64);
    let _0x225e18 = new IntersectionObserver(_0x36082d => {
      _0x120eff = _0x36082d.some(_0x39e923 => _0x39e923['isIntersecti' + 'ng']), _0x120eff && (_0x3d8999 = 0, _0x3ff5b8());
    });
    return _0x225e18.observe(_0x324f64), window['addEventList' + 'ener']('pointermove', _0x29df39, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0xe3630c), document['addEventList' + 'ener']('visibilitych' + 'ange', _0xf2f217), _0x4dd5b2(), _0x15e016.current = () => {
      _0x38b562 || _0x40d181.vuTyv(_0x4aea30), _0x3ff5b8();
    }, () => {
      _0x8ad762 = !1, cancelAnimationFrame(_0x38b562), _0x15e016.current = null, _0x30ba28.disconnect(), _0x225e18.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x29df39), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0xe3630c), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0xf2f217), _0x5b639f['deleteFrameb' + 'uffer'](_0x4984ab), _0x5b639f['deleteTextur' + 'e'](_0xec075), _0x5b639f.deleteBuffer(_0x4d5fb7), _0x5b639f.deleteBuffer(_0xc6ee94), _0x5b639f['deleteVertex' + 'Array'](_0x1292eb), _0x5b639f['deleteVertex' + 'Array'](_0x495762), _0x5b639f['deleteProgra' + 'm'](_0x3aae13), _0x5b639f['deleteProgra' + 'm'](_0x2f83aa);
    };
  }, []), (0, r.useEffect)(() => {
    _0x15e016.current?.();
  });
  let {
    className: _0x6b41df = '', ..._0x737947
  }
  = _0x545dbf;
  return (0, i.jsx)('div', {
    'ref': _0x94640c, 'className': 'threads-cont' + 'ainer' + (_0x6b41df ? ' ' + _0x6b41df: ''), ..._0x737947, 'children': (0, i.jsx)(_0x1d8620, {
      'canvasRef': _0x32f931, 'className': 'threads-canv' + 'as'
    })
  });
};
export {
  m as default
};

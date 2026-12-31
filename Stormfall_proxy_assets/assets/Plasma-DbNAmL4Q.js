import {
  r as _0x48c089, t
}
from './jsx-runtime-asHndjer.js';
import {
  t as _0x4877bb
}
from './shell-Cuk7I4Qz.js';
var r = _0x48c089(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm float uZ' + 'oom;\nuniform' + ' float uTime' + ';\nuniform fl' + 'oat uTwist;\n' + 'uniform floa' + 't uWave;\nuni' + 'form float u' + 'Sharpness;\nu' + 'niform vec2 ' + 'uOrbit;\nunif' + 'orm float uD' + 'ither;\nout v' + 'ec4 outColor' + ';\n\nfloat has' + 'h(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nv' + 'oid main() {' + '\n  vec2 c = ' + '(gl_FragCoor' + 'd.xy * uScal' + 'e - 0.5 * uV' + 'iew) / uZoom' + ';\n  vec3 rd ' + '= normalize(' + 'vec3(c, uVie' + 'w.y));\n  vec' + '3 ro = vec3(' + '0.0, 0.0, -4' + '.0);\n  float' + ' cy = cos(uO' + 'rbit.x);\n  f' + 'loat sy = si' + 'n(uOrbit.x);' + '\n  float cx ' + '= cos(uOrbit' + '.y);\n  float' + ' sx = sin(uO' + 'rbit.y);\n  m' + 'at3 orbit = ' + 'mat3(cy, 0.0' + ', -sy, 0.0, ' + '1.0, 0.0, sy' + ', 0.0, cy) *' + ' mat3(1.0, 0' + '.0, 0.0, 0.0' + ', cx, sx, 0.' + '0, -sx, cx);' + '\n  ro = orbi' + 't * ro;\n  rd' + ' = orbit * r' + 'd;\n  float z' + ' = 0.0;\n  fl' + 'oat density ' + '= 0.0;\n  flo' + 'at band = 0.' + '0;\n  for (in' + 't i = 0; i <' + ' 60; i++) {\n' + '    vec3 p =' + ' ro + rd * z' + ';\n    vec3 s' + ' = p;\n    fl' + 'oat d = p.y ' + '- uTime;\n   ' + ' p.x += uWav' + 'e * (1.0 + p' + '.y) * sin(d ' + '+ p.x * 0.1)' + ' * c' + ('os(0.34 * d ' + '+ p.x * 0.05' + ');\n    vec2 ' + 'q = p.xz *= ' + 'mat2(cos(p.y' + ' * uTwist + ' + 'vec4(0.0, 11' + '.0, 33.0, 0.' + '0) - uTime))' + ';\n    float ' + 'shell = abs(' + 'sqrt(length(' + 'q * q)) - 0.' + '25 * (5.0 + ' + 's.y)) / 3.0;' + '\n    float s' + 'tepLength = ' + 'shell + 0.00' + '08;\n    z +=' + ' stepLength;' + '\n    float p' + 'hase = s.y +' + ' p.z * 0.5 +' + ' s.z - lengt' + 'h(s - p);\n  ' + '  float weig' + 'ht = (1.0 + ' + 'sin(phase + ' + '8.0)) * exp(' + '-shell * uSh' + 'arpness) * s' + 'tepLength;\n ' + '   density +' + '= weight;\n  ' + '  band += we' + 'ight * (0.5 ' + '+ 0.5 * sin(' + 'phase * 0.5 ' + '+ 1.0));\n  }' + '\n  vec2 enco' + 'ded = sqrt(v' + 'ec2(density,' + ' band) / (1.' + '0 + vec2(den' + 'sity, band))' + ');\n  encoded' + ' += (vec2(ha' + 'sh(gl_FragCo' + 'ord.xy), has' + 'h(gl_FragCoo' + 'rd.yx + 17.0' + ')) - 0.5) * ' + 'uDither;\n  o' + 'utColor = ve' + 'c4(encoded, ' + '0.0, 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uVo' + 'lume;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm vec3 uCo' + 'lor;\nuniform' + ' vec3 uHighl' + 'ight;\nunifor' + 'm vec3 uInk;' + '\nuniform flo' + 'at uGain;\nun' + 'iform float ' + 'uShine;\nunif' + 'orm float uP' + 'resence;\nuni' + 'form float u' + 'Grain;\nunifo' + 'rm float uFa' + 'de;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uLightMod' + 'e;\nuniform v' + 'ec3 uHeat;\no' + 'ut vec4 outC' + 'olor;\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nfloat smo' + 'otherstep(fl' + 'oat edge, fl' + 'oat x) {\n  f' + 'loat t = cla' + 'mp(x / max(e' + 'dge, 0.0001)' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'vec2 uv = gl' + '_FragCoord.x' + 'y / uResolut' + 'ion;\n  vec2 ' + 'encoded = cl' + 'amp(texture(' + 'uVolume, uv)' + '.rg, 0.0, 0.' + '9995);\n  enc' + 'oded *= enco' + 'ded;\n  vec2 ' + 'volume = enc' + 'oded / (1.0 ' + '- encoded);\n' + '  vec2 offse' + 't = (gl_Frag' + 'Coord.xy - u' + 'Heat.xy) / u' + 'Resolution.y' + ';\n  float he' + 'at = uHeat.z' + ' * exp(-dot(' + 'offset, offs' + 'et) / 0.05);' + '\n  float den' + 'sity = volum' + 'e.r * uGain ' + '* uPresence ' + '* (1' + ('.0 + heat * ' + '0.35);\n  flo' + 'at band = cl' + 'amp(volume.g' + ' / max(volum' + 'e.r, 0.00001' + '), 0.0, 1.0)' + ';\n  vec3 tin' + 't = mix(uCol' + 'or, uHighlig' + 'ht, band * 0' + '.35);\n  vec3' + ' hdr = tint ' + '* density + ' + 'uHighlight *' + ' density * d' + 'ensity * uSh' + 'ine;\n  float' + ' peak = max(' + 'hdr.r, max(h' + 'dr.g, hdr.b)' + ');\n  float l' + 'evel = 1.0 -' + ' exp(-peak);' + '\n  float hot' + ' = smoothste' + 'p(1.0, 3.0, ' + 'peak);\n  flo' + 'at edge = uF' + 'ade * 0.5;\n ' + ' float mask ' + '= smootherst' + 'ep(edge, uv.' + 'x) * smoothe' + 'rstep(edge, ' + '1.0 - uv.x) ' + '* smootherst' + 'ep(edge, uv.' + 'y) * smoothe' + 'rstep(edge, ' + '1.0 - uv.y);' + '\n  mask *= u' + 'Opacity;\n  f' + 'loat grain =' + ' (hash(gl_Fr' + 'agCoord.xy +' + ' fract(uTime' + ' * 7.31) * 1' + '13.0) - 0.5)' + ' * uGrain;\n ' + ' if (uLightM' + 'ode > 0.5) {' + '\n    vec3 co' + 'lor = mix(uI' + 'nk, vec3(1.0' + '), hot * 0.7' + '5);\n    floa' + 't alpha = cl' + 'amp(pow(leve' + 'l, 0.8) * 0.' + '9 * (1.0 + g' + 'rain), 0.0, ' + '1.0) * mask;' + '\n    outColo' + 'r = vec4(col' + 'or * alpha, ' + 'alpha);\n  } ' + 'else {\n    v' + 'ec3 hue = hd' + 'r / max(peak' + ', 0.0001);\n ' + '   vec3 colo' + 'r = mix(hue ' + '* level, vec' + '3(level), ho' + 't * 0.6);\n  ' + '  color = po' + 'w(color, vec' + '3(1.0 / 2.2)' + ');\n    color' + ' = clamp(col' + 'or + grain *' + ' level, 0.0,' + ' 1.0') + (') * mask;\n  ' + '  outColor =' + ' vec4(color,' + ' max(color.r' + ', max(color.' + 'g, color.b))' + ');\n  }\n}'), c = 1.6, l = 1600000, u = (_0x339846, _0x43790a, _0x44bff5) => Math.min(_0x44bff5, Math.max(_0x43790a, _0x339846)), d = (_0x33f748, _0x3e5885, _0x4838d9) => {
  let _0x374123 = _0x33f748.createShader(_0x3e5885);
  return _0x374123 ? (_0x33f748.shaderSource(_0x374123, _0x4838d9), _0x33f748['compileShade' + 'r'](_0x374123), _0x33f748['getShaderPar' + 'ameter'](_0x374123, _0x33f748['COMPILE_STAT' + 'US']) ? _0x374123: (_0x33f748.deleteShader(_0x374123), null)): null;
}, f = (_0x544e63, _0x3cc8ae) => {
  const _0x1aa348 = {
    'ozWMh': function(_0x3356dc, _0x3d7af3, _0x1363c2, _0x271256) {
      return _0x3356dc(_0x3d7af3, _0x1363c2, _0x271256);
    }
  };
  let _0x5978f2 = _0x1aa348.ozWMh(d, _0x544e63, _0x544e63['VERTEX_SHADE' + 'R'], a), _0x582e2b = _0x1aa348.ozWMh(d, _0x544e63, _0x544e63['FRAGMENT_SHA' + 'DER'], _0x3cc8ae), _0x341c5a = _0x544e63['createProgra' + 'm']();
  if (!_0x5978f2 || !_0x582e2b || !_0x341c5a) return null;
  if (_0x544e63.attachShader(_0x341c5a, _0x5978f2), _0x544e63.attachShader(_0x341c5a, _0x582e2b), _0x544e63['bindAttribLo' + 'cation'](_0x341c5a, 0, 'aPosition'), _0x544e63.linkProgram(_0x341c5a), _0x544e63.deleteShader(_0x5978f2), _0x544e63.deleteShader(_0x582e2b), !_0x544e63['getProgramPa' + 'rameter'](_0x341c5a, _0x544e63.LINK_STATUS)) return _0x544e63['deleteProgra' + 'm'](_0x341c5a), null;
  let _0x7bff2 = {}, _0x812916 = _0x544e63['getProgramPa' + 'rameter'](_0x341c5a, _0x544e63['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x1e17cc = 0; _0x1e17cc < _0x812916; _0x1e17cc++) {
    let _0x5b42ca = _0x544e63['getActiveUni' + 'form'](_0x341c5a, _0x1e17cc);
    _0x5b42ca && (_0x7bff2[_0x5b42ca.name] = _0x544e63['getUniformLo' + 'cation'](_0x341c5a, _0x5b42ca.name));
  }
  return {
    'program': _0x341c5a, 'uniforms': _0x7bff2
  };
}, p = ({
  color: _0x32dec6 = '#a6a3b8', speed: _0x3fc2b3 = 1, direction: _0xb62d09 = 'forward', scale: _0x195c1b = 1, twist: _0x1e7c13 = 1, wave: _0x1d64e0 = 1, softness: _0x45733e = 0.5, shine: _0x46c52f = 1, brightness: _0x31fed7 = 1, grain: _0x4173df = 0.04, quality: _0x5c3cb6 = 0.75, mouseInteractive: _0x311168 = !0, intro: _0x2d73c2 = !0, fade: _0x18bf72 = 0, opacity: _0xe32685 = 1, lightMode: _0x29a9e0 = !1, paused: _0x3cdd6e = !1, dpr: _0x570b6c, className: _0x253f57 = '', ..._0x4b2e62
}) => {
  const _0x5560c0 = {
    'jvQCl': function(_0x1bd2aa, _0x396450) {
      return _0x1bd2aa * _0x396450;
    }, 'hObll': function(_0x24f390, _0x2a706b) {
      return _0x24f390 * _0x2a706b;
    }, 'YRScZ': function(_0x2e628a, _0x5b0647) {
      return _0x2e628a == _0x5b0647;
    }, 'EAqJj': function(_0x5002d2, _0x226f62) {
      return _0x5002d2 && _0x226f62;
    }, 'WCLvT': function(_0x23be2d, _0x4ab4d3) {
      return _0x23be2d(_0x4ab4d3);
    }, 'ufqun': function(_0x60f70, _0x7143e2) {
      return _0x60f70 >= _0x7143e2;
    }, 'kgCVa': function(_0x2e30d0) {
      return _0x2e30d0();
    }, 'QcRRi': function(_0x48f3b3, _0x346880) {
      return _0x48f3b3 + _0x346880;
    }, 'rulEw': function(_0x95dae9, _0x4ccb2f, _0x1dcff0) {
      return _0x95dae9(_0x4ccb2f, _0x1dcff0);
    }
  };
  let _0x40e751 = (0, r.useRef)(null), _0x4b4aa0 = (0, r.useRef)(null), _0x9c7802 = (0, r.useRef)(null), _0x3cffa3 = {
    'color': String(_0x32dec6), 'speed': _0x3fc2b3, 'direction': _0xb62d09, 'scale': Math.max(0.1, _0x195c1b), 'twist': _0x1e7c13, 'wave': Math.max(0, _0x1d64e0), 'softness': u(_0x45733e, 0, 1), 'shine': Math.max(0, _0x46c52f), 'brightness': Math.max(0, _0x31fed7), 'grain': Math.max(0, _0x4173df), 'quality': u(_0x5c3cb6, 0.25, 1), 'mouseInteractive': _0x311168, 'intro': _0x2d73c2, 'fade': u(_0x18bf72, 0, 1), 'opacity': u(_0xe32685, 0, 1), 'lightMode': _0x29a9e0, 'paused': _0x3cdd6e, 'dpr': _0x570b6c
  }, _0x37dfeb = (0, r.useRef)(_0x3cffa3);
  return _0x37dfeb.current = _0x3cffa3, (0, r.useEffect)(() => {
    const _0x5a0ae9 = {
      'HmvAn': function(_0x34278f, _0x23b58a) {
        return _0x34278f - _0x23b58a;
      }, 'fKkWC': function(_0x293a9c, _0x4101de) {
        return _0x293a9c(_0x4101de);
      }, 'UdcbS': function(_0x23a318, _0x1c1b11) {
        return _0x23a318 * _0x1c1b11;
      }, 'MgrTH': function(_0x1e20e1, _0x5a65bf) {
        return _0x1e20e1 * _0x5a65bf;
      }, 'OUggf': function(_0x55db3b, _0x563871) {
        return _0x5560c0.QcRRi(_0x55db3b, _0x563871);
      }, 'KzQPw': function(_0x94ce29, _0x4c52bc) {
        return _0x94ce29 / _0x4c52bc;
      }, 'bppSh': function(_0x26f38a, _0x179dae) {
        return _0x26f38a * _0x179dae;
      }, 'xtRtn': function(_0x31331f, _0x14011b) {
        return _0x31331f - _0x14011b;
      }, 'yHCop': function(_0x5ed59e, _0x20f583) {
        return _0x5ed59e * _0x20f583;
      }, 'gzSav': function(_0x31e355, _0x513772) {
        return _0x31e355 * _0x513772;
      }, 'oZIWO': function(_0x5a2056, _0x3fbc31) {
        return _0x5a2056 - _0x3fbc31;
      }, 'URxgX': function(_0x2962da, _0x1e3e3f) {
        return _0x2962da > _0x1e3e3f;
      }, 'AGMxT': function(_0x264407, _0x36e27b) {
        return _0x264407 - _0x36e27b;
      }, 'bzDqr': function(_0x2da88d) {
        return _0x2da88d();
      }, 'zQyjI': function(_0xe0d007) {
        return _0xe0d007();
      }
    };
    let _0xc89246 = _0x40e751.current, _0x5c7dc1 = _0x4b4aa0.current, _0x4da5e8 = _0x5c7dc1?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0xc89246 || !_0x5c7dc1 || !_0x4da5e8) return;
    let _0x31df7a = !!_0x4da5e8.getExtension('EXT_color_bu' + 'ffer_float'), _0x24d7fa = f(_0x4da5e8, o), _0x59af14 = _0x5560c0.rulEw(f, _0x4da5e8, s);
    if (!_0x24d7fa || !_0x59af14) return;
    let _0x7a4f0d = {
      'volume': _0x24d7fa, 'composite': _0x59af14
    }, _0xc9d627 = _0x4da5e8.createBuffer(), _0x4ccf23 = _0x4da5e8['createVertex' + 'Array']();
    _0x4da5e8['bindVertexAr' + 'ray'](_0x4ccf23), _0x4da5e8.bindBuffer(_0x4da5e8.ARRAY_BUFFER, _0xc9d627), _0x4da5e8.bufferData(_0x4da5e8.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x4da5e8.STATIC_DRAW), _0x4da5e8['enableVertex' + 'AttribArray'](0), _0x4da5e8['vertexAttrib' + 'Pointer'](0, 2, _0x4da5e8.FLOAT, !1, 0, 0);
    let _0x42ed11 = _0x4da5e8['createTextur' + 'e'](), _0x3ef2f9 = _0x4da5e8['createFrameb' + 'uffer'](), _0x2d541e = {
      'width': 0, 'height': 0
    }, _0xc53a96 = (_0x13e8a1, _0x3051a7) => {
      (_0x2d541e.width !== _0x13e8a1 || _0x2d541e.height !== _0x3051a7) && (_0x2d541e.width = _0x13e8a1, _0x2d541e.height = _0x3051a7, _0x4da5e8.bindTexture(_0x4da5e8.TEXTURE_2D, _0x42ed11), _0x31df7a ? _0x4da5e8.texImage2D(_0x4da5e8.TEXTURE_2D, 0, _0x4da5e8.RGBA16F, _0x13e8a1, _0x3051a7, 0, _0x4da5e8.RGBA, _0x4da5e8.HALF_FLOAT, null): _0x4da5e8.texImage2D(_0x4da5e8.TEXTURE_2D, 0, _0x4da5e8.RGBA, _0x13e8a1, _0x3051a7, 0, _0x4da5e8.RGBA, _0x4da5e8['UNSIGNED_BYT' + 'E'], null), _0x4da5e8['texParameter' + 'i'](_0x4da5e8.TEXTURE_2D, _0x4da5e8['TEXTURE_MIN_' + 'FILTER'], _0x4da5e8.LINEAR), _0x4da5e8['texParameter' + 'i'](_0x4da5e8.TEXTURE_2D, _0x4da5e8['TEXTURE_MAG_' + 'FILTER'], _0x4da5e8.LINEAR), _0x4da5e8['texParameter' + 'i'](_0x4da5e8.TEXTURE_2D, _0x4da5e8['TEXTURE_WRAP' + '_S'], _0x4da5e8['CLAMP_TO_EDG' + 'E']), _0x4da5e8['texParameter' + 'i'](_0x4da5e8.TEXTURE_2D, _0x4da5e8['TEXTURE_WRAP' + '_T'], _0x4da5e8['CLAMP_TO_EDG' + 'E']), _0x4da5e8['bindFramebuf' + 'fer'](_0x4da5e8.FRAMEBUFFER, _0x3ef2f9), _0x4da5e8['framebufferT' + 'exture2D'](_0x4da5e8.FRAMEBUFFER, _0x4da5e8['COLOR_ATTACH' + 'MENT0'], _0x4da5e8.TEXTURE_2D, _0x42ed11, 0));
    }, _0x451627 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x26519d = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x1d3ac8 = new Map(), _0x3988be = _0x501f6b => {
      if (_0x1d3ac8.has(_0x501f6b)) return _0x1d3ac8.get(_0x501f6b);
      let _0x2b995f = [1, 1, 1];
      if (_0x451627) {
        _0x451627.clearRect(0, 0, 1, 1), _0x451627.fillStyle = '#ffffff', _0x451627.fillStyle = _0x501f6b, _0x451627.fillRect(0, 0, 1, 1);
        let[_0x11042b, _0x5a5292, _0xb9e624] = _0x451627.getImageData(0, 0, 1, 1).data;
        _0x2b995f = [_0x11042b, _0x5a5292, _0xb9e624].map(_0x5bbbb0 => (_0x5bbbb0 / 255)**2.2);
      }
      return _0x1d3ac8.set(_0x501f6b, _0x2b995f), _0x2b995f;
    }, _0x4be7f5 = {
      'width': 1, 'height': 1, 'volumeWidth': 1, 'volumeHeight': 1
    }, _0x218c4f = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x5be9bd = {
      'clock': 0, 'intro': _0x37dfeb.current.intro && !_0x26519d ? 0: 1, 'yaw': 0, 'pitch': 0, 'yawVelocity': 0, 'pitchVelocity': 0, 'heat': 0, 'heatX': 0, 'heatY': 0
    }, _0x40d260 = 0, _0x578a55 = 0, _0x253084 = !0, _0x1a831c = _0x359233 => {
      let _0x10a5f6 = _0x5560c0.jvQCl(_0x5be9bd.clock, 0.4);
      if (_0x359233.direction === 'reverse') return-_0x10a5f6;
      if (_0x359233.direction !== 'pingpong') return _0x10a5f6;
      let _0x16111a = _0x5be9bd.clock % 10 / 10, _0x24a8cf = _0x16111a * _0x16111a * (3 - 2 * _0x16111a);
      return _0x5560c0.hObll(_0x5560c0.YRScZ(Math.floor(_0x5be9bd.clock / 10) % 2, 0) ? _0x24a8cf: 1 - _0x24a8cf, 10) * 0.4;
    }, _0x357e7e = () => {
      let _0x213701 = _0x37dfeb.current, _0x5858aa = _0x5be9bd.intro * _0x5be9bd.intro * _0x5a0ae9.HmvAn(3, 2 * _0x5be9bd.intro);
      _0x4da5e8['bindVertexAr' + 'ray'](_0x4ccf23), _0xc53a96(_0x4be7f5.volumeWidth, _0x4be7f5.volumeHeight);
      let _0x3974c7 = _0x7a4f0d.volume, _0x592c06 = _0x3974c7.uniforms;
      _0x4da5e8['bindFramebuf' + 'fer'](_0x4da5e8.FRAMEBUFFER, _0x3ef2f9), _0x4da5e8.viewport(0, 0, _0x2d541e.width, _0x2d541e.height), _0x4da5e8.useProgram(_0x3974c7.program), _0x4da5e8.uniform2f(_0x592c06.uView, _0x4be7f5.width, _0x4be7f5.height), _0x4da5e8.uniform2f(_0x592c06.uScale, _0x4be7f5.width / _0x2d541e.width, _0x4be7f5.height / _0x2d541e.height), _0x4da5e8.uniform1f(_0x592c06.uZoom, _0x213701.scale), _0x4da5e8.uniform1f(_0x592c06.uTime, _0x5a0ae9.fKkWC(_0x1a831c, _0x213701) + _0x5a0ae9.UdcbS(1 - _0x5858aa, 1.4)), _0x4da5e8.uniform1f(_0x592c06.uTwist, _0x213701.twist), _0x4da5e8.uniform1f(_0x592c06.uWave, 0.4 * _0x213701.wave), _0x4da5e8.uniform1f(_0x592c06.uSharpness, 100 - _0x5a0ae9.MgrTH(_0x213701.softness, 90)), _0x4da5e8.uniform2f(_0x592c06.uOrbit, _0x5be9bd.yaw, _0x5be9bd.pitch), _0x4da5e8.uniform1f(_0x592c06.uDither, _0x31df7a ? 0: 1 / 255), _0x4da5e8.drawArrays(_0x4da5e8.TRIANGLES, 0, 3);
      let _0x107176 = _0x7a4f0d.composite, _0x1d04bd = _0x107176.uniforms, _0x1fb4b4 = _0x3988be(_0x213701.color), _0x46c40d = _0x1fb4b4.map(_0x15996d => _0x15996d + (1 - _0x15996d) * 0.85), _0x7f8238 = _0x5a0ae9.OUggf(0.2126 * _0x1fb4b4[0], 0.7152 * _0x1fb4b4[1]) + _0x5a0ae9.UdcbS(0.0722, _0x1fb4b4[2]), _0x308701 = Math.min(1, 0.16 / Math.max(_0x7f8238, 0.001)), _0x30fd90 = _0x1fb4b4.map(_0x347ba4 => Math.min(1, _0x347ba4 * _0x308701)**(1 / 2.2));
      _0x4da5e8['bindFramebuf' + 'fer'](_0x4da5e8.FRAMEBUFFER, null), _0x4da5e8.viewport(0, 0, _0x5c7dc1.width, _0x5c7dc1.height), _0x4da5e8.useProgram(_0x107176.program), _0x4da5e8.uniform2f(_0x1d04bd.uResolution, _0x5c7dc1.width, _0x5c7dc1.height), _0x4da5e8.uniform3fv(_0x1d04bd.uColor, _0x1fb4b4), _0x4da5e8.uniform3fv(_0x1d04bd.uHighlight, _0x46c40d), _0x4da5e8.uniform3fv(_0x1d04bd.uInk, _0x30fd90), _0x4da5e8.uniform1f(_0x1d04bd.uGain, 4.8 * _0x213701.brightness), _0x4da5e8.uniform1f(_0x1d04bd.uShine, 0.025 * _0x213701.shine), _0x4da5e8.uniform1f(_0x1d04bd.uPresence, _0x5858aa), _0x4da5e8.uniform1f(_0x1d04bd.uGrain, _0x213701.grain), _0x4da5e8.uniform1f(_0x1d04bd.uFade, _0x213701.fade), _0x4da5e8.uniform1f(_0x1d04bd.uOpacity, _0x213701.opacity), _0x4da5e8.uniform1f(_0x1d04bd.uTime, _0x5be9bd.clock % 1000), _0x4da5e8.uniform1f(_0x1d04bd.uLightMode, +!!_0x213701.lightMode), _0x4da5e8.uniform3f(_0x1d04bd.uHeat, _0x5be9bd.heatX * _0x5c7dc1.width / _0x4be7f5.width, _0x5a0ae9.KzQPw(_0x5a0ae9.bppSh(_0x4be7f5.height - _0x5be9bd.heatY, _0x5c7dc1.height), _0x4be7f5.height), _0x5be9bd.heat), _0x4da5e8['activeTextur' + 'e'](_0x4da5e8.TEXTURE0), _0x4da5e8.bindTexture(_0x4da5e8.TEXTURE_2D, _0x42ed11), _0x4da5e8.uniform1i(_0x1d04bd.uVolume, 0), _0x4da5e8.drawArrays(_0x4da5e8.TRIANGLES, 0, 3);
    }, _0x325278 = _0x58ada7 => {
      if (_0x40d260 = 0, !_0x253084 || document.hidden) return;
      let _0xff4957 = _0x37dfeb.current, _0x2aaad8 = _0x578a55 ? Math.min(0.05, (_0x58ada7 - _0x578a55) / 1000): 1 / 60;
      _0x578a55 = _0x58ada7;
      let _0x3127de = !_0xff4957.paused && !_0x26519d;
      _0x3127de && (_0x5be9bd.clock += _0x2aaad8 * _0xff4957.speed), !_0xff4957.intro || _0x26519d ? _0x5be9bd.intro = 1: _0x5be9bd.intro < 1 && (_0x5be9bd.intro = Math.min(1, _0x5a0ae9.OUggf(_0x5be9bd.intro, _0x2aaad8 / c)));
      let _0x53eb3d = _0xff4957['mouseInterac' + 'tive'] && _0x218c4f.inside && !_0x26519d, _0x152f7e = _0x53eb3d ? _0x5a0ae9.xtRtn(_0x218c4f.x / _0x4be7f5.width, 0.5) * 0.9: 0, _0x4903e4 = _0x53eb3d ? (_0x218c4f.y / _0x4be7f5.height - 0.5) * 0.18: 0;
      _0x5be9bd.yawVelocity += _0x5a0ae9.yHCop(_0x5a0ae9.gzSav(40, _0x152f7e - _0x5be9bd.yaw) - 11 * _0x5be9bd.yawVelocity, _0x2aaad8), _0x5be9bd['pitchVelocit' + 'y'] += (40 * (_0x4903e4 - _0x5be9bd.pitch) - 11 * _0x5be9bd['pitchVelocit' + 'y']) * _0x2aaad8, _0x5be9bd.yaw += _0x5be9bd.yawVelocity * _0x2aaad8, _0x5be9bd.pitch += _0x5be9bd['pitchVelocit' + 'y'] * _0x2aaad8, _0x5be9bd.heat += _0x5a0ae9.yHCop(+!!_0x53eb3d - _0x5be9bd.heat, 1 - Math.exp(_0x5a0ae9.UdcbS(-_0x2aaad8, _0x53eb3d ? 4: 2))), _0x5be9bd.heatX += _0x5a0ae9.oZIWO(_0x218c4f.x, _0x5be9bd.heatX) * (1 - Math.exp(-_0x2aaad8 * 8)), _0x5be9bd.heatY += _0x5a0ae9.HmvAn(_0x218c4f.y, _0x5be9bd.heatY) * (1 - Math.exp(-_0x2aaad8 * 8)), _0x357e7e();
      let _0x4b888e = _0x5be9bd.intro < 1 || Math.abs(_0x152f7e - _0x5be9bd.yaw) > 0.0005 || Math.abs(_0x5be9bd.yawVelocity) > 0.0005 || _0x5a0ae9.URxgX(Math.abs(_0x5a0ae9.AGMxT(_0x4903e4, _0x5be9bd.pitch)), 0.0005) || Math.abs(_0x5be9bd['pitchVelocit' + 'y']) > 0.0005 || Math.abs(+!!_0x53eb3d - _0x5be9bd.heat) > 0.002;
      _0x3127de || _0x4b888e ? _0x40d260 = _0x5a0ae9.fKkWC(requestAnimationFrame, _0x325278): _0x578a55 = 0;
    }, _0x19f458 = () => {
      _0x5560c0.EAqJj(!_0x40d260, _0x253084) && !document.hidden && (_0x40d260 = _0x5560c0.WCLvT(requestAnimationFrame, _0x325278));
    }, _0x325abe = () => {
      let _0x33a31a = _0x37dfeb.current, _0x4b8864 = Math.max(1, _0xc89246.clientWidth), _0x2862db = Math.max(1, _0xc89246.clientHeight), _0x139e70 = Math.min(_0x33a31a.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x4be7f5.width = _0x4b8864, _0x4be7f5.height = _0x2862db, _0x5c7dc1.width = Math.max(1, Math.round(_0x4b8864 * _0x139e70)), _0x5c7dc1.height = Math.max(1, Math.round(_0x2862db * _0x139e70));
      let _0x284865 = _0x33a31a.quality;
      _0x4b8864 * _0x2862db * _0x284865 * _0x284865 > l && (_0x284865 = Math.sqrt(l / (_0x4b8864 * _0x2862db))), _0x4be7f5.volumeWidth = Math.max(1, Math.round(_0x4b8864 * _0x284865)), _0x4be7f5.volumeHeight = Math.max(1, Math.round(_0x2862db * _0x284865)), _0x40d260 || _0x5a0ae9.bzDqr(_0x357e7e), _0x5a0ae9.zQyjI(_0x19f458);
    }, _0x252306 = _0x1fbb58 => {
      let _0x32921d = _0xc89246['getBoundingC' + 'lientRect']();
      _0x218c4f.x = _0x1fbb58.clientX - _0x32921d.left, _0x218c4f.y = _0x1fbb58.clientY - _0x32921d.top, _0x218c4f.inside = _0x218c4f.x >= 0 && _0x5560c0.ufqun(_0x218c4f.y, 0) && _0x218c4f.x <= _0x32921d.width && _0x218c4f.y <= _0x32921d.height, _0x19f458();
    }, _0x28c1ad = () => {
      _0x218c4f.inside = !1, _0x19f458();
    }, _0x4421ae = () => {
      _0x578a55 = 0, _0x19f458();
    }, _0x20cfb6 = new ResizeObserver(_0x325abe);
    _0x20cfb6.observe(_0xc89246);
    let _0x882288 = new IntersectionObserver(_0x4840c4 => {
      _0x253084 = _0x4840c4.some(_0x15dab6 => _0x15dab6['isIntersecti' + 'ng']), _0x253084 && (_0x578a55 = 0, _0x19f458());
    });
    _0x882288.observe(_0xc89246), window['addEventList' + 'ener']('pointermove', _0x252306, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x28c1ad), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x4421ae), _0x325abe();
    let _0x23d4eb = _0x37dfeb.current.quality, _0x58247d = _0x37dfeb.current.dpr;
    return _0x9c7802.current = () => {
      let _0x2f2bb8 = _0x37dfeb.current;
      if (_0x2f2bb8.quality !== _0x23d4eb || _0x2f2bb8.dpr !== _0x58247d) {
        _0x23d4eb = _0x2f2bb8.quality, _0x58247d = _0x2f2bb8.dpr, _0x5560c0.kgCVa(_0x325abe);
        return;
      }
      _0x40d260 || _0x357e7e(), _0x19f458();
    }, () => {
      cancelAnimationFrame(_0x40d260), _0x9c7802.current = null, _0x20cfb6.disconnect(), _0x882288.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x252306), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x28c1ad), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x4421ae), _0x4da5e8['deleteTextur' + 'e'](_0x42ed11), _0x4da5e8['deleteFrameb' + 'uffer'](_0x3ef2f9), _0x4da5e8['deleteProgra' + 'm'](_0x7a4f0d.volume.program), _0x4da5e8['deleteProgra' + 'm'](_0x7a4f0d.composite.program), _0x4da5e8.deleteBuffer(_0xc9d627), _0x4da5e8['deleteVertex' + 'Array'](_0x4ccf23), _0x4da5e8.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x9c7802.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x40e751, 'className': 'plasma-conta' + 'iner' + (_0x253f57 ? ' ' + _0x253f57: ''), ..._0x4b2e62, 'children': (0, i.jsx)(_0x4877bb, {
      'canvasRef': _0x4b4aa0, 'className': 'plasma-canva' + 's'
    })
  });
};
export {
  p as Plasma, p as default
};

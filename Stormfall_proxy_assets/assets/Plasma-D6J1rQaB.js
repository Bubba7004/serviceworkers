import {
  i as _0x2310e5, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x13beaf
}
from './shell-DFEDs_Hm.js';
var r = _0x2310e5(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm float uZ' + 'oom;\nuniform' + ' float uTime' + ';\nuniform fl' + 'oat uTwist;\n' + 'uniform floa' + 't uWave;\nuni' + 'form float u' + 'Sharpness;\nu' + 'niform vec2 ' + 'uOrbit;\nunif' + 'orm float uD' + 'ither;\nout v' + 'ec4 outColor' + ';\n\nfloat has' + 'h(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nv' + 'oid main() {' + '\n  vec2 c = ' + '(gl_FragCoor' + 'd.xy * uScal' + 'e - 0.5 * uV' + 'iew) / uZoom' + ';\n  vec3 rd ' + '= normalize(' + 'vec3(c, uVie' + 'w.y));\n  vec' + '3 ro = vec3(' + '0.0, 0.0, -4' + '.0);\n  float' + ' cy = cos(uO' + 'rbit.x);\n  f' + 'loat sy = si' + 'n(uOrbit.x);' + '\n  float cx ' + '= cos(uOrbit' + '.y);\n  float' + ' sx = sin(uO' + 'rbit.y);\n  m' + 'at3 orbit = ' + 'mat3(cy, 0.0' + ', -sy, 0.0, ' + '1.0, 0.0, sy' + ', 0.0, cy) *' + ' mat3(1.0, 0' + '.0, 0.0, 0.0' + ', cx, sx, 0.' + '0, -sx, cx);' + '\n  ro = orbi' + 't * ro;\n  rd' + ' = orbit * r' + 'd;\n  float z' + ' = 0.0;\n  fl' + 'oat density ' + '= 0.0;\n  flo' + 'at band = 0.' + '0;\n  for (in' + 't i = 0; i <' + ' 60; i++) {\n' + '    vec3 p =' + ' ro + rd * z' + ';\n    vec3 s' + ' = p;\n    fl' + 'oat d = p.y ' + '- uTime;\n   ' + ' p.x += uWav' + 'e * (1.0 + p' + '.y) * sin(d ' + '+ p.x * 0.1)' + ' * c' + ('os(0.34 * d ' + '+ p.x * 0.05' + ');\n    vec2 ' + 'q = p.xz *= ' + 'mat2(cos(p.y' + ' * uTwist + ' + 'vec4(0.0, 11' + '.0, 33.0, 0.' + '0) - uTime))' + ';\n    float ' + 'shell = abs(' + 'sqrt(length(' + 'q * q)) - 0.' + '25 * (5.0 + ' + 's.y)) / 3.0;' + '\n    float s' + 'tepLength = ' + 'shell + 0.00' + '08;\n    z +=' + ' stepLength;' + '\n    float p' + 'hase = s.y +' + ' p.z * 0.5 +' + ' s.z - lengt' + 'h(s - p);\n  ' + '  float weig' + 'ht = (1.0 + ' + 'sin(phase + ' + '8.0)) * exp(' + '-shell * uSh' + 'arpness) * s' + 'tepLength;\n ' + '   density +' + '= weight;\n  ' + '  band += we' + 'ight * (0.5 ' + '+ 0.5 * sin(' + 'phase * 0.5 ' + '+ 1.0));\n  }' + '\n  vec2 enco' + 'ded = sqrt(v' + 'ec2(density,' + ' band) / (1.' + '0 + vec2(den' + 'sity, band))' + ');\n  encoded' + ' += (vec2(ha' + 'sh(gl_FragCo' + 'ord.xy), has' + 'h(gl_FragCoo' + 'rd.yx + 17.0' + ')) - 0.5) * ' + 'uDither;\n  o' + 'utColor = ve' + 'c4(encoded, ' + '0.0, 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uVo' + 'lume;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm vec3 uCo' + 'lor;\nuniform' + ' vec3 uHighl' + 'ight;\nunifor' + 'm vec3 uInk;' + '\nuniform flo' + 'at uGain;\nun' + 'iform float ' + 'uShine;\nunif' + 'orm float uP' + 'resence;\nuni' + 'form float u' + 'Grain;\nunifo' + 'rm float uFa' + 'de;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uLightMod' + 'e;\nuniform v' + 'ec3 uHeat;\no' + 'ut vec4 outC' + 'olor;\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nfloat smo' + 'otherstep(fl' + 'oat edge, fl' + 'oat x) {\n  f' + 'loat t = cla' + 'mp(x / max(e' + 'dge, 0.0001)' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'vec2 uv = gl' + '_FragCoord.x' + 'y / uResolut' + 'ion;\n  vec2 ' + 'encoded = cl' + 'amp(texture(' + 'uVolume, uv)' + '.rg, 0.0, 0.' + '9995);\n  enc' + 'oded *= enco' + 'ded;\n  vec2 ' + 'volume = enc' + 'oded / (1.0 ' + '- encoded);\n' + '  vec2 offse' + 't = (gl_Frag' + 'Coord.xy - u' + 'Heat.xy) / u' + 'Resolution.y' + ';\n  float he' + 'at = uHeat.z' + ' * exp(-dot(' + 'offset, offs' + 'et) / 0.05);' + '\n  float den' + 'sity = volum' + 'e.r * uGain ' + '* uPresence ' + '* (1' + ('.0 + heat * ' + '0.35);\n  flo' + 'at band = cl' + 'amp(volume.g' + ' / max(volum' + 'e.r, 0.00001' + '), 0.0, 1.0)' + ';\n  vec3 tin' + 't = mix(uCol' + 'or, uHighlig' + 'ht, band * 0' + '.35);\n  vec3' + ' hdr = tint ' + '* density + ' + 'uHighlight *' + ' density * d' + 'ensity * uSh' + 'ine;\n  float' + ' peak = max(' + 'hdr.r, max(h' + 'dr.g, hdr.b)' + ');\n  float l' + 'evel = 1.0 -' + ' exp(-peak);' + '\n  float hot' + ' = smoothste' + 'p(1.0, 3.0, ' + 'peak);\n  flo' + 'at edge = uF' + 'ade * 0.5;\n ' + ' float mask ' + '= smootherst' + 'ep(edge, uv.' + 'x) * smoothe' + 'rstep(edge, ' + '1.0 - uv.x) ' + '* smootherst' + 'ep(edge, uv.' + 'y) * smoothe' + 'rstep(edge, ' + '1.0 - uv.y);' + '\n  mask *= u' + 'Opacity;\n  f' + 'loat grain =' + ' (hash(gl_Fr' + 'agCoord.xy +' + ' fract(uTime' + ' * 7.31) * 1' + '13.0) - 0.5)' + ' * uGrain;\n ' + ' if (uLightM' + 'ode > 0.5) {' + '\n    vec3 co' + 'lor = mix(uI' + 'nk, vec3(1.0' + '), hot * 0.7' + '5);\n    floa' + 't alpha = cl' + 'amp(pow(leve' + 'l, 0.8) * 0.' + '9 * (1.0 + g' + 'rain), 0.0, ' + '1.0) * mask;' + '\n    outColo' + 'r = vec4(col' + 'or * alpha, ' + 'alpha);\n  } ' + 'else {\n    v' + 'ec3 hue = hd' + 'r / max(peak' + ', 0.0001);\n ' + '   vec3 colo' + 'r = mix(hue ' + '* level, vec' + '3(level), ho' + 't * 0.6);\n  ' + '  color = po' + 'w(color, vec' + '3(1.0 / 2.2)' + ');\n    color' + ' = clamp(col' + 'or + grain *' + ' level, 0.0,' + ' 1.0') + (') * mask;\n  ' + '  outColor =' + ' vec4(color,' + ' max(color.r' + ', max(color.' + 'g, color.b))' + ');\n  }\n}'), c = 1.6, l = 1600000, u = (_0x562182, _0xa9708c, _0x46a071) => Math.min(_0x46a071, Math.max(_0xa9708c, _0x562182)), d = (_0x1df7df, _0x51df52, _0x224989) => {
  let _0x411bd5 = _0x1df7df.createShader(_0x51df52);
  return _0x411bd5 ? (_0x1df7df.shaderSource(_0x411bd5, _0x224989), _0x1df7df['compileShade' + 'r'](_0x411bd5), _0x1df7df['getShaderPar' + 'ameter'](_0x411bd5, _0x1df7df['COMPILE_STAT' + 'US']) ? _0x411bd5: (_0x1df7df.deleteShader(_0x411bd5), null)): null;
}, f = (_0x3bfa7a, _0x209cbd) => {
  const _0x437469 = {
    'CsLuN': function(_0x48d08c, _0x32c681, _0x300b86, _0x535da1) {
      return _0x48d08c(_0x32c681, _0x300b86, _0x535da1);
    }, 'cZmNp': function(_0x48102d, _0x521b83) {
      return _0x48102d < _0x521b83;
    }
  };
  let _0x140828 = _0x437469.CsLuN(d, _0x3bfa7a, _0x3bfa7a['VERTEX_SHADE' + 'R'], a), _0xe7f60b = d(_0x3bfa7a, _0x3bfa7a['FRAGMENT_SHA' + 'DER'], _0x209cbd), _0x30bffd = _0x3bfa7a['createProgra' + 'm']();
  if (!_0x140828 || !_0xe7f60b || !_0x30bffd) return null;
  if (_0x3bfa7a.attachShader(_0x30bffd, _0x140828), _0x3bfa7a.attachShader(_0x30bffd, _0xe7f60b), _0x3bfa7a['bindAttribLo' + 'cation'](_0x30bffd, 0, 'aPosition'), _0x3bfa7a.linkProgram(_0x30bffd), _0x3bfa7a.deleteShader(_0x140828), _0x3bfa7a.deleteShader(_0xe7f60b), !_0x3bfa7a['getProgramPa' + 'rameter'](_0x30bffd, _0x3bfa7a.LINK_STATUS)) return _0x3bfa7a['deleteProgra' + 'm'](_0x30bffd), null;
  let _0x56964a = {}, _0x2896ae = _0x3bfa7a['getProgramPa' + 'rameter'](_0x30bffd, _0x3bfa7a['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x4af0e9 = 0; _0x437469.cZmNp(_0x4af0e9, _0x2896ae); _0x4af0e9++) {
    let _0x54090f = _0x3bfa7a['getActiveUni' + 'form'](_0x30bffd, _0x4af0e9);
    _0x54090f && (_0x56964a[_0x54090f.name] = _0x3bfa7a['getUniformLo' + 'cation'](_0x30bffd, _0x54090f.name));
  }
  return {
    'program': _0x30bffd, 'uniforms': _0x56964a
  };
}, p = ({
  color: _0x13e6b3 = '#a6a3b8', speed: _0x5d6a9c = 1, direction: _0x308a3b = 'forward', scale: _0x1cc5c3 = 1, twist: _0x1ec890 = 1, wave: _0xca339 = 1, softness: _0x3a7b85 = 0.5, shine: _0x26fbd8 = 1, brightness: _0x1beea3 = 1, grain: _0x2e26ff = 0.04, quality: _0x59d8bd = 0.75, mouseInteractive: _0x221ab0 = !0, intro: _0x6b91aa = !0, fade: _0x15314b = 0, opacity: _0x5a1d50 = 1, lightMode: _0x3a5542 = !1, paused: _0x1c6e12 = !1, dpr: _0xc5aab8, className: _0x2b6193 = '', ..._0x24b778
}) => {
  const _0x144294 = {
    'RjplA': function(_0x1dcdaa, _0x4a7579) {
      return _0x1dcdaa * _0x4a7579;
    }, 'JpCzO': function(_0x3260ad, _0xbeaa9c) {
      return _0x3260ad > _0xbeaa9c;
    }, 'HeADQ': function(_0x21b250, _0x336cf5) {
      return _0x21b250 * _0x336cf5;
    }, 'Pcrtc': function(_0x1ce080) {
      return _0x1ce080();
    }, 'zqDpM': function(_0x1ea331, _0xee6b13) {
      return _0x1ea331 / _0xee6b13;
    }, 'crNoU': function(_0x7b3844, _0x280467) {
      return _0x7b3844 * _0x280467;
    }, 'aJVPc': function(_0x23c439, _0x507fb1, _0x4be665) {
      return _0x23c439(_0x507fb1, _0x4be665);
    }, 'gkFzJ': function(_0x5dbd5a, _0x2dcf07, _0x4e39a7) {
      return _0x5dbd5a(_0x2dcf07, _0x4e39a7);
    }, 'pBPOp': function(_0x2d3e81, _0xe838ad) {
      return _0x2d3e81(_0xe838ad);
    }, 'UFzJi': function(_0x551308, _0x27e5a9, _0x2528e2, _0x1ea342) {
      return _0x551308(_0x27e5a9, _0x2528e2, _0x1ea342);
    }, 'HgNLB': function(_0x52412f, _0xc273b1, _0x6d11aa, _0x1a960e) {
      return _0x52412f(_0xc273b1, _0x6d11aa, _0x1a960e);
    }
  };
  let _0x31b96d = (0, r.useRef)(null), _0x4d24cc = (0, r.useRef)(null), _0x52b1bd = (0, r.useRef)(null), _0x2baec5 = {
    'color': _0x144294.pBPOp(String, _0x13e6b3), 'speed': _0x5d6a9c, 'direction': _0x308a3b, 'scale': Math.max(0.1, _0x1cc5c3), 'twist': _0x1ec890, 'wave': Math.max(0, _0xca339), 'softness': u(_0x3a7b85, 0, 1), 'shine': Math.max(0, _0x26fbd8), 'brightness': Math.max(0, _0x1beea3), 'grain': Math.max(0, _0x2e26ff), 'quality': u(_0x59d8bd, 0.25, 1), 'mouseInteractive': _0x221ab0, 'intro': _0x6b91aa, 'fade': _0x144294.UFzJi(u, _0x15314b, 0, 1), 'opacity': _0x144294.HgNLB(u, _0x5a1d50, 0, 1), 'lightMode': _0x3a5542, 'paused': _0x1c6e12, 'dpr': _0xc5aab8
  }, _0x191b42 = (0, r.useRef)(_0x2baec5);
  return _0x191b42.current = _0x2baec5, (0, r.useEffect)(() => {
    const _0x461c2e = {
      'fPRxA': function(_0x207a1b, _0x10ca84) {
        return _0x207a1b !== _0x10ca84;
      }, 'uLfun': function(_0x3cbc28, _0x98639e) {
        return _0x144294.HeADQ(_0x3cbc28, _0x98639e);
      }, 'uVEwf': function(_0x17331b, _0x31d1f3) {
        return _0x17331b * _0x31d1f3;
      }, 'noVUU': function(_0x12671e, _0x7babc0) {
        return _0x12671e + _0x7babc0;
      }, 'bvXBd': function(_0x1a8839, _0x40191a) {
        return _0x1a8839 / _0x40191a;
      }, 'QNSnY': function(_0x201bf9, _0x57f431) {
        return _0x144294.zqDpM(_0x201bf9, _0x57f431);
      }, 'keCBQ': function(_0x3f9494, _0x142b90) {
        return _0x3f9494 * _0x142b90;
      }, 'dKJmP': function(_0x3fe9d7, _0x15bddb) {
        return _0x3fe9d7 * _0x15bddb;
      }, 'Mvmof': function(_0x3eb324, _0x35b50e) {
        return _0x3eb324 - _0x35b50e;
      }, 'MlUfU': function(_0x449d9b, _0x51f357) {
        return _0x144294.crNoU(_0x449d9b, _0x51f357);
      }, 'EtxAQ': function(_0x11b3d8, _0x1c27a0) {
        return _0x11b3d8 * _0x1c27a0;
      }, 'auEMX': function(_0x263df8) {
        return _0x144294.Pcrtc(_0x263df8);
      }, 'qlFix': function(_0x56c66f, _0x1d35bb) {
        return _0x56c66f > _0x1d35bb;
      }, 'KHXtI': function(_0x2e55fd, _0x4c85c0) {
        return _0x2e55fd - _0x4c85c0;
      }
    };
    let _0x3d8aa7 = _0x31b96d.current, _0x4f27e2 = _0x4d24cc.current, _0x269704 = _0x4f27e2?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0x3d8aa7 || !_0x4f27e2 || !_0x269704) return;
    let _0x11004a = !!_0x269704.getExtension('EXT_color_bu' + 'ffer_float'), _0x4c3324 = _0x144294.aJVPc(f, _0x269704, o), _0xb949b2 = _0x144294.gkFzJ(f, _0x269704, s);
    if (!_0x4c3324 || !_0xb949b2) return;
    let _0x39bfc0 = {
      'volume': _0x4c3324, 'composite': _0xb949b2
    }, _0x5a96ba = _0x269704.createBuffer(), _0xe749bd = _0x269704['createVertex' + 'Array']();
    _0x269704['bindVertexAr' + 'ray'](_0xe749bd), _0x269704.bindBuffer(_0x269704.ARRAY_BUFFER, _0x5a96ba), _0x269704.bufferData(_0x269704.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x269704.STATIC_DRAW), _0x269704['enableVertex' + 'AttribArray'](0), _0x269704['vertexAttrib' + 'Pointer'](0, 2, _0x269704.FLOAT, !1, 0, 0);
    let _0x321e48 = _0x269704['createTextur' + 'e'](), _0x1d57d5 = _0x269704['createFrameb' + 'uffer'](), _0x58b882 = {
      'width': 0, 'height': 0
    }, _0x15cc23 = (_0x59f00d, _0x2fc457) => {
      (_0x461c2e.fPRxA(_0x58b882.width, _0x59f00d) || _0x58b882.height !== _0x2fc457) && (_0x58b882.width = _0x59f00d, _0x58b882.height = _0x2fc457, _0x269704.bindTexture(_0x269704.TEXTURE_2D, _0x321e48), _0x11004a ? _0x269704.texImage2D(_0x269704.TEXTURE_2D, 0, _0x269704.RGBA16F, _0x59f00d, _0x2fc457, 0, _0x269704.RGBA, _0x269704.HALF_FLOAT, null): _0x269704.texImage2D(_0x269704.TEXTURE_2D, 0, _0x269704.RGBA, _0x59f00d, _0x2fc457, 0, _0x269704.RGBA, _0x269704['UNSIGNED_BYT' + 'E'], null), _0x269704['texParameter' + 'i'](_0x269704.TEXTURE_2D, _0x269704['TEXTURE_MIN_' + 'FILTER'], _0x269704.LINEAR), _0x269704['texParameter' + 'i'](_0x269704.TEXTURE_2D, _0x269704['TEXTURE_MAG_' + 'FILTER'], _0x269704.LINEAR), _0x269704['texParameter' + 'i'](_0x269704.TEXTURE_2D, _0x269704['TEXTURE_WRAP' + '_S'], _0x269704['CLAMP_TO_EDG' + 'E']), _0x269704['texParameter' + 'i'](_0x269704.TEXTURE_2D, _0x269704['TEXTURE_WRAP' + '_T'], _0x269704['CLAMP_TO_EDG' + 'E']), _0x269704['bindFramebuf' + 'fer'](_0x269704.FRAMEBUFFER, _0x1d57d5), _0x269704['framebufferT' + 'exture2D'](_0x269704.FRAMEBUFFER, _0x269704['COLOR_ATTACH' + 'MENT0'], _0x269704.TEXTURE_2D, _0x321e48, 0));
    }, _0xae7167 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0xa4be0c = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0x38ef06 = new Map(), _0x16251d = _0x26c32f => {
      if (_0x38ef06.has(_0x26c32f)) return _0x38ef06.get(_0x26c32f);
      let _0x63902c = [1, 1, 1];
      if (_0xae7167) {
        _0xae7167.clearRect(0, 0, 1, 1), _0xae7167.fillStyle = '#ffffff', _0xae7167.fillStyle = _0x26c32f, _0xae7167.fillRect(0, 0, 1, 1);
        let[_0x4fe0c6, _0x5e4bb6, _0x3a9aa3] = _0xae7167.getImageData(0, 0, 1, 1).data;
        _0x63902c = [_0x4fe0c6, _0x5e4bb6, _0x3a9aa3].map(_0x3a6806 => (_0x3a6806 / 255)**2.2);
      }
      return _0x38ef06.set(_0x26c32f, _0x63902c), _0x63902c;
    }, _0x45a0e9 = {
      'width': 1, 'height': 1, 'volumeWidth': 1, 'volumeHeight': 1
    }, _0x55cbc9 = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x2da399 = {
      'clock': 0, 'intro': _0x191b42.current.intro && !_0xa4be0c ? 0: 1, 'yaw': 0, 'pitch': 0, 'yawVelocity': 0, 'pitchVelocity': 0, 'heat': 0, 'heatX': 0, 'heatY': 0
    }, _0x466c43 = 0, _0x490327 = 0, _0x1e661d = !0, _0xed8d66 = _0x347334 => {
      let _0x53433a = _0x2da399.clock * 0.4;
      if (_0x347334.direction === 'reverse') return-_0x53433a;
      if (_0x347334.direction !== 'pingpong') return _0x53433a;
      let _0x12ac66 = _0x2da399.clock % 10 / 10, _0x325cf1 = _0x461c2e.uLfun(_0x12ac66 * _0x12ac66, 3 - 2 * _0x12ac66);
      return (Math.floor(_0x2da399.clock / 10) % 2 == 0 ? _0x325cf1: 1 - _0x325cf1) * 10 * 0.4;
    }, _0x513d99 = () => {
      let _0x23b3a3 = _0x191b42.current, _0x931068 = _0x2da399.intro * _0x2da399.intro * (3 - _0x461c2e.uVEwf(2, _0x2da399.intro));
      _0x269704['bindVertexAr' + 'ray'](_0xe749bd), _0x15cc23(_0x45a0e9.volumeWidth, _0x45a0e9.volumeHeight);
      let _0x19e9b7 = _0x39bfc0.volume, _0x350917 = _0x19e9b7.uniforms;
      _0x269704['bindFramebuf' + 'fer'](_0x269704.FRAMEBUFFER, _0x1d57d5), _0x269704.viewport(0, 0, _0x58b882.width, _0x58b882.height), _0x269704.useProgram(_0x19e9b7.program), _0x269704.uniform2f(_0x350917.uView, _0x45a0e9.width, _0x45a0e9.height), _0x269704.uniform2f(_0x350917.uScale, _0x45a0e9.width / _0x58b882.width, _0x45a0e9.height / _0x58b882.height), _0x269704.uniform1f(_0x350917.uZoom, _0x23b3a3.scale), _0x269704.uniform1f(_0x350917.uTime, _0xed8d66(_0x23b3a3) + (1 - _0x931068) * 1.4), _0x269704.uniform1f(_0x350917.uTwist, _0x23b3a3.twist), _0x269704.uniform1f(_0x350917.uWave, 0.4 * _0x23b3a3.wave), _0x269704.uniform1f(_0x350917.uSharpness, 100 - _0x23b3a3.softness * 90), _0x269704.uniform2f(_0x350917.uOrbit, _0x2da399.yaw, _0x2da399.pitch), _0x269704.uniform1f(_0x350917.uDither, _0x11004a ? 0: 1 / 255), _0x269704.drawArrays(_0x269704.TRIANGLES, 0, 3);
      let _0x168173 = _0x39bfc0.composite, _0x24c14c = _0x168173.uniforms, _0x5140be = _0x16251d(_0x23b3a3.color), _0x3390c1 = _0x5140be.map(_0x12d489 => _0x12d489 + (1 - _0x12d489) * 0.85), _0x543218 = _0x461c2e.noVUU(0.2126 * _0x5140be[0], 0.7152 * _0x5140be[1]) + 0.0722 * _0x5140be[2], _0x5ca07b = Math.min(1, _0x461c2e.bvXBd(0.16, Math.max(_0x543218, 0.001))), _0x5aacd4 = _0x5140be.map(_0x26ed5d => Math.min(1, _0x26ed5d * _0x5ca07b)**(1 / 2.2));
      _0x269704['bindFramebuf' + 'fer'](_0x269704.FRAMEBUFFER, null), _0x269704.viewport(0, 0, _0x4f27e2.width, _0x4f27e2.height), _0x269704.useProgram(_0x168173.program), _0x269704.uniform2f(_0x24c14c.uResolution, _0x4f27e2.width, _0x4f27e2.height), _0x269704.uniform3fv(_0x24c14c.uColor, _0x5140be), _0x269704.uniform3fv(_0x24c14c.uHighlight, _0x3390c1), _0x269704.uniform3fv(_0x24c14c.uInk, _0x5aacd4), _0x269704.uniform1f(_0x24c14c.uGain, 4.8 * _0x23b3a3.brightness), _0x269704.uniform1f(_0x24c14c.uShine, 0.025 * _0x23b3a3.shine), _0x269704.uniform1f(_0x24c14c.uPresence, _0x931068), _0x269704.uniform1f(_0x24c14c.uGrain, _0x23b3a3.grain), _0x269704.uniform1f(_0x24c14c.uFade, _0x23b3a3.fade), _0x269704.uniform1f(_0x24c14c.uOpacity, _0x23b3a3.opacity), _0x269704.uniform1f(_0x24c14c.uTime, _0x2da399.clock % 1000), _0x269704.uniform1f(_0x24c14c.uLightMode, +!!_0x23b3a3.lightMode), _0x269704.uniform3f(_0x24c14c.uHeat, _0x461c2e.QNSnY(_0x2da399.heatX * _0x4f27e2.width, _0x45a0e9.width), _0x461c2e.keCBQ(_0x45a0e9.height - _0x2da399.heatY, _0x4f27e2.height) / _0x45a0e9.height, _0x2da399.heat), _0x269704['activeTextur' + 'e'](_0x269704.TEXTURE0), _0x269704.bindTexture(_0x269704.TEXTURE_2D, _0x321e48), _0x269704.uniform1i(_0x24c14c.uVolume, 0), _0x269704.drawArrays(_0x269704.TRIANGLES, 0, 3);
    }, _0x5dbddc = _0x316554 => {
      if (_0x466c43 = 0, !_0x1e661d || document.hidden) return;
      let _0x1434c7 = _0x191b42.current, _0x53d649 = _0x490327 ? Math.min(0.05, (_0x316554 - _0x490327) / 1000): 1 / 60;
      _0x490327 = _0x316554;
      let _0xea5638 = !_0x1434c7.paused && !_0xa4be0c;
      _0xea5638 && (_0x2da399.clock += _0x53d649 * _0x1434c7.speed), !_0x1434c7.intro || _0xa4be0c ? _0x2da399.intro = 1: _0x2da399.intro < 1 && (_0x2da399.intro = Math.min(1, _0x2da399.intro + _0x53d649 / c));
      let _0x1e52e4 = _0x1434c7['mouseInterac' + 'tive'] && _0x55cbc9.inside && !_0xa4be0c, _0xd3d3b0 = _0x1e52e4 ? (_0x461c2e.bvXBd(_0x55cbc9.x, _0x45a0e9.width) - 0.5) * 0.9: 0, _0x5a6842 = _0x1e52e4 ? _0x461c2e.dKJmP(_0x55cbc9.y / _0x45a0e9.height - 0.5, 0.18): 0;
      _0x2da399.yawVelocity += _0x461c2e.Mvmof(40 * (_0xd3d3b0 - _0x2da399.yaw), 11 * _0x2da399.yawVelocity) * _0x53d649, _0x2da399['pitchVelocit' + 'y'] += (_0x461c2e.MlUfU(40, _0x461c2e.Mvmof(_0x5a6842, _0x2da399.pitch)) - 11 * _0x2da399['pitchVelocit' + 'y']) * _0x53d649, _0x2da399.yaw += _0x2da399.yawVelocity * _0x53d649, _0x2da399.pitch += _0x461c2e.EtxAQ(_0x2da399['pitchVelocit' + 'y'], _0x53d649), _0x2da399.heat += _0x461c2e.dKJmP(+!!_0x1e52e4 - _0x2da399.heat, _0x461c2e.Mvmof(1, Math.exp(-_0x53d649 * (_0x1e52e4 ? 4: 2)))), _0x2da399.heatX += (_0x55cbc9.x - _0x2da399.heatX) * (1 - Math.exp(-_0x53d649 * 8)), _0x2da399.heatY += (_0x55cbc9.y - _0x2da399.heatY) * (1 - Math.exp(-_0x53d649 * 8)), _0x461c2e.auEMX(_0x513d99);
      let _0x369e06 = _0x2da399.intro < 1 || _0x461c2e.qlFix(Math.abs(_0xd3d3b0 - _0x2da399.yaw), 0.0005) || Math.abs(_0x2da399.yawVelocity) > 0.0005 || _0x461c2e.qlFix(Math.abs(_0x5a6842 - _0x2da399.pitch), 0.0005) || Math.abs(_0x2da399['pitchVelocit' + 'y']) > 0.0005 || Math.abs(+!!_0x1e52e4 - _0x2da399.heat) > 0.002;
      _0xea5638 || _0x369e06 ? _0x466c43 = requestAnimationFrame(_0x5dbddc): _0x490327 = 0;
    }, _0x663432 = () => {
      !_0x466c43 && _0x1e661d && !document.hidden && (_0x466c43 = requestAnimationFrame(_0x5dbddc));
    }, _0x4b6c35 = () => {
      let _0x26d64d = _0x191b42.current, _0x50f7bb = Math.max(1, _0x3d8aa7.clientWidth), _0x3ab7c4 = Math.max(1, _0x3d8aa7.clientHeight), _0x213017 = Math.min(_0x26d64d.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x45a0e9.width = _0x50f7bb, _0x45a0e9.height = _0x3ab7c4, _0x4f27e2.width = Math.max(1, Math.round(_0x144294.RjplA(_0x50f7bb, _0x213017))), _0x4f27e2.height = Math.max(1, Math.round(_0x3ab7c4 * _0x213017));
      let _0x5ed343 = _0x26d64d.quality;
      _0x144294.JpCzO(_0x144294.HeADQ(_0x50f7bb * _0x3ab7c4 * _0x5ed343, _0x5ed343), l) && (_0x5ed343 = Math.sqrt(l / _0x144294.HeADQ(_0x50f7bb, _0x3ab7c4))), _0x45a0e9.volumeWidth = Math.max(1, Math.round(_0x50f7bb * _0x5ed343)), _0x45a0e9.volumeHeight = Math.max(1, Math.round(_0x3ab7c4 * _0x5ed343)), _0x466c43 || _0x144294.Pcrtc(_0x513d99), _0x663432();
    }, _0x515254 = _0xe87aee => {
      let _0x24d759 = _0x3d8aa7['getBoundingC' + 'lientRect']();
      _0x55cbc9.x = _0x461c2e.KHXtI(_0xe87aee.clientX, _0x24d759.left), _0x55cbc9.y = _0x461c2e.Mvmof(_0xe87aee.clientY, _0x24d759.top), _0x55cbc9.inside = _0x55cbc9.x >= 0 && _0x55cbc9.y >= 0 && _0x55cbc9.x <= _0x24d759.width && _0x55cbc9.y <= _0x24d759.height, _0x663432();
    }, _0x3374cf = () => {
      _0x55cbc9.inside = !1, _0x663432();
    }, _0x509383 = () => {
      _0x490327 = 0, _0x663432();
    }, _0x1c98c7 = new ResizeObserver(_0x4b6c35);
    _0x1c98c7.observe(_0x3d8aa7);
    let _0x177bb3 = new IntersectionObserver(_0x106fa7 => {
      _0x1e661d = _0x106fa7.some(_0x5b9216 => _0x5b9216['isIntersecti' + 'ng']), _0x1e661d && (_0x490327 = 0, _0x663432());
    });
    _0x177bb3.observe(_0x3d8aa7), window['addEventList' + 'ener']('pointermove', _0x515254, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x3374cf), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x509383), _0x4b6c35();
    let _0x481dfd = _0x191b42.current.quality, _0x3b781a = _0x191b42.current.dpr;
    return _0x52b1bd.current = () => {
      let _0x1594ef = _0x191b42.current;
      if (_0x1594ef.quality !== _0x481dfd || _0x1594ef.dpr !== _0x3b781a) {
        _0x481dfd = _0x1594ef.quality, _0x3b781a = _0x1594ef.dpr, _0x4b6c35();
        return;
      }
      _0x466c43 || _0x513d99(), _0x663432();
    }, () => {
      cancelAnimationFrame(_0x466c43), _0x52b1bd.current = null, _0x1c98c7.disconnect(), _0x177bb3.disconnect(), window['removeEventL' + 'istener']('pointermove', _0x515254), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x3374cf), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x509383), _0x269704['deleteTextur' + 'e'](_0x321e48), _0x269704['deleteFrameb' + 'uffer'](_0x1d57d5), _0x269704['deleteProgra' + 'm'](_0x39bfc0.volume.program), _0x269704['deleteProgra' + 'm'](_0x39bfc0.composite.program), _0x269704.deleteBuffer(_0x5a96ba), _0x269704['deleteVertex' + 'Array'](_0xe749bd), _0x269704.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x52b1bd.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x31b96d, 'className': 'plasma-conta' + 'iner' + (_0x2b6193 ? ' ' + _0x2b6193: ''), ..._0x24b778, 'children': (0, i.jsx)(_0x13beaf, {
      'canvasRef': _0x4d24cc, 'className': 'plasma-canva' + 's'
    })
  });
};
export {
  p as Plasma, p as default
};

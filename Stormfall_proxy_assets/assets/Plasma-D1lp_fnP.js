import {
  i as _0x3acc2a, t
}
from './jsx-runtime-BVee80cW.js';
import {
  t as _0x1c03a5
}
from './shell-1OUqMGnN.js';
var r = _0x3acc2a(), i = t(), a = '#version 300' + ' es\nin vec2 ' + 'aPosition;\nv' + 'oid main() {' + '\n  gl_Positi' + 'on = vec4(aP' + 'osition, 0.0' + ', 1.0);\n}', o = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform v' + 'ec2 uView;\nu' + 'niform vec2 ' + 'uScale;\nunif' + 'orm float uZ' + 'oom;\nuniform' + ' float uTime' + ';\nuniform fl' + 'oat uTwist;\n' + 'uniform floa' + 't uWave;\nuni' + 'form float u' + 'Sharpness;\nu' + 'niform vec2 ' + 'uOrbit;\nunif' + 'orm float uD' + 'ither;\nout v' + 'ec4 outColor' + ';\n\nfloat has' + 'h(vec2 p) {\n' + '  p = fract(' + 'p * vec2(123' + '.34, 456.21)' + ');\n  p += do' + 't(p, p + 45.' + '32);\n  retur' + 'n fract(p.x ' + '* p.y);\n}\n\nv' + 'oid main() {' + '\n  vec2 c = ' + '(gl_FragCoor' + 'd.xy * uScal' + 'e - 0.5 * uV' + 'iew) / uZoom' + ';\n  vec3 rd ' + '= normalize(' + 'vec3(c, uVie' + 'w.y));\n  vec' + '3 ro = vec3(' + '0.0, 0.0, -4' + '.0);\n  float' + ' cy = cos(uO' + 'rbit.x);\n  f' + 'loat sy = si' + 'n(uOrbit.x);' + '\n  float cx ' + '= cos(uOrbit' + '.y);\n  float' + ' sx = sin(uO' + 'rbit.y);\n  m' + 'at3 orbit = ' + 'mat3(cy, 0.0' + ', -sy, 0.0, ' + '1.0, 0.0, sy' + ', 0.0, cy) *' + ' mat3(1.0, 0' + '.0, 0.0, 0.0' + ', cx, sx, 0.' + '0, -sx, cx);' + '\n  ro = orbi' + 't * ro;\n  rd' + ' = orbit * r' + 'd;\n  float z' + ' = 0.0;\n  fl' + 'oat density ' + '= 0.0;\n  flo' + 'at band = 0.' + '0;\n  for (in' + 't i = 0; i <' + ' 60; i++) {\n' + '    vec3 p =' + ' ro + rd * z' + ';\n    vec3 s' + ' = p;\n    fl' + 'oat d = p.y ' + '- uTime;\n   ' + ' p.x += uWav' + 'e * (1.0 + p' + '.y) * sin(d ' + '+ p.x * 0.1)' + ' * c' + ('os(0.34 * d ' + '+ p.x * 0.05' + ');\n    vec2 ' + 'q = p.xz *= ' + 'mat2(cos(p.y' + ' * uTwist + ' + 'vec4(0.0, 11' + '.0, 33.0, 0.' + '0) - uTime))' + ';\n    float ' + 'shell = abs(' + 'sqrt(length(' + 'q * q)) - 0.' + '25 * (5.0 + ' + 's.y)) / 3.0;' + '\n    float s' + 'tepLength = ' + 'shell + 0.00' + '08;\n    z +=' + ' stepLength;' + '\n    float p' + 'hase = s.y +' + ' p.z * 0.5 +' + ' s.z - lengt' + 'h(s - p);\n  ' + '  float weig' + 'ht = (1.0 + ' + 'sin(phase + ' + '8.0)) * exp(' + '-shell * uSh' + 'arpness) * s' + 'tepLength;\n ' + '   density +' + '= weight;\n  ' + '  band += we' + 'ight * (0.5 ' + '+ 0.5 * sin(' + 'phase * 0.5 ' + '+ 1.0));\n  }' + '\n  vec2 enco' + 'ded = sqrt(v' + 'ec2(density,' + ' band) / (1.' + '0 + vec2(den' + 'sity, band))' + ');\n  encoded' + ' += (vec2(ha' + 'sh(gl_FragCo' + 'ord.xy), has' + 'h(gl_FragCoo' + 'rd.yx + 17.0' + ')) - 0.5) * ' + 'uDither;\n  o' + 'utColor = ve' + 'c4(encoded, ' + '0.0, 1.0);\n}'), s = '#version 300' + ' es\nprecisio' + 'n highp floa' + 't;\nuniform s' + 'ampler2D uVo' + 'lume;\nunifor' + 'm vec2 uReso' + 'lution;\nunif' + 'orm vec3 uCo' + 'lor;\nuniform' + ' vec3 uHighl' + 'ight;\nunifor' + 'm vec3 uInk;' + '\nuniform flo' + 'at uGain;\nun' + 'iform float ' + 'uShine;\nunif' + 'orm float uP' + 'resence;\nuni' + 'form float u' + 'Grain;\nunifo' + 'rm float uFa' + 'de;\nuniform ' + 'float uOpaci' + 'ty;\nuniform ' + 'float uTime;' + '\nuniform flo' + 'at uLightMod' + 'e;\nuniform v' + 'ec3 uHeat;\no' + 'ut vec4 outC' + 'olor;\n\nfloat' + ' hash(vec2 p' + ') {\n  p = fr' + 'act(p * vec2' + '(123.34, 456' + '.21));\n  p +' + '= dot(p, p +' + ' 45.32);\n  r' + 'eturn fract(' + 'p.x * p.y);\n' + '}\n\nfloat smo' + 'otherstep(fl' + 'oat edge, fl' + 'oat x) {\n  f' + 'loat t = cla' + 'mp(x / max(e' + 'dge, 0.0001)' + ', 0.0, 1.0);' + '\n  return t ' + '* t * t * (t' + ' * (t * 6.0 ' + '- 15.0) + 10' + '.0);\n}\n\nvoid' + ' main() {\n  ' + 'vec2 uv = gl' + '_FragCoord.x' + 'y / uResolut' + 'ion;\n  vec2 ' + 'encoded = cl' + 'amp(texture(' + 'uVolume, uv)' + '.rg, 0.0, 0.' + '9995);\n  enc' + 'oded *= enco' + 'ded;\n  vec2 ' + 'volume = enc' + 'oded / (1.0 ' + '- encoded);\n' + '  vec2 offse' + 't = (gl_Frag' + 'Coord.xy - u' + 'Heat.xy) / u' + 'Resolution.y' + ';\n  float he' + 'at = uHeat.z' + ' * exp(-dot(' + 'offset, offs' + 'et) / 0.05);' + '\n  float den' + 'sity = volum' + 'e.r * uGain ' + '* uPresence ' + '* (1' + ('.0 + heat * ' + '0.35);\n  flo' + 'at band = cl' + 'amp(volume.g' + ' / max(volum' + 'e.r, 0.00001' + '), 0.0, 1.0)' + ';\n  vec3 tin' + 't = mix(uCol' + 'or, uHighlig' + 'ht, band * 0' + '.35);\n  vec3' + ' hdr = tint ' + '* density + ' + 'uHighlight *' + ' density * d' + 'ensity * uSh' + 'ine;\n  float' + ' peak = max(' + 'hdr.r, max(h' + 'dr.g, hdr.b)' + ');\n  float l' + 'evel = 1.0 -' + ' exp(-peak);' + '\n  float hot' + ' = smoothste' + 'p(1.0, 3.0, ' + 'peak);\n  flo' + 'at edge = uF' + 'ade * 0.5;\n ' + ' float mask ' + '= smootherst' + 'ep(edge, uv.' + 'x) * smoothe' + 'rstep(edge, ' + '1.0 - uv.x) ' + '* smootherst' + 'ep(edge, uv.' + 'y) * smoothe' + 'rstep(edge, ' + '1.0 - uv.y);' + '\n  mask *= u' + 'Opacity;\n  f' + 'loat grain =' + ' (hash(gl_Fr' + 'agCoord.xy +' + ' fract(uTime' + ' * 7.31) * 1' + '13.0) - 0.5)' + ' * uGrain;\n ' + ' if (uLightM' + 'ode > 0.5) {' + '\n    vec3 co' + 'lor = mix(uI' + 'nk, vec3(1.0' + '), hot * 0.7' + '5);\n    floa' + 't alpha = cl' + 'amp(pow(leve' + 'l, 0.8) * 0.' + '9 * (1.0 + g' + 'rain), 0.0, ' + '1.0) * mask;' + '\n    outColo' + 'r = vec4(col' + 'or * alpha, ' + 'alpha);\n  } ' + 'else {\n    v' + 'ec3 hue = hd' + 'r / max(peak' + ', 0.0001);\n ' + '   vec3 colo' + 'r = mix(hue ' + '* level, vec' + '3(level), ho' + 't * 0.6);\n  ' + '  color = po' + 'w(color, vec' + '3(1.0 / 2.2)' + ');\n    color' + ' = clamp(col' + 'or + grain *' + ' level, 0.0,' + ' 1.0') + (') * mask;\n  ' + '  outColor =' + ' vec4(color,' + ' max(color.r' + ', max(color.' + 'g, color.b))' + ');\n  }\n}'), c = 1.6, l = 1600000, u = (_0x191b79, _0x4cfe3d, _0x3ea8c2) => Math.min(_0x3ea8c2, Math.max(_0x4cfe3d, _0x191b79)), d = (_0x4e8a09, _0x541815, _0x187b83) => {
  let _0x5f3eab = _0x4e8a09.createShader(_0x541815);
  return _0x5f3eab ? (_0x4e8a09.shaderSource(_0x5f3eab, _0x187b83), _0x4e8a09['compileShade' + 'r'](_0x5f3eab), _0x4e8a09['getShaderPar' + 'ameter'](_0x5f3eab, _0x4e8a09['COMPILE_STAT' + 'US']) ? _0x5f3eab: (_0x4e8a09.deleteShader(_0x5f3eab), null)): null;
}, f = (_0x578a4e, _0x2b2cf2) => {
  let _0x395558 = d(_0x578a4e, _0x578a4e['VERTEX_SHADE' + 'R'], a), _0x5c4422 = d(_0x578a4e, _0x578a4e['FRAGMENT_SHA' + 'DER'], _0x2b2cf2), _0x49c92c = _0x578a4e['createProgra' + 'm']();
  if (!_0x395558 || !_0x5c4422 || !_0x49c92c) return null;
  if (_0x578a4e.attachShader(_0x49c92c, _0x395558), _0x578a4e.attachShader(_0x49c92c, _0x5c4422), _0x578a4e['bindAttribLo' + 'cation'](_0x49c92c, 0, 'aPosition'), _0x578a4e.linkProgram(_0x49c92c), _0x578a4e.deleteShader(_0x395558), _0x578a4e.deleteShader(_0x5c4422), !_0x578a4e['getProgramPa' + 'rameter'](_0x49c92c, _0x578a4e.LINK_STATUS)) return _0x578a4e['deleteProgra' + 'm'](_0x49c92c), null;
  let _0x426ea3 = {}, _0x5ab252 = _0x578a4e['getProgramPa' + 'rameter'](_0x49c92c, _0x578a4e['ACTIVE_UNIFO' + 'RMS']);
  for (let _0x53d5fa = 0; _0x53d5fa < _0x5ab252; _0x53d5fa++) {
    let _0x37adb9 = _0x578a4e['getActiveUni' + 'form'](_0x49c92c, _0x53d5fa);
    _0x37adb9 && (_0x426ea3[_0x37adb9.name] = _0x578a4e['getUniformLo' + 'cation'](_0x49c92c, _0x37adb9.name));
  }
  return {
    'program': _0x49c92c, 'uniforms': _0x426ea3
  };
}, p = ({
  color: _0xc9ca11 = '#a6a3b8', speed: _0x574e53 = 1, direction: _0x484e87 = 'forward', scale: _0xdaf6ac = 1, twist: _0x251c6b = 1, wave: _0x46c8ad = 1, softness: _0x5b9e8f = 0.5, shine: _0x7ec96b = 1, brightness: _0x48723d = 1, grain: _0x47a47c = 0.04, quality: _0x500ab7 = 0.75, mouseInteractive: _0x59416a = !0, intro: _0x51a866 = !0, fade: _0x2e670a = 0, opacity: _0x462caa = 1, lightMode: _0x5a8d39 = !1, paused: _0x172f1c = !1, dpr: _0x2da3e8, className: _0x53005a = '', ..._0x38dd2d
}) => {
  const _0x288c7e = {
    'pKCGX': function(_0x194edd, _0x5086b7) {
      return _0x194edd * _0x5086b7;
    }, 'RuIse': function(_0x45b7c2, _0x3e0236) {
      return _0x45b7c2 === _0x3e0236;
    }, 'Ybyib': function(_0x1ca969, _0x260b4d) {
      return _0x1ca969 / _0x260b4d;
    }, 'fUeZg': function(_0x4ad1c4, _0x4da2c6) {
      return _0x4ad1c4 + _0x4da2c6;
    }, 'YRpwv': function(_0x1a07e5, _0x2c7594) {
      return _0x1a07e5 - _0x2c7594;
    }, 'zfhBz': function(_0x138c56) {
      return _0x138c56();
    }, 'oGnLF': function(_0x5c142a, _0x19fff2) {
      return _0x5c142a !== _0x19fff2;
    }, 'SpyeT': function(_0x48f8ca, _0x402002) {
      return _0x48f8ca !== _0x402002;
    }, 'jInaF': function(_0x127a6e, _0x4e5f6d) {
      return _0x127a6e > _0x4e5f6d;
    }
  };
  let _0x2e2624 = (0, r.useRef)(null), _0x2edb48 = (0, r.useRef)(null), _0x3f5df1 = (0, r.useRef)(null), _0x1ef323 = {
    'color': String(_0xc9ca11), 'speed': _0x574e53, 'direction': _0x484e87, 'scale': Math.max(0.1, _0xdaf6ac), 'twist': _0x251c6b, 'wave': Math.max(0, _0x46c8ad), 'softness': u(_0x5b9e8f, 0, 1), 'shine': Math.max(0, _0x7ec96b), 'brightness': Math.max(0, _0x48723d), 'grain': Math.max(0, _0x47a47c), 'quality': u(_0x500ab7, 0.25, 1), 'mouseInteractive': _0x59416a, 'intro': _0x51a866, 'fade': u(_0x2e670a, 0, 1), 'opacity': u(_0x462caa, 0, 1), 'lightMode': _0x5a8d39, 'paused': _0x172f1c, 'dpr': _0x2da3e8
  }, _0xbc2af1 = (0, r.useRef)(_0x1ef323);
  return _0xbc2af1.current = _0x1ef323, (0, r.useEffect)(() => {
    const _0x366920 = {
      'cQRVp': function(_0x3295bc, _0x31edbd) {
        return _0x288c7e.SpyeT(_0x3295bc, _0x31edbd);
      }, 'Nogej': function(_0x4bdea2, _0x1feba3) {
        return _0x288c7e.YRpwv(_0x4bdea2, _0x1feba3);
      }, 'ZBezh': function(_0x1b1e3b, _0x382af7) {
        return _0x1b1e3b / _0x382af7;
      }, 'ldhGd': function(_0x848806, _0x2eba3d) {
        return _0x848806 * _0x2eba3d;
      }, 'oHRLa': function(_0x42f581, _0x261b7b) {
        return _0x42f581 - _0x261b7b;
      }, 'Uvdjm': function(_0x53cdbe, _0x945cb6) {
        return _0x288c7e.jInaF(_0x53cdbe, _0x945cb6);
      }, 'NNuYg': function(_0x5ba9e6, _0x68250f) {
        return _0x5ba9e6 / _0x68250f;
      }
    };
    let _0xcc6bc8 = _0x2e2624.current, _0x3f3305 = _0x2edb48.current, _0x41a6ef = _0x3f3305?.['getContext']('webgl2', {
      'alpha': !0, 'premultipliedAlpha': !0, 'antialias': !1, 'depth': !1, 'stencil': !1, 'powerPreference': 'high-perform' + 'ance'
    });
    if (!_0xcc6bc8 || !_0x3f3305 || !_0x41a6ef) return;
    let _0x4d3f94 = !!_0x41a6ef.getExtension('EXT_color_bu' + 'ffer_float'), _0x4aa97c = f(_0x41a6ef, o), _0x93edb2 = f(_0x41a6ef, s);
    if (!_0x4aa97c || !_0x93edb2) return;
    let _0x4abed1 = {
      'volume': _0x4aa97c, 'composite': _0x93edb2
    }, _0x43137f = _0x41a6ef.createBuffer(), _0x130452 = _0x41a6ef['createVertex' + 'Array']();
    _0x41a6ef['bindVertexAr' + 'ray'](_0x130452), _0x41a6ef.bindBuffer(_0x41a6ef.ARRAY_BUFFER, _0x43137f), _0x41a6ef.bufferData(_0x41a6ef.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), _0x41a6ef.STATIC_DRAW), _0x41a6ef['enableVertex' + 'AttribArray'](0), _0x41a6ef['vertexAttrib' + 'Pointer'](0, 2, _0x41a6ef.FLOAT, !1, 0, 0);
    let _0x561961 = _0x41a6ef['createTextur' + 'e'](), _0xb8f17e = _0x41a6ef['createFrameb' + 'uffer'](), _0x225012 = {
      'width': 0, 'height': 0
    }, _0x554f35 = (_0x140677, _0x2b141f) => {
      (_0x225012.width !== _0x140677 || _0x366920.cQRVp(_0x225012.height, _0x2b141f)) && (_0x225012.width = _0x140677, _0x225012.height = _0x2b141f, _0x41a6ef.bindTexture(_0x41a6ef.TEXTURE_2D, _0x561961), _0x4d3f94 ? _0x41a6ef.texImage2D(_0x41a6ef.TEXTURE_2D, 0, _0x41a6ef.RGBA16F, _0x140677, _0x2b141f, 0, _0x41a6ef.RGBA, _0x41a6ef.HALF_FLOAT, null): _0x41a6ef.texImage2D(_0x41a6ef.TEXTURE_2D, 0, _0x41a6ef.RGBA, _0x140677, _0x2b141f, 0, _0x41a6ef.RGBA, _0x41a6ef['UNSIGNED_BYT' + 'E'], null), _0x41a6ef['texParameter' + 'i'](_0x41a6ef.TEXTURE_2D, _0x41a6ef['TEXTURE_MIN_' + 'FILTER'], _0x41a6ef.LINEAR), _0x41a6ef['texParameter' + 'i'](_0x41a6ef.TEXTURE_2D, _0x41a6ef['TEXTURE_MAG_' + 'FILTER'], _0x41a6ef.LINEAR), _0x41a6ef['texParameter' + 'i'](_0x41a6ef.TEXTURE_2D, _0x41a6ef['TEXTURE_WRAP' + '_S'], _0x41a6ef['CLAMP_TO_EDG' + 'E']), _0x41a6ef['texParameter' + 'i'](_0x41a6ef.TEXTURE_2D, _0x41a6ef['TEXTURE_WRAP' + '_T'], _0x41a6ef['CLAMP_TO_EDG' + 'E']), _0x41a6ef['bindFramebuf' + 'fer'](_0x41a6ef.FRAMEBUFFER, _0xb8f17e), _0x41a6ef['framebufferT' + 'exture2D'](_0x41a6ef.FRAMEBUFFER, _0x41a6ef['COLOR_ATTACH' + 'MENT0'], _0x41a6ef.TEXTURE_2D, _0x561961, 0));
    }, _0x48f189 = document['createElemen' + 't']('canvas').getContext('2d', {
      'willReadFrequently': !0
    }), _0x413ea2 = window.matchMedia?.('(prefers-red' + 'uced-motion:' + ' reduce)').matches ?? !1, _0xe3f98d = new Map(), _0x1c6baf = _0x209bf1 => {
      if (_0xe3f98d.has(_0x209bf1)) return _0xe3f98d.get(_0x209bf1);
      let _0x4e3c8f = [1, 1, 1];
      if (_0x48f189) {
        _0x48f189.clearRect(0, 0, 1, 1), _0x48f189.fillStyle = '#ffffff', _0x48f189.fillStyle = _0x209bf1, _0x48f189.fillRect(0, 0, 1, 1);
        let[_0x37c6d0, _0xc17ad7, _0x1c348a] = _0x48f189.getImageData(0, 0, 1, 1).data;
        _0x4e3c8f = [_0x37c6d0, _0xc17ad7, _0x1c348a].map(_0x4adfe2 => (_0x4adfe2 / 255)**2.2);
      }
      return _0xe3f98d.set(_0x209bf1, _0x4e3c8f), _0x4e3c8f;
    }, _0x38b98c = {
      'width': 1, 'height': 1, 'volumeWidth': 1, 'volumeHeight': 1
    }, _0x1c4f2e = {
      'x': 0, 'y': 0, 'inside': !1
    }, _0x40d474 = {
      'clock': 0, 'intro': _0xbc2af1.current.intro && !_0x413ea2 ? 0: 1, 'yaw': 0, 'pitch': 0, 'yawVelocity': 0, 'pitchVelocity': 0, 'heat': 0, 'heatX': 0, 'heatY': 0
    }, _0x2c369a = 0, _0x21e9a3 = 0, _0x299966 = !0, _0x305bf5 = _0x33dcb1 => {
      let _0x3dae13 = _0x288c7e.pKCGX(_0x40d474.clock, 0.4);
      if (_0x288c7e.RuIse(_0x33dcb1.direction, 'reverse')) return-_0x3dae13;
      if (_0x33dcb1.direction !== 'pingpong') return _0x3dae13;
      let _0x477fcb = _0x40d474.clock % 10 / 10, _0x585090 = _0x477fcb * _0x477fcb * (3 - 2 * _0x477fcb);
      return (Math.floor(_0x40d474.clock / 10) % 2 == 0 ? _0x585090: 1 - _0x585090) * 10 * 0.4;
    }, _0x23d833 = () => {
      let _0x4b21e1 = _0xbc2af1.current, _0x127bb6 = _0x288c7e.pKCGX(_0x288c7e.pKCGX(_0x40d474.intro, _0x40d474.intro), 3 - 2 * _0x40d474.intro);
      _0x41a6ef['bindVertexAr' + 'ray'](_0x130452), _0x554f35(_0x38b98c.volumeWidth, _0x38b98c.volumeHeight);
      let _0x499e2e = _0x4abed1.volume, _0x1ef2a4 = _0x499e2e.uniforms;
      _0x41a6ef['bindFramebuf' + 'fer'](_0x41a6ef.FRAMEBUFFER, _0xb8f17e), _0x41a6ef.viewport(0, 0, _0x225012.width, _0x225012.height), _0x41a6ef.useProgram(_0x499e2e.program), _0x41a6ef.uniform2f(_0x1ef2a4.uView, _0x38b98c.width, _0x38b98c.height), _0x41a6ef.uniform2f(_0x1ef2a4.uScale, _0x288c7e.Ybyib(_0x38b98c.width, _0x225012.width), _0x38b98c.height / _0x225012.height), _0x41a6ef.uniform1f(_0x1ef2a4.uZoom, _0x4b21e1.scale), _0x41a6ef.uniform1f(_0x1ef2a4.uTime, _0x288c7e.fUeZg(_0x305bf5(_0x4b21e1), (1 - _0x127bb6) * 1.4)), _0x41a6ef.uniform1f(_0x1ef2a4.uTwist, _0x4b21e1.twist), _0x41a6ef.uniform1f(_0x1ef2a4.uWave, 0.4 * _0x4b21e1.wave), _0x41a6ef.uniform1f(_0x1ef2a4.uSharpness, _0x288c7e.YRpwv(100, _0x4b21e1.softness * 90)), _0x41a6ef.uniform2f(_0x1ef2a4.uOrbit, _0x40d474.yaw, _0x40d474.pitch), _0x41a6ef.uniform1f(_0x1ef2a4.uDither, _0x4d3f94 ? 0: 1 / 255), _0x41a6ef.drawArrays(_0x41a6ef.TRIANGLES, 0, 3);
      let _0x3c5b35 = _0x4abed1.composite, _0x4bfa16 = _0x3c5b35.uniforms, _0x1c0799 = _0x1c6baf(_0x4b21e1.color), _0xafc2c9 = _0x1c0799.map(_0x537d0c => _0x537d0c + (1 - _0x537d0c) * 0.85), _0x3b06df = _0x288c7e.fUeZg(0.2126 * _0x1c0799[0] + _0x288c7e.pKCGX(0.7152, _0x1c0799[1]), 0.0722 * _0x1c0799[2]), _0x525d48 = Math.min(1, 0.16 / Math.max(_0x3b06df, 0.001)), _0x2de276 = _0x1c0799.map(_0x3610d1 => Math.min(1, _0x3610d1 * _0x525d48)**(1 / 2.2));
      _0x41a6ef['bindFramebuf' + 'fer'](_0x41a6ef.FRAMEBUFFER, null), _0x41a6ef.viewport(0, 0, _0x3f3305.width, _0x3f3305.height), _0x41a6ef.useProgram(_0x3c5b35.program), _0x41a6ef.uniform2f(_0x4bfa16.uResolution, _0x3f3305.width, _0x3f3305.height), _0x41a6ef.uniform3fv(_0x4bfa16.uColor, _0x1c0799), _0x41a6ef.uniform3fv(_0x4bfa16.uHighlight, _0xafc2c9), _0x41a6ef.uniform3fv(_0x4bfa16.uInk, _0x2de276), _0x41a6ef.uniform1f(_0x4bfa16.uGain, 4.8 * _0x4b21e1.brightness), _0x41a6ef.uniform1f(_0x4bfa16.uShine, 0.025 * _0x4b21e1.shine), _0x41a6ef.uniform1f(_0x4bfa16.uPresence, _0x127bb6), _0x41a6ef.uniform1f(_0x4bfa16.uGrain, _0x4b21e1.grain), _0x41a6ef.uniform1f(_0x4bfa16.uFade, _0x4b21e1.fade), _0x41a6ef.uniform1f(_0x4bfa16.uOpacity, _0x4b21e1.opacity), _0x41a6ef.uniform1f(_0x4bfa16.uTime, _0x40d474.clock % 1000), _0x41a6ef.uniform1f(_0x4bfa16.uLightMode, +!!_0x4b21e1.lightMode), _0x41a6ef.uniform3f(_0x4bfa16.uHeat, _0x40d474.heatX * _0x3f3305.width / _0x38b98c.width, (_0x38b98c.height - _0x40d474.heatY) * _0x3f3305.height / _0x38b98c.height, _0x40d474.heat), _0x41a6ef['activeTextur' + 'e'](_0x41a6ef.TEXTURE0), _0x41a6ef.bindTexture(_0x41a6ef.TEXTURE_2D, _0x561961), _0x41a6ef.uniform1i(_0x4bfa16.uVolume, 0), _0x41a6ef.drawArrays(_0x41a6ef.TRIANGLES, 0, 3);
    }, _0x456ad3 = _0x260df8 => {
      if (_0x2c369a = 0, !_0x299966 || document.hidden) return;
      let _0x108ed2 = _0xbc2af1.current, _0xbe3193 = _0x21e9a3 ? Math.min(0.05, _0x366920.Nogej(_0x260df8, _0x21e9a3) / 1000): _0x366920.ZBezh(1, 60);
      _0x21e9a3 = _0x260df8;
      let _0x3ff92b = !_0x108ed2.paused && !_0x413ea2;
      _0x3ff92b && (_0x40d474.clock += _0xbe3193 * _0x108ed2.speed), !_0x108ed2.intro || _0x413ea2 ? _0x40d474.intro = 1: _0x40d474.intro < 1 && (_0x40d474.intro = Math.min(1, _0x40d474.intro + _0xbe3193 / c));
      let _0x49ffc2 = _0x108ed2['mouseInterac' + 'tive'] && _0x1c4f2e.inside && !_0x413ea2, _0x3ac365 = _0x49ffc2 ? _0x366920.ldhGd(_0x1c4f2e.x / _0x38b98c.width - 0.5, 0.9): 0, _0x43d08b = _0x49ffc2 ? (_0x1c4f2e.y / _0x38b98c.height - 0.5) * 0.18: 0;
      _0x40d474.yawVelocity += (_0x366920.ldhGd(40, _0x3ac365 - _0x40d474.yaw) - 11 * _0x40d474.yawVelocity) * _0xbe3193, _0x40d474['pitchVelocit' + 'y'] += (40 * (_0x43d08b - _0x40d474.pitch) - 11 * _0x40d474['pitchVelocit' + 'y']) * _0xbe3193, _0x40d474.yaw += _0x40d474.yawVelocity * _0xbe3193, _0x40d474.pitch += _0x40d474['pitchVelocit' + 'y'] * _0xbe3193, _0x40d474.heat += (+!!_0x49ffc2 - _0x40d474.heat) * _0x366920.oHRLa(1, Math.exp(-_0xbe3193 * (_0x49ffc2 ? 4: 2))), _0x40d474.heatX += _0x366920.ldhGd(_0x1c4f2e.x - _0x40d474.heatX, 1 - Math.exp(-_0xbe3193 * 8)), _0x40d474.heatY += (_0x1c4f2e.y - _0x40d474.heatY) * (1 - Math.exp(-_0xbe3193 * 8)), _0x23d833();
      let _0x10cc22 = _0x40d474.intro < 1 || _0x366920.Uvdjm(Math.abs(_0x366920.Nogej(_0x3ac365, _0x40d474.yaw)), 0.0005) || Math.abs(_0x40d474.yawVelocity) > 0.0005 || Math.abs(_0x43d08b - _0x40d474.pitch) > 0.0005 || Math.abs(_0x40d474['pitchVelocit' + 'y']) > 0.0005 || Math.abs(+!!_0x49ffc2 - _0x40d474.heat) > 0.002;
      _0x3ff92b || _0x10cc22 ? _0x2c369a = requestAnimationFrame(_0x456ad3): _0x21e9a3 = 0;
    }, _0x403476 = () => {
      !_0x2c369a && _0x299966 && !document.hidden && (_0x2c369a = requestAnimationFrame(_0x456ad3));
    }, _0x6c8095 = () => {
      let _0x5ebe80 = _0xbc2af1.current, _0x4aea3e = Math.max(1, _0xcc6bc8.clientWidth), _0x35b142 = Math.max(1, _0xcc6bc8.clientHeight), _0x105e76 = Math.min(_0x5ebe80.dpr || window['devicePixelR' + 'atio'] || 1, 2);
      _0x38b98c.width = _0x4aea3e, _0x38b98c.height = _0x35b142, _0x3f3305.width = Math.max(1, Math.round(_0x4aea3e * _0x105e76)), _0x3f3305.height = Math.max(1, Math.round(_0x35b142 * _0x105e76));
      let _0x2c63b6 = _0x5ebe80.quality;
      _0x4aea3e * _0x35b142 * _0x2c63b6 * _0x2c63b6 > l && (_0x2c63b6 = Math.sqrt(_0x366920.NNuYg(l, _0x4aea3e * _0x35b142))), _0x38b98c.volumeWidth = Math.max(1, Math.round(_0x4aea3e * _0x2c63b6)), _0x38b98c.volumeHeight = Math.max(1, Math.round(_0x35b142 * _0x2c63b6)), _0x2c369a || _0x23d833(), _0x403476();
    }, _0xa244ad = _0x2596ea => {
      let _0x2b8d0c = _0xcc6bc8['getBoundingC' + 'lientRect']();
      _0x1c4f2e.x = _0x2596ea.clientX - _0x2b8d0c.left, _0x1c4f2e.y = _0x2596ea.clientY - _0x2b8d0c.top, _0x1c4f2e.inside = _0x1c4f2e.x >= 0 && _0x1c4f2e.y >= 0 && _0x1c4f2e.x <= _0x2b8d0c.width && _0x1c4f2e.y <= _0x2b8d0c.height, _0x403476();
    }, _0x16a23c = () => {
      _0x1c4f2e.inside = !1, _0x403476();
    }, _0xf93aaf = () => {
      _0x21e9a3 = 0, _0x403476();
    }, _0x100bf1 = new ResizeObserver(_0x6c8095);
    _0x100bf1.observe(_0xcc6bc8);
    let _0x2f0b41 = new IntersectionObserver(_0x20d0d9 => {
      _0x299966 = _0x20d0d9.some(_0x532eea => _0x532eea['isIntersecti' + 'ng']), _0x299966 && (_0x21e9a3 = 0, _0x288c7e.zfhBz(_0x403476));
    });
    _0x2f0b41.observe(_0xcc6bc8), window['addEventList' + 'ener']('pointermove', _0xa244ad, {
      'passive': !0
    }), document['documentElem' + 'ent']['addEventList' + 'ener']('pointerleave', _0x16a23c), document['addEventList' + 'ener']('visibilitych' + 'ange', _0xf93aaf), _0x6c8095();
    let _0x7878e = _0xbc2af1.current.quality, _0x25e2bf = _0xbc2af1.current.dpr;
    return _0x3f5df1.current = () => {
      let _0xa0ab76 = _0xbc2af1.current;
      if (_0xa0ab76.quality !== _0x7878e || _0x288c7e.oGnLF(_0xa0ab76.dpr, _0x25e2bf)) {
        _0x7878e = _0xa0ab76.quality, _0x25e2bf = _0xa0ab76.dpr, _0x6c8095();
        return;
      }
      _0x2c369a || _0x23d833(), _0x403476();
    }, () => {
      cancelAnimationFrame(_0x2c369a), _0x3f5df1.current = null, _0x100bf1.disconnect(), _0x2f0b41.disconnect(), window['removeEventL' + 'istener']('pointermove', _0xa244ad), document['documentElem' + 'ent']['removeEventL' + 'istener']('pointerleave', _0x16a23c), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0xf93aaf), _0x41a6ef['deleteTextur' + 'e'](_0x561961), _0x41a6ef['deleteFrameb' + 'uffer'](_0xb8f17e), _0x41a6ef['deleteProgra' + 'm'](_0x4abed1.volume.program), _0x41a6ef['deleteProgra' + 'm'](_0x4abed1.composite.program), _0x41a6ef.deleteBuffer(_0x43137f), _0x41a6ef['deleteVertex' + 'Array'](_0x130452), _0x41a6ef.getExtension('WEBGL_lose_c' + 'ontext')?.['loseContext']();
    };
  }, []), (0, r.useEffect)(() => {
    _0x3f5df1.current?.();
  }), (0, i.jsx)('div', {
    'ref': _0x2e2624, 'className': 'plasma-conta' + 'iner' + (_0x53005a ? ' ' + _0x53005a: ''), ..._0x38dd2d, 'children': (0, i.jsx)(_0x1c03a5, {
      'canvasRef': _0x2edb48, 'className': 'plasma-canva' + 's'
    })
  });
};
export {
  p as Plasma, p as default
};

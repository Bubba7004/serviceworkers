var e = 'a7f3c19b2e40', t = '91c5e07ad3b6', n = typeof window < 'u' ? window['__achromaGat' + 'e']: null;
async function r() {
  if (!n) return null;
  try {
    let _0x5bc240 = await Promise.race([n, new Promise(_0x379e83 => setTimeout(() => _0x379e83(null), 6000))]);
    return typeof _0x5bc240 == 'string' && /^https:\/\/[a-z0-9.-]+$/i.test(_0x5bc240) ? _0x5bc240.replace(/\/+$/, ''): null;
  } catch {
    return null;
  }
}
async function i(_0x3f180f, _0x2f6a6b) {
  let _0xbebc12 = await r();
  if (_0xbebc12) try {
    let _0x111e94 = await fetch(_0xbebc12 + _0x3f180f, _0x2f6a6b);
    if (_0x111e94.ok) return _0x111e94;
  } catch {}return fetch('https://bike' + 'sense.org' + _0x3f180f, _0x2f6a6b);
}
var a = 'd2', o = 'https://bike' + 'sense.org/ap' + 'i/chat/devic' + 'e', s = '/api/chat/de' + 'vice';
function c(_0x760f5a, _0x43e2bf) {
  return new Promise(_0x15de28 => {
    const _0x595ea8 = {
      'suvwi': function(_0x12c879, _0x15f975) {
        return _0x12c879(_0x15f975);
      }
    };
    try {
      let _0x48bdd0 = indexedDB.open('4d8a1f6b2c90', 1);
      _0x48bdd0['onupgradenee' + 'ded'] = () => _0x48bdd0.result['createObject' + 'Store']('d1'), _0x48bdd0.onerror = () => _0x15de28(null), _0x48bdd0.onsuccess = () => {
        const _0x511c51 = {
          'vvFNh': function(_0x162246, _0x212431) {
            return _0x162246(_0x212431);
          }
        };
        try {
          let _0x28fb5d = _0x48bdd0.result.transaction('d1', _0x760f5a), _0x322a65 = _0x43e2bf(_0x28fb5d.objectStore('d1'));
          _0x28fb5d.oncomplete = () => {
            _0x595ea8.suvwi(_0x15de28, _0x322a65 && 'result' in _0x322a65 ? _0x322a65.result: null), _0x48bdd0.result.close();
          }, _0x28fb5d.onerror = () => {
            _0x511c51.vvFNh(_0x15de28, null), _0x48bdd0.result.close();
          };
        } catch {
          _0x15de28(null);
        }
      };
    } catch {
      _0x15de28(null);
    }
  });
}
var l = () => c('readonly', _0x2735e7 => _0x2735e7.get(a)), u = _0x183f38 => c('readwrite', _0x2d5c4b => (_0x2d5c4b.put(_0x183f38, a), null));
function d(_0x1ad486, _0x2fbc60) {
  return Promise.race([_0x1ad486, new Promise((_0x46cb8b, _0x5f4759) => setTimeout(() => _0x5f4759(Error('timeout')), _0x2fbc60))]);
}
async function f(_0x4f4761, _0x33866a, _0xd7fb15 = 'include') {
  const _0x551bc0 = {
    'ShJCi': function(_0x30a066, _0x363b0d, _0x13b0eb) {
      return _0x30a066(_0x363b0d, _0x13b0eb);
    }
  };
  let _0xff2224 = await _0x551bc0.ShJCi(fetch, _0x4f4761 + (_0x33866a ? '?have=' + encodeURIComponent(_0x33866a): ''), {
    'credentials': _0xd7fb15, 'cache': 'no-store'
  });
  if (!_0xff2224.ok) throw Error('device ' + _0xff2224.status);
  let {
    did: _0x4e560a
  }
  = await _0xff2224.json();
  if (typeof _0x4e560a != 'string' || !_0x4e560a.startsWith('d1.')) throw Error('bad device i' + 'd');
  return _0x4e560a;
}
async function p(_0x579f67) {
  let _0x560a2a = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(_0x579f67));
  return Array.from(new Uint8Array(_0x560a2a), _0x20e6a3 => _0x20e6a3.toString(16).padStart(2, '0')).join('');
}
async function m() {
  const _0x19e29b = {
    'ouWhj': function(_0x33b9a1, _0x230272) {
      return _0x33b9a1(_0x230272);
    }
  };
  let _0x515971 = [];
  try {
    let _0x4153d4 = document['createElemen' + 't']('canvas'), _0x507409 = _0x4153d4.getContext('webgl') || _0x4153d4.getContext('experimental' + '-webgl');
    if (_0x507409) {
      let _0x15ee09 = _0x507409.getExtension('WEBGL_debug_' + 'renderer_inf' + 'o');
      _0x515971.push(_0x15ee09 ? _0x507409.getParameter(_0x15ee09['UNMASKED_VEN' + 'DOR_WEBGL']): _0x507409.getParameter(_0x507409.VENDOR)), _0x515971.push(_0x15ee09 ? _0x507409.getParameter(_0x15ee09['UNMASKED_REN' + 'DERER_WEBGL']): _0x507409.getParameter(_0x507409.RENDERER)), _0x515971.push(_0x507409.getParameter(_0x507409['MAX_TEXTURE_' + 'SIZE']), _0x507409.getParameter(_0x507409['MAX_RENDERBU' + 'FFER_SIZE']), (_0x507409['getSupported' + 'Extensions']() || []).length);
    }
  } catch {
    _0x515971.push('nogl');
  }
  try {
    let _0x9db2c8 = document['createElemen' + 't']('canvas');
    _0x9db2c8.width = 240, _0x9db2c8.height = 60;
    let _0xa31632 = _0x9db2c8.getContext('2d'), _0x3907a4 = _0xa31632['createLinear' + 'Gradient'](0, 0, 240, 0);
    _0x3907a4.addColorStop(0, '#f60'), _0x3907a4.addColorStop(1, '#06c'), _0xa31632.fillStyle = _0x3907a4, _0xa31632.fillRect(0, 0, 240, 60), _0xa31632.font = '16px Arial', _0xa31632.fillStyle = '#fff', _0xa31632.fillText('Stormfall ✓ 0I' + 'l1 ąé 漢', 6, 24), _0xa31632.font = 'italic 13px ' + 'serif', _0xa31632.fillStyle = 'rgba(0,0,.' + '6)', _0xa31632.fillText('Cwm fjordban' + 'k glyphs vex' + 't quiz', 6, 48), _0xa31632.beginPath(), _0xa31632.arc(200, 30, 18, 0, Math.PI * 1.7), _0xa31632.stroke(), _0x515971.push(await p(_0x9db2c8.toDataURL()));
  } catch {
    _0x515971.push('nocanvas');
  }
  let _0x43596e = window.screen || {};
  _0x515971.push(Math.max(_0x43596e.width, _0x43596e.height) + 'x' + Math.min(_0x43596e.width, _0x43596e.height) + 'x' + _0x43596e.colorDepth), _0x515971.push(navigator['hardwareConc' + 'urrency'] || 0, navigator.deviceMemory || 0, navigator['maxTouchPoin' + 'ts'] || 0);
  try {
    _0x515971.push(Intl['DateTimeForm' + 'at']()['resolvedOpti' + 'ons']().timeZone);
  } catch {
    _0x515971.push('');
  }
  return _0x515971.push(navigator['userAgentDat' + 'a']?.['platform'] || navigator.platform || '', (navigator.languages || []).join(',')), (await _0x19e29b.ouWhj(p, _0x515971.join('|'))).slice(0, 32);
}
async function ee() {
  const _0x4da922 = {
    'UesLt': function(_0xb3fedd) {
      return _0xb3fedd();
    }, 'aZPOt': function(_0x465fed, _0x25009d, _0x344538) {
      return _0x465fed(_0x25009d, _0x344538);
    }, 'CnwWr': function(_0x46247c, _0x1fc156, _0x3a003e, _0x12a8f9) {
      return _0x46247c(_0x1fc156, _0x3a003e, _0x12a8f9);
    }
  };
  let _0x224fc9 = null;
  try {
    _0x224fc9 = localStorage.getItem(a);
  } catch {}_0x224fc9 ||= await _0x4da922.UesLt(l);
  let _0x15d26c = null, _0xb336b9 = await r(), _0x2f2a59 = [_0x4da922.aZPOt(d, f(o, _0x224fc9), 4000)['catch'](() => null)];
  if (_0xb336b9 && _0x2f2a59.push(d(_0x4da922.CnwWr(f, _0xb336b9 + ('/api/chat/de' + 'vice'), _0x224fc9, 'omit'), 4000)['catch'](() => null)), _0x15d26c = (await Promise.all(_0x2f2a59)).find(Boolean) || null, !_0x15d26c) try {
    _0x15d26c = await d(f(s, _0x224fc9), 4000);
  } catch {}if (_0x15d26c = _0x15d26c || _0x224fc9 || null, _0x15d26c) {
    try {
      localStorage.setItem(a, _0x15d26c);
    } catch {}u(_0x15d26c);
  }
  let _0x403624 = null;
  try {
    _0x403624 = await d(m(), 3000);
  } catch {}return {
    'did': _0x15d26c, 'hw': _0x403624
  };
}
function h() {
  const _0x45ca14 = {
    'WzuuV': function(_0x49cb18, _0x173d60) {
      return _0x49cb18 !== _0x173d60;
    }
  };
  try {
    if (_0x45ca14.WzuuV(window.top, window) && window.top['__achromaDev' + 'ice']) return window.top['__achromaDev' + 'ice'];
  } catch {}return window['__achromaDev' + 'ice'] || (window['__achromaDev' + 'ice'] = ee()['catch'](() => ({
    'did': null, 'hw': null
  }))), window['__achromaDev' + 'ice'];
}
var g = '/api/chat', _ = 'X-Achroma-At' + 'test', te = ['/signout', '/sync', '/visit', '/attest', '/challenge', '/signin', '/signup', '/recover'], v = '\nconst K = n' + 'ew Uint32Arr' + 'ay([0x428a2f' + '98,0x7137449' + '1,0xb5c0fbcf' + ',0xe9b5dba5,' + '0x3956c25b,0' + 'x59f111f1,0x' + '923f82a4,0xa' + 'b1c5ed5,0xd8' + '07aa98,0x128' + '35b01,0x2431' + '85be,0x550c7' + 'dc3,0x72be5d' + '74,0x80deb1f' + 'e,0x9bdc06a7' + ',0xc19bf174,' + '0xe49b69c1,0' + 'xefbe4786,0x' + '0fc19dc6,0x2' + '40ca1cc,0x2d' + 'e92c6f,0x4a7' + '484aa,0x5cb0' + 'a9dc,0x76f98' + '8da,0x983e51' + '52,0xa831c66' + 'd,0xb00327c8' + ',0xbf597fc7,' + '0xc6e00bf3,0' + 'xd5a79147,0x' + '06ca6351,0x1' + '4292967,0x27' + 'b70a85,0x2e1' + 'b2138,0x4d2c' + '6dfc,0x53380' + 'd13,0x650a73' + '54,0x766a0ab' + 'b,0x81c2c92e' + ',0x92722c85,' + '0xa2bfe8a1,0' + 'xa81a664b,0x' + 'c24b8b70,0xc' + '76c51a3,0xd1' + '92e819,0xd69' + '90624,0xf40e' + '3585,0x106aa' + '070,0x19a4c1' + '16,0x1e376c0' + '8,0x2748774c' + ',0x34b0bcb5,' + '0x391c0cb3,0' + 'x4ed8aa4a,0x' + '5b9cca4f,0x6' + '82e6ff3,0x74' + '8f82ee,0x78a' + '5636f,0x84c8' + '7814,0x8cc70' + '208,0x90beff' + 'fa,0xa4506ce' + 'b,0xbef9a3f7' + ',0xc67178f2]' + ');\nconst W =' + ' new Uint32A' + 'rray(64);\nco' + 'nst B = new ' + 'Uint8Array(6' + '4);\nfunction' + ' solve(salt,' + ' hex, max) {' + '\n  const T =' + ' new Uint32A' + 'rray(8);\n  f' + 'or (let i = ' + '0; i < 8; i+' + '+) T[i] = pa' + 'rseInt(hex.s' + 'lice(i * 8, ' + 'i * 8 + 8), ' + '16) >>> 0;\n ' + ' const sl = ' + 'salt.length;' + '\n  for (let ' + 'i = 0; i < s' + 'l; i' + ('++) B[i] = s' + 'alt.charCode' + 'At(i);\n  for' + ' (let n = 0;' + ' n <= max; n' + '++) {\n    co' + 'nst d = Stri' + 'ng(n);\n    c' + 'onst len = s' + 'l + d.length' + ';\n    for (l' + 'et i = 0; i ' + '< d.length; ' + 'i++) B[sl + ' + 'i] = d.charC' + 'odeAt(i);\n  ' + '  B[len] = 0' + 'x80;\n    for' + ' (let i = le' + 'n + 1; i < 5' + '6; i++) B[i]' + ' = 0;\n    co' + 'nst bits = l' + 'en * 8;\n    ' + 'B[56] = 0; B' + '[57] = 0; B[' + '58] = 0; B[5' + '9] = 0;\n    ' + 'B[60] = bits' + ' >>> 24; B[6' + '1] = (bits >' + '>> 16) & 255' + '; B[62] = (b' + 'its >>> 8) &' + ' 255; B[63] ' + '= bits & 255' + ';\n    for (l' + 'et i = 0; i ' + '< 16; i++) W' + '[i] = (B[i *' + ' 4] << 24) |' + ' (B[i * 4 + ' + '1] << 16) | ' + '(B[i * 4 + 2' + '] << 8) | B[' + 'i * 4 + 3];\n' + '    for (let' + ' i = 16; i <' + ' 64; i++) {\n' + '      const ' + 'a = W[i - 15' + '], b = W[i -' + ' 2];\n      c' + 'onst s0 = ((' + 'a >>> 7) | (' + 'a << 25)) ^ ' + '((a >>> 18) ' + '| (a << 14))' + ' ^ (a >>> 3)' + ';\n      cons' + 't s1 = ((b >' + '>> 17) | (b ' + '<< 15)) ^ ((' + 'b >>> 19) | ' + '(b << 13)) ^' + ' (b >>> 10);' + '\n      W[i] ' + '= (W[i - 16]' + ' + s0 + W[i ' + '- 7] + s1) |' + ' 0;\n    }\n  ' + '  let a = 0x' + '6a09e667, b ' + '= 0xbb67ae85' + ', c = 0x3c6e' + 'f372, e0 = 0' + 'xa54ff53a, e' + ' = 0x510e527' + 'f, f = 0x9b0' + '5688c, g = 0' + 'x1f83d9ab, h' + ' = 0x5be0cd1' + '9;\n    for (' + 'let ') + ('i = 0; i < 6' + '4; i++) {\n  ' + '    const S1' + ' = ((e >>> 6' + ') | (e << 26' + ')) ^ ((e >>>' + ' 11) | (e <<' + ' 21)) ^ ((e ' + '>>> 25) | (e' + ' << 7));\n   ' + '   const t1 ' + '= (h + S1 + ' + '((e & f) ^ (' + '~e & g)) + K' + '[i] + W[i]) ' + '| 0;\n      c' + 'onst S0 = ((' + 'a >>> 2) | (' + 'a << 30)) ^ ' + '((a >>> 13) ' + '| (a << 19))' + ' ^ ((a >>> 2' + '2) | (a << 1' + '0));\n      c' + 'onst t2 = (S' + '0 + ((a & b)' + ' ^ (a & c) ^' + ' (b & c))) |' + ' 0;\n      h ' + '= g; g = f; ' + 'f = e; e = (' + 'e0 + t1) | 0' + '; e0 = c; c ' + '= b; b = a; ' + 'a = (t1 + t2' + ') | 0;\n    }' + '\n    if (((a' + ' + 0x6a09e66' + '7) >>> 0) ==' + '= T[0] && ((' + 'b + 0xbb67ae' + '85) >>> 0) =' + '== T[1] && (' + '(c + 0x3c6ef' + '372) >>> 0) ' + '=== T[2] && ' + '((e0 + 0xa54' + 'ff53a) >>> 0' + ') === T[3]\n ' + '     && ((e ' + '+ 0x510e527f' + ') >>> 0) ===' + ' T[4] && ((f' + ' + 0x9b05688' + 'c) >>> 0) ==' + '= T[5] && ((' + 'g + 0x1f83d9' + 'ab) >>> 0) =' + '== T[6] && (' + '(h + 0x5be0c' + 'd19) >>> 0) ' + '=== T[7]) re' + 'turn n;\n  }\n' + '  return -1;' + '\n}\nself.onme' + 'ssage = (ev)' + ' => { const ' + '{ salt, chal' + 'lenge, max }' + ' = ev.data; ' + 'self.postMes' + 'sage(solve(s' + 'alt, challen' + 'ge, max)); }' + ';\n'), y = null;
function ne(_0x21211b) {
  const _0x185839 = {
    'NMOUv': function(_0x46a9e7, _0x2f8e18) {
      return _0x46a9e7(_0x2f8e18);
    }
  };
  return new Promise((_0x116721, _0x26cd68) => {
    let _0x1d72b2;
    try {
      y ||= URL['createObject' + 'URL'](new Blob([v], {
        'type': 'text/javascr' + 'ipt'
      })), _0x1d72b2 = new Worker(y);
    } catch {
      try {
        _0x116721(Function(v.replace(/self\.onmessage[\s\S]*$/, '') + ('; return sol' + 've;'))()(_0x21211b.salt, _0x21211b.challenge, _0x21211b.max));
      } catch (_0x2c252f) {
        _0x26cd68(_0x2c252f);
      }
      return;
    }
    _0x1d72b2.onmessage = _0x2748f0 => {
      _0x1d72b2.terminate(), _0x2748f0.data >= 0 ? _0x116721(_0x2748f0.data): _0x26cd68(Error('no solution'));
    }, _0x1d72b2.onerror = _0x4e717d => {
      _0x1d72b2.terminate(), _0x185839.NMOUv(_0x26cd68, _0x4e717d);
    }, _0x1d72b2.postMessage(_0x21211b);
  });
}
function b() {
  return window['__achromaGua' + 'rdFetch'] || window.fetch.bind(window);
}
async function x(_0x178abb) {
  let _0x2ba8c2 = await b()(g + ('/challenge?f' + 'or=') + _0x178abb, {
    'cache': 'no-store', 'credentials': 'same-origin'
  });
  if (!_0x2ba8c2.ok) {
    let _0x21f3b1 = Error('challenge ' + _0x2ba8c2.status);
    throw _0x21f3b1.status = _0x2ba8c2.status, _0x21f3b1;
  }
  let _0x868c37 = await _0x2ba8c2.json(), _0x44f853 = document;
  try {
    window.top.document && (_0x44f853 = window.top.document);
  } catch {}let _0x2b574e = Function('return (' + _0x868c37.code + ')')()(_0x44f853), _0x3e6488 = await ne(_0x868c37.pow);
  return {
    'token': _0x868c37.token, 'n': _0x3e6488, 'answer': _0x2b574e
  };
}
function re() {
  return x('signup');
}
function S() {
  try {
    if (window.top !== window && window.top['__achromaGua' + 'rd']) return window.top['__achromaGua' + 'rd'];
  } catch {}return null;
}
function ie() {
  const _0x2f602e = {
    'cFRFT': function(_0x43edc, _0x5d4afc) {
      return _0x43edc(_0x5d4afc);
    }
  };
  let _0x1fe573 = {
    'token': null, 'exp': 0, 'pending': null, 'timer': 0, 'signedOut': !1, 'failAt': 0
  }, _0x719c54 = async _0x534d6d => {
    if (!_0x534d6d && _0x1fe573.token && _0x1fe573.exp - Date.now() > 60000) return _0x1fe573.token;
    if (_0x1fe573.pending) return _0x1fe573.pending;
    if (Date.now() - _0x1fe573.failAt < 60000) throw Error('attest backo' + 'ff');
    return _0x1fe573.pending = ((async() => {
      try {
        let _0x192310 = await x('session'), _0x2cf00e = await h(), _0x3866d4 = await b()(g + '/attest', {
          'method': 'POST', 'credentials': 'same-origin', 'headers': {
            'Content-Type': 'application/' + 'json'
          }, 'body': JSON.stringify({
            'guard': _0x192310, ..._0x2cf00e
          })
        });
        if (!_0x3866d4.ok) throw _0x2f602e.cFRFT(Error, 'attest ' + _0x3866d4.status);
        let _0x37cc4c = await _0x3866d4.json();
        return _0x1fe573.token = _0x37cc4c.attest, _0x1fe573.exp = Date.now() + (_0x37cc4c.ttl || 900000), _0x1fe573.signedOut = !1, clearTimeout(_0x1fe573.timer), _0x1fe573.timer = setTimeout(() => _0x719c54(!0)['catch'](() => {}), Math.max(30000, (_0x37cc4c.ttl || 900000) - 180000)), _0x1fe573.token;
      } catch (_0x5b240b) {
        throw _0x5b240b && _0x5b240b.status === 401 ? (_0x1fe573.signedOut = !0, _0x1fe573.token = null): _0x1fe573.failAt = Date.now(), _0x5b240b;
      } finally {
        _0x1fe573.pending = null;
      }
    })()), _0x1fe573.pending;
  };
  return {
    'get': () => _0x1fe573.token && _0x1fe573.exp > Date.now() ? _0x1fe573.token: null, 'refresh': _0x719c54, 'signedIn': () => {
      _0x1fe573.signedOut = !1, _0x1fe573.token = null, _0x1fe573.failAt = 0, _0x719c54(!0)['catch'](() => {});
    }, 'signedOut': () => {
      _0x1fe573.token = null, _0x1fe573.signedOut = !0, clearTimeout(_0x1fe573.timer);
    }
  };
}
function C() {
  return S() || (window['__achromaGua' + 'rd'] || (window['__achromaGua' + 'rd'] = ie()), window['__achromaGua' + 'rd']);
}
function w() {
  return C().get();
}
function ae() {
  C().signedIn();
}
function oe() {
  C().signedOut();
}
function se(_0xde9b65) {
  try {
    let _0x48bda0 = new URL(_0xde9b65, location.href), _0x4c65ab = _0x48bda0.pathname.indexOf(g + '/');
    return _0x4c65ab === -1 ? null: _0x48bda0.pathname.slice(_0x4c65ab + 9);
  } catch {
    return null;
  }
}
function T(_0x489cf4, _0x124816) {
  if (!_0x489cf4 || /^(GET|HEAD|OPTIONS)$/i.test(_0x489cf4)) return!1;
  let _0x16e0ec = se(_0x124816);
  return _0x16e0ec !== null && !te.some(_0x1034fb => _0x16e0ec === _0x1034fb || _0x16e0ec.startsWith(_0x1034fb + '/'));
}
function ce() {
  const _0x5af8f2 = {
    'AwUYm': function(_0xa34ffd, _0x3252c2) {
      return _0xa34ffd(_0x3252c2);
    }, 'qgVAl': function(_0x1006bc, _0x1521f9) {
      return _0x1006bc !== _0x1521f9;
    }, 'AOidX': function(_0x421974, _0x20fd32, _0x223b4a) {
      return _0x421974(_0x20fd32, _0x223b4a);
    }
  };
  if (window['__achromaGua' + 'rdFetch']) return;
  let _0x4aad4f = window.fetch.bind(window);
  window['__achromaGua' + 'rdFetch'] = _0x4aad4f, window.fetch = async function(_0x2c34b1, _0x4cdcb1) {
    let _0xc360ba = _0x2c34b1 instanceof Request ? _0x2c34b1.url: String(_0x2c34b1);
    if (!T(_0x4cdcb1 && _0x4cdcb1.method || (_0x2c34b1 instanceof Request ? _0x2c34b1.method: 'GET'), _0xc360ba)) return _0x4aad4f(_0x2c34b1, _0x4cdcb1);
    let _0x416a1d = C(), _0x3e3ff6 = _0x54d19d => {
      let _0x31b41e = new Headers(_0x4cdcb1 && _0x4cdcb1.headers || (_0x2c34b1 instanceof Request ? _0x2c34b1.headers: void 0));
      return _0x54d19d && _0x31b41e.set(_, _0x54d19d), _0x4aad4f(_0x2c34b1, {
        ..._0x4cdcb1, 'headers': _0x31b41e
      });
    }, _0xbc0da7 = _0x416a1d.get();
    _0xbc0da7 ||= await Promise.race([_0x416a1d.refresh(!1)['catch'](() => null), new Promise(_0x231376 => setTimeout(() => _0x231376(null), 15000))]);
    let _0x220e8b = await _0x5af8f2.AwUYm(_0x3e3ff6, _0xbc0da7);
    if (_0x5af8f2.qgVAl(_0x220e8b.status, 403)) return _0x220e8b;
    let _0x5b7ee6 = _0x220e8b.headers.get('X-Achroma-Ne' + 'ed-Attest') === '1';
    if (!_0x5b7ee6) try {
      _0x5b7ee6 = (await _0x220e8b.clone().json())?.['code'] === 'attest';
    } catch {}if (!_0x5b7ee6) return _0x220e8b;
    let _0x4f21ef = _0x4cdcb1 && _0x4cdcb1.body;
    if (_0x2c34b1 instanceof Request || _0x4f21ef && typeof _0x4f21ef.getReader == 'function') return _0x220e8b;
    let _0x4b11bd = await _0x416a1d.refresh(!0)['catch'](() => null);
    return _0x4b11bd ? _0x5af8f2.AwUYm(_0x3e3ff6, _0x4b11bd): _0x220e8b;
  };
  let _0x19695c = XMLHttpRequest.prototype.open, _0x2d272f = XMLHttpRequest.prototype.send;
  if (XMLHttpRequest.prototype.open = function(_0x22fb25, _0x4acdc4, ..._0x3cec88) {
    return this['__guard'] = T(_0x22fb25, _0x4acdc4), _0x19695c.call(this, _0x22fb25, _0x4acdc4, ..._0x3cec88);
  }, XMLHttpRequest.prototype.send = function(_0x53fd03) {
    if (this['__guard']) {
      let _0x22b17d = C().get();
      if (_0x22b17d) try {
        this['setRequestHe' + 'ader'](_, _0x22b17d);
      } catch {}
    }
    return _0x2d272f.call(this, _0x53fd03);
  }, !S()) {
    let _0x3e3323 = C();
    _0x5af8f2.AOidX(setTimeout, () => _0x3e3323.refresh(!1)['catch'](() => {}), 1500);
    try {
      let _0x10ad87 = new BroadcastChannel('a1');
      _0x10ad87.onmessage = _0x581792 => {
        _0x581792.data?.['type'] === 'user' ? _0x3e3323.signedIn(): _0x581792.data?.['type'] === 'signedout' && _0x3e3323.signedOut();
      };
    } catch {}
  }
}
ce();
var E = 'off', le = 'http://www.w' + '3.org/1999/x' + 'html';
function D(_0x51ebc2) {
  let _0x57268d = document['documentElem' + 'ent'];
  return _0x57268d && _0x57268d.namespaceURI === 'http://www.w' + '3.org/2000/s' + 'vg' ? document['createElemen' + 'tNS'](le, _0x51ebc2): document['createElemen' + 't'](_0x51ebc2);
}
function O() {
  if (document.body) return document.body;
  let _0x2a9da2 = document['querySelecto' + 'r'] && document['querySelecto' + 'r']('foreignObjec' + 't');
  return _0x2a9da2 && _0x2a9da2['firstElement' + 'Child'] ? _0x2a9da2['firstElement' + 'Child']: document['documentElem' + 'ent'];
}
var k = new WeakMap(), A = 0, j = 0, M = {
  'enabled': !1, 'passes': 0, 'veiled': 0, 'rules': 0
};
typeof window < 'u' && (window['__ACHROMA_VE' + 'IL__'] = M);
function N(_0x18badf) {
  let _0x50acaa = '';
  return _0x18badf.fontStyle && _0x18badf.fontStyle !== 'normal' && (_0x50acaa += _0x18badf.fontStyle + ' '), _0x18badf.fontVariant && _0x18badf.fontVariant !== 'normal' && (_0x50acaa += _0x18badf.fontVariant + ' '), _0x18badf.fontWeight && _0x18badf.fontWeight !== '400' && (_0x50acaa += _0x18badf.fontWeight + ' '), _0x18badf.fontStretch && _0x18badf.fontStretch !== '100%' && _0x18badf.fontStretch !== 'normal' && (_0x50acaa += _0x18badf.fontStretch + ' '), _0x50acaa += (_0x18badf.fontSize || '16px') + ' ', _0x50acaa += _0x18badf.fontFamily || 'sans-serif', _0x50acaa.trim();
}
function ue(_0x251426, _0x3105b6) {
  return!_0x3105b6 || _0x3105b6 === 'none' ? _0x251426: _0x3105b6 === 'uppercase' ? _0x251426.toUpperCase(): _0x3105b6 === 'lowercase' ? _0x251426.toLowerCase(): _0x3105b6 === 'capitalize' ? _0x251426.replace(/(^|\s)(\S)/g, (_0x44b570, _0x5fa5ab, _0x399000) => _0x5fa5ab + _0x399000.toUpperCase()): _0x251426;
}
function de(_0x328206, _0x2d5e42, _0x35f220, _0x370f32, _0x5e0f8e) {
  const _0x2cfc4d = {
    'qNbni': function(_0x3c8421, _0x48570f) {
      return _0x3c8421 + _0x48570f;
    }, 'znaJt': function(_0x31d776, _0x427185) {
      return _0x31d776 === _0x427185;
    }
  };
  let _0x521a41 = D('canvas'), _0x4f86b9 = Math.min(window['devicePixelR' + 'atio'] || 1, 2);
  _0x521a41.width = Math.max(1, Math.ceil(_0x35f220 * _0x4f86b9)), _0x521a41.height = Math.max(1, Math.ceil(_0x370f32 * _0x4f86b9)), _0x521a41.style.width = _0x35f220 + 'px', _0x521a41.style.height = _0x2cfc4d.qNbni(_0x370f32, 'px');
  let _0x338f8a = _0x521a41.getContext('2d');
  _0x338f8a.scale(_0x4f86b9, _0x4f86b9), _0x338f8a.font = N(_0x2d5e42), _0x338f8a.textBaseline = 'alphabetic', _0x338f8a.textAlign = 'left', _0x338f8a.fillStyle = _0x2d5e42['webkitTextFi' + 'llColor'] && _0x2d5e42['webkitTextFi' + 'llColor'] !== _0x2d5e42.color ? _0x2d5e42['webkitTextFi' + 'llColor']: _0x2d5e42.color;
  let _0x59c74c = _0x2cfc4d.znaJt(_0x2d5e42['letterSpacin' + 'g'], 'normal') ? 0: parseFloat(_0x2d5e42['letterSpacin' + 'g']) || 0;
  if (_0x59c74c && 'letterSpacin' + 'g' in _0x338f8a) _0x338f8a['letterSpacin' + 'g'] = _0x59c74c + 'px', _0x338f8a.fillText(_0x328206, 0, _0x5e0f8e);
  else {
    if (_0x59c74c) {
      let _0x1631de = 0;
      for (let _0x2e51ed of _0x328206) _0x338f8a.fillText(_0x2e51ed, _0x1631de, _0x5e0f8e), _0x1631de += _0x338f8a.measureText(_0x2e51ed).width + _0x59c74c;
    } else _0x338f8a.fillText(_0x328206, 0, _0x5e0f8e);
  }
  return _0x521a41;
}
var P = null, F = null, I = !1, L = new Map(), R = '_q' + Math.random().toString(36).slice(2, 8) + '_', fe = 0, z = ['[data-veil-t' + 'ext]::before' + '{content:att' + 'r(data-veil-' + 'text)}', '.va{position' + ':absolute!im' + 'portant;widt' + 'h:1px!import' + 'ant;height:1' + 'px!important' + ';margin:-1px' + '!important;', 'padding:0!im' + 'portant;bord' + 'er:0!importa' + 'nt;overflow:' + 'hidden!impor' + 'tant;clip:re' + 'ct(0 0 0 0)!' + 'important;', 'clip-path:in' + 'set(50%)!imp' + 'ortant;white' + '-space:nowra' + 'p!important;' + 'pointer-even' + 'ts:none!impo' + 'rtant}'].join('');
function B() {
  P || (P = D('style'), P.setAttribute('data-x', ''), P.textContent = z, (document.head || O()).appendChild(P), F = P.sheet, I = !!(F && F.insertRule));
}
function pe(_0x5d7da9) {
  let _0x4db313 = '"';
  for (let _0x371ca2 of _0x5d7da9) {
    let _0x517087 = _0x371ca2.codePointAt(0);
    _0x4db313 += _0x371ca2 === '"' || _0x371ca2 === '\\' ? '\\' + _0x371ca2: _0x517087 < 32 || _0x517087 === 127 ? '\\' + _0x517087.toString(16) + ' ': _0x371ca2;
  }
  return _0x4db313 + '"';
}
function V(_0x298c34) {
  const _0x5e8e5b = {
    'FzTVO': function(_0x5e2fd8, _0x292ac3) {
      return _0x5e2fd8 + _0x292ac3;
    }
  };
  if (I) {
    let _0x25c904 = L.get(_0x298c34);
    if (_0x25c904) return {
      'cls': _0x25c904, 'cssOk': !0
    };
    let _0x39bc8f = R + ++fe;
    try {
      return F.insertRule('.' + _0x39bc8f + ('{all:unset!i' + 'mportant}'), F.cssRules.length), F.insertRule(_0x5e8e5b.FzTVO('.', _0x39bc8f) + ('::before{con' + 'tent:') + pe(_0x298c34) + ' !important}', F.cssRules.length), L.set(_0x298c34, _0x39bc8f), j += 1, M.rules = j, {
        'cls': _0x39bc8f, 'cssOk': !0
      };
    } catch {
      I = !1;
    }
  }
  return {
    'cls': null, 'cssOk': !1
  };
}
function H(_0x22be5b) {
  let _0x4e4898 = [];
  for (let _0x1225db of _0x22be5b.childNodes) _0x1225db.nodeType === 3 && _0x4e4898.push(_0x1225db);
  return _0x4e4898;
}
function me(_0x51e8f9) {
  let _0x5318ee = document.createRange();
  _0x5318ee['selectNodeCo' + 'ntents'](_0x51e8f9);
  let _0x1f5ca7 = Array.from(_0x5318ee['getClientRec' + 'ts']()).filter(_0x227212 => _0x227212.width > 0 || _0x227212.height > 0);
  return _0x5318ee.detach && _0x5318ee.detach(), _0x1f5ca7;
}
function U(_0x17618d) {
  return!_0x17618d || _0x17618d.nodeType !== 1 ? !1: !!(_0x17618d.offsetWidth || _0x17618d.offsetHeight || _0x17618d['getClientRec' + 'ts']().length);
}
function he(_0x443ab6, _0x278830, _0x3fcc8c) {
  const _0x202ef8 = {
    'HjdbZ': function(_0x2f39aa, _0x25134e) {
      return _0x2f39aa === _0x25134e;
    }, 'vbguF': function(_0x3e7b88, _0x24cc99) {
      return _0x3e7b88 !== _0x24cc99;
    }, 'yLVFg': function(_0xccf49b, _0x30776e) {
      return _0xccf49b(_0x30776e);
    }, 'HbaNf': function(_0x4bab79, _0x18fceb) {
      return _0x4bab79(_0x18fceb);
    }, 'Rpdad': function(_0x1fcb4d, _0x3dd99b) {
      return _0x1fcb4d + _0x3dd99b;
    }, 'hPoBD': function(_0x5e83f3, _0x4ba909) {
      return _0x5e83f3 + _0x4ba909;
    }, 'ucWkB': function(_0xa1f05f, _0x5e23ca) {
      return _0xa1f05f + _0x5e23ca;
    }
  };
  let _0x48fc33 = k.get(_0x278830), _0x29e3f3 = _0x278830.nodeValue, _0x8632a1 = !!(_0x48fc33 && _0x202ef8.HjdbZ(_0x29e3f3, '')), _0x3b14e1 = _0x8632a1 ? _0x48fc33.text: _0x29e3f3;
  if (!_0x3b14e1 || !_0x3b14e1.trim() || _0x8632a1 && _0x202ef8.vbguF(_0x3fcc8c.mode, 'canvas') && _0x48fc33.carrier && _0x48fc33.carrier.parentNode === _0x443ab6 || _0x8632a1 && !_0x48fc33.carrier && !_0x202ef8.yLVFg(U, _0x443ab6)) return null;
  let _0x1b153d = _0x202ef8.HbaNf(getComputedStyle, _0x443ab6), _0x554e85 = ue(_0x3b14e1, _0x1b153d['textTransfor' + 'm']), _0x2d32e5 = _0x202ef8.Rpdad(_0x202ef8.hPoBD(_0x202ef8.ucWkB(_0x202ef8.ucWkB(_0x554e85 + '|' + _0x1b153d.fontSize + '|' + _0x1b153d.fontFamily, '|'), _0x1b153d.fontWeight) + '|' + _0x1b153d.color + '|', _0x1b153d['letterSpacin' + 'g']), '|') + _0x1b153d.textAlign + '|' + _0x1b153d['textTransfor' + 'm'];
  return _0x48fc33 && _0x8632a1 && _0x48fc33.sig === _0x2d32e5 && _0x48fc33.carrier && _0x48fc33.carrier.isConnected && _0x443ab6.contains(_0x48fc33.carrier) ? null: {
    'el': _0x443ab6, 'node': _0x278830, 'prev': _0x48fc33, 'blanked': _0x8632a1, 'text': _0x3b14e1, 'shown': _0x554e85, 'sig': _0x2d32e5, 'cs': _0x1b153d, 'rendered': U(_0x443ab6)
  };
}
function ge(_0x59adfe, _0x919d76) {
  const _0x1c89b6 = {
    'zzcvP': function(_0x2c7986, _0x4388c5) {
      return _0x2c7986 === _0x4388c5;
    }, 'lQYeE': function(_0x42f391, _0xead5b7) {
      return _0x42f391(_0xead5b7);
    }, 'EGiTC': function(_0x141d39, _0x4bed7b) {
      return _0x141d39 * _0x4bed7b;
    }, 'dioKp': function(_0x116a4f, _0x17e6b4) {
      return _0x116a4f - _0x17e6b4;
    }, 'xFZdT': function(_0x546bbc, _0x5646b1) {
      return _0x546bbc(_0x5646b1);
    }
  };
  let {
    el: _0x2ec3c1, node: _0x512842, prev: _0x10adf6, blanked: _0x2afa6d, text: _0x431858, shown: _0x586c91, sig: _0x2012a2, cs: _0x1313e1, rendered: _0x106b3b
  }
  = _0x59adfe;
  if (_0x10adf6 && (_0x10adf6.carrier && _0x10adf6.carrier.parentNode && _0x10adf6.carrier.parentNode.removeChild(_0x10adf6.carrier), _0x10adf6.a11y && _0x10adf6.a11y.parentNode && _0x10adf6.a11y.parentNode.removeChild(_0x10adf6.a11y)), !_0x106b3b) return _0x2afa6d || (_0x512842.nodeValue = '', k.set(_0x512842, {
    'text': _0x431858, 'shown': _0x586c91, 'sig': _0x2012a2, 'rects': null, 'carrier': null, 'a11y': null
  })), !1;
  let _0x52ad54 = _0x1c89b6.zzcvP(_0x919d76.mode, 'canvas'), _0x79141f = null;
  if (_0x52ad54 && (_0x79141f = _0x2afa6d ? _0x10adf6.rects: _0x1c89b6.lQYeE(me, _0x512842), !_0x79141f || !_0x79141f.length)) return _0x512842.nodeValue = '', k.set(_0x512842, {
    'text': _0x431858, 'shown': _0x586c91, 'sig': _0x2012a2, 'rects': null, 'carrier': null, 'a11y': null
  }), !1;
  let _0x4b158c, _0x783fdb = null;
  if (_0x52ad54 && _0x79141f.length <= 1) {
    let _0x1f64c5 = D('canvas').getContext('2d');
    _0x1f64c5.font = _0x1c89b6.lQYeE(N, _0x1313e1);
    let _0x3ce3ee = _0x1f64c5.measureText(_0x586c91), _0x210746 = parseFloat(_0x1313e1.fontSize) || 16, _0x51d63f = _0x3ce3ee['fontBounding' + 'BoxAscent'] || _0x3ce3ee['actualBoundi' + 'ngBoxAscent'] || _0x1c89b6.EGiTC(_0x210746, 0.8), _0x1b9e1b = _0x3ce3ee['fontBounding' + 'BoxDescent'] || _0x3ce3ee['actualBoundi' + 'ngBoxDescent'] || _0x210746 * 0.2, _0x439b67 = Math.max(1, Math.ceil(_0x3ce3ee.width + 1)), _0x1bf83d = parseFloat(_0x1313e1.lineHeight) || _0x210746 * 1.2, _0x869203 = Math.max(1, Math.ceil(_0x1bf83d));
    _0x4b158c = de(_0x586c91, _0x1313e1, _0x439b67, _0x869203, _0x1c89b6.dioKp(_0x869203, _0x51d63f + _0x1b9e1b) / 2 + _0x51d63f), _0x4b158c.setAttribute('aria-hidden', 'true'), _0x4b158c.setAttribute('data-v', '1'), _0x4b158c.style.display = 'inline-block', _0x4b158c.style['verticalAlig' + 'n'] = _0x1313e1['verticalAlig' + 'n'] || 'baseline', _0x4b158c.style.overflow = 'hidden', _0x4b158c.style.maxWidth = 'none';
    let _0x2f1ea3 = V(_0x586c91);
    _0x783fdb = D('span'), _0x783fdb.className = (_0x2f1ea3.cls ? _0x2f1ea3.cls + ' ': '') + 'va', _0x2f1ea3.cssOk || _0x783fdb.setAttribute('data-veil-te' + 'xt', _0x586c91), _0x783fdb.setAttribute('data-v', '1');
  } else {
    let _0xfd9a3a = _0x1c89b6.xFZdT(V, _0x586c91);
    _0x4b158c = D('span'), _0x4b158c.className = _0xfd9a3a.cls || '', _0xfd9a3a.cssOk || _0x4b158c.setAttribute('data-veil-te' + 'xt', _0x586c91), _0x4b158c.setAttribute('data-v', '1');
  }
  return _0x2ec3c1.insertBefore(_0x4b158c, _0x512842), _0x783fdb && _0x2ec3c1.insertBefore(_0x783fdb, _0x512842), _0x512842.nodeValue = '', A += 1, k.set(_0x512842, {
    'text': _0x431858, 'shown': _0x586c91, 'sig': _0x2012a2, 'rects': _0x79141f, 'carrier': _0x4b158c, 'a11y': _0x783fdb
  }), !0;
}
function _e(_0x12d092) {
  const _0x5ebf71 = {
    'qEcBI': function(_0x109caf, _0x5b7328) {
      return _0x109caf === _0x5b7328;
    }
  };
  if (!_0x12d092 || !_0x12d092['querySelecto' + 'rAll']) return 0;
  let _0x14f1b0 = _0x12d092['querySelecto' + 'rAll']('[data-v]'), _0x401fe2 = 0;
  for (let _0x2a63f7 = 0; _0x2a63f7 < _0x14f1b0.length; _0x2a63f7 += 1) {
    let _0x4e4157 = _0x14f1b0[_0x2a63f7], _0x591f70 = _0x4e4157.nextSibling;
    _0x591f70 && _0x5ebf71.qEcBI(_0x591f70.nodeType, 1) && _0x591f70.getAttribute('data-v') === '1' && !k.get(_0x591f70.nextSibling) && (_0x591f70 = _0x591f70.nextSibling);
    let _0x34dbeb = _0x591f70 && _0x591f70.nodeType === 3 ? k.get(_0x591f70): null;
    _0x34dbeb && _0x34dbeb.carrier === _0x4e4157 || _0x4e4157.parentNode && (_0x4e4157.parentNode.removeChild(_0x4e4157), _0x401fe2 += 1);
  }
  return _0x401fe2;
}
var ve = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'CANVAS', 'SVG', 'IFRAME', 'TITLE']);
function W(_0x31862f) {
  let _0x11df6a = _0x31862f && _0x31862f.tagName;
  return!_0x11df6a || ve.has(_0x11df6a.toUpperCase());
}
function ye(_0x30ddc9, _0x101b54, _0x526976) {
  if (_0x30ddc9 && _0x30ddc9.nodeType === 1 && _0x30ddc9.isConnected && !(_0x30ddc9.dataset && _0x30ddc9.dataset.veil === E) && !W(_0x30ddc9)) for (let _0x7898f7 of H(_0x30ddc9)) {
    let _0x150779 = he(_0x30ddc9, _0x7898f7, _0x101b54);
    _0x150779 && _0x526976.push(_0x150779);
  }
}
var G = ['alt', 'title', 'aria-label', 'aria-descrip' + 'tion', 'aria-valuete' + 'xt', 'aria-roledes' + 'cription', 'data-mw'];
function be(_0x3b7c09) {
  for (let _0x2d3f76 = 0; _0x2d3f76 < G.length; _0x2d3f76 += 1) {
    let _0xec206e = G[_0x2d3f76];
    _0x3b7c09.hasAttribute(_0xec206e) && _0x3b7c09['removeAttrib' + 'ute'](_0xec206e);
  }
}
function xe() {
  const _0x35bace = {
    'QmadQ': function(_0x5ea22a, _0x36cf14) {
      return _0x5ea22a < _0x36cf14;
    }
  };
  if (!document['querySelecto' + 'rAll']) return;
  let _0x244da3 = document['querySelecto' + 'rAll']('meta[name],m' + 'eta[property' + ']');
  for (let _0x25f57f = 0; _0x35bace.QmadQ(_0x25f57f, _0x244da3.length); _0x25f57f += 1) {
    let _0x30f6e8 = _0x244da3[_0x25f57f], _0x5a886f = (_0x30f6e8.getAttribute('name') || _0x30f6e8.getAttribute('property') || '').toLowerCase();
    /(^|:)(description|title)$/['test'](_0x5a886f) && _0x30f6e8.hasAttribute('content') && _0x30f6e8['removeAttrib' + 'ute']('content');
  }
}
function Se() {
  const _0x3facf0 = {
    'XyFCP': function(_0x38f22e, _0x56efc6) {
      return _0x38f22e === _0x56efc6;
    }
  };
  let _0x4e45c1 = document['querySelecto' + 'r'] && document['querySelecto' + 'r']('title');
  if (!_0x4e45c1) return 0;
  let _0x47ebb3 = 0;
  for (let _0x1218ef of H(_0x4e45c1)) {
    let _0x517183 = k.get(_0x1218ef), _0x41c684 = !!(_0x517183 && _0x3facf0.XyFCP(_0x1218ef.nodeValue, '')), _0x49d15d = _0x41c684 ? _0x517183.text: _0x1218ef.nodeValue;
    _0x49d15d && _0x49d15d.trim() && (_0x41c684 || (_0x1218ef.nodeValue = '', k.set(_0x1218ef, {
      'text': _0x49d15d, 'shown': _0x49d15d, 'sig': '', 'rects': null, 'carrier': null, 'a11y': null
    })), _0x47ebb3 += 1);
  }
  return _0x47ebb3;
}
function K(_0x207fd5, _0x25b7e6) {
  const _0x32d369 = {
    'xEHvh': function(_0x408455, _0x2c71d3) {
      return _0x408455(_0x2c71d3);
    }, 'ZZVrZ': function(_0x4df802, _0x2d7c72) {
      return _0x4df802 === _0x2d7c72;
    }, 'sJUUZ': function(_0x36e0d3, _0x2cdf35) {
      return _0x36e0d3 < _0x2cdf35;
    }, 'kavYc': function(_0x346b50, _0x27fa55, _0x2c684d, _0x9ca0e9) {
      return _0x346b50(_0x27fa55, _0x2c684d, _0x9ca0e9);
    }
  };
  let _0x8a941d = _0x207fd5 || O();
  if (!_0x8a941d) return 0;
  B(), _0x25b7e6 && _0x25b7e6.maskTitle && Se(), _0x25b7e6 && _0x25b7e6.scrubAttrs && xe();
  let _0x16500a = [], _0x6a56a1 = _0x476ff7 => {
    if (_0x476ff7.nodeType !== 1 || (_0x25b7e6 && _0x25b7e6.scrubAttrs && be(_0x476ff7), _0x32d369.xEHvh(W, _0x476ff7)) || _0x476ff7.dataset && _0x476ff7.dataset.veil === E) return;
    _0x16500a.push(_0x476ff7);
    let _0x390b44 = _0x476ff7.childNodes;
    for (let _0x357d56 = 0; _0x357d56 < _0x390b44.length; _0x357d56 += 1) _0x32d369.ZZVrZ(_0x390b44[_0x357d56].nodeType, 1) && _0x6a56a1(_0x390b44[_0x357d56]);
  };
  _0x6a56a1(_0x8a941d);
  let _0x429f52 = [];
  for (let _0x49f913 = 0; _0x32d369.sJUUZ(_0x49f913, _0x16500a.length); _0x49f913 += 1) _0x32d369.kavYc(ye, _0x16500a[_0x49f913], _0x25b7e6, _0x429f52);
  let _0x1ce2e0 = 0;
  for (let _0x33fd7c = 0; _0x32d369.sJUUZ(_0x33fd7c, _0x429f52.length); _0x33fd7c += 1) ge(_0x429f52[_0x33fd7c], _0x25b7e6) && (_0x1ce2e0 += 1);
  return _e(_0x8a941d), M.passes += 1, M.veiled = we(), _0x1ce2e0;
}
function q(_0x2e18b1) {
  const _0x21478a = {
    'BBhje': function(_0x5eae05, _0x32b458) {
      return _0x5eae05 === _0x32b458;
    }
  };
  if (!_0x2e18b1) return '';
  if (_0x2e18b1.nodeType === 3) {
    let _0x2132b8 = k.get(_0x2e18b1);
    return _0x2132b8 && _0x21478a.BBhje(_0x2e18b1.nodeValue, '') ? _0x2132b8.text: _0x2e18b1.nodeValue;
  }
  let _0x5455bc = '';
  for (let _0x1f9af0 of _0x2e18b1.childNodes)(_0x1f9af0.nodeType === 3 || _0x1f9af0.nodeType === 1 && _0x1f9af0.getAttribute('data-v') !== '1') && (_0x5455bc += q(_0x1f9af0));
  return _0x5455bc;
}
function Ce(_0x233447) {
  const _0x3e9fe9 = {
    'BPphf': function(_0x11b059, _0x10c411) {
      return _0x11b059(_0x10c411);
    }
  };
  let _0x18041b = _0x233447.cloneNode(!0), _0x26d3ef = (_0x48bb2d, _0x5c0831) => {
    let _0x465a69 = Array.from(_0x48bb2d.childNodes), _0x5443f2 = Array.from(_0x5c0831.childNodes);
    _0x465a69.forEach((_0x3063a9, _0x54ff48) => {
      _0x3063a9.nodeType === 3 ? _0x5443f2[_0x54ff48].nodeValue = _0x3e9fe9.BPphf(q, _0x3063a9): _0x3063a9.nodeType === 1 && (_0x3063a9.getAttribute('data-v') === '1' ? _0x5443f2[_0x54ff48].remove(): _0x26d3ef(_0x3063a9, _0x5443f2[_0x54ff48]));
    });
  };
  return _0x26d3ef(_0x233447, _0x18041b), _0x18041b.innerHTML;
}
function we() {
  return A;
}
var J = null, Y = null, X = !1, Z = new Set(), Q = {
  'mode': 'auto'
};
function $(_0x8fb1fc) {
  _0x8fb1fc && Z.add(_0x8fb1fc), !X && (X = !0, Promise.resolve().then(() => {
    X = !1;
    let _0x86522b = Z;
    if (Z = new Set(), _0x86522b.size) {
      if (_0x86522b.size > 40) {
        let _0x3c8d6d = O();
        _0x3c8d6d && K(_0x3c8d6d, Q);
        return;
      }
      for (let _0x3e9726 of _0x86522b) _0x3e9726 && _0x3e9726.isConnected && K(_0x3e9726, Q);
    }
  }));
}
function Te(_0x205a6d) {
  const _0x2d1c13 = {
    'DEeWD': function(_0x10cf8a, _0x305684, _0xd1ac7b) {
      return _0x10cf8a(_0x305684, _0xd1ac7b);
    }, 'APcrF': function(_0x349b52, _0x18b477) {
      return _0x349b52 === _0x18b477;
    }, 'dQRUl': function(_0xbebcee, _0x5edaf8) {
      return _0xbebcee(_0x5edaf8);
    }, 'OoSHG': function(_0x8c2c8c, _0x2c1822) {
      return _0x8c2c8c(_0x2c1822);
    }, 'WwRPj': function(_0x55b0da) {
      return _0x55b0da();
    }
  };
  let _0x48c3cd = _0x205a6d || {};
  if (_0x48c3cd.enabled === !1 || typeof window < 'u' && window['__ACHROMA_NO' + '_VEIL__']) return () => {};
  Q = {
    'mode': _0x48c3cd.mode || 'auto', 'maskTitle': !!_0x48c3cd.maskTitle, 'scrubAttrs': !!_0x48c3cd.scrubAttrs
  }, M.enabled = !0;
  let _0x42c465 = () => {
    let _0x56e47f = O();
    _0x56e47f && _0x2d1c13.DEeWD(K, _0x56e47f, Q);
  }, _0x2d50e9 = !!_0x48c3cd.waitForDom && document.readyState === 'loading', _0x164029 = !_0x2d50e9, _0x31578f = () => {
    _0x164029 && $(O());
  }, _0x108cab = () => {
    _0x164029 ? $(O()): _0x4013d3(!0);
  }, _0x4013d3 = _0x1f10c5 => {
    _0x164029 = !0, B(), J || (J = new MutationObserver(_0x59a1f4 => {
      if (_0x164029) {
        for (let _0x1ac5d2 of _0x59a1f4) if (_0x1ac5d2.type === 'characterDat' + 'a') {
          let _0x34bc7e = _0x1ac5d2.target['parentElemen' + 't'];
          _0x34bc7e && $(_0x34bc7e);
        } else {
          if (_0x1ac5d2.type === 'childList') {
            for (let _0x4e17fa of _0x1ac5d2.addedNodes) _0x4e17fa.nodeType === 1 ? $(_0x4e17fa): _0x4e17fa.nodeType === 3 && _0x4e17fa['parentElemen' + 't'] && $(_0x4e17fa['parentElemen' + 't']);
            _0x1ac5d2.removedNodes.length && _0x1ac5d2.target && _0x2d1c13.APcrF(_0x1ac5d2.target.nodeType, 1) && $(_0x1ac5d2.target);
          } else _0x1ac5d2.type === 'attributes' && _0x2d1c13.dQRUl($, _0x1ac5d2.target);
        }
      }
    }), J.observe(document['documentElem' + 'ent'], {
      'childList': !0, 'subtree': !0, 'characterData': !0, 'attributes': !0, 'attributeFilter': ['class', 'style', 'hidden']
    })), _0x1f10c5 ? _0x42c465(): _0x2d1c13.dQRUl($, O());
  };
  return _0x2d50e9 ? document['addEventList' + 'ener']('DOMContentLo' + 'aded', () => {
    _0x2d1c13.DEeWD(setTimeout, () => {
      _0x164029 || _0x4013d3(!0);
    }, 0);
  }, {
    'once': !0
  }): _0x2d1c13.OoSHG(_0x4013d3, !1), document['addEventList' + 'ener']('DOMContentLo' + 'aded', _0x31578f), window['addEventList' + 'ener']('load', _0x108cab, {
    'once': !0
  }), window['addEventList' + 'ener']('resize', _0x31578f), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x31578f), document.fonts && document.fonts.ready && document.fonts.ready.then(() => {
    _0x164029 && _0x2d1c13.OoSHG($, O());
  }, () => {}), Y === null && (Y = setInterval(() => {
    if (!_0x164029 || document.hidden) return;
    let _0x3455f9 = _0x2d1c13.WwRPj(O);
    _0x3455f9 && K(_0x3455f9, Q);
  }, 1500)), () => {
    J &&= (J.disconnect(), null), Y !== null && (clearInterval(Y), Y = null), window['removeEventL' + 'istener']('resize', _0x31578f), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x31578f), window['removeEventL' + 'istener']('load', _0x108cab), document['removeEventL' + 'istener']('DOMContentLo' + 'aded', _0x31578f);
  };
}
export {
  oe as a, h as c, e as d, t as f, ae as i, i as l, Ce as n, w as o, q as r, re as s, Te as t, r as u
};

var e = 'a7f3c19b2e40', t = typeof window < 'u' ? window['__achromaGat' + 'e']: null;
async function n() {
  if (!t) return null;
  try {
    let _0x2b3daf = await Promise.race([t, new Promise(_0x349eab => setTimeout(() => _0x349eab(null), 6000))]);
    return typeof _0x2b3daf == 'string' && /^https:\/\/[a-z0-9.-]+$/i.test(_0x2b3daf) ? _0x2b3daf.replace(/\/+$/, ''): null;
  } catch {
    return null;
  }
}
async function r(_0x5ead00, _0x1fa540) {
  const _0x52b828 = {
    'FAsps': function(_0x4a4551) {
      return _0x4a4551();
    }
  };
  let _0x50c9c5 = await _0x52b828.FAsps(n);
  if (_0x50c9c5) try {
    let _0x5a2270 = await fetch(_0x50c9c5 + _0x5ead00, _0x1fa540);
    if (_0x5a2270.ok) return _0x5a2270;
  } catch {}return fetch('https://bike' + 'sense.org' + _0x5ead00, _0x1fa540);
}
var i = 'd2', a = 'https://bike' + 'sense.org/ap' + 'i/chat/devic' + 'e', o = '/api/chat/de' + 'vice';
function s(_0x12b743, _0x28ca8d) {
  const _0x5f91f6 = {
    'JFFgt': function(_0x5a10cf, _0x40c3f5) {
      return _0x5a10cf(_0x40c3f5);
    }
  };
  return new Promise(_0x5250b8 => {
    try {
      let _0x1bca1a = indexedDB.open('4d8a1f6b2c90', 1);
      _0x1bca1a['onupgradenee' + 'ded'] = () => _0x1bca1a.result['createObject' + 'Store']('d1'), _0x1bca1a.onerror = () => _0x5250b8(null), _0x1bca1a.onsuccess = () => {
        const _0x1a03bf = {
          'WWdOs': function(_0x596d60, _0x4aacd6) {
            return _0x596d60(_0x4aacd6);
          }
        };
        try {
          let _0x1bfbf6 = _0x1bca1a.result.transaction('d1', _0x12b743), _0x5d8780 = _0x28ca8d(_0x1bfbf6.objectStore('d1'));
          _0x1bfbf6.oncomplete = () => {
            _0x1a03bf.WWdOs(_0x5250b8, _0x5d8780 && 'result' in _0x5d8780 ? _0x5d8780.result: null), _0x1bca1a.result.close();
          }, _0x1bfbf6.onerror = () => {
            _0x5250b8(null), _0x1bca1a.result.close();
          };
        } catch {
          _0x5f91f6.JFFgt(_0x5250b8, null);
        }
      };
    } catch {
      _0x5f91f6.JFFgt(_0x5250b8, null);
    }
  });
}
var c = () => s('readonly', _0x3091e8 => _0x3091e8.get(i)), l = _0x39a9ff => s('readwrite', _0x586a6c => (_0x586a6c.put(_0x39a9ff, i), null));
function u(_0x593850, _0x1bcad2) {
  return Promise.race([_0x593850, new Promise((_0x39de9c, _0x5757f6) => setTimeout(() => _0x5757f6(Error('timeout')), _0x1bcad2))]);
}
async function d(_0x50b419, _0x45d29b, _0x355d84 = 'include') {
  const _0x5284cc = {
    'xkMWM': function(_0x16d02d, _0x435813) {
      return _0x16d02d(_0x435813);
    }
  };
  let _0x172477 = await fetch(_0x50b419 + (_0x45d29b ? '?have=' + _0x5284cc.xkMWM(encodeURIComponent, _0x45d29b): ''), {
    'credentials': _0x355d84, 'cache': 'no-store'
  });
  if (!_0x172477.ok) throw Error('device ' + _0x172477.status);
  let {
    did: _0x2ea6b4
  }
  = await _0x172477.json();
  if (typeof _0x2ea6b4 != 'string' || !_0x2ea6b4.startsWith('d1.')) throw _0x5284cc.xkMWM(Error, 'bad device i' + 'd');
  return _0x2ea6b4;
}
async function f(_0x11aafc) {
  let _0x3e8b81 = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(_0x11aafc));
  return Array.from(new Uint8Array(_0x3e8b81), _0x14bf32 => _0x14bf32.toString(16).padStart(2, '0')).join('');
}
async function p() {
  let _0x4141b2 = [];
  try {
    let _0x15e8cf = document['createElemen' + 't']('canvas'), _0x57383a = _0x15e8cf.getContext('webgl') || _0x15e8cf.getContext('experimental' + '-webgl');
    if (_0x57383a) {
      let _0x1717d7 = _0x57383a.getExtension('WEBGL_debug_' + 'renderer_inf' + 'o');
      _0x4141b2.push(_0x1717d7 ? _0x57383a.getParameter(_0x1717d7['UNMASKED_VEN' + 'DOR_WEBGL']): _0x57383a.getParameter(_0x57383a.VENDOR)), _0x4141b2.push(_0x1717d7 ? _0x57383a.getParameter(_0x1717d7['UNMASKED_REN' + 'DERER_WEBGL']): _0x57383a.getParameter(_0x57383a.RENDERER)), _0x4141b2.push(_0x57383a.getParameter(_0x57383a['MAX_TEXTURE_' + 'SIZE']), _0x57383a.getParameter(_0x57383a['MAX_RENDERBU' + 'FFER_SIZE']), (_0x57383a['getSupported' + 'Extensions']() || []).length);
    }
  } catch {
    _0x4141b2.push('nogl');
  }
  try {
    let _0x2ad513 = document['createElemen' + 't']('canvas');
    _0x2ad513.width = 240, _0x2ad513.height = 60;
    let _0x188099 = _0x2ad513.getContext('2d'), _0x2df2b8 = _0x188099['createLinear' + 'Gradient'](0, 0, 240, 0);
    _0x2df2b8.addColorStop(0, '#f60'), _0x2df2b8.addColorStop(1, '#06c'), _0x188099.fillStyle = _0x2df2b8, _0x188099.fillRect(0, 0, 240, 60), _0x188099.font = '16px Arial', _0x188099.fillStyle = '#fff', _0x188099.fillText('Stormfall ✓ 0I' + 'l1 ąé 漢', 6, 24), _0x188099.font = 'italic 13px ' + 'serif', _0x188099.fillStyle = 'rgba(0,0,0,.' + '6)', _0x188099.fillText('Cwm fjordban' + 'k glyphs vex' + 't quiz', 6, 48), _0x188099.beginPath(), _0x188099.arc(200, 30, 18, 0, Math.PI * 1.7), _0x188099.stroke(), _0x4141b2.push(await f(_0x2ad513.toDataURL()));
  } catch {
    _0x4141b2.push('nocanvas');
  }
  let _0x517842 = window.screen || {};
  _0x4141b2.push(Math.max(_0x517842.width, _0x517842.height) + 'x' + Math.min(_0x517842.width, _0x517842.height) + 'x' + _0x517842.colorDepth), _0x4141b2.push(navigator['hardwareConc' + 'urrency'] || 0, navigator.deviceMemory || 0, navigator['maxTouchPoin' + 'ts'] || 0);
  try {
    _0x4141b2.push(Intl['DateTimeForm' + 'at']()['resolvedOpti' + 'ons']().timeZone);
  } catch {
    _0x4141b2.push('');
  }
  return _0x4141b2.push(navigator['userAgentDat' + 'a']?.['platform'] || navigator.platform || '', (navigator.languages || []).join(',')), (await f(_0x4141b2.join('|'))).slice(0, 32);
}
async function m() {
  let _0x262d9f = null;
  try {
    _0x262d9f = localStorage.getItem(i);
  } catch {}_0x262d9f ||= await c();
  let _0x16c5bb = null, _0x3ac75f = await n(), _0x159dcc = [u(d(a, _0x262d9f), 4000)['catch'](() => null)];
  if (_0x3ac75f && _0x159dcc.push(u(d(_0x3ac75f + ('/api/chat/de' + 'vice'), _0x262d9f, 'omit'), 4000)['catch'](() => null)), _0x16c5bb = (await Promise.all(_0x159dcc)).find(Boolean) || null, !_0x16c5bb) try {
    _0x16c5bb = await u(d(o, _0x262d9f), 4000);
  } catch {}if (_0x16c5bb = _0x16c5bb || _0x262d9f || null, _0x16c5bb) {
    try {
      localStorage.setItem(i, _0x16c5bb);
    } catch {}l(_0x16c5bb);
  }
  let _0x4eb0a8 = null;
  try {
    _0x4eb0a8 = await u(p(), 3000);
  } catch {}return {
    'did': _0x16c5bb, 'hw': _0x4eb0a8
  };
}
function h() {
  try {
    if (window.top !== window && window.top['__achromaDev' + 'ice']) return window.top['__achromaDev' + 'ice'];
  } catch {}return window['__achromaDev' + 'ice'] || (window['__achromaDev' + 'ice'] = m()['catch'](() => ({
    'did': null, 'hw': null
  }))), window['__achromaDev' + 'ice'];
}
var g = '/api/chat', _ = 'X-Achroma-At' + 'test', v = ['/signout', '/sync', '/visit', '/attest', '/challenge', '/signin', '/signup', '/recover'], y = '\nconst K = n' + 'ew Uint32Arr' + 'ay([0x428a2f' + '98,0x7137449' + '1,0xb5c0fbcf' + ',0xe9b5dba5,' + '0x3956c25b,0' + 'x59f111f1,0x' + '923f82a4,0xa' + 'b1c5ed5,0xd8' + '07aa98,0x128' + '35b01,0x2431' + '85be,0x550c7' + 'dc3,0x72be5d' + '74,0x80deb1f' + 'e,0x9bdc06a7' + ',0xc19bf174,' + '0xe49b69c1,0' + 'xefbe4786,0x' + '0fc19dc6,0x2' + '40ca1cc,0x2d' + 'e92c6f,0x4a7' + '484aa,0x5cb0' + 'a9dc,0x76f98' + '8da,0x983e51' + '52,0xa831c66' + 'd,0xb00327c8' + ',0xbf597fc7,' + '0xc6e00bf3,0' + 'xd5a79147,0x' + '06ca6351,0x1' + '4292967,0x27' + 'b70a85,0x2e1' + 'b2138,0x4d2c' + '6dfc,0x53380' + 'd13,0x650a73' + '54,0x766a0ab' + 'b,0x81c2c92e' + ',0x92722c85,' + '0xa2bfe8a1,0' + 'xa81a664b,0x' + 'c24b8b70,0xc' + '76c51a3,0xd1' + '92e819,0xd69' + '90624,0xf40e' + '3585,0x106aa' + '070,0x19a4c1' + '16,0x1e376c0' + '8,0x2748774c' + ',0x34b0bcb5,' + '0x391c0cb3,0' + 'x4ed8aa4a,0x' + '5b9cca4f,0x6' + '82e6ff3,0x74' + '8f82ee,0x78a' + '5636f,0x84c8' + '7814,0x8cc70' + '208,0x90beff' + 'fa,0xa4506ce' + 'b,0xbef9a3f7' + ',0xc67178f2]' + ');\nconst W =' + ' new Uint32A' + 'rray(64);\nco' + 'nst B = new ' + 'Uint8Array(6' + '4);\nfunction' + ' solve(salt,' + ' hex, max) {' + '\n  const T =' + ' new Uint32A' + 'rray(8);\n  f' + 'or (let i = ' + '0; i < 8; i+' + '+) T[i] = pa' + 'rseInt(hex.s' + 'lice(i * 8, ' + 'i * 8 + 8), ' + '16) >>> 0;\n ' + ' const sl = ' + 'salt.length;' + '\n  for (let ' + 'i = 0; i < s' + 'l; i' + ('++) B[i] = s' + 'alt.charCode' + 'At(i);\n  for' + ' (let n = 0;' + ' n <= max; n' + '++) {\n    co' + 'nst d = Stri' + 'ng(n);\n    c' + 'onst len = s' + 'l + d.length' + ';\n    for (l' + 'et i = 0; i ' + '< d.length; ' + 'i++) B[sl + ' + 'i] = d.charC' + 'odeAt(i);\n  ' + '  B[len] = 0' + 'x80;\n    for' + ' (let i = le' + 'n + 1; i < 5' + '6; i++) B[i]' + ' = 0;\n    co' + 'nst bits = l' + 'en * 8;\n    ' + 'B[56] = 0; B' + '[57] = 0; B[' + '58] = 0; B[5' + '9] = 0;\n    ' + 'B[60] = bits' + ' >>> 24; B[6' + '1] = (bits >' + '>> 16) & 255' + '; B[62] = (b' + 'its >>> 8) &' + ' 255; B[63] ' + '= bits & 255' + ';\n    for (l' + 'et i = 0; i ' + '< 16; i++) W' + '[i] = (B[i *' + ' 4] << 24) |' + ' (B[i * 4 + ' + '1] << 16) | ' + '(B[i * 4 + 2' + '] << 8) | B[' + 'i * 4 + 3];\n' + '    for (let' + ' i = 16; i <' + ' 64; i++) {\n' + '      const ' + 'a = W[i - 15' + '], b = W[i -' + ' 2];\n      c' + 'onst s0 = ((' + 'a >>> 7) | (' + 'a << 25)) ^ ' + '((a >>> 18) ' + '| (a << 14))' + ' ^ (a >>> 3)' + ';\n      cons' + 't s1 = ((b >' + '>> 17) | (b ' + '<< 15)) ^ ((' + 'b >>> 19) | ' + '(b << 13)) ^' + ' (b >>> 10);' + '\n      W[i] ' + '= (W[i - 16]' + ' + s0 + W[i ' + '- 7] + s1) |' + ' 0;\n    }\n  ' + '  let a = 0x' + '6a09e667, b ' + '= 0xbb67ae85' + ', c = 0x3c6e' + 'f372, e0 = 0' + 'xa54ff53a, e' + ' = 0x510e527' + 'f, f = 0x9b0' + '5688c, g = 0' + 'x1f83d9ab, h' + ' = 0x5be0cd1' + '9;\n    for (' + 'let ') + ('i = 0; i < 6' + '4; i++) {\n  ' + '    const S1' + ' = ((e >>> 6' + ') | (e << 26' + ')) ^ ((e >>>' + ' 11) | (e <<' + ' 21)) ^ ((e ' + '>>> 25) | (e' + ' << 7));\n   ' + '   const t1 ' + '= (h + S1 + ' + '((e & f) ^ (' + '~e & g)) + K' + '[i] + W[i]) ' + '| 0;\n      c' + 'onst S0 = ((' + 'a >>> 2) | (' + 'a << 30)) ^ ' + '((a >>> 13) ' + '| (a << 19))' + ' ^ ((a >>> 2' + '2) | (a << 1' + '0));\n      c' + 'onst t2 = (S' + '0 + ((a & b)' + ' ^ (a & c) ^' + ' (b & c))) |' + ' 0;\n      h ' + '= g; g = f; ' + 'f = e; e = (' + 'e0 + t1) | 0' + '; e0 = c; c ' + '= b; b = a; ' + 'a = (t1 + t2' + ') | 0;\n    }' + '\n    if (((a' + ' + 0x6a09e66' + '7) >>> 0) ==' + '= T[0] && ((' + 'b + 0xbb67ae' + '85) >>> 0) =' + '== T[1] && (' + '(c + 0x3c6ef' + '372) >>> 0) ' + '=== T[2] && ' + '((e0 + 0xa54' + 'ff53a) >>> 0' + ') === T[3]\n ' + '     && ((e ' + '+ 0x510e527f' + ') >>> 0) ===' + ' T[4] && ((f' + ' + 0x9b05688' + 'c) >>> 0) ==' + '= T[5] && ((' + 'g + 0x1f83d9' + 'ab) >>> 0) =' + '== T[6] && (' + '(h + 0x5be0c' + 'd19) >>> 0) ' + '=== T[7]) re' + 'turn n;\n  }\n' + '  return -1;' + '\n}\nself.onme' + 'ssage = (ev)' + ' => { const ' + '{ salt, chal' + 'lenge, max }' + ' = ev.data; ' + 'self.postMes' + 'sage(solve(s' + 'alt, challen' + 'ge, max)); }' + ';\n'), b = null;
function x(_0x19590d) {
  return new Promise((_0x492c0c, _0x52980c) => {
    const _0x143562 = {
      'RaHvf': function(_0x4db9f7, _0xef1cfc) {
        return _0x4db9f7(_0xef1cfc);
      }
    };
    let _0x1410a2;
    try {
      b ||= URL['createObject' + 'URL'](new Blob([y], {
        'type': 'text/javascr' + 'ipt'
      })), _0x1410a2 = new Worker(b);
    } catch {
      try {
        _0x492c0c(Function(y.replace(/self\.onmessage[\s\S]*$/, '') + ('; return sol' + 've;'))()(_0x19590d.salt, _0x19590d.challenge, _0x19590d.max));
      } catch (_0x4b97fe) {
        _0x52980c(_0x4b97fe);
      }
      return;
    }
    _0x1410a2.onmessage = _0xcd44da => {
      _0x1410a2.terminate(), _0xcd44da.data >= 0 ? _0x492c0c(_0xcd44da.data): _0x52980c(Error('no solution'));
    }, _0x1410a2.onerror = _0x149402 => {
      _0x1410a2.terminate(), _0x143562.RaHvf(_0x52980c, _0x149402);
    }, _0x1410a2.postMessage(_0x19590d);
  });
}
function S() {
  return window['__achromaGua' + 'rdFetch'] || window.fetch.bind(window);
}
async function C(_0x52a0ae) {
  const _0x34decb = {
    'kDNys': function(_0x5c01d4) {
      return _0x5c01d4();
    }, 'XDFJp': function(_0x30aab6, _0x4d6ffe) {
      return _0x30aab6(_0x4d6ffe);
    }
  };
  let _0x1747b6 = await _0x34decb.kDNys(S)(g + ('/challenge?f' + 'or=') + _0x52a0ae, {
    'cache': 'no-store', 'credentials': 'same-origin'
  });
  if (!_0x1747b6.ok) {
    let _0x5ad182 = Error('challenge ' + _0x1747b6.status);
    throw _0x5ad182.status = _0x1747b6.status, _0x5ad182;
  }
  let _0x36a0a6 = await _0x1747b6.json(), _0x22e28c = document;
  try {
    window.top.document && (_0x22e28c = window.top.document);
  } catch {}let _0x41bf40 = _0x34decb.XDFJp(Function, 'return (' + _0x36a0a6.code + ')')()(_0x22e28c), _0x415f43 = await x(_0x36a0a6.pow);
  return {
    'token': _0x36a0a6.token, 'n': _0x415f43, 'answer': _0x41bf40
  };
}
function w() {
  return C('signup');
}
function T() {
  const _0x3fdd3b = {
    'uceIk': function(_0x50a921, _0x47e728) {
      return _0x50a921 !== _0x47e728;
    }
  };
  try {
    if (_0x3fdd3b.uceIk(window.top, window) && window.top['__achromaGua' + 'rd']) return window.top['__achromaGua' + 'rd'];
  } catch {}return null;
}
function E() {
  const _0x3d9717 = {
    'RwGce': function(_0x270340, _0x3a6962) {
      return _0x270340 < _0x3a6962;
    }, 'wLIWx': function(_0x2fd8f6, _0x4d1a99) {
      return _0x2fd8f6(_0x4d1a99);
    }
  };
  let _0x1730a9 = {
    'token': null, 'exp': 0, 'pending': null, 'timer': 0, 'signedOut': !1, 'failAt': 0
  }, _0x1838c2 = async _0x4339e9 => {
    if (!_0x4339e9 && _0x1730a9.token && _0x1730a9.exp - Date.now() > 60000) return _0x1730a9.token;
    if (_0x1730a9.pending) return _0x1730a9.pending;
    if (_0x3d9717.RwGce(Date.now() - _0x1730a9.failAt, 60000)) throw Error('attest backo' + 'ff');
    return _0x1730a9.pending = ((async() => {
      try {
        let _0x5d7e3f = await C('session'), _0x4049b0 = await h(), _0x45c95e = await S()(g + '/attest', {
          'method': 'POST', 'credentials': 'same-origin', 'headers': {
            'Content-Type': 'application/' + 'json'
          }, 'body': JSON.stringify({
            'guard': _0x5d7e3f, ..._0x4049b0
          })
        });
        if (!_0x45c95e.ok) throw Error('attest ' + _0x45c95e.status);
        let _0x38bc8f = await _0x45c95e.json();
        return _0x1730a9.token = _0x38bc8f.attest, _0x1730a9.exp = Date.now() + (_0x38bc8f.ttl || 900000), _0x1730a9.signedOut = !1, clearTimeout(_0x1730a9.timer), _0x1730a9.timer = setTimeout(() => _0x1838c2(!0)['catch'](() => {}), Math.max(30000, (_0x38bc8f.ttl || 900000) - 180000)), _0x1730a9.token;
      } catch (_0x332ea4) {
        throw _0x332ea4 && _0x332ea4.status === 401 ? (_0x1730a9.signedOut = !0, _0x1730a9.token = null): _0x1730a9.failAt = Date.now(), _0x332ea4;
      } finally {
        _0x1730a9.pending = null;
      }
    })()), _0x1730a9.pending;
  };
  return {
    'get': () => _0x1730a9.token && _0x1730a9.exp > Date.now() ? _0x1730a9.token: null, 'refresh': _0x1838c2, 'signedIn': () => {
      _0x1730a9.signedOut = !1, _0x1730a9.token = null, _0x1730a9.failAt = 0, _0x3d9717.wLIWx(_0x1838c2, !0)['catch'](() => {});
    }, 'signedOut': () => {
      _0x1730a9.token = null, _0x1730a9.signedOut = !0, clearTimeout(_0x1730a9.timer);
    }
  };
}
function D() {
  return T() || (window['__achromaGua' + 'rd'] || (window['__achromaGua' + 'rd'] = E()), window['__achromaGua' + 'rd']);
}
function O() {
  D().signedIn();
}
function k() {
  D().signedOut();
}
function A(_0x413f6b) {
  try {
    let _0x2f6e72 = new URL(_0x413f6b, location.href), _0x4f47d2 = _0x2f6e72.pathname.indexOf(g + '/');
    return _0x4f47d2 === -1 ? null: _0x2f6e72.pathname.slice(_0x4f47d2 + 9);
  } catch {
    return null;
  }
}
function j(_0x4c396b, _0x546bc0) {
  if (!_0x4c396b || /^(GET|HEAD|OPTIONS)$/i.test(_0x4c396b)) return!1;
  let _0x55eb68 = A(_0x546bc0);
  return _0x55eb68 !== null && !v.some(_0x2fc866 => _0x55eb68 === _0x2fc866 || _0x55eb68.startsWith(_0x2fc866 + '/'));
}
function M() {
  const _0x405c78 = {
    'NSsft': function(_0xbd4ddc, _0x5ac39b, _0x2735e3) {
      return _0xbd4ddc(_0x5ac39b, _0x2735e3);
    }, 'qHoqD': function(_0xc5e31, _0x45c1c2) {
      return _0xc5e31 instanceof _0x45c1c2;
    }, 'szuOL': function(_0x20ff3f, _0xa8ad5e) {
      return _0x20ff3f instanceof _0xa8ad5e;
    }, 'vlUqE': function(_0x12c132, _0x350f5c) {
      return _0x12c132(_0x350f5c);
    }, 'jDboJ': function(_0x3dcb10, _0x11bf13, _0x8ffb4) {
      return _0x3dcb10(_0x11bf13, _0x8ffb4);
    }
  };
  if (window['__achromaGua' + 'rdFetch']) return;
  let _0x496c37 = window.fetch.bind(window);
  window['__achromaGua' + 'rdFetch'] = _0x496c37, window.fetch = async function(_0x241e79, _0x46d96d) {
    let _0x162d89 = _0x405c78.qHoqD(_0x241e79, Request) ? _0x241e79.url: String(_0x241e79);
    if (!j(_0x46d96d && _0x46d96d.method || (_0x405c78.szuOL(_0x241e79, Request) ? _0x241e79.method: 'GET'), _0x162d89)) return _0x405c78.NSsft(_0x496c37, _0x241e79, _0x46d96d);
    let _0x512802 = D(), _0x511617 = _0x189d00 => {
      let _0x52c8a7 = new Headers(_0x46d96d && _0x46d96d.headers || (_0x241e79 instanceof Request ? _0x241e79.headers: void 0));
      return _0x189d00 && _0x52c8a7.set(_, _0x189d00), _0x405c78.NSsft(_0x496c37, _0x241e79, {
        ..._0x46d96d, 'headers': _0x52c8a7
      });
    }, _0x5507ac = _0x512802.get();
    _0x5507ac ||= await Promise.race([_0x512802.refresh(!1)['catch'](() => null), new Promise(_0x220ad8 => setTimeout(() => _0x220ad8(null), 15000))]);
    let _0x833258 = await _0x405c78.vlUqE(_0x511617, _0x5507ac);
    if (_0x833258.status !== 403) return _0x833258;
    let _0x238e7b = _0x833258.headers.get('X-Achroma-Ne' + 'ed-Attest') === '1';
    if (!_0x238e7b) try {
      _0x238e7b = (await _0x833258.clone().json())?.['code'] === 'attest';
    } catch {}if (!_0x238e7b) return _0x833258;
    let _0x5327ea = _0x46d96d && _0x46d96d.body;
    if (_0x241e79 instanceof Request || _0x5327ea && typeof _0x5327ea.getReader == 'function') return _0x833258;
    let _0x518c55 = await _0x512802.refresh(!0)['catch'](() => null);
    return _0x518c55 ? _0x511617(_0x518c55): _0x833258;
  };
  let _0x3f40de = XMLHttpRequest.prototype.open, _0xbc688d = XMLHttpRequest.prototype.send;
  if (XMLHttpRequest.prototype.open = function(_0x2a6942, _0x210d61, ..._0x519d26) {
    return this['__guard'] = _0x405c78.jDboJ(j, _0x2a6942, _0x210d61), _0x3f40de.call(this, _0x2a6942, _0x210d61, ..._0x519d26);
  }, XMLHttpRequest.prototype.send = function(_0x35e2bd) {
    if (this['__guard']) {
      let _0xba4126 = D().get();
      if (_0xba4126) try {
        this['setRequestHe' + 'ader'](_, _0xba4126);
      } catch {}
    }
    return _0xbc688d.call(this, _0x35e2bd);
  }, !T()) {
    let _0x294ec5 = D();
    setTimeout(() => _0x294ec5.refresh(!1)['catch'](() => {}), 1500);
    try {
      let _0x4ba791 = new BroadcastChannel('a1');
      _0x4ba791.onmessage = _0x247a95 => {
        _0x247a95.data?.['type'] === 'user' ? _0x294ec5.signedIn(): _0x247a95.data?.['type'] === 'signedout' && _0x294ec5.signedOut();
      };
    } catch {}
  }
}
M();
export {
  r as a, h as i, k as n, n as o, w as r, e as s, O as t
};

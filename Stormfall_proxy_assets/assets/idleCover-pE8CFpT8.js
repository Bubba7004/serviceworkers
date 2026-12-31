import {
  a as _0x42c112
}
from './mobileNav-BKgLNIF-.js';
var t = 'achroma-sear' + 'ch-engine', n = [{
  'id': 'duckduckgo', 'name': 'DuckDuckGo', 'domain': 'duckduckgo.c' + 'om', 'url': 'https://duck' + 'duckgo.com/?' + 'q='
}, {
  'id': 'google', 'name': 'Google', 'domain': 'google.com', 'url': 'https://www.' + 'google.com/s' + 'earch?q='
}, {
  'id': 'bing', 'name': 'Bing', 'domain': 'bing.com', 'url': 'https://www.' + 'bing.com/sea' + 'rch?q='
}, {
  'id': 'brave', 'name': 'Brave Search', 'domain': 'search.brave' + '.com', 'url': 'https://sear' + 'ch.brave.com' + '/search?q='
}, {
  'id': 'startpage', 'name': 'Startpage', 'domain': 'startpage.co' + 'm', 'url': 'https://www.' + 'startpage.co' + 'm/do/search?' + 'q='
}, {
  'id': 'ecosia', 'name': 'Ecosia', 'domain': 'ecosia.org', 'url': 'https://www.' + 'ecosia.org/s' + 'earch?q='
}], r = 'duckduckgo';
function i() {
  let _0x431099 = r;
  try {
    _0x431099 = localStorage.getItem('achroma-sear' + 'ch-engine') || 'duckduckgo';
  } catch {}return n.find(_0x310af4 => _0x310af4.id === _0x431099) || n[0];
}
function a(_0x1ca771) {
  try {
    localStorage.setItem(t, _0x1ca771);
  } catch {}
}
function o(_0x27d8eb) {
  return i().url + encodeURIComponent(_0x27d8eb);
}
var s = 'achroma-user' + 'scripts', c = 'achroma-us-v' + 'alues:';
function l() {
  try {
    let _0x37709f = JSON.parse(localStorage.getItem(s) || '[]');
    return Array.isArray(_0x37709f) ? _0x37709f: [];
  } catch {
    return[];
  }
}
function u(_0x444f46) {
  try {
    localStorage.setItem(s, JSON.stringify(_0x444f46));
  } catch (_0x546945) {
    throw _0x546945 && (_0x546945.name === 'QuotaExceede' + 'dError' || _0x546945.code === 22) ? Error('Not enough b' + 'rowser stora' + 'ge left for ' + 'this script.' + ' Remove anot' + 'her script (' + 'or clear old' + ' site data) ' + 'and try agai' + 'n.'): _0x546945;
  }
}
var d = new Set(['match', 'include', 'exclude', 'exclude-matc' + 'h', 'require', 'grant', 'connect', 'resource']);
function f(_0x4d4e84) {
  let _0x133040 = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/['exec'](_0x4d4e84);
  if (!_0x133040) return null;
  let _0x2318ea = {};
  for (let _0x51eeaf of _0x133040[1].split('\n')) {
    let _0x49f00d = /^\s*\/\/\s*@([\w:-]+)(?:\s+(.*?))?\s*$/['exec'](_0x51eeaf);
    if (!_0x49f00d) continue;
    let _0x26af8d = _0x49f00d[1].toLowerCase(), _0x563e48 = (_0x49f00d[2] || '').trim();
    d.has(_0x26af8d) ? (_0x2318ea[_0x26af8d] ||= []).push(_0x563e48): _0x26af8d in _0x2318ea || (_0x2318ea[_0x26af8d] = _0x563e48 || !0);
  }
  return _0x2318ea;
}
function p(_0x4ddbda) {
  return _0x4ddbda.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}
function m(_0x24be78, _0x57551f) {
  const _0x455da8 = {
    'ViNDG': function(_0x209424, _0x512314) {
      return _0x209424 === _0x512314;
    }, 'yBRZK': function(_0x406951, _0x4a0f09) {
      return _0x406951 !== _0x4a0f09;
    }, 'JmFkX': function(_0x3d7b4c, _0x18f8f2) {
      return _0x3d7b4c + _0x18f8f2;
    }
  };
  if (_0x455da8.ViNDG(_0x24be78, '<all_urls>')) return /^(https?|file|ftp):/['test'](_0x57551f.protocol);
  let _0x341745 = /^(\*|https?|file|ftp|wss?):\/\/(\*|\*\.[^/*]+|[^/*]+)?(\/.*)$/['exec'](_0x24be78);
  if (!_0x341745) return!0x1;
  let[, _0x563b7e, _0x398038 = '', _0x37c6f9] = _0x341745, _0x4380f2 = _0x57551f['protocol']['slice'](0x0, -0x1);
  if (_0x563b7e === '*' ? !/^(https?)$/['test'](_0x4380f2): _0x563b7e !== _0x4380f2) return!0x1;
  if (_0x398038 && _0x398038 !== '*') {
    if (_0x398038['startsWith']('*.')) {
      let _0x8ad681 = _0x398038['slice'](0x2);
      if (_0x455da8['yBRZK'](_0x57551f['hostname'], _0x8ad681) && !_0x57551f['hostname']['endsWith'](_0x455da8['JmFkX']('.', _0x8ad681))) return!0x1;
    } else {
      if (_0x57551f['hostname'] !== _0x398038) return!0x1;
    }
  }
  return RegExp('^' + _0x37c6f9['split']('*')['map'](p)['join']('.*') + '$')['test'](_0x57551f['pathname'] + _0x57551f['search']);
}
function h(_0x57903a, _0x37e86c) {
  if (_0x57903a === '*') return!0x0;
  let _0x4f73ae = /^\/(.*)\/([a-z]*)$/['exec'](_0x57903a);
  try {
    if (_0x4f73ae) return new RegExp(_0x4f73ae[0x1], _0x4f73ae[0x2]['replace'](/[^gimsuy]/g, ''))['test'](_0x37e86c['href']);
  } catch {
    return!0x1;
  }
  return RegExp('^' + _0x57903a['split']('*')['map'](p)['join']('.*') + '$')['test'](_0x37e86c['href']);
}
function g(_0x768038, _0x2485d6) {
  let _0x388141 = _0x768038['match'] || [], _0x395abf = _0x768038['include'] || [];
  return!(!_0x388141['length'] && !_0x395abf['length'] || !(_0x388141['some'](_0xfc4cd4 => m(_0xfc4cd4, _0x2485d6)) || _0x395abf['some'](_0x6ba070 => h(_0x6ba070, _0x2485d6))) || (_0x768038['exclude-matc' + 'h'] || [])['some'](_0x1efe5d => m(_0x1efe5d, _0x2485d6)) || (_0x768038['exclude'] || [])['some'](_0x42f012 => h(_0x42f012, _0x2485d6)));
}
var _ = [{
  'id': 'builtin-bloo' + 'ket-xgui', 'name': 'Blooket X-GU' + 'I', 'description': 'Cheat\x20menu\x20f' + 'or Blooket (' + 'X-GUI from G' + 'reasy\x20Fork).' + ' Downloads t' + 'he first tim' + 'e you open B' + 'looket.', 'url': 'https://upda' + 'te.greasyfor' + 'k.org/script' + 's/595886/X-G' + 'UI%20CLIENT%' + '20FOR%20BLOO' + 'KET.user.js', 'match': ['*://*.blooke' + 't.com/*', '*://blooket.' + 'com/*'], 'runAt': 'document-end'
}], v = 'achroma-us-b' + 'uiltin-off', y = 'achroma-us-b' + 'uiltin', b = 0x5265c00;
function x() {
  try {
    return JSON['parse'](localStorage['getItem'](v) || '[]');
  } catch {
    return[];
  }
}
function S() {
  const _0x33f88a = {
    'haRWM': function(_0x5810f9) {
      return _0x5810f9();
    }
  };
  let _0x58cf7f = _0x33f88a['haRWM'](x);
  return _['map'](_0x592a26 => ({
    'id': _0x592a26['id'], 'builtin': !0x0, 'enabled': !_0x58cf7f['includes'](_0x592a26['id']), 'meta': {
      'name': _0x592a26['name'], 'description': _0x592a26['description'], 'match': _0x592a26['match'], 'run-at': _0x592a26['runAt']
    }
  }));
}
function ee(_0x109ca0, _0x4fa12f) {
  let _0xe23bcc = x()['filter'](_0x1beba1 => _0x1beba1 !== _0x109ca0);
  _0x4fa12f || _0xe23bcc['push'](_0x109ca0), localStorage['setItem'](v, JSON['stringify'](_0xe23bcc));
}
var C = new Map();
async function w(_0x3991c3) {
  const _0x1502fd = {
    'QYNTN': function(_0x1b9513, _0x172cf0) {
      return _0x1b9513(_0x172cf0);
    }
  };
  let _0x254081 = await fetch(_0x3991c3['url'], {
    'cache': 'no-cache'
  });
  if (!_0x254081['ok']) throw Error('HTTP ' + _0x254081['status']);
  let _0x444886 = await _0x254081['text'](), _0x5ef00a = f(_0x444886) || {}, _0x2f3cec = [];
  for (let _0x26d0ab of _0x5ef00a['require'] || []) {
    let _0x549f09 = await _0x1502fd['QYNTN'](fetch, _0x26d0ab);
    if (!_0x549f09['ok']) throw Error('@require\x20' + _0x26d0ab + ':\x20HTTP\x20' + _0x549f09['status']);
    _0x2f3cec['push']({
      'url': _0x26d0ab, 'code': await _0x549f09['text']()
    });
  }
  return {
    'code': _0x444886, 'requires': _0x2f3cec, 'meta': _0x5ef00a, 'fetched': Date['now']()
  };
}
function te(_0x5b146b) {
  if (C['has'](_0x5b146b['id'])) return C['get'](_0x5b146b['id']);
  let _0x2b77c6 = 'https://achr' + 'oma.invalid/' + 'userscripts/' + _0x5b146b['id'], _0x5255b5 = ((async() => {
    let _0x30f58e = null;
    try {
      _0x30f58e = await caches['open'](y);
    } catch {}let _0x54c28b = _0x30f58e ? await _0x30f58e['match'](_0x2b77c6)['then'](_0x75c63a => _0x75c63a ? _0x75c63a['json'](): null)['catch'](() => null): null, _0x352344 = _0x4c04cb => _0x30f58e?.['put'](_0x2b77c6, new Response(JSON['stringify'](_0x4c04cb), {
      'headers': {
        'content-type': 'application/' + 'json'
      }
    }))['catch'](() => {});
    if (_0x54c28b?.['code']) return Date['now']() - (_0x54c28b['fetched'] || 0x0) > b && w(_0x5b146b)['then'](_0x3c1d38 => {
      _0x352344(_0x3c1d38), C['set'](_0x5b146b['id'], Promise['resolve'](_0x3c1d38));
    })['catch'](() => {}), _0x54c28b;
    let _0x29a3a8 = await w(_0x5b146b);
    return _0x352344(_0x29a3a8), _0x29a3a8;
  })());
  return _0x5255b5['catch'](() => C['delete'](_0x5b146b['id'])), C['set'](_0x5b146b['id'], _0x5255b5), _0x5255b5;
}
function ne(_0x58fe00, _0x390749, _0x54268b) {
  const _0x25c2a2 = {
    'XRLAu': function(_0x2e6b94) {
      return _0x2e6b94();
    }, 'yzBRr': function(_0x1fd60a) {
      return _0x1fd60a();
    }, 'Oamyh': function(_0x41ac3f, _0x4b11e9) {
      return _0x41ac3f(_0x4b11e9);
    }, 'TjDEM': function(_0x146e71, _0xb4b905) {
      return _0x146e71(_0xb4b905);
    }, 'fQLxa': function(_0x2ff064, _0x592fd7) {
      return _0x2ff064(_0x592fd7);
    }, 'hTLSS': function(_0x299dc7, _0x212f3a) {
      return _0x299dc7(_0x212f3a);
    }, 'cKZrE': function(_0x5edaa0, _0x2a798d) {
      return _0x5edaa0 + _0x2a798d;
    }, 'xBaCr': function(_0xc07f22, _0x452330) {
      return _0xc07f22(_0x452330);
    }
  };
  let _0x1f3566 = _0x25c2a2['cKZrE'](c, _0x58fe00['id']), _0x3f88e8 = () => {
    try {
      return JSON['parse'](localStorage['getItem'](_0x1f3566) || '{}');
    } catch {
      return {};
    }
  }, _0x3028a1 = _0x4d5b42 => {
    try {
      localStorage['setItem'](_0x1f3566, JSON['stringify'](_0x4d5b42));
    } catch {}
  }, _0x2b1991 = () => {
    try {
      return String(_0x54268b['url']);
    } catch {
      return '';
    }
  }, _0x10a55e = {
    'script': {
      ..._0x58fe00['meta'], 'name': _0x58fe00['meta']['name'], 'version': _0x58fe00['meta']['version'] || ''
    }, 'scriptHandler': 'achroma', 'version': '1.0', 'scriptMetaStr': (/\/\/\s*==UserScript==[\s\S]*?\/\/\s*==\/UserScript==/['exec'](_0x58fe00['code']) || [''])[0x0]
  }, _0x90f3bd = (_0x10e662, _0x34f11e) => {
    let _0x9a19c7 = _0x25c2a2['XRLAu'](_0x3f88e8);
    return Object['prototype']['hasOwnProper' + 'ty']['call'](_0x9a19c7, _0x10e662) ? _0x9a19c7[_0x10e662]: _0x34f11e;
  }, _0x4d71b8 = (_0x3e7d21, _0x327ae5) => {
    let _0x4c88c9 = _0x25c2a2['yzBRr'](_0x3f88e8);
    _0x4c88c9[_0x3e7d21] = _0x327ae5, _0x25c2a2['Oamyh'](_0x3028a1, _0x4c88c9);
  }, _0x2fcbcb = _0x3b3d6c => {
    let _0x2e83a1 = _0x3f88e8();
    delete _0x2e83a1[_0x3b3d6c], _0x25c2a2['TjDEM'](_0x3028a1, _0x2e83a1);
  }, _0x185274 = () => Object['keys'](_0x3f88e8()), _0x3ed31c = _0x4f3eea => {
    let _0x57a15a = _0x390749['document'], _0x5982aa = _0x57a15a['createElemen' + 't']('style');
    return _0x5982aa['textContent'] = String(_0x4f3eea), (_0x57a15a['head'] || _0x57a15a['documentElem' + 'ent'])['appendChild'](_0x5982aa), _0x5982aa;
  }, _0x37aaaa = (_0x38f364 = {}) => {
    const _0x1fa57b = {
      'vwdBh': function(_0x24607a, _0x4f6e33, _0x4558e7) {
        return _0x24607a(_0x4f6e33, _0x4558e7);
      }, 'OkdbQ': function(_0x2d0e22, _0x2c342d) {
        return _0x2d0e22(_0x2c342d);
      }, 'icqnC': function(_0xfaaf75, _0x1a4253, _0x3798c8) {
        return _0xfaaf75(_0x1a4253, _0x3798c8);
      }
    };
    let _0x3b429e = new AbortController(), _0x491f72 = (_0x3ea995, _0x12fbd1) => {
      try {
        typeof _0x3ea995 == 'function' && _0x25c2a2['fQLxa'](_0x3ea995, _0x12fbd1);
      } catch (_0x30e022) {
        console['error']('[userscript]', _0x30e022);
      }
    }, _0x5e764d = _0x38f364['timeout'] ? setTimeout(() => {
      _0x3b429e['abort'](), _0x491f72(_0x38f364['ontimeout'], {});
    }, _0x38f364['timeout']): null;
    return _0x390749['fetch'](_0x38f364['url'], {
      'method': _0x38f364['method'] || 'GET', 'headers': _0x38f364['headers'] || {}, 'body': _0x38f364['data'], 'signal': _0x3b429e['signal'], 'credentials': _0x38f364['anonymous'] ? 'omit': 'include'
    })['then'](async _0x5bad4f => {
      _0x5e764d && _0x25c2a2['fQLxa'](clearTimeout, _0x5e764d);
      let _0x46be7b = (_0x38f364['responseType'] || '')['toLowerCase'](), _0x6ee1b3, _0x36686b = '';
      if (_0x46be7b === 'arraybuffer') _0x6ee1b3 = await _0x5bad4f['arrayBuffer']();
      else {
        if (_0x46be7b === 'blob') _0x6ee1b3 = await _0x5bad4f['blob']();
        else {
          if (_0x36686b = await _0x5bad4f['text'](), _0x46be7b === 'json') try {
            _0x6ee1b3 = JSON['parse'](_0x36686b);
          } catch {
            _0x6ee1b3 = null;
          } else _0x6ee1b3 = _0x36686b;
        }
      }
      let _0x2c85a7 = [..._0x5bad4f['headers']]['map'](([_0x324b89, _0x2d9610]) => _0x324b89 + ':\x20' + _0x2d9610)['join']('\x0d\x0a'), _0x20d2b1 = {
        'status': _0x5bad4f['status'], 'statusText': _0x5bad4f['statusText'], 'readyState': 0x4, 'finalUrl': _0x5bad4f['url'] || _0x38f364['url'], 'responseHeaders': _0x2c85a7, 'response': _0x6ee1b3, 'responseText': _0x36686b
      };
      _0x491f72(_0x38f364['onload'], _0x20d2b1), _0x491f72(_0x38f364['onloadend'], _0x20d2b1);
    })['catch'](_0x52acfa => {
      _0x5e764d && clearTimeout(_0x5e764d), _0x52acfa?.['name'] !== 'AbortError' && (_0x1fa57b['vwdBh'](_0x491f72, _0x38f364['onerror'], {
        'error': _0x1fa57b['OkdbQ'](String, _0x52acfa), 'status': 0x0
      }), _0x1fa57b['icqnC'](_0x491f72, _0x38f364['onloadend'], {
        'error': String(_0x52acfa), 'status': 0x0
      }));
    }), {
      'abort': () => _0x3b429e['abort']()
    };
  }, _0x284aba = _0x392a21 => {
    navigator['clipboard']?.['writeText'](_0x25c2a2['hTLSS'](String, _0x392a21))['catch'](() => {});
  }, _0x1f8cdc = _0x349934 => {
    try {
      window['__achromaShe' + 'll']?.['openUrl']?.(new URL(_0x349934, _0x25c2a2['XRLAu'](_0x2b1991))['href']);
    } catch {}return {
      'close'() {}
    };
  }, _0x44b486 = (_0x263735, _0x3cb118) => {
    let _0x32947d = typeof _0x263735 == 'string' ? {
      'text': _0x263735, 'title': _0x3cb118
    }
    : _0x263735 || {};
    window['achromaNotif' + 'y']?.({
      'title': _0x32947d['title'] || _0x58fe00['meta']['name'], 'body': _0x32947d['text'] || '', 'icon': 'puzzle', 'label': 'Userscript'
    });
  }, _0x531c29 = (..._0x538cfd) => console['log']('[' + _0x58fe00['meta']['name'] + ']', ..._0x538cfd), _0x3da2ee = _0x363a07 => _0x58fe00['resources']?.[_0x363a07]?.['text'] ?? null, _0x405953 = _0x21e81c => {
    let _0x52e563 = _0x58fe00['resources']?.[_0x21e81c];
    return _0x52e563 ? 'data:' + _0x52e563['type']['split'](';')[0x0] + (';charset=utf' + '-8,') + encodeURIComponent(_0x52e563['text']): null;
  }, _0x554d61 = _0x50bb3b => (..._0x1076f5) => Promise['resolve']()['then'](() => _0x50bb3b(..._0x1076f5));
  return {
    'GM': {
      'info': _0x10a55e, 'getValue': _0x554d61(_0x90f3bd), 'setValue': _0x554d61(_0x4d71b8), 'deleteValue': _0x554d61(_0x2fcbcb), 'listValues': _0x554d61(_0x185274), 'addStyle': _0x554d61(_0x3ed31c), 'setClipboard': _0x25c2a2['xBaCr'](_0x554d61, _0x284aba), 'openInTab': _0x554d61(_0x1f8cdc), 'notification': _0x554d61(_0x44b486), 'getResourceText': _0x554d61(_0x3da2ee), 'getResourceUrl': _0x554d61(_0x405953), 'xmlHttpRequest': _0x37aaaa
    }, 'GM_info': _0x10a55e, 'GM_getValue': _0x90f3bd, 'GM_setValue': _0x4d71b8, 'GM_deleteValue': _0x2fcbcb, 'GM_listValues': _0x185274, 'GM_addStyle': _0x3ed31c, 'GM_xmlhttpRequest': _0x37aaaa, 'GM_setClipboard': _0x284aba, 'GM_openInTab': _0x1f8cdc, 'GM_notification': _0x44b486, 'GM_log': _0x531c29, 'GM_getResourceText': _0x3da2ee, 'GM_getResourceURL': _0x405953, 'unsafeWindow': _0x390749
  };
}
var T = ['GM', 'GM_info', 'GM_getValue', 'GM_setValue', 'GM_deleteVal' + 'ue', 'GM_listValue' + 's', 'GM_addStyle', 'GM_xmlhttpRe' + 'quest', 'GM_setClipbo' + 'ard', 'GM_openInTab', 'GM_notificat' + 'ion', 'GM_log', 'GM_getResour' + 'ceText', 'GM_getResour' + 'ceURL', 'unsafeWindow'];
function E(_0x3903bf, _0x25fe4f, _0x314eff) {
  let _0xb24887 = _0x25fe4f['document'], _0x1fe100 = '__achromaUS_' + Math['random']()['toString'](0x24)['slice'](0x2);
  Object['defineProper' + 'ty'](_0x25fe4f, _0x1fe100, {
    'value': ne(_0x3903bf, _0x25fe4f, _0x314eff), 'configurable': !0x0
  });
  let _0x25e3f5 = [...(_0x3903bf['requires'] || [])['map'](_0xfe5a56 => _0xfe5a56['code']), _0x3903bf['code']]['join']('\x0a;\x0a'), _0x50a4e7 = '(function(){' + 'var __a=wind' + 'ow[' + JSON['stringify'](_0x1fe100) + ('];delete win' + 'dow[') + JSON['stringify'](_0x1fe100) + '];(function(' + T['join'](',') + '){\n' + _0x25e3f5 + ('\x0a}).call(win' + 'dow,') + T['map'](_0x3b775a => '__a.' + _0x3b775a)['join'](',') + (');})();\n//# ' + 'sourceURL=us' + 'erscript:') + encodeURIComponent(_0x3903bf['meta']['name']), _0x5101e8 = _0xb24887['createElemen' + 't']('script');
  _0x5101e8['textContent'] = _0x50a4e7, (_0xb24887['head'] || _0xb24887['documentElem' + 'ent'])['appendChild'](_0x5101e8), _0x5101e8['remove']();
}
function D(_0x53ab32, _0x1e27bc, _0x59e51e) {
  const _0x180ac6 = {
    'DZhzv': function(_0x174f55) {
      return _0x174f55();
    }
  };
  let _0x219c05 = _0x53ab32['document'];
  if (_0x1e27bc === 'document-sta' + 'rt') {
    _0x180ac6['DZhzv'](_0x59e51e);
    return;
  }
  let _0x4ef4c6 = () => _0x1e27bc === 'document-idl' + 'e' ? setTimeout(_0x59e51e, 0x0): _0x59e51e();
  _0x219c05['readyState'] === 'loading' ? _0x219c05['addEventList' + 'ener']('DOMContentLo' + 'aded', _0x4ef4c6, {
    'once': !0x0
  }): _0x180ac6['DZhzv'](_0x4ef4c6);
}
function re() {
  const _0x1edfba = {
    'KItzL': function(_0x2d44ae, _0x1735b8) {
      return _0x2d44ae(_0x1735b8);
    }, 'uytdG': function(_0x1815e8, _0x27d1e1) {
      return _0x1815e8(_0x27d1e1);
    }
  };
  let {
    ManagedPlugin: _0x2d48ec
  }
  = window['$netCtl'];
  class _0x4ba080 extends _0x2d48ec {
    constructor() {
      super('achroma-user' + 'scripts', []);
    }
    ['install'](_0xfc754f) {
      super['install'](_0xfc754f), this['tap'](_0xfc754f['hooks']['init']['post'], _0x3dd38f => {
        if (!_0x3dd38f?.['window']) return;
        let _0x38c687;
        try {
          _0x38c687 = new URL(_0x1edfba['KItzL'](String, _0x3dd38f['client']['url']));
        } catch {
          return;
        }
        for (let _0x192d49 of S()) {
          if (!_0x192d49['enabled'] || !_0x3dd38f['isTopLevel'] && _0x192d49['meta']['noframes'] || !g(_0x192d49['meta'], _0x38c687)) continue;
          let _0xc4d3c5 = _['find'](_0x4d00cf => _0x4d00cf['id'] === _0x192d49['id']);
          _0x1edfba['uytdG'](te, _0xc4d3c5)['then'](_0x29fef4 => {
            let _0x221804 = {
              'id': _0x192d49['id'], 'code': _0x29fef4['code'], 'requires': _0x29fef4['requires'], 'resources': {}, 'meta': {
                ..._0x29fef4['meta'], 'name': _0x192d49['meta']['name']
              }
            };
            D(_0x3dd38f['window'], _0xc4d3c5['runAt'], () => {
              try {
                E(_0x221804, _0x3dd38f['window'], _0x3dd38f['client']);
              } catch (_0x213100) {
                console['error']('[userscript\x20' + _0x192d49['meta']['name'] + ']', _0x213100);
              }
            });
          })['catch'](_0x58c489 => console['warn']('[userscript\x20' + _0x192d49['meta']['name'] + (']\x20couldn\x27t\x20d' + 'ownload\x20it'), _0x58c489));
        }
        for (let _0x28e954 of l()) {
          if (!_0x28e954['enabled'] || !_0x28e954['meta'] || !_0x3dd38f['isTopLevel'] && _0x28e954['meta']['noframes'] || !g(_0x28e954['meta'], _0x38c687)) continue;
          let _0x479d7f = ['document-sta' + 'rt', 'document-end', 'document-idl' + 'e']['includes'](_0x28e954['meta']['run-at']) ? _0x28e954['meta']['run-at']: 'document-idl' + 'e';
          D(_0x3dd38f['window'], _0x479d7f, () => {
            try {
              E(_0x28e954, _0x3dd38f['window'], _0x3dd38f['client']);
            } catch (_0x42364d) {
              console['error']('[userscript ' + _0x28e954['meta']['name'] + ']', _0x42364d);
            }
          });
        }
      });
    }
  }
  return new _0x4ba080();
}
var ie = Number(navigator['hardwareConc' + 'urrency']) || 0x8, ae = Number(navigator['deviceMemory']) || 0x8, O = ie <= 0x4 || ae <= 0x4, k;
function oe() {
  if (k !== void 0x0) return k;
  try {
    let _0xafeeb7 = document['createElemen' + 't']('canvas'), _0x519f3f = _0xafeeb7['getContext']('webgl2') || _0xafeeb7['getContext']('webgl');
    if (!_0x519f3f) return k = !0x0, k;
    let _0x46f0f4 = '';
    try {
      let _0x27d2c7 = _0x519f3f['getExtension']('WEBGL_debug_' + 'renderer_inf' + 'o');
      _0x46f0f4 = String(_0x27d2c7 && _0x519f3f['getParameter'](_0x27d2c7['UNMASKED_REN' + 'DERER_WEBGL']) || _0x519f3f['getParameter'](_0x519f3f['RENDERER']) || '');
    } catch {}k = /swiftshader|llvmpipe|softpipe|software|basic render/i['test'](_0x46f0f4);
    let _0x54c393 = _0x519f3f['getExtension']('WEBGL_lose_c' + 'ontext');
    _0x54c393 && _0x54c393['loseContext']();
  } catch {
    k = !0x0;
  }
  return k;
}
var A = 'achroma-side' + 'bar-layout', se = [{
  'id': 'classic', 'name': 'Classic'
}, {
  'id': 'compact', 'name': 'Compact'
}], j = 'achroma-side' + 'bar-layout-c' + 'hange', M = 'achroma-coll' + 'apsed-widget' + 's';
try {
  let e = new Set(JSON['parse'](localStorage['getItem'](M) || '[]'));
  e['has']('nav-grid') && !localStorage['getItem']('achroma-side' + 'bar-layout') && localStorage['setItem'](A, 'compact'), (e['has']('nav-grid') || e['has']('shortcuts')) && (e['delete']('nav-grid'), e['delete']('shortcuts'), localStorage['setItem'](M, JSON['stringify']([...e])));
} catch {}function ce() {
  try {
    return localStorage['getItem']('achroma-side' + 'bar-layout') === 'compact' ? 'compact': 'classic';
  } catch {
    return 'classic';
  }
}
function le() {
  try {
    return!!localStorage['getItem'](A);
  } catch {
    return!0x0;
  }
}
function ue(_0x2ad25f) {
  try {
    localStorage['setItem'](A, _0x2ad25f);
  } catch {}window['dispatchEven' + 't'](new Event(j));
}
function de(_0x47a7f6) {
  let _0x36ad73 = _0x299f75 => {
    (_0x299f75['key'] === 'achroma-side' + 'bar-layout' || _0x299f75['key'] === null) && _0x47a7f6();
  };
  return window['addEventList' + 'ener'](j, _0x47a7f6), window['addEventList' + 'ener']('storage', _0x36ad73), () => {
    window['removeEventL' + 'istener'](j, _0x47a7f6), window['removeEventL' + 'istener']('storage', _0x36ad73);
  };
}
var N = 'achroma-them' + 'e', fe = '../bg/defaul' + 't.mp4?v=3', pe = _0x42c112() || O, P = [{
  'id': 'default', 'name': 'Default', 'swatch': 'linear-gradi' + 'ent(135deg, ' + '#8b5cf6, #3b' + '82f6)'
}, {
  'id': 'black', 'name': 'Black', 'swatch': '#000'
}, {
  'id': 'white', 'name': 'White', 'swatch': '#e5e5e5'
}, {
  'id': 'red', 'name': 'Red', 'swatch': '#ef4444'
}, {
  'id': 'orange', 'name': 'Orange', 'swatch': '#f97316'
}, {
  'id': 'yellow', 'name': 'Yellow', 'swatch': '#facc15'
}, {
  'id': 'green', 'name': 'Green', 'swatch': '#22c55e'
}, {
  'id': 'teal', 'name': 'Teal', 'swatch': '#14b8a6'
}, {
  'id': 'blue', 'name': 'Blue', 'swatch': '#3b82f6'
}, {
  'id': 'purple', 'name': 'Purple', 'swatch': '#8b5cf6'
}, {
  'id': 'pink', 'name': 'Pink', 'swatch': '#ec4899'
}], me = 'default';
function F() {
  let _0x47be67 = me;
  try {
    _0x47be67 = localStorage['getItem']('achroma-them' + 'e') || 'default';
  } catch {}return P['find'](_0x18bdc0 => _0x18bdc0['id'] === _0x47be67) || P[0x0];
}
function he(_0x289108) {
  try {
    localStorage['setItem'](N, _0x289108);
  } catch {}
}
function ge(_0x4659d1 = F()) {
  const _0x223d81 = {
    'FlEUz': function(_0x28cb06, _0x5dd7a5) {
      return _0x28cb06 === _0x5dd7a5;
    }, 'fQnRC': 'default'
  };
  return _0x223d81['FlEUz'](_0x4659d1['id'], _0x223d81['fQnRC']) ? pe ? '../bg/defaul' + 't-small.mp4': fe: '../bg/' + _0x4659d1['id'] + '.mp4';
}
var _e = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAUck' + 'lEQVR4nO2b25' + 'LkRpKeP/cIIE' + '+VdWiSzdOKJu' + '2lVrYXq3fSw0' + 'mPIpPpanQhMx' + '1Gwx1yyO6urq' + 'w8AYhw10UEkK' + 'jqYje5HLM1mT' + 'bMshJAAojwP/' + 'zwu0cU/Ev7/7' + 'uJ+38M8AfhD/' + '9N2fykPNwHzs' + 'fAYtCHvcvNlf' + 'j793C7Df7PPd' + 'hf0+7rtzxmub' + '2Fh73LTRJn1R' + 'jLdeb+LvPFa+' + 'Pv/q3B37n4//' + 'gPN3Q/Rey+YX' + 'i/xIc1fl5jaX' + 'EyCzGIIZoJYi' + 'QYcGl+xwCHF6' + '/O3ph+28ue3x' + '6jOIBkUzwEzD' + 'U2kjHpLK6O7o' + 'vjUpfnHXdDDq' + '9T5PTDFwz7Bd' + '6vcbvO3r/Ch1' + 'fmeat4NJOs2A' + 'CSsiuqiDnyG+' + 'X+haaQbSa18t' + 'E3G1j9Hm+HcD' + 'l0c3NxBVwliq' + 'UGJViW5MRHHf' + 'I71/7dEHS39N' + 'PR5IcuJnv4N/' + 'h5Ld5tkfRZwL' + '5MZl8rdgfeIp' + 'JUpHNkCGIgLv' + 'I7ANDnZ/pMIn' + 't6/5NTAUUuID' + 'kYF8tU3M3MVQ' + 'Hzxo0FEEWkx9' + 'M9yg9m/MXz8N' + 'bl+Kg2HKPkx3' + '+Hp7X4cI0Pn2' + 'cfvob8Ddidam' + '5BEk6vyKDgGA' + 'r2T9cAn0MglP' + 'HL5fxZe4YHju' + 'DMMZALBCIeRM' + '0dAW8QaR2PuP' + 'Tu8d4tfykMP4' + 'jJG1XfkcMxej' + '7+g2BL97SBdO' + 'uWPhfS5+52E4' + 'OpGa7CgJBwd8' + 'T1r2UARYzx47' + 'PjSbqnGiOAy1' + 'O87HJiDhDMcX' + 'EkmtNEFRkME2' + 'zrHtci3OL+3t' + 'NwQPUcsfPfOx' + 'Yht2Art3SFpE' + '2Mpqij6oLTYr' + 'Tgjvg4bb8g0L' + 'Pfnt/q+uzCXG' + 'B5+ow/+31+z/' + 'i7XJ5R0eIHEF' + 'GBGMvzgmifbO' + 'u4Cr4W0y/cQ+' + '8mKbr1f1vemh' + 'VMIQc8Bc+G5D' + 'oSEfA6Gvc6sJ' + 'dA+BQAAv5cqZ' + '8JhHwUAJ8BII' + 'DNAcFxF8Gl4F' + 'THag' + ('i4BsQ37r50Vw' + 'MzEI9Nm6/Ay8' + 'Dc8Gy4GTnbNH' + 'SX4nl8fKe/bA' + 'MviP8hHh88O3' + 'vKi01/AMRHnh' + '/Px78igpTJQt' + 'y9TJyggohI1C' + 'BRZVQcIdLk0r' + 'MVUMQNccccMR' + 'fPiJgrGSUjJA' + 'RzLWCMIkxm6d' + 'PAR4v2mRAyDv' + 'iJI5+rveMul2' + 'deBKAo9dS/je' + '9zFIgCASPgKC' + 'ah6L2oOkENCV' + 'IcizqgRPIIQN' + 'UCHKQgaYgMFu' + 'gJdB7pPNB5IH' + 'kgz1RTBNTHIc' + 'mTcY/CyGWOnn' + 'w/vdeLI6sPvQ' + 'iEX/owl+oUnY' + 'ATxViosyCz0E' + 'wrGRGTIAUcGT' + 'XdLoBHP2cQRx' + 'wQn+zGXUgeOX' + 'vkkBsO3nDILQ' + 'eP9BYZLq+kdF' + 'ACkiNPZv1yLB' + 'Nkcyv2mT/xCs' + 'JccB/VqQ6vXB' + 'SMattWAGjEaS' + 'WxCZm1JK5CYh' + 'MGVDJRcgHWyk' + 'Q7VsOrE7vBso' + 'qjAoqLIhhIcq' + 'F35Zgiu9zyPi' + '94yEt2ueVoDQ' + 'NhUt9fB4AXAa' + '3APwo++tbRJo' + 'sCXsziYwBkF9' + 'wFFaeRIvh1GL' + 'gJPdaAuBODEz' + 'FUHAQ3dwz3go' + 'UQ8QIkjqiWt6' + 'uXeJxMpfPoB2' + 't5n5e8TWvu84' + 'JdXtB7qA9CFC' + 'eIIThWbfipEK' + 'N6G2a5fLvNhB' + 'NUBBVFUFTkYi' + 'J+AavIYOBKBp' + 'KVvlSchWa22t' + 'NX/9SosVQjeR' + 'YQl+peFfcaOR' + 'wgIqLuiMjouc' + 'qIDMgonQU55I' + 'ZdbrkflvycVz' + 'ykBWePMwCMko' + 'NcnNgIwOTjHb' + 'JnzDLZngNQYr' + 'iKoARU5eLozK' + 'pVOuqV97mQHF' + 'LtK+AsNXEOCg' + '4NxloTV5rIWn' + 'zZzPRkcsaIR5' + 'AgY1iQyWPN/I' + 'DSeeBkDXtr2O' + 'UF7/OCszXkOk' + '9RbNIAr4xMZp' + 'ZeZu8Zg5N5P6' + 'Pfsem8HM58Eh' + 'Qz82JK2YTBBX' + 'evACjgrDRzHQ' + 'c61wLQ6HTHYF' + 'G1S7wYbXySWT' + 'xro6NJKIMpnQ' + 'XOFjhZ5GRxBk' + 'AmysiQhVxnzM' + 'wmCwsSaELDIr' + 'QsQksTmsLcgG' + 'yZIQ') + ('2c05ku9fS5J+' + 'dEIfVCEEWQCQ' + 'DDSc8AcJyVBT' + 'orY02mWDGYj7' + 'b4dFqYjid/U9' + 'XMXMhVI8q3FA' + 'AcEAUxVAREye' + '5kz/Qpkz0hCK' + 'sYWbVLrpe33K' + '5uuGo3LMICgC' + '51PJ733J/ueX' + 'e6Z0gdp2HA3Q' + 'gSaYISdaTQRn' + 'YnuTCM48NJdc' + 'ZzHZePav4SYZ' + '1NeXSf31N0sg' + 'g/xvPxhmJ/Um' + 'dB5rEKq0SkOi' + '6BZJlsA8kSQZ' + 'UgwlW75surz/' + 'nm+mu+WH/Gpt' + '0AsO/2vDm85f' + 'uHyJB7Dv0e90' + 'SyjKiDB5SIil' + 'ciVJne6L2nz5' + 'Pp+8XawpzExf' + 'nFy1MyOyohrj' + 'IrIrk6vYxQ7K' + '4RI1b2NXI7w2' + 'jEUYVliNwuVn' + 'y5vuG769f867' + 'tv+Xr7FdeLLQ' + 'C78yM/tCvUE0' + 'Pacx525HSkS0' + 'YQr/2V97sYQo' + 'Yp8JYoVCKRTy' + 'FZZ2N5Lvy8RT' + '7RpHalWKWYRd' + 'gxBghehTcUw1' + '0JQKtObCJRFm' + 'wXV3x59Rn/6v' + 'o1312/5rub13' + 'x99foCQLuiES' + 'PnI33ek/OZBu' + 'Ox25MsFR9Cqr' + 'M8slUmMedjKh' + 'NFpWmfbi9owE' + 'ttVLkR8wu6U0' + 'duZLfpalRl0S' + 'zZtld8sXnF19' + 'uv+O7mG766es' + '2r1S3Xiw3SlH' + 'LWtW/o8y3n4U' + 't66xB3liHy8+' + 'Etu/Oec+rIln' + 'DLdQyFMyiXyD' + '1X/4uJfBqE6F' + 'PqOL+9cuzJzE' + 'fsR4c4RSdcym' + '/ZKfEdUIEmtF' + 'y1V7zevObbm6' + '/49vprvt5+xd' + '3qjmVcITUCFO' + 'anLOKKu/UdvQ' + '3gStCISMRc6H' + 'Ois56cc1XzOI' + '3R3Wu0ukzLqP' + 'hTWjHmDE9kK/' + 'LG6c4XoZLqZa' + 'vAPtHp8mHMzA' + 'ow2YqHDqoIgU' + 'Vcsl1suVu94m' + '71iu3imkWzRC' + 'WQzQg5VIJkqA' + 'aWccX18oYuDZ' + 'yGjt35wP1ph0' + 'ggmZEtl9xHR6' + 'I1j1Yffj6h1k' + 'UDPn3Lr28f9P' + 'nRAcyJkUyXPn' + 'jPPK/43SP8sD' + '3TgOdUjQldXv' + 'h4DZk1cE7ERk' + 'UxM8') + ('7pzO78yLvjPa' + 'u4ZBEXrJolm2' + 'ZNCHEq+AUijn' + 'NOHbtuz7vjPe' + '+O9+zOj5yHM2' + 'aGihIllKSGMU' + 'coH/kINP4J1O' + 'KlyCjUIDtTo9' + 'Ge5Mms+Ci6Xw' + 'BQhyAl3osoyR' + 'OP3R5xwTyTPY' + 'MIi9CwaTdsnw' + '2kSx3vTw/8sP' + 'uR//P+e/788A' + 'M/79/w2O3Jlo' + 'kSajnREITCMe' + 'tIRvr85Psi/H' + 'Q+oXIRJj65IL' + 'Ny1C9owNPjMg' + 'itIVFFQbTkED' + 'nxmHpO/YnjcK' + 'DLPTi02rCMK9' + 'rQcL28BmB33v' + 'H28I4/737kj/' + 'd/4n++/d/85f' + 'EnHs+PpJwQ0U' + 'KHlcnfuDnu9q' + 'Se8KIGfFwB/r' + 'o+QKdI7SRLdK' + 'kjW+bYHxgso6' + 'I0GhCELnVsl1' + 'sEeDjv+GH3I/' + '/r3R/54/2f+P' + '7hz7w7vKVLPU' + 'ECi7gghLa+X8' + 'lTOeP3twsAz9' + '/2ghct0cBr9l' + 'Ych9S/isxqAO' + 'WebJk+DSQb0G' + 'OgDQ0BpUsDbw' + '9vWbcbBGffH3' + 'l7eMs/PvzAjw' + '8/cn+859AfMT' + 'dabS+6LFJZxg' + 'tLE58y9l8CYO' + 'QBT1dcLvmqz9' + 'SdSfgLIlIyzC' + 'ksjWZSsrhA1J' + 'IrDDmxOz2iLh' + 'z7Iz+2P9KGFq' + 'TY/7478P60Y3' + 'd+JFuq/kSJGq' + 'pzHQEf+6sVvE' + 'uHz0CoUyPC3K' + 'TnmYPzGzVg/q' + 'P7zAGZYWLFRq' + '0kKEG0pL1aPH' + 'yQgHlm3x3oU8' + '+9vke1KHUyI+' + 'VEn3rMMq02hM' + 'oSQy2UjP6m5B' + 'k+8ZPf236HDz' + 'DMxoiQS5JiMC' + 'YpKkqIoairCA' + 'GtlZ5StUmWkA' + 'qWlZhKo5HQBB' + 'a0U9UoW8a9+B' + 'R8rN5BtlKmx4' + 'Xwa0j/PwWAC5' + 'Wcc+uqSuZ1cJ' + 'lMwjBUBZVIDA' + '2NRprY0GpTz5' + 'uSFmt46i9GFm' + 'E+1QqTZfrc06' + 'WO89DRp74AYs' + 'MUerOX9EwkzI' + '2jjG8WsX4FD6' + 'iijSFQavyf5Q' + 'JTpPFZJcsdc8' + 'csAxkTRwlEDS' + 'xiyyquWDZLVn' + 'HJslmxjEuWTc' + 'siLmi0mdl2oc' + '/ZMi') + ('kPdKnnnDqO/Y' + 'F9d2QvB44ccX' + 'cGKwWW7FaouA' + 'jqgocP9xVcqL' + 'BM8kzTOMsNPq' + 'kB85h/QbVi7q' + 'AiBIm0Kixjy6' + 'pds1lcsWnWrN' + 'sNm3bFqt1w1W' + 'zYLNZs2g2rZk' + 'kbGqJGwEmzkt' + 'hhOLI/H9idd+' + 'zaRxZxQVtLaF' + '1/pEsdQ06kWp' + 'WaV4+fjHUOxE' + 'c14Dc0cyuFS2' + 'qtTgNBIquobJ' + 'qWbbtmu7zmar' + 'll216xbjes2z' + 'Xrds1Vs+Fqse' + 'FqecW6WbGILV' + 'GbCYA+dZyGE/' + 'v+wON5z+58xe' + '68Z9tueVzu2X' + 'ePHLs9x/7AsT' + '9zzolTMrKNlb' + '+LCf2W9gIAT2' + 'uDE8Y+Mq8Mbq' + 'gElqFhFZfcLF' + 'a8Wm14tbrhZn' + '3LdnnDtt2wbN' + 'asmgVtXLKKC1' + 'bNinW7njQgVA' + '3IlhnywDmtWb' + 'crNs2am8WWw/' + 'rEoTty6A/s+0' + 'f2p0cezg/sTj' + 'seuiMP5xOn4U' + 'y2HsxwybWy7G' + 'W5bra+8MsA1F' + 'xgWtERr/YvyK' + 'hiY97tGbOEW0' + 'NUYdmsuFvd8O' + 'Xmjq+2r3h99T' + 'mv1ndsFtds2h' + 'VtWBBDrJoSaE' + 'KkDW0VPkzJUx' + 'CdHGQTIqu4JK' + '8ygyX6ahrH/s' + 'jj6YF3x3e82b' + '/lL4d7VO/h4K' + 'WAamXNwT1PGl' + 'oXteuWhhkPmP' + 'mEOHPypT1bfh' + '4xdHdSzgy5LG' + 'xICKybNZ9vPu' + 'Nvbr/hu9sv+W' + 'r7BXfrO1btVV' + 'FxiYiUqm3dt1' + 'IqOaoThwSvXF' + '9QlBgiq2Y1hU' + '93Z/DEeTizP+' + '14c3xTGGRY0G' + 'fn1Hd0wxEzI5' + 'FJZiWsVnL2aQ' + '34aCvVNUNJBr' + '0Z55TpcBZElu' + '0Vrzav+fb2b/' + 'ju1Te8vvqcm+' + 'U1bVwxFnwAsF' + 'Ilntunz/5Ow9' + 'SyYU5EaMZ0eW' + 'TXydkvtrTNEi' + 'dwTMbb05F4eM' + 'AIJIMOYzAnG1' + 'wqgx9vT8viI8' + 'uYtVFlskOfnX' + 'PO9BgtkUWz4W' + '79GV9df8XXN9' + '9wu7omxPAijt' + 'ECeLikqEwMgC' + 'fzVCPy87FLFL' + 'ayJXvm0J/Zrv' + 'asmn') + ('eoLsgovUHjzm' + 'Dj+uQllf9YZT' + 'BO/F3G/OZiI5' + 'fRXEpeg2VyVd' + 'tFXHC93PJqfc' + 'ft+oYQPoL4WP' + 'SpIMv84vzwY2' + 'FLoA0Ny2bJMi' + '5pY1sdqZa64L' + 'wWMOUlYz4z6+' + 'tJPWBKbOQDDR' + 'hLIcWj1nq7Gy' + 'pGBBYaWMaGZW' + 'yfCu+QhuKRRQ' + 'TVQn/9o9KNiU' + '1NpELV/3FMlQ' + '7nPICP6wVC1N' + 'm6AHVtAGrB/C' + 'muL/X+SR6glL' + 'p/I8JSnJUmVB' + 'KrugND3TBPpJ' + 'xqkuKkfuA0nH' + 'Gvpaxw6eZjTs' + 'nr8wCiijjTO4' + 'sjNrrhRDecsN' + 'yjPtCSWWlG1F' + 'hRlsQbHRdyPr' + '2jM+KSEcdMxL' + 'QIbIjg1BUho5' + 'XMWuA6OK+icm' + 'bgWjsWfsLznt' + 'P5gd2xxShrgk' + 'Pfcx7OJXkRJW' + 'qccf+nQMw4W2' + 'Wel9yfKrSX9X' + 'ZwI6WOU7cjDY' + '9EO7CRMzehZx' + 'UHViS2IbNWaK' + 'tGSHVyZtW6qW' + 'X92nXZIEHN59' + '3FuYxUMGnFfK' + 'WJmwifN2Xlp5' + 'OOVTxyxXvo33' + 'A4bWl0KAujlh' + 'mGjj6dKYvlJb' + '5/MPuX2skTHS' + 'jJjtTwST33iY' + 'xl6+i6PQzvWN' + 'oDt/oIzZlEz5' + 'LE523mOsJKnV' + 'YzWgiNT293Kf' + 'sovfCdOC6Yz7' + 'qRyvMl4rQkWa' + 'twG5zUOksROj' + 'pi3HPt79D+e8' + '57eEz3qMaSza' + 'WeZD24gehEeF' + '5qH3L1sSwz90' + 'lj6CgZYer3aP' + 'eetf3MK92xbo' + '64drQ+cNsYtx' + 'HW6rRSFlKkIF' + 'r2uTK6GUFcPL' + 'YN8ZJIluqNOw' + 'SF6MbSjeuYEH' + 'dacW4aYaCHuG' + 'ehb1jlltCdcd' + 'tCaAoNzT3RZx' + 'vZfyUAF6OoIU' + 'woNYa6Kowb4o' + 'k2nfD8iMo9q/' + 'ievDyC9bQk1s' + 'HYRrgKzioYrR' + 'hakkXRSja0Su' + 'oqxHZRdbGuLb' + 'kJbiXTi5S9Ny' + 'JOxFkpdAaJDt' + 'c9GpRomaZ/T7' + 'AVUWNJkT2DZ5' + '6L9us0YHb/k6' + 'g0luQylntWdi' + 'bLgRT3uBwR74' + 'hkFoGyVU5hIc' + 'a0RU') + ('6EoJSizLSxUY' + 'jorJfiDaa1P3' + 'H3hiwqRhOKXW' + 'WXEm/FQTPiJy' + 'QtUIuohFoqM6' + 'Y63SfahxowOr' + '+x6Fc08+IPAM' + '+4DTgDHnrQAf' + 'FUnLYU7Q0wOs' + 'EiSs13GElWtb' + 'LofRnBuE/SvP' + 'wPQ5HRCeIeyh' + 'aq4juQilQGev' + 'BD2WJsFyP6OJ' + 't5jsDzC88rGy' + '+cjtUO8WIj1b' + 'JHAKcJLsLjju' + 'eyh2OMBvXjxO' + 'PZH0uvXlY1pG' + 'y6VJ0VVH1MLq' + 'gdzWpOVORmRO' + 'd5yPsteHwagD' + 'm9lbIUPQ+pdZ' + 'tc/VnGZK9uNk' + 'vunhE3XAzw6M' + 'J/V4iOLHDWOF' + 'fAlYq0QbmsAy' + 'BWKkB1lD46zG' + 'LvPsZcoartpc' + 'z+MQYov1kDdK' + 'LnIgoeSoAvEk' + '87FHBUtZT8sw' + 'kmPrixB92L29' + 'GhA1LE5b+CLx' + 'C5Al4BX4C/zp' + 'kbMxqcLEIvQh' + 'pzBrys0rmPWG' + 'ilEzJR2YlhT9' + 'PxcvtNykHRgL' + 'LlrtYpKoi1Gx' + 'vvcfeYM61DcG' + 'cQ2IH8ZPjPgr' + '4D35t7F131P5' + 'vntSA3iL/G5V' + 's3TgifudOKyO' + 'BGj8gglE0aZe' + 'cPjLxxhPyvIu' + 'EnW5jeO+5NuP' + 'QlVrmc4DQgrb' + 's3QO/IW8G/V+' + 'QfXfjJ4QGRY8' + 'T4A8pKnGtcvs' + 'D8jYv8DLxyfI' + 'HJAHTmkqw6Cn' + 'cpkVWpbuMj7V' + 'dEgt/WLumNU5' + 'za9J9FjhV6Iy' + 'KF5C3cvJFA5/' + 'g7cfmzq/4Z+N' + 'kzuyx+in2rf4' + 'yWFnjYBOxnd/' + 'mLeP6TKFuQxp' + 'FszuAqyWpoN/' + 'dLHVoUnZL3sR' + 'Yw4wC/VwOecy' + 'ibH1r9P6HSib' + 'qY1/UJjOhOIy' + 'oBdBC3R4U3GX' + 'srrg9oODjWxc' + '+29o6UIyd7OH' + 'Vyn/GfTcOm9b' + 'TIbgFrDLGMY1' + 'b/y61s3FKaBD' + 'Q+G+Uo7WzUv1' + 'cDngM4e1+gbo' + 'Ov/ZmncpYVgq' + 'u4BQwNjec+0W' + 'EcYpBDGuyU4q' + 'rv0iGJO8p/Qv' + 'jbf6/89KC8Po' + 'S3P3UxdFmlQX' + 'zAb6/U76H8X+' + 'rd8xF+cOGfod' + '0/+Y') + ('I7uAPZZ5HGxQ' + 'fxvHi0z9IiET' + 'eZP90Yd//F+M' + 'Nf30P9S/t/rf' + '1fgXtS6fCNID' + 'kAAAAASUVORK' + '5CYII='), I = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAMOE' + 'lEQVR42tVbb3' + 'BbV5X/3XufZV' + 'lVXIfU7fjJSp' + 'p2OtmRFb0UF1' + 'MSvTwWGGag32' + 'BggJ0t2xQ67H' + 'YoZWDZgS+wnT' + 'K7MwxbSmfL8o' + 'GWKZDyt1D6gc' + 'LOMKNIVttszf' + 'gpqtqGUjvYkv' + 'PPxkkc25LfvW' + 'c/WK+ryO9JT7' + 'ZiNvejpHffPe' + 'ee8zu/87tXDF' + 'dxzJnGXQq4i4' + 'FuA1QCEHq7Zy' + 'RAgDwvIJ4jwk' + 'kiKg2PF567Wm' + 'tkV2NSAnjFNJ' + '5kwN3dmE+BHV' + 'qcr72cLJVq14' + 'QD3FExDerGPH' + 'rWZgRwBqhur5' + 'F3Yaef9g1nia' + 'WthxO9Ud+pDc' + 'aX06kH/ioOmL' + 'KMgfUdTq4C+F' + 'jlcOoL58fG+q' + '9Y3OhohAs8s/' + 'UYpXvJsrQNxp' + 'upLzPGHq2Yyc' + 'tnrETUXdNVTQ' + 'E3DMuHki8xLs' + 'aaw9Q7DZLLEi' + 'IsNpduE3rWvs' + 'NrDRvSi/Conr' + 'Mf7DRVAkcAWZ' + 'a2/uLk5Wbj6z' + 'vycHl0NNK8WD' + '1bjEDKjnNXSi' + 'mbjXdToWIaRz' + '228nMVMzXJAF' + 'VMJEJddQBZls' + 'YyGWfmYNKREH' + '2eoSTZB2pRJ9' + 'S8WLIsLZ4vap' + 'CoBkZ9idPxfF' + 'HzrwrkU06ZMW' + 'MaKlkq1aasPe' + 'GuOeAszoUrpk' + 'FCCOEXyiSw5r' + 'mkTMYBgKG8HW' + 'HEPipbhqdcXp' + 'hf613rWdzbet' + 'HqHX7fCYDNmI' + 'bamzm1umUMIM' + 'vSzuJcWKqeSw' + 'GCdkXPFiNBXn' + 'rGSkQd9F2xQz' + 'WcXwq66KDlVc' + 'HZHcu+Um6FCb' + 'xd2AczHlAk/t' + 'SMAX7jxkxpWU' + 'd0EUtYxhKW9c' + 'zEws2ZU8FJTs' + 'B0Ismm2gEi90' + 'X7es53UE5+G/' + 'S305bRzzIZB3' + '21BxFZ+xwD1C' + 'uJhNZB8f5hkJ' + '8JIUQ7G5h/mC' + 'UvS4i+oOVLEe' + '2LiZ1vujnvN4' + 'qJRGhgV+gODh' + 'pv5P8MLD2cnc' + 'wHLcWdsUyyh7' + 'KFt3' + ('tFA/fKz4qZeg' + 'IQkcC1W6I6nC' + 'ucbGc8ACRLpR' + 'qBcs3A1fxZix' + '1TBPD1pilwfB' + 'qVdOr+QClwU6' + 'a0BLB7OmJTPX' + 'RHJ7XXy7GdEC' + 'UGqHjW7ojFMs' + 'a+XUwkQs2skj' + 'eHV9lMdtRxKd' + 'DH5s85J9d3Nl' + 'hZlVLKzfYe7j' + 'vqdX6ik+d37u' + 'JLzVHKm/r3Hz' + 'GInk6MH84Wfj' + 'IyOKjWn0/9Yv' + 'agccBdrNcz5d' + 'HRCOPi1Y09Dz' + '1ALUAZAE6bxj' + '/OpY3/aKDfdx' + 'Cp7waPHNEzax' + 'pPNfYtG8Kucj' + 'j1Iemwp4TAda' + '1yXs/b4WIiER' + 'oZHFQVtZhlwJ' + '0NoHYpnrX73V' + 'Lq6Yh06rOMsf' + 'sBuQOkfV3PTT' + '7uZ/y0tSekqY' + 'HlxjQhwjdjOf' + 'uLdcfvJbDXAI' + 'RaCC2XNGL3Du' + 'Umf9YSA+hyz/' + 'PxvB0lqE8DKB' + 'DwEiBXFKFIhG' + '8qon163g4TwJ' + 'OlUo1lMk6j8f' + 'V83lE2jRdbga' + 'ImnCf1rP03er' + 'YYoxXxfb/fzY' + '+NRbW1gVIzRj' + 'CGL/z5TiNGlq' + 'Wt8gtzetbuVX' + 'B2E/AdAl6ElH' + '8kJY+D6L9BdH' + 'c8a/dzUftN4D' + 'K4nmMDYQDYm7' + 'EXXZKjR6M11z' + 'ACeOXQ/l8zzu' + '/y4vPDeXuoG6' + 'LFjGkoL5BknP' + 'a7+NPIXKtVhC' + '5exNJ1gz2RHS' + 'u96lLfmZofy+' + 'yKIuRVkxWhOJ' + 'yz92917vNjY/' + '0rvdU/CuDGjf' + 'nBRhYWam9sRS' + 'rjrQAreOu6Uf' + 'nhnB3ppDT6jV' + '19fcuC1Ac3vF' + 'PRq3pusrRZ41' + '2beX0Hn2xE6U' + '4ni+ftHQA9Cc' + 'JrAF4HY2P6sc' + 'n/6YaIyTIZR8' + '+dmKhy7ITCLA' + 'F/AuF78fFCot' + 'ONa7Stkk49AQ' + 'Cscjj1IRD7hV' + 'ufheBP6dnCka' + '2IkMVEItRtBX' + 'fK2hMO2i360e' + 'dZM/VdLtknId' + 'DrqlicCPsamw' + 'eA3VMxk8uumL' + 'GZF14N+Xqzxh' + 'cTiVBdxlvkYP' + 'e5xgNA+fCBT2' + 'gAbt9YM0V45m' + 'DSYZmMhmt41H' + 'lIbcY0FPOqIk' + 'RH2I') + ('xpnPFE2DrhGc' + 'rbkauhx2/XqJ' + 'jGPIC3+ZAj4g' + 'IYaNG19J5OH/' + 'jwtWh4eXQ0Uj' + 'aNB/2Mdxsw3o' + 'o+AoDD6CfNOe' + 'WHrNs9ms8iGj' + 'ErNjGxrKT8Rr' + 's52ua4ANgZKx' + 'G9MVNanraM/h' + '7FEjOmkXOZGS' + 'nnBIDUdht/xk' + 'pEa3L1+YppvM' + 'utYHO1i7cCOO' + 'WivhCirX0siL' + 'KiQdMHefQcy2' + 'QcT9an6N7wWv' + 'jnNxw/fnG7HD' + 'CXTr2TGHux+f' + 'NQtff6qpQOIs' + '59DHgkEBNsNx' + 'zI979y7hwvp/' + 'd/xRNtOT2ync' + 'avpyZ7wevzat' + '+yXos6IQbcEp' + 'gKty0nRKF6C+' + 'YZLVzi8nangI' + 'DPOYTUeH3NvG' + 'sOgNB+OVIqOb' + 'Fs4d+8tDjGxc' + 'PbDoaMPu71sZ' + '6bLIWWtBpj7E' + 'TXHFDD+SWXUm' + '7U4tg/6LnJx2' + 'MTE8vbab9+rP' + 'AMkfrElR0o7X' + 'MrgJ61AylFgZ' + 'heIw2dsvaE9Y' + 'zN8P9gxHInng' + 'bwtFcZrDOdVQ' + 'i0PCPkpOSFlv' + 'mvyOwGJ9+WrG' + 'hQoM6PjfUTpy' + '+1bOMB4owLX4' + 'VWSZzWNGfyWm' + 'SCNxw/fjGWKz' + 'wmlZxuxwR/5S' + '1ySDmct4fWzw' + 'mu3TE8XrzV7x' + 'CFSP2UE+Gkx3' + 'cTrc7nr6Xx1i' + 'GKwuxGABDPci' + 'IqNbjkDUBZXj' + 'czgvTdbqXYrI' + '7QrrV15z1jJa' + 'IdV41xO84cug' + 'lSLr4Foscmj/' + 'Lh8cJzCuyQnr' + 'WZnivcNsTflu' + '9oYQAvj45Gdg' + '6I6RnTkHMHjc' + 'tzdOH2bhp/1h' + 'wdKqu/fHh2bX' + 'Fx5mByrab4m5' + '6o32bMX3AW9X' + 'xxp561mVsyOQ' + 'AsztdedvW1IA' + 'eczSGmIs4SE3' + 'xIABwCYRAdn0' + '0b93Rr5yXJNA' + 'f7sRC4TgihCY' + 'jBumDjdKILvi' + 'WfA3xxwZmur3' + '9rY9YciXNof9' + '4IopiK5+1btj' + 'r/lLUn3Lu2Yw' + '5CbNAtJEnjwo' + 'J6bcuyuFdYt9' + 'qRxt8xiM97Ti' + 'y6oyLtzZxalU' + 'DUe/HilusGL/' + 'Mg624Rwb5S0l' + 'GABg') + ('H2voYXvBTL2n' + 'c2K8aeLTXhe3' + 'rO/lRX+n7F3x' + 'QQg83fDfGBHm' + 'Qyyr0zMD82Fq' + '32rjzLwN/tSn' + 'pK0AkG9qNY1v' + '5WIAeU08a/MI' + 'Z/b8OglCD2no' + 'WF2gsAsOuGnk' + 'NE+P1b3yt6NT' + '5eSLQySkltxG' + 'HsBQGsgdHH9W' + 'OFlrdKZ8z9Fw' + 'T4/ylAxN6t5y' + 'YzZ6xEFGvsJi' + 'm0N9qyPuChWN' + 'b+mq8DyunUA4' + 'yxR4PujgK9zJ' + 'Z7LPe8sJI+kH' + 'A7Mr9zhfNjY/' + '21ntXfgLODTa' + 'zkbj1X+EE7EU' + 'QqVo31DBRdsK' + '4cTJ6EELcFR1' + 'V2P62I77vNG2' + 'vr6fZl8DuxrP' + '1PBHD3olM7UP' + 'I77PS7btvMNU' + 'ZKJeeslYjINf' + '6HjoyXmNHz9u' + '7WKTA6GmERpy' + 'OBQ5I0QkK9GZ' + 'Q2+8lw7RxwRR' + 'odHLm1XdhvwI' + 'ysLWBZvLHUb0' + 'DNXiE0Ah7qSJ' + '1hwu6kZ9jsFZ' + 'lGtO/UeACfYY' + 'Bq5jn+VeCQ8Q' + 'dw3B4cD5zdMX' + '7DXDsiRZalzd' + 'UuxqCp6WYxI8' + 'g1O/fGSK8aWE' + 'Hwxc3q43a8oz' + 'JYD1XfU5WNnR' + 'X+SxNr/xw0Es' + '6PjfVX+5Z1Jj' + 'Wu5yZLnWxlOb' + '3/94zxvw0Wba' + '0JWUvCo2ftXU' + 'Hv4xHD+8+dQy' + '1oCFeldGoQp6' + 'uCKp3qiUrR4a' + 'Cp1o6N8lbqSj' + 'GRCMWzNpcBzg' + 'Y5ZG879HcNZY' + 'BCxLmvV+GhkK' + 'SHWcT5+8bIaI' + 's5QogAxjvxfF' + 'Fr1zCxILvFAD' + 'VjGlK0cJgCvR' + 'yuht/rdT7g3h' + 'Yrm8aDSspv+J' + '7YSKwSpy/Fco' + 'XH2pCiaQG+p/' + 'XOrxvfDlPacm' + 'eXzMSztgDkiv' + '9EVL3UV+Vetb' + 't+ojTPgEdaHl' + 'cJhBlj3545lJ' + 'xqxesZ4WzrnA' + '9mfCAHXFmnix' + 'FATXpjgHgcWF' + 'xtjp5kqVSbMQ' + '0VFEwBQHBx86' + 'xp+La6jPGjfm' + 'jv5nzQtr7jdp' + 'gAXjl84L2M6H' + 'cNPPtSPGt75m' + '75UHKRcXH9Zu' + 'p9q6t2HmzyM0' + 'HPArbkgMbQvn' + '4nf1') + ('1wcTNIfUQI+X' + 'xjCZyy9oR71c' + 'B/AjiyJU3PoZ' + 'vmLziLzQBbSa' + 'e+Csa+BomZob' + 'x982YvcWz6et' + 'zI4KCKjxf3Eu' + 'greu7Ez5vr/9' + '7MqVUp8dEtK0' + 'JMve5VXfRc4V' + '+Jsb/T8/ZuWN' + 'am7dj0g26Oad' + 'x5zL9cIbpVB7' + 'hKkBce1Nhfnt' + 'mMjNeVFGiLE+' + 'nUE4yxT3ZjPk' + 'W0b3HBmb7m/j' + 'wNrF9FY0RHJP' + 'CeTv4UQaR+Ci' + '6ejR2bPHo11/' + 'e/uSH2/Ndi/d' + '4AAAAASUVORK' + '5CYII='), ve = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAE7E' + 'lEQVR42u2bz2' + 'tcVRTHP+e+96' + 'ZJJ6lNI/1BFQ' + 'QX2iAiFMGW1F' + 'osqIjL+Q800m' + '6sXUhXTocuFI' + 'XSuKg0+Bc4C0' + 'E3IoXaVtpF6U' + '5aFQRBwTbaWk' + '2mSd+8d4+LO6' + 'NDNZNJ5r7Je5' + 'oDjywm3HfP55' + 'x7z/le3hV6MV' + 'VBRAH2ntR9Ju' + 'R1USat5SERAj' + 'yYVezGMjKxk/' + 'c+eFmOVc9pWD' + 'tACu69WZn06v' + 'yL07qhASfVMB' + 'WEhDYBTf1NRB' + 'XCELvnSQwJb7' + '/7vJwYBIRlAK' + 'hUq8iXUEq38F' + 'k0wsHmHKqKFT' + 'BIDwBXACAKYP' + 'djpKObCRp3qL' + '3/ghzPGoLp9m' + 'OlgqnVxKabmY' + '5GOBj/QQyICI' + 'FP5zvDoRazME' + 'cy/ADVt77Qau' + '2AJNVzBKAyUA' + 'CVigb1uqTPnt' + 'KnTcRUPEcqQk' + 'TWJghKsDBHMr' + 'SJ41lDWBLA7I' + 'SLcKpMmZLL0p' + '72DI8QFgcAwS' + 'y19s/XJKlUNB' + 'Bhj22CLLNcvD' + 'MYEIR/d6q13f' + 'y2mxGFbZoCOq' + 'DoDzgTukZ1UT' + 'GCnzqfVwiGIl' + 'iGEIoBIEMIxQ' + 'GQEYRiAcgAQv' + 'EAeIZQTAAeIR' + 'QXgCcIuQKg6p' + '5BQsgNAGMgTm' + 'B+AQID1q4Mgq' + '5SQOUnA9QprR' + '9uQtyEUgQivT' + '/GIAaCe/Mkw5' + 's4fuxsC0K1ew' + 'sv3U6BJt/RMY' + 'b5XgxjmqKZnA' + 'HcN5nEwsgwPL' + 'LN/RVZDUrSoV' + 'HCxu9Up1/iRB' + 'WkJmJzD6A9ob' + 'S1F5TCVQFALS' + 'ohapQ4bbLj/J' + 'typ/Ncs9PCvG' + '3sCgTiSCRpX8' + 'vJWEvDLHYPWu' + '4AdKjxVUW/4z' + 'wBI8vvccXuA7' + 'I+D1gHsA5gHc' + 'A6gP+6ZVoGfX' + 'VNWjQApuV503' + 'qYvUDUylOrBQ' + 'BgBBaabrLjG5' + '2y68dSC7fvus' + 'ZmOPIPIfTtfC' + 'OGXdvg1T3wxA' + '7Xz/djcQLXbs' + 'DMJbh+E8olvx' + 'BC35' + ('F/fCucrsDokK' + 'eBN8C+R+GpnX' + 'DoY/juF7+Z4L' + 'UKWIXD+5zzzb' + 'R1wkOfj7qxRo' + 'fg0KRTirkrg4' + 'JTbuNl2LW99b' + 'WHaR1W0Ocjbi' + 'xVmNgBD5bdu4' + 'QcZsD/thFSIA' + 'zg14bbsETcyY' + '6vJZBYN+b1G3' + 'Cr4d6lecyAQO' + 'DDizC36L738b' + 'UEosCNefri3z' + '1G7qqAVbc7fz' + 'MLh+swtRcmtv' + 'spg1//DB9ddm' + 'Pntgy2IZRL8O' + '0sHP0EtnhqhG' + '7ddZH37XwmnW' + 'A7EwDm4x77fO' + '1eYsqlArXCqy' + 'mhUdDhoPwTiM' + '1QDa25Fsi618' + '+9Fsi618+/Fs' + 'i418+/Fsi418' + '+/Fsi411/XAr' + 'nXAhn3+vnXAh' + 'n3+rnXAln3+r' + 'nXAln3+muqBe' + 'Zill/MGff6a6' + 'IF2o6E7YXe4/' + '+vhWUqhtbQLz' + '9VYEiwCikFNY' + 'V0SLArB9BK27' + 'GrzKPMSgBIIQ' + 'Lanr9KAAI3x6' + '4y3+lTjxkgur' + '+qYb0uqQiXTA' + 'QKtkCRtyYCVS' + '7X65Lur2q41L' + '3DJZfA1msu4g' + 'ZmbPzXB0taCP' + '8FbAyBMNPpy4' + 'oA1OuSVioaXD' + 'giV2zMmWiEUJ' + 'Vm3iGo0iyNEN' + 'omMxeOyJX2/c' + 'duQq7bcFKpYH' + '58hlIU8mmY4d' + 'XZPmOuClYEE4' + '0izXnOBrd55T' + 'mIazW027Xbni' + '9PV6paujHOKT' + 'W8FgT+L0/3te' + 'cFYEJIExKxzJ' + 'Th6OdvyL2lvg' + '5dGYAOCOCuzw' + 'cRU6pMasrDvq' + '7P95HyqTH8pM' + 'JXNuHMpaNy8f' + '45d7M/Af+IAI' + 'mrd8NFAAAAAE' + 'lFTkSuQmCC'), ye = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAFXk' + 'lEQVR42u2bTW' + 'hcVRTHf+e+92' + 'YmMR8zEcHiwk' + 'JbwbYu3NhGrE' + 'VwUQQRAknrF3' + 'SliIsuRYR+gR' + 'SXtVLaXUFLbQ' + 'ItIqhIQWzBpI' + 'KIH62LttKNtE' + 'TMJJlpMjPvvX' + 'tczEcmmWQyk7' + 'TpTGbOZRiGN1' + 'ze+Z9z7vmfw7' + 'nQlra0pS0tLF' + 'L1ma4rLWvURg' + '8ZhgeddWfq4U' + 'EHPWSqeYCghw' + 'Q5Ygt4CSODPf' + 'ieodNTZnxpKo' + 'WL7+z5lqGRqX' + 'kGliNa9AgpKV' + 't0+Auv9+Pqfp' + 'R+QrsBEQfV6s' + 'HSiKKACKiGOO' + 'YfhKsE4RkGRk' + 'bLdZaS8t/siZ' + 'KLH8eVd4m6kA' + 'sh1CqhIyVMtJ' + '4QexgHgCMQcS' + 'AbQKinuT15gA' + 'PfZVFEGB50eK' + 'zTYzrzNd2xl5' + 'matahYRA0qsh' + 'i0RvKhZG0AgD' + 'Fu/rdaGtJVRL' + 'WkU2+HIZW5RE' + '/sVf4txvXFoZ' + 'PEO94jmckhRK' + 'rtZcRggwyopT' + 'uWACCVmQQRjB' + 'srgNDAgaH4JG' + 'IRkpmTDJx/X/' + 'hqaCeYn1Asqq' + 'aaCUUM6s/wTG' + 'ITh5/ey/N9Tw' + 'EwlrzBwetf8k' + 'fyFuJ1oo0Ogo' + 'jFIAThC8KFob' + 'N0em8wG4SAs7' + 'TlBQ2ybItv5M' + 'cXj9Lndc17Pu' + 'Gn2X35INcmby' + 'NuFKsNTSJCOj' + 'yH2dw5A+wiZ0' + 'Exyx0mqpZj29' + '6mz+siawO0sL' + 'I2oM/r4uNtbx' + 'as3+ApQzHkQo' + 'BdBmQDoS0/1B' + 'c9760N6IrFeS' + '6xCUWJGAcprI' + 'hxUJSdiS10xe' + 'JYG1TbrhESgx' + 'BaUHncILi1wh' + 'YRB6+g+GJ7es' + 'YhIk4Dp8SKl3' + 'bd5YCa+5YaXV' + 'tKay2P9pWKu1' + 'Sqm8vziiKgAb' + '4Gy27oa4BqsI' + 'bkSBbwkFUCUM' + 'rzKF3RXlwpuL' + 'wG9Ea6q1pWEB' + '6NdOc3FfeBAl' + 'DcOdCQdHYqD8' + 'QKeIhwca8ule' + 'f7+7YQc+Z4kU' + 'Ho8T' + ('qWBEFRpv1ZbN' + '5n1sT+mTDH1e' + 'TNFfOQEgBGDB' + 'pk2Nq7kcu7K/' + 'N8o8tKeci83K' + '9qObb9rYo8X7' + '5qOZDWepV4yN' + 'b6eYhbnue7Yw' + 'l2JjbPy/MrSb' + 'FrLSUe0reF7l' + 'iClH8vX8XXYD' + 'Cz1OHSKmKKbm' + 'uMSyqTZGziBo' + 'KQs2HThEDOhg' + 'jCz8mbpDJJjH' + 'Fr5gZmYbX30f' + 'WzTPhposYtoz' + 'S1kxt5CCtqXC' + 'b8NB9e+wIRU5' + 'cfL5kGj27dx4' + '7E5qZIg6MTNz' + 'j81/nVpcFaid' + 'CvL31C3Oss8E' + 'MpKS4Ik/4Mz/' + '7wAVO5VNMQoQ' + 'omaNVi3BgAaX' + '+m2F0EDQiW4d' + '2K8l8uRSo3/c' + 'ABmEeF3Y77R4' + 'XLNxJxSnGtgC' + 'fLF46euEjho2' + 'uUU1bThnNrrb' + 'LqzQLU+P+GSI' + 'OtLG0A2gC0AW' + 'gD0AagDUDNnO' + 'v+/KdJARByGu' + 'IXyuTFCJBvQ3' + 'IaNhUMNQFQ7B' + 'ekM5OMJSv7BX' + 'P1+C3Smcm66v' + 'Em8gDN9wuuVf' + 'YL5urxz+uuxx' + '+2OOzbfrjW8l' + 'Mcj/F743w7/h' + 'sbOvqIe4+QDj' + 'J8P/47+3/5jD' + '+TfyNeB6rNA0' + 'BFP2BZlykNSC' + 'jdsTgAqUwSxD' + 'TDgER91eBSpW' + 'exX5Dy7+VB8T' + 'pXXZY2DQCL9Q' + 'uaUfFVAbBYv6' + 'B5iZAS0KqiBA' + 'bhLo5ZH+asx3' + 'UdA+gdA1wh4o' + 'BgWwYAwRIxAF' + 'cMak+QCyz5mU' + 'htCfuLQDZUHE' + '4YBkZGCfQUvV' + 'EHxV/3ICg+vV' + 'EHa0/x2vDYCk' + 'Zlm9HlF47KZi' + '/REy2MyhaHpY' + '/vifJk/FNcea' + 'e2YenmCfh5w9' + 'KBniYyeYBXis' + 'PShaiYG5cf7M' + 'd19qPsILRPrJ' + 'Nx+TsIowRyho' + 'FzC8bly6Eqvz' + 'ABMDzYuy4uTA' + 'yOTJcMvODCxC' + 'LIte6VmcpnLX' + 'lpqi1taUtbWk' + 'j+B+VOP37MPj' + 'O0AAAAAElFTk' + 'SuQmCC'), be = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAD6E' + 'lEQVR42u2bu4' + '8cRRDGfzXds+' + 'dbIa98Fog7SM' + 'EJAuEDbCMsER' + 'Ah8QeQOQIhZD' + 'lFBMgigBgCy2' + 'TETi0RESAZcX' + '5wtkAkQGyWwA' + '+dBWtu51EE3b' + 'ccdzv7mrvdeZ' + 'W00uzuaLrqq6' + '+qu6eqoZFGGm' + 'mkxiJZfygIWh' + '0rhQmtUSVQxV' + 'TN06oYVYJMBq' + 'gigIiQDr5vcp' + 'QWAQnKX9lsKa' + 'Q8gWIQ+qTyCl' + 'u7HQyoeH7Ljr' + 'E7P+imPUNLz6' + 'F6hkRWAYOOCp' + 'aiunygc4LRuy' + 'A3iORrWY83dt' + 'ssOxf6G0s8Nl' + '9geJ9lYBtI/v' + 'egEvLe626AJe' + 'AxkPAVd5ML8j' + 'bbqojoFQyvEr' + 'IVXOWYvMV9Uo' + 'QURxWpSgrAhX' + 'bACgEP9Vs66T' + 'vcInIhsGku8S' + 'QfcI8+QqvCs5' + '6SEvEULe5xSV' + '5OPhT9yZ4G/Q' + 'GtnNdHs8Eg9O' + 'UNS6rnaSP0Rq' + '8LmOTvQgX/CC' + 'NSYJmAWM9b4C' + 'x9QAmy7fPTp0' + 'YlWfiE/iLNNq' + 'gPwFkLrBIDkm' + 'V+AKk33HZAbM' + 'GdH0Psp/0gHA' + '6CIMQAPG2BER' + 'Z549svwupFaJ' + '+G4EhBw8HTPv' + '0Hejeh+wn0fs' + '4GwbtU9I4ZHj' + 'ASQBJD+wV47j' + 'swK+VKdckD+P' + '1N6P0CxoKmo4' + 'J7BKprnzvjte' + '9RLsFHt53Oa5' + '+NS4hZ9BdHfd' + 'uB9mt+bxiWZx' + 'aQltO5fcrZkG' + 'z53KVTMkDCch' + 'm+bw8c7poRpm' + 'LARPPpFPcs5J' + 'XGRPrZw1eg2J' + 'ITAIXkkZ9m5g' + '2Eugg2R3ONbW' + 'cfXJzxv56E+C' + 'GImWM4CGgC9h' + 'icuA2mM/O+PT' + '8D4vtu5bUIAp' + 'DmBj1/DpAQRD' + 'KnmcNLfPHYDD' + '8fAPYtROZJgf' + 'zjBdRcGgAaAB' + 'oAGgAaABoAGg' + 'DqKwe0HZY57w' + 'YPbsz8AGgEqs' + 'CcawbKgdQpbG' + '5P2OMukha1Hc' + '7JAjs7BXEvI0' + '7cZv' + ('EvRJh5/PwMMJ' + '26J8GivxTNBY' + 'AcugKLBigYn+' + 'GjAnh5RmYO9J' + '8aAHVFxXgLej' + 'd81i1TaSxyOv' + '9909kQhJlODM' + 'bS54+PXaFRlv' + 'YsQAr8kZbTuf' + 'vR2BDIrg7v4D' + 'Moj3/q6oSlKI' + '9fh+7FScrjiN' + '4xEZP0CEB1Gi' + 'T+k9gCf2J5lg' + 'gd3iWS+gfhqq' + 'yl2OKNaZFRlB' + 'AhpmuBa7R4l4' + 'gUsnqE/YOK7v' + '29+mantpQWhp' + 'hr4ltjvydBa9' + 'UmJwQgrweyHm' + '8Qc5njGFLKOu' + 'lPY37ECoaYy/' + 'JSfH1/q+wDUq' + 'hRq+ygWfobll' + 'gzX2J5r/LN0s' + 'vJBXneN0vDkH' + 'b5UM8Bp0h4hk' + 'q0y9NF2KA/pF' + '1+cP+eAxMA+i' + 'OdKhyYYJ1HAw' + 'fvOTCxH7i6Hp' + 'kZwqB6HppqpJ' + 'FGGqmT/AvS69' + '7lsgOuPQAAAA' + 'BJRU5ErkJggg' + '=='), L = 'achroma-tab-' + 'title', R = 'achroma-tab-' + 'icon', xe = 'Home - Class' + 'room', z = [{
  'id': 'cfav', 'name': 'cfav', 'src': _e
}, {
  'id': 'cnfav', 'name': 'cnfav', 'src': I
}, {
  'id': 'dfav', 'name': 'dfav', 'src': ve
}, {
  'id': 'efav', 'name': 'efav', 'src': ye
}, {
  'id': 'sfav', 'name': 'sfav', 'src': be
}], B = 'preset:';
function V(_0x30a809) {
  return B + _0x30a809;
}
var Se = V('cfav');
function H(_0x29ce1d) {
  if (!_0x29ce1d?.['startsWith'](B)) return null;
  let _0x1d2cae = _0x29ce1d['slice'](0x7);
  return z['some'](_0x1e71cc => _0x1e71cc['id'] === _0x1d2cae) ? _0x1d2cae: null;
}
function Ce(_0x1f957b) {
  if (!_0x1f957b?.['startsWith'](B)) return _0x1f957b;
  let _0x26ce79 = H(_0x1f957b);
  return _0x26ce79 ? z['find'](_0x2601db => _0x2601db['id'] === _0x26ce79)['src']: '';
}
function U(_0x59a8ae) {
  try {
    return localStorage['getItem'](_0x59a8ae) || '';
  } catch {
    return '';
  }
}
function W(_0x560516, _0x137c2a) {
  try {
    _0x137c2a ? localStorage['setItem'](_0x560516, _0x137c2a): localStorage['removeItem'](_0x560516);
  } catch {}
}
function G() {
  return U(L);
}
function K() {
  return U('achroma-tab-' + 'icon') || Se;
}
function we(_0x3dad01) {
  const _0x5a3de0 = {
    'eHExp': function(_0x2c542d, _0x1010a9, _0x5384dd) {
      return _0x2c542d(_0x1010a9, _0x5384dd);
    }
  };
  _0x5a3de0['eHExp'](W, L, _0x3dad01['trim']());
}
function Te(_0x23f665) {
  W(R, _0x23f665['trim']());
}
function Ee(_0x53f881 = document) {
  const _0x564c4e = {
    'hSTDw': function(_0x3c37d7) {
      return _0x3c37d7();
    }, 'voLTB': function(_0x3bc269, _0x281899) {
      return _0x3bc269(_0x281899);
    }
  };
  _0x53f881['title'] = _0x564c4e['hSTDw'](G) || 'Home - Class' + 'room';
  let _0x10c82c = _0x564c4e['voLTB'](Ce, _0x564c4e['hSTDw'](K));
  if (window['parent'] !== window) try {
    window['parent']['postMessage']({
      'achromaTab': {
        'title': _0x53f881['title'], 'icon': _0x10c82c || ''
      }
    }, '*');
  } catch {}let _0x19615e = _0x53f881['querySelecto' + 'r']('link[rel~=\x22i' + 'con"]');
  if (!_0x10c82c) {
    _0x19615e?.['remove']();
    return;
  }
  _0x19615e || (_0x19615e = _0x53f881['createElemen' + 't']('link'), _0x19615e['rel'] = 'icon', _0x53f881['head']['appendChild'](_0x19615e)), _0x19615e['href'] = _0x10c82c;
}
var De = 'achroma-redi' + 'rect-key', Oe = 'achroma-redi' + 'rect-url', ke = 'docs.google.' + 'com';
function q(_0x2abd59) {
  try {
    return localStorage['getItem'](_0x2abd59) || '';
  } catch {
    return '';
  }
}
function J(_0x5d978f, _0x2c2387) {
  try {
    _0x2c2387 ? localStorage['setItem'](_0x5d978f, _0x2c2387): localStorage['removeItem'](_0x5d978f);
  } catch {}
}
function Y() {
  return q('achroma-redi' + 'rect-key') || '`';
}
function X() {
  return q('achroma-redi' + 'rect-url') || 'docs.google.' + 'com';
}
function Ae(_0x2bf464) {
  const _0x196148 = {
    'Uafod': function(_0x3d2fd3, _0x93f414, _0x314b0f) {
      return _0x3d2fd3(_0x93f414, _0x314b0f);
    }
  };
  _0x196148['Uafod'](J, De, _0x2bf464 === '`' ? '': _0x2bf464);
}
function je(_0x24a4db) {
  const _0x2c6434 = {
    'CzvWT': function(_0x397c55, _0x502d7e, _0x34de3c) {
      return _0x397c55(_0x502d7e, _0x34de3c);
    }
  };
  _0x2c6434['CzvWT'](J, Oe, _0x24a4db['trim']());
}
function Me(_0x2bc07f) {
  return _0x2bc07f === '\x20' ? 'Space': _0x2bc07f['length'] === 0x1 ? _0x2bc07f['toUpperCase'](): _0x2bc07f;
}
function Z() {
  const _0x5b2bc9 = {
    'yAYwv': function(_0x2ba247, _0xa629b) {
      return _0x2ba247 + _0xa629b;
    }
  };
  let _0x22f6a7 = X();
  return /^[a-z][a-z\d+.-]*:/i['test'](_0x22f6a7) ? _0x22f6a7: _0x5b2bc9['yAYwv']('https://', _0x22f6a7);
}
function Ne(_0x2273a9) {
  return!_0x2273a9 || _0x2273a9['nodeType'] !== 0x1 ? !0x1: _0x2273a9['isContentEdi' + 'table'] || _0x2273a9['tagName'] === 'INPUT' || _0x2273a9['tagName'] === 'TEXTAREA' || _0x2273a9['tagName'] === 'SELECT';
}
function Pe() {
  const _0x2563a3 = {
    'acpel': function(_0x58a095, _0x1980ec) {
      return _0x58a095 + _0x1980ec;
    }
  };
  let _0x19bf3e = Z();
  if (window['top'] !== window) try {
    window['top']['location']['replace'](_0x19bf3e);
    return;
  } catch {}let _0x1874bc = window['open']('about:blank', '_blank');
  if (_0x1874bc) {
    let _0x34e033 = _0x1874bc['document'], _0x419d78 = G();
    _0x419d78 && (_0x34e033['title'] = _0x419d78);
    let _0x33541b = K();
    if (_0x33541b) {
      let _0x4d2baf = _0x34e033['createElemen' + 't']('link');
      _0x4d2baf['rel'] = 'icon', _0x4d2baf['href'] = _0x33541b, _0x34e033['head']['appendChild'](_0x4d2baf);
    }
    _0x34e033['body']['style']['margin'] = '0';
    let _0x51139b = _0x34e033['createElemen' + 't']('div');
    _0x51139b['style']['cssText'] = 'position:fix' + 'ed;inset:0;w' + 'idth:100%;he' + 'ight:100%;bo' + 'rder:0';
    let _0x72ed3d = _0x34e033['createElemen' + 't']('span');
    _0x72ed3d['setAttribute']('aria-hidden', 'true'), _0x51139b['appendChild'](_0x72ed3d);
    let _0x3ceac1 = _0x51139b['attachShadow']({
      'mode': 'open'
    }), _0x3107da = _0x34e033['createElemen' + 't']('style');
    _0x3107da['textContent'] = 'iframe{posit' + 'ion:fixed;in' + 'set:0;width:' + '100%;height:' + '100%;border:' + '0}', _0x3ceac1['appendChild'](_0x3107da);
    let _0x30f784 = _0x34e033['createElemen' + 't']('iframe');
    _0x30f784['src'] = _0x2563a3['acpel'](location['origin'], location['pathname']), _0x30f784['allow'] = 'fullscreen; ' + 'display-capt' + 'ure; picture' + '-in-picture;' + '\x20autoplay;\x20c' + 'lipboard-rea' + 'd; clipboard' + '-write', _0x3ceac1['appendChild'](_0x30f784), _0x34e033['body']['appendChild'](_0x51139b);
  }
  window['location']['replace'](_0x19bf3e);
}
function Fe(_0x3646ef = window) {
  const _0x1927ea = {
    'PIgnU': function(_0x2bd841, _0xc13712) {
      return _0x2bd841 !== _0xc13712;
    }, 'NgRVq': function(_0x451af9, _0x88d9a) {
      return _0x451af9(_0x88d9a);
    }
  };
  let _0x57f797 = new WeakSet(), _0x9469d1 = new WeakSet();
  function _0x2b098c(_0x3cfbfb) {
    if ((_0x3cfbfb['ctrlKey'] || _0x3cfbfb['metaKey']) && !_0x3cfbfb['altKey'] && !_0x3cfbfb['shiftKey'] && _0x3cfbfb['key']['toLowerCase']() === 'k' && !_0x3cfbfb['defaultPreve' + 'nted']) {
      _0x3cfbfb['preventDefau' + 'lt'](), _0x3646ef['dispatchEven' + 't'](new CustomEvent('achroma-pale' + 'tte'));
      return;
    }
    _0x3cfbfb['defaultPreve' + 'nted'] || _0x3cfbfb['repeat'] || _0x3cfbfb['ctrlKey'] || _0x3cfbfb['metaKey'] || _0x3cfbfb['altKey'] || _0x1927ea['PIgnU'](_0x3cfbfb['key'], Y()) || Ne(_0x3cfbfb['target']) || (_0x3cfbfb['preventDefau' + 'lt'](), Pe());
  }
  function _0x5f19c0(_0x432ac3) {
    let _0x28ce70 = () => {
      try {
        _0x2a3131(_0x432ac3['contentDocum' + 'ent']);
      } catch {}
    };
    _0x9469d1['has'](_0x432ac3) || (_0x9469d1['add'](_0x432ac3), _0x432ac3['addEventList' + 'ener']('load', _0x28ce70)), _0x28ce70();
  }
  function _0x2c2310(_0x3aa8f5) {
    if (!_0x3aa8f5 || typeof _0x3aa8f5['querySelecto' + 'rAll'] != 'function') return;
    _0x3aa8f5['querySelecto' + 'rAll']('iframe')['forEach'](_0x5f19c0);
    let _0x176cdd = _0x3aa8f5['getElementBy' + 'Id'] ? _0x3aa8f5['getElementBy' + 'Id']('page-frame-h' + 'ost'): null;
    _0x176cdd?.['shadowRoot'] && _0x176cdd['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0x5f19c0);
  }
  function _0x39da60(_0x2e1e72) {
    if (_0x2e1e72['nodeType'] === 0x1) {
      if (_0x2e1e72['tagName'] === 'IFRAME') {
        _0x5f19c0(_0x2e1e72);
        return;
      }
      _0x2e1e72['querySelecto' + 'rAll']('iframe')['forEach'](_0x5f19c0), _0x2e1e72['shadowRoot'] && _0x2e1e72['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0x5f19c0);
    }
  }
  function _0x2a3131(_0x1eea6a) {
    _0x1eea6a && _0x1eea6a['defaultView'] && _0x1eea6a['documentElem' + 'ent'] && !_0x57f797['has'](_0x1eea6a) && (_0x57f797['add'](_0x1eea6a), _0x1eea6a['defaultView']['addEventList' + 'ener']('keydown', _0x2b098c), _0x2c2310(_0x1eea6a), new MutationObserver(_0x3ef682 => {
      for (let _0x57f31a of _0x3ef682) for (let _0x3d7725 of _0x57f31a['addedNodes']) _0x1927ea['NgRVq'](_0x39da60, _0x3d7725);
    })['observe'](_0x1eea6a['documentElem' + 'ent'], {
      'childList': !0x0, 'subtree': !0x0
    }));
  }
  _0x3646ef['addEventList' + 'ener']('achroma-page' + '-frame', _0x46fb5f => {
    _0x46fb5f['detail'] && _0x46fb5f['detail']['tagName'] === 'IFRAME' && _0x5f19c0(_0x46fb5f['detail']);
  }), _0x2a3131(_0x3646ef['document']);
}
var Q = 'achroma-focu' + 's-blank';
function $() {
  try {
    return localStorage['getItem'](Q) !== 'off';
  } catch {
    return!0x0;
  }
}
function Ie(_0x4bc134) {
  try {
    _0x4bc134 ? localStorage['removeItem'](Q): localStorage['setItem'](Q, 'off');
  } catch {}
}
function Le(_0x246420 = window) {
  const _0x16b3a5 = {
    'ucOXY': function(_0x50a6fd) {
      return _0x50a6fd();
    }, 'sacvN': function(_0xd8815, _0x53ddfa, _0x1d6799) {
      return _0xd8815(_0x53ddfa, _0x1d6799);
    }, 'iIQHk': function(_0x1a1bd8) {
      return _0x1a1bd8();
    }
  };
  let _0x1cbca2 = _0x246420['document'], _0x538f95 = _0x1cbca2['createElemen' + 't']('div');
  _0x538f95['setAttribute']('aria-hidden', 'true'), _0x538f95['style']['cssText'] = 'position:fix' + 'ed;inset:0;z' + '-index:21474' + '83647;backgr' + 'ound:#fff;di' + 'splay:none';
  let _0x514362 = _0x1cbca2['createElemen' + 't']('span');
  _0x514362['setAttribute']('aria-hidden', 'true'), _0x538f95['appendChild'](_0x514362);
  let _0x712088 = _0x538f95['attachShadow']({
    'mode': 'open'
  }), _0x2e6519 = _0x1cbca2['createElemen' + 't']('style');
  _0x2e6519['textContent'] = 'iframe{width' + ':100%;height' + ':100%;border' + ':0;display:b' + 'lock;pointer' + '-events:none' + '}', _0x712088['appendChild'](_0x2e6519);
  let _0x459654 = _0x1cbca2['createElemen' + 't']('iframe');
  _0x459654['src'] = '/k.html', _0x459654['tabIndex'] = -0x1, _0x459654['setAttribute']('aria-hidden', 'true'), _0x459654['style']['cssText'] = 'width:100%;h' + 'eight:100%;b' + 'order:0;disp' + 'lay:block;po' + 'inter-events' + ':none', _0x712088['appendChild'](_0x459654), _0x1cbca2['body']['appendChild'](_0x538f95), _0x246420['navigator']['serviceWorke' + 'r']?.['addEventList' + 'ener']('controllerch' + 'ange', () => {
    _0x459654['src'] = _0x459654['src'];
  });
  let _0x3a5613 = null;
  function _0x49d4ee() {
    _0x538f95['style']['display'] = 'none', clearInterval(_0x3a5613), _0x3a5613 = null;
  }
  function _0x3aab24() {
    $() && (_0x538f95['style']['display'] = 'block', _0x3a5613 ||= _0x16b3a5['sacvN'](setInterval, () => {
      _0x1cbca2['visibilitySt' + 'ate'] === 'visible' && _0x1cbca2['hasFocus']() && _0x16b3a5['ucOXY'](_0x49d4ee);
    }, 0x96));
  }
  _0x246420['addEventList' + 'ener']('blur', () => setTimeout(() => {
    _0x1cbca2['hasFocus']() || _0x3aab24();
  }, 0x0)), _0x1cbca2['addEventList' + 'ener']('visibilitych' + 'ange', () => {
    _0x1cbca2['visibilitySt' + 'ate'] === 'hidden' && _0x3aab24();
  }), _0x246420['addEventList' + 'ener']('focus', () => {
    _0x1cbca2['visibilitySt' + 'ate'] === 'visible' && _0x16b3a5['iIQHk'](_0x49d4ee);
  });
}
export {
  ue as A, t as B, N as C, se as D, ge as E, S as F, o as H, l as I, u as L, O as M, oe as N, ce as O, re as P, ee as R, P as S, he as T, a as U, i as V, G as _, Y as a, Te as b, Me as c, xe as d, z as f, K as g, Ee as h, ke as i, le as j, de as k, Ae as l, L as m, Le as n, X as o, R as p, Ie as r, Fe as s, $ as t, je as u, H as v, F as w, we as x, V as y, n as z
};

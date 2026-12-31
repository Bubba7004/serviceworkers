import {
  a as _0x380356
}
from './mobileNav-CSI7VNvU.js';
import {
  u as _0x427b8f
}
from './customBackground-CNccQVTm.js';
var n = 'achroma-sear' + 'ch-engine', r = [{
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
}], i = 'duckduckgo';
function a() {
  let _0x2b39c9 = i;
  try {
    _0x2b39c9 = localStorage.getItem('achroma-sear' + 'ch-engine') || 'duckduckgo';
  } catch {}return r.find(_0x5bd6ee => _0x5bd6ee.id === _0x2b39c9) || r[0];
}
function o(_0x339039) {
  try {
    localStorage.setItem(n, _0x339039);
  } catch {}
}
function s(_0x2d7b2f) {
  return a().url + encodeURIComponent(_0x2d7b2f);
}
var c = 'achroma-user' + 'scripts', l = 'achroma-us-v' + 'alues:';
function u() {
  try {
    let _0x4a1a64 = JSON.parse(localStorage.getItem(c) || '[]');
    return Array.isArray(_0x4a1a64) ? _0x4a1a64: [];
  } catch {
    return[];
  }
}
function d(_0x2eba4f) {
  const _0x16d79f = {
    'CEYKD': function(_0x1a8b72, _0x29af16) {
      return _0x1a8b72 === _0x29af16;
    }
  };
  try {
    localStorage.setItem(c, JSON.stringify(_0x2eba4f));
  } catch (_0x2d8ca2) {
    throw _0x2d8ca2 && (_0x16d79f.CEYKD(_0x2d8ca2.name, 'QuotaExceede' + 'dError') || _0x2d8ca2.code === 22) ? Error('Not enough b' + 'rowser stora' + 'ge left for ' + 'this script.' + ' Remove anot' + 'her script (' + 'or clear old' + ' site data) ' + 'and try agai' + 'n.'): _0x2d8ca2;
  }
}
var f = new Set(['match', 'include', 'exclude', 'exclude-matc' + 'h', 'require', 'grant', 'connect', 'resource']);
function p(_0x41e16b) {
  const _0x3e4d6d = {
    'GhxxL': function(_0x18d4f5, _0xed9b79) {
      return _0x18d4f5 in _0xed9b79;
    }
  };
  let _0x2087c0 = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/['exec'](_0x41e16b);
  if (!_0x2087c0) return null;
  let _0x3c02a3 = {};
  for (let _0x4419a8 of _0x2087c0[1].split('\n')) {
    let _0x4c417f = /^\s*\/\/\s*@([\w:-]+)(?:\s+(.*?))?\s*$/['exec'](_0x4419a8);
    if (!_0x4c417f) continue;
    let _0x96bdce = _0x4c417f[1].toLowerCase(), _0x5b9389 = (_0x4c417f[2] || '').trim();
    f.has(_0x96bdce) ? (_0x3c02a3[_0x96bdce] ||= []).push(_0x5b9389): _0x3e4d6d.GhxxL(_0x96bdce, _0x3c02a3) || (_0x3c02a3[_0x96bdce] = _0x5b9389 || !0);
  }
  return _0x3c02a3;
}
function m(_0x239efc) {
  return _0x239efc.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}
function h(_0x19a9dd, _0x104a9a) {
  const _0x560e6a = {
    'ZTqWt': function(_0x80caf9, _0x5c5e1c) {
      return _0x80caf9 + _0x5c5e1c;
    }
  };
  if (_0x19a9dd === '<all_urls>') return /^(https?|file|ftp):/['test'](_0x104a9a.protocol);
  let _0x5820df = /^(\*|https?|file|ftp|wss?):\/\/(\*|\*\.[^/*]+|[^/*]+)?(\/.*)$/['exec'](_0x19a9dd);
  if (!_0x5820df) return!0x1;
  let[, _0xd64603, _0xf1b939 = '', _0x4cfc13] = _0x5820df, _0x5847e5 = _0x104a9a['protocol']['slice'](0x0, -0x1);
  if (_0xd64603 === '*' ? !/^(https?)$/['test'](_0x5847e5): _0xd64603 !== _0x5847e5) return!0x1;
  if (_0xf1b939 && _0xf1b939 !== '*') {
    if (_0xf1b939['startsWith']('*.')) {
      let _0x422f22 = _0xf1b939['slice'](0x2);
      if (_0x104a9a['hostname'] !== _0x422f22 && !_0x104a9a['hostname']['endsWith'](_0x560e6a['ZTqWt']('.', _0x422f22))) return!0x1;
    } else {
      if (_0x104a9a['hostname'] !== _0xf1b939) return!0x1;
    }
  }
  return RegExp('^' + _0x4cfc13['split']('*')['map'](m)['join']('.*') + '$')['test'](_0x104a9a['pathname'] + _0x104a9a['search']);
}
function g(_0x16193b, _0x1e9f9d) {
  const _0x1e55df = {
    'tcbAl': function(_0x252aec, _0x8acf92) {
      return _0x252aec + _0x8acf92;
    }
  };
  if (_0x16193b === '*') return!0x0;
  let _0x3adbb7 = /^\/(.*)\/([a-z]*)$/['exec'](_0x16193b);
  try {
    if (_0x3adbb7) return new RegExp(_0x3adbb7[0x1], _0x3adbb7[0x2]['replace'](/[^gimsuy]/g, ''))['test'](_0x1e9f9d['href']);
  } catch {
    return!0x1;
  }
  return RegExp(_0x1e55df['tcbAl']('^', _0x16193b['split']('*')['map'](m)['join']('.*')) + '$')['test'](_0x1e9f9d['href']);
}
function _(_0x57540b, _0x1ef697) {
  let _0xfe9baf = _0x57540b['match'] || [], _0x31718b = _0x57540b['include'] || [];
  return!(!_0xfe9baf['length'] && !_0x31718b['length'] || !(_0xfe9baf['some'](_0x660e7a => h(_0x660e7a, _0x1ef697)) || _0x31718b['some'](_0x54cc5b => g(_0x54cc5b, _0x1ef697))) || (_0x57540b['exclude-matc' + 'h'] || [])['some'](_0x79d92c => h(_0x79d92c, _0x1ef697)) || (_0x57540b['exclude'] || [])['some'](_0xdc89c0 => g(_0xdc89c0, _0x1ef697)));
}
var v = [{
  'id': 'builtin-bloo' + 'ket-xgui', 'name': 'Blooket X-GU' + 'I', 'description': 'Cheat menu f' + 'or Blooket (' + 'X-GUI from G' + 'reasy Fork).' + '\x20Downloads\x20t' + 'he\x20first\x20tim' + 'e you open B' + 'looket.', 'url': 'https://upda' + 'te.greasyfor' + 'k.org/script' + 's/595886/X-G' + 'UI%20CLIENT%' + '20FOR%20BLOO' + 'KET.user.js', 'match': ['*://*.blooke' + 't.com/*', '*://blooket.' + 'com/*'], 'runAt': 'document-end'
}], y = 'achroma-us-b' + 'uiltin-off', b = 'achroma-us-b' + 'uiltin', x = 0x5265c00;
function S() {
  try {
    return JSON['parse'](localStorage['getItem'](y) || '[]');
  } catch {
    return[];
  }
}
function C() {
  let _0x35ac51 = S();
  return v['map'](_0x4b55c9 => ({
    'id': _0x4b55c9['id'], 'builtin': !0x0, 'enabled': !_0x35ac51['includes'](_0x4b55c9['id']), 'meta': {
      'name': _0x4b55c9['name'], 'description': _0x4b55c9['description'], 'match': _0x4b55c9['match'], 'run-at': _0x4b55c9['runAt']
    }
  }));
}
function ee(_0x3e032d, _0x2d1e9d) {
  let _0x152f0e = S()['filter'](_0x43e214 => _0x43e214 !== _0x3e032d);
  _0x2d1e9d || _0x152f0e['push'](_0x3e032d), localStorage['setItem'](y, JSON['stringify'](_0x152f0e));
}
var w = new Map();
async function T(_0x238cf4) {
  let _0x42532a = await fetch(_0x238cf4['url'], {
    'cache': 'no-cache'
  });
  if (!_0x42532a['ok']) throw Error('HTTP ' + _0x42532a['status']);
  let _0x1bad4 = await _0x42532a['text'](), _0x5a2b1a = p(_0x1bad4) || {}, _0x4c988e = [];
  for (let _0x5aea86 of _0x5a2b1a['require'] || []) {
    let _0x2d4a84 = await fetch(_0x5aea86);
    if (!_0x2d4a84['ok']) throw Error('@require\x20' + _0x5aea86 + ': HTTP ' + _0x2d4a84['status']);
    _0x4c988e['push']({
      'url': _0x5aea86, 'code': await _0x2d4a84['text']()
    });
  }
  return {
    'code': _0x1bad4, 'requires': _0x4c988e, 'meta': _0x5a2b1a, 'fetched': Date['now']()
  };
}
function E(_0xc6bf06) {
  const _0x46db0d = {
    'tLAge': function(_0x3bf8e6, _0x3d5a9a) {
      return _0x3bf8e6(_0x3d5a9a);
    }, 'boEoY': function(_0x12aaa4, _0x56f526) {
      return _0x12aaa4(_0x56f526);
    }
  };
  if (w['has'](_0xc6bf06['id'])) return w['get'](_0xc6bf06['id']);
  let _0x191419 = 'https://achr' + 'oma.invalid/' + 'userscripts/' + _0xc6bf06['id'], _0x4ecb6e = ((async() => {
    let _0x5a154b = null;
    try {
      _0x5a154b = await caches['open'](b);
    } catch {}let _0x501694 = _0x5a154b ? await _0x5a154b['match'](_0x191419)['then'](_0x1acf75 => _0x1acf75 ? _0x1acf75['json'](): null)['catch'](() => null): null, _0x2fb22e = _0x38a3cc => _0x5a154b?.['put'](_0x191419, new Response(JSON['stringify'](_0x38a3cc), {
      'headers': {
        'content-type': 'application/' + 'json'
      }
    }))['catch'](() => {});
    if (_0x501694?.['code']) return Date['now']() - (_0x501694['fetched'] || 0x0) > x && T(_0xc6bf06)['then'](_0x3f3d39 => {
      _0x2fb22e(_0x3f3d39), w['set'](_0xc6bf06['id'], Promise['resolve'](_0x3f3d39));
    })['catch'](() => {}), _0x501694;
    let _0x4201c7 = await _0x46db0d['tLAge'](T, _0xc6bf06);
    return _0x46db0d['boEoY'](_0x2fb22e, _0x4201c7), _0x4201c7;
  })());
  return _0x4ecb6e['catch'](() => w['delete'](_0xc6bf06['id'])), w['set'](_0xc6bf06['id'], _0x4ecb6e), _0x4ecb6e;
}
function te(_0x46f99f, _0x5a62d9, _0x42e5e3) {
  const _0x2d54de = {
    'kKOQS': function(_0x1dae21) {
      return _0x1dae21();
    }, 'qnyKL': function(_0x102608, _0x14f4a6, _0x17f28f) {
      return _0x102608(_0x14f4a6, _0x17f28f);
    }, 'KhVco': function(_0x3e6c78, _0x26d26d) {
      return _0x3e6c78(_0x26d26d);
    }, 'NTAOY': function(_0x46b2d7, _0x52e0bb) {
      return _0x46b2d7 + _0x52e0bb;
    }, 'ihCSL': function(_0x47147a, _0x38a541) {
      return _0x47147a(_0x38a541);
    }
  };
  let _0x58ebad = _0x2d54de['NTAOY'](l, _0x46f99f['id']), _0x511b9e = () => {
    try {
      return JSON['parse'](localStorage['getItem'](_0x58ebad) || '{}');
    } catch {
      return {};
    }
  }, _0x24778f = _0xf36ae => {
    try {
      localStorage['setItem'](_0x58ebad, JSON['stringify'](_0xf36ae));
    } catch {}
  }, _0x1fa4df = () => {
    try {
      return String(_0x42e5e3['url']);
    } catch {
      return '';
    }
  }, _0x51b62e = {
    'script': {
      ..._0x46f99f['meta'], 'name': _0x46f99f['meta']['name'], 'version': _0x46f99f['meta']['version'] || ''
    }, 'scriptHandler': 'achroma', 'version': '1.0', 'scriptMetaStr': (/\/\/\s*==UserScript==[\s\S]*?\/\/\s*==\/UserScript==/['exec'](_0x46f99f['code']) || [''])[0x0]
  }, _0x213f6a = (_0x19b29b, _0x328db0) => {
    let _0x32bcc3 = _0x2d54de['kKOQS'](_0x511b9e);
    return Object['prototype']['hasOwnProper' + 'ty']['call'](_0x32bcc3, _0x19b29b) ? _0x32bcc3[_0x19b29b]: _0x328db0;
  }, _0x502434 = (_0x27c272, _0x2f4aee) => {
    let _0x1a32c8 = _0x511b9e();
    _0x1a32c8[_0x27c272] = _0x2f4aee, _0x24778f(_0x1a32c8);
  }, _0x26adc5 = _0x9cc846 => {
    let _0x465004 = _0x511b9e();
    delete _0x465004[_0x9cc846], _0x24778f(_0x465004);
  }, _0x359e8e = () => Object['keys'](_0x511b9e()), _0x18a1b6 = _0x2c1f5c => {
    let _0x68e94b = _0x5a62d9['document'], _0x42b497 = _0x68e94b['createElemen' + 't']('style');
    return _0x42b497['textContent'] = String(_0x2c1f5c), (_0x68e94b['head'] || _0x68e94b['documentElem' + 'ent'])['appendChild'](_0x42b497), _0x42b497;
  }, _0x50834b = (_0x241e2a = {}) => {
    let _0x5d70f1 = new AbortController(), _0x578e2b = (_0x3beb4f, _0x593e5a) => {
      try {
        typeof _0x3beb4f == 'function' && _0x3beb4f(_0x593e5a);
      } catch (_0x212df8) {
        console['error']('[userscript]', _0x212df8);
      }
    }, _0x155f86 = _0x241e2a['timeout'] ? setTimeout(() => {
      _0x5d70f1['abort'](), _0x578e2b(_0x241e2a['ontimeout'], {});
    }, _0x241e2a['timeout']): null;
    return _0x5a62d9['fetch'](_0x241e2a['url'], {
      'method': _0x241e2a['method'] || 'GET', 'headers': _0x241e2a['headers'] || {}, 'body': _0x241e2a['data'], 'signal': _0x5d70f1['signal'], 'credentials': _0x241e2a['anonymous'] ? 'omit': 'include'
    })['then'](async _0x1f0c9b => {
      _0x155f86 && clearTimeout(_0x155f86);
      let _0x3e0f7a = (_0x241e2a['responseType'] || '')['toLowerCase'](), _0x4fe3fc, _0x143fb3 = '';
      if (_0x3e0f7a === 'arraybuffer') _0x4fe3fc = await _0x1f0c9b['arrayBuffer']();
      else {
        if (_0x3e0f7a === 'blob') _0x4fe3fc = await _0x1f0c9b['blob']();
        else {
          if (_0x143fb3 = await _0x1f0c9b['text'](), _0x3e0f7a === 'json') try {
            _0x4fe3fc = JSON['parse'](_0x143fb3);
          } catch {
            _0x4fe3fc = null;
          } else _0x4fe3fc = _0x143fb3;
        }
      }
      let _0x544e4a = [..._0x1f0c9b['headers']]['map'](([_0x35b54f, _0x4f262c]) => _0x35b54f + ':\x20' + _0x4f262c)['join']('\x0d\x0a'), _0x4223fc = {
        'status': _0x1f0c9b['status'], 'statusText': _0x1f0c9b['statusText'], 'readyState': 0x4, 'finalUrl': _0x1f0c9b['url'] || _0x241e2a['url'], 'responseHeaders': _0x544e4a, 'response': _0x4fe3fc, 'responseText': _0x143fb3
      };
      _0x2d54de['qnyKL'](_0x578e2b, _0x241e2a['onload'], _0x4223fc), _0x578e2b(_0x241e2a['onloadend'], _0x4223fc);
    })['catch'](_0x5505c0 => {
      _0x155f86 && clearTimeout(_0x155f86), _0x5505c0?.['name'] !== 'AbortError' && (_0x578e2b(_0x241e2a['onerror'], {
        'error': String(_0x5505c0), 'status': 0x0
      }), _0x578e2b(_0x241e2a['onloadend'], {
        'error': String(_0x5505c0), 'status': 0x0
      }));
    }), {
      'abort': () => _0x5d70f1['abort']()
    };
  }, _0xefcedf = _0x4255db => {
    navigator['clipboard']?.['writeText'](String(_0x4255db))['catch'](() => {});
  }, _0x3b0839 = _0x2bcca2 => {
    try {
      window['__achromaShe' + 'll']?.['openUrl']?.(new URL(_0x2bcca2, _0x1fa4df())['href']);
    } catch {}return {
      'close'() {}
    };
  }, _0x4e673f = (_0x1957ad, _0x1add12) => {
    let _0xc4b954 = typeof _0x1957ad == 'string' ? {
      'text': _0x1957ad, 'title': _0x1add12
    }
    : _0x1957ad || {};
    window['achromaNotif' + 'y']?.({
      'title': _0xc4b954['title'] || _0x46f99f['meta']['name'], 'body': _0xc4b954['text'] || '', 'icon': 'puzzle', 'label': 'Userscript'
    });
  }, _0x3c044b = (..._0x157fed) => console['log']('[' + _0x46f99f['meta']['name'] + ']', ..._0x157fed), _0x493fe2 = _0x45ed66 => _0x46f99f['resources']?.[_0x45ed66]?.['text'] ?? null, _0x141d30 = _0x1f8cbd => {
    let _0x5667f6 = _0x46f99f['resources']?.[_0x1f8cbd];
    return _0x5667f6 ? 'data:' + _0x5667f6['type']['split'](';')[0x0] + (';charset=utf' + '-8,') + _0x2d54de['KhVco'](encodeURIComponent, _0x5667f6['text']): null;
  }, _0x122b9f = _0x589e21 => (..._0x37830b) => Promise['resolve']()['then'](() => _0x589e21(..._0x37830b));
  return {
    'GM': {
      'info': _0x51b62e, 'getValue': _0x122b9f(_0x213f6a), 'setValue': _0x122b9f(_0x502434), 'deleteValue': _0x122b9f(_0x26adc5), 'listValues': _0x122b9f(_0x359e8e), 'addStyle': _0x122b9f(_0x18a1b6), 'setClipboard': _0x2d54de['ihCSL'](_0x122b9f, _0xefcedf), 'openInTab': _0x122b9f(_0x3b0839), 'notification': _0x122b9f(_0x4e673f), 'getResourceText': _0x122b9f(_0x493fe2), 'getResourceUrl': _0x2d54de['ihCSL'](_0x122b9f, _0x141d30), 'xmlHttpRequest': _0x50834b
    }, 'GM_info': _0x51b62e, 'GM_getValue': _0x213f6a, 'GM_setValue': _0x502434, 'GM_deleteValue': _0x26adc5, 'GM_listValues': _0x359e8e, 'GM_addStyle': _0x18a1b6, 'GM_xmlhttpRequest': _0x50834b, 'GM_setClipboard': _0xefcedf, 'GM_openInTab': _0x3b0839, 'GM_notification': _0x4e673f, 'GM_log': _0x3c044b, 'GM_getResourceText': _0x493fe2, 'GM_getResourceURL': _0x141d30, 'unsafeWindow': _0x5a62d9
  };
}
var D = ['GM', 'GM_info', 'GM_getValue', 'GM_setValue', 'GM_deleteVal' + 'ue', 'GM_listValue' + 's', 'GM_addStyle', 'GM_xmlhttpRe' + 'quest', 'GM_setClipbo' + 'ard', 'GM_openInTab', 'GM_notificat' + 'ion', 'GM_log', 'GM_getResour' + 'ceText', 'GM_getResour' + 'ceURL', 'unsafeWindow'];
function O(_0x23cf7a, _0x5a0f31, _0x583d52) {
  const _0x4cfd70 = {
    'vdeqI': function(_0x1f76a0, _0xd3dbc9, _0x45d6a6, _0x3e8fed) {
      return _0x1f76a0(_0xd3dbc9, _0x45d6a6, _0x3e8fed);
    }
  };
  let _0x4a599e = _0x5a0f31['document'], _0x5b2bdb = '__achromaUS_' + Math['random']()['toString'](0x24)['slice'](0x2);
  Object['defineProper' + 'ty'](_0x5a0f31, _0x5b2bdb, {
    'value': _0x4cfd70['vdeqI'](te, _0x23cf7a, _0x5a0f31, _0x583d52), 'configurable': !0x0
  });
  let _0x2936c4 = [...(_0x23cf7a['requires'] || [])['map'](_0x1e47e6 => _0x1e47e6['code']), _0x23cf7a['code']]['join']('\x0a;\x0a'), _0x590aef = '(function(){' + 'var __a=wind' + 'ow[' + JSON['stringify'](_0x5b2bdb) + ('];delete win' + 'dow[') + JSON['stringify'](_0x5b2bdb) + '];(function(' + D['join'](',') + '){\x0a' + _0x2936c4 + ('\x0a}).call(win' + 'dow,') + D['map'](_0x4f4378 => '__a.' + _0x4f4378)['join'](',') + (');})();\n//# ' + 'sourceURL=us' + 'erscript:') + encodeURIComponent(_0x23cf7a['meta']['name']), _0x3ad14c = _0x4a599e['createElemen' + 't']('script');
  _0x3ad14c['textContent'] = _0x590aef, (_0x4a599e['head'] || _0x4a599e['documentElem' + 'ent'])['appendChild'](_0x3ad14c), _0x3ad14c['remove']();
}
function k(_0x38b429, _0x20141c, _0x1d773c) {
  let _0xfb3dc5 = _0x38b429['document'];
  if (_0x20141c === 'document-sta' + 'rt') {
    _0x1d773c();
    return;
  }
  let _0x7767b7 = () => _0x20141c === 'document-idl' + 'e' ? setTimeout(_0x1d773c, 0x0): _0x1d773c();
  _0xfb3dc5['readyState'] === 'loading' ? _0xfb3dc5['addEventList' + 'ener']('DOMContentLo' + 'aded', _0x7767b7, {
    'once': !0x0
  }): _0x7767b7();
}
function ne() {
  const _0xf2a25 = {
    'PhoBa': function(_0x21736e, _0xf06c57) {
      return _0x21736e(_0xf06c57);
    }
  };
  let {
    ManagedPlugin: _0x57c3f3
  }
  = window['$netCtl'];
  class _0x217b29 extends _0x57c3f3 {
    constructor() {
      super('achroma-user' + 'scripts', []);
    }
    ['install'](_0x1a8e78) {
      const _0x1a8bc6 = {
        'GQsSz': function(_0x52a98e, _0x333f21) {
          return _0xf2a25['PhoBa'](_0x52a98e, _0x333f21);
        }, 'UJdHq': function(_0x412070, _0x230e8f, _0xfaa924, _0x57cab1) {
          return _0x412070(_0x230e8f, _0xfaa924, _0x57cab1);
        }
      };
      super['install'](_0x1a8e78), this['tap'](_0x1a8e78['hooks']['init']['post'], _0x2064fd => {
        if (!_0x2064fd?.['window']) return;
        let _0x4f406f;
        try {
          _0x4f406f = new URL(_0x1a8bc6['GQsSz'](String, _0x2064fd['client']['url']));
        } catch {
          return;
        }
        for (let _0x5c610c of C()) {
          if (!_0x5c610c['enabled'] || !_0x2064fd['isTopLevel'] && _0x5c610c['meta']['noframes'] || !_(_0x5c610c['meta'], _0x4f406f)) continue;
          let _0x1c3829 = v['find'](_0x5d4bf1 => _0x5d4bf1['id'] === _0x5c610c['id']);
          _0x1a8bc6['GQsSz'](E, _0x1c3829)['then'](_0x288c8b => {
            let _0x51087a = {
              'id': _0x5c610c['id'], 'code': _0x288c8b['code'], 'requires': _0x288c8b['requires'], 'resources': {}, 'meta': {
                ..._0x288c8b['meta'], 'name': _0x5c610c['meta']['name']
              }
            };
            k(_0x2064fd['window'], _0x1c3829['runAt'], () => {
              try {
                O(_0x51087a, _0x2064fd['window'], _0x2064fd['client']);
              } catch (_0x31789e) {
                console['error']('[userscript ' + _0x5c610c['meta']['name'] + ']', _0x31789e);
              }
            });
          })['catch'](_0x3cd4e5 => console['warn']('[userscript ' + _0x5c610c['meta']['name'] + ('] couldn\'t d' + 'ownload\x20it'), _0x3cd4e5));
        }
        for (let _0x26e2e7 of u()) {
          if (!_0x26e2e7['enabled'] || !_0x26e2e7['meta'] || !_0x2064fd['isTopLevel'] && _0x26e2e7['meta']['noframes'] || !_(_0x26e2e7['meta'], _0x4f406f)) continue;
          let _0x87c60f = ['document-sta' + 'rt', 'document-end', 'document-idl' + 'e']['includes'](_0x26e2e7['meta']['run-at']) ? _0x26e2e7['meta']['run-at']: 'document-idl' + 'e';
          _0x1a8bc6['UJdHq'](k, _0x2064fd['window'], _0x87c60f, () => {
            try {
              O(_0x26e2e7, _0x2064fd['window'], _0x2064fd['client']);
            } catch (_0x587ada) {
              console['error']('[userscript ' + _0x26e2e7['meta']['name'] + ']', _0x587ada);
            }
          });
        }
      });
    }
  }
  return new _0x217b29();
}
var A = 'achroma-side' + 'bar-layout', re = [{
  'id': 'classic', 'name': 'Classic'
}, {
  'id': 'compact', 'name': 'Compact'
}], j = 'achroma-side' + 'bar-layout-c' + 'hange', M = 'achroma-coll' + 'apsed-widget' + 's';
try {
  let e = new Set(JSON['parse'](localStorage['getItem'](M) || '[]'));
  e['has']('nav-grid') && !localStorage['getItem']('achroma-side' + 'bar-layout') && localStorage['setItem'](A, 'compact'), (e['has']('nav-grid') || e['has']('shortcuts')) && (e['delete']('nav-grid'), e['delete']('shortcuts'), localStorage['setItem'](M, JSON['stringify']([...e])));
} catch {}function ie() {
  try {
    return localStorage['getItem']('achroma-side' + 'bar-layout') === 'compact' ? 'compact': 'classic';
  } catch {
    return 'classic';
  }
}
function ae() {
  try {
    return!!localStorage['getItem'](A);
  } catch {
    return!0x0;
  }
}
function oe(_0x7be465) {
  try {
    localStorage['setItem'](A, _0x7be465);
  } catch {}window['dispatchEven' + 't'](new Event(j));
}
function se(_0x36e53c) {
  const _0xc05a5d = {
    'TOFeC': function(_0x953661, _0x42278f) {
      return _0x953661 === _0x42278f;
    }, 'AfQoL': function(_0x1101fd) {
      return _0x1101fd();
    }
  };
  let _0x3ea8b7 = _0x14f40a => {
    (_0x14f40a['key'] === 'achroma-side' + 'bar-layout' || _0xc05a5d['TOFeC'](_0x14f40a['key'], null)) && _0xc05a5d['AfQoL'](_0x36e53c);
  };
  return window['addEventList' + 'ener'](j, _0x36e53c), window['addEventList' + 'ener']('storage', _0x3ea8b7), () => {
    window['removeEventL' + 'istener'](j, _0x36e53c), window['removeEventL' + 'istener']('storage', _0x3ea8b7);
  };
}
var N = 'achroma-them' + 'e', ce = '../bg/defaul' + 't.mp4?v=3', le = _0x380356() || _0x427b8f, P = [{
  'id': 'default', 'name': 'Default', 'swatch': 'linear-gradi' + 'ent(135deg,\x20' + '#8b5cf6, #3b' + '82f6)'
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
}], ue = 'default';
function F() {
  let _0x169621 = ue;
  try {
    _0x169621 = localStorage['getItem']('achroma-them' + 'e') || 'default';
  } catch {}return P['find'](_0x4f1601 => _0x4f1601['id'] === _0x169621) || P[0x0];
}
function de(_0x42a526) {
  try {
    localStorage['setItem'](N, _0x42a526);
  } catch {}
}
function fe(_0x5a6fa0 = F()) {
  return _0x5a6fa0['id'] === 'default' ? le ? '../bg/defaul' + 't-small.mp4': ce: '../bg/' + _0x5a6fa0['id'] + '.mp4';
}
var pe = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAUck' + 'lEQVR4nO2b25' + 'LkRpKeP/cIIE' + '+VdWiSzdOKJu' + '2lVrYXq3fSw0' + 'mPIpPpanQhMx' + '1Gwx1yyO6urq' + 'w8AYhw10UEkK' + 'jqYje5HLM1mT' + 'bMshJAAojwP/' + 'zwu0cU/Ev7/7' + 'uJ+38M8AfhD/' + '9N2fykPNwHzs' + 'fAYtCHvcvNlf' + 'j793C7Df7PPd' + 'hf0+7rtzxmub' + '2Fh73LTRJn1R' + 'jLdeb+LvPFa+' + 'Pv/q3B37n4//' + 'gPN3Q/Rey+YX' + 'i/xIc1fl5jaX' + 'EyCzGIIZoJYi' + 'QYcGl+xwCHF6' + '/O3ph+28ue3x' + '6jOIBkUzwEzD' + 'U2kjHpLK6O7o' + 'vjUpfnHXdDDq' + '9T5PTDFwz7Bd' + '6vcbvO3r/Ch1' + 'fmeat4NJOs2A' + 'CSsiuqiDnyG+' + 'X+haaQbSa18t' + 'E3G1j9Hm+HcD' + 'l0c3NxBVwliq' + 'UGJViW5MRHHf' + 'I71/7dEHS39N' + 'PR5IcuJnv4N/' + 'h5Ld5tkfRZwL' + '5MZl8rdgfeIp' + 'JUpHNkCGIgLv' + 'I7ANDnZ/pMIn' + 't6/5NTAUUuID' + 'kYF8tU3M3MVQ' + 'Hzxo0FEEWkx9' + 'M9yg9m/MXz8N' + 'bl+Kg2HKPkx3' + '+Hp7X4cI0Pn2' + 'cfvob8Ddidam' + '5BEk6vyKDgGA' + 'r2T9cAn0MglP' + 'HL5fxZe4YHju' + 'DMMZALBCIeRM' + '0dAW8QaR2PuP' + 'Tu8d4tfykMP4' + 'jJG1XfkcMxej' + '7+g2BL97SBdO' + 'uWPhfS5+52E4' + 'OpGa7CgJBwd8' + 'T1r2UARYzx47' + 'PjSbqnGiOAy1' + 'O87HJiDhDMcX' + 'EkmtNEFRkME2' + 'zrHtci3OL+3t' + 'NwQPUcsfPfOx' + 'Yht2Art3SFpE' + '2Mpqij6oLTYr' + 'Tgjvg4bb8g0L' + 'Pfnt/q+uzCXG' + 'B5+ow/+31+z/' + 'i7XJ5R0eIHEF' + 'GBGMvzgmifbO' + 'u4Cr4W0y/cQ+' + '8mKbr1f1vemh' + 'VMIQc8Bc+G5D' + 'oSEfA6Gvc6sJ' + 'dA+BQAAv5cqZ' + '8JhHwUAJ8BII' + 'DNAcFxF8Gl4F' + 'THag' + ('i4BsQ37r50Vw' + 'MzEI9Nm6/Ay8' + 'Dc8Gy4GTnbNH' + 'SX4nl8fKe/bA' + 'MviP8hHh88O3' + 'vKi01/AMRHnh' + '/Px78igpTJQt' + 'y9TJyggohI1C' + 'BRZVQcIdLk0r' + 'MVUMQNccccMR' + 'fPiJgrGSUjJA' + 'RzLWCMIkxm6d' + 'PAR4v2mRAyDv' + 'iJI5+rveMul2' + 'deBKAo9dS/je' + '9zFIgCASPgKC' + 'ah6L2oOkENCV' + 'IcizqgRPIIQN' + 'UCHKQgaYgMFu' + 'gJdB7pPNB5IH' + 'kgz1RTBNTHIc' + 'mTcY/CyGWOnn' + 'w/vdeLI6sPvQ' + 'iEX/owl+oUnY' + 'ATxViosyCz0E' + 'wrGRGTIAUcGT' + 'XdLoBHP2cQRx' + 'wQn+zGXUgeOX' + 'vkkBsO3nDILQ' + 'eP9BYZLq+kdF' + 'ACkiNPZv1yLB' + 'Nkcyv2mT/xCs' + 'JccB/VqQ6vXB' + 'SMattWAGjEaS' + 'WxCZm1JK5CYh' + 'MGVDJRcgHWyk' + 'Q7VsOrE7vBso' + 'qjAoqLIhhIcq' + 'F35Zgiu9zyPi' + '94yEt2ueVoDQ' + 'NhUt9fB4AXAa' + '3APwo++tbRJo' + 'sCXsziYwBkF9' + 'wFFaeRIvh1GL' + 'gJPdaAuBODEz' + 'FUHAQ3dwz3go' + 'UQ8QIkjqiWt6' + 'uXeJxMpfPoB2' + 't5n5e8TWvu84' + 'JdXtB7qA9CFC' + 'eIIThWbfipEK' + 'N6G2a5fLvNhB' + 'NUBBVFUFTkYi' + 'J+AavIYOBKBp' + 'KVvlSchWa22t' + 'NX/9SosVQjeR' + 'YQl+peFfcaOR' + 'wgIqLuiMjouc' + 'qIDMgonQU55I' + 'ZdbrkflvycVz' + 'ykBWePMwCMko' + 'NcnNgIwOTjHb' + 'JnzDLZngNQYr' + 'iKoARU5eLozK' + 'pVOuqV97mQHF' + 'LtK+AsNXEOCg' + '4NxloTV5rIWn' + 'zZzPRkcsaIR5' + 'AgY1iQyWPN/I' + 'DSeeBkDXtr2O' + 'UF7/OCszXkOk' + '9RbNIAr4xMZp' + 'ZeZu8Zg5N5P6' + 'Pfsem8HM58Eh' + 'Qz82JK2YTBBX' + 'evACjgrDRzHQ' + 'c61wLQ6HTHYF' + 'G1S7wYbXySWT' + 'xro6NJKIMpnQ' + 'XOFjhZ5GRxBk' + 'AmysiQhVxnzM' + 'wmCwsSaELDIr' + 'QsQksTmsLcgG' + 'yZIQ') + ('2c05ku9fS5J+' + 'dEIfVCEEWQCQ' + 'DDSc8AcJyVBT' + 'orY02mWDGYj7' + 'b4dFqYjid/U9' + 'XMXMhVI8q3FA' + 'AcEAUxVAREye' + '5kz/Qpkz0hCK' + 'sYWbVLrpe33K' + '5uuGo3LMICgC' + '51PJ733J/ueX' + 'e6Z0gdp2HA3Q' + 'gSaYISdaTQRn' + 'YnuTCM48NJdc' + 'ZzHZePav4SYZ' + '1NeXSf31N0sg' + 'g/xvPxhmJ/Um' + 'dB5rEKq0SkOi' + '6BZJlsA8kSQZ' + 'UgwlW75surz/' + 'nm+mu+WH/Gpt' + '0AsO/2vDm85f' + 'uHyJB7Dv0e90' + 'SyjKiDB5SIil' + 'ciVJne6L2nz5' + 'Pp+8XawpzExf' + 'nFy1MyOyohrj' + 'IrIrk6vYxQ7K' + '4RI1b2NXI7w2' + 'jEUYVliNwuVn' + 'y5vuG769f867' + 'tv+Xr7FdeLLQ' + 'C78yM/tCvUE0' + 'Pacx525HSkS0' + 'YQr/2V97sYQo' + 'Yp8JYoVCKRTy' + 'FZZ2N5Lvy8RT' + '7RpHalWKWYRd' + 'gxBghehTcUw1' + '0JQKtObCJRFm' + 'wXV3x59Rn/6v' + 'o1312/5rub13' + 'x99foCQLuiES' + 'PnI33ek/OZBu' + 'Ox25MsFR9Cqr' + 'M8slUmMedjKh' + 'NFpWmfbi9owE' + 'ttVLkR8wu6U0' + 'duZLfpalRl0S' + 'zZtld8sXnF19' + 'uv+O7mG766es' + '2r1S3Xiw3SlH' + 'LWtW/o8y3n4U' + 't66xB3liHy8+' + 'Etu/Oec+rIln' + 'DLdQyFMyiXyD' + '1X/4uJfBqE6F' + 'PqOL+9cuzJzE' + 'fsR4c4RSdcym' + '/ZKfEdUIEmtF' + 'y1V7zevObbm6' + '/49vprvt5+xd' + '3qjmVcITUCFO' + 'anLOKKu/UdvQ' + '3gStCISMRc6H' + 'Ois56cc1XzOI' + '3R3Wu0ukzLqP' + 'hTWjHmDE9kK/' + 'LG6c4XoZLqZa' + 'vAPtHp8mHMzA' + 'ow2YqHDqoIgU' + 'Vcsl1suVu94m' + '71iu3imkWzRC' + 'WQzQg5VIJkqA' + 'aWccX18oYuDZ' + 'yGjt35wP1ph0' + 'ggmZEtl9xHR6' + 'I1j1Yffj6h1k' + 'UDPn3Lr28f9P' + 'nRAcyJkUyXPn' + 'jPPK/43SP8sD' + '3TgOdUjQldXv' + 'h4DZk1cE7ERk' + 'UxM8') + ('7pzO78yLvjPa' + 'u4ZBEXrJolm2' + 'ZNCHEq+AUijn' + 'NOHbtuz7vjPe' + '+O9+zOj5yHM2' + 'aGihIllKSGMU' + 'coH/kINP4J1O' + 'KlyCjUIDtTo9' + 'Ge5Mms+Ci6Xw' + 'BQhyAl3osoyR' + 'OP3R5xwTyTPY' + 'MIi9CwaTdsnw' + '2kSx3vTw/8sP' + 'uR//P+e/788A' + 'M/79/w2O3Jlo' + 'kSajnREITCMe' + 'tIRvr85Psi/H' + 'Q+oXIRJj65IL' + 'Ny1C9owNPjMg' + 'itIVFFQbTkED' + 'nxmHpO/YnjcK' + 'DLPTi02rCMK9' + 'rQcL28BmB33v' + 'H28I4/737kj/' + 'd/4n++/d/85f' + 'EnHs+PpJwQ0U' + 'KHlcnfuDnu9q' + 'Se8KIGfFwB/r' + 'o+QKdI7SRLdK' + 'kjW+bYHxgso6' + 'I0GhCELnVsl1' + 'sEeDjv+GH3I/' + '/r3R/54/2f+P' + '7hz7w7vKVLPU' + 'ECi7gghLa+X8' + 'lTOeP3twsAz9' + '/2ghct0cBr9l' + 'Ych9S/isxqAO' + 'WebJk+DSQb0G' + 'OgDQ0BpUsDbw' + '9vWbcbBGffH3' + 'l7eMs/PvzAjw' + '8/cn+859AfMT' + 'dabS+6LFJZxg' + 'tLE58y9l8CYO' + 'QBT1dcLvmqz9' + 'SdSfgLIlIyzC' + 'ksjWZSsrhA1J' + 'IrDDmxOz2iLh' + 'z7Iz+2P9KGFq' + 'TY/7478P60Y3' + 'd+JFuq/kSJGq' + 'pzHQEf+6sVvE' + 'uHz0CoUyPC3K' + 'TnmYPzGzVg/q' + 'P7zAGZYWLFRq' + '0kKEG0pL1aPH' + 'yQgHlm3x3oU8' + '+9vke1KHUyI+' + 'VEn3rMMq02hM' + 'oSQy2UjP6m5B' + 'k+8ZPf236HDz' + 'DMxoiQS5JiMC' + 'YpKkqIoairCA' + 'GtlZ5StUmWkA' + 'qWlZhKo5HQBB' + 'a0U9UoW8a9+B' + 'R8rN5BtlKmx4' + 'Xwa0j/PwWAC5' + 'Wcc+uqSuZ1cJ' + 'lMwjBUBZVIDA' + '2NRprY0GpTz5' + 'uSFmt46i9GFm' + 'E+1QqTZfrc06' + 'WO89DRp74AYs' + 'MUerOX9EwkzI' + '2jjG8WsX4FD6' + 'iijSFQavyf5Q' + 'JTpPFZJcsdc8' + 'csAxkTRwlEDS' + 'xiyyquWDZLVn' + 'HJslmxjEuWTc' + 'siLmi0mdl2oc' + '/ZMi') + ('kPdKnnnDqO/Y' + 'F9d2QvB44ccX' + 'cGKwWW7FaouA' + 'jqgocP9xVcqL' + 'BM8kzTOMsNPq' + 'kB85h/QbVi7q' + 'AiBIm0Kixjy6' + 'pds1lcsWnWrN' + 'sNm3bFqt1w1W' + 'zYLNZs2g2rZk' + 'kbGqJGwEmzkt' + 'hhOLI/H9idd+' + 'zaRxZxQVtLaF' + '1/pEsdQ06kWp' + 'WaV4+fjHUOxE' + 'c14Dc0cyuFS2' + 'qtTgNBIquobJ' + 'qWbbtmu7zmar' + 'll216xbjes2z' + 'Xrds1Vs+Fqse' + 'FqecW6WbGILV' + 'GbCYA+dZyGE/' + 'v+wON5z+58xe' + '68Z9tueVzu2X' + 'ePHLs9x/7AsT' + '9zzolTMrKNlb' + '+LCf2W9gIAT2' + 'uDE8Y+Mq8Mbq' + 'gElqFhFZfcLF' + 'a8Wm14tbrhZn' + '3LdnnDtt2wbN' + 'asmgVtXLKKC1' + 'bNinW7njQgVA' + '3IlhnywDmtWb' + 'crNs2am8WWw/' + 'rEoTty6A/s+0' + 'f2p0cezg/sTj' + 'seuiMP5xOn4U' + 'y2HsxwybWy7G' + 'W5bra+8MsA1F' + 'xgWtERr/YvyK' + 'hiY97tGbOEW0' + 'NUYdmsuFvd8O' + 'Xmjq+2r3h99T' + 'mv1ndsFtds2h' + 'VtWBBDrJoSaE' + 'KkDW0VPkzJUx' + 'CdHGQTIqu4JK' + '8ygyX6ahrH/s' + 'jj6YF3x3e82b' + '/lL4d7VO/h4K' + 'WAamXNwT1PGl' + 'oXteuWhhkPmP' + 'mEOHPypT1bfh' + '4xdHdSzgy5LG' + 'xICKybNZ9vPu' + 'Nvbr/hu9sv+W' + 'r7BXfrO1btVV' + 'FxiYiUqm3dt1' + 'IqOaoThwSvXF' + '9QlBgiq2Y1hU' + '93Z/DEeTizP+' + '14c3xTGGRY0G' + 'fn1Hd0wxEzI5' + 'FJZiWsVnL2aQ' + '34aCvVNUNJBr' + '0Z55TpcBZElu' + '0Vrzav+fb2b/' + 'ju1Te8vvqcm+' + 'U1bVwxFnwAsF' + 'Ilntunz/5Ow9' + 'SyYU5EaMZ0eW' + 'TXydkvtrTNEi' + 'dwTMbb05F4eM' + 'AIJIMOYzAnG1' + 'wqgx9vT8viI8' + 'uYtVFlskOfnX' + 'PO9BgtkUWz4W' + '79GV9df8XXN9' + '9wu7omxPAijt' + 'ECeLikqEwMgC' + 'fzVCPy87FLFL' + 'ayJXvm0J/Zrv' + 'asmn') + ('eoLsgovUHjzm' + 'Dj+uQllf9YZT' + 'BO/F3G/OZiI5' + 'fRXEpeg2VyVd' + 'tFXHC93PJqfc' + 'ft+oYQPoL4WP' + 'SpIMv84vzwY2' + 'FLoA0Ny2bJMi' + '5pY1sdqZa64L' + 'wWMOUlYz4z6+' + 'tJPWBKbOQDDR' + 'hLIcWj1nq7Gy' + 'pGBBYaWMaGZW' + 'yfCu+QhuKRRQ' + 'TVQn/9o9KNiU' + '1NpELV/3FMlQ' + '7nPICP6wVC1N' + 'm6AHVtAGrB/C' + 'muL/X+SR6glL' + 'p/I8JSnJUmVB' + 'KrugND3TBPpJ' + 'xqkuKkfuA0nH' + 'Gvpaxw6eZjTs' + 'nr8wCiijjTO4' + 'sjNrrhRDecsN' + 'yjPtCSWWlG1F' + 'hRlsQbHRdyPr' + '2jM+KSEcdMxL' + 'QIbIjg1BUho5' + 'XMWuA6OK+icm' + 'bgWjsWfsLznt' + 'P5gd2xxShrgk' + 'Pfcx7OJXkRJW' + 'qccf+nQMw4W2' + 'Wel9yfKrSX9X' + 'ZwI6WOU7cjDY' + '9EO7CRMzehZx' + 'UHViS2IbNWaK' + 'tGSHVyZtW6qW' + 'X92nXZIEHN59' + '3FuYxUMGnFfK' + 'WJmwifN2Xlp5' + 'OOVTxyxXvo33' + 'A4bWl0KAujlh' + 'mGjj6dKYvlJb' + '5/MPuX2skTHS' + 'jJjtTwST33iY' + 'xl6+i6PQzvWN' + 'oDt/oIzZlEz5' + 'LE523mOsJKnV' + 'YzWgiNT293Kf' + 'sovfCdOC6Yz7' + 'qRyvMl4rQkWa' + 'twG5zUOksROj' + 'pi3HPt79D+e8' + '57eEz3qMaSza' + 'WeZD24gehEeF' + '5qH3L1sSwz90' + 'lj6CgZYer3aP' + 'eetf3MK92xbo' + '64drQ+cNsYtx' + 'HW6rRSFlKkIF' + 'r2uTK6GUFcPL' + 'YN8ZJIluqNOw' + 'SF6MbSjeuYEH' + 'dacW4aYaCHuG' + 'ehb1jlltCdcd' + 'tCaAoNzT3RZx' + 'vZfyUAF6OoIU' + 'woNYa6Kowb4o' + 'k2nfD8iMo9q/' + 'ievDyC9bQk1s' + 'HYRrgKzioYrR' + 'hakkXRSja0Su' + 'oqxHZRdbGuLb' + 'kJbiXTi5S9Ny' + 'JOxFkpdAaJDt' + 'c9GpRomaZ/T7' + 'AVUWNJkT2DZ5' + '6L9us0YHb/k6' + 'g0luQylntWdi' + 'bLgRT3uBwR74' + 'hkFoGyVU5hIc' + 'a0RU') + ('6EoJSizLSxUY' + 'jorJfiDaa1P3' + 'H3hiwqRhOKXW' + 'WXEm/FQTPiJy' + 'QtUIuohFoqM6' + 'Y63SfahxowOr' + '+x6Fc08+IPAM' + '+4DTgDHnrQAf' + 'FUnLYU7Q0wOs' + 'EiSs13GElWtb' + 'LofRnBuE/SvP' + 'wPQ5HRCeIeyh' + 'aq4juQilQGev' + 'BD2WJsFyP6OJ' + 't5jsDzC88rGy' + '+cjtUO8WIj1b' + 'JHAKcJLsLjju' + 'eyh2OMBvXjxO' + 'PZH0uvXlY1pG' + 'y6VJ0VVH1MLq' + 'gdzWpOVORmRO' + 'd5yPsteHwagD' + 'm9lbIUPQ+pdZ' + 'tc/VnGZK9uNk' + 'vunhE3XAzw6M' + 'J/V4iOLHDWOF' + 'fAlYq0QbmsAy' + 'BWKkB1lD46zG' + 'LvPsZcoartpc' + 'z+MQYov1kDdK' + 'LnIgoeSoAvEk' + '87FHBUtZT8sw' + 'kmPrixB92L29' + 'GhA1LE5b+CLx' + 'C5Al4BX4C/zp' + 'kbMxqcLEIvQh' + 'pzBrys0rmPWG' + 'ilEzJR2YlhT9' + 'PxcvtNykHRgL' + 'LlrtYpKoi1Gx' + 'vvcfeYM61DcG' + 'cQ2IH8ZPjPgr' + '4D35t7F131P5' + 'vntSA3iL/G5V' + 's3TgifudOKyO' + 'BGj8gglE0aZe' + 'cPjLxxhPyvIu' + 'EnW5jeO+5NuP' + 'QlVrmc4DQgrb' + 's3QO/IW8G/V+' + 'QfXfjJ4QGRY8' + 'T4A8pKnGtcvs' + 'D8jYv8DLxyfI' + 'HJAHTmkqw6Cn' + 'cpkVWpbuMj7V' + 'dEgt/WLumNU5' + 'za9J9FjhV6Iy' + 'KF5C3cvJFA5/' + 'g7cfmzq/4Z+N' + 'kzuyx+in2rf4' + 'yWFnjYBOxnd/' + 'mLeP6TKFuQxp' + 'FszuAqyWpoN/' + 'dLHVoUnZL3sR' + 'Yw4wC/VwOecy' + 'ibH1r9P6HSib' + 'qY1/UJjOhOIy' + 'oBdBC3R4U3GX' + 'srrg9oODjWxc' + '+29o6UIyd7OH' + 'Vyn/GfTcOm9b' + 'TIbgFrDLGMY1' + 'b/y61s3FKaBD' + 'Q+G+Uo7WzUv1' + 'cDngM4e1+gbo' + 'Ov/ZmncpYVgq' + 'u4BQwNjec+0W' + 'EcYpBDGuyU4q' + 'rv0iGJO8p/Qv' + 'jbf6/89KC8Po' + 'S3P3UxdFmlQX' + 'zAb6/U76H8X+' + 'rd8xF+cOGfod' + '0/+Y') + ('I7uAPZZ5HGxQ' + 'fxvHi0z9IiET' + 'eZP90Yd//F+M' + 'Nf30P9S/t/rf' + '1fgXtS6fCNID' + 'kAAAAASUVORK' + '5CYII='), me = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAMOE' + 'lEQVR42tVbb3' + 'BbV5X/3XufZV' + 'lVXIfU7fjJSp' + 'p2OtmRFb0UF1' + 'MSvTwWGGag32' + 'BggJ0t2xQ67H' + 'YoZWDZgS+wnT' + 'K7MwxbSmfL8o' + 'GWKZDyt1D6gc' + 'LOMKNIVttszf' + 'gpqtqGUjvYkv' + 'PPxkkc25LfvW' + 'c/WK+ryO9JT7' + 'ZiNvejpHffPe' + 'ee8zu/87tXDF' + 'dxzJnGXQq4i4' + 'FuA1QCEHq7Zy' + 'RAgDwvIJ4jwk' + 'kiKg2PF567Wm' + 'tkV2NSAnjFNJ' + '5kwN3dmE+BHV' + 'qcr72cLJVq14' + 'QD3FExDerGPH' + 'rWZgRwBqhur5' + 'F3Yaef9g1nia' + 'WthxO9Ud+pDc' + 'aX06kH/ioOmL' + 'KMgfUdTq4C+F' + 'jlcOoL58fG+q' + '9Y3OhohAs8s/' + 'UYpXvJsrQNxp' + 'upLzPGHq2Yyc' + 'tnrETUXdNVTQ' + 'E3DMuHki8xLs' + 'aaw9Q7DZLLEi' + 'IsNpduE3rWvs' + 'NrDRvSi/Conr' + 'Mf7DRVAkcAWZ' + 'a2/uLk5Wbj6z' + 'vycHl0NNK8WD' + '1bjEDKjnNXSi' + 'mbjXdToWIaRz' + '228nMVMzXJAF' + 'VMJEJddQBZls' + 'YyGWfmYNKREH' + '2eoSTZB2pRJ9' + 'S8WLIsLZ4vap' + 'CoBkZ9idPxfF' + 'HzrwrkU06ZMW' + 'MaKlkq1aasPe' + 'GuOeAszoUrpk' + 'FCCOEXyiSw5r' + 'mkTMYBgKG8HW' + 'HEPipbhqdcXp' + 'hf613rWdzbet' + 'HqHX7fCYDNmI' + 'bamzm1umUMIM' + 'vSzuJcWKqeSw' + 'GCdkXPFiNBXn' + 'rGSkQd9F2xQz' + 'WcXwq66KDlVc' + 'HZHcu+Um6FCb' + 'xd2AczHlAk/t' + 'SMAX7jxkxpWU' + 'd0EUtYxhKW9c' + 'zEws2ZU8FJTs' + 'B0Ismm2gEi90' + 'X7es53UE5+G/' + 'S305bRzzIZB3' + '21BxFZ+xwD1C' + 'uJhNZB8f5hkJ' + '8JIUQ7G5h/mC' + 'UvS4i+oOVLEe' + '2LiZ1vujnvN4' + 'qJRGhgV+gODh' + 'pv5P8MLD2cnc' + 'wHLcWdsUyyh7' + 'KFt3' + ('tFA/fKz4qZeg' + 'IQkcC1W6I6nC' + 'ucbGc8ACRLpR' + 'qBcs3A1fxZix' + '1TBPD1pilwfB' + 'qVdOr+QClwU6' + 'a0BLB7OmJTPX' + 'RHJ7XXy7GdEC' + 'UGqHjW7ojFMs' + 'a+XUwkQs2skj' + 'eHV9lMdtRxKd' + 'DH5s85J9d3Nl' + 'hZlVLKzfYe7j' + 'vqdX6ik+d37u' + 'JLzVHKm/r3Hz' + 'GInk6MH84Wfj' + 'IyOKjWn0/9Yv' + 'agccBdrNcz5d' + 'HRCOPi1Y09Dz' + '1ALUAZAE6bxj' + '/OpY3/aKDfdx' + 'Cp7waPHNEzax' + 'pPNfYtG8Kucj' + 'j1Iemwp4TAda' + '1yXs/b4WIiER' + 'oZHFQVtZhlwJ' + '0NoHYpnrX73V' + 'Lq6Yh06rOMsf' + 'sBuQOkfV3PTT' + '7uZ/y0tSekqY' + 'HlxjQhwjdjOf' + 'uLdcfvJbDXAI' + 'RaCC2XNGL3Du' + 'Umf9YSA+hyz/' + 'PxvB0lqE8DKB' + 'DwEiBXFKFIhG' + '8qon163g4TwJ' + 'OlUo1lMk6j8f' + 'V83lE2jRdbga' + 'ImnCf1rP03er' + 'YYoxXxfb/fzY' + '+NRbW1gVIzRj' + 'CGL/z5TiNGlq' + 'Wt8gtzetbuVX' + 'B2E/AdAl6ElH' + '8kJY+D6L9BdH' + 'c8a/dzUftN4D' + 'K4nmMDYQDYm7' + 'EXXZKjR6M11z' + 'ACeOXQ/l8zzu' + '/y4vPDeXuoG6' + 'LFjGkoL5BknP' + 'a7+NPIXKtVhC' + '5exNJ1gz2RHS' + 'u96lLfmZofy+' + 'yKIuRVkxWhOJ' + 'yz92917vNjY/' + '0rvdU/CuDGjf' + 'nBRhYWam9sRS' + 'rjrQAreOu6Uf' + 'nhnB3ppDT6jV' + '19fcuC1Ac3vF' + 'PRq3pusrRZ41' + '2beX0Hn2xE6U' + '4ni+ftHQA9Cc' + 'JrAF4HY2P6sc' + 'n/6YaIyTIZR8' + '+dmKhy7ITCLA' + 'F/AuF78fFCot' + 'ONa7Stkk49AQ' + 'Cscjj1IRD7hV' + 'ufheBP6dnCka' + '2IkMVEItRtBX' + 'fK2hMO2i360e' + 'dZM/VdLtknId' + 'DrqlicCPsamw' + 'eA3VMxk8uumL' + 'GZF14N+Xqzxh' + 'cTiVBdxlvkYP' + 'e5xgNA+fCBT2' + 'gAbt9YM0V45m' + 'DSYZmMhmt41H' + 'lIbcY0FPOqIk' + 'RH2I') + ('xpnPFE2DrhGc' + 'rbkauhx2/XqJ' + 'jGPIC3+ZAj4g' + 'IYaNG19J5OH/' + 'jwtWh4eXQ0Uj' + 'aNB/2Mdxsw3o' + 'o+AoDD6CfNOe' + 'WHrNs9ms8iGj' + 'ErNjGxrKT8Rr' + 's52ua4ANgZKx' + 'G9MVNanraM/h' + '7FEjOmkXOZGS' + 'nnBIDUdht/xk' + 'pEa3L1+YppvM' + 'utYHO1i7cCOO' + 'WivhCirX0siL' + 'KiQdMHefQcy2' + 'QcT9an6N7wWv' + 'jnNxw/fnG7HD' + 'CXTr2TGHux+f' + 'NQtff6qpQOIs' + '59DHgkEBNsNx' + 'zI979y7hwvp/' + 'd/xRNtOT2ync' + 'avpyZ7wevzat' + '+yXos6IQbcEp' + 'gKty0nRKF6C+' + 'YZLVzi8nangI' + 'DPOYTUeH3NvG' + 'sOgNB+OVIqOb' + 'Fs4d+8tDjGxc' + 'PbDoaMPu71sZ' + '6bLIWWtBpj7E' + 'TXHFDD+SWXUm' + '7U4tg/6LnJx2' + 'MTE8vbab9+rP' + 'AMkfrElR0o7X' + 'MrgJ61AylFgZ' + 'heIw2dsvaE9Y' + 'zN8P9gxHInng' + 'bwtFcZrDOdVQ' + 'i0PCPkpOSFlv' + 'mvyOwGJ9+WrG' + 'hQoM6PjfUTpy' + '+1bOMB4owLX4' + 'VWSZzWNGfyWm' + 'SCNxw/fjGWKz' + 'wmlZxuxwR/5S' + '1ySDmct4fWzw' + 'mu3TE8XrzV7x' + 'CFSP2UE+Gkx3' + 'cTrc7nr6Xx1i' + 'GKwuxGABDPci' + 'IqNbjkDUBZXj' + 'czgvTdbqXYrI' + '7QrrV15z1jJa' + 'IdV41xO84cug' + 'lSLr4Foscmj/' + 'Lh8cJzCuyQnr' + 'WZnivcNsTflu' + '9oYQAvj45Gdg' + '6I6RnTkHMHjc' + 'tzdOH2bhp/1h' + 'wdKqu/fHh2bX' + 'Fx5mByrab4m5' + '6o32bMX3AW9X' + 'xxp561mVsyOQ' + 'AsztdedvW1IA' + 'eczSGmIs4SE3' + 'xIABwCYRAdn0' + '0b93Rr5yXJNA' + 'f7sRC4TgihCY' + 'jBumDjdKILvi' + 'WfA3xxwZmur3' + '9rY9YciXNof9' + '4IopiK5+1btj' + 'r/lLUn3Lu2Yw' + '5CbNAtJEnjwo' + 'J6bcuyuFdYt9' + 'qRxt8xiM97Ti' + 'y6oyLtzZxalU' + 'DUe/HilusGL/' + 'Mg624Rwb5S0l' + 'GABg') + ('H2voYXvBTL2n' + 'c2K8aeLTXhe3' + 'rO/lRX+n7F3x' + 'QQg83fDfGBHm' + 'Qyyr0zMD82Fq' + '32rjzLwN/tSn' + 'pK0AkG9qNY1v' + '5WIAeU08a/MI' + 'Z/b8OglCD2no' + 'WF2gsAsOuGnk' + 'NE+P1b3yt6NT' + '5eSLQySkltxG' + 'HsBQGsgdHH9W' + 'OFlrdKZ8z9Fw' + 'T4/ylAxN6t5y' + 'YzZ6xEFGvsJi' + 'm0N9qyPuChWN' + 'b+mq8DyunUA4' + 'yxR4PujgK9zJ' + 'Z7LPe8sJI+kH' + 'A7Mr9zhfNjY/' + '21ntXfgLODTa' + 'zkbj1X+EE7EU' + 'QqVo31DBRdsK' + '4cTJ6EELcFR1' + 'V2P62I77vNG2' + 'vr6fZl8DuxrP' + '1PBHD3olM7UP' + 'I77PS7btvMNU' + 'ZKJeeslYjINf' + '6HjoyXmNHz9u' + '7WKTA6GmERpy' + 'OBQ5I0QkK9GZ' + 'Q2+8lw7RxwRR' + 'odHLm1XdhvwI' + 'ysLWBZvLHUb0' + 'DNXiE0Ah7qSJ' + '1hwu6kZ9jsFZ' + 'lGtO/UeACfYY' + 'Bq5jn+VeCQ8Q' + 'dw3B4cD5zdMX' + '7DXDsiRZalzd' + 'UuxqCp6WYxI8' + 'g1O/fGSK8aWE' + 'Hwxc3q43a8oz' + 'JYD1XfU5WNnR' + 'X+SxNr/xw0Es' + '6PjfVX+5Z1Jj' + 'Wu5yZLnWxlOb' + '3/94zxvw0Wba' + '0JWUvCo2ftXU' + 'Hv4xHD+8+dQy' + '1oCFeldGoQp6' + 'uCKp3qiUrR4a' + 'Cp1o6N8lbqSj' + 'GRCMWzNpcBzg' + 'Y5ZG879HcNZY' + 'BCxLmvV+GhkK' + 'SHWcT5+8bIaI' + 's5QogAxjvxfF' + 'Fr1zCxILvFAD' + 'VjGlK0cJgCvR' + 'yuht/rdT7g3h' + 'Yrm8aDSspv+J' + '7YSKwSpy/Fco' + 'XH2pCiaQG+p/' + 'XOrxvfDlPacm' + 'eXzMSztgDkiv' + '9EVL3UV+Vetb' + 't+ojTPgEdaHl' + 'cJhBlj3545lJ' + 'xqxesZ4WzrnA' + '9mfCAHXFmnix' + 'FATXpjgHgcWF' + 'xtjp5kqVSbMQ' + '0VFEwBQHBx86' + 'xp+La6jPGjfm' + 'jv5nzQtr7jdp' + 'gAXjl84L2M6H' + 'cNPPtSPGt75m' + '75UHKRcXH9Zu' + 'p9q6t2HmzyM0' + 'HPArbkgMbQvn' + '4nf1') + ('1wcTNIfUQI+X' + 'xjCZyy9oR71c' + 'B/AjiyJU3PoZ' + 'vmLziLzQBbSa' + 'e+Csa+BomZob' + 'x982YvcWz6et' + 'zI4KCKjxf3Eu' + 'greu7Ez5vr/9' + '7MqVUp8dEtK0' + 'JMve5VXfRc4V' + '+Jsb/T8/ZuWN' + 'am7dj0g26Oad' + 'x5zL9cIbpVB7' + 'hKkBce1Nhfnt' + 'mMjNeVFGiLE+' + 'nUE4yxT3ZjPk' + 'W0b3HBmb7m/j' + 'wNrF9FY0RHJP' + 'CeTv4UQaR+Ci' + '6ejR2bPHo11/' + 'e/uSH2/Ndi/d' + '4AAAAASUVORK' + '5CYII='), he = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAE7E' + 'lEQVR42u2bz2' + 'tcVRTHP+e+96' + 'ZJJ6lNI/1BFQ' + 'QX2iAiFMGW1F' + 'osqIjL+Q800m' + '6sXUhXTocuFI' + 'XSuKg0+Bc4C0' + 'E3IoXaVtpF6U' + '5aFQRBwTbaWk' + '2mSd+8d4+LO6' + 'NDNZNJ5r7Je5' + 'oDjywm3HfP55' + 'x7z/le3hV6MV' + 'VBRAH2ntR9Ju' + 'R1USat5SERAj' + 'yYVezGMjKxk/' + 'c+eFmOVc9pWD' + 'tACu69WZn06v' + 'yL07qhASfVMB' + 'WEhDYBTf1NRB' + 'XCELvnSQwJb7' + '/7vJwYBIRlAK' + 'hUq8iXUEq38F' + 'k0wsHmHKqKFT' + 'BIDwBXACAKYP' + 'djpKObCRp3qL' + '3/ghzPGoLp9m' + 'OlgqnVxKabmY' + '5GOBj/QQyICI' + 'FP5zvDoRazME' + 'cy/ADVt77Qau' + '2AJNVzBKAyUA' + 'CVigb1uqTPnt' + 'KnTcRUPEcqQk' + 'TWJghKsDBHMr' + 'SJ41lDWBLA7I' + 'SLcKpMmZLL0p' + '72DI8QFgcAwS' + 'y19s/XJKlUNB' + 'Bhj22CLLNcvD' + 'MYEIR/d6q13f' + 'y2mxGFbZoCOq' + 'DoDzgTukZ1UT' + 'GCnzqfVwiGIl' + 'iGEIoBIEMIxQ' + 'GQEYRiAcgAQv' + 'EAeIZQTAAeIR' + 'QXgCcIuQKg6p' + '5BQsgNAGMgTm' + 'B+AQID1q4Mgq' + '5SQOUnA9QprR' + '9uQtyEUgQivT' + '/GIAaCe/Mkw5' + 's4fuxsC0K1ew' + 'sv3U6BJt/RMY' + 'b5XgxjmqKZnA' + 'HcN5nEwsgwPL' + 'LN/RVZDUrSoV' + 'HCxu9Up1/iRB' + 'WkJmJzD6A9ob' + 'S1F5TCVQFALS' + 'ohapQ4bbLj/J' + 'typ/Ncs9PCvG' + '3sCgTiSCRpX8' + 'vJWEvDLHYPWu' + '4AdKjxVUW/4z' + 'wBI8vvccXuA7' + 'I+D1gHsA5gHc' + 'A6gP+6ZVoGfX' + 'VNWjQApuV503' + 'qYvUDUylOrBQ' + 'BgBBaabrLjG5' + '2y68dSC7fvus' + 'ZmOPIPIfTtfC' + 'OGXdvg1T3wxA' + '7Xz/djcQLXbs' + 'DMJbh+E8olvx' + 'BC35' + ('F/fCucrsDokK' + 'eBN8C+R+GpnX' + 'DoY/juF7+Z4L' + 'UKWIXD+5zzzb' + 'R1wkOfj7qxRo' + 'fg0KRTirkrg4' + 'JTbuNl2LW99b' + 'WHaR1W0Ocjbi' + 'xVmNgBD5bdu4' + 'QcZsD/thFSIA' + 'zg14bbsETcyY' + '6vJZBYN+b1G3' + 'Cr4d6lecyAQO' + 'DDizC36L738b' + 'UEosCNefri3z' + '1G7qqAVbc7fz' + 'MLh+swtRcmtv' + 'spg1//DB9ddm' + 'Pntgy2IZRL8O' + '0sHP0EtnhqhG' + '7ddZH37XwmnW' + 'A7EwDm4x77fO' + '1eYsqlArXCqy' + 'mhUdDhoPwTiM' + '1QDa25Fsi618' + '+9Fsi618+/Fs' + 'i418+/Fsi418' + '+/Fsi411/XAr' + 'nXAhn3+vnXAh' + 'n3+rnXAln3+r' + 'nXAln3+muqBe' + 'Zill/MGff6a6' + 'IF2o6E7YXe4/' + '+vhWUqhtbQLz' + '9VYEiwCikFNY' + 'V0SLArB9BK27' + 'GrzKPMSgBIIQ' + 'Lanr9KAAI3x6' + '4y3+lTjxkgur' + '+qYb0uqQiXTA' + 'QKtkCRtyYCVS' + '7X65Lur2q41L' + '3DJZfA1msu4g' + 'ZmbPzXB0taCP' + '8FbAyBMNPpy4' + 'oA1OuSVioaXD' + 'giV2zMmWiEUJ' + 'Vm3iGo0iyNEN' + 'omMxeOyJX2/c' + 'duQq7bcFKpYH' + '58hlIU8mmY4d' + 'XZPmOuClYEE4' + '0izXnOBrd55T' + 'mIazW027Xbni' + '9PV6paujHOKT' + 'W8FgT+L0/3te' + 'cFYEJIExKxzJ' + 'Th6OdvyL2lvg' + '5dGYAOCOCuzw' + 'cRU6pMasrDvq' + '7P95HyqTH8pM' + 'JXNuHMpaNy8f' + '45d7M/Af+IAI' + 'mrd8NFAAAAAE' + 'lFTkSuQmCC'), ge = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAFXk' + 'lEQVR42u2bTW' + 'hcVRTHf+e+92' + 'YmMR8zEcHiwk' + 'JbwbYu3NhGrE' + 'VwUQQRAknrF3' + 'SliIsuRYR+gR' + 'SXtVLaXUFLbQ' + 'ItIqhIQWzBpI' + 'KIH62LttKNtE' + 'TMJJlpMjPvvX' + 'tczEcmmWQyk7' + 'TpTGbOZRiGN1' + 'ze+Z9z7vmfw7' + 'nQlra0pS0tLF' + 'L1ma4rLWvURg' + '8ZhgeddWfq4U' + 'EHPWSqeYCghw' + 'Q5Ygt4CSODPf' + 'ieodNTZnxpKo' + 'WL7+z5lqGRqX' + 'kGliNa9AgpKV' + 't0+Auv9+Pqfp' + 'R+QrsBEQfV6s' + 'HSiKKACKiGOO' + 'YfhKsE4RkGRk' + 'bLdZaS8t/siZ' + 'KLH8eVd4m6kA' + 'sh1CqhIyVMtJ' + '4QexgHgCMQcS' + 'AbQKinuT15gA' + 'PfZVFEGB50eK' + 'zTYzrzNd2xl5' + 'matahYRA0qsh' + 'i0RvKhZG0AgD' + 'Fu/rdaGtJVRL' + 'WkU2+HIZW5RE' + '/sVf4txvXFoZ' + 'PEO94jmckhRK' + 'rtZcRggwyopT' + 'uWACCVmQQRjB' + 'srgNDAgaH4JG' + 'IRkpmTDJx/X/' + 'hqaCeYn1Asqq' + 'aaCUUM6s/wTG' + 'ITh5/ey/N9Tw' + 'EwlrzBwetf8k' + 'fyFuJ1oo0Ogo' + 'jFIAThC8KFob' + 'N0em8wG4SAs7' + 'TlBQ2ybItv5M' + 'cXj9Lndc17Pu' + 'Gn2X35INcmby' + 'NuFKsNTSJCOj' + 'yH2dw5A+wiZ0' + 'Exyx0mqpZj29' + '6mz+siawO0sL' + 'I2oM/r4uNtbx' + 'as3+ApQzHkQo' + 'BdBmQDoS0/1B' + 'c9760N6IrFeS' + '6xCUWJGAcprI' + 'hxUJSdiS10xe' + 'JYG1TbrhESgx' + 'BaUHncILi1wh' + 'YRB6+g+GJ7es' + 'YhIk4Dp8SKl3' + 'bd5YCa+5YaXV' + 'tKay2P9pWKu1' + 'Sqm8vziiKgAb' + '4Gy27oa4BqsI' + 'bkSBbwkFUCUM' + 'rzKF3RXlwpuL' + 'wG9Ea6q1pWEB' + '6NdOc3FfeBAl' + 'DcOdCQdHYqD8' + 'QKeIhwca8ule' + 'f7+7YQc+Z4kU' + 'Ho8T' + ('qWBEFRpv1ZbN' + '5n1sT+mTDH1e' + 'TNFfOQEgBGDB' + 'pk2Nq7kcu7K/' + 'N8o8tKeci83K' + '9qObb9rYo8X7' + '5qOZDWepV4yN' + 'b6eYhbnue7Yw' + 'l2JjbPy/MrSb' + 'FrLSUe0reF7l' + 'iClH8vX8XXYD' + 'Cz1OHSKmKKbm' + 'uMSyqTZGziBo' + 'KQs2HThEDOhg' + 'jCz8mbpDJJjH' + 'Fr5gZmYbX30f' + 'WzTPhposYtoz' + 'S1kxt5CCtqXC' + 'b8NB9e+wIRU5' + 'cfL5kGj27dx4' + '7E5qZIg6MTNz' + 'j81/nVpcFaid' + 'CvL31C3Oss8E' + 'MpKS4Ik/4Mz/' + '7wAVO5VNMQoQ' + 'omaNVi3BgAaX' + '+m2F0EDQiW4d' + '2K8l8uRSo3/c' + 'ABmEeF3Y77R4' + 'XLNxJxSnGtgC' + 'fLF46euEjho2' + 'uUU1bThnNrrb' + 'LqzQLU+P+GSI' + 'OtLG0A2gC0AW' + 'gD0AagDUDNnO' + 'v+/KdJARByGu' + 'IXyuTFCJBvQ3' + 'IaNhUMNQFQ7B' + 'ekM5OMJSv7BX' + 'P1+C3Smcm66v' + 'Em8gDN9wuuVf' + 'YL5urxz+uuxx' + '+2OOzbfrjW8l' + 'Mcj/F743w7/h' + 'sbOvqIe4+QDj' + 'J8P/47+3/5jD' + '+TfyNeB6rNA0' + 'BFP2BZlykNSC' + 'jdsTgAqUwSxD' + 'TDgER91eBSpW' + 'exX5Dy7+VB8T' + 'pXXZY2DQCL9Q' + 'uaUfFVAbBYv6' + 'B5iZAS0KqiBA' + 'bhLo5ZH+asx3' + 'UdA+gdA1wh4o' + 'BgWwYAwRIxAF' + 'cMak+QCyz5mU' + 'htCfuLQDZUHE' + '4YBkZGCfQUvV' + 'EHxV/3ICg+vV' + 'EHa0/x2vDYCk' + 'Zlm9HlF47KZi' + '/REy2MyhaHpY' + '/vifJk/FNcea' + 'e2YenmCfh5w9' + 'KBniYyeYBXis' + 'PShaiYG5cf7M' + 'd19qPsILRPrJ' + 'Nx+TsIowRyho' + 'FzC8bly6Eqvz' + 'ABMDzYuy4uTA' + 'yOTJcMvODCxC' + 'LIte6VmcpnLX' + 'lpqi1taUtbWk' + 'j+B+VOP37MPj' + 'O0AAAAAElFTk' + 'SuQmCC'), I = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAD6E' + 'lEQVR42u2bu4' + '8cRRDGfzXds+' + 'dbIa98Fog7SM' + 'EJAuEDbCMsER' + 'Ah8QeQOQIhZD' + 'lFBMgigBgCy2' + 'TETi0RESAZcX' + '5wtkAkQGyWwA' + '+dBWtu51EE3b' + 'ccdzv7mrvdeZ' + 'W00uzuaLrqq6' + '+qu6eqoZFGGm' + 'mkxiJZfygIWh' + '0rhQmtUSVQxV' + 'TN06oYVYJMBq' + 'gigIiQDr5vcp' + 'QWAQnKX9lsKa' + 'Q8gWIQ+qTyCl' + 'u7HQyoeH7Ljr' + 'E7P+imPUNLz6' + 'F6hkRWAYOOCp' + 'aiunygc4LRuy' + 'A3iORrWY83dt' + 'ssOxf6G0s8Nl' + '9geJ9lYBtI/v' + 'egEvLe626AJe' + 'AxkPAVd5ML8j' + 'bbqojoFQyvEr' + 'IVXOWYvMV9Uo' + 'QURxWpSgrAhX' + 'bACgEP9Vs66T' + 'vcInIhsGku8S' + 'QfcI8+QqvCs5' + '6SEvEULe5xSV' + '5OPhT9yZ4G/Q' + 'GtnNdHs8Eg9O' + 'UNS6rnaSP0Rq' + '8LmOTvQgX/CC' + 'NSYJmAWM9b4C' + 'x9QAmy7fPTp0' + 'YlWfiE/iLNNq' + 'gPwFkLrBIDkm' + 'V+AKk33HZAbM' + 'GdH0Psp/0gHA' + '6CIMQAPG2BER' + 'Z549svwupFaJ' + '+G4EhBw8HTPv' + '0Hejeh+wn0fs' + '4GwbtU9I4ZHj' + 'ASQBJD+wV47j' + 'swK+VKdckD+P' + '1N6P0CxoKmo4' + 'J7BKprnzvjte' + '9RLsFHt53Oa5' + '+NS4hZ9BdHfd' + 'uB9mt+bxiWZx' + 'aQltO5fcrZkG' + 'z53KVTMkDCch' + 'm+bw8c7poRpm' + 'LARPPpFPcs5J' + 'XGRPrZw1eg2J' + 'ITAIXkkZ9m5g' + '2Eugg2R3ONbW' + 'cfXJzxv56E+C' + 'GImWM4CGgC9h' + 'icuA2mM/O+PT' + '8D4vtu5bUIAp' + 'DmBj1/DpAQRD' + 'KnmcNLfPHYDD' + '8fAPYtROZJgf' + 'zjBdRcGgAaAB' + 'oAGgAaABoAGg' + 'DqKwe0HZY57w' + 'YPbsz8AGgEqs' + 'CcawbKgdQpbG' + '5P2OMukha1Hc' + '7JAjs7BXEvI0' + '7cZv' + ('EvRJh5/PwMMJ' + '26J8GivxTNBY' + 'AcugKLBigYn+' + 'GjAnh5RmYO9J' + '8aAHVFxXgLej' + 'd81i1TaSxyOv' + '9909kQhJlODM' + 'bS54+PXaFRlv' + 'YsQAr8kZbTuf' + 'vR2BDIrg7v4D' + 'Moj3/q6oSlKI' + '9fh+7FScrjiN' + '4xEZP0CEB1Gi' + 'T+k9gCf2J5lg' + 'gd3iWS+gfhqq' + 'yl2OKNaZFRlB' + 'AhpmuBa7R4l4' + 'gUsnqE/YOK7v' + '29+mantpQWhp' + 'hr4ltjvydBa9' + 'UmJwQgrweyHm' + '8Qc5njGFLKOu' + 'lPY37ECoaYy/' + 'JSfH1/q+wDUq' + 'hRq+ygWfobll' + 'gzX2J5r/LN0s' + 'vJBXneN0vDkH' + 'b5UM8Bp0h4hk' + 'q0y9NF2KA/pF' + '1+cP+eAxMA+i' + 'OdKhyYYJ1HAw' + 'fvOTCxH7i6Hp' + 'kZwqB6HppqpJ' + 'FGGqmT/AvS69' + '7lsgOuPQAAAA' + 'BJRU5ErkJggg' + '=='), L = 'achroma-tab-' + 'title', R = 'achroma-tab-' + 'icon', _e = 'Home - Class' + 'room', z = [{
  'id': 'cfav', 'name': 'cfav', 'src': pe
}, {
  'id': 'cnfav', 'name': 'cnfav', 'src': me
}, {
  'id': 'dfav', 'name': 'dfav', 'src': he
}, {
  'id': 'efav', 'name': 'efav', 'src': ge
}, {
  'id': 'sfav', 'name': 'sfav', 'src': I
}], B = 'preset:';
function V(_0x4f3ab7) {
  return B + _0x4f3ab7;
}
var ve = V('cfav');
function H(_0x48589b) {
  if (!_0x48589b?.['startsWith'](B)) return null;
  let _0x5b6b1b = _0x48589b['slice'](0x7);
  return z['some'](_0x1a72c9 => _0x1a72c9['id'] === _0x5b6b1b) ? _0x5b6b1b: null;
}
function ye(_0x178c0c) {
  const _0x2f94b6 = {
    'HfaXV': function(_0xfbf46e, _0x3e6adb) {
      return _0xfbf46e(_0x3e6adb);
    }
  };
  if (!_0x178c0c?.['startsWith'](B)) return _0x178c0c;
  let _0x43977b = _0x2f94b6['HfaXV'](H, _0x178c0c);
  return _0x43977b ? z['find'](_0x2f6bc1 => _0x2f6bc1['id'] === _0x43977b)['src']: '';
}
function U(_0x2f1638) {
  try {
    return localStorage['getItem'](_0x2f1638) || '';
  } catch {
    return '';
  }
}
function W(_0x17076f, _0x2557b7) {
  try {
    _0x2557b7 ? localStorage['setItem'](_0x17076f, _0x2557b7): localStorage['removeItem'](_0x17076f);
  } catch {}
}
function G() {
  return U(L);
}
function K() {
  return U('achroma-tab-' + 'icon') || ve;
}
function be(_0x219b4c) {
  W(L, _0x219b4c['trim']());
}
function xe(_0x319fd3) {
  W(R, _0x319fd3['trim']());
}
function Se(_0x540ebf = document) {
  _0x540ebf['title'] = G() || 'Home - Class' + 'room';
  let _0x3a4fae = ye(K());
  if (window['parent'] !== window) try {
    window['parent']['postMessage']({
      'achromaTab': {
        'title': _0x540ebf['title'], 'icon': _0x3a4fae || ''
      }
    }, '*');
  } catch {}let _0x4098a3 = _0x540ebf['querySelecto' + 'r']('link[rel~=\x22i' + 'con"]');
  if (!_0x3a4fae) {
    _0x4098a3?.['remove']();
    return;
  }
  _0x4098a3 || (_0x4098a3 = _0x540ebf['createElemen' + 't']('link'), _0x4098a3['rel'] = 'icon', _0x540ebf['head']['appendChild'](_0x4098a3)), _0x4098a3['href'] = _0x3a4fae;
}
var Ce = 'achroma-redi' + 'rect-key', we = 'achroma-redi' + 'rect-url', Te = 'docs.google.' + 'com';
function q(_0x240918) {
  try {
    return localStorage['getItem'](_0x240918) || '';
  } catch {
    return '';
  }
}
function J(_0x5de663, _0x46c125) {
  try {
    _0x46c125 ? localStorage['setItem'](_0x5de663, _0x46c125): localStorage['removeItem'](_0x5de663);
  } catch {}
}
function Y() {
  return q('achroma-redi' + 'rect-key') || '`';
}
function X() {
  return q('achroma-redi' + 'rect-url') || 'docs.google.' + 'com';
}
function Ee(_0x5c54ae) {
  J(Ce, _0x5c54ae === '`' ? '': _0x5c54ae);
}
function De(_0x4c354e) {
  J(we, _0x4c354e['trim']());
}
function Oe(_0x5a4496) {
  const _0x426912 = {
    'XCIDF': function(_0x4c2426, _0x5a87ec) {
      return _0x4c2426 === _0x5a87ec;
    }
  };
  return _0x5a4496 === '\x20' ? 'Space': _0x426912['XCIDF'](_0x5a4496['length'], 0x1) ? _0x5a4496['toUpperCase'](): _0x5a4496;
}
function ke() {
  const _0x301aa9 = {
    'RibwO': function(_0x3cdf6f, _0x224cb0) {
      return _0x3cdf6f + _0x224cb0;
    }
  };
  let _0x2736a7 = X();
  return /^[a-z][a-z\d+.-]*:/i['test'](_0x2736a7) ? _0x2736a7: _0x301aa9['RibwO']('https://', _0x2736a7);
}
function Z(_0x4fc02d) {
  const _0x34cea6 = {
    'JhyqD': function(_0x21dfdb, _0x547751) {
      return _0x21dfdb === _0x547751;
    }
  };
  return!_0x4fc02d || _0x4fc02d['nodeType'] !== 0x1 ? !0x1: _0x4fc02d['isContentEdi' + 'table'] || _0x34cea6['JhyqD'](_0x4fc02d['tagName'], 'INPUT') || _0x4fc02d['tagName'] === 'TEXTAREA' || _0x4fc02d['tagName'] === 'SELECT';
}
function Ae() {
  const _0x5d5278 = {
    'STNqM': function(_0x25b2f4, _0x142341) {
      return _0x25b2f4 + _0x142341;
    }
  };
  let _0x2f000f = ke();
  if (window['top'] !== window) try {
    window['top']['location']['replace'](_0x2f000f);
    return;
  } catch {}let _0x582d57 = window['open']('about:blank', '_blank');
  if (_0x582d57) {
    let _0x3eaca2 = _0x582d57['document'], _0x5518e6 = G();
    _0x5518e6 && (_0x3eaca2['title'] = _0x5518e6);
    let _0x4f3455 = K();
    if (_0x4f3455) {
      let _0x5d5144 = _0x3eaca2['createElemen' + 't']('link');
      _0x5d5144['rel'] = 'icon', _0x5d5144['href'] = _0x4f3455, _0x3eaca2['head']['appendChild'](_0x5d5144);
    }
    _0x3eaca2['body']['style']['margin'] = '0';
    let _0x3d7630 = _0x3eaca2['createElemen' + 't']('div');
    _0x3d7630['style']['cssText'] = 'position:fix' + 'ed;inset:0;w' + 'idth:100%;he' + 'ight:100%;bo' + 'rder:0';
    let _0x2fc6d9 = _0x3eaca2['createElemen' + 't']('span');
    _0x2fc6d9['setAttribute']('aria-hidden', 'true'), _0x3d7630['appendChild'](_0x2fc6d9);
    let _0x1cd71b = _0x3d7630['attachShadow']({
      'mode': 'open'
    }), _0x2cba97 = _0x3eaca2['createElemen' + 't']('style');
    _0x2cba97['textContent'] = 'iframe{posit' + 'ion:fixed;in' + 'set:0;width:' + '100%;height:' + '100%;border:' + '0}', _0x1cd71b['appendChild'](_0x2cba97);
    let _0x3b4c85 = _0x3eaca2['createElemen' + 't']('iframe');
    _0x3b4c85['src'] = _0x5d5278['STNqM'](location['origin'], location['pathname']), _0x3b4c85['allow'] = 'fullscreen; ' + 'display-capt' + 'ure;\x20picture' + '-in-picture;' + '\x20autoplay;\x20c' + 'lipboard-rea' + 'd; clipboard' + '-write', _0x1cd71b['appendChild'](_0x3b4c85), _0x3eaca2['body']['appendChild'](_0x3d7630);
  }
  window['location']['replace'](_0x2f000f);
}
function je(_0x40c4fd = window) {
  const _0x52d922 = {
    'kuLdg': function(_0x593cb2) {
      return _0x593cb2();
    }, 'UpeDX': function(_0x3f2bae, _0x45655f) {
      return _0x3f2bae === _0x45655f;
    }, 'lkCAE': function(_0x3c93fd, _0x30da15) {
      return _0x3c93fd(_0x30da15);
    }
  };
  let _0x30b5fe = new WeakSet(), _0x56398e = new WeakSet();
  function _0x9e6adc(_0x49acfe) {
    if ((_0x49acfe['ctrlKey'] || _0x49acfe['metaKey']) && !_0x49acfe['altKey'] && !_0x49acfe['shiftKey'] && _0x49acfe['key']['toLowerCase']() === 'k' && !_0x49acfe['defaultPreve' + 'nted']) {
      _0x49acfe['preventDefau' + 'lt'](), _0x40c4fd['dispatchEven' + 't'](new CustomEvent('achroma-pale' + 'tte'));
      return;
    }
    _0x49acfe['defaultPreve' + 'nted'] || _0x49acfe['repeat'] || _0x49acfe['ctrlKey'] || _0x49acfe['metaKey'] || _0x49acfe['altKey'] || _0x49acfe['key'] !== Y() || Z(_0x49acfe['target']) || (_0x49acfe['preventDefau' + 'lt'](), Ae());
  }
  function _0xf3753d(_0x324cf2) {
    let _0x367295 = () => {
      try {
        _0x1777aa(_0x324cf2['contentDocum' + 'ent']);
      } catch {}
    };
    _0x56398e['has'](_0x324cf2) || (_0x56398e['add'](_0x324cf2), _0x324cf2['addEventList' + 'ener']('load', _0x367295)), _0x52d922['kuLdg'](_0x367295);
  }
  function _0x4ff01a(_0x1a5e63) {
    if (!_0x1a5e63 || typeof _0x1a5e63['querySelecto' + 'rAll'] != 'function') return;
    _0x1a5e63['querySelecto' + 'rAll']('iframe')['forEach'](_0xf3753d);
    let _0x24cad9 = _0x1a5e63['getElementBy' + 'Id'] ? _0x1a5e63['getElementBy' + 'Id']('page-frame-h' + 'ost'): null;
    _0x24cad9?.['shadowRoot'] && _0x24cad9['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0xf3753d);
  }
  function _0x247c8d(_0x4e222e) {
    if (_0x52d922['UpeDX'](_0x4e222e['nodeType'], 0x1)) {
      if (_0x4e222e['tagName'] === 'IFRAME') {
        _0xf3753d(_0x4e222e);
        return;
      }
      _0x4e222e['querySelecto' + 'rAll']('iframe')['forEach'](_0xf3753d), _0x4e222e['shadowRoot'] && _0x4e222e['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0xf3753d);
    }
  }
  function _0x1777aa(_0x21dc36) {
    _0x21dc36 && _0x21dc36['defaultView'] && _0x21dc36['documentElem' + 'ent'] && !_0x30b5fe['has'](_0x21dc36) && (_0x30b5fe['add'](_0x21dc36), _0x21dc36['defaultView']['addEventList' + 'ener']('keydown', _0x9e6adc), _0x4ff01a(_0x21dc36), new MutationObserver(_0x296cee => {
      for (let _0x335c13 of _0x296cee) for (let _0x1efb05 of _0x335c13['addedNodes']) _0x247c8d(_0x1efb05);
    })['observe'](_0x21dc36['documentElem' + 'ent'], {
      'childList': !0x0, 'subtree': !0x0
    }));
  }
  _0x40c4fd['addEventList' + 'ener']('achroma-page' + '-frame', _0x45770d => {
    _0x45770d['detail'] && _0x52d922['UpeDX'](_0x45770d['detail']['tagName'], 'IFRAME') && _0xf3753d(_0x45770d['detail']);
  }), _0x52d922['lkCAE'](_0x1777aa, _0x40c4fd['document']);
}
var Q = 'achroma-focu' + 's-blank';
function $() {
  try {
    return localStorage['getItem'](Q) !== 'off';
  } catch {
    return!0x0;
  }
}
function Me(_0x3bffb9) {
  try {
    _0x3bffb9 ? localStorage['removeItem'](Q): localStorage['setItem'](Q, 'off');
  } catch {}
}
function Ne(_0x42484d = window) {
  const _0x1010d8 = {
    'jIkOr': function(_0x45c084) {
      return _0x45c084();
    }, 'Eurue': function(_0xad434c, _0x2b8317) {
      return _0xad434c === _0x2b8317;
    }
  };
  let _0x7d99a3 = _0x42484d['document'], _0x4a97ab = _0x7d99a3['createElemen' + 't']('div');
  _0x4a97ab['setAttribute']('aria-hidden', 'true'), _0x4a97ab['style']['cssText'] = 'position:fix' + 'ed;inset:0;z' + '-index:21474' + '83647;backgr' + 'ound:#fff;di' + 'splay:none';
  let _0x140445 = _0x7d99a3['createElemen' + 't']('span');
  _0x140445['setAttribute']('aria-hidden', 'true'), _0x4a97ab['appendChild'](_0x140445);
  let _0x1dd680 = _0x4a97ab['attachShadow']({
    'mode': 'open'
  }), _0x3018d6 = _0x7d99a3['createElemen' + 't']('style');
  _0x3018d6['textContent'] = 'iframe{width' + ':100%;height' + ':100%;border' + ':0;display:b' + 'lock;pointer' + '-events:none' + '}', _0x1dd680['appendChild'](_0x3018d6);
  let _0x34549a = _0x7d99a3['createElemen' + 't']('iframe');
  _0x34549a['src'] = '/k.html', _0x34549a['tabIndex'] = -0x1, _0x34549a['setAttribute']('aria-hidden', 'true'), _0x34549a['style']['cssText'] = 'width:100%;h' + 'eight:100%;b' + 'order:0;disp' + 'lay:block;po' + 'inter-events' + ':none', _0x1dd680['appendChild'](_0x34549a), _0x7d99a3['body']['appendChild'](_0x4a97ab), _0x42484d['navigator']['serviceWorke' + 'r']?.['addEventList' + 'ener']('controllerch' + 'ange', () => {
    _0x34549a['src'] = _0x34549a['src'];
  });
  let _0xe58dd4 = null;
  function _0x379848() {
    _0x4a97ab['style']['display'] = 'none', clearInterval(_0xe58dd4), _0xe58dd4 = null;
  }
  function _0x1c4f68() {
    $() && (_0x4a97ab['style']['display'] = 'block', _0xe58dd4 ||= setInterval(() => {
      _0x7d99a3['visibilitySt' + 'ate'] === 'visible' && _0x7d99a3['hasFocus']() && _0x1010d8['jIkOr'](_0x379848);
    }, 0x96));
  }
  _0x42484d['addEventList' + 'ener']('blur', () => setTimeout(() => {
    _0x7d99a3['hasFocus']() || _0x1c4f68();
  }, 0x0)), _0x7d99a3['addEventList' + 'ener']('visibilitych' + 'ange', () => {
    _0x1010d8['Eurue'](_0x7d99a3['visibilitySt' + 'ate'], 'hidden') && _0x1c4f68();
  }), _0x42484d['addEventList' + 'ener']('focus', () => {
    _0x7d99a3['visibilitySt' + 'ate'] === 'visible' && _0x379848();
  });
}
export {
  oe as A, s as B, N as C, re as D, fe as E, d as F, ee as I, r as L, ne as M, C as N, ie as O, u as P, n as R, P as S, de as T, o as V, G as _, Y as a, xe as b, Oe as c, _e as d, z as f, K as g, Se as h, Te as i, ae as j, se as k, Ee as l, L as m, Ne as n, X as o, R as p, Me as r, je as s, $ as t, De as u, H as v, F as w, be as x, V as y, a as z
};

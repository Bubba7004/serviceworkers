import {
  a as _0xd27d09
}
from './mobileNav-DfBSlVaV.js';
import {
  u as _0x5d7b3f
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
  let _0x334023 = i;
  try {
    _0x334023 = localStorage.getItem('achroma-sear' + 'ch-engine') || 'duckduckgo';
  } catch {}return r.find(_0x197242 => _0x197242.id === _0x334023) || r[0];
}
function o(_0x3d1605) {
  try {
    localStorage.setItem(n, _0x3d1605);
  } catch {}
}
function s(_0x11cc7a) {
  return a().url + encodeURIComponent(_0x11cc7a);
}
var c = 'achroma-user' + 'scripts', l = 'achroma-us-v' + 'alues:';
function u() {
  try {
    let _0x592ee1 = JSON.parse(localStorage.getItem(c) || '[]');
    return Array.isArray(_0x592ee1) ? _0x592ee1: [];
  } catch {
    return[];
  }
}
function d(_0x2634b0) {
  const _0xfb81ed = {
    'uGcQF': function(_0x20a951, _0x1eef04) {
      return _0x20a951 === _0x1eef04;
    }
  };
  try {
    localStorage.setItem(c, JSON.stringify(_0x2634b0));
  } catch (_0x48d805) {
    throw _0x48d805 && (_0xfb81ed.uGcQF(_0x48d805.name, 'QuotaExceede' + 'dError') || _0x48d805.code === 22) ? Error('Not enough b' + 'rowser stora' + 'ge left for ' + 'this script.' + ' Remove anot' + 'her script (' + 'or clear old' + ' site data) ' + 'and try agai' + 'n.'): _0x48d805;
  }
}
var f = new Set(['match', 'include', 'exclude', 'exclude-matc' + 'h', 'require', 'grant', 'connect', 'resource']);
function p(_0x312d04) {
  let _0x527806 = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/['exec'](_0x312d04);
  if (!_0x527806) return null;
  let _0x3d3740 = {};
  for (let _0x3ba2f9 of _0x527806[1].split('\n')) {
    let _0x4299b4 = /^\s*\/\/\s*@([\w:-]+)(?:\s+(.*?))?\s*$/['exec'](_0x3ba2f9);
    if (!_0x4299b4) continue;
    let _0x2df8e1 = _0x4299b4[1].toLowerCase(), _0x487f48 = (_0x4299b4[2] || '').trim();
    f.has(_0x2df8e1) ? (_0x3d3740[_0x2df8e1] ||= []).push(_0x487f48): _0x2df8e1 in _0x3d3740 || (_0x3d3740[_0x2df8e1] = _0x487f48 || !0);
  }
  return _0x3d3740;
}
function m(_0x114b8c) {
  return _0x114b8c.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}
function h(_0x578817, _0x28f939) {
  const _0x1206f4 = {
    'cIPbL': function(_0x3caa76, _0x31563a) {
      return _0x3caa76 === _0x31563a;
    }, 'Itedg': function(_0x47e69b, _0xc01732) {
      return _0x47e69b === _0xc01732;
    }, 'fqRTJ': function(_0x565ee8, _0x13e1dc) {
      return _0x565ee8 !== _0x13e1dc;
    }, 'pjmrP': function(_0x9de250, _0x343043) {
      return _0x9de250 + _0x343043;
    }, 'fVfTp': function(_0x129483, _0x178f93) {
      return _0x129483 + _0x178f93;
    }
  };
  if (_0x1206f4.cIPbL(_0x578817, '<all_urls>')) return /^(https?|file|ftp):/['test'](_0x28f939.protocol);
  let _0x4c40fe = /^(\*|https?|file|ftp|wss?):\/\/(\*|\*\.[^/*]+|[^/*]+)?(\/.*)$/['exec'](_0x578817);
  if (!_0x4c40fe) return!0x1;
  let[, _0x3dfd12, _0x14333e = '', _0x17e06a] = _0x4c40fe, _0x2b3d05 = _0x28f939['protocol']['slice'](0x0, -0x1);
  if (_0x1206f4['Itedg'](_0x3dfd12, '*') ? !/^(https?)$/['test'](_0x2b3d05): _0x1206f4['fqRTJ'](_0x3dfd12, _0x2b3d05)) return!0x1;
  if (_0x14333e && _0x1206f4['fqRTJ'](_0x14333e, '*')) {
    if (_0x14333e['startsWith']('*.')) {
      let _0x4a0aff = _0x14333e['slice'](0x2);
      if (_0x28f939['hostname'] !== _0x4a0aff && !_0x28f939['hostname']['endsWith']('.' + _0x4a0aff)) return!0x1;
    } else {
      if (_0x28f939['hostname'] !== _0x14333e) return!0x1;
    }
  }
  return RegExp(_0x1206f4['pjmrP']('^' + _0x17e06a['split']('*')['map'](m)['join']('.*'), '$'))['test'](_0x1206f4['fVfTp'](_0x28f939['pathname'], _0x28f939['search']));
}
function g(_0x1e23f3, _0x21cedc) {
  if (_0x1e23f3 === '*') return!0x0;
  let _0x206c19 = /^\/(.*)\/([a-z]*)$/['exec'](_0x1e23f3);
  try {
    if (_0x206c19) return new RegExp(_0x206c19[0x1], _0x206c19[0x2]['replace'](/[^gimsuy]/g, ''))['test'](_0x21cedc['href']);
  } catch {
    return!0x1;
  }
  return RegExp('^' + _0x1e23f3['split']('*')['map'](m)['join']('.*') + '$')['test'](_0x21cedc['href']);
}
function _(_0x112a2b, _0x13211e) {
  let _0x5460f6 = _0x112a2b['match'] || [], _0x724c48 = _0x112a2b['include'] || [];
  return!(!_0x5460f6['length'] && !_0x724c48['length'] || !(_0x5460f6['some'](_0x16c625 => h(_0x16c625, _0x13211e)) || _0x724c48['some'](_0x58b738 => g(_0x58b738, _0x13211e))) || (_0x112a2b['exclude-matc' + 'h'] || [])['some'](_0x15ee36 => h(_0x15ee36, _0x13211e)) || (_0x112a2b['exclude'] || [])['some'](_0x3451a8 => g(_0x3451a8, _0x13211e)));
}
var v = [{
  'id': 'builtin-bloo' + 'ket-xgui', 'name': 'Blooket\x20X-GU' + 'I', 'description': 'Cheat\x20menu\x20f' + 'or Blooket (' + 'X-GUI from G' + 'reasy Fork).' + ' Downloads t' + 'he first tim' + 'e\x20you\x20open\x20B' + 'looket.', 'url': 'https://upda' + 'te.greasyfor' + 'k.org/script' + 's/595886/X-G' + 'UI%20CLIENT%' + '20FOR%20BLOO' + 'KET.user.js', 'match': ['*://*.blooke' + 't.com/*', '*://blooket.' + 'com/*'], 'runAt': 'document-end'
}], y = 'achroma-us-b' + 'uiltin-off', b = 'achroma-us-b' + 'uiltin', x = 0x5265c00;
function S() {
  try {
    return JSON['parse'](localStorage['getItem'](y) || '[]');
  } catch {
    return[];
  }
}
function C() {
  let _0x11ca3b = S();
  return v['map'](_0x3801ce => ({
    'id': _0x3801ce['id'], 'builtin': !0x0, 'enabled': !_0x11ca3b['includes'](_0x3801ce['id']), 'meta': {
      'name': _0x3801ce['name'], 'description': _0x3801ce['description'], 'match': _0x3801ce['match'], 'run-at': _0x3801ce['runAt']
    }
  }));
}
function ee(_0x3560b8, _0x2c1ac4) {
  let _0x46b47d = S()['filter'](_0x40aa31 => _0x40aa31 !== _0x3560b8);
  _0x2c1ac4 || _0x46b47d['push'](_0x3560b8), localStorage['setItem'](y, JSON['stringify'](_0x46b47d));
}
var w = new Map();
async function T(_0xc9b3ac) {
  let _0x36a215 = await fetch(_0xc9b3ac['url'], {
    'cache': 'no-cache'
  });
  if (!_0x36a215['ok']) throw Error('HTTP ' + _0x36a215['status']);
  let _0x125e40 = await _0x36a215['text'](), _0x37dac2 = p(_0x125e40) || {}, _0x1964b4 = [];
  for (let _0x3b8c6d of _0x37dac2['require'] || []) {
    let _0x59e49e = await fetch(_0x3b8c6d);
    if (!_0x59e49e['ok']) throw Error('@require\x20' + _0x3b8c6d + ':\x20HTTP\x20' + _0x59e49e['status']);
    _0x1964b4['push']({
      'url': _0x3b8c6d, 'code': await _0x59e49e['text']()
    });
  }
  return {
    'code': _0x125e40, 'requires': _0x1964b4, 'meta': _0x37dac2, 'fetched': Date['now']()
  };
}
function E(_0x3b86f4) {
  const _0x42de94 = {
    'IqJIG': function(_0x74895a, _0x373c75) {
      return _0x74895a(_0x373c75);
    }
  };
  if (w['has'](_0x3b86f4['id'])) return w['get'](_0x3b86f4['id']);
  let _0x2b0d50 = 'https://achr' + 'oma.invalid/' + 'userscripts/' + _0x3b86f4['id'], _0x4d7c8c = ((async() => {
    let _0x4cf7d6 = null;
    try {
      _0x4cf7d6 = await caches['open'](b);
    } catch {}let _0xd54cf1 = _0x4cf7d6 ? await _0x4cf7d6['match'](_0x2b0d50)['then'](_0x15d788 => _0x15d788 ? _0x15d788['json'](): null)['catch'](() => null): null, _0x512036 = _0x4bdc99 => _0x4cf7d6?.['put'](_0x2b0d50, new Response(JSON['stringify'](_0x4bdc99), {
      'headers': {
        'content-type': 'application/' + 'json'
      }
    }))['catch'](() => {});
    if (_0xd54cf1?.['code']) return Date['now']() - (_0xd54cf1['fetched'] || 0x0) > x && _0x42de94['IqJIG'](T, _0x3b86f4)['then'](_0x24edd8 => {
      _0x512036(_0x24edd8), w['set'](_0x3b86f4['id'], Promise['resolve'](_0x24edd8));
    })['catch'](() => {}), _0xd54cf1;
    let _0x405bab = await T(_0x3b86f4);
    return _0x512036(_0x405bab), _0x405bab;
  })());
  return _0x4d7c8c['catch'](() => w['delete'](_0x3b86f4['id'])), w['set'](_0x3b86f4['id'], _0x4d7c8c), _0x4d7c8c;
}
function te(_0xd2b3e9, _0x48609c, _0x163a23) {
  const _0x4b3eeb = {
    'OkKog': function(_0x548828) {
      return _0x548828();
    }, 'BhsUO': function(_0x262bb0, _0x54f060) {
      return _0x262bb0(_0x54f060);
    }, 'zqQPL': function(_0x41b9c4, _0x4bd5c3) {
      return _0x41b9c4 !== _0x4bd5c3;
    }, 'gzVfC': function(_0x128e9b, _0x4ee0cd, _0x557af9) {
      return _0x128e9b(_0x4ee0cd, _0x557af9);
    }, 'Utqca': function(_0x1a8ac9, _0x45d0b7) {
      return _0x1a8ac9(_0x45d0b7);
    }, 'eauum': function(_0x18dd99, _0x109c59, _0x1ec547) {
      return _0x18dd99(_0x109c59, _0x1ec547);
    }
  };
  let _0x33cb4f = l + _0xd2b3e9['id'], _0x48ae04 = () => {
    try {
      return JSON['parse'](localStorage['getItem'](_0x33cb4f) || '{}');
    } catch {
      return {};
    }
  }, _0x568d84 = _0xad21ac => {
    try {
      localStorage['setItem'](_0x33cb4f, JSON['stringify'](_0xad21ac));
    } catch {}
  }, _0x337239 = () => {
    try {
      return String(_0x163a23['url']);
    } catch {
      return '';
    }
  }, _0x1ae9bb = {
    'script': {
      ..._0xd2b3e9['meta'], 'name': _0xd2b3e9['meta']['name'], 'version': _0xd2b3e9['meta']['version'] || ''
    }, 'scriptHandler': 'achroma', 'version': '1.0', 'scriptMetaStr': (/\/\/\s*==UserScript==[\s\S]*?\/\/\s*==\/UserScript==/['exec'](_0xd2b3e9['code']) || [''])[0x0]
  }, _0x1da9e4 = (_0x57025d, _0x5dbb98) => {
    let _0x59126c = _0x4b3eeb['OkKog'](_0x48ae04);
    return Object['prototype']['hasOwnProper' + 'ty']['call'](_0x59126c, _0x57025d) ? _0x59126c[_0x57025d]: _0x5dbb98;
  }, _0x2b523b = (_0x246bab, _0x4edd9a) => {
    let _0x3fc745 = _0x48ae04();
    _0x3fc745[_0x246bab] = _0x4edd9a, _0x568d84(_0x3fc745);
  }, _0x203e3d = _0x2e29ce => {
    let _0x5a8133 = _0x48ae04();
    delete _0x5a8133[_0x2e29ce], _0x568d84(_0x5a8133);
  }, _0x22fbe5 = () => Object['keys'](_0x48ae04()), _0x5eb543 = _0x3735c2 => {
    let _0x19729d = _0x48609c['document'], _0x46b0e9 = _0x19729d['createElemen' + 't']('style');
    return _0x46b0e9['textContent'] = String(_0x3735c2), (_0x19729d['head'] || _0x19729d['documentElem' + 'ent'])['appendChild'](_0x46b0e9), _0x46b0e9;
  }, _0x20b723 = (_0x596e30 = {}) => {
    const _0x2aea48 = {
      'lNnlJ': function(_0x164d1a, _0x55abba) {
        return _0x164d1a == _0x55abba;
      }
    };
    let _0x1e496e = new AbortController(), _0x16afdb = (_0x150038, _0x5b4e70) => {
      try {
        _0x2aea48['lNnlJ'](typeof _0x150038, 'function') && _0x150038(_0x5b4e70);
      } catch (_0x5d9688) {
        console['error']('[userscript]', _0x5d9688);
      }
    }, _0x12352b = _0x596e30['timeout'] ? _0x4b3eeb['eauum'](setTimeout, () => {
      _0x1e496e['abort'](), _0x16afdb(_0x596e30['ontimeout'], {});
    }, _0x596e30['timeout']): null;
    return _0x48609c['fetch'](_0x596e30['url'], {
      'method': _0x596e30['method'] || 'GET', 'headers': _0x596e30['headers'] || {}, 'body': _0x596e30['data'], 'signal': _0x1e496e['signal'], 'credentials': _0x596e30['anonymous'] ? 'omit': 'include'
    })['then'](async _0xa38bf1 => {
      _0x12352b && _0x4b3eeb['BhsUO'](clearTimeout, _0x12352b);
      let _0x1d54be = (_0x596e30['responseType'] || '')['toLowerCase'](), _0x40fdce, _0x2603b4 = '';
      if (_0x1d54be === 'arraybuffer') _0x40fdce = await _0xa38bf1['arrayBuffer']();
      else {
        if (_0x1d54be === 'blob') _0x40fdce = await _0xa38bf1['blob']();
        else {
          if (_0x2603b4 = await _0xa38bf1['text'](), _0x1d54be === 'json') try {
            _0x40fdce = JSON['parse'](_0x2603b4);
          } catch {
            _0x40fdce = null;
          } else _0x40fdce = _0x2603b4;
        }
      }
      let _0x147a7d = [..._0xa38bf1['headers']]['map'](([_0x14c202, _0x57a2e2]) => _0x14c202 + ':\x20' + _0x57a2e2)['join']('\x0d\x0a'), _0x3feca2 = {
        'status': _0xa38bf1['status'], 'statusText': _0xa38bf1['statusText'], 'readyState': 0x4, 'finalUrl': _0xa38bf1['url'] || _0x596e30['url'], 'responseHeaders': _0x147a7d, 'response': _0x40fdce, 'responseText': _0x2603b4
      };
      _0x16afdb(_0x596e30['onload'], _0x3feca2), _0x16afdb(_0x596e30['onloadend'], _0x3feca2);
    })['catch'](_0x135807 => {
      _0x12352b && clearTimeout(_0x12352b), _0x4b3eeb['zqQPL'](_0x135807?.['name'], 'AbortError') && (_0x4b3eeb['gzVfC'](_0x16afdb, _0x596e30['onerror'], {
        'error': _0x4b3eeb['Utqca'](String, _0x135807), 'status': 0x0
      }), _0x16afdb(_0x596e30['onloadend'], {
        'error': String(_0x135807), 'status': 0x0
      }));
    }), {
      'abort': () => _0x1e496e['abort']()
    };
  }, _0x3874ec = _0x340957 => {
    navigator['clipboard']?.['writeText'](String(_0x340957))['catch'](() => {});
  }, _0x1177bd = _0xb79dfc => {
    try {
      window['__achromaShe' + 'll']?.['openUrl']?.(new URL(_0xb79dfc, _0x337239())['href']);
    } catch {}return {
      'close'() {}
    };
  }, _0x1c4332 = (_0x3f94fe, _0x57290c) => {
    let _0x3a2749 = typeof _0x3f94fe == 'string' ? {
      'text': _0x3f94fe, 'title': _0x57290c
    }
    : _0x3f94fe || {};
    window['achromaNotif' + 'y']?.({
      'title': _0x3a2749['title'] || _0xd2b3e9['meta']['name'], 'body': _0x3a2749['text'] || '', 'icon': 'puzzle', 'label': 'Userscript'
    });
  }, _0x1656fa = (..._0x218a3c) => console['log']('[' + _0xd2b3e9['meta']['name'] + ']', ..._0x218a3c), _0x1482ba = _0x27fb26 => _0xd2b3e9['resources']?.[_0x27fb26]?.['text'] ?? null, _0x44df35 = _0x4fdeea => {
    let _0x4424a2 = _0xd2b3e9['resources']?.[_0x4fdeea];
    return _0x4424a2 ? 'data:' + _0x4424a2['type']['split'](';')[0x0] + (';charset=utf' + '-8,') + encodeURIComponent(_0x4424a2['text']): null;
  }, _0x487684 = _0x55d38b => (..._0x24d37b) => Promise['resolve']()['then'](() => _0x55d38b(..._0x24d37b));
  return {
    'GM': {
      'info': _0x1ae9bb, 'getValue': _0x487684(_0x1da9e4), 'setValue': _0x487684(_0x2b523b), 'deleteValue': _0x487684(_0x203e3d), 'listValues': _0x487684(_0x22fbe5), 'addStyle': _0x487684(_0x5eb543), 'setClipboard': _0x487684(_0x3874ec), 'openInTab': _0x487684(_0x1177bd), 'notification': _0x4b3eeb['BhsUO'](_0x487684, _0x1c4332), 'getResourceText': _0x487684(_0x1482ba), 'getResourceUrl': _0x487684(_0x44df35), 'xmlHttpRequest': _0x20b723
    }, 'GM_info': _0x1ae9bb, 'GM_getValue': _0x1da9e4, 'GM_setValue': _0x2b523b, 'GM_deleteValue': _0x203e3d, 'GM_listValues': _0x22fbe5, 'GM_addStyle': _0x5eb543, 'GM_xmlhttpRequest': _0x20b723, 'GM_setClipboard': _0x3874ec, 'GM_openInTab': _0x1177bd, 'GM_notification': _0x1c4332, 'GM_log': _0x1656fa, 'GM_getResourceText': _0x1482ba, 'GM_getResourceURL': _0x44df35, 'unsafeWindow': _0x48609c
  };
}
var D = ['GM', 'GM_info', 'GM_getValue', 'GM_setValue', 'GM_deleteVal' + 'ue', 'GM_listValue' + 's', 'GM_addStyle', 'GM_xmlhttpRe' + 'quest', 'GM_setClipbo' + 'ard', 'GM_openInTab', 'GM_notificat' + 'ion', 'GM_log', 'GM_getResour' + 'ceText', 'GM_getResour' + 'ceURL', 'unsafeWindow'];
function O(_0x51f059, _0x2de0ee, _0x4f940e) {
  const _0x3a6e92 = {
    'sPAtZ': function(_0x2b8249, _0x153cb5) {
      return _0x2b8249(_0x153cb5);
    }
  };
  let _0x499877 = _0x2de0ee['document'], _0x592d1b = '__achromaUS_' + Math['random']()['toString'](0x24)['slice'](0x2);
  Object['defineProper' + 'ty'](_0x2de0ee, _0x592d1b, {
    'value': te(_0x51f059, _0x2de0ee, _0x4f940e), 'configurable': !0x0
  });
  let _0x113bf4 = [...(_0x51f059['requires'] || [])['map'](_0x1b5960 => _0x1b5960['code']), _0x51f059['code']]['join']('\n;\n'), _0x388549 = '(function(){' + 'var __a=wind' + 'ow[' + JSON['stringify'](_0x592d1b) + ('];delete win' + 'dow[') + JSON['stringify'](_0x592d1b) + '];(function(' + D['join'](',') + '){\n' + _0x113bf4 + ('\n}).call(win' + 'dow,') + D['map'](_0x4e2db7 => '__a.' + _0x4e2db7)['join'](',') + (');})();\n//# ' + 'sourceURL=us' + 'erscript:') + _0x3a6e92['sPAtZ'](encodeURIComponent, _0x51f059['meta']['name']), _0x345597 = _0x499877['createElemen' + 't']('script');
  _0x345597['textContent'] = _0x388549, (_0x499877['head'] || _0x499877['documentElem' + 'ent'])['appendChild'](_0x345597), _0x345597['remove']();
}
function k(_0x163958, _0x1fceed, _0x37c39a) {
  let _0x6fc579 = _0x163958['document'];
  if (_0x1fceed === 'document-sta' + 'rt') {
    _0x37c39a();
    return;
  }
  let _0x5cbe68 = () => _0x1fceed === 'document-idl' + 'e' ? setTimeout(_0x37c39a, 0x0): _0x37c39a();
  _0x6fc579['readyState'] === 'loading' ? _0x6fc579['addEventList' + 'ener']('DOMContentLo' + 'aded', _0x5cbe68, {
    'once': !0x0
  }): _0x5cbe68();
}
function ne() {
  const _0xdf8dbb = {
    'ugUNd': function(_0x5491d7, _0x5efc33) {
      return _0x5491d7(_0x5efc33);
    }
  };
  let {
    ManagedPlugin: _0x111e1e
  }
  = window['$netCtl'];
  class _0x1781a5 extends _0x111e1e {
    constructor() {
      super('achroma-user' + 'scripts', []);
    }
    ['install'](_0x1925fc) {
      super['install'](_0x1925fc), this['tap'](_0x1925fc['hooks']['init']['post'], _0x516f76 => {
        if (!_0x516f76?.['window']) return;
        let _0x530b85;
        try {
          _0x530b85 = new URL(String(_0x516f76['client']['url']));
        } catch {
          return;
        }
        for (let _0x57c0f6 of C()) {
          if (!_0x57c0f6['enabled'] || !_0x516f76['isTopLevel'] && _0x57c0f6['meta']['noframes'] || !_(_0x57c0f6['meta'], _0x530b85)) continue;
          let _0x4c5b70 = v['find'](_0x429253 => _0x429253['id'] === _0x57c0f6['id']);
          _0xdf8dbb['ugUNd'](E, _0x4c5b70)['then'](_0x460122 => {
            let _0x5071a7 = {
              'id': _0x57c0f6['id'], 'code': _0x460122['code'], 'requires': _0x460122['requires'], 'resources': {}, 'meta': {
                ..._0x460122['meta'], 'name': _0x57c0f6['meta']['name']
              }
            };
            k(_0x516f76['window'], _0x4c5b70['runAt'], () => {
              try {
                O(_0x5071a7, _0x516f76['window'], _0x516f76['client']);
              } catch (_0x4c02d5) {
                console['error']('[userscript\x20' + _0x57c0f6['meta']['name'] + ']', _0x4c02d5);
              }
            });
          })['catch'](_0x25cf37 => console['warn']('[userscript\x20' + _0x57c0f6['meta']['name'] + ('] couldn\'t d' + 'ownload it'), _0x25cf37));
        }
        for (let _0x9f16f0 of u()) {
          if (!_0x9f16f0['enabled'] || !_0x9f16f0['meta'] || !_0x516f76['isTopLevel'] && _0x9f16f0['meta']['noframes'] || !_(_0x9f16f0['meta'], _0x530b85)) continue;
          let _0x3ee271 = ['document-sta' + 'rt', 'document-end', 'document-idl' + 'e']['includes'](_0x9f16f0['meta']['run-at']) ? _0x9f16f0['meta']['run-at']: 'document-idl' + 'e';
          k(_0x516f76['window'], _0x3ee271, () => {
            try {
              O(_0x9f16f0, _0x516f76['window'], _0x516f76['client']);
            } catch (_0x5b4f41) {
              console['error']('[userscript\x20' + _0x9f16f0['meta']['name'] + ']', _0x5b4f41);
            }
          });
        }
      });
    }
  }
  return new _0x1781a5();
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
function oe(_0x2243a7) {
  try {
    localStorage['setItem'](A, _0x2243a7);
  } catch {}window['dispatchEven' + 't'](new Event(j));
}
function se(_0x44909b) {
  let _0x594635 = _0x51cadd => {
    (_0x51cadd['key'] === 'achroma-side' + 'bar-layout' || _0x51cadd['key'] === null) && _0x44909b();
  };
  return window['addEventList' + 'ener'](j, _0x44909b), window['addEventList' + 'ener']('storage', _0x594635), () => {
    window['removeEventL' + 'istener'](j, _0x44909b), window['removeEventL' + 'istener']('storage', _0x594635);
  };
}
var N = 'achroma-them' + 'e', ce = '../bg/defaul' + 't.mp4?v=3', le = _0xd27d09() || _0x5d7b3f, P = [{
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
}], ue = 'default';
function F() {
  let _0x4468c8 = ue;
  try {
    _0x4468c8 = localStorage['getItem']('achroma-them' + 'e') || 'default';
  } catch {}return P['find'](_0x224d44 => _0x224d44['id'] === _0x4468c8) || P[0x0];
}
function de(_0x178499) {
  try {
    localStorage['setItem'](N, _0x178499);
  } catch {}
}
function fe(_0x5d8e86 = F()) {
  const _0x3c4e6d = {
    'ffhok': function(_0x171b5f, _0xfc47fe) {
      return _0x171b5f === _0xfc47fe;
    }
  };
  return _0x3c4e6d['ffhok'](_0x5d8e86['id'], 'default') ? le ? '../bg/defaul' + 't-small.mp4': ce: '../bg/' + _0x5d8e86['id'] + '.mp4';
}
var pe = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAUck' + 'lEQVR4nO2b25' + 'LkRpKeP/cIIE' + '+VdWiSzdOKJu' + '2lVrYXq3fSw0' + 'mPIpPpanQhMx' + '1Gwx1yyO6urq' + 'w8AYhw10UEkK' + 'jqYje5HLM1mT' + 'bMshJAAojwP/' + 'zwu0cU/Ev7/7' + 'uJ+38M8AfhD/' + '9N2fykPNwHzs' + 'fAYtCHvcvNlf' + 'j793C7Df7PPd' + 'hf0+7rtzxmub' + '2Fh73LTRJn1R' + 'jLdeb+LvPFa+' + 'Pv/q3B37n4//' + 'gPN3Q/Rey+YX' + 'i/xIc1fl5jaX' + 'EyCzGIIZoJYi' + 'QYcGl+xwCHF6' + '/O3ph+28ue3x' + '6jOIBkUzwEzD' + 'U2kjHpLK6O7o' + 'vjUpfnHXdDDq' + '9T5PTDFwz7Bd' + '6vcbvO3r/Ch1' + 'fmeat4NJOs2A' + 'CSsiuqiDnyG+' + 'X+haaQbSa18t' + 'E3G1j9Hm+HcD' + 'l0c3NxBVwliq' + 'UGJViW5MRHHf' + 'I71/7dEHS39N' + 'PR5IcuJnv4N/' + 'h5Ld5tkfRZwL' + '5MZl8rdgfeIp' + 'JUpHNkCGIgLv' + 'I7ANDnZ/pMIn' + 't6/5NTAUUuID' + 'kYF8tU3M3MVQ' + 'Hzxo0FEEWkx9' + 'M9yg9m/MXz8N' + 'bl+Kg2HKPkx3' + '+Hp7X4cI0Pn2' + 'cfvob8Ddidam' + '5BEk6vyKDgGA' + 'r2T9cAn0MglP' + 'HL5fxZe4YHju' + 'DMMZALBCIeRM' + '0dAW8QaR2PuP' + 'Tu8d4tfykMP4' + 'jJG1XfkcMxej' + '7+g2BL97SBdO' + 'uWPhfS5+52E4' + 'OpGa7CgJBwd8' + 'T1r2UARYzx47' + 'PjSbqnGiOAy1' + 'O87HJiDhDMcX' + 'EkmtNEFRkME2' + 'zrHtci3OL+3t' + 'NwQPUcsfPfOx' + 'Yht2Art3SFpE' + '2Mpqij6oLTYr' + 'Tgjvg4bb8g0L' + 'Pfnt/q+uzCXG' + 'B5+ow/+31+z/' + 'i7XJ5R0eIHEF' + 'GBGMvzgmifbO' + 'u4Cr4W0y/cQ+' + '8mKbr1f1vemh' + 'VMIQc8Bc+G5D' + 'oSEfA6Gvc6sJ' + 'dA+BQAAv5cqZ' + '8JhHwUAJ8BII' + 'DNAcFxF8Gl4F' + 'THag' + ('i4BsQ37r50Vw' + 'MzEI9Nm6/Ay8' + 'Dc8Gy4GTnbNH' + 'SX4nl8fKe/bA' + 'MviP8hHh88O3' + 'vKi01/AMRHnh' + '/Px78igpTJQt' + 'y9TJyggohI1C' + 'BRZVQcIdLk0r' + 'MVUMQNccccMR' + 'fPiJgrGSUjJA' + 'RzLWCMIkxm6d' + 'PAR4v2mRAyDv' + 'iJI5+rveMul2' + 'deBKAo9dS/je' + '9zFIgCASPgKC' + 'ah6L2oOkENCV' + 'IcizqgRPIIQN' + 'UCHKQgaYgMFu' + 'gJdB7pPNB5IH' + 'kgz1RTBNTHIc' + 'mTcY/CyGWOnn' + 'w/vdeLI6sPvQ' + 'iEX/owl+oUnY' + 'ATxViosyCz0E' + 'wrGRGTIAUcGT' + 'XdLoBHP2cQRx' + 'wQn+zGXUgeOX' + 'vkkBsO3nDILQ' + 'eP9BYZLq+kdF' + 'ACkiNPZv1yLB' + 'Nkcyv2mT/xCs' + 'JccB/VqQ6vXB' + 'SMattWAGjEaS' + 'WxCZm1JK5CYh' + 'MGVDJRcgHWyk' + 'Q7VsOrE7vBso' + 'qjAoqLIhhIcq' + 'F35Zgiu9zyPi' + '94yEt2ueVoDQ' + 'NhUt9fB4AXAa' + '3APwo++tbRJo' + 'sCXsziYwBkF9' + 'wFFaeRIvh1GL' + 'gJPdaAuBODEz' + 'FUHAQ3dwz3go' + 'UQ8QIkjqiWt6' + 'uXeJxMpfPoB2' + 't5n5e8TWvu84' + 'JdXtB7qA9CFC' + 'eIIThWbfipEK' + 'N6G2a5fLvNhB' + 'NUBBVFUFTkYi' + 'J+AavIYOBKBp' + 'KVvlSchWa22t' + 'NX/9SosVQjeR' + 'YQl+peFfcaOR' + 'wgIqLuiMjouc' + 'qIDMgonQU55I' + 'ZdbrkflvycVz' + 'ykBWePMwCMko' + 'NcnNgIwOTjHb' + 'JnzDLZngNQYr' + 'iKoARU5eLozK' + 'pVOuqV97mQHF' + 'LtK+AsNXEOCg' + '4NxloTV5rIWn' + 'zZzPRkcsaIR5' + 'AgY1iQyWPN/I' + 'DSeeBkDXtr2O' + 'UF7/OCszXkOk' + '9RbNIAr4xMZp' + 'ZeZu8Zg5N5P6' + 'Pfsem8HM58Eh' + 'Qz82JK2YTBBX' + 'evACjgrDRzHQ' + 'c61wLQ6HTHYF' + 'G1S7wYbXySWT' + 'xro6NJKIMpnQ' + 'XOFjhZ5GRxBk' + 'AmysiQhVxnzM' + 'wmCwsSaELDIr' + 'QsQksTmsLcgG' + 'yZIQ') + ('2c05ku9fS5J+' + 'dEIfVCEEWQCQ' + 'DDSc8AcJyVBT' + 'orY02mWDGYj7' + 'b4dFqYjid/U9' + 'XMXMhVI8q3FA' + 'AcEAUxVAREye' + '5kz/Qpkz0hCK' + 'sYWbVLrpe33K' + '5uuGo3LMICgC' + '51PJ733J/ueX' + 'e6Z0gdp2HA3Q' + 'gSaYISdaTQRn' + 'YnuTCM48NJdc' + 'ZzHZePav4SYZ' + '1NeXSf31N0sg' + 'g/xvPxhmJ/Um' + 'dB5rEKq0SkOi' + '6BZJlsA8kSQZ' + 'UgwlW75surz/' + 'nm+mu+WH/Gpt' + '0AsO/2vDm85f' + 'uHyJB7Dv0e90' + 'SyjKiDB5SIil' + 'ciVJne6L2nz5' + 'Pp+8XawpzExf' + 'nFy1MyOyohrj' + 'IrIrk6vYxQ7K' + '4RI1b2NXI7w2' + 'jEUYVliNwuVn' + 'y5vuG769f867' + 'tv+Xr7FdeLLQ' + 'C78yM/tCvUE0' + 'Pacx525HSkS0' + 'YQr/2V97sYQo' + 'Yp8JYoVCKRTy' + 'FZZ2N5Lvy8RT' + '7RpHalWKWYRd' + 'gxBghehTcUw1' + '0JQKtObCJRFm' + 'wXV3x59Rn/6v' + 'o1312/5rub13' + 'x99foCQLuiES' + 'PnI33ek/OZBu' + 'Ox25MsFR9Cqr' + 'M8slUmMedjKh' + 'NFpWmfbi9owE' + 'ttVLkR8wu6U0' + 'duZLfpalRl0S' + 'zZtld8sXnF19' + 'uv+O7mG766es' + '2r1S3Xiw3SlH' + 'LWtW/o8y3n4U' + 't66xB3liHy8+' + 'Etu/Oec+rIln' + 'DLdQyFMyiXyD' + '1X/4uJfBqE6F' + 'PqOL+9cuzJzE' + 'fsR4c4RSdcym' + '/ZKfEdUIEmtF' + 'y1V7zevObbm6' + '/49vprvt5+xd' + '3qjmVcITUCFO' + 'anLOKKu/UdvQ' + '3gStCISMRc6H' + 'Ois56cc1XzOI' + '3R3Wu0ukzLqP' + 'hTWjHmDE9kK/' + 'LG6c4XoZLqZa' + 'vAPtHp8mHMzA' + 'ow2YqHDqoIgU' + 'Vcsl1suVu94m' + '71iu3imkWzRC' + 'WQzQg5VIJkqA' + 'aWccX18oYuDZ' + 'yGjt35wP1ph0' + 'ggmZEtl9xHR6' + 'I1j1Yffj6h1k' + 'UDPn3Lr28f9P' + 'nRAcyJkUyXPn' + 'jPPK/43SP8sD' + '3TgOdUjQldXv' + 'h4DZk1cE7ERk' + 'UxM8') + ('7pzO78yLvjPa' + 'u4ZBEXrJolm2' + 'ZNCHEq+AUijn' + 'NOHbtuz7vjPe' + '+O9+zOj5yHM2' + 'aGihIllKSGMU' + 'coH/kINP4J1O' + 'KlyCjUIDtTo9' + 'Ge5Mms+Ci6Xw' + 'BQhyAl3osoyR' + 'OP3R5xwTyTPY' + 'MIi9CwaTdsnw' + '2kSx3vTw/8sP' + 'uR//P+e/788A' + 'M/79/w2O3Jlo' + 'kSajnREITCMe' + 'tIRvr85Psi/H' + 'Q+oXIRJj65IL' + 'Ny1C9owNPjMg' + 'itIVFFQbTkED' + 'nxmHpO/YnjcK' + 'DLPTi02rCMK9' + 'rQcL28BmB33v' + 'H28I4/737kj/' + 'd/4n++/d/85f' + 'EnHs+PpJwQ0U' + 'KHlcnfuDnu9q' + 'Se8KIGfFwB/r' + 'o+QKdI7SRLdK' + 'kjW+bYHxgso6' + 'I0GhCELnVsl1' + 'sEeDjv+GH3I/' + '/r3R/54/2f+P' + '7hz7w7vKVLPU' + 'ECi7gghLa+X8' + 'lTOeP3twsAz9' + '/2ghct0cBr9l' + 'Ych9S/isxqAO' + 'WebJk+DSQb0G' + 'OgDQ0BpUsDbw' + '9vWbcbBGffH3' + 'l7eMs/PvzAjw' + '8/cn+859AfMT' + 'dabS+6LFJZxg' + 'tLE58y9l8CYO' + 'QBT1dcLvmqz9' + 'SdSfgLIlIyzC' + 'ksjWZSsrhA1J' + 'IrDDmxOz2iLh' + 'z7Iz+2P9KGFq' + 'TY/7478P60Y3' + 'd+JFuq/kSJGq' + 'pzHQEf+6sVvE' + 'uHz0CoUyPC3K' + 'TnmYPzGzVg/q' + 'P7zAGZYWLFRq' + '0kKEG0pL1aPH' + 'yQgHlm3x3oU8' + '+9vke1KHUyI+' + 'VEn3rMMq02hM' + 'oSQy2UjP6m5B' + 'k+8ZPf236HDz' + 'DMxoiQS5JiMC' + 'YpKkqIoairCA' + 'GtlZ5StUmWkA' + 'qWlZhKo5HQBB' + 'a0U9UoW8a9+B' + 'R8rN5BtlKmx4' + 'Xwa0j/PwWAC5' + 'Wcc+uqSuZ1cJ' + 'lMwjBUBZVIDA' + '2NRprY0GpTz5' + 'uSFmt46i9GFm' + 'E+1QqTZfrc06' + 'WO89DRp74AYs' + 'MUerOX9EwkzI' + '2jjG8WsX4FD6' + 'iijSFQavyf5Q' + 'JTpPFZJcsdc8' + 'csAxkTRwlEDS' + 'xiyyquWDZLVn' + 'HJslmxjEuWTc' + 'siLmi0mdl2oc' + '/ZMi') + ('kPdKnnnDqO/Y' + 'F9d2QvB44ccX' + 'cGKwWW7FaouA' + 'jqgocP9xVcqL' + 'BM8kzTOMsNPq' + 'kB85h/QbVi7q' + 'AiBIm0Kixjy6' + 'pds1lcsWnWrN' + 'sNm3bFqt1w1W' + 'zYLNZs2g2rZk' + 'kbGqJGwEmzkt' + 'hhOLI/H9idd+' + 'zaRxZxQVtLaF' + '1/pEsdQ06kWp' + 'WaV4+fjHUOxE' + 'c14Dc0cyuFS2' + 'qtTgNBIquobJ' + 'qWbbtmu7zmar' + 'll216xbjes2z' + 'Xrds1Vs+Fqse' + 'FqecW6WbGILV' + 'GbCYA+dZyGE/' + 'v+wON5z+58xe' + '68Z9tueVzu2X' + 'ePHLs9x/7AsT' + '9zzolTMrKNlb' + '+LCf2W9gIAT2' + 'uDE8Y+Mq8Mbq' + 'gElqFhFZfcLF' + 'a8Wm14tbrhZn' + '3LdnnDtt2wbN' + 'asmgVtXLKKC1' + 'bNinW7njQgVA' + '3IlhnywDmtWb' + 'crNs2am8WWw/' + 'rEoTty6A/s+0' + 'f2p0cezg/sTj' + 'seuiMP5xOn4U' + 'y2HsxwybWy7G' + 'W5bra+8MsA1F' + 'xgWtERr/YvyK' + 'hiY97tGbOEW0' + 'NUYdmsuFvd8O' + 'Xmjq+2r3h99T' + 'mv1ndsFtds2h' + 'VtWBBDrJoSaE' + 'KkDW0VPkzJUx' + 'CdHGQTIqu4JK' + '8ygyX6ahrH/s' + 'jj6YF3x3e82b' + '/lL4d7VO/h4K' + 'WAamXNwT1PGl' + 'oXteuWhhkPmP' + 'mEOHPypT1bfh' + '4xdHdSzgy5LG' + 'xICKybNZ9vPu' + 'Nvbr/hu9sv+W' + 'r7BXfrO1btVV' + 'FxiYiUqm3dt1' + 'IqOaoThwSvXF' + '9QlBgiq2Y1hU' + '93Z/DEeTizP+' + '14c3xTGGRY0G' + 'fn1Hd0wxEzI5' + 'FJZiWsVnL2aQ' + '34aCvVNUNJBr' + '0Z55TpcBZElu' + '0Vrzav+fb2b/' + 'ju1Te8vvqcm+' + 'U1bVwxFnwAsF' + 'Ilntunz/5Ow9' + 'SyYU5EaMZ0eW' + 'TXydkvtrTNEi' + 'dwTMbb05F4eM' + 'AIJIMOYzAnG1' + 'wqgx9vT8viI8' + 'uYtVFlskOfnX' + 'PO9BgtkUWz4W' + '79GV9df8XXN9' + '9wu7omxPAijt' + 'ECeLikqEwMgC' + 'fzVCPy87FLFL' + 'ayJXvm0J/Zrv' + 'asmn') + ('eoLsgovUHjzm' + 'Dj+uQllf9YZT' + 'BO/F3G/OZiI5' + 'fRXEpeg2VyVd' + 'tFXHC93PJqfc' + 'ft+oYQPoL4WP' + 'SpIMv84vzwY2' + 'FLoA0Ny2bJMi' + '5pY1sdqZa64L' + 'wWMOUlYz4z6+' + 'tJPWBKbOQDDR' + 'hLIcWj1nq7Gy' + 'pGBBYaWMaGZW' + 'yfCu+QhuKRRQ' + 'TVQn/9o9KNiU' + '1NpELV/3FMlQ' + '7nPICP6wVC1N' + 'm6AHVtAGrB/C' + 'muL/X+SR6glL' + 'p/I8JSnJUmVB' + 'KrugND3TBPpJ' + 'xqkuKkfuA0nH' + 'Gvpaxw6eZjTs' + 'nr8wCiijjTO4' + 'sjNrrhRDecsN' + 'yjPtCSWWlG1F' + 'hRlsQbHRdyPr' + '2jM+KSEcdMxL' + 'QIbIjg1BUho5' + 'XMWuA6OK+icm' + 'bgWjsWfsLznt' + 'P5gd2xxShrgk' + 'Pfcx7OJXkRJW' + 'qccf+nQMw4W2' + 'Wel9yfKrSX9X' + 'ZwI6WOU7cjDY' + '9EO7CRMzehZx' + 'UHViS2IbNWaK' + 'tGSHVyZtW6qW' + 'X92nXZIEHN59' + '3FuYxUMGnFfK' + 'WJmwifN2Xlp5' + 'OOVTxyxXvo33' + 'A4bWl0KAujlh' + 'mGjj6dKYvlJb' + '5/MPuX2skTHS' + 'jJjtTwST33iY' + 'xl6+i6PQzvWN' + 'oDt/oIzZlEz5' + 'LE523mOsJKnV' + 'YzWgiNT293Kf' + 'sovfCdOC6Yz7' + 'qRyvMl4rQkWa' + 'twG5zUOksROj' + 'pi3HPt79D+e8' + '57eEz3qMaSza' + 'WeZD24gehEeF' + '5qH3L1sSwz90' + 'lj6CgZYer3aP' + 'eetf3MK92xbo' + '64drQ+cNsYtx' + 'HW6rRSFlKkIF' + 'r2uTK6GUFcPL' + 'YN8ZJIluqNOw' + 'SF6MbSjeuYEH' + 'dacW4aYaCHuG' + 'ehb1jlltCdcd' + 'tCaAoNzT3RZx' + 'vZfyUAF6OoIU' + 'woNYa6Kowb4o' + 'k2nfD8iMo9q/' + 'ievDyC9bQk1s' + 'HYRrgKzioYrR' + 'hakkXRSja0Su' + 'oqxHZRdbGuLb' + 'kJbiXTi5S9Ny' + 'JOxFkpdAaJDt' + 'c9GpRomaZ/T7' + 'AVUWNJkT2DZ5' + '6L9us0YHb/k6' + 'g0luQylntWdi' + 'bLgRT3uBwR74' + 'hkFoGyVU5hIc' + 'a0RU') + ('6EoJSizLSxUY' + 'jorJfiDaa1P3' + 'H3hiwqRhOKXW' + 'WXEm/FQTPiJy' + 'QtUIuohFoqM6' + 'Y63SfahxowOr' + '+x6Fc08+IPAM' + '+4DTgDHnrQAf' + 'FUnLYU7Q0wOs' + 'EiSs13GElWtb' + 'LofRnBuE/SvP' + 'wPQ5HRCeIeyh' + 'aq4juQilQGev' + 'BD2WJsFyP6OJ' + 't5jsDzC88rGy' + '+cjtUO8WIj1b' + 'JHAKcJLsLjju' + 'eyh2OMBvXjxO' + 'PZH0uvXlY1pG' + 'y6VJ0VVH1MLq' + 'gdzWpOVORmRO' + 'd5yPsteHwagD' + 'm9lbIUPQ+pdZ' + 'tc/VnGZK9uNk' + 'vunhE3XAzw6M' + 'J/V4iOLHDWOF' + 'fAlYq0QbmsAy' + 'BWKkB1lD46zG' + 'LvPsZcoartpc' + 'z+MQYov1kDdK' + 'LnIgoeSoAvEk' + '87FHBUtZT8sw' + 'kmPrixB92L29' + 'GhA1LE5b+CLx' + 'C5Al4BX4C/zp' + 'kbMxqcLEIvQh' + 'pzBrys0rmPWG' + 'ilEzJR2YlhT9' + 'PxcvtNykHRgL' + 'LlrtYpKoi1Gx' + 'vvcfeYM61DcG' + 'cQ2IH8ZPjPgr' + '4D35t7F131P5' + 'vntSA3iL/G5V' + 's3TgifudOKyO' + 'BGj8gglE0aZe' + 'cPjLxxhPyvIu' + 'EnW5jeO+5NuP' + 'QlVrmc4DQgrb' + 's3QO/IW8G/V+' + 'QfXfjJ4QGRY8' + 'T4A8pKnGtcvs' + 'D8jYv8DLxyfI' + 'HJAHTmkqw6Cn' + 'cpkVWpbuMj7V' + 'dEgt/WLumNU5' + 'za9J9FjhV6Iy' + 'KF5C3cvJFA5/' + 'g7cfmzq/4Z+N' + 'kzuyx+in2rf4' + 'yWFnjYBOxnd/' + 'mLeP6TKFuQxp' + 'FszuAqyWpoN/' + 'dLHVoUnZL3sR' + 'Yw4wC/VwOecy' + 'ibH1r9P6HSib' + 'qY1/UJjOhOIy' + 'oBdBC3R4U3GX' + 'srrg9oODjWxc' + '+29o6UIyd7OH' + 'Vyn/GfTcOm9b' + 'TIbgFrDLGMY1' + 'b/y61s3FKaBD' + 'Q+G+Uo7WzUv1' + 'cDngM4e1+gbo' + 'Ov/ZmncpYVgq' + 'u4BQwNjec+0W' + 'EcYpBDGuyU4q' + 'rv0iGJO8p/Qv' + 'jbf6/89KC8Po' + 'S3P3UxdFmlQX' + 'zAb6/U76H8X+' + 'rd8xF+cOGfod' + '0/+Y') + ('I7uAPZZ5HGxQ' + 'fxvHi0z9IiET' + 'eZP90Yd//F+M' + 'Nf30P9S/t/rf' + '1fgXtS6fCNID' + 'kAAAAASUVORK' + '5CYII='), me = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAMOE' + 'lEQVR42tVbb3' + 'BbV5X/3XufZV' + 'lVXIfU7fjJSp' + 'p2OtmRFb0UF1' + 'MSvTwWGGag32' + 'BggJ0t2xQ67H' + 'YoZWDZgS+wnT' + 'K7MwxbSmfL8o' + 'GWKZDyt1D6gc' + 'LOMKNIVttszf' + 'gpqtqGUjvYkv' + 'PPxkkc25LfvW' + 'c/WK+ryO9JT7' + 'ZiNvejpHffPe' + 'ee8zu/87tXDF' + 'dxzJnGXQq4i4' + 'FuA1QCEHq7Zy' + 'RAgDwvIJ4jwk' + 'kiKg2PF567Wm' + 'tkV2NSAnjFNJ' + '5kwN3dmE+BHV' + 'qcr72cLJVq14' + 'QD3FExDerGPH' + 'rWZgRwBqhur5' + 'F3Yaef9g1nia' + 'WthxO9Ud+pDc' + 'aX06kH/ioOmL' + 'KMgfUdTq4C+F' + 'jlcOoL58fG+q' + '9Y3OhohAs8s/' + 'UYpXvJsrQNxp' + 'upLzPGHq2Yyc' + 'tnrETUXdNVTQ' + 'E3DMuHki8xLs' + 'aaw9Q7DZLLEi' + 'IsNpduE3rWvs' + 'NrDRvSi/Conr' + 'Mf7DRVAkcAWZ' + 'a2/uLk5Wbj6z' + 'vycHl0NNK8WD' + '1bjEDKjnNXSi' + 'mbjXdToWIaRz' + '228nMVMzXJAF' + 'VMJEJddQBZls' + 'YyGWfmYNKREH' + '2eoSTZB2pRJ9' + 'S8WLIsLZ4vap' + 'CoBkZ9idPxfF' + 'HzrwrkU06ZMW' + 'MaKlkq1aasPe' + 'GuOeAszoUrpk' + 'FCCOEXyiSw5r' + 'mkTMYBgKG8HW' + 'HEPipbhqdcXp' + 'hf613rWdzbet' + 'HqHX7fCYDNmI' + 'bamzm1umUMIM' + 'vSzuJcWKqeSw' + 'GCdkXPFiNBXn' + 'rGSkQd9F2xQz' + 'WcXwq66KDlVc' + 'HZHcu+Um6FCb' + 'xd2AczHlAk/t' + 'SMAX7jxkxpWU' + 'd0EUtYxhKW9c' + 'zEws2ZU8FJTs' + 'B0Ismm2gEi90' + 'X7es53UE5+G/' + 'S305bRzzIZB3' + '21BxFZ+xwD1C' + 'uJhNZB8f5hkJ' + '8JIUQ7G5h/mC' + 'UvS4i+oOVLEe' + '2LiZ1vujnvN4' + 'qJRGhgV+gODh' + 'pv5P8MLD2cnc' + 'wHLcWdsUyyh7' + 'KFt3' + ('tFA/fKz4qZeg' + 'IQkcC1W6I6nC' + 'ucbGc8ACRLpR' + 'qBcs3A1fxZix' + '1TBPD1pilwfB' + 'qVdOr+QClwU6' + 'a0BLB7OmJTPX' + 'RHJ7XXy7GdEC' + 'UGqHjW7ojFMs' + 'a+XUwkQs2skj' + 'eHV9lMdtRxKd' + 'DH5s85J9d3Nl' + 'hZlVLKzfYe7j' + 'vqdX6ik+d37u' + 'JLzVHKm/r3Hz' + 'GInk6MH84Wfj' + 'IyOKjWn0/9Yv' + 'agccBdrNcz5d' + 'HRCOPi1Y09Dz' + '1ALUAZAE6bxj' + '/OpY3/aKDfdx' + 'Cp7waPHNEzax' + 'pPNfYtG8Kucj' + 'j1Iemwp4TAda' + '1yXs/b4WIiER' + 'oZHFQVtZhlwJ' + '0NoHYpnrX73V' + 'Lq6Yh06rOMsf' + 'sBuQOkfV3PTT' + '7uZ/y0tSekqY' + 'HlxjQhwjdjOf' + 'uLdcfvJbDXAI' + 'RaCC2XNGL3Du' + 'Umf9YSA+hyz/' + 'PxvB0lqE8DKB' + 'DwEiBXFKFIhG' + '8qon163g4TwJ' + 'OlUo1lMk6j8f' + 'V83lE2jRdbga' + 'ImnCf1rP03er' + 'YYoxXxfb/fzY' + '+NRbW1gVIzRj' + 'CGL/z5TiNGlq' + 'Wt8gtzetbuVX' + 'B2E/AdAl6ElH' + '8kJY+D6L9BdH' + 'c8a/dzUftN4D' + 'K4nmMDYQDYm7' + 'EXXZKjR6M11z' + 'ACeOXQ/l8zzu' + '/y4vPDeXuoG6' + 'LFjGkoL5BknP' + 'a7+NPIXKtVhC' + '5exNJ1gz2RHS' + 'u96lLfmZofy+' + 'yKIuRVkxWhOJ' + 'yz92917vNjY/' + '0rvdU/CuDGjf' + 'nBRhYWam9sRS' + 'rjrQAreOu6Uf' + 'nhnB3ppDT6jV' + '19fcuC1Ac3vF' + 'PRq3pusrRZ41' + '2beX0Hn2xE6U' + '4ni+ftHQA9Cc' + 'JrAF4HY2P6sc' + 'n/6YaIyTIZR8' + '+dmKhy7ITCLA' + 'F/AuF78fFCot' + 'ONa7Stkk49AQ' + 'Cscjj1IRD7hV' + 'ufheBP6dnCka' + '2IkMVEItRtBX' + 'fK2hMO2i360e' + 'dZM/VdLtknId' + 'DrqlicCPsamw' + 'eA3VMxk8uumL' + 'GZF14N+Xqzxh' + 'cTiVBdxlvkYP' + 'e5xgNA+fCBT2' + 'gAbt9YM0V45m' + 'DSYZmMhmt41H' + 'lIbcY0FPOqIk' + 'RH2I') + ('xpnPFE2DrhGc' + 'rbkauhx2/XqJ' + 'jGPIC3+ZAj4g' + 'IYaNG19J5OH/' + 'jwtWh4eXQ0Uj' + 'aNB/2Mdxsw3o' + 'o+AoDD6CfNOe' + 'WHrNs9ms8iGj' + 'ErNjGxrKT8Rr' + 's52ua4ANgZKx' + 'G9MVNanraM/h' + '7FEjOmkXOZGS' + 'nnBIDUdht/xk' + 'pEa3L1+YppvM' + 'utYHO1i7cCOO' + 'WivhCirX0siL' + 'KiQdMHefQcy2' + 'QcT9an6N7wWv' + 'jnNxw/fnG7HD' + 'CXTr2TGHux+f' + 'NQtff6qpQOIs' + '59DHgkEBNsNx' + 'zI979y7hwvp/' + 'd/xRNtOT2ync' + 'avpyZ7wevzat' + '+yXos6IQbcEp' + 'gKty0nRKF6C+' + 'YZLVzi8nangI' + 'DPOYTUeH3NvG' + 'sOgNB+OVIqOb' + 'Fs4d+8tDjGxc' + 'PbDoaMPu71sZ' + '6bLIWWtBpj7E' + 'TXHFDD+SWXUm' + '7U4tg/6LnJx2' + 'MTE8vbab9+rP' + 'AMkfrElR0o7X' + 'MrgJ61AylFgZ' + 'heIw2dsvaE9Y' + 'zN8P9gxHInng' + 'bwtFcZrDOdVQ' + 'i0PCPkpOSFlv' + 'mvyOwGJ9+WrG' + 'hQoM6PjfUTpy' + '+1bOMB4owLX4' + 'VWSZzWNGfyWm' + 'SCNxw/fjGWKz' + 'wmlZxuxwR/5S' + '1ySDmct4fWzw' + 'mu3TE8XrzV7x' + 'CFSP2UE+Gkx3' + 'cTrc7nr6Xx1i' + 'GKwuxGABDPci' + 'IqNbjkDUBZXj' + 'czgvTdbqXYrI' + '7QrrV15z1jJa' + 'IdV41xO84cug' + 'lSLr4Foscmj/' + 'Lh8cJzCuyQnr' + 'WZnivcNsTflu' + '9oYQAvj45Gdg' + '6I6RnTkHMHjc' + 'tzdOH2bhp/1h' + 'wdKqu/fHh2bX' + 'Fx5mByrab4m5' + '6o32bMX3AW9X' + 'xxp561mVsyOQ' + 'AsztdedvW1IA' + 'eczSGmIs4SE3' + 'xIABwCYRAdn0' + '0b93Rr5yXJNA' + 'f7sRC4TgihCY' + 'jBumDjdKILvi' + 'WfA3xxwZmur3' + '9rY9YciXNof9' + '4IopiK5+1btj' + 'r/lLUn3Lu2Yw' + '5CbNAtJEnjwo' + 'J6bcuyuFdYt9' + 'qRxt8xiM97Ti' + 'y6oyLtzZxalU' + 'DUe/HilusGL/' + 'Mg624Rwb5S0l' + 'GABg') + ('H2voYXvBTL2n' + 'c2K8aeLTXhe3' + 'rO/lRX+n7F3x' + 'QQg83fDfGBHm' + 'Qyyr0zMD82Fq' + '32rjzLwN/tSn' + 'pK0AkG9qNY1v' + '5WIAeU08a/MI' + 'Z/b8OglCD2no' + 'WF2gsAsOuGnk' + 'NE+P1b3yt6NT' + '5eSLQySkltxG' + 'HsBQGsgdHH9W' + 'OFlrdKZ8z9Fw' + 'T4/ylAxN6t5y' + 'YzZ6xEFGvsJi' + 'm0N9qyPuChWN' + 'b+mq8DyunUA4' + 'yxR4PujgK9zJ' + 'Z7LPe8sJI+kH' + 'A7Mr9zhfNjY/' + '21ntXfgLODTa' + 'zkbj1X+EE7EU' + 'QqVo31DBRdsK' + '4cTJ6EELcFR1' + 'V2P62I77vNG2' + 'vr6fZl8DuxrP' + '1PBHD3olM7UP' + 'I77PS7btvMNU' + 'ZKJeeslYjINf' + '6HjoyXmNHz9u' + '7WKTA6GmERpy' + 'OBQ5I0QkK9GZ' + 'Q2+8lw7RxwRR' + 'odHLm1XdhvwI' + 'ysLWBZvLHUb0' + 'DNXiE0Ah7qSJ' + '1hwu6kZ9jsFZ' + 'lGtO/UeACfYY' + 'Bq5jn+VeCQ8Q' + 'dw3B4cD5zdMX' + '7DXDsiRZalzd' + 'UuxqCp6WYxI8' + 'g1O/fGSK8aWE' + 'Hwxc3q43a8oz' + 'JYD1XfU5WNnR' + 'X+SxNr/xw0Es' + '6PjfVX+5Z1Jj' + 'Wu5yZLnWxlOb' + '3/94zxvw0Wba' + '0JWUvCo2ftXU' + 'Hv4xHD+8+dQy' + '1oCFeldGoQp6' + 'uCKp3qiUrR4a' + 'Cp1o6N8lbqSj' + 'GRCMWzNpcBzg' + 'Y5ZG879HcNZY' + 'BCxLmvV+GhkK' + 'SHWcT5+8bIaI' + 's5QogAxjvxfF' + 'Fr1zCxILvFAD' + 'VjGlK0cJgCvR' + 'yuht/rdT7g3h' + 'Yrm8aDSspv+J' + '7YSKwSpy/Fco' + 'XH2pCiaQG+p/' + 'XOrxvfDlPacm' + 'eXzMSztgDkiv' + '9EVL3UV+Vetb' + 't+ojTPgEdaHl' + 'cJhBlj3545lJ' + 'xqxesZ4WzrnA' + '9mfCAHXFmnix' + 'FATXpjgHgcWF' + 'xtjp5kqVSbMQ' + '0VFEwBQHBx86' + 'xp+La6jPGjfm' + 'jv5nzQtr7jdp' + 'gAXjl84L2M6H' + 'cNPPtSPGt75m' + '75UHKRcXH9Zu' + 'p9q6t2HmzyM0' + 'HPArbkgMbQvn' + '4nf1') + ('1wcTNIfUQI+X' + 'xjCZyy9oR71c' + 'B/AjiyJU3PoZ' + 'vmLziLzQBbSa' + 'e+Csa+BomZob' + 'x982YvcWz6et' + 'zI4KCKjxf3Eu' + 'greu7Ez5vr/9' + '7MqVUp8dEtK0' + 'JMve5VXfRc4V' + '+Jsb/T8/ZuWN' + 'am7dj0g26Oad' + 'x5zL9cIbpVB7' + 'hKkBce1Nhfnt' + 'mMjNeVFGiLE+' + 'nUE4yxT3ZjPk' + 'W0b3HBmb7m/j' + 'wNrF9FY0RHJP' + 'CeTv4UQaR+Ci' + '6ejR2bPHo11/' + 'e/uSH2/Ndi/d' + '4AAAAASUVORK' + '5CYII='), he = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAE7E' + 'lEQVR42u2bz2' + 'tcVRTHP+e+96' + 'ZJJ6lNI/1BFQ' + 'QX2iAiFMGW1F' + 'osqIjL+Q800m' + '6sXUhXTocuFI' + 'XSuKg0+Bc4C0' + 'E3IoXaVtpF6U' + '5aFQRBwTbaWk' + '2mSd+8d4+LO6' + 'NDNZNJ5r7Je5' + 'oDjywm3HfP55' + 'x7z/le3hV6MV' + 'VBRAH2ntR9Ju' + 'R1USat5SERAj' + 'yYVezGMjKxk/' + 'c+eFmOVc9pWD' + 'tACu69WZn06v' + 'yL07qhASfVMB' + 'WEhDYBTf1NRB' + 'XCELvnSQwJb7' + '/7vJwYBIRlAK' + 'hUq8iXUEq38F' + 'k0wsHmHKqKFT' + 'BIDwBXACAKYP' + 'djpKObCRp3qL' + '3/ghzPGoLp9m' + 'OlgqnVxKabmY' + '5GOBj/QQyICI' + 'FP5zvDoRazME' + 'cy/ADVt77Qau' + '2AJNVzBKAyUA' + 'CVigb1uqTPnt' + 'KnTcRUPEcqQk' + 'TWJghKsDBHMr' + 'SJ41lDWBLA7I' + 'SLcKpMmZLL0p' + '72DI8QFgcAwS' + 'y19s/XJKlUNB' + 'Bhj22CLLNcvD' + 'MYEIR/d6q13f' + 'y2mxGFbZoCOq' + 'DoDzgTukZ1UT' + 'GCnzqfVwiGIl' + 'iGEIoBIEMIxQ' + 'GQEYRiAcgAQv' + 'EAeIZQTAAeIR' + 'QXgCcIuQKg6p' + '5BQsgNAGMgTm' + 'B+AQID1q4Mgq' + '5SQOUnA9QprR' + '9uQtyEUgQivT' + '/GIAaCe/Mkw5' + 's4fuxsC0K1ew' + 'sv3U6BJt/RMY' + 'b5XgxjmqKZnA' + 'HcN5nEwsgwPL' + 'LN/RVZDUrSoV' + 'HCxu9Up1/iRB' + 'WkJmJzD6A9ob' + 'S1F5TCVQFALS' + 'ohapQ4bbLj/J' + 'typ/Ncs9PCvG' + '3sCgTiSCRpX8' + 'vJWEvDLHYPWu' + '4AdKjxVUW/4z' + 'wBI8vvccXuA7' + 'I+D1gHsA5gHc' + 'A6gP+6ZVoGfX' + 'VNWjQApuV503' + 'qYvUDUylOrBQ' + 'BgBBaabrLjG5' + '2y68dSC7fvus' + 'ZmOPIPIfTtfC' + 'OGXdvg1T3wxA' + '7Xz/djcQLXbs' + 'DMJbh+E8olvx' + 'BC35' + ('F/fCucrsDokK' + 'eBN8C+R+GpnX' + 'DoY/juF7+Z4L' + 'UKWIXD+5zzzb' + 'R1wkOfj7qxRo' + 'fg0KRTirkrg4' + 'JTbuNl2LW99b' + 'WHaR1W0Ocjbi' + 'xVmNgBD5bdu4' + 'QcZsD/thFSIA' + 'zg14bbsETcyY' + '6vJZBYN+b1G3' + 'Cr4d6lecyAQO' + 'DDizC36L738b' + 'UEosCNefri3z' + '1G7qqAVbc7fz' + 'MLh+swtRcmtv' + 'spg1//DB9ddm' + 'Pntgy2IZRL8O' + '0sHP0EtnhqhG' + '7ddZH37XwmnW' + 'A7EwDm4x77fO' + '1eYsqlArXCqy' + 'mhUdDhoPwTiM' + '1QDa25Fsi618' + '+9Fsi618+/Fs' + 'i418+/Fsi418' + '+/Fsi411/XAr' + 'nXAhn3+vnXAh' + 'n3+rnXAln3+r' + 'nXAln3+muqBe' + 'Zill/MGff6a6' + 'IF2o6E7YXe4/' + '+vhWUqhtbQLz' + '9VYEiwCikFNY' + 'V0SLArB9BK27' + 'GrzKPMSgBIIQ' + 'Lanr9KAAI3x6' + '4y3+lTjxkgur' + '+qYb0uqQiXTA' + 'QKtkCRtyYCVS' + '7X65Lur2q41L' + '3DJZfA1msu4g' + 'ZmbPzXB0taCP' + '8FbAyBMNPpy4' + 'oA1OuSVioaXD' + 'giV2zMmWiEUJ' + 'Vm3iGo0iyNEN' + 'omMxeOyJX2/c' + 'duQq7bcFKpYH' + '58hlIU8mmY4d' + 'XZPmOuClYEE4' + '0izXnOBrd55T' + 'mIazW027Xbni' + '9PV6paujHOKT' + 'W8FgT+L0/3te' + 'cFYEJIExKxzJ' + 'Th6OdvyL2lvg' + '5dGYAOCOCuzw' + 'cRU6pMasrDvq' + '7P95HyqTH8pM' + 'JXNuHMpaNy8f' + '45d7M/Af+IAI' + 'mrd8NFAAAAAE' + 'lFTkSuQmCC'), ge = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAFXk' + 'lEQVR42u2bTW' + 'hcVRTHf+e+92' + 'YmMR8zEcHiwk' + 'JbwbYu3NhGrE' + 'VwUQQRAknrF3' + 'SliIsuRYR+gR' + 'SXtVLaXUFLbQ' + 'ItIqhIQWzBpI' + 'KIH62LttKNtE' + 'TMJJlpMjPvvX' + 'tczEcmmWQyk7' + 'TpTGbOZRiGN1' + 'ze+Z9z7vmfw7' + 'nQlra0pS0tLF' + 'L1ma4rLWvURg' + '8ZhgeddWfq4U' + 'EHPWSqeYCghw' + 'Q5Ygt4CSODPf' + 'ieodNTZnxpKo' + 'WL7+z5lqGRqX' + 'kGliNa9AgpKV' + 't0+Auv9+Pqfp' + 'R+QrsBEQfV6s' + 'HSiKKACKiGOO' + 'YfhKsE4RkGRk' + 'bLdZaS8t/siZ' + 'KLH8eVd4m6kA' + 'sh1CqhIyVMtJ' + '4QexgHgCMQcS' + 'AbQKinuT15gA' + 'PfZVFEGB50eK' + 'zTYzrzNd2xl5' + 'matahYRA0qsh' + 'i0RvKhZG0AgD' + 'Fu/rdaGtJVRL' + 'WkU2+HIZW5RE' + '/sVf4txvXFoZ' + 'PEO94jmckhRK' + 'rtZcRggwyopT' + 'uWACCVmQQRjB' + 'srgNDAgaH4JG' + 'IRkpmTDJx/X/' + 'hqaCeYn1Asqq' + 'aaCUUM6s/wTG' + 'ITh5/ey/N9Tw' + 'EwlrzBwetf8k' + 'fyFuJ1oo0Ogo' + 'jFIAThC8KFob' + 'N0em8wG4SAs7' + 'TlBQ2ybItv5M' + 'cXj9Lndc17Pu' + 'Gn2X35INcmby' + 'NuFKsNTSJCOj' + 'yH2dw5A+wiZ0' + 'Exyx0mqpZj29' + '6mz+siawO0sL' + 'I2oM/r4uNtbx' + 'as3+ApQzHkQo' + 'BdBmQDoS0/1B' + 'c9760N6IrFeS' + '6xCUWJGAcprI' + 'hxUJSdiS10xe' + 'JYG1TbrhESgx' + 'BaUHncILi1wh' + 'YRB6+g+GJ7es' + 'YhIk4Dp8SKl3' + 'bd5YCa+5YaXV' + 'tKay2P9pWKu1' + 'Sqm8vziiKgAb' + '4Gy27oa4BqsI' + 'bkSBbwkFUCUM' + 'rzKF3RXlwpuL' + 'wG9Ea6q1pWEB' + '6NdOc3FfeBAl' + 'DcOdCQdHYqD8' + 'QKeIhwca8ule' + 'f7+7YQc+Z4kU' + 'Ho8T' + ('qWBEFRpv1ZbN' + '5n1sT+mTDH1e' + 'TNFfOQEgBGDB' + 'pk2Nq7kcu7K/' + 'N8o8tKeci83K' + '9qObb9rYo8X7' + '5qOZDWepV4yN' + 'b6eYhbnue7Yw' + 'l2JjbPy/MrSb' + 'FrLSUe0reF7l' + 'iClH8vX8XXYD' + 'Cz1OHSKmKKbm' + 'uMSyqTZGziBo' + 'KQs2HThEDOhg' + 'jCz8mbpDJJjH' + 'Fr5gZmYbX30f' + 'WzTPhposYtoz' + 'S1kxt5CCtqXC' + 'b8NB9e+wIRU5' + 'cfL5kGj27dx4' + '7E5qZIg6MTNz' + 'j81/nVpcFaid' + 'CvL31C3Oss8E' + 'MpKS4Ik/4Mz/' + '7wAVO5VNMQoQ' + 'omaNVi3BgAaX' + '+m2F0EDQiW4d' + '2K8l8uRSo3/c' + 'ABmEeF3Y77R4' + 'XLNxJxSnGtgC' + 'fLF46euEjho2' + 'uUU1bThnNrrb' + 'LqzQLU+P+GSI' + 'OtLG0A2gC0AW' + 'gD0AagDUDNnO' + 'v+/KdJARByGu' + 'IXyuTFCJBvQ3' + 'IaNhUMNQFQ7B' + 'ekM5OMJSv7BX' + 'P1+C3Smcm66v' + 'Em8gDN9wuuVf' + 'YL5urxz+uuxx' + '+2OOzbfrjW8l' + 'Mcj/F743w7/h' + 'sbOvqIe4+QDj' + 'J8P/47+3/5jD' + '+TfyNeB6rNA0' + 'BFP2BZlykNSC' + 'jdsTgAqUwSxD' + 'TDgER91eBSpW' + 'exX5Dy7+VB8T' + 'pXXZY2DQCL9Q' + 'uaUfFVAbBYv6' + 'B5iZAS0KqiBA' + 'bhLo5ZH+asx3' + 'UdA+gdA1wh4o' + 'BgWwYAwRIxAF' + 'cMak+QCyz5mU' + 'htCfuLQDZUHE' + '4YBkZGCfQUvV' + 'EHxV/3ICg+vV' + 'EHa0/x2vDYCk' + 'Zlm9HlF47KZi' + '/REy2MyhaHpY' + '/vifJk/FNcea' + 'e2YenmCfh5w9' + 'KBniYyeYBXis' + 'PShaiYG5cf7M' + 'd19qPsILRPrJ' + 'Nx+TsIowRyho' + 'FzC8bly6Eqvz' + 'ABMDzYuy4uTA' + 'yOTJcMvODCxC' + 'LIte6VmcpnLX' + 'lpqi1taUtbWk' + 'j+B+VOP37MPj' + 'O0AAAAAElFTk' + 'SuQmCC'), I = 'data:image/p' + 'ng;base64,iV' + 'BORw0KGgoAAA' + 'ANSUhEUgAAAE' + 'AAAABACAYAAA' + 'CqaXHeAAAD6E' + 'lEQVR42u2bu4' + '8cRRDGfzXds+' + 'dbIa98Fog7SM' + 'EJAuEDbCMsER' + 'Ah8QeQOQIhZD' + 'lFBMgigBgCy2' + 'TETi0RESAZcX' + '5wtkAkQGyWwA' + '+dBWtu51EE3b' + 'ccdzv7mrvdeZ' + 'W00uzuaLrqq6' + '+qu6eqoZFGGm' + 'mkxiJZfygIWh' + '0rhQmtUSVQxV' + 'TN06oYVYJMBq' + 'gigIiQDr5vcp' + 'QWAQnKX9lsKa' + 'Q8gWIQ+qTyCl' + 'u7HQyoeH7Ljr' + 'E7P+imPUNLz6' + 'F6hkRWAYOOCp' + 'aiunygc4LRuy' + 'A3iORrWY83dt' + 'ssOxf6G0s8Nl' + '9geJ9lYBtI/v' + 'egEvLe626AJe' + 'AxkPAVd5ML8j' + 'bbqojoFQyvEr' + 'IVXOWYvMV9Uo' + 'QURxWpSgrAhX' + 'bACgEP9Vs66T' + 'vcInIhsGku8S' + 'QfcI8+QqvCs5' + '6SEvEULe5xSV' + '5OPhT9yZ4G/Q' + 'GtnNdHs8Eg9O' + 'UNS6rnaSP0Rq' + '8LmOTvQgX/CC' + 'NSYJmAWM9b4C' + 'x9QAmy7fPTp0' + 'YlWfiE/iLNNq' + 'gPwFkLrBIDkm' + 'V+AKk33HZAbM' + 'GdH0Psp/0gHA' + '6CIMQAPG2BER' + 'Z549svwupFaJ' + '+G4EhBw8HTPv' + '0Hejeh+wn0fs' + '4GwbtU9I4ZHj' + 'ASQBJD+wV47j' + 'swK+VKdckD+P' + '1N6P0CxoKmo4' + 'J7BKprnzvjte' + '9RLsFHt53Oa5' + '+NS4hZ9BdHfd' + 'uB9mt+bxiWZx' + 'aQltO5fcrZkG' + 'z53KVTMkDCch' + 'm+bw8c7poRpm' + 'LARPPpFPcs5J' + 'XGRPrZw1eg2J' + 'ITAIXkkZ9m5g' + '2Eugg2R3ONbW' + 'cfXJzxv56E+C' + 'GImWM4CGgC9h' + 'icuA2mM/O+PT' + '8D4vtu5bUIAp' + 'DmBj1/DpAQRD' + 'KnmcNLfPHYDD' + '8fAPYtROZJgf' + 'zjBdRcGgAaAB' + 'oAGgAaABoAGg' + 'DqKwe0HZY57w' + 'YPbsz8AGgEqs' + 'CcawbKgdQpbG' + '5P2OMukha1Hc' + '7JAjs7BXEvI0' + '7cZv' + ('EvRJh5/PwMMJ' + '26J8GivxTNBY' + 'AcugKLBigYn+' + 'GjAnh5RmYO9J' + '8aAHVFxXgLej' + 'd81i1TaSxyOv' + '9909kQhJlODM' + 'bS54+PXaFRlv' + 'YsQAr8kZbTuf' + 'vR2BDIrg7v4D' + 'Moj3/q6oSlKI' + '9fh+7FScrjiN' + '4xEZP0CEB1Gi' + 'T+k9gCf2J5lg' + 'gd3iWS+gfhqq' + 'yl2OKNaZFRlB' + 'AhpmuBa7R4l4' + 'gUsnqE/YOK7v' + '29+mantpQWhp' + 'hr4ltjvydBa9' + 'UmJwQgrweyHm' + '8Qc5njGFLKOu' + 'lPY37ECoaYy/' + 'JSfH1/q+wDUq' + 'hRq+ygWfobll' + 'gzX2J5r/LN0s' + 'vJBXneN0vDkH' + 'b5UM8Bp0h4hk' + 'q0y9NF2KA/pF' + '1+cP+eAxMA+i' + 'OdKhyYYJ1HAw' + 'fvOTCxH7i6Hp' + 'kZwqB6HppqpJ' + 'FGGqmT/AvS69' + '7lsgOuPQAAAA' + 'BJRU5ErkJggg' + '=='), L = 'achroma-tab-' + 'title', R = 'achroma-tab-' + 'icon', _e = 'Home\x20-\x20Class' + 'room', z = [{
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
function V(_0x424e03) {
  return B + _0x424e03;
}
var ve = V('cfav');
function H(_0x234926) {
  if (!_0x234926?.['startsWith'](B)) return null;
  let _0xcf25b9 = _0x234926['slice'](0x7);
  return z['some'](_0x602ef8 => _0x602ef8['id'] === _0xcf25b9) ? _0xcf25b9: null;
}
function ye(_0x1fc7c1) {
  if (!_0x1fc7c1?.['startsWith'](B)) return _0x1fc7c1;
  let _0x3b7a19 = H(_0x1fc7c1);
  return _0x3b7a19 ? z['find'](_0xd55664 => _0xd55664['id'] === _0x3b7a19)['src']: '';
}
function U(_0x2d309c) {
  try {
    return localStorage['getItem'](_0x2d309c) || '';
  } catch {
    return '';
  }
}
function W(_0x4b3b9f, _0x3c215b) {
  try {
    _0x3c215b ? localStorage['setItem'](_0x4b3b9f, _0x3c215b): localStorage['removeItem'](_0x4b3b9f);
  } catch {}
}
function G() {
  return U(L);
}
function K() {
  return U('achroma-tab-' + 'icon') || ve;
}
function be(_0x676c63) {
  W(L, _0x676c63['trim']());
}
function xe(_0x37a510) {
  W(R, _0x37a510['trim']());
}
function Se(_0x513409 = document) {
  const _0x148843 = {
    'tutSS': function(_0x336596) {
      return _0x336596();
    }
  };
  _0x513409['title'] = _0x148843['tutSS'](G) || 'Home\x20-\x20Class' + 'room';
  let _0x41098e = ye(K());
  if (window['parent'] !== window) try {
    window['parent']['postMessage']({
      'achromaTab': {
        'title': _0x513409['title'], 'icon': _0x41098e || ''
      }
    }, '*');
  } catch {}let _0x20c9b2 = _0x513409['querySelecto' + 'r']('link[rel~="i' + 'con\x22]');
  if (!_0x41098e) {
    _0x20c9b2?.['remove']();
    return;
  }
  _0x20c9b2 || (_0x20c9b2 = _0x513409['createElemen' + 't']('link'), _0x20c9b2['rel'] = 'icon', _0x513409['head']['appendChild'](_0x20c9b2)), _0x20c9b2['href'] = _0x41098e;
}
var Ce = 'achroma-redi' + 'rect-key', we = 'achroma-redi' + 'rect-url', Te = 'docs.google.' + 'com';
function q(_0x4e53a4) {
  try {
    return localStorage['getItem'](_0x4e53a4) || '';
  } catch {
    return '';
  }
}
function J(_0x3244e6, _0x2f4fae) {
  try {
    _0x2f4fae ? localStorage['setItem'](_0x3244e6, _0x2f4fae): localStorage['removeItem'](_0x3244e6);
  } catch {}
}
function Y() {
  return q('achroma-redi' + 'rect-key') || '`';
}
function X() {
  return q('achroma-redi' + 'rect-url') || 'docs.google.' + 'com';
}
function Ee(_0x556283) {
  J(Ce, _0x556283 === '`' ? '': _0x556283);
}
function De(_0x171e73) {
  const _0x159626 = {
    'pYgeC': function(_0x10f12f, _0x253191, _0x24c127) {
      return _0x10f12f(_0x253191, _0x24c127);
    }
  };
  _0x159626['pYgeC'](J, we, _0x171e73['trim']());
}
function Oe(_0x5a8cac) {
  return _0x5a8cac === '\x20' ? 'Space': _0x5a8cac['length'] === 0x1 ? _0x5a8cac['toUpperCase'](): _0x5a8cac;
}
function ke() {
  let _0x21b798 = X();
  return /^[a-z][a-z\d+.-]*:/i['test'](_0x21b798) ? _0x21b798: 'https://' + _0x21b798;
}
function Z(_0xf884f1) {
  const _0x13c4b4 = {
    'EluNM': function(_0x244f6e, _0x2b228a) {
      return _0x244f6e === _0x2b228a;
    }
  };
  return!_0xf884f1 || _0xf884f1['nodeType'] !== 0x1 ? !0x1: _0xf884f1['isContentEdi' + 'table'] || _0x13c4b4['EluNM'](_0xf884f1['tagName'], 'INPUT') || _0xf884f1['tagName'] === 'TEXTAREA' || _0xf884f1['tagName'] === 'SELECT';
}
function Ae() {
  const _0x30fa1b = {
    'GNJRD': function(_0x167646, _0xe8ec0f) {
      return _0x167646 + _0xe8ec0f;
    }
  };
  let _0x427a8b = ke();
  if (window['top'] !== window) try {
    window['top']['location']['replace'](_0x427a8b);
    return;
  } catch {}let _0x177c85 = window['open']('about:blank', '_blank');
  if (_0x177c85) {
    let _0xce7814 = _0x177c85['document'], _0x2d0c94 = G();
    _0x2d0c94 && (_0xce7814['title'] = _0x2d0c94);
    let _0x48fc61 = K();
    if (_0x48fc61) {
      let _0x48a5bf = _0xce7814['createElemen' + 't']('link');
      _0x48a5bf['rel'] = 'icon', _0x48a5bf['href'] = _0x48fc61, _0xce7814['head']['appendChild'](_0x48a5bf);
    }
    _0xce7814['body']['style']['margin'] = '0';
    let _0x238da1 = _0xce7814['createElemen' + 't']('div');
    _0x238da1['style']['cssText'] = 'position:fix' + 'ed;inset:0;w' + 'idth:100%;he' + 'ight:100%;bo' + 'rder:0';
    let _0x323c3e = _0xce7814['createElemen' + 't']('span');
    _0x323c3e['setAttribute']('aria-hidden', 'true'), _0x238da1['appendChild'](_0x323c3e);
    let _0x44e13d = _0x238da1['attachShadow']({
      'mode': 'open'
    }), _0x5f5da8 = _0xce7814['createElemen' + 't']('style');
    _0x5f5da8['textContent'] = 'iframe{posit' + 'ion:fixed;in' + 'set:0;width:' + '100%;height:' + '100%;border:' + '0}', _0x44e13d['appendChild'](_0x5f5da8);
    let _0x168886 = _0xce7814['createElemen' + 't']('iframe');
    _0x168886['src'] = _0x30fa1b['GNJRD'](location['origin'], location['pathname']), _0x168886['allow'] = 'fullscreen; ' + 'display-capt' + 'ure; picture' + '-in-picture;' + ' autoplay; c' + 'lipboard-rea' + 'd;\x20clipboard' + '-write', _0x44e13d['appendChild'](_0x168886), _0xce7814['body']['appendChild'](_0x238da1);
  }
  window['location']['replace'](_0x427a8b);
}
function je(_0x5027f4 = window) {
  const _0x1fab92 = {
    'YcPXU': function(_0x3111b2, _0x2e43c1) {
      return _0x3111b2(_0x2e43c1);
    }
  };
  let _0x4a7693 = new WeakSet(), _0x335e80 = new WeakSet();
  function _0x1b7abb(_0x1a7e70) {
    if ((_0x1a7e70['ctrlKey'] || _0x1a7e70['metaKey']) && !_0x1a7e70['altKey'] && !_0x1a7e70['shiftKey'] && _0x1a7e70['key']['toLowerCase']() === 'k' && !_0x1a7e70['defaultPreve' + 'nted']) {
      _0x1a7e70['preventDefau' + 'lt'](), _0x5027f4['dispatchEven' + 't'](new CustomEvent('achroma-pale' + 'tte'));
      return;
    }
    _0x1a7e70['defaultPreve' + 'nted'] || _0x1a7e70['repeat'] || _0x1a7e70['ctrlKey'] || _0x1a7e70['metaKey'] || _0x1a7e70['altKey'] || _0x1a7e70['key'] !== Y() || Z(_0x1a7e70['target']) || (_0x1a7e70['preventDefau' + 'lt'](), Ae());
  }
  function _0x37ce3d(_0xad7c9f) {
    let _0x40a01d = () => {
      try {
        _0x3910dd(_0xad7c9f['contentDocum' + 'ent']);
      } catch {}
    };
    _0x335e80['has'](_0xad7c9f) || (_0x335e80['add'](_0xad7c9f), _0xad7c9f['addEventList' + 'ener']('load', _0x40a01d)), _0x40a01d();
  }
  function _0x377c0f(_0x580057) {
    if (!_0x580057 || typeof _0x580057['querySelecto' + 'rAll'] != 'function') return;
    _0x580057['querySelecto' + 'rAll']('iframe')['forEach'](_0x37ce3d);
    let _0x3bbf1c = _0x580057['getElementBy' + 'Id'] ? _0x580057['getElementBy' + 'Id']('page-frame-h' + 'ost'): null;
    _0x3bbf1c?.['shadowRoot'] && _0x3bbf1c['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0x37ce3d);
  }
  function _0x41efa9(_0x24e755) {
    if (_0x24e755['nodeType'] === 0x1) {
      if (_0x24e755['tagName'] === 'IFRAME') {
        _0x1fab92['YcPXU'](_0x37ce3d, _0x24e755);
        return;
      }
      _0x24e755['querySelecto' + 'rAll']('iframe')['forEach'](_0x37ce3d), _0x24e755['shadowRoot'] && _0x24e755['shadowRoot']['querySelecto' + 'rAll']('iframe')['forEach'](_0x37ce3d);
    }
  }
  function _0x3910dd(_0x1678d8) {
    _0x1678d8 && _0x1678d8['defaultView'] && _0x1678d8['documentElem' + 'ent'] && !_0x4a7693['has'](_0x1678d8) && (_0x4a7693['add'](_0x1678d8), _0x1678d8['defaultView']['addEventList' + 'ener']('keydown', _0x1b7abb), _0x377c0f(_0x1678d8), new MutationObserver(_0x1f644a => {
      for (let _0x14c9bf of _0x1f644a) for (let _0x3679ab of _0x14c9bf['addedNodes']) _0x41efa9(_0x3679ab);
    })['observe'](_0x1678d8['documentElem' + 'ent'], {
      'childList': !0x0, 'subtree': !0x0
    }));
  }
  _0x5027f4['addEventList' + 'ener']('achroma-page' + '-frame', _0x48486 => {
    _0x48486['detail'] && _0x48486['detail']['tagName'] === 'IFRAME' && _0x37ce3d(_0x48486['detail']);
  }), _0x3910dd(_0x5027f4['document']);
}
var Q = 'achroma-focu' + 's-blank';
function $() {
  try {
    return localStorage['getItem'](Q) !== 'off';
  } catch {
    return!0x0;
  }
}
function Me(_0x5650f6) {
  try {
    _0x5650f6 ? localStorage['removeItem'](Q): localStorage['setItem'](Q, 'off');
  } catch {}
}
function Ne(_0x1188f4 = window) {
  let _0x4ae8dc = _0x1188f4['document'], _0x53abd0 = _0x4ae8dc['createElemen' + 't']('div');
  _0x53abd0['setAttribute']('aria-hidden', 'true'), _0x53abd0['style']['cssText'] = 'position:fix' + 'ed;inset:0;z' + '-index:21474' + '83647;backgr' + 'ound:#fff;di' + 'splay:none';
  let _0xb9986b = _0x4ae8dc['createElemen' + 't']('span');
  _0xb9986b['setAttribute']('aria-hidden', 'true'), _0x53abd0['appendChild'](_0xb9986b);
  let _0x1b9109 = _0x53abd0['attachShadow']({
    'mode': 'open'
  }), _0x2afb37 = _0x4ae8dc['createElemen' + 't']('style');
  _0x2afb37['textContent'] = 'iframe{width' + ':100%;height' + ':100%;border' + ':0;display:b' + 'lock;pointer' + '-events:none' + '}', _0x1b9109['appendChild'](_0x2afb37);
  let _0xdfdf80 = _0x4ae8dc['createElemen' + 't']('iframe');
  _0xdfdf80['src'] = '/k.html', _0xdfdf80['tabIndex'] = -0x1, _0xdfdf80['setAttribute']('aria-hidden', 'true'), _0xdfdf80['style']['cssText'] = 'width:100%;h' + 'eight:100%;b' + 'order:0;disp' + 'lay:block;po' + 'inter-events' + ':none', _0x1b9109['appendChild'](_0xdfdf80), _0x4ae8dc['body']['appendChild'](_0x53abd0), _0x1188f4['navigator']['serviceWorke' + 'r']?.['addEventList' + 'ener']('controllerch' + 'ange', () => {
    _0xdfdf80['src'] = _0xdfdf80['src'];
  });
  let _0x16fd4c = null;
  function _0x3e58c6() {
    _0x53abd0['style']['display'] = 'none', clearInterval(_0x16fd4c), _0x16fd4c = null;
  }
  function _0x52034f() {
    $() && (_0x53abd0['style']['display'] = 'block', _0x16fd4c ||= setInterval(() => {
      _0x4ae8dc['visibilitySt' + 'ate'] === 'visible' && _0x4ae8dc['hasFocus']() && _0x3e58c6();
    }, 0x96));
  }
  _0x1188f4['addEventList' + 'ener']('blur', () => setTimeout(() => {
    _0x4ae8dc['hasFocus']() || _0x52034f();
  }, 0x0)), _0x4ae8dc['addEventList' + 'ener']('visibilitych' + 'ange', () => {
    _0x4ae8dc['visibilitySt' + 'ate'] === 'hidden' && _0x52034f();
  }), _0x1188f4['addEventList' + 'ener']('focus', () => {
    _0x4ae8dc['visibilitySt' + 'ate'] === 'visible' && _0x3e58c6();
  });
}
export {
  oe as A, s as B, N as C, re as D, fe as E, d as F, ee as I, r as L, ne as M, C as N, ie as O, u as P, n as R, P as S, de as T, o as V, G as _, Y as a, xe as b, Oe as c, _e as d, z as f, K as g, Se as h, Te as i, ae as j, se as k, Ee as l, L as m, Ne as n, X as o, R as p, Me as r, je as s, $ as t, De as u, H as v, F as w, be as x, V as y, a as z
};

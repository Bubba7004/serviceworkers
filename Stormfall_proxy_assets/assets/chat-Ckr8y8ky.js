import {
  i as _0x26256b, n as _0x6f6569, t as _0x2925aa
}
from './jsx-runtime-BVee80cW.js';
import {
  n as _0x4848dc, r as _0x5c71ec
}
from './shadowDom-hCbmuUOz.js';
import {
  r as _0xf355a6, t as _0x514270
}
from './domVeil-DfkTcLjJ.js';
import {
  a as _0x1e40df, c, i as _0x1a8dcb, l as _0x286082, n as _0x4ae362, o as _0x5c7148, r as _0x2c349b, s as _0x4c9e61, t as _0x5a3612, u as _0x57813d
}
from './voiceEvents-D1xqNxdf.js';
import {
  a as _0x3f95ed, i as _0x5c6b5b, n as _0x403ce6, o as _0x1c8695
}
from './mobileNav-DfBSlVaV.js';
import {
  i as _0x5ec5a8, o as _0x11fca5
}
from './rewardIcons-CHW4EqUE.js';
import {
  n as _0x81a328
}
from './connectionServices-ZEwWfztv.js';
import {
  o as _0x22141a, r as _0x5c0a36
}
from './cursors-DdW1yf-a.js';
import './veilEntry-C-cCG-qO.js';
import {
  t as _0x2f63b7
}
from './DrawerToggle-BXPODz31.js';
import {
  t as _0x37b093
}
from './refreshIcons-QWYGBS7B.js';
import {
  t as _0x468ec5
}
from './Segmented-BPy9rsP-.js';
import {
  a as _0x55ad5a, c as _0x27cc94, i as _0x589b75, l as _0x4ed0ab, n as _0x33128c, o as _0x233d11, r as _0x2ed83b, s as _0x4dad01, t as _0x4e652a, u as _0x2608b9
}
from './linkPrompt-qDvoknYx.js';
import {
  c as _0x2ae11e, d as _0x278ea9, f as _0x203712, i as _0x5d5a20, l as _0x2f2d6d, n as _0x592ec1, o as _0x4e1966, r as _0x364d9b, s as _0x4b8c86, t as _0x597fa8
}
from './nameStyle-D9eZ7S63.js';
import {
  t as _0x2c4c69
}
from './bgThumbs-Di2FDs4h.js';
import {
  n as _0x351e07, t as _0x4b3b74
}
from './cursorTrails-Bg7ZbSxO.js';
var Pe = _0x26256b(), Fe = _0x6f6569();
function Ie() {
  if (document.hidden) return!1;
  let _0x151c4b = window.frameElement;
  return!_0x151c4b?.['classList'].contains('page-overlay' + '-frame-local') || _0x151c4b.classList.contains('active');
}
function Le(_0x276b0a) {
  let _0x1b2c01 = Ie(), _0x5e992f = () => {
    let _0x247886 = Ie();
    _0x247886 !== _0x1b2c01 && (_0x1b2c01 = _0x247886, _0x276b0a(_0x247886));
  }, _0x16e7d4 = new MutationObserver(_0x5e992f);
  return window.frameElement && _0x16e7d4.observe(window.frameElement, {
    'attributes': !0, 'attributeFilter': ['class']
  }), document['addEventList' + 'ener']('visibilitych' + 'ange', _0x5e992f), () => {
    _0x16e7d4.disconnect(), document['removeEventL' + 'istener']('visibilitych' + 'ange', _0x5e992f);
  };
}
var Re = /https:\/\/papergames\.io\/[a-z]{2}\/r\/[\w-]{4,24}\/\d{1,8}/, ze = [{
  'id': 'skribbl', 'name': 'skribbl.io', 'detail': 'Draw and gue' + 'ss', 'url': 'https://skri' + 'bbl.io/', 'how': 'Press Create' + ' Private Roo' + 'm.', 'link': /https:\/\/skribbl\.io\/\?[A-Za-z0-9]{4,16}/
}, {
  'id': 'karts', 'name': 'Smash Karts', 'detail': 'Kart battles', 'url': 'https://smas' + 'hkarts.io/', 'how': 'Press Create' + ', then Play,' + ' then Copy L' + 'ink.', 'link': /https:\/\/smashkarts\.io\/link\/\?(?:[a-z]+=[\w-]{1,40}&){0,8}room=[a-z]{2,6}\d{3,9}(?:&[a-z]+=[\w-]{1,40}){0,8}/
}, {
  'id': 'gartic', 'name': 'Gartic Phone', 'detail': 'Telephone, b' + 'ut drawn', 'url': 'https://gart' + 'icphone.com/', 'how': 'Press Start,' + ' then Invite' + '.', 'link': /https:\/\/garticphone\.com\/[a-z]{2}(?:-[A-Z]{2})?\/[0-9A-F]{6,12}(?![\w/-])/
}, {
  'id': 'codenames', 'name': 'Codenames', 'detail': 'Two teams, o' + 'ne-word clue' + 's', 'url': 'https://code' + 'names.game/', 'how': 'Enter a nick' + 'name and pre' + 'ss Enter gam' + 'e.', 'link': /https:\/\/codenames\.game\/r\/[a-z0-9-]{3,40}/
}, {
  'id': 'drawbattle', 'name': 'Draw Battle', 'detail': 'Team drawing' + ' race', 'url': 'https://draw' + 'battle.io/', 'how': 'Press New ga' + 'me.', 'link': /https:\/\/drawbattle\.io\/[A-Z]{4}(?![A-Za-z])/
}, {
  'id': 'connect4', 'name': 'Connect 4', 'detail': 'Two players', 'url': 'https://pape' + 'rgames.io/en' + '/connect4', 'how': 'Press Play w' + 'ith a friend' + ', then press' + ' the link to' + ' copy it.', 'link': Re
}, {
  'id': 'chess', 'name': 'Chess', 'detail': 'Two players', 'url': 'https://pape' + 'rgames.io/en' + '/chess', 'how': 'Press Play w' + 'ith a friend' + ', then press' + ' the link to' + ' copy it.', 'link': Re
}], Be = [{
  'id': 'word', 'name': 'Daily word', 'detail': 'Guess today’' + 's five-lette' + 'r word in si' + 'x tries', 'icon': 'whole-word', 'go': 'Play'
}, {
  'id': 'trivia', 'name': 'Trivia', 'detail': 'Five quick q' + 'uestions, an' + 'yone can joi' + 'n', 'icon': 'lightbulb', 'go': 'Start'
}], Ve = [{
  'btn': 'poll-btn', 'name': 'Poll', 'detail': 'Ask the chan' + 'nel a questi' + 'on', 'icon': 'bar-chart-2'
}, {
  'btn': 'giveaway-btn', 'name': 'Giveaway', 'detail': 'Give away co' + 'ins or a Sho' + 'p item', 'icon': 'gift'
}], He = ['qwertyuiop', 'asdfghjkl', '⏎zxcvbnm⌫'], v = {
  'x': 'right', 'o': 'near', '-': 'miss'
};
function y(_0x243b6c, _0x541b17, _0x4f8505) {
  let _0x4d7f5c = document['createElemen' + 't'](_0x243b6c);
  return _0x541b17 && (_0x4d7f5c.className = _0x541b17), _0x4f8505 != null && (_0x4d7f5c.textContent = _0x4f8505), _0x243b6c === 'button' && (_0x4d7f5c.type = 'button'), _0x4d7f5c;
}
function b(_0x172c34) {
  let _0x40a0de = document['createElemen' + 't']('i');
  return _0x40a0de.setAttribute('data-lucide', _0x172c34), _0x40a0de;
}
function Ue({
  $: _0x492714, modal: _0x2e54ea, showError: _0x15bfe8, meId: _0x30b569, channel: _0x1eea5e, sent: _0x597caf, pageVisible: _0x380f7d
}) {
  const _0x3895cc = {
    'bSJGM': function(_0x45e49d, _0x1039a1) {
      return _0x45e49d(_0x1039a1);
    }, 'nWPpo': function(_0x181b73, _0x17c6d6) {
      return _0x181b73 === _0x17c6d6;
    }, 'alXQU': function(_0x36a0b0, _0x520522) {
      return _0x36a0b0 * _0x520522;
    }, 'DBLeZ': function(_0x49dc13) {
      return _0x49dc13();
    }, 'KdGVG': function(_0x4109a, _0x85e8e5) {
      return _0x4109a / _0x85e8e5;
    }, 'KXxND': function(_0x43aec5, _0x5e2cb7) {
      return _0x43aec5 < _0x5e2cb7;
    }, 'dhlVe': function(_0x250cec, _0x14cfde) {
      return _0x250cec(_0x14cfde);
    }, 'inJKl': function(_0x1796c6, _0x2f624b) {
      return _0x1796c6 > _0x2f624b;
    }, 'oarJf': function(_0x3a3b1e, _0x222f63) {
      return _0x3a3b1e || _0x222f63;
    }, 'fZdao': function(_0x25978f) {
      return _0x25978f();
    }, 'yrQLm': function(_0x51c6d6, _0x79c206) {
      return _0x51c6d6(_0x79c206);
    }, 'jspav': function(_0x369b47, _0x68f399) {
      return _0x369b47 !== _0x68f399;
    }, 'wdBeN': function(_0xd87e8f) {
      return _0xd87e8f();
    }, 'GbnAK': function(_0x3d09ea, _0x30183f) {
      return _0x3d09ea === _0x30183f;
    }, 'RTibQ': function(_0x17d543, _0x34e598, _0x3e1712, _0x48610b) {
      return _0x17d543(_0x34e598, _0x3e1712, _0x48610b);
    }, 'iNRme': function(_0x165598) {
      return _0x165598();
    }, 'atGcR': function(_0x156297) {
      return _0x156297();
    }, 'oYyZN': function(_0x349813, _0x51d1f9) {
      return _0x349813 === _0x51d1f9;
    }, 'KjRYb': function(_0x4fce33, _0x2f9b40) {
      return _0x4fce33 + _0x2f9b40;
    }, 'nVEkz': function(_0x10df18, _0x64685d) {
      return _0x10df18(_0x64685d);
    }, 'onUqn': function(_0x147397, _0x11d682, _0x56fe91) {
      return _0x147397(_0x11d682, _0x56fe91);
    }, 'lnHSi': function(_0x4d919b, _0x1ebb9f, _0xb5d237) {
      return _0x4d919b(_0x1ebb9f, _0xb5d237);
    }, 'qMzWu': function(_0x1b5b16, _0xc52ca7) {
      return _0x1b5b16(_0xc52ca7);
    }, 'sVfUR': function(_0xfffecc, _0x2887d9) {
      return _0xfffecc(_0x2887d9);
    }, 'tiIeC': function(_0x536f32, _0x3bd616, _0x346144, _0x24f523) {
      return _0x536f32(_0x3bd616, _0x346144, _0x24f523);
    }, 'Qrzbm': function(_0x20431a, _0x1cf831) {
      return _0x20431a(_0x1cf831);
    }, 'dnMmD': function(_0x51d22d, _0x594f1f, _0x5e457a) {
      return _0x51d22d(_0x594f1f, _0x5e457a);
    }, 'MwiAf': function(_0x2cd0e0) {
      return _0x2cd0e0();
    }, 'JbTEo': function(_0x31477b, _0x3ccc97) {
      return _0x31477b(_0x3ccc97);
    }, 'exECz': function(_0x309a21, _0x28e59b) {
      return _0x309a21 < _0x28e59b;
    }, 'vdYlG': function(_0x249067, _0x2980c0, _0x4e5cbe, _0x5d2f97) {
      return _0x249067(_0x2980c0, _0x4e5cbe, _0x5d2f97);
    }, 'FkWur': function(_0x1d6959) {
      return _0x1d6959();
    }
  };
  async function _0x3b6745(_0x1859f4, _0xb6b92a) {
    let _0x4ee8b0 = await fetch('/api/chat/ac' + 'tivities' + _0x1859f4, _0xb6b92a === void 0 ? {}: {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON.stringify(_0xb6b92a)
    })['catch'](() => null), _0x1c6ddb = _0x4ee8b0 ? await _0x4ee8b0.json()['catch'](() => ({})): {};
    return {
      'ok': !!_0x4ee8b0?.['ok'], 'data': _0x1c6ddb, 'error': _0x1c6ddb.error || 'That didn’t ' + 'work. Check ' + 'your connect' + 'ion and try ' + 'again.'
    };
  }
  let _0x26e4df = new Map();
  function _0x159dfe(_0x54c0f3) {
    let _0x4ec51f = y('div', 'poll-card ac' + 't-card');
    _0x4ec51f.textContent = 'Loading…';
    let _0x58119f = {
      'card': _0x4ec51f, 'a': null, 'skew': 0, 'timer': null
    };
    return _0x26e4df.set(_0x54c0f3.activity_id, _0x58119f), _0x3895cc.bSJGM(_0x4a1e2f, _0x54c0f3.activity_id), _0x4ec51f;
  }
  async function _0x4a1e2f(_0x3ac0b5) {
    let _0x54a54e = _0x26e4df.get(_0x3ac0b5);
    if (!_0x54a54e) return;
    let _0x5c078c = await _0x3b6745('/' + _0x3ac0b5);
    if (_0x26e4df.get(_0x3ac0b5) === _0x54a54e) {
      if (!_0x5c078c.ok) {
        _0x54a54e.a || (_0x54a54e.card.textContent = _0x5c078c.data.error || 'Couldn’t loa' + 'd this activ' + 'ity.');
        return;
      }
      _0xb93f7c(_0x3ac0b5, _0x5c078c.data.activity);
    }
  }
  function _0xb93f7c(_0x36e496, _0x29c955) {
    let _0x50d5a0 = _0x26e4df.get(_0x36e496);
    if (!_0x50d5a0) return;
    _0x29c955.kind === 'room' && _0x50d5a0.a?.['joined'] && !_0x29c955.joined && (_0x29c955 = {
      ..._0x29c955, 'joined': !0, 'link': _0x50d5a0.a.link
    }), _0x50d5a0.a = _0x29c955, _0x50d5a0.skew = _0x29c955.now - Date.now(), _0x9ce79a(_0x50d5a0), clearTimeout(_0x50d5a0.timer);
    let _0x3a525c = _0x29c955.kind === 'trivia' ? _0x29c955.next_at: _0x3895cc.nWPpo(_0x29c955.status, 'active') ? _0x29c955.ends_at: 0;
    _0x3a525c && (_0x50d5a0.timer = setTimeout(() => {
      _0x50d5a0.card.isConnected ? _0x4a1e2f(_0x36e496): _0x26e4df['delete'](_0x36e496);
    }, Math.max(0, _0x3a525c - _0x29c955.now) + 60 + _0x3895cc.alXQU(Math.random(), _0x80979f(_0x29c955) ? 200: 2500)));
  }
  function _0x80979f(_0x5b7cf7) {
    return _0x5b7cf7.players.some(_0xa4ee78 => _0xa4ee78.id === _0x30b569());
  }
  async function _0x393ef1(_0x1732c0, _0x2e89bc, _0x5da40e) {
    _0x1732c0.card['querySelecto' + 'rAll']('button').forEach(_0x14c87e => {
      _0x14c87e.disabled = !0;
    });
    let _0x2bbf42 = await _0x3b6745('/' + _0x1732c0.a.id + '/' + _0x2e89bc, _0x5da40e || {});
    if (!_0x2bbf42.ok) {
      _0x3895cc.bSJGM(_0x15bfe8, _0x2bbf42.error), _0x4a1e2f(_0x1732c0.a.id);
      return;
    }
    _0xb93f7c(_0x1732c0.a.id, _0x2bbf42.data.activity);
  }
  function _0x30e306(_0x48094d) {
    _0x3db008?.['a'] && _0x3db008.a.id === _0x48094d.activity?.['id'] && (_0x3db008.a = {
      ..._0x3db008.a, ..._0x48094d.activity, 'joined': !0
    }, _0x3895cc.DBLeZ(_0x47d8af));
    let _0x594014 = _0x26e4df.get(_0x48094d.activity?.['id']);
    if (_0x594014) {
      if (!_0x594014.card.isConnected) {
        clearTimeout(_0x594014.timer), _0x26e4df['delete'](_0x48094d.activity.id);
        return;
      }
      if (_0x48094d.activity.kind === 'trivia' && _0x594014.a) {
        _0x594014.a = {
          ..._0x594014.a, 'players': _0x48094d.activity.players
        }, _0x9ce79a(_0x594014);
        return;
      }
      _0xb93f7c(_0x48094d.activity.id, _0x48094d.activity);
    }
  }
  function _0x1e74de(_0x233104, _0x3a122c) {
    let _0x4d3a74 = y('div', 'giveaway-hea' + 'd');
    return _0x4d3a74.append(y('strong', '', _0x3a122c), y('span', 'giveaway-whe' + 'n')), _0x4d3a74;
  }
  function _0x36f53c(_0x39342a) {
    let {
      a: _0x475373
    }
    = _0x39342a, _0xe5d753 = _0x475373.kind === 'trivia' ? _0x475373.next_at: _0x475373.ends_at;
    return Math.max(0, Math.ceil(_0x3895cc.KdGVG(_0xe5d753 - (Date.now() + _0x39342a.skew), 1000)));
  }
  function _0x138eb1(_0xf0acc4) {
    let _0x20dd08 = _0xf0acc4.card['querySelecto' + 'r']('.giveaway-wh' + 'en');
    if (!_0x20dd08 || !_0xf0acc4.a) return;
    let {
      a: _0x4f0b9b
    }
    = _0xf0acc4, _0x3fdbbb = '';
    _0x4f0b9b.status === 'done' ? _0x3fdbbb = 'Ended': _0x4f0b9b.kind === 'trivia' && (_0x3fdbbb = _0x3895cc.nWPpo(_0x4f0b9b.phase, 'lobby') ? 'Starts in ' + _0x36f53c(_0xf0acc4) + 's': _0x4f0b9b.phase === 'question' ? _0x36f53c(_0xf0acc4) + 's': 'Question ' + _0x4f0b9b.round + ' of ' + _0x4f0b9b.rounds), _0x20dd08.dataset.t !== _0x3fdbbb && (_0x20dd08.dataset.t = _0x3fdbbb, _0x20dd08.textContent = _0x3fdbbb);
  }
  setInterval(() => {
    if (_0x380f7d()) {
      for (let[_0x2d3093, _0x2d5ae7]of _0x26e4df) _0x2d5ae7.card.isConnected ? _0x138eb1(_0x2d5ae7): _0x2d5ae7.a && (clearTimeout(_0x2d5ae7.timer), _0x26e4df['delete'](_0x2d3093));
    }
  }, 500);
  function _0x9ce79a(_0x2dbfae) {
    let _0x4d73c0 = _0x492714('room-message' + 's'), _0x3fb958 = _0x3895cc.KXxND(_0x4d73c0.scrollHeight - _0x4d73c0.scrollTop - _0x4d73c0.clientHeight, 80);
    _0x2dbfae.a.kind === 'trivia' ? _0x3895cc.bSJGM(_0x1244c4, _0x2dbfae): _0x3895cc.dhlVe(_0x2803c8, _0x2dbfae), _0x138eb1(_0x2dbfae), _0x37b093(), _0x3fb958 && (_0x4d73c0.scrollTop = _0x4d73c0.scrollHeight);
  }
  function _0x2ec27e(_0x576773, _0x1f4fa4, _0x4ed75c) {
    let _0x158996 = y('button', _0x1f4fa4 ? 'trade-btn pr' + 'imary': 'trade-btn', _0x576773);
    return _0x158996['addEventList' + 'ener']('click', _0x4ed75c), _0x158996;
  }
  function _0x2803c8(_0x869c0d) {
    const _0x380094 = {
      'DvyKF': function(_0x2718bb, _0x25ab4a, _0x437775) {
        return _0x2718bb(_0x25ab4a, _0x437775);
      }
    };
    let {
      a: _0xd2cee4, card: _0x59dcad
    }
    = _0x869c0d, _0x420430 = ze.find(_0x5bd186 => _0x5bd186.id === _0xd2cee4.game), _0xffa42c = _0xd2cee4.status === 'active';
    _0x59dcad['replaceChild' + 'ren'](), _0x420430 && _0x59dcad.appendChild(_0x3895cc.bSJGM(_0x3abe7d, _0x420430)), _0x59dcad.appendChild(_0x1e74de(_0x869c0d, _0xd2cee4.name));
    let _0x3051e4 = y('div', 'giveaway-foo' + 't poll-foot'), _0x125b49 = _0xd2cee4.players.slice(0, 2).map(_0x44a437 => _0x44a437.name), _0x2311f6 = _0xd2cee4.count - _0x125b49.length;
    _0x3051e4.appendChild(y('span', '', '' + _0x125b49.join(', ') + (_0x3895cc.inJKl(_0x2311f6, 0) ? ' and ' + _0x2311f6 + ' more': '') + (_0xffa42c ? _0xd2cee4.count === 1 ? ' is playing': ' are playing': ' played'))), _0xffa42c && _0x420430 && _0x3051e4.appendChild(_0x2ec27e(_0xd2cee4.joined ? 'Open': 'Join', !_0xd2cee4.joined, async() => {
      _0x869c0d.a.joined || await _0x380094.DvyKF(_0x393ef1, _0x869c0d, 'join'), _0x869c0d.a.link && _0x4489d7(_0x420430, _0x869c0d.a);
    })), _0x59dcad.appendChild(_0x3051e4);
  }
  function _0x3abe7d(_0x2956d4) {
    let _0x16f0b5 = y('img', 'act-cover');
    return _0x16f0b5.src = '/play/' + _0x2956d4.id + '.webp', _0x16f0b5.alt = '', _0x16f0b5.loading = 'lazy', _0x16f0b5['addEventList' + 'ener']('error', () => _0x16f0b5.replaceWith(y('span', 'act-cover no' + 'ne', _0x2956d4.name)), {
      'once': !0
    }), _0x16f0b5;
  }
  let _0x3db008 = null;
  function _0x33c8e8() {
    try {
      return window.top['achromaBindP' + 'roxyFrame'] || null;
    } catch {
      return null;
    }
  }
  async function _0x4489d7(_0x17f0b8, _0x219e7d) {
    _0x298d1c(), _0x4878f7 = null;
    let _0x177e65 = _0x3895cc.DBLeZ(_0x33c8e8);
    if (!_0x177e65) {
      _0x3e3079('Open Chat in' + 'side Achroma' + ' to play thi' + 's.'), _0x2e54ea.open();
      return;
    }
    _0x51861b.textContent = _0x17f0b8.name, _0x3895cc.dhlVe(_0x3e3079, '');
    let _0x580de7 = y('iframe', 'game-frame');
    _0x580de7.title = _0x17f0b8.name, _0x580de7.allow = 'autoplay; fu' + 'llscreen; ga' + 'mepad; keybo' + 'ard-map; poi' + 'nter-lock; c' + 'lipboard-wri' + 'te', _0x580de7['allowFullscr' + 'een'] = !0;
    let _0x235b1f = y('div', 'game-box'), _0x5401d5 = y('p', 'game-wait', 'Opening ' + _0x17f0b8.name + '…');
    _0x235b1f.append(_0x580de7, _0x5401d5);
    let _0x204230 = {
      'g': _0x17f0b8, 'a': _0x3895cc.oarJf(_0x219e7d, null), 'frame': _0x580de7, 'foot': y('div', 'giveaway-foo' + 't poll-foot'), 'link': _0x219e7d?.['link'] || '', 'timer': null, 'copied': '', 'to': _0x3895cc.DBLeZ(_0x1eea5e)
    };
    _0x3db008 = _0x204230, _0x2e57b4['replaceChild' + 'ren'](_0x235b1f, _0x204230.foot), _0x2e54ea.card.classList.add('game-open'), _0x2e54ea.open(), _0x3895cc.fZdao(_0x47d8af), _0x580de7['addEventList' + 'ener']('load', () => setTimeout(() => _0x5401d5.remove(), 1500)), setTimeout(() => _0x5401d5.remove(), 20000);
    try {
      let _0x4a4bac = await _0x177e65(_0x580de7);
      if (_0x3db008 !== _0x204230) return;
      await _0x4a4bac.go(_0x219e7d?.['link'] || _0x17f0b8.url), _0x219e7d || (_0x204230.timer = setInterval(() => _0xa8aa7b(_0x204230), 700));
    } catch {
      _0x3db008 === _0x204230 && _0x3895cc.yrQLm(_0x3e3079, 'The game did' + 'n’t open. Cl' + 'ose it and t' + 'ry again.');
    }
  }
  function _0xa8aa7b(_0x1c7df4) {
    if (_0x3db008 !== _0x1c7df4 || _0x1c7df4.a) {
      _0x3895cc.bSJGM(clearInterval, _0x1c7df4.timer);
      return;
    }
    let _0x32236d = [_0x1c7df4.copied];
    try {
      let _0x35c25a = _0x1c7df4.frame['contentWindo' + 'w'], _0x4d6390 = _0x35c25a.navigator.clipboard;
      if (_0x4d6390 && !_0x4d6390.achromaSeen) {
        let _0x24f440 = _0x4d6390.writeText.bind(_0x4d6390);
        _0x4d6390.achromaSeen = !0, _0x4d6390.writeText = _0x1c3502 => (_0x1c7df4.copied = String(_0x1c3502), _0x24f440(_0x1c3502));
      }
      let _0x596e0d = _0x35c25a.document;
      if (!_0x596e0d.achromaSeen) {
        let _0x2585df = _0x596e0d.execCommand.bind(_0x596e0d);
        _0x596e0d.achromaSeen = !0, _0x596e0d.execCommand = (_0x4a0f3a, ..._0x35f3a0) => (_0x4a0f3a === 'copy' && (_0x1c7df4.copied = String(_0x596e0d['activeElemen' + 't']?.['value'] || _0x596e0d.getSelection())), _0x2585df(_0x4a0f3a, ..._0x35f3a0));
      }
      _0x32236d.push(decodeURIComponent(_0x35c25a.location.href));
      for (let _0x1f8d6a of _0x35c25a.document['querySelecto' + 'rAll']('input')) _0x32236d.push(_0x1f8d6a.value);
      for (let _0x3f6b3a of _0x35c25a.document['querySelecto' + 'rAll']('a[href]')) _0x32236d.push(_0x3f6b3a.href);
    } catch {}for (let _0x884230 of _0x32236d) {
      let _0x58ae73 = _0x1c7df4.g.link.exec(_0x884230 || '');
      if (_0x58ae73 && _0x3895cc.jspav(_0x58ae73[0], _0x1c7df4.link)) {
        _0x1c7df4.link = _0x58ae73[0], _0x3895cc.wdBeN(_0x47d8af);
        return;
      }
      if (_0x58ae73) return;
    }
  }
  function _0x47d8af() {
    let {
      g: _0x1656fc, a: _0x23558a, foot: _0x2d7dfb, link: _0x296446
    }
    = _0x3db008, _0x5e7608 = _0x23558a ? _0x23558a.count - 1: 0, _0x2d93f0 = _0x23558a?.['host_id'] === _0x30b569(), _0x15e37e = _0x23558a ? _0x2d93f0 ? _0x5e7608 ? _0x5e7608 + (' joined from' + ' chat'): 'Invite sent': _0x23558a.players[0].name + '’s room': _0x296446 ? 'Your room is' + ' ready': _0x1656fc.how;
    if (_0x2d7dfb['replaceChild' + 'ren'](y('span', '', _0x15e37e)), _0x23558a) _0x2d93f0 && _0x3895cc.GbnAK(_0x23558a.status, 'active') && _0x2d7dfb.appendChild(_0x3895cc.RTibQ(_0x2ec27e, 'Stop invitin' + 'g', !1, async() => {
      let _0x51a004 = await _0x3b6745('/' + _0x23558a.id + '/leave', {});
      if (!_0x51a004.ok) {
        _0x3e3079(_0x51a004.error);
        return;
      }
      _0x3db008 && (_0x3db008.a = _0x51a004.data.activity, _0x47d8af());
    }));
    else {
      let _0x28a6aa = _0x2ec27e('Invite chat', !0, _0x19cfbb);
      _0x28a6aa.disabled = !_0x296446, _0x2d7dfb.appendChild(_0x28a6aa);
    }
  }
  async function _0x19cfbb() {
    let _0x5ac109 = _0x3db008;
    _0x5ac109.foot['querySelecto' + 'r']('button').disabled = !0;
    let _0x55c9e2 = await _0x3b6745('', {
      'kind': 'room', 'game': _0x5ac109.g.id, 'link': _0x5ac109.link, 'channel': _0x5ac109.to
    });
    if (_0x3895cc.GbnAK(_0x3db008, _0x5ac109)) {
      if (!_0x55c9e2.ok) {
        _0x3e3079(_0x55c9e2.error), _0x3895cc.iNRme(_0x47d8af);
        return;
      }
      _0x3e3079(''), _0x5ac109.a = _0x55c9e2.data.activity, _0x47d8af(), _0x597caf();
    }
  }
  function _0x298d1c() {
    _0x3db008 && (clearInterval(_0x3db008.timer), _0x3db008.frame.remove(), _0x3db008 = null, _0x2e54ea.card.classList.remove('game-open'));
  }
  new MutationObserver(() => {
    _0x2e54ea.overlay.hidden && _0x3895cc.atGcR(_0x298d1c);
  }).observe(_0x2e54ea.overlay, {
    'attributes': !0, 'attributeFilter': ['hidden']
  });
  function _0x1244c4(_0x30b8a5) {
    let {
      a: _0x31e218, card: _0x20f515
    }
    = _0x30b8a5, _0x405892 = _0x80979f(_0x31e218);
    if (_0x20f515['replaceChild' + 'ren'](_0x1e74de(_0x30b8a5, 'Trivia')), _0x405892 && _0x31e218.question && _0x31e218.status !== 'done') {
      _0x20f515.appendChild(y('p', 'poll-questio' + 'n', _0x31e218.question));
      let _0xfbef8f = y('div', 'poll-options');
      _0x31e218.options.forEach((_0x158035, _0x3afecd) => {
        let _0x3f26d4 = y('button', 'poll-option'), _0x2df39e = _0x31e218.right != null;
        _0x3f26d4.disabled = _0x2df39e || _0x31e218.pick != null, _0x3f26d4.setAttribute('aria-pressed', _0x3895cc.dhlVe(String, _0x3895cc.nWPpo(_0x31e218.pick, _0x3afecd))), _0x2df39e && _0x31e218.right === _0x3afecd && _0x3f26d4.classList.add('act-right'), _0x2df39e && _0x3895cc.oYyZN(_0x31e218.right, _0x3afecd) ? _0x3f26d4.append(b('check')): _0x2df39e && _0x31e218.pick === _0x3afecd && _0x3f26d4.append(b('x')), _0x3f26d4.append(y('span', 'poll-option-' + 'text', _0x158035)), _0x3f26d4['addEventList' + 'ener']('click', () => _0x393ef1(_0x30b8a5, 'move', {
          'pick': _0x3afecd
        })), _0xfbef8f.appendChild(_0x3f26d4);
      }), _0x20f515.appendChild(_0xfbef8f);
    } else {
      if (_0x3895cc.oYyZN(_0x31e218.status, 'done')) {
        let _0x3c6754 = _0x3895cc.onUqn(y, 'ol', 'act-scores');
        _0x31e218.players.slice(0, 5).forEach((_0x4c79c9, _0x2851f0) => {
          let _0x2e1492 = y('li');
          _0x2e1492.append(y('span', 'act-place', String(_0x3895cc.KjRYb(_0x2851f0, 1))), y('span', 'act-name', _0x4c79c9.name), _0x3895cc.RTibQ(y, 'span', 'act-score', _0x3895cc.nVEkz(String, _0x4c79c9.score))), _0x3c6754.appendChild(_0x2e1492);
        }), _0x20f515.appendChild(_0x3c6754);
      }
    }
    let _0x3a75a6 = _0x3895cc.onUqn(y, 'div', 'giveaway-foo' + 't poll-foot'), _0x16b957 = _0x31e218.players.length;
    _0x3a75a6.appendChild(y('span', '', _0x31e218.status !== 'done' && _0x405892 && _0x31e218.phase === 'question' && _0x31e218.pick != null ? 'Answer locke' + 'd in': _0x16b957 + ' ' + (_0x3895cc.oYyZN(_0x16b957, 1) ? 'player': 'players'))), _0x31e218.status !== 'done' && !_0x405892 && _0x3a75a6.appendChild(_0x2ec27e('Join', !0, () => _0x393ef1(_0x30b8a5, 'join'))), _0x20f515.appendChild(_0x3a75a6);
  }
  function _0x3180c0(_0x37b338) {
    let _0x4b687f = y('div', 'poll-card ac' + 't-card'), _0x71b67d = y('div', 'giveaway-hea' + 'd');
    _0x71b67d.append(y('strong', '', 'Daily word ' + _0x37b338.number), y('span', 'giveaway-whe' + 'n', _0x37b338.won ? 'Solved in ' + _0x37b338.rows.length: 'Not solved'));
    let _0x3f0186 = _0x3895cc.lnHSi(y, 'div', 'word-grid sm' + 'all');
    _0x3f0186.setAttribute('role', 'img'), _0x3f0186.setAttribute('aria-label', _0x37b338.won ? 'Solved in ' + _0x37b338.rows.length + ' of 6 tries': 'Not solved i' + 'n 6 tries');
    for (let _0x18aae4 of _0x37b338.rows) for (let _0x55c6dc of _0x18aae4) _0x3f0186.appendChild(y('span', 'word-tile ' + (v[_0x55c6dc] || 'miss')));
    return _0x4b687f.append(_0x71b67d, _0x3f0186), _0x4b687f;
  }
  let _0x2e57b4 = _0x492714('activity-bod' + 'y'), _0x51861b = _0x492714('activity-tit' + 'le'), _0x4878f7 = null, _0x3b8265 = '', _0x5e99fb = !1, _0x59eaf3 = 'White: right' + ' spot. Grey:' + ' in the word' + ', wrong spot' + '.';
  function _0x3e3079(_0x1b511f) {
    let _0x6c1d71 = _0x3895cc.qMzWu(_0x492714, 'activity-err' + 'or'), _0x2317f7 = _0x2e57b4['querySelecto' + 'r']('.word-hint');
    _0x2317f7 && (_0x2317f7.textContent = _0x1b511f || _0x59eaf3, _0x2317f7.classList.toggle('bad', !!_0x1b511f)), _0x6c1d71.textContent = _0x2317f7 ? '': _0x1b511f || '', _0x6c1d71.hidden = !!_0x2317f7 || !_0x1b511f;
  }
  function _0x4b491f() {
    _0x4878f7 = null, _0x3895cc.iNRme(_0x298d1c), _0x51861b.textContent = 'Activities', _0x3e3079('');
    let _0x169b34 = y('div', 'act-games');
    for (let _0x126599 of ze) {
      let _0x4cde70 = _0x3895cc.lnHSi(y, 'button', 'act-game'), _0x4a5c33 = y('span', 'act-row-text');
      _0x4a5c33.append(_0x3895cc.tiIeC(y, 'strong', '', _0x126599.name), y('span', '', _0x126599.detail)), _0x4cde70.append(_0x3abe7d(_0x126599), _0x4a5c33), _0x4cde70['addEventList' + 'ener']('click', () => _0x4489d7(_0x126599)), _0x169b34.appendChild(_0x4cde70);
    }
    if (_0x2e57b4['replaceChild' + 'ren'](_0x169b34, ...Be.map(_0x12645c => {
      const _0x248c8a = {
        'XEdcU': function(_0x552844) {
          return _0x552844();
        }
      };
      let _0x246757 = _0x3895cc.onUqn(y, 'div', 'act-row'), _0x2dd8f6 = y('div', 'act-row-text');
      _0x2dd8f6.append(y('strong', '', _0x12645c.name), y('span', '', _0x12645c.detail));
      let _0x21536e = _0x2ec27e(_0x12645c.go, !0, async() => {
        if (_0x12645c.id === 'word') {
          _0x31d285();
          return;
        }
        _0x21536e.disabled = !0;
        let _0x25c731 = await _0x3b6745('', {
          'kind': _0x12645c.id, 'channel': _0x1eea5e()
        });
        if (_0x21536e.disabled = !1, !_0x25c731.ok) {
          _0x3e3079(_0x25c731.error);
          return;
        }
        _0x2e54ea.close(), _0x248c8a.XEdcU(_0x597caf);
      });
      return _0x21536e.setAttribute('aria-label', _0x12645c.go + ' ' + _0x12645c.name), _0x246757.append(_0x3895cc.sVfUR(b, _0x12645c.icon), _0x2dd8f6, _0x21536e), _0x246757;
    })), matchMedia('(max-width: ' + '760px)').matches) for (let _0x448406 of Ve) {
      if (_0x3895cc.Qrzbm(_0x492714, _0x448406.btn).hidden) continue;
      let _0x3adbe3 = _0x3895cc.dnMmD(y, 'div', 'act-row'), _0x8190e7 = y('div', 'act-row-text');
      _0x8190e7.append(y('strong', '', _0x448406.name), y('span', '', _0x448406.detail));
      let _0x5445df = _0x3895cc.tiIeC(_0x2ec27e, 'Start', !0, () => {
        _0x2e54ea.close(), _0x492714(_0x448406.btn).click();
      });
      _0x5445df.setAttribute('aria-label', 'Start ' + _0x448406.name), _0x3adbe3.append(b(_0x448406.icon), _0x8190e7, _0x5445df), _0x2e57b4.appendChild(_0x3adbe3);
    }
    _0x3895cc.MwiAf(_0x37b093);
  }
  async function _0x31d285() {
    let _0x1245d1 = await _0x3895cc.nVEkz(_0x3b6745, '/word');
    if (!_0x1245d1.ok) {
      _0x3e3079(_0x1245d1.error);
      return;
    }
    _0x4878f7 = _0x1245d1.data, _0x3b8265 = '', _0x3895cc.JbTEo(_0x3e3079, ''), _0xea6588();
  }
  function _0xea6588(_0x25b0fa) {
    _0x51861b.textContent = 'Daily word ' + _0x4878f7.number;
    let _0x406b53 = y('div', 'word-grid'), _0x165278 = {};
    for (let _0x212f33 = 0; _0x3895cc.exECz(_0x212f33, _0x4878f7.tries); _0x212f33++) {
      let _0x44e61f = _0x4878f7.guesses[_0x212f33], _0x50d749 = _0x44e61f ? _0x44e61f.word: _0x212f33 === _0x4878f7.guesses.length && !_0x4878f7.done ? _0x3b8265: '';
      for (let _0xe67a55 = 0; _0xe67a55 < 5; _0xe67a55++) {
        let _0x37078e = y('span', 'word-tile' + (_0x44e61f ? ' ' + v[_0x44e61f.marks[_0xe67a55]]: _0x50d749[_0xe67a55] ? ' typed': ''), _0x50d749[_0xe67a55] || '');
        if (_0x44e61f) {
          _0x37078e.setAttribute('aria-label', _0x50d749[_0xe67a55] + ', ' + {
            'x': 'right spot', 'o': 'in the word,' + ' wrong spot', '-': 'not in the w' + 'ord'
          }
          [_0x44e61f.marks[_0xe67a55]]);
          let _0x5e97aa = {
            'x': 3, 'o': 2, '-': 1
          }
          [_0x44e61f.marks[_0xe67a55]];
          _0x5e97aa > (_0x165278[_0x50d749[_0xe67a55]] || 0) && (_0x165278[_0x50d749[_0xe67a55]] = _0x5e97aa), _0x25b0fa === _0x212f33 && (_0x37078e.classList.add('flip'), _0x37078e.style['animationDel' + 'ay'] = _0xe67a55 * 60 + 'ms');
        }
        _0x406b53.appendChild(_0x37078e);
      }
    }
    let _0x48a78c = [_0x406b53];
    if (_0x4878f7.done) {
      let _0x3a42f5 = y('div', 'word-end');
      _0x3a42f5.append(y('strong', '', _0x4878f7.won ? 'Solved in ' + _0x4878f7.guesses.length: 'The word was' + ' ' + _0x4878f7.answer), y('span', '', _0x4878f7.wins + ' of ' + _0x4878f7.played + ' solved' + (_0x4878f7.streak > 1 ? ', ' + _0x4878f7.streak + (' days in a r' + 'ow'): '') + ('. A new word' + ' comes out a' + 't midnight U' + 'TC.')));
      let _0x458782 = _0x3895cc.dnMmD(y, 'div', 'poll-actions' + ' word-action' + 's');
      if (_0x458782.appendChild(_0x2ec27e('Back', !1, _0x4b491f)), !_0x4878f7.shared) {
        let _0x35f56e = _0x2ec27e('Share in cha' + 't', !0, async() => {
          _0x35f56e.disabled = !0;
          let _0x399956 = await _0x3b6745('/word/share', {
            'channel': _0x1eea5e()
          });
          if (!_0x399956.ok) {
            _0x3e3079(_0x399956.error), _0x35f56e.disabled = !1;
            return;
          }
          _0x2e54ea.close(), _0x597caf();
        });
        _0x458782.appendChild(_0x35f56e);
      }
      _0x48a78c.push(_0x3a42f5, _0x458782);
    } else {
      let _0x26ca2a = y('p', 'word-hint', _0x59eaf3);
      _0x26ca2a.setAttribute('role', 'status');
      let _0x5c7c75 = y('div', 'word-keys');
      for (let _0x1ba130 of He) {
        let _0x4898d9 = y('div', 'word-key-row');
        for (let _0x330399 of _0x1ba130) {
          let _0x356bc2 = _0x3895cc.vdYlG(y, 'button', 'word-key' + (_0x330399 === '⏎' || _0x330399 === '⌫' ? ' wide': '') + ' ' + [' ', 'miss', 'near', 'right'][_0x165278[_0x330399] || 0], _0x330399 === '⏎' ? 'Enter': _0x330399 === '⌫' ? null: _0x330399);
          _0x330399 === '⌫' && (_0x356bc2.appendChild(_0x3895cc.sVfUR(b, 'delete')), _0x356bc2.setAttribute('aria-label', 'Delete lette' + 'r')), _0x356bc2['addEventList' + 'ener']('click', () => _0x274878(_0x330399 === '⏎' ? 'Enter': _0x330399 === '⌫' ? 'Backspace': _0x330399)), _0x4898d9.appendChild(_0x356bc2);
        }
        _0x5c7c75.appendChild(_0x4898d9);
      }
      _0x48a78c.push(_0x26ca2a, _0x5c7c75);
    }
    _0x2e57b4['replaceChild' + 'ren'](..._0x48a78c), _0x37b093();
  }
  async function _0x274878(_0x3e555d) {
    if (!_0x4878f7 || _0x4878f7.done || _0x5e99fb) return;
    if (_0x3e555d === 'Backspace') {
      _0x3b8265 = _0x3b8265.slice(0, -1), _0x3895cc.yrQLm(_0x3e3079, ''), _0x3895cc.FkWur(_0xea6588);
      return;
    }
    if (/^[a-z]$/i.test(_0x3e555d)) {
      _0x3b8265.length < 5 && (_0x3b8265 += _0x3e555d.toLowerCase(), _0x3e3079(''), _0xea6588());
      return;
    }
    if (_0x3895cc.jspav(_0x3e555d, 'Enter')) return;
    if (_0x3b8265.length < 5) {
      _0x3895cc.dhlVe(_0x3e3079, 'Type five le' + 'tters.');
      return;
    }
    _0x5e99fb = !0;
    let _0x5affae = await _0x3b6745('/word', {
      'guess': _0x3b8265, 'number': _0x4878f7.number
    });
    if (_0x5e99fb = !1, !_0x5affae.ok) {
      _0x3e3079(_0x5affae.error);
      return;
    }
    _0x3b8265 = '', _0x3e3079(''), _0x4878f7 = _0x5affae.data, _0xea6588(_0x4878f7.guesses.length - 1);
  }
  return document['addEventList' + 'ener']('keydown', _0x15524f => {
    if (!_0x2e54ea.overlay.hidden) {
      if (_0x15524f.key === 'Escape') {
        _0x2e54ea.close();
        return;
      }
      !_0x4878f7 || _0x4878f7.done || _0x15524f.ctrlKey || _0x15524f.metaKey || _0x15524f.altKey || (_0x15524f.key !== 'Enter' || !_0x15524f.target.closest?.('#activity-mo' + 'dal button') || _0x3b8265) && (_0x15524f.key === 'Enter' || _0x15524f.key === 'Backspace' || /^[a-z]$/i.test(_0x15524f.key)) && (_0x15524f['preventDefau' + 'lt'](), _0x274878(_0x15524f.key));
    }
  }), _0x492714('activity-clo' + 'se')['addEventList' + 'ener']('click', () => _0x2e54ea.close()), _0x492714('activity-btn')['addEventList' + 'ener']('click', () => {
    document['activeElemen' + 't']?.['blur'](), _0x3895cc.fZdao(_0x4b491f), _0x2e54ea.open();
  }), {
    'render': _0x159dfe, 'renderWord': _0x3180c0, 'push': _0x30e306
  };
}
var We = 10, Ge = 18, Ke = 0.45, qe = 44, Je = 20, Ye = 84, Xe = () => {
  try {
    navigator.vibrate?.(10);
  } catch {}
};
function Ze(_0x3bf65d, _0x78e345) {
  for (let _0x41d898 = _0x3bf65d; _0x41d898 && _0x41d898 !== _0x78e345; _0x41d898 = _0x41d898['parentElemen' + 't']) if (!_0x41d898.matches('#room-messag' + 'es, [data-dr' + 'awer]') && _0x41d898.scrollWidth > _0x41d898.clientWidth + 1 && /auto|scroll/['test'](getComputedStyle(_0x41d898).overflowX)) return!0;
  return!1;
}
function Qe(_0x2da6db, {
  replyable: _0x487c1f, reply: _0x441587
}) {
  const _0x169c76 = {
    'eSEpS': function(_0x3c95ad) {
      return _0x3c95ad();
    }, 'Fgmnf': function(_0x57bce4, _0x56a823) {
      return _0x57bce4(_0x56a823);
    }, 'TKFmI': function(_0x425e84, _0x178579) {
      return _0x425e84 > _0x178579;
    }, 'sbzsc': function(_0x576351, _0x229941) {
      return _0x576351(_0x229941);
    }, 'wAePy': function(_0x11ac39, _0xa424d4) {
      return _0x11ac39(_0xa424d4);
    }, 'nGNTd': function(_0x18c808, _0x406e2b) {
      return _0x18c808 instanceof _0x406e2b;
    }, 'OODQw': function(_0x330037) {
      return _0x330037();
    }, 'TiRIR': function(_0x38ee02, _0x2553ed) {
      return _0x38ee02 - _0x2553ed;
    }, 'VQkHP': function(_0x4a2544, _0xb5f40b) {
      return _0x4a2544 <= _0xb5f40b;
    }, 'BcOsu': function(_0xdc07e, _0x3b5227) {
      return _0xdc07e > _0x3b5227;
    }, 'voXtE': function(_0x4bce95, _0x1311c2) {
      return _0x4bce95 === _0x1311c2;
    }, 'zzuYI': function(_0x236100, _0x440b20, _0x1b7f37) {
      return _0x236100(_0x440b20, _0x1b7f37);
    }, 'ygtyx': function(_0x267992, _0x1b490c) {
      return _0x267992 / _0x1b490c;
    }, 'RKJAY': function(_0x4eb62b) {
      return _0x4eb62b();
    }, 'ddzrW': function(_0x465ba8, _0x21c152) {
      return _0x465ba8(_0x21c152);
    }
  };
  let _0x72c924 = _0x1cc61a => _0x2da6db['querySelecto' + 'r']('[data-drawer' + '="' + _0x1cc61a + '"]'), _0x12374e = () => ['nav', 'members'].find(_0x320b20 => document.body.classList.contains('drawer-' + _0x320b20 + '-open')) || null, _0x33efd0 = () => document['querySelecto' + 'r']('.drawer-back' + 'drop'), _0x8643a7 = null, _0x1b9491 = (_0x1c5eff, _0x4af1ba) => {
    _0x1c5eff.style.transition = 'none', _0x1c5eff.style.visibility = 'visible', _0x1c5eff.style.transform = 'translate3d(' + _0x4af1ba + 'px, 0, 0)';
    let _0x972e71 = _0x33efd0();
    _0x972e71 && (_0x972e71.style.transition = 'none', _0x972e71.style.opacity = String(1 - Math.abs(_0x4af1ba) / _0x1c5eff.offsetWidth));
  }, _0x27e398 = _0x1c76a2 => {
    _0x1c76a2.style.transition = '', _0x1c76a2.style.visibility = '', _0x1c76a2.style.transform = '';
    let _0x4c35e8 = _0x33efd0();
    _0x4c35e8 && (_0x4c35e8.style.transition = '', _0x4c35e8.style.opacity = '');
  };
  function _0x40a992(_0x1947cf) {
    let _0x43a28e = _0x169c76.eSEpS(_0x12374e);
    if (_0x43a28e) return!(_0x43a28e === 'nav' ? _0x1947cf > 0: _0x1947cf < 0) && {
      'kind': 'drawer', 'name': _0x43a28e, 'wasOpen': !0, 'el': _0x169c76.Fgmnf(_0x72c924, _0x43a28e)
    };
    if (_0x169c76.TKFmI(_0x1947cf, 0)) return {
      'kind': 'drawer', 'name': 'nav', 'wasOpen': !1, 'el': _0x169c76.sbzsc(_0x72c924, 'nav')
    };
    let _0x3a99cb = _0x8643a7.target.closest('.msg[data-id' + ']');
    return _0x3a99cb && _0x169c76.wAePy(_0x487c1f, _0x3a99cb) ? {
      'kind': 'reply', 'el': _0x3a99cb
    }
    : {
      'kind': 'drawer', 'name': 'members', 'wasOpen': !1, 'el': _0x72c924('members')
    };
  }
  document['addEventList' + 'ener']('touchstart', _0xad582b => {
    if (_0x8643a7 && _0x613dc6(), !_0x3f95ed() || _0xad582b.touches.length !== 1) return;
    let {
      clientX: _0x173092, clientY: _0x52c1ac
    }
    = _0xad582b.touches[0], _0x2b72de = _0xad582b.target;
    _0x169c76.nGNTd(_0x2b72de, Element) && (_0x2da6db.contains(_0x2b72de) || _0x2b72de === _0x33efd0()) && (!_0x12374e() && (_0x173092 < Ge || _0x173092 > window.innerWidth - Ge) || _0x2b72de.closest('textarea, in' + 'put, [conten' + 'teditable="t' + 'rue"], .msg-' + 'edit, .call-' + 'stage') || Ze(_0x2b72de, _0x2da6db) || (_0x8643a7 = {
      'target': _0x2b72de, 'x': _0x173092, 'y': _0x52c1ac, 'trail': [[_0x173092, _0xad582b.timeStamp]], 'act': null
    }));
  }, {
    'passive': !0
  }), document['addEventList' + 'ener']('touchmove', _0x4e6179 => {
    if (!_0x8643a7) return;
    if (_0x4e6179.touches.length !== 1) {
      _0x169c76.OODQw(_0x613dc6);
      return;
    }
    let {
      clientX: _0x115b44, clientY: _0xdce9f2
    }
    = _0x4e6179.touches[0], _0x26e7a1 = _0x115b44 - _0x8643a7.x, _0x2ec0b4 = _0x169c76.TiRIR(_0xdce9f2, _0x8643a7.y);
    if (!_0x8643a7.act) {
      if (Math.abs(_0x2ec0b4) > We && Math.abs(_0x2ec0b4) >= Math.abs(_0x26e7a1)) {
        _0x8643a7 = null;
        return;
      }
      if (Math.abs(_0x26e7a1) < We || _0x169c76.VQkHP(Math.abs(_0x26e7a1), Math.abs(_0x2ec0b4))) return;
      if (_0x8643a7.act = _0x40a992(_0x26e7a1), !_0x8643a7.act || !_0x8643a7.act.el) {
        _0x8643a7 = null;
        return;
      }
      _0x8643a7.act.width = _0x8643a7.act.el.offsetWidth, _0x8643a7.x += Math.sign(_0x26e7a1) * We, _0x26e7a1 = _0x115b44 - _0x8643a7.x, _0x8643a7.act.kind === 'reply' && _0x8643a7.act.el.classList.add('msg-swiping');
    }
    for (_0x4e6179.cancelable && _0x4e6179['preventDefau' + 'lt'](), _0x8643a7.trail.push([_0x115b44, _0x4e6179.timeStamp]); _0x169c76.TKFmI(_0x8643a7.trail.length, 2) && _0x169c76.BcOsu(_0x4e6179.timeStamp - _0x8643a7.trail[0][1], 100); ) _0x8643a7.trail.shift();
    let {
      act: _0x61da9
    }
    = _0x8643a7;
    if (_0x169c76.voXtE(_0x61da9.kind, 'reply')) {
      let _0x28fbd2 = Math.min(Ye, Math.max(0, -_0x26e7a1));
      _0x61da9.el.style.setProperty('--swipe', -_0x28fbd2 + 'px');
      let _0x45c2ac = _0x28fbd2 >= qe;
      _0x45c2ac !== !!_0x61da9.armed && (_0x61da9.armed = _0x45c2ac, _0x61da9.el.classList.toggle('msg-swipe-ar' + 'med', _0x45c2ac), _0x45c2ac && Xe());
      return;
    }
    let _0x5cd585 = _0x61da9.width, _0x5bd8ad = _0x61da9.wasOpen ? 0: _0x61da9.name === 'nav' ? -_0x5cd585: _0x5cd585;
    _0x61da9.at = _0x61da9.name === 'nav' ? Math.min(0, Math.max(-_0x5cd585, _0x5bd8ad + _0x26e7a1)): Math.max(0, Math.min(_0x5cd585, _0x5bd8ad + _0x26e7a1)), _0x169c76.zzuYI(_0x1b9491, _0x61da9.el, _0x61da9.at);
  }, {
    'passive': !1
  });
  function _0x12e4de(_0x3d8968) {
    _0x3d8968.el.classList.remove('msg-swipe-ar' + 'med'), _0x3d8968.el.style.setProperty('--swipe', '0px'), setTimeout(() => {
      _0x3d8968.el.classList.remove('msg-swiping'), _0x3d8968.el.style['removeProper' + 'ty']('--swipe');
    }, 180);
  }
  function _0x613dc6() {
    let _0x2f150f = _0x8643a7?.['act'];
    _0x8643a7 = null, _0x2f150f && (_0x2f150f.kind === 'reply' ? _0x169c76.sbzsc(_0x12e4de, _0x2f150f): _0x169c76.sbzsc(_0x27e398, _0x2f150f.el));
  }
  document['addEventList' + 'ener']('touchend', _0x42ba56 => {
    let _0x201909 = _0x8643a7;
    if (!_0x201909?.['act']) {
      _0x8643a7 = null;
      return;
    }
    _0x8643a7 = null, _0x42ba56.cancelable && _0x42ba56['preventDefau' + 'lt']();
    let {
      act: _0x4c7b1a
    }
    = _0x201909, [_0x303b35, _0x5cb77a] = _0x201909.trail[0], [_0x58dd10, _0x3ae2b8] = _0x201909.trail[_0x201909.trail.length - 1], _0x28b9fb = _0x42ba56.timeStamp - _0x3ae2b8 > 80 ? 0: (_0x58dd10 - _0x303b35) / Math.max(1, _0x169c76.TiRIR(_0x3ae2b8, _0x5cb77a));
    if (_0x4c7b1a.kind === 'reply') {
      _0x12e4de(_0x4c7b1a), (_0x4c7b1a.armed || -_0x28b9fb > Ke && _0x169c76.BcOsu(_0x201909.x - _0x58dd10, Je)) && _0x441587(_0x4c7b1a.el);
      return;
    }
    let _0x29b703 = 1 - _0x169c76.ygtyx(Math.abs(_0x4c7b1a.at), _0x4c7b1a.width), _0x2872f1 = _0x169c76.voXtE(_0x4c7b1a.name, 'nav') ? _0x28b9fb: -_0x28b9fb;
    (Math.abs(_0x28b9fb) > Ke ? _0x2872f1 > 0: _0x29b703 > 0.4) ? _0x1c8695(_0x4c7b1a.name, !0): _0x169c76.RKJAY(_0x403ce6), _0x4c7b1a.el.offsetWidth, _0x169c76.ddzrW(_0x27e398, _0x4c7b1a.el);
  }, {
    'passive': !1
  }), document['addEventList' + 'ener']('touchcancel', _0x613dc6);
}
var $e = 24, et = 24, tt = 0.12, nt = 0.05, x = 0.5;
function rt(_0x347329) {
  const _0x383792 = {
    'DVpQy': function(_0x2987ee, _0x547ecd) {
      return _0x2987ee - _0x547ecd;
    }, 'glFiA': function(_0xf0149d, _0xa532fe) {
      return _0xf0149d * _0xa532fe;
    }
  };
  let _0x2a515c = _0x1cdcc0 => {
    let _0x4f99c4 = (_0x1cdcc0 + _0x347329 / 30) % 12, _0x27c211 = _0x383792.DVpQy(0.32, _0x383792.glFiA(_0x383792.glFiA(0.55, 0.32), Math.max(-1, Math.min(_0x4f99c4 - 3, 9 - _0x4f99c4, 1))));
    return Math.round(_0x27c211 * 255).toString(16).padStart(2, '0');
  };
  return '#' + _0x2a515c(0) + _0x2a515c(8) + _0x2a515c(4);
}
function it(_0x4b223a) {
  let _0x5b8089 = 0;
  for (let _0x414b8a = 0; _0x414b8a < _0x4b223a.length; _0x414b8a++) _0x5b8089 = _0x5b8089 * 31 + _0x4b223a.charCodeAt(_0x414b8a) >>> 0;
  return rt(_0x5b8089 % 360);
}
function at(_0x15b510, _0x11f4d7, _0x5e789b, _0x1d9e60, _0x37f281) {
  const _0x32ceee = {
    'cxwho': function(_0xc5c6fb, _0x5438a4) {
      return _0xc5c6fb + _0x5438a4;
    }
  };
  return ((_0x1d9e60 === _0x15b510 ? (_0x11f4d7 - _0x5e789b) / _0x37f281 % 6: _0x1d9e60 === _0x11f4d7 ? _0x32ceee.cxwho((_0x5e789b - _0x15b510) / _0x37f281, 2): _0x32ceee.cxwho((_0x15b510 - _0x11f4d7) / _0x37f281, 4)) * 60 + 360) % 360;
}
function ot(_0x2c4040) {
  const _0x452634 = {
    'fIZJW': function(_0x36d72b, _0x1d572d) {
      return _0x36d72b < _0x1d572d;
    }, 'rGKlW': function(_0x170d96, _0x29fcc8) {
      return _0x170d96 / _0x29fcc8;
    }, 'WOnkj': function(_0x311025, _0x1a64b8) {
      return _0x311025 + _0x1a64b8;
    }, 'lHHpG': function(_0x3301b6, _0x28833a) {
      return _0x3301b6 + _0x28833a;
    }
  };
  let _0x2584c2 = Array(et).fill(0), _0x4b25ce = 0, _0x3c25fd = 0, _0x1745ca = 0;
  for (let _0x25f2bb = 0; _0x452634.fIZJW(_0x25f2bb, _0x2c4040.length); _0x25f2bb += 4) {
    if (_0x452634.fIZJW(_0x2c4040[_0x25f2bb + 3], 128)) continue;
    _0x4b25ce += 1;
    let _0x3627d1 = _0x452634.rGKlW(_0x2c4040[_0x25f2bb], 255), _0xfd0e5 = _0x2c4040[_0x452634.WOnkj(_0x25f2bb, 1)] / 255, _0x35b471 = _0x2c4040[_0x25f2bb + 2] / 255, _0xed916e = Math.max(_0x3627d1, _0xfd0e5, _0x35b471), _0x2f8886 = _0xed916e - Math.min(_0x3627d1, _0xfd0e5, _0x35b471);
    _0x1745ca += _0x452634.rGKlW(_0x452634.WOnkj(_0x452634.lHHpG(_0x3627d1, _0xfd0e5), _0x35b471), 3), !_0x452634.fIZJW(_0x2f8886, tt) && (_0x3c25fd += 1, _0x2584c2[Math.floor(_0x452634.rGKlW(at(_0x3627d1, _0xfd0e5, _0x35b471, _0xed916e, _0x2f8886), 360 / et)) % et] += _0x2f8886);
  }
  return _0x3c25fd < _0x4b25ce * nt || !_0x3c25fd ? _0x1745ca > _0x4b25ce * x ? '#ffffff': '#000000': rt((_0x2584c2.indexOf(Math.max(..._0x2584c2)) + 0.5) * (360 / et));
}
function st(_0x4f27a7, _0x2cf050) {
  return new Promise(_0x1643f3 => {
    let _0x3b5a7e = new Image();
    _0x3b5a7e.crossOrigin = 'anonymous', _0x3b5a7e.onerror = () => _0x1643f3(it(_0x2cf050)), _0x3b5a7e.onload = () => {
      try {
        let _0x38f084 = document['createElemen' + 't']('canvas');
        _0x38f084.width = $e, _0x38f084.height = $e;
        let _0x20a63e = _0x38f084.getContext('2d');
        _0x20a63e.drawImage(_0x3b5a7e, 0, 0, $e, $e), _0x1643f3(ot(_0x20a63e.getImageData(0, 0, $e, $e).data));
      } catch {
        _0x1643f3(it(_0x2cf050));
      }
    }, _0x3b5a7e.src = _0x4f27a7;
  });
}
var ct = ('\nhello, hi, ' + 'hey, wave, g' + 'oodbye, bye,' + ' good mornin' + 'g, good nigh' + 't, welcome, ' + 'thank you, t' + 'hanks, you\'r' + 'e welcome, p' + 'lease, sorry' + ',\nyes, no, n' + 'ope, maybe, ' + 'ok, okay, su' + 're, agree, d' + 'isagree, dea' + 'l, true, fac' + 'ts, exactly,' + ' same, mood,' + ' idk, shrug,' + ' whatever,\nl' + 'ol, lmao, la' + 'ughing, funn' + 'y, haha, jok' + 'e, dead, cry' + 'ing, crying ' + 'laughing, sa' + 'd, tears, he' + 'artbroken, d' + 'epressed, lo' + 'nely,\nhappy,' + ' excited, ya' + 'y, celebrate' + ', party, dan' + 'ce, dancing,' + ' cheers, con' + 'grats, congr' + 'atulations, ' + 'happy birthd' + 'ay, birthday' + ',\nangry, mad' + ', rage, anno' + 'yed, frustra' + 'ted, disappo' + 'inted, disgu' + 'sted, ew, ey' + 'e roll, side' + ' eye, judgin' + 'g, stare, st' + 'aring,\nshock' + 'ed, surprise' + 'd, omg, wow,' + ' mind blown,' + ' confused, w' + 'hat, huh, wt' + 'f, thinking,' + ' nervous, sc' + 'ared, awkwar' + 'd, embarrass' + 'ed,\ntired, s' + 'leepy, sleep' + 'ing, bored, ' + 'waiting, hun' + 'gry, eating,' + ' pizza, coff' + 'ee, drunk, c' + 'hill, relax,' + ' vibing, vib' + 'e, cool, sun' + 'glasses,\nlov' + 'e, i love yo' + 'u, heart, he' + 'arts, kiss, ' + 'hug, cuddle,' + ' cute, blush' + 'ing, flirty,' + ' wink, simp,' + ' crush, coup' + 'le, rizz, si' + 'gma,\nclap, a' + 'pplause, thu' + 'mbs up, thum' + 'bs down, fis' + 't bump, high' + ' fiv' + ('e, salute, f' + 'acepalm, nod' + ', bow, mic d' + 'rop, slow cl' + 'ap,\ncat, cat' + 's, dog, dogs' + ', puppy, kit' + 'ten, monkey,' + ' chimp, capy' + 'bara, hamste' + 'r, frog, duc' + 'k, bear, pan' + 'da, penguin,' + ' raccoon,\nan' + 'ime, naruto,' + ' one piece, ' + 'spongebob, p' + 'atrick, shre' + 'k, minions, ' + 'simpsons, po' + 'kemon, pikac' + 'hu, mario, m' + 'inecraft, fo' + 'rtnite, robl' + 'ox,\ngaming, ' + 'gamer, game ' + 'over, win, w' + 'inning, lose' + ', loser, fai' + 'l, epic fail' + ', nice, nice' + ' try, bruh, ' + 'sus, cringe,' + ' based, skil' + 'l issue,\nfir' + 'e, explosion' + ', money, ric' + 'h, broke, sc' + 'hool, homewo' + 'rk, teacher,' + ' monday, fri' + 'day, weekend' + ', christmas,' + ' halloween, ' + 'thanksgiving' + ',\nmeme, meme' + 's, reaction,' + ' dramatic, d' + 'rama, popcor' + 'n, tea, spil' + 'l the tea, g' + 'ossip, run, ' + 'running, fal' + 'ling, trip, ' + 'stop, no way' + ',\n')).split(',').map(_0x248285 => _0x248285.trim()).filter(Boolean), lt = 'https://cdn.' + 'jsdelivr.net' + '/gh/jdecked/' + 'twemoji@16.0' + '.1/assets/sv' + 'g/';
function ut(_0xd45f74) {
  return[..._0xd45f74.includes('‍') ? _0xd45f74: _0xd45f74.replace(/️/g, '')].map(_0x3b2c37 => _0x3b2c37.codePointAt(0).toString(16)).join('-');
}
function S(_0x477e02) {
  return '' + lt + ut(_0x477e02) + '.svg';
}
function dt(_0x50f335) {
  return String(_0x50f335).replace(/[&<>"']/g, _0xe10a7e => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '\x22': '&quot;', '\x27': '&#39;'
  }
  [_0xe10a7e]));
}
function ft(_0x308220, {
  lazy: _0x2946a1 = !0x1, cls: _0xdbe8f5 = 'twemoji'
}
= {}) {
  const _0x35f6fc = {
    'JyulU': function(_0x37c709, _0x2704b8) {
      return _0x37c709(_0x2704b8);
    }
  };
  return '<img class="' + _0xdbe8f5 + '" src="' + _0x35f6fc['JyulU'](S, _0x308220) + '" alt="' + dt(_0x308220) + ('" draggable=' + '\x22false\x22') + (_0x2946a1 ? ' loading="la' + 'zy\x22': '') + (' onerror="th' + 'is.replaceWi' + 'th(document.' + 'createTextNo' + 'de(this.alt)' + ')">');
}
function pt(_0x312af5, {
  lazy: _0x8d5155 = !0x1, cls: _0x1e6efe = 'twemoji'
}
= {}) {
  let _0x5736d5 = document['createElemen' + 't']('img');
  return _0x5736d5['className'] = _0x1e6efe, _0x5736d5['src'] = S(_0x312af5), _0x5736d5['alt'] = _0x312af5, _0x5736d5['draggable'] = !0x1, _0x8d5155 && (_0x5736d5['loading'] = 'lazy'), _0x5736d5['addEventList' + 'ener']('error', () => _0x5736d5['replaceWith'](document['createTextNo' + 'de'](_0x312af5)), {
    'once': !0x0
  }), _0x5736d5;
}
var mt = /\p{Regional_Indicator}\p{Regional_Indicator}|[#*0-9]️?⃣|\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier})?(?:‍\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier})?)*/gu;
function ht(_0x445d00) {
  let _0x206a30 = document['createTreeWa' + 'lker'](_0x445d00, NodeFilter['SHOW_TEXT'], {
    'acceptNode': _0x1813c6 => _0x1813c6['parentElemen' + 't']?.['closest']('code, pre') ? NodeFilter['FILTER_REJEC' + 'T']: NodeFilter['FILTER_ACCEP' + 'T']
  }), _0x456a2c = [];
  for (let _0x2de0d6 = _0x206a30['nextNode'](); _0x2de0d6; _0x2de0d6 = _0x206a30['nextNode']()) _0x456a2c['push'](_0x2de0d6);
  let _0x99e00c = 0x0, _0x27eaaa = !0x1;
  for (let _0x346112 of _0x456a2c) {
    let _0x3f1ae2 = _0x346112['nodeValue'];
    if (mt['lastIndex'] = 0x0, !mt['test'](_0x3f1ae2)) {
      _0x3f1ae2['trim']() && (_0x27eaaa = !0x0);
      continue;
    }
    mt['lastIndex'] = 0x0;
    let _0xbc1eb8 = document['createDocume' + 'ntFragment'](), _0x27007e = 0x0;
    for (let _0x1a21cb of _0x3f1ae2['matchAll'](mt)) {
      if (_0x1a21cb['index'] > _0x27007e) {
        let _0x380aac = _0x3f1ae2['slice'](_0x27007e, _0x1a21cb['index']);
        _0x380aac['trim']() && (_0x27eaaa = !0x0), _0xbc1eb8['appendChild'](document['createTextNo' + 'de'](_0x380aac));
      }
      _0xbc1eb8['appendChild'](pt(_0x1a21cb[0x0])), _0x99e00c++, _0x27007e = _0x1a21cb['index'] + _0x1a21cb[0x0]['length'];
    }
    if (_0x27007e < _0x3f1ae2['length']) {
      let _0x1ef891 = _0x3f1ae2['slice'](_0x27007e);
      _0x1ef891['trim']() && (_0x27eaaa = !0x0), _0xbc1eb8['appendChild'](document['createTextNo' + 'de'](_0x1ef891));
    }
    _0x346112['replaceWith'](_0xbc1eb8);
  }
  return {
    'count': _0x99e00c, 'onlyEmoji': _0x99e00c > 0x0 && !_0x27eaaa
  };
}
function C() {
  const _0xc2bf1f = {
    'JMhUZ': function(_0xc3f621, _0x391b46) {
      return _0xc3f621 & _0x391b46;
    }, 'LMxra': function(_0x2902f5, _0xfb904a) {
      return _0x2902f5 < _0xfb904a;
    }, 'OkiTt': function(_0x5dc1ec, _0x5ce0dc) {
      return _0x5dc1ec(_0x5ce0dc);
    }, 'uPzxN': function(_0x5995a1, _0x3e38fb) {
      return _0x5995a1 + _0x3e38fb;
    }, 'MaIWn': function(_0x3efd58, _0x8789eb) {
      return _0x3efd58 && _0x8789eb;
    }, 'xOlBT': function(_0x5054bb, _0x358799, _0x47b215, _0x5eae21, _0x56316d) {
      return _0x5054bb(_0x358799, _0x47b215, _0x5eae21, _0x56316d);
    }, 'sMOWd': function(_0x15763a, _0x3d7f64, _0x523eb5) {
      return _0x15763a(_0x3d7f64, _0x523eb5);
    }, 'YHdmb': function(_0x34e316) {
      return _0x34e316();
    }, 'yMTWd': function(_0x286b09, _0x468362) {
      return _0x286b09(_0x468362);
    }, 'vbjNq': function(_0x22c63d, _0x2f11c6) {
      return _0x22c63d(_0x2f11c6);
    }, 'XKxzN': function(_0x1abe0d, _0x16fb7f) {
      return _0x1abe0d(_0x16fb7f);
    }, 'nXKQt': function(_0x556ca0, _0x45e919) {
      return _0x556ca0 !== _0x45e919;
    }, 'pxoJP': function(_0x536491) {
      return _0x536491();
    }, 'reYmK': function(_0xd1da9a, _0x12251a, _0x5b037f) {
      return _0xd1da9a(_0x12251a, _0x5b037f);
    }, 'ZyhVz': function(_0x304d5d, _0x187062) {
      return _0x304d5d <= _0x187062;
    }, 'voGBR': function(_0x1f601b, _0x610e00) {
      return _0x1f601b === _0x610e00;
    }, 'WNzSt': function(_0x3278bb, _0x24aab5) {
      return _0x3278bb(_0x24aab5);
    }, 'SQrJy': function(_0x444bb1, _0x4d15f9) {
      return _0x444bb1(_0x4d15f9);
    }, 'SYFbP': function(_0x547aee, _0x58515c) {
      return _0x547aee(_0x58515c);
    }, 'dunpf': function(_0x192c87, _0x373627) {
      return _0x192c87(_0x373627);
    }, 'pHPxM': function(_0x44efc3, _0x125e8d) {
      return _0x44efc3(_0x125e8d);
    }, 'XtWSH': function(_0x7b8441) {
      return _0x7b8441();
    }, 'YBcqz': function(_0x5dae9b) {
      return _0x5dae9b();
    }, 'GErBN': function(_0x21d459) {
      return _0x21d459();
    }, 'ZHCTs': function(_0x18199c) {
      return _0x18199c();
    }, 'JHaUP': function(_0x15daad, _0x17cf58) {
      return _0x15daad === _0x17cf58;
    }, 'ReCAm': function(_0x32222d, _0x1cd651) {
      return _0x32222d(_0x1cd651);
    }, 'mSnkp': function(_0x16f4ee, _0x1b6f7c) {
      return _0x16f4ee === _0x1b6f7c;
    }, 'vPqsu': function(_0x5c1e2b, _0xe25348) {
      return _0x5c1e2b === _0xe25348;
    }, 'oOiEj': function(_0x157434, _0x2a250a) {
      return _0x157434 !== _0x2a250a;
    }, 'cShrH': function(_0x2d3377, _0x29975c, _0x5a0aa1, _0x580d24) {
      return _0x2d3377(_0x29975c, _0x5a0aa1, _0x580d24);
    }, 'VEEcG': function(_0xa80405, _0x33771a) {
      return _0xa80405 === _0x33771a;
    }, 'yTQmE': function(_0x3b44c9) {
      return _0x3b44c9();
    }, 'ShjIb': function(_0x101afb) {
      return _0x101afb();
    }, 'KhMbl': function(_0x362095) {
      return _0x362095();
    }, 'Mgutj': function(_0x9d50d9, _0x265fa8) {
      return _0x9d50d9 % _0x265fa8;
    }, 'UTEay': function(_0x241bc3, _0x5887a3) {
      return _0x241bc3 == _0x5887a3;
    }, 'ZXuxK': function(_0x5d6763, _0x1933d4) {
      return _0x5d6763 % _0x1933d4;
    }, 'ImkIv': function(_0x4956fe) {
      return _0x4956fe();
    }, 'ruuPo': function(_0x38fa0e, _0x11aef9) {
      return _0x38fa0e(_0x11aef9);
    }, 'wWaGl': function(_0xb4007d, _0x43bd27) {
      return _0xb4007d(_0x43bd27);
    }, 'eFJPb': function(_0x5db60c, _0x42de57) {
      return _0x5db60c - _0x42de57;
    }, 'XkTjs': function(_0x17bef9, _0x2bc326) {
      return _0x17bef9 - _0x2bc326;
    }, 'mRhXX': function(_0x58e95e, _0x10c149) {
      return _0x58e95e === _0x10c149;
    }, 'pBznU': function(_0x4da8e0, _0x2ffe33) {
      return _0x4da8e0 / _0x2ffe33;
    }, 'TKmPa': function(_0x534670, _0x529eeb, _0x2b4295) {
      return _0x534670(_0x529eeb, _0x2b4295);
    }, 'jWKRy': function(_0x3ccf82, _0x3607b1) {
      return _0x3ccf82(_0x3607b1);
    }, 'DhHwl': function(_0x122f06, _0x5587bc) {
      return _0x122f06(_0x5587bc);
    }, 'bBmrg': function(_0x46694b, _0x19b72b, _0x1bde7f) {
      return _0x46694b(_0x19b72b, _0x1bde7f);
    }, 'aIkyH': function(_0x550e61, _0x5c4d15) {
      return _0x550e61(_0x5c4d15);
    }, 'zdrHv': function(_0x1aeb62, _0x131794) {
      return _0x1aeb62 + _0x131794;
    }, 'mnUaY': function(_0x28b65b, _0x4ba00a) {
      return _0x28b65b + _0x4ba00a;
    }, 'uQOkI': function(_0x1389b4, _0x51f81b) {
      return _0x1389b4(_0x51f81b);
    }, 'qYNGV': function(_0x5a01ac, _0x4d46e8) {
      return _0x5a01ac(_0x4d46e8);
    }, 'BiYPg': function(_0x34a0f1, _0x3e0379) {
      return _0x34a0f1(_0x3e0379);
    }, 'rYEgA': function(_0x3c38a9, _0x2b84e3) {
      return _0x3c38a9 === _0x2b84e3;
    }, 'wtSBx': function(_0x46b0db, _0x24f8f4) {
      return _0x46b0db(_0x24f8f4);
    }, 'VBwOi': function(_0x4f509a, _0x390b95) {
      return _0x4f509a(_0x390b95);
    }, 'anAMB': function(_0x3cbb91, _0x518186) {
      return _0x3cbb91 - _0x518186;
    }, 'VkIJl': function(_0x566f49, _0x18ce35) {
      return _0x566f49(_0x18ce35);
    }, 'fuyjG': function(_0x2c5f63, _0x3eacf4) {
      return _0x2c5f63 - _0x3eacf4;
    }, 'kqVnd': function(_0x196c66, _0x5c743b) {
      return _0x196c66 > _0x5c743b;
    }, 'YNopr': function(_0x4d4be8) {
      return _0x4d4be8();
    }, 'rhlqy': function(_0x1b3dc8, _0x554a96) {
      return _0x1b3dc8 >= _0x554a96;
    }, 'NUpsl': function(_0x40c040, _0x5df229) {
      return _0x40c040 + _0x5df229;
    }, 'mFviy': function(_0x4780f4, _0x257584) {
      return _0x4780f4 && _0x257584;
    }, 'KoFEB': function(_0x1efb4f, _0x1f2532) {
      return _0x1efb4f === _0x1f2532;
    }, 'qhElm': function(_0x17d3d8, _0x45626f) {
      return _0x17d3d8(_0x45626f);
    }, 'yiIpT': function(_0x21899d, _0x37df17) {
      return _0x21899d(_0x37df17);
    }, 'YOpbg': function(_0x25bf28, _0x2d2c80) {
      return _0x25bf28(_0x2d2c80);
    }, 'dMpNt': function(_0x28dac1, _0x5f1c4e) {
      return _0x28dac1 === _0x5f1c4e;
    }, 'Bjshf': function(_0x2aa3ee) {
      return _0x2aa3ee();
    }, 'GxMJW': function(_0x949792, _0x50996a) {
      return _0x949792 === _0x50996a;
    }, 'qwJMy': function(_0x4d0cd5, _0x44ad3c) {
      return _0x4d0cd5(_0x44ad3c);
    }, 'uNdqj': function(_0x49fca2, _0x469e6e) {
      return _0x49fca2 === _0x469e6e;
    }, 'QJFIQ': function(_0x7c9340, _0x3cecd1) {
      return _0x7c9340(_0x3cecd1);
    }, 'prItn': function(_0xda9775, _0xfb57be) {
      return _0xda9775 < _0xfb57be;
    }, 'vFNui': function(_0x2e94d7, _0x287066) {
      return _0x2e94d7(_0x287066);
    }, 'zkbZT': function(_0x3a8009, _0x2fdc76) {
      return _0x3a8009(_0x2fdc76);
    }, 'CyZNP': function(_0x2448b6, _0x47bcf5, _0x580b1d) {
      return _0x2448b6(_0x47bcf5, _0x580b1d);
    }, 'oLkTW': function(_0x28c985, _0x5e3777, _0x5e39c2) {
      return _0x28c985(_0x5e3777, _0x5e39c2);
    }, 'znBtU': function(_0x3e7ca2, _0x18f97c) {
      return _0x3e7ca2 / _0x18f97c;
    }, 'VKxwx': function(_0xa5e80c, _0x32c104, _0x13359f, _0x1b4c47) {
      return _0xa5e80c(_0x32c104, _0x13359f, _0x1b4c47);
    }, 'vexhw': function(_0x333e9d, _0x4a750e) {
      return _0x333e9d(_0x4a750e);
    }, 'uCuYL': function(_0x2d1b7b, _0x32b8c9) {
      return _0x2d1b7b(_0x32b8c9);
    }, 'ahQUQ': function(_0x3a1fa1, _0x5d4e2e) {
      return _0x3a1fa1 !== _0x5d4e2e;
    }, 'HrUDL': function(_0x425700, _0x3daa8b) {
      return _0x425700(_0x3daa8b);
    }, 'cAPyI': function(_0x408f26, _0x219f25, _0x1aa408) {
      return _0x408f26(_0x219f25, _0x1aa408);
    }, 'Wiste': function(_0x1aee23, _0x4828c3) {
      return _0x1aee23 === _0x4828c3;
    }, 'PUGJu': function(_0x4b3270, _0x220d8f) {
      return _0x4b3270(_0x220d8f);
    }, 'fIESV': function(_0x2c0625, _0x33e39a) {
      return _0x2c0625(_0x33e39a);
    }, 'VYjua': function(_0x51b96a, _0x56bbf3) {
      return _0x51b96a(_0x56bbf3);
    }, 'mCJAA': function(_0x1558d4, _0x2aa24c, _0x37b48d) {
      return _0x1558d4(_0x2aa24c, _0x37b48d);
    }, 'CJJXC': function(_0xd5c4d9, _0x389cc8) {
      return _0xd5c4d9(_0x389cc8);
    }, 'Kiykb': function(_0x3ff0ec, _0x2cff85) {
      return _0x3ff0ec === _0x2cff85;
    }, 'jPHXH': function(_0x2897b4, _0x1115a1) {
      return _0x2897b4(_0x1115a1);
    }, 'tjKrK': function(_0x4559f0, _0x155bc6) {
      return _0x4559f0(_0x155bc6);
    }, 'QvgCn': function(_0x2f6546, _0x3f9d7c) {
      return _0x2f6546(_0x3f9d7c);
    }, 'cURCN': function(_0x219086, _0x5b4657) {
      return _0x219086(_0x5b4657);
    }, 'lLJFI': function(_0x4e0ecf, _0xda9fd4) {
      return _0x4e0ecf !== _0xda9fd4;
    }, 'bdNNC': function(_0x11ee6e, _0x43102f) {
      return _0x11ee6e(_0x43102f);
    }, 'hkBxm': function(_0x7fd06d) {
      return _0x7fd06d();
    }, 'BeWcr': function(_0xe08caf) {
      return _0xe08caf();
    }, 'OhJei': function(_0x3fb896, _0x21b787) {
      return _0x3fb896(_0x21b787);
    }, 'KjMsP': function(_0x496a07, _0x5e085c) {
      return _0x496a07 % _0x5e085c;
    }, 'UoEbt': function(_0x237367, _0x5615e9) {
      return _0x237367(_0x5615e9);
    }, 'jRdmq': function(_0x4a006f, _0xe5e3ef, _0x502cc, _0x3c7841) {
      return _0x4a006f(_0xe5e3ef, _0x502cc, _0x3c7841);
    }, 'gQcZu': function(_0x483f91, _0x45669a) {
      return _0x483f91 || _0x45669a;
    }, 'MgvHE': function(_0x57a401, _0x5f45e5) {
      return _0x57a401 === _0x5f45e5;
    }, 'nJrtW': function(_0x454810, _0x3e928a) {
      return _0x454810 === _0x3e928a;
    }, 'jZCTC': function(_0x2a1e46) {
      return _0x2a1e46();
    }, 'NdmMt': function(_0x230677, _0x1d233a) {
      return _0x230677(_0x1d233a);
    }, 'otldy': function(_0x2c1931, _0x45c418) {
      return _0x2c1931 === _0x45c418;
    }, 'KGytD': function(_0x1c8284, _0x2bf2f9) {
      return _0x1c8284(_0x2bf2f9);
    }, 'VKyQc': function(_0x2ebbe4, _0x52a133) {
      return _0x2ebbe4(_0x52a133);
    }, 'dgtWO': function(_0x2aa5d0, _0x5049eb) {
      return _0x2aa5d0(_0x5049eb);
    }, 'tcTIi': function(_0x1a3afd, _0x3670d2) {
      return _0x1a3afd > _0x3670d2;
    }, 'gsnHM': function(_0x306a60, _0xfb0e5) {
      return _0x306a60(_0xfb0e5);
    }, 'jWWTR': function(_0x2e94f2, _0x1d7060) {
      return _0x2e94f2 === _0x1d7060;
    }, 'jDnWF': function(_0x1374a7, _0x1f7169) {
      return _0x1374a7 && _0x1f7169;
    }, 'kZjsv': function(_0x25236c, _0x3eaa05) {
      return _0x25236c(_0x3eaa05);
    }, 'GFKDj': function(_0x468e37, _0x65cad) {
      return _0x468e37 === _0x65cad;
    }, 'cBGWm': function(_0xcea1d6, _0x55ba5a) {
      return _0xcea1d6 === _0x55ba5a;
    }, 'wCcVT': function(_0x17d588) {
      return _0x17d588();
    }, 'RCVgc': function(_0x11b248) {
      return _0x11b248();
    }, 'VGgoh': function(_0x3fe3ad, _0x2e1a77, _0x1c61f5) {
      return _0x3fe3ad(_0x2e1a77, _0x1c61f5);
    }, 'EfLqq': function(_0x22bcc7) {
      return _0x22bcc7();
    }, 'zKEgq': function(_0x5189c9, _0x19c1ae) {
      return _0x5189c9 === _0x19c1ae;
    }, 'dJPcp': function(_0x21f2fa, _0x3404a1) {
      return _0x21f2fa(_0x3404a1);
    }, 'tnxMx': function(_0x4c907d, _0x6bd9fe) {
      return _0x4c907d === _0x6bd9fe;
    }, 'OKUUx': function(_0x318b80, _0x145cb7, _0x5858a9) {
      return _0x318b80(_0x145cb7, _0x5858a9);
    }, 'LHUKz': function(_0x2beb8a, _0xc4e742) {
      return _0x2beb8a + _0xc4e742;
    }, 'QMgcv': function(_0xf68150, _0x17fdf2, _0x4193d2, _0x145bf3) {
      return _0xf68150(_0x17fdf2, _0x4193d2, _0x145bf3);
    }, 'DbopY': function(_0x36b597, _0x4322b0) {
      return _0x36b597 >= _0x4322b0;
    }, 'ulyiA': function(_0x1996ed, _0x3312df, _0xe9f820) {
      return _0x1996ed(_0x3312df, _0xe9f820);
    }, 'pPWLC': function(_0x532bbc, _0x127a02, _0x7ae4a4, _0x16785a) {
      return _0x532bbc(_0x127a02, _0x7ae4a4, _0x16785a);
    }, 'ZkSce': function(_0x54e515, _0x5a0031) {
      return _0x54e515 > _0x5a0031;
    }, 'joLOQ': function(_0x44051c) {
      return _0x44051c();
    }, 'pNSNn': function(_0xeecfbd, _0x2441b9) {
      return _0xeecfbd < _0x2441b9;
    }, 'qHDli': function(_0x2682b7) {
      return _0x2682b7();
    }, 'SfdbH': function(_0x2a3a70) {
      return _0x2a3a70();
    }, 'gDeNs': function(_0x38b356, _0xe920c5) {
      return _0x38b356 === _0xe920c5;
    }, 'MxDln': function(_0x2dda32, _0x1b2829, _0x57c947) {
      return _0x2dda32(_0x1b2829, _0x57c947);
    }, 'CHKFr': function(_0x3ee7ea, _0x1f5c2f) {
      return _0x3ee7ea(_0x1f5c2f);
    }, 'mIClS': function(_0x52dbff) {
      return _0x52dbff();
    }, 'oICEA': function(_0x248d27) {
      return _0x248d27();
    }, 'UKllZ': function(_0x27f106, _0x266cb0, _0x36969c, _0x2e95dc, _0x35caa5) {
      return _0x27f106(_0x266cb0, _0x36969c, _0x2e95dc, _0x35caa5);
    }, 'zprBv': function(_0x5d3a58, _0x30d300, _0xa01214, _0x31912f, _0x34c6f4) {
      return _0x5d3a58(_0x30d300, _0xa01214, _0x31912f, _0x34c6f4);
    }, 'LkTwx': function(_0x55dd3e, _0x1ee98b) {
      return _0x55dd3e(_0x1ee98b);
    }, 'AEkFL': function(_0x352389, _0x58d5d1) {
      return _0x352389(_0x58d5d1);
    }, 'vPuKF': function(_0x2b456c, _0x42c25c) {
      return _0x2b456c & _0x42c25c;
    }, 'nRZfZ': function(_0x169ebe, _0x306119) {
      return _0x169ebe / _0x306119;
    }, 'lleYS': function(_0x4b15f3) {
      return _0x4b15f3?.();
    }, 'VHvsI': function(_0x3099f6) {
      return _0x3099f6();
    }, 'EvJIU': function(_0x4a8abe, _0xd100cb) {
      return _0x4a8abe && _0xd100cb;
    }, 'NIgvj': function(_0xbca6da) {
      return _0xbca6da();
    }, 'jeZYS': function(_0x3e250e, _0x182eb7) {
      return _0x3e250e > _0x182eb7;
    }, 'rOGzw': function(_0x5f25f5) {
      return _0x5f25f5();
    }, 'rsypg': function(_0x495052, _0x1e7005) {
      return _0x495052(_0x1e7005);
    }, 'YBlvg': function(_0x270fff, _0x7aea0f) {
      return _0x270fff(_0x7aea0f);
    }, 'EeiwZ': function(_0x59dc77) {
      return _0x59dc77();
    }, 'CmxdL': function(_0x4845c0, _0x228006) {
      return _0x4845c0 - _0x228006;
    }, 'BVQVd': function(_0x522a50) {
      return _0x522a50();
    }, 'VZUdl': function(_0x4cfa72) {
      return _0x4cfa72();
    }, 'memFG': function(_0x57af61) {
      return _0x57af61();
    }, 'qeeqX': function(_0x5bb8ce, _0x50f536) {
      return _0x5bb8ce + _0x50f536;
    }, 'AFnHM': function(_0x3e3939, _0x44b301) {
      return _0x3e3939 - _0x44b301;
    }, 'mhyId': function(_0x619b67, _0x555ae4) {
      return _0x619b67 + _0x555ae4;
    }, 'iHzqJ': function(_0x343b17) {
      return _0x343b17();
    }, 'lEbGU': function(_0x1badd1) {
      return _0x1badd1();
    }, 'yTZvK': function(_0x2eda04, _0xd2a97) {
      return _0x2eda04(_0xd2a97);
    }, 'xthTz': function(_0x16e2a8, _0x5b8947, _0x5378a1) {
      return _0x16e2a8(_0x5b8947, _0x5378a1);
    }, 'itRXt': function(_0x4f9e80) {
      return _0x4f9e80();
    }, 'ITYIc': function(_0x10b022) {
      return _0x10b022();
    }, 'pxiLK': function(_0x1a26e7, _0x20333b) {
      return _0x1a26e7 + _0x20333b;
    }, 'aebdY': function(_0x2ba377, _0x5db451, _0x4c9c96) {
      return _0x2ba377(_0x5db451, _0x4c9c96);
    }, 'AelLp': function(_0x12d8a5, _0x1788c4) {
      return _0x12d8a5(_0x1788c4);
    }, 'IuBie': function(_0x5ce5a0) {
      return _0x5ce5a0();
    }, 'fjLcr': function(_0x4d5a8a) {
      return _0x4d5a8a();
    }, 'lDMof': function(_0xf3d6b2, _0x8c5432) {
      return _0xf3d6b2(_0x8c5432);
    }, 'QqzLx': function(_0xe49eee, _0x52bbaa) {
      return _0xe49eee(_0x52bbaa);
    }, 'qbBSp': function(_0x48f8a5, _0x689075) {
      return _0x48f8a5 === _0x689075;
    }, 'AuSCj': function(_0x2d9bf6) {
      return _0x2d9bf6();
    }, 'KnaCr': function(_0x45dd75, _0x11d052) {
      return _0x45dd75(_0x11d052);
    }, 'hSufk': function(_0x355dae) {
      return _0x355dae();
    }, 'bmgKA': function(_0x4e66e2) {
      return _0x4e66e2();
    }, 'NJgKZ': function(_0x25e661, _0x1d1deb) {
      return _0x25e661(_0x1d1deb);
    }, 'DWccb': function(_0x457556, _0xb99bf1) {
      return _0x457556(_0xb99bf1);
    }, 'wcrMa': function(_0x2e42f8, _0x1f48b8) {
      return _0x2e42f8(_0x1f48b8);
    }, 'tSwlZ': function(_0x11e16f) {
      return _0x11e16f();
    }, 'oFNXL': function(_0x190d21, _0x2fd3eb, _0x2cf48f, _0x412c66) {
      return _0x190d21(_0x2fd3eb, _0x2cf48f, _0x412c66);
    }, 'hitlj': function(_0x3c2a44, _0x5b4aa9, _0x47f328, _0x2eff53) {
      return _0x3c2a44(_0x5b4aa9, _0x47f328, _0x2eff53);
    }, 'VLEZG': function(_0x37362a, _0x3e1470) {
      return _0x37362a(_0x3e1470);
    }, 'Vschg': function(_0x2114e2) {
      return _0x2114e2();
    }, 'XzCwb': function(_0x41dc52, _0x921bce) {
      return _0x41dc52 !== _0x921bce;
    }, 'sGCjq': function(_0x7946d2, _0x1932b4) {
      return _0x7946d2 & _0x1932b4;
    }, 'ZdfjC': function(_0x461bb7, _0x15a48f) {
      return _0x461bb7(_0x15a48f);
    }, 'einkU': function(_0x3291c7, _0x33ea87) {
      return _0x3291c7 + _0x33ea87;
    }, 'ldNdq': function(_0x546688, _0x4584ff) {
      return _0x546688 === _0x4584ff;
    }, 'zQtbF': function(_0x1d5464) {
      return _0x1d5464();
    }, 'sbrVM': function(_0x11dc43, _0x3b1d21, _0x4d72af) {
      return _0x11dc43(_0x3b1d21, _0x4d72af);
    }, 'enzJu': function(_0xd060b6, _0x3d0ea2) {
      return _0xd060b6(_0x3d0ea2);
    }, 'ZymHa': function(_0x15b063, _0x459d0f) {
      return _0x15b063(_0x459d0f);
    }, 'BVEDZ': function(_0xa62cb2, _0x4c6ed8) {
      return _0xa62cb2 & _0x4c6ed8;
    }, 'GPTJm': function(_0x1a5d38, _0x55b002) {
      return _0x1a5d38 === _0x55b002;
    }, 'AUZPF': function(_0x21840d, _0x4619f3) {
      return _0x21840d === _0x4619f3;
    }, 'ffFUr': function(_0x13e227, _0x536ea0, _0x3afe86, _0x1ef10d) {
      return _0x13e227(_0x536ea0, _0x3afe86, _0x1ef10d);
    }, 'NWnXN': function(_0x53c624, _0x4c7bdb) {
      return _0x53c624(_0x4c7bdb);
    }, 'srteg': function(_0x531007, _0x1aaba5) {
      return _0x531007(_0x1aaba5);
    }, 'GPduh': function(_0x3041d7, _0x571bcd, _0x11fb90, _0x35e07e) {
      return _0x3041d7(_0x571bcd, _0x11fb90, _0x35e07e);
    }, 'FtxaO': function(_0x401648, _0xaec739) {
      return _0x401648 === _0xaec739;
    }, 'sCwqZ': function(_0xc52e54, _0x4912f6) {
      return _0xc52e54(_0x4912f6);
    }, 'mqviR': function(_0x1133f0, _0x17df22) {
      return _0x1133f0 === _0x17df22;
    }, 'LSAlK': function(_0x1a8e14, _0x521c35, _0x1728f5, _0x473627) {
      return _0x1a8e14(_0x521c35, _0x1728f5, _0x473627);
    }, 'aRWgU': function(_0x1f9e46) {
      return _0x1f9e46();
    }, 'nbaEm': function(_0x3cb0fd, _0x35ab2c) {
      return _0x3cb0fd === _0x35ab2c;
    }, 'KvbKW': function(_0x3e7467) {
      return _0x3e7467();
    }, 'RGXLQ': function(_0x98a65f) {
      return _0x98a65f();
    }, 'bbUww': function(_0x271ed7, _0xa78a54, _0x26d5a7, _0x2eaf92) {
      return _0x271ed7(_0xa78a54, _0x26d5a7, _0x2eaf92);
    }, 'nKkWS': function(_0x336129, _0x5d0be7, _0x28797a, _0x15c893) {
      return _0x336129(_0x5d0be7, _0x28797a, _0x15c893);
    }, 'SdLLM': function(_0x3d6f1f) {
      return _0x3d6f1f();
    }, 'clZSk': function(_0x50d400, _0x42c5c1) {
      return _0x50d400(_0x42c5c1);
    }, 'Cuugf': function(_0x1d179c, _0x31a10b, _0x175501) {
      return _0x1d179c(_0x31a10b, _0x175501);
    }, 'KkOWU': function(_0x3cc691, _0x20d71f) {
      return _0x3cc691(_0x20d71f);
    }, 'PAgQK': function(_0x1af9f4, _0x4c1160) {
      return _0x1af9f4(_0x4c1160);
    }, 'Ozili': function(_0x211213, _0x181048, _0x2392f9, _0x4d28c1) {
      return _0x211213(_0x181048, _0x2392f9, _0x4d28c1);
    }, 'CgORi': function(_0x325fe6, _0x2c5eb3) {
      return _0x325fe6(_0x2c5eb3);
    }, 'BtNRa': function(_0x478ea9, _0x4fe48a) {
      return _0x478ea9 < _0x4fe48a;
    }, 'QpXxT': function(_0x41e0f5, _0x2c02a4) {
      return _0x41e0f5(_0x2c02a4);
    }, 'GYFhh': function(_0x122abf) {
      return _0x122abf();
    }, 'PygOY': function(_0x4c9180, _0x398ef6) {
      return _0x4c9180(_0x398ef6);
    }, 'XeJys': function(_0x2deff7, _0x46ce42, _0x2e6794) {
      return _0x2deff7(_0x46ce42, _0x2e6794);
    }, 'FrXdW': function(_0x5c0ffc) {
      return _0x5c0ffc();
    }, 'twYKx': function(_0x4d6dbb, _0x15d598) {
      return _0x4d6dbb(_0x15d598);
    }, 'FrMMi': function(_0x131943, _0x4d874c) {
      return _0x131943(_0x4d874c);
    }, 'OJUUy': function(_0x109f55, _0x3ab024) {
      return _0x109f55 || _0x3ab024;
    }, 'KZbFl': function(_0x52b533, _0x37b72c) {
      return _0x52b533 === _0x37b72c;
    }, 'Ctxtm': function(_0x544132, _0x2211f4) {
      return _0x544132(_0x2211f4);
    }, 'jEreq': function(_0x536e41) {
      return _0x536e41();
    }, 'eRLgT': function(_0x3f7d5b) {
      return _0x3f7d5b();
    }, 'Dqrqy': function(_0x610772, _0x504835) {
      return _0x610772 === _0x504835;
    }, 'IlRRD': function(_0x10b64c, _0x250948) {
      return _0x10b64c === _0x250948;
    }, 'hThYv': function(_0x3fd1d7, _0x49fdad) {
      return _0x3fd1d7(_0x49fdad);
    }, 'vwwmf': function(_0x5b7d4e, _0x31286b) {
      return _0x5b7d4e === _0x31286b;
    }, 'ciRaf': function(_0x530996) {
      return _0x530996();
    }, 'LsFZg': function(_0x2d606c, _0x3c254c, _0x34da52, _0x22ef50) {
      return _0x2d606c(_0x3c254c, _0x34da52, _0x22ef50);
    }, 'BYiId': function(_0x339bd7, _0x10382b) {
      return _0x339bd7 > _0x10382b;
    }, 'BSqjT': function(_0x172763, _0x595ce4) {
      return _0x172763(_0x595ce4);
    }, 'LwfXo': function(_0x44a21a) {
      return _0x44a21a();
    }, 'Lmjvv': function(_0xd63ab3, _0x5a48d9) {
      return _0xd63ab3(_0x5a48d9);
    }, 'Pnmmx': function(_0x179069, _0x7977f2) {
      return _0x179069(_0x7977f2);
    }, 'mrYHM': function(_0x53a360, _0x172860) {
      return _0x53a360(_0x172860);
    }, 'sJwtM': function(_0x4c9d18, _0x4c27cc) {
      return _0x4c9d18(_0x4c27cc);
    }, 'cxXyy': function(_0x9494a7, _0x5da457) {
      return _0x9494a7 !== _0x5da457;
    }, 'mouRn': function(_0x379f4b, _0xe2679a) {
      return _0x379f4b(_0xe2679a);
    }, 'tUGYd': function(_0x31364e, _0x13f166, _0x3ef2cc) {
      return _0x31364e(_0x13f166, _0x3ef2cc);
    }, 'nPHwc': function(_0x171c68, _0x1ec6e6) {
      return _0x171c68(_0x1ec6e6);
    }, 'giotB': function(_0x3c48fb) {
      return _0x3c48fb();
    }, 'UKmUX': function(_0x1780e8, _0x42539f) {
      return _0x1780e8 === _0x42539f;
    }, 'duLhZ': function(_0xa9af7f, _0x2e994b) {
      return _0xa9af7f === _0x2e994b;
    }, 'AGsyj': function(_0x5e1a86) {
      return _0x5e1a86();
    }, 'nWKNN': function(_0x6fbd81, _0x26ccbb) {
      return _0x6fbd81 === _0x26ccbb;
    }, 'fpZWp': function(_0x4f00d7, _0x4424f6) {
      return _0x4f00d7 === _0x4424f6;
    }, 'ijnRu': function(_0x3df7d6) {
      return _0x3df7d6();
    }, 'cHUSZ': function(_0x242bfa) {
      return _0x242bfa();
    }, 'WZRxb': function(_0x183db5, _0xa20d53) {
      return _0x183db5(_0xa20d53);
    }, 'KGuqD': function(_0x4af399, _0x50b659, _0x1baa93, _0x563750) {
      return _0x4af399(_0x50b659, _0x1baa93, _0x563750);
    }, 'kMHGb': function(_0x35b513, _0x222975) {
      return _0x35b513(_0x222975);
    }, 'CnFNm': function(_0x221e88, _0x36c133) {
      return _0x221e88(_0x36c133);
    }, 'oBRuW': function(_0x5c31b4) {
      return _0x5c31b4();
    }, 'socBP': function(_0x54d016) {
      return _0x54d016();
    }, 'nbMyC': function(_0x13e265, _0x4211b9) {
      return _0x13e265(_0x4211b9);
    }, 'lZhNF': function(_0x4ca094, _0x5d7278) {
      return _0x4ca094(_0x5d7278);
    }, 'VRehb': function(_0x16fb08, _0x540305) {
      return _0x16fb08 !== _0x540305;
    }, 'hMXuZ': function(_0x4be474, _0x37aaf8) {
      return _0x4be474(_0x37aaf8);
    }, 'PTSHT': function(_0x51c4a6, _0x1868a8) {
      return _0x51c4a6(_0x1868a8);
    }, 'BkPCl': function(_0x132dd3, _0x2d77f9) {
      return _0x132dd3(_0x2d77f9);
    }, 'blduB': function(_0x2ae272, _0x53681e) {
      return _0x2ae272(_0x53681e);
    }, 'BxFCC': function(_0x3d5ae3, _0x21ca88) {
      return _0x3d5ae3(_0x21ca88);
    }, 'iqwYj': function(_0x556d89, _0x40f463) {
      return _0x556d89(_0x40f463);
    }, 'mIjKY': function(_0x1b107b, _0x4fcd61) {
      return _0x1b107b(_0x4fcd61);
    }, 'obOUL': function(_0x44790d, _0x2a6537) {
      return _0x44790d(_0x2a6537);
    }, 'LLtdJ': function(_0x551cbd, _0x144da6) {
      return _0x551cbd(_0x144da6);
    }, 'VeltK': function(_0x260da7, _0x5c2160) {
      return _0x260da7(_0x5c2160);
    }, 'fXjsJ': function(_0x26fba5, _0x524c78) {
      return _0x26fba5(_0x524c78);
    }, 'hncVZ': function(_0x48e996, _0x5669ca) {
      return _0x48e996(_0x5669ca);
    }, 'OExqM': function(_0x23fc47, _0x46b9a8) {
      return _0x23fc47(_0x46b9a8);
    }, 'uYvhV': function(_0x5d7649, _0x4f6d37) {
      return _0x5d7649(_0x4f6d37);
    }, 'DxpSW': function(_0x10b47c, _0x2ab5dc) {
      return _0x10b47c(_0x2ab5dc);
    }, 'rYUSL': function(_0x4adf24, _0x4ed8c3) {
      return _0x4adf24(_0x4ed8c3);
    }, 'sQJVZ': function(_0x5753d7, _0x512b59) {
      return _0x5753d7(_0x512b59);
    }, 'UwMai': function(_0x179ce7, _0x48c5e4) {
      return _0x179ce7(_0x48c5e4);
    }, 'GVooR': function(_0x5a29a7, _0x43f1b0) {
      return _0x5a29a7(_0x43f1b0);
    }, 'lRzto': function(_0x3f8081, _0x5a4810) {
      return _0x3f8081(_0x5a4810);
    }, 'nUqmJ': function(_0x5c47c3, _0x558d49) {
      return _0x5c47c3(_0x558d49);
    }
  };
  let _0x15bd9a = _0x3137c3 => document['getElementBy' + 'Id'](_0x3137c3), _0x2a286f = new Map();
  function _0x3b4e60(_0x9fd1ae) {
    if (_0x2a286f['has'](_0x9fd1ae)) return _0x2a286f['get'](_0x9fd1ae);
    let _0x1165d9 = '<i data-luci' + 'de="' + _0x9fd1ae + '"></i>';
    try {
      let _0x278123 = _0x9fd1ae['replace'](/(^|-)([a-z0-9])/g, (_0x3603a0, _0x5b64b5, _0x229eee) => _0x229eee['toUpperCase']()), _0x4479a9 = window['lucide']?.['icons']?.[_0x278123];
      if (_0x4479a9 && window['lucide']['createElemen' + 't']) {
        let _0x47492c = window['lucide']['createElemen' + 't'](_0x4479a9);
        _0x47492c['setAttribute']('class', 'lucide lucid' + 'e-' + _0x9fd1ae), _0x1165d9 = _0x47492c['outerHTML'], _0x2a286f['set'](_0x9fd1ae, _0x1165d9);
      }
    } catch {}return _0x1165d9;
  }
  let _0x3c05e2 = 0x500000;
  function _0x37b0a4(_0x17e1ac) {
    if (/^dm-\d+-\d+$/['test'](_0x17e1ac)) {
      let _0x2d8617 = _0x23f951['get'](_0x17e1ac);
      return!!(_0x2d8617?.['isFriend'] || _0x2d8617?.['bot']);
    }
    if (/^gdm-\d+$/['test'](_0x17e1ac)) return _0x367405['has'](_0x17e1ac);
    /^fp-\d+$/['test'](_0x17e1ac) && (_0x17e1ac = _0x5d0941['get'](_0x17e1ac)?.['forum']);
    let _0x2d4e0f = _0x1a9daf[_0x17e1ac], _0xba7146 = _0x2d4e0f?.['post_perm'] || 0x0;
    return!(_0xba7146 && !(_0x581f5c && _0x581f5c['role'] && _0xc2bf1f['JMhUZ'](_0x581f5c['role']['permissions'], _0xba7146)) || _0x2d4e0f?.['post_role'] && _0xc2bf1f['LMxra'](_0x581f5c?.['role']?.['position'] ?? 0x0, _0x2d4e0f['post_role']['position']));
  }
  function _0x9d0eba(_0xe05835) {
    if (_0xe05835?.['avatar_image']) return '/api/chat/av' + 'atars/' + _0xc2bf1f['OkiTt'](encodeURIComponent, _0xe05835['avatar_image']);
    let _0x56c500 = _0xe05835?.['avatar_style'] || 'blobs', _0x4c27b6 = _0xe05835?.['avatar_seed'] || _0xe05835?.['username'] || '';
    return 'https://api.' + 'dicebear.com' + '/10.x/' + _0x56c500 + '/svg?seed=' + encodeURIComponent(_0x4c27b6);
  }
  function _0x2343ab(_0x3c248e) {
    let _0xfb5ffa = 0x0;
    for (let _0x305a8e = 0x0; _0x305a8e < _0x3c248e['length']; _0x305a8e++) _0xfb5ffa = _0xfb5ffa * 0x1f + _0x3c248e['charCodeAt'](_0x305a8e) >>> 0x0;
    return 'hsl(' + _0xfb5ffa % 0x168 + ' 70% 72%)';
  }
  function _0x48c5a5(_0xca5337) {
    let _0xb7dec6 = _0xca5337?.['username'] || '?', _0x2bbeca = _0xb7dec6['slice'](0x0, 0x1)['toUpperCase']();
    return '<span\x20class=' + '\x22avatar-clip' + '"><span clas' + 's="avatar-fa' + 'llback" styl' + 'e="backgroun' + 'd:' + _0x2343ab(_0xb7dec6) + '\x22>' + _0x2bbeca + ('</span><img ' + 'class=\x22avata' + 'r-img\x22\x20src=\x22') + _0x9d0eba(_0xca5337) + ('" alt="" loa' + 'ding=\x22lazy\x22\x20' + 'onerror=\x22thi' + 's.remove()">' + '</span>');
  }
  function _0xb225a8(_0x40f1f9) {
    let _0x723800 = _0x48c5a5(_0x40f1f9);
    return _0x40f1f9?.['avatar_decor' + 'ation_url'] ? _0xc2bf1f['uPzxN'](_0x723800, '<img class="' + 'avatar-decor' + 'ation" src="' + _0x40f1f9['avatar_decor' + 'ation_url'] + ('" alt="" loa' + 'ding=\x22lazy\x22\x20' + 'onerror=\x22thi' + 's.remove()">')): _0x723800;
  }
  function _0x44058f(_0x1a5660) {
    return (_0x1a5660?.['display_name'] || '')['trim']() || _0x1a5660?.['username'] || '?';
  }
  function _0x2f6e78(_0x595a76) {
    return _0x595a76 && _0x595a76['color'] ? _0x595a76['color']: '';
  }
  function _0x2809e2(_0x536ab7, _0x27483f, _0x4c8ec2 = null) {
    _0x536ab7['style']['backgroundIm' + 'age'] = '', _0x536ab7['style']['webkitBackgr' + 'oundClip'] = '', _0x536ab7['style']['backgroundCl' + 'ip'] = '', _0x536ab7['style']['webkitTextFi' + 'llColor'] = '';
    let _0x159a36 = _0x4c8ec2?.['color'] || _0x4c8ec2?.['gradient'];
    _0x536ab7['style']['color'] = _0x4c8ec2?.['color'] || _0x2f6e78(_0x27483f) || '';
    let _0x49f90c = _0x4c8ec2?.['gradient'] || (_0xc2bf1f['MaIWn'](!_0x159a36, _0x27483f) && _0x27483f['color'] && _0x27483f['color2'] ? [_0x27483f['color'], _0x27483f['color2']]: null);
    _0x49f90c && (_0x536ab7['style']['backgroundIm' + 'age'] = 'linear-gradi' + 'ent(90deg, ' + _0x49f90c['join'](',\x20') + ')', _0x536ab7['style']['webkitBackgr' + 'oundClip'] = 'text', _0x536ab7['style']['backgroundCl' + 'ip'] = 'text', _0x536ab7['style']['webkitTextFi' + 'llColor'] = 'transparent'), _0xc2bf1f['xOlBT'](_0x597fa8, _0x536ab7, _0x4c8ec2, _0xc2bf1f['sMOWd'](_0x592ec1, _0x49f90c, _0x536ab7['style']['color']), _0x49f90c ? _0x49f90c[0x0]: _0x536ab7['style']['color']);
  }
  function _0x5e9269(_0x284d09) {
    let _0x57fbb = _0x284d09['querySelecto' + 'r']('.modal-card');
    function _0x4945ed() {
      _0x57fbb['classList']['remove']('closing'), _0x284d09['classList']['remove']('closing'), _0x284d09['hidden'] = !0x1, _0xb08361['classList']['add']('modal-open');
    }
    function _0x57d897() {
      if (_0x284d09['hidden']) return;
      _0x57fbb['classList']['add']('closing'), _0x284d09['classList']['add']('closing'), _0xb08361['classList']['remove']('modal-open');
      let _0x44069e = !0x1, _0x193756 = () => {
        _0x44069e || (_0x44069e = !0x0, _0x284d09['hidden'] = !0x0, _0x57fbb['classList']['remove']('closing'), _0x284d09['classList']['remove']('closing'));
      };
      _0x57fbb['addEventList' + 'ener']('animationend', _0x193756, {
        'once': !0x0
      }), setTimeout(_0x193756, 0xc8);
    }
    return _0x284d09['addEventList' + 'ener']('click', _0x40f391 => {
      _0x40f391['target'] === _0x284d09 && _0xc2bf1f['YHdmb'](_0x57d897);
    }), {
      'overlay': _0x284d09, 'card': _0x57fbb, 'open': _0x4945ed, 'close': _0x57d897
    };
  }
  let _0x27b192 = Ue({
    '$': _0x15bd9a, 'modal': _0x5e9269(_0x15bd9a('activity-mod' + 'al')), 'pageVisible': Ie, 'showError': _0x1249c6 => _0x227489(_0x1249c6), 'meId': () => _0x581f5c?.['id'], 'channel': () => _0x5dbbb2, 'sent': () => _0x5cb640?.()
  });
  function _0x5f96ff() {
    try {
      let _0x419ab3 = window['top']['__achromaShe' + 'll'];
      if (_0x419ab3) {
        _0x419ab3['openLocalPag' + 'e']({
          'pageUrl': 'pages/accoun' + 't.html', 'label': 'Account', 'icon': 'user', 'displayUrl': 'app://accoun' + 't'
        });
        return;
      }
    } catch {}location['href'] = 'account.html';
  }
  _0x15bd9a('auth-open-ac' + 'count')['addEventList' + 'ener']('click', _0x5f96ff);
  function _0x25ac95() {
    try {
      window['top']['achromaSync']?.['refresh']();
    } catch {}
  }
  let _0x5e3477 = 'BroadcastCha' + 'nnel' in window ? new BroadcastChannel('a1'): null, _0xda9e45 = _0x15bd9a('auth-screen'), _0xb08361 = _0x15bd9a('chat-room'), _0x257866 = _0x15bd9a('room-message' + 's'), _0x48ed4a = _0x15bd9a('room-empty'), _0x18f495 = _0x15bd9a('room-input'), _0x53cb0b = _0x15bd9a('room-send'), _0x31e8cc = _0x15bd9a('room-me'), _0x4ece33 = _0x15bd9a('room-error'), _0x2a81ec = _0x15bd9a('room-icon'), _0x281f88 = _0x15bd9a('room-title'), _0x5990f4 = _0x15bd9a('room-sub'), _0x2a3afd = _0x15bd9a('room-compose' + 'r'), _0x147268 = 0x1900000, _0x5b91e8 = _0x15bd9a('attach-btn'), _0x1c57dc = _0x15bd9a('attach-input'), _0x165c73 = _0x15bd9a('attach-bar'), _0x46a34b = _0x15bd9a('attach-bar-t' + 'ext'), _0x3c431f = null, _0x3ae013 = _0x15bd9a('room-readonl' + 'y-note'), _0x189d64 = _0x15bd9a('sidebar-avat' + 'ar'), _0x200272 = _0x15bd9a('signout-btn'), _0x5332e4 = document['querySelecto' + 'rAll']('.channel-row'), _0x192553 = _0x15bd9a('members-head' + 'ing'), _0x2c9418 = _0x15bd9a('members-list'), _0x1a9daf = {
    'general': {
      'name': 'general', 'sub': 'Chat with ev' + 'erybody', 'icon': 'hash', 'post_perm': 0x0
    }, 'announcements': {
      'name': 'announcement' + 's', 'sub': 'Get announce' + 'ments\x20for\x20Ac' + 'hroma', 'icon': 'megaphone', 'post_perm': 0x4
    }, 'random': {
      'name': 'random', 'sub': 'Anything goe' + 's.', 'icon': 'hash', 'post_perm': 0x0
    }, 'support': {
      'name': 'support', 'sub': 'Ask\x20for\x20help' + ' here.', 'icon': 'hash', 'post_perm': 0x0
    }
  }, _0x8a4af9 = 'general';
  function _0x486488(_0x3a037e) {
    let _0x2e6ef7 = String(_0x3a037e || '')['toLowerCase']();
    if (_0x1a9daf[_0x2e6ef7]) return _0x2e6ef7;
    for (let[_0x1ecaa7, _0x119b92]of Object['entries'](_0x1a9daf)) if (String(_0x119b92['name'] || '')['toLowerCase']() === _0x2e6ef7) return _0x1ecaa7;
    return null;
  }
  let _0x23f951 = new Map(), _0x367405 = new Map(), _0x1dc9ed = _0x4709bf => /^dm-\d+-\d+$/['test'](_0x4709bf) || /^gdm-\d+$/['test'](_0x4709bf), _0x166c4c = _0x8e5a29 => /^gdm-\d+$/['test'](_0x8e5a29), _0x5bded3 = _0x401a2a => _0x1a9daf[_0x401a2a]?.['kind'] === 'voice', _0x575ffa = _0x208fb7 => _0x1a9daf[_0x208fb7]?.['kind'] === 'forum', _0x50b1e6 = _0x7e1a0e => /^fp-\d+$/['test'](_0x7e1a0e), _0x5d0941 = new Map(), _0x27bc5c = {
    'lists': new Map(), 'filter': 'all', 'loadedAt': 0x0
  };
  function _0xe88f30(_0x4c3c82) {
    return _0x581f5c['id'] < _0x4c3c82 ? 'dm-' + _0x581f5c['id'] + '-' + _0x4c3c82: 'dm-' + _0x4c3c82 + '-' + _0x581f5c['id'];
  }
  function _0x4c8a3c(_0x4c62f9) {
    if (_0x1a9daf[_0x4c62f9]) return _0x1a9daf[_0x4c62f9];
    if (_0xc2bf1f['yMTWd'](_0x50b1e6, _0x4c62f9)) {
      let _0x29a18a = _0x5d0941['get'](_0x4c62f9), _0x516400 = _0x29a18a ? _0x1a9daf[_0x29a18a['forum']]: null;
      return {
        'name': _0x29a18a ? _0x29a18a['title']: 'Post', 'sub': _0x516400 ? 'in #' + _0x516400['name']: '', 'icon': 'message-squa' + 're', 'post': _0x29a18a, 'slowmode': _0x516400?.['slowmode'] || 0x0
      };
    }
    if (_0xc2bf1f['vbjNq'](_0x166c4c, _0x4c62f9)) {
      let _0x2397a1 = _0x367405['get'](_0x4c62f9);
      return {
        'name': _0x2397a1 ? _0x2397a1['display_name']: 'Group', 'sub': _0x2397a1 ? _0x2397a1['members']['length'] + ' members': '', 'icon': 'users', 'dm': !0x0, 'group': _0x2397a1
      };
    }
    let _0x144f6d = _0x23f951['get'](_0x4c62f9);
    return {
      'name': _0x144f6d ? _0xc2bf1f['XKxzN'](_0x44058f, _0x144f6d): 'Direct messa' + 'ge', 'sub': _0x144f6d ? '@' + _0x144f6d['username']: '', 'icon': 'at-sign', 'dm': !0x0, 'user': _0x144f6d
    };
  }
  let _0x581f5c = null, _0x374d21 = 0x0, _0x4e08e5 = null, _0x201eef = !0x1, _0x2f9f38 = null, _0x32d00f = 0x0;
  function _0x4a924d(_0x3d408f) {
    return _0x581f5c ? _0x3d408f['user_id'] === _0x581f5c['id'] || !!(_0x581f5c['role'] && _0x581f5c['role']['permissions'] & 0x1): !0x1;
  }
  function _0x463b6a(_0xdb7d2f) {
    let _0x4a123e = _0x4c8a3c(_0xdb7d2f);
    _0x2a81ec['innerHTML'] = '<i\x20data-luci' + 'de="' + _0x4a123e['icon'] + '"></i>', _0x281f88['textContent'] = _0x4a123e['name'], _0x5990f4['textContent'] = _0x4a123e['sub'], document['querySelecto' + 'rAll']('.channel-row' + '[data-channe' + 'l]')['forEach'](_0xae6f11 => _0xae6f11['classList']['toggle']('current', _0xae6f11['dataset']['channel'] === _0xdb7d2f));
    let _0x346d91 = !_0x4a123e['dm'] && _0x4a123e['slowmode'] && !(_0x581f5c?.['role'] && _0x581f5c['role']['permissions'] & 0x21);
    _0x18f495['placeholder'] = (_0x4a123e['post'] ? 'Reply to thi' + 's\x20post': _0x4a123e['group'] ? 'Message ' + _0x4a123e['name']: _0x4a123e['dm'] ? 'Message\x20@' + (_0x4a123e['user']?.['username'] || ''): 'Message\x20#' + _0x4a123e['name']) + (_0x346d91 ? ' · slowmode ' + _0x1a781b(_0x4a123e['slowmode']): ''), _0x4fda30(_0xdb7d2f);
    let _0x299c9e = _0x15bd9a('room-group-b' + 'tn');
    _0x299c9e['hidden'] = !_0x4a123e['group'], _0x4a123e['group'] && (_0x15bd9a('room-group-c' + 'ount')['textContent'] = String(_0x4a123e['group']['members']['length'])), _0x15bd9a('room-main')['classList']['toggle']('voice-room', _0x5bded3(_0xdb7d2f)), _0x350ba4(_0xdb7d2f), _0xfcb35c(), _0x37b093();
  }
  function _0x4fda30(_0x52853b) {
    let _0x2fa075 = _0x1b71bc(), _0x273c26 = !_0x2fa075 && _0x37b0a4(_0x52853b);
    _0x2a3afd['hidden'] = !_0x273c26, _0x3ae013['hidden'] = _0x273c26, _0x5f1ee7(), _0x15bd9a('room-readonl' + 'y-text')['textContent'] = _0x2fa075 ? _0x3db029(_0x2fa075): _0x166c4c(_0x52853b) ? 'You\'re not i' + 'n this group' + '.': _0x1dc9ed(_0x52853b) ? 'You can only' + ' message fri' + 'ends.': _0x1a9daf[_0x52853b]?.['post_role'] ? 'Only ' + _0x1a9daf[_0x52853b]['post_role']['name'] + (' and above c' + 'an post in t' + 'his channel.'): 'Only staff c' + 'an\x20post\x20in\x20t' + 'his\x20channel.', _0x273c26 || (_0x32e7b2(), _0x40cae7());
  }
  let _0x5c02aa = null, _0x10137f = null, _0x351a27 = new Set();
  function _0x1a781b(_0xf644db) {
    return _0xc2bf1f['LMxra'](_0xf644db, 0x3c) ? _0xf644db + 's': _0xf644db < 0xe10 ? Math['round'](_0xf644db / 0x3c) + 'm': Math['round'](_0xf644db / 0xe10) + 'h';
  }
  function _0x1b71bc() {
    return _0x5c02aa && _0x5c02aa['until'] > Date['now']() ? _0x5c02aa: null;
  }
  function _0x2c15c9(_0xb07102) {
    let _0x2a60ed = new Date(_0xb07102), _0x4825d8 = _0x2a60ed['toDateString']() === new Date()['toDateString'](), _0x406bb6 = _0x2a60ed['toLocaleTime' + 'String']([], {
      'hour': 'numeric', 'minute': '2-digit'
    });
    return _0x4825d8 ? _0x406bb6: _0x2a60ed['toLocaleDate' + 'String']([], {
      'weekday': 'short', 'day': 'numeric', 'month': 'short'
    }) + ',\x20' + _0x406bb6;
  }
  function _0x3db029(_0x267b9a) {
    let _0x27112e = _0x267b9a['indefinite'] ? 'You have bee' + 'n muted by s' + 'taff': 'You\'re timed' + ' out until ' + _0x2c15c9(_0x267b9a['until']);
    return _0x267b9a['reason'] ? _0x27112e + ':\x20' + _0x267b9a['reason']: _0x27112e + '.';
  }
  function _0x1693be(_0x307c1c, _0x5e927d) {
    let _0x148b10 = JSON['stringify'](_0x5c02aa);
    _0x5c02aa = _0x307c1c || null, _0xc2bf1f['nXKQt'](JSON['stringify'](_0x5c02aa), _0x148b10) && (_0x4fda30(_0x5dbbb2), clearTimeout(_0x10137f), _0x5c02aa && !_0x5c02aa['indefinite'] && (_0x10137f = _0xc2bf1f['sMOWd'](setTimeout, () => _0x4fda30(_0x5dbbb2), Math['min'](_0x5c02aa['until'] - Date['now']() + 0x1f4, 0x2**0x1f - 0x1)))), Array['isArray'](_0x5e927d) && _0x781766(_0x5e927d);
  }
  let _0x2efa5a = _0x5e9269(_0x15bd9a('warning-moda' + 'l'));
  function _0x781766(_0x3ae140) {
    let _0x4c2019 = _0x3ae140['filter'](_0x738ff6 => !_0x351a27['has'](_0x738ff6['id']));
    if (!_0x4c2019['length']) return;
    _0x4c2019['forEach'](_0x344969 => _0x351a27['add'](_0x344969['id']));
    let _0x5b6dad = _0x15bd9a('warning-list');
    _0x5b6dad['innerHTML'] = _0x3ae140['map'](_0x1178fa => '<p\x20class=\x22wa' + 'rning-reason' + '\x22>' + _0x2b7ff1(_0x1178fa['reason']) + '</p>')['join'](''), _0x15bd9a('warning-titl' + 'e')['textContent'] = _0x3ae140['length'] > 0x1 ? 'You\x27ve\x20recei' + 'ved ' + _0x3ae140['length'] + ' warnings': 'You\x27ve\x20recei' + 'ved a warnin' + 'g', _0x2efa5a['open'](), _0xc2bf1f['pxoJP'](_0x37b093);
  }
  _0x15bd9a('warning-ack')['addEventList' + 'ener']('click', () => {
    _0x2efa5a['close'](), _0xc2bf1f['reYmK'](fetch, '/api/chat/me' + '/warnings/ac' + 'k', {
      'method': 'POST'
    })['catch'](() => {});
  });
  let _0x137779 = _0x15bd9a('typing-line'), _0x2d4473 = _0x15bd9a('typing-text'), _0x52704d = new Map(), _0x4fd11b = null, _0x4e9ab9 = 0x0, _0x5db043 = '';
  function _0x1ed89b() {
    clearTimeout(_0x4fd11b);
    let _0x491552 = Date['now']();
    for (let[_0x4c90d9, _0x5e60ad]of _0x52704d)(_0xc2bf1f['ZyhVz'](_0x5e60ad['until'], _0x491552) || _0x34c068['has'](_0x4c90d9)) && _0x52704d['delete'](_0x4c90d9);
    let _0x20b072 = [..._0x52704d['values']()]['map'](_0x2bd7e0 => '<strong>' + _0x2b7ff1(_0x2bd7e0['name']) + '</strong>');
    if (_0x137779['classList']['toggle']('is-idle', !_0x20b072['length']), !_0x20b072['length']) {
      _0x2d4473['textContent'] = '';
      return;
    }
    _0x2d4473['innerHTML'] = _0x20b072['length'] === 0x1 ? _0x20b072[0x0] + ' is typing…': _0xc2bf1f['voGBR'](_0x20b072['length'], 0x2) ? _0x20b072[0x0] + ' and ' + _0x20b072[0x1] + '\x20are\x20typing…': _0xc2bf1f['voGBR'](_0x20b072['length'], 0x3) ? _0x20b072[0x0] + ',\x20' + _0x20b072[0x1] + '\x20and\x20' + _0x20b072[0x2] + ' are typing…': 'Several peop' + 'le\x20are\x20typin' + 'g…';
    let _0xd08831 = Math['min'](...[..._0x52704d['values']()]['map'](_0x4f536b => _0x4f536b['until']));
    _0x4fd11b = setTimeout(_0x1ed89b, Math['max'](0x32, _0xd08831 - _0x491552));
  }
  function _0x12f46c() {
    _0x52704d['clear'](), _0x1ed89b();
  }
  async function _0x4ea19c(_0xdea334) {
    try {
      let _0x1e0329 = await fetch('/api/chat/ty' + 'ping?channel' + '=' + encodeURIComponent(_0xdea334), {
        'cache': 'no-store'
      });
      if (!_0x1e0329['ok'] || _0xc2bf1f['nXKQt'](_0xdea334, _0x5dbbb2)) return;
      let _0x233381 = await _0x1e0329['json']();
      for (let _0x94b373 of _0x233381['typing'] || []) _0x52704d['set'](_0x94b373['id'], {
        'name': _0xc2bf1f['XKxzN'](_0x44058f, _0x94b373), 'until': _0x94b373['until']
      });
      _0x1ed89b();
    } catch {}
  }
  function _0x269261() {
    if (!_0x5dbbb2 || _0x2afe2e() || _0x18f495['value']['trim']()['startsWith']('/')) return;
    let _0x5ca5fd = Date['now']();
    _0x5db043 === _0x5dbbb2 && _0x5ca5fd - _0x4e9ab9 < 0xbb8 || (_0x4e9ab9 = _0x5ca5fd, _0x5a3612('POST', '/typing', {
      'channel': _0x5dbbb2
    })['catch'](() => {}));
  }
  function _0x3db857(_0x11ae53) {
    if (_0x50b1e6(_0x11ae53) && !_0x5d0941['has'](_0x11ae53)) {
      _0xc2bf1f['XKxzN'](_0x5ceadb, _0x11ae53)['then'](_0xe29a1c => {
        _0xe29a1c && _0x3db857(_0x11ae53);
      });
      return;
    }
    if (_0x1a9daf[_0x11ae53] || _0x1dc9ed(_0x11ae53) || _0x50b1e6(_0x11ae53)) {
      if (_0xc2bf1f['voGBR'](_0x11ae53, _0x5dbbb2)) {
        _0x18f495['focus']();
        return;
      }
      _0x5dbbb2 = _0x11ae53, _0x12f46c(), _0x4e9ab9 = 0x0, _0xc2bf1f['WNzSt'](queueMicrotask, () => {
        _0x38aae8 && _0x5dbbb2 === _0x11ae53 && _0x4ea19c(_0x11ae53);
      }), _0x32e7b2(), _0x489e37(), _0x32d00f = 0x0, _0x463b6a(_0x11ae53), _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x13f117 => _0x13f117['remove']()), _0xc2bf1f['pxoJP'](_0x23f2ae), _0x374d21 = 0x0, _0x2f9f38 = null, _0x48ed4a['hidden'] = !0x0, _0x212bea(), _0x3a7960(), _0x5cb640(!0x0), _0x18f495['focus']();
    }
  }
  _0x5332e4['forEach'](_0x55af48 => _0x55af48['addEventList' + 'ener']('click', () => _0x3db857(_0x55af48['dataset']['channel'])));
  function _0x338c1b() {
    _0x189d64['innerHTML'] = _0xc2bf1f['SQrJy'](_0xb225a8, _0x581f5c), _0x93a36e();
  }
  let _0x47e317 = {
    'online': 'Online', 'away': 'Away', 'dnd': 'Do\x20not\x20distu' + 'rb', 'invisible': 'Invisible'
  };
  function _0x93a36e() {
    let _0x14dada = _0x581f5c?.['presence'] || 'online';
    _0x15bd9a('sidebar-pres' + 'ence')['dataset']['status'] = _0x14dada, _0xc2bf1f['XKxzN'](_0x15bd9a, 'status-curre' + 'nt-dot')['dataset']['status'] = _0x14dada, _0x15bd9a('status-curre' + 'nt-label')['textContent'] = _0x47e317[_0x14dada], _0x15bd9a('sidebar-stat' + 'us')['textContent'] = _0x47e317[_0x14dada], _0x15bd9a('status-card-' + 'text')['textContent'] = _0x581f5c?.['status_text'] || '', _0x15bd9a('status-card-' + 'text')['hidden'] = !_0x581f5c?.['status_text'], _0x15bd9a('sidebar-hand' + 'le')['textContent'] = _0x581f5c ? '@' + _0x581f5c['username']: '', _0x15bd9a('status-text')['value'] = _0x581f5c?.['status_text'] || '', _0x15bd9a('status-optio' + 'ns')['querySelecto' + 'rAll']('button[data-' + 'status]')['forEach'](_0x3c564d => _0x3c564d['setAttribute']('aria-checked', String(_0x3c564d['dataset']['status'] === _0x14dada)));
  }
  function _0x5b7efe() {
    _0x15bd9a('status-card-' + 'avatar')['innerHTML'] = _0xc2bf1f['SYFbP'](_0xb225a8, _0x581f5c), _0xc2bf1f['OkiTt'](_0x15bd9a, 'status-card-' + 'name')['textContent'] = _0x44058f(_0x581f5c), _0x15bd9a('status-card-' + 'handle')['textContent'] = '@' + _0x581f5c['username'];
    let _0xa3a49 = _0x15bd9a('status-banne' + 'r-img');
    _0xa3a49['hidden'] = !_0x581f5c['banner_image'], _0x581f5c['banner_image'] && (_0xa3a49['src'] = '/api/chat/av' + 'atars/' + _0xc2bf1f['XKxzN'](encodeURIComponent, _0x581f5c['banner_image']));
    let _0x13fe62 = _0xc2bf1f['dunpf'](_0x15bd9a, 'status-banne' + 'r');
    _0x13fe62['style']['background'] = _0x581f5c['banner'] || '#000000', _0x581f5c['banner'] || st(_0x9d0eba(_0x581f5c), _0x581f5c['username'])['then'](_0x2673cd => {
      _0x13fe62['style']['background'] = _0x2673cd;
    });
  }
  function _0x34898e() {
    _0xc2bf1f['pHPxM'](_0x15bd9a, 'status-menu')['hidden'] = !0x0, _0x15bd9a('status-optio' + 'ns')['hidden'] = !0x0, _0x15bd9a('status-curre' + 'nt')['setAttribute']('aria-expande' + 'd', 'false'), _0x15bd9a('profile-self' + '-btn')['setAttribute']('aria-expande' + 'd', 'false');
  }
  async function _0xfc3dbd(_0x281e8b) {
    let _0x172d31 = await _0xc2bf1f['sMOWd'](fetch, '/api/chat/me', {
      'method': 'PATCH', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0x281e8b)
    })['catch'](() => null), _0x512d38 = _0x172d31 ? await _0x172d31['json']()['catch'](() => ({})): {};
    if (!_0x172d31 || !_0x172d31['ok']) {
      _0x227489(_0x512d38['error'] || 'That\x20didn’t\x20' + 'save.'), _0x93a36e();
      return;
    }
    _0x581f5c['presence'] = _0x512d38['user']['presence'], _0x581f5c['status_text'] = _0x512d38['user']['status_text'], _0xc2bf1f['XtWSH'](_0x93a36e);
  }
  Object['entries'](_0x47e317)['forEach'](([_0x1852d0, _0x46e1f3]) => {
    let _0x1377a5 = document['createElemen' + 't']('button');
    _0x1377a5['type'] = 'button', _0x1377a5['className'] = 'status-menu-' + 'item', _0x1377a5['setAttribute']('role', 'radio'), _0x1377a5['dataset']['status'] = _0x1852d0, _0x1377a5['innerHTML'] = '<span\x20class=' + '"status-dot"' + ' data-status' + '=\x22' + _0x1852d0 + '"></span>' + _0x46e1f3, _0x1377a5['addEventList' + 'ener']('click', () => {
      _0xfc3dbd({
        'status': _0x1852d0
      }), _0x34898e();
    }), _0x15bd9a('status-optio' + 'ns')['appendChild'](_0x1377a5);
  }), _0x15bd9a('status-curre' + 'nt')['addEventList' + 'ener']('click', () => {
    let _0x204837 = _0x15bd9a('status-optio' + 'ns')['hidden'];
    _0x15bd9a('status-optio' + 'ns')['hidden'] = !_0x204837, _0xc2bf1f['yMTWd'](_0x15bd9a, 'status-curre' + 'nt')['setAttribute']('aria-expande' + 'd', String(_0x204837));
  }), _0x15bd9a('status-text')['addEventList' + 'ener']('keydown', _0x339659 => {
    _0x339659['key'] === 'Enter' ? (_0x339659['preventDefau' + 'lt'](), _0x339659['target']['blur'](), _0x34898e()): _0x339659['key'] === 'Escape' && _0x34898e();
  }), _0xc2bf1f['CHKFr'](_0x15bd9a, 'status-text')['addEventList' + 'ener']('change', _0x2847f0 => _0xfc3dbd({
    'status_text': _0x2847f0['target']['value']
  })), _0x15bd9a('status-profi' + 'le')['addEventList' + 'ener']('click', () => {
    _0xc2bf1f['YBcqz'](_0x34898e), _0xc2bf1f['vbjNq'](_0x4e80dc, _0x581f5c && _0x581f5c['id']);
  }), document['addEventList' + 'ener']('pointerdown', _0x5384bf => {
    !_0x15bd9a('status-menu')['hidden'] && !_0x5384bf['target']['closest']('#status-menu' + ', #profile-s' + 'elf-btn') && _0xc2bf1f['GErBN'](_0x34898e);
  });
  let _0x5c5409 = _0x15bd9a('channel-grou' + 'ps'), _0x3330d5 = null, _0x74c888 = null, _0x1bd630 = ['hash', 'megaphone', 'message-circ' + 'le', 'gamepad-2', 'help-circle', 'image', 'music', 'code', 'star', 'book-open', 'volume-2', 'headphones', 'mic', 'messages-squ' + 'are', 'bug'];
  function _0x2b7ff1(_0x3a793b) {
    return String(_0x3a793b)['replace'](/[&<>"']/g, _0x53a08b => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '\x22': '&quot;', '\x27': '&#39;'
    }
    [_0x53a08b]));
  }
  function _0x141b45(_0x5371ab) {
    if (!_0x5371ab || !Array['isArray'](_0x5371ab['channels'])) return;
    _0x3330d5 = _0x5371ab;
    let _0x56718c = {};
    _0x5371ab['channels']['forEach'](_0x1557f6 => {
      _0x56718c[_0x1557f6['id']] = {
        'name': _0x1557f6['name'], 'sub': _0x1557f6['topic'] || '', 'icon': _0x1557f6['icon'] || 'hash', 'post_perm': _0x1557f6['post_perm'] || 0x0, 'post_role': _0x1557f6['post_role'] || null, 'slowmode': _0x1557f6['slowmode'] || 0x0, 'category_id': _0x1557f6['category_id'], 'kind': _0x1557f6['kind'] || 'text', 'bot_off': !!_0x1557f6['bot_off']
      };
    }), _0x1a9daf = _0x56718c, _0x54492b(), !_0x1a9daf[_0x5dbbb2] && !_0x1dc9ed(_0x5dbbb2) && !_0x50b1e6(_0x5dbbb2) ? _0x3db857(_0x8a4af9): _0x463b6a(_0x5dbbb2), _0x4d75f4();
  }
  function _0x54492b() {
    if (!_0x3330d5) return;
    let _0xe96539 = !!_0x3330d5['can_manage'], _0x57fdfb = [{
      'id': null, 'name': ''
    }, ..._0x3330d5['categories']]['map'](_0x33df07 => {
      let _0x2209c6 = _0x3330d5['channels']['filter'](_0x1dc671 => (_0x1dc671['category_id'] ?? null) === _0x33df07['id']);
      return _0x33df07['id'] === null && !_0x2209c6['length'] ? '': '<div\x20class=\x22' + 'channel-grou' + 'p">' + (_0x33df07['id'] === null ? '': '\n        <di' + 'v class="cha' + 'nnel-group-l' + 'abel">\n     ' + '\x20\x20\x20\x20\x20<span>' + _0xc2bf1f['dunpf'](_0x2b7ff1, _0x33df07['name']) + ('</span>\x0a\x20\x20\x20\x20' + '\x20\x20\x20\x20\x20\x20') + (_0xe96539 ? '<span\x20class=' + '"cg-tools">\n' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + '<button type' + '="button" cl' + 'ass=\x22cg-btn\x22' + ' data-act="e' + 'dit-category' + '" data-id="' + _0x33df07['id'] + ('" title="Edi' + 't category" ' + 'aria-label="' + 'Edit categor' + 'y\x20') + _0x2b7ff1(_0x33df07['name']) + ('"><i data-lu' + 'cide="pencil' + '\x22></i></butt' + 'on>\x0a\x20\x20\x20\x20\x20\x20\x20\x20' + '\x20\x20\x20\x20<button\x20' + 'type="button' + '\x22\x20class=\x22cg-' + 'btn\x22\x20data-ac' + 't="add-chann' + 'el" data-id=' + '\x22') + _0x33df07['id'] + ('" title="Cre' + 'ate channel"' + ' aria-label=' + '\x22Create\x20a\x20ch' + 'annel\x20in\x20') + _0x2b7ff1(_0x33df07['name']) + ('"><i data-lu' + 'cide="plus">' + '</i></button' + '>\n          ' + '</span>'): '') + ('\n        </d' + 'iv>')) + ('<div class="' + 'channel-list' + '\x22>') + _0x2209c6['map'](_0x33da6d => '\n        <bu' + 'tton type="b' + 'utton\x22\x20class' + '="channel-ro' + 'w" data-chan' + 'nel="' + _0x2b7ff1(_0x33da6d['id']) + ('\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20' + ' <span class' + '="channel-it' + 'em"><i data-' + 'lucide="') + _0x2b7ff1(_0x33da6d['icon'] || 'hash') + ('"></i><span ' + 'class=\x22chann' + 'el-name">') + _0x2b7ff1(_0x33da6d['name']) + ('</span></spa' + 'n>\n         ' + '\x20') + (_0xe96539 ? '<span\x20class=' + '"channel-edi' + 't\x22\x20data-act=' + '"edit-channe' + 'l" data-id="' + _0x2b7ff1(_0x33da6d['id']) + ('\x22\x20role=\x22butt' + 'on\x22\x20tabindex' + '=\x220\x22\x20title=\x22' + 'Edit\x20channel' + '" aria-label' + '="Edit #') + _0x2b7ff1(_0x33da6d['name']) + ('"><i data-lu' + 'cide="settin' + 'gs\x22></i></sp' + 'an>'): '') + ('\n        </b' + 'utton>'))['join']('') + '</div></div>';
    })['join']('');
    _0x5c5409['innerHTML'] = _0x57fdfb + (_0xe96539 ? '<button type' + '="button" cl' + 'ass="cg-add-' + 'category" da' + 'ta-act="add-' + 'category"><i' + '\x20data-lucide' + '="folder-plu' + 's\x22></i>Add\x20c' + 'ategory</but' + 'ton>': ''), document['querySelecto' + 'rAll']('#channel-gro' + 'ups .channel' + '-row[data-ch' + 'annel]')['forEach'](_0x568135 => _0x568135['classList']['toggle']('current', _0x568135['dataset']['channel'] === _0x5dbbb2)), _0x656a70(), _0xc2bf1f['ZHCTs'](_0x37b093);
  }
  async function _0x1023f5() {
    try {
      let _0x1aba3a = await fetch('/api/chat/ch' + 'annels', {
        'cache': 'no-store'
      });
      _0x1aba3a['ok'] && _0x141b45(await _0x1aba3a['json']());
    } catch {}
  }
  _0x5c5409['addEventList' + 'ener']('click', _0x43494d => {
    let _0x26190c = _0x43494d['target']['closest']('[data-act]');
    if (_0x26190c) {
      _0x43494d['stopPropagat' + 'ion']();
      let _0x95d2e7 = _0x26190c['dataset']['id'];
      _0xc2bf1f['voGBR'](_0x26190c['dataset']['act'], 'edit-channel') ? _0x5dcd5f({
        'mode': 'edit-channel', 'id': _0x95d2e7
      }): _0x26190c['dataset']['act'] === 'add-channel' ? _0xc2bf1f['SQrJy'](_0x5dcd5f, {
        'mode': 'create-chann' + 'el', 'categoryId': Number(_0x95d2e7)
      }): _0x26190c['dataset']['act'] === 'edit-categor' + 'y' ? _0x5dcd5f({
        'mode': 'edit-categor' + 'y', 'id': Number(_0x95d2e7)
      }): _0x26190c['dataset']['act'] === 'add-category' && _0xc2bf1f['dunpf'](_0x5dcd5f, {
        'mode': 'create-categ' + 'ory'
      });
      return;
    }
    let _0x26cdfb = _0x43494d['target']['closest']('.channel-row' + '[data-channe' + 'l]');
    _0x26cdfb && _0x3db857(_0x26cdfb['dataset']['channel']);
  });
  let _0x58a1db = _0x5e9269(_0xc2bf1f['uQOkI'](_0x15bd9a, 'channel-moda' + 'l')), _0x41e0fe = {
    'title': _0x15bd9a('cm-title'), 'name': _0x15bd9a('cm-name'), 'topic': _0x15bd9a('cm-topic'), 'category': _0x15bd9a('cm-category'), 'icons': _0xc2bf1f['NWnXN'](_0x15bd9a, 'cm-icons'), 'post': _0x15bd9a('cm-post'), 'error': _0x15bd9a('cm-error'), 'del': _0x15bd9a('cm-delete'), 'save': _0x15bd9a('cm-save'), 'up': _0x15bd9a('cm-up'), 'down': _0xc2bf1f['hMXuZ'](_0x15bd9a, 'cm-down'), 'topicWrap': _0x15bd9a('cm-topic-wra' + 'p'), 'categoryWrap': _0xc2bf1f['PTSHT'](_0x15bd9a, 'cm-category-' + 'wrap'), 'iconWrap': _0x15bd9a('cm-icon-wrap'), 'postWrap': _0x15bd9a('cm-post-wrap'), 'moveWrap': _0x15bd9a('cm-move-wrap'), 'slow': _0x15bd9a('cm-slowmode'), 'slowWrap': _0x15bd9a('cm-slow-wrap'), 'bot': _0x15bd9a('cm-bot'), 'botWrap': _0x15bd9a('cm-bot-wrap'), 'kindWrap': _0x15bd9a('cm-kind-wrap'), 'kindToggle': _0xc2bf1f['NdmMt'](_0x15bd9a, 'cm-kind')
  };
  _0x41e0fe['kindToggle']['addEventList' + 'ener']('click', _0x52c115 => {
    let _0x160714 = _0x52c115['target']['closest']('.cm-kind-opt' + 'ion');
    if (!_0x160714 || _0x160714['dataset']['kind'] === _0x5e909c) return;
    let _0x55e285 = {
      'text': 'hash', 'voice': 'volume-2', 'forum': 'messages-squ' + 'are'
    }, _0x52815e = _0x55e285[_0x5e909c];
    _0x5e909c = _0x160714['dataset']['kind'], _0xc2bf1f['JHaUP'](_0x1cc6a4, _0x52815e) && (_0x1cc6a4 = _0x55e285[_0x5e909c] || 'hash', _0x55ea1b(), _0x37b093()), _0x321d5c();
  });
  let _0x365532 = [0x0, 0x5, 0xa, 0xf, 0x1e, 0x3c, 0x78, 0x12c, 0x258, 0x384, 0x708, 0xe10, 0x1c20, 0x5460];
  _0x41e0fe['slow']['innerHTML'] = _0x365532['map'](_0x70471f => '<option valu' + 'e="' + _0x70471f + '\x22>' + (_0x70471f ? _0x1a781b(_0x70471f): 'Off') + '</option>')['join']('');
  let _0x47ddbd = null, _0x1cc6a4 = 'hash', _0x5e909c = 'text';
  function _0x321d5c() {
    _0x41e0fe['kindToggle']['dataset']['mode'] = _0x5e909c, _0x41e0fe['kindToggle']['querySelecto' + 'rAll']('.cm-kind-opt' + 'ion')['forEach'](_0x478c7f => _0x478c7f['classList']['toggle']('selected', _0x478c7f['dataset']['kind'] === _0x5e909c)), _0x41e0fe['postWrap']['hidden'] = !0x1, _0x15bd9a('cm-post-labe' + 'l')['textContent'] = _0x5e909c === 'voice' ? 'Who can spea' + 'k': 'Who\x20can\x20post', _0x15bd9a('cm-post-hint')['textContent'] = _0x5e909c === 'voice' ? 'Everyone can' + ' still join ' + 'and\x20listen.': 'Everyone\x20can' + ' still read ' + 'it.', _0x41e0fe['slowWrap']['hidden'] = _0x5e909c === 'voice', _0x41e0fe['botWrap']['hidden'] = _0x5e909c === 'voice', _0x41e0fe['name']['placeholder'] = _0x5e909c === 'voice' ? 'hangout': _0x5e909c === 'forum' ? 'bug-reports': 'new-channel';
  }
  let _0x2eb75b = _0x41e0fe['postWrap']['querySelecto' + 'r']('.cm-hint');
  function _0x4ed3d5() {
    _0x2eb75b && (_0x2eb75b['hidden'] = !_0x41e0fe['post']['value']);
  }
  _0x41e0fe['post']['addEventList' + 'ener']('change', _0x4ed3d5);
  function _0x5ed7cf(_0x4f92a7) {
    _0x41e0fe['error']['textContent'] = _0x4f92a7 || '', _0x41e0fe['error']['hidden'] = !_0x4f92a7;
  }
  function _0x55ea1b() {
    _0x41e0fe['icons']['innerHTML'] = _0x1bd630['map'](_0x1ef7a3 => '<button\x20type' + '=\x22button\x22\x20cl' + 'ass=\x22cm-icon' + (_0x1ef7a3 === _0x1cc6a4 ? '\x20selected': '') + ('" data-icon=' + '\x22') + _0x1ef7a3 + ('" aria-label' + '=\x22') + _0x1ef7a3 + ('"><i data-lu' + 'cide=\x22') + _0x1ef7a3 + ('"></i></butt' + 'on>'))['join'](''), _0x37b093();
  }
  _0x41e0fe['icons']['addEventList' + 'ener']('click', _0x551f57 => {
    let _0xc7919b = _0x551f57['target']['closest']('[data-icon]');
    _0xc7919b && (_0x1cc6a4 = _0xc7919b['dataset']['icon'], _0x41e0fe['icons']['querySelecto' + 'rAll']('.cm-icon')['forEach'](_0x220a4b => _0x220a4b['classList']['toggle']('selected', _0x220a4b === _0xc7919b)));
  });
  function _0x5dcd5f(_0xbde58f) {
    if (!_0x3330d5) return;
    _0x47ddbd = {
      ..._0xbde58f, 'confirmDelete': !0x1
    };
    let _0x4d401c = _0xbde58f['mode']['endsWith']('channel'), _0x103130 = _0xbde58f['mode']['startsWith']('edit'), _0x14fc41 = _0xbde58f['mode'] === 'edit-channel' ? _0x3330d5['channels']['find'](_0x5edd2d => _0x5edd2d['id'] === _0xbde58f['id']): null, _0x56dd59 = _0xbde58f['mode'] === 'edit-categor' + 'y' ? _0x3330d5['categories']['find'](_0x4bfb27 => _0x4bfb27['id'] === _0xbde58f['id']): null;
    _0x41e0fe['title']['textContent'] = {
      'create-channel': 'Create chann' + 'el', 'edit-channel': 'Edit\x20#' + (_0x14fc41?.['name'] || ''), 'create-category': 'Create categ' + 'ory', 'edit-category': 'Edit categor' + 'y'
    }
    [_0xbde58f['mode']], _0x41e0fe['name']['value'] = _0x14fc41?.['name'] || _0x56dd59?.['name'] || '', _0x41e0fe['name']['placeholder'] = _0x4d401c ? 'new-channel': 'Category nam' + 'e', _0x41e0fe['topic']['value'] = _0x14fc41?.['topic'] || '', _0x41e0fe['category']['innerHTML'] = '<option valu' + 'e=\x22\x22>No\x20cate' + 'gory</option' + '>' + _0x3330d5['categories']['map'](_0x3c0a4b => '<option\x20valu' + 'e="' + _0x3c0a4b['id'] + '\x22>' + _0x2b7ff1(_0x3c0a4b['name']) + '</option>')['join'](''), _0x41e0fe['category']['value'] = _0xc2bf1f['ReCAm'](String, _0x14fc41 ? _0x14fc41['category_id'] ?? '': _0xbde58f['categoryId'] ?? ''), _0x5e909c = _0x14fc41?.['kind'] || 'text', _0x1cc6a4 = _0x14fc41?.['icon'] || (_0x5e909c === 'voice' ? 'volume-2': 'hash'), _0x41e0fe['kindWrap']['hidden'] = _0xbde58f['mode'] !== 'create-chann' + 'el';
    let _0x94a96c = (_0x3330d5['roles'] || [])['filter'](_0x436332 => _0x436332['position'] > 0x0);
    _0x41e0fe['post']['innerHTML'] = '<option valu' + 'e=\x22\x22>Everyon' + 'e</option><o' + 'ption\x20value=' + '"staff">Staf' + 'f\x20only\x20(Post' + '\x20announcemen' + 'ts permissio' + 'n)</option>' + _0x94a96c['map'](_0x4472ff => '<option\x20valu' + 'e="role:' + _0x4472ff['id'] + '\x22>' + _0x2b7ff1(_0x4472ff['name']) + (' and above</' + 'option>'))['join'](''), _0x41e0fe['post']['value'] = _0x14fc41?.['post_role'] ? 'role:' + _0x14fc41['post_role']['id']: _0x14fc41?.['post_perm'] ? 'staff': '', _0x41e0fe['post']['selectedInde' + 'x'] < 0x0 && (_0x41e0fe['post']['value'] = ''), _0x4ed3d5(), _0x41e0fe['slow']['value'] = _0xc2bf1f['ReCAm'](String, _0x14fc41?.['slowmode'] || 0x0), _0x41e0fe['bot']['checked'] = !_0x14fc41?.['bot_off'], [_0x41e0fe['topicWrap'], _0x41e0fe['categoryWrap'], _0x41e0fe['iconWrap'], _0x41e0fe['postWrap'], _0x41e0fe['slowWrap'], _0x41e0fe['botWrap']]['forEach'](_0x23f9d2 => {
      _0x23f9d2['hidden'] = !_0x4d401c;
    }), _0x4d401c && _0x321d5c(), _0x41e0fe['moveWrap']['hidden'] = !_0x103130, _0x41e0fe['del']['hidden'] = !_0x103130 || _0x14fc41 && _0x14fc41['id'] === _0x8a4af9, _0x41e0fe['del']['textContent'] = 'Delete', _0x41e0fe['save']['textContent'] = _0x103130 ? 'Save': 'Create', _0x5ed7cf(''), _0x4d401c && _0x55ea1b(), _0x58a1db['open'](), _0x37b093(), setTimeout(() => _0x41e0fe['name']['focus'](), 0x32);
  }
  async function _0x562ee0(_0x75a378, _0x230bd3, _0x1eb3e3) {
    let _0x3e2cf5 = await fetch('/api/chat' + _0x75a378, {
      'method': _0x230bd3, 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': _0x1eb3e3 ? JSON['stringify'](_0x1eb3e3): void 0x0
    }), _0x441abf = await _0x3e2cf5['json']()['catch'](() => ({}));
    if (!_0x3e2cf5['ok']) throw _0xc2bf1f['OkiTt'](Error, _0x441abf['error'] || 'Something\x20we' + 'nt\x20wrong.');
    return _0x141b45(_0x441abf), _0x441abf;
  }
  async function _0x1842e7() {
    if (_0x47ddbd) {
      _0x5ed7cf(''), _0x41e0fe['save']['disabled'] = !0x0;
      try {
        let {
          mode: _0x4ed0cf, id: _0x4ea659
        }
        = _0x47ddbd;
        if (_0x4ed0cf === 'create-chann' + 'el' || _0x4ed0cf === 'edit-channel') {
          let _0x284aa4 = {
            'name': _0x41e0fe['name']['value'], 'topic': _0x41e0fe['topic']['value'], 'icon': _0x1cc6a4, 'category_id': _0xc2bf1f['mSnkp'](_0x41e0fe['category']['value'], '') ? null: Number(_0x41e0fe['category']['value']), 'post_perm': _0xc2bf1f['vPqsu'](_0x41e0fe['post']['value'], 'staff') ? 0x4: 0x0, 'post_role_id': _0x41e0fe['post']['value']['startsWith']('role:') ? Number(_0x41e0fe['post']['value']['slice'](0x5)): null, 'slowmode': Number(_0x41e0fe['slow']['value'])
          };
          if (_0x4ed0cf === 'create-chann' + 'el' && (_0x284aa4['kind'] = _0x5e909c), _0x4ed0cf === 'create-chann' + 'el') {
            let _0x1c41fc = new Set(_0x3330d5['channels']['map'](_0x529a33 => _0x529a33['id'])), _0x4a9d2f = (await _0x562ee0('/channels', 'POST', _0x284aa4))['channels']['find'](_0x3fdf39 => !_0x1c41fc['has'](_0x3fdf39['id'])) || null;
            _0x4a9d2f && _0xc2bf1f['oOiEj'](_0x5e909c, 'voice') && !_0x41e0fe['bot']['checked'] && (await fetch('/api/chat/ch' + 'annels/' + encodeURIComponent(_0x4a9d2f['id']) + '/bot', {
              'method': 'PATCH', 'headers': {
                'Content-Type': 'application/' + 'json'
              }, 'body': JSON['stringify']({
                'enabled': !0x1
              })
            })['catch'](() => {}), _0x1023f5()), _0x58a1db['close'](), _0x4a9d2f && _0x3db857(_0x4a9d2f['id']);
            return;
          }
          if (await _0x562ee0('/channels/' + encodeURIComponent(_0x4ea659), 'PATCH', _0x284aa4), _0x1a9daf[_0x4ea659] && _0x1a9daf[_0x4ea659]['kind'] !== 'voice' && _0x1a9daf[_0x4ea659]['bot_off'] === _0x41e0fe['bot']['checked']) {
            let _0xa89218 = await fetch('/api/chat/ch' + 'annels/' + encodeURIComponent(_0x4ea659) + '/bot', {
              'method': 'PATCH', 'headers': {
                'Content-Type': 'application/' + 'json'
              }, 'body': JSON['stringify']({
                'enabled': _0x41e0fe['bot']['checked']
              })
            });
            if (!_0xa89218['ok']) throw Error((await _0xa89218['json']()['catch'](() => ({})))['error'] || 'Could not ch' + 'ange the @ac' + 'hroma settin' + 'g.');
            _0x1023f5();
          }
        } else _0x4ed0cf === 'create-categ' + 'ory' ? await _0x562ee0('/channel-cat' + 'egories', 'POST', {
          'name': _0x41e0fe['name']['value']
        }): await _0xc2bf1f['cShrH'](_0x562ee0, '/channel-cat' + 'egories/' + _0x4ea659, 'PATCH', {
          'name': _0x41e0fe['name']['value']
        });
        _0x58a1db['close']();
      } catch (_0x5ebacf) {
        _0x5ed7cf(_0x5ebacf['message']);
      } finally {
        _0x41e0fe['save']['disabled'] = !0x1;
      }
    }
  }
  async function _0x1fea64(_0x4c9a8c) {
    if (_0x47ddbd) {
      _0x5ed7cf('');
      try {
        await _0x562ee0(_0x47ddbd['mode'] === 'edit-channel' ? '/channels/' + encodeURIComponent(_0x47ddbd['id']): '/channel-cat' + 'egories/' + _0x47ddbd['id'], 'PATCH', {
          'move': _0x4c9a8c
        });
      } catch (_0x424fdc) {
        _0x5ed7cf(_0x424fdc['message']);
      }
    }
  }
  async function _0xcf0ce7() {
    if (_0x47ddbd) {
      if (!_0x47ddbd['confirmDelet' + 'e']) {
        _0x47ddbd['confirmDelet' + 'e'] = !0x0, _0x41e0fe['del']['textContent'] = _0x47ddbd['mode'] === 'edit-channel' ? 'Click again:' + ' deletes all' + ' its message' + 's': 'Click\x20again:' + '\x20channels\x20mo' + 've\x20out\x20of\x20it';
        return;
      }
      _0x5ed7cf('');
      try {
        await _0x562ee0(_0x47ddbd['mode'] === 'edit-channel' ? '/channels/' + encodeURIComponent(_0x47ddbd['id']): '/channel-cat' + 'egories/' + _0x47ddbd['id'], 'DELETE'), _0x58a1db['close']();
      } catch (_0x2831c3) {
        _0x5ed7cf(_0x2831c3['message']);
      }
    }
  }
  _0x41e0fe['save']['addEventList' + 'ener']('click', _0x1842e7), _0x41e0fe['del']['addEventList' + 'ener']('click', _0xcf0ce7), _0x41e0fe['up']['addEventList' + 'ener']('click', () => _0x1fea64(-0x1)), _0x41e0fe['down']['addEventList' + 'ener']('click', () => _0x1fea64(0x1)), _0x15bd9a('cm-close')['addEventList' + 'ener']('click', () => _0x58a1db['close']()), _0x41e0fe['name']['addEventList' + 'ener']('keydown', _0x27e3ea => {
    _0xc2bf1f['VEEcG'](_0x27e3ea['key'], 'Enter') && (_0x27e3ea['preventDefau' + 'lt'](), _0x1842e7());
  });
  function _0x195f5a(_0x1f8e5c, _0x5d2490 = {}) {
    _0x581f5c = _0x1f8e5c, _0xc2bf1f['yTQmE'](_0x4bfdc7), _0x5c02aa = _0x5d2490['timeout'] || null, _0x31e8cc['textContent'] = _0x44058f(_0x1f8e5c), _0x338c1b(), _0x463b6a(_0x5dbbb2), _0xda9e45['hidden'] = !0x0, _0xb08361['hidden'] = !0x1, _0xc2bf1f['XtWSH'](_0x37b093), _0x5d2490['warnings'] && _0xc2bf1f['OkiTt'](_0x781766, _0x5d2490['warnings']), _0x7d23b4()['then'](() => {
      _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x4c0f5a => {
        let _0x490072 = _0x4c0f5a['querySelecto' + 'r']('.msg-text');
        _0x4c0f5a['_msg']?.['pings']?.['r'] && _0x490072 && _0x929cae(_0x490072, _0x4c0f5a['_msg']);
      });
    }), _0x5cb640(!0x0), _0x4ad4a8(), _0x91d9b5(), _0xadd0de(), _0x1023f5()['then'](() => {
      _0x2b81cf(), _0x1283ee();
    }), _0xc2bf1f['YHdmb'](_0x6ab3e4), _0x7e2e74(), _0x18f495['focus']();
  }
  function _0x3f41c1() {
    _0x432887(), _0x23f2ae(), _0x581f5c = null, _0x54f678 = null, _0x463b6a(_0x5dbbb2), _0x374d21 = 0x0, _0x2f9f38 = null, _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x39f5a6 => _0x39f5a6['remove']()), _0x2c9418['innerHTML'] = '', _0x554f95['clear'](), _0x505381 = _0x58fec7, _0x192553['textContent'] = 'Members', _0x212bea(), _0x3a7960(), _0x205afe['close'](), _0x32e7b2(), _0x23f951['clear'](), _0x367405['clear'](), _0x5aa2d6['innerHTML'] = '', _0x270db4['innerHTML'] = '', _0x116dc9 = null, _0xc2bf1f['ReCAm'](_0x4b9b45, 0x0), _0xc2bf1f['ShjIb'](_0x20448b), _0xc2bf1f['yTQmE'](_0x4cb52d), _0xb08361['hidden'] = !0x0, _0xda9e45['hidden'] = !0x1;
  }
  let _0x38aae8 = !0x1, _0x690bed = 0x0, _0x117252 = 0x0;
  function _0x7e2e74() {
    _0x432887(), Ie() && (_0x4e08e5 = setInterval(() => {
      if (_0x690bed += 0x1, _0x38aae8) {
        _0x117252 = 0x0, _0x690bed % 0x18 == 0x0 && _0x4ad4a8(), _0x690bed % 0x30 == 0x0 && (_0xc2bf1f['SYFbP'](_0x5cb640, !0x1), _0x1200eb(), _0xadd0de(), _0x91d9b5());
        return;
      }
      _0x117252 += 0x1, _0x690bed % (_0x117252 > 0x30 ? 0x6: 0x2) == 0x0 && (_0x5cb640(!0x1), _0xc2bf1f['KhMbl'](_0x1200eb)), _0xc2bf1f['Mgutj'](_0x690bed, 0x8) == 0x0 && _0xadd0de(), _0xc2bf1f['UTEay'](_0xc2bf1f['ZXuxK'](_0x690bed, 0x18), 0x0) && _0xc2bf1f['yTQmE'](_0x4ad4a8), _0x690bed % 0x30 == 0x0 && _0xc2bf1f['ImkIv'](_0x91d9b5);
    }, 0x9c4), _0x74c888 = _0xc2bf1f['reYmK'](setInterval, _0x1023f5, _0x38aae8 ? 0x1d4c0: 0x7530));
  }
  function _0x432887() {
    _0xc2bf1f['ruuPo'](clearInterval, _0x4e08e5), _0x4e08e5 = null, clearInterval(_0x74c888), _0x74c888 = null;
  }
  Le(_0x57069d => {
    _0x581f5c && (_0x57069d ? (_0x5cb640(!0x1), _0xc2bf1f['ShjIb'](_0x1200eb), _0x4ad4a8(), _0xadd0de(), _0x7e2e74()): _0x432887());
  });
  function _0x227489(_0x2c994d, _0x3b3b65 = !0x1) {
    _0x4ece33['textContent'] = _0x2c994d, _0x4ece33['classList']['toggle']('room-notice-' + 'ok', _0x3b3b65), _0x4ece33['hidden'] = !0x1, _0xc2bf1f['wWaGl'](clearTimeout, _0x227489['t']), _0x227489['t'] = setTimeout(() => {
      _0x4ece33['hidden'] = !0x0;
    }, _0x3b3b65 ? 0xbb8: 0xfa0);
  }
  function _0x1a7017(_0x5d71c7) {
    let _0x366f15 = new Date(_0x5d71c7), _0x57ddbe = _0x366f15['toLocaleTime' + 'String']([], {
      'hour': '2-digit', 'minute': '2-digit'
    }), _0x42590c = new Date();
    if (_0x42590c['setHours'](0x0, 0x0, 0x0, 0x0), _0x366f15 >= _0x42590c) return _0x57ddbe;
    let _0x21289a = new Date(_0x42590c);
    if (_0x21289a['setDate'](_0xc2bf1f['eFJPb'](_0x21289a['getDate'](), 0x1)), _0x366f15 >= _0x21289a) return 'Yesterday at' + '\x20' + _0x57ddbe;
    let _0x3b5589 = _0x366f15['getFullYear']() === _0x42590c['getFullYear']();
    return _0x366f15['toLocaleDate' + 'String']([], _0x3b5589 ? {
      'day': 'numeric', 'month': 'short'
    }
    : {
      'day': 'numeric', 'month': 'short', 'year': 'numeric'
    }) + ',\x20' + _0x57ddbe;
  }
  function _0x22d02a(_0x18af11) {
    return new Date(_0x18af11)['toLocaleStri' + 'ng']([], {
      'dateStyle': 'full', 'timeStyle': 'short'
    });
  }
  function _0x519754(_0x2124e4, _0x39e429, _0x2dd24a) {
    let _0x21634a = JSON['stringify'](_0x2dd24a);
    if (_0x2124e4['_reactionsSi' + 'g'] === _0x21634a) return;
    _0x2124e4['_reactionsSi' + 'g'] = _0x21634a;
    let _0x4791f8 = _0x2124e4['_reactionsDr' + 'awn'];
    _0x2124e4['_reactionsDr' + 'awn'] = !0x0;
    let _0x57fe9e = new Map([..._0x2124e4['querySelecto' + 'rAll']('.msg-reactio' + 'n-pill:not(.' + 'leaving)')]['map'](_0x5ac18a => [_0x5ac18a['_reaction']['emoji'], _0x5ac18a]));
    _0x2dd24a['forEach'](_0x567372 => {
      let _0x484ae8 = _0x57fe9e['get'](_0x567372['emoji']);
      _0x57fe9e['delete'](_0x567372['emoji']), _0x484ae8 || (_0x484ae8 = _0x520223(_0x39e429, _0x567372), _0x4791f8 && _0x484ae8['classList']['add']('entering'), _0x2124e4['appendChild'](_0x484ae8)), _0x281f86(_0x484ae8, _0x567372, _0x4791f8);
    }), _0x57fe9e['forEach'](_0x7b792 => {
      _0x7b792['classList']['add']('leaving'), setTimeout(() => {
        _0x7b792['remove'](), _0x2124e4['hidden'] = !_0x2124e4['children']['length'];
      }, _0x605134);
    }), _0x2dd24a['length'] ? _0x2124e4['hidden'] = !0x1: _0x57fe9e['size'] || (_0x2124e4['hidden'] = !0x0);
  }
  let _0x605134 = 0x8c;
  function _0x520223(_0x2cc9cd, _0x42cfc5) {
    let _0x4bde86 = document['createElemen' + 't']('button');
    return _0x4bde86['type'] = 'button', _0x4bde86['className'] = 'msg-reaction' + '-pill', _0x4bde86['innerHTML'] = '<span class=' + '\x22mrp-emoji\x22>' + ft(_0x42cfc5['emoji']) + ('</span><span' + '\x20class=\x22mrp-' + 'faces\x22></spa' + 'n><span clas' + 's=\x22mrp-count' + '"></span>'), _0x4bde86['addEventList' + 'ener']('click', () => _0x584889(_0x2cc9cd, _0x4bde86['_reaction']['emoji'])), _0x4bde86['addEventList' + 'ener']('mouseenter', () => _0x11c3bd(_0x4bde86)), _0x4bde86['addEventList' + 'ener']('mouseleave', _0x388851), _0x4bde86;
  }
  function _0x281f86(_0x401e78, _0x255e40, _0x2c97c9) {
    const _0x2a5900 = {
      'rgPSR': function(_0x443629, _0x1a22cf) {
        return _0x443629 + _0x1a22cf;
      }
    };
    let _0x5cf834 = _0x401e78['_reaction'];
    _0x401e78['_reaction'] = _0x255e40, _0x401e78['classList']['toggle']('mine', _0x255e40['me']), _0x401e78['setAttribute']('aria-label', _0x89ce24(_0x255e40) + ' — click to ' + (_0x255e40['me'] ? 'remove\x20your\x20' + 'reaction': 'react'));
    let _0x14f3b3 = _0x401e78['querySelecto' + 'r']('.mrp-count');
    _0x14f3b3['textContent'] = _0x255e40['count'], _0x2c97c9 && _0x5cf834 && _0x5cf834['count'] !== _0x255e40['count'] && (_0x14f3b3['classList']['remove']('bump'), _0x14f3b3['offsetWidth'], _0x14f3b3['classList']['add']('bump'));
    let _0x50d220 = new Set((_0x5cf834?.['faces'] || [])['map'](_0x28a849 => _0x28a849['id'])), _0x1a735b = _0x401e78['querySelecto' + 'r']('.mrp-faces');
    _0x1a735b['innerHTML'] = '', (_0x255e40['faces'] || [])['forEach'](_0x1991ec => {
      let _0x4ddf43 = document['createElemen' + 't']('img');
      _0x4ddf43['className'] = _0x2a5900['rgPSR']('mrp-face', _0x2c97c9 && _0x5cf834 && !_0x50d220['has'](_0x1991ec['id']) ? ' entering': ''), _0x4ddf43['src'] = _0x9d0eba(_0x1991ec), _0x4ddf43['alt'] = '', _0x4ddf43['loading'] = 'lazy', _0x4ddf43['addEventList' + 'ener']('error', () => _0x4ddf43['remove']()), _0x1a735b['appendChild'](_0x4ddf43);
    });
  }
  function _0x89ce24(_0x4a1bbd) {
    let _0x39e66b = (_0x4a1bbd['users'] || [])['map'](_0x1a95c1 => _0x581f5c && (_0x1a95c1 === _0x581f5c['display_name'] || _0x1a95c1 === _0x581f5c['username']) && _0x4a1bbd['me'] ? 'you': _0x1a95c1), _0x3094bf = Math['max'](0x0, _0x4a1bbd['count'] - _0x39e66b['length']);
    return _0x39e66b['length'] ? 'Reacted by ' + (_0x39e66b['length'] === 0x1 ? _0x39e66b[0x0]: '' + _0x39e66b['slice'](0x0, -0x1)['join'](',\x20') + (_0x3094bf ? ',\x20': ' and ') + _0x39e66b[_0xc2bf1f['XkTjs'](_0x39e66b['length'], 0x1)]) + (_0x3094bf ? ' and ' + _0x3094bf + '\x20other' + (_0xc2bf1f['mRhXX'](_0x3094bf, 0x1) ? '': 's'): ''): _0x4a1bbd['count'] + '\x20reaction' + (_0x4a1bbd['count'] === 0x1 ? '': 's');
  }
  let _0x2fa241 = document['createElemen' + 't']('div');
  _0x2fa241['className'] = 'reaction-tip', _0x2fa241['hidden'] = !0x0, _0x5c71ec()['appendChild'](_0x2fa241);
  function _0x11c3bd(_0x391410) {
    let _0x5bf524 = _0x391410['_reaction'];
    if (!_0x5bf524) return;
    _0x2fa241['innerHTML'] = '<span class=' + '\x22reaction-ti' + 'p-emoji\x22>' + ft(_0x5bf524['emoji']) + ('</span><span' + ' class="reac' + 'tion-tip-tex' + 't"></span>'), _0x2fa241['querySelecto' + 'r']('.reaction-ti' + 'p-text')['textContent'] = _0x89ce24(_0x5bf524), _0x2fa241['hidden'] = !0x1;
    let _0x342206 = _0x391410['getBoundingC' + 'lientRect'](), _0x1cdf04 = _0x2fa241['getBoundingC' + 'lientRect'](), _0x46e8a6 = Math['min'](Math['max'](0x8, _0x342206['left'] + _0x342206['width'] / 0x2 - _0xc2bf1f['pBznU'](_0x1cdf04['width'], 0x2)), window['innerWidth'] - _0x1cdf04['width'] - 0x8), _0x128224 = _0x342206['top'] - _0x1cdf04['height'] - 0x8 < 0x8 ? _0x342206['bottom'] + 0x8: _0x342206['top'] - _0x1cdf04['height'] - 0x8;
    _0x2fa241['style']['left'] = _0x46e8a6 + 'px', _0x2fa241['style']['top'] = _0x128224 + 'px';
  }
  function _0x388851() {
    _0x2fa241['hidden'] = !0x0;
  }
  async function _0x584889(_0x37e230, _0x1a346c) {
    try {
      let _0x316ecb = await fetch('/api/chat/me' + 'ssages/' + _0x37e230 + '/reactions', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'emoji': _0x1a346c
        })
      });
      if (_0x316ecb['status'] === 0x191) {
        _0x3f41c1();
        return;
      }
      if (!_0x316ecb['ok']) return;
      let _0x23136f = await _0x316ecb['json'](), _0x292ec8 = _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x37e230 + '\x22]'), _0x57ca4e = _0x292ec8 && _0x292ec8['querySelecto' + 'r']('.msg-reactio' + 'ns');
      _0x57ca4e && _0x519754(_0x57ca4e, _0x37e230, _0x23136f['reactions'] || []);
    } catch {}
  }
  async function _0x1200eb() {
    let _0x51a7f7 = Array['from'](_0x257866['querySelecto' + 'rAll']('.msg[data-id' + ']'));
    if (!_0x51a7f7['length']) return;
    let _0x50efdf = _0x51a7f7['map'](_0x58327a => _0x58327a['dataset']['id'])['join'](',');
    try {
      let _0xc827ec = await fetch('/api/chat/re' + 'actions?ids=' + _0x50efdf);
      if (!_0xc827ec['ok'] || _0x53b9f7 !== _0x5dbbb2) return;
      let _0x3adebd = (await _0xc827ec['json']())['reactions'] || {};
      _0x51a7f7['forEach'](_0x19cba6 => {
        let _0x30e714 = _0x19cba6['querySelecto' + 'r']('.msg-reactio' + 'ns');
        _0x30e714 && _0x519754(_0x30e714, _0x19cba6['dataset']['id'], _0x3adebd[_0x19cba6['dataset']['id']] || []);
      });
    } catch {}
  }
  async function _0x16129c(_0x53bac5, _0x383da5) {
    if (window['confirm']('Delete this ' + 'message?')) try {
      let _0x5300cd = await _0xc2bf1f['TKmPa'](fetch, '/api/chat/me' + 'ssages/' + _0x53bac5, {
        'method': 'DELETE'
      });
      if (_0x5300cd['status'] === 0x191) {
        _0xc2bf1f['ImkIv'](_0x3f41c1);
        return;
      }
      if (!_0x5300cd['ok']) {
        _0x227489((await _0x5300cd['json']()['catch'](() => ({})))['error'] || 'Could not de' + 'lete\x20that\x20me' + 'ssage.');
        return;
      }
      _0x383da5['remove'](), _0x42319c();
    } catch {
      _0xc2bf1f['vbjNq'](_0x227489, 'Could not re' + 'ach the serv' + 'er.');
    }
  }
  function _0x42319c() {
    _0x48ed4a['hidden'] = !!_0x257866['querySelecto' + 'r']('.msg');
  }
  function _0x117632(_0x500cb4) {
    if (!_0x581f5c) return!0x1;
    if (_0x500cb4['reply'] && _0x500cb4['reply']['user_id'] === _0x581f5c['id'] && _0x500cb4['user_id'] !== _0x581f5c['id']) return!0x0;
    let _0x35f47e = _0x500cb4['pings'];
    return _0x35f47e && (_0x35f47e['e'] || (_0x35f47e['h'] || [])['includes'](_0x581f5c['id']) || _0x581f5c['role'] && (_0x35f47e['r'] || [])['includes'](_0x581f5c['role']['id'])) ? !0x0: RegExp('(^|[^A-Za-z0' + '-9_])@' + _0x581f5c['username'] + ('(?![A-Za-z0-' + '9_])'), 'i')['test'](_0x500cb4['body'] || '');
  }
  function _0x1a53cb(_0x5be9a2) {
    let _0x3b757e = _0x5be9a2['pings'];
    if (!_0x3b757e) return null;
    let _0x1427a9 = (_0x3b757e['r'] || [])['map'](_0x10d724 => (_0x54f678 || [])['find'](_0x39195a => _0x39195a['id'] === _0x10d724))['filter'](Boolean)['sort']((_0x136e7b, _0x1acb20) => _0x1acb20['name']['length'] - _0x136e7b['name']['length']);
    return {
      'everyone': !!_0x3b757e['e'], 'here': !!_0x3b757e['h'], 'roles': _0x1427a9, 'mine': _0x19fa62 => !!_0x581f5c && (_0x19fa62['kind'] === 'everyone' || _0x19fa62['kind'] === 'here' && (_0x3b757e['h'] || [])['includes'](_0x581f5c['id']) || _0x19fa62['kind'] === 'role' && _0x581f5c['role'] && _0x19fa62['role']['id'] === _0x581f5c['role']['id'])
    };
  }
  function _0x929cae(_0x28b92a, _0x295308) {
    _0x28b92a['innerHTML'] = '', _0x33128c(_0x28b92a, _0x295308['body'], {
      'me': _0x581f5c?.['username'], 'pings': _0xc2bf1f['jWKRy'](_0x1a53cb, _0x295308), 'channels': _0x486488
    });
    let _0x1ef22b = _0xc2bf1f['DhHwl'](ht, _0x28b92a);
    if (_0x28b92a['classList']['toggle']('msg-jumbo', _0x1ef22b['onlyEmoji'] && _0x1ef22b['count'] <= 0x1b), _0x295308['edited_at']) {
      let _0x51d425 = document['createElemen' + 't']('span');
      _0x51d425['className'] = 'msg-edited', _0x51d425['textContent'] = '(edited)', _0x51d425['title'] = 'Edited ' + _0x22d02a(_0x295308['edited_at']);
      let _0x385f25 = _0x28b92a['lastElementC' + 'hild'];
      (_0x385f25 && _0x385f25['classList']['contains']('md-p') ? _0x385f25: _0x28b92a)['appendChild'](_0x51d425);
    }
  }
  function _0x463960(_0x345fd9) {
    const _0x5d2518 = {
      'nZXTa': function(_0x38057e, _0x24688) {
        return _0x38057e(_0x24688);
      }
    };
    let _0x132c09 = document['createElemen' + 't']('button');
    if (_0x132c09['type'] = 'button', _0x132c09['className'] = 'msg-reply', _0x345fd9['deleted']) return _0x132c09['textContent'] = 'Original mes' + 'sage was del' + 'eted', _0x132c09['classList']['add']('deleted'), _0x132c09['disabled'] = !0x0, _0x132c09;
    let _0x19d5c9 = document['createElemen' + 't']('span');
    _0x19d5c9['className'] = 'msg-reply-na' + 'me', _0x19d5c9['textContent'] = '@' + (_0x345fd9['display_name'] || _0x345fd9['username']);
    let _0x3c618 = document['createElemen' + 't']('span');
    return _0x3c618['className'] = 'msg-reply-te' + 'xt', _0x3c618['textContent'] = _0xc2bf1f['bBmrg'](_0x391fff, _0x345fd9['body'], _0x345fd9['attachment']), _0x132c09['append'](_0x19d5c9, _0x3c618), _0x132c09['addEventList' + 'ener']('click', () => {
      let _0x4bfd66 = _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x345fd9['id'] + '\x22]');
      _0x4bfd66 && _0x5d2518['nZXTa'](_0x5deda7, _0x4bfd66);
    }), _0x132c09;
  }
  function _0x391fff(_0x34a156, _0x119c5c) {
    return _0x34a156 ? _0x34a156['replace'](/```[\s\S]*?```/g, '[code]')['replace'](/(\*\*|__|~~|\|\||[*_`])/g, '')['replace'](/^#{1,3}\s+|^>\s+/gm, '')['replace'](/\s+/g, '\x20'): {
      'file': 'Attachment', 'gift': 'Gift', 'trade': 'Trade offer', 'giveaway': 'Giveaway', 'poll': 'Poll', 'watch': 'Shared a tit' + 'le', 'activity': 'Activity', 'word': 'Daily word'
    }
    [_0x119c5c] || (_0x119c5c ? 'GIF': '');
  }
  function _0x5deda7(_0x187a5a) {
    _0x187a5a['scrollIntoVi' + 'ew']({
      'block': 'center', 'behavior': 'smooth'
    }), _0x187a5a['classList']['remove']('msg-flash'), _0x187a5a['offsetWidth'], _0x187a5a['classList']['add']('msg-flash');
  }
  let _0x58d206 = null;
  function _0x180bd7(_0x1a84a1) {
    _0x48ed4a['hidden'] = !0x0;
    let _0x2d6947 = document['createElemen' + 't']('div');
    _0x2d6947['className'] = 'msg msg-note', _0x2d6947['dataset']['id'] = String(_0x1a84a1['id']), _0x2d6947['dataset']['uid'] = String(_0x1a84a1['user_id']), _0x2d6947['_msg'] = _0x1a84a1;
    let _0x201455 = document['createElemen' + 't']('div');
    _0x201455['className'] = 'msg-note-tex' + 't';
    let _0x4807da = document['createElemen' + 't']('button');
    if (_0x4807da['type'] = 'button', _0x4807da['className'] = 'msg-name', _0x4807da['textContent'] = _0x44058f(_0x1a84a1), _0x4807da['title'] = '@' + _0x1a84a1['username'], _0x4807da['addEventList' + 'ener']('click', () => _0x4e80dc(_0x1a84a1['user_id'])), _0x201455['append'](_0x4807da, _0x1a84a1['attachment']['name'] ? ' changed the' + '\x20group\x20name\x20' + 'to ': '\x20removed\x20the' + '\x20group\x20name'), _0x1a84a1['attachment']['name']) {
      let _0x3cf675 = document['createElemen' + 't']('strong');
      _0x3cf675['textContent'] = _0x1a84a1['attachment']['name'], _0x201455['append'](_0x3cf675);
    }
    let _0x2ccbb0 = document['createElemen' + 't']('span');
    return _0x2ccbb0['className'] = 'msg-time', _0x2ccbb0['textContent'] = _0x1a7017(_0x1a84a1['created_at']), _0x2ccbb0['title'] = _0x22d02a(_0x1a84a1['created_at']), _0x201455['append'](_0x2ccbb0), _0x2d6947['append'](_0x201455), _0x34c068['has'](_0x1a84a1['user_id']) && _0xc2bf1f['aIkyH'](_0x10fb95, _0x2d6947), _0x257866['appendChild'](_0x2d6947), _0x2f9f38 = null, _0xc2bf1f['LMxra'](Date['now']() - _0x1a84a1['created_at'], 0xea60) && (clearTimeout(_0x58d206), _0x58d206 = setTimeout(_0x91d9b5, 0xfa)), _0x2d6947;
  }
  function _0x479e66(_0x421e21, _0x426259) {
    const _0x68278e = {
      'MWTTx': function(_0x30dfee, _0x1a9aba, _0x3d9393) {
        return _0x30dfee(_0x1a9aba, _0x3d9393);
      }
    };
    if (!_0x426259 && _0x421e21['id']) {
      let _0x36dd73 = _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x421e21['id'] + '\x22]');
      if (_0x36dd73) return _0x36dd73;
    }
    if (_0xc2bf1f['mSnkp'](_0x421e21['attachment']?.['type'], 'rename')) return _0x180bd7(_0x421e21);
    let _0x363e59 = _0x2f9f38 === _0x421e21['user_id'] && !_0x421e21['reply'];
    _0x48ed4a['hidden'] = !0x0, _0x421e21['bot'] && _0x421e21['reply'] && _0x421e21['reply']['id'] === _0x5e0e82 && _0x489e37();
    let _0x39a8cb = document['createElemen' + 't']('div');
    _0x39a8cb['className'] = _0xc2bf1f['zdrHv'](_0xc2bf1f['mnUaY']('msg' + (_0x363e59 ? '\x20msg-grouped': ''), _0x421e21['reply'] ? ' msg-has-rep' + 'ly': '') + (_0x426259 ? '\x20msg-pending': ''), _0x117632(_0x421e21) ? ' msg-mention' + 'ed': ''), _0x421e21['id'] && (_0x39a8cb['dataset']['id'] = String(_0x421e21['id'])), _0x421e21['user_id'] && (_0x39a8cb['dataset']['uid'] = String(_0x421e21['user_id'])), _0x39a8cb['_msg'] = _0x421e21;
    let _0x421357 = document['createElemen' + 't']('button');
    _0x421357['type'] = 'button', _0x421357['className'] = 'msg-avatar-b' + 'tn', _0x421357['setAttribute']('aria-label', _0x44058f(_0x421e21) + '\x27s\x20profile'), _0x421357['innerHTML'] = _0xb225a8(_0x421e21), _0x421e21['user_id'] && _0x421357['addEventList' + 'ener']('click', () => _0x4e80dc(_0x421e21['user_id']));
    let _0x34e81b = document['createElemen' + 't']('div');
    _0x34e81b['className'] = 'msg-body';
    let _0x180c31 = _0x421e21['reply'] ? _0x463960(_0x421e21['reply']): null;
    if (!_0x363e59) {
      let _0x21cd43 = document['createElemen' + 't']('div');
      _0x21cd43['className'] = 'msg-meta';
      let _0x66371c = document['createElemen' + 't']('button');
      _0x66371c['type'] = 'button', _0x66371c['className'] = 'msg-name', _0x66371c['textContent'] = _0x44058f(_0x421e21), _0x66371c['title'] = '@' + _0x421e21['username'], _0x2809e2(_0x66371c, _0x421e21['role'], _0x4e9ebb['get'](_0x421e21['user_id'])), _0x421e21['user_id'] && _0x66371c['addEventList' + 'ener']('click', () => _0x4e80dc(_0x421e21['user_id']));
      let _0x49b0db = document['createElemen' + 't']('span');
      _0x49b0db['className'] = 'msg-time', _0x49b0db['textContent'] = _0x1a7017(_0x421e21['created_at']), _0x49b0db['title'] = _0x22d02a(_0x421e21['created_at']), _0x421e21['bot'] ? _0x21cd43['append'](_0x66371c, _0xc2bf1f['ImkIv'](_0x224649), _0x49b0db): _0x21cd43['append'](_0x66371c, _0xe0e202(_0x421e21['user_id']), _0x5576be(_0x480fad['get'](_0x421e21['user_id'])), _0xd8da13(_0x1655fc['get'](_0x421e21['user_id']), _0xb22486['get'](_0x421e21['user_id'])), _0x49b0db), _0x34e81b['appendChild'](_0x21cd43);
    }
    if (_0x421e21['body'] && !['activity', 'word']['includes'](_0x421e21['attachment']?.['type'])) {
      let _0x3a1405 = document['createElemen' + 't']('div');
      _0x3a1405['className'] = 'msg-text', _0x929cae(_0x3a1405, _0x421e21), _0x34e81b['appendChild'](_0x3a1405);
    }
    if (_0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'gif') {
      let _0x450353 = document['createElemen' + 't']('img');
      _0x450353['className'] = 'msg-gif', _0x450353['src'] = _0x421e21['attachment']['url'], _0x450353['alt'] = '', _0x450353['loading'] = 'lazy', _0x421e21['attachment']['width'] && _0x421e21['attachment']['height'] && (_0x450353['style']['aspectRatio'] = _0x421e21['attachment']['width'] + '\x20/\x20' + _0x421e21['attachment']['height']), _0x34e81b['appendChild'](_0x450353);
    } else _0x421e21['attachment'] && _0xc2bf1f['JHaUP'](_0x421e21['attachment']['type'], 'gift') ? _0x34e81b['appendChild'](_0x3a3937(_0x421e21)): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'trade' ? _0x34e81b['appendChild'](_0x1f9a77(_0x421e21['attachment']['trade_id'])): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'giveaway' ? _0x34e81b['appendChild'](_0xc2bf1f['uQOkI'](_0x3be7b7, _0x421e21['attachment']['giveaway_id'])): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'poll' ? _0x34e81b['appendChild'](_0x4c401d(_0x421e21['attachment']['poll_id'])): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'activity' ? _0x34e81b['appendChild'](_0x27b192['render'](_0x421e21['attachment'])): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'word' ? _0x34e81b['appendChild'](_0x27b192['renderWord'](_0x421e21['attachment'])): _0x421e21['attachment'] && _0xc2bf1f['JHaUP'](_0x421e21['attachment']['type'], 'watch') ? _0x34e81b['appendChild'](_0x3589ca(_0x421e21['attachment'])): _0x421e21['attachment'] && _0x421e21['attachment']['type'] === 'file' && _0x34e81b['appendChild'](_0xc2bf1f['dunpf'](_0x13527b, _0x421e21['attachment']));
    if (_0x180c31 && _0x39a8cb['append'](_0x180c31), _0x39a8cb['append'](_0x421357, _0x34e81b), !_0x426259) {
      let _0x4aea17 = document['createElemen' + 't']('div');
      _0x4aea17['className'] = 'msg-reaction' + 's', _0x34e81b['appendChild'](_0x4aea17), _0x519754(_0x4aea17, _0x421e21['id'], _0x421e21['reactions'] || []);
      let _0x4fd322 = document['createElemen' + 't']('div');
      _0x4fd322['className'] = 'msg-toolbar';
      let _0x24470f = document['createElemen' + 't']('button');
      if (_0x24470f['type'] = 'button', _0x24470f['className'] = 'msg-tool', _0x24470f['setAttribute']('aria-label', 'Add\x20reaction'), _0x24470f['innerHTML'] = _0x3b4e60('smile-plus'), _0x24470f['addEventList' + 'ener']('click', () => {
        _0x68278e['MWTTx'](_0x69c4de, _0x24470f, _0xb01aed => {
          _0x584889(_0x421e21['id'], _0xb01aed), _0x212bea();
        });
      }), _0x4fd322['appendChild'](_0x24470f), _0x37b0a4(_0x5dbbb2)) {
        let _0x519582 = document['createElemen' + 't']('button');
        _0x519582['type'] = 'button', _0x519582['className'] = 'msg-tool', _0x519582['setAttribute']('aria-label', 'Reply'), _0x519582['title'] = 'Reply', _0x519582['innerHTML'] = _0x3b4e60('reply'), _0x519582['addEventList' + 'ener']('click', () => _0x57b077(_0x39a8cb['_msg'])), _0x4fd322['appendChild'](_0x519582);
      }
      if (_0x581f5c && _0x421e21['user_id'] === _0x581f5c['id'] && _0x421e21['body']) {
        let _0x46807b = document['createElemen' + 't']('button');
        _0x46807b['type'] = 'button', _0x46807b['className'] = 'msg-tool', _0x46807b['setAttribute']('aria-label', 'Edit message'), _0x46807b['title'] = 'Edit', _0x46807b['innerHTML'] = _0x3b4e60('pencil'), _0x46807b['addEventList' + 'ener']('click', () => _0x27172a(_0x39a8cb)), _0x4fd322['appendChild'](_0x46807b);
      }
      if (_0x581f5c && _0xc2bf1f['nXKQt'](_0x421e21['user_id'], _0x581f5c['id']) && _0x421e21['id']) {
        let _0x33f2ec = document['createElemen' + 't']('button');
        _0x33f2ec['type'] = 'button', _0x33f2ec['className'] = 'msg-tool', _0x33f2ec['setAttribute']('aria-label', 'Report messa' + 'ge'), _0x33f2ec['title'] = 'Report', _0x33f2ec['innerHTML'] = _0x3b4e60('flag'), _0x33f2ec['addEventList' + 'ener']('click', () => _0x55db47({
          'message': _0x39a8cb['_msg']
        })), _0x4fd322['appendChild'](_0x33f2ec);
      }
      if (_0x4a924d(_0x421e21)) {
        let _0x14e199 = document['createElemen' + 't']('button');
        _0x14e199['type'] = 'button', _0x14e199['className'] = 'msg-tool msg' + '-tool-delete', _0x14e199['setAttribute']('aria-label', 'Delete\x20messa' + 'ge'), _0x14e199['innerHTML'] = _0xc2bf1f['pHPxM'](_0x3b4e60, 'trash-2'), _0x14e199['addEventList' + 'ener']('click', () => _0x16129c(_0x421e21['id'], _0x39a8cb)), _0x4fd322['appendChild'](_0x14e199);
      }
      _0x39a8cb['appendChild'](_0x4fd322);
    }
    return _0x34c068['has'](_0x421e21['user_id']) && _0x10fb95(_0x39a8cb), _0x257866['appendChild'](_0x39a8cb), _0x2f9f38 = _0x421e21['user_id'], _0x37b093(), _0x39a8cb;
  }
  let _0x3f53ac = _0x15bd9a('reply-bar'), _0x465126 = _0x15bd9a('reply-bar-te' + 'xt'), _0x4ab92b = null, _0x18a196 = /(^|[^\w@])@achroma(?![\w])/i;
  var _0x27a25e = _0x15bd9a('bot-thinking'), _0x5e0e82 = null, _0x5e9b82 = null, _0x45cfd8 = new Map();
  let _0x357919 = {
    'star': 'star', 'flame': 'flame', 'gem': 'gem', 'ghost': 'ghost', 'zap': 'zap', 'heart': 'heart', 'music': 'music-2', 'skull': 'skull', 'moon': 'moon', 'rocket': 'rocket', 'gamepad': 'gamepad'
  };
  function _0x1d6af9(_0x164116, _0x2ea0c1) {
    let _0x65c7b7 = _0x45cfd8['has'](_0x2ea0c1);
    if (_0x164116['hidden'] = !_0x65c7b7, !_0x65c7b7) {
      _0x164116['innerHTML'] = '', _0x164116['title'] = '';
      return;
    }
    let _0x565ace = _0x45cfd8['get'](_0x2ea0c1) || '', _0x1ec22f = '', _0x1ee761 = /^(c|o):([a-z]+)$/['exec'](_0x565ace);
    _0x1ee761 && _0x1ee761[0x1] === 'c' ? _0x1ec22f = '<img\x20class=\x22' + 'name-plus-ic' + 'on\x22\x20src=\x22/ro' + 'le-icons/' + _0x1ee761[0x2] + ('.webp\x22\x20alt=\x22' + '" draggable=' + '\x22false\x22>'): _0x1ee761 && _0x357919[_0x1ee761[0x2]] && (_0x1ec22f = _0xc2bf1f['qYNGV'](_0x3b4e60, _0x357919[_0x1ee761[0x2]])['replace']('class="lucid' + 'e', 'class="name-' + 'plus-icon\x20lu' + 'cide')), _0x164116['innerHTML'] = _0x1ec22f + ('<svg class="' + 'name-plus-ba' + 'dge" viewBox' + '="0 0 24 24"' + ' aria-hidden' + '="true"><pat' + 'h\x20fill=\x22curr' + 'entColor\x22\x20d=' + '"M3.85 8.62a' + '4 4 0 0 1 4.' + '78-4.77\x204\x204\x20' + '0 0 1 6.74 0' + ' 4 4 0 0 1 4' + '.78 4.78 4 4' + ' 0 0 1 0 6.7' + '4 4 4 0 0 1-' + '4.77\x204.78\x204\x20' + '4 0 0 1-6.75' + '\x200\x204\x204\x200\x200\x201' + '-4.78-4.77\x204' + ' 4 0 0 1 0-6' + '.76Z\x22/><path' + ' fill="none"' + ' stroke="#00' + '0" stroke-wi' + 'dth="2.2" st' + 'roke-linecap' + '="round" str' + 'oke-linejoin' + '="round" d="' + 'm8.5\x2012\x202.5\x20' + '2.5 4.5-5"/>' + '</svg>'), _0x164116['title'] = 'Stormfall Plus';
  }
  function _0xe0e202(_0x63108d) {
    let _0x3ec3f3 = document['createElemen' + 't']('span');
    return _0x3ec3f3['className'] = 'name-plus', _0x1d6af9(_0x3ec3f3, _0x63108d), _0x3ec3f3;
  }
  function _0x224649() {
    let _0x3fe618 = document['createElemen' + 't']('span');
    return _0x3fe618['className'] = 'bot-badge', _0x3fe618['textContent'] = 'BOT', _0x3fe618;
  }
  function _0x1a2904(_0x2d234c) {
    _0x5e0e82 = _0x2d234c, _0x27a25e['hidden'] = !0x1, clearTimeout(_0x5e9b82), _0x5e9b82 = setTimeout(_0x489e37, 0x7530);
  }
  function _0x489e37() {
    _0x5e0e82 = null, clearTimeout(_0x5e9b82), _0x27a25e && (_0x27a25e['hidden'] = !0x0);
  }
  function _0x57b077(_0x9ad6c9) {
    if (!_0x9ad6c9 || !_0x9ad6c9['id']) return;
    _0x4ab92b = _0x9ad6c9, _0x465126['innerHTML'] = '';
    let _0x236965 = document['createElemen' + 't']('span');
    _0x236965['textContent'] = 'Replying to ';
    let _0x3446cd = document['createElemen' + 't']('strong');
    _0x3446cd['textContent'] = _0x44058f(_0x9ad6c9), _0x465126['append'](_0x236965, _0x3446cd), _0x3f53ac['hidden'] = !0x1, _0x18f495['focus']();
  }
  function _0x32e7b2() {
    _0x4ab92b = null, _0x3f53ac['hidden'] = !0x0;
  }
  _0x15bd9a('reply-bar-ca' + 'ncel')['addEventList' + 'ener']('click', () => {
    _0xc2bf1f['yTQmE'](_0x32e7b2), _0x18f495['focus']();
  });
  function _0x27172a(_0x543aeb) {
    let _0x531b4f = _0x543aeb['_msg'], _0x40bbf2 = _0x543aeb['querySelecto' + 'r']('.msg-text');
    if (!_0x531b4f || !_0x40bbf2 || _0x543aeb['querySelecto' + 'r']('.msg-edit')) return;
    let _0xc169bc = document['createElemen' + 't']('div');
    _0xc169bc['className'] = 'msg-edit';
    let _0x9a6ada = document['createElemen' + 't']('textarea');
    _0x9a6ada['className'] = 'msg-edit-inp' + 'ut', _0x9a6ada['value'] = _0x531b4f['body'], _0x9a6ada['maxLength'] = 0x3e8;
    let _0x42a345 = document['createElemen' + 't']('div');
    _0x42a345['className'] = 'msg-edit-hin' + 't', _0x42a345['textContent'] = 'Enter to sav' + 'e · Esc to c' + 'ancel', _0xc169bc['append'](_0x9a6ada, _0x42a345), _0x40bbf2['hidden'] = !0x0, _0x40bbf2['after'](_0xc169bc);
    let _0x2d369a = () => {
      _0x9a6ada['style']['height'] = 'auto', _0x9a6ada['style']['height'] = _0x9a6ada['scrollHeight'] + 'px';
    };
    _0x2d369a(), _0x9a6ada['addEventList' + 'ener']('input', _0x2d369a), _0x9a6ada['focus'](), _0x9a6ada['setSelection' + 'Range'](_0x9a6ada['value']['length'], _0x9a6ada['value']['length']);
    let _0x36b2d5 = () => {
      _0xc169bc['remove'](), _0x40bbf2['hidden'] = !0x1, _0x18f495['focus']();
    };
    _0x9a6ada['addEventList' + 'ener']('keydown', async _0x24d1ce => {
      if (_0x24d1ce['key'] === 'Escape') {
        _0x24d1ce['preventDefau' + 'lt'](), _0x36b2d5();
        return;
      }
      if (_0x24d1ce['key'] !== 'Enter' || _0x24d1ce['shiftKey']) return;
      _0x24d1ce['preventDefau' + 'lt']();
      let _0x33b17d = _0xc2bf1f['BiYPg'](_0x589b75, _0x9a6ada['value']['trim']());
      if (!_0x33b17d) {
        _0x36b2d5(), _0x4a924d(_0x531b4f) && _0x16129c(_0x531b4f['id'], _0x543aeb);
        return;
      }
      if (_0xc2bf1f['mSnkp'](_0x33b17d, _0x531b4f['body'])) {
        _0x36b2d5();
        return;
      }
      _0x9a6ada['disabled'] = !0x0;
      try {
        let _0xe64297 = await fetch('/api/chat/me' + 'ssages/' + _0x531b4f['id'], {
          'method': 'PATCH', 'headers': {
            'Content-Type': 'application/' + 'json'
          }, 'body': JSON['stringify']({
            'text': _0x33b17d
          })
        }), _0xee06f4 = await _0xe64297['json']()['catch'](() => ({}));
        if (_0xc2bf1f['rYEgA'](_0xe64297['status'], 0x191)) {
          _0x3f41c1();
          return;
        }
        if (!_0xe64297['ok']) {
          _0x227489(_0xee06f4['error'] || 'Could\x20not\x20ed' + 'it\x20that.'), _0x9a6ada['disabled'] = !0x1;
          return;
        }
        _0x36b2d5(), _0xc2bf1f['wtSBx'](_0x3f1622, _0xee06f4['message']);
      } catch {
        _0x227489('Could\x20not\x20re' + 'ach the serv' + 'er.'), _0x9a6ada['disabled'] = !0x1;
      }
    });
  }
  function _0x3f1622(_0x16010d) {
    let _0x5ee3f5 = _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x16010d['id'] + '\x22]');
    if (!_0x5ee3f5 || !_0x5ee3f5['_msg']) return;
    _0x5ee3f5['_msg'] = {
      ..._0x5ee3f5['_msg'], 'body': _0x16010d['body'], 'edited_at': _0x16010d['edited_at']
    };
    let _0x889c8e = _0x5ee3f5['querySelecto' + 'r']('.msg-text');
    _0x889c8e && _0x929cae(_0x889c8e, _0x5ee3f5['_msg']), _0x5ee3f5['classList']['toggle']('msg-mentione' + 'd', _0x117632(_0x5ee3f5['_msg']));
  }
  function _0x209c73() {
    let _0x107a62 = [..._0x257866['querySelecto' + 'rAll']('.msg[data-id' + ']')]['reverse']()['find'](_0x1185d4 => _0x1185d4['_msg'] && _0x581f5c && _0x1185d4['_msg']['user_id'] === _0x581f5c['id'] && _0x1185d4['_msg']['body'] && _0x1185d4['_msg']['attachment']?.['type'] !== 'rename');
    _0x107a62 && _0xc2bf1f['VBwOi'](_0x27172a, _0x107a62);
  }
  function _0x52d919() {
    return _0xc2bf1f['XkTjs'](_0x257866['scrollHeight'], _0x257866['scrollTop']) - _0x257866['clientHeight'] < 0x3c;
  }
  function _0x333b01() {
    let _0x4192ba = _0x257866['querySelecto' + 'rAll']('.msg'), _0x4a2fa4 = _0x4192ba['length'] ? _0x4192ba[_0xc2bf1f['anAMB'](_0x4192ba['length'], 0x1)]: null;
    _0x2f9f38 = _0x4a2fa4 && !_0x4a2fa4['classList']['contains']('msg-note') ? _0x4a2fa4['_msg']?.['user_id'] ?? null: null;
  }
  let _0x4e2bb9 = !0x0, _0x526b90 = 0x0;
  function _0x38972d() {
    _0x4e2bb9 = !0x0, _0x257866['scrollTop'] = _0x257866['scrollHeight'];
  }
  _0x257866['addEventList' + 'ener']('load', () => {
    _0x4e2bb9 && _0x38972d();
  }, !0x0), _0x257866['addEventList' + 'ener']('loadedmetada' + 'ta', () => {
    _0x4e2bb9 && _0x38972d();
  }, !0x0), window['ResizeObserv' + 'er'] && new ResizeObserver(() => {
    _0x4e2bb9 && _0x38972d();
  })['observe'](_0x257866);
  let _0xaf5b84 = 0x0, _0x116042 = !0x1, _0xa5552 = !0x1, _0x3da4c6 = null, _0x35d979 = document['createElemen' + 't']('div');
  _0x35d979['className'] = 'history-note';
  function _0x23f2ae() {
    _0xaf5b84 = 0x0, _0x116042 = !0x1, _0xa5552 = !0x1, _0x3da4c6 = null, _0x35d979['remove']();
  }
  function _0x593a52() {
    _0x35d979['remove'](), !_0x116042 && _0xaf5b84 && (_0x35d979['textContent'] = _0x3da4c6 ? 'This\x20is\x20ever' + 'ything from ' + 'the last ' + _0x3da4c6 + '\x20hours\x20in\x20#' + _0xc2bf1f['VkIJl'](_0x4c8a3c, _0x5dbbb2)['name'] + ('.\x20Messages\x20h' + 'ere are dele' + 'ted ') + _0x3da4c6 + (' hours after' + ' they\'re sen' + 't.'): _0x50b1e6(_0x5dbbb2) ? 'This is the ' + 'start of thi' + 's post.': 'This is the ' + 'start\x20of\x20you' + 'r conversati' + 'on.', _0x257866['insertBefore'](_0x35d979, _0x257866['querySelecto' + 'r']('.msg')));
  }
  async function _0x21a564() {
    if (!_0x116042 || _0xa5552 || _0x201eef || !_0xaf5b84) return;
    _0xa5552 = !0x0;
    try {
      let _0x337623 = await fetch('/api/chat/me' + 'ssages?chann' + 'el=' + _0x5624cb + '&before=' + _0xaf5b84);
      if (!_0x337623['ok'] || _0xc2bf1f['oOiEj'](_0x5624cb, _0x5dbbb2)) return;
      let _0x11fec3 = await _0x337623['json'](), _0x1c84e9 = _0x11fec3['messages'] || [];
      if (_0x116042 = !!_0x11fec3['has_more'], _0x1c84e9['length']) {
        let _0x3fa4a6 = _0xc2bf1f['fuyjG'](_0x257866['scrollHeight'], _0x257866['scrollTop']), _0x49958c = [..._0x257866['querySelecto' + 'rAll']('.msg')]['map'](_0x165167 => _0x165167['_msg'])['filter'](_0x3a6790 => _0x3a6790 && _0x3a6790['id']);
        _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x154058 => _0x154058['remove']()), _0x2f9f38 = null, _0x1c84e9['concat'](_0x49958c)['forEach'](_0x4fb984 => _0x479e66(_0x4fb984, !0x1)), _0xaf5b84 = _0x1c84e9[0x0]['id'], _0x257866['scrollTop'] = _0x257866['scrollHeight'] - _0x3fa4a6;
      }
      _0x593a52();
    } catch {}finally {
      _0xa5552 = !0x1;
    }
  }
  let _0x4fa5b3 = (Number(navigator['deviceMemory']) || 0x4) <= 0x4 || (navigator['hardwareConc' + 'urrency'] || 0x8) <= 0x2, _0x3ba138 = _0x4fa5b3 ? 0xc8: 0x1f4, _0x1274cb = _0x4fa5b3 ? 0x78: 0x12c;
  function _0x63cc26() {
    let _0x41c9b3 = _0x257866['querySelecto' + 'rAll']('.msg');
    if (_0x41c9b3['length'] <= _0x3ba138 || _0xa5552) return;
    let _0x33c530 = [..._0x41c9b3]['slice'](_0x41c9b3['length'] - _0x1274cb)['map'](_0x4cd1b9 => _0x4cd1b9['_msg']);
    _0x33c530['some'](_0x12094b => !_0x12094b || !_0x12094b['id']) || (_0x41c9b3['forEach'](_0x35f9a0 => _0x35f9a0['remove']()), _0x2f9f38 = null, _0x33c530['forEach'](_0x118809 => _0x479e66(_0x118809, !0x1)), _0xaf5b84 = _0x33c530[0x0]['id'], _0x116042 = !0x0, _0x593a52(), _0x1200eb());
  }
  _0x257866['addEventList' + 'ener']('scroll', () => {
    let _0x2e0e65 = _0x257866['scrollTop'] < _0x526b90;
    _0x526b90 = _0x257866['scrollTop'], _0x52d919() ? _0x4e2bb9 = !0x0: _0x2e0e65 && (_0x4e2bb9 = !0x1), _0x257866['scrollTop'] < 0xc8 && _0xc2bf1f['ShjIb'](_0x21a564);
  }, {
    'passive': !0x0
  });
  let _0x3a1425 = _0xc2bf1f['BkPCl'](_0x15bd9a, 'room-loading'), _0xed4a43 = 0x0, _0x27cc51 = 0x0, _0x460545 = !0x1;
  function _0x1b147b() {
    _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x45204e => _0x45204e['remove']()), _0x23f2ae(), _0x374d21 = 0x0, _0x2f9f38 = null, _0x32d00f = 0x0, _0x5cb640(!0x0);
  }
  async function _0x5cb640(_0xb3052a) {
    const _0x14c84c = {
      'whsOW': function(_0x509250, _0x339911, _0x16fcee) {
        return _0x509250(_0x339911, _0x16fcee);
      }, 'PPsUP': function(_0x28c606, _0x5d6683) {
        return _0xc2bf1f['kqVnd'](_0x28c606, _0x5d6683);
      }
    };
    if (_0x5bded3(_0x9976ea)) {
      _0x3a1425['hidden'] = !0x0;
      return;
    }
    if (_0x575ffa(_0x9976ea)) {
      _0x3a1425['hidden'] = !0x0, _0x256c73(_0xb3052a);
      return;
    }
    if (_0xb3052a) _0xed4a43 += 0x1, _0x460545 = !0x0;
    else {
      if (_0x27cc51 !== _0xed4a43) {
        _0x460545 || _0x5cb640(!0x0);
        return;
      }
    }
    let _0x32fa87 = _0xed4a43;
    _0xb3052a && (_0x3a1425['hidden'] = !0x1, _0x48ed4a['hidden'] = !0x0);
    try {
      let _0x1debaf = _0xb3052a ? '/api/chat/me' + 'ssages?chann' + 'el=' + _0x9976ea: '/api/chat/me' + 'ssages?chann' + 'el=' + _0x9976ea + '&since=' + _0x374d21 + ('&edits_since' + '=') + _0x32d00f, _0x1856c0 = await fetch(_0x1debaf);
      if (_0x1856c0['status'] === 0x191) {
        _0x3f41c1();
        return;
      }
      if (!_0x1856c0['ok'] || _0x9976ea !== _0x5dbbb2 || _0x32fa87 !== _0xed4a43) return;
      _0xb3052a && (_0x27cc51 = _0x32fa87);
      let _0x1ad740 = await _0x1856c0['json']();
      if (_0x1ad740['gap'] && _0x4e2bb9 && !_0x201eef) {
        _0x1b147b();
        return;
      }
      _0x1693be(_0x1ad740['me_timeout'], _0x1ad740['me_warnings']), _0x1ad740['now'] && (_0x32d00f = _0x1ad740['now']), (_0x1ad740['edited'] || [])['forEach'](_0x3f1622);
      let _0x1c6f07 = _0x1ad740['messages'] || [];
      if (_0xb3052a && (_0x116042 = !!_0x1ad740['has_more'], _0x3da4c6 = _0x1ad740['retention_ho' + 'urs'] || null, _0xaf5b84 = _0x1c6f07['length'] ? _0x1c6f07[0x0]['id']: 0x0), !_0x1c6f07['length']) {
        _0xb3052a && (_0x48ed4a['hidden'] = !0x1), _0x1fcb97();
        return;
      }
      let _0x586ca0 = _0xb3052a || _0x52d919();
      _0x48ed4a['hidden'] = !0x0, _0x1c6f07['forEach'](_0x5af314 => {
        let _0x5e58bb = _0x14c84c['whsOW'](_0x479e66, _0x5af314, !0x1);
        _0xb3052a || _0x5e58bb['classList']['add']('msg-in'), _0x14c84c['PPsUP'](_0x5af314['id'], _0x374d21) && (_0x374d21 = _0x5af314['id']);
      }), _0xb3052a && _0x593a52(), _0x586ca0 && !_0xb3052a && _0x63cc26(), _0x586ca0 && _0xc2bf1f['YNopr'](_0x38972d), _0x1fcb97();
    } catch {}finally {
      _0xb3052a && _0x32fa87 === _0xed4a43 && (_0x460545 = !0x1, _0x9976ea === _0x5dbbb2 && (_0x3a1425['hidden'] = !0x0));
    }
  }
  let _0x5c19b2 = new Map(), _0x116dc9 = null, _0x2b8794 = null, _0x4f0129 = 0x0;
  function _0x1fcb97() {
    const _0x476aeb = {
      'pDkvx': function(_0x566617) {
        return _0x566617();
      }
    };
    if (!_0x374d21 || !_0xc2bf1f['yTQmE'](Ie) || _0xc2bf1f['rhlqy'](_0x5c19b2['get'](_0x5dbbb2) || 0x0, _0x374d21)) return;
    let _0x1e9cb4 = _0xc2bf1f['NUpsl'](_0x4f0129, 0xbb8) - Date['now']();
    if (_0x1e9cb4 > 0x0) {
      _0x2b8794 ||= _0xc2bf1f['reYmK'](setTimeout, () => {
        _0x2b8794 = null, _0x476aeb['pDkvx'](_0x1fcb97);
      }, _0x1e9cb4);
      return;
    }
    _0x4f0129 = Date['now'](), _0x5c19b2['set'](_0x5dbbb2, _0x374d21), _0x5a3612('POST', '/read', {
      'channel': _0x5dbbb2, 'id': _0x374d21
    })['catch'](() => {}), _0x116dc9 && (_0x116dc9['channels'][_0x5dbbb2] && (_0x116dc9['channels'][_0x5dbbb2] = {
      'unread': 0x0, 'mentions': 0x0
    }), _0x5dbbb2 in _0x116dc9['dms'] && (_0x116dc9['dms'][_0x5dbbb2] = 0x0), _0x4d75f4());
  }
  _0xc2bf1f['blduB'](Le, _0x5236f9 => {
    _0x5236f9 && _0x1fcb97();
  });
  function _0x4b9b45(_0x25071a) {
    try {
      window['top']['__achromaShe' + 'll']?.['setChatBadge']?.(_0x25071a);
    } catch {}
  }
  function _0x2089cb(_0x19f2db, _0x4da072, _0x312066) {
    let _0x11f07 = _0x19f2db['querySelecto' + 'r']('.channel-bad' + 'ge');
    if (_0xc2bf1f['mFviy'](!_0x4da072, !_0x312066)) {
      _0x11f07?.['remove'](), _0x19f2db['classList']['remove']('unread');
      return;
    }
    _0x19f2db['classList']['add']('unread'), _0x11f07 || (_0x11f07 = document['createElemen' + 't']('span'), _0x11f07['className'] = 'channel-badg' + 'e', _0x19f2db['appendChild'](_0x11f07)), _0x11f07['classList']['toggle']('dot', !_0x4da072), _0x11f07['textContent'] = _0x4da072 ? String(_0x4da072 > 0x63 ? '99+': _0x4da072): '';
  }
  function _0x4d75f4() {
    if (!_0x116dc9) return;
    let _0x5410dc = 0x0;
    document['querySelecto' + 'rAll']('.channel-row' + '[data-channe' + 'l]')['forEach'](_0x53f03c => {
      let _0x59a5d2 = _0x53f03c['dataset']['channel'], _0x39e09a = _0xc2bf1f['KoFEB'](_0x59a5d2, _0x5dbbb2);
      if (_0xc2bf1f['qhElm'](_0x1dc9ed, _0x59a5d2)) {
        let _0x312d3c = _0x39e09a ? 0x0: _0x116dc9['dms'][_0x59a5d2] || 0x0;
        _0x5410dc += _0x312d3c, _0x2089cb(_0x53f03c, _0x312d3c, !0x1);
      } else {
        let _0x248120 = _0x116dc9['channels'][_0x59a5d2] || {
          'unread': 0x0, 'mentions': 0x0
        }, _0x5cd14e = _0x39e09a ? 0x0: _0x248120['mentions'];
        _0x5410dc += _0x5cd14e, _0x2089cb(_0x53f03c, _0x5cd14e, !_0x39e09a && _0xc2bf1f['kqVnd'](_0x248120['unread'], 0x0));
      }
    }), _0xc2bf1f['yiIpT'](_0x4b9b45, _0x5410dc);
  }
  async function _0xadd0de() {
    try {
      let _0x1127bd = await fetch('/api/chat/un' + 'read');
      if (!_0x1127bd['ok']) return;
      _0x116dc9 = await _0x1127bd['json'](), Object['keys'](_0x116dc9['dms'])['some'](_0x11d87d => !_0x23f951['has'](_0x11d87d) && !_0x367405['has'](_0x11d87d)) && _0xc2bf1f['ImkIv'](_0x91d9b5), _0x4d75f4();
    } catch {}
  }
  let _0x5aa2d6 = _0x15bd9a('dm-list'), _0x21e989 = _0xc2bf1f['vFNui'](_0x15bd9a, 'dm-empty'), _0x270db4 = _0x15bd9a('friend-reque' + 'sts'), _0x204f44 = 'achroma-frie' + 'nd-requests-' + 'collapsed';
  function _0x550960(_0xe86a7b, _0x362caf, _0x233b24, _0xc2b5e3 = 0x0) {
    let _0x1d2614 = document['createElemen' + 't']('button');
    _0x1d2614['type'] = 'button', _0x1d2614['className'] = 'channel-row ' + 'dm-row' + (_0xc2bf1f['mRhXX'](_0xe86a7b, _0x5dbbb2) ? '\x20current': ''), _0x1d2614['dataset']['channel'] = _0xe86a7b;
    let _0x1bfbc3 = document['createElemen' + 't']('span');
    _0x1bfbc3['className'] = 'channel-item';
    let _0x554db1 = document['createElemen' + 't']('span');
    _0x554db1['className'] = 'dm-avatar' + (_0x362caf['online'] ? ' online': ''), _0x554db1['innerHTML'] = _0x48c5a5(_0x362caf);
    let _0x34962b = document['createElemen' + 't']('span');
    _0x34962b['className'] = 'dm-text';
    let _0x2fe2f4 = document['createElemen' + 't']('span');
    if (_0x2fe2f4['className'] = 'channel-name', _0x2fe2f4['textContent'] = _0xc2bf1f['YOpbg'](_0x44058f, _0x362caf), _0xc2b5e3 >= 0x2) {
      let _0x3ce0e2 = document['createElemen' + 't']('span');
      _0x3ce0e2['className'] = 'dm-name-line';
      let _0x358eba = document['createElemen' + 't']('span');
      _0x358eba['className'] = 'name-streak', _0xae476f(_0x358eba, _0xc2b5e3, 0x2), _0x358eba['title'] = _0xc2b5e3 + ('-day streak ' + 'with ') + _0xc2bf1f['dunpf'](_0x44058f, _0x362caf), _0x3ce0e2['append'](_0x2fe2f4, _0x358eba), _0x34962b['appendChild'](_0x3ce0e2);
    } else _0x34962b['appendChild'](_0x2fe2f4);
    if (_0x233b24) {
      let _0x3733dc = document['createElemen' + 't']('span');
      _0x3733dc['className'] = 'dm-sub', _0x3733dc['textContent'] = _0x233b24, _0x34962b['appendChild'](_0x3733dc);
    }
    return _0x1bfbc3['append'](_0x554db1, _0x34962b), _0x1d2614['append'](_0x1bfbc3, _0x54b316(_0xe86a7b)), _0x1d2614['addEventList' + 'ener']('click', () => _0x3db857(_0xe86a7b)), _0x1d2614['dataset']['search'] = (_0x44058f(_0x362caf) + '\x20' + (_0x362caf['username'] || ''))['toLowerCase'](), _0x1d2614;
  }
  function _0x54b316(_0x497e74) {
    let _0x5c60eb = document['createElemen' + 't']('span');
    _0x5c60eb['className'] = 'dm-call', _0x5c60eb['setAttribute']('role', 'button'), _0x5c60eb['tabIndex'] = 0x0, _0x5c60eb['title'] = 'Start\x20a\x20voic' + 'e call', _0x5c60eb['setAttribute']('aria-label', 'Start a voic' + 'e\x20call'), _0x5c60eb['innerHTML'] = '<i data-luci' + 'de="phone"><' + '/i>';
    let _0x30af96 = _0x337abe => {
      _0x337abe['stopPropagat' + 'ion'](), _0x3db857(_0x497e74), _0xd2e51f(_0x497e74);
    };
    return _0x5c60eb['addEventList' + 'ener']('click', _0x30af96), _0x5c60eb['addEventList' + 'ener']('keydown', _0x5efbdd => {
      (_0xc2bf1f['dMpNt'](_0x5efbdd['key'], 'Enter') || _0x5efbdd['key'] === '\x20') && (_0x5efbdd['preventDefau' + 'lt'](), _0x30af96(_0x5efbdd));
    }), _0x5c60eb;
  }
  function _0x12b035(_0x50c368, _0x3f6a9a, _0x5f0860) {
    let _0x32ce0b = document['createElemen' + 't']('button');
    _0x32ce0b['type'] = 'button', _0x32ce0b['className'] = 'channel-row ' + 'dm-row' + (_0xc2bf1f['voGBR'](_0x50c368, _0x5dbbb2) ? ' current': ''), _0x32ce0b['dataset']['channel'] = _0x50c368;
    let _0x3fbca4 = document['createElemen' + 't']('span');
    _0x3fbca4['className'] = 'channel-item';
    let _0x94b1e3 = document['createElemen' + 't']('span');
    _0x94b1e3['className'] = 'dm-avatar\x20gr' + 'oup-avatar', _0x94b1e3['innerHTML'] = _0x3f6a9a['members']['filter'](_0x42f185 => !_0x581f5c || _0x42f185['id'] !== _0x581f5c['id'])['slice'](0x0, 0x2)['map'](_0x478832 => '<span class=' + '\x22group-avata' + 'r-face">' + _0x48c5a5(_0x478832) + '</span>')['join']('');
    let _0x27d783 = document['createElemen' + 't']('span');
    _0x27d783['className'] = 'dm-text';
    let _0x466cbb = document['createElemen' + 't']('span');
    _0x466cbb['className'] = 'channel-name', _0x466cbb['textContent'] = _0x3f6a9a['display_name'];
    let _0x2d506c = document['createElemen' + 't']('span');
    return _0x2d506c['className'] = 'dm-sub', _0x2d506c['textContent'] = _0x5f0860 || _0x3f6a9a['members']['length'] + ' members', _0x27d783['append'](_0x466cbb, _0x2d506c), _0x3fbca4['append'](_0x94b1e3, _0x27d783), _0x32ce0b['append'](_0x3fbca4, _0xc2bf1f['wWaGl'](_0x54b316, _0x50c368)), _0x32ce0b['addEventList' + 'ener']('click', () => _0x3db857(_0x50c368)), _0x32ce0b['dataset']['search'] = [_0x3f6a9a['display_name'], ..._0x3f6a9a['members']['flatMap'](_0x1e05ff => [_0x44058f(_0x1e05ff), _0x1e05ff['username']])]['join']('\x20')['toLowerCase'](), _0x32ce0b;
  }
  let _0x1c10f4 = _0x15bd9a('dm-search'), _0x117cdd = _0x15bd9a('dm-search-cl' + 'ear'), _0x2673c6 = _0x15bd9a('dm-search-em' + 'pty');
  function _0x5b8002() {
    let _0x3986a5 = _0x1c10f4['value']['trim']()['toLowerCase']();
    _0x117cdd['hidden'] = !_0x3986a5;
    let _0x5f1c30 = 0x0;
    for (let _0x20c49c of _0x5aa2d6['children']) {
      let _0x20fffd = !_0x3986a5 || (_0x20c49c['dataset']['search'] || '')['includes'](_0x3986a5);
      _0x20c49c['hidden'] = !_0x20fffd, _0x20fffd && _0x5f1c30++;
    }
    _0x270db4['hidden'] = !!_0x3986a5, _0x2673c6['hidden'] = !_0x3986a5 || _0x5f1c30 > 0x0, _0x3986a5 && !_0x5f1c30 && (_0x2673c6['textContent'] = 'No\x20conversat' + 'ions\x20match\x20“' + _0x1c10f4['value']['trim']() + '”.');
  }
  _0x1c10f4['addEventList' + 'ener']('input', _0x5b8002), _0x1c10f4['addEventList' + 'ener']('keydown', _0x5b003f => {
    if (_0x5b003f['key'] === 'Escape' && (_0x1c10f4['value'] = '', _0x5b8002(), _0x1c10f4['blur']()), _0x5b003f['key'] === 'Enter') {
      let _0x1925f2 = [..._0x5aa2d6['children']]['find'](_0x145675 => !_0x145675['hidden']);
      _0x1925f2 && _0x1925f2['click']();
    }
  }), _0x117cdd['addEventList' + 'ener']('click', () => {
    _0x1c10f4['value'] = '', _0x5b8002(), _0x1c10f4['focus']();
  }), document['addEventList' + 'ener']('keydown', _0x1e37bc => {
    (_0x1e37bc['ctrlKey'] || _0x1e37bc['metaKey']) && !_0x1e37bc['shiftKey'] && !_0x1e37bc['altKey'] && _0x1e37bc['key']['toLowerCase']() === 'k' && (_0x1e37bc['preventDefau' + 'lt'](), _0x1c10f4['scrollIntoVi' + 'ew']({
      'block': 'center'
    }), _0x1c10f4['focus'](), _0x1c10f4['select']());
  });
  let _0x6eba57 = {
    'friends': []
  };
  var _0x44f31a = new Set();
  function _0x29f565(_0x23ae21) {
    const _0x3ad0a6 = {
      'JyAgx': function(_0x55f98d, _0x398f96, _0x28694f, _0x35d898, _0x4c035d) {
        return _0x55f98d(_0x398f96, _0x28694f, _0x35d898, _0x4c035d);
      }, 'wOyKp': function(_0x2fbb11, _0x47315b) {
        return _0x2fbb11 !== _0x47315b;
      }, 'uqlSY': function(_0x33434d, _0x49420c, _0x308ea1, _0x1845ce) {
        return _0x33434d(_0x49420c, _0x308ea1, _0x1845ce);
      }
    };
    _0x6eba57 = _0x23ae21, _0x44f31a = new Set(_0x23ae21['hidden_dms'] || []), _0x23f951['clear'](), _0x367405['clear']();
    let _0x2a3e50 = new Set(_0x23ae21['friends']['map'](_0x3aab11 => _0x3aab11['id']));
    _0x270db4['innerHTML'] = '';
    let _0xf6f6ec = _0x270db4;
    if (_0x23ae21['incoming']['length']) {
      let _0x4ae974 = null;
      try {
        _0x4ae974 = localStorage['getItem'](_0x204f44);
      } catch {}let _0x2f66eb = _0x4ae974 === null ? _0x23ae21['incoming']['length'] > 0x3: _0x4ae974 === '1', _0x4317b1 = document['createElemen' + 't']('button');
      _0x4317b1['type'] = 'button', _0x4317b1['className'] = 'fr-toggle', _0x4317b1['setAttribute']('aria-expande' + 'd', String(!_0x2f66eb)), _0x4317b1['innerHTML'] = '<i data-luci' + 'de=\x22chevron-' + 'right" class' + '="fr-chevron' + '"></i><span>' + 'Friend reque' + 'sts</span><s' + 'pan\x20class=\x22f' + 'r-count\x22>' + _0x23ae21['incoming']['length'] + '</span>', _0xf6f6ec = document['createElemen' + 't']('div'), _0xf6f6ec['className'] = 'fr-list', _0xf6f6ec['hidden'] = _0x2f66eb, _0x4317b1['addEventList' + 'ener']('click', () => {
        let _0x567aef = _0xc2bf1f['oOiEj'](_0x4317b1['getAttribute']('aria-expande' + 'd'), 'true');
        _0x4317b1['setAttribute']('aria-expande' + 'd', String(_0x567aef)), _0xf6f6ec['hidden'] = !_0x567aef;
        try {
          localStorage['setItem'](_0x204f44, _0x567aef ? '0': '1');
        } catch {}
      }), _0x270db4['append'](_0x4317b1, _0xf6f6ec);
    }
    _0x23ae21['incoming']['forEach'](_0x48a2a2 => {
      let _0x2465ab = document['createElemen' + 't']('div');
      _0x2465ab['className'] = 'friend-reque' + 'st';
      let _0x2049a1 = document['createElemen' + 't']('span');
      _0x2049a1['className'] = 'dm-avatar', _0x2049a1['innerHTML'] = _0x48c5a5(_0x48a2a2);
      let _0x164d5f = document['createElemen' + 't']('button');
      _0x164d5f['type'] = 'button', _0x164d5f['className'] = 'friend-reque' + 'st-name', _0x164d5f['textContent'] = _0x44058f(_0x48a2a2), _0x164d5f['title'] = '@' + _0x48a2a2['username'] + (' wants to be' + '\x20friends'), _0x164d5f['addEventList' + 'ener']('click', () => _0x4e80dc(_0x48a2a2['id']));
      let _0x4896b1 = document['createElemen' + 't']('button');
      _0x4896b1['type'] = 'button', _0x4896b1['className'] = 'friend-reque' + 'st-btn accep' + 't', _0x4896b1['title'] = 'Accept', _0x4896b1['setAttribute']('aria-label', 'Accept ' + _0x48a2a2['username']), _0x4896b1['innerHTML'] = '<i\x20data-luci' + 'de="check"><' + '/i>', _0x4896b1['addEventList' + 'ener']('click', () => _0x48ad3d(_0x48a2a2['id'], !0x0));
      let _0x1e273b = document['createElemen' + 't']('button');
      _0x1e273b['type'] = 'button', _0x1e273b['className'] = 'friend-reque' + 'st-btn', _0x1e273b['title'] = 'Decline', _0x1e273b['setAttribute']('aria-label', 'Decline ' + _0x48a2a2['username']), _0x1e273b['innerHTML'] = '<i\x20data-luci' + 'de=\x22x\x22></i>', _0x1e273b['addEventList' + 'ener']('click', () => _0x48ad3d(_0x48a2a2['id'], !0x1)), _0x2465ab['append'](_0x2049a1, _0x164d5f, _0x4896b1, _0x1e273b), _0xf6f6ec['appendChild'](_0x2465ab);
    }), _0x5aa2d6['innerHTML'] = '';
    let _0x5ee31d = new Set();
    _0x23ae21['conversation' + 's']['forEach'](_0x319788 => {
      let _0x1e01bb = _0x319788['last'] && _0x581f5c && _0x319788['last']['user_id'] === _0x581f5c['id'], _0x28b8e1 = _0x319788['last'] ? '' + (_0x1e01bb ? 'You:\x20': '') + _0x319788['last']['body']: '';
      if (_0x319788['group']) {
        _0x367405['set'](_0x319788['channel'], _0x319788['group']), _0x5aa2d6['appendChild'](_0x12b035(_0x319788['channel'], _0x319788['group'], _0x28b8e1));
        return;
      }
      _0x5ee31d['add'](_0x319788['user']['id']), !(_0x319788['hidden'] && _0x319788['channel'] !== _0x5dbbb2) && (_0x23f951['set'](_0x319788['channel'], {
        ..._0x319788['user'], 'isFriend': _0x319788['friends']
      }), _0x5aa2d6['appendChild'](_0x3ad0a6['JyAgx'](_0x550960, _0x319788['channel'], _0x319788['user'], _0x28b8e1, _0x319788['streak'] || 0x0)));
    }), _0x23ae21['friends']['filter'](_0x5cec59 => !_0x5ee31d['has'](_0x5cec59['id']))['forEach'](_0x5e16f5 => {
      let _0x42fec3 = _0xe88f30(_0x5e16f5['id']);
      _0x44f31a['has'](_0x42fec3) && _0x3ad0a6['wOyKp'](_0x42fec3, _0x5dbbb2) || (_0x23f951['set'](_0x42fec3, {
        ..._0x5e16f5, 'isFriend': !0x0
      }), _0x5aa2d6['appendChild'](_0x3ad0a6['uqlSY'](_0x550960, _0x42fec3, _0x5e16f5, _0x5e16f5['online'] ? 'Online': '')));
    }), _0x23f951['forEach']((_0x5771ad, _0x57cda3) => {
      _0x5771ad['isFriend'] = _0x2a3e50['has'](_0x5771ad['id']);
    }), _0x21e989['hidden'] = !!(_0x23ae21['conversation' + 's']['length'] || _0x23ae21['friends']['length'] || _0x23ae21['incoming']['length']), _0x5b8002(), _0x1dc9ed(_0x5dbbb2) && (_0x463b6a(_0x5dbbb2), !_0x23f951['has'](_0x5dbbb2) && !_0x367405['has'](_0x5dbbb2) && _0x3db857(_0x8a4af9)), _0x4d75f4(), _0x656a70(), _0x37b093();
  }
  async function _0x91d9b5() {
    try {
      let _0x3ac9a1 = await fetch('/api/chat/fr' + 'iends');
      if (_0x3ac9a1['status'] === 0x191) {
        _0xc2bf1f['Bjshf'](_0x3f41c1);
        return;
      }
      if (!_0x3ac9a1['ok']) return;
      _0x29f565(await _0x3ac9a1['json']());
    } catch {}
  }
  async function _0x48ad3d(_0x115561, _0x1ad830) {
    try {
      await fetch('/api/chat/us' + 'ers/' + _0x115561 + ('/friend-requ' + 'est'), {
        'method': _0x1ad830 ? 'POST': 'DELETE'
      });
    } catch {}_0x91d9b5();
  }
  function _0x279fd0(_0x56d3b0) {
    let _0x553086 = _0xe88f30(_0x56d3b0['id']);
    _0x23f951['has'](_0x553086) || _0x23f951['set'](_0x553086, {
      ..._0x56d3b0, 'isFriend': !0x0
    }), _0x205afe['close'](), _0x3db857(_0x553086), _0x44f31a['has'](_0x553086) ? fetch('/api/chat/dm' + 's/' + _0x553086 + '/hide', {
      'method': 'DELETE'
    })['catch'](() => {})['finally'](_0x91d9b5): _0x91d9b5();
  }
  async function _0x4b70df(_0x1d1739) {
    _0x1d1739 === _0x5dbbb2 && _0x3db857(_0x8a4af9);
    try {
      let _0x4e08bd = await fetch('/api/chat/dm' + 's/' + _0x1d1739 + '/hide', {
        'method': 'POST'
      });
      if (_0x4e08bd['status'] === 0x191) {
        _0x3f41c1();
        return;
      }
      _0x4e08bd['ok'] || _0x227489('Could not re' + 'move that.');
    } catch {
      _0x227489('Could not re' + 'ach\x20the\x20serv' + 'er.');
    }
    _0x91d9b5();
  }
  function _0x3a3937(_0x891d68) {
    let _0x26f32b = _0x891d68['attachment'], _0x229fd4 = document['createElemen' + 't']('div');
    _0x229fd4['className'] = 'gift-card';
    let _0x3a1efb = document['createElemen' + 't']('span');
    _0x3a1efb['className'] = 'gift-card-ic' + 'on', _0x3a1efb['innerHTML'] = _0x3b4e60('gift');
    let _0x192b86 = document['createElemen' + 't']('span');
    _0x192b86['className'] = 'gift-card-te' + 'xt';
    let _0x3428d2 = _0x26f32b['coins'] ? _0x26f32b['coins'] + ' coins': _0x26f32b['category'] === 'name_color' ? 'the\x20' + _0x26f32b['item_name'] + ' name colour': _0x26f32b['category'] === 'title' ? 'the\x20' + _0x26f32b['item_name'] + '\x20title': 'a\x20' + String(_0x26f32b['item_name'] || 'gift')['toLowerCase'](), _0x475f19 = document['createElemen' + 't']('strong');
    _0x475f19['textContent'] = _0x581f5c && _0xc2bf1f['GxMJW'](_0x891d68['user_id'], _0x581f5c['id']) ? 'You sent ' + _0x3428d2: _0xc2bf1f['qwJMy'](_0x44058f, _0x891d68) + ' sent you ' + _0x3428d2;
    let _0xc9c248 = document['createElemen' + 't']('span');
    return _0xc9c248['textContent'] = _0x26f32b['coins'] ? 'Added to the' + ' balance in ' + 'the\x20Shop': 'Ready\x20to\x20use' + ' in the Shop', _0x192b86['append'](_0x475f19, _0xc9c248), _0x229fd4['append'](_0x3a1efb, _0x192b86), _0x229fd4;
  }
  let _0x5e7507 = _0x5e9269(_0x15bd9a('gift-modal')), _0x43f95a = [0x19, 0x32, 0x64, 0xfa, 0x1f4], _0x5cd164 = null, _0x24e9eb = 'coins', _0x39500d = null, _0x290f75 = 0x1f4;
  function _0xea9174(_0x526571) {
    _0x24e9eb = _0x526571, _0xc2bf1f['qwJMy'](_0x15bd9a, 'gift-tab-coi' + 'ns')['classList']['toggle']('selected', _0xc2bf1f['uNdqj'](_0x526571, 'coins')), _0x15bd9a('gift-tab-ite' + 'm')['classList']['toggle']('selected', _0x526571 === 'item'), _0x15bd9a('gift-tab-coi' + 'ns')['setAttribute']('aria-checked', String(_0x526571 === 'coins')), _0x15bd9a('gift-tab-ite' + 'm')['setAttribute']('aria-checked', String(_0x526571 === 'item')), _0x15bd9a('gift-coins')['hidden'] = _0x526571 !== 'coins', _0xc2bf1f['QJFIQ'](_0x15bd9a, 'gift-items')['hidden'] = _0x526571 !== 'item', _0x330ad4();
  }
  function _0x330ad4() {
    let _0x9ca30c = _0xc2bf1f['ReCAm'](Number, _0x15bd9a('gift-amount')['value']), _0x3219f7 = _0x24e9eb === 'coins' ? _0x9ca30c: _0x39500d?.['price'];
    _0x15bd9a('gift-send')['disabled'] = !_0x3219f7 || _0xc2bf1f['uNdqj'](_0x24e9eb, 'coins') && (_0xc2bf1f['prItn'](_0x9ca30c, 0xa) || _0x9ca30c > _0x290f75), _0x15bd9a('gift-send')['textContent'] = _0x3219f7 ? 'Send\x20gift\x20(' + _0x3219f7 + ' coins)': 'Send gift';
  }
  function _0x5cffe5(_0x44650d, _0x90685c) {
    _0x90685c['color'] && (_0x44650d['style']['color'] = _0x90685c['color']), _0x90685c['gradient'] && (_0x44650d['style']['backgroundIm' + 'age'] = 'linear-gradi' + 'ent(90deg,\x20' + _0x90685c['gradient']['join'](',\x20') + ')', _0x44650d['style']['webkitBackgr' + 'oundClip'] = 'text', _0x44650d['style']['backgroundCl' + 'ip'] = 'text', _0x44650d['style']['webkitTextFi' + 'llColor'] = 'transparent');
  }
  async function _0x475191(_0x4180e5) {
    _0x5cd164 = _0x4180e5, _0x39500d = null, _0x15bd9a('gift-title')['textContent'] = 'Send ' + _0x44058f(_0x4180e5) + ' a gift', _0x15bd9a('gift-error')['hidden'] = !0x0, _0x15bd9a('gift-note')['value'] = '', _0x15bd9a('gift-amount')['value'] = '50';
    let _0x2fa1a7 = _0x15bd9a('gift-chips');
    _0x2fa1a7['innerHTML'] = '', _0x43f95a['forEach'](_0x5a2551 => {
      let _0x5a8adb = document['createElemen' + 't']('button');
      _0x5a8adb['type'] = 'button', _0x5a8adb['className'] = 'gift-chip', _0x5a8adb['textContent'] = String(_0x5a2551), _0x5a8adb['addEventList' + 'ener']('click', () => {
        _0x15bd9a('gift-amount')['value'] = String(_0x5a2551), _0x330ad4();
      }), _0x2fa1a7['appendChild'](_0x5a8adb);
    }), _0xea9174('coins'), _0x5e7507['open']();
    let _0x3e445e = await _0xc2bf1f['vFNui'](fetch, '/api/chat/sh' + 'op')['catch'](() => null), _0x2b5325 = _0x3e445e && _0x3e445e['ok'] ? await _0x3e445e['json'](): null;
    _0x290f75 = _0x2b5325?.['unlimited'] ? 0xf4240: 0x1f4, _0x15bd9a('gift-amount')['max'] = String(_0x290f75), _0x2b5325?.['unlimited'] ? (_0x15bd9a('gift-balance')['innerHTML'] = _0x3b4e60('infinity') + ('Unlimited co' + 'ins'), [0x3e8, 0x1388]['forEach'](_0x4ef736 => {
      let _0x2eec73 = document['createElemen' + 't']('button');
      _0x2eec73['type'] = 'button', _0x2eec73['className'] = 'gift-chip', _0x2eec73['textContent'] = _0x4ef736['toLocaleStri' + 'ng']('en-GB'), _0x2eec73['addEventList' + 'ener']('click', () => {
        _0x15bd9a('gift-amount')['value'] = String(_0x4ef736), _0x330ad4();
      }), _0x2fa1a7['appendChild'](_0x2eec73);
    }), _0x330ad4()): _0x15bd9a('gift-balance')['textContent'] = _0x2b5325 ? 'You\x20have\x20' + _0x2b5325['balance'] + ' coins': '';
    let _0x59dced = _0xc2bf1f['vbjNq'](_0x15bd9a, 'gift-items');
    _0x59dced['innerHTML'] = '', (_0x2b5325?.['items'] || [])['filter'](_0x252c8d => !_0x252c8d['earned'] && _0x252c8d['price'])['forEach'](_0x4268b1 => {
      let _0x205807 = document['createElemen' + 't']('button');
      _0x205807['type'] = 'button', _0x205807['className'] = 'gift-item', _0x205807['setAttribute']('aria-pressed', 'false'), _0x205807['innerHTML'] = '<span\x20class=' + '"gift-item-n' + 'ame"></span>' + '<span class=' + '\x22gift-item-p' + 'rice"></span' + '>', _0x205807['querySelecto' + 'r']('.gift-item-n' + 'ame')['textContent'] = _0x4268b1['name'], _0x5cffe5(_0x205807['querySelecto' + 'r']('.gift-item-n' + 'ame'), _0x4268b1), _0x205807['querySelecto' + 'r']('.gift-item-p' + 'rice')['textContent'] = '' + _0x4268b1['price'], _0x205807['addEventList' + 'ener']('click', () => {
        _0x39500d = _0x4268b1, _0x59dced['querySelecto' + 'rAll']('.gift-item')['forEach'](_0x336321 => _0x336321['setAttribute']('aria-pressed', String(_0x336321 === _0x205807))), _0x330ad4();
      }), _0x59dced['appendChild'](_0x205807);
    });
  }
  _0xc2bf1f['sJwtM'](_0x15bd9a, 'gift-close')['addEventList' + 'ener']('click', () => _0x5e7507['close']()), _0x15bd9a('gift-tab-coi' + 'ns')['addEventList' + 'ener']('click', () => _0xea9174('coins')), _0x15bd9a('gift-tab-ite' + 'm')['addEventList' + 'ener']('click', () => _0xea9174('item')), _0x15bd9a('gift-amount')['addEventList' + 'ener']('input', _0x330ad4), _0xc2bf1f['BxFCC'](_0x15bd9a, 'profile-gift' + '-btn')['addEventList' + 'ener']('click', () => {
    _0x386745 && (_0x205afe['close'](), _0xc2bf1f['zkbZT'](_0x475191, _0x386745));
  }), _0x15bd9a('gift-send')['addEventList' + 'ener']('click', async() => {
    if (!_0x5cd164) return;
    _0x15bd9a('gift-send')['disabled'] = !0x0;
    let _0xd13ab = {
      'to': _0x5cd164['id'], 'note': _0x15bd9a('gift-note')['value']
    };
    _0x24e9eb === 'coins' ? _0xd13ab['coins'] = Number(_0x15bd9a('gift-amount')['value']): _0xd13ab['item_id'] = _0x39500d?.['id'];
    let _0x2395d2 = await _0xc2bf1f['CyZNP'](fetch, '/api/chat/gi' + 'fts', {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0xd13ab)
    })['catch'](() => null), _0x1b4e80 = _0x2395d2 ? await _0x2395d2['json']()['catch'](() => ({})): {};
    if (!_0x2395d2 || !_0x2395d2['ok']) {
      _0x15bd9a('gift-error')['textContent'] = _0x1b4e80['error'] || 'That\x20gift\x20di' + 'dn’t send.', _0x15bd9a('gift-error')['hidden'] = !0x1, _0x330ad4();
      return;
    }
    _0x5e7507['close'](), _0x3db857(_0x1b4e80['channel']), _0xc2bf1f['yTQmE'](_0x91d9b5);
  });
  let _0x2ba800 = (_0x52a569, _0x17cd76) => _0x52a569['reduce']((_0x901a56, _0x5f4950) => _0x901a56 + (_0x5f4950['price'] || 0x0), 0x0) + (_0x17cd76 || 0x0);
  function _0x4c0559(_0x1e7212) {
    return _0x5ec5a8('tw-coin') + '<span>' + _0x1e7212['toLocaleStri' + 'ng']() + '</span>';
  }
  function _0x51968c(_0x2b9e20) {
    let _0x202e1b = _0x2b9e20['category'] === 'nameplate' ? '/api/chat/sh' + 'op-assets/na' + 'meplates/' + _0x2b9e20['nameplate'] + '-still.webp': _0x2b9e20['category'] === 'profile_fram' + 'e' ? _0x2ae11e(_0x2b9e20['frame'], !0x0): _0x2b9e20['category'] === 'avatar_decor' + 'ation' ? _0x2b9e20['url']['replace']('.webp', '-still.webp'): _0x2b9e20['category'] === 'profile_effe' + 'ct' ? '/api/chat/sh' + 'op-assets/fx' + '/' + String(_0x2b9e20['id'])['replace']('fx-', '') + '-still.webp': null;
    if (!_0x202e1b) return null;
    let _0x53f3b1 = document['createElemen' + 't']('img');
    return _0x53f3b1['src'] = _0x202e1b, _0x53f3b1['alt'] = '', _0x53f3b1['className'] = _0x2b9e20['category'] === 'avatar_decor' + 'ation' ? 'tw-thumb-cur' + 'sor': 'tw-thumb-bg', _0x53f3b1;
  }
  function _0x1eb84f(_0x38b70b, _0x38760f) {
    let _0x44e7bb = document['createElemen' + 't']('span');
    if (_0x44e7bb['className'] = 'tw-thumb', _0x38b70b['category'] === 'name_color' || _0xc2bf1f['voGBR'](_0x38b70b['category'], 'name_font') || _0x38b70b['category'] === 'name_effect') {
      let _0x7d796 = document['createElemen' + 't']('span');
      _0x7d796['className'] = 'tw-thumb-aa', _0x7d796['textContent'] = _0x38760f || 'Aa', _0x5cffe5(_0x7d796, _0x38b70b), _0x597fa8(_0x7d796, _0x38b70b, _0x592ec1(null, null)), _0x44e7bb['appendChild'](_0x7d796);
    } else {
      if (_0x38b70b['category'] === 'title_color') _0x44e7bb['appendChild'](_0xd8da13('Title', _0x38b70b['color']));
      else {
        if (_0x38b70b['category'] === 'title') {
          let _0x2fea09 = _0xd8da13(_0x38b70b['name']);
          _0x2fea09['classList']['add']('tw-thumb-tit' + 'le'), _0x44e7bb['appendChild'](_0x2fea09);
        } else {
          if (_0x38b70b['category'] === 'background' && _0x2c4c69(_0x38b70b['background'])) {
            let _0x29747d = document['createElemen' + 't']('img');
            _0x29747d['className'] = 'tw-thumb-bg', _0x29747d['src'] = _0x2c4c69(_0x38b70b['background']), _0x29747d['alt'] = '', _0x44e7bb['appendChild'](_0x29747d);
          } else {
            if (_0x38b70b['category'] === 'cursor_trail' && _0x351e07[_0x38b70b['trail']]) {
              let _0x116ec0 = document['createElemen' + 't']('span');
              _0x116ec0['className'] = 'tw-pet', _0x116ec0['style']['backgroundIm' + 'age'] = 'url(' + _0x351e07[_0x38b70b['trail']] + ')', _0x44e7bb['appendChild'](_0x116ec0);
            } else {
              if (_0xc2bf1f['VEEcG'](_0x38b70b['category'], 'cursor_trail') && _0x4b3b74[_0x38b70b['trail']]) {
                let _0x3a6e75 = document['createElemen' + 't']('img');
                _0x3a6e75['className'] = 'tw-pet-img', _0x3a6e75['src'] = _0x4b3b74[_0x38b70b['trail']], _0x3a6e75['alt'] = '', _0x44e7bb['appendChild'](_0x3a6e75);
              } else {
                if (_0xc2bf1f['VEEcG'](_0x38b70b['category'], 'cursor') && _0x5c0a36(_0x38b70b['cursor'])) {
                  let _0x3690fb = document['createElemen' + 't']('img');
                  _0x3690fb['className'] = 'tw-thumb-cur' + 'sor', _0x3690fb['src'] = _0x5c0a36(_0x38b70b['cursor']), _0x3690fb['alt'] = '', _0x44e7bb['appendChild'](_0x3690fb);
                } else _0x51968c(_0x38b70b) ? _0x44e7bb['appendChild'](_0x51968c(_0x38b70b)): _0x44e7bb['innerHTML'] = _0x38b70b['id'] === 'streak-freez' + 'e' ? _0xc2bf1f['oLkTW'](_0x11fca5, 'tw-thumb-fla' + 'me', !0x0): _0x3b4e60('package');
              }
            }
          }
        }
      }
    }
    return _0x44e7bb;
  }
  function _0x345085(_0xdaf47d, _0x5cd1bf = 'div', _0x929d4c = '') {
    let _0x5e6a21 = document['createElemen' + 't'](_0x5cd1bf);
    _0x5e6a21['className'] = 'tw-tile', _0x5cd1bf === 'button' && (_0x5e6a21['type'] = 'button');
    let _0x5cfa00 = document['createElemen' + 't']('span');
    _0x5cfa00['className'] = 'tw-tile-name', _0x5cfa00['textContent'] = _0xdaf47d['name'];
    let _0x1f89ca = document['createElemen' + 't']('span');
    return _0x1f89ca['className'] = 'tw-tile-valu' + 'e', _0x1f89ca['innerHTML'] = _0x4c0559(_0xdaf47d['price'] || 0x0), _0x5e6a21['append'](_0x1eb84f(_0xdaf47d, _0x929d4c), _0x5cfa00, _0x1f89ca), _0x5e6a21;
  }
  let _0x19061a = {
    'accepted': 'Trade accept' + 'ed', 'declined': 'Declined', 'cancelled': 'Cancelled', 'expired': 'Expired'
  };
  function _0x1f9a77(_0x2d39b9) {
    let _0x3e5ef9 = document['createElemen' + 't']('div');
    return _0x3e5ef9['className'] = 'trade-card', _0x3e5ef9['dataset']['tradeId'] = String(_0x2d39b9), _0x3e5ef9['textContent'] = 'Loading trad' + 'e…', _0x52da5a(_0x3e5ef9), _0x3e5ef9;
  }
  function _0xec83a7(_0x47f9e7, _0x512d74, _0xff7bc6) {
    let _0x5389f5 = document['createElemen' + 't']('div');
    _0x5389f5['className'] = 'trade-card-s' + 'ide';
    let _0x53fa8e = document['createElemen' + 't']('span');
    _0x53fa8e['className'] = 'trade-card-l' + 'abel', _0x53fa8e['textContent'] = _0x47f9e7;
    let _0x27ddff = document['createElemen' + 't']('div');
    if (_0x27ddff['className'] = 'trade-card-t' + 'iles', _0x512d74['items']['forEach'](_0xf66998 => {
      let _0x207f59 = _0x345085(_0xf66998, 'div', _0xff7bc6);
      _0x207f59['title'] = _0xf66998['name'] + ',\x20' + (_0xf66998['price'] || 0x0)['toLocaleStri' + 'ng']() + '\x20coins', _0x27ddff['appendChild'](_0x207f59);
    }), _0x5389f5['append'](_0x53fa8e, _0x27ddff), _0x512d74['coins']) {
      let _0x73bac = document['createElemen' + 't']('span');
      _0x73bac['className'] = 'trade-card-c' + 'oins', _0x73bac['textContent'] = '+\x20' + _0x512d74['coins']['toLocaleStri' + 'ng']() + '\x20coins', _0x5389f5['appendChild'](_0x73bac);
    }
    if (!_0x512d74['items']['length'] && !_0x512d74['coins']) {
      let _0x355061 = document['createElemen' + 't']('span');
      _0x355061['className'] = 'trade-card-n' + 'one', _0x355061['textContent'] = 'Nothing', _0x27ddff['appendChild'](_0x355061);
    }
    let _0x308ff3 = document['createElemen' + 't']('span');
    return _0x308ff3['className'] = 'trade-card-v' + 'alue', _0x308ff3['innerHTML'] = _0x5ec5a8('tw-coin') + '<span>' + _0x2ba800(_0x512d74['items'], _0x512d74['coins'])['toLocaleStri' + 'ng']() + (' total</span' + '>'), _0x5389f5['appendChild'](_0x308ff3), _0x5389f5;
  }
  function _0x2020b1(_0x171ec9) {
    let _0x401728 = _0x171ec9 + 0x5265c00 - Date['now']();
    if (_0x401728 <= 0x0) return 'Expiring';
    let _0x266b54 = Math['floor'](_0x401728 / 0x36ee80);
    return _0xc2bf1f['rhlqy'](_0x266b54, 0x1) ? 'Expires in ' + _0x266b54 + '\x20h': 'Expires in ' + Math['max'](0x1, Math['round'](_0xc2bf1f['znBtU'](_0x401728, 0xea60))) + ' min';
  }
  async function _0x52da5a(_0x2b33e4) {
    let _0x50ee3a = await fetch('/api/chat/tr' + 'ades/' + _0x2b33e4['dataset']['tradeId'])['catch'](() => null), _0x5e304c = _0x50ee3a && _0x50ee3a['ok'] ? await _0x50ee3a['json'](): null;
    if (!_0x5e304c) {
      _0x2b33e4['textContent'] = 'This\x20trade\x20i' + 's no longer ' + 'available.';
      return;
    }
    let _0x5ef7c2 = _0x5e304c['trade'];
    _0x2b33e4['innerHTML'] = '', _0x2b33e4['dataset']['pending'] = _0x5ef7c2['status'] === 'pending' ? '1': '', _0x2b33e4['dataset']['status'] = _0x5ef7c2['status'];
    let _0x43311e = document['createElemen' + 't']('div');
    _0x43311e['className'] = 'trade-card-t' + 'itle', _0x43311e['textContent'] = 'Trade offer';
    let _0x234764 = document['createElemen' + 't']('div');
    _0x234764['className'] = 'trade-card-s' + 'ides';
    let[_0xa11a75, _0x5428c4] = _0x5ef7c2['mine'] ? [_0x5ef7c2['give'], _0x5ef7c2['get']]: [_0x5ef7c2['get'], _0x5ef7c2['give']], _0x23d4af = _0x5ef7c2['mine'] ? _0x5ef7c2['to']['name']: _0x5ef7c2['from']['name'];
    _0x234764['append'](_0xc2bf1f['VKxwx'](_0xec83a7, 'You give', _0xa11a75, _0xc2bf1f['vexhw'](_0x44058f, _0x581f5c)), _0xec83a7('You get', _0x5428c4, _0x23d4af));
    let _0x520960 = document['createElemen' + 't']('div');
    if (_0x520960['className'] = 'trade-card-f' + 'oot', _0x2b33e4['append'](_0x43311e, _0x234764, _0x520960), _0x5ef7c2['status'] !== 'pending') {
      let _0x11f95b = document['createElemen' + 't']('span');
      _0x11f95b['className'] = 'trade-card-s' + 'tatus s-' + _0x5ef7c2['status'], _0x11f95b['innerHTML'] = _0x3b4e60(_0x5ef7c2['status'] === 'accepted' ? 'check': 'x'), _0x11f95b['append'](_0x19061a[_0x5ef7c2['status']] || _0x5ef7c2['status']), _0x520960['appendChild'](_0x11f95b);
      return;
    }
    let _0x352371 = (_0x1cc841, _0x55bc72, _0x31b562) => {
      const _0x38f59c = {
        'FyQpa': function(_0x34dec7, _0x50b3fe) {
          return _0x34dec7(_0x50b3fe);
        }
      };
      let _0x1e98d1 = document['createElemen' + 't']('button');
      _0x1e98d1['type'] = 'button', _0x1e98d1['className'] = _0x31b562 ? 'trade-btn pr' + 'imary': 'trade-btn', _0x1e98d1['textContent'] = _0x55bc72, _0x1e98d1['addEventList' + 'ener']('click', async() => {
        _0x1e98d1['disabled'] = !0x0;
        let _0x4d26fd = await fetch('/api/chat/tr' + 'ades/' + _0x5ef7c2['id'] + '/' + _0x1cc841, {
          'method': 'POST'
        })['catch'](() => null), _0x7fabc1 = _0x4d26fd ? await _0x4d26fd['json']()['catch'](() => ({})): {};
        (!_0x4d26fd || !_0x4d26fd['ok']) && _0x38f59c['FyQpa'](_0x227489, _0x7fabc1['error'] || 'That didn’t ' + 'work.'), _0x52da5a(_0x2b33e4);
      }), _0x520960['appendChild'](_0x1e98d1);
    };
    _0x5ef7c2['mine'] ? _0x352371('cancel', 'Cancel\x20offer', !0x1): (_0x352371('accept', 'Accept', !0x0), _0x352371('decline', 'Decline', !0x1));
    let _0x5537bc = document['createElemen' + 't']('span');
    _0x5537bc['className'] = 'trade-card-w' + 'hen', _0x5537bc['textContent'] = _0x5ef7c2['mine'] ? 'Waiting for ' + _0x23d4af + '.\x20' + _0xc2bf1f['uCuYL'](_0x2020b1, _0x5ef7c2['created_at']): _0x2020b1(_0x5ef7c2['created_at']), _0x520960['appendChild'](_0x5537bc);
  }
  setInterval(() => {
    Ie() && _0x257866['querySelecto' + 'rAll']('.trade-card[' + 'data-pending' + '="1"]')['forEach'](_0x52da5a);
  }, 0x1f40);
  let _0x162e96 = _0x5e9269(_0x15bd9a('trade-modal')), _0x10abe7 = null, _0x25446d = 'mine', _0x10ce7e = {
    'mine': [], 'theirs': null
  }, _0x48d6e7 = {
    'mine': [], 'theirs': []
  };
  _0x15bd9a('tw-give-coin')['innerHTML'] = _0xc2bf1f['iqwYj'](_0x5ec5a8, 'tw-coin'), _0x15bd9a('tw-get-coin')['innerHTML'] = _0x5ec5a8('tw-coin');
  function _0x2d6c12(_0x2e9721) {
    let _0x231474 = _0x15bd9a(_0x2e9721), _0x2eccf6 = Math['max'](0x0, Math['min'](0x1f4, Math['floor'](Number(_0x231474['value']) || 0x0)));
    return _0x231474['value'] !== '' && _0xc2bf1f['ahQUQ'](_0xc2bf1f['VkIJl'](String, _0x2eccf6), _0x231474['value']) && (_0x231474['value'] = _0x2eccf6 || ''), _0x2eccf6;
  }
  let _0x516727 = {
    'name_color': 'Name\x20colour', 'name_font': 'Name font', 'name_effect': 'Name effect', 'title_color': 'Title colour', 'title': 'Title', 'background': 'Background', 'cursor': 'Cursor', 'cursor_trail': 'Pet', 'nameplate': 'Nameplate', 'profile_frame': 'Profile\x20fram' + 'e', 'avatar_decoration': 'Decoration', 'profile_effect': 'Profile\x20effe' + 'ct'
  };
  function _0x28944c(_0x43170e, _0x53c29a, _0x4554a9) {
    let _0x88f757 = document['createElemen' + 't']('button');
    _0x88f757['type'] = 'button', _0x88f757['className'] = 'tw-product', _0x88f757['setAttribute']('aria-pressed', _0xc2bf1f['HrUDL'](String, _0x4554a9));
    let _0x369087 = document['createElemen' + 't']('span');
    if (_0x369087['className'] = 'tw-product-p' + 'review', _0x43170e['category'] === 'name_color') {
      let _0x508857 = document['createElemen' + 't']('span');
      _0x508857['className'] = 'tw-product-n' + 'ame-preview', _0x508857['textContent'] = _0x53c29a, _0xc2bf1f['cAPyI'](_0x5cffe5, _0x508857, _0x43170e), _0x369087['appendChild'](_0x508857);
    } else {
      if (_0xc2bf1f['Wiste'](_0x43170e['category'], 'title')) {
        let _0x5c02e6 = document['createElemen' + 't']('span');
        _0x5c02e6['className'] = 'tw-product-t' + 'itled';
        let _0x23dfcc = document['createElemen' + 't']('span');
        _0x23dfcc['textContent'] = _0x53c29a, _0x5c02e6['append'](_0x23dfcc, _0xd8da13(_0x43170e['name'])), _0x369087['appendChild'](_0x5c02e6);
      } else {
        if (_0x43170e['category'] === 'background' && _0x2c4c69(_0x43170e['background'])) {
          let _0x48d3b5 = document['createElemen' + 't']('img');
          _0x48d3b5['className'] = 'tw-product-b' + 'g', _0x48d3b5['src'] = _0xc2bf1f['PUGJu'](_0x2c4c69, _0x43170e['background']), _0x48d3b5['alt'] = '', _0x369087['appendChild'](_0x48d3b5);
        } else {
          if (_0x43170e['category'] === 'cursor_trail' && _0x351e07[_0x43170e['trail']]) {
            let _0x19cfaf = document['createElemen' + 't']('span');
            _0x19cfaf['className'] = 'tw-pet', _0x19cfaf['style']['backgroundIm' + 'age'] = 'url(' + _0x351e07[_0x43170e['trail']] + ')', _0x369087['appendChild'](_0x19cfaf);
          } else {
            if (_0x43170e['category'] === 'cursor_trail' && _0x4b3b74[_0x43170e['trail']]) {
              let _0x26bd76 = document['createElemen' + 't']('img');
              _0x26bd76['className'] = 'tw-pet-img', _0x26bd76['src'] = _0x4b3b74[_0x43170e['trail']], _0x26bd76['alt'] = '', _0x369087['appendChild'](_0x26bd76);
            } else {
              if (_0x43170e['category'] === 'cursor' && _0x5c0a36(_0x43170e['cursor'])) {
                let _0x41c227 = document['createElemen' + 't']('img');
                _0x41c227['className'] = 'tw-product-c' + 'ursor', _0x41c227['src'] = _0x5c0a36(_0x43170e['cursor']), _0x41c227['alt'] = '', _0x369087['appendChild'](_0x41c227);
              } else {
                if (_0x51968c(_0x43170e)) {
                  let _0x29b1da = _0x51968c(_0x43170e);
                  _0x29b1da['className'] = _0x43170e['category'] === 'avatar_decor' + 'ation' ? 'tw-product-c' + 'ursor': 'tw-product-b' + 'g', _0x369087['appendChild'](_0x29b1da);
                } else _0x369087['innerHTML'] = _0x43170e['id'] === 'streak-freez' + 'e' ? _0x11fca5('tw-product-f' + 'lame', !0x0): _0x3b4e60('package');
              }
            }
          }
        }
      }
    }
    let _0x52dc47 = document['createElemen' + 't']('span');
    _0x52dc47['className'] = 'tw-product-b' + 'ody';
    let _0x336664 = document['createElemen' + 't']('span');
    _0x336664['className'] = 'tw-product-n' + 'ame', _0x336664['textContent'] = _0x43170e['name'];
    let _0x169940 = document['createElemen' + 't']('span');
    _0x169940['className'] = 'tw-product-k' + 'ind', _0x169940['textContent'] = _0x516727[_0x43170e['category']] || (_0xc2bf1f['kqVnd'](_0x43170e['qty'], 0x1) ? _0x43170e['qty'] + ' held': 'Boost');
    let _0x4b658f = document['createElemen' + 't']('span');
    if (_0x4b658f['className'] = 'tw-product-f' + 'oot', _0x4b658f['innerHTML'] = '<span class=' + '"tw-product-' + 'price">' + _0x5ec5a8('tw-coin') + (_0x43170e['price'] || 0x0)['toLocaleStri' + 'ng']() + '</span>', _0x4554a9) {
      let _0x44eb2e = document['createElemen' + 't']('span');
      _0x44eb2e['className'] = 'tw-product-i' + 'n', _0x44eb2e['textContent'] = 'In\x20offer', _0x4b658f['appendChild'](_0x44eb2e);
    }
    return _0x52dc47['append'](_0x336664, _0x169940, _0x4b658f), _0x88f757['append'](_0x369087, _0x52dc47), _0x88f757;
  }
  function _0x22b0f0() {
    let _0x3cf955 = _0xc2bf1f['fIESV'](_0x15bd9a, 'tw-grid');
    _0x3cf955['innerHTML'] = '';
    let _0x258c2a = _0x10ce7e[_0x25446d], _0x5ae2b4 = _0x48d6e7[_0x25446d];
    if (!_0x258c2a) {
      _0x3cf955['innerHTML'] = '<p class="tr' + 'ade-empty">L' + 'oading…</p>';
      return;
    }
    if (!_0x258c2a['length']) {
      let _0x218d5e = document['createElemen' + 't']('p');
      _0x218d5e['className'] = 'trade-empty', _0x218d5e['textContent'] = _0x25446d === 'mine' ? 'You don’t ha' + 've\x20anything\x20' + 'to\x20trade\x20yet' + '.\x20Items\x20from' + ' the Shop sh' + 'ow up here.': _0x44058f(_0x10abe7) + (' doesn’t hav' + 'e\x20anything\x20t' + 'o\x20trade\x20yet.'), _0x3cf955['appendChild'](_0x218d5e);
      return;
    }
    let _0x9d896f = _0xc2bf1f['VYjua'](_0x44058f, _0x25446d === 'mine' ? _0x581f5c: _0x10abe7);
    _0x258c2a['forEach'](_0x2663ce => {
      let _0xb1e382 = _0x5ae2b4['some'](_0x2d4b5d => _0x2d4b5d['id'] === _0x2663ce['id']), _0x12bf98 = _0x28944c(_0x2663ce, _0x9d896f, _0xb1e382);
      _0x12bf98['disabled'] = !_0xb1e382 && _0x5ae2b4['length'] >= 0x4, _0x12bf98['addEventList' + 'ener']('click', () => {
        let _0x3ec7a7 = _0x5ae2b4['findIndex'](_0x1b822e => _0x1b822e['id'] === _0x2663ce['id']);
        _0x3ec7a7 >= 0x0 ? _0x5ae2b4['splice'](_0x3ec7a7, 0x1): _0x5ae2b4['length'] < 0x4 && _0x5ae2b4['push'](_0x2663ce), _0x55afb0();
      }), _0x3cf955['appendChild'](_0x12bf98);
    });
  }
  function _0x3af17c(_0x1efcf4, _0x40668f) {
    const _0x23d618 = {
      'tOKoE': function(_0x2b0855) {
        return _0xc2bf1f['ZHCTs'](_0x2b0855);
      }
    };
    _0x1efcf4['innerHTML'] = '';
    for (let _0x228263 = 0x0; _0x228263 < 0x4; _0x228263++) {
      let _0xf02725 = _0x48d6e7[_0x40668f][_0x228263];
      if (!_0xf02725) {
        let _0x31dfcf = document['createElemen' + 't']('span');
        _0x31dfcf['className'] = 'tw-slot', _0x1efcf4['appendChild'](_0x31dfcf);
        continue;
      }
      let _0x1f756c = _0xc2bf1f['cShrH'](_0x345085, _0xf02725, 'button', _0x44058f(_0x40668f === 'mine' ? _0x581f5c: _0x10abe7));
      _0x1f756c['classList']['add']('tw-slot-fill' + 'ed'), _0x1f756c['title'] = 'Take\x20' + _0xf02725['name'] + ' out';
      let _0x51e0df = document['createElemen' + 't']('span');
      _0x51e0df['className'] = 'tw-remove', _0x51e0df['innerHTML'] = _0x3b4e60('x'), _0x1f756c['appendChild'](_0x51e0df), _0x1f756c['addEventList' + 'ener']('click', () => {
        _0x48d6e7[_0x40668f]['splice'](_0x228263, 0x1), _0x23d618['tOKoE'](_0x55afb0);
      }), _0x1efcf4['appendChild'](_0x1f756c);
    }
  }
  function _0x55afb0() {
    _0x22b0f0(), _0x3af17c(_0x15bd9a('tw-give-slot' + 's'), 'mine'), _0x3af17c(_0x15bd9a('tw-get-slots'), 'theirs'), _0xc2bf1f['ZHCTs'](_0x2dcc2f);
  }
  function _0x2dcc2f() {
    let _0x23ce6d = _0x2d6c12('trade-give-c' + 'oins'), _0x1739d3 = _0x2d6c12('trade-get-co' + 'ins');
    _0x15bd9a('tw-give-valu' + 'e')['innerHTML'] = _0x4c0559(_0x2ba800(_0x48d6e7['mine'], _0x23ce6d)), _0x15bd9a('tw-get-value')['innerHTML'] = _0x4c0559(_0xc2bf1f['mCJAA'](_0x2ba800, _0x48d6e7['theirs'], _0x1739d3)), _0x15bd9a('trade-send')['disabled'] = !_0x48d6e7['mine']['length'] && !_0x48d6e7['theirs']['length'];
  }
  function _0x170c08(_0x5d3d3b) {
    _0x25446d = _0x5d3d3b, _0xc2bf1f['CJJXC'](_0x15bd9a, 'tw-tab-mine')['classList']['toggle']('selected', _0x5d3d3b === 'mine'), _0x15bd9a('tw-tab-their' + 's')['classList']['toggle']('selected', _0xc2bf1f['Kiykb'](_0x5d3d3b, 'theirs')), _0x15bd9a('tw-tab-mine')['setAttribute']('aria-selecte' + 'd', _0xc2bf1f['jPHXH'](String, _0x5d3d3b === 'mine')), _0x15bd9a('tw-tab-their' + 's')['setAttribute']('aria-selecte' + 'd', String(_0x5d3d3b === 'theirs')), _0x22b0f0();
  }
  _0xc2bf1f['SYFbP'](_0x15bd9a, 'tw-tab-mine')['addEventList' + 'ener']('click', () => _0x170c08('mine')), _0x15bd9a('tw-tab-their' + 's')['addEventList' + 'ener']('click', () => _0x170c08('theirs')), _0x15bd9a('trade-give-c' + 'oins')['addEventList' + 'ener']('input', _0x2dcc2f), _0x15bd9a('trade-get-co' + 'ins')['addEventList' + 'ener']('input', _0x2dcc2f);
  async function _0x2911cc(_0x491175) {
    const _0x17eba8 = {
      'GQMeS': function(_0xcdbff6, _0x4e24b2) {
        return _0xc2bf1f['tjKrK'](_0xcdbff6, _0x4e24b2);
      }
    };
    _0x10abe7 = _0x491175, _0x48d6e7['mine'] = [], _0x48d6e7['theirs'] = [], _0x10ce7e['mine'] = null, _0x10ce7e['theirs'] = null, _0x15bd9a('trade-title')['textContent'] = 'Trade with ' + _0x44058f(_0x491175), _0xc2bf1f['YOpbg'](_0x15bd9a, 'tw-tab-their' + 's')['textContent'] = _0x44058f(_0x491175) + '’s\x20inventory', _0x15bd9a('trade-give-c' + 'oins')['value'] = '', _0xc2bf1f['SQrJy'](_0x15bd9a, 'trade-get-co' + 'ins')['value'] = '', _0xc2bf1f['jWKRy'](_0x15bd9a, 'trade-error')['hidden'] = !0x0, _0x170c08('mine'), _0x55afb0(), _0x162e96['open']();
    let _0x16512f = async _0xdda28b => {
      let _0x1c9ec6 = await _0x17eba8['GQMeS'](fetch, '/api/chat/tr' + 'ades/invento' + 'ry/' + _0xdda28b)['catch'](() => null);
      return _0x1c9ec6 && _0x1c9ec6['ok'] ? (await _0x1c9ec6['json']())['items']: [];
    }, [_0x2c4c30, _0x12199b] = await Promise['all']([_0x16512f(_0x581f5c['id']), _0x16512f(_0x491175['id'])]);
    _0x10abe7 === _0x491175 && (_0x10ce7e['mine'] = _0x2c4c30, _0x10ce7e['theirs'] = _0x12199b, _0x55afb0());
  }
  _0x15bd9a('trade-close')['addEventList' + 'ener']('click', () => _0x162e96['close']()), _0x15bd9a('profile-trad' + 'e-btn')['addEventList' + 'ener']('click', () => {
    _0x386745 && (_0x205afe['close'](), _0x2911cc(_0x386745));
  }), _0x15bd9a('trade-send')['addEventList' + 'ener']('click', async() => {
    if (!_0x10abe7) return;
    _0x15bd9a('trade-send')['disabled'] = !0x0;
    let _0x1af652 = {
      'to': _0x10abe7['id'], 'give': {
        'items': _0x48d6e7['mine']['map'](_0xa780af => _0xa780af['id']), 'coins': _0x2d6c12('trade-give-c' + 'oins')
      }, 'get': {
        'items': _0x48d6e7['theirs']['map'](_0x2b18d9 => _0x2b18d9['id']), 'coins': _0xc2bf1f['BiYPg'](_0x2d6c12, 'trade-get-co' + 'ins')
      }
    }, _0x871cc7 = await _0xc2bf1f['bBmrg'](fetch, '/api/chat/tr' + 'ades', {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0x1af652)
    })['catch'](() => null), _0x20f1d9 = _0x871cc7 ? await _0x871cc7['json']()['catch'](() => ({})): {};
    if (!_0x871cc7 || !_0x871cc7['ok']) {
      _0xc2bf1f['QvgCn'](_0x15bd9a, 'trade-error')['textContent'] = _0x20f1d9['error'] || 'That offer d' + 'idn’t send.', _0x15bd9a('trade-error')['hidden'] = !0x1, _0x2dcc2f();
      return;
    }
    _0x162e96['close'](), _0x3db857(_0x20f1d9['channel']), _0x91d9b5();
  });
  let _0x10e40a = [[0x5, '5\x20min'], [0xf, '15 min'], [0x3c, '1 hour'], [0x168, '6 hours'], [0x5a0, '1 day']];
  var _0x1be5d4 = !0x1;
  let _0x5ba875 = _0xc2bf1f['mIjKY'](_0x5e9269, _0x15bd9a('giveaway-mod' + 'al'));
  var _0x5d48a1 = _0x15bd9a('giveaway-btn'), _0x567c96 = _0x15bd9a('poll-btn');
  let _0x1a7f28 = {
    'mode': 'coins', 'item': null, 'minutes': 0xf, 'balance': 0x0, 'unlimited': !0x1
  };
  fetch('/api/chat/gi' + 'veaways/can-' + 'host')['then'](_0x40e522 => _0x40e522['ok'] ? _0x40e522['json'](): null)['then'](_0x3296e3 => {
    _0x1be5d4 = !!_0x3296e3?.['allowed'], _0x79f628();
  })['catch'](() => {});
  function _0x79f628() {
    _0x5d48a1 && (_0x5d48a1['hidden'] = !_0x1be5d4 || _0xc2bf1f['QvgCn'](_0x1dc9ed, _0x5dbbb2) || _0x166c4c(_0x5dbbb2) || _0x1a9daf[_0x5dbbb2]?.['kind'] === 'voice', _0x567c96['hidden'] = _0x5d48a1['hidden'], _0x3ae590());
  }
  function _0x3fc31c() {
    let _0x4c8901 = Math['max'](0x0, Math['floor'](_0xc2bf1f['fIESV'](Number, _0x15bd9a('giveaway-win' + 'ners')['value']) || 0x0)), _0x4b3c1a = _0x1a7f28['mode'] === 'item' ? _0x1a7f28['item']?.['price'] || 0x0: Math['max'](0x0, Math['floor'](Number(_0x15bd9a('giveaway-coi' + 'ns')['value']) || 0x0));
    return {
      'winners': _0x4c8901, 'unit': _0x4b3c1a, 'total': _0x4c8901 * _0x4b3c1a
    };
  }
  function _0x18bd5a() {
    let {
      winners: _0x37dfaf, unit: _0x2a7bb2, total: _0x367636
    }
    = _0x3fc31c(), _0x108583 = _0x1a7f28['mode'] === 'coins' && _0x2a7bb2 > 0x1388;
    _0x1a7f28['unlimited'] ? _0x15bd9a('giveaway-cos' + 't')['innerHTML'] = _0x3b4e60('infinity') + ('Free\x20for\x20you' + ': unlimited ' + 'coins'): _0xc2bf1f['qwJMy'](_0x15bd9a, 'giveaway-cos' + 't')['textContent'] = _0x367636 ? 'Costs ' + _0x367636['toLocaleStri' + 'ng']() + ' of your ' + _0x1a7f28['balance']['toLocaleStri' + 'ng']() + ' coins': 'You\x20have\x20' + _0x1a7f28['balance']['toLocaleStri' + 'ng']() + ' coins', _0x108583 && (_0x15bd9a('giveaway-cos' + 't')['textContent'] = 'Up\x20to\x205,000\x20' + 'coins per wi' + 'nner'), _0x15bd9a('giveaway-sen' + 'd')['disabled'] = !_0x37dfaf || !_0x2a7bb2 || _0x108583 || !_0x1a7f28['unlimited'] && _0x367636 > _0x1a7f28['balance'];
  }
  function _0x12acdc(_0x5c0552) {
    _0x1a7f28['mode'] = _0x5c0552, _0xc2bf1f['cURCN'](_0x15bd9a, 'giveaway-tab' + '-coins')['classList']['toggle']('selected', _0x5c0552 === 'coins'), _0xc2bf1f['YOpbg'](_0x15bd9a, 'giveaway-tab' + '-item')['classList']['toggle']('selected', _0x5c0552 === 'item'), _0x15bd9a('giveaway-tab' + '-coins')['setAttribute']('aria-checked', String(_0x5c0552 === 'coins')), _0x15bd9a('giveaway-tab' + '-item')['setAttribute']('aria-checked', String(_0x5c0552 === 'item')), _0xc2bf1f['ReCAm'](_0x15bd9a, 'giveaway-coi' + 'ns-field')['hidden'] = _0xc2bf1f['nXKQt'](_0x5c0552, 'coins'), _0x15bd9a('giveaway-ite' + 'ms')['hidden'] = _0xc2bf1f['lLJFI'](_0x5c0552, 'item'), _0x18bd5a();
  }
  async function _0x162aeb() {
    const _0x4c3a08 = {
      'luqEH': function(_0x17667f, _0x38e198, _0x2ad54d) {
        return _0x17667f(_0x38e198, _0x2ad54d);
      }
    };
    _0x1a7f28['item'] = null, _0x1a7f28['minutes'] = 0xf, _0x15bd9a('giveaway-tit' + 'le')['textContent'] = 'Start\x20a\x20give' + 'away\x20in\x20#' + _0xc2bf1f['bdNNC'](_0x4c8a3c, _0x5dbbb2)['name'], _0x15bd9a('giveaway-err' + 'or')['hidden'] = !0x0, _0xc2bf1f['uCuYL'](_0x15bd9a, 'giveaway-coi' + 'ns')['value'] = '100', _0x15bd9a('giveaway-win' + 'ners')['value'] = '1';
    let _0x18bb2d = _0x15bd9a('giveaway-dur' + 'ations');
    _0x18bb2d['innerHTML'] = '', _0x10e40a['forEach'](([_0x2629c3, _0x5c31b1]) => {
      let _0x32217c = document['createElemen' + 't']('button');
      _0x32217c['type'] = 'button', _0x32217c['className'] = 'gift-chip', _0x32217c['textContent'] = _0x5c31b1, _0x32217c['setAttribute']('aria-pressed', String(_0xc2bf1f['dMpNt'](_0x2629c3, _0x1a7f28['minutes']))), _0x32217c['addEventList' + 'ener']('click', () => {
        _0x1a7f28['minutes'] = _0x2629c3, _0x18bb2d['querySelecto' + 'rAll']('.gift-chip')['forEach'](_0x43efe4 => _0x43efe4['setAttribute']('aria-pressed', String(_0x43efe4 === _0x32217c)));
      }), _0x18bb2d['appendChild'](_0x32217c);
    }), _0x12acdc('coins'), _0x5ba875['open']();
    let _0x44affc = await fetch('/api/chat/sh' + 'op')['catch'](() => null), _0x13eb2b = _0x44affc && _0x44affc['ok'] ? await _0x44affc['json'](): null;
    _0x1a7f28['balance'] = _0x13eb2b?.['balance'] || 0x0, _0x1a7f28['unlimited'] = !!_0x13eb2b?.['unlimited'];
    let _0x20baa7 = _0x15bd9a('giveaway-ite' + 'ms');
    _0x20baa7['innerHTML'] = '', (_0x13eb2b?.['items'] || [])['filter'](_0x8167dc => !_0x8167dc['earned'] && _0x8167dc['price'] && !_0x8167dc['noTrade'])['forEach'](_0x59bdcc => {
      const _0x402dfb = {
        'RkVrk': function(_0x1d6795) {
          return _0x1d6795();
        }
      };
      let _0x3e0d07 = document['createElemen' + 't']('button');
      _0x3e0d07['type'] = 'button', _0x3e0d07['className'] = 'gift-item', _0x3e0d07['setAttribute']('aria-pressed', 'false'), _0x3e0d07['innerHTML'] = '<span\x20class=' + '\x22gift-item-n' + 'ame\x22></span>' + '<span class=' + '\x22gift-item-p' + 'rice\x22></span' + '>', _0x3e0d07['querySelecto' + 'r']('.gift-item-n' + 'ame')['textContent'] = _0x59bdcc['name'], _0x4c3a08['luqEH'](_0x5cffe5, _0x3e0d07['querySelecto' + 'r']('.gift-item-n' + 'ame'), _0x59bdcc), _0x3e0d07['querySelecto' + 'r']('.gift-item-p' + 'rice')['textContent'] = '' + _0x59bdcc['price'], _0x3e0d07['addEventList' + 'ener']('click', () => {
        _0x1a7f28['item'] = _0x59bdcc, _0x20baa7['querySelecto' + 'rAll']('.gift-item')['forEach'](_0x4c540e => _0x4c540e['setAttribute']('aria-pressed', String(_0x4c540e === _0x3e0d07))), _0x402dfb['RkVrk'](_0x18bd5a);
      }), _0x20baa7['appendChild'](_0x3e0d07);
    }), _0xc2bf1f['hkBxm'](_0x18bd5a);
  }
  _0x5d48a1['addEventList' + 'ener']('click', _0x162aeb), _0x15bd9a('giveaway-clo' + 'se')['addEventList' + 'ener']('click', () => _0x5ba875['close']()), _0x15bd9a('giveaway-tab' + '-coins')['addEventList' + 'ener']('click', () => _0x12acdc('coins')), _0x15bd9a('giveaway-tab' + '-item')['addEventList' + 'ener']('click', () => _0x12acdc('item')), _0xc2bf1f['obOUL'](_0x15bd9a, 'giveaway-coi' + 'ns')['addEventList' + 'ener']('input', _0x18bd5a), _0x15bd9a('giveaway-win' + 'ners')['addEventList' + 'ener']('input', _0x18bd5a), _0x15bd9a('giveaway-sen' + 'd')['addEventList' + 'ener']('click', async() => {
    let {
      winners: _0x26c4a2
    }
    = _0xc2bf1f['BeWcr'](_0x3fc31c);
    _0x15bd9a('giveaway-sen' + 'd')['disabled'] = !0x0;
    let _0x4f20a6 = {
      'channel': _0x5dbbb2, 'winners': _0x26c4a2, 'minutes': _0x1a7f28['minutes']
    };
    _0xc2bf1f['JHaUP'](_0x1a7f28['mode'], 'item') ? _0x4f20a6['item_id'] = _0x1a7f28['item']?.['id']: _0x4f20a6['coins'] = Math['floor'](_0xc2bf1f['OhJei'](Number, _0xc2bf1f['VBwOi'](_0x15bd9a, 'giveaway-coi' + 'ns')['value']) || 0x0);
    let _0x229fb1 = await fetch('/api/chat/gi' + 'veaways', {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0x4f20a6)
    })['catch'](() => null), _0x9562ba = _0x229fb1 ? await _0x229fb1['json']()['catch'](() => ({})): {};
    if (!_0x229fb1 || !_0x229fb1['ok']) {
      _0x15bd9a('giveaway-err' + 'or')['textContent'] = _0x9562ba['error'] || 'That\x20giveawa' + 'y didn’t sta' + 'rt.', _0x15bd9a('giveaway-err' + 'or')['hidden'] = !0x1, _0x18bd5a();
      return;
    }
    _0x5ba875['close'](), _0x5cb640?.();
  });
  function _0x144eaf(_0x39c4ac) {
    let _0x17ce3a = Math['max'](0x0, Math['round']((_0x39c4ac - Date['now']()) / 0x3e8));
    return _0x17ce3a >= 0xe10 ? Math['floor'](_0x17ce3a / 0xe10) + ' h ' + Math['floor'](_0xc2bf1f['ZXuxK'](_0x17ce3a, 0xe10) / 0x3c) + ' min left': _0x17ce3a >= 0x3c ? Math['floor'](_0x17ce3a / 0x3c) + ' min ' + _0xc2bf1f['KjMsP'](_0x17ce3a, 0x3c) + ' s left': _0x17ce3a ? _0x17ce3a + ' s left': 'Drawing\x20winn' + 'ers…';
  }
  function _0x3be7b7(_0x59b0f5) {
    let _0x3cabda = document['createElemen' + 't']('div');
    return _0x3cabda['className'] = 'giveaway-car' + 'd', _0x3cabda['dataset']['giveawayId'] = String(_0x59b0f5), _0x3cabda['textContent'] = 'Loading\x20give' + 'away…', _0xc2bf1f['ReCAm'](_0x4830be, _0x3cabda), _0x3cabda;
  }
  async function _0x4830be(_0x5bd1be) {
    let _0x39cbe2 = await fetch('/api/chat/gi' + 'veaways/' + _0x5bd1be['dataset']['giveawayId'])['catch'](() => null), _0xc46e27 = _0x39cbe2 && _0x39cbe2['ok'] ? await _0x39cbe2['json'](): null;
    if (!_0xc46e27) {
      _0x5bd1be['textContent'] = 'This giveawa' + 'y is no long' + 'er available' + '.';
      return;
    }
    _0x26bb14(_0x5bd1be, _0xc46e27['giveaway']);
  }
  function _0x26bb14(_0x46f4c7, _0x158fed) {
    const _0xf6e72e = {
      'phkPh': function(_0x8abb7a, _0x1db020, _0x4f8597) {
        return _0x8abb7a(_0x1db020, _0x4f8597);
      }
    };
    _0x46f4c7['innerHTML'] = '', _0x46f4c7['dataset']['open'] = _0x158fed['status'] === 'open' ? '1': '', _0x46f4c7['dataset']['endsAt'] = String(_0x158fed['ends_at']), _0x46f4c7['dataset']['status'] = _0x158fed['status'];
    let _0x4eb202 = document['createElemen' + 't']('div');
    _0x4eb202['className'] = 'giveaway-hea' + 'd';
    let _0x48ea4d = document['createElemen' + 't']('strong');
    _0x48ea4d['textContent'] = 'Giveaway';
    let _0x1e93e1 = document['createElemen' + 't']('span');
    _0x1e93e1['className'] = 'giveaway-whe' + 'n', _0x1e93e1['textContent'] = _0x158fed['status'] === 'open' ? _0x144eaf(_0x158fed['ends_at']): _0x158fed['status'] === 'cancelled' ? 'Cancelled': 'Ended', _0x4eb202['append'](_0x48ea4d, _0x1e93e1);
    let _0x5dfe44 = document['createElemen' + 't']('div');
    _0x5dfe44['className'] = 'giveaway-pri' + 'ze';
    let _0x562842 = _0x158fed['item'] ? _0xc2bf1f['jRdmq'](_0x345085, _0x158fed['item'], 'div', ''): document['createElemen' + 't']('div');
    _0x158fed['item'] || (_0x562842['className'] = 'tw-tile\x20give' + 'away-coin-ti' + 'le', _0x562842['innerHTML'] = '<span class=' + '"tw-thumb">' + _0x5ec5a8('tw-thumb-coi' + 'n') + '</span>');
    let _0x52837a = document['createElemen' + 't']('div');
    _0x52837a['className'] = 'giveaway-pri' + 'ze-text';
    let _0x2eea7d = document['createElemen' + 't']('span');
    _0x2eea7d['className'] = 'giveaway-pri' + 'ze-name', _0x2eea7d['textContent'] = _0x158fed['item'] ? _0x158fed['item']['name']: _0x158fed['coins']['toLocaleStri' + 'ng']() + ' coins', _0x158fed['item'] && _0xc2bf1f['oLkTW'](_0x5cffe5, _0x2eea7d, _0x158fed['item']);
    let _0x139317 = document['createElemen' + 't']('span');
    _0x139317['className'] = 'giveaway-pri' + 'ze-sub', _0x139317['textContent'] = _0x158fed['winners_coun' + 't'] + '\x20' + (_0x158fed['winners_coun' + 't'] === 0x1 ? 'winner': 'winners') + ',\x20' + _0x158fed['entries'] + '\x20entered' + (_0x158fed['host'] ? '. From ' + _0x158fed['host']['name']: ''), _0x52837a['append'](_0x2eea7d, _0x139317), _0x5dfe44['append'](_0x562842, _0x52837a), _0x46f4c7['append'](_0x4eb202, _0x5dfe44);
    let _0x53c2d2 = document['createElemen' + 't']('div');
    if (_0x53c2d2['className'] = 'giveaway-foo' + 't', _0x158fed['status'] === 'open') {
      if (_0x158fed['mine']) for (let[_0x871b76, _0x486afa]of[['end', 'End now'], ['cancel', 'Cancel']]) {
        let _0x4a4fdb = document['createElemen' + 't']('button');
        _0x4a4fdb['type'] = 'button', _0x4a4fdb['className'] = _0x871b76 === 'end' ? 'trade-btn pr' + 'imary': 'trade-btn', _0x4a4fdb['textContent'] = _0x486afa, _0x4a4fdb['addEventList' + 'ener']('click', async() => {
          _0x4a4fdb['disabled'] = !0x0;
          let _0x4d9b4a = await fetch('/api/chat/gi' + 'veaways/' + _0x158fed['id'] + '/' + _0x871b76, {
            'method': 'POST'
          })['catch'](() => null), _0x3cb305 = _0x4d9b4a ? await _0x4d9b4a['json']()['catch'](() => ({})): {};
          if (!_0x4d9b4a || !_0x4d9b4a['ok']) {
            _0x227489(_0x3cb305['error'] || 'That\x20didn’t\x20' + 'work.'), _0x4a4fdb['disabled'] = !0x1;
            return;
          }
          _0xf6e72e['phkPh'](_0x26bb14, _0x46f4c7, _0x3cb305['giveaway']);
        }), _0x53c2d2['appendChild'](_0x4a4fdb);
      } else {
        let _0x9b0bd = document['createElemen' + 't']('button');
        if (_0x9b0bd['type'] = 'button', _0x9b0bd['className'] = _0x158fed['entered'] ? 'trade-btn': 'trade-btn pr' + 'imary', _0x9b0bd['textContent'] = _0x158fed['entered'] ? 'Leave': 'Enter giveaw' + 'ay', _0x9b0bd['addEventList' + 'ener']('click', async() => {
          _0x9b0bd['disabled'] = !0x0;
          let _0x6a883d = await fetch('/api/chat/gi' + 'veaways/' + _0x158fed['id'] + '/enter', {
            'method': 'POST'
          })['catch'](() => null), _0x12f774 = _0x6a883d ? await _0x6a883d['json']()['catch'](() => ({})): {};
          if (!_0x6a883d || !_0x6a883d['ok']) {
            _0xc2bf1f['UoEbt'](_0x227489, _0x12f774['error'] || 'That\x20didn’t\x20' + 'work.'), _0x9b0bd['disabled'] = !0x1;
            return;
          }
          _0x26bb14(_0x46f4c7, _0x12f774['giveaway']);
        }), _0x53c2d2['appendChild'](_0x9b0bd), _0x158fed['entered']) {
          let _0x185ac7 = document['createElemen' + 't']('span');
          _0x185ac7['className'] = 'giveaway-ent' + 'ered', _0x185ac7['innerHTML'] = _0x3b4e60('check') + 'You’re\x20in', _0x53c2d2['appendChild'](_0x185ac7);
        }
      }
    } else {
      if (_0xc2bf1f['VEEcG'](_0x158fed['status'], 'done')) {
        let _0x214d90 = document['createElemen' + 't']('span');
        _0x214d90['className'] = 'giveaway-win' + 'ners', _0x214d90['textContent'] = _0x158fed['winners']['length'] ? 'Won by ' + _0x158fed['winners']['map'](_0x1e0f5d => _0x1e0f5d['name'])['join'](',\x20'): 'Nobody enter' + 'ed', _0x53c2d2['appendChild'](_0x214d90);
      }
    }
    _0x53c2d2['children']['length'] && _0x46f4c7['appendChild'](_0x53c2d2);
  }
  setInterval(() => {
    Ie() && _0x257866['querySelecto' + 'rAll']('.giveaway-ca' + 'rd[data-open' + '="1"]')['forEach'](_0xc34e99 => {
      let _0x3ebb3e = Number(_0xc34e99['dataset']['endsAt']), _0x24de06 = _0xc34e99['querySelecto' + 'r']('.giveaway-wh' + 'en');
      _0x24de06 && (_0x24de06['textContent'] = _0x144eaf(_0x3ebb3e));
    });
  }, 0x3e8), setInterval(() => {
    Ie() && _0x257866['querySelecto' + 'rAll']('.giveaway-ca' + 'rd[data-open' + '="1"]')['forEach'](_0x4830be);
  }, 0x1770);
  var _0x14fad8 = null;
  let _0x44f406 = _0x15bd9a('room-panel'), _0x4deb39 = _0x15bd9a('room-panel-l' + 'ist'), _0x502513 = _0xc2bf1f['WNzSt'](_0x15bd9a, 'room-search-' + 'input'), _0x358889 = _0x15bd9a('room-pins-bt' + 'n'), _0x24c103 = _0x15bd9a('room-search-' + 'btn'), _0xc49f2d = null, _0x4defda = null;
  _0x14fad8 = {
    'channel': null, 'ids': new Set(), 'list': [], 'canPin': !0x1
  };
  async function _0x3ae590() {
    if (_0xc2bf1f['gQcZu'](!_0x14fad8, !_0x5dbbb2)) return;
    _0x14fad8['channel'] !== _0x4b679a && _0x26b3c4();
    let _0x443c0f = await fetch('/api/chat/pi' + 'ns?channel=' + encodeURIComponent(_0x4b679a))['catch'](() => null), _0x312d3e = _0x443c0f && _0x443c0f['ok'] ? await _0x443c0f['json'](): null;
    _0x4b679a === _0x5dbbb2 && (_0x14fad8['channel'] = _0x4b679a, _0x14fad8['list'] = _0x312d3e?.['pins'] || [], _0x14fad8['ids'] = new Set(_0x14fad8['list']['map'](_0x301768 => _0x301768['id'])), _0x14fad8['canPin'] = !!_0x312d3e?.['can_pin'], _0xc2bf1f['MgvHE'](_0xc49f2d, 'pins') && _0x4f3a47());
  }
  async function _0x548e68(_0x53d3e6, _0x44d2dd) {
    let _0x4787eb = await fetch('/api/chat/me' + 'ssages/' + _0x53d3e6 + '/pin', {
      'method': _0x44d2dd ? 'POST': 'DELETE'
    })['catch'](() => null), _0x10c618 = _0x4787eb ? await _0x4787eb['json']()['catch'](() => ({})): {};
    if (!_0x4787eb || !_0x4787eb['ok']) {
      _0x227489(_0x10c618['error'] || 'That\x20didn’t\x20' + 'work.');
      return;
    }
    await _0x3ae590();
  }
  function _0x1b1618(_0x38a0e1) {
    if (_0xc2bf1f['nJrtW'](_0xc49f2d, _0x38a0e1)) {
      _0xc2bf1f['yTQmE'](_0x26b3c4);
      return;
    }
    _0xc49f2d = _0x38a0e1, _0x44f406['classList']['remove']('closing'), _0x44f406['hidden'] = !0x1, _0x24c103['classList']['toggle']('on', _0x38a0e1 === 'search'), _0x358889['classList']['toggle']('on', _0x38a0e1 === 'pins'), _0x15bd9a('room-panel-t' + 'itle')['textContent'] = _0xc2bf1f['JHaUP'](_0x38a0e1, 'pins') ? 'Pinned messa' + 'ges': 'Search\x20' + (_0x1dc9ed(_0x5dbbb2) || _0x166c4c(_0x5dbbb2) ? 'this chat': '#' + _0x4c8a3c(_0x5dbbb2)['name']), _0x502513['hidden'] = _0x38a0e1 !== 'search', _0x38a0e1 === 'pins' ? (_0x4f3a47(), _0xc2bf1f['jZCTC'](_0x3ae590)): (_0x502513['value'] = '', _0x4cd54a('Type\x20to\x20sear' + 'ch\x20this\x20conv' + 'ersation.'), _0x502513['focus']());
  }
  function _0x26b3c4() {
    _0xc49f2d && (_0x44f406['classList']['add']('closing'), setTimeout(() => {
      _0x44f406['classList']['remove']('closing'), _0xc49f2d || (_0x44f406['hidden'] = !0x0);
    }, 0x78)), _0xc49f2d = null, _0x24c103['classList']['remove']('on'), _0x358889['classList']['remove']('on'), clearTimeout(_0x4defda);
  }
  function _0x4cd54a(_0x419be9) {
    _0x4deb39['innerHTML'] = '';
    let _0x1d7833 = document['createElemen' + 't']('p');
    _0x1d7833['className'] = 'room-panel-n' + 'ote', _0x1d7833['textContent'] = _0x419be9, _0x4deb39['appendChild'](_0x1d7833);
  }
  function _0x455dbd(_0x249bba, _0x4b36b3, _0x5050b1) {
    let _0x181858 = _0x5050b1 ? _0x4b36b3['toLowerCase']()['indexOf'](_0x5050b1['toLowerCase']()): -0x1;
    if (_0xc2bf1f['LMxra'](_0x181858, 0x0)) {
      _0x249bba['textContent'] = _0x4b36b3;
      return;
    }
    let _0x26bc03 = document['createElemen' + 't']('mark');
    _0x26bc03['textContent'] = _0x4b36b3['slice'](_0x181858, _0x181858 + _0x5050b1['length']), _0x249bba['append'](_0x4b36b3['slice'](0x0, _0x181858), _0x26bc03, _0x4b36b3['slice'](_0x181858 + _0x5050b1['length']));
  }
  function _0x329954(_0x46865b, _0x55350b) {
    const _0x215c11 = {
      'ETrmZ': function(_0x486ae9, _0x234e2e) {
        return _0xc2bf1f['NdmMt'](_0x486ae9, _0x234e2e);
      }
    };
    let _0x5aba66 = document['createElemen' + 't']('div');
    _0x5aba66['className'] = 'room-panel-i' + 'tem';
    let _0x2e3594 = document['createElemen' + 't']('button');
    _0x2e3594['type'] = 'button', _0x2e3594['className'] = 'room-panel-o' + 'pen';
    let _0x3a7fe9 = document['createElemen' + 't']('span');
    _0x3a7fe9['className'] = 'room-panel-h' + 'ead';
    let _0x34acef = document['createElemen' + 't']('strong');
    _0x34acef['textContent'] = _0xc2bf1f['UoEbt'](_0x44058f, _0x46865b);
    let _0x4d3453 = document['createElemen' + 't']('span');
    _0x4d3453['textContent'] = new Date(_0x46865b['created_at'])['toLocaleStri' + 'ng']([], {
      'month': 'short', 'day': 'numeric', 'hour': 'numeric', 'minute': '2-digit'
    }), _0x3a7fe9['append'](_0x34acef, _0x4d3453);
    let _0x44d3e1 = document['createElemen' + 't']('span');
    if (_0x44d3e1['className'] = 'room-panel-t' + 'ext', _0x455dbd(_0x44d3e1, _0xc2bf1f['bBmrg'](_0x391fff, _0x46865b['body'], _0x46865b['attachment']?.['type']), _0x55350b), _0x2e3594['append'](_0x3a7fe9, _0x44d3e1), _0x2e3594['addEventList' + 'ener']('click', () => {
      _0x26b3c4(), _0x215c11['ETrmZ'](_0x5652b8, _0x46865b['id']);
    }), _0x5aba66['appendChild'](_0x2e3594), _0xc2bf1f['otldy'](_0xc49f2d, 'pins') && _0x14fad8['canPin']) {
      let _0x44ce5a = document['createElemen' + 't']('button');
      _0x44ce5a['type'] = 'button', _0x44ce5a['className'] = 'room-panel-u' + 'npin', _0x44ce5a['setAttribute']('aria-label', 'Unpin this m' + 'essage'), _0x44ce5a['title'] = 'Unpin', _0x44ce5a['innerHTML'] = _0xc2bf1f['KGytD'](_0x3b4e60, 'x'), _0x44ce5a['addEventList' + 'ener']('click', () => _0x548e68(_0x46865b['id'], !0x1)), _0x5aba66['appendChild'](_0x44ce5a);
    }
    return _0x5aba66;
  }
  function _0x4f3a47() {
    if (!_0x14fad8['list']['length']) {
      _0x4cd54a(_0x14fad8['canPin'] ? 'Nothing pinn' + 'ed yet. Righ' + 't-click\x20a\x20me' + 'ssage to pin' + ' it.': 'Nothing pinn' + 'ed here yet.');
      return;
    }
    _0x4deb39['innerHTML'] = '', _0x14fad8['list']['forEach'](_0x327ae9 => _0x4deb39['appendChild'](_0x329954(_0x327ae9)));
  }
  async function _0x285662() {
    let _0xf8e551 = _0x502513['value']['trim']();
    if (_0xf8e551['length'] < 0x2) {
      _0xc2bf1f['VKyQc'](_0x4cd54a, 'Type\x20to\x20sear' + 'ch\x20this\x20conv' + 'ersation.');
      return;
    }
    let _0x34fa86 = await fetch('/api/chat/me' + 'ssages/searc' + 'h?channel=' + encodeURIComponent(_0x48185e) + '&q=' + encodeURIComponent(_0xf8e551))['catch'](() => null), _0x43a0a7 = _0x34fa86 ? await _0x34fa86['json']()['catch'](() => ({})): {};
    if (_0xc49f2d === 'search' && _0x48185e === _0x5dbbb2 && _0x502513['value']['trim']() === _0xf8e551) {
      if (!_0x34fa86 || !_0x34fa86['ok']) {
        _0x4cd54a(_0x43a0a7['error'] || 'Search didn’' + 't\x20work.\x20Try\x20' + 'again.');
        return;
      }
      if (!_0x43a0a7['messages']['length']) {
        _0x4cd54a('No messages ' + 'match\x20“' + _0xf8e551 + '”.');
        return;
      }
      _0x4deb39['innerHTML'] = '', _0x43a0a7['messages']['forEach'](_0x5ed77e => _0x4deb39['appendChild'](_0x329954(_0x5ed77e, _0xf8e551)));
    }
  }
  async function _0x5652b8(_0x3ef2c6) {
    let _0x363891 = () => _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x3ef2c6 + '\x22]');
    for (let _0x585ae5 = 0x0; !_0x363891() && _0x116042 && _0x585ae5 < 0xf; _0x585ae5++) await _0x21a564();
    let _0x224e70 = _0x363891();
    _0x224e70 ? _0x5deda7(_0x224e70): _0x227489('That message' + '\x20is\x20too\x20far\x20' + 'back to jump' + '\x20to.');
  }
  _0x24c103['addEventList' + 'ener']('click', () => _0x1b1618('search')), _0x358889['addEventList' + 'ener']('click', () => _0x1b1618('pins')), _0x15bd9a('room-panel-c' + 'lose')['addEventList' + 'ener']('click', _0x26b3c4), _0x502513['addEventList' + 'ener']('input', () => {
    clearTimeout(_0x4defda), _0x4defda = setTimeout(_0x285662, 0xfa);
  }), _0x44f406['addEventList' + 'ener']('keydown', _0x3d776d => {
    _0x3d776d['key'] === 'Escape' && (_0x3d776d['stopPropagat' + 'ion'](), _0x26b3c4());
  }), _0x3ae590();
  let _0x1d6155 = _0x5e9269(_0x15bd9a('poll-modal')), _0x117a3d = {
    'minutes': 0x3c
  };
  function _0x220177() {
    return[..._0x15bd9a('poll-options')['querySelecto' + 'rAll']('input')];
  }
  function _0x40af6e() {
    let _0x1e8359 = _0x220177(), _0x3c3509 = _0x1e8359['filter'](_0x44b399 => _0x44b399['value']['trim']());
    _0x15bd9a('poll-add-opt' + 'ion')['hidden'] = _0x1e8359['length'] >= 0x6, _0x15bd9a('poll-options')['querySelecto' + 'rAll']('.poll-option' + '-remove')['forEach'](_0x373169 => {
      _0x373169['hidden'] = _0x1e8359['length'] <= 0x2;
    }), _0x15bd9a('poll-send')['disabled'] = !_0x15bd9a('poll-questio' + 'n')['value']['trim']() || _0x3c3509['length'] < 0x2;
  }
  function _0x4f649f() {
    let _0x1a152b = document['createElemen' + 't']('div');
    _0x1a152b['className'] = 'poll-option-' + 'row';
    let _0xe50494 = document['createElemen' + 't']('input');
    _0xe50494['type'] = 'text', _0xe50494['maxLength'] = 0x50, _0xe50494['autocomplete'] = 'off', _0xe50494['placeholder'] = 'Option ' + (_0x220177()['length'] + 0x1), _0xe50494['setAttribute']('aria-label', _0xe50494['placeholder']), _0xe50494['addEventList' + 'ener']('input', _0x40af6e);
    let _0x1b4296 = document['createElemen' + 't']('button');
    return _0x1b4296['type'] = 'button', _0x1b4296['className'] = 'poll-option-' + 'remove', _0x1b4296['setAttribute']('aria-label', 'Remove this ' + 'option'), _0x1b4296['innerHTML'] = _0x3b4e60('x'), _0x1b4296['addEventList' + 'ener']('click', () => {
      _0x1a152b['remove'](), _0x220177()['forEach']((_0x76d264, _0x1c6713) => {
        _0x76d264['placeholder'] = 'Option ' + (_0x1c6713 + 0x1), _0x76d264['setAttribute']('aria-label', _0x76d264['placeholder']);
      }), _0x40af6e();
    }), _0x1a152b['append'](_0xe50494, _0x1b4296), _0x15bd9a('poll-options')['appendChild'](_0x1a152b), _0x40af6e(), _0xe50494;
  }
  function _0x3edbe9() {
    _0x117a3d['minutes'] = 0x3c, _0x15bd9a('poll-title')['textContent'] = 'Start\x20a\x20poll' + ' in #' + _0x4c8a3c(_0x5dbbb2)['name'], _0xc2bf1f['CJJXC'](_0x15bd9a, 'poll-error')['hidden'] = !0x0, _0x15bd9a('poll-questio' + 'n')['value'] = '', _0x15bd9a('poll-options')['innerHTML'] = '';
    for (let _0x2e1773 = 0x0; _0x2e1773 < 0x2; _0x2e1773++) _0x4f649f();
    let _0x40cdd8 = _0x15bd9a('poll-duratio' + 'ns');
    _0x40cdd8['innerHTML'] = '', _0x10e40a['forEach'](([_0x8e0469, _0x5709c0]) => {
      let _0x3d59c6 = document['createElemen' + 't']('button');
      _0x3d59c6['type'] = 'button', _0x3d59c6['className'] = 'gift-chip', _0x3d59c6['textContent'] = _0x5709c0, _0x3d59c6['setAttribute']('aria-pressed', String(_0x8e0469 === _0x117a3d['minutes'])), _0x3d59c6['addEventList' + 'ener']('click', () => {
        _0x117a3d['minutes'] = _0x8e0469, _0x40cdd8['querySelecto' + 'rAll']('.gift-chip')['forEach'](_0x583e9b => _0x583e9b['setAttribute']('aria-pressed', String(_0x583e9b === _0x3d59c6)));
      }), _0x40cdd8['appendChild'](_0x3d59c6);
    }), _0x40af6e(), _0x1d6155['open'](), _0x15bd9a('poll-questio' + 'n')['focus']();
  }
  _0x567c96['addEventList' + 'ener']('click', _0x3edbe9), _0x15bd9a('poll-close')['addEventList' + 'ener']('click', () => _0x1d6155['close']()), _0x15bd9a('poll-questio' + 'n')['addEventList' + 'ener']('input', _0x40af6e), _0xc2bf1f['NdmMt'](_0x15bd9a, 'poll-add-opt' + 'ion')['addEventList' + 'ener']('click', () => _0x4f649f()['focus']()), _0x15bd9a('poll-send')['addEventList' + 'ener']('click', async() => {
    _0x15bd9a('poll-send')['disabled'] = !0x0;
    let _0x4e7613 = {
      'channel': _0x5dbbb2, 'question': _0x15bd9a('poll-questio' + 'n')['value'], 'options': _0x220177()['map'](_0x24276a => _0x24276a['value']), 'minutes': _0x117a3d['minutes']
    }, _0xc1666d = await _0xc2bf1f['reYmK'](fetch, '/api/chat/po' + 'lls', {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0x4e7613)
    })['catch'](() => null), _0x3edb25 = _0xc1666d ? await _0xc1666d['json']()['catch'](() => ({})): {};
    if (!_0xc1666d || !_0xc1666d['ok']) {
      _0xc2bf1f['uQOkI'](_0x15bd9a, 'poll-error')['textContent'] = _0x3edb25['error'] || 'That poll di' + 'dn’t\x20start.', _0x15bd9a('poll-error')['hidden'] = !0x1, _0x40af6e();
      return;
    }
    _0x1d6155['close'](), _0x5cb640?.();
  });
  function _0x4c401d(_0x6b27f6) {
    let _0x1e5467 = document['createElemen' + 't']('div');
    return _0x1e5467['className'] = 'poll-card', _0x1e5467['dataset']['pollId'] = String(_0x6b27f6), _0x1e5467['textContent'] = 'Loading poll' + '…', _0x59d355(_0x1e5467), _0x1e5467;
  }
  async function _0x59d355(_0x5336bc) {
    let _0x2551de = await fetch('/api/chat/po' + 'lls/' + _0x5336bc['dataset']['pollId'])['catch'](() => null), _0x303245 = _0x2551de && _0x2551de['ok'] ? await _0x2551de['json'](): null;
    if (!_0x303245) {
      _0x5336bc['textContent'] = 'This\x20poll\x20is' + ' no longer a' + 'vailable.';
      return;
    }
    _0x6bb62a(_0x5336bc, _0x303245['poll']);
  }
  async function _0x4af91(_0xd6f222, _0x314731, _0x2264f6) {
    let _0x508b82 = await fetch('/api/chat/po' + 'lls/' + _0xd6f222['dataset']['pollId'] + '/' + _0x314731, {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify'](_0x2264f6 || {})
    })['catch'](() => null), _0x4d43eb = _0x508b82 ? await _0x508b82['json']()['catch'](() => ({})): {};
    if (!_0x508b82 || !_0x508b82['ok']) {
      _0x227489(_0x4d43eb['error'] || 'That didn’t ' + 'work.');
      return;
    }
    _0x6bb62a(_0xd6f222, _0x4d43eb['poll']);
  }
  function _0x6bb62a(_0x35e8c3, _0x58a2ac) {
    let _0x92aec8 = [..._0x35e8c3['querySelecto' + 'rAll']('.poll-fill')]['map'](_0x223d0e => _0x223d0e['style']['width']);
    _0x35e8c3['innerHTML'] = '', _0x35e8c3['dataset']['open'] = _0x58a2ac['ended'] ? '': '1', _0x35e8c3['dataset']['endsAt'] = String(_0x58a2ac['ends_at']);
    let _0x385ed3 = document['createElemen' + 't']('div');
    _0x385ed3['className'] = 'giveaway-hea' + 'd';
    let _0x5e21f7 = document['createElemen' + 't']('strong');
    _0x5e21f7['textContent'] = 'Poll';
    let _0x50de03 = document['createElemen' + 't']('span');
    _0x50de03['className'] = 'giveaway-whe' + 'n', _0x50de03['textContent'] = _0x58a2ac['ended'] ? 'Ended': _0x144eaf(_0x58a2ac['ends_at']), _0x385ed3['append'](_0x5e21f7, _0x50de03);
    let _0x16560f = document['createElemen' + 't']('p');
    _0x16560f['className'] = 'poll-questio' + 'n', _0x16560f['textContent'] = _0x58a2ac['question'];
    let _0x5149f7 = document['createElemen' + 't']('div');
    _0x5149f7['className'] = 'poll-options', _0x58a2ac['options']['forEach']((_0x40cc2a, _0x54f78c) => {
      let _0x42fd19 = document['createElemen' + 't']('button');
      _0x42fd19['type'] = 'button', _0x42fd19['className'] = 'poll-option', _0x42fd19['disabled'] = _0x58a2ac['ended'], _0x42fd19['setAttribute']('aria-pressed', String(_0x58a2ac['my_vote'] === _0x54f78c));
      let _0x36b2b7 = _0x40cc2a['votes'] != null, _0x52ad94 = _0x36b2b7 && _0x58a2ac['total'] ? Math['round'](_0x40cc2a['votes'] / _0x58a2ac['total'] * 0x64): 0x0;
      if (_0x42fd19['classList']['toggle']('shown', _0x36b2b7), _0x36b2b7) {
        let _0x2ea115 = document['createElemen' + 't']('span');
        _0x2ea115['className'] = 'poll-fill', _0x2ea115['style']['width'] = _0x92aec8[_0x54f78c] || '0%', requestAnimationFrame(() => requestAnimationFrame(() => {
          _0x2ea115['style']['width'] = _0x52ad94 + '%';
        })), _0x42fd19['appendChild'](_0x2ea115);
      }
      if (_0x58a2ac['my_vote'] === _0x54f78c) {
        let _0x4ed224 = document['createElemen' + 't']('span');
        _0x4ed224['className'] = 'poll-mark', _0x4ed224['innerHTML'] = _0xc2bf1f['dgtWO'](_0x3b4e60, 'check'), _0x42fd19['appendChild'](_0x4ed224);
      }
      let _0x5980f8 = document['createElemen' + 't']('span');
      if (_0x5980f8['className'] = 'poll-option-' + 'text', _0x5980f8['textContent'] = _0x40cc2a['text'], _0x42fd19['appendChild'](_0x5980f8), _0x36b2b7) {
        let _0x349390 = document['createElemen' + 't']('span');
        _0x349390['className'] = 'poll-share', _0x349390['textContent'] = _0x52ad94 + '%', _0x42fd19['appendChild'](_0x349390);
      }
      _0x42fd19['addEventList' + 'ener']('click', () => {
        _0x42fd19['disabled'] = !0x0, _0x4af91(_0x35e8c3, 'vote', {
          'option': _0x54f78c
        })['finally'](() => {
          _0x42fd19['disabled'] = _0x58a2ac['ended'];
        });
      }), _0x5149f7['appendChild'](_0x42fd19);
    });
    let _0x45bc6b = document['createElemen' + 't']('div');
    _0x45bc6b['className'] = 'giveaway-foo' + 't poll-foot';
    let _0xcaaea7 = document['createElemen' + 't']('span');
    if (_0xcaaea7['textContent'] = _0x58a2ac['total']['toLocaleStri' + 'ng']() + '\x20' + (_0x58a2ac['total'] === 0x1 ? 'vote': 'votes') + (_0x58a2ac['host'] ? '.\x20From\x20' + _0x58a2ac['host']['name']: ''), _0x45bc6b['appendChild'](_0xcaaea7), _0x58a2ac['mine'] && !_0x58a2ac['ended']) {
      let _0x580aaa = document['createElemen' + 't']('button');
      _0x580aaa['type'] = 'button', _0x580aaa['className'] = 'trade-btn pr' + 'imary', _0x580aaa['textContent'] = 'End now', _0x580aaa['addEventList' + 'ener']('click', () => {
        _0x580aaa['disabled'] = !0x0, _0x4af91(_0x35e8c3, 'end')['finally'](() => {
          _0x580aaa['disabled'] = !0x1;
        });
      }), _0x45bc6b['appendChild'](_0x580aaa);
    }
    _0x35e8c3['append'](_0x385ed3, _0x16560f, _0x5149f7, _0x45bc6b);
  }
  setInterval(() => {
    Ie() && _0x257866['querySelecto' + 'rAll']('.poll-card[d' + 'ata-open=\x221\x22' + ']')['forEach'](_0x1560bd => {
      let _0x69718f = Number(_0x1560bd['dataset']['endsAt']), _0x4c05cc = _0x1560bd['querySelecto' + 'r']('.giveaway-wh' + 'en');
      _0x4c05cc && _0xc2bf1f['tcTIi'](_0x69718f, Date['now']()) && (_0x4c05cc['textContent'] = _0x144eaf(_0x69718f));
    });
  }, 0x3e8), setInterval(() => {
    Ie() && _0x257866['querySelecto' + 'rAll']('.poll-card[d' + 'ata-open="1"' + ']')['forEach'](_0x59d355);
  }, 0x1770);
  function _0x1fd966(_0xb359d9) {
    try {
      localStorage['setItem']('achroma-movi' + 'es-open', JSON['stringify']({
        'media': _0xb359d9['media'], 'id': _0xb359d9['id'], 'title': _0xb359d9['title'], 'poster': _0xb359d9['poster'], 'backdrop': _0xb359d9['backdrop'], 'year': _0xb359d9['year'], 'anime': _0xb359d9['anime'], 'season': _0xb359d9['together'] ? _0xb359d9['season']: null, 'episode': _0xb359d9['together'] ? _0xb359d9['episode']: null, 'at': Date['now']()
      }));
    } catch {}try {
      window['top']['__achromaShe' + 'll']?.['openMaskedEx' + 'ternal'](_0x57813d);
    } catch {}
  }
  function _0x3589ca(_0x13e08d) {
    let _0x5a12a1 = document['createElemen' + 't']('div');
    if (_0x5a12a1['className'] = 'watch-card', _0x13e08d['poster']) {
      let _0x173249 = document['createElemen' + 't']('img');
      _0x173249['className'] = 'watch-poster', _0x173249['src'] = '/api/movies/' + 'img/w185' + _0x13e08d['poster'], _0x173249['alt'] = '', _0x173249['loading'] = 'lazy', _0x5a12a1['appendChild'](_0x173249);
    }
    let _0x41cc7f = document['createElemen' + 't']('div');
    if (_0x41cc7f['className'] = 'watch-text', _0x13e08d['together']) {
      let _0x42abf1 = document['createElemen' + 't']('span');
      _0x42abf1['className'] = 'watch-label', _0x42abf1['innerHTML'] = _0x3b4e60('users') + ('Watch\x20togeth' + 'er'), _0x41cc7f['appendChild'](_0x42abf1);
    }
    let _0x11dca3 = document['createElemen' + 't']('strong');
    _0x11dca3['className'] = 'watch-title', _0x11dca3['textContent'] = _0x13e08d['title'];
    let _0x5a1f1e = document['createElemen' + 't']('span');
    _0x5a1f1e['className'] = 'watch-sub';
    let _0x2845af = _0x13e08d['anime'] ? 'Anime': _0x13e08d['media'] === 'tv' ? 'Series': 'Film';
    _0x5a1f1e['textContent'] = _0x13e08d['together'] && _0x13e08d['season'] ? 'Season ' + _0x13e08d['season'] + ',\x20episode\x20' + _0x13e08d['episode']: [_0x13e08d['year'], _0x2845af]['filter'](Boolean)['join']('\x20\x20');
    let _0x6ef2e4 = document['createElemen' + 't']('button');
    return _0x6ef2e4['type'] = 'button', _0x6ef2e4['className'] = 'trade-btn\x20pr' + 'imary watch-' + 'btn', _0x6ef2e4['innerHTML'] = '' + _0x3b4e60('play') + (_0x13e08d['together'] ? 'Join': 'Watch'), _0x6ef2e4['addEventList' + 'ener']('click', () => _0x1fd966(_0x13e08d)), _0x41cc7f['append'](_0x11dca3, _0x5a1f1e, _0x6ef2e4), _0x5a12a1['appendChild'](_0x41cc7f), _0x5a12a1;
  }
  let _0x3f8a57 = [['harassment', 'Harassment o' + 'r\x20bullying'], ['hate', 'Hate\x20or\x20slur' + 's'], ['nsfw', 'Sexual\x20or\x20NS' + 'FW\x20content'], ['spam', 'Spam'], ['scam', 'Scam\x20or\x20phis' + 'hing'], ['self_harm', 'Self-harm'], ['safety', 'Child\x20safety' + '\x20/\x20predatory' + '\x20behaviour'], ['impersonatio' + 'n', 'Impersonatio' + 'n'], ['other', 'Something el' + 'se']], _0x2d72ee = _0x5e9269(_0x15bd9a('report-modal')), _0x36abef = _0x15bd9a('report-reaso' + 'ns'), _0x41431b = _0xc2bf1f['ZdfjC'](_0x15bd9a, 'report-send'), _0x38aa13 = null, _0x1ea502 = null;
  function _0x55db47({
    message: _0x407347, user: _0xf3e784
  }) {
    _0x38aa13 = _0x407347 ? {
      'message_id': _0x407347['id']
    }
    : {
      'user_id': _0xf3e784['id']
    }, _0x1ea502 = null, _0x15bd9a('report-title')['textContent'] = _0x407347 ? 'Report\x20messa' + 'ge': 'Report\x20membe' + 'r', _0x15bd9a('report-targe' + 't')['textContent'] = _0x407347 ? _0xc2bf1f['gsnHM'](_0x44058f, _0x407347) + ':\x20\x22' + _0xc2bf1f['pHPxM'](String, _0x407347['body'] || '[attachment]')['slice'](0x0, 0x78) + '\x22': _0x44058f(_0xf3e784) + ' (@' + _0xf3e784['username'] + ')', _0x36abef['innerHTML'] = '', _0x3f8a57['forEach'](([_0x461ecf, _0x6f2f0c]) => {
      let _0x5c6358 = document['createElemen' + 't']('button');
      _0x5c6358['type'] = 'button', _0x5c6358['className'] = 'report-reaso' + 'n-opt', _0x5c6358['setAttribute']('role', 'radio'), _0x5c6358['setAttribute']('aria-checked', 'false'), _0x5c6358['textContent'] = _0x6f2f0c, _0x5c6358['addEventList' + 'ener']('click', () => {
        _0x1ea502 = _0x461ecf, _0x36abef['querySelecto' + 'rAll']('.report-reas' + 'on-opt')['forEach'](_0x101e76 => _0x101e76['setAttribute']('aria-checked', String(_0x101e76 === _0x5c6358))), _0x41431b['disabled'] = !0x1;
      }), _0x36abef['appendChild'](_0x5c6358);
    }), _0x15bd9a('report-detai' + 'ls')['value'] = '', _0x15bd9a('report-error')['hidden'] = !0x0, _0x15bd9a('report-thank' + 's')['hidden'] = !0x0, _0x15bd9a('report-actio' + 'ns')['hidden'] = !0x1, _0x36abef['hidden'] = !0x1, _0x15bd9a('report-detai' + 'ls')['closest']('.cm-field')['hidden'] = !0x1, _0x41431b['disabled'] = !0x0, _0x2d72ee['open']();
  }
  _0xc2bf1f['LLtdJ'](_0x15bd9a, 'report-close')['addEventList' + 'ener']('click', () => _0x2d72ee['close']()), _0x15bd9a('profile-repo' + 'rt-btn')['addEventList' + 'ener']('click', () => {
    _0x386745 && _0x55db47({
      'user': _0x386745
    });
  }), _0x41431b['addEventList' + 'ener']('click', async() => {
    if (!_0x38aa13 || !_0x1ea502) return;
    _0x41431b['disabled'] = !0x0;
    let _0x5f4eb9 = await fetch('/api/chat/re' + 'ports', {
      'method': 'POST', 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': JSON['stringify']({
        ..._0x38aa13, 'reason': _0x1ea502, 'details': _0x15bd9a('report-detai' + 'ls')['value']
      })
    })['catch'](() => null), _0x1b4fb1 = _0x5f4eb9 ? await _0x5f4eb9['json']()['catch'](() => ({})): {};
    if (!_0x5f4eb9 || !_0x5f4eb9['ok']) {
      _0x15bd9a('report-error')['textContent'] = _0x1b4fb1['error'] || 'Could\x20not\x20se' + 'nd that repo' + 'rt.', _0x15bd9a('report-error')['hidden'] = !0x1, _0x41431b['disabled'] = !0x1;
      return;
    }
    _0x36abef['hidden'] = !0x0, _0x15bd9a('report-detai' + 'ls')['closest']('.cm-field')['hidden'] = !0x0, _0x15bd9a('report-actio' + 'ns')['hidden'] = !0x0, _0x15bd9a('report-thank' + 's')['hidden'] = !0x1, _0xc2bf1f['mCJAA'](setTimeout, () => _0x2d72ee['close'](), 0x708);
  });
  let _0x330893 = _0xc2bf1f['VeltK'](_0x5e9269, _0xc2bf1f['fXjsJ'](_0x15bd9a, 'group-modal')), _0x55921b = {
    'title': _0x15bd9a('gm-title'), 'name': _0x15bd9a('gm-name'), 'membersWrap': _0x15bd9a('gm-members-w' + 'rap'), 'members': _0x15bd9a('gm-members'), 'friendsLabel': _0x15bd9a('gm-friends-l' + 'abel'), 'search': _0x15bd9a('gm-search'), 'friends': _0x15bd9a('gm-friends'), 'error': _0x15bd9a('gm-error'), 'leave': _0x15bd9a('gm-leave'), 'save': _0x15bd9a('gm-save')
  }, _0x23a7c5 = null;
  function _0x5bcc02(_0x18a9af) {
    _0x55921b['error']['textContent'] = _0x18a9af || '', _0x55921b['error']['hidden'] = !_0x18a9af;
  }
  function _0x25a14b(_0x4a4033, _0x63b486) {
    let _0x47433a = document['createElemen' + 't']('div');
    _0x47433a['className'] = 'gm-person', _0x47433a['innerHTML'] = '<span class=' + '\x22gm-avatar\x22>' + _0x48c5a5(_0x4a4033) + '</span>';
    let _0xdee8f9 = document['createElemen' + 't']('span');
    _0xdee8f9['className'] = 'gm-name', _0xdee8f9['textContent'] = _0x44058f(_0x4a4033), _0x2809e2(_0xdee8f9, _0x4a4033['role'], _0x4a4033['name_style']);
    let _0x53814a = document['createElemen' + 't']('span');
    return _0x53814a['className'] = 'gm-handle', _0x53814a['textContent'] = '@' + _0x4a4033['username'], _0x47433a['append'](_0xdee8f9, _0x53814a), _0x63b486 && _0x47433a['appendChild'](_0x63b486), _0x47433a;
  }
  function _0x3faffc(_0x1d12f0) {
    _0x1d12f0['classList']['remove']('popping-out'), _0x1d12f0['hidden'] = !0x1;
  }
  function _0x234e6c(_0x2cf01c) {
    if (_0x2cf01c['hidden'] || _0x2cf01c['classList']['contains']('popping-out')) return;
    _0x2cf01c['classList']['add']('popping-out');
    let _0x3395a3 = () => {
      _0x2cf01c['classList']['contains']('popping-out') && (_0x2cf01c['classList']['remove']('popping-out'), _0x2cf01c['hidden'] = !0x0);
    };
    _0x2cf01c['addEventList' + 'ener']('animationend', _0x3395a3, {
      'once': !0x0
    }), setTimeout(_0x3395a3, 0xa0);
  }
  function _0x66f220(_0x276bf3) {
    let _0x1b9d03 = _0x55921b['search']['value']['trim']()['toLowerCase']();
    return!_0x1b9d03 || _0x276bf3['username']['toLowerCase']()['includes'](_0x1b9d03) || (_0x276bf3['display_name'] || '')['toLowerCase']()['includes'](_0x1b9d03);
  }
  let _0x5b3abf = new Set();
  function _0x5eb025() {
    let _0x18795d = _0x15bd9a('gm-chips'), _0x45421c = _0xc2bf1f['jWWTR'](_0x23a7c5['mode'], 'create') ? _0x23a7c5['picked']: new Set();
    _0x18795d['querySelecto' + 'rAll']('.gm-chip')['forEach'](_0x45a595 => {
      !_0x45421c['has'](Number(_0x45a595['dataset']['id'])) && !_0x45a595['classList']['contains']('leaving') && (_0x45a595['classList']['add']('leaving'), _0x45a595['addEventList' + 'ener']('animationend', () => {
        _0x45a595['remove'](), _0x18795d['children']['length'] || (_0x18795d['hidden'] = !0x0);
      }, {
        'once': !0x0
      }), setTimeout(() => {
        _0x45a595['isConnected'] && (_0x45a595['remove'](), _0x18795d['children']['length'] || (_0x18795d['hidden'] = !0x0));
      }, 0xdc));
    }), _0x6eba57['friends']['filter'](_0x545e99 => _0x45421c['has'](_0x545e99['id']))['forEach'](_0x433575 => {
      if (_0x18795d['querySelecto' + 'r']('.gm-chip[dat' + 'a-id="' + _0x433575['id'] + ('"]:not(.leav' + 'ing)'))) return;
      let _0x2f5a13 = document['createElemen' + 't']('button');
      _0x2f5a13['type'] = 'button', _0x2f5a13['className'] = 'gm-chip' + (_0x5b3abf['has'](_0x433575['id']) ? '': ' entering'), _0x2f5a13['dataset']['id'] = String(_0x433575['id']), _0x2f5a13['innerHTML'] = '<span class=' + '"gm-chip-ava' + 'tar">' + _0x48c5a5(_0x433575) + ('</span><span' + ' class="gm-c' + 'hip-name\x22></' + 'span><i\x20data' + '-lucide="x">' + '</i>'), _0x2f5a13['querySelecto' + 'r']('.gm-chip-nam' + 'e')['textContent'] = _0x44058f(_0x433575), _0x2f5a13['title'] = 'Remove ' + _0x44058f(_0x433575), _0x2f5a13['addEventList' + 'ener']('click', () => _0x22ed95(_0x433575)), _0x2f5a13['addEventList' + 'ener']('animationend', () => _0x2f5a13['classList']['remove']('entering'), {
        'once': !0x0
      }), _0x18795d['appendChild'](_0x2f5a13);
    }), _0x5b3abf = new Set(_0x45421c), _0x45421c['size'] && (_0x18795d['hidden'] = !0x1), _0x37b093();
  }
  function _0x22ed95(_0x51a8db) {
    _0x23a7c5['picked']['has'](_0x51a8db['id']) ? _0x23a7c5['picked']['delete'](_0x51a8db['id']): _0x23a7c5['picked']['add'](_0x51a8db['id']), _0x5eb025(), _0x3f2d4d(), _0x5a1082();
  }
  function _0x3f2d4d() {
    let _0x4f7659 = _0x55921b['friends'], _0x54a0ab = _0x23a7c5['mode'] === 'create', _0x315f27 = _0x23a7c5['group'], _0x221fbb = new Set(_0x54a0ab ? []: _0x315f27['members']['map'](_0x32107e => _0x32107e['id'])), _0x226cea = !_0x54a0ab && _0x315f27['max_members'] != null && _0x315f27['members']['length'] >= _0x315f27['max_members'], _0x166839 = _0x6eba57['friends']['filter'](_0x937613 => !_0x221fbb['has'](_0x937613['id'])), _0x285701 = _0x166839['filter'](_0x66f220);
    _0x4f7659['innerHTML'] = '';
    let _0x14df67 = document['createElemen' + 't']('div');
    _0x14df67['className'] = 'mention-head', _0x14df67['textContent'] = _0x6eba57['friends']['length'] ? _0x166839['length'] ? _0x285701['length'] ? _0x54a0ab ? 'Friends': _0x226cea ? 'This group i' + 's full': 'Add to group': 'No\x20friends\x20m' + 'atch\x20that': 'Every friend' + ' you could a' + 'dd is alread' + 'y here': 'Add\x20friends\x20' + 'from their p' + 'rofile first', _0x4f7659['appendChild'](_0x14df67), _0x285701['forEach'](_0x4b0cba => {
      let _0x2fa0db = _0x54a0ab && _0x23a7c5['picked']['has'](_0x4b0cba['id']), _0x13d93c = document['createElemen' + 't']('button');
      _0x13d93c['type'] = 'button', _0x13d93c['className'] = 'mention-opti' + 'on gm-option' + (_0x2fa0db ? ' picked': ''), _0x13d93c['disabled'] = _0xc2bf1f['jDnWF'](!_0x2fa0db, _0x226cea), _0x13d93c['setAttribute']('role', 'option'), _0x13d93c['setAttribute']('aria-selecte' + 'd', String(_0x2fa0db)), _0x13d93c['innerHTML'] = '<span\x20class=' + '\x22mention-ava' + 'tar">' + _0xc2bf1f['kZjsv'](_0x48c5a5, _0x4b0cba) + ('<span class=' + '"mention-sta' + 'tus') + (_0x4b0cba['online'] ? '\x20online': '') + ('\x22></span></s' + 'pan>');
      let _0x316a2d = document['createElemen' + 't']('span');
      _0x316a2d['className'] = 'mention-name', _0x316a2d['textContent'] = _0x44058f(_0x4b0cba), _0x2809e2(_0x316a2d, _0x4b0cba['role'], _0x4b0cba['name_style']);
      let _0x1b795b = document['createElemen' + 't']('span');
      _0x1b795b['className'] = 'mention-hand' + 'le', _0x1b795b['textContent'] = '@' + _0x4b0cba['username'];
      let _0x1e995f = document['createElemen' + 't']('span');
      _0x1e995f['className'] = 'gm-option-ma' + 'rk', _0x1e995f['innerHTML'] = _0x54a0ab ? '<i data-luci' + 'de="check"><' + '/i>': '<i data-luci' + 'de="plus"></' + 'i>', _0x13d93c['append'](_0x316a2d, _0x1b795b, _0x1e995f), _0x13d93c['addEventList' + 'ener']('mousedown', _0x22b430 => {
        _0x22b430['preventDefau' + 'lt'](), !_0x13d93c['disabled'] && (_0x54a0ab ? _0x22ed95(_0x4b0cba): _0x1fdf3b('/groups/' + _0x315f27['id'] + '/members', 'POST', {
          'user_id': _0x4b0cba['id']
        }));
      }), _0x4f7659['appendChild'](_0x13d93c);
    }), _0x37b093();
  }
  function _0x5a1082() {
    if (_0xc2bf1f['GFKDj'](_0x23a7c5['mode'], 'create')) _0x55921b['friendsLabel']['textContent'] = _0x23a7c5['picked']['size'] ? 'Friends\x20·\x20' + _0x23a7c5['picked']['size'] + ' picked': 'Pick friends', _0x55921b['save']['disabled'] = !_0x23a7c5['picked']['size'];
    else {
      let _0x157d4d = _0x23a7c5['group'];
      _0xc2bf1f['XKxzN'](_0x15bd9a, 'gm-members-l' + 'abel')['textContent'] = 'Members\x20(' + _0x157d4d['members']['length'] + ')', _0x55921b['friendsLabel']['textContent'] = 'Add friends', _0x55921b['save']['disabled'] = !0x1;
    }
  }
  function _0x4fc36d() {
    if (_0x5a1082(), _0xc2bf1f['wCcVT'](_0x5eb025), _0x55921b['friends']['hidden'] || _0xc2bf1f['pxoJP'](_0x3f2d4d), _0x55921b['members']['innerHTML'] = '', _0x23a7c5['mode'] === 'create') return;
    let _0x34703d = _0x23a7c5['group'], _0x2a8ce5 = !!_0x581f5c && _0x34703d['owner_id'] === _0x581f5c['id'];
    _0x34703d['members']['forEach'](_0x4009fa => {
      let _0x2bf521 = null;
      _0xc2bf1f['cBGWm'](_0x4009fa['id'], _0x34703d['owner_id']) ? (_0x2bf521 = document['createElemen' + 't']('span'), _0x2bf521['className'] = 'gm-badge', _0x2bf521['textContent'] = 'Owner'): _0x2a8ce5 && (_0x2bf521 = document['createElemen' + 't']('button'), _0x2bf521['type'] = 'button', _0x2bf521['className'] = 'gm-act\x20gm-re' + 'move', _0x2bf521['textContent'] = 'Remove', _0x2bf521['addEventList' + 'ener']('click', () => _0x1fdf3b('/groups/' + _0x34703d['id'] + '/members/' + _0x4009fa['id'], 'DELETE'))), _0x55921b['members']['appendChild'](_0x25a14b(_0x4009fa, _0x2bf521));
    });
  }
  _0x55921b['search']['addEventList' + 'ener']('focus', () => {
    _0x3f2d4d(), _0x3faffc(_0x55921b['friends']);
  }), _0x55921b['search']['addEventList' + 'ener']('input', () => {
    _0x23a7c5 && (_0xc2bf1f['RCVgc'](_0x3f2d4d), _0x3faffc(_0x55921b['friends']));
  }), _0x55921b['search']['addEventList' + 'ener']('keydown', _0xd77983 => {
    _0xc2bf1f['rYEgA'](_0xd77983['key'], 'Escape') && !_0x55921b['friends']['hidden'] && (_0xd77983['preventDefau' + 'lt'](), _0xd77983['stopPropagat' + 'ion'](), _0x234e6c(_0x55921b['friends'])), _0xd77983['key'] === 'Enter' && (_0xd77983['preventDefau' + 'lt'](), _0x55921b['friends']['querySelecto' + 'r']('.gm-option:n' + 'ot([disabled' + '])')?.['dispatchEven' + 't'](new MouseEvent('mousedown', {
      'bubbles': !0x0
    })));
  }), _0x55921b['search']['addEventList' + 'ener']('blur', () => _0x234e6c(_0x55921b['friends']));
  async function _0x1fdf3b(_0x16d594, _0x300d79, _0x237d1e) {
    _0x5bcc02('');
    try {
      let _0x43e647 = await _0xc2bf1f['VGgoh'](fetch, '/api/chat' + _0x16d594, {
        'method': _0x300d79, 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': _0x237d1e ? JSON['stringify'](_0x237d1e): void 0x0
      }), _0x21106a = await _0x43e647['json']()['catch'](() => ({}));
      return _0x43e647['status'] === 0x191 ? (_0x3f41c1(), null): _0x43e647['ok'] ? (_0x21106a['group'] && _0x23a7c5?.['mode'] === 'manage' && (_0x23a7c5['group'] = _0x21106a['group'], _0x367405['set'](_0x21106a['group']['channel'], _0x21106a['group']), _0x4fc36d(), _0x5dbbb2 === _0x21106a['group']['channel'] && _0x463b6a(_0x5dbbb2)), _0xc2bf1f['EfLqq'](_0x91d9b5), _0x21106a): (_0x5bcc02(_0x21106a['error'] || 'That didn\'t ' + 'work.'), null);
    } catch {
      return _0x5bcc02('Could\x20not\x20re' + 'ach\x20the\x20serv' + 'er.'), null;
    }
  }
  function _0x2476e8(_0x9914ba, _0x465614) {
    _0x23a7c5 = _0xc2bf1f['zKEgq'](_0x9914ba, 'create') ? {
      'mode': _0x9914ba, 'picked': new Set()
    }
    : {
      'mode': _0x9914ba, 'group': _0x465614
    }, _0x55921b['title']['textContent'] = _0x9914ba === 'create' ? 'New group': _0x465614['display_name'], _0x55921b['name']['value'] = _0x9914ba === 'create' ? '': _0x465614['name'] || '', _0x55921b['membersWrap']['hidden'] = _0x9914ba === 'create', _0x55921b['leave']['hidden'] = _0x9914ba === 'create', _0x55921b['save']['textContent'] = _0x9914ba === 'create' ? 'Create group': 'Save name', _0x55921b['search']['value'] = '', _0x55921b['friends']['hidden'] = !0x0, _0x55921b['friends']['classList']['remove']('popping-out'), _0x15bd9a('gm-chips')['innerHTML'] = '', _0x5b3abf = new Set(), _0x5bcc02(''), _0x4fc36d(), _0x330893['open'](), _0x37b093();
  }
  _0x15bd9a('gm-close')['addEventList' + 'ener']('click', () => _0x330893['close']()), _0x15bd9a('new-group-bt' + 'n')['addEventList' + 'ener']('click', _0x2cef2e => {
    _0x2cef2e['stopPropagat' + 'ion'](), _0x581f5c && _0x2476e8('create');
  }), _0x15bd9a('room-group-b' + 'tn')['addEventList' + 'ener']('click', () => {
    let _0x20b48f = _0x367405['get'](_0x5dbbb2);
    _0x20b48f && _0x2476e8('manage', _0x20b48f);
  }), _0x55921b['save']['addEventList' + 'ener']('click', async() => {
    if (_0x23a7c5) {
      _0x55921b['save']['disabled'] = !0x0;
      try {
        if (_0x23a7c5['mode'] === 'create') {
          let _0xc2b85b = await _0xc2bf1f['jRdmq'](_0x1fdf3b, '/groups', 'POST', {
            'name': _0x55921b['name']['value'], 'member_ids': [..._0x23a7c5['picked']]
          });
          _0xc2b85b?.['group'] && (_0x367405['set'](_0xc2b85b['group']['channel'], _0xc2b85b['group']), _0x330893['close'](), _0xc2bf1f['dJPcp'](_0x3db857, _0xc2b85b['group']['channel']));
        } else {
          let _0x39a730 = await _0x1fdf3b('/groups/' + _0x23a7c5['group']['id'], 'PATCH', {
            'name': _0x55921b['name']['value']
          });
          _0x39a730?.['group'] && (_0x55921b['title']['textContent'] = _0x39a730['group']['display_name']);
        }
      } finally {
        (_0xc2bf1f['tnxMx'](_0x23a7c5?.['mode'], 'manage') || _0x23a7c5?.['mode'] === 'create' && _0x23a7c5['picked']['size']) && (_0x55921b['save']['disabled'] = !0x1);
      }
    }
  }), _0x55921b['leave']['addEventList' + 'ener']('click', async() => {
    if (!_0x23a7c5 || _0x23a7c5['mode'] !== 'manage') return;
    let _0x2f5397 = _0x23a7c5['group'], _0x4551a0 = _0x2f5397['members']['length'] === 0x1;
    window['confirm'](_0x4551a0 ? 'Leave and de' + 'lete this gr' + 'oup? You are' + '\x20the\x20last\x20on' + 'e\x20in\x20it.': 'Leave ' + _0x2f5397['display_name'] + '?') && await _0xc2bf1f['OKUUx'](_0x1fdf3b, '/groups/' + _0x2f5397['id'] + '/members/' + _0x581f5c['id'], 'DELETE') && (_0x367405['delete'](_0x2f5397['channel']), _0x330893['close'](), _0x5dbbb2 === _0x2f5397['channel'] && _0x3db857(_0x8a4af9));
  });
  function _0x10cdcc(_0x33a543) {
    if (!/^[a-z0-9-]{1,40}$/['test'](_0x33a543 || '')) return null;
    let _0x1dd317 = document['createElemen' + 't']('img');
    return _0x1dd317['className'] = 'member-plate', _0x1dd317['alt'] = '', _0x1dd317['loading'] = 'lazy', _0x1dd317['dataset']['plate'] = _0x33a543, _0x1dd317['onerror'] = () => _0x1dd317['remove'](), _0x1a3d4e(_0x1dd317, !0x1), _0x1dd317;
  }
  function _0x1a3d4e(_0x43bf5e, _0x2d61c0) {
    _0x2d61c0 && matchMedia('(prefers-red' + 'uced-motion:' + ' reduce)')['matches'] || (_0x43bf5e['src'] = '/api/chat/sh' + 'op-assets/na' + 'meplates/' + _0x43bf5e['dataset']['plate'] + (_0x2d61c0 ? '': '-still') + '.webp');
  }
  function _0x2cfc35(_0x35935d) {
    let _0x5c2928 = document['createElemen' + 't']('button');
    _0x5c2928['type'] = 'button', _0x5c2928['className'] = 'member-row' + (_0x35935d['online'] ? '': '\x20member-offl' + 'ine'), _0x5c2928['setAttribute']('aria-label', _0x44058f(_0x35935d) + '\'s profile');
    let _0x44b2e5 = document['createElemen' + 't']('span');
    _0x44b2e5['className'] = 'member-avata' + 'r', _0x44b2e5['innerHTML'] = _0xb225a8(_0x35935d);
    let _0x3a1674 = document['createElemen' + 't']('span');
    _0x3a1674['className'] = _0xc2bf1f['LHUKz']('member-statu' + 's-dot', _0x35935d['online'] ? ' online': ''), _0x35935d['online'] && _0x35935d['status'] && (_0x3a1674['dataset']['status'] = _0x35935d['status']), _0x44b2e5['appendChild'](_0x3a1674);
    let _0x141d2b = document['createElemen' + 't']('span');
    _0x141d2b['className'] = 'member-name', _0x141d2b['textContent'] = _0x44058f(_0x35935d), _0xc2bf1f['QMgcv'](_0x2809e2, _0x141d2b, _0x35935d['role'], _0x35935d['name_style']);
    let _0x2bee3e = document['createElemen' + 't']('span');
    if (_0x2bee3e['className'] = 'member-name-' + 'wrap', _0x2bee3e['appendChild'](_0x141d2b), _0x35935d['status_text']) {
      let _0x24daf1 = document['createElemen' + 't']('span');
      _0x24daf1['className'] = 'member-statu' + 's-text', _0x24daf1['textContent'] = _0x35935d['status_text'], _0x2bee3e['appendChild'](_0x24daf1);
    }
    let _0x2a720d = _0x10cdcc(_0x35935d['nameplate']);
    return _0x2a720d && (_0x5c2928['classList']['add']('has-plate'), _0x5c2928['append'](_0x2a720d), _0x5c2928['addEventList' + 'ener']('mouseenter', () => _0x1a3d4e(_0x2a720d, !0x0)), _0x5c2928['addEventList' + 'ener']('mouseleave', () => _0x1a3d4e(_0x2a720d, !0x1))), _0x5c2928['append'](_0x44b2e5, _0x2bee3e), _0x35935d['bot'] ? _0x5c2928['append'](_0x224649()): _0xc2bf1f['DbopY'](_0x35935d['streak'], _0x170e15) && _0x5c2928['append'](_0x5576be(_0x35935d['streak'])), _0x35935d['title'] && _0x5c2928['append'](_0xd8da13(_0x35935d['title'], _0x35935d['title_color'])), _0x5c2928['dataset']['uid'] = String(_0x35935d['id']), _0x5c2928['addEventList' + 'ener']('click', () => _0x4e80dc(_0x35935d['id'])), _0x5c2928;
  }
  let _0x554f95 = new Map(), _0x4e005e = new Map();
  function _0x474dd9(_0x38b683) {
    let _0x1febe6 = +!!_0x38b683['online'] + '|' + (_0x38b683['status'] || '') + '|' + (_0x38b683['status_text'] || '') + '|' + _0x44058f(_0x38b683) + '|' + _0xb225a8(_0x38b683) + '|' + JSON['stringify'](_0x38b683['role'] || null) + '|' + (_0x38b683['streak'] >= _0x170e15 ? _0x38b683['streak']: 0x0) + '|' + JSON['stringify'](_0x38b683['name_style'] || null) + '|' + (_0x38b683['title'] || '') + '|' + (_0x38b683['nameplate'] || ''), _0x2b1f99 = _0x554f95['get'](_0x38b683['id']);
    if (_0x2b1f99 && _0x2b1f99['sig'] === _0x1febe6) return _0x2b1f99['el'];
    let _0x3318b3 = _0x2cfc35(_0x38b683);
    return _0x554f95['set'](_0x38b683['id'], {
      'sig': _0x1febe6, 'el': _0x3318b3
    }), _0x3318b3;
  }
  function _0x12dbe7(_0x53b4dd, _0x1141b7, _0x3bb598) {
    let _0x378597 = _0x4e005e['get'](_0x53b4dd);
    if (!_0x378597) {
      _0x378597 = document['createElemen' + 't']('div'), _0x378597['className'] = 'member-group' + '-label';
      let _0x604791 = document['createElemen' + 't']('span');
      _0x604791['textContent'] = _0x53b4dd, _0x378597['appendChild'](_0x604791), _0x4e005e['set'](_0x53b4dd, _0x378597);
    }
    _0x3bb598['push'](_0x378597), _0x1141b7['forEach'](_0x47ece1 => _0x3bb598['push'](_0x474dd9(_0x47ece1)));
  }
  function _0x2fc70d(_0x36dd2e) {
    let _0x18ef5a = new Set(_0x36dd2e), _0x4d95ca = _0x2c9418['firstChild'];
    for (let _0x39f846 of _0x36dd2e) {
      for (; _0x4d95ca && !_0x18ef5a['has'](_0x4d95ca); ) {
        let _0x7b2031 = _0x4d95ca['nextSibling'];
        _0x4d95ca['remove'](), _0x4d95ca = _0x7b2031;
      }
      _0x4d95ca === _0x39f846 ? _0x4d95ca = _0x4d95ca['nextSibling']: _0x4d95ca && _0x4d95ca['nextSibling'] === _0x39f846 ? (_0x2c9418['appendChild'](_0x4d95ca), _0x4d95ca = _0x39f846['nextSibling']): _0x2c9418['insertBefore'](_0x39f846, _0x4d95ca);
    }
    for (; _0x4d95ca; ) {
      let _0x5175c4 = _0x4d95ca['nextSibling'];
      _0x4d95ca['remove'](), _0x4d95ca = _0x5175c4;
    }
  }
  let _0xa37f83 = [];
  var _0x170e15 = 0x1, _0x480fad = new Map(), _0x4e9ebb = new Map(), _0x1655fc = new Map(), _0xb22486 = new Map();
  function _0xd8da13(_0x543c27, _0x41efd2) {
    let _0x5e8b5f = document['createElemen' + 't']('span');
    return _0x5e8b5f['className'] = 'name-title', _0x2f67df(_0x5e8b5f, _0x543c27, _0x41efd2), _0x5e8b5f;
  }
  function _0x2f67df(_0x448d9f, _0x15e3d3, _0x5c8789) {
    _0x448d9f['textContent'] = _0x15e3d3 || '', _0x448d9f['hidden'] = !_0x15e3d3, _0x448d9f['style']['color'] = _0x5c8789 || '', _0x448d9f['style']['borderColor'] = _0x5c8789 ? _0x5c8789 + '66': '';
  }
  function _0x5576be(_0xdd2a03) {
    let _0x1bda5b = document['createElemen' + 't']('span');
    return _0x1bda5b['className'] = 'name-streak', _0xc2bf1f['reYmK'](_0xae476f, _0x1bda5b, _0xdd2a03), _0x1bda5b;
  }
  function _0xae476f(_0x3f3966, _0x3b44f1, _0xfd8435 = _0x170e15) {
    _0x3f3966['hidden'] = !_0xc2bf1f['rhlqy'](_0x3b44f1, _0xfd8435), _0x3f3966['innerHTML'] = _0x3f3966['hidden'] ? '': _0x11fca5('name-streak-' + 'icon') + '<span>' + _0x3b44f1 + '</span>', _0x3f3966['title'] = _0x3f3966['hidden'] ? '': _0x3b44f1 + '-day streak';
  }
  function _0x260a47(_0x19dc80) {
    let _0x237e61 = !0x1;
    for (let _0xba9dad of _0x19dc80) {
      let _0x455b65 = _0xba9dad['plus'] ? _0xba9dad['plus_icon'] || '': null;
      _0x455b65 !== (_0x45cfd8['has'](_0xba9dad['id']) ? _0x45cfd8['get'](_0xba9dad['id']): null) && (_0x237e61 = !0x0, _0x455b65 === null ? _0x45cfd8['delete'](_0xba9dad['id']): _0x45cfd8['set'](_0xba9dad['id'], _0x455b65));
    }
    _0x237e61 && _0x257866['querySelecto' + 'rAll']('.msg[data-ui' + 'd] .name-plu' + 's')['forEach'](_0xd000d9 => _0x1d6af9(_0xd000d9, Number(_0xd000d9['closest']('.msg')['dataset']['uid'])));
    let _0x50ac59 = !0x1;
    for (let _0x3f3610 of _0x19dc80)((_0x1655fc['get'](_0x3f3610['id']) || '') !== (_0x3f3610['title'] || '') || (_0xb22486['get'](_0x3f3610['id']) || '') !== (_0x3f3610['title_color'] || '')) && (_0x50ac59 = !0x0, _0x3f3610['title'] ? _0x1655fc['set'](_0x3f3610['id'], _0x3f3610['title']): _0x1655fc['delete'](_0x3f3610['id']), _0x3f3610['title_color'] ? _0xb22486['set'](_0x3f3610['id'], _0x3f3610['title_color']): _0xb22486['delete'](_0x3f3610['id']));
    _0x50ac59 && _0x257866['querySelecto' + 'rAll']('.msg[data-ui' + 'd] .name-tit' + 'le')['forEach'](_0x4c77d8 => {
      let _0x15370f = Number(_0x4c77d8['closest']('.msg')['dataset']['uid']);
      _0x2f67df(_0x4c77d8, _0x1655fc['get'](_0x15370f), _0xb22486['get'](_0x15370f));
    });
    let _0x3c2218 = !0x1;
    for (let _0x3b07fd of _0x19dc80)(_0x3b07fd['name_style'] ? JSON['stringify'](_0x3b07fd['name_style']): '') !== (_0x4e9ebb['has'](_0x3b07fd['id']) ? JSON['stringify'](_0x4e9ebb['get'](_0x3b07fd['id'])): '') && (_0x3c2218 = !0x0, _0x3b07fd['name_style'] ? _0x4e9ebb['set'](_0x3b07fd['id'], _0x3b07fd['name_style']): _0x4e9ebb['delete'](_0x3b07fd['id']));
    _0x3c2218 && _0x257866['querySelecto' + 'rAll']('.msg[data-ui' + 'd] .msg-name')['forEach'](_0x32461a => {
      let _0x485e04 = _0x32461a['closest']('.msg');
      _0x2809e2(_0x32461a, _0x485e04['_msg']?.['role'], _0x4e9ebb['get'](Number(_0x485e04['dataset']['uid'])));
    });
    let _0xedbe7 = !0x1;
    for (let _0x103bb5 of _0x19dc80) {
      let _0x396a0c = _0x103bb5['streak'] >= _0x170e15 ? _0x103bb5['streak']: 0x0;
      (_0x480fad['get'](_0x103bb5['id']) || 0x0) !== _0x396a0c && (_0xedbe7 = !0x0, _0x396a0c ? _0x480fad['set'](_0x103bb5['id'], _0x396a0c): _0x480fad['delete'](_0x103bb5['id']));
    }
    _0xedbe7 && _0x257866['querySelecto' + 'rAll']('.msg[data-ui' + 'd] .name-str' + 'eak')['forEach'](_0x18a78d => {
      _0xc2bf1f['ulyiA'](_0xae476f, _0x18a78d, _0x480fad['get'](Number(_0x18a78d['closest']('.msg')['dataset']['uid'])) || 0x0);
    });
  }
  let _0x58fec7 = 0x64, _0x505381 = 0x64, _0x15fdba = !0x1;
  _0x2c9418['addEventList' + 'ener']('scroll', () => {
    _0x15fdba && (_0x2c9418['scrollHeight'] - _0x2c9418['scrollTop'] - _0x2c9418['clientHeight'] > 0x258 || (_0x505381 += 0xc8, _0xc2bf1f['QvgCn'](_0x482a28, _0xa37f83)));
  }, {
    'passive': !0x0
  });
  function _0x482a28(_0x2a2653) {
    _0xa37f83 = _0x2a2653, _0x260a47(_0x2a2653), _0x192553['textContent'] = 'Members — ' + (_0x1ce581 || _0x2a2653['length'])['toLocaleStri' + 'ng']();
    let _0x44afd5 = new Map(), _0x272d6b = [], _0x343b00 = [];
    _0x2a2653['forEach'](_0x44cef8 => {
      if (_0x44cef8['bot']) {
        _0x343b00['push'](_0x44cef8);
        return;
      }
      if (!_0x44cef8['online']) {
        _0x272d6b['push'](_0x44cef8);
        return;
      }
      let _0x429c9f = _0x44cef8['role'] && _0x44cef8['role']['name'] || 'Member';
      _0x44afd5['has'](_0x429c9f) || _0x44afd5['set'](_0x429c9f, []), _0x44afd5['get'](_0x429c9f)['push'](_0x44cef8);
    });
    let _0x280971 = [];
    if (_0x44afd5['forEach']((_0xdab407, _0x1dd04d) => _0x12dbe7(_0x1dd04d, _0xdab407, _0x280971)), _0x343b00['length'] && _0xc2bf1f['cShrH'](_0x12dbe7, 'Bots', _0x343b00, _0x280971), _0x272d6b['length'] && _0xc2bf1f['pPWLC'](_0x12dbe7, 'Offline', _0x272d6b['slice'](0x0, _0x505381), _0x280971), _0x15fdba = _0x272d6b['length'] > _0x505381, _0x2fc70d(_0x280971), _0xc2bf1f['ZkSce'](_0x554f95['size'], _0x2a2653['length'])) {
      let _0x5b6c9e = new Set(_0x2a2653['map'](_0x495374 => _0x495374['id']));
      for (let _0x19de5d of _0x554f95['keys']()) _0x5b6c9e['has'](_0x19de5d) || _0x554f95['delete'](_0x19de5d);
    }
    _0x5bded3(_0x5dbbb2) && !_0x529b9a['has'](_0x5dbbb2) && _0xfcb35c();
  }
  let _0x4d8e7a = '', _0x27336e = [], _0x1ce581 = 0x0, _0x2447cd = !0x0;
  async function _0x4ad4a8() {
    try {
      let _0x4e5656 = await fetch(_0x2447cd ? '/api/chat/me' + 'mbers?v=3': '/api/chat/me' + 'mbers?v=2&et' + 'ag=' + _0xc2bf1f['KGytD'](encodeURIComponent, _0x4d8e7a));
      if (_0x4e5656['status'] === 0x191) {
        _0xc2bf1f['joLOQ'](_0x3f41c1);
        return;
      }
      if (!_0x4e5656['ok']) return;
      let _0x5a934e = await _0x4e5656['json']();
      _0x2447cd && _0xc2bf1f['lLJFI'](_0x5a934e['v'], 0x3) && (_0x2447cd = !0x1, _0x4d8e7a = _0x5a934e['etag'] || ''), _0x5a934e['unchanged'] || (_0x27336e = _0x5a934e['members'] || [], _0x2447cd || (_0x4d8e7a = _0x5a934e['etag'] || '')), _0x1ce581 = _0x5a934e['total'] || 0x0;
      let _0x1b4a64 = new Set(_0x5a934e['online'] || []);
      _0x482a28(_0x27336e['map'](_0x1cbe4f => ({
        ..._0x1cbe4f, 'online': _0x1b4a64['has'](_0x1cbe4f['id'])
      })));
    } catch {}
  }
  let _0x1d5b2b = window['matchMedia']('(pointer: co' + 'arse)'), _0x32e42b = null;
  async function _0x470836({
    text: _0x34730d, attachment: _0x5d18f2, optimisticMsg: _0x8efbdc
  }) {
    let _0x9913c = _0x4ab92b, _0x424aa3 = _0x1cfc9e + '|' + _0x34730d + '|' + (_0x5d18f2 ? _0x5d18f2['url'] || _0x5d18f2['token']: ''), _0x2339c5 = _0x32e42b && _0x32e42b['sig'] === _0x424aa3 && _0xc2bf1f['pNSNn'](Date['now']() - _0x32e42b['at'], 0x1d4c0) ? _0x32e42b['cid']: self['crypto']?.['randomUUID']?.() || '' + Date['now']()['toString'](0x24) + Math['random']()['toString'](0x24)['slice'](0x2, 0xc);
    _0x32e42b = {
      'sig': _0x424aa3, 'cid': _0x2339c5, 'at': Date['now']()
    }, _0x201eef = !0x0, _0x53cb0b['disabled'] = !0x0, _0xc2bf1f['qHDli'](_0x32e7b2);
    let _0x1ccfa4 = _0x479e66({
      ..._0x8efbdc, 'reply': _0x9913c ? {
        'id': _0x9913c['id'], 'user_id': _0x9913c['user_id'], 'username': _0x9913c['username'], 'display_name': _0x9913c['display_name'], 'body': _0x9913c['body'] || '', 'attachment': !!_0x9913c['attachment']
      }
      : null
    }, !0x0);
    _0x1ccfa4['classList']['add']('msg-in'), _0x38972d();
    try {
      let _0x10bcbc = () => fetch('/api/chat/me' + 'ssages', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'text': _0x34730d, 'channel': _0x1cfc9e, 'attachment': _0x5d18f2, 'reply_to': _0x9913c ? _0x9913c['id']: null, 'cid': _0x2339c5
        })
      }), _0x3dfc29 = await _0xc2bf1f['SfdbH'](_0x10bcbc)['catch'](() => null);
      (!_0x3dfc29 || _0x3dfc29['status'] >= 0x1f6) && (await new Promise(_0x3cec01 => setTimeout(_0x3cec01, 0x5dc)), _0x3dfc29 = await _0xc2bf1f['EfLqq'](_0x10bcbc));
      let _0x2849bd = await _0x3dfc29['json']()['catch'](() => ({}));
      if (_0x3dfc29['status'] === 0x191) {
        _0x1ccfa4['remove'](), _0x3f41c1();
        return;
      }
      if (!_0x3dfc29['ok']) {
        if (_0x1ccfa4['remove'](), _0x42319c(), _0x333b01(), _0x34730d && (_0x18f495['value'] = _0x34730d, _0x484dc()), _0x5d18f2?.['type'] === 'file' && _0x4b0a93(_0x8efbdc['attachment']), _0x2849bd['code'] === 'timed_out') {
          _0xc2bf1f['uQOkI'](_0x1693be, _0x2849bd['timeout']);
          return;
        }
        _0x227489(_0x2849bd['error'] || 'Could\x20not\x20se' + 'nd that.');
        return;
      }
      if (_0x32e42b = null, _0x1ccfa4['remove'](), _0x333b01(), _0xc2bf1f['gDeNs'](_0x1cfc9e, _0x5dbbb2) && (_0xc2bf1f['MxDln'](_0x479e66, _0x2849bd['message'], !0x1), _0x2849bd['message']['id'] > _0x374d21 && (_0x374d21 = _0x2849bd['message']['id']), !_0x1dc9ed(_0x1cfc9e) && (_0x18a196['test'](_0x34730d || '') || _0x9913c?.['bot']) && _0xc2bf1f['CHKFr'](_0x1a2904, _0x2849bd['message']['id']), _0x2849bd['streak'])) try {
        window['top']['__achromaShe' + 'll']?.['announceStre' + 'ak']?.(_0x2849bd['streak']);
      } catch {}
    } catch {
      _0x1ccfa4['remove'](), _0x42319c(), _0xc2bf1f['mIClS'](_0x333b01), _0x34730d && (_0x18f495['value'] = _0x34730d, _0xc2bf1f['oICEA'](_0x484dc)), _0x5d18f2?.['type'] === 'file' && _0xc2bf1f['uQOkI'](_0x4b0a93, _0x8efbdc['attachment']), _0x227489('Could\x20not\x20re' + 'ach the serv' + 'er.');
    } finally {
      _0x201eef = !0x1, _0x53cb0b['disabled'] = _0xc2bf1f['pxoJP'](_0x2afe2e), _0x1d5b2b['matches'] || _0x18f495['focus']();
    }
  }
  let _0x12e79c = [{
    'name': 'shrug', 'args': '[message]', 'desc': 'Adds\x20¯\x5c_(ツ)_' + '/¯', 'run': _0x403dd7 => (_0x403dd7 + (' ¯\\\\\\_(ツ)\\_/' + '¯'))['trim']()
  }, {
    'name': 'tableflip', 'args': '[message]', 'desc': 'Adds (╯°□°)╯' + '︵ ┻━┻', 'run': _0xa9b1be => (_0xa9b1be + (' (╯°□°)╯︵ ┻━' + '┻'))['trim']()
  }, {
    'name': 'unflip', 'args': '[message]', 'desc': 'Adds ┬─┬ノ( º' + ' _ ºノ)', 'run': _0x50b15a => (_0x50b15a + ('\x20┬─┬ノ(\x20º\x20_\x20º' + 'ノ)'))['trim']()
  }, {
    'name': 'lenny', 'args': '[message]', 'desc': 'Adds\x20(\x20͡°\x20͜ʖ\x20͡°' + ')', 'run': _0x41ec0f => (_0x41ec0f + ' ( ͡° ͜ʖ ͡°)')['trim']()
  }, {
    'name': 'me', 'args': '<action>', 'desc': 'Says it as a' + 'n action, in' + ' italics', 'run': _0x3266ce => _0x3266ce ? '*' + _0x3266ce['replace'](/\*/g, '\x5c*') + '*': null
  }, {
    'name': 'spoiler', 'args': '<message>', 'desc': 'Hides it unt' + 'il clicked', 'run': _0x390c78 => _0x390c78 ? '||' + _0x390c78 + '||': null
  }, {
    'name': 'gif', 'args': '<search>', 'desc': 'Opens GIFs f' + 'or that sear' + 'ch', 'open': _0x48a415 => {
      _0x479fc5(), _0x48a415 && _0x392736(_0x48a415);
    }
  }, {
    'name': 'warn', 'args': '@user <reaso' + 'n>', 'desc': 'Warns\x20them\x20(' + 'they see it)', 'perm': 0x20, 'mod': async(_0x25d678, _0x198aed) => {
      if (!_0x198aed) throw Error('Say\x20what\x20the' + ' warning is ' + 'for.');
      return await _0xc2bf1f['UKllZ'](_0x1a3f46, _0x25d678, '/warn', 'POST', {
        'reason': _0x198aed
      }), 'Warned @' + _0x25d678['username'] + '.';
    }
  }, {
    'name': 'timeout', 'args': '@user <1m|5m' + '|10m|1h|1d|1' + 'w> [reason]', 'desc': 'They can\'t s' + 'end messages' + ' for that lo' + 'ng', 'perm': 0x20, 'mod': async(_0x1cf968, _0x40581c) => {
      let[_0x478c3c, ..._0x1e0cc5] = _0x40581c['split'](/\s+/), _0x1d0972 = _0x3422be[(_0x478c3c || '')['toLowerCase']()];
      if (!_0x1d0972) throw Error('Pick\x20a\x20lengt' + 'h:\x201m,\x205m,\x201' + '0m, 1h, 1d o' + 'r 1w.');
      return await _0xc2bf1f['zprBv'](_0x1a3f46, _0x1cf968, '/timeout', 'POST', {
        'duration': _0x1d0972, 'reason': _0x1e0cc5['join']('\x20') || null
      }), 'Timed\x20out\x20@' + _0x1cf968['username'] + '\x20for\x20' + _0x567611(_0x1d0972) + '.';
    }
  }, {
    'name': 'mute', 'args': '@user [reaso' + 'n]', 'desc': 'Times them o' + 'ut until som' + 'eone\x20removes' + ' it', 'perm': 0x20, 'mod': async(_0x5ac614, _0x1e6a28) => (await _0x1a3f46(_0x5ac614, '/timeout', 'POST', {
      'duration': 0x0, 'reason': _0x1e6a28 || null
    }), 'Muted @' + _0x5ac614['username'] + (' until remov' + 'ed.'))
  }, {
    'name': 'untimeout', 'args': '@user', 'desc': 'Removes thei' + 'r\x20timeout\x20or' + ' mute', 'perm': 0x20, 'mod': async _0x459a0a => (await _0x1a3f46(_0x459a0a, '/timeout', 'DELETE'), 'Removed @' + _0x459a0a['username'] + '\'s timeout.')
  }, {
    'name': 'purge', 'args': '@user <hour|' + 'day|week|all' + '>', 'desc': 'Deletes\x20thei' + 'r recent mes' + 'sages', 'perm': 0x1, 'mod': async(_0xa5727, _0x33a27a) => {
      let _0x4a81a3 = (_0x33a27a['split'](/\s+/)[0x0] || '')['toLowerCase']();
      if (!['hour', 'day', 'week', 'all']['includes'](_0x4a81a3)) throw Error('Pick how far' + '\x20back:\x20hour,' + ' day, week o' + 'r\x20all.');
      let _0x26ff6d = await _0x1a3f46(_0xa5727, '/purge-messa' + 'ges', 'POST', {
        'window': _0x4a81a3
      });
      return _0x26ff6d['deleted'] && (_0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0xc7d57f => _0xc7d57f['remove']()), _0x374d21 = 0x0, _0x2f9f38 = null, _0x5cb640(!0x0)), 'Deleted ' + Number(_0x26ff6d['deleted'] || 0x0)['toLocaleStri' + 'ng']() + '\x20message' + (_0xc2bf1f['gDeNs'](_0x26ff6d['deleted'], 0x1) ? '': 's') + '\x20from\x20@' + _0xa5727['username'] + '.';
    }
  }, {
    'name': 'ban', 'args': '@user <reaso' + 'n>', 'desc': 'Bans them (u' + 'ndo\x20from\x20Adm' + 'in › Bans)', 'perm': 0x8, 'mod': async(_0x3067d3, _0xa95e5d) => {
      if (_0xa95e5d['length'] < 0x3) throw Error('Say why you ' + 'are\x20banning\x20' + 'them.');
      return window['confirm']('Ban @' + _0x3067d3['username'] + ('?\x20Their\x20acco' + 'unt will be ' + 'deleted (you' + ' can undo it' + '\x20from\x20Admin\x20' + '›\x20Bans).\x0a\x0aRe' + 'ason: ') + _0xa95e5d) ? (await _0x1a3f46(_0x3067d3, '/ban', 'POST', {
        'scope': 'device', 'reason': _0xa95e5d, 'alts': []
      }), 'Banned\x20@' + _0x3067d3['username'] + '.'): null;
    }
  }], _0x3422be = {
    '1m': 0x3c, '5m': 0x12c, '10m': 0x258, '1h': 0xe10, '1d': 0x15180, '1w': 0x93a80, '60s': 0x3c, '24h': 0x15180, '7d': 0x93a80
  }, _0x34dd4d = _0x5cd56c => !_0x5cd56c['perm'] || !!(_0x581f5c?.['role'] && _0x581f5c['role']['permissions'] & _0x5cd56c['perm']);
  async function _0x1a3f46(_0x58bdd2, _0x5cb6ed, _0x35fd01, _0x531717) {
    let _0xa49057 = await _0xc2bf1f['bBmrg'](fetch, '/api/chat/us' + 'ers/' + _0x58bdd2['id'] + _0x5cb6ed, {
      'method': _0x35fd01, 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': _0x531717 ? JSON['stringify'](_0x531717): void 0x0
    }), _0x3cbab6 = await _0xa49057['json']()['catch'](() => ({}));
    if (!_0xa49057['ok']) throw Error(_0x3cbab6['error'] || 'That\x20didn\x27t\x20' + 'work.');
    return _0x3cbab6;
  }
  async function _0x2f98a5(_0x33faf0) {
    let _0xcd45ac = String(_0x33faf0 || '')['replace'](/^@/, '');
    if (!/^[A-Za-z0-9_]{3,20}$/['test'](_0xcd45ac)) throw Error('Name\x20someone' + ', like @user' + 'name.');
    let _0x1137cd = await _0xc2bf1f['LkTwx'](fetch, '/api/chat/us' + 'ers/by-name/' + encodeURIComponent(_0xcd45ac)), _0x2586e2 = await _0x1137cd['json']()['catch'](() => ({}));
    if (!_0x1137cd['ok'] || !_0x2586e2['user']) throw Error(_0x2586e2['error'] || 'No one is ca' + 'lled @' + _0xcd45ac + '.');
    return _0x2586e2['user'];
  }
  let _0x36bc25 = {
    'unmute': 'untimeout'
  };
  function _0x3a739b(_0x155864) {
    let _0x40f00b = /^\/([a-z]+)(?:\s+([\s\S]*))?$/['exec'](_0x155864), _0x2f70c1 = _0x40f00b && _0x12e79c['find'](_0x125f10 => _0x125f10['name'] === (_0x36bc25[_0x40f00b[0x1]] || _0x40f00b[0x1]));
    if (_0x2f70c1 && !_0x34dd4d(_0x2f70c1)) return _0x227489('Only staff c' + 'an\x20use\x20/' + _0x2f70c1['name'] + '.'), {
      'done': !0x0
    };
    let _0x9a785f = _0x2f70c1;
    if (!_0x9a785f) return null;
    let _0x5081f8 = (_0x40f00b[0x2] || '')['trim']();
    if (_0x9a785f['open']) return _0x9a785f['open'](_0x5081f8), {
      'done': !0x0
    };
    if (_0x9a785f['mod']) {
      let[_0x551e10, ..._0x23dae9] = _0x5081f8['split'](/\s+/);
      return _0xc2bf1f['UoEbt'](_0x2f98a5, _0x551e10)['then'](_0x289bf7 => _0x9a785f['mod'](_0x289bf7, _0x23dae9['join']('\x20')['trim']()))['then'](_0x1dd407 => {
        _0x1dd407 && _0x227489(_0x1dd407, !0x0);
      })['catch'](_0x33142e => _0x227489(_0x33142e['message'] || 'That didn\'t ' + 'work.')), {
        'done': !0x0
      };
    }
    let _0x2d66f9 = _0x9a785f['run'](_0x5081f8);
    return _0x2d66f9 ? {
      'text': _0x2d66f9
    }
    : {
      'done': !0x0
    };
  }
  async function _0x3dc82c() {
    let _0x1999f1 = _0x3c431f ? null: _0xc2bf1f['AEkFL'](_0x3a739b, _0x18f495['value']['trim']());
    if (_0x1999f1?.['done']) {
      _0x18f495['value'] = '', _0xc2bf1f['SfdbH'](_0x484dc), _0x53cb0b['disabled'] = !0x0;
      return;
    }
    let _0x8b5f25 = _0x589b75(_0x1999f1 ? _0x1999f1['text']: _0x18f495['value']['trim']());
    if (_0x3c431f && !_0x3c431f['upload']) return;
    let _0x87ffda = _0x3c431f?.['upload'] || null;
    !_0x8b5f25 && !_0x87ffda || _0x201eef || (_0x18f495['value'] = '', _0x484dc(), _0x4e9ab9 = 0x0, _0x87ffda && (_0x3c431f = null, _0x165c73['hidden'] = !0x0), await _0x470836({
      'text': _0x8b5f25, 'attachment': _0x87ffda ? {
        'type': 'file', 'token': _0x87ffda['token']
      }
      : null, 'optimisticMsg': {
        'username': _0x581f5c['username'], 'user_id': _0x581f5c['id'], 'avatar_seed': _0x581f5c['avatar_seed'], 'avatar_style': _0x581f5c['avatar_style'], 'avatar_decoration_url': _0x581f5c['avatar_decor' + 'ation_url'], 'role': _0x581f5c['role'], 'body': _0x8b5f25, 'attachment': _0x87ffda, 'created_at': Date['now']()
      }
    }));
  }
  function _0x24b56a() {
    return!!(_0x581f5c && _0x581f5c['role'] && _0xc2bf1f['vPuKF'](_0x581f5c['role']['permissions'], 0x300));
  }
  function _0x565e78() {
    return _0x24b56a() && !(_0x581f5c['role']['permissions'] & 0x100);
  }
  function _0x2afe2e() {
    return!_0x18f495['value']['trim']() && !_0x3c431f?.['upload'];
  }
  function _0x4ccd4d(_0x497ac4) {
    return _0x497ac4 < 0x400 ? _0x497ac4 + '\x20B': _0xc2bf1f['LMxra'](_0x497ac4, 0x100000) ? Math['round'](_0x497ac4 / 0x400) + ' KB': _0xc2bf1f['nRZfZ'](_0x497ac4 / 0x400, 0x400)['toFixed'](+(_0x497ac4 < 0xa00000)) + '\x20MB';
  }
  function _0x50afdf(_0xab04c7) {
    let _0x58a91f = '/api/chat/fi' + 'les/' + _0xab04c7['token'] + '/' + _0xc2bf1f['NdmMt'](encodeURIComponent, _0xab04c7['name']);
    return window['__achromaFix' + 'Url'] ? window['__achromaFix' + 'Url'](_0x58a91f): _0x58a91f;
  }
  function _0x303d13(_0x87f117, _0x55ba2d) {
    _0x46a34b['textContent'] = '';
    let _0xa148ff = document['createElemen' + 't']('strong');
    _0xa148ff['textContent'] = _0x87f117, _0x46a34b['append'](_0xa148ff, ' · ' + _0x55ba2d);
  }
  function _0x5f1ee7() {
    _0x5b91e8['hidden'] = !_0x24b56a(), _0x1c57dc['accept'] = _0x565e78() ? 'image/png,im' + 'age/jpeg,ima' + 'ge/webp,imag' + 'e/gif': '', _0x5b91e8['title'] = _0x565e78() ? 'Attach an im' + 'age': 'Attach\x20a\x20fil' + 'e', _0x5b91e8['setAttribute']('aria-label', _0x5b91e8['title']), _0xc2bf1f['lleYS'](_0x79f628), !_0x24b56a() && _0x3c431f && _0xc2bf1f['VHvsI'](_0x40cae7);
  }
  function _0x40cae7() {
    _0x3c431f?.['xhr'] && _0x3c431f['xhr']['abort'](), _0x3c431f = null, _0x165c73['hidden'] = !0x0, _0x1c57dc['value'] = '', _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e();
  }
  function _0x4b0a93(_0x4bffa6) {
    _0xc2bf1f['EvJIU'](!_0x3c431f, _0x4bffa6) && (_0x3c431f = {
      'upload': _0x4bffa6, 'xhr': null
    }, _0x303d13(_0x4bffa6['name'], _0x4ccd4d(_0x4bffa6['size'])), _0x165c73['hidden'] = !0x1, _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e());
  }
  function _0x522568(_0x72ef58) {
    if (!_0x72ef58 || !_0x24b56a()) return;
    if (_0xc2bf1f['NIgvj'](_0x565e78)) {
      if (!_0x72ef58['type']['startsWith']('image/')) {
        _0x227489('You\x20can\x20only' + ' upload imag' + 'es.');
        return;
      }
      if (_0xc2bf1f['jeZYS'](_0x72ef58['size'], _0x3c05e2)) {
        _0x227489('Images can b' + 'e at most 5 ' + 'MB.');
        return;
      }
    }
    if (_0x72ef58['size'] > _0x147268) {
      _0x227489('Files\x20can\x20be' + ' at most 25 ' + 'MB.');
      return;
    }
    _0xc2bf1f['rOGzw'](_0x40cae7);
    let _0x68428e = new XMLHttpRequest(), _0x3c31e7 = {
      'upload': null, 'xhr': _0x68428e
    };
    _0x3c431f = _0x3c31e7, _0x303d13(_0x72ef58['name'], 'Uploading…'), _0x165c73['hidden'] = !0x1;
    let _0x14dedc = _0x4912be => {
      _0xc2bf1f['GxMJW'](_0x3c431f, _0x3c31e7) && (_0x3c31e7['xhr'] = null, _0x40cae7(), _0x227489(_0x4912be));
    };
    _0x68428e['upload']['addEventList' + 'ener']('progress', _0x12a28f => {
      _0x3c431f === _0x3c31e7 && _0x12a28f['lengthComput' + 'able'] && _0x303d13(_0x72ef58['name'], _0x12a28f['loaded'] < _0x12a28f['total'] ? 'Uploading ' + Math['round'](_0x12a28f['loaded'] / _0x12a28f['total'] * 0x64) + '%': 'Uploading…');
    }), _0x68428e['addEventList' + 'ener']('load', () => {
      if (_0x3c431f !== _0x3c31e7) return;
      let _0x40a6cc = {};
      try {
        _0x40a6cc = JSON['parse'](_0x68428e['responseText']);
      } catch {}if (_0x68428e['status'] === 0x191) {
        _0x3c31e7['xhr'] = null, _0x40cae7(), _0xc2bf1f['YNopr'](_0x3f41c1);
        return;
      }
      if (_0x68428e['status'] !== 0xc8 || !_0x40a6cc['upload']) {
        _0x14dedc(_0x40a6cc['error'] || 'Could not up' + 'load that fi' + 'le.');
        return;
      }
      _0x3c31e7['xhr'] = null, _0x3c31e7['upload'] = _0x40a6cc['upload'], _0x303d13(_0x40a6cc['upload']['name'], _0x4ccd4d(_0x40a6cc['upload']['size'])), _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e(), _0x18f495['focus']();
    }), _0x68428e['addEventList' + 'ener']('error', () => _0x14dedc('Could not up' + 'load that fi' + 'le.')), _0x68428e['open']('POST', '/api/chat/up' + 'loads'), _0x68428e['setRequestHe' + 'ader']('Content-Type', 'application/' + 'octet-stream'), _0x68428e['setRequestHe' + 'ader']('X-File-Name', encodeURIComponent(_0x72ef58['name'] || 'file')), _0x68428e['send'](_0x72ef58);
  }
  function _0x13527b(_0x1b1009) {
    let _0x1b0998 = _0x50afdf(_0x1b1009);
    if (_0x1b1009['kind'] === 'image') {
      let _0x7284f7 = document['createElemen' + 't']('a');
      _0x7284f7['className'] = 'msg-file-med' + 'ia', _0x7284f7['href'] = _0x1b0998, _0x7284f7['target'] = '_blank', _0x7284f7['rel'] = 'noopener';
      let _0x2cca3b = document['createElemen' + 't']('img');
      return _0x2cca3b['className'] = 'msg-gif msg-' + 'file-img', _0x2cca3b['src'] = _0x1b0998, _0x2cca3b['alt'] = _0x1b1009['name'], _0x2cca3b['loading'] = 'lazy', _0x7284f7['appendChild'](_0x2cca3b), _0x7284f7;
    }
    if (_0xc2bf1f['VEEcG'](_0x1b1009['kind'], 'video') || _0x1b1009['kind'] === 'audio') {
      let _0x1a99fc = document['createElemen' + 't'](_0x1b1009['kind']);
      return _0x1a99fc['className'] = 'msg-file-' + _0x1b1009['kind'], _0x1a99fc['controls'] = !0x0, _0x1a99fc['preload'] = 'metadata', _0x1a99fc['src'] = _0x1b0998, _0x1a99fc;
    }
    let _0x5b9bcf = document['createElemen' + 't']('a');
    _0x5b9bcf['className'] = 'msg-file', _0x5b9bcf['href'] = _0x1b0998, _0x5b9bcf['target'] = '_blank', _0x5b9bcf['rel'] = 'noopener', _0x5b9bcf['innerHTML'] = _0x3b4e60('file');
    let _0x188be9 = document['createElemen' + 't']('span');
    _0x188be9['className'] = 'msg-file-inf' + 'o';
    let _0x3a37a0 = document['createElemen' + 't']('span');
    _0x3a37a0['className'] = 'msg-file-nam' + 'e', _0x3a37a0['textContent'] = _0x1b1009['name'];
    let _0x5bab3f = document['createElemen' + 't']('span');
    return _0x5bab3f['className'] = 'msg-file-siz' + 'e', _0x5bab3f['textContent'] = _0x4ccd4d(_0x1b1009['size']), _0x188be9['append'](_0x3a37a0, _0x5bab3f), _0x5b9bcf['append'](_0x188be9), _0x5b9bcf['insertAdjace' + 'ntHTML']('beforeend', _0x3b4e60('download')), _0x5b9bcf;
  }
  _0x5b91e8['addEventList' + 'ener']('click', () => _0x1c57dc['click']()), _0x1c57dc['addEventList' + 'ener']('change', () => {
    _0x522568(_0x1c57dc['files']?.[0x0]), _0x1c57dc['value'] = '';
  }), _0x15bd9a('attach-bar-c' + 'ancel')['addEventList' + 'ener']('click', () => {
    _0x40cae7(), _0x18f495['focus']();
  }), _0x18f495['addEventList' + 'ener']('paste', _0x128626 => {
    let _0x14a0e6 = [..._0x128626['clipboardDat' + 'a']?.['files'] || []][0x0];
    _0x14a0e6 && _0x24b56a() && (_0x128626['preventDefau' + 'lt'](), _0x522568(_0x14a0e6));
  }), _0x2a3afd['addEventList' + 'ener']('dragover', _0x204d98 => {
    _0x24b56a() && _0x204d98['dataTransfer']?.['types']?.['includes']('Files') && _0x204d98['preventDefau' + 'lt']();
  }), _0x2a3afd['addEventList' + 'ener']('drop', _0x30598c => {
    let _0x573c38 = _0x30598c['dataTransfer']?.['files']?.[0x0];
    _0x573c38 && _0x24b56a() && (_0x30598c['preventDefau' + 'lt'](), _0xc2bf1f['jPHXH'](_0x522568, _0x573c38));
  });
  async function _0x43fc57(_0x5b7874) {
    if (_0x4b9b12['add'](_0x78da68['value']), _0x3a7960(), !_0x581f5c || _0x201eef) return;
    let _0x11eb11 = {
      'type': 'gif', 'url': _0x5b7874['url'], 'width': _0x5b7874['width'], 'height': _0x5b7874['height']
    };
    await _0xc2bf1f['rsypg'](_0x470836, {
      'text': '', 'attachment': _0x11eb11, 'optimisticMsg': {
        'username': _0x581f5c['username'], 'user_id': _0x581f5c['id'], 'avatar_seed': _0x581f5c['avatar_seed'], 'avatar_style': _0x581f5c['avatar_style'], 'avatar_decoration_url': _0x581f5c['avatar_decor' + 'ation_url'], 'role': _0x581f5c['role'], 'body': '', 'attachment': _0x11eb11, 'created_at': Date['now']()
      }
    });
  }
  function _0x484dc() {
    _0x18f495['style']['height'] = 'auto', _0x18f495['style']['height'] = _0x18f495['scrollHeight'] + 'px';
  }
  _0x18f495['addEventList' + 'ener']('input', () => {
    _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e(), _0x484dc(), _0x269261();
  }), _0x18f495['addEventList' + 'ener']('keydown', _0x5a79de => {
    if (!(_0x25b6c9(_0x5a79de) || _0xdeceae(_0x5a79de))) {
      if (_0x5a79de['key'] === 'Enter' && !_0x5a79de['shiftKey']) {
        _0x5a79de['preventDefau' + 'lt'](), _0x3dc82c();
        return;
      }
      if (_0x5a79de['key'] === 'ArrowUp' && !_0x18f495['value']) {
        _0x5a79de['preventDefau' + 'lt'](), _0x209c73();
        return;
      }
      _0x5a79de['key'] === 'Escape' && _0x4ab92b && (_0x5a79de['preventDefau' + 'lt'](), _0x32e7b2());
    }
  });
  let _0x29aea7 = _0x15bd9a('mention-popu' + 'p'), _0x5c04fb = [], _0x1cf440 = 0x0;
  function _0x1db81b() {
    let _0x3eea36 = _0x18f495['value']['slice'](0x0, _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length']), _0x3b9fbc = /(^|\s)@([A-Za-z0-9_]{0,20})$/['exec'](_0x3eea36);
    return _0x3b9fbc ? {
      'kind': 'user', 'query': _0x3b9fbc[0x2], 'start': _0x3eea36['length'] - _0x3b9fbc[0x2]['length'] - 0x1
    }
    : (_0x3b9fbc = /(^|\s)#([A-Za-z0-9_-]{0,31})$/['exec'](_0x3eea36), _0x3b9fbc ? {
      'kind': 'channel', 'query': _0x3b9fbc[0x2], 'start': _0x3eea36['length'] - _0x3b9fbc[0x2]['length'] - 0x1
    }
    : (_0x3b9fbc = /^\/([a-z]{0,12})$/['exec'](_0x3eea36), _0x3b9fbc ? {
      'kind': 'command', 'query': _0x3b9fbc[0x1], 'start': 0x0
    }
    : null));
  }
  function _0x17745a(_0x2ae808, _0x25637f) {
    const _0x43e6c5 = {
      'HoVUO': function(_0x29d7d7, _0xe6f822) {
        return _0xc2bf1f['YBlvg'](_0x29d7d7, _0xe6f822);
      }
    };
    let _0xbd0099 = document['createElemen' + 't']('button');
    _0xbd0099['type'] = 'button', _0xbd0099['className'] = 'mention-opti' + 'on mention-p' + 'ing' + (_0x25637f === _0x1cf440 ? ' active': ''), _0xbd0099['setAttribute']('role', 'option'), _0xbd0099['innerHTML'] = '<span\x20class=' + '\x22mention-pin' + 'g-icon\x22><i\x20d' + 'ata-lucide="' + (_0x2ae808['chan'] ? _0x1a9daf[_0x2ae808['chan']]['icon'] || 'hash': 'terminal') + ('"></i></span' + '>');
    let _0x270c6b = document['createElemen' + 't']('span');
    _0x270c6b['className'] = 'mention-name', _0x270c6b['textContent'] = _0x2ae808['chan'] ? _0x1a9daf[_0x2ae808['chan']]['name']: '/' + _0x2ae808['cmd']['name'] + (_0x2ae808['cmd']['args'] ? '\x20' + _0x2ae808['cmd']['args']: '');
    let _0x17778f = document['createElemen' + 't']('span');
    return _0x17778f['className'] = 'mention-hand' + 'le', _0x17778f['textContent'] = _0x2ae808['chan'] ? _0x1a9daf[_0x2ae808['chan']]['sub'] || '': _0x2ae808['cmd']['desc'], _0xbd0099['append'](_0x270c6b, _0x17778f), _0xbd0099['addEventList' + 'ener']('mousedown', _0x39dbf7 => {
      _0x39dbf7['preventDefau' + 'lt'](), _0x43e6c5['HoVUO'](_0x36d159, _0x25637f);
    }), _0xbd0099['addEventList' + 'ener']('mousemove', () => {
      _0xc2bf1f['lLJFI'](_0x1cf440, _0x25637f) && (_0x1cf440 = _0x25637f, _0x29aea7['querySelecto' + 'rAll']('.mention-opt' + 'ion')['forEach']((_0x4df8dd, _0x523385) => _0x4df8dd['classList']['toggle']('active', _0x523385 === _0x25637f)));
    }), _0xbd0099;
  }
  function _0x18e517(_0x565651) {
    let _0x5e226d = _0x565651['query']['toLowerCase']();
    if (_0x5c04fb = _0x565651['kind'] === 'channel' ? Object['entries'](_0x1a9daf)['filter'](([_0x2d7134, _0x5e1b18]) => !_0x1dc9ed(_0x2d7134) && (_0x5e1b18['name'] || _0x2d7134)['toLowerCase']()['includes'](_0x5e226d))['sort'](([_0x23a17e, _0xfc02c2], [_0x54dc9b, _0x209387]) => +!(_0xfc02c2['name'] || _0x23a17e)['toLowerCase']()['startsWith'](_0x5e226d) - !(_0x209387['name'] || _0x54dc9b)['toLowerCase']()['startsWith'](_0x5e226d))['slice'](0x0, 0x8)['map'](([_0x1840d6]) => ({
      'chan': _0x1840d6
    })): _0x12e79c['filter'](_0x565bb3 => _0x565bb3['name']['startsWith'](_0x5e226d) && _0x34dd4d(_0x565bb3))['map'](_0x5c065c => ({
      'cmd': _0x5c065c
    })), !_0x5c04fb['length']) {
      _0xc2bf1f['EeiwZ'](_0x2ac6b6);
      return;
    }
    _0x1cf440 = Math['min'](_0x1cf440, _0xc2bf1f['CmxdL'](_0x5c04fb['length'], 0x1)), _0x29aea7['innerHTML'] = '';
    let _0x4a93de = document['createElemen' + 't']('div');
    _0x4a93de['className'] = 'mention-head', _0x4a93de['textContent'] = _0x565651['kind'] === 'channel' ? _0x5e226d ? 'Channels mat' + 'ching #' + _0x565651['query']: 'Channels': 'Commands', _0x29aea7['appendChild'](_0x4a93de), _0x5c04fb['forEach']((_0x4382e5, _0x6176fc) => _0x29aea7['appendChild'](_0x17745a(_0x4382e5, _0x6176fc))), _0x37b093(), _0x3d9a7b(_0x29aea7), _0x3faffc(_0x29aea7);
  }
  function _0x2ac6b6() {
    _0x234e6c(_0x29aea7), _0x5c04fb = [];
  }
  function _0xc24d36() {
    let _0x3e8b04 = _0xc2bf1f['BVQVd'](_0x1db81b);
    if (!_0x3e8b04 || !_0x581f5c) {
      _0x2ac6b6();
      return;
    }
    if (_0x3e8b04['kind'] !== 'user') {
      _0xc2bf1f['AEkFL'](_0x18e517, _0x3e8b04);
      return;
    }
    let _0xc7b908 = _0x3e8b04['query']['toLowerCase'](), _0xd119a3 = new Map();
    _0xa37f83['forEach'](_0x2bd21a => _0xd119a3['set'](_0x2bd21a['id'], _0x2bd21a)), _0x23f951['forEach'](_0x26319e => _0xd119a3['set'](_0x26319e['id'], _0x26319e)), _0x367405['forEach'](_0x3fb752 => _0x3fb752['members']['forEach'](_0x40670a => _0xd119a3['set'](_0x40670a['id'], _0x40670a)));
    let _0x435421 = [];
    if (_0x581f5c['role'] && _0x581f5c['role']['permissions'] & 0x80 && !_0x1dc9ed(_0x5dbbb2) && ('everyone'['startsWith'](_0xc7b908) && _0x435421['push']({
      'ping': 'everyone', 'text': 'everyone', 'desc': 'Notify every' + 'one in this ' + 'channel'
    }), 'here'['startsWith'](_0xc7b908) && _0x435421['push']({
      'ping': 'here', 'text': 'here', 'desc': 'Notify every' + 'one online r' + 'ight now'
    }), (_0x54f678 || [])['filter'](_0x4a453a => _0x4a453a['name']['toLowerCase']()['startsWith'](_0xc7b908) && _0x4a453a['position'] > 0x0)['forEach'](_0x1d28d4 => _0x435421['push']({
      'ping': 'role', 'text': _0x1d28d4['name'], 'role': _0x1d28d4, 'desc': 'Notify every' + 'one with thi' + 's role'
    })), _0x54f678 || _0xc2bf1f['EfLqq'](_0x7d23b4)['then'](() => {
      _0x29aea7['hidden'] || _0xc24d36();
    })), _0x5c04fb = [..._0x435421['slice'](0x0, 0x5), ...[..._0xd119a3['values']()]['filter'](_0x76fbb6 => _0x76fbb6['id'] !== _0x581f5c['id'] && (_0x76fbb6['username']['toLowerCase']()['startsWith'](_0xc7b908) || (_0x76fbb6['display_name'] || '')['toLowerCase']()['startsWith'](_0xc7b908)))['sort']((_0x361ccc, _0x1d4785) => +!!_0x1d4785['online'] - !!_0x361ccc['online'] || _0x44058f(_0x361ccc)['localeCompar' + 'e'](_0x44058f(_0x1d4785)))['slice'](0x0, 0x8)], !_0x5c04fb['length']) {
      _0xc2bf1f['VZUdl'](_0x2ac6b6);
      return;
    }
    _0x1cf440 = Math['min'](_0x1cf440, _0x5c04fb['length'] - 0x1), _0x29aea7['innerHTML'] = '';
    let _0x584068 = document['createElemen' + 't']('div');
    _0x584068['className'] = 'mention-head', _0x584068['textContent'] = _0xc7b908 ? 'Matching\x20@' + _0x3e8b04['query']: 'Mentions', _0x29aea7['appendChild'](_0x584068), _0x5c04fb['forEach']((_0x4463dc, _0x4f51be) => {
      let _0x552b47 = document['createElemen' + 't']('button');
      if (_0x552b47['type'] = 'button', _0x552b47['className'] = 'mention-opti' + 'on' + (_0x4f51be === _0x1cf440 ? ' active': ''), _0x552b47['setAttribute']('role', 'option'), _0x4463dc['ping']) {
        _0x552b47['classList']['add']('mention-ping'), _0x552b47['innerHTML'] = _0x4463dc['ping'] === 'role' ? '<span class=' + '\x22mention-pin' + 'g-icon"><spa' + 'n class="men' + 'tion-role-do' + 't\x22></span></' + 'span>': '<span class=' + '"mention-pin' + 'g-icon"><i d' + 'ata-lucide=\x22' + (_0x4463dc['ping'] === 'here' ? 'radio': 'users') + ('\x22></i></span' + '>'), _0x4463dc['role']?.['color'] && (_0x552b47['querySelecto' + 'r']('.mention-rol' + 'e-dot')['style']['background'] = _0x4463dc['role']['color']);
        let _0x3990b7 = document['createElemen' + 't']('span');
        _0x3990b7['className'] = 'mention-name', _0x3990b7['textContent'] = '@' + _0x4463dc['text'], _0x4463dc['role']?.['color'] && (_0x3990b7['style']['color'] = _0x4463dc['role']['color']);
        let _0x376144 = document['createElemen' + 't']('span');
        _0x376144['className'] = 'mention-hand' + 'le', _0x376144['textContent'] = _0x4463dc['desc'], _0x552b47['append'](_0x3990b7, _0x376144), _0x552b47['addEventList' + 'ener']('mousedown', _0x1a90bd => {
          _0x1a90bd['preventDefau' + 'lt'](), _0x36d159(_0x4f51be);
        }), _0x552b47['addEventList' + 'ener']('mousemove', () => {
          _0x1cf440 !== _0x4f51be && (_0x1cf440 = _0x4f51be, _0x29aea7['querySelecto' + 'rAll']('.mention-opt' + 'ion')['forEach']((_0xe50e85, _0x5b6dff) => _0xe50e85['classList']['toggle']('active', _0x5b6dff === _0x4f51be)));
        }), _0x29aea7['appendChild'](_0x552b47);
        return;
      }
      _0x552b47['innerHTML'] = '<span class=' + '"mention-ava' + 'tar">' + _0x48c5a5(_0x4463dc) + ('<span class=' + '"mention-sta' + 'tus') + (_0x4463dc['online'] ? ' online': '') + ('"></span></s' + 'pan>');
      let _0x3c3df1 = document['createElemen' + 't']('span');
      _0x3c3df1['className'] = 'mention-name', _0x3c3df1['textContent'] = _0x44058f(_0x4463dc), _0xc2bf1f['pPWLC'](_0x2809e2, _0x3c3df1, _0x4463dc['role'], _0x4463dc['name_style']);
      let _0x12a2e8 = document['createElemen' + 't']('span');
      _0x12a2e8['className'] = 'mention-hand' + 'le', _0x12a2e8['textContent'] = '@' + _0x4463dc['username'], _0x552b47['append'](_0x3c3df1, _0x12a2e8), _0x552b47['addEventList' + 'ener']('mousedown', _0x26ff4c => {
        _0x26ff4c['preventDefau' + 'lt'](), _0x36d159(_0x4f51be);
      }), _0x552b47['addEventList' + 'ener']('mousemove', () => {
        _0x1cf440 !== _0x4f51be && (_0x1cf440 = _0x4f51be, _0x29aea7['querySelecto' + 'rAll']('.mention-opt' + 'ion')['forEach']((_0x290c63, _0x2d4d6c) => _0x290c63['classList']['toggle']('active', _0x2d4d6c === _0x4f51be)));
      }), _0x29aea7['appendChild'](_0x552b47);
    }), _0x37b093(), _0x3d9a7b(_0x29aea7), _0x3faffc(_0x29aea7);
  }
  function _0x3d9a7b(_0xd39101) {
    let _0x36650e = _0xd39101['offsetParent'] || _0xd39101['parentElemen' + 't'], _0x151d97 = document['querySelecto' + 'r']('.room-field');
    if (!_0x36650e || !_0x151d97) return;
    let _0x50b63c = _0x36650e['getBoundingC' + 'lientRect'](), _0xd24ff0 = _0x151d97['getBoundingC' + 'lientRect'](), _0x101cce = _0x15bd9a('reply-bar'), _0x13fcf2 = _0x101cce && !_0x101cce['hidden'] ? _0x101cce['getBoundingC' + 'lientRect']()['top']: _0xd24ff0['top'];
    _0xd39101['style']['left'] = _0xd24ff0['left'] - _0x50b63c['left'] + 'px', _0xd39101['style']['right'] = 'auto', _0xd39101['style']['bottom'] = _0x50b63c['bottom'] - _0x13fcf2 + 0x8 + 'px', _0xd39101 === _0x29aea7 && (_0xd39101['style']['width'] = Math['min'](_0xd24ff0['width'], 0x12c) + 'px');
  }
  function _0x36d159(_0x212e4c) {
    let _0x2d5581 = _0x1db81b(), _0xc4c31a = _0x5c04fb[_0x212e4c];
    if (!_0x2d5581 || !_0xc4c31a) return;
    let _0x22030a = _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length'], _0x3b1f8a = _0x18f495['value']['slice'](0x0, _0x2d5581['start']), _0x1a920b = _0x18f495['value']['slice'](_0x22030a), _0x23300e = _0xc4c31a['chan'] ? '#': _0xc4c31a['cmd'] ? '/': '@', _0x3b7e43 = _0xc4c31a['chan'] ? _0x1a9daf[_0xc4c31a['chan']]['name'] || _0xc4c31a['chan']: _0xc4c31a['cmd'] ? _0xc4c31a['cmd']['name']: _0xc4c31a['ping'] ? _0xc4c31a['text']: _0xc4c31a['username'];
    _0x18f495['value'] = '' + _0x3b1f8a + _0x23300e + _0x3b7e43 + '\x20' + _0x1a920b;
    let _0x36fcb0 = _0x3b1f8a['length'] + _0x3b7e43['length'] + 0x2;
    _0x18f495['setSelection' + 'Range'](_0x36fcb0, _0x36fcb0), _0x2ac6b6(), _0x484dc(), _0x53cb0b['disabled'] = _0x201eef || _0xc2bf1f['memFG'](_0x2afe2e);
  }
  function _0x25b6c9(_0x2256bf) {
    return _0x29aea7['hidden'] || !_0x5c04fb['length'] ? !0x1: _0x2256bf['key'] === 'ArrowDown' || _0x2256bf['key'] === 'ArrowUp' ? (_0x2256bf['preventDefau' + 'lt'](), _0x1cf440 = _0xc2bf1f['qeeqX'](_0x1cf440 + (_0x2256bf['key'] === 'ArrowDown' ? 0x1: -0x1), _0x5c04fb['length']) % _0x5c04fb['length'], _0xc24d36(), !0x0): _0x2256bf['key'] === 'Enter' || _0x2256bf['key'] === 'Tab' ? (_0x2256bf['preventDefau' + 'lt'](), _0x36d159(_0x1cf440), !0x0): _0x2256bf['key'] === 'Escape' && (_0x2256bf['preventDefau' + 'lt'](), _0x2ac6b6(), !0x0);
  }
  _0x18f495['addEventList' + 'ener']('input', () => {
    _0x1cf440 = 0x0, _0xc24d36();
  }), _0x18f495['addEventList' + 'ener']('click', _0xc24d36), _0x18f495['addEventList' + 'ener']('blur', () => setTimeout(_0x2ac6b6, 0x64));
  let _0x263a46 = _0x15bd9a('emoji-sugges' + 't'), _0x43f4cb = [], _0x53cfac = 0x0;
  function _0x234103() {
    let _0x27f62f = _0x18f495['value']['slice'](0x0, _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length']), _0x13ef93 = /(^|[\s(])(:[a-zA-Z0-9_+-]{2,})$/['exec'](_0x27f62f);
    return _0x13ef93 ? {
      'query': _0x13ef93[0x2]['slice'](0x1), 'start': _0xc2bf1f['AFnHM'](_0x27f62f['length'], _0x13ef93[0x2]['length'])
    }
    : null;
  }
  function _0x2e3952() {
    _0x234e6c(_0x263a46), _0x43f4cb = [];
  }
  function _0x570d83() {
    let _0x59421b = _0x234103();
    if (!_0x59421b) {
      _0x2e3952();
      return;
    }
    if (_0x43f4cb = _0x55ad5a(_0x59421b['query'], 0x8), !_0x43f4cb['length']) {
      _0x2e3952();
      return;
    }
    _0x53cfac = Math['min'](_0x53cfac, _0x43f4cb['length'] - 0x1), _0x263a46['innerHTML'] = '', _0x43f4cb['forEach']((_0x429b27, _0x3acef5) => {
      let _0x6def97 = document['createElemen' + 't']('button');
      _0x6def97['type'] = 'button', _0x6def97['className'] = 'mention-opti' + 'on emoji-sug' + 'gest-option' + (_0x3acef5 === _0x53cfac ? '\x20active': ''), _0x6def97['setAttribute']('role', 'option');
      let _0x3d02da = document['createElemen' + 't']('span');
      _0x3d02da['className'] = 'emoji-sugges' + 't-glyph', _0x3d02da['innerHTML'] = ft(_0x429b27[0x0]);
      let _0x1ea8f7 = document['createElemen' + 't']('span');
      _0x1ea8f7['className'] = 'mention-name', _0x1ea8f7['textContent'] = ':' + _0x429b27[0x2]['split']('\x20')[0x0] + ':', _0x6def97['append'](_0x3d02da, _0x1ea8f7), _0x6def97['addEventList' + 'ener']('mousedown', _0xdf2a81 => {
        _0xdf2a81['preventDefau' + 'lt'](), _0x23d16b(_0x3acef5);
      }), _0x263a46['appendChild'](_0x6def97);
    }), _0x3d9a7b(_0x263a46), _0x3faffc(_0x263a46);
  }
  function _0x23d16b(_0xba6c91) {
    let _0x1140de = _0x234103(), _0x51d0d8 = _0x43f4cb[_0xba6c91];
    if (!_0x1140de || !_0x51d0d8) return;
    let _0x398510 = _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length'], _0x352ccb = _0x18f495['value']['slice'](0x0, _0x1140de['start']), _0x43c1de = _0x18f495['value']['slice'](_0x398510);
    _0x18f495['value'] = '' + _0x352ccb + _0x51d0d8[0x0] + _0x43c1de;
    let _0x36715d = _0xc2bf1f['qeeqX'](_0x352ccb['length'], _0x51d0d8[0x0]['length']);
    _0x18f495['setSelection' + 'Range'](_0x36715d, _0x36715d), _0x2e3952(), _0x484dc(), _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e();
  }
  function _0xdeceae(_0x50b21f) {
    return _0x263a46['hidden'] || !_0x43f4cb['length'] ? !0x1: _0x50b21f['key'] === 'ArrowDown' || _0x50b21f['key'] === 'ArrowUp' ? (_0x50b21f['preventDefau' + 'lt'](), _0x53cfac = _0xc2bf1f['mhyId'](_0x53cfac + (_0x50b21f['key'] === 'ArrowDown' ? 0x1: -0x1), _0x43f4cb['length']) % _0x43f4cb['length'], _0x570d83(), !0x0): _0x50b21f['key'] === 'Enter' || _0x50b21f['key'] === 'Tab' ? (_0x50b21f['preventDefau' + 'lt'](), _0x23d16b(_0x53cfac), !0x0): _0x50b21f['key'] === 'Escape' && (_0x50b21f['preventDefau' + 'lt'](), _0xc2bf1f['iHzqJ'](_0x2e3952), !0x0);
  }
  function _0x51d734() {
    let _0x1ad576 = _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length'], _0x3f6ac0 = _0x18f495['value']['slice'](0x0, _0x1ad576);
    if (!_0x3f6ac0['endsWith'](':')) return;
    let _0x51dfc8 = /(^|[^\w:]):([a-z0-9_+-]{1,40}):$/i['exec'](_0x3f6ac0);
    if (!_0x51dfc8) return;
    let _0x4f900e = _0x589b75(_0x51dfc8[0x0]);
    if (_0x4f900e === _0x51dfc8[0x0]) return;
    let _0x7fb3b = _0x3f6ac0['length'] - _0x51dfc8[0x0]['length'];
    _0x18f495['value'] = _0x18f495['value']['slice'](0x0, _0x7fb3b) + _0x4f900e + _0x18f495['value']['slice'](_0x1ad576);
    let _0x36bc2e = _0x7fb3b + _0x4f900e['length'];
    _0x18f495['setSelection' + 'Range'](_0x36bc2e, _0x36bc2e), _0x484dc();
  }
  _0x18f495['addEventList' + 'ener']('input', () => {
    _0xc2bf1f['lEbGU'](_0x51d734), _0x53cfac = 0x0, _0x570d83();
  }), _0x18f495['addEventList' + 'ener']('click', _0x570d83), _0x18f495['addEventList' + 'ener']('blur', () => setTimeout(_0x2e3952, 0x64)), _0x53cb0b['addEventList' + 'ener']('click', _0x3dc82c), _0x2a3afd['addEventList' + 'ener']('mousedown', _0x500d61 => {
    (_0x500d61['target'] === _0x2a3afd || _0x500d61['target']['closest']('#room-send')) && _0x500d61['preventDefau' + 'lt']();
  }), _0x257866['addEventList' + 'ener']('click', _0x55bb40 => {
    let _0x38dae2 = _0x55bb40['target']['closest']('.md-mention[' + 'data-usernam' + 'e]');
    if (!_0x38dae2) return;
    let _0x54f3b0 = _0x38dae2['dataset']['username']['toLowerCase'](), _0x4670ee = _0xa37f83['find'](_0x260385 => _0x260385['username']['toLowerCase']() === _0x54f3b0) || [..._0x23f951['values']()]['find'](_0x1eeba1 => _0x1eeba1['username']['toLowerCase']() === _0x54f3b0);
    _0x4670ee ? _0x4e80dc(_0x4670ee['id']): _0x2f98a5(_0x54f3b0)['then'](_0x57965b => _0x4e80dc(_0x57965b['id']))['catch'](() => {});
  });
  let _0x1bcb1b = _0x5051f7 => {
    let _0xbdcf0d = _0x5051f7?.['dataset']['channel'];
    _0xbdcf0d && _0x1a9daf[_0xbdcf0d] && _0x3db857(_0xbdcf0d);
  };
  _0x257866['addEventList' + 'ener']('click', _0xa2ec07 => {
    let _0x4eaa1b = _0xa2ec07['target']['closest']('.md-channel[' + 'data-channel' + ']');
    _0x4eaa1b && (_0xa2ec07['preventDefau' + 'lt'](), _0xc2bf1f['yTZvK'](_0x1bcb1b, _0x4eaa1b));
  }), _0x257866['addEventList' + 'ener']('keydown', _0x55510d => {
    let _0x1cb5e7 = _0x55510d['target']['closest']?.('.md-channel[' + 'data-channel' + ']');
    _0x1cb5e7 && (_0x55510d['key'] === 'Enter' || _0x55510d['key'] === '\x20') && (_0x55510d['preventDefau' + 'lt'](), _0xc2bf1f['dJPcp'](_0x1bcb1b, _0x1cb5e7));
  }), _0x257866['addEventList' + 'ener']('click', _0x4795ed => {
    let _0x287d02 = _0x4795ed['target']['closest']('a.md-link');
    _0x287d02 && (_0x4795ed['preventDefau' + 'lt'](), _0x13ed50(_0x287d02['href']));
  }), _0x200272['addEventList' + 'ener']('click', async() => {
    try {
      await _0xc2bf1f['OKUUx'](fetch, '/api/chat/si' + 'gnout', {
        'method': 'POST'
      });
    } catch {}_0x3f41c1(), _0x25ac95(), _0x5e3477?.['postMessage']({
      'type': 'signedout'
    });
  });
  let _0x3a4ba7 = {
    'smileys': ['🙂', 'Smileys'], 'people': ['👋', 'People'], 'animals': ['🐶', 'Animals & na' + 'ture'], 'food': ['🍕', 'Food & drink'], 'travel': ['🚗', 'Travel'], 'activities': ['⚽', 'Activities'], 'objects': ['💡', 'Objects'], 'symbols': ['❤️', 'Symbols'], 'flags': ['🏁', 'Flags']
  }, _0x48bafb = [{
    'id': 'recent', 'label': '🕘', 'title': 'Recently\x20use' + 'd', 'emoji': []
  }, ..._0x27cc94['map']((_0x2d2fad, _0x4455ca) => ({
    'id': _0x2d2fad, 'label': _0x3a4ba7[_0x2d2fad][0x0], 'title': _0x3a4ba7[_0x2d2fad][0x1], 'emoji': _0x4dad01['filter'](_0x50fc1c => _0x50fc1c[0x4] === _0x4455ca)
  }))], _0x40b00a = new Map(_0x4dad01['map'](_0x5c7059 => [_0x5c7059[0x0], _0x5c7059])), _0x1a90f2 = _0xc2bf1f['hncVZ'](_0x15bd9a, 'emoji-picker'), _0x489a46 = _0x15bd9a('emoji-tabs'), _0x2ad1e6 = _0xc2bf1f['OExqM'](_0x15bd9a, 'emoji-grid'), _0x70d9e2 = _0x15bd9a('emoji-search'), _0x5b7405 = _0x15bd9a('emoji-btn'), _0x31dea4 = 'achroma-emoj' + 'i-recent';
  function _0x211411() {
    try {
      return JSON['parse'](localStorage['getItem'](_0x31dea4) || '[]')['filter'](_0x2d9729 => typeof _0x2d9729 == 'string')['slice'](0x0, 0x1c);
    } catch {
      return[];
    }
  }
  function _0x399934(_0x5977b7) {
    try {
      localStorage['setItem'](_0x31dea4, JSON['stringify']([_0x5977b7, ..._0x211411()['filter'](_0x4f024d => _0x4f024d !== _0x5977b7)]['slice'](0x0, 0x1c)));
    } catch {}
  }
  let _0x4ace7f = _0x211411()['length'] ? 'recent': _0x27cc94[0x0], _0x305666 = null, _0x2ca0e2 = _0x15bd9a('emoji-previe' + 'w-glyph'), _0x3c15f6 = _0x15bd9a('emoji-previe' + 'w-name'), _0x162f69 = _0x15bd9a('emoji-previe' + 'w-code'), _0x4d8112 = !0x1, _0x58e9d2 = new Map();
  function _0x40095d(_0x1d2ced) {
    let[_0x1f9d00, _0x2a060f, _0x5e50fe] = _0x1d2ced, _0x1b9bf2 = document['createElemen' + 't']('button');
    return _0x1b9bf2['type'] = 'button', _0x1b9bf2['className'] = 'emoji-option', _0x1b9bf2['appendChild'](_0xc2bf1f['xthTz'](pt, _0x1f9d00, {
      'lazy': !0x0
    })), _0x1b9bf2['setAttribute']('aria-label', _0xc2bf1f['gQcZu'](_0x2a060f, _0x1f9d00)), _0x1b9bf2['_emoji'] = _0x1d2ced, _0x1b9bf2;
  }
  function _0x5b6576(_0x8bb610, _0x113b85, _0x4b30b5) {
    let _0x1ecbbb = document['createElemen' + 't']('div');
    _0x1ecbbb['className'] = 'emoji-sectio' + 'n';
    let _0x56dfa5 = document['createElemen' + 't']('div');
    _0x56dfa5['className'] = 'emoji-sectio' + 'n-title', _0x56dfa5['textContent'] = _0x8bb610;
    let _0x1c7f9d = document['createElemen' + 't']('div');
    if (_0x1c7f9d['className'] = 'emoji-sectio' + 'n-grid', _0x113b85['length']) _0x113b85['forEach'](_0x1a24e1 => _0x1c7f9d['appendChild'](_0x40095d(_0x1a24e1)));
    else {
      let _0x4cd14a = document['createElemen' + 't']('div');
      _0x4cd14a['className'] = 'emoji-empty', _0x4cd14a['textContent'] = _0x4b30b5 || '', _0x1c7f9d['appendChild'](_0x4cd14a);
    }
    return _0x1ecbbb['append'](_0x56dfa5, _0x1c7f9d), _0x1ecbbb;
  }
  function _0x128208() {
    return _0xc2bf1f['itRXt'](_0x211411)['map'](_0x5d912c => _0x40b00a['get'](_0x5d912c) || [_0x5d912c, '', '']);
  }
  function _0x445f95() {
    if (_0x4d8112) {
      let _0x5a4af7 = _0x5b6576('Recently use' + 'd', _0xc2bf1f['ITYIc'](_0x128208), 'Emoji\x20you\x20us' + 'e will show ' + 'up\x20here');
      _0x58e9d2['get']('recent')['replaceWith'](_0x5a4af7), _0x58e9d2['set']('recent', _0x5a4af7);
      return;
    }
    _0x4d8112 = !0x0, _0x2ad1e6['innerHTML'] = '', _0x48bafb['forEach'](_0x2a5e5c => {
      let _0x57827d = _0x2a5e5c['id'] === 'recent' ? _0xc2bf1f['jRdmq'](_0x5b6576, 'Recently use' + 'd', _0x128208(), 'Emoji you us' + 'e will show ' + 'up\x20here'): _0x5b6576(_0x2a5e5c['title'], _0x2a5e5c['emoji']);
      _0x57827d['dataset']['category'] = _0x2a5e5c['id'], _0x58e9d2['set'](_0x2a5e5c['id'], _0x57827d), _0x2ad1e6['appendChild'](_0x57827d);
    });
  }
  function _0xd8a1c0() {
    const _0x1c2a64 = {
      'naXjO': function(_0x2a0800, _0xe0a4b6) {
        return _0x2a0800 - _0xe0a4b6;
      }
    };
    _0x489a46['innerHTML'] = '', _0x48bafb['forEach'](_0x5461ba => {
      let _0x49847a = document['createElemen' + 't']('button');
      _0x49847a['type'] = 'button', _0x49847a['className'] = 'emoji-tab' + (_0x5461ba['id'] === _0x4ace7f ? ' current': ''), _0x49847a['dataset']['category'] = _0x5461ba['id'], _0x49847a['innerHTML'] = _0x5461ba['id'] === 'recent' ? '<i data-luci' + 'de=\x22clock\x22><' + '/i>': ft(_0x5461ba['label']), _0x49847a['title'] = _0x5461ba['title'], _0x49847a['addEventList' + 'ener']('click', () => {
        _0x70d9e2['value'] && (_0x70d9e2['value'] = '', _0x3e9c75()), _0x2350d9(_0x5461ba['id']);
        let _0x50eb0f = _0x58e9d2['get'](_0x5461ba['id']);
        _0x50eb0f && (_0x2ad1e6['scrollTop'] = _0x1c2a64['naXjO'](_0x50eb0f['offsetTop'], _0x2ad1e6['offsetTop']));
      }), _0x489a46['appendChild'](_0x49847a);
    }), _0x37b093();
  }
  function _0x2350d9(_0x909d2f) {
    _0x4ace7f = _0x909d2f, _0x489a46['querySelecto' + 'rAll']('.emoji-tab')['forEach'](_0x1d32fe => _0x1d32fe['classList']['toggle']('current', _0x1d32fe['dataset']['category'] === _0x909d2f));
  }
  _0x2ad1e6['addEventList' + 'ener']('scroll', () => {
    if (_0x70d9e2['value']['trim']()) return;
    let _0x3ae251 = _0xc2bf1f['pxiLK'](_0x2ad1e6['scrollTop'] + _0x2ad1e6['offsetTop'], 0x4), _0x15f633 = null;
    for (let[_0x468207, _0x42f6a0]of _0x58e9d2) _0x42f6a0['offsetTop'] <= _0x3ae251 && (_0x15f633 = _0x468207);
    _0x15f633 && _0x15f633 !== _0x4ace7f && _0x2350d9(_0x15f633);
  }, {
    'passive': !0x0
  });
  function _0x3e9c75() {
    let _0x7ac39c = _0x70d9e2['value']['trim']();
    if (_0x7ac39c) {
      let _0x120961 = _0xc2bf1f['aebdY'](_0x55ad5a, _0x7ac39c, 0xa0), _0x15e6ca = _0x5b6576(_0x120961['length'] ? 'Search resul' + 'ts': '', _0x120961, 'No\x20emoji\x20fou' + 'nd for "' + _0x7ac39c + '\x22');
      _0x15e6ca['classList']['add']('emoji-search' + '-results'), _0x2ad1e6['querySelecto' + 'rAll']('.emoji-searc' + 'h-results')['forEach'](_0x1d0742 => _0x1d0742['remove']()), _0x2ad1e6['prepend'](_0x15e6ca), _0x58e9d2['forEach'](_0x38b80d => {
        _0x38b80d['hidden'] = !0x0;
      }), _0x2ad1e6['scrollTop'] = 0x0;
      return;
    }
    _0x2ad1e6['querySelecto' + 'rAll']('.emoji-searc' + 'h-results')['forEach'](_0x42c4b9 => _0x42c4b9['remove']()), _0x58e9d2['forEach'](_0x380e74 => {
      _0x380e74['hidden'] = !0x1;
    });
  }
  _0x2ad1e6['addEventList' + 'ener']('click', _0x19c4b8 => {
    let _0x1227b6 = _0x19c4b8['target']['closest']('.emoji-optio' + 'n');
    if (!_0x1227b6?.['_emoji']) return;
    let _0x44b31e = _0x1227b6['_emoji'][0x0];
    _0x399934(_0x44b31e), _0x55ea73['add'](_0x70d9e2['value']), _0x305666 && _0xc2bf1f['AelLp'](_0x305666, _0x44b31e);
  }), _0x2ad1e6['addEventList' + 'ener']('mouseover', _0x597123 => {
    let _0x33d655 = _0x597123['target']['closest']('.emoji-optio' + 'n');
    _0x33d655?.['_emoji'] && _0x2d1523(_0x33d655['_emoji']);
  });
  function _0x2d1523(_0x44a7ec) {
    let[_0x49980a, _0x336abc, _0x389219] = _0x44a7ec;
    _0x2ca0e2['innerHTML'] = ft(_0x49980a), _0x3c15f6['textContent'] = _0x336abc ? _0xc2bf1f['zdrHv'](_0x336abc['charAt'](0x0)['toUpperCase'](), _0x336abc['slice'](0x1)): _0x49980a, _0x162f69['textContent'] = _0x389219 ? ':' + _0x389219['split']('\x20')[0x0] + ':': '';
  }
  _0x70d9e2['addEventList' + 'ener']('input', _0x3e9c75), _0x70d9e2['addEventList' + 'ener']('keydown', _0x17f738 => {
    if (_0x17f738['key'] === 'Escape') {
      _0x17f738['preventDefau' + 'lt'](), _0x212bea();
      return;
    }
    if (_0x17f738['key'] === 'Enter') {
      _0x17f738['preventDefau' + 'lt']();
      let _0x1f9b07 = _0x2ad1e6['querySelecto' + 'r']('.emoji-secti' + 'on:not([hidd' + 'en])\x20.emoji-' + 'option');
      _0x1f9b07 && _0x1f9b07['click']();
    }
  });
  var _0x55ea73 = _0x286082('achroma-emoj' + 'i-searches');
  let _0x59fecf = ['heart', 'laugh', 'cry', 'fire', 'skull', 'party'];
  function _0x93d38b(_0x29ed78) {
    let _0x1967ab = _0x29ed78['toLowerCase']()['replace'](/^:|:$/g, ''), _0x21c66b = _0x55ea73['list']()['filter'](_0x180839 => _0x180839 !== _0x1967ab && _0x180839['startsWith'](_0x1967ab)), _0x45410e = new Set(_0x21c66b), _0x41cfe5 = (_0x1967ab ? _0x233d11(_0x1967ab): _0x59fecf['map'](_0x2ed83b)['filter'](Boolean))['filter'](_0x4454d2 => !_0x45410e['has'](_0x4454d2['text']));
    return[..._0x21c66b['map'](_0x3085cc => ({
      'text': _0x3085cc, 'lead': _0x3b4e60('history')
    })), ..._0x41cfe5['map'](_0x2fa102 => ({
      'text': _0x2fa102['text'], 'lead': ft(_0x2fa102['char'])
    }))]['slice'](0x0, 0x6);
  }
  var _0x593de1 = c(_0x70d9e2, {
    'anchor': _0x70d9e2['parentElemen' + 't'], 'suggest': _0x93d38b, 'onPick': _0x2066e0 => {
      _0x70d9e2['value'] = _0x2066e0['text'], _0x3e9c75();
    }
  });
  function _0x3d3091(_0x440356, _0x46e4f3) {
    let _0x4a35ae = _0x46e4f3['getBoundingC' + 'lientRect'](), _0xfc1a32 = _0x4a35ae['top'] - 0x8, _0x3f2c77 = window['innerHeight'] - _0x4a35ae['bottom'] - 0x8, _0x1cfca5 = _0xfc1a32 >= _0x3f2c77, _0x190bf6 = Math['max'](0x78, _0x1cfca5 ? _0xfc1a32: _0x3f2c77);
    _0x440356['style']['setProperty']('--popover-av' + 'ail-h', _0x190bf6 + 'px');
    let _0x5a7368 = _0x440356['getBoundingC' + 'lientRect'](), _0x769953 = _0x1cfca5 ? _0xc2bf1f['fuyjG'](_0x4a35ae['top'], _0x5a7368['height']) - 0x8: _0x4a35ae['bottom'] + 0x8;
    _0x769953 = Math['max'](0x8, Math['min'](_0x769953, window['innerHeight'] - _0x5a7368['height'] - 0x8));
    let _0x16dcbd = window['innerWidth'] - _0x5a7368['width'] - 0x8, _0x23e3a2 = Math['max'](0x8, Math['min'](_0x4a35ae['left'], _0x16dcbd));
    _0x440356['style']['left'] = _0x23e3a2 + 'px', _0x440356['style']['top'] = _0x769953 + 'px';
  }
  function _0x69c4de(_0x123780, _0x43cf71) {
    _0x305666 = _0x43cf71, _0xc2bf1f['IuBie'](_0x3a7960), _0x70d9e2['value'] = '', _0xc2bf1f['fjLcr'](_0x445f95), _0xd8a1c0(), _0x3e9c75(), _0x1a90f2['hidden'] = !0x1;
    let _0xc24ad1 = _0x211411()['length'] ? 'recent': _0x27cc94[0x0];
    _0x2350d9(_0xc24ad1), _0x2ad1e6['scrollTop'] = (_0x58e9d2['get'](_0xc24ad1)?.['offsetTop'] || _0x2ad1e6['offsetTop']) - _0x2ad1e6['offsetTop'], _0x2ca0e2['innerHTML'] = '', _0x3c15f6['textContent'] = 'Pick\x20an\x20emoj' + 'i', _0x162f69['textContent'] = '', _0x3d3091(_0x1a90f2, _0x123780), window['matchMedia'] && window['matchMedia']('(pointer: fi' + 'ne)')['matches'] && _0x70d9e2['focus'](), _0x5b7405['classList']['toggle']('active', _0x123780 === _0x5b7405), _0x5b7405['setAttribute']('aria-expande' + 'd', String(_0x123780 === _0x5b7405));
  }
  function _0x212bea() {
    _0x1a90f2['hidden'] || (_0x1a90f2['hidden'] = !0x0, _0x593de1['hide'](), _0x305666 = null, _0x5b7405['classList']['remove']('active'), _0x5b7405['setAttribute']('aria-expande' + 'd', 'false'));
  }
  function _0x2d35fc(_0x24617d) {
    let _0x457615 = _0x18f495['selectionSta' + 'rt'] ?? _0x18f495['value']['length'], _0x3732c2 = _0x18f495['selectionEnd'] ?? _0x18f495['value']['length'];
    _0x18f495['value'] = _0x18f495['value']['slice'](0x0, _0x457615) + _0x24617d + _0x18f495['value']['slice'](_0x3732c2);
    let _0xe08a5c = _0x457615 + _0x24617d['length'];
    _0x18f495['setSelection' + 'Range'](_0xe08a5c, _0xe08a5c), _0x18f495['focus'](), _0x53cb0b['disabled'] = _0x201eef || _0x2afe2e();
  }
  _0x5b7405['addEventList' + 'ener']('click', () => {
    if (!_0x1a90f2['hidden'] && _0x5b7405['classList']['contains']('active')) {
      _0x212bea();
      return;
    }
    _0x69c4de(_0x5b7405, _0x2d35fc);
  });
  let _0x5ed80e = _0x15bd9a('gif-btn'), _0x4ddfcd = _0xc2bf1f['uYvhV'](_0x15bd9a, 'gif-picker'), _0x78da68 = _0x15bd9a('gif-search-i' + 'nput'), _0x2d82cd = _0x15bd9a('gif-search-c' + 'lear'), _0x1792ff = _0x15bd9a('gif-categori' + 'es'), _0x328b64 = _0x15bd9a('gif-grid'), _0x2074d3 = _0x15bd9a('gif-status'), _0x4cedf3 = null, _0x49c846 = 0x0, _0x164d9c = null, _0x2d8526 = null, _0x23ee55 = null;
  function _0xbcd4b1(_0x425a8e) {
    _0x2074d3['textContent'] = _0x425a8e || '', _0x2074d3['hidden'] = !_0x425a8e;
  }
  function _0x26e0f8(_0x4c0de6) {
    _0x328b64['innerHTML'] = '', _0x4c0de6['forEach'](_0x2f16f6 => {
      let _0x518ac9 = document['createElemen' + 't']('button');
      _0x518ac9['type'] = 'button', _0x518ac9['className'] = 'gif-option';
      let _0x4395c4 = document['createElemen' + 't']('img');
      _0x4395c4['src'] = _0x2f16f6['previewUrl'], _0x4395c4['alt'] = _0x2f16f6['title'] || '', _0x4395c4['loading'] = 'lazy', _0x518ac9['appendChild'](_0x4395c4), _0x518ac9['addEventList' + 'ener']('click', () => _0x43fc57(_0x2f16f6)), _0x328b64['appendChild'](_0x518ac9);
    });
  }
  async function _0x4204f1(_0x56a6a4) {
    let _0x4d7326 = ++_0x49c846;
    _0xbcd4b1('Loading...'), _0x328b64['innerHTML'] = '';
    try {
      let _0x295aac = _0x56a6a4 ? '/api/chat/gi' + 'fs/search?q=' + encodeURIComponent(_0x56a6a4): '/api/chat/gi' + 'fs/trending', _0x59a3d8 = await _0xc2bf1f['LkTwx'](fetch, _0x295aac);
      if (_0x4d7326 !== _0x49c846) return;
      if (_0xc2bf1f['rYEgA'](_0x59a3d8['status'], 0x191)) {
        _0x3f41c1();
        return;
      }
      let _0x19d635 = await _0x59a3d8['json']()['catch'](() => ({}));
      if (!_0x59a3d8['ok']) {
        _0xbcd4b1(_0x19d635['error'] || 'Could not lo' + 'ad GIFs.');
        return;
      }
      let _0x233b20 = _0x19d635['gifs'] || [];
      if (!_0x233b20['length']) {
        _0xc2bf1f['lDMof'](_0xbcd4b1, 'No GIFs foun' + 'd.');
        return;
      }
      _0xc2bf1f['QqzLx'](_0xbcd4b1, ''), _0x26e0f8(_0x233b20);
    } catch {
      _0x4d7326 === _0x49c846 && _0xbcd4b1('Could\x20not\x20re' + 'ach\x20the\x20serv' + 'er.');
    } finally {
      _0xc2bf1f['qbBSp'](_0x4d7326, _0x49c846) && !_0x4ddfcd['hidden'] && _0x3d3091(_0x4ddfcd, _0x5ed80e);
    }
  }
  function _0x1bfdf4(_0x33a572) {
    _0xbcd4b1(''), _0x1792ff['innerHTML'] = '', _0x23ee55 = document['createElemen' + 't']('button'), _0x23ee55['type'] = 'button', _0x23ee55['className'] = 'gif-category' + ' gif-categor' + 'y-trending', _0x2d8526 && (_0x23ee55['style']['backgroundIm' + 'age'] = 'url("' + _0x2d8526 + '\x22)'), _0x23ee55['innerHTML'] = '<i data-luci' + 'de=\x22flame\x22><' + '/i><span cla' + 'ss=\x22gif-cate' + 'gory-label">' + 'Trending</sp' + 'an>', _0x23ee55['addEventList' + 'ener']('click', _0x4d5b2f => {
      _0x4d5b2f['stopPropagat' + 'ion'](), _0x392736('');
    }), _0x1792ff['appendChild'](_0x23ee55), _0x33a572['forEach'](_0xae99a0 => {
      let _0x59fec9 = document['createElemen' + 't']('button');
      _0x59fec9['type'] = 'button', _0x59fec9['className'] = 'gif-category', _0xae99a0['previewUrl'] && (_0x59fec9['style']['backgroundIm' + 'age'] = 'url(\x22' + _0xae99a0['previewUrl'] + '\x22)');
      let _0x33fb73 = document['createElemen' + 't']('span');
      _0x33fb73['className'] = 'gif-category' + '-label', _0x33fb73['textContent'] = _0xae99a0['name'], _0x59fec9['appendChild'](_0x33fb73), _0x59fec9['addEventList' + 'ener']('click', _0xab4b4e => {
        _0xab4b4e['stopPropagat' + 'ion'](), _0x392736(_0xae99a0['query']);
      }), _0x1792ff['appendChild'](_0x59fec9);
    }), _0x37b093(), _0x4ddfcd['hidden'] || _0x3d3091(_0x4ddfcd, _0x5ed80e);
  }
  async function _0x44dd22() {
    if (!_0x2d8526) try {
      let _0x48db69 = await fetch('/api/chat/gi' + 'fs/trending');
      if (!_0x48db69['ok']) return;
      let _0x11318b = ((await _0x48db69['json']()['catch'](() => ({})))['gifs'] || [])[0x0];
      _0x11318b?.['previewUrl'] && (_0x2d8526 = _0x11318b['previewUrl'], _0x23ee55 && (_0x23ee55['style']['backgroundIm' + 'age'] = 'url(\x22' + _0x2d8526 + '\x22)'));
    } catch {}
  }
  async function _0xa00e62() {
    if (_0xc2bf1f['ZHCTs'](_0x44dd22), _0x164d9c) {
      _0x1bfdf4(_0x164d9c);
      return;
    }
    _0xbcd4b1('Loading...');
    try {
      let _0x49e04e = await fetch('/api/chat/gi' + 'fs/categorie' + 's');
      if (_0x49e04e['status'] === 0x191) {
        _0xc2bf1f['AuSCj'](_0x3f41c1);
        return;
      }
      let _0x4b0d39 = await _0x49e04e['json']()['catch'](() => ({}));
      if (!_0x49e04e['ok']) {
        _0xc2bf1f['CHKFr'](_0x1bfdf4, []), _0xbcd4b1(_0x4b0d39['error'] || 'Could\x20not\x20lo' + 'ad\x20categorie' + 's.');
        return;
      }
      _0x164d9c = _0x4b0d39['categories'] || [], _0x1bfdf4(_0x164d9c);
    } catch {
      _0x1bfdf4([]), _0xbcd4b1('Could not re' + 'ach the serv' + 'er.');
    }
  }
  function _0x1f025a() {
    _0x328b64['hidden'] = !0x0, _0x1792ff['hidden'] = !0x1, _0xc2bf1f['KnaCr'](_0xbcd4b1, ''), _0xa00e62();
  }
  function _0x392736(_0x1a8852) {
    _0x78da68['value'] = _0x1a8852, _0x2d82cd['hidden'] = !_0x1a8852, _0x1792ff['hidden'] = !0x0, _0x328b64['hidden'] = !0x1, _0x4204f1(_0x1a8852);
  }
  function _0x479fc5() {
    _0xc2bf1f['joLOQ'](_0x212bea), _0x4ddfcd['hidden'] = !0x1, _0x3d3091(_0x4ddfcd, _0x5ed80e), _0x5ed80e['classList']['add']('active'), _0x5ed80e['setAttribute']('aria-expande' + 'd', 'true'), _0x78da68['value'] = '', _0x2d82cd['hidden'] = !0x0, _0xc2bf1f['hSufk'](_0x1f025a), _0x78da68['focus']();
  }
  function _0x3a7960() {
    _0x4ddfcd['hidden'] || (_0x4ddfcd['hidden'] = !0x0, _0x3a26a3['hide'](), _0x5ed80e['classList']['remove']('active'), _0x5ed80e['setAttribute']('aria-expande' + 'd', 'false'));
  }
  _0x5ed80e['addEventList' + 'ener']('click', () => {
    if (!_0x4ddfcd['hidden']) {
      _0x3a7960();
      return;
    }
    _0x479fc5();
  }), _0x78da68['addEventList' + 'ener']('input', () => {
    clearTimeout(_0x4cedf3);
    let _0x3ffdac = _0x78da68['value']['trim']();
    if (_0x2d82cd['hidden'] = !_0x3ffdac, !_0x3ffdac) {
      _0xc2bf1f['bmgKA'](_0x1f025a);
      return;
    }
    _0x1792ff['hidden'] = !0x0, _0x328b64['hidden'] = !0x1, _0x4cedf3 = setTimeout(() => _0x4204f1(_0x3ffdac), 0x190);
  });
  var _0x4b9b12 = _0x286082('achroma-gif-' + 'searches');
  function _0x3b3f6c(_0x425c52) {
    let _0x3c1373 = _0x425c52['toLowerCase'](), _0x396520 = _0x1a758b => _0x1a758b !== _0x3c1373 && (_0x1a758b['startsWith'](_0x3c1373) || _0x1a758b['includes']('\x20' + _0x3c1373)), _0x52740f = _0x4b9b12['list']()['filter'](_0x3bc9aa => !_0x3c1373 || _0x396520(_0x3bc9aa));
    if (!_0x3c1373) return _0x52740f['map'](_0x2e9385 => ({
      'text': _0x2e9385, 'lead': _0x3b4e60('history')
    }));
    let _0xf2784f = new Set(_0x52740f), _0x45bc79 = [...(_0x164d9c || [])['map'](_0x2f91f5 => _0x2f91f5['query']['toLowerCase']()), ...ct]['filter'](_0x5d382e => _0x396520(_0x5d382e) && !_0xf2784f['has'](_0x5d382e) && _0xf2784f['add'](_0x5d382e));
    return[..._0x52740f['map'](_0x402948 => ({
      'text': _0x402948, 'lead': _0x3b4e60('history')
    })), ..._0x45bc79['map'](_0x1ccd5a => ({
      'text': _0x1ccd5a, 'lead': _0x3b4e60('search')
    }))]['slice'](0x0, 0x6);
  }
  var _0x3a26a3 = c(_0x78da68, {
    'anchor': _0x78da68['parentElemen' + 't'], 'suggest': _0x3b3f6c, 'onPick': _0x15165d => {
      _0xc2bf1f['NJgKZ'](clearTimeout, _0x4cedf3), _0x4b9b12['add'](_0x15165d['text']), _0x392736(_0x15165d['text']);
    }
  });
  _0x78da68['addEventList' + 'ener']('keydown', _0x2c8080 => {
    let _0x4b6f22 = _0x78da68['value']['trim']();
    _0x2c8080['key'] === 'Enter' && _0x4b6f22 && (_0x2c8080['preventDefau' + 'lt'](), _0xc2bf1f['WNzSt'](clearTimeout, _0x4cedf3), _0x4b9b12['add'](_0x4b6f22), _0xc2bf1f['KGytD'](_0x4204f1, _0x4b6f22));
  }), _0x2d82cd['addEventList' + 'ener']('click', _0x4784fd => {
    _0x4784fd['stopPropagat' + 'ion'](), clearTimeout(_0x4cedf3), _0xc2bf1f['EfLqq'](_0x1f025a), _0x78da68['value'] = '', _0x2d82cd['hidden'] = !0x0, _0x78da68['focus']();
  }), document['addEventList' + 'ener']('click', _0x435cc9 => {
    !_0x1a90f2['hidden'] && !_0x1a90f2['contains'](_0x435cc9['target']) && !_0x435cc9['target']['closest']('.msg-tool,\x20#' + 'emoji-btn, .' + 'ctx-menu') && _0x212bea(), !_0x4ddfcd['hidden'] && !_0x4ddfcd['contains'](_0x435cc9['target']) && !_0x435cc9['target']['closest']('#gif-btn') && _0x3a7960();
  }), document['addEventList' + 'ener']('keydown', _0x49b96c => {
    if (_0x49b96c['key'] === 'Escape') {
      if (_0x212bea(), _0x3a7960(), !_0x129a25['hidden'] && !_0x129a25['classList']['contains']('popping-out')) {
        _0x3bb160();
        return;
      }
      _0x5d5a20(_0x1df0bb), _0x205afe['close']();
    }
  });
  let _0x44fa4a = ['👍', '❤️', '😂', '😭', '🔥'];
  function _0xe79571(_0x42e59e, _0x42dee2, _0x309810, _0x214515) {
    return {
      'label': _0x42e59e, 'icon': _0x3b4e60(_0x42dee2), 'onSelect': _0x309810, ..._0x214515
    };
  }
  function _0x4cf564(_0x30fdda) {
    let _0x28152a = !!(_0x581f5c && _0x30fdda['id'] === _0x581f5c['id']), _0x380112 = _0x6eba57['friends']['some'](_0x27a458 => _0x27a458['id'] === _0x30fdda['id']), _0x160b99 = (_0x6eba57['outgoing'] || [])['some'](_0x3e72fd => _0x3e72fd['id'] === _0x30fdda['id']) || (_0x6eba57['incoming'] || [])['some'](_0x38b344 => _0x38b344['id'] === _0x30fdda['id']), _0x5f4040 = [_0xe79571('Profile', 'user', () => _0x4e80dc(_0x30fdda['id']))];
    if (!_0x28152a && _0x37b0a4(_0x5dbbb2) && _0x5f4040['push'](_0xe79571('Mention', 'at-sign', () => _0x2d35fc('@' + _0x30fdda['username'] + '\x20'))), !_0x28152a && _0x380112 && _0x5f4040['push'](_0xe79571('Message', 'message-circ' + 'le', () => _0x279fd0(_0x30fdda))), !_0x28152a && !_0x380112 && !_0x160b99 && !_0x30fdda['bot'] && _0x5f4040['push'](_0xe79571('Add friend', 'user-plus', async() => {
      try {
        let _0x54e48b = await fetch('/api/chat/us' + 'ers/' + _0x30fdda['id'] + ('/friend-requ' + 'est'), {
          'method': 'POST'
        }), _0x16ce69 = await _0x54e48b['json']()['catch'](() => ({}));
        if (_0x54e48b['status'] === 0x191) {
          _0x3f41c1();
          return;
        }
        if (!_0x54e48b['ok']) {
          _0x227489(_0x16ce69['error'] || 'Could not se' + 'nd that requ' + 'est.');
          return;
        }
        _0x91d9b5();
      } catch {
        _0xc2bf1f['DWccb'](_0x227489, 'Could not re' + 'ach\x20the\x20serv' + 'er.');
      }
    })), !_0x28152a && _0x48be05['has'](_0x30fdda['id'])) {
      let _0x1471a0 = _0x305ded['has'](_0x30fdda['id']);
      _0x5f4040['push'](_0xe79571(_0x1471a0 ? 'Unmute\x20for\x20m' + 'e': 'Mute\x20for\x20me', _0x1471a0 ? 'volume-2': 'volume-x', () => _0x38a6d1(_0x30fdda['id'], !_0x1471a0)));
    }
    if (_0x5f4040['push'](_0xc2bf1f['pPWLC'](_0xe79571, 'Copy usernam' + 'e', 'copy', () => _0x5c7148(_0x30fdda['username']))), !_0x28152a && (_0x5f4040['push']({
      'sep': !0x0
    }, _0xe79571('Report', 'flag', () => _0x55db47({
      'user': _0x30fdda
    }))), !_0x30fdda['bot'])) {
      let _0x25c0f0 = _0x34c068['has'](_0x30fdda['id']);
      _0x5f4040['push'](_0xe79571(_0x25c0f0 ? 'Unblock': 'Block', 'ban', () => _0xd8254e(_0x30fdda, !_0x25c0f0), {
        'danger': !_0x25c0f0
      }));
    }
    return _0x5f4040;
  }
  var _0x34c068 = new Set();
  function _0x10fb95(_0x3629f5) {
    if (_0x3629f5['classList']['contains']('msg-blocked')) return;
    _0x3629f5['classList']['add']('msg-blocked');
    let _0x4082b2 = document['createElemen' + 't']('button');
    _0x4082b2['type'] = 'button', _0x4082b2['className'] = 'msg-blocked-' + 'note', _0x4082b2['textContent'] = 'Blocked mess' + 'age. Click t' + 'o show.', _0x4082b2['addEventList' + 'ener']('click', () => {
      _0x3629f5['classList']['remove']('msg-blocked'), _0x4082b2['remove']();
    }), _0x3629f5['appendChild'](_0x4082b2);
  }
  function _0x32790d() {
    _0x257866['querySelecto' + 'rAll']('.msg[data-ui' + 'd]')['forEach'](_0x13409e => {
      _0x34c068['has'](Number(_0x13409e['dataset']['uid'])) ? _0xc2bf1f['wcrMa'](_0x10fb95, _0x13409e): _0x13409e['classList']['contains']('msg-blocked') && (_0x13409e['classList']['remove']('msg-blocked'), _0x13409e['querySelecto' + 'r']('.msg-blocked' + '-note')?.['remove']());
    }), _0x351ada();
  }
  async function _0x4bfdc7() {
    let _0x68688 = await fetch('/api/chat/bl' + 'ocks')['catch'](() => null), _0x457674 = _0x68688 && _0x68688['ok'] ? await _0x68688['json'](): null;
    _0x34c068 = new Set((_0x457674?.['users'] || [])['map'](_0x2a9105 => _0x2a9105['id'])), _0x32790d();
  }
  async function _0xd8254e(_0x2f65c0, _0x23abad) {
    if (_0x23abad && !window['confirm']('Block ' + _0x44058f(_0x2f65c0) + ('?\x20Their\x20mess' + 'ages will be' + '\x20hidden\x20from' + ' you, and th' + 'ey\'ll stop b' + 'eing\x20your\x20fr' + 'iend.'))) return;
    let _0x4c88d8 = await fetch('/api/chat/us' + 'ers/' + _0x2f65c0['id'] + '/block', {
      'method': _0x23abad ? 'POST': 'DELETE'
    })['catch'](() => null), _0x46ca67 = _0x4c88d8 ? await _0x4c88d8['json']()['catch'](() => ({})): {};
    if (!_0x4c88d8 || !_0x4c88d8['ok']) {
      _0xc2bf1f['QqzLx'](_0x227489, _0x46ca67['error'] || 'That didn’t ' + 'work.');
      return;
    }
    _0x23abad ? _0x34c068['add'](_0x2f65c0['id']): _0x34c068['delete'](_0x2f65c0['id']), _0xc2bf1f['tSwlZ'](_0x32790d), _0x91d9b5();
  }
  function _0x59759d(_0x545d2a, _0x249731) {
    let _0x229b2f = _0x545d2a['_msg'], _0x3af0a2 = window['getSelection'](), _0x823ea4 = _0x3af0a2 && !_0x3af0a2['isCollapsed'] && _0x545d2a['contains'](_0x3af0a2['anchorNode']) ? _0x3af0a2['toString']()['trim'](): '', _0x1a2508 = _0x249731['target']['closest']('a.md-link'), _0x136a5c = _0x249731['target']['closest']('.msg-gif'), _0x33276f = [], _0x4f1bae = [...new Set([..._0x211411(), ..._0x44fa4a])]['slice'](0x0, 0x5);
    if (_0x33276f['push']({
      'reactions': _0x4f1bae['map'](_0x1a0515 => ({
        'html': ft(_0x1a0515), 'label': _0x1a0515, 'onPick': () => {
          _0x399934(_0x1a0515), _0x584889(_0x229b2f['id'], _0x1a0515);
        }
      }))
    }), _0x33276f['push'](_0xe79571('Add reaction', 'smile-plus', () => {
      _0x69c4de({
        'getBoundingClientRect': () => new DOMRect(_0x249731['clientX'], _0x249731['clientY'], 0x0, 0x0)
      }, _0x1b8d05 => {
        _0x584889(_0x229b2f['id'], _0x1b8d05), _0x212bea();
      });
    })), _0x37b0a4(_0x5dbbb2) && _0x33276f['push'](_0xc2bf1f['oFNXL'](_0xe79571, 'Reply', 'reply', () => _0x57b077(_0x229b2f))), _0x581f5c && _0x229b2f['user_id'] === _0x581f5c['id'] && _0x229b2f['body'] && _0x33276f['push'](_0xe79571('Edit', 'pencil', () => _0x27172a(_0x545d2a))), _0x33276f['push']({
      'sep': !0x0
    }), _0x823ea4 ? _0x33276f['push'](_0xe79571('Copy selecti' + 'on', 'copy', () => _0x5c7148(_0x823ea4))): _0x229b2f['body'] && _0x33276f['push'](_0xc2bf1f['jRdmq'](_0xe79571, 'Copy\x20text', 'copy', () => _0x5c7148(_0x229b2f['body']))), _0x1a2508 && (_0x33276f['push'](_0xe79571('Open\x20link', 'external-lin' + 'k', () => _0x13ed50(_0x1a2508['href']))), _0x33276f['push'](_0xc2bf1f['pPWLC'](_0xe79571, 'Copy link', 'link', () => _0x5c7148(_0x1a2508['href'])))), _0x136a5c && _0x33276f['push'](_0xe79571('Copy GIF lin' + 'k', 'link', () => _0x5c7148(_0x229b2f['attachment']['url']))), _0x33276f['push']({
      'sep': !0x0
    }), _0x14fad8['canPin'] && _0x229b2f['id']) {
      let _0x3f9e1e = _0x14fad8['ids']['has'](_0x229b2f['id']);
      _0x33276f['push'](_0xc2bf1f['hitlj'](_0xe79571, _0x3f9e1e ? 'Unpin messag' + 'e': 'Pin message', _0x3f9e1e ? 'pin-off': 'pin', () => _0x548e68(_0x229b2f['id'], !_0x3f9e1e)));
    }
    return _0x581f5c && _0x229b2f['user_id'] !== _0x581f5c['id'] && _0x33276f['push'](_0xe79571('Report', 'flag', () => _0x55db47({
      'message': _0x229b2f
    }))), _0x4a924d(_0x229b2f) && _0x33276f['push'](_0xe79571('Delete', 'trash-2', () => _0x16129c(_0x229b2f['id'], _0x545d2a), {
      'danger': !0x0
    })), _0x33276f;
  }
  async function _0x3d8729(_0x2201cf) {
    try {
      let _0x5e51ac = _0xc2bf1f['JHaUP'](_0x2201cf, _0x5dbbb2) ? _0x374d21: 0x0;
      if (!_0x5e51ac) {
        let _0x1549a3 = await(await _0xc2bf1f['VLEZG'](fetch, '/api/chat/me' + 'ssages?chann' + 'el=' + _0x2201cf))['json']()['catch'](() => ({}));
        _0x5e51ac = _0x1549a3['messages']?.[_0x1549a3['messages']['length'] - 0x1]?.['id'] || 0x0;
      }
      if (!_0x5e51ac) return;
      await fetch('/api/chat/re' + 'ad', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'channel': _0x2201cf, 'id': _0x5e51ac
        })
      }), _0x116dc9 && (_0x116dc9['channels'][_0x2201cf] && (_0x116dc9['channels'][_0x2201cf] = {
        'unread': 0x0, 'mentions': 0x0
      }), _0x2201cf in _0x116dc9['dms'] && (_0x116dc9['dms'][_0x2201cf] = 0x0), _0x4d75f4());
    } catch {}
  }
  function _0x575de1(_0x3e007c) {
    let _0x4f2b71 = _0x116dc9?.['channels']?.[_0x3e007c]?.['unread'] || _0x116dc9?.['dms']?.[_0x3e007c], _0x5f205c = [];
    _0x4f2b71 && _0x5f205c['push'](_0xe79571('Mark as read', 'check-check', () => _0x3d8729(_0x3e007c)));
    let _0xaf364b = _0x23f951['get'](_0x3e007c);
    return _0xaf364b && (_0x5f205c['push']({
      'sep': !0x0
    }, ..._0x4cf564(_0xaf364b), {
      'sep': !0x0
    }), _0x5f205c['push'](_0xe79571('Remove\x20from\x20' + 'sidebar', 'user-minus', () => _0x4b70df(_0x3e007c)))), _0x3330d5?.['can_manage'] && _0x3330d5['channels']['some'](_0x1df8b6 => _0x1df8b6['id'] === _0x3e007c) && _0x5f205c['push'](_0xc2bf1f['hitlj'](_0xe79571, 'Edit channel', 'settings', () => _0x5dcd5f({
      'mode': 'edit-channel', 'id': _0x3e007c
    }))), _0x5f205c;
  }
  function _0x3466b8(_0x5ab1e8) {
    let _0xad462b = _0x5ab1e8['target'];
    if (_0xad462b['closest']('textarea,\x20in' + 'put, select,' + ' [contentedi' + 'table="true"' + ']')) return null;
    let _0x5192ea = _0xad462b['closest']('.call-tile[d' + 'ata-user]');
    if (_0x5192ea) {
      let _0x597b52 = Number(_0x5192ea['dataset']['user']), _0xa8e0ff = _0xa37f83['find'](_0x295879 => _0x295879['id'] === _0x597b52);
      return _0xa8e0ff ? _0x4cf564(_0xa8e0ff): null;
    }
    let _0x3fb3e3 = _0xad462b['closest']('.member-row[' + 'data-uid]'), _0x121b47 = _0xad462b['closest']('.msg[data-id' + ']'), _0x28bca7 = !!_0x3330d5?.['can_manage'];
    if (_0x3fb3e3) {
      let _0x330a6f = _0xa37f83['find'](_0x1eb93b => _0x1eb93b['id'] === Number(_0x3fb3e3['dataset']['uid']));
      return _0x330a6f ? _0x4cf564(_0x330a6f): null;
    }
    if (_0x121b47?.['classList']['contains']('msg-note') && !_0xad462b['closest']('.msg-name')) return null;
    if (_0x121b47 && !_0x121b47['classList']['contains']('msg-pending')) {
      let _0x34f9a3 = _0x121b47['_msg'];
      if (_0x34f9a3['user_id'] && _0xad462b['closest']('.msg-avatar-' + 'btn, .msg-na' + 'me')) return _0x4cf564(_0xa37f83['find'](_0x498c9e => _0x498c9e['id'] === _0x34f9a3['user_id']) || {
        ..._0x34f9a3, 'id': _0x34f9a3['user_id']
      });
      let _0x38fbdc = _0xad462b['closest']('.md-mention[' + 'data-usernam' + 'e]'), _0x509ebe = _0x38fbdc && _0xa37f83['find'](_0x6bad9f => _0x6bad9f['username']['toLowerCase']() === _0x38fbdc['dataset']['username']['toLowerCase']());
      return _0x509ebe ? _0xc2bf1f['VLEZG'](_0x4cf564, _0x509ebe): _0x59759d(_0x121b47, _0x5ab1e8);
    }
    let _0x10adfa = _0xad462b['closest']('.channel-row' + '[data-channe' + 'l]');
    if (_0x10adfa) return _0x575de1(_0x10adfa['dataset']['channel']);
    let _0x4dfe84 = _0xad462b['closest']('.channel-gro' + 'up-label')?.['querySelecto' + 'r']('[data-act="e' + 'dit-category' + '\x22]');
    if (_0x4dfe84 && _0x28bca7) {
      let _0x30e6c9 = _0xc2bf1f['AelLp'](Number, _0x4dfe84['dataset']['id']);
      return[_0xe79571('Create\x20chann' + 'el', 'plus', () => _0x5dcd5f({
        'mode': 'create-chann' + 'el', 'categoryId': _0x30e6c9
      })), _0xe79571('Edit categor' + 'y', 'pencil', () => _0x5dcd5f({
        'mode': 'edit-categor' + 'y', 'id': _0x30e6c9
      }))];
    }
    return _0x28bca7 && _0xad462b['closest']('.chat-sideba' + 'r') && !_0xad462b['closest']('.sidebar-use' + 'r, .voice-pa' + 'nel') ? [_0xe79571('Add\x20category', 'folder-plus', () => _0x5dcd5f({
      'mode': 'create-categ' + 'ory'
    }))]: null;
  }
  _0x15bd9a('chat-room')['addEventList' + 'ener']('contextmenu', _0x308aad => {
    if (_0x308aad['shiftKey']) return;
    let _0x32cef6 = _0x3466b8(_0x308aad);
    if (!_0x32cef6 || !_0x32cef6['some'](_0x432ee0 => !_0x432ee0['sep'])) {
      _0x1e40df();
      return;
    }
    _0x308aad['preventDefau' + 'lt'](), _0x4c9e61(_0x308aad['clientX'], _0x308aad['clientY'], _0x32cef6);
  }), ((() => {
    const _0x5be0c6 = {
      'wyBEy': function(_0x306d7d) {
        return _0x306d7d();
      }
    };
    let _0xdf9ef4 = _0x15bd9a('chat-room'), _0x373ca9 = 0x0, _0x529f48 = null, _0xbf868a = !0x1, _0x456436 = () => {
      clearTimeout(_0x373ca9), _0x373ca9 = 0x0;
    };
    _0xdf9ef4['addEventList' + 'ener']('touchstart', _0x5b1ea1 => {
      if (_0xc2bf1f['Vschg'](_0x456436), _0xbf868a = !0x1, _0xc2bf1f['XzCwb'](_0x5b1ea1['touches']['length'], 0x1)) return;
      let {
        clientX: _0x5db1bc, clientY: _0x5c8c66
      }
      = _0x5b1ea1['touches'][0x0], _0x3c8d3d = _0x5b1ea1['target'];
      _0x529f48 = {
        'clientX': _0x5db1bc, 'clientY': _0x5c8c66
      }, _0x373ca9 = _0xc2bf1f['sMOWd'](setTimeout, () => {
        if (_0x373ca9 = 0x0, !_0x3c8d3d['isConnected']) return;
        let _0x2dff59 = _0x3466b8({
          'target': _0x3c8d3d, 'clientX': _0x5db1bc, 'clientY': _0x5c8c66
        });
        _0x2dff59 && _0x2dff59['some'](_0x25ceb2 => !_0x25ceb2['sep']) && (_0xbf868a = !0x0, _0x4c9e61(_0x5db1bc, _0x5c8c66, _0x2dff59));
      }, 0x226);
    }, {
      'passive': !0x0
    }), _0xdf9ef4['addEventList' + 'ener']('touchmove', _0x300cf5 => {
      let _0x436176 = _0x300cf5['touches'][0x0];
      _0x373ca9 && _0x529f48 && Math['hypot'](_0x436176['clientX'] - _0x529f48['clientX'], _0x436176['clientY'] - _0x529f48['clientY']) > 0xa && _0x456436();
    }, {
      'passive': !0x0
    }), _0xdf9ef4['addEventList' + 'ener']('touchcancel', _0x456436), _0xdf9ef4['addEventList' + 'ener']('contextmenu', _0x456436, !0x0), _0xdf9ef4['addEventList' + 'ener']('touchend', _0x3a2457 => {
      _0x5be0c6['wyBEy'](_0x456436), _0xbf868a && (_0xbf868a = !0x1, _0x3a2457['cancelable'] && _0x3a2457['preventDefau' + 'lt']());
    });
  })()), Qe(_0x15bd9a('chat-room'), {
    'replyable': _0x315fa7 => !!_0x315fa7['_msg']?.['id'] && !_0x315fa7['classList']['contains']('msg-note') && !_0x315fa7['classList']['contains']('msg-pending') && _0x37b0a4(_0x5dbbb2), 'reply': _0x2503c5 => _0x57b077(_0x2503c5['_msg'])
  });
  let _0x17aa0e = _0x15bd9a('profile-moda' + 'l'), _0x6fb25f = _0x15bd9a('profile-clos' + 'e'), _0xb71a33 = _0x15bd9a('profile-bann' + 'er'), _0xd910d8 = _0x15bd9a('profile-avat' + 'ar'), _0x4dae0c = _0x15bd9a('profile-disp' + 'lay-name'), _0x5d3ef3 = _0xc2bf1f['PygOY'](_0x15bd9a, 'profile-user' + 'name'), _0x5d6e4b = _0xc2bf1f['QJFIQ'](_0x15bd9a, 'profile-bio'), _0x4c98c0 = _0x15bd9a('profile-frie' + 'nd-btn'), _0x414c38 = _0x15bd9a('profile-mess' + 'age-btn');
  _0x414c38['addEventList' + 'ener']('click', () => {
    _0x386745 && _0x279fd0(_0x386745);
  });
  let _0x5f4065 = _0x15bd9a('profile-role' + 's'), _0x1c144a = _0x15bd9a('profile-role' + '-pills'), _0x129a25 = _0x15bd9a('profile-role' + '-menu'), _0x36738e = _0xc2bf1f['QvgCn'](_0x15bd9a, 'profile-role' + '-menu-search'), _0x38e5bf = _0x15bd9a('profile-role' + '-menu-list'), _0x5aa952 = _0x15bd9a('profile-erro' + 'r'), _0x5d6388 = _0x15bd9a('profile-mess' + 'age-count'), _0x4f23a9 = _0x15bd9a('profile-join' + 'ed-date'), _0x1df0bb = _0x15bd9a('profile-effe' + 'ct'), _0x205afe = _0x5e9269(_0x17aa0e), _0x54f678 = null, _0x386745 = null, _0x410a43 = 0x0;
  function _0x2ea097(_0xbb358e) {
    _0x5aa952['textContent'] = _0xbb358e || '', _0x5aa952['hidden'] = !_0xbb358e, _0xbb358e && _0x5ab2c4['classList']['remove']('is-loading');
  }
  async function _0x7d23b4() {
    if (_0x54f678) return _0x54f678;
    try {
      let _0x120598 = await fetch('/api/chat/ro' + 'les');
      return _0x120598['ok'] ? (_0x54f678 = (await _0x120598['json']())['roles'] || [], _0x54f678): [];
    } catch {
      return[];
    }
  }
  function _0x144d60(_0x32e898) {
    return!_0x581f5c || !_0x581f5c['role'] || !_0xc2bf1f['sGCjq'](_0x581f5c['role']['permissions'], 0x2) ? !0x1: _0xc2bf1f['Wiste'](_0x32e898['id'], _0x581f5c['id']) || (_0x32e898['role'] ? _0x32e898['role']['position']: 0x0) < _0x581f5c['role']['position'];
  }
  let _0x2e0757 = _0x12056f => !!(_0x581f5c && _0x581f5c['role'] && _0x12056f['position'] < _0x581f5c['role']['position']), _0x3f0af4 = _0x35b0a3 => _0x2e0757(_0x35b0a3) && !((_0x35b0a3['permissions'] || 0x0) & ~(_0x581f5c['role']['permissions'] || 0x0));
  function _0x3cb372(_0x50590e) {
    let _0x506386 = _0x50590e['color'] || '#99aab5';
    return _0x50590e['color2'] ? 'linear-gradi' + 'ent(90deg,\x20' + _0x506386 + ',\x20' + _0x50590e['color2'] + ',\x20' + _0x506386 + ')': _0x506386;
  }
  function _0x31b8c1(_0x282308, _0x3c3643) {
    let _0x588732 = document['createElemen' + 't']('span');
    _0x588732['className'] = 'role-pill', _0x588732['title'] = _0x282308['name'];
    let _0x3f80dd = document['createElemen' + 't']('span');
    _0x3f80dd['className'] = 'role-pill-do' + 't', _0x3f80dd['style']['background'] = _0x3cb372(_0x282308);
    let _0xe20b31 = document['createElemen' + 't']('span');
    if (_0xe20b31['className'] = 'role-pill-na' + 'me', _0xe20b31['textContent'] = _0x282308['name'], _0x588732['append'](_0x3f80dd, _0xe20b31), _0x3c3643) {
      let _0x5ea57d = document['createElemen' + 't']('button');
      _0x5ea57d['type'] = 'button', _0x5ea57d['className'] = 'role-pill-re' + 'move', _0x5ea57d['dataset']['roleId'] = _0xc2bf1f['ZdfjC'](String, _0x282308['id']), _0x5ea57d['setAttribute']('aria-label', 'Remove\x20' + _0x282308['name']), _0x5ea57d['title'] = 'Remove\x20' + _0x282308['name'], _0x5ea57d['innerHTML'] = '<svg\x20viewBox' + '=\x220\x200\x2024\x2024\x22' + '\x20aria-hidden' + '="true"><pat' + 'h\x20d=\x22M7\x207l10' + ' 10M17 7L7 1' + '7\x22/></svg>', _0x588732['appendChild'](_0x5ea57d), _0x588732['classList']['add']('is-removable');
    }
    return _0x588732;
  }
  let _0x40c353 = null;
  function _0x358404(_0x521ebf) {
    _0x3bb160();
    let _0x447dc6 = _0x521ebf['roles'] && _0x521ebf['roles']['length'] ? _0x521ebf['roles']: _0x521ebf['role'] && _0x521ebf['role']['position'] > 0x0 ? [_0x521ebf['role']]: [], _0x570801 = _0x144d60(_0x521ebf);
    if (_0x1c144a['innerHTML'] = '', _0x447dc6['forEach'](_0x3b37f5 => {
      let _0x4731b7 = _0x31b8c1(_0x3b37f5, _0x570801 && _0xc2bf1f['zkbZT'](_0x2e0757, _0x3b37f5));
      _0x3b37f5['id'] === _0x40c353 && _0x4731b7['classList']['add']('entering'), _0x1c144a['appendChild'](_0x4731b7);
    }), _0x40c353 = null, _0x570801) {
      let _0x48d93a = document['createElemen' + 't']('button');
      _0x48d93a['type'] = 'button', _0x48d93a['className'] = 'role-pill ro' + 'le-pill-add', _0x48d93a['id'] = 'profile-role' + '-add', _0x48d93a['title'] = 'Add role', _0x48d93a['setAttribute']('aria-haspopu' + 'p', 'listbox'), _0x48d93a['innerHTML'] = '<svg viewBox' + '="0 0 24 24"' + '\x20aria-hidden' + '=\x22true\x22><pat' + 'h d="M12 5v1' + '4M5\x2012h14\x22/>' + '</svg>' + (_0x447dc6['length'] ? '': '<span>Add\x20ro' + 'le</span>'), _0x1c144a['appendChild'](_0x48d93a);
    }
    _0x5f4065['hidden'] = !_0x447dc6['length'] && !_0x570801, _0xf3e54f(_0x521ebf);
  }
  let _0x39ebb4 = _0xc2bf1f['DxpSW'](_0x15bd9a, 'profile-plus' + '-role'), _0x209ea1 = _0x15bd9a('profile-plus' + '-role-pills');
  function _0x4e5115(_0x3d713e) {
    let _0x5e7b86 = _0x15bd9a('profile-badg' + 'es'), _0x41a567 = (_0x3d713e['badges'] || [])['filter'](_0x32fcaa => _0x4ed0ab[_0x32fcaa['id']]);
    _0x5e7b86['hidden'] = !_0x41a567['length'], _0x5e7b86['replaceChild' + 'ren'](..._0x41a567['map'](_0x3b43e8 => {
      let _0x413166 = _0x4ed0ab[_0x3b43e8['id']], _0x414ac9 = document['createElemen' + 't']('span');
      return _0x414ac9['className'] = 'profile-badg' + 'e', _0x414ac9['setAttribute']('role', 'listitem'), _0x414ac9['tabIndex'] = 0x0, _0x414ac9['setAttribute']('aria-label', _0x413166(_0x3b43e8['n'])), _0x414ac9['dataset']['tip'] = _0x413166(_0x3b43e8['n']), _0x414ac9['innerHTML'] = _0x2608b9(_0x3b43e8['id']), _0x414ac9;
    }));
  }
  function _0xf3e54f(_0x3c7c89) {
    if (!_0x39ebb4) return;
    let _0x5165bb = _0x3c7c89['custom_role'];
    if (_0x209ea1['innerHTML'] = '', _0x39ebb4['hidden'] = !_0x5165bb, !_0x5165bb) return;
    let _0x51ac8b = _0x581f5c && _0x581f5c['role'] && _0x581f5c['role']['permissions'] & 0x22 && _0x3c7c89['id'] !== _0x581f5c['id'] && (_0x3c7c89['role'] ? _0x3c7c89['role']['position']: 0x0) < _0x581f5c['role']['position'], _0x38768b = _0x31b8c1({
      'id': 'plus', 'name': _0x5165bb['name'], 'color': _0x5165bb['color'], 'color2': _0x5165bb['color2']
    }, !0x1);
    if (_0x38768b['classList']['add']('role-pill-pl' + 'us'), _0x51ac8b) {
      let _0x3f7050 = document['createElemen' + 't']('button');
      _0x3f7050['type'] = 'button', _0x3f7050['className'] = 'role-pill-re' + 'move', _0x3f7050['setAttribute']('aria-label', 'Reset ' + _0x5165bb['name']), _0x3f7050['title'] = 'Reset\x20this\x20P' + 'lus role (ba' + 'd name or co' + 'lour)', _0x3f7050['innerHTML'] = '<svg\x20viewBox' + '="0 0 24 24"' + ' aria-hidden' + '=\x22true\x22><pat' + 'h\x20d=\x22M7\x207l10' + '\x2010M17\x207L7\x201' + '7"/></svg>', _0x3f7050['addEventList' + 'ener']('click', async() => {
        _0x3f7050['disabled'] = !0x0;
        let _0x268b56 = await fetch('/api/chat/mo' + 'd/users/' + _0x3c7c89['id'] + '/plus-role', {
          'method': 'DELETE'
        })['catch'](() => null);
        _0x268b56 && _0x268b56['ok'] ? (_0x3c7c89['custom_role'] = null, _0xf3e54f(_0x3c7c89)): _0x3f7050['disabled'] = !0x1;
      }), _0x38768b['appendChild'](_0x3f7050), _0x38768b['classList']['add']('is-removable');
    }
    _0x209ea1['appendChild'](_0x38768b);
  }
  let _0x28bc7c = null;
  function _0x3bb160() {
    _0x234e6c(_0x129a25), _0x28bc7c?.['setAttribute']('aria-expande' + 'd', 'false'), _0x28bc7c = null;
  }
  function _0x357f81() {
    if (!_0x28bc7c) return;
    let _0x334c58 = _0x28bc7c['getBoundingC' + 'lientRect'](), _0x8dcdc8 = _0x129a25['offsetWidth'], _0x4fe4cd = _0x129a25['offsetHeight'], _0xa7d192 = Math['min'](_0x334c58['left'], window['innerWidth'] - _0x8dcdc8 - 0x8), _0x402028 = _0x334c58['bottom'] + 0x6;
    _0xc2bf1f['einkU'](_0x402028, _0x4fe4cd) > window['innerHeight'] - 0x8 && (_0x402028 = Math['max'](0x8, _0x334c58['top'] - _0x4fe4cd - 0x6)), _0x129a25['style']['left'] = Math['max'](0x8, _0xa7d192) + 'px', _0x129a25['style']['top'] = _0x402028 + 'px';
  }
  function _0x3b81ef() {
    let _0x52d7c2 = _0x386745;
    if (!_0x52d7c2) return;
    let _0x34fc82 = new Set((_0x52d7c2['roles'] || [])['map'](_0x3f2d23 => _0x3f2d23['id'])), _0x20c6eb = _0x36738e['value']['trim']()['toLowerCase'](), _0x25225f = (_0x54f678 || [])['filter'](_0x3acc1a => _0x3acc1a['position'] > 0x0 && _0x3f0af4(_0x3acc1a) && !_0x34fc82['has'](_0x3acc1a['id']) && (!_0x20c6eb || _0x3acc1a['name']['toLowerCase']()['includes'](_0x20c6eb)));
    _0x38e5bf['innerHTML'] = '', _0x25225f['forEach']((_0x551a36, _0x49cb50) => {
      let _0x375a5f = document['createElemen' + 't']('button');
      _0x375a5f['type'] = 'button', _0x375a5f['className'] = _0xc2bf1f['uPzxN']('mention-opti' + 'on', _0xc2bf1f['ldNdq'](_0x49cb50, 0x0) ? '\x20active': ''), _0x375a5f['setAttribute']('role', 'option'), _0x375a5f['dataset']['roleId'] = _0xc2bf1f['dgtWO'](String, _0x551a36['id']);
      let _0x5f1ae2 = document['createElemen' + 't']('span');
      _0x5f1ae2['className'] = 'role-pill-do' + 't', _0x5f1ae2['style']['background'] = _0x3cb372(_0x551a36);
      let _0x3d65cf = document['createElemen' + 't']('span');
      _0x3d65cf['className'] = 'mention-name', _0x3d65cf['textContent'] = _0x551a36['name'], _0x375a5f['append'](_0x5f1ae2, _0x3d65cf), _0x38e5bf['appendChild'](_0x375a5f);
    }), _0x25225f['length'] || (_0x38e5bf['innerHTML'] = '<div class="' + 'gm-empty\x22>' + (_0x20c6eb ? 'No roles mat' + 'ch.': 'No more role' + 's you can gi' + 've.') + '</div>');
  }
  async function _0x17362f(_0x47af30) {
    _0x28bc7c = _0x47af30, _0x36738e['value'] = '', await _0x7d23b4(), _0x28bc7c === _0x47af30 && (_0x3b81ef(), _0x3faffc(_0x129a25), _0x37b093(), _0x47af30['setAttribute']('aria-expande' + 'd', 'true'), _0x357f81(), matchMedia('(pointer: co' + 'arse)')['matches'] || _0x36738e['focus']());
  }
  async function _0x4248a9(_0x6a0290, _0x1fd7b6) {
    let _0x77900b = _0x386745;
    if (_0x77900b) {
      _0xc2bf1f['zQtbF'](_0x3bb160), _0x2ea097('');
      try {
        let _0xd31c90 = _0x1fd7b6 ? await _0xc2bf1f['VGgoh'](fetch, '/api/chat/us' + 'ers/' + _0x77900b['id'] + '/roles', {
          'method': 'POST', 'headers': {
            'Content-Type': 'application/' + 'json'
          }, 'body': JSON['stringify']({
            'role_id': _0x6a0290
          })
        }): await fetch('/api/chat/us' + 'ers/' + _0x77900b['id'] + '/roles/' + _0x6a0290, {
          'method': 'DELETE'
        }), _0x2523a9 = await _0xd31c90['json']()['catch'](() => ({}));
        if (_0xd31c90['status'] === 0x191) {
          _0x3f41c1();
          return;
        }
        if (!_0xd31c90['ok']) {
          _0x2ea097(_0x2523a9['error'] || 'Could not ch' + 'ange that ro' + 'le.');
          return;
        }
        if (_0x386745 !== _0x77900b) return;
        _0x581f5c && _0x2523a9['user']['id'] === _0x581f5c['id'] && (_0x581f5c = {
          ..._0x581f5c, ..._0x2523a9['user']
        }), _0x1fd7b6 && (_0x40c353 = _0x6a0290);
        let _0x512c5a = _0x44795b && _0x44795b['user']['id'] === _0x77900b['id'] ? {
          'moderation': _0x44795b['moderation'], 'coins': _0x44795b['coins']
        }
        : null;
        _0x29f09b(_0x2523a9['user'], _0x2523a9['friend'], _0x512c5a?.['moderation']), _0x512c5a?.['coins'] && _0x3b0989(_0x2523a9['user'], _0x512c5a['coins']), _0x424df6(_0x2523a9['user']), _0x4ad4a8();
      } catch {
        _0x2ea097('Could not re' + 'ach\x20the\x20serv' + 'er.');
      }
    }
  }
  _0x1c144a['addEventList' + 'ener']('click', _0x243a68 => {
    let _0x4d2cfe = _0x243a68['target']['closest']('.role-pill-r' + 'emove');
    if (_0x4d2cfe) {
      _0xc2bf1f['sbrVM'](_0x4248a9, Number(_0x4d2cfe['dataset']['roleId']), !0x1);
      return;
    }
    let _0x47ff4a = _0x243a68['target']['closest']('.role-pill-a' + 'dd');
    _0x47ff4a && (_0x28bc7c === _0x47ff4a ? _0x3bb160(): _0x17362f(_0x47ff4a));
  }), _0x38e5bf['addEventList' + 'ener']('click', _0x12f0c4 => {
    let _0x326c1d = _0x12f0c4['target']['closest']('.mention-opt' + 'ion');
    _0x326c1d && _0x4248a9(Number(_0x326c1d['dataset']['roleId']), !0x0);
  }), _0x36738e['addEventList' + 'ener']('input', () => {
    _0xc2bf1f['EfLqq'](_0x3b81ef), _0xc2bf1f['jZCTC'](_0x357f81);
  }), _0x36738e['addEventList' + 'ener']('keydown', _0x2de284 => {
    let _0x363d46 = [..._0x38e5bf['querySelecto' + 'rAll']('.mention-opt' + 'ion')], _0x1f6892 = _0x363d46['findIndex'](_0x4739fd => _0x4739fd['classList']['contains']('active'));
    if (_0x2de284['key'] === 'Escape') {
      _0x2de284['preventDefau' + 'lt'](), _0x2de284['stopPropagat' + 'ion'](), _0x3bb160();
      return;
    }
    if (_0x2de284['key'] === 'Enter') {
      _0x2de284['preventDefau' + 'lt'](), _0x363d46[_0x1f6892] && _0x363d46[_0x1f6892]['click']();
      return;
    }
    if (_0x2de284['key'] === 'ArrowDown' || _0x2de284['key'] === 'ArrowUp') {
      if (_0x2de284['preventDefau' + 'lt'](), !_0x363d46['length']) return;
      let _0x1e3ac1 = (_0x1f6892 + (_0x2de284['key'] === 'ArrowDown' ? 0x1: -0x1) + _0x363d46['length']) % _0x363d46['length'];
      _0x363d46['forEach']((_0x3a60a2, _0x362a90) => _0x3a60a2['classList']['toggle']('active', _0x362a90 === _0x1e3ac1)), _0x363d46[_0x1e3ac1]['scrollIntoVi' + 'ew']({
        'block': 'nearest'
      });
    }
  }), _0x38e5bf['addEventList' + 'ener']('mousemove', _0x34670e => {
    let _0x18b381 = _0x34670e['target']['closest']('.mention-opt' + 'ion');
    _0x18b381 && !_0x18b381['classList']['contains']('active') && (_0x38e5bf['querySelecto' + 'rAll']('.active')['forEach'](_0x1e83c1 => _0x1e83c1['classList']['remove']('active')), _0x18b381['classList']['add']('active'));
  }), document['addEventList' + 'ener']('pointerdown', _0x56e272 => {
    !_0x129a25['hidden'] && !_0x129a25['classList']['contains']('popping-out') && !_0x129a25['contains'](_0x56e272['target']) && !_0x56e272['target']['closest']('.role-pill-a' + 'dd') && _0x3bb160();
  }, !0x0), window['addEventList' + 'ener']('resize', _0x357f81), _0x17aa0e['querySelecto' + 'r']('.profile-car' + 'd')['addEventList' + 'ener']('scroll', _0x357f81, {
    'passive': !0x0
  });
  function _0x20114d(_0xae3a4a, _0x657964) {
    let _0x6e7485 = !!(_0x581f5c && _0xae3a4a['id'] === _0x581f5c['id']);
    _0x4c98c0['hidden'] = _0x6e7485, _0x414c38['hidden'] = _0x6e7485 || _0x657964 !== 'friends', _0x15bd9a('profile-repo' + 'rt-btn')['hidden'] = _0x6e7485, _0x15bd9a('profile-gift' + '-btn')['hidden'] = _0x6e7485 || _0xc2bf1f['ahQUQ'](_0x657964, 'friends') || !!_0xae3a4a['bot'], _0x15bd9a('profile-trad' + 'e-btn')['hidden'] = _0x6e7485 || _0xc2bf1f['nXKQt'](_0x657964, 'friends') || !!_0xae3a4a['bot'], !_0x6e7485 && (_0x4c98c0['disabled'] = !0x1, _0x4c98c0['classList']['remove']('is-friends', 'is-pending'), _0x657964 === 'friends' ? (_0x4c98c0['textContent'] = 'Friends', _0x4c98c0['classList']['add']('is-friends'), _0x4c98c0['dataset']['action'] = 'unfriend'): _0x657964 === 'pending_outg' + 'oing' ? (_0x4c98c0['textContent'] = 'Request\x20Sent', _0x4c98c0['classList']['add']('is-pending'), _0x4c98c0['dataset']['action'] = 'cancel'): _0xc2bf1f['MgvHE'](_0x657964, 'pending_inco' + 'ming') ? (_0x4c98c0['textContent'] = 'Accept\x20Frien' + 'd Request', _0x4c98c0['dataset']['action'] = 'accept'): (_0x4c98c0['textContent'] = 'Add Friend', _0x4c98c0['dataset']['action'] = 'request'));
  }
  _0x4c98c0['addEventList' + 'ener']('click', async() => {
    if (!_0x386745) return;
    let _0x32c3ae = _0x4c98c0['dataset']['action'];
    if (_0x32c3ae !== 'unfriend' || window['confirm']('Remove ' + _0x44058f(_0x386745) + ('\x20as\x20a\x20friend' + '?'))) {
      _0x4c98c0['disabled'] = !0x0, _0x2ea097('');
      try {
        let _0x4e4354 = _0x32c3ae === 'unfriend' || _0x32c3ae === 'cancel' ? await fetch('/api/chat/us' + 'ers/' + _0x386745['id'] + '/friend', {
          'method': 'DELETE'
        }): await _0xc2bf1f['reYmK'](fetch, '/api/chat/us' + 'ers/' + _0x386745['id'] + ('/friend-requ' + 'est'), {
          'method': 'POST'
        }), _0x56a287 = await _0x4e4354['json']()['catch'](() => ({}));
        if (_0x4e4354['status'] === 0x191) {
          _0x3f41c1();
          return;
        }
        if (!_0x4e4354['ok']) {
          _0xc2bf1f['enzJu'](_0x2ea097, _0x56a287['error'] || 'Could not up' + 'date\x20that.'), _0x4c98c0['disabled'] = !0x1;
          return;
        }
        _0x20114d(_0x386745, _0x56a287['status']), _0x91d9b5();
      } catch {
        _0xc2bf1f['ZymHa'](_0x2ea097, 'Could not re' + 'ach the serv' + 'er.'), _0x4c98c0['disabled'] = !0x1;
      }
    }
  });
  let _0xc23d8f = {
    'page': _0x15bd9a('profile-modp' + 'age'), 'flags': _0x15bd9a('pm-flags'), 'glance': _0x15bd9a('pm-glance'), 'actions': _0x15bd9a('pm-actions'), 'form': _0xc2bf1f['nbMyC'](_0x15bd9a, 'pm-form'), 'linked': _0x15bd9a('pm-linked'), 'history': _0x15bd9a('pm-history')
  }, _0x14630f = [[0x3c, '1\x20min'], [0x12c, '5 min'], [0x258, '10\x20min'], [0xe10, '1 hour'], [0x15180, '1\x20day'], [0x93a80, '1 week'], [0x0, 'Until\x20remove' + 'd']], _0x64d8ce = [['hour', 'Last hour'], ['day', 'Last 24 hour' + 's'], ['week', 'Last\x207\x20days'], ['all', 'All time']], _0xab0153 = {
    'browser': 'Same browser', 'hardware': 'Device + net' + 'work', 'ip': 'Same\x20IP'
  }, _0x2d236b = {
    'harassment': 'harassment', 'hate': 'hate or slur' + 's', 'nsfw': 'NSFW content', 'spam': 'spam', 'scam': 'a scam', 'self_harm': 'self-harm', 'safety': 'child safety', 'impersonation': 'impersonatio' + 'n', 'other': 'something el' + 'se', 'ban_evasion': 'ban\x20evasion'
  }, _0x45d060 = {
    'name_color': 'Name colour', 'name_font': 'Name font', 'name_effect': 'Name effect', 'title': 'Title', 'title_color': 'Title colour', 'boost': 'Boost', 'bg': 'Background', 'background': 'Background', 'cursor': 'Cursor', 'trail': 'Pet', 'cursor_trail': 'Pet', 'pet': 'Pet', 'effect': 'Profile\x20effe' + 'ct', 'nameplate': 'Nameplate', 'profile_frame': 'Profile fram' + 'e', 'avatar_decoration': 'Decoration', 'profile_effect': 'Profile effe' + 'ct'
  }, _0x44795b = null, _0x5aacda = 0x0;
  function _0x2961bb(_0x1e6130) {
    return!!(_0x581f5c && _0x581f5c['role'] && _0x1e6130 && _0x1e6130['id'] !== _0x581f5c['id'] && _0xc2bf1f['pNSNn'](_0x1e6130['role'] ? _0x1e6130['role']['position']: 0x0, _0x581f5c['role']['position']));
  }
  function _0x3b185c(_0x311b52) {
    let _0x4adeb1 = _0x581f5c?.['role']?.['permissions'] || 0x0, _0x448848 = _0x2961bb(_0x311b52);
    return {
      'moderate': _0x448848 && !!(_0x4adeb1 & 0x20), 'purge': _0x448848 && !!(_0x4adeb1 & 0x1), 'ban': _0x448848 && !!_0xc2bf1f['BVEDZ'](_0x4adeb1, 0x8)
    };
  }
  function _0x2d9eeb(_0x4c1cf6) {
    let _0x5e3358 = Math['max'](0x0, Math['round']((Date['now']() - _0x4c1cf6) / 0xea60));
    if (_0x5e3358 < 0x3c) return _0x5e3358 < 0x1 ? 'just now': _0x5e3358 + 'm\x20ago';
    let _0x5471e1 = Math['round'](_0x5e3358 / 0x3c);
    if (_0x5471e1 < 0x18) return _0x5471e1 + 'h ago';
    let _0x58080d = Math['round'](_0x5471e1 / 0x18);
    return _0x58080d < 0x1e ? _0x58080d + 'd ago': new Date(_0x4c1cf6)['toLocaleDate' + 'String'](void 0x0, {
      'day': 'numeric', 'month': 'short', 'year': 'numeric'
    });
  }
  function _0x567611(_0xdcc970) {
    let _0x13b73c = Number(_0xdcc970) || 0x0, _0x1d190a = _0x14630f['find'](([_0xa6671a]) => _0xa6671a === _0x13b73c);
    return _0x1d190a && _0x13b73c ? _0x1d190a[0x1]: _0x13b73c < 0xe10 ? Math['max'](0x1, Math['round'](_0xc2bf1f['pBznU'](_0x13b73c, 0x3c))) + ' min': _0xc2bf1f['pNSNn'](_0x13b73c, 0x15180) ? Math['round'](_0x13b73c / 0xe10) + ' hours': Math['round'](_0xc2bf1f['znBtU'](_0x13b73c, 0x15180)) + ' days';
  }
  let _0x22442d = _0x583958 => _0x583958['map'](_0x334c4e => '<span class=' + '\x22profile-alt' + '-chip' + (_0x334c4e === 'browser' ? ' is-strong': '') + '\x22>' + (_0xab0153[_0x334c4e] || _0x334c4e) + '</span>')['join']('');
  function _0x4e50c5(_0x5b2e06, _0x26474e) {
    _0x5aacda++;
    let _0x1b9f5b = _0x3b185c(_0x5b2e06);
    return _0x44795b = _0x1b9f5b['moderate'] || _0x1b9f5b['purge'] || _0x1b9f5b['ban'] ? {
      'user': _0x5b2e06, 'perms': _0x1b9f5b, 'moderation': _0x26474e || {
        'timeout': null, 'warnings': []
      }, 'coins': null, 'safety': null, 'history': null, 'open': null, 'duration': 0xe10, 'window': 'hour', 'coinSign': 0x1, 'done': ''
    }
    : null, _0x44795b ? (_0xc23d8f['flags']['innerHTML'] = '', _0xc23d8f['linked']['innerHTML'] = '', _0xc23d8f['history']['innerHTML'] = '', _0xc2bf1f['hSufk'](_0x24c859), !0x0): (Object['values'](_0xc23d8f)['forEach'](_0x4560f4 => {
      _0x4560f4 !== _0xc23d8f['page'] && (_0x4560f4['innerHTML'] = '');
    }), !0x1);
  }
  function _0x3b0989(_0x13f299, _0x4e176a) {
    _0x44795b && _0x44795b['user']['id'] === _0x13f299['id'] && (_0x44795b['coins'] = _0x4e176a || null, _0x13be00());
  }
  async function _0x424df6(_0x5a5093) {
    if (!_0x44795b || _0x44795b['user']['id'] !== _0x5a5093['id']) return;
    let _0x2462b5 = _0x5aacda, _0x19b05c = async _0x3565a3 => {
      try {
        let _0x112a57 = await fetch('/api/chat/us' + 'ers/' + _0x5a5093['id'] + _0x3565a3);
        return _0x112a57['ok'] ? await _0x112a57['json'](): null;
      } catch {
        return null;
      }
    };
    _0x44795b['perms']['ban'] && (_0xc23d8f['linked']['innerHTML'] = '<p\x20class=\x22pm' + '-note">Looki' + 'ng for linke' + 'd accounts…<' + '/p>', _0x19b05c('/alts')['then'](_0x37987e => {
      _0x2462b5 === _0x5aacda && _0x44795b && (_0x44795b['safety'] = _0x37987e, _0x536323(), _0x5721f3(), _0x19c60c());
    })), _0x578f65(_0x2462b5);
  }
  async function _0x578f65(_0x5c9f6b = _0x5aacda) {
    if (_0x44795b) {
      try {
        let _0xb2e2a2 = await fetch('/api/chat/us' + 'ers/' + _0x44795b['user']['id'] + '/history'), _0x5535ea = _0xb2e2a2['ok'] ? await _0xb2e2a2['json'](): null;
        if (_0x5c9f6b !== _0x5aacda || !_0x44795b) return;
        _0x44795b['history'] = _0x5535ea;
      } catch {}_0x379907(), _0x19c60c();
    }
  }
  function _0x24c859() {
    _0x536323(), _0x19c60c(), _0x13be00(), _0x5721f3(), _0x379907();
  }
  function _0xbe1730() {
    let _0x15b21e = _0x44795b?.['moderation']?.['timeout'];
    return _0x15b21e && (_0x15b21e['indefinite'] || _0x15b21e['until'] > Date['now']()) ? _0x15b21e: null;
  }
  function _0x536323() {
    let _0x417eef = _0x44795b?.['safety']?.['flags'] || [];
    _0xc23d8f['flags']['innerHTML'] = _0x417eef['map'](_0x2540e9 => '<div\x20class=\x22' + 'profile-flag' + '">\n        <' + 'i data-lucid' + 'e="shield-al' + 'ert\x22></i>\x0a\x20\x20' + '\x20\x20\x20\x20\x20\x20<div\x20c' + 'lass="profil' + 'e-flag-text"' + '>\n          ' + '<strong>Like' + 'ly alt of ' + _0x2b7ff1(_0x2540e9['banned_usern' + 'ame'] || 'a banned acc' + 'ount') + ('</strong>\x0a\x20\x20' + '        <spa' + 'n>') + (_0x2540e9['signal'] === 'device' ? 'Used\x20a\x20banne' + 'd browser, s' + 'o\x20they\x20were\x20' + 'signed out': 'Same device ' + 'on\x20the\x20same\x20' + 'network\x20as\x20t' + 'he banned ac' + 'count') + ' · ' + _0x2d9eeb(_0x2540e9['at']) + ('</span>\x0a\x20\x20\x20\x20' + '    </div>\n ' + '       <butt' + 'on\x20type=\x22but' + 'ton\x22\x20class=\x22' + 'pm-link" dat' + 'a-pm="clear-' + 'flags">Dismi' + 'ss</button>\n' + '      </div>'))['join'](''), _0x37b093();
  }
  function _0x19c60c() {
    if (!_0x44795b) return;
    let _0x4ebcc8 = _0x44795b['history']?.['counts'] || {}, _0x210021 = Math['max'](_0x4ebcc8['warnings'] || 0x0, (_0x44795b['moderation']['warnings'] || [])['length']), _0x585533 = _0x44795b['safety'] ? (_0x44795b['safety']['alts'] || [])['length']: null, _0x654519 = [[_0x210021, _0x210021 === 0x1 ? 'warning': 'warnings'], [_0x4ebcc8['timeouts'] ?? '–', _0x4ebcc8['timeouts'] === 0x1 ? 'timeout': 'timeouts'], [_0x4ebcc8['reports'] ?? '–', _0xc2bf1f['GPTJm'](_0x4ebcc8['reports'], 0x1) ? 'report': 'reports', _0x4ebcc8['open_reports'] ? _0x4ebcc8['open_reports'] + '\x20open': '']];
    _0x44795b['perms']['ban'] && _0x654519['push']([_0x585533 ?? '–', 'linked']);
    let _0x4ba441 = _0xbe1730(), _0x569390 = _0x44795b['history']?.['frozen'], _0x3cf192 = _0x569390 ? '<div\x20class=\x22' + 'profile-flag' + '">\n        <' + 'i data-lucid' + 'e=\x22shield-of' + 'f"></i>\n    ' + '\x20\x20\x20\x20<div\x20cla' + 'ss="profile-' + 'flag-text"><' + 'strong>Moder' + 'ation paused' + '</strong><sp' + 'an>' + _0x2b7ff1(_0x569390['reason'] || 'Too many act' + 'ions at once') + '\x20·\x20' + _0x2d9eeb(_0x569390['at']) + ('</span></div' + '>\n        ') + (_0x44795b['history']['can_unfreeze'] ? '<button\x20type' + '=\x22button\x22\x20cl' + 'ass=\x22pm-link' + '" data-pm="u' + 'nfreeze">Tur' + 'n back on</b' + 'utton>': '') + ('\n      </div' + '>'): '';
    _0xc23d8f['glance']['innerHTML'] = _0x3cf192 + ('<div class="' + 'pm-stats\x22>') + _0x654519['map'](([_0x43f647, _0x195fb3, _0x3abe5b]) => '<div\x20class=\x22' + 'pm-stat">\n  ' + '\x20\x20\x20\x20\x20\x20<span\x20' + 'class="pm-st' + 'at-n">' + _0x43f647 + ('</span><span' + '\x20class=\x22pm-s' + 'tat-l">') + _0x195fb3 + '</span>' + (_0x3abe5b ? '<span class=' + '"pm-stat-sub' + '\x22>' + _0x3abe5b + '</span>': '') + '</div>')['join']('') + ('</div>\n     ' + '\x20') + (_0x4ba441 ? '<div class="' + 'pm-live">\n  ' + '      <i dat' + 'a-lucide="cl' + 'ock"></i>\n  ' + '      <span>' + (_0x4ba441['indefinite'] ? '<strong>Mute' + 'd</strong> u' + 'ntil someone' + ' removes it': '<strong>Time' + 'd\x20out</stron' + 'g> until ' + _0x2c15c9(_0x4ba441['until'])) + (_0x4ba441['reason'] ? '<em>“' + _0x2b7ff1(_0x4ba441['reason']) + '”</em>': '') + ('</span>\x0a\x20\x20\x20\x20' + '    ') + (_0x44795b['perms']['moderate'] ? '<button type' + '=\x22button\x22\x20cl' + 'ass=\x22pm-link' + '" data-pm="u' + 'ntimeout">Re' + 'move</button' + '>': '') + ('\x0a\x20\x20\x20\x20\x20\x20</div' + '>'): ''), _0x37b093();
  }
  function _0x2f43f6() {
    let _0x720ed0 = _0x44795b['user'], _0x1275d9 = _0x44795b['perms'], _0x326c88 = _0xbe1730();
    return[{
      'key': 'warn', 'icon': 'triangle-ale' + 'rt', 'label': 'Warn', 'show': _0x1275d9['moderate']
    }, {
      'key': 'timeout', 'icon': 'clock', 'label': _0x326c88 ? 'Change timeo' + 'ut': 'Time out', 'show': _0x1275d9['moderate']
    }, {
      'key': 'purge', 'icon': 'trash-2', 'label': 'Delete\x20messa' + 'ges', 'show': _0x1275d9['purge']
    }, {
      'key': 'coins', 'icon': 'coins', 'label': 'Coins', 'show': !!_0x44795b['coins']
    }, {
      'key': 'items', 'icon': 'package', 'label': 'Items', 'show': _0x1275d9['ban']
    }, {
      'key': 'photo', 'icon': 'image-off', 'label': 'Remove photo', 'show': _0x1275d9['moderate'] && !!(_0x720ed0['avatar_image'] || _0x720ed0['banner_image'])
    }, {
      'key': 'connections', 'icon': 'unlink', 'label': 'Remove links', 'show': _0x1275d9['moderate'] && !!(_0x720ed0['connections'] || [])['length']
    }, {
      'key': 'ban', 'icon': 'ban', 'label': 'Ban', 'show': _0x1275d9['ban'], 'danger': !0x0
    }]['filter'](_0x51cd1c => _0x51cd1c['show']);
  }
  function _0x13be00() {
    if (!_0x44795b) return;
    let _0x40e4f6 = _0x2f43f6();
    _0x44795b['open'] && !_0x40e4f6['some'](_0x42db0b => _0x42db0b['key'] === _0x44795b['open']) && (_0x44795b['open'] = null), _0xc23d8f['actions']['innerHTML'] = _0x40e4f6['map'](_0x94d512 => '<button type' + '="button" cl' + 'ass="pm-acti' + 'on' + (_0x94d512['danger'] ? ' is-danger': '') + ('" data-pm-ac' + 'tion="') + _0x94d512['key'] + ('" aria-press' + 'ed="') + (_0x44795b['open'] === _0x94d512['key']) + ('\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<' + 'i\x20data-lucid' + 'e="') + _0x94d512['icon'] + '"></i><span>' + _0x94d512['label'] + ('</span></but' + 'ton>'))['join'](''), _0xc23d8f['actions']['classList']['toggle']('is-odd', _0xc2bf1f['ZXuxK'](_0x40e4f6['length'], 0x2) == 0x1), _0x196ef4();
  }
  function _0x196ef4() {
    let _0x1064a1 = _0x44795b?.['open'];
    if (_0xc23d8f['form']['classList']['toggle']('is-flash', !_0x1064a1), !_0x1064a1) {
      _0xc23d8f['form']['hidden'] = !_0x44795b?.['done'], _0xc23d8f['form']['innerHTML'] = _0x44795b?.['done'] ? '<p\x20class=\x22pm' + '-done"><i da' + 'ta-lucide="c' + 'heck\x22></i>\x20' + _0x2b7ff1(_0x44795b['done']) + '</p>': '', _0x37b093();
      return;
    }
    _0xc23d8f['form']['hidden'] = !0x1;
    let _0x4508b5 = _0x2b7ff1(_0x44058f(_0x44795b['user'])), _0x466286 = (_0x5c14c7, _0x2bbee6, _0x245fc3) => '<div class="' + 'pm-chips" ro' + 'le="radiogro' + 'up">' + _0x2bbee6['map'](([_0x79fc8f, _0x3dd620]) => '<button type' + '="button" cl' + 'ass="pm-chip' + '" role="radi' + 'o" data-pick' + '=\x22' + _0x5c14c7 + ('" data-value' + '=\x22') + _0x79fc8f + ('\x22\x20aria-check' + 'ed="') + (String(_0x79fc8f) === String(_0x245fc3)) + '\x22>' + _0x3dd620 + '</button>')['join']('') + '</div>', _0x3e00b6 = '';
    if (_0xc2bf1f['voGBR'](_0x1064a1, 'warn')) {
      let _0x4366c6 = (_0x44795b['moderation']['warnings'] || [])[0x0];
      _0x3e00b6 = '<p class="pm' + '-help\x22>' + _0x4508b5 + (' sees this t' + 'he next time' + ' they open c' + 'hat\x20and\x20has\x20' + 'to\x20acknowled' + 'ge it.</p>\n ' + '\x20\x20\x20\x20\x20\x20\x20<text' + 'area class="' + 'pm-input" id' + '="pm-text" r' + 'ows="3" maxl' + 'ength=\x22300\x22\x20' + 'placeholder=' + '\x22What\x20did\x20th' + 'ey do?"></te' + 'xtarea>\x0a\x20\x20\x20\x20' + '    ') + (_0x4366c6 ? '<p class="pm' + '-note">Last ' + 'warning ' + _0x2d9eeb(_0x4366c6['created_at']) + (_0x4366c6['by_username'] ? ' by ' + _0x2b7ff1(_0x4366c6['by_username']): '') + ': “' + _0x2b7ff1(_0x4366c6['reason']) + '”</p>': '') + ('\n        <bu' + 'tton type="b' + 'utton" class' + '="pm-go" dat' + 'a-pm="go" di' + 'sabled>Send ' + 'warning</but' + 'ton>');
    } else {
      if (_0x1064a1 === 'timeout') {
        let _0x571b26 = _0xbe1730();
        _0x3e00b6 = _0x466286('duration', _0x14630f, _0x44795b['duration']) + ('\x0a\x20\x20\x20\x20\x20\x20\x20\x20<in' + 'put class="p' + 'm-input" id=' + '"pm-text" ma' + 'xlength="300' + '" autocomple' + 'te="off" pla' + 'ceholder=\x22Re' + 'ason (they’l' + 'l\x20see\x20this)\x22' + '>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<p' + ' class="pm-h' + 'elp\x22>They\x20ca' + 'n\x20still\x20read' + ' chat, but c' + 'an’t send me' + 'ssages, edit' + ' or react ') + (_0x44795b['duration'] ? 'until it end' + 's': 'until\x20someon' + 'e\x20removes\x20it') + '.' + (_0x571b26 ? ' This replac' + 'es their cur' + 'rent timeout' + '.': '') + ('</p>\x0a\x20\x20\x20\x20\x20\x20\x20' + ' <button typ' + 'e="button" c' + 'lass="pm-go"' + '\x20data-pm=\x22go' + '\x22>') + (_0x44795b['duration'] ? 'Time out for' + '\x20' + _0x567611(_0x44795b['duration']): 'Mute until r' + 'emoved') + '</button>';
      } else {
        if (_0x1064a1 === 'purge') {
          let _0x12f061 = _0x64d8ce['find'](([_0x8d2a83]) => _0x8d2a83 === _0x44795b['window'])[0x1]['toLowerCase']();
          _0x3e00b6 = _0x466286('window', _0x64d8ce, _0x44795b['window']) + ('\x0a\x20\x20\x20\x20\x20\x20\x20\x20<p\x20' + 'class="pm-he' + 'lp">Deletes ' + 'what\x20') + _0x4508b5 + (' sent in eve' + 'ry\x20channel\x20a' + 'nd DM. This ' + 'can’t be und' + 'one.</p>\x0a\x20\x20\x20' + '\x20\x20\x20\x20\x20<button' + ' type="butto' + 'n" class="pm' + '-go\x20is-dange' + 'r" data-pm="' + 'go">') + (_0xc2bf1f['AUZPF'](_0x44795b['window'], 'all') ? 'Delete all t' + 'heir message' + 's': 'Delete\x20messa' + 'ges from the' + '\x20' + _0x12f061) + '</button>';
        } else {
          if (_0x1064a1 === 'coins') {
            let _0x1adccf = _0x44795b['coins'], _0x2f415c = Math['floor'](Number(_0x15bd9a('pm-amount')?.['value'] || 0x0));
            _0x3e00b6 = '<p class="pm' + '-help">' + (_0x1adccf['unlimited'] ? _0x4508b5 + (' has <strong' + '>unlimited</' + 'strong> coin' + 's.'): _0x4508b5 + ('\x20has\x20<strong' + '>') + Number(_0x1adccf['balance'] || 0x0)['toLocaleStri' + 'ng']() + ('</strong> co' + 'in') + (_0x1adccf['balance'] === 0x1 ? '': 's') + '.') + ('</p>\n       ' + '\x20') + _0xc2bf1f['ffFUr'](_0x466286, 'coinSign', [[0x1, 'Give'], [-0x1, 'Take']], _0x44795b['coinSign']) + ('\n        <di' + 'v class="pm-' + 'row">\n      ' + '\x20\x20\x20\x20<input\x20c' + 'lass=\x22pm-inp' + 'ut pm-amount' + '" id="pm-amo' + 'unt\x22\x20type=\x22n' + 'umber\x22\x20min=\x22' + '1" max="1000' + '00\x22\x20step=\x221\x22' + ' inputmode="' + 'numeric" pla' + 'ceholder=\x22Am' + 'ount" value=' + '\x22') + (_0x2f415c > 0x0 ? _0x2f415c: '') + ('\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20' + '\x20') + (_0x44795b['coinSign'] < 0x0 && _0x1adccf['balance'] && !_0x1adccf['unlimited'] ? '<button type' + '="button" cl' + 'ass=\x22pm-link' + '" data-pm="t' + 'ake-all">All' + '\x20' + Number(_0x1adccf['balance'])['toLocaleStri' + 'ng']() + '</button>': '') + ('\n        </d' + 'iv>\x0a\x20\x20\x20\x20\x20\x20\x20\x20' + '<input\x20class' + '="pm-input" ' + 'id=\x22pm-text\x22' + '\x20maxlength=\x22' + '200\x22\x20autocom' + 'plete="off" ' + 'placeholder=' + '"Reason (sho' + 'ws\x20in\x20their\x20' + 'coin\x20history' + ')">\n        ') + (_0x44795b['coinSign'] > 0x0 && _0xc2bf1f['LMxra'](_0x581f5c?.['role']?.['position'] || 0x0, 0x5a) ? '<p class="pm' + '-note\x22>Staff' + ' can give up' + ' to 10,000 c' + 'oins\x20a\x20day\x20i' + 'n\x20total,\x20and' + ' never to th' + 'emselves or ' + 'their\x20own\x20al' + 'ts.</p>': '') + ('\n        <bu' + 'tton type="b' + 'utton\x22\x20class' + '="pm-go') + (_0x44795b['coinSign'] < 0x0 ? ' is-danger': '') + ('\x22\x20data-pm=\x22g' + 'o\x22\x20disabled>') + (_0xc2bf1f['prItn'](_0x44795b['coinSign'], 0x0) ? 'Take coins': 'Give\x20coins') + '</button>';
          } else {
            if (_0xc2bf1f['tnxMx'](_0x1064a1, 'items')) {
              let _0x443de2 = _0x44795b['items'];
              _0x3e00b6 = '<p class="pm' + '-help\x22>Takes' + '\x20an\x20item\x20awa' + 'y from ' + _0x4508b5 + ('. Anything t' + 'hey’re\x20weari' + 'ng\x20from\x20it\x20c' + 'omes off. Co' + 'ins aren’t r' + 'efunded.</p>' + '\x0a\x20\x20\x20\x20\x20\x20\x20\x20<in' + 'put class="p' + 'm-input\x22\x20id=' + '"pm-text" ma' + 'xlength=\x22200' + '" autocomple' + 'te="off" pla' + 'ceholder=\x22Re' + 'ason (staff ' + 'only)\x22>\x0a\x20\x20\x20\x20' + '    ') + (_0x443de2 ? _0x443de2['length'] ? '<div class="' + 'pm-items\x22>' + _0x443de2['map'](_0x1a0eca => '<div class="' + 'pm-item\x22>\x0a\x20\x20' + '\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<s' + 'pan class="p' + 'm-item-text"' + '><span class' + '="pm-item-na' + 'me">' + _0x2b7ff1(String(_0x1a0eca['name'] || _0x1a0eca['item_id'])) + (_0x1a0eca['qty'] > 0x1 ? '\x20×' + _0x1a0eca['qty']: '') + ('</span>\x0a\x20\x20\x20\x20' + '          <s' + 'pan class="p' + 'm-item-sub\x22>') + [_0x1a0eca['worn'] ? 'Wearing': '', _0x1a0eca['earned'] ? 'Earned': _0x1a0eca['price'] ? Number(_0x1a0eca['price'])['toLocaleStri' + 'ng']() + '\x20coins': '', _0x45d060[_0x1a0eca['category']] || _0x1a0eca['category'] || '']['filter'](Boolean)['map'](_0x2b7ff1)['join'](' · ') + ('</span></spa' + 'n>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20' + '\x20\x20\x20<button\x20t' + 'ype="button"' + '\x20class=\x22pm-i' + 'tem-remove\x22\x20' + 'data-pm="rem' + 'ove-item\x22\x20da' + 'ta-item="') + _0x2b7ff1(_0x1a0eca['item_id']) + ('">Remove</bu' + 'tton>\x0a\x20\x20\x20\x20\x20\x20' + '    </div>'))['join']('') + '</div>': '<p class="pm' + '-note\x22>They\x20' + 'don’t own an' + 'y items.</p>': '<p class="pm' + '-note">Loadi' + 'ng\x20their\x20ite' + 'ms…</p>'), !_0x443de2 && !_0x44795b['itemsLoading'] && _0x2532db();
            } else {
              if (_0x1064a1 === 'photo') _0x3e00b6 = '<p class="pm' + '-help\x22>Remov' + 'es ' + _0x4508b5 + ('’s\x20uploaded\x20' + 'profile pict' + 'ure and bann' + 'er image. Th' + 'ey can uploa' + 'd new ones.<' + '/p>\n        ' + '<button\x20type' + '="button" cl' + 'ass="pm-go i' + 's-danger" da' + 'ta-pm=\x22go\x22>R' + 'emove photo ' + 'and banner</' + 'button>');
              else {
                if (_0x1064a1 === 'connections') _0x3e00b6 = '<p class="pm' + '-help\x22>Remov' + 'es every con' + 'nection on ' + _0x4508b5 + ('’s profile, ' + 'for imperson' + 'ation or abu' + 'sive links. ' + 'They can add' + '\x20them\x20again.' + '</p>\n       ' + '\x20<button\x20typ' + 'e=\x22button\x22\x20c' + 'lass="pm-go ' + 'is-danger\x22\x20d' + 'ata-pm="go">' + 'Remove all c' + 'onnections</' + 'button>');
                else {
                  if (_0xc2bf1f['VEEcG'](_0x1064a1, 'ban')) {
                    let _0x14980d = _0x44795b['safety'] || {}, _0x1fd9c9 = _0x14980d['seen']?.['browsers'] || 0x0, _0x4545bb = (_0x14980d['alts'] || [])['filter'](_0xcaf992 => !_0xcaf992['banned'] && _0xcaf992['can_ban']), _0x5da850 = _0x14980d['ip_share'] || 0x0;
                    _0x3e00b6 = '<p\x20class=\x22pm' + '-help">Delet' + 'es\x20' + _0x4508b5 + ('’s\x20account\x20a' + 'nd signs the' + 'm out. ') + (_0x1fd9c9 > 0x1 ? 'All ' + _0x1fd9c9 + (' browsers th' + 'ey’ve used'): 'Their browse' + 'r') + ('\x20can’t\x20sign\x20' + 'in or make a' + 'ccounts agai' + 'n. A saved c' + 'opy\x20is\x20kept,' + ' so the ban ' + 'can be undon' + 'e from Admin' + ' → Bans.</p>' + '\n        <in' + 'put\x20class=\x22p' + 'm-input\x22\x20id=' + '"pm-text" ma' + 'xlength=\x22200' + '" autocomple' + 'te="off" pla' + 'ceholder="Wh' + 'y\x20are\x20you\x20ba' + 'nning them? ' + '(required, s' + 'taff only)">' + '\n        ') + (_0x4545bb['length'] ? '<div class="' + 'pm-checks\x22><' + 'span\x20class=\x22' + 'pm-sub">Also' + ' ban their l' + 'inked\x20accoun' + 'ts</span>' + _0x4545bb['map'](_0x236166 => '<label class' + '="pm-check">' + '\n           ' + ' <input type' + '="checkbox" ' + 'value="' + _0x236166['user']['id'] + '\x22' + (_0x236166['signals']['includes']('browser') ? ' checked': '') + ('>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + '  <span clas' + 's=\x22pm-check-' + 'name">') + _0x2b7ff1(_0x44058f(_0x236166['user'])) + ('</span>\n    ' + '        <spa' + 'n class="pro' + 'file-alt-chi' + 'ps">') + _0x22442d(_0x236166['signals']) + ('</span>\n    ' + '\x20\x20\x20\x20\x20\x20</labe' + 'l>'))['join']('') + '</div>': '') + '\n        ' + (_0x14980d['can_ip'] ? '<label\x20class' + '=\x22pm-check\x20p' + 'm-check-ip\x22>' + '<input type=' + '"checkbox" i' + 'd="pm-ip">\n ' + '           <' + 'span>Also\x20ba' + 'n their IP' + (_0x5da850 > 0x1 ? '.\x20' + _0x5da850 + ('\x20accounts\x20us' + 'e it (probab' + 'ly a school ' + 'or\x20household' + '), and new a' + 'ccounts from' + ' there will ' + 'be blocked.'): '.') + ('</span></lab' + 'el>'): '') + ('\n        <bu' + 'tton type="b' + 'utton" class' + '="pm-go is-d' + 'anger" data-' + 'pm=\x22go\x22></bu' + 'tton>');
                  }
                }
              }
            }
          }
        }
      }
    }
    _0xc23d8f['form']['innerHTML'] = '' + _0x3e00b6 + (_0x44795b['done'] ? '<p class="pm' + '-done"><i da' + 'ta-lucide="c' + 'heck"></i> ' + _0xc2bf1f['NWnXN'](_0x2b7ff1, _0x44795b['done']) + '</p>': '') + ('<p class="pm' + '-error" id="' + 'pm-error" hi' + 'dden></p>'), _0x85d444(), _0x37b093();
  }
  function _0x85d444() {
    let _0x23b3c1 = _0xc23d8f['form']['querySelecto' + 'r']('[data-pm="go' + '\x22]');
    if (!_0x23b3c1 || !_0x44795b) return;
    let _0x58623b = (_0x15bd9a('pm-text')?.['value'] || '')['trim']();
    if (_0x44795b['open'] === 'warn' && (_0x23b3c1['disabled'] = !_0x58623b), _0x44795b['open'] === 'coins') {
      let _0x41505e = Math['floor'](Number(_0x15bd9a('pm-amount')?.['value'] || 0x0));
      _0x23b3c1['disabled'] = !(_0x41505e > 0x0) || !_0x58623b, _0x23b3c1['textContent'] = ((_0x44795b['coinSign'] < 0x0 ? 'Take': 'Give') + '\x20' + (_0x41505e > 0x0 ? _0x41505e['toLocaleStri' + 'ng'](): '') + ' coin' + (_0x41505e === 0x1 ? '': 's'))['replace']('\x20\x20', '\x20');
    }
    if (_0x44795b['open'] === 'ban') {
      _0x23b3c1['disabled'] = _0x58623b['length'] < 0x3;
      let _0x267be0 = 0x1 + _0xc23d8f['form']['querySelecto' + 'rAll']('.pm-checks\x20i' + 'nput:checked')['length'];
      _0x23b3c1['innerHTML'] = '<i\x20data-luci' + 'de="ban"></i' + '>\x20' + (_0x267be0 === 0x1 ? 'Ban\x20' + _0x2b7ff1(_0x44058f(_0x44795b['user'])): 'Ban ' + _0x267be0 + ' accounts'), _0x37b093();
    }
  }
  function _0x5e40dd(_0x465f9) {
    let _0xa11b75 = _0xc2bf1f['srteg'](_0x15bd9a, 'pm-error');
    if (!_0xa11b75) {
      _0xc2bf1f['YOpbg'](_0x2ea097, _0x465f9);
      return;
    }
    _0xa11b75['textContent'] = _0x465f9 || '', _0xa11b75['hidden'] = !_0x465f9;
  }
  async function _0x340298(_0x181af2, _0x5227f7, _0x157a4d) {
    let _0x190383 = await fetch(_0x181af2['startsWith']('/api/') ? _0x181af2: '/api/chat/us' + 'ers/' + _0x44795b['user']['id'] + _0x181af2, {
      'method': _0x5227f7, 'headers': {
        'Content-Type': 'application/' + 'json'
      }, 'body': _0x157a4d ? JSON['stringify'](_0x157a4d): void 0x0
    }), _0x5063fd = await _0x190383['json']()['catch'](() => ({}));
    if (_0x190383['status'] === 0x191) throw _0x3f41c1(), Error('signed\x20out');
    if (!_0x190383['ok']) {
      let _0x19475b = Error(_0x5063fd['error'] || 'That didn’t ' + 'work.');
      throw _0x19475b['data'] = _0x5063fd, _0x19475b;
    }
    return _0x5063fd;
  }
  async function _0x99e5d1(_0x401ef5) {
    if (!_0x44795b) return;
    let _0x5dd680 = _0x44795b['open'], _0x1d2643 = (_0x15bd9a('pm-text')?.['value'] || '')['trim'](), _0x1d1bcc = _0x44795b['user'];
    _0x5e40dd(''), _0x401ef5['disabled'] = !0x0;
    try {
      if (_0x5dd680 === 'warn') {
        let _0x81c70a = await _0xc2bf1f['hitlj'](_0x340298, '/warn', 'POST', {
          'reason': _0x1d2643
        });
        _0x44795b['moderation']['warnings'] = _0x81c70a['warnings'] || _0x44795b['moderation']['warnings'], _0x44795b['done'] = 'Warning\x20sent' + '.';
      } else {
        if (_0x5dd680 === 'timeout') {
          let _0x2d4207 = await _0xc2bf1f['GPduh'](_0x340298, '/timeout', 'POST', {
            'duration': _0x44795b['duration'], 'reason': _0x1d2643
          });
          _0x44795b['moderation']['timeout'] = _0x2d4207['timeout'], _0x44795b['done'] = _0x44795b['duration'] ? 'Timed out fo' + 'r\x20' + _0x567611(_0x44795b['duration']) + '.': 'Muted until ' + 'removed.';
        } else {
          if (_0xc2bf1f['FtxaO'](_0x5dd680, 'purge')) {
            let _0x25b386 = await _0x340298('/purge-messa' + 'ges', 'POST', {
              'window': _0x44795b['window']
            });
            _0x44795b['done'] = 'Deleted\x20' + _0xc2bf1f['ZymHa'](Number, _0x25b386['deleted'] || 0x0)['toLocaleStri' + 'ng']() + ' message' + (_0x25b386['deleted'] === 0x1 ? '': 's') + '.', _0x257866['querySelecto' + 'rAll']('.msg')['forEach'](_0x1d966f => _0x1d966f['remove']()), _0x374d21 = 0x0, _0x2f9f38 = null, _0x5cb640(!0x0);
          } else {
            if (_0x5dd680 === 'coins') {
              let _0x5c533f = Math['floor'](Number(_0x15bd9a('pm-amount')?.['value'] || 0x0));
              try {
                let _0x119d3b = await _0x340298('/api/chat/ad' + 'min/coins', 'POST', {
                  'user_id': _0x1d1bcc['id'], 'delta': _0x44795b['coinSign'] * _0x5c533f, 'note': _0x1d2643
                });
                _0x44795b['coins']['balance'] = _0x119d3b['balance'];
              } catch (_0x6e14d9) {
                throw Number['isFinite'](_0x6e14d9['data']?.['balance']) && (_0x44795b['coins']['balance'] = _0x6e14d9['data']['balance']), _0x6e14d9;
              }
              _0x44795b['done'] = (_0x44795b['coinSign'] < 0x0 ? 'Took': 'Gave') + '\x20' + _0x5c533f['toLocaleStri' + 'ng']() + ' coin' + (_0x5c533f === 0x1 ? '': 's') + '.';
            } else {
              if (_0x5dd680 === 'photo') await _0x340298('/clear-image' + 's', 'POST'), _0x1d1bcc['avatar_image'] = null, _0x1d1bcc['banner_image'] = null, _0x15bd9a('profile-bann' + 'er-img')['hidden'] = !0x0, _0xd910d8['innerHTML'] = _0xc2bf1f['sCwqZ'](_0xb225a8, _0x1d1bcc), _0x44795b['done'] = 'Photo\x20and\x20ba' + 'nner removed' + '.';
              else {
                if (_0xc2bf1f['mqviR'](_0x5dd680, 'connections')) await _0x340298('/connections', 'DELETE'), _0x1d1bcc['connections'] = [], _0x474aab(_0x1d1bcc, !0x0), _0x44795b['done'] = 'Connections ' + 'removed.';
                else {
                  if (_0x5dd680 === 'ban') {
                    let _0x558e1b = [..._0xc23d8f['form']['querySelecto' + 'rAll']('.pm-checks i' + 'nput:checked')]['map'](_0x2603cb => Number(_0x2603cb['value'])), _0x5e922d = await _0xc2bf1f['LSAlK'](_0x340298, '/ban', 'POST', {
                      'scope': _0xc2bf1f['QvgCn'](_0x15bd9a, 'pm-ip')?.['checked'] ? 'both': 'device', 'reason': _0x1d2643, 'alts': _0x558e1b
                    });
                    _0xc23d8f['actions']['innerHTML'] = '', _0xc23d8f['form']['innerHTML'] = '<p\x20class=\x22pm' + '-done"><i da' + 'ta-lucide="c' + 'heck\x22></i>\x20' + (_0x5e922d['accounts'] > 0x1 ? 'Banned ' + _0x5e922d['accounts'] + ' accounts.': 'Banned ' + _0x2b7ff1(_0x44058f(_0x1d1bcc)) + '.') + '\x20' + (_0xc2bf1f['ZkSce'](_0x5e922d['accounts'], 0x1) ? 'Their accoun' + 'ts were': 'The account ' + 'was') + (' deleted.</p' + '>'), _0x37b093(), _0x44795b = null;
                    return;
                  }
                }
              }
            }
          }
        }
      }
      _0x44795b['open'] = null, _0xc2bf1f['tSwlZ'](_0x13be00), _0x19c60c(), _0xc2bf1f['aRWgU'](_0x578f65);
    } catch (_0x448711) {
      _0x448711['message'] !== 'signed out' && _0x5e40dd(_0x448711['message']), _0x5dd680 === 'coins' && _0xc2bf1f['qHDli'](_0x85d444);
    } finally {
      _0x401ef5['isConnected'] && (_0x401ef5['disabled'] = !0x1), _0x44795b && _0x401ef5['isConnected'] && _0x85d444();
    }
  }
  _0xc23d8f['page']['addEventList' + 'ener']('click', async _0x64ea36 => {
    if (!_0x44795b) return;
    let _0x42c0bc = _0x64ea36['target']['closest']('[data-pm-act' + 'ion]');
    if (_0x42c0bc) {
      _0x44795b['open'] = _0xc2bf1f['nbaEm'](_0x44795b['open'], _0x42c0bc['dataset']['pmAction']) ? null: _0x42c0bc['dataset']['pmAction'], _0x44795b['done'] = '', _0x13be00(), _0xc23d8f['form']['querySelecto' + 'r']('textarea,\x20in' + 'put:not([typ' + 'e=checkbox])')?.['focus']();
      return;
    }
    let _0x191bae = _0x64ea36['target']['closest']('[data-pick]');
    if (_0x191bae) {
      let _0x2c35e2 = _0x191bae['dataset']['value'];
      _0x44795b[_0x191bae['dataset']['pick']] = _0x191bae['dataset']['pick'] === 'window' ? _0x2c35e2: Number(_0x2c35e2);
      let _0x2057cb = {
        'text': _0x15bd9a('pm-text')?.['value'], 'amount': _0x15bd9a('pm-amount')?.['value']
      };
      _0x44795b['done'] = '', _0xc2bf1f['KvbKW'](_0x196ef4), _0x15bd9a('pm-text') && _0x2057cb['text'] && (_0x15bd9a('pm-text')['value'] = _0x2057cb['text']), _0x15bd9a('pm-amount') && _0x2057cb['amount'] && (_0x15bd9a('pm-amount')['value'] = _0x2057cb['amount']), _0xc2bf1f['RGXLQ'](_0x85d444);
      return;
    }
    let _0x362727 = _0x64ea36['target']['closest']('.profile-alt' + '[data-user-i' + 'd]');
    if (_0x362727) {
      _0xc2bf1f['wtSBx'](_0x4e80dc, Number(_0x362727['dataset']['userId']));
      return;
    }
    let _0xd89639 = _0x64ea36['target']['closest']('[data-pm]');
    if (!_0xd89639) return;
    let _0x57c631 = _0xd89639['dataset']['pm'];
    if (_0x57c631 === 'go') {
      _0x99e5d1(_0xd89639);
      return;
    }
    if (_0x57c631 === 'remove-item') {
      _0x8fdb34(_0xd89639);
      return;
    }
    if (_0x57c631 === 'undo-ban') {
      let _0x287488 = _0xd89639['closest']('.profile-alt'), _0x5b6492 = _0xf355a6(_0x287488?.['querySelecto' + 'r']('.profile-alt' + '-n')) || 'this account';
      if (!window['confirm']('Undo the ban' + ' on ' + _0x5b6492 + ('? Their acco' + 'unt\x20comes\x20ba' + 'ck and their' + ' browsers ar' + 'e\x20unblocked.'))) return;
      _0xd89639['disabled'] = !0x0;
      try {
        let _0x29d1c5 = await _0x340298('/api/chat/mo' + 'd/bans/' + _0xd89639['dataset']['case'] + '/undo', 'POST', {});
        _0xd89639['replaceWith'](Object['assign'](document['createElemen' + 't']('span'), {
          'className': 'pm-undone', 'textContent': 'Restored\x20as\x20' + '@' + _0x29d1c5['username']
        })), _0x578f65();
      } catch (_0x12f8f5) {
        _0xd89639['disabled'] = !0x1, _0x2ea097(_0x12f8f5['message']);
      }
      return;
    }
    if (_0x57c631 === 'take-all') {
      _0x15bd9a('pm-amount')['value'] = _0x44795b['coins']['balance'], _0x85d444();
      return;
    }
    if (_0x57c631 === 'more-history') {
      _0x44795b['historyAll'] = !0x0, _0x379907();
      return;
    }
    if (_0x57c631 === 'untimeout') {
      _0xd89639['disabled'] = !0x0;
      try {
        await _0x340298('/timeout', 'DELETE'), _0x44795b['moderation']['timeout'] = null, _0x19c60c(), _0x13be00(), _0x578f65();
      } catch (_0x253090) {
        _0x2ea097(_0x253090['message']), _0xd89639['disabled'] = !0x1;
      }
      return;
    }
    if (_0x57c631 === 'unfreeze') {
      _0xd89639['disabled'] = !0x0;
      try {
        await _0x340298('/unfreeze', 'POST', {}), _0x578f65();
      } catch (_0x46ccbb) {
        _0x2ea097(_0x46ccbb['message']), _0xd89639['disabled'] = !0x1;
      }
      return;
    }
    if (_0x57c631 === 'clear-flags') try {
      await _0xc2bf1f['bbUww'](_0x340298, '/flags/clear', 'POST', {}), _0x44795b['safety'] && (_0x44795b['safety']['flags'] = []), _0x536323(), _0x578f65();
    } catch (_0x17f9d6) {
      _0x2ea097(_0x17f9d6['message']);
    }
  });
  async function _0x2532db() {
    if (!_0x44795b) return;
    _0x44795b['itemsLoading'] = !0x0;
    let _0xe30c22 = _0x5aacda;
    try {
      let _0x4c617c = await _0x340298('/items', 'GET');
      if (_0xe30c22 !== _0x5aacda || !_0x44795b) return;
      _0x44795b['items'] = _0x4c617c['items'] || [];
    } catch (_0x37131e) {
      _0xe30c22 === _0x5aacda && _0x44795b && (_0x44795b['items'] = [], _0x5e40dd(_0x37131e['message']));
    }
    _0x44795b && (_0x44795b['itemsLoading'] = !0x1, _0x44795b['open'] === 'items' && _0xc2bf1f['VHvsI'](_0x196ef4));
  }
  async function _0x8fdb34(_0x5cf32d) {
    let _0x5d6583 = _0x5cf32d['dataset']['item'], _0x59ac67 = (_0x15bd9a('pm-text')?.['value'] || '')['trim']();
    _0x5cf32d['disabled'] = !0x0, _0x5e40dd('');
    try {
      let _0x7d45b0 = await _0xc2bf1f['nKkWS'](_0x340298, '/items/remov' + 'e', 'POST', {
        'item_id': _0x5d6583, 'note': _0x59ac67
      });
      _0x44795b['items'] = _0x7d45b0['items'] || [];
      let _0x5563fe = _0x15bd9a('pm-text')?.['value'];
      _0x196ef4(), _0x5563fe && _0x15bd9a('pm-text') && (_0x15bd9a('pm-text')['value'] = _0x5563fe), _0xc2bf1f['SdLLM'](_0x578f65);
    } catch (_0x2c6d1e) {
      _0x5cf32d['disabled'] = !0x1, _0xc2bf1f['zkbZT'](_0x5e40dd, _0x2c6d1e['message']);
    }
  }
  _0xc23d8f['page']['addEventList' + 'ener']('input', () => _0x85d444()), _0xc23d8f['page']['addEventList' + 'ener']('change', () => _0x85d444()), _0xc23d8f['page']['addEventList' + 'ener']('keydown', _0x517b2b => {
    if (_0x517b2b['key'] === 'Enter' && !_0x517b2b['shiftKey'] && _0x517b2b['target']['matches']('.pm-input')) {
      let _0x4ecece = _0xc23d8f['form']['querySelecto' + 'r']('[data-pm="go' + '\x22]');
      _0x4ecece && !_0x4ecece['disabled'] && (_0x517b2b['preventDefau' + 'lt'](), _0x99e5d1(_0x4ecece));
    }
  });
  function _0x5721f3() {
    const _0x3e143f = {
      'SsuHr': function(_0x1b4878, _0x1643c5) {
        return _0x1b4878(_0x1643c5);
      }, 'thMzD': function(_0x1acc0e, _0x931fe0) {
        return _0xc2bf1f['NWnXN'](_0x1acc0e, _0x931fe0);
      }, 'yQwGj': function(_0x41914a, _0x40f18a) {
        return _0x41914a(_0x40f18a);
      }, 'aINHz': function(_0x10464b, _0x3d6b4e) {
        return _0x10464b(_0x3d6b4e);
      }
    };
    if (!_0x44795b || !_0x44795b['perms']['ban']) {
      _0xc23d8f['linked']['innerHTML'] = '';
      return;
    }
    let _0x5dd3d3 = _0x44795b['safety'];
    if (!_0x5dd3d3) return;
    let _0x5ac57a = (_0x5dd3d3['alts'] || [])['map'](_0x3aee50 => {
      if (_0x3aee50['banned']) {
        let _0x5d8320 = [_0x3aee50['reason'] ? _0x2b7ff1(_0x3aee50['reason']): 'No\x20reason\x20gi' + 'ven', _0x3aee50['banned_at'] ? _0x2d9eeb(_0x3aee50['banned_at']): '', _0x3aee50['banned_by'] ? 'by ' + _0x2b7ff1(_0x3aee50['banned_by']): '']['filter'](Boolean);
        return '<div\x20class=\x22' + 'profile-alt\x20' + 'is-banned">\n' + '          <s' + 'pan\x20class=\x22p' + 'rofile-alt-a' + 'vatar\x22><i\x20da' + 'ta-lucide="b' + 'an\x22></i></sp' + 'an>\x0a\x20\x20\x20\x20\x20\x20\x20\x20' + '\x20\x20<span\x20clas' + 's="profile-a' + 'lt-text\x22>\x0a\x20\x20' + '          <s' + 'pan class="p' + 'rofile-alt-n' + 'ame"><span c' + 'lass="profil' + 'e-alt-n">' + _0x3e143f['SsuHr'](_0x2b7ff1, _0x3aee50['username'] || 'Deleted\x20acco' + 'unt') + ('</span><span' + '\x20class=\x22prof' + 'ile-alt-bann' + 'ed\x22>Banned</' + 'span></span>' + '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20' + '\x20<span\x20class' + '="profile-al' + 't-sub">') + _0x5d8320['join'](' · ') + ('</span>\n    ' + '      </span' + '>\n          ' + '<span class=' + '"profile-alt' + '-chips">') + _0x22442d(_0x3aee50['signals']) + ('</span>\n    ' + '\x20\x20\x20\x20\x20\x20') + (_0x3aee50['case'] ? '<button type' + '="button" cl' + 'ass=\x22pm-link' + ' pm-undo" da' + 'ta-pm="undo-' + 'ban" data-ca' + 'se=\x22' + _0x3aee50['case'] + ('">Undo ban</' + 'button>'): '') + ('\n        </d' + 'iv>');
      }
      let _0x2c611a = _0x3aee50['user'];
      return '<button type' + '="button" cl' + 'ass="profile' + '-alt" data-u' + 'ser-id="' + _0x2c611a['id'] + ('\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20<' + 'span\x20class=\x22' + 'profile-alt-' + 'avatar">') + _0xb225a8(_0x2c611a) + ('</span>\n    ' + '\x20\x20\x20\x20<span\x20cl' + 'ass=\x22profile' + '-alt-text">\n' + '          <s' + 'pan class="p' + 'rofile-alt-n' + 'ame\x22>') + _0x2b7ff1(_0x3e143f['thMzD'](_0x44058f, _0x2c611a)) + ('</span>\n    ' + '      <span ' + 'class=\x22profi' + 'le-alt-sub">' + '@') + _0x3e143f['yQwGj'](_0x2b7ff1, _0x2c611a['username']) + (_0x3aee50['created_at'] ? ' · joined ' + _0x3e143f['aINHz'](_0x2d9eeb, _0x3aee50['created_at']): '') + ('</span>\x0a\x20\x20\x20\x20' + '    </span>\n' + '        <spa' + 'n class="pro' + 'file-alt-chi' + 'ps">') + _0x22442d(_0x3aee50['signals']) + ('</span>\n    ' + '  </button>');
    })['join'](''), _0x449a94 = _0x5dd3d3['seen'] || {}, _0x1b2081 = [];
    (_0x449a94['browsers'] || _0x449a94['networks']) && _0x1b2081['push']('Seen on ' + (_0x449a94['browsers'] || 0x0) + ' browser' + (_0x449a94['browsers'] === 0x1 ? '': 's') + ' and ' + (_0x449a94['networks'] || 0x0) + '\x20network' + (_0x449a94['networks'] === 0x1 ? '': 's') + '.'), _0x5dd3d3['skipped']?.['ip'] && _0x1b2081['push']((_0xc2bf1f['JHaUP'](_0x5dd3d3['skipped']['ip'], 0x1) ? 'One of their' + ' IPs is': 'Some of thei' + 'r\x20IPs\x20are') + (' shared by l' + 'ots of accou' + 'nts (a schoo' + 'l or househo' + 'ld), so ') + (_0x5dd3d3['skipped']['ip'] === 0x1 ? 'it\x20isn’t': 'they\x20aren’t') + (' used for li' + 'nks.')), _0xc23d8f['linked']['innerHTML'] = '<div\x20class=\x22' + 'pm-head"><sp' + 'an class="pr' + 'ofile-editor' + '-label\x22>Link' + 'ed\x20accounts<' + '/span></div>' + '\n      ' + (_0x5ac57a ? '<div class="' + 'profile-alts' + '\x22>' + _0x5ac57a + '</div>': '<p\x20class=\x22pm' + '-note">No li' + 'nked account' + 's found.</p>') + '\n      ' + (_0x1b2081['length'] ? '<p class="pm' + '-note">' + _0x1b2081['join']('\x20') + '</p>': ''), _0x37b093();
  }
  function _0x227db6(_0x5da5aa) {
    let _0xd5cb65 = _0x165233 => _0x165233 ? '\x20<em>“' + _0x2b7ff1(_0x165233) + '”</em>': '';
    switch (_0x5da5aa['type']) {
      case 'warn': return['triangle-ale' + 'rt', 'Warned' + _0xd5cb65(_0x5da5aa['reason'])];
      case 'timeout': return['clock', 'Timed out fo' + 'r\x20' + _0x567611(_0x5da5aa['duration']) + _0xd5cb65(_0x5da5aa['reason'])];
      case 'mute': return['clock', 'Muted' + _0xd5cb65(_0x5da5aa['reason'])];
      case 'timeout_remo' + 've': return['clock', 'Timeout remo' + 'ved'];
      case 'automod_time' + 'out': return['bot', 'Auto-mod\x20tim' + 'ed them out ' + 'for ' + _0x567611(_0x5da5aa['seconds']) + (_0x5da5aa['rule'] ? '\x20(' + _0x2b7ff1(_0x5da5aa['rule']) + ')': '')];
      case 'purge_messag' + 'es': return['trash-2', 'Deleted ' + Number(_0x5da5aa['deleted'] || 0x0)['toLocaleStri' + 'ng']() + ' message' + (_0x5da5aa['deleted'] === 0x1 ? '': 's') + (_0x5da5aa['window'] ? '\x20(' + (_0x64d8ce['find'](([_0x2db3a6]) => _0x2db3a6 === _0x5da5aa['window']) || [, _0x5da5aa['window']])[0x1]['toLowerCase']() + ')': '')];
      case 'clear_images': return['image-off', 'Removed\x20phot' + 'o\x20and\x20banner'];
      case 'clear_connec' + 'tions': return['unlink', 'Removed\x20conn' + 'ections'];
      case 'item_removed': return['package-x', 'Removed item' + ':\x20' + _0x2b7ff1(_0xc2bf1f['VLEZG'](String, _0x5da5aa['name'] || 'an item')) + _0xc2bf1f['clZSk'](_0xd5cb65, _0x5da5aa['note'])];
      case 'coins_adjust' + 'ed': return['coins', (_0x5da5aa['delta'] > 0x0 ? 'Given': 'Took') + '\x20' + Math['abs'](Number(_0x5da5aa['delta']) || 0x0)['toLocaleStri' + 'ng']() + ' coins' + _0xd5cb65(_0x5da5aa['note'])];
      case 'report_filed': return['flag', 'Reported for' + '\x20' + (_0x2d236b[_0x5da5aa['reason']] || 'something\x20el' + 'se')];
      case 'evasion_susp' + 'ect': return['shield-alert', 'Flagged as a' + ' likely alt ' + 'of\x20' + _0x2b7ff1(_0x5da5aa['banned'] || 'a banned acc' + 'ount')];
      case 'ban_evasion': return['shield-alert', 'Signed out: ' + 'on\x20a\x20banned\x20' + 'browser'];
      case 'evasion_clea' + 'red': return['shield-check', 'Alt flag dis' + 'missed'];
      case 'staff_frozen': return['shield-off', 'Moderation p' + 'aused\x20automa' + 'tically' + (_0x5da5aa['reason'] ? ':\x20' + _0x2b7ff1(_0x5da5aa['reason']): '')];
      case 'staff_unfroz' + 'en': return['shield-check', 'Moderation\x20t' + 'urned\x20back\x20o' + 'n'];
      default: return['dot', _0x2b7ff1(_0x5da5aa['type'])];
    }
  }
  function _0x379907() {
    if (!_0x44795b) return;
    let _0x47769e = _0x44795b['history']?.['items'];
    if (!_0x47769e) {
      _0xc23d8f['history']['innerHTML'] = '';
      return;
    }
    let _0x2d3f76 = _0x44795b['historyAll'] ? _0x47769e: _0x47769e['slice'](0x0, 0x6);
    _0xc23d8f['history']['innerHTML'] = '<div class="' + 'pm-head"><sp' + 'an\x20class=\x22pr' + 'ofile-editor' + '-label\x22>Hist' + 'ory</span></' + 'div>\n      ' + (_0x47769e['length'] ? '<ol class="p' + 'm-history">' + _0x2d3f76['map'](_0x4e4723 => {
      let[_0x4e694a, _0x520ab5] = _0x227db6(_0x4e4723);
      return '<li><i data-' + 'lucide="' + _0x4e694a + ('"></i><span ' + 'class="pm-h-' + 'text\x22>') + _0x520ab5 + ('<span class=' + '"pm-h-meta">') + (_0x4e4723['by'] ? _0x2b7ff1(_0x4e4723['by']) + '\x20·\x20': '') + _0x2d9eeb(_0x4e4723['at']) + ('</span></spa' + 'n></li>');
    })['join']('') + '</ol>' + (_0xc2bf1f['jeZYS'](_0x47769e['length'], _0x2d3f76['length']) ? '<button\x20type' + '="button" cl' + 'ass="pm-link' + '" data-pm="m' + 'ore-history"' + '>Show\x20all\x20' + _0x47769e['length'] + '</button>': ''): '<p class="pm' + '-note">Nothi' + 'ng yet. Warn' + 'ings, timeou' + 'ts and repor' + 'ts\x20show\x20up\x20h' + 'ere.</p>'), _0x37b093();
  }
  function _0x48c6b9() {
    _0x410a43 += 0x1, _0xb71a33['style']['background'] = '', _0x4b8c86(_0x5ab2c4, null), _0x4e1966(_0x5ab2c4, null), _0x15bd9a('profile-bann' + 'er-img')['hidden'] = !0x0, _0x15bd9a('profile-stat' + 'us')['hidden'] = !0x0, _0xd910d8['innerHTML'] = '', _0x4dae0c['textContent'] = '', _0x5d3ef3['textContent'] = '', _0x5d6e4b['textContent'] = '', _0x5ab2c4['classList']['add']('is-loading');
  }
  function _0x29f09b(_0x5dfd1f, _0x503a6f, _0x597785) {
    _0x5ab2c4['classList']['remove']('is-loading'), _0x386745 = _0x5dfd1f, _0xc2bf1f['Cuugf'](_0x4b8c86, _0x5ab2c4, _0x5dfd1f['profile_them' + 'e']), _0x4e1966(_0x5ab2c4, _0x5dfd1f['profile_fram' + 'e']), ++_0x410a43;
    let _0x239e6e = _0x5dfd1f['banner'] || _0x203712(_0x5dfd1f['profile_them' + 'e']);
    _0xb71a33['style']['background'] = _0x239e6e || '';
    let _0x21b5b4 = _0xc2bf1f['KkOWU'](_0x15bd9a, 'profile-bann' + 'er-img');
    _0x21b5b4['hidden'] = !_0x5dfd1f['banner_image'], _0x21b5b4['onerror'] = () => {
      _0x21b5b4['hidden'] = !0x0;
    }, _0x5dfd1f['banner_image'] ? _0x21b5b4['src'] = '/api/chat/av' + 'atars/' + _0xc2bf1f['tjKrK'](encodeURIComponent, _0x5dfd1f['banner_image']): _0x21b5b4['removeAttrib' + 'ute']('src'), _0xd910d8['innerHTML'] = _0xb225a8(_0x5dfd1f);
    let _0x4bc54f = document['createElemen' + 't']('span');
    _0x4bc54f['textContent'] = _0xc2bf1f['PAgQK'](_0x44058f, _0x5dfd1f), _0x4dae0c['replaceChild' + 'ren'](_0x4bc54f), _0x5dfd1f['bot'] && _0x4dae0c['append'](_0x224649()), _0x5dfd1f['title'] && _0x4dae0c['append'](_0xd8da13(_0x5dfd1f['title'], _0x5dfd1f['title_color'])), _0xc2bf1f['Ozili'](_0x2809e2, _0x4bc54f, _0x5dfd1f['role'], _0x5dfd1f['name_style']), _0x278ea9(_0x4bc54f, _0x5dfd1f['profile_them' + 'e'], _0x2f2d6d(_0x5dfd1f['role'], _0x5dfd1f['name_style'])), _0x5d3ef3['textContent'] = '@' + _0x5dfd1f['username'];
    let _0x4e3558 = document['createElemen' + 't']('span');
    _0x4e3558['textContent'] = _0x5dfd1f['status_text'] || '', _0x15bd9a('profile-stat' + 'us')['replaceChild' + 'ren'](_0x4e3558), _0xc2bf1f['CgORi'](_0x15bd9a, 'profile-stat' + 'us')['hidden'] = !_0x5dfd1f['status_text'], _0x4e5115(_0x5dfd1f), _0x358404(_0x5dfd1f);
    let _0x5070a2 = (_0x5dfd1f['bio'] || '')['trim']();
    _0x5d6e4b['textContent'] = _0x5070a2 || 'No bio yet.', _0x5d6e4b['classList']['toggle']('is-empty', !_0x5070a2);
    let _0x1098bb = _0xc2bf1f['kZjsv'](Number, _0x5dfd1f['message_coun' + 't'] || 0x0);
    _0x5d6388['textContent'] = _0x1098bb['toLocaleStri' + 'ng']() + '\x20message' + (_0x1098bb === 0x1 ? '': 's') + '\x20sent', _0x4f23a9['textContent'] = _0x5dfd1f['created_at'] ? new Date(_0x5dfd1f['created_at'])['toLocaleDate' + 'String'](void 0x0, {
      'year': 'numeric', 'month': 'short', 'day': 'numeric'
    }): '', _0x19a7cf(_0x5dfd1f), _0x364d9b(_0x1df0bb, _0x5dfd1f), _0x474aab(_0x5dfd1f, _0x4e50c5(_0x5dfd1f, _0x597785)), _0x20114d(_0x5dfd1f, _0x503a6f), _0x37b093();
  }
  function _0xe1d39c(_0x3901cf) {
    if (!_0x3901cf) return '';
    if (_0x3901cf['online']) return 'active now';
    let _0x3edef3 = Math['max'](0x0, Math['floor']((Date['now']() - _0x3901cf['at']) / 0xea60));
    if (_0x3edef3 < 0x5) return 'last\x20active\x20' + 'just\x20now';
    if (_0x3edef3 < 0x3c) return 'last active ' + _0x3edef3 + 'm ago';
    let _0x1c68cf = Math['floor'](_0x3edef3 / 0x3c);
    if (_0xc2bf1f['BtNRa'](_0x1c68cf, 0x18)) return 'last active ' + _0x1c68cf + 'h\x20ago';
    let _0x34bf51 = Math['floor'](_0xc2bf1f['znBtU'](_0x1c68cf, 0x18));
    return _0x34bf51 <= 0x1e ? 'last\x20active\x20' + _0x34bf51 + 'd ago': 'last active ' + 'a\x20while\x20ago';
  }
  function _0x19a7cf(_0x22efc7) {
    let _0x545193 = _0xe1d39c(_0x22efc7['last_active']);
    _0xc2bf1f['QpXxT'](_0x15bd9a, 'profile-last' + '-active')['textContent'] = _0x545193, _0x15bd9a('profile-last' + '-active')['hidden'] = !_0x545193, _0x15bd9a('profile-last' + '-active-dot')['hidden'] = !_0x545193;
    let _0x2e87fa = !!_0x22efc7['last_active']?.['online'] || _0xc2bf1f['ldNdq'](_0x22efc7['id'], _0x581f5c?.['id']);
    _0x15bd9a('profile-pres' + 'ence')['hidden'] = !!_0x22efc7['bot'], _0xc2bf1f['CHKFr'](_0x15bd9a, 'profile-pres' + 'ence')['classList']['toggle']('is-off', !_0x2e87fa), _0x15bd9a('profile-pres' + 'ence')['title'] = _0x2e87fa ? 'Online': 'Offline';
  }
  async function _0x4e80dc(_0x35965c) {
    if (_0x581f5c) {
      _0x2ea097(''), _0x3bb160(), _0x364d9b(_0x1df0bb, null), _0x35965c !== _0x581f5c['id'] && _0xc2bf1f['GYFhh'](_0x48c6b9), _0x205afe['open'](), _0x35965c === _0x581f5c['id'] && _0x29f09b(_0x581f5c, null);
      try {
        let _0x2441b7 = await _0xc2bf1f['DWccb'](fetch, '/api/chat/us' + 'ers/' + _0x35965c);
        if (_0x2441b7['status'] === 0x191) {
          _0x3f41c1();
          return;
        }
        if (!_0x2441b7['ok']) {
          _0x35965c !== _0x581f5c['id'] && _0xc2bf1f['PygOY'](_0x2ea097, 'Could not lo' + 'ad\x20that\x20prof' + 'ile.');
          return;
        }
        let _0x45f3a1 = await _0x2441b7['json']();
        _0x29f09b(_0x45f3a1['user'], _0x45f3a1['friend'], _0x45f3a1['moderation']), _0xc2bf1f['XeJys'](_0x3b0989, _0x45f3a1['user'], _0x45f3a1['coins']), _0x424df6(_0x45f3a1['user']);
      } catch {
        _0x35965c !== _0x581f5c['id'] && _0x2ea097('Could not re' + 'ach the serv' + 'er.');
      }
    }
  }
  _0x6fb25f['addEventList' + 'ener']('click', () => {
    _0xc2bf1f['FrXdW'](_0x3bb160), _0x5d5a20(_0x1df0bb), _0x205afe['close']();
  });
  let _0x3820d4 = _0x15bd9a('profile-conn' + 'ections'), _0x6a7ed2 = _0x15bd9a('profile-game' + 's'), _0x2b4a07 = _0x15bd9a('profile-side' + '-title'), _0x1a625d = _0xc2bf1f['rYUSL'](_0x15bd9a, 'profile-side' + '-nav'), _0x5ab2c4 = _0x17aa0e['querySelecto' + 'r']('.profile-car' + 'd'), _0x50b9f1 = [{
    'key': 'moderation', 'title': 'Moderation', 'el': _0x15bd9a('profile-modp' + 'age')
  }, {
    'key': 'connections', 'title': 'Connections', 'el': _0x3820d4
  }, {
    'key': 'games', 'title': 'Favorite gam' + 'es', 'el': _0x6a7ed2
  }], _0x5ec334 = [], _0x4f963f = 0x0;
  function _0x344739(_0x2115fa) {
    _0x4f963f = (_0x2115fa + _0x5ec334['length']) % _0x5ec334['length'];
    let _0x3d342d = _0x5ec334[_0x4f963f];
    _0x50b9f1['forEach'](_0x5dd9fa => {
      _0x5dd9fa['el']['hidden'] = _0x5dd9fa !== _0x3d342d;
    }), _0x2b4a07['textContent'] = _0x3d342d['title'], _0x5ab2c4['classList']['toggle']('is-modding', _0x3d342d['key'] === 'moderation');
  }
  _0x15bd9a('profile-side' + '-prev')['addEventList' + 'ener']('click', () => _0x344739(_0x4f963f - 0x1)), _0x15bd9a('profile-side' + '-next')['addEventList' + 'ener']('click', () => _0x344739(_0x4f963f + 0x1));
  function _0x474aab(_0x24e24c, _0x3d3829) {
    _0x83fcb(_0x24e24c), _0x1b4f17(_0x24e24c), _0x15bd9a('profile-modp' + 'age')['hidden'] = !0x0, _0x5ab2c4['classList']['remove']('is-modding'), _0x5ec334 = _0x50b9f1['filter'](_0x43f670 => _0x43f670['key'] === 'moderation' ? _0x3d3829: _0x43f670['el']['childElement' + 'Count']), _0x5ab2c4['classList']['toggle']('no-connectio' + 'ns', !_0x5ec334['length']), _0x1a625d['hidden'] = _0x5ec334['length'] < 0x2, _0x5ec334['length'] && _0xc2bf1f['twYKx'](_0x344739, 0x0);
  }
  function _0x1b4f17(_0x41a6b6) {
    _0x6a7ed2['innerHTML'] = (_0x41a6b6['favorite_gam' + 'es'] || [])['map'](_0x392605 => '<div class="' + 'profile-game' + '" title="' + _0x2b7ff1(_0x392605['name']) + ('">\n        <' + 'span class="' + 'profile-game' + '-cover">') + (_0x392605['image'] ? '<img src="' + _0x2b7ff1(_0x392605['image']) + ('\x22\x20alt=\x22\x22\x20loa' + 'ding=\x22lazy\x22>'): '<i data-luci' + 'de=\x22gamepad-' + '2"></i>') + ('</span>\n    ' + '    <span cl' + 'ass="profile' + '-game-name\x22>') + _0x2b7ff1(_0x392605['name']) + ('</span>\n    ' + '\x20\x20</div>'))['join']('');
  }
  function _0x83fcb(_0x3a81c1) {
    let _0xa4e5ed = (_0x3a81c1['connections'] || [])['filter'](_0x18f91c => _0x81a328[_0x18f91c['service']]);
    _0x3820d4['innerHTML'] = _0xa4e5ed['map'](_0x1e4248 => {
      let _0x2f4fea = _0x81a328[_0x1e4248['service']];
      return '<button type' + '=\x22button\x22\x20cl' + 'ass=\x22profile' + '-connection\x22' + '\x20' + (_0x1e4248['url'] ? 'data-url=\x22' + _0x2b7ff1(_0x1e4248['url']) + '\x22': 'data-copy="' + _0x2b7ff1(_0x1e4248['handle']) + '\x22') + '\x20title=\x22' + _0x2b7ff1(_0x1e4248['url'] ? _0x2f4fea['name']: 'Copy\x20' + _0x2f4fea['name'] + ' username') + ('">\n        <' + 'span class="' + 'profile-conn' + 'ection-icon\x22' + ' style="colo' + 'r:') + _0x2f4fea['color'] + ('\x22><svg\x20viewB' + 'ox="0 0 24 2' + '4\x22\x20aria-hidd' + 'en=\x22true\x22><p' + 'ath\x20d=\x22') + _0x2f4fea['path'] + ('\x22/></svg></s' + 'pan>\x0a\x20\x20\x20\x20\x20\x20\x20' + '\x20<span\x20class' + '="profile-co' + 'nnection-tex' + 't">\n        ' + '  <span clas' + 's=\x22profile-c' + 'onnection-ha' + 'ndle">') + _0x2b7ff1(_0x2f4fea['at'] || '') + _0x2b7ff1(_0x1e4248['handle']) + (_0x1e4248['verified'] ? '<i data-luci' + 'de=\x22badge-ch' + 'eck" class="' + 'profile-conn' + 'ection-verif' + 'ied" aria-la' + 'bel="Verifie' + 'd"></i>': '') + ('</span>\n    ' + '\x20\x20\x20\x20\x20\x20<span\x20' + 'class="profi' + 'le-connectio' + 'n-service\x22>') + _0x2b7ff1(_0x2f4fea['name']) + ('</span>\n    ' + '    </span>\n' + '        <i d' + 'ata-lucide=\x22') + (_0x1e4248['url'] ? 'arrow-up-rig' + 'ht': 'copy') + ('\x22></i>\x0a\x20\x20\x20\x20\x20' + ' </button>');
    })['join']('');
  }
  _0x3820d4['addEventList' + 'ener']('click', _0xf1a8a6 => {
    let _0x2e5fa8 = _0xf1a8a6['target']['closest']('.profile-con' + 'nection');
    if (_0x2e5fa8) {
      if (_0x2e5fa8['dataset']['copy']) {
        let _0x5e662e = _0x2e5fa8['querySelecto' + 'r']('.profile-con' + 'nection-serv' + 'ice');
        navigator['clipboard']?.['writeText'](_0x2e5fa8['dataset']['copy'])['then'](() => {
          let _0x29b93b = _0xf355a6(_0x5e662e);
          _0x5e662e['textContent'] = 'Copied', setTimeout(() => {
            _0x5e662e['textContent'] = _0x29b93b;
          }, 0x5dc);
        })['catch'](() => {});
        return;
      }
      _0x5d5a20(_0x1df0bb), _0x205afe['close'](), _0x13ed50(_0x2e5fa8['dataset']['url']);
    }
  });
  function _0x13ed50(_0x3e14fd) {
    _0x4e652a(_0x3e14fd, {
      'onOpen': () => _0xb08361['classList']['add']('modal-open'), 'onClose': () => _0xb08361['classList']['remove']('modal-open')
    });
  }
  _0x15bd9a('profile-self' + '-btn')['addEventList' + 'ener']('click', () => {
    let _0x5117df = _0x15bd9a('status-menu')['hidden'];
    _0x5117df && _0xc2bf1f['aRWgU'](_0x5b7efe), _0x5117df || _0x34898e(), _0x15bd9a('status-menu')['hidden'] = !_0x5117df, _0x15bd9a('profile-self' + '-btn')['setAttribute']('aria-expande' + 'd', String(_0x5117df));
  }), _0x15bd9a('settings-btn')['addEventList' + 'ener']('click', _0x5f96ff);
  let _0x529b9a = new Map(), _0x48be05 = new Map(), _0x33eaa3 = new Set(), _0x3b9fce = _0xc2bf1f['RGXLQ'](_0x4ae362), _0x1c3e62 = null, _0x27de6b = typeof BroadcastChannel == 'function' ? new BroadcastChannel('c1'): null, _0x233309 = {
    'channel': null, 'joining': !0x1, 'listener': !0x1, 'muted': !0x1, 'deafened': !0x1, 'collapsed': !0x1, 'stream': null, 'ctx': null, 'stopMeter': null, 'inputId': '', 'outputId': '', 'ice': [], 'rejoinAt': 0x0
  }, _0x3a35e6 = _0xc2bf1f['PUGJu'](_0x15bd9a, 'call-stage'), _0xb1877f = _0x15bd9a('call-tiles'), _0x591f51 = _0x15bd9a('call-control' + 's'), _0x58f0f0 = _0x15bd9a('call-join'), _0x23d83f = _0x15bd9a('call-stage-t' + 'ime'), _0x40a6ee = _0x15bd9a('room-call-bt' + 'n'), _0xd37d90 = _0x15bd9a('voice-panel'), _0x9dcaa0 = _0xc2bf1f['qYNGV'](_0x15bd9a, 'call-incomin' + 'g'), _0x25d051 = _0x5e9269(_0x15bd9a('voice-settin' + 'gs-modal')), _0x1e10f5 = null, _0x330ce7 = null, _0x181a5a = null, _0x5cd18d = null;
  function _0x4f7cc5(_0x155262) {
    let _0x8c3dbc = _0x4c8a3c(_0x155262);
    return _0x8c3dbc['dm'] ? _0x8c3dbc['group'] ? _0x8c3dbc['name']: '@' + (_0x8c3dbc['user']?.['username'] || _0x8c3dbc['name']): '#' + _0x8c3dbc['name'];
  }
  function _0x3ff62b() {
    return _0x233309['channel'] && _0x581f5c ? _0x529b9a['get'](_0x233309['channel'])?.['people']['find'](_0x53e2cc => _0x53e2cc['user']['id'] === _0x581f5c['id']): null;
  }
  function _0x10ff03(_0x5c0ac5) {
    let _0x485247 = _0x581f5c && _0x5c0ac5['user']['id'] === _0x581f5c['id'], _0x23124e = !_0x485247 && _0x305ded['has'](_0x5c0ac5['user']['id']) ? 'volume-x': _0x5c0ac5['deafened'] ? 'headphone-of' + 'f': _0x5c0ac5['muted'] ? 'mic-off': '';
    return '<div class="' + 'call-tile' + (_0x33eaa3['has'](_0x5c0ac5['user']['id']) && !_0x5c0ac5['muted'] ? ' speaking': '') + ('\x22\x20data-user=' + '\x22') + _0x5c0ac5['user']['id'] + ('">\n      <sp' + 'an\x20class=\x22ca' + 'll-tile-avat' + 'ar">') + _0x48c5a5(_0x5c0ac5['user']) + (_0x23124e ? '<span class=' + '"call-tile-b' + 'adge"><i dat' + 'a-lucide="' + _0x23124e + ('"></i></span' + '>'): '') + ('</span>\x0a\x20\x20\x20\x20' + '  <span clas' + 's=\x22call-tile' + '-name"><span' + '>') + _0x2b7ff1(_0x44058f(_0x5c0ac5['user'])) + (_0x485247 ? '\x20<em\x20class=\x22' + 'call-tile-yo' + 'u">(you)</em' + '>': '') + '</span>' + (_0x23124e ? '<i data-luci' + 'de="' + _0x23124e + '"></i>': '') + ('</span>\n    ' + '</div>');
  }
  function _0x261a9e() {
    let _0x5c6e58 = _0x4c8a3c(_0x233309['channel']);
    if (_0x5c6e58['user']) return '<div class="' + 'call-tile\x20wa' + 'iting ringin' + 'g"><span cla' + 'ss="call-til' + 'e-avatar">' + _0x48c5a5(_0x5c6e58['user']) + ('</span>\x0a\x20\x20\x20\x20' + '\x20\x20\x20\x20<span\x20cl' + 'ass="call-ti' + 'le-name"><sp' + 'an>Ringing ') + _0x2b7ff1(_0x5c6e58['name']) + ('…</span></sp' + 'an></div>');
    let _0x55b64a = (_0x5c6e58['group']?.['members'] || [])['filter'](_0x322071 => !_0x581f5c || _0x322071['id'] !== _0x581f5c['id']);
    if (_0x55b64a['length']) return _0x55b64a['map'](_0x5db381 => '<div class="' + 'call-tile wa' + 'iting ringin' + 'g\x22><span\x20cla' + 'ss="call-til' + 'e-avatar">' + _0x48c5a5(_0x5db381) + ('</span>\n    ' + '    <span cl' + 'ass=\x22call-ti' + 'le-name"><sp' + 'an>') + _0x2b7ff1(_0x44058f(_0x5db381)) + ('</span></spa' + 'n></div>'))['join']('');
    let _0x1b2536 = _0x5c6e58['dm'] ? 'Ringing ' + _0x2b7ff1(_0x5c6e58['name']) + '…': 'Waiting for ' + 'others to jo' + 'in…';
    return '<div class="' + 'call-tile\x20wa' + 'iting"><span' + ' class="call' + '-tile-icon\x22>' + '<i data-luci' + 'de=\x22' + (_0x5c6e58['dm'] ? 'phone-outgoi' + 'ng': 'user-plus') + ('"></i></span' + '><span class' + '="call-tile-' + 'name"><span>') + _0x1b2536 + ('</span></spa' + 'n></div>');
  }
  function _0x4f993f(_0x993b01) {
    let _0x239dc2 = _0xa37f83['filter'](_0x1fe08b => _0x1fe08b['online'] && (!_0x581f5c || _0x1fe08b['id'] !== _0x581f5c['id'])), _0x145799 = _0x239dc2['slice'](0x0, 0x5)['map'](_0x2c1a6f => '<span class=' + '\x22voice-empty' + '-face" title' + '=\x22' + _0x2b7ff1(_0x44058f(_0x2c1a6f)) + '\x22>' + _0x48c5a5(_0x2c1a6f) + '</span>')['join'](''), _0x47a779 = _0x239dc2['length'] > 0x5 ? '<span class=' + '"voice-empty' + '-face voice-' + 'empty-more">' + '+' + (_0x239dc2['length'] - 0x5) + '</span>': '', _0x4ee9a6 = _0x239dc2['length'] ? _0x239dc2['length'] + '\x20' + (_0x239dc2['length'] === 0x1 ? 'person is': 'people\x20are') + ('\x20online\x20—\x20ju' + 'mp in and th' + 'ey\x27ll\x20see\x20yo' + 'u here.'): 'It\'s quiet r' + 'ight\x20now.\x20Jo' + 'in and anyon' + 'e\x20who\x20comes\x20' + 'online\x20will\x20' + 'see you here' + '.';
    return '<div class="' + 'voice-empty"' + '>\n      <h3>' + 'Nobody\x27s\x20in\x20' + '#' + _0xc2bf1f['FrMMi'](_0x2b7ff1, _0x993b01['name']) + ('</h3>\n      ' + '<p>') + _0x4ee9a6 + '</p>\n      ' + (_0xc2bf1f['OJUUy'](_0x145799, _0x47a779) ? '<div\x20class=\x22' + 'voice-empty-' + 'faces\x22>' + _0x145799 + _0x47a779 + '</div>': '') + ('\n      <butt' + 'on\x20type=\x22but' + 'ton" class="' + 'call-join-bt' + 'n\x22\x20data-voic' + 'e="join"><i ' + 'data-lucide=' + '"phone"></i>' + 'Join voice</' + 'button>\x0a\x20\x20\x20\x20' + '</div>');
  }
  function _0xfcb35c() {
    let _0x416065 = _0x529b9a['get'](_0x5dbbb2), _0x52c3d6 = _0x233309['channel'] === _0x5dbbb2, _0x27d145 = _0x5bded3(_0x5dbbb2);
    _0x40a6ee['hidden'] = !_0x581f5c || !_0x1dc9ed(_0x5dbbb2) || !!_0x23f951['get'](_0x5dbbb2)?.['bot'], _0x40a6ee['classList']['toggle']('live', !!_0x416065 && !_0x52c3d6), _0x40a6ee['classList']['toggle']('joined', _0x52c3d6);
    let _0x136063 = _0x52c3d6 ? 'In call': _0x416065 ? 'Join\x20·\x20' + _0x416065['people']['length']: 'Call';
    _0x15bd9a('room-call-la' + 'bel')['textContent'] = _0x136063, _0x40a6ee['title'] = _0x52c3d6 ? 'You\'re in th' + 'is\x20call': _0x416065 ? 'Join the voi' + 'ce call': 'Start\x20a\x20voic' + 'e\x20call', _0x3a35e6['hidden'] = !_0x416065 && !_0x27d145, _0x3a35e6['classList']['toggle']('call-stage-f' + 'ull', _0x27d145), _0x3a35e6['classList']['toggle']('collapsed', _0x233309['collapsed'] && !_0x27d145), _0x3a35e6['classList']['toggle']('call-stage-e' + 'mpty', _0x27d145 && !_0x416065);
    let _0x5103ae = _0x330ce7 === _0x5dbbb2 && !_0x52c3d6;
    if (_0x330ce7 && (_0x9dcaa0['hidden'] = _0x5103ae), _0x58f0f0['classList']['toggle']('call-join-ri' + 'nging', _0x5103ae), _0x58f0f0['innerHTML'] = _0x5103ae ? '<span class=' + '"call-join-t' + 'ext"><strong' + '>' + _0x2b7ff1(_0x44058f(_0x181a5a)) + ('</strong> is' + '\x20calling\x20') + (_0x5cd18d ? 'the group': 'you') + ('</span>\n    ' + '\x20\x20\x20\x20\x20<button' + '\x20type=\x22butto' + 'n" class="ca' + 'll-pill\x20call' + '-pill-declin' + 'e\x22\x20data-voic' + 'e="decline">' + '<i\x20data-luci' + 'de="phone-of' + 'f\x22></i>Decli' + 'ne</button>\n' + '         <bu' + 'tton type="b' + 'utton" class' + '="call-pill ' + 'call-pill-ac' + 'cept\x22\x20data-v' + 'oice=\x22accept' + '\x22><i\x20data-lu' + 'cide=\x22phone\x22' + '></i>Accept<' + '/button>'): '<button\x20type' + '="button" cl' + 'ass=\x22call-jo' + 'in-btn" data' + '-voice="join' + '"><i data-lu' + 'cide="phone"' + '></i>' + (_0x27d145 ? 'Join\x20voice': 'Join\x20call') + '</button>', _0x351ada(), _0x416065) {
      let _0x4260dd = _0x416065['people']['length'];
      _0x15bd9a('call-stage-t' + 'itle')['textContent'] = _0x27d145 ? _0x4260dd + ' in voice' + (_0x52c3d6 && _0x233309['listener'] ? ' · listening': ''): 'Voice call ·' + '\x20' + _0x4260dd + '\x20' + (_0xc2bf1f['KZbFl'](_0x4260dd, 0x1) ? 'person': 'people'), _0xb1877f['innerHTML'] = _0x416065['people']['map'](_0x10ff03)['join']('') + (_0x52c3d6 && _0x4260dd === 0x1 ? _0x261a9e(): ''), _0x591f51['hidden'] = !_0x52c3d6, _0x58f0f0['hidden'] = _0x52c3d6, _0x215ad2();
    } else _0x27d145 && (_0xc2bf1f['VkIJl'](clearInterval, _0x1e10f5), _0x23d83f['textContent'] = '', _0xb1877f['innerHTML'] = _0xc2bf1f['Ctxtm'](_0x4f993f, _0x1a9daf[_0x5dbbb2]), _0x591f51['hidden'] = !0x0, _0x58f0f0['hidden'] = !0x0);
    document['querySelecto' + 'rAll']('[data-voice=' + '"mute"]')['forEach'](_0x3fb794 => {
      let _0x278140 = _0x233309['muted'] || _0x233309['listener'];
      _0x3fb794['classList']['toggle']('off', _0x278140), _0x3fb794['disabled'] = !!_0x233309['listener'], _0x3fb794['innerHTML'] = '<i data-luci' + 'de=\x22' + (_0x278140 ? 'mic-off': 'mic') + '"></i>', _0x3fb794['title'] = _0x233309['listener'] ? 'You\x27re\x20liste' + 'ning: only s' + 'ome\x20people\x20c' + 'an speak her' + 'e': _0x233309['muted'] ? 'Unmute': 'Mute';
    }), document['querySelecto' + 'rAll']('[data-voice=' + '"ptt"]')['forEach'](_0x33339d => {
      _0x33339d['hidden'] = !_0x52c3d6 || _0x2b318f?.['mode'] !== 'ptt' || !!_0x233309['listener'];
    }), document['querySelecto' + 'rAll']('[data-voice=' + '\x22deafen\x22]')['forEach'](_0x2f8a44 => {
      _0x2f8a44['classList']['toggle']('off', _0x233309['deafened']), _0x2f8a44['innerHTML'] = '<i data-luci' + 'de=\x22' + (_0x233309['deafened'] ? 'headphone-of' + 'f': 'headphones') + '"></i>', _0x2f8a44['title'] = _0x233309['deafened'] ? 'Undeafen': 'Deafen';
    });
    let _0x33b6c3 = _0x15bd9a('sidebar-voic' + 'e-toggle');
    _0x33b6c3['classList']['toggle']('off', _0x233309['muted'] || _0x233309['deafened']), _0x33b6c3['innerHTML'] = '<i\x20data-luci' + 'de="' + (_0x233309['deafened'] ? 'headphone-of' + 'f': _0x233309['muted'] ? 'mic-off': 'chevron-up') + '"></i>', _0xd37d90['hidden'] = !_0x233309['channel'], _0x233309['channel'] && (_0x15bd9a('voice-panel-' + 'room')['textContent'] = _0x4f7cc5(_0x233309['channel'])), _0xc2bf1f['jEreq'](_0x656a70), _0x37b093();
  }
  function _0x656a70() {
    document['querySelecto' + 'rAll']('.channel-voi' + 'ce, .channel' + '-call-icon')['forEach'](_0x26107b => _0x26107b['remove']()), _0x529b9a['forEach']((_0x515513, _0x385208) => {
      let _0x9da8af = document['querySelecto' + 'r']('.channel-row' + '[data-channe' + 'l=\x22' + CSS['escape'](_0x385208) + '\x22]');
      if (!_0x9da8af) return;
      if (_0x1dc9ed(_0x385208)) {
        let _0x521e6 = document['createElemen' + 't']('span');
        _0x521e6['className'] = 'channel-call' + '-icon', _0x521e6['innerHTML'] = '<i\x20data-luci' + 'de=\x22volume-2' + '"></i>', _0x9da8af['appendChild'](_0x521e6);
        return;
      }
      let _0x26491c = document['createElemen' + 't']('div');
      _0x26491c['className'] = 'channel-voic' + 'e', _0x26491c['innerHTML'] = _0x515513['people']['map'](_0x46b77e => '<div\x20class=\x22' + 'channel-voic' + 'e-person' + (_0x33eaa3['has'](_0x46b77e['user']['id']) && !_0x46b77e['muted'] ? '\x20speaking': '') + ('">\n        <' + 'span class="' + 'channel-voic' + 'e-avatar">') + _0x48c5a5(_0x46b77e['user']) + ('</span><span' + '>') + _0x2b7ff1(_0x44058f(_0x46b77e['user'])) + ('</span>\n    ' + '    ') + (_0x46b77e['deafened'] ? '<i data-luci' + 'de="headphon' + 'e-off"></i>': _0x46b77e['muted'] ? '<i data-luci' + 'de="mic-off"' + '></i>': '') + '</div>')['join'](''), _0x9da8af['after'](_0x26491c);
    });
  }
  function _0x215ad2() {
    _0xc2bf1f['jPHXH'](clearInterval, _0x1e10f5);
    let _0x1cd143 = _0x529b9a['get'](_0x5dbbb2);
    if (!_0x1cd143) return;
    let _0x116479 = () => {
      let _0xeb9e30 = Math['max'](0x0, Math['floor']((Date['now']() - _0x1cd143['started_at']) / 0x3e8)), _0x30cf86 = Math['floor'](_0xeb9e30 / 0xe10), _0x46f053 = String(Math['floor'](_0xeb9e30 / 0x3c) % 0x3c)['padStart'](_0x30cf86 ? 0x2: 0x1, '0');
      _0x23d83f['textContent'] = '' + (_0x30cf86 ? _0x30cf86 + ':': '') + _0x46f053 + ':' + String(_0xeb9e30 % 0x3c)['padStart'](0x2, '0');
    };
    _0x116479(), _0x1e10f5 = setInterval(_0x116479, 0x3e8);
  }
  function _0x2dc8db(_0x5b7054, _0x18a07d, _0x4a7f89) {
    const _0x318bc9 = {
      'PrECB': function(_0x5dab28, _0x59e785) {
        return _0x5dab28 * _0x59e785;
      }, 'LIAsm': function(_0x2c8cdf, _0x2ba6a7) {
        return _0x2c8cdf < _0x2ba6a7;
      }, 'oNBQG': function(_0x1fe853, _0x26f3d9) {
        return _0x1fe853 - _0x26f3d9;
      }
    };
    let _0x14720c = _0x233309['ctx'];
    if (!_0x14720c) return () => {};
    let _0x2db398 = _0x14720c['createMediaS' + 'treamSource'](_0x5b7054), _0x2225a5 = _0x14720c['createAnalys' + 'er']();
    _0x2225a5['fftSize'] = 0x200, _0x2db398['connect'](_0x2225a5);
    let _0x2b89f3 = new Uint8Array(_0x2225a5['fftSize']), _0x1441ee = !0x1, _0x286bde = 0x0, _0x31fb7a = setInterval(() => {
      _0x2225a5['getByteTimeD' + 'omainData'](_0x2b89f3);
      let _0x1243f8 = 0x0;
      for (let _0x1dbddb = 0x0; _0x1dbddb < _0x2b89f3['length']; _0x1dbddb++) {
        let _0xc500a8 = (_0x2b89f3[_0x1dbddb] - 0x80) / 0x80;
        _0x1243f8 += _0x318bc9['PrECB'](_0xc500a8, _0xc500a8);
      }
      let _0x502b40 = Math['min'](0x1, Math['sqrt'](_0x1243f8 / _0x2b89f3['length']) * 0x4);
      _0x4a7f89?.(_0x502b40);
      let _0x4148f1 = performance['now']();
      _0x502b40 > 0.08 && (_0x286bde = _0x4148f1);
      let _0x4722ef = _0x318bc9['LIAsm'](_0x318bc9['oNBQG'](_0x4148f1, _0x286bde), 0x12c);
      _0x4722ef !== _0x1441ee && (_0x1441ee = _0x4722ef, _0x18a07d(_0x4722ef));
    }, 0x3c);
    return () => {
      clearInterval(_0x31fb7a);
      try {
        _0x2db398['disconnect']();
      } catch {}
    };
  }
  function _0x190311(_0x11ae1c, _0x28ead2) {
    _0x28ead2 ? _0x33eaa3['add'](_0x11ae1c): _0x33eaa3['delete'](_0x11ae1c);
    let _0x3a5859 = _0x529b9a['get'](_0x233309['channel'])?.['people']['find'](_0x411e0c => _0x411e0c['user']['id'] === _0x11ae1c);
    _0x27f3c2(_0x11ae1c, _0x28ead2 && !_0x3a5859?.['muted']);
  }
  async function _0x2819bf() {
    const _0x39d818 = {
      'YJHVK': function(_0x5e1fd6, _0x398e14) {
        return _0x5e1fd6(_0x398e14);
      }, 'wbQyk': function(_0x2199e3, _0x4a5cdc) {
        return _0x2199e3 * _0x4a5cdc;
      }
    };
    let _0x3b3528 = {
      'echoCancellation': !0x0, 'noiseSuppression': _0x15bd9a('vs-noise')['checked'], 'autoGainControl': !0x0
    };
    _0x233309['inputId'] && (_0x3b3528['deviceId'] = {
      'exact': _0x233309['inputId']
    });
    let _0x4840b4 = await navigator['mediaDevices']['getUserMedia']({
      'audio': _0x3b3528
    }), _0x3810dd = _0x4840b4['getAudioTrac' + 'ks']()[0x0];
    _0x3810dd['enabled'] = _0xc2bf1f['eRLgT'](_0xe7c23e), _0x233309['ctx'] ||= new AudioContext(), _0x233309['ctx']['resume']()['catch'](() => {}), _0x48be05['forEach'](_0x6a98e4 => {
      _0x6a98e4['pc']['getSenders']()['forEach'](_0x1cd5a1 => {
        (_0x1cd5a1['track']?.['kind'] === 'audio' || !_0x1cd5a1['track']) && _0x1cd5a1['replaceTrack'](_0x3810dd)['catch'](() => {});
      });
    }), _0x233309['stopMeter']?.(), _0x233309['stream']?.['getTracks']()['forEach'](_0x3a42d9 => _0x3a42d9['stop']()), _0x233309['stream'] = _0x4840b4, _0x233309['stopMeter'] = _0x2dc8db(_0x4840b4, _0x1d52fa => {
      _0x581f5c && _0x190311(_0x581f5c['id'], _0x1d52fa && _0xc2bf1f['lEbGU'](_0xe7c23e));
    }, _0x5e59ec => {
      _0x39d818['YJHVK'](_0x15bd9a, 'vs-meter-fil' + 'l')['style']['width'] = (_0xe7c23e() ? Math['round'](_0x39d818['wbQyk'](_0x5e59ec, 0x64)): 0x0) + '%';
    });
  }
  function _0x1a14af() {
    _0x233309['stopMeter']?.(), _0x233309['stopMeter'] = null, _0x233309['stream']?.['getTracks']()['forEach'](_0x37276a => _0x37276a['stop']()), _0x233309['stream'] = null, _0x233309['ctx']?.['close']()['catch'](() => {}), _0x233309['ctx'] = null;
  }
  function _0x27f3c2(_0x4578be, _0x1961fb) {
    if (_0xb1877f['querySelecto' + 'r']('.call-tile[d' + 'ata-user="' + _0x4578be + '\x22]')?.['classList']['toggle']('speaking', _0x1961fb), _0x233309['channel']) {
      let _0x17bf0e = document['querySelecto' + 'r']('.channel-row' + '[data-channe' + 'l=\x22' + CSS['escape'](_0x233309['channel']) + '\x22]'), _0x1cbc96 = _0x529b9a['get'](_0x233309['channel'])?.['people']['findIndex'](_0x25ac56 => _0x25ac56['user']['id'] === _0x4578be);
      _0x17bf0e && _0x1cbc96 >= 0x0 && _0x17bf0e['nextElementS' + 'ibling']?.['classList']['contains']('channel-voic' + 'e') && _0x17bf0e['nextElementS' + 'ibling']['children'][_0x1cbc96]?.['classList']['toggle']('speaking', _0x1961fb);
    }
  }
  function _0xd37080(_0x10dce2) {
    return new Promise(_0x1d14e0 => {
      const _0x55d730 = {
        'vdNLw': function(_0x3fd947, _0x1e43bd) {
          return _0x3fd947 === _0x1e43bd;
        }
      };
      if (_0x10dce2['iceGathering' + 'State'] === 'complete') {
        _0x1d14e0();
        return;
      }
      let _0x5980fd = setTimeout(_0x1d14e0, 0xbb8);
      _0x10dce2['addEventList' + 'ener']('icegathering' + 'statechange', () => {
        _0x55d730['vdNLw'](_0x10dce2['iceGathering' + 'State'], 'complete') && (clearTimeout(_0x5980fd), _0x1d14e0());
      });
    });
  }
  function _0x5c24d2(_0x2053d6, _0x295dc8) {
    _0x1a8dcb('signal', {
      'to': _0x2053d6, 'data': {
        'type': _0x295dc8['type'], 'sdp': _0x295dc8['sdp']
      }
    })['catch'](() => {});
  }
  function _0x504513(_0x5b0877) {
    let _0x250dce = _0x48be05['get'](_0x5b0877);
    if (_0x250dce) {
      _0x48be05['delete'](_0x5b0877), _0x250dce['stopMeter']?.();
      try {
        _0x250dce['pc']['close']();
      } catch {}_0x250dce['audio']?.['remove'](), _0x33eaa3['delete'](_0x5b0877);
    }
  }
  function _0x3bcffa(_0x4d1e00, _0x2071fe, _0x4323e7) {
    _0x504513(_0x4d1e00);
    let _0x37fb44 = new RTCPeerConnection({
      'iceServers': _0x233309['ice']
    }), _0x4f0f7f = {
      'pc': _0x37fb44, 'client': _0x2071fe, 'audio': null, 'stopMeter': null
    };
    return _0x48be05['set'](_0x4d1e00, _0x4f0f7f), _0x233309['stream']?.['getAudioTrac' + 'ks']()['forEach'](_0x34a985 => _0x37fb44['addTrack'](_0x34a985, _0x233309['stream'])), _0x233309['stream'] || _0x37fb44['addTransceiv' + 'er']('audio', {
      'direction': 'recvonly'
    }), _0x37fb44['ontrack'] = _0x118468 => _0x1c1fb8(_0x4d1e00, _0x118468['streams'][0x0] || new MediaStream([_0x118468['track']])), _0x37fb44['onconnection' + 'statechange'] = () => {
      _0xc2bf1f['Dqrqy'](_0x37fb44['connectionSt' + 'ate'], 'failed') && _0xc2bf1f['IlRRD'](_0x48be05['get'](_0x4d1e00), _0x4f0f7f) && _0x581f5c && _0x581f5c['id'] < _0x4d1e00 && _0x3bcffa(_0x4d1e00, _0x2071fe, !0x0);
    }, _0x4323e7 && ((async() => {
      try {
        await _0x37fb44['setLocalDesc' + 'ription'](await _0x37fb44['createOffer']()), await _0xd37080(_0x37fb44), _0xc2bf1f['dMpNt'](_0x48be05['get'](_0x4d1e00), _0x4f0f7f) && _0x5c24d2(_0x4d1e00, _0x37fb44['localDescrip' + 'tion']);
      } catch (_0x44f681) {
        console['error']('voice\x20offer', _0x44f681);
      }
    })()), _0x4f0f7f;
  }
  let _0x1d25ba = null;
  function _0x3fa87a() {
    _0x15bd9a('call-user-po' + 'p')['hidden'] = !0x0, _0x1d25ba = null;
  }
  function _0xfe923e() {
    if (!_0x1d25ba) return;
    let _0x1e426c = _0x305ded['has'](_0x1d25ba['id']);
    _0x15bd9a('cup-name')['textContent'] = _0x44058f(_0x1d25ba), _0x15bd9a('cup-volume')['value'] = String(_0xc2bf1f['KGytD'](_0x2a51e5, _0x1d25ba['id'])), _0x15bd9a('cup-volume-v' + 'al')['textContent'] = _0x2a51e5(_0x1d25ba['id']) + '%', _0x15bd9a('cup-mute')['innerHTML'] = '<i data-luci' + 'de=\x22' + (_0x1e426c ? 'volume-2': 'volume-x') + '\x22></i>' + (_0x1e426c ? 'Unmute for m' + 'e': 'Mute for me'), _0xc2bf1f['hThYv'](_0x15bd9a, 'cup-mute')['classList']['toggle']('on', _0x1e426c), _0x37b093();
  }
  document['addEventList' + 'ener']('click', _0xc9ba31 => {
    let _0x25a365 = _0x15bd9a('call-user-po' + 'p');
    if (_0x25a365['contains'](_0xc9ba31['target'])) return;
    let _0x28d544 = _0xc9ba31['target']['closest']('#call-tiles ' + '.call-tile[d' + 'ata-user]'), _0x31fce3 = _0x28d544 ? Number(_0x28d544['dataset']['user']): null;
    if (!_0x28d544 || !_0x581f5c || _0x31fce3 === _0x581f5c['id'] || !_0x233309['channel'] || _0x1d25ba?.['id'] === _0x31fce3) {
      _0x3fa87a();
      return;
    }
    let _0x2c776f = _0x529b9a['get'](_0x233309['channel'])?.['people']['find'](_0x5c7c67 => _0x5c7c67['user']['id'] === _0x31fce3);
    if (!_0x2c776f) {
      _0x3fa87a();
      return;
    }
    _0x1d25ba = _0x2c776f['user'], _0xfe923e(), _0x25a365['hidden'] = !0x1;
    let _0x5ac0f = _0x28d544['getBoundingC' + 'lientRect'](), _0x570e28 = _0x3a35e6['getBoundingC' + 'lientRect']();
    _0x25a365['style']['left'] = Math['max'](0x8, Math['min'](_0x5ac0f['left'] - _0x570e28['left'] + _0x5ac0f['width'] / 0x2 - 0x78, _0x570e28['width'] - 0xf8)) + 'px', _0x25a365['style']['top'] = _0x5ac0f['bottom'] - _0x570e28['top'] + 0x6 + 'px';
  }), _0x15bd9a('cup-volume')['addEventList' + 'ener']('input', _0x1624eb => {
    _0x1d25ba && (_0x2b318f['users'][_0x1d25ba['id']] = Number(_0x1624eb['target']['value']), _0x1e1d47(), _0x351ada(), _0x15bd9a('cup-volume-v' + 'al')['textContent'] = _0x1624eb['target']['value'] + '%');
  }), _0x15bd9a('cup-mute')['addEventList' + 'ener']('click', () => {
    _0x1d25ba && (_0x38a6d1(_0x1d25ba['id'], !_0x305ded['has'](_0x1d25ba['id'])), _0xfe923e());
  });
  let _0x21490c = 'achroma-voic' + 'e-muted';
  var _0x305ded = new Set(_0x3ab2a8(_0x21490c));
  function _0x3ab2a8(_0x5547d2) {
    try {
      let _0x1ef063 = JSON['parse'](localStorage['getItem'](_0x5547d2) || '[]');
      return Array['isArray'](_0x1ef063) ? _0x1ef063: [];
    } catch {
      return[];
    }
  }
  let _0x5f49d6 = 'achroma-voic' + 'e-prefs';
  var _0x2b318f = ((() => {
    let _0x30f106 = {
      'volume': 0x64, 'users': {}, 'mode': 'vad', 'pttKey': 'Backquote', 'pttLabel': '`'
    };
    try {
      let _0x2d0938 = JSON['parse'](localStorage['getItem'](_0x5f49d6) || '{}');
      return Object['assign'](_0x30f106, _0x2d0938 && typeof _0x2d0938 == 'object' ? _0x2d0938: {});
    } catch {
      return _0x30f106;
    }
  })());
  function _0x1e1d47() {
    try {
      localStorage['setItem'](_0x5f49d6, JSON['stringify'](_0x2b318f));
    } catch {}
  }
  let _0x2a51e5 = _0x205fdc => {
    let _0x827bd9 = Number(_0x2b318f['users']?.[_0x205fdc]);
    return Number['isFinite'](_0x827bd9) ? _0x827bd9: 0x64;
  };
  function _0xc85d7a(_0x36c65f) {
    let _0x48961f = _0x233309['channel'] ? _0x529b9a['get'](_0x233309['channel'])?.['people']['find'](_0x3abd1f => _0x3abd1f['user']['id'] === _0x36c65f): null;
    return!_0x48961f || _0x48961f['speaker'] !== !0x1;
  }
  function _0x351ada() {
    _0x48be05['forEach']((_0x3a4897, _0x3eddb9) => {
      _0x3a4897['audio'] && (_0x3a4897['audio']['muted'] = _0x233309['deafened'] || _0x305ded['has'](_0x3eddb9) || _0x34c068['has'](_0x3eddb9) || !_0xc2bf1f['rsypg'](_0xc85d7a, _0x3eddb9), _0x3a4897['audio']['volume'] = Math['max'](0x0, Math['min'](0x1, _0xc2bf1f['znBtU'](_0x2b318f['volume'], 0x64) * (_0x2a51e5(_0x3eddb9) / 0x64))));
    });
  }
  var _0x4e2ad6 = !0x1, _0x3de094 = null, _0x53f5a5 = !0x1;
  function _0xe7c23e() {
    return!_0x233309['muted'] && !_0x233309['listener'] && (_0x2b318f['mode'] !== 'ptt' || _0x4e2ad6);
  }
  function _0x162468() {
    _0x233309['stream']?.['getAudioTrac' + 'ks']()['forEach'](_0x52a221 => {
      _0x52a221['enabled'] = _0xe7c23e();
    }), !_0xe7c23e() && _0x581f5c && _0x190311(_0x581f5c['id'], !0x1), document['querySelecto' + 'rAll']('[data-voice=' + '"ptt"]')['forEach'](_0x3b5b79 => _0x3b5b79['classList']['toggle']('held', _0x4e2ad6));
  }
  function _0xc849b7() {
    _0x2b318f['mode'] === 'ptt' && _0x233309['channel'] && !_0x233309['listener'] && (clearTimeout(_0x3de094), _0x4e2ad6 || (_0x4e2ad6 = !0x0, _0x162468()));
  }
  function _0x3dd235(_0xeb9780) {
    clearTimeout(_0x3de094), _0x3de094 = setTimeout(() => {
      _0x4e2ad6 && (_0x4e2ad6 = !0x1, _0x162468());
    }, _0xeb9780 ? 0x0: 0x96);
  }
  let _0x53f2a9 = _0x217ad8 => !!_0x217ad8 && (_0x217ad8['isContentEdi' + 'table'] || /^(INPUT|TEXTAREA|SELECT)$/['test'](_0x217ad8['tagName']));
  document['addEventList' + 'ener']('keydown', _0x26a8cd => {
    _0x53f5a5 || _0x26a8cd['code'] !== _0x2b318f['pttKey'] || _0x26a8cd['repeat'] || _0x53f2a9(_0x26a8cd['target']) && _0x26a8cd['key']['length'] === 0x1 || _0xc849b7();
  }), document['addEventList' + 'ener']('keyup', _0x9d536b => {
    _0xc2bf1f['vwwmf'](_0x9d536b['code'], _0x2b318f['pttKey']) && _0x3dd235();
  }), window['addEventList' + 'ener']('blur', () => _0x3dd235(!0x0)), document['addEventList' + 'ener']('pointerdown', _0x24cacb => {
    _0x24cacb['target']['closest']('[data-voice=' + '"ptt"]') && (_0x24cacb['preventDefau' + 'lt'](), _0xc849b7());
  }), ['pointerup', 'pointercance' + 'l']['forEach'](_0xe1f722 => document['addEventList' + 'ener'](_0xe1f722, () => {
    _0x4e2ad6 && _0xc2bf1f['GxMJW'](_0x2b318f['mode'], 'ptt') && _0xc2bf1f['hSufk'](_0x3dd235);
  }));
  function _0x38a6d1(_0x30bdb3, _0x129679) {
    _0x129679 ? _0x305ded['add'](_0x30bdb3): _0x305ded['delete'](_0x30bdb3);
    try {
      localStorage['setItem'](_0x21490c, JSON['stringify']([..._0x305ded]));
    } catch {}_0x351ada(), _0xc2bf1f['ciRaf'](_0xfcb35c);
  }
  function _0x1c1fb8(_0xb65b12, _0x1d5cbe) {
    let _0x594dd = _0x48be05['get'](_0xb65b12);
    _0x594dd && (_0x594dd['audio'] || (_0x594dd['audio'] = document['createElemen' + 't']('audio'), _0x594dd['audio']['autoplay'] = !0x0, _0x594dd['audio']['hidden'] = !0x0, _0x5c71ec()['appendChild'](_0x594dd['audio'])), _0x594dd['audio']['srcObject'] = _0x1d5cbe, _0x351ada(), _0x233309['outputId'] && _0x594dd['audio']['setSinkId'] && _0x594dd['audio']['setSinkId'](_0x233309['outputId'])['catch'](() => {}), _0x594dd['audio']['play']()['catch'](() => {}), _0x594dd['stopMeter']?.(), _0x594dd['stopMeter'] = _0x2dc8db(_0x1d5cbe, _0x2c5196 => _0x190311(_0xb65b12, _0x2c5196)));
  }
  async function _0x76465({
    from: _0x374a53, client: _0x1876b2, data: _0x331a34
  }) {
    if (_0x233309['channel'] && (_0x233309['stream'] || _0x233309['listener']) && _0x331a34) try {
      if (_0xc2bf1f['jWWTR'](_0x331a34['type'], 'offer')) {
        let _0x4c8ac3 = _0xc2bf1f['LsFZg'](_0x3bcffa, _0x374a53, _0x1876b2, !0x1);
        await _0x4c8ac3['pc']['setRemoteDes' + 'cription'](_0x331a34), await _0x4c8ac3['pc']['setLocalDesc' + 'ription'](await _0x4c8ac3['pc']['createAnswer']()), await _0xd37080(_0x4c8ac3['pc']), _0x48be05['get'](_0x374a53) === _0x4c8ac3 && _0x5c24d2(_0x374a53, _0x4c8ac3['pc']['localDescrip' + 'tion']);
      } else {
        if (_0x331a34['type'] === 'answer') {
          let _0x1edaee = _0x48be05['get'](_0x374a53);
          _0x1edaee && _0x1edaee['pc']['signalingSta' + 'te'] === 'have-local-o' + 'ffer' && await _0x1edaee['pc']['setRemoteDes' + 'cription'](_0x331a34);
        }
      }
    } catch (_0x3f2feb) {
      console['error']('voice\x20signal', _0x3f2feb);
    }
  }
  function _0x3769a2(_0x3e0e9a) {
    return!!(_0x581f5c && _0x3e0e9a && (_0x3e0e9a['author'] && _0x3e0e9a['author']['id'] === _0x581f5c['id'] || _0x581f5c['role'] && _0xc2bf1f['sGCjq'](_0x581f5c['role']['permissions'], 0x1)));
  }
  function _0x4c44ac(_0x2b026b) {
    return _0x2b026b === 'solved' ? '<i\x20data-luci' + 'de="check"><' + '/i>Solved': 'Open';
  }
  function _0x350ba4(_0x32c0b8) {
    let _0x2aea43 = _0x575ffa(_0x32c0b8);
    _0x15bd9a('room-main')['classList']['toggle']('forum-room', _0x2aea43), _0x15bd9a('forum-view')['hidden'] = !_0x2aea43, _0x2aea43 && (_0x15bd9a('forum-new-bt' + 'n')['hidden'] = !_0x581f5c || !_0x37b0a4(_0x32c0b8) || !!_0x1b71bc());
    let _0x312883 = _0x50b1e6(_0x32c0b8) ? _0x5d0941['get'](_0x32c0b8): null;
    if (_0x15bd9a('forum-post-b' + 'ar')['hidden'] = !_0x312883, !_0x312883) return;
    let _0x5ed07a = _0x1a9daf[_0x312883['forum']];
    _0x15bd9a('forum-back-l' + 'abel')['textContent'] = _0x5ed07a ? '#' + _0x5ed07a['name']: 'Back', _0x38ad2d(_0x312883), document['querySelecto' + 'rAll']('.channel-row' + '[data-channe' + 'l]')['forEach'](_0x19d08e => _0x19d08e['classList']['toggle']('current', _0x19d08e['dataset']['channel'] === _0x312883['forum']));
  }
  function _0x38ad2d(_0x989e5c) {
    let _0x470c48 = _0x15bd9a('forum-post-s' + 'tatus');
    _0x470c48['className'] = 'forum-status' + (_0x989e5c['status'] === 'solved' ? '\x20solved': ''), _0x470c48['innerHTML'] = _0x4c44ac(_0x989e5c['status']), _0x15bd9a('forum-post-p' + 'rivate')['hidden'] = !_0x989e5c['private'], _0x15bd9a('forum-post-p' + 'rivate')['lastChild']['textContent'] = _0x989e5c['author']?.['id'] === _0x581f5c?.['id'] ? 'Only you and' + ' staff': 'Only staff a' + 'nd the poste' + 'r';
    let _0x5b6029 = _0xc2bf1f['enzJu'](_0x3769a2, _0x989e5c), _0x541252 = _0x15bd9a('forum-post-s' + 'olve');
    _0x541252['hidden'] = !_0x5b6029, _0x541252['innerHTML'] = _0x989e5c['status'] === 'solved' ? '<i data-luci' + 'de=\x22rotate-c' + 'cw\x22></i><spa' + 'n>Reopen</sp' + 'an>': '<i data-luci' + 'de=\x22check\x22><' + '/i><span>Mar' + 'k solved</sp' + 'an>', _0x15bd9a('forum-post-d' + 'elete')['hidden'] = !_0x5b6029, _0x37b093();
  }
  async function _0x5ceadb(_0x9f08d8) {
    try {
      let _0xa41dfc = await fetch('/api/chat/fo' + 'rum-posts/' + _0x9f08d8['slice'](0x3));
      if (!_0xa41dfc['ok']) return null;
      let {
        post: _0x33ede7
      }
      = await _0xa41dfc['json']();
      return _0x33ede7 && _0x5d0941['set'](_0x33ede7['channel'], _0x33ede7), _0x33ede7 || null;
    } catch {
      return null;
    }
  }
  async function _0x256c73(_0x10a736) {
    if (_0x10a736) _0xa75303(_0x27bc5c['lists']['get'](_0x38b12e) || null);
    else {
      if (_0xc2bf1f['fuyjG'](Date['now'](), _0x27bc5c['loadedAt']) < 0x3a98) return;
    }
    try {
      let _0x4dc877 = await fetch('/api/chat/fo' + 'rums/' + encodeURIComponent(_0x38b12e) + '/posts');
      if (_0x4dc877['status'] === 0x191) {
        _0x3f41c1();
        return;
      }
      if (!_0x4dc877['ok'] || _0x38b12e !== _0x5dbbb2) return;
      let _0x104f32 = (await _0x4dc877['json']())['posts'] || [];
      _0x27bc5c['loadedAt'] = Date['now'](), _0x104f32['forEach'](_0x566610 => _0x5d0941['set'](_0x566610['channel'], _0x566610)), _0x27bc5c['lists']['set'](_0x38b12e, _0x104f32), _0x38b12e === _0x5dbbb2 && _0xa75303(_0x104f32);
    } catch {}
  }
  function _0xa75303(_0x3fbcfa) {
    let _0x1f3eb3 = _0x15bd9a('forum-list'), _0x4c6069 = _0x15bd9a('forum-empty');
    if (!_0x3fbcfa) {
      _0x1f3eb3['innerHTML'] = '<div class="' + 'room-loading' + '"><span clas' + 's=\x22chat-spin' + 'ner"></span>' + '</div>', _0x4c6069['hidden'] = !0x0;
      return;
    }
    let _0x4c16a6 = _0x15bd9a('forum-search')['value']['trim']()['toLowerCase'](), _0x31fd50 = _0x3fbcfa['filter'](_0xdab455 => (_0x27bc5c['filter'] === 'all' || _0xdab455['status'] === _0x27bc5c['filter']) && (!_0x4c16a6 || _0xdab455['title']['toLowerCase']()['includes'](_0x4c16a6) || (_0xdab455['preview'] || '')['toLowerCase']()['includes'](_0x4c16a6)));
    _0x1f3eb3['replaceChild' + 'ren'](..._0x31fd50['map'](_0x4b424a)), _0x4c6069['hidden'] = _0xc2bf1f['BYiId'](_0x31fd50['length'], 0x0), _0xc2bf1f['BSqjT'](_0x15bd9a, 'forum-empty-' + 'text')['textContent'] = _0x3fbcfa['length'] ? 'No\x20posts\x20mat' + 'ch.': 'No posts yet' + '. Start the ' + 'first one.', _0xc2bf1f['LwfXo'](_0x37b093);
  }
  function _0x23de5f(_0x2241d9) {
    return _0x2241d9['type'] === 'gif' ? _0x2241d9['url']: _0xc2bf1f['AEkFL'](_0x50afdf, _0x2241d9);
  }
  function _0x4b424a(_0x34e7d6) {
    const _0x646bcc = {
      'jfGAF': function(_0x32cc60, _0x480a2e) {
        return _0x32cc60(_0x480a2e);
      }
    };
    let _0x13c526 = document['createElemen' + 't']('button');
    _0x13c526['type'] = 'button', _0x13c526['className'] = 'forum-card', _0x13c526['innerHTML'] = '\n      <div ' + 'class="forum' + '-card-main">' + '\x0a\x20\x20\x20\x20\x20\x20\x20\x20<di' + 'v\x20class=\x22for' + 'um-card-head' + '\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20' + ' <span class' + '="forum-stat' + 'us' + (_0x34e7d6['status'] === 'solved' ? ' solved': '') + '\x22>' + _0xc2bf1f['Lmjvv'](_0x4c44ac, _0x34e7d6['status']) + ('</span>\x0a\x20\x20\x20\x20' + '\x20\x20\x20\x20\x20\x20') + (_0x34e7d6['private'] ? '<span\x20class=' + '\x22forum-priva' + 'te\x22\x20title=\x22O' + 'nly staff an' + 'd\x20the\x20person' + '\x20who\x20posted\x20' + 'it\x20can\x20see\x20t' + 'his"><i data' + '-lucide="loc' + 'k"></i></spa' + 'n>': '') + ('\n          <' + 'span class="' + 'forum-card-t' + 'itle"></span' + '>\n        </' + 'div>\n       ' + '\x20<p\x20class=\x22f' + 'orum-card-pr' + 'eview"></p>\n' + '\x20\x20\x20\x20\x20\x20\x20\x20<div' + ' class="foru' + 'm-card-meta"' + '>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20') + (_0x34e7d6['author'] ? '<span class=' + '\x22forum-card-' + 'avatar">' + _0x48c5a5(_0x34e7d6['author']) + '</span>': '') + ('\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<' + 'span class="' + 'forum-card-a' + 'uthor"></spa' + 'n><span>·</s' + 'pan><span cl' + 'ass="forum-c' + 'ard-time"></' + 'span>\n      ' + '    <span cl' + 'ass="forum-c' + 'ard-replies"' + '\x20title=\x22Repl' + 'ies"><i data' + '-lucide="mes' + 'sage-square"' + '></i>') + Number(_0x34e7d6['replies'] || 0x0)['toLocaleStri' + 'ng']() + ('</span>\x0a\x20\x20\x20\x20' + '    </div>\n ' + '\x20\x20\x20\x20\x20</div>'), _0x13c526['querySelecto' + 'r']('.forum-card-' + 'title')['textContent'] = _0x34e7d6['title'];
    let _0x4f76cb = _0x13c526['querySelecto' + 'r']('.forum-card-' + 'preview');
    if (_0x4f76cb['textContent'] = _0x34e7d6['preview'] || '', _0x4f76cb['hidden'] = !_0x34e7d6['preview'], _0x13c526['querySelecto' + 'r']('.forum-card-' + 'author')['textContent'] = _0x34e7d6['author'] ? _0x44058f(_0x34e7d6['author']): 'Deleted acco' + 'unt', _0x13c526['querySelecto' + 'r']('.forum-card-' + 'time')['textContent'] = _0x1a7017(_0x34e7d6['created_at']), _0x34e7d6['image']) {
      let _0x36bd55 = document['createElemen' + 't']('img');
      _0x36bd55['className'] = 'forum-card-t' + 'humb', _0x36bd55['alt'] = '', _0x36bd55['loading'] = 'lazy', _0x36bd55['src'] = _0x23de5f(_0x34e7d6['image']), _0x36bd55['onerror'] = () => _0x36bd55['remove'](), _0x13c526['append'](_0x36bd55);
    }
    return _0x13c526['addEventList' + 'ener']('click', () => {
      _0x5d0941['set'](_0x34e7d6['channel'], _0x34e7d6), _0x646bcc['jfGAF'](_0x3db857, _0x34e7d6['channel']);
    }), _0x13c526;
  }
  _0x15bd9a('forum-search')['addEventList' + 'ener']('input', () => _0xa75303(_0x27bc5c['lists']['get'](_0x5dbbb2) || [])), _0x15bd9a('forum-filter')['addEventList' + 'ener']('click', _0x55a240 => {
    let _0xf18f79 = _0x55a240['target']['closest']('button[data-' + 'filter]');
    _0xf18f79 && (_0x27bc5c['filter'] = _0xf18f79['dataset']['filter'], _0xc2bf1f['Pnmmx'](_0x15bd9a, 'forum-filter')['querySelecto' + 'rAll']('button')['forEach'](_0x384298 => {
      _0x384298['classList']['toggle']('selected', _0x384298 === _0xf18f79), _0x384298['setAttribute']('aria-checked', String(_0x384298 === _0xf18f79));
    }), _0xc2bf1f['mrYHM'](_0xa75303, _0x27bc5c['lists']['get'](_0x5dbbb2) || []));
  }), _0x15bd9a('forum-back')['addEventList' + 'ener']('click', () => {
    let _0x28a02f = _0x5d0941['get'](_0x5dbbb2);
    _0x28a02f && _0x3db857(_0x28a02f['forum']);
  });
  function _0x249014(_0x23006f) {
    _0x5d0941['set'](_0x23006f['channel'], _0x23006f);
    let _0x337591 = _0x27bc5c['lists']['get'](_0x23006f['forum']);
    _0x337591 && _0x27bc5c['lists']['set'](_0x23006f['forum'], _0x337591['map'](_0x81f078 => _0x81f078['id'] === _0x23006f['id'] ? _0x23006f: _0x81f078));
  }
  _0xc2bf1f['sQJVZ'](_0x15bd9a, 'forum-post-s' + 'olve')['addEventList' + 'ener']('click', async() => {
    let _0x5ba4f8 = _0x5d0941['get'](_0x5dbbb2);
    if (!_0x5ba4f8) return;
    let _0x5fe957 = _0x15bd9a('forum-post-s' + 'olve');
    _0x5fe957['disabled'] = !0x0;
    try {
      let _0x59441e = await fetch('/api/chat/fo' + 'rum-posts/' + _0x5ba4f8['id'], {
        'method': 'PATCH', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'status': _0x5ba4f8['status'] === 'solved' ? 'open': 'solved'
        })
      }), _0x5c58cb = await _0x59441e['json']()['catch'](() => ({}));
      if (!_0x59441e['ok']) {
        _0xc2bf1f['SQrJy'](_0x227489, _0x5c58cb['error'] || 'That\x20didn’t\x20' + 'save.');
        return;
      }
      _0xc2bf1f['LkTwx'](_0x249014, _0x5c58cb['post']), _0x5dbbb2 === _0x5c58cb['post']['channel'] && _0x38ad2d(_0x5c58cb['post']);
    } catch {
      _0x227489('Could not re' + 'ach the serv' + 'er.');
    } finally {
      _0x5fe957['disabled'] = !0x1;
    }
  }), _0x15bd9a('forum-post-d' + 'elete')['addEventList' + 'ener']('click', async() => {
    let _0xcf161c = _0x5d0941['get'](_0x5dbbb2);
    if (_0xcf161c && window['confirm']('Delete “' + _0xcf161c['title'] + ('”\x20and\x20all\x20it' + 's replies?'))) try {
      let _0x1ca68e = await fetch('/api/chat/fo' + 'rum-posts/' + _0xcf161c['id'], {
        'method': 'DELETE'
      }), _0x39ad5d = await _0x1ca68e['json']()['catch'](() => ({}));
      if (!_0x1ca68e['ok']) {
        _0x227489(_0x39ad5d['error'] || 'Could\x20not\x20de' + 'lete that po' + 'st.');
        return;
      }
      _0x5d0941['delete'](_0xcf161c['channel']);
      let _0x2d1fbf = _0x27bc5c['lists']['get'](_0xcf161c['forum']);
      _0x2d1fbf && _0x27bc5c['lists']['set'](_0xcf161c['forum'], _0x2d1fbf['filter'](_0x15ebd8 => _0x15ebd8['id'] !== _0xcf161c['id'])), _0x3db857(_0xcf161c['forum']);
    } catch {
      _0x227489('Could not re' + 'ach the serv' + 'er.');
    }
  });
  let _0x11894d = {
    'ctl': _0x5e9269(_0x15bd9a('forum-modal')), 'name': _0xc2bf1f['yTZvK'](_0x15bd9a, 'fm-name'), 'text': _0x15bd9a('fm-text'), 'sub': _0xc2bf1f['UwMai'](_0x15bd9a, 'fm-sub'), 'attachWrap': _0x15bd9a('fm-attach-wr' + 'ap'), 'attachBtn': _0xc2bf1f['BxFCC'](_0x15bd9a, 'fm-attach-bt' + 'n'), 'input': _0x15bd9a('fm-attach-in' + 'put'), 'preview': _0x15bd9a('fm-attach-pr' + 'eview'), 'img': _0xc2bf1f['dunpf'](_0x15bd9a, 'fm-attach-im' + 'g'), 'status': _0x15bd9a('fm-attach-st' + 'atus'), 'remove': _0x15bd9a('fm-attach-re' + 'move'), 'error': _0x15bd9a('fm-error'), 'save': _0xc2bf1f['GVooR'](_0x15bd9a, 'fm-save')
  }, _0x5f5270 = null;
  function _0x2b70f3(_0x3566b2) {
    _0x11894d['error']['textContent'] = _0x3566b2 || '', _0x11894d['error']['hidden'] = !_0x3566b2;
  }
  function _0x3105df() {
    _0x5f5270?.['xhr'] && _0x5f5270['xhr']['abort'](), _0x5f5270?.['url'] && URL['revokeObject' + 'URL'](_0x5f5270['url']), _0x5f5270 = null, _0x11894d['preview']['hidden'] = !0x0, _0x11894d['attachBtn']['hidden'] = !0x1, _0x11894d['input']['value'] = '', _0x11894d['save']['disabled'] = !0x1;
  }
  function _0x4872f3() {
    _0x575ffa(_0x5dbbb2) && (_0x11894d['forum'] = _0x5dbbb2, _0x11894d['sub']['textContent'] = 'in #' + _0x1a9daf[_0x5dbbb2]['name'], _0x11894d['name']['value'] = '', _0x11894d['text']['value'] = '', _0xc2bf1f['sJwtM'](_0x15bd9a, 'fm-private')['checked'] = !0x1, _0x3105df(), _0x2b70f3(''), _0x11894d['attachWrap']['hidden'] = !_0x24b56a(), _0x11894d['ctl']['open'](), setTimeout(() => _0x11894d['name']['focus'](), 0x32));
  }
  _0xc2bf1f['wtSBx'](_0x15bd9a, 'forum-new-bt' + 'n')['addEventList' + 'ener']('click', _0x4872f3), _0x15bd9a('fm-close')['addEventList' + 'ener']('click', () => _0x11894d['ctl']['close']()), _0x11894d['attachBtn']['addEventList' + 'ener']('click', () => _0x11894d['input']['click']()), _0x11894d['remove']['addEventList' + 'ener']('click', _0x3105df), _0x11894d['input']['addEventList' + 'ener']('change', () => {
    let _0x49b555 = _0x11894d['input']['files']?.[0x0];
    if (!_0x49b555) return;
    if (!_0x49b555['type']['startsWith']('image/')) {
      _0x2b70f3('Pick an imag' + 'e (PNG, JPG,' + ' WebP or GIF' + ').');
      return;
    }
    if (_0x49b555['size'] > (_0x565e78() ? _0x3c05e2: _0x147268)) {
      _0x2b70f3(_0x565e78() ? 'Images can b' + 'e\x20at\x20most\x205\x20' + 'MB.': 'Files can be' + ' at most 25 ' + 'MB.');
      return;
    }
    _0x3105df(), _0x2b70f3('');
    let _0x2ade67 = new XMLHttpRequest(), _0x5dd6f4 = {
      'upload': null, 'xhr': _0x2ade67, 'url': URL['createObject' + 'URL'](_0x49b555)
    };
    _0x5f5270 = _0x5dd6f4, _0x11894d['img']['src'] = _0x5dd6f4['url'], _0x11894d['status']['textContent'] = 'Uploading…', _0x11894d['preview']['hidden'] = !0x1, _0x11894d['attachBtn']['hidden'] = !0x0, _0x11894d['save']['disabled'] = !0x0, _0x2ade67['upload']['addEventList' + 'ener']('progress', _0x1f0c70 => {
      _0x5f5270 === _0x5dd6f4 && _0x1f0c70['lengthComput' + 'able'] && _0x1f0c70['loaded'] < _0x1f0c70['total'] && (_0x11894d['status']['textContent'] = 'Uploading ' + Math['round'](_0x1f0c70['loaded'] / _0x1f0c70['total'] * 0x64) + '%');
    }), _0x2ade67['addEventList' + 'ener']('load', () => {
      if (_0xc2bf1f['cxXyy'](_0x5f5270, _0x5dd6f4)) return;
      let _0xf82780 = {};
      try {
        _0xf82780 = JSON['parse'](_0x2ade67['responseText']);
      } catch {}if (_0x5dd6f4['xhr'] = null, _0x2ade67['status'] !== 0xc8 || !_0xf82780['upload']) {
        _0x3105df(), _0x2b70f3(_0xf82780['error'] || 'Could not up' + 'load\x20that\x20im' + 'age.');
        return;
      }
      _0x5dd6f4['upload'] = _0xf82780['upload'], _0x11894d['status']['textContent'] = _0xf82780['upload']['name'] + ' · ' + _0x4ccd4d(_0xf82780['upload']['size']), _0x11894d['save']['disabled'] = !0x1;
    }), _0x2ade67['addEventList' + 'ener']('error', () => {
      _0x5f5270 === _0x5dd6f4 && (_0x3105df(), _0x2b70f3('Could not up' + 'load that im' + 'age.'));
    }), _0x2ade67['open']('POST', '/api/chat/up' + 'loads'), _0x2ade67['setRequestHe' + 'ader']('Content-Type', 'application/' + 'octet-stream'), _0x2ade67['setRequestHe' + 'ader']('X-File-Name', encodeURIComponent(_0x49b555['name'] || 'screenshot.p' + 'ng')), _0x2ade67['send'](_0x49b555);
  }), _0x11894d['save']['addEventList' + 'ener']('click', async() => {
    let _0x1b51b3 = _0x11894d['name']['value']['trim'](), _0x1b7db5 = _0x11894d['text']['value']['trim']();
    if (!_0x1b51b3) {
      _0x2b70f3('Give your po' + 'st a title.'), _0x11894d['name']['focus']();
      return;
    }
    if (!_0x1b7db5 && !_0x5f5270?.['upload']) {
      _0xc2bf1f['mouRn'](_0x2b70f3, 'Say what hap' + 'pened, or at' + 'tach a scree' + 'nshot.'), _0x11894d['text']['focus']();
      return;
    }
    _0xc2bf1f['PygOY'](_0x2b70f3, ''), _0x11894d['save']['disabled'] = !0x0;
    try {
      let _0xa2a273 = await _0xc2bf1f['tUGYd'](fetch, '/api/chat/fo' + 'rums/' + _0xc2bf1f['nPHwc'](encodeURIComponent, _0x11894d['forum']) + '/posts', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'title': _0x1b51b3, 'text': _0x1b7db5, 'private': _0xc2bf1f['NJgKZ'](_0x15bd9a, 'fm-private')['checked'], 'attachment': _0x5f5270?.['upload'] ? {
            'type': 'file', 'token': _0x5f5270['upload']['token']
          }
          : null
        })
      }), _0x2bf6e6 = await _0xa2a273['json']()['catch'](() => ({}));
      if (_0xc2bf1f['otldy'](_0xa2a273['status'], 0x191)) {
        _0x3f41c1();
        return;
      }
      if (!_0xa2a273['ok']) {
        _0xc2bf1f['kZjsv'](_0x2b70f3, _0x2bf6e6['error'] || 'Could\x20not\x20po' + 'st that.');
        return;
      }
      let _0xec5def = _0x2bf6e6['post'];
      _0x5d0941['set'](_0xec5def['channel'], _0xec5def), _0x27bc5c['lists']['set'](_0xec5def['forum'], [_0xec5def, ..._0x27bc5c['lists']['get'](_0xec5def['forum']) || []]), _0x5f5270 = null, _0x11894d['ctl']['close'](), _0x3db857(_0xec5def['channel']);
    } catch {
      _0x2b70f3('Could not re' + 'ach\x20the\x20serv' + 'er.');
    } finally {
      _0x11894d['save']['disabled'] = !0x1;
    }
  }), _0x11894d['name']['addEventList' + 'ener']('keydown', _0x10c31b => {
    _0x10c31b['key'] === 'Enter' && (_0x10c31b['preventDefau' + 'lt'](), _0x11894d['text']['focus']());
  });
  let _0x590c24 = null;
  function _0x2c3b5f(_0x3ab1e4, _0x30260a) {
    if (_0x3ab1e4 === 'chat:typing') {
      if (_0xc2bf1f['oOiEj'](_0x30260a['channel'], _0x5dbbb2) || !_0x30260a['user'] || _0x30260a['user']['id'] === _0x581f5c?.['id'] || _0x34c068['has'](_0x30260a['user']['id'])) return;
      _0x52704d['set'](_0x30260a['user']['id'], {
        'name': _0x44058f(_0x30260a['user']), 'until': Math['min'](_0x30260a['until'] || 0x0, Date['now']() + 0x1f40)
      }), _0x1ed89b();
      return;
    }
    if (_0x3ab1e4 === 'chat:msg') {
      let _0x3cf0cf = _0x30260a['message'];
      if (!_0x3cf0cf) return;
      if (_0x3cf0cf['channel'] === _0x5dbbb2 && _0x52704d['delete'](_0x3cf0cf['user_id']) && _0x1ed89b(), _0x3cf0cf['channel'] === _0x5dbbb2) {
        if (_0x27cc51 !== _0xed4a43 || _0x3cf0cf['id'] <= _0x374d21) return;
        let _0x4f462c = _0xc2bf1f['eRLgT'](_0x52d919);
        _0x479e66(_0x3cf0cf, !0x1)['classList']['add']('msg-in'), _0x374d21 = _0x3cf0cf['id'], _0x4f462c && (_0xc2bf1f['giotB'](_0x63cc26), _0x38972d()), _0x1fcb97();
        return;
      }
      if (_0x50b1e6(_0x3cf0cf['channel'])) {
        _0x575ffa(_0x5dbbb2) && (_0x27bc5c['loadedAt'] = 0x0, _0x256c73(!0x1));
        return;
      }
      if (_0x581f5c && _0x3cf0cf['user_id'] === _0x581f5c['id']) return;
      if (_0x1dc9ed(_0x3cf0cf['channel']))!_0x23f951['has'](_0x3cf0cf['channel']) && !_0x367405['has'](_0x3cf0cf['channel']) && _0x91d9b5(), _0x116dc9 && (_0x116dc9['dms'][_0x3cf0cf['channel']] = (_0x116dc9['dms'][_0x3cf0cf['channel']] || 0x0) + 0x1);
      else {
        if (_0x116dc9) {
          let _0x9d059 = _0x116dc9['channels'][_0x3cf0cf['channel']] || (_0x116dc9['channels'][_0x3cf0cf['channel']] = {
            'unread': 0x0, 'mentions': 0x0
          });
          _0x9d059['unread'] += 0x1, _0x117632(_0x3cf0cf) && (_0x9d059['mentions'] += 0x1);
        }
      }
      _0x4d75f4();
    } else {
      if (_0x3ab1e4 === 'chat:edit') _0x30260a['message']?.['channel'] === _0x5dbbb2 && _0x3f1622(_0x30260a['message']);
      else {
        if (_0x3ab1e4 === 'chat:del') {
          if (_0x30260a['channel'] && _0x30260a['channel'] !== _0x5dbbb2) return;
          for (let _0x6333c6 of _0x30260a['ids'] || []) _0x257866['querySelecto' + 'r']('.msg[data-id' + '=\x22' + _0x6333c6 + '\x22]')?.['remove']();
          _0x42319c();
        } else {
          if (_0x3ab1e4 === 'chat:react') {
            if (_0x30260a['channel'] !== _0x5dbbb2 || _0x590c24) return;
            _0x590c24 = setTimeout(() => {
              _0x590c24 = null, _0x1200eb();
            }, 0x320);
          } else _0x3ab1e4 === 'chat:activit' + 'y' ? _0xc2bf1f['UKmUX'](_0x30260a['channel'], _0x5dbbb2) && _0x27b192['push'](_0x30260a): _0x3ab1e4 === 'chat:resync' ? _0xc2bf1f['vPqsu'](_0x30260a['channel'], _0x5dbbb2) && _0x5cb640(!0x0): _0x3ab1e4 === 'chat:channel' + 's' ? _0x1023f5(): _0xc2bf1f['GxMJW'](_0x3ab1e4, 'chat:friends') ? _0x91d9b5(): _0x3ab1e4 === 'chat:mod' && _0x5cb640(!0x1);
        }
      }
    }
  }
  function _0x1fe3c8(_0x17a7c9, _0x1f244d) {
    if (_0xc2bf1f['duLhZ'](_0x17a7c9, 'live')) {
      let _0x195cc9 = _0x38aae8;
      _0x38aae8 = !0x0, _0x195cc9 || (_0x5cb640(!0x1), _0x1200eb(), _0xadd0de(), _0x4e08e5 && _0xc2bf1f['AGsyj'](_0x7e2e74));
      return;
    }
    if (_0x17a7c9['startsWith']('chat:')) {
      _0x38aae8 && _0x2c3b5f(_0x17a7c9, _0x1f244d);
      return;
    }
    _0xc2bf1f['qbBSp'](_0x17a7c9, 'state') ? _0x4903cc(_0x1f244d['calls'] || []): _0xc2bf1f['nWKNN'](_0x17a7c9, 'signal') ? _0x76465(_0x1f244d): _0xc2bf1f['fpZWp'](_0x17a7c9, 'ring') ? _0x1f244d['caller'] && _0xc2bf1f['cShrH'](_0x352f0b, _0x1f244d['channel'], _0x1f244d['caller'], _0x1f244d['group']): _0x17a7c9 === 'ring_end' && _0x330ce7 === _0x1f244d['channel'] && _0xc2bf1f['ijnRu'](_0x142d23);
  }
  function _0x4903cc(_0x3f6640) {
    if (_0x529b9a['clear'](), _0x3f6640['forEach'](_0x1fa977 => _0x529b9a['set'](_0x1fa977['channel'], {
      'started_at': _0x1fa977['started_at'], 'people': _0x1fa977['people']
    })), _0x233309['channel'] && !_0x233309['joining'] && _0x581f5c) {
      let _0xac1422 = _0x529b9a['get'](_0x233309['channel'])?.['people'] || [];
      !_0xac1422['some'](_0x30dbb0 => _0x30dbb0['user']['id'] === _0x581f5c['id']) && Date['now']() - _0x233309['rejoinAt'] > 0x1388 && (_0x233309['rejoinAt'] = Date['now'](), _0xc2bf1f['cHUSZ'](_0x2e7b37));
      let _0x184cf4 = new Set(_0xac1422['map'](_0x472b47 => _0x472b47['user']['id']));
      _0x48be05['forEach']((_0x591361, _0x505ce2) => {
        _0x184cf4['has'](_0x505ce2) || _0x504513(_0x505ce2);
      });
    }
    _0xfcb35c();
  }
  function _0x6ab3e4() {
    _0x1c3e62?.['stop'](), _0x1c3e62 = _0xc2bf1f['clZSk'](_0x2c349b, {
      'client': _0x3b9fce, 'onEvent': _0x1fe3c8, 'onClose': () => {
        _0x38aae8 && (_0x38aae8 = !0x1, _0x4e08e5 && _0x7e2e74());
      }
    });
  }
  function _0x4cb52d() {
    _0x1c3e62?.['stop'](), _0x1c3e62 = null, _0x38aae8 = !0x1, _0x529b9a['clear']();
  }
  async function _0xf4d3cf(_0x204b70) {
    let _0x1219a4 = await _0x1a8dcb('join', {
      'channel': _0x204b70, 'client': _0x3b9fce, 'muted': _0x233309['muted'], 'deafened': _0x233309['deafened']
    });
    _0x233309['ice'] = _0x1219a4['ice'] || [], _0x233309['rejoinAt'] = Date['now'](), (_0x1219a4['peers'] || [])['forEach'](_0x156cff => _0x3bcffa(_0x156cff['id'], _0x156cff['client'], !0x0));
  }
  async function _0x2e7b37() {
    let _0xa135d3 = _0x233309['channel'];
    if (_0xa135d3) {
      _0x48be05['forEach']((_0x3f4f96, _0x167609) => _0x504513(_0x167609));
      try {
        await _0xf4d3cf(_0xa135d3);
      } catch {
        _0x20448b();
      }
    }
  }
  async function _0xd2e51f(_0xe03d7d) {
    if (_0x581f5c && _0x233309['channel'] !== _0xe03d7d && !_0x233309['joining']) {
      if (_0x233309['channel'] && _0x20448b(), _0x233309['channel'] = _0xe03d7d, _0x233309['joining'] = !0x0, _0x330ce7 === _0xe03d7d && _0x142d23(), _0xfcb35c(), _0x233309['listener'] = _0xc2bf1f['qhElm'](_0x5bded3, _0xe03d7d) && !_0xc2bf1f['uQOkI'](_0x37b0a4, _0xe03d7d), _0x233309['listener']) _0x233309['ctx'] ||= new AudioContext(), _0x233309['ctx']['resume']()['catch'](() => {});
      else try {
        await _0x2819bf();
      } catch {
        _0x233309['channel'] = null, _0x233309['joining'] = !0x1, _0x227489('Allow\x20microp' + 'hone access ' + 'to\x20join\x20voic' + 'e\x20calls.'), _0xfcb35c();
        return;
      }
      try {
        await _0xc2bf1f['WZRxb'](_0xf4d3cf, _0xe03d7d);
      } catch (_0x3ddd3d) {
        _0x233309['joining'] = !0x1, _0x20448b({
          'quiet': !0x0
        }), _0x227489(_0x3ddd3d['message'] || 'Couldn\x27t\x20joi' + 'n the call.');
        return;
      }
      _0x233309['joining'] = !0x1, _0xfcb35c();
    }
  }
  function _0x20448b({
    quiet: _0x3d16a0 = !0x1
  }
  = {}) {
    if (!_0x233309['channel']) return;
    let _0x42514c = _0x529b9a['get'](_0x233309['channel']);
    _0xc2bf1f['mFviy'](_0x42514c, _0x581f5c) && (_0x42514c['people'] = _0x42514c['people']['filter'](_0x35b0e5 => _0x35b0e5['user']['id'] !== _0x581f5c['id']), _0x42514c['people']['length'] || _0x529b9a['delete'](_0x233309['channel'])), _0x3d16a0 || _0xc2bf1f['KGuqD'](_0x1a8dcb, 'leave', {
      'client': _0x3b9fce
    }, {
      'keepalive': !0x0
    })['catch'](() => {}), _0x233309['channel'] = null, _0x233309['joining'] = !0x1, _0x233309['listener'] = !0x1, _0x4e2ad6 = !0x1, _0x3fa87a(), _0x48be05['forEach']((_0xcc3814, _0xfffa96) => _0x504513(_0xfffa96)), _0x33eaa3['clear'](), _0x1a14af(), _0x25d051['close'](), _0xc2bf1f['IuBie'](_0xfcb35c);
  }
  function _0x125cb6() {
    _0x233309['channel'] && !_0x233309['joining'] && _0x1a8dcb('state', {
      'muted': _0x233309['muted'], 'deafened': _0x233309['deafened']
    })['catch'](() => {});
  }
  function _0x2ca562(_0x5955d4) {
    _0x233309['muted'] = _0x5955d4, !_0x5955d4 && _0x233309['deafened'] && (_0x233309['deafened'] = !0x1), _0xc2bf1f['LwfXo'](_0x162468), _0x351ada();
    let _0x43c505 = _0xc2bf1f['hkBxm'](_0x3ff62b);
    _0x43c505 && (_0x43c505['muted'] = _0x233309['muted'], _0x43c505['deafened'] = _0x233309['deafened']), _0x125cb6(), _0xfcb35c();
  }
  function _0x3ddb71(_0x4e2c0e) {
    _0x233309['deafened'] = _0x4e2c0e, _0x233309['muted'] = _0x4e2c0e ? !0x0: _0x233309['muted'], _0x2ca562(_0x233309['muted']);
  }
  function _0x104c78() {
    _0xc2bf1f['kMHGb'](_0x15bd9a, 'vs-volume')['value'] = String(_0x2b318f['volume']), _0x15bd9a('vs-volume-va' + 'l')['textContent'] = _0x2b318f['volume'] + '%', _0x15bd9a('vs-mode')['querySelecto' + 'rAll']('button')['forEach'](_0x480757 => {
      let _0x24a183 = _0x480757['dataset']['mode'] === _0x2b318f['mode'];
      _0x480757['classList']['toggle']('selected', _0x24a183), _0x480757['setAttribute']('aria-checked', String(_0x24a183));
    }), _0xc2bf1f['CnFNm'](_0x15bd9a, 'vs-ptt-wrap')['hidden'] = _0x2b318f['mode'] !== 'ptt', _0x15bd9a('vs-ptt-key')['textContent'] = _0x53f5a5 ? 'Press a key…': _0x2b318f['pttLabel'] || _0x2b318f['pttKey'];
  }
  _0x15bd9a('vs-volume')['addEventList' + 'ener']('input', _0x23c25b => {
    _0x2b318f['volume'] = Number(_0x23c25b['target']['value']), _0x1e1d47(), _0xc2bf1f['oBRuW'](_0x351ada), _0x15bd9a('vs-volume-va' + 'l')['textContent'] = _0x2b318f['volume'] + '%';
  }), _0x15bd9a('vs-mode')['addEventList' + 'ener']('click', _0x28c96f => {
    let _0x4a3486 = _0x28c96f['target']['closest']('button[data-' + 'mode]');
    _0x4a3486 && (_0x2b318f['mode'] = _0x4a3486['dataset']['mode'], _0x1e1d47(), _0x4e2ad6 = !0x1, _0x162468(), _0xc2bf1f['hkBxm'](_0x104c78), _0xfcb35c());
  }), _0xc2bf1f['fIESV'](_0x15bd9a, 'vs-ptt-key')['addEventList' + 'ener']('click', () => {
    _0x53f5a5 = !0x0, _0x104c78();
  }), document['addEventList' + 'ener']('keydown', _0x424fa4 => {
    _0x53f5a5 && (_0x424fa4['preventDefau' + 'lt'](), _0x424fa4['stopPropagat' + 'ion'](), _0x53f5a5 = !0x1, _0x424fa4['key'] !== 'Escape' && (_0x2b318f['pttKey'] = _0x424fa4['code'], _0x2b318f['pttLabel'] = _0x424fa4['key'] === '\x20' ? 'Space': _0x424fa4['key']['length'] === 0x1 ? _0x424fa4['key']['toUpperCase'](): _0x424fa4['code']['replace'](/^(Key|Digit)/, '')['replace'](/(Left|Right)$/, '\x20($1)'), _0x1e1d47()), _0xc2bf1f['RGXLQ'](_0x104c78));
  }, !0x0);
  async function _0x443ee3() {
    _0x53f5a5 = !0x1, _0x104c78(), _0x25d051['open']();
    try {
      let _0x1c4348 = await navigator['mediaDevices']['enumerateDev' + 'ices'](), _0x411c76 = (_0x400016, _0x42a077, _0x31b143) => {
        let _0x19f62e = _0x1c4348['filter'](_0x1a79c1 => _0x1a79c1['kind'] === _0x42a077);
        _0x400016['innerHTML'] = _0x19f62e['length'] ? _0x19f62e['map']((_0xee4636, _0x47500f) => '<option valu' + 'e=\x22' + _0x2b7ff1(_0xee4636['deviceId']) + '\x22' + (_0xee4636['deviceId'] === _0x31b143 ? '\x20selected': '') + '>' + _0x2b7ff1(_0xee4636['label'] || (_0x42a077 === 'audioinput' ? 'Microphone': 'Speaker') + '\x20' + (_0x47500f + 0x1)) + '</option>')['join'](''): '<option valu' + 'e=\x22\x22>Default' + '</option>';
      };
      _0x411c76(_0x15bd9a('vs-input'), 'audioinput', _0x233309['inputId']), _0x411c76(_0x15bd9a('vs-output'), 'audiooutput', _0x233309['outputId']), _0x15bd9a('vs-output')['disabled'] = !('setSinkId' in HTMLMediaElement['prototype']);
    } catch {}
  }
  function _0x352f0b(_0x27ea33, _0x5d431b, _0x11bbb4 = null) {
    _0x233309['channel'] || (_0x330ce7 = _0x27ea33, _0x181a5a = _0x5d431b, _0x5cd18d = _0x11bbb4, _0xc2bf1f['yMTWd'](_0x15bd9a, 'call-incomin' + 'g-avatar')['innerHTML'] = _0xc2bf1f['jWKRy'](_0x48c5a5, _0x5d431b), _0x15bd9a('call-incomin' + 'g-name')['textContent'] = _0x44058f(_0x5d431b), _0xc2bf1f['qwJMy'](_0x15bd9a, 'call-incomin' + 'g-sub')['textContent'] = _0x11bbb4 ? 'Calling ' + _0x11bbb4['name']: 'Incoming voi' + 'ce call', _0x9dcaa0['hidden'] = !0x1, _0xc2bf1f['socBP'](_0xfcb35c));
  }
  function _0x142d23() {
    _0x330ce7 = null, _0x181a5a = null, _0x5cd18d = null, _0x9dcaa0['hidden'] = !0x0, _0xfcb35c();
  }
  function _0x4cca43() {
    let _0x2fddec = _0x330ce7;
    _0x142d23(), _0x2fddec && _0x1a8dcb('decline', {
      'channel': _0x2fddec
    })['catch'](() => {});
  }
  let _0x2ced87 = _0x50324b => {
    _0x15bd9a('sidebar-voic' + 'e')['classList']['toggle']('open', _0x50324b), _0x15bd9a('sidebar-voic' + 'e-toggle')['setAttribute']('aria-expande' + 'd', String(_0x50324b));
  };
  _0x15bd9a('sidebar-voic' + 'e-toggle')['addEventList' + 'ener']('click', () => _0x2ced87(!_0x15bd9a('sidebar-voic' + 'e')['classList']['contains']('open'))), document['addEventList' + 'ener']('click', _0x13992e => {
    _0x13992e['target']['closest']('#sidebar-voi' + 'ce') || _0xc2bf1f['lDMof'](_0x2ced87, !0x1);
  }), document['addEventList' + 'ener']('click', _0x10a05b => {
    let _0x4418a5 = _0x10a05b['target']['closest']('[data-voice]');
    if (!_0x4418a5) return;
    let _0x4807ee = _0x4418a5['dataset']['voice'];
    _0x4807ee === 'join' ? _0xd2e51f(_0x5dbbb2): _0x4807ee === 'leave' ? _0x20448b(): _0x4807ee === 'mute' ? _0x2ca562(!_0x233309['muted']): _0x4807ee === 'deafen' ? _0x3ddb71(!_0x233309['deafened']): _0xc2bf1f['duLhZ'](_0x4807ee, 'settings') ? _0x443ee3(): _0x4807ee === 'accept' ? _0xc2bf1f['jWKRy'](_0x15bd9a, 'call-accept')['click'](): _0x4807ee === 'decline' && _0x4cca43();
  }), _0x40a6ee['addEventList' + 'ener']('click', () => {
    _0x233309['channel'] !== _0x5dbbb2 && _0xd2e51f(_0x5dbbb2);
  }), _0xc2bf1f['lRzto'](_0x15bd9a, 'voice-panel-' + 'room')['addEventList' + 'ener']('click', () => {
    _0x233309['channel'] && _0x3db857(_0x233309['channel']);
  }), _0x15bd9a('call-stage-c' + 'ollapse')['addEventList' + 'ener']('click', () => {
    _0x233309['collapsed'] = !_0x233309['collapsed'], _0x3a35e6['classList']['toggle']('collapsed', _0x233309['collapsed']);
  }), _0x15bd9a('call-accept')['addEventList' + 'ener']('click', () => {
    let _0x30a440 = _0x330ce7;
    _0x142d23(), _0x30a440 && (_0x3db857(_0x30a440), _0xd2e51f(_0x30a440));
  }), _0xc2bf1f['nUqmJ'](_0x15bd9a, 'call-decline')['addEventList' + 'ener']('click', _0x4cca43), _0xc2bf1f['dgtWO'](_0x15bd9a, 'vs-done')['addEventList' + 'ener']('click', () => _0x25d051['close']()), _0xc2bf1f['CJJXC'](_0x15bd9a, 'vs-input')['addEventList' + 'ener']('change', _0x1c55c9 => {
    _0x233309['inputId'] = _0x1c55c9['target']['value'], _0x233309['channel'] && _0x2819bf()['catch'](() => {});
  }), _0x15bd9a('vs-output')['addEventList' + 'ener']('change', _0x465874 => {
    _0x233309['outputId'] = _0x465874['target']['value'], _0x48be05['forEach'](_0x32fb12 => _0x32fb12['audio']?.['setSinkId']?.(_0x233309['outputId'])['catch'](() => {}));
  }), window['addEventList' + 'ener']('pagehide', () => {
    _0x233309['channel'] && _0x1a8dcb('leave', {
      'client': _0x3b9fce
    }, {
      'keepalive': !0x0
    })['catch'](() => {});
  }), _0x15bd9a('vs-noise')['addEventList' + 'ener']('change', () => {
    _0x233309['channel'] && _0x2819bf()['catch'](() => {});
  });
  function _0x2ced4b(_0x5d1fd6) {
    if (_0x581f5c && _0x5d1fd6) {
      try {
        sessionStorage['removeItem']('c2');
      } catch {}(_0x1a9daf[_0x5d1fd6] || _0x1dc9ed(_0x5d1fd6)) && (_0x3db857(_0x5d1fd6), _0xc2bf1f['Ctxtm'](_0xd2e51f, _0x5d1fd6));
    }
  }
  _0x27de6b?.['addEventList' + 'ener']('message', _0x8f1f29 => {
    _0x8f1f29['data']?.['type'] === 'accept' && _0x2ced4b(_0x8f1f29['data']['channel']), _0xc2bf1f['nJrtW'](_0x8f1f29['data']?.['type'], 'open') && _0xc2bf1f['nbMyC'](_0x1a214f, _0x8f1f29['data']['channel']);
  });
  let _0x4f500e = 'achroma-open' + '-chat';
  function _0x1a214f(_0x11d794) {
    if (_0x581f5c && _0x11d794) {
      try {
        sessionStorage['removeItem'](_0x4f500e);
      } catch {}(_0x1a9daf[_0x11d794] || _0x1dc9ed(_0x11d794) || _0x50b1e6(_0x11d794)) && _0x3db857(_0x11d794);
    }
  }
  function _0x1283ee() {
    try {
      let _0x35512d = JSON['parse'](sessionStorage['getItem'](_0x4f500e) || 'null');
      _0x35512d && Date['now']() - _0x35512d['at'] < 0xea60 && _0xc2bf1f['lZhNF'](_0x1a214f, _0x35512d['channel']);
    } catch {}
  }
  function _0x2b81cf() {
    try {
      let _0x3e49f7 = JSON['parse'](sessionStorage['getItem']('c2') || 'null');
      _0x3e49f7 && Date['now']() - _0x3e49f7['at'] < 0xea60 && _0x2ced4b(_0x3e49f7['channel']);
    } catch {}
  }
  _0x463b6a(_0x5dbbb2), _0x37b093(), ((async() => {
    for (let _0x592a47 = 0x0; ; _0x592a47++) {
      let _0x29338a = null;
      try {
        _0x29338a = await fetch('/api/chat/me', {
          'cache': 'no-store'
        });
      } catch {}if (_0x29338a && (_0x29338a['ok'] || _0x29338a['status'] === 0x191)) {
        let _0x1cead2 = _0x29338a['ok'] ? await _0x29338a['json']()['catch'](() => null): {
          'user': null
        };
        if (_0x1cead2) {
          _0xc2bf1f['wtSBx'](_0x15bd9a, 'chat-boot')['hidden'] = !0x0, _0x15bd9a('gif-btn')['hidden'] = _0x1cead2['gifs'] === !0x1, _0x1cead2['user'] ? _0x195f5a(_0x1cead2['user'], _0x1cead2): _0xda9e45['hidden'] = !0x1;
          return;
        }
      }
      await new Promise(_0x5ce78d => setTimeout(_0x5ce78d, Math['min'](0x2710, 0x3e8 * 0x2**_0x592a47)));
    }
  })()), _0x5e3477?.['addEventList' + 'ener']('message', _0x384ff6 => {
    let _0x965263 = _0x384ff6['data'] || {};
    if (_0xc2bf1f['dMpNt'](_0x965263['type'], 'signedout')) {
      _0x581f5c && _0x3f41c1();
      return;
    }
    if (_0x965263['type'] === 'user' && _0x965263['user']) {
      if (!_0x581f5c || _0xc2bf1f['VRehb'](_0x581f5c['id'], _0x965263['user']['id'])) {
        _0x581f5c && _0x3f41c1(), _0x195f5a(_0x965263['user']);
        return;
      }
      _0x581f5c = _0x965263['user'], _0x31e8cc['textContent'] = _0x44058f(_0x581f5c), _0x338c1b(), _0x463b6a(_0x5dbbb2), _0x4ad4a8();
    }
  });
}
var w = _0x2925aa();
function T() {
  const _0x5919a8 = {
    'KCsjx': function(_0x5f2cd6) {
      return _0x5f2cd6();
    }
  };
  return (0x0, Pe['useEffect'])(() => {
    _0x5919a8['KCsjx'](C);
  }, []), (0x0, Pe['useEffect'])(() => _0x5c6b5b({
    'nav': {
      'on': '.channel-row', 'keep': '[data-act]'
    }, 'members': '.member-row'
  }), []), (0x0, w['jsxs'])(w['Fragment'], {
    'children': [(0x0, w['jsx'])('div', {
      'className': 'chat-boot', 'id': 'chat-boot', 'aria-label': 'Loading chat', 'children': (0x0, w['jsx'])('span', {
        'className': 'chat-spinner'
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'auth-screen', 'id': 'auth-screen', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'auth-body', 'children': [(0x0, w['jsx'])('h1', {
          'children': 'Sign in to c' + 'hat'
        }), (0x0, w['jsx'])('p', {
          'className': 'auth-sub', 'children': 'Chat uses yo' + 'ur Achroma a' + 'ccount.'
        }), (0x0, w['jsx'])('div', {
          'className': 'auth-form', 'children': (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'auth-submit', 'id': 'auth-open-ac' + 'count', 'children': 'Sign in or c' + 'reate\x20an\x20acc' + 'ount'
          })
        })]
      })
    }), (0x0, w['jsxs'])('div', {
      'className': 'chat-room', 'id': 'chat-room', 'hidden': !0x0, 'children': [(0x0, w['jsxs'])('aside', {
        'className': 'chat-sidebar', 'data-drawer': 'nav', 'children': [(0x0, w['jsx'])('div', {
          'className': 'sidebar-head' + 'ing', 'children': 'Chat'
        }), (0x0, w['jsxs'])('nav', {
          'className': 'channel-nav', 'children': [(0x0, w['jsx'])('div', {
            'className': 'channel-grou' + 'ps', 'id': 'channel-grou' + 'ps'
          }), (0x0, w['jsxs'])('div', {
            'className': 'channel-grou' + 'p', 'children': [(0x0, w['jsxs'])('div', {
              'className': 'channel-grou' + 'p-label', 'children': [(0x0, w['jsx'])('span', {
                'children': 'Direct messa' + 'ges'
              }), (0x0, w['jsx'])('span', {
                'className': 'cg-tools cg-' + 'tools-always', 'children': (0x0, w['jsxs'])('button', {
                  'type': 'button', 'className': 'cg-btn\x20cg-bt' + 'n-label', 'id': 'new-group-bt' + 'n', 'title': 'New\x20group\x20ch' + 'at', 'children': [(0x0, w['jsx'])('i', {
                    'data-lucide': 'plus'
                  }), 'New Group']
                })
              })]
            }), (0x0, w['jsxs'])('label', {
              'className': 'dm-search', 'id': 'dm-search-wr' + 'ap', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'search'
              }), (0x0, w['jsx'])('input', {
                'type': 'text', 'id': 'dm-search', 'placeholder': 'Find\x20a\x20conve' + 'rsation', 'autoComplete': 'off', 'spellCheck': !0x1, 'aria-label': 'Find\x20a\x20conve' + 'rsation'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'dm-search-cl' + 'ear', 'id': 'dm-search-cl' + 'ear', 'aria-label': 'Clear search', 'hidden': !0x0, 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'x'
                })
              })]
            }), (0x0, w['jsx'])('div', {
              'className': 'friend-reque' + 'sts', 'id': 'friend-reque' + 'sts'
            }), (0x0, w['jsx'])('div', {
              'className': 'channel-list', 'id': 'dm-list'
            }), (0x0, w['jsx'])('p', {
              'className': 'dm-empty', 'id': 'dm-search-em' + 'pty', 'hidden': !0x0
            }), (0x0, w['jsx'])('p', {
              'className': 'dm-empty', 'id': 'dm-empty', 'hidden': !0x0, 'children': 'Add\x20friends\x20' + 'from\x20their\x20p' + 'rofile to me' + 'ssage\x20them.'
            })]
          })]
        }), (0x0, w['jsx'])('div', {
          'className': 'voice-panel', 'id': 'voice-panel', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
            'className': 'voice-panel-' + 'row', 'children': [(0x0, w['jsxs'])('div', {
              'className': 'voice-panel-' + 'info', 'children': [(0x0, w['jsxs'])('span', {
                'className': 'voice-panel-' + 'status', 'children': [(0x0, w['jsx'])('i', {
                  'data-lucide': 'signal'
                }), (0x0, w['jsx'])('span', {
                  'children': 'Connected'
                })]
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'voice-panel-' + 'room', 'id': 'voice-panel-' + 'room'
              })]
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'voice-panel-' + 'settings', 'data-voice': 'settings', 'aria-label': 'Voice\x20settin' + 'gs', 'title': 'Voice settin' + 'gs', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'settings-2'
              })
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'voice-panel-' + 'leave', 'data-voice': 'leave', 'aria-label': 'Disconnect', 'title': 'Disconnect', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'phone-off'
              })
            })]
          })
        }), (0x0, w['jsxs'])('div', {
          'className': 'sidebar-user', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'status-menu', 'id': 'status-menu', 'hidden': !0x0, 'children': [(0x0, w['jsxs'])('div', {
              'className': 'status-banne' + 'r', 'id': 'status-banne' + 'r', 'children': [(0x0, w['jsx'])('img', {
                'id': 'status-banne' + 'r-img', 'alt': '', 'hidden': !0x0
              }), (0x0, w['jsx'])('span', {
                'className': 'status-bubbl' + 'e\x20status-bub' + 'ble-card', 'id': 'status-card-' + 'text', 'hidden': !0x0
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'status-card', 'children': [(0x0, w['jsx'])('span', {
                'className': 'status-card-' + 'avatar', 'id': 'status-card-' + 'avatar'
              }), (0x0, w['jsx'])('strong', {
                'id': 'status-card-' + 'name'
              }), (0x0, w['jsx'])('span', {
                'id': 'status-card-' + 'handle'
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'status-menu-' + 'group', 'children': [(0x0, w['jsxs'])('button', {
                'type': 'button', 'className': 'status-menu-' + 'item', 'id': 'status-curre' + 'nt', 'aria-expanded': 'false', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'status-dot', 'id': 'status-curre' + 'nt-dot'
                }), (0x0, w['jsx'])('span', {
                  'id': 'status-curre' + 'nt-label'
                }), (0x0, w['jsx'])('i', {
                  'data-lucide': 'chevron-righ' + 't'
                })]
              }), (0x0, w['jsx'])('div', {
                'className': 'status-optio' + 'ns', 'id': 'status-optio' + 'ns', 'role': 'radiogroup', 'aria-label': 'Status', 'hidden': !0x0
              }), (0x0, w['jsx'])('input', {
                'id': 'status-text', 'type': 'text', 'maxLength': '60', 'autoComplete': 'off', 'placeholder': 'Set\x20a\x20custom' + '\x20status', 'aria-label': 'Custom statu' + 's'
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'status-menu-' + 'group', 'children': [(0x0, w['jsxs'])('button', {
                'type': 'button', 'className': 'status-menu-' + 'item', 'id': 'status-profi' + 'le', 'children': [(0x0, w['jsx'])('i', {
                  'data-lucide': 'user'
                }), 'View profile']
              }), (0x0, w['jsxs'])('button', {
                'type': 'button', 'className': 'status-menu-' + 'item', 'id': 'signout-btn', 'children': [(0x0, w['jsx'])('i', {
                  'data-lucide': 'log-out'
                }), 'Sign out']
              })]
            })]
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'sidebar-user' + '-info', 'id': 'profile-self' + '-btn', 'aria-label': 'Your status ' + 'and profile', 'aria-expanded': 'false', 'aria-haspopup': 'true', 'children': [(0x0, w['jsxs'])('span', {
              'className': 'sidebar-user' + '-avatar-wrap', 'children': [(0x0, w['jsx'])('span', {
                'className': 'sidebar-user' + '-avatar', 'id': 'sidebar-avat' + 'ar'
              }), (0x0, w['jsx'])('span', {
                'className': 'sidebar-user' + '-dot', 'id': 'sidebar-pres' + 'ence'
              })]
            }), (0x0, w['jsxs'])('span', {
              'className': 'sidebar-user' + '-text', 'children': [(0x0, w['jsx'])('span', {
                'className': 'sidebar-user' + '-name', 'id': 'room-me'
              }), (0x0, w['jsxs'])('span', {
                'className': 'sidebar-user' + '-lines', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'sidebar-user' + '-status', 'id': 'sidebar-stat' + 'us'
                }), (0x0, w['jsx'])('span', {
                  'className': 'sidebar-user' + '-handle', 'id': 'sidebar-hand' + 'le'
                })]
              })]
            })]
          }), (0x0, w['jsxs'])('div', {
            'className': 'sidebar-voic' + 'e', 'id': 'sidebar-voic' + 'e', 'children': [(0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'sidebar-sign' + 'out\x20sidebar-' + 'voice-toggle', 'id': 'sidebar-voic' + 'e-toggle', 'aria-label': 'Mic and soun' + 'd', 'title': 'Mic\x20and\x20soun' + 'd', 'aria-expanded': 'false', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'chevron-up'
              })
            }), (0x0, w['jsxs'])('div', {
              'className': 'sidebar-voic' + 'e-pop', 'children': [(0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'sidebar-sign' + 'out', 'data-voice': 'mute', 'aria-label': 'Mute', 'title': 'Mute', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'mic'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'sidebar-sign' + 'out', 'data-voice': 'deafen', 'aria-label': 'Deafen', 'title': 'Deafen', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'headphones'
                })
              })]
            })]
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'sidebar-sign' + 'out', 'id': 'settings-btn', 'aria-label': 'Account sett' + 'ings', 'title': 'Account\x20sett' + 'ings', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'settings'
            })
          })]
        })]
      }), (0x0, w['jsxs'])('main', {
        'className': 'chat-main', 'id': 'room-main', 'children': [(0x0, w['jsxs'])('header', {
          'className': 'room-head', 'children': [(0x0, w['jsx'])(_0x2f63b7, {
            'name': 'nav', 'label': 'Channels'
          }), (0x0, w['jsx'])('span', {
            'className': 'room-icon', 'id': 'room-icon', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'hash'
            })
          }), (0x0, w['jsxs'])('div', {
            'className': 'room-title', 'children': [(0x0, w['jsx'])('h2', {
              'id': 'room-title', 'children': 'general'
            }), (0x0, w['jsx'])('span', {
              'className': 'room-sub', 'id': 'room-sub', 'children': 'Chat with ev' + 'erybody'
            })]
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'room-head-bt' + 'n room-call-' + 'btn', 'id': 'room-call-bt' + 'n', 'title': 'Start\x20a\x20voic' + 'e call', 'aria-label': 'Start a voic' + 'e call', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'phone'
            }), (0x0, w['jsx'])('span', {
              'id': 'room-call-la' + 'bel', 'children': 'Call'
            })]
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'room-head-bt' + 'n', 'id': 'room-group-b' + 'tn', 'hidden': !0x0, 'title': 'Group member' + 's', 'aria-label': 'Group member' + 's', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'users'
            }), (0x0, w['jsx'])('span', {
              'id': 'room-group-c' + 'ount'
            })]
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'room-head-ic' + 'on', 'id': 'room-search-' + 'btn', 'title': 'Search\x20messa' + 'ges', 'aria-label': 'Search messa' + 'ges', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'search'
            })
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'room-head-ic' + 'on', 'id': 'room-pins-bt' + 'n', 'title': 'Pinned\x20messa' + 'ges', 'aria-label': 'Pinned messa' + 'ges', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'pin'
            })
          }), (0x0, w['jsx'])(_0x2f63b7, {
            'name': 'members', 'label': 'Members', 'icon': 'users'
          })]
        }), (0x0, w['jsxs'])('section', {
          'className': 'room-panel', 'id': 'room-panel', 'hidden': !0x0, 'aria-labelledby': 'room-panel-t' + 'itle', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'room-panel-t' + 'op', 'children': [(0x0, w['jsx'])('strong', {
              'id': 'room-panel-t' + 'itle'
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'room-panel-c' + 'lose', 'id': 'room-panel-c' + 'lose', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'x'
              })
            })]
          }), (0x0, w['jsx'])('input', {
            'type': 'search', 'id': 'room-search-' + 'input', 'placeholder': 'Search messa' + 'ges', 'maxLength': '100', 'autoComplete': 'off', 'aria-label': 'Search\x20messa' + 'ges', 'hidden': !0x0
          }), (0x0, w['jsx'])('div', {
            'className': 'room-panel-l' + 'ist', 'id': 'room-panel-l' + 'ist'
          })]
        }), (0x0, w['jsxs'])('section', {
          'className': 'call-stage', 'id': 'call-stage', 'hidden': !0x0, 'aria-label': 'Voice call', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'call-stage-h' + 'ead', 'children': [(0x0, w['jsxs'])('span', {
              'className': 'call-stage-t' + 'itle', 'children': [(0x0, w['jsx'])('span', {
                'className': 'call-live-do' + 't'
              }), (0x0, w['jsx'])('span', {
                'id': 'call-stage-t' + 'itle', 'children': 'Voice call'
              })]
            }), (0x0, w['jsx'])('span', {
              'className': 'call-stage-t' + 'ime', 'id': 'call-stage-t' + 'ime'
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'call-stage-c' + 'ollapse', 'id': 'call-stage-c' + 'ollapse', 'aria-label': 'Collapse cal' + 'l', 'title': 'Collapse', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'chevron-up'
              })
            })]
          }), (0x0, w['jsx'])('div', {
            'className': 'call-tiles', 'id': 'call-tiles'
          }), (0x0, w['jsxs'])('div', {
            'className': 'call-control' + 's', 'id': 'call-control' + 's', 'children': [(0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'call-ctl', 'data-voice': 'mute', 'aria-label': 'Mute', 'title': 'Mute', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'mic'
              })
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'call-ctl', 'data-voice': 'deafen', 'aria-label': 'Deafen', 'title': 'Deafen', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'headphones'
              })
            }), (0x0, w['jsxs'])('button', {
              'type': 'button', 'className': 'call-ctl cal' + 'l-ctl-ptt', 'data-voice': 'ptt', 'hidden': !0x0, 'aria-label': 'Hold to talk', 'title': 'Hold\x20to\x20talk', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'mic'
              }), (0x0, w['jsx'])('span', {
                'children': 'Hold to talk'
              })]
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'call-ctl', 'data-voice': 'settings', 'aria-label': 'Voice\x20settin' + 'gs', 'title': 'Voice settin' + 'gs', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'settings-2'
              })
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'call-ctl cal' + 'l-ctl-leave', 'data-voice': 'leave', 'aria-label': 'Leave call', 'title': 'Leave call', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'phone-off'
              })
            })]
          }), (0x0, w['jsxs'])('div', {
            'className': 'call-user-po' + 'p', 'id': 'call-user-po' + 'p', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('strong', {
              'id': 'cup-name'
            }), (0x0, w['jsxs'])('div', {
              'className': 'vs-slider-ro' + 'w', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'volume-2'
              }), (0x0, w['jsx'])('input', {
                'type': 'range', 'id': 'cup-volume', 'min': '0', 'max': '100', 'step': '5', 'aria-label': 'Their volume'
              }), (0x0, w['jsx'])('span', {
                'className': 'vs-slider-va' + 'l', 'id': 'cup-volume-v' + 'al', 'children': '100%'
              })]
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'cup-mute', 'id': 'cup-mute'
            })]
          }), (0x0, w['jsx'])('div', {
            'className': 'call-join', 'id': 'call-join', 'hidden': !0x0
          })]
        }), (0x0, w['jsxs'])('section', {
          'className': 'forum-view', 'id': 'forum-view', 'hidden': !0x0, 'aria-label': 'Posts', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'forum-top', 'children': [(0x0, w['jsxs'])('label', {
              'className': 'forum-search', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'search'
              }), (0x0, w['jsx'])('input', {
                'type': 'search', 'id': 'forum-search', 'placeholder': 'Search posts', 'maxLength': '100', 'autoComplete': 'off', 'aria-label': 'Search posts'
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'forum-filter', 'id': 'forum-filter', 'role': 'radiogroup', 'aria-label': 'Show', 'children': [(0x0, w['jsx'])('button', {
                'type': 'button', 'role': 'radio', 'data-filter': 'all', 'className': 'selected', 'aria-checked': 'true', 'children': 'All'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'role': 'radio', 'data-filter': 'open', 'aria-checked': 'false', 'children': 'Open'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'role': 'radio', 'data-filter': 'solved', 'aria-checked': 'false', 'children': 'Solved'
              })]
            }), (0x0, w['jsxs'])('button', {
              'type': 'button', 'className': 'forum-new-bt' + 'n', 'id': 'forum-new-bt' + 'n', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'plus'
              }), (0x0, w['jsx'])('span', {
                'children': 'New\x20post'
              })]
            })]
          }), (0x0, w['jsx'])('div', {
            'className': 'forum-list', 'id': 'forum-list'
          }), (0x0, w['jsxs'])('div', {
            'className': 'forum-empty', 'id': 'forum-empty', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'messages-squ' + 'are'
            }), (0x0, w['jsx'])('p', {
              'id': 'forum-empty-' + 'text', 'children': 'No posts yet' + '.'
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'forum-post-b' + 'ar', 'id': 'forum-post-b' + 'ar', 'hidden': !0x0, 'children': [(0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'forum-back', 'id': 'forum-back', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'arrow-left'
            }), (0x0, w['jsx'])('span', {
              'id': 'forum-back-l' + 'abel', 'children': 'Back'
            })]
          }), (0x0, w['jsx'])('span', {
            'className': 'forum-status', 'id': 'forum-post-s' + 'tatus'
          }), (0x0, w['jsxs'])('span', {
            'className': 'forum-privat' + 'e', 'id': 'forum-post-p' + 'rivate', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'lock'
            }), 'Only you and' + '\x20staff']
          }), (0x0, w['jsx'])('span', {
            'className': 'forum-post-s' + 'pacer'
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'forum-post-a' + 'ction', 'id': 'forum-post-s' + 'olve', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'check'
            }), (0x0, w['jsx'])('span', {
              'id': 'forum-post-s' + 'olve-label', 'children': 'Mark solved'
            })]
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'forum-post-a' + 'ction\x20forum-' + 'post-delete', 'id': 'forum-post-d' + 'elete', 'title': 'Delete\x20post', 'aria-label': 'Delete post', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'trash-2'
            })
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'room-message' + 's', 'id': 'room-message' + 's', 'children': [(0x0, w['jsx'])('div', {
            'className': 'room-loading', 'id': 'room-loading', 'hidden': !0x0, 'aria-label': 'Loading mess' + 'ages', 'children': (0x0, w['jsx'])('span', {
              'className': 'chat-spinner'
            })
          }), (0x0, w['jsxs'])('div', {
            'className': 'room-empty', 'id': 'room-empty', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'message-circ' + 'le'
            }), (0x0, w['jsx'])('p', {
              'children': 'No\x20messages\x20' + 'yet — say so' + 'mething.'
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'bot-thinking', 'id': 'bot-thinking', 'hidden': !0x0, 'aria-live': 'polite', 'children': [(0x0, w['jsx'])('span', {
            'children': 'achroma is t' + 'hinking'
          }), (0x0, w['jsxs'])('span', {
            'className': 'bot-thinking' + '-dots', 'aria-hidden': 'true', 'children': [(0x0, w['jsx'])('i', {}), (0x0, w['jsx'])('i', {}), (0x0, w['jsx'])('i', {})]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'typing-line\x20' + 'is-idle', 'id': 'typing-line', 'aria-live': 'polite', 'children': [(0x0, w['jsxs'])('span', {
            'className': 'typing-dots', 'aria-hidden': 'true', 'children': [(0x0, w['jsx'])('i', {}), (0x0, w['jsx'])('i', {}), (0x0, w['jsx'])('i', {})]
          }), (0x0, w['jsx'])('span', {
            'className': 'typing-text', 'id': 'typing-text'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'reply-bar', 'id': 'reply-bar', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('span', {
            'className': 'reply-bar-te' + 'xt', 'id': 'reply-bar-te' + 'xt'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'reply-bar-ca' + 'ncel', 'id': 'reply-bar-ca' + 'ncel', 'aria-label': 'Cancel reply', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'x'
            })
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'reply-bar at' + 'tach-bar', 'id': 'attach-bar', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('span', {
            'className': 'reply-bar-te' + 'xt attach-ba' + 'r-text', 'id': 'attach-bar-t' + 'ext'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'reply-bar-ca' + 'ncel', 'id': 'attach-bar-c' + 'ancel', 'aria-label': 'Remove attac' + 'hment', 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'x'
            })
          })]
        }), (0x0, w['jsx'])('div', {
          'className': 'mention-popu' + 'p', 'id': 'mention-popu' + 'p', 'role': 'listbox', 'hidden': !0x0
        }), (0x0, w['jsx'])('div', {
          'className': 'mention-popu' + 'p\x20emoji-sugg' + 'est', 'id': 'emoji-sugges' + 't', 'role': 'listbox', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'room-compose' + 'r', 'id': 'room-compose' + 'r', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'room-field', 'children': [(0x0, w['jsx'])('textarea', {
              'id': 'room-input', 'rows': 0x1, 'placeholder': 'Message\x20ever' + 'yone...', 'autoComplete': 'off', 'maxLength': '1000'
            }), (0x0, w['jsxs'])('div', {
              'className': 'room-field-t' + 'ools', 'children': [(0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool', 'id': 'attach-btn', 'aria-label': 'Attach a fil' + 'e', 'title': 'Attach\x20a\x20fil' + 'e', 'hidden': !0x0, 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'paperclip'
                })
              }), (0x0, w['jsx'])('input', {
                'type': 'file', 'id': 'attach-input', 'hidden': !0x0
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool', 'id': 'giveaway-btn', 'aria-label': 'Start\x20a\x20give' + 'away', 'title': 'Start a give' + 'away', 'hidden': !0x0, 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'gift'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool', 'id': 'activity-btn', 'aria-label': 'Activities', 'title': 'Activities', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'gamepad-2'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool', 'id': 'poll-btn', 'aria-label': 'Start a poll', 'title': 'Start a poll', 'hidden': !0x0, 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'bar-chart-2'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool room-gif' + '-btn', 'id': 'gif-btn', 'aria-label': 'Send a GIF', 'title': 'GIF', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'children': 'GIF'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'room-field-t' + 'ool', 'id': 'emoji-btn', 'aria-label': 'Add emoji', 'title': 'Emoji', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'smile'
                })
              })]
            })]
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'room-send', 'id': 'room-send', 'aria-label': 'Send', 'disabled': !0x0, 'children': (0x0, w['jsx'])('i', {
              'data-lucide': 'arrow-up-rig' + 'ht'
            })
          })]
        }), (0x0, w['jsxs'])('p', {
          'className': 'room-readonl' + 'y-note', 'id': 'room-readonl' + 'y-note', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('i', {
            'data-lucide': 'lock'
          }), '\x20', (0x0, w['jsx'])('span', {
            'id': 'room-readonl' + 'y-text', 'children': 'Only staff c' + 'an post in t' + 'his\x20channel.'
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'room-error', 'id': 'room-error', 'hidden': !0x0
        })]
      }), (0x0, w['jsxs'])('aside', {
        'className': 'chat-members', 'id': 'chat-members', 'data-drawer': 'members', 'children': [(0x0, w['jsx'])('div', {
          'className': 'members-head' + 'ing', 'id': 'members-head' + 'ing', 'children': 'Members'
        }), (0x0, w['jsx'])('div', {
          'className': 'members-list', 'id': 'members-list'
        })]
      })]
    }), (0x0, w['jsxs'])('div', {
      'className': 'call-incomin' + 'g', 'id': 'call-incomin' + 'g', 'hidden': !0x0, 'role': 'alertdialog', 'aria-labelledby': 'call-incomin' + 'g-name', 'children': [(0x0, w['jsx'])('span', {
        'className': 'call-incomin' + 'g-avatar', 'id': 'call-incomin' + 'g-avatar'
      }), (0x0, w['jsxs'])('div', {
        'className': 'call-incomin' + 'g-text', 'children': [(0x0, w['jsx'])('span', {
          'className': 'call-incomin' + 'g-name', 'id': 'call-incomin' + 'g-name'
        }), (0x0, w['jsx'])('span', {
          'className': 'call-incomin' + 'g-sub', 'id': 'call-incomin' + 'g-sub', 'children': 'Incoming\x20voi' + 'ce call'
        })]
      }), (0x0, w['jsxs'])('div', {
        'className': 'call-incomin' + 'g-actions', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'call-round\x20c' + 'all-round-de' + 'cline', 'id': 'call-decline', 'aria-label': 'Decline', 'title': 'Decline', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'phone-off'
          })
        }), (0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'call-round c' + 'all-round-ac' + 'cept', 'id': 'call-accept', 'aria-label': 'Accept', 'title': 'Accept', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'phone'
          })
        })]
      })]
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'voice-settin' + 'gs-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card v' + 'oice-setting' + 's-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'vs-title', 'children': [(0x0, w['jsx'])('h3', {
          'id': 'vs-title', 'children': 'Voice\x20settin' + 'gs'
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Microphone'
          }), (0x0, w['jsx'])('select', {
            'id': 'vs-input'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Speaker'
          }), (0x0, w['jsx'])('select', {
            'id': 'vs-output'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Mic level'
          }), (0x0, w['jsx'])('div', {
            'className': 'vs-meter', 'children': (0x0, w['jsx'])('div', {
              'className': 'vs-meter-fil' + 'l', 'id': 'vs-meter-fil' + 'l'
            })
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'vs-check', 'children': [(0x0, w['jsx'])('input', {
            'type': 'checkbox', 'id': 'vs-noise', 'defaultChecked': !0x0
          }), ' Noise suppr' + 'ession']
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Voice volume'
          }), (0x0, w['jsxs'])('div', {
            'className': 'vs-slider-ro' + 'w', 'children': [(0x0, w['jsx'])('input', {
              'type': 'range', 'id': 'vs-volume', 'min': '0', 'max': '100', 'step': '5', 'aria-label': 'Voice\x20volume'
            }), (0x0, w['jsx'])('span', {
              'className': 'vs-slider-va' + 'l', 'id': 'vs-volume-va' + 'l', 'children': '100%'
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Input mode'
          }), (0x0, w['jsxs'])('div', {
            'className': 'vs-mode', 'id': 'vs-mode', 'role': 'radiogroup', 'aria-label': 'Input mode', 'children': [(0x0, w['jsx'])('button', {
              'type': 'button', 'role': 'radio', 'data-mode': 'vad', 'aria-checked': 'true', 'children': 'Voice activi' + 'ty'
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'role': 'radio', 'data-mode': 'ptt', 'aria-checked': 'false', 'children': 'Push to talk'
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'id': 'vs-ptt-wrap', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('span', {
            'children': 'Push-to-talk' + ' key'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'vs-key', 'id': 'vs-ptt-key'
          }), (0x0, w['jsx'])('small', {
            'className': 'cm-hint', 'children': 'Hold it to t' + 'alk while Ac' + 'hroma is the' + ' window you\'' + 're in. In a ' + 'text\x20box\x20onl' + 'y keys that ' + 'don\x27t\x20type\x20w' + 'ork (try Alt' + ' or a functi' + 'on key).'
          })]
        }), (0x0, w['jsx'])('div', {
          'className': 'vs-actions', 'children': (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'vs-done', 'id': 'vs-done', 'children': 'Done'
          })
        })]
      })
    }), (0x0, w['jsxs'])('div', {
      'className': 'emoji-picker', 'id': 'emoji-picker', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('div', {
        'className': 'emoji-picker' + '-search', 'children': (0x0, w['jsx'])('input', {
          'type': 'text', 'id': 'emoji-search', 'placeholder': 'Search emoji', 'autoComplete': 'off', 'spellCheck': 'false', 'aria-label': 'Search\x20emoji'
        })
      }), (0x0, w['jsx'])('div', {
        'className': 'emoji-picker' + '-tabs', 'id': 'emoji-tabs'
      }), (0x0, w['jsx'])('div', {
        'className': 'emoji-picker' + '-grid', 'id': 'emoji-grid'
      }), (0x0, w['jsxs'])('div', {
        'className': 'emoji-previe' + 'w', 'id': 'emoji-previe' + 'w', 'children': [(0x0, w['jsx'])('span', {
          'className': 'emoji-previe' + 'w-glyph', 'id': 'emoji-previe' + 'w-glyph'
        }), (0x0, w['jsxs'])('span', {
          'className': 'emoji-previe' + 'w-text', 'children': [(0x0, w['jsx'])('span', {
            'className': 'emoji-previe' + 'w-name', 'id': 'emoji-previe' + 'w-name', 'children': 'Pick an emoj' + 'i'
          }), (0x0, w['jsx'])('span', {
            'className': 'emoji-previe' + 'w-code', 'id': 'emoji-previe' + 'w-code'
          })]
        })]
      })]
    }), (0x0, w['jsxs'])('div', {
      'className': 'gif-picker', 'id': 'gif-picker', 'hidden': !0x0, 'children': [(0x0, w['jsxs'])('div', {
        'className': 'gif-picker-s' + 'earch', 'children': [(0x0, w['jsx'])('i', {
          'data-lucide': 'search'
        }), (0x0, w['jsx'])('input', {
          'type': 'text', 'id': 'gif-search-i' + 'nput', 'placeholder': 'Search\x20KLIPY' + '...', 'autoComplete': 'off'
        }), (0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'gif-picker-s' + 'earch-clear', 'id': 'gif-search-c' + 'lear', 'aria-label': 'Clear search', 'hidden': !0x0, 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        })]
      }), (0x0, w['jsx'])('div', {
        'className': 'gif-picker-c' + 'ategories', 'id': 'gif-categori' + 'es'
      }), (0x0, w['jsx'])('div', {
        'className': 'gif-picker-g' + 'rid', 'id': 'gif-grid', 'hidden': !0x0
      }), (0x0, w['jsx'])('p', {
        'className': 'gif-picker-s' + 'tatus', 'id': 'gif-status', 'hidden': !0x0
      })]
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'channel-moda' + 'l', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20c' + 'hannel-modal' + '-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cm-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'cm-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'cm-title', 'children': 'Edit channel'
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'id': 'cm-kind-wrap', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Type'
          }), (0x0, w['jsxs'])('div', {
            'className': 'cm-kind', 'id': 'cm-kind', 'data-mode': 'text', 'children': [(0x0, w['jsx'])('div', {
              'className': 'cm-kind-thum' + 'b'
            }), (0x0, w['jsxs'])('button', {
              'type': 'button', 'className': 'cm-kind-opti' + 'on\x20selected', 'data-kind': 'text', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'hash'
              }), 'Text']
            }), (0x0, w['jsxs'])('button', {
              'type': 'button', 'className': 'cm-kind-opti' + 'on', 'data-kind': 'voice', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'volume-2'
              }), 'Voice']
            }), (0x0, w['jsxs'])('button', {
              'type': 'button', 'className': 'cm-kind-opti' + 'on', 'data-kind': 'forum', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'messages-squ' + 'are'
              }), 'Forum']
            })]
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Name'
          }), (0x0, w['jsx'])('input', {
            'id': 'cm-name', 'maxLength': '32', 'autoComplete': 'off', 'spellCheck': 'false'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'id': 'cm-topic-wra' + 'p', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Topic'
          }), (0x0, w['jsx'])('input', {
            'id': 'cm-topic', 'maxLength': '120', 'autoComplete': 'off', 'placeholder': 'What it\'s fo' + 'r (optional)'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'id': 'cm-category-' + 'wrap', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Category'
          }), (0x0, w['jsx'])('select', {
            'id': 'cm-category'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'id': 'cm-icon-wrap', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Icon'
          }), (0x0, w['jsx'])('div', {
            'className': 'cm-icons', 'id': 'cm-icons'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'id': 'cm-post-wrap', 'children': [(0x0, w['jsx'])('span', {
            'id': 'cm-post-labe' + 'l', 'children': 'Who can post'
          }), (0x0, w['jsx'])('select', {
            'id': 'cm-post'
          }), (0x0, w['jsx'])('small', {
            'className': 'cm-hint', 'id': 'cm-post-hint', 'children': 'Everyone\x20can' + '\x20still\x20read\x20' + 'it.'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'id': 'cm-slow-wrap', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Slowmode'
          }), (0x0, w['jsx'])('select', {
            'id': 'cm-slowmode'
          }), (0x0, w['jsx'])('small', {
            'className': 'cm-hint', 'children': 'How long mem' + 'bers wait be' + 'tween messag' + 'es. Staff ar' + 'e exempt.'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-check', 'id': 'cm-bot-wrap', 'children': [(0x0, w['jsx'])('input', {
            'type': 'checkbox', 'id': 'cm-bot'
          }), (0x0, w['jsxs'])('span', {
            'children': ['@achroma can' + ' reply here', (0x0, w['jsx'])('small', {
              'children': 'Members\x20can\x20' + 'mention\x20the\x20' + 'AI\x20in\x20this\x20c' + 'hannel.'
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-move', 'id': 'cm-move-wrap', 'children': [(0x0, w['jsxs'])('button', {
            'type': 'button', 'id': 'cm-up', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'arrow-up'
            }), 'Move up']
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'id': 'cm-down', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'arrow-down'
            }), 'Move down']
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'cm-error', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-actions', 'children': [(0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-delete', 'id': 'cm-delete', 'children': 'Delete'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'cm-save', 'children': 'Save'
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'forum-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card c' + 'hannel-modal' + '-card forum-' + 'modal-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fm-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'fm-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'fm-title', 'children': 'New\x20post'
        }), (0x0, w['jsx'])('p', {
          'className': 'fm-sub', 'id': 'fm-sub'
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Title'
          }), (0x0, w['jsx'])('input', {
            'id': 'fm-name', 'maxLength': '100', 'autoComplete': 'off', 'placeholder': 'What\'s wrong' + ',\x20in\x20a\x20few\x20w' + 'ords'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Details'
          }), (0x0, w['jsx'])('textarea', {
            'id': 'fm-text', 'maxLength': '1000', 'rows': '5', 'placeholder': 'What were yo' + 'u doing, wha' + 't happened, ' + 'and\x20what\x20did' + ' you expect?'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'id': 'fm-attach-wr' + 'ap', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Screenshot'
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'fm-attach-bt' + 'n', 'id': 'fm-attach-bt' + 'n', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'image-plus'
            }), 'Add a screen' + 'shot']
          }), (0x0, w['jsxs'])('div', {
            'className': 'fm-attach-pr' + 'eview', 'id': 'fm-attach-pr' + 'eview', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('img', {
              'id': 'fm-attach-im' + 'g', 'alt': ''
            }), (0x0, w['jsx'])('span', {
              'className': 'fm-attach-st' + 'atus', 'id': 'fm-attach-st' + 'atus'
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'fm-attach-re' + 'move', 'id': 'fm-attach-re' + 'move', 'aria-label': 'Remove scree' + 'nshot', 'children': (0x0, w['jsx'])('i', {
                'data-lucide': 'x'
              })
            })]
          }), (0x0, w['jsx'])('input', {
            'type': 'file', 'id': 'fm-attach-in' + 'put', 'accept': 'image/png,im' + 'age/jpeg,ima' + 'ge/webp,imag' + 'e/gif', 'hidden': !0x0
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-check', 'children': [(0x0, w['jsx'])('input', {
            'type': 'checkbox', 'id': 'fm-private'
          }), (0x0, w['jsxs'])('span', {
            'children': ['Only\x20staff\x20c' + 'an see this', (0x0, w['jsx'])('small', {
              'children': 'Use\x20it\x20for\x20p' + 'ayments, you' + 'r account, o' + 'r a problem ' + 'with\x20someone' + '.'
            })]
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'fm-error', 'hidden': !0x0
        }), (0x0, w['jsx'])('div', {
          'className': 'cm-actions', 'children': (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'fm-save', 'children': 'Post'
          })
        })]
      })
    }), (0x0, w['jsxs'])('div', {
      'className': 'mention-popu' + 'p role-menu', 'id': 'profile-role' + '-menu', 'role': 'listbox', 'aria-label': 'Add role', 'hidden': !0x0, 'children': [(0x0, w['jsxs'])('label', {
        'className': 'gm-search-wr' + 'ap', 'children': [(0x0, w['jsx'])('i', {
          'data-lucide': 'search'
        }), (0x0, w['jsx'])('input', {
          'className': 'gm-search', 'id': 'profile-role' + '-menu-search', 'type': 'text', 'placeholder': 'Search roles', 'autoComplete': 'off', 'spellCheck': 'false'
        })]
      }), (0x0, w['jsx'])('div', {
        'className': 'role-menu-li' + 'st', 'id': 'profile-role' + '-menu-list'
      })]
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'profile-moda' + 'l', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20p' + 'rofile-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'profile-disp' + 'lay-name', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'profile-clos' + 'e', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsxs'])('div', {
          'className': 'profile-bann' + 'er', 'id': 'profile-bann' + 'er', 'children': [(0x0, w['jsx'])('img', {
            'className': 'profile-bann' + 'er-img', 'id': 'profile-bann' + 'er-img', 'alt': '', 'hidden': !0x0
          }), (0x0, w['jsx'])('span', {
            'className': 'status-bubbl' + 'e status-bub' + 'ble-card', 'id': 'profile-stat' + 'us', 'hidden': !0x0
          }), (0x0, w['jsxs'])('div', {
            'className': 'profile-avat' + 'ar-wrap', 'children': [(0x0, w['jsx'])('div', {
              'className': 'profile-avat' + 'ar', 'id': 'profile-avat' + 'ar'
            }), (0x0, w['jsx'])('span', {
              'className': 'profile-pres' + 'ence', 'id': 'profile-pres' + 'ence', 'hidden': !0x0
            })]
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'profile-body', 'children': [(0x0, w['jsxs'])('div', {
            'className': 'profile-cont' + 'ent', 'children': [(0x0, w['jsxs'])('div', {
              'className': 'profile-skel', 'aria-hidden': 'true', 'children': [(0x0, w['jsx'])('span', {}), (0x0, w['jsx'])('span', {}), (0x0, w['jsx'])('span', {})]
            }), (0x0, w['jsx'])('h3', {
              'className': 'profile-disp' + 'lay-name', 'id': 'profile-disp' + 'lay-name'
            }), (0x0, w['jsxs'])('div', {
              'className': 'profile-idli' + 'ne', 'children': [(0x0, w['jsx'])('p', {
                'className': 'profile-user' + 'name', 'id': 'profile-user' + 'name'
              }), (0x0, w['jsx'])('span', {
                'className': 'profile-badg' + 'es', 'id': 'profile-badg' + 'es', 'role': 'list', 'aria-label': 'Badges', 'hidden': !0x0
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'profile-acti' + 'ons', 'children': [(0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'profile-frie' + 'nd-btn', 'id': 'profile-frie' + 'nd-btn', 'hidden': !0x0
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'profile-mess' + 'age-btn', 'id': 'profile-mess' + 'age-btn', 'hidden': !0x0, 'children': 'Message'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'profile-mess' + 'age-btn\x20prof' + 'ile-gift-btn', 'id': 'profile-gift' + '-btn', 'hidden': !0x0, 'aria-label': 'Gift', 'title': 'Gift', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'gift'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'profile-mess' + 'age-btn\x20prof' + 'ile-gift-btn', 'id': 'profile-trad' + 'e-btn', 'hidden': !0x0, 'aria-label': 'Trade', 'title': 'Trade', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'repeat'
                })
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'className': 'profile-repo' + 'rt-btn', 'id': 'profile-repo' + 'rt-btn', 'hidden': !0x0, 'aria-label': 'Report', 'title': 'Report', 'children': (0x0, w['jsx'])('i', {
                  'data-lucide': 'flag'
                })
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'profile-pane' + 'l', 'children': [(0x0, w['jsx'])('p', {
                'className': 'profile-bio', 'id': 'profile-bio'
              }), (0x0, w['jsxs'])('div', {
                'className': 'profile-sect' + 'ion', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'profile-edit' + 'or-label', 'children': 'Member since'
                }), (0x0, w['jsx'])('p', {
                  'id': 'profile-join' + 'ed-date'
                })]
              }), (0x0, w['jsxs'])('div', {
                'className': 'profile-role' + 's', 'id': 'profile-role' + 's', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('span', {
                  'className': 'profile-edit' + 'or-label', 'children': 'Roles'
                }), (0x0, w['jsx'])('div', {
                  'className': 'profile-role' + '-pills', 'id': 'profile-role' + '-pills'
                })]
              }), (0x0, w['jsxs'])('div', {
                'className': 'profile-role' + 's', 'id': 'profile-plus' + '-role', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('span', {
                  'className': 'profile-edit' + 'or-label', 'children': 'Plus role'
                }), (0x0, w['jsx'])('div', {
                  'className': 'profile-role' + '-pills', 'id': 'profile-plus' + '-role-pills'
                })]
              }), (0x0, w['jsx'])('p', {
                'className': 'profile-erro' + 'r', 'id': 'profile-erro' + 'r', 'hidden': !0x0
              }), (0x0, w['jsxs'])('div', {
                'className': 'profile-sect' + 'ion', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'profile-edit' + 'or-label', 'children': 'Activity'
                }), (0x0, w['jsxs'])('p', {
                  'children': [(0x0, w['jsx'])('span', {
                    'id': 'profile-mess' + 'age-count'
                  }), (0x0, w['jsx'])('span', {
                    'id': 'profile-last' + '-active-dot', 'hidden': !0x0, 'children': ',\x20'
                  }), (0x0, w['jsx'])('span', {
                    'id': 'profile-last' + '-active', 'hidden': !0x0
                  })]
                })]
              })]
            })]
          }), (0x0, w['jsxs'])('aside', {
            'className': 'profile-side', 'children': [(0x0, w['jsxs'])('div', {
              'className': 'profile-side' + '-head', 'children': [(0x0, w['jsx'])('span', {
                'className': 'profile-edit' + 'or-label', 'id': 'profile-side' + '-title', 'children': 'Connections'
              }), (0x0, w['jsxs'])('div', {
                'className': 'profile-side' + '-nav', 'id': 'profile-side' + '-nav', 'children': [(0x0, w['jsx'])('button', {
                  'type': 'button', 'id': 'profile-side' + '-prev', 'aria-label': 'Previous', 'children': (0x0, w['jsx'])('i', {
                    'data-lucide': 'chevron-left'
                  })
                }), (0x0, w['jsx'])('button', {
                  'type': 'button', 'id': 'profile-side' + '-next', 'aria-label': 'Next', 'children': (0x0, w['jsx'])('i', {
                    'data-lucide': 'chevron-righ' + 't'
                  })
                })]
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'profile-modp' + 'age', 'id': 'profile-modp' + 'age', 'hidden': !0x0, 'children': [(0x0, w['jsx'])('div', {
                'className': 'pm-flags', 'id': 'pm-flags'
              }), (0x0, w['jsx'])('div', {
                'className': 'pm-glance', 'id': 'pm-glance'
              }), (0x0, w['jsxs'])('div', {
                'className': 'pm-section', 'children': [(0x0, w['jsx'])('div', {
                  'className': 'pm-head', 'children': (0x0, w['jsx'])('span', {
                    'className': 'profile-edit' + 'or-label', 'children': 'Actions'
                  })
                }), (0x0, w['jsx'])('div', {
                  'className': 'pm-actions', 'id': 'pm-actions'
                }), (0x0, w['jsx'])('div', {
                  'className': 'pm-form', 'id': 'pm-form', 'hidden': !0x0
                })]
              }), (0x0, w['jsx'])('div', {
                'className': 'pm-section', 'id': 'pm-linked'
              }), (0x0, w['jsx'])('div', {
                'className': 'pm-section', 'id': 'pm-history'
              })]
            }), (0x0, w['jsx'])('div', {
              'className': 'profile-conn' + 'ections', 'id': 'profile-conn' + 'ections'
            }), (0x0, w['jsx'])('div', {
              'className': 'profile-game' + 's', 'id': 'profile-game' + 's', 'hidden': !0x0
            })]
          })]
        }), (0x0, w['jsx'])('img', {
          'className': 'profile-effe' + 'ct-layer', 'id': 'profile-effe' + 'ct', 'alt': '', 'hidden': !0x0
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'group-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card g' + 'roup-modal-c' + 'ard', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'gm-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'gm-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'gm-title', 'children': 'New group'
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Name'
          }), (0x0, w['jsx'])('input', {
            'id': 'gm-name', 'maxLength': '40', 'autoComplete': 'off', 'placeholder': 'Optional — d' + 'efaults\x20to\x20e' + 'veryone\x27s\x20na' + 'mes'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'gm-section', 'id': 'gm-members-w' + 'rap', 'children': [(0x0, w['jsx'])('span', {
            'className': 'gm-label', 'id': 'gm-members-l' + 'abel', 'children': 'Members'
          }), (0x0, w['jsx'])('div', {
            'className': 'gm-list', 'id': 'gm-members'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'gm-section', 'children': [(0x0, w['jsx'])('span', {
            'className': 'gm-label', 'id': 'gm-friends-l' + 'abel', 'children': 'Add friends'
          }), (0x0, w['jsx'])('div', {
            'className': 'gm-chips', 'id': 'gm-chips', 'hidden': !0x0
          }), (0x0, w['jsxs'])('div', {
            'className': 'gm-picker', 'children': [(0x0, w['jsxs'])('label', {
              'className': 'gm-search-wr' + 'ap', 'children': [(0x0, w['jsx'])('i', {
                'data-lucide': 'search'
              }), (0x0, w['jsx'])('input', {
                'className': 'gm-search', 'id': 'gm-search', 'autoComplete': 'off', 'placeholder': 'Search frien' + 'ds', 'role': 'combobox', 'aria-controls': 'gm-friends'
              })]
            }), (0x0, w['jsx'])('div', {
              'className': 'mention-popu' + 'p gm-dropdow' + 'n', 'id': 'gm-friends', 'role': 'listbox', 'hidden': !0x0
            })]
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'gm-error', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-actions', 'children': [(0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-delete', 'id': 'gm-leave', 'children': 'Leave\x20group'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'gm-save', 'children': 'Create'
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'gift-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20g' + 'ift-modal-ca' + 'rd', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'gift-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'gift-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'gift-title', 'children': 'Send\x20a\x20gift'
        }), (0x0, w['jsxs'])(_0x468ec5, {
          'className': 'gift-seg', 'role': 'radiogroup', 'aria-label': 'Gift type', 'children': [(0x0, w['jsx'])('button', {
            'type': 'button', 'role': 'radio', 'id': 'gift-tab-coi' + 'ns', 'className': 'selected', 'aria-checked': 'true', 'children': 'Coins'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'role': 'radio', 'id': 'gift-tab-ite' + 'm', 'aria-checked': 'false', 'children': 'Shop item'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'gift-coins', 'id': 'gift-coins', 'children': [(0x0, w['jsx'])('div', {
            'className': 'gift-chips', 'id': 'gift-chips'
          }), (0x0, w['jsxs'])('label', {
            'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
              'children': 'Amount'
            }), (0x0, w['jsx'])('input', {
              'id': 'gift-amount', 'type': 'number', 'min': '10', 'max': '500', 'step': '1', 'inputMode': 'numeric'
            })]
          })]
        }), (0x0, w['jsx'])('div', {
          'className': 'gift-items', 'id': 'gift-items', 'hidden': !0x0
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Note\x20(option' + 'al)'
          }), (0x0, w['jsx'])('input', {
            'id': 'gift-note', 'maxLength': '200', 'autoComplete': 'off', 'placeholder': 'Say\x20somethin' + 'g\x20nice'
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'gift-error', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-actions', 'children': [(0x0, w['jsx'])('span', {
            'className': 'gift-balance', 'id': 'gift-balance'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'gift-send', 'children': 'Send\x20gift'
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'trade-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20t' + 'rade-window', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'trade-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'trade-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'trade-title', 'children': 'Trade'
        }), (0x0, w['jsxs'])('div', {
          'className': 'tw-body', 'children': [(0x0, w['jsxs'])('section', {
            'className': 'tw-inventory', 'aria-label': 'Inventories', 'children': [(0x0, w['jsxs'])(_0x468ec5, {
              'className': 'gift-seg', 'role': 'tablist', 'aria-label': 'Whose items', 'children': [(0x0, w['jsx'])('button', {
                'type': 'button', 'role': 'tab', 'id': 'tw-tab-mine', 'className': 'selected', 'aria-selected': 'true', 'children': 'Your invento' + 'ry'
              }), (0x0, w['jsx'])('button', {
                'type': 'button', 'role': 'tab', 'id': 'tw-tab-their' + 's', 'aria-selected': 'false', 'children': 'Their invent' + 'ory'
              })]
            }), (0x0, w['jsx'])('div', {
              'className': 'tw-grid', 'id': 'tw-grid', 'role': 'tabpanel'
            })]
          }), (0x0, w['jsxs'])('section', {
            'className': 'tw-offer', 'aria-label': 'Offer', 'children': [(0x0, w['jsxs'])('div', {
              'className': 'tw-side', 'children': [(0x0, w['jsxs'])('div', {
                'className': 'tw-side-head', 'children': [(0x0, w['jsx'])('span', {
                  'children': 'Your\x20offer'
                }), (0x0, w['jsx'])('span', {
                  'className': 'tw-value', 'id': 'tw-give-valu' + 'e'
                })]
              }), (0x0, w['jsx'])('div', {
                'className': 'tw-slots', 'id': 'tw-give-slot' + 's'
              }), (0x0, w['jsxs'])('label', {
                'className': 'tw-coins', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'tw-coins-ico' + 'n', 'id': 'tw-give-coin'
                }), (0x0, w['jsx'])('input', {
                  'id': 'trade-give-c' + 'oins', 'type': 'number', 'min': '0', 'max': '500', 'placeholder': 'Add coins', 'inputMode': 'numeric', 'aria-label': 'Coins\x20you\x20of' + 'fer'
                })]
              })]
            }), (0x0, w['jsxs'])('div', {
              'className': 'tw-side', 'children': [(0x0, w['jsxs'])('div', {
                'className': 'tw-side-head', 'children': [(0x0, w['jsx'])('span', {
                  'children': 'Your request'
                }), (0x0, w['jsx'])('span', {
                  'className': 'tw-value', 'id': 'tw-get-value'
                })]
              }), (0x0, w['jsx'])('div', {
                'className': 'tw-slots', 'id': 'tw-get-slots'
              }), (0x0, w['jsxs'])('label', {
                'className': 'tw-coins', 'children': [(0x0, w['jsx'])('span', {
                  'className': 'tw-coins-ico' + 'n', 'id': 'tw-get-coin'
                }), (0x0, w['jsx'])('input', {
                  'id': 'trade-get-co' + 'ins', 'type': 'number', 'min': '0', 'max': '500', 'placeholder': 'Ask for coin' + 's', 'inputMode': 'numeric', 'aria-label': 'Coins you as' + 'k for'
                })]
              })]
            }), (0x0, w['jsx'])('p', {
              'className': 'cm-error', 'id': 'trade-error', 'hidden': !0x0
            }), (0x0, w['jsx'])('button', {
              'type': 'button', 'className': 'cm-save tw-s' + 'end', 'id': 'trade-send', 'disabled': !0x0, 'children': 'Make offer'
            }), (0x0, w['jsx'])('p', {
              'className': 'tw-hint', 'children': 'Nothing\x20move' + 's until they' + ' accept.'
            })]
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'activity-mod' + 'al', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card g' + 'iveaway-moda' + 'l-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'activity-tit' + 'le', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'activity-clo' + 'se', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'activity-tit' + 'le', 'children': 'Activities'
        }), (0x0, w['jsx'])('div', {
          'id': 'activity-bod' + 'y'
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'activity-err' + 'or', 'role': 'status', 'hidden': !0x0
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'poll-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card g' + 'iveaway-moda' + 'l-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'poll-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'poll-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'poll-title', 'children': 'Start\x20a\x20poll'
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Question'
          }), (0x0, w['jsx'])('input', {
            'id': 'poll-questio' + 'n', 'type': 'text', 'maxLength': '200', 'autoComplete': 'off', 'placeholder': 'Ask somethin' + 'g'
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Options'
          }), (0x0, w['jsx'])('div', {
            'className': 'poll-option-' + 'list', 'id': 'poll-options'
          }), (0x0, w['jsxs'])('button', {
            'type': 'button', 'className': 'poll-add-opt' + 'ion', 'id': 'poll-add-opt' + 'ion', 'children': [(0x0, w['jsx'])('i', {
              'data-lucide': 'plus'
            }), 'Add\x20option']
          })]
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-field giv' + 'eaway-durati' + 'on-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Runs for'
          }), (0x0, w['jsx'])('div', {
            'className': 'gift-chips', 'id': 'poll-duratio' + 'ns'
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'poll-error', 'hidden': !0x0
        }), (0x0, w['jsx'])('div', {
          'className': 'poll-actions', 'children': (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'poll-send', 'disabled': !0x0, 'children': 'Start\x20poll'
          })
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'giveaway-mod' + 'al', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20g' + 'iveaway-moda' + 'l-card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'giveaway-tit' + 'le', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'giveaway-clo' + 'se', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'giveaway-tit' + 'le', 'children': 'Start a give' + 'away'
        }), (0x0, w['jsxs'])(_0x468ec5, {
          'className': 'gift-seg', 'role': 'radiogroup', 'aria-label': 'Prize', 'children': [(0x0, w['jsx'])('button', {
            'type': 'button', 'role': 'radio', 'id': 'giveaway-tab' + '-coins', 'className': 'selected', 'aria-checked': 'true', 'children': 'Coins'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'role': 'radio', 'id': 'giveaway-tab' + '-item', 'aria-checked': 'false', 'children': 'Shop item'
          })]
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'id': 'giveaway-coi' + 'ns-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Coins per wi' + 'nner'
          }), (0x0, w['jsx'])('input', {
            'id': 'giveaway-coi' + 'ns', 'type': 'number', 'min': '1', 'max': '5000', 'step': '1', 'inputMode': 'numeric'
          })]
        }), (0x0, w['jsx'])('div', {
          'className': 'gift-items', 'id': 'giveaway-ite' + 'ms', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'giveaway-row', 'children': [(0x0, w['jsxs'])('label', {
            'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
              'children': 'Winners'
            }), (0x0, w['jsx'])('input', {
              'id': 'giveaway-win' + 'ners', 'type': 'number', 'min': '1', 'max': '20', 'step': '1', 'inputMode': 'numeric'
            })]
          }), (0x0, w['jsxs'])('div', {
            'className': 'cm-field giv' + 'eaway-durati' + 'on-field', 'children': [(0x0, w['jsx'])('span', {
              'children': 'Runs for'
            }), (0x0, w['jsx'])('div', {
              'className': 'gift-chips', 'id': 'giveaway-dur' + 'ations'
            })]
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'giveaway-err' + 'or', 'hidden': !0x0
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-actions', 'children': [(0x0, w['jsx'])('span', {
            'className': 'gift-balance', 'id': 'giveaway-cos' + 't'
          }), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'giveaway-sen' + 'd', 'disabled': !0x0, 'children': 'Start\x20giveaw' + 'ay'
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'report-modal', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20r' + 'eport-modal-' + 'card', 'role': 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'report-title', 'children': [(0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'modal-close', 'id': 'report-close', 'aria-label': 'Close', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'x'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'report-title', 'children': 'Report'
        }), (0x0, w['jsx'])('p', {
          'className': 'report-targe' + 't-line', 'id': 'report-targe' + 't'
        }), (0x0, w['jsx'])('div', {
          'className': 'report-reaso' + 'ns', 'id': 'report-reaso' + 'ns', 'role': 'radiogroup', 'aria-label': 'Reason'
        }), (0x0, w['jsxs'])('label', {
          'className': 'cm-field', 'children': [(0x0, w['jsx'])('span', {
            'children': 'Anything els' + 'e? (optional' + ')'
          }), (0x0, w['jsx'])('textarea', {
            'id': 'report-detai' + 'ls', 'maxLength': '500', 'rows': 0x3, 'placeholder': 'Add details ' + 'that help st' + 'aff\x20understa' + 'nd'
          })]
        }), (0x0, w['jsx'])('p', {
          'className': 'cm-error', 'id': 'report-error', 'hidden': !0x0
        }), (0x0, w['jsx'])('p', {
          'className': 'report-thank' + 's', 'id': 'report-thank' + 's', 'hidden': !0x0, 'children': 'Thanks\x20—\x20sta' + 'ff will take' + ' a look. You' + ' won\'t be to' + 'ld who acts ' + 'on it, and t' + 'hey won\'t kn' + 'ow you repor' + 'ted them.'
        }), (0x0, w['jsxs'])('div', {
          'className': 'cm-actions', 'id': 'report-actio' + 'ns', 'children': [(0x0, w['jsx'])('span', {}), (0x0, w['jsx'])('button', {
            'type': 'button', 'className': 'cm-save', 'id': 'report-send', 'disabled': !0x0, 'children': 'Send report'
          })]
        })]
      })
    }), (0x0, w['jsx'])('div', {
      'className': 'modal-overla' + 'y', 'id': 'warning-moda' + 'l', 'hidden': !0x0, 'children': (0x0, w['jsxs'])('div', {
        'className': 'modal-card\x20w' + 'arning-card', 'role': 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'warning-titl' + 'e', 'children': [(0x0, w['jsx'])('div', {
          'className': 'warning-icon', 'children': (0x0, w['jsx'])('i', {
            'data-lucide': 'triangle-ale' + 'rt'
          })
        }), (0x0, w['jsx'])('h3', {
          'id': 'warning-titl' + 'e', 'children': 'You\'ve recei' + 'ved a warnin' + 'g'
        }), (0x0, w['jsx'])('div', {
          'className': 'warning-list', 'id': 'warning-list'
        }), (0x0, w['jsx'])('p', {
          'className': 'warning-sub', 'children': 'From the Ach' + 'roma staff t' + 'eam. Repeate' + 'd\x20problems\x20c' + 'an lead to a' + ' timeout or ' + 'a ban.'
        }), (0x0, w['jsx'])('button', {
          'type': 'button', 'className': 'warning-ack', 'id': 'warning-ack', 'children': 'I understand'
        })]
      })
    })]
  });
}
_0x22141a(), _0x514270({
  'mode': 'auto'
}), (0x0, Fe['createRoot'])(_0x4848dc())['render']((0x0, w['jsx'])(T, {}));

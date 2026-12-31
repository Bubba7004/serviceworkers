var e = '/manga-api'['replace'](/\/+$/, ''), t = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, n = {
  'ongoing': 'Ongoing', 'completed': 'Finished', 'hiatus': 'Hiatus', 'cancelled': 'Cancelled', 'publishing': 'Ongoing', 'finished': 'Finished'
};
async function r(_0x49243f, _0x4c4ec9) {
  const _0x7f99ea = {
    'tznWU': function(_0x7c3fbb, _0x530c74) {
      return _0x7c3fbb === _0x530c74;
    }, 'fKhqv': function(_0x370046, _0x5ab3de) {
      return _0x370046(_0x5ab3de);
    }
  };
  let _0xe04456 = new URL('' + e + _0x49243f, window.location.origin);
  for (let[_0x31156b, _0x2fce71]of Object.entries(_0x4c4ec9 || {})) _0x2fce71 != null && _0x2fce71 !== '' && _0xe04456.searchParams.set(_0x31156b, String(_0x2fce71));
  let _0x3dc5e1;
  try {
    _0x3dc5e1 = await fetch(_0xe04456, {
      'headers': {
        'accept': 'application/' + 'json'
      }
    });
  } catch {
    throw Error('Manga servic' + 'e is unreach' + 'able.');
  }
  let _0x17818d = null;
  try {
    _0x17818d = await _0x3dc5e1.json();
  } catch {}if (!_0x3dc5e1.ok) throw _0x7f99ea.tznWU(_0x17818d?.['error'], 'argon_pass_r' + 'equired') ? Error('Reload the p' + 'age to finis' + 'h verifying ' + 'this browser' + '.'): _0x7f99ea.fKhqv(Error, _0x17818d?.['error'] || 'Manga servic' + 'e error (' + _0x3dc5e1.status + ')');
  return _0x17818d;
}
var i = _0x34f907 => _0x34f907 ? _0x34f907.startsWith('/') ? _0x34f907: e + '/img?u=' + encodeURIComponent(_0x34f907): '', a = _0x404f8c => ({
  'id': String(_0x404f8c.id), 'title': _0x404f8c.title || 'Untitled', 'cover': i(_0x404f8c.cover), ..._0x404f8c.year ? {
    'year': _0x404f8c.year
  }
  : {}, ..._0x404f8c.status ? {
    'status': _0x404f8c.status
  }
  : {}, ..._0x404f8c.genres ? {
    'genres': _0x404f8c.genres
  }
  : {}, ..._0x404f8c.latest ? {
    'latest': _0x404f8c.latest
  }
  : {}
}), o = _0x192250 => ({
  'id': String(_0x192250.id), 'title': _0x192250.title || 'Untitled', 'cover': i(_0x192250.cover), 'overview': _0x192250.description || '', 'author': (_0x192250.authors || []).join(', '), 'status': n[String(_0x192250.status || '').toLowerCase()] || _0x192250.status || '', 'year': _0x192250.year || null, 'genres': _0x192250.tags || []
});
function s(_0x3e185c) {
  const _0xf4f43d = {
    'aLyLl': function(_0x3096bb, _0x2364bc) {
      return _0x3096bb == _0x2364bc;
    }, 'zZPRc': function(_0x4bdf5a, _0x595ea6) {
      return _0x4bdf5a === _0x595ea6;
    }
  };
  if (_0xf4f43d.aLyLl(_0x3e185c, null) || _0xf4f43d.zZPRc(_0x3e185c, '')) return null;
  let _0x3a8df5 = Number(_0x3e185c);
  return Number.isFinite(_0x3a8df5) ? _0x3a8df5: null;
}
function c(_0x4032be) {
  let _0x15fd61 = new Set(), _0x3ffae0 = [];
  for (let _0x72310e of _0x4032be || []) {
    let _0x165c23 = String(_0x72310e.id);
    _0x15fd61.has(_0x165c23) || (_0x15fd61.add(_0x165c23), _0x3ffae0.push({
      'id': _0x165c23, 'number': s(_0x72310e.chapter), 'title': _0x72310e.title || ''
    }));
  }
  return _0x3ffae0.sort((_0x2e30c2, _0x130f52) => (_0x2e30c2.number ?? 1 / 0) - (_0x130f52.number ?? 1 / 0));
}
var l = _0x34fde5 => {
  let[_0x236cfd, _0x2b3242] = String(_0x34fde5).split('/', 2);
  if (!_0x236cfd || !_0x2b3242) throw Error('Unknown mang' + 'a.');
  return[_0x236cfd, _0x2b3242];
}, u = _0x476939 => {
  const _0x52dc87 = {
    'NkOZQ': function(_0x2b99fe, _0x3e8bbb) {
      return _0x2b99fe(_0x3e8bbb);
    }
  };
  let[_0x4b7e24, _0x13fa05] = _0x52dc87.NkOZQ(String, _0x476939).replace(/^cz:/, '').split('/', 2);
  if (!_0x4b7e24 || !_0x13fa05) throw Error('Unknown mang' + 'a.');
  return[_0x4b7e24, _0x13fa05];
}, d = {
  async 'home'() {
    const _0x3153a4 = {
      'nQkQU': function(_0x1f669d, _0x2f8709) {
        return _0x1f669d === _0x2f8709;
      }
    };
    let[_0x13fb87, _0x35a9dc, _0x1ba1c7, _0x36b9f9] = await Promise.allSettled([r('/comizy/late' + 'st'), r('/comizy/popu' + 'lar'), r('/pill/search'), r('/mangadex/se' + 'arch')]), _0x9ed8f8 = [];
    if (_0x13fb87.status === 'fulfilled' && _0x13fb87.value.items?.['length'] && _0x9ed8f8.push({
      'id': 'comizy-lates' + 't', 'title': 'Latest updat' + 'es', 'items': _0x13fb87.value.items.map(a)
    }), _0x35a9dc.status === 'fulfilled' && _0x35a9dc.value.items?.['length'] && _0x9ed8f8.push({
      'id': 'comizy-popul' + 'ar', 'title': 'Popular', 'items': _0x35a9dc.value.items.map(a)
    }), _0x3153a4.nQkQU(_0x1ba1c7.status, 'fulfilled') && _0x1ba1c7.value.items?.['length'] && _0x9ed8f8.push({
      'id': 'pill-latest', 'title': 'MangaPill', 'items': _0x1ba1c7.value.items.map(a)
    }), _0x3153a4.nQkQU(_0x36b9f9.status, 'fulfilled') && _0x36b9f9.value.items?.['length'] && _0x9ed8f8.push({
      'id': 'mangadex-lat' + 'est', 'title': 'MangaDex', 'items': _0x36b9f9.value.items.map(a)
    }), !_0x9ed8f8.length) throw Error(_0x13fb87.reason?.['message'] || _0x36b9f9.reason?.['message'] || 'Manga servic' + 'e is unreach' + 'able.');
    return _0x9ed8f8;
  }, async 'browse'(_0x55410b, _0x2d37ba) {
    const _0x3bb303 = {
      'cqGzp': function(_0x5214d8, _0x4b655c) {
        return _0x5214d8 === _0x4b655c;
      }, 'HMrZu': function(_0xc0831f, _0x4148ee, _0x626f1f) {
        return _0xc0831f(_0x4148ee, _0x626f1f);
      }
    };
    let _0x3a82f5 = Math.max(1, Number(_0x2d37ba) || 1);
    if (_0x55410b === 'comizy-lates' + 't' || _0x3bb303.cqGzp(_0x55410b, 'comizy-popul' + 'ar')) {
      let _0x2f032c = await _0x3bb303.HMrZu(r, '/comizy/' + _0x55410b.replace('comizy-', ''), {
        'page': _0x3a82f5
      });
      return {
        'items': (_0x2f032c.items || []).map(a), 'more': _0x2f032c.next != null
      };
    }
    if (_0x55410b === 'pill-latest') {
      let _0x389415 = await r('/pill/search', {
        'page': _0x3a82f5
      });
      return {
        'items': (_0x389415.items || []).map(a), 'more': _0x389415.next != null
      };
    }
    if (_0x55410b === 'mangadex-lat' + 'est') {
      let _0x4d5739 = await r('/mangadex/se' + 'arch', {
        'offset': (_0x3a82f5 - 1) * 24
      });
      return {
        'items': (_0x4d5739.items || []).map(a), 'more': _0x4d5739.next != null
      };
    }
    return {
      'items': [], 'more': !1
    };
  }, async 'search'(_0x30e520) {
    let _0x558d08 = _0x30e520.trim();
    if (!_0x558d08) return[];
    try {
      let _0x2a7f14 = await r('/comizy/sear' + 'ch', {
        'title': _0x558d08
      });
      if (_0x2a7f14.items?.['length']) return _0x2a7f14.items.map(a);
    } catch {}let _0x3f1cee;
    try {
      _0x3f1cee = await r('/mangadex/se' + 'arch', {
        'title': _0x558d08
      });
    } catch {
      _0x3f1cee = await r('/pill/search', {
        'title': _0x558d08
      });
    }
    return (_0x3f1cee.items || []).map(a);
  }, async 'title'(_0x53d1f3) {
    const _0x25d6a5 = {
      'lQzet': function(_0x1cc4e0, _0x3f1fa6) {
        return _0x1cc4e0(_0x3f1fa6);
      }, 'SZxQd': function(_0x2f2f48, _0x4e3a63) {
        return _0x2f2f48(_0x4e3a63);
      }, 'EkbYG': function(_0x2840e0, _0x4e4d23) {
        return _0x2840e0(_0x4e4d23);
      }
    };
    let _0x33f7ee = String(_0x53d1f3);
    if (_0x33f7ee.startsWith('cz:')) {
      let[_0x32c71c, _0xbcd92f] = u(_0x33f7ee), [_0x471dc0, _0x4a0a07] = await Promise.all([r('/comizy/titl' + 'e/' + _0x32c71c + '/' + _0xbcd92f), r('/comizy/titl' + 'e/' + _0x32c71c + '/' + _0xbcd92f + '/chapters')]);
      return {
        ..._0x25d6a5.lQzet(o, _0x471dc0), 'chapters': c(_0x4a0a07.chapters)
      };
    }
    if (t.test(_0x53d1f3)) {
      let[_0x65168c, _0x2a88eb] = await Promise.all([_0x25d6a5.SZxQd(r, '/mangadex/' + _0x53d1f3), r('/mangadex/' + _0x53d1f3 + '/chapters', {
        'offset': 0
      })]);
      if (!_0x2a88eb.chapters?.['length'] && _0x65168c.title) try {
        let _0x3b7aca = ((await r('/comizy/sear' + 'ch', {
          'title': _0x65168c.title
        })).items || []).find(_0x3e634e => String(_0x3e634e.id || '').startsWith('cz:'));
        if (_0x3b7aca) return await d.title(_0x3b7aca.id);
      } catch {}return {
        ...o(_0x65168c), 'chapters': _0x25d6a5.EkbYG(c, _0x2a88eb.chapters)
      };
    }
    let[_0x1ca11c, _0x42e469] = _0x25d6a5.EkbYG(l, _0x53d1f3), [_0x1a64b2, _0x568900] = await Promise.all([r('/pill/title/' + _0x1ca11c + '/' + _0x42e469), r('/pill/title/' + _0x1ca11c + '/' + _0x42e469 + '/chapters')]);
    return {
      ...o(_0x1a64b2), 'chapters': c(_0x568900.chapters)
    };
  }, async 'pages'(_0x447238, _0x4c59d4) {
    const _0x42fb8a = {
      'XAeGc': function(_0x18e8b9, _0x8ffd89) {
        return _0x18e8b9(_0x8ffd89);
      }, 'fgVbK': function(_0x56fd78, _0x422c7e) {
        return _0x56fd78(_0x422c7e);
      }
    };
    let _0x1f9ccd;
    if (_0x42fb8a.XAeGc(String, _0x4c59d4).startsWith('cz:')) _0x1f9ccd = await _0x42fb8a.XAeGc(r, '/comizy/chap' + 'ter/' + encodeURIComponent(_0x4c59d4) + '/pages');
    else {
      if (t.test(_0x447238) || t.test(_0x4c59d4)) _0x1f9ccd = await r('/mangadex/ch' + 'apter/' + _0x4c59d4 + '/pages');
      else {
        let[_0x44a9fc, _0x481aac] = _0x42fb8a.XAeGc(l, _0x4c59d4);
        _0x1f9ccd = await _0x42fb8a.fgVbK(r, '/pill/chapte' + 'r/' + _0x44a9fc + '/' + _0x481aac + '/pages');
      }
    }
    return (_0x1f9ccd.pages || []).map(_0x567a05 => ({
      'src': i(_0x567a05)
    }));
  }
}, f = d, p = !!f;
export {
  f as n, p as t
};

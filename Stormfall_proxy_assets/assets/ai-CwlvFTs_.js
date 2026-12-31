import {
  n as _0x279286, r as _0x20a9db, t as _0x3c3d3c
}
from './jsx-runtime-asHndjer.js';
import {
  n as _0xfdb72, r as _0xf3ee20, t as _0x217b0d
}
from './domVeil-DD9bnBS8.js';
import './scrollbars-CCHVrNzU.js';
import {
  i as _0x19b265
}
from './mobileNav-BKgLNIF-.js';
import {
  o as _0x834f93
}
from './cursors-BFyAg_cc.js';
import './veilEntry-CLAu87ge.js';
import {
  t as _0x443ce4
}
from './DrawerToggle-CN4oI4uW.js';
import {
  t as _0x358bb6
}
from './refreshIcons-QWYGBS7B.js';
var u = _0x20a9db(), d = _0x279286(), f = class e {
  constructor(_0x5399db, _0x1f1efd, _0x59720a) {
    this['lexer'] = void 0, this['start'] = void 0, this['end'] = void 0, this['lexer'] = _0x5399db, this['start'] = _0x1f1efd, this['end'] = _0x59720a;
  }
  static['range'](_0x39b9d2, _0x37812d) {
    return _0x37812d ? !_0x39b9d2 || !_0x39b9d2.loc || !_0x37812d.loc || _0x39b9d2.loc.lexer !== _0x37812d.loc.lexer ? null: new e(_0x39b9d2.loc.lexer, _0x39b9d2.loc.start, _0x37812d.loc.end): _0x39b9d2 && _0x39b9d2.loc;
  }
}, p = class e {
  constructor(_0x153d9f, _0x340916) {
    this['text'] = void 0, this['loc'] = void 0, this['noexpand'] = void 0, this['treatAsRelax'] = void 0, this['text'] = _0x153d9f, this['loc'] = _0x340916;
  }
  ['range'](_0x1e38cb, _0x4b69bf) {
    return new e(_0x4b69bf, f.range(this, _0x1e38cb));
  }
}, m = class e {
  constructor(_0x59ddfe, _0x36bdeb) {
    var _0x56684e = {
      'CtgEu': function(_0x4f26f7, _0x1831cd) {
        return _0x4f26f7 + _0x1831cd;
      }, 'Cbwys': function(_0x407c46, _0x3f9487) {
        return _0x407c46 + _0x3f9487;
      }, 'NJQIM': function(_0x56e489, _0x70c9eb) {
        return _0x56e489 > _0x70c9eb;
      }, 'pUiLQ': function(_0x55de9a, _0x286236) {
        return _0x55de9a + _0x286236;
      }, 'WablM': function(_0x5cf218, _0x6bf86f) {
        return _0x5cf218(_0x6bf86f);
      }
    };
    this['name'] = void 0, this['position'] = void 0, this['length'] = void 0, this['rawMessage'] = void 0;
    var _0x34201a = 'KaTeX parse ' + 'error: ' + _0x59ddfe, _0xe5cce2, _0x11da02, _0x280640 = _0x36bdeb && _0x36bdeb.loc;
    if (_0x280640 && _0x280640.start <= _0x280640.end) {
      var _0x1398b3 = _0x280640.lexer.input;
      _0xe5cce2 = _0x280640.start, _0x11da02 = _0x280640.end, _0xe5cce2 === _0x1398b3.length ? _0x34201a += ' at end of i' + 'nput: ': _0x34201a += _0x56684e.CtgEu(' at position' + ' ' + _0x56684e.Cbwys(_0xe5cce2, 1), ': ');
      var _0x477f3f = _0x1398b3.slice(_0xe5cce2, _0x11da02).replace(/[^]/g, '$&̲'), _0x1d22d9 = _0x56684e.NJQIM(_0xe5cce2, 15) ? '…' + _0x1398b3.slice(_0xe5cce2 - 15, _0xe5cce2): _0x1398b3.slice(0, _0xe5cce2), _0x5daa46 = _0x11da02 + 15 < _0x1398b3.length ? _0x56684e.pUiLQ(_0x1398b3.slice(_0x11da02, _0x11da02 + 15), '…'): _0x1398b3.slice(_0x11da02);
      _0x34201a += _0x1d22d9 + _0x477f3f + _0x5daa46;
    }
    var _0x191f5f = _0x56684e.WablM(Error, _0x34201a);
    return _0x191f5f.name = 'ParseError', _0x191f5f.__proto__ = e.prototype, _0x191f5f.position = _0xe5cce2, _0xe5cce2 != null && _0x11da02 != null && (_0x191f5f.length = _0x11da02 - _0xe5cce2), _0x191f5f.rawMessage = _0x59ddfe, _0x191f5f;
  }
};
m.prototype.__proto__ = Error.prototype;
var h = function(_0x3c558e, _0x49e8b4) {
  return _0x3c558e.indexOf(_0x49e8b4) !== -1;
}, g = function(_0x4d21f6, _0x4ad2e5) {
  return _0x4d21f6 === void 0 ? _0x4ad2e5: _0x4d21f6;
}, _ = /([A-Z])/g, v = function(_0x2e177d) {
  return _0x2e177d.replace(_, '-$1').toLowerCase();
}, y = {
  '&': '&amp;', '>': '&gt;', '<': '&lt;', '"': '&quot;', '\'': '&#x27;'
}, b = /[&><"']/g;
function x(_0x10f457) {
  return String(_0x10f457)['replace'](b, _0x46d652 => y[_0x46d652]);
}
var S = function e(_0x2b6c37) {
  return _0x2b6c37['type'] === 'ordgroup' || _0x2b6c37['type'] === 'color' ? _0x2b6c37['body']['length'] === 0x1 ? e(_0x2b6c37['body'][0x0]): _0x2b6c37: _0x2b6c37['type'] === 'font' ? e(_0x2b6c37['body']): _0x2b6c37;
}, C = function(_0x5245b7) {
  var _0x2976dc = {
    'IFmqT': function(_0x350361, _0x42b792) {
      return _0x350361 === _0x42b792;
    }
  }, _0x5f0be5 = S(_0x5245b7);
  return _0x5f0be5['type'] === 'mathord' || _0x2976dc['IFmqT'](_0x5f0be5['type'], 'textord') || _0x5f0be5['type'] === 'atom';
}, ee = function(_0x4496eb) {
  var _0x50d7a7 = {
    'FDOfx': function(_0x159ef9, _0x4b2b4) {
      return _0x159ef9(_0x4b2b4);
    }
  };
  if (!_0x4496eb) throw _0x50d7a7['FDOfx'](Error, 'Expected\x20non' + '-null, but g' + 'ot\x20' + String(_0x4496eb));
  return _0x4496eb;
}, w = {
  'contains': h, 'deflt': g, 'escape': x, 'hyphenate': v, 'getBaseElem': S, 'isCharacterBox': C, 'protocolFromUrl': function(_0x275464) {
    var _0x18e31b = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i['exec'](_0x275464);
    return _0x18e31b ? _0x18e31b[0x2] !== ':' || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/['test'](_0x18e31b[0x1]) ? null: _0x18e31b[0x1]['toLowerCase'](): '_relative';
  }
}, te = {
  'displayMode': {
    'type': 'boolean', 'description': 'Render math ' + 'in display m' + 'ode, which p' + 'uts\x20the\x20math' + ' in display ' + 'style (so \\i' + 'nt and \\sum ' + 'are large, f' + 'or example),' + ' and centers' + ' the math on' + ' the page on' + '\x20its\x20own\x20lin' + 'e.', 'cli': '-d, --displa' + 'y-mode'
  }, 'output': {
    'type': {
      'enum': ['htmlAndMathm' + 'l', 'html', 'mathml']
    }, 'description': 'Determines t' + 'he\x20markup\x20la' + 'nguage of th' + 'e\x20output.', 'cli': '-F, --format' + '\x20<type>'
  }, 'leqno': {
    'type': 'boolean', 'description': 'Render displ' + 'ay\x20math\x20in\x20l' + 'eqno\x20style\x20(' + 'left-justifi' + 'ed tags).'
  }, 'fleqn': {
    'type': 'boolean', 'description': 'Render displ' + 'ay math flus' + 'h left.'
  }, 'throwOnError': {
    'type': 'boolean', 'default': !0x0, 'cli': '-t, --no-thr' + 'ow-on-error', 'cliDescription': 'Render\x20error' + 's\x20(in\x20the\x20co' + 'lor given by' + '\x20--error-col' + 'or)\x20instead\x20' + 'of\x20throwing\x20' + 'a ParseError' + ' exception w' + 'hen\x20encounte' + 'ring an erro' + 'r.'
  }, 'errorColor': {
    'type': 'string', 'default': '#cc0000', 'cli': '-c,\x20--error-' + 'color <color' + '>', 'cliDescription': 'A color stri' + 'ng given in ' + 'the\x20format\x20\x27' + 'rgb\' or \'rrg' + 'gbb\' (no #).' + '\x20This\x20option' + '\x20determines\x20' + 'the\x20color\x20of' + ' errors rend' + 'ered\x20by\x20the\x20' + '-t option.', 'cliProcessor': _0xdbb123 => '#' + _0xdbb123
  }, 'macros': {
    'type': 'object', 'cli': '-m,\x20--macro\x20' + '<def>', 'cliDescription': 'Define custo' + 'm macro of t' + 'he form \'\\fo' + 'o:expansion\'' + '\x20(use\x20multip' + 'le -m argume' + 'nts\x20for\x20mult' + 'iple macros)' + '.', 'cliDefault': [], 'cliProcessor': (_0x1b1981, _0x4a6374) => (_0x4a6374['push'](_0x1b1981), _0x4a6374)
  }, 'minRuleThickness': {
    'type': 'number', 'description': 'Specifies a ' + 'minimum thic' + 'kness,\x20in\x20em' + 's,\x20for\x20fract' + 'ion lines, `' + '\x5csqrt`\x20top\x20l' + 'ines, `{arra' + 'y}`\x20vertical' + ' lines, `\\hl' + 'ine`,\x20`\x5chdas' + 'hline`, `\\un' + 'derline`, `\\' + 'overline`, a' + 'nd the borde' + 'rs\x20of\x20`\x5cfbox' + '`,\x20`\x5cboxed`,' + ' and `\\fcolo' + 'rbox`.', 'processor': _0x4643cd => Math['max'](0x0, _0x4643cd), 'cli': '--min-rule-t' + 'hickness\x20<si' + 'ze>', 'cliProcessor': parseFloat
  }, 'colorIsTextColor': {
    'type': 'boolean', 'description': 'Makes \\color' + ' behave like' + ' LaTeX\'s 2-a' + 'rgument \\tex' + 'tcolor, inst' + 'ead of LaTeX' + '\'s one-argum' + 'ent \\color m' + 'ode change.', 'cli': '-b, --color-' + 'is-text-colo' + 'r'
  }, 'strict': {
    'type': [{
      'enum': ['warn', 'ignore', 'error']
    }, 'boolean', 'function'], 'description': 'Turn on stri' + 'ct / LaTeX f' + 'aithfulness ' + 'mode,\x20which\x20' + 'throws an er' + 'ror if the i' + 'nput uses fe' + 'atures that ' + 'are\x20not\x20supp' + 'orted by LaT' + 'eX.', 'cli': '-S, --strict', 'cliDefault': !0x1
  }, 'trust': {
    'type': ['boolean', 'function'], 'description': 'Trust\x20the\x20in' + 'put,\x20enablin' + 'g all HTML f' + 'eatures such' + ' as \\url.', 'cli': '-T, --trust'
  }, 'maxSize': {
    'type': 'number', 'default': 0x1 / 0x0, 'description': 'If non-zero,' + ' all user-sp' + 'ecified\x20size' + 's, e.g. in \\' + 'rule{500em}{' + '500em}, will' + '\x20be\x20capped\x20t' + 'o maxSize em' + 's.\x20Otherwise' + ',\x20elements\x20a' + 'nd spaces ca' + 'n be arbitra' + 'rily large', 'processor': _0x2720f3 => Math['max'](0x0, _0x2720f3), 'cli': '-s, --max-si' + 'ze\x20<n>', 'cliProcessor': parseInt
  }, 'maxExpand': {
    'type': 'number', 'default': 0x3e8, 'description': 'Limit the nu' + 'mber\x20of\x20macr' + 'o expansions' + '\x20to\x20the\x20spec' + 'ified number' + ', to prevent' + ' e.g. infini' + 'te macro loo' + 'ps. If set t' + 'o Infinity, ' + 'the\x20macro\x20ex' + 'pander will ' + 'try to fully' + ' expand as i' + 'n LaTeX.', 'processor': _0x22011c => Math['max'](0x0, _0x22011c), 'cli': '-e, --max-ex' + 'pand <n>', 'cliProcessor': _0x1e66e => _0x1e66e === 'Infinity' ? 0x1 / 0x0: parseInt(_0x1e66e)
  }, 'globalGroup': {
    'type': 'boolean', 'cli': !0x1
  }
};
function T(_0x1b16b0) {
  if (_0x1b16b0['default']) return _0x1b16b0['default'];
  var _0x206352 = _0x1b16b0['type'], _0x58a196 = Array['isArray'](_0x206352) ? _0x206352[0x0]: _0x206352;
  if (typeof _0x58a196 != 'string') return _0x58a196['enum'][0x0];
  switch (_0x58a196) {
    case 'boolean': return!0x1;
    case 'string': return '';
    case 'number': return 0x0;
    case 'object': return {};
  }
}
var ne = class {
  constructor(_0x1fcb03) {
    for (var _0x14718d in(this['displayMode'] = void 0x0, this['output'] = void 0x0, this['leqno'] = void 0x0, this['fleqn'] = void 0x0, this['throwOnError'] = void 0x0, this['errorColor'] = void 0x0, this['macros'] = void 0x0, this['minRuleThick' + 'ness'] = void 0x0, this['colorIsTextC' + 'olor'] = void 0x0, this['strict'] = void 0x0, this['trust'] = void 0x0, this['maxSize'] = void 0x0, this['maxExpand'] = void 0x0, this['globalGroup'] = void 0x0, _0x1fcb03 ||= {}, te)) if (te['hasOwnProper' + 'ty'](_0x14718d)) {
      var _0xa60cac = te[_0x14718d];
      this[_0x14718d] = _0x1fcb03[_0x14718d] === void 0x0 ? T(_0xa60cac): _0xa60cac['processor'] ? _0xa60cac['processor'](_0x1fcb03[_0x14718d]): _0x1fcb03[_0x14718d];
    }
  }
  ['reportNonstr' + 'ict'](_0x51e79d, _0x23acd0, _0x56b0fa) {
    var _0x2609b4 = {
      'YpCOZ': function(_0x21e8f6, _0x8bf954) {
        return _0x21e8f6 < _0x8bf954;
      }, 'nAKbO': function(_0x6b5a61, _0x2e52e7) {
        return _0x6b5a61 + _0x2e52e7;
      }, 'iXenc': function(_0x23972f, _0x3483a6) {
        return _0x23972f + _0x3483a6;
      }, 'DxKeV': function(_0x161d07, _0x39b616) {
        return _0x161d07 + _0x39b616;
      }
    }, _0x5475ba = this['strict'];
    if (typeof _0x5475ba == 'function' && (_0x5475ba = _0x5475ba(_0x51e79d, _0x23acd0, _0x56b0fa)), _0x5475ba && _0x5475ba !== 'ignore') {
      if (_0x5475ba === !0x0 || _0x5475ba === 'error') throw new m('LaTeX-incomp' + 'atible\x20input' + ' and strict ' + 'mode\x20is\x20set\x20' + 'to \'error\': ' + (_0x23acd0 + '\x20[' + _0x51e79d + ']'), _0x56b0fa);
      _0x5475ba === 'warn' ? _0x2609b4['YpCOZ'](typeof console, 'u') && console['warn']('LaTeX-incomp' + 'atible input' + ' and strict ' + 'mode is set ' + 'to\x20\x27warn\x27:\x20' + _0x2609b4['nAKbO'](_0x23acd0 + '\x20[' + _0x51e79d, ']')): typeof console < 'u' && console['warn']('LaTeX-incomp' + 'atible\x20input' + ' and strict ' + 'mode is set ' + 'to ' + (_0x2609b4['iXenc'](_0x2609b4['DxKeV']('unrecognized' + '\x20\x27', _0x5475ba) + '\': ' + _0x23acd0, '\x20[') + _0x51e79d + ']'));
    }
  }
  ['useStrictBeh' + 'avior'](_0x4cc187, _0x9e189f, _0x28303c) {
    var _0x1b2f2a = {
      'gbmux': function(_0x469c5b, _0x9e6c60) {
        return _0x469c5b === _0x9e6c60;
      }, 'tkzjM': function(_0x11f401, _0x118db6) {
        return _0x11f401 + _0x118db6;
      }, 'Ccgxs': function(_0x4dafeb, _0x4eafea) {
        return _0x4dafeb + _0x4eafea;
      }
    }, _0x2f0a16 = this['strict'];
    if (typeof _0x2f0a16 == 'function') try {
      _0x2f0a16 = _0x2f0a16(_0x4cc187, _0x9e189f, _0x28303c);
    } catch {
      _0x2f0a16 = 'error';
    }
    return!_0x2f0a16 || _0x2f0a16 === 'ignore' ? !0x1: _0x2f0a16 === !0x0 || _0x1b2f2a['gbmux'](_0x2f0a16, 'error') ? !0x0: _0x2f0a16 === 'warn' ? (typeof console < 'u' && console['warn']('LaTeX-incomp' + 'atible input' + ' and strict ' + 'mode is set ' + 'to \'warn\': ' + (_0x9e189f + '\x20[' + _0x4cc187 + ']')), !0x1): (typeof console < 'u' && console['warn'](_0x1b2f2a['tkzjM']('LaTeX-incomp' + 'atible input' + '\x20and\x20strict\x20' + 'mode is set ' + 'to ', _0x1b2f2a['Ccgxs'](_0x1b2f2a['Ccgxs'](_0x1b2f2a['Ccgxs']('unrecognized' + '\x20\x27', _0x2f0a16) + '\': ' + _0x9e189f, '\x20[') + _0x4cc187, ']'))), !0x1);
  }
  ['isTrusted'](_0x3c4015) {
    var _0x27b35d = {
      'ociRC': function(_0x2d8f2f, _0x57bdaf) {
        return _0x2d8f2f == _0x57bdaf;
      }
    };
    if (_0x3c4015['url'] && !_0x3c4015['protocol']) {
      var _0x16aed7 = w['protocolFrom' + 'Url'](_0x3c4015['url']);
      if (_0x16aed7 == null) return!0x1;
      _0x3c4015['protocol'] = _0x16aed7;
    }
    return!!(_0x27b35d['ociRC'](typeof this['trust'], 'function') ? this['trust'](_0x3c4015): this['trust']);
  }
}, re = class {
  constructor(_0x1250d7, _0x27b15e, _0x4cf8eb) {
    this['id'] = void 0x0, this['size'] = void 0x0, this['cramped'] = void 0x0, this['id'] = _0x1250d7, this['size'] = _0x27b15e, this['cramped'] = _0x4cf8eb;
  }
  ['sup']() {
    return D[de[this['id']]];
  }
  ['sub']() {
    return D[fe[this['id']]];
  }
  ['fracNum']() {
    return D[pe[this['id']]];
  }
  ['fracDen']() {
    return D[me[this['id']]];
  }
  ['cramp']() {
    return D[he[this['id']]];
  }
  ['text']() {
    return D[ge[this['id']]];
  }
  ['isTight']() {
    var _0x1d9906 = {
      'IGPhp': function(_0x4e4041, _0x238ba0) {
        return _0x4e4041 >= _0x238ba0;
      }
    };
    return _0x1d9906['IGPhp'](this['size'], 0x2);
  }
}, ie = 0x0, ae = 0x1, oe = 0x2, se = 0x3, ce = 0x4, le = 0x5, ue = 0x6, E = 0x7, D = [new re(ie, 0x0, !0x1), new re(ae, 0x0, !0x0), new re(oe, 0x1, !0x1), new re(se, 0x1, !0x0), new re(ce, 0x2, !0x1), new re(le, 0x2, !0x0), new re(ue, 0x3, !0x1), new re(E, 0x3, !0x0)], de = [ce, le, ce, le, ue, E, ue, E], fe = [le, le, le, le, E, E, E, E], pe = [oe, se, ce, le, ue, E, ue, E], me = [se, se, le, le, E, E, E, E], he = [ae, ae, se, se, le, le, E, E], ge = [ie, ae, oe, se, oe, se, oe, se], O = {
  'DISPLAY': D[ie], 'TEXT': D[oe], 'SCRIPT': D[ce], 'SCRIPTSCRIPT': D[ue]
}, _e = [{
  'name': 'latin', 'blocks': [[0x100, 0x24f], [0x300, 0x36f]]
}, {
  'name': 'cyrillic', 'blocks': [[0x400, 0x4ff]]
}, {
  'name': 'armenian', 'blocks': [[0x530, 0x58f]]
}, {
  'name': 'brahmic', 'blocks': [[0x900, 0x109f]]
}, {
  'name': 'georgian', 'blocks': [[0x10a0, 0x10ff]]
}, {
  'name': 'cjk', 'blocks': [[0x3000, 0x30ff], [0x4e00, 0x9faf], [0xff00, 0xff60]]
}, {
  'name': 'hangul', 'blocks': [[0xac00, 0xd7af]]
}];
function ve(_0x5d69a9) {
  for (var _0x5c135c = 0x0; _0x5c135c < _e['length']; _0x5c135c++) for (var _0x1da8f1 = _e[_0x5c135c], _0x591ae7 = 0x0; _0x591ae7 < _0x1da8f1['blocks']['length']; _0x591ae7++) {
    var _0x367c74 = _0x1da8f1['blocks'][_0x591ae7];
    if (_0x5d69a9 >= _0x367c74[0x0] && _0x5d69a9 <= _0x367c74[0x1]) return _0x1da8f1['name'];
  }
  return null;
}
var ye = [];
_e['forEach'](_0x14bffc => _0x14bffc['blocks']['forEach'](_0xb32c8f => ye['push'](..._0xb32c8f)));
function be(_0x39570a) {
  var _0x3d5c3d = {
    'Kjiya': function(_0x2c31a6, _0x4563a7) {
      return _0x2c31a6 <= _0x4563a7;
    }, 'NtBKl': function(_0x59d8e8, _0x59b3ac) {
      return _0x59d8e8 + _0x59b3ac;
    }
  };
  for (var _0x3d4474 = 0x0; _0x3d4474 < ye['length']; _0x3d4474 += 0x2) if (_0x39570a >= ye[_0x3d4474] && _0x3d5c3d['Kjiya'](_0x39570a, ye[_0x3d5c3d['NtBKl'](_0x3d4474, 0x1)])) return!0x0;
  return!0x1;
}
var xe = 0x50, Se = function(_0x24713f, _0x3f85ad) {
  var _0x4272ed = {
    'Cjkfw': function(_0x5ef954, _0x6c9000) {
      return _0x5ef954 + _0x6c9000;
    }, 'FZUCB': function(_0xbd637a, _0x6e379c) {
      return _0xbd637a + _0x6e379c;
    }, 'PkSkH': function(_0x5e6471, _0x41b862) {
      return _0x5e6471 + _0x41b862;
    }
  };
  return _0x4272ed['Cjkfw'](_0x4272ed['FZUCB'](_0x4272ed['PkSkH']('M95,' + (0x26e + _0x24713f + _0x3f85ad) + ('\nc-2.7,0,-7.' + '17,-2.7,-13.' + '5,-8c-5.8,-5' + '.3,-9.5,-10,' + '-9.5,-14\nc0,' + '-2,0.3,-3.3,' + '1,-4c1.3,-2.' + '7,23.83,-20.' + '7,67.5,-54\x0ac' + '44.2,-33.3,6' + '5.8,-50.3,66' + '.5,-51c1.3,-' + '1.3,3,-2,5,-' + '2c4.7,0,8.7,' + '3.3,12,10\ns1' + '73,378,173,3' + '78c0.7,0,35.' + '3,-71,104,-2' + '13c68.7,-142' + ',137.5,-285,' + '206.5,-429\nc' + '69,-144,104.' + '5,-217.7,106' + '.5,-221\nl') + _0x24713f / 2.075 + '\x20-' + _0x24713f, '\nc5.3,-9.3,1' + '2,-14,20,-14' + '\nH400000v') + (0x28 + _0x24713f) + ('H845.2724\ns-' + '225.272,467,' + '-225.272,467' + 's-235,486,-2' + '35,486c-2.7,' + '4.7,-9,7,-19' + ',7\nc-6,0,-10' + ',-1,-12,-3s-' + '194,-422,-19' + '4,-422s-65,4' + '7,-65,47z\nM') + (0x342 + _0x24713f) + '\x20' + _0x3f85ad + 'h400000v', 0x28 + _0x24713f), 'h-400000z');
}, Ce = function(_0x53957f, _0x32180b) {
  var _0xcd0612 = {
    'BsbqU': function(_0x4ade6c, _0x948bb7) {
      return _0x4ade6c + _0x948bb7;
    }, 'hPYfu': function(_0xd7cab8, _0x5d70e2) {
      return _0xd7cab8 + _0x5d70e2;
    }
  };
  return _0xcd0612['BsbqU'](_0xcd0612['hPYfu'](_0xcd0612['BsbqU']('M263,' + (0x259 + _0x53957f + _0x32180b) + ('c0.7,0,18,39' + '.7,52,119\nc3' + '4,79.3,68.16' + '7,158.7,102.' + '5,238c34.3,7' + '9.3,51.8,119' + '.3,52.5,120\n' + 'c340,-704.7,' + '510.7,-1060.' + '3,512,-1067\n' + 'l'), _0x53957f / 2.084) + '\x20-' + _0x53957f + ('\x0ac4.7,-7.3,1' + '1,-11,19,-11' + '\nH40000v'), 0x28 + _0x53957f), 'H1012.3\x0as-27' + '1.3,567,-271' + '.3,567c-38.7' + ',80.7,-84,17' + '5,-136,283c-' + '52,108,-89.1' + '67,185.3,-11' + '1.5,232\nc-22' + '.3,46.7,-33.' + '8,70.3,-34.5' + ',71c-4.7,4.7' + ',-12.3,7,-23' + ',7s-12,-1,-1' + '2,-1\x0as-109,-' + '253,-109,-25' + '3c-72.7,-168' + ',-109.3,-252' + ',-110,-252c-' + '10.7,8,-22,1' + '6.7,-34,26\x0ac' + '-22,17.3,-33' + '.3,26,-34,26' + 's-26,-26,-26' + ',-26s76,-59,' + '76,-59s76,-6' + '0,76,-60z\nM') + (0x3e9 + _0x53957f) + '\x20' + _0x32180b + 'h400000v' + (0x28 + _0x53957f) + 'h-400000z';
}, we = function(_0x354c2f, _0x4d4029) {
  var _0x20146d = {
    'dDpBC': function(_0x4f53b8, _0x16eb6d) {
      return _0x4f53b8 + _0x16eb6d;
    }, 'Igyse': function(_0x33f0b0, _0x35a9c8) {
      return _0x33f0b0 + _0x35a9c8;
    }
  };
  return _0x20146d['dDpBC'](_0x20146d['dDpBC'](_0x20146d['Igyse']('M983\x20' + (0xa + _0x354c2f + _0x4d4029), '\x0al') + _0x354c2f / 3.13 + '\x20-' + _0x354c2f, '\nc4,-6.7,10,' + '-10,18,-10 H' + '400000v'), 0x28 + _0x354c2f) + ('\nH1013.1s-83' + '.4,268,-264.' + '1,840c-180.7' + ',572,-277,87' + '6.3,-289,913' + 'c-4.7,4.7,-1' + '2.7,7,-24,7\x0a' + 's-12,0,-12,0' + 'c-1.3,-3.3,-' + '3.7,-11.7,-7' + ',-25c-35.3,-' + '125.3,-106.7' + ',-373.3,-214' + ',-744\nc-10,1' + '2,-21,25,-33' + ',39s-32,39,-' + '32,39c-6,-5.' + '3,-15,-14,-2' + '7,-26s25,-30' + ',25,-30\x0ac26.' + '7,-32.7,52,-' + '63,76,-91s52' + ',-60,52,-60s' + '208,722,208,' + '722\nc56,-175' + '.3,126.3,-39' + '7.3,211,-666' + 'c84.7,-268.7' + ',153.8,-488.' + '2,207.5,-658' + '.5\nc53.7,-17' + '0.3,84.5,-26' + '6.8,92.5,-28' + '9.5z\x0aM') + _0x20146d['Igyse'](0x3e9, _0x354c2f) + '\x20' + _0x4d4029 + 'h400000v' + (0x28 + _0x354c2f) + 'h-400000z';
}, Te = function(_0x57ae9e, _0x5e40e2) {
  var _0x3c327f = {
    'UXpNq': function(_0x46bb9c, _0xbc3e18) {
      return _0x46bb9c + _0xbc3e18;
    }, 'ngZXJ': function(_0x1bdcca, _0x168f77) {
      return _0x1bdcca / _0x168f77;
    }, 'NCnAc': function(_0x457ec9, _0x4363c3) {
      return _0x457ec9 + _0x4363c3;
    }
  };
  return _0x3c327f['UXpNq'](_0x3c327f['UXpNq'](_0x3c327f['UXpNq']('M424,' + (0x95e + _0x57ae9e + _0x5e40e2) + ('\x0ac-1.3,-0.7,' + '-38.5,-172,-' + '111.5,-514c-' + '73,-342,-109' + '.8,-513.3,-1' + '10.5,-514\nc0' + ',-2,-10.7,14' + '.3,-32,49c-4' + '.7,7.3,-9.8,' + '15.7,-15.5,2' + '5c-5.7,9.3,-' + '9.8,16,-12.5' + ',20\ns-5,7,-5' + ',7c-4,-3.3,-' + '8.3,-7.7,-13' + ',-13s-13,-13' + ',-13,-13s76,' + '-122,76,-122' + 's77,-121,77,' + '-121\x0as209,96' + '8,209,968c0,' + '-2,84.7,-361' + '.7,254,-1079' + 'c169.3,-717.' + '3,254.7,-107' + '7.7,256,-108' + '1\x0al') + _0x3c327f['ngZXJ'](_0x57ae9e, 4.223), '\x20-') + _0x57ae9e + ('c4,-6.7,10,-' + '10,18,-10 H4' + '00000\x0av') + (0x28 + _0x57ae9e) + ('H1014.6\ns-87' + '.3,378.7,-27' + '2.6,1166c-18' + '5.3,787.3,-2' + '79.3,1182.3,' + '-282,1185\x0ac-' + '2,6,-10,9,-2' + '4,9\nc-8,0,-1' + '2,-0.7,-12,-' + '2z M') + _0x3c327f['NCnAc'](0x3e9, _0x57ae9e), '\x20') + _0x5e40e2 + '\nh400000v', _0x3c327f['UXpNq'](0x28, _0x57ae9e)) + 'h-400000z';
}, Ee = function(_0x20fce0, _0x51e2b6) {
  var _0x4bfd72 = {
    'PqyVz': function(_0x42c6a6, _0x12a831) {
      return _0x42c6a6 + _0x12a831;
    }, 'pQCsp': function(_0x3be948, _0x1db358) {
      return _0x3be948 + _0x1db358;
    }
  };
  return _0x4bfd72['PqyVz'](_0x4bfd72['PqyVz'](_0x4bfd72['pQCsp']('M473,' + (0xa99 + _0x20fce0 + _0x51e2b6) + ('\nc339.3,-179' + '9.3,509.3,-2' + '700,510,-270' + '2 l'), _0x20fce0 / 5.298) + '\x20-' + _0x20fce0 + ('\nc3.3,-7.3,9' + '.3,-11,18,-1' + '1 H400000v') + _0x4bfd72['pQCsp'](0x28, _0x20fce0) + ('H1017.7\x0as-90' + '.5,478,-276.' + '2,1466c-185.' + '7,988,-279.5' + ',1483,-281.5' + ',1485c-2,6,-' + '10,9,-24,9\nc' + '-8,0,-12,-0.' + '7,-12,-2c0,-' + '1.3,-5.3,-32' + ',-16,-92c-50' + '.7,-293.3,-1' + '19.7,-693.3,' + '-207,-1200\x0ac' + '0,-1.3,-5.3,' + '8.7,-16,30c-' + '10.7,21.3,-2' + '1.3,42.7,-32' + ',64s-16,33,-' + '16,33s-26,-2' + '6,-26,-26\x0as7' + '6,-153,76,-1' + '53s77,-151,7' + '7,-151c0.7,0' + '.7,35.7,202,' + '105,604c67.3' + ',400.7,102,6' + '02.7,104,\n60' + '6zM') + (0x3e9 + _0x20fce0) + '\x20', _0x51e2b6) + 'h400000v' + (0x28 + _0x20fce0), 'H1017.7z');
}, De = function(_0x470426) {
  var _0x25aa7e = {
    'aCAUL': function(_0x409f68, _0xec5f11) {
      return _0x409f68 + _0xec5f11;
    }, 'wCQQd': function(_0x42aba3, _0x2d644e) {
      return _0x42aba3 + _0x2d644e;
    }
  }, _0x31462e = _0x470426 / 0x2;
  return _0x25aa7e['aCAUL'](_0x25aa7e['wCQQd']('M400000 ' + _0x470426 + '\x20H0\x20L', _0x31462e), '\x200\x20l65\x2045\x20L1' + '45\x20') + (_0x470426 - 0x50) + ' H400000z';
}, Oe = function(_0x21e367, _0x4dc179, _0x243969) {
  var _0x5f192a = {
    'BJPGv': function(_0x161af2, _0xa187b1) {
      return _0x161af2 + _0xa187b1;
    }, 'mHNdZ': function(_0x2a5498, _0x30477f) {
      return _0x2a5498 + _0x30477f;
    }
  }, _0x2b7158 = _0x243969 - 0x36 - _0x4dc179 - _0x21e367;
  return _0x5f192a['BJPGv'](_0x5f192a['mHNdZ']('M702\x20' + (_0x21e367 + _0x4dc179) + 'H400000' + _0x5f192a['BJPGv'](0x28, _0x21e367) + '\nH742v', _0x2b7158) + ('l-4 4-4 4c-.' + '667.7 -2 1.5' + '-4\x202.5s-4.16' + '7 1.833-6.5 ' + '2.5-5.5 1-9.' + '5\x201\x0ah-12l-28' + '-84c-16.667-' + '52-96.667\x20-2' + '94.333-240-7' + '27l-212\x20-643' + '\x20-85\x20170\x0ac-4' + '-3.333-8.333' + '-7.667-13\x20-1' + '3l-13-13l77-' + '155 77-156c6' + '6\x20199.333\x2013' + '9\x20419.667\x0a21' + '9\x20661\x20l218\x206' + '61zM702 ') + _0x4dc179, 'H400000v') + _0x5f192a['mHNdZ'](0x28, _0x21e367) + 'H742z';
}, ke = function(_0x8da12, _0x3cacaf, _0x902b9f) {
  _0x3cacaf = 0x3e8 * _0x3cacaf;
  var _0x4b09d0 = '';
  switch (_0x8da12) {
    case 'sqrtMain': _0x4b09d0 = Se(_0x3cacaf, xe);
    break;
    case 'sqrtSize1': _0x4b09d0 = Ce(_0x3cacaf, xe);
    break;
    case 'sqrtSize2': _0x4b09d0 = we(_0x3cacaf, xe);
    break;
    case 'sqrtSize3': _0x4b09d0 = Te(_0x3cacaf, xe);
    break;
    case 'sqrtSize4': _0x4b09d0 = Ee(_0x3cacaf, xe);
    break;
    case 'sqrtTall': _0x4b09d0 = Oe(_0x3cacaf, xe, _0x902b9f);
  }
  return _0x4b09d0;
}, Ae = function(_0x32bb6d, _0x413d26) {
  var _0x2138c2 = {
    'azFFW': function(_0x1e884c, _0x2fa7bd) {
      return _0x1e884c + _0x2fa7bd;
    }, 'YAYND': function(_0x2349f8, _0x552e2f) {
      return _0x2349f8 + _0x552e2f;
    }, 'GjpPq': function(_0x24a6e9, _0x560df4) {
      return _0x24a6e9 + _0x560df4;
    }, 'uZDie': function(_0x5c6987, _0x5ca4b7) {
      return _0x5c6987 + _0x5ca4b7;
    }, 'JaJBs': function(_0x208793, _0xdb1f95) {
      return _0x208793 + _0xdb1f95;
    }, 'gitER': function(_0x212371, _0x5e996c) {
      return _0x212371 + _0x5e996c;
    }
  };
  switch (_0x32bb6d) {
    case '⎜': return 'M291 0 H417 ' + 'V' + _0x413d26 + ('\x20H291z\x20M291\x20' + '0 H417 V') + _0x413d26 + ' H291z';
    case '∣': return _0x2138c2['azFFW'](_0x2138c2['azFFW'](_0x2138c2['azFFW'](_0x2138c2['azFFW']('M145\x200\x20H188\x20' + 'V', _0x413d26), '\x20H145z\x20M145\x20' + '0 H188 V'), _0x413d26), ' H145z');
    case '∥': return _0x2138c2['YAYND']('M145 0 H188 ' + 'V' + _0x413d26 + ('\x20H145z\x20M145\x20' + '0 H188 V'), _0x413d26) + ' H145z' + _0x2138c2['GjpPq'](_0x2138c2['YAYND']('M367 0 H410 ' + 'V' + _0x413d26 + (' H367z M367 ' + '0 H410 V'), _0x413d26), '\x20H367z');
    case '⎟': return _0x2138c2['uZDie']('M457 0 H583 ' + 'V' + _0x413d26 + ('\x20H457z\x20M457\x20' + '0 H583 V') + _0x413d26, ' H457z');
    case '⎢': return _0x2138c2['YAYND']('M319 0 H403 ' + 'V' + _0x413d26 + ('\x20H319z\x20M319\x20' + '0\x20H403\x20V') + _0x413d26, ' H319z');
    case '⎥': return _0x2138c2['JaJBs']('M263 0 H347 ' + 'V' + _0x413d26 + ('\x20H263z\x20M263\x20' + '0\x20H347\x20V') + _0x413d26, ' H263z');
    case '⎪': return _0x2138c2['gitER']('M384 0 H504 ' + 'V', _0x413d26) + (' H384z M384 ' + '0\x20H504\x20V') + _0x413d26 + ' H384z';
    case '⏐': return 'M312\x200\x20H355\x20' + 'V' + _0x413d26 + (' H312z M312 ' + '0 H355 V') + _0x413d26 + ' H312z';
    case '‖': return 'M257 0 H300 ' + 'V' + _0x413d26 + ('\x20H257z\x20M257\x20' + '0 H300 V') + _0x413d26 + '\x20H257z' + ('M478\x200\x20H521\x20' + 'V' + _0x413d26 + (' H478z M478 ' + '0 H521 V') + _0x413d26 + '\x20H478z');
    default: return '';
  }
}, je = {
  'doubleleftarrow': 'M262 157\nl10' + '-10c34-36 62' + '.7-77\x2086-123' + ' 3.3-8 5-13.' + '3 5-16 0-5.3' + '-6.7-8-20-8-' + '7.3\x0a\x200-12.2.' + '5-14.5 1.5-2' + '.3 1-4.8 4.5' + '-7.5 10.5-49' + '.3\x2097.3-121.' + '7 169.3-217 ' + '216-28\n 14-5' + '7.3\x2025-88\x2033' + '-6.7\x202-11\x203.' + '8-13 5.5-2 1' + '.7-3 4.2-3 7' + '.5s1 5.8 3 7' + '.5\nc2 1.7 6.' + '3\x203.5\x2013\x205.5' + ' 68 17.3 128' + '.2\x2047.8\x20180.' + '5\x2091.5\x2052.3\x20' + '43.7 93.8 96' + '.2 124.5\n 15' + '7.5\x209.3\x208\x2015' + '.3 12.3 18 1' + '3h6c12-.7\x2018' + '-4\x2018-10\x200-2' + '-1.7-7-5-15-' + '23.3-46-52-8' + '7\n-86-123l-1' + '0-10h399738v' + '-40H218c328 ' + '0 0 0 0 0l-1' + '0-8c-26.7-20' + '-65.7-43-117' + '-69 2.7\n-2 6' + '-3.7\x2010-5\x2036' + '.7-16\x2072.3-3' + '7.3\x20107-64l1' + '0-8h399782v-' + '40z\nm8 0v40h' + '399730v-40zm' + '0 194v40h399' + '730v-40z', 'doublerightarrow': 'M399738 392l' + '\x0a-10\x2010c-34\x20' + '36-62.7 77-8' + '6 123-3.3 8-' + '5 13.3-5 16 ' + '0\x205.3\x206.7\x208\x20' + '20 8 7.3 0 1' + '2.2-.5\x0a\x2014.5' + '-1.5 2.3-1 4' + '.8-4.5\x207.5-1' + '0.5 49.3-97.' + '3 121.7-169.' + '3\x20217-216\x2028' + '-14\x2057.3-25\x20' + '88\n-33 6.7-2' + ' 11-3.8 13-5' + '.5\x202-1.7\x203-4' + '.2 3-7.5s-1-' + '5.8-3-7.5c-2' + '-1.7-6.3-3.5' + '-13-5.5-68\n-' + '17.3-128.2-4' + '7.8-180.5-91' + '.5-52.3-43.7' + '-93.8-96.2-1' + '24.5-157.5-9' + '.3-8-15.3-12' + '.3-18\n-13h-6' + 'c-12 .7-18 4' + '-18\x2010\x200\x202\x201' + '.7 7 5 15 23' + '.3 46 52 87 ' + '86 123l10 10' + 'H0v40h399782' + '\x0ac-328\x200\x200\x200' + ' 0 0l10 8c26' + '.7\x2020\x2065.7\x204' + '3 117 69-2.7' + ' 2-6 3.7-10 ' + '5-36.7 16-72' + '.3\x2037.3\x0a-107' + '\x2064l-10\x208H0v' + '40zM0 157v40' + 'h399730v-40z' + 'm0\x20194v40h39' + '9730v-40z', 'leftarrow': 'M400000 241H' + '110l3-3c68.7' + '-52.7 113.7-' + '120\n 135-202' + ' 4-14.7 6-23' + ' 6-25 0-7.3-' + '7-11-21-11-8' + ' 0-13.2.8-15' + '.5 2.5-2.3 1' + '.7-4.2 5.8\n-' + '5.5 12.5-1.3' + ' 4.7-2.7 10.' + '3-4 17-12 48' + '.7-34.8\x2092-6' + '8.5 130S65.3' + '\x20228.3\x2018\x2024' + '7\nc-10 4-16 ' + '7.7-18\x2011\x200\x20' + '8.7 6 14.3 1' + '8\x2017\x2047.3\x2018' + '.7\x2087.8\x2047\x201' + '21.5\x2085S196\x20' + '441.3 208\n 4' + '90c.7\x202\x201.3\x20' + '5 2 9s1.2 6.' + '7 1.5 8c.3 1' + '.3 1 3.3 2 6' + 's2.2 4.5 3.5' + ' 5.5c1.3 1 3' + '.3\n 1.8 6 2.' + '5s6 1 10 1c1' + '4 0 21-3.7 2' + '1-11\x200-2-2-1' + '0.3-6-25-20-' + '79.3-65-146.' + '7-135-202\x0a\x20l' + '-3-3h399890z' + 'M100 241v40h' + '399900v-40z', 'leftbrace': 'M6 548l-6-6v' + '-35l6-11c56-' + '104\x20135.3-18' + '1.3\x20238-232\x20' + '57.3-28.7\x2011' + '7\x0a-45\x20179-50' + 'h399577v120H' + '403c-43.3 7-' + '81\x2015-113\x2026' + '-100.7 33-17' + '9.7 91-237 1' + '74-2.7\n 5-6 ' + '9-10 13-.7 1' + '-7.3\x201-20\x201H' + '6z', 'leftbraceunder': 'M0 6l6-6h17c' + '12.688 0 19.' + '313.3 20 1 4' + ' 4 7.313 8.3' + ' 10 13\n 35.3' + '13\x2051.3\x2080.8' + '13\x2093.8\x20136.' + '5 127.5 55.6' + '88 33.7 117.' + '188 55.8 184' + '.5\x2066.5.688\x0a' + ' 0 2 .3 4 1 ' + '18.688\x202.7\x207' + '6 4.3 172 5h' + '399450v120H4' + '29l-6-1c-124' + '.688-8-235-6' + '1.7\n-331-161' + 'C60.687\x20138.' + '7 32.312 99.' + '3\x207\x2054L0\x2041V' + '6z', 'leftgroup': 'M400000 80\nH' + '435C64 80 16' + '8.3 229.4 21' + ' 260c-5.9 1.' + '2-18 0-18 0-' + '2\x200-3-1-3-3v' + '-38C76 61 25' + '7 0\n 435 0h3' + '99565z', 'leftgroupunder': 'M400000 262\n' + 'H435C64 262 ' + '168.3\x20112.6\x20' + '21 82c-5.9-1' + '.2-18\x200-18\x200' + '-2 0-3 1-3 3' + 'v38c76\x20158\x202' + '57 219\n 435 ' + '219h399565z', 'leftharpoon': 'M0\x20267c.7\x205.' + '3\x203\x2010\x207\x2014h' + '399993v-40H9' + '3c3.3\n-3.3 1' + '0.2-9.5\x2020.5' + '-18.5s17.8-1' + '5.8\x2022.5-20.' + '5c50.7-52 88' + '-110.3 112-1' + '75\x204-11.3\x205\x0a' + '-18.3 3-21-1' + '.3-4-7.3-6-1' + '8-6-8\x200-13\x20.' + '7-15\x202s-4.7\x20' + '6.7-8 16c-42' + '\x2098.7-107.3\x20' + '174.7\x0a-196\x202' + '28-6.7 4.7-1' + '0.7\x208-12\x2010-' + '1.3 2-2 5.7-' + '2 11zm100-26' + 'v40h399900v-' + '40z', 'leftharpoonplus': 'M0\x20267c.7\x205.' + '3 3 10 7 14h' + '399993v-40H9' + '3c3.3-3.3 10' + '.2-9.5\x0a\x2020.5' + '-18.5s17.8-1' + '5.8\x2022.5-20.' + '5c50.7-52 88' + '-110.3 112-1' + '75\x204-11.3\x205-' + '18.3 3-21-1.' + '3\n-4-7.3-6-1' + '8-6-8 0-13 .' + '7-15 2s-4.7 ' + '6.7-8 16c-42' + ' 98.7-107.3 ' + '174.7-196 22' + '8-6.7 4.7\n-1' + '0.7\x208-12\x2010-' + '1.3\x202-2\x205.7-' + '2 11zm100-26' + 'v40h399900v-' + '40zM0\x20435v40' + 'h400000v-40z' + '\nm0 0v40h400' + '000v-40z', 'leftharpoondown': 'M7\x20241c-4\x204-' + '6.333\x208.667-' + '7\x2014\x200\x205.333' + '.667 9 2 11s' + '5.333\n 5.333' + ' 12 10c90.66' + '7 54 156 130' + ' 196 228 3.3' + '33 10.667 6.' + '333\x2016.333\x209' + ' 17 2 .667 5' + '\n 1 9 1h5c10' + '.667\x200\x2016.66' + '7-2\x2018-6\x202-2' + '.667 1-9.667' + '-3-21-32-87.' + '333-82.667-1' + '57.667\n-152-' + '211l-3-3h399' + '907v-40zM93\x20' + '281 H400000 ' + 'v-40L7 241z', 'leftharpoondownplus': 'M7 435c-4 4-' + '6.3 8.7-7 14' + ' 0 5.3.7 9 2' + ' 11s5.3 5.3 ' + '12\x0a\x2010c90.7\x20' + '54 156 130 1' + '96 228 3.3 1' + '0.7 6.3 16.3' + '\x209\x2017\x202\x20.7\x205' + ' 1 9 1h5c10.' + '7 0 16.7\n-2 ' + '18-6 2-2.7 1' + '-9.7-3-21-32' + '-87.3-82.7-1' + '57.7-152-211' + 'l-3-3h399907' + 'v-40H7zm93\x200' + '\nv40h399900v' + '-40zM0 241v4' + '0h399900v-40' + 'zm0 0v40h399' + '900v-40z', 'lefthook': 'M400000 281 ' + 'H103s-33-11.' + '2-61-33.5S0\x20' + '197.3\x200\x20164s' + '14.2-61.2 42' + '.5\x0a-83.5C70.' + '8 58.2 104 4' + '7 142 47 c16' + '.7\x200\x2025\x206.7\x20' + '25 20 0 12-8' + '.7 18.7-26 2' + '0-40 3.3\n-68' + '.7 15.7-86 3' + '7-10\x2012-15\x202' + '5.3-15\x2040\x200\x20' + '22.7 9.8 40.' + '7\x2029.5\x2054\x2019' + '.7\x2013.3\x2043.5' + ' 21\n 71.5 23' + 'h399859zM103' + ' 281v-40h399' + '897v40z', 'leftlinesegment': 'M40 281 V428' + ' H0 V94 H40 ' + 'V241 H400000' + '\x20v40z\x0aM40\x2028' + '1 V428 H0 V9' + '4 H40 V241 H' + '400000\x20v40z', 'leftmapsto': 'M40 281 V448' + 'H0V74H40V241' + 'H400000v40z\x0a' + 'M40 281 V448' + 'H0V74H40V241' + 'H400000v40z', 'leftToFrom': 'M0\x20147h40000' + '0v40H0zm0\x2021' + '4c68\x2040\x20115.' + '7\x2095.7\x20143\x201' + '67h22c15.3 0' + ' 23\n-.3 23-1' + '\x200-1.3-5.3-1' + '3.7-16-37-18' + '-35.3-41.3-6' + '9-70-101l-7-' + '8h399905v-40' + 'H95l7-8\x0ac28.' + '7-32\x2052-65.7' + '\x2070-101\x2010.7' + '-23.3 16-35.' + '7 16-37 0-.7' + '-7.7-1-23-1h' + '-22C115.7 26' + '5.3\x0a\x2068\x20321\x20' + '0\x20361zm0-174' + 'v-40h399900v' + '40zm100\x20154v' + '40h399900v-4' + '0z', 'longequal': 'M0\x2050\x20h40000' + '0\x20v40H0z\x20m0\x20' + '194h40000v40' + 'H0z\x0aM0\x2050\x20h4' + '00000\x20v40H0z' + ' m0 194h4000' + '0v40H0z', 'midbrace': 'M200428\x20334\x0a' + 'c-100.7-8.3-' + '195.3-44-280' + '-108-55.3-42' + '-101.7-93-13' + '9-153l-9-14c' + '-2.7 4-5.7 8' + '.7-9 14\n-53.' + '3 86.7-123.7' + '\x20153-211\x20199' + '-66.7 36-137' + '.3\x2056.3-212\x20' + '62H0V214h199' + '568c178.3-11' + '.7\n 311.7-78' + '.3\x20403-201\x206' + '-8 9.7-12 11' + '-12 .7-.7 6.' + '7-1\x2018-1s17.' + '3.3 18 1c1.3' + '\x200\x205\x204\x2011\x0a\x201' + '2 44.7 59.3 ' + '101.3\x20106.3\x20' + '170 141s145.' + '3\x2054.3\x20229\x206' + '0h199572v120' + 'z', 'midbraceunder': 'M199572 214\n' + 'c100.7 8.3 1' + '95.3 44 280 ' + '108\x2055.3\x2042\x20' + '101.7\x2093\x20139' + '\x20153l9\x2014c2.' + '7-4 5.7-8.7 ' + '9-14\n 53.3-8' + '6.7\x20123.7-15' + '3 211-199 66' + '.7-36\x20137.3-' + '56.3\x20212-62h' + '199568v120H2' + '00432c-178.3' + '\n 11.7-311.7' + ' 78.3-403 20' + '1-6 8-9.7 12' + '-11 12-.7.7-' + '6.7\x201-18\x201s-' + '17.3-.3-18-1' + 'c-1.3 0\n-5-4' + '-11-12-44.7-' + '59.3-101.3-1' + '06.3-170-141' + 's-145.3-54.3' + '-229-60H0V21' + '4z', 'oiintSize1': 'M512.6 71.6c' + '272.6 0 320.' + '3 106.8 320.' + '3\x20178.2\x200\x2070' + '.8-47.7 177.' + '6\x0a-320.3\x20177' + '.6S193.1 320' + '.6\x20193.1\x20249' + '.8c0-71.4 46' + '.9-178.2 319' + '.5-178.2z\x0am3' + '68.1 178.2c0' + '-86.4-60.9-2' + '15.4-368.1-2' + '15.4-306.4\x200' + '-367.3\x20129-3' + '67.3\x20215.4\x200' + ' 85.8\n60.9 2' + '14.8\x20367.3\x202' + '14.8\x20307.2\x200' + ' 368.1-129 3' + '68.1-214.8z', 'oiintSize2': 'M757.8 100.1' + 'c384.7 0 451' + '.1 137.6 451' + '.1 230 0 91.' + '3-66.4\x20228.8' + '\x0a-451.1\x20228.' + '8-386.3 0-45' + '2.7-137.5-45' + '2.7-228.8 0-' + '92.4 66.4-23' + '0 452.7-230z' + '\x0am502.4\x20230c' + '0-111.2-82.4' + '-277.2-502.4' + '-277.2s-504 ' + '166-504 277.' + '2\x0ac0\x20110\x2084\x20' + '276\x20504\x20276s' + '502.4-166 50' + '2.4-276z', 'oiiintSize1': 'M681.4 71.6c' + '408.9 0 480.' + '5 106.8 480.' + '5 178.2 0 70' + '.8-71.6 177.' + '6\n-480.5 177' + '.6S202.1 320' + '.6 202.1 249' + '.8c0-71.4\x2070' + '.5-178.2\x20479' + '.3-178.2z\nm5' + '25.8 178.2c0' + '-86.4-86.8-2' + '15.4-525.7-2' + '15.4-437.9 0' + '-524.7 129-5' + '24.7 215.4 0' + '\x0a85.8\x2086.8\x202' + '14.8 524.7 2' + '14.8 438.9 0' + ' 525.7-129 5' + '25.7-214.8z', 'oiiintSize2': 'M1021.2 53c6' + '03.6 0 707.8' + ' 165.8 707.8' + ' 277.2 0 110' + '-104.2 275.8' + '\n-707.8 275.' + '8-606\x200-710.' + '2-165.8-710.' + '2-275.8C311 ' + '218.8 415.2 ' + '53 1021.2 53' + 'z\x0am770.4\x20277' + '.1c0-131.2-1' + '26.4-327.6-7' + '70.5-327.6S2' + '48.4 198.9 2' + '48.4 330.1\nc' + '0\x20130\x20128.8\x20' + '326.4 772.7 ' + '326.4s770.5-' + '196.4 770.5-' + '326.4z', 'rightarrow': 'M0 241v40h39' + '9891c-47.3\x203' + '5.3-84\x2078-11' + '0\x20128\x0a-16.7\x20' + '32-27.7 63.7' + '-33\x2095\x200\x201.3' + '-.2\x202.7-.5\x204' + '-.3\x201.3-.5\x202' + '.3-.5\x203\x200\x207.' + '3 6.7 11 20\n' + ' 11 8 0 13.2' + '-.8 15.5-2.5' + ' 2.3-1.7 4.2' + '-5.5\x205.5-11.' + '5 2-13.3 5.7' + '-27 11-41 14' + '.7-44.7\x0a\x2039-' + '84.5\x2073-119.' + '5s73.7-60.2 ' + '119-75.5c6-2' + ' 9-5.7 9-11s' + '-3-9-9-11c-4' + '5.3-15.3-85\x0a' + '-40.5-119-75' + '.5s-58.3-74.' + '8-73-119.5c-' + '4.7-14-8.3-2' + '7.3-11-40-1.' + '3-6.7-3.2-10' + '.8-5.5\x0a-12.5' + '-2.3-1.7-7.5' + '-2.5-15.5-2.' + '5-14\x200-21\x203.' + '7-21 11 0 2 ' + '2 10.3 6 25 ' + '20.7 83.3 67' + '\n 151.7 139 ' + '205zm0\x200v40h' + '399900v-40z', 'rightbrace': 'M400000 542l' + '\n-6 6h-17c-1' + '2.7 0-19.3-.' + '3-20-1-4-4-7' + '.3-8.3-10-13' + '-35.3-51.3-8' + '0.8-93.8-136' + '.5-127.5\ns-1' + '17.2-55.8-18' + '4.5-66.5c-.7' + ' 0-2-.3-4-1-' + '18.7-2.7-76-' + '4.3-172-5H0V' + '214h399571l6' + '\x201\x0ac124.7\x208\x20' + '235\x2061.7\x20331' + ' 161 31.3 33' + '.3\x2059.7\x2072.7' + '\x2085\x20118l7\x2013' + 'v35z', 'rightbraceunder': 'M399994\x200l6\x20' + '6v35l-6 11c-' + '56 104-135.3' + ' 181.3-238 2' + '32-57.3\n 28.' + '7-117\x2045-179' + ' 50H-300V214' + 'h399897c43.3' + '-7 81-15 113' + '-26\x20100.7-33' + ' 179.7-91 23' + '7\n-174 2.7-5' + ' 6-9 10-13 .' + '7-1 7.3-1 20' + '-1h17z', 'rightgroup': 'M0 80h399565' + 'c371\x200\x20266.7' + '\x20149.4\x20414\x201' + '80 5.9 1.2 1' + '8 0 18 0 2 0' + '\n 3-1 3-3v-3' + '8c-76-158-25' + '7-219-435-21' + '9H0z', 'rightgroupunder': 'M0 262h39956' + '5c371 0 266.' + '7-149.4 414-' + '180 5.9-1.2 ' + '18\x200\x2018\x0a\x200\x202' + ' 0 3 1 3 3v3' + '8c-76\x20158-25' + '7\x20219-435\x2021' + '9H0z', 'rightharpoon': 'M0 241v40h39' + '9993c4.7-4.7' + '\x207-9.3\x207-14\x20' + '0-9.3\n-3.7-1' + '5.3-11-18-92' + '.7-56.7-159-' + '133.7-199-23' + '1-3.3-9.3-6-' + '14.7-8-16-2-' + '1.3-7-2-15-2' + '\n-10.7 0-16.' + '7 2-18 6-2 2' + '.7-1 9.7 3 2' + '1 15.3 42 36' + '.7 81.8 64 1' + '19.5 27.3 37' + '.7 58\n 69.2 ' + '92\x2094.5zm0\x200' + 'v40h399900v-' + '40z', 'rightharpoonplus': 'M0 241v40h39' + '9993c4.7-4.7' + '\x207-9.3\x207-14\x20' + '0-9.3-3.7-15' + '.3-11\n-18-92' + '.7-56.7-159-' + '133.7-199-23' + '1-3.3-9.3-6-' + '14.7-8-16-2-' + '1.3-7-2-15-2' + '-10.7 0-16.7' + '\n 2-18 6-2 2' + '.7-1\x209.7\x203\x202' + '1\x2015.3\x2042\x2036' + '.7 81.8 64 1' + '19.5 27.3 37' + '.7\x2058\x2069.2\x209' + '2\x2094.5z\x0am0\x200' + 'v40h399900v-' + '40z\x20m100\x20194' + 'v40h399900v-' + '40zm0 0v40h3' + '99900v-40z', 'rightharpoondown': 'M399747 511c' + '0 7.3 6.7 11' + ' 20 11 8 0 1' + '3-.8 15-2.5s' + '4.7-6.8\n 8-1' + '5.5c40-94\x2099' + '.3-166.3\x20178' + '-217 13.3-8 ' + '20.3-12.3 21' + '-13\x205.3-3.3\x20' + '8.5-5.8 9.5\n' + '-7.5 1-1.7 1' + '.5-5.2\x201.5-1' + '0.5s-2.3-10.' + '3-7-15H0v40h' + '399908c-34\x202' + '5.3-64.7\x2057-' + '92 95\n-27.3 ' + '38-48.7 77.7' + '-64 119-3.3 ' + '8.7-5 14-5 1' + '6zM0 241v40h' + '399900v-40z', 'rightharpoondownplus': 'M399747 705c' + '0\x207.3\x206.7\x2011' + '\x2020\x2011\x208\x200\x201' + '3-.8\x0a\x2015-2.5' + 's4.7-6.8 8-1' + '5.5c40-94 99' + '.3-166.3 178' + '-217 13.3-8 ' + '20.3-12.3 21' + '-13 5.3-3.3\n' + ' 8.5-5.8 9.5' + '-7.5 1-1.7 1' + '.5-5.2 1.5-1' + '0.5s-2.3-10.' + '3-7-15H0v40h' + '399908c-34 2' + '5.3\x0a-64.7\x2057' + '-92 95-27.3 ' + '38-48.7\x2077.7' + '-64 119-3.3 ' + '8.7-5\x2014-5\x201' + '6zM0 435v40h' + '399900v-40z\n' + 'm0-194v40h40' + '0000v-40zm0 ' + '0v40h400000v' + '-40z', 'righthook': 'M399859\x20241c' + '-764\x200\x200\x200\x200' + ' 0 40-3.3 68' + '.7-15.7 86-3' + '7\x2010-12\x2015-2' + '5.3\n 15-40 0' + '-22.7-9.8-40' + '.7-29.5-54-1' + '9.7-13.3-43.' + '5-21-71.5-23' + '-17.3-1.3-26' + '-8-26-20\x200\x0a-' + '13.3 8.7-20 ' + '26-20\x2038\x200\x207' + '1\x2011.2\x2099\x2033' + '.5\x200\x200\x207\x205.6' + '\x2021\x2016.7\x2014\x20' + '11.2\x2021\x2033.5' + ' 21\n 66.8s-1' + '4 61.2-42 83' + '.5c-28 22.3-' + '61 33.5-99 3' + '3.5L0 241z M' + '0\x20281v-40h39' + '9859v40z', 'rightlinesegment': 'M399960 241 ' + 'V94 h40 V428' + ' h-40 V281 H' + '0 v-40z\nM399' + '960\x20241\x20V94\x20' + 'h40\x20V428\x20h-4' + '0 V281 H0 v-' + '40z', 'rightToFrom': 'M400000\x20167c' + '-70.7-42-118' + '-97.7-142-16' + '7h-23c-15.3\x20' + '0-23 .3-23\n ' + '1 0 1.3 5.3 ' + '13.7 16 37 1' + '8 35.3 41.3 ' + '69\x2070\x20101l7\x20' + '8H0v40h39990' + '5l-7 8c-28.7' + ' 32\n-52 65.7' + '-70 101-10.7' + ' 23.3-16 35.' + '7-16 37 0 .7' + '\x207.7\x201\x2023\x201h' + '23c24-69.3 7' + '1.3-125 142\n' + '-167z\x20M100\x201' + '47v40h399900' + 'v-40zM0 341v' + '40h399900v-4' + '0z', 'twoheadleftarrow': 'M0\x20167c68\x2040' + '\n 115.7 95.7' + '\x20143\x20167h22c' + '15.3 0 23-.3' + ' 23-1 0-1.3-' + '5.3-13.7-16-' + '37-18-35.3-4' + '1.3-69\n-70-1' + '01l-7-8h125l' + '9 7c50.7 39.' + '3\x2085\x2086\x20103\x20' + '140h46c0-4.7' + '-6.3-18.7-19' + '-42-18-35.3\n' + '-40-67.3-66-' + '96l-9-9h3997' + '16v-40H284l9' + '-9c26-28.7 4' + '8-60.7 66-96' + ' 12.7-23.333' + ' 19\n-37.333 ' + '19-42h-46c-1' + '8\x2054-52.3\x2010' + '0.7-103\x20140l' + '-9\x207H95l7-8c' + '28.7-32 52-6' + '5.7 70-101\n ' + '10.7-23.333 ' + '16-35.7 16-3' + '7\x200-.7-7.7-1' + '-23-1h-22C11' + '5.7 71.3 68 ' + '127 0 167z', 'twoheadrightarrow': 'M400000\x20167\x0a' + 'c-68-40-115.' + '7-95.7-143-1' + '67h-22c-15.3' + ' 0-23 .3-23 ' + '1 0 1.3 5.3 ' + '13.7 16 37 1' + '8 35.3\n 41.3' + ' 69 70 101l7' + ' 8h-125l-9-7' + 'c-50.7-39.3-' + '85-86-103-14' + '0h-46c0\x204.7\x20' + '6.3 18.7 19 ' + '42\n 18 35.3 ' + '40 67.3 66 9' + '6l9\x209H0v40h3' + '99716l-9\x209c-' + '26\x2028.7-48\x206' + '0.7-66 96-12' + '.7 23.333\n-1' + '9 37.333-19 ' + '42h46c18-54 ' + '52.3-100.7 1' + '03-140l9-7h1' + '25l-7\x208c-28.' + '7 32-52 65.7' + '-70\n 101-10.' + '7 23.333-16 ' + '35.7-16\x2037\x200' + ' .7 7.7 1 23' + '\x201h22c27.3-7' + '1.3 75-127 1' + '43-167z', 'tilde1': 'M200 55.538c' + '-77\x200-168\x2073' + '.953-177 73.' + '953-3\x200-7\x0a-2' + '.175-9-5.437' + 'L2\x2097c-1-2-2' + '-4-2-6\x200-4\x202' + '-7 5-9l20-12' + 'C116\x2012\x20171\x20' + '0 207 0c86 0' + '\n 114 68 191' + ' 68 78 0 168' + '-68 177-68 4' + ' 0 7 2 9 5l1' + '2 19c1 2.175' + ' 2 4.35 2 6.' + '525 0\n 4.35-' + '2 7.613-5 9.' + '788l-19 13.0' + '5c-92 63.077' + '-116.937 75.' + '308-183\x2076.1' + '28\x0a-68.267.8' + '47-113-73.95' + '2-191-73.952' + 'z', 'tilde2': 'M344\x2055.266c' + '-142\x200-300.6' + '38 81.316-31' + '1.5 86.418\n-' + '8.01\x203.762-2' + '2.5\x2010.91-23' + '.5 5.562L1 1' + '20c-1-2-1-3-' + '1-4\x200-5\x203-9\x20' + '8-10l18.4-9C' + '160.9\n 31.9 ' + '283\x200\x20358\x200c' + '148 0 188 12' + '2\x20331\x20122s31' + '4-97 326-97c' + '4 0 8 2 10 7' + 'l7 21.114\nc1' + '\x202.14\x201\x203.21' + ' 1 4.28 0 5.' + '347-3\x209.626-' + '7 10.696l-22' + '.3 12.622C85' + '2.6 158.372 ' + '751\n 181.476' + '\x20676\x20181.476' + 'c-149 0-189-' + '126.21-332-1' + '26.21z', 'tilde3': 'M786 59C457 ' + '59 32 175.24' + '2 13 175.242' + 'c-6 0-10-3.4' + '57\x0a-11-10.37' + 'L.15 138c-1-' + '7 3-12 10-13' + 'l19.2-6.4C37' + '8.4 40.7 634' + '.3 0 804.3 0' + 'c337\x200\x0a\x20411.' + '8 157 746.8 ' + '157 328 0 75' + '4-112 773-11' + '2 5 0 10 3 1' + '1 9l1 14.075' + 'c1 8.066-.69' + '7\x0a\x2016.595-6.' + '697 17.492l-' + '21.052 7.31c' + '-367.9 98.14' + '6-609.15 122' + '.696-778.15 ' + '122.696\n -33' + '8\x200-409-156.' + '573-744-156.' + '573z', 'tilde4': 'M786\x2058C457\x20' + '58\x2032\x20177.48' + '7 13 177.487' + 'c-6\x200-10-3.3' + '45\x0a-11-10.03' + '5L.15 143c-1' + '-7\x203-12\x2010-1' + '3l22-6.7C381' + '.2\x2035\x20637.15' + '\x200\x20807.15\x200c' + '337 0 409\n 1' + '77 744 177 3' + '28 0 754-127' + ' 773-127 5 0' + ' 10 3 11 9l1' + ' 14.794c1 7.' + '805-3 13.38-' + '9\x0a\x2014.495l-2' + '0.7 5.574c-3' + '66.85 99.79-' + '607.3 139.37' + '2-776.3\x20139.' + '372-338\x200-40' + '9\x0a\x20-175.236-' + '744-175.236z', 'vec': 'M377 20c0-5.' + '333 1.833-10' + ' 5.5-14S391 ' + '0\x20397\x200c4.66' + '7 0 8.667 1.' + '667 12 5\n3.3' + '33 2.667 6.6' + '67\x209\x2010\x2019\x206' + '.667\x2024.667\x20' + '20.333 43.66' + '7 41 57 7.33' + '3 4.667 11\n1' + '0.667 11 18 ' + '0 6-1 10-3 1' + '2s-6.667\x205-1' + '4 9c-28.667 ' + '14.667-53.66' + '7 35.667-75 ' + '63\n-1.333 1.' + '333-3.167\x203.' + '5-5.5\x206.5s-4' + ' 4.833-5 5.5' + 'c-1 .667-2.5' + ' 1.333-4.5 2' + 's-4.333\x201\x0a-7' + '\x201c-4.667\x200-' + '9.167-1.833-' + '13.5-5.5S337' + ' 184 337 178' + 'c0-12.667 15' + '.667-32.333\x20' + '47-59\x0aH213l-' + '171-1c-8.667' + '-6-13-12.333' + '-13-19\x200-4.6' + '67 4.333-11.' + '333 13-20h35' + '9\x0ac-16-25.33' + '3-24-45-24-5' + '9z', 'widehat1': 'M529 0h5l519' + ' 115c5 1 9 5' + ' 9 10 0 1-1 ' + '2-1 3l-4 22\n' + 'c-1 5-5 9-11' + ' 9h-2L532 67' + '\x2019\x20159h-2c-' + '5 0-9-4-11-9' + 'l-5-22c-1-6 ' + '2-12 8-13z', 'widehat2': 'M1181 0h2l11' + '71 176c6 0 1' + '0 5 10 11l-2' + ' 23c-1 6-5 1' + '0\n-11 10h-1L' + '1182 67 15 2' + '20h-1c-6 0-1' + '0-4-11-10l-2' + '-23c-1-6 4-1' + '1\x2010-11z', 'widehat3': 'M1181 0h2l11' + '71 236c6 0 1' + '0\x205\x2010\x2011l-2' + ' 23c-1 6-5 1' + '0\n-11 10h-1L' + '1182\x2067\x2015\x202' + '80h-1c-6\x200-1' + '0-4-11-10l-2' + '-23c-1-6 4-1' + '1\x2010-11z', 'widehat4': 'M1181\x200h2l11' + '71\x20296c6\x200\x201' + '0\x205\x2010\x2011l-2' + ' 23c-1 6-5 1' + '0\n-11 10h-1L' + '1182 67 15 3' + '40h-1c-6\x200-1' + '0-4-11-10l-2' + '-23c-1-6 4-1' + '1\x2010-11z', 'widecheck1': 'M529,159h5l5' + '19,-115c5,-1' + ',9,-5,9,-10c' + '0,-1,-1,-2,-' + '1,-3l-4,-22c' + '-1,\n-5,-5,-9' + ',-11,-9h-2l-' + '512,92l-513,' + '-92h-2c-5,0,' + '-9,4,-11,9l-' + '5,22c-1,6,2,' + '12,8,13z', 'widecheck2': 'M1181,220h2l' + '1171,-176c6,' + '0,10,-5,10,-' + '11l-2,-23c-1' + ',-6,-5,-10,\n' + '-11,-10h-1l-' + '1168,153l-11' + '67,-153h-1c-' + '6,0,-10,4,-1' + '1,10l-2,23c-' + '1,6,4,11,10,' + '11z', 'widecheck3': 'M1181,280h2l' + '1171,-236c6,' + '0,10,-5,10,-' + '11l-2,-23c-1' + ',-6,-5,-10,\n' + '-11,-10h-1l-' + '1168,213l-11' + '67,-213h-1c-' + '6,0,-10,4,-1' + '1,10l-2,23c-' + '1,6,4,11,10,' + '11z', 'widecheck4': 'M1181,340h2l' + '1171,-296c6,' + '0,10,-5,10,-' + '11l-2,-23c-1' + ',-6,-5,-10,\n' + '-11,-10h-1l-' + '1168,273l-11' + '67,-273h-1c-' + '6,0,-10,4,-1' + '1,10l-2,23c-' + '1,6,4,11,10,' + '11z', 'baraboveleftarrow': 'M400000\x20620h' + '-399890l3 -3' + 'c68.7\x20-52.7\x20' + '113.7\x20-120\x201' + '35 -202\nc4 -' + '14.7\x206\x20-23\x206' + '\x20-25c0\x20-7.3\x20' + '-7\x20-11\x20-21\x20-' + '11c-8 0 -13.' + '2 0.8 -15.5 ' + '2.5\nc-2.3 1.' + '7 -4.2 5.8 -' + '5.5\x2012.5c-1.' + '3 4.7 -2.7 1' + '0.3 -4 17c-1' + '2\x2048.7\x20-34.8' + ' 92 -68.5 13' + '0\ns-74.2 66.' + '3\x20-121.5\x2085c' + '-10 4 -16 7.' + '7\x20-18\x2011c0\x208' + '.7\x206\x2014.3\x2018' + ' 17c47.3 18.' + '7\x2087.8\x2047\x0a12' + '1.5\x2085s56.5\x20' + '81.3 68.5 13' + '0c0.7 2 1.3 ' + '5 2 9s1.2 6.' + '7\x201.5\x208c0.3\x20' + '1.3 1 3.3 2 ' + '6\ns2.2 4.5 3' + '.5\x205.5c1.3\x201' + '\x203.3\x201.8\x206\x202' + '.5s6 1 10 1c' + '14\x200\x2021\x20-3.7' + ' 21 -11\nc0 -' + '2 -2 -10.3 -' + '6\x20-25c-20\x20-7' + '9.3\x20-65\x20-146' + '.7 -135 -202' + 'l-3 -3h39989' + '0z\nM100 620v' + '40h399900v-4' + '0z M0 241v40' + 'h399900v-40z' + 'M0 241v40h39' + '9900v-40z', 'rightarrowabovebar': 'M0 241v40h39' + '9891c-47.3 3' + '5.3-84 78-11' + '0\x20128-16.7\x203' + '2\n-27.7 63.7' + '-33 95 0 1.3' + '-.2 2.7-.5 4' + '-.3 1.3-.5 2' + '.3-.5 3 0 7.' + '3\x206.7\x2011\x2020\x20' + '11 8 0\n13.2-' + '.8 15.5-2.5 ' + '2.3-1.7 4.2-' + '5.5 5.5-11.5' + '\x202-13.3\x205.7-' + '27 11-41 14.' + '7-44.7 39\n-8' + '4.5\x2073-119.5' + 's73.7-60.2 1' + '19-75.5c6-2 ' + '9-5.7\x209-11s-' + '3-9-9-11c-45' + '.3-15.3-85-4' + '0.5\n-119-75.' + '5s-58.3-74.8' + '-73-119.5c-4' + '.7-14-8.3-27' + '.3-11-40-1.3' + '-6.7-3.2-10.' + '8-5.5\n-12.5-' + '2.3-1.7-7.5-' + '2.5-15.5-2.5' + '-14 0-21 3.7' + '-21\x2011\x200\x202\x202' + ' 10.3 6 25 2' + '0.7 83.3 67\n' + '151.7 139 20' + '5zm96\x20379h39' + '9894v40H0zm0' + ' 0h399904v40' + 'H0z', 'baraboveshortleftharpoon': 'M507,435c-4,' + '4,-6.3,8.7,-' + '7,14c0,5.3,0' + '.7,9,2,11\nc1' + '.3,2,5.3,5.3' + ',12,10c90.7,' + '54,156,130,1' + '96,228c3.3,1' + '0.7,6.3,16.3' + ',9,17\x0ac2,0.7' + ',5,1,9,1c0,0' + ',5,0,5,0c10.' + '7,0,16.7,-2,' + '18,-6c2,-2.7' + ',1,-9.7,-3,-' + '21\x0ac-32,-87.' + '3,-82.7,-157' + '.7,-152,-211' + 'c0,0,-3,-3,-' + '3,-3l399351,' + '0l0,-40\nc-39' + '8570,0,-3994' + '37,0,-399437' + ',0z M593 435' + ' v40 H399500' + '\x20v-40z\x0aM0\x2028' + '1 v-40 H3999' + '08 v40z M0 2' + '81 v-40 H399' + '908 v40z', 'rightharpoonaboveshortbar': 'M0,241\x20l0,40' + 'c399126,0,39' + '9993,0,39999' + '3,0\x0ac4.7,-4.' + '7,7,-9.3,7,-' + '14c0,-9.3,-3' + '.7,-15.3,-11' + ',-18c-92.7,-' + '56.7,-159,-1' + '33.7,-199,\n-' + '231c-3.3,-9.' + '3,-6,-14.7,-' + '8,-16c-2,-1.' + '3,-7,-2,-15,' + '-2c-10.7,0,-' + '16.7,2,-18,6' + '\nc-2,2.7,-1,' + '9.7,3,21c15.' + '3,42,36.7,81' + '.8,64,119.5c' + '27.3,37.7,58' + ',69.2,92,94.' + '5z\nM0 241 v4' + '0 H399908 v-' + '40z M0 475 v' + '-40 H399500 ' + 'v40z M0 475 ' + 'v-40\x20H399500' + '\x20v40z', 'shortbaraboveleftharpoon': 'M7,435c-4,4,' + '-6.3,8.7,-7,' + '14c0,5.3,0.7' + ',9,2,11\nc1.3' + ',2,5.3,5.3,1' + '2,10c90.7,54' + ',156,130,196' + ',228c3.3,10.' + '7,6.3,16.3,9' + ',17c2,0.7,5,' + '1,9,\n1c0,0,5' + ',0,5,0c10.7,' + '0,16.7,-2,18' + ',-6c2,-2.7,1' + ',-9.7,-3,-21' + 'c-32,-87.3,-' + '82.7,-157.7,' + '\n-152,-211c0' + ',0,-3,-3,-3,' + '-3l399907,0l' + '0,-40c-39912' + '6,0,-399993,' + '0,-399993,0z' + '\nM93 435 v40' + '\x20H400000\x20v-4' + '0z M500 241 ' + 'v40\x20H400000\x20' + 'v-40z M500 2' + '41\x20v40\x20H4000' + '00 v-40z', 'shortrightharpoonabovebar': 'M53,241l0,40' + 'c398570,0,39' + '9437,0,39943' + '7,0\x0ac4.7,-4.' + '7,7,-9.3,7,-' + '14c0,-9.3,-3' + '.7,-15.3,-11' + ',-18c-92.7,-' + '56.7,-159,-1' + '33.7,-199,\n-' + '231c-3.3,-9.' + '3,-6,-14.7,-' + '8,-16c-2,-1.' + '3,-7,-2,-15,' + '-2c-10.7,0,-' + '16.7,2,-18,6' + '\nc-2,2.7,-1,' + '9.7,3,21c15.' + '3,42,36.7,81' + '.8,64,119.5c' + '27.3,37.7,58' + ',69.2,92,94.' + '5z\nM500 241 ' + 'v40\x20H399408\x20' + 'v-40z M500 4' + '35 v40 H4000' + '00 v-40z'
}, Me = function(_0x287c18, _0x49221f) {
  var _0xbd4a3e = {
    'KzELU': function(_0x53ffc6, _0x190692) {
      return _0x53ffc6 + _0x190692;
    }, 'boRWm': function(_0x4a2e43, _0x35d277) {
      return _0x4a2e43 + _0x35d277;
    }, 'JaurW': function(_0x2edc2e, _0x47e759) {
      return _0x2edc2e + _0x47e759;
    }, 'dNBDm': function(_0x2a0437, _0x351f87) {
      return _0x2a0437 + _0x351f87;
    }, 'fPQBU': function(_0x217eb6, _0x3642b2) {
      return _0x217eb6 + _0x3642b2;
    }, 'IZsyj': function(_0x35c54e, _0x5e1a46) {
      return _0x35c54e + _0x5e1a46;
    }, 'FqDfB': function(_0x3b2b14, _0x4e485d) {
      return _0x3b2b14 + _0x4e485d;
    }, 'jCbUL': function(_0x29bd2c, _0x4c9192) {
      return _0x29bd2c + _0x4c9192;
    }
  };
  switch (_0x287c18) {
    case 'lbrack': return 'M403 1759 V8' + '4 H666 V0 H3' + '19 V1759 v' + _0x49221f + (' v1759 h347 ' + 'v-84\x0aH403z\x20M' + '403 1759 V0 ' + 'H319 V1759 v') + _0x49221f + '\x20v1759\x20h84z';
    case 'rbrack': return _0xbd4a3e['KzELU'](_0xbd4a3e['boRWm'](_0xbd4a3e['JaurW']('M347\x201759\x20V0' + '\x20H0\x20V84\x20H263' + ' V1759 v', _0x49221f) + (' v1759 H0 v8' + '4 H347z\nM347' + '\x201759\x20V0\x20H26' + '3\x20V1759\x20v'), _0x49221f), ' v1759 h84z');
    case 'vert': return _0xbd4a3e['dNBDm'](_0xbd4a3e['fPQBU']('M145 15 v585' + '\x20v', _0x49221f) + (' v585 c2.667' + ',10,9.667,15' + ',21,15\nc10,0' + ',16.667,-5,2' + '0,-15 v-585 ' + 'v') + -_0x49221f, '\x20v-585\x20c-2.6' + '67,-10,-9.66' + '7,-15,-21,-1' + '5\nc-10,0,-16' + '.667,5,-20,1' + '5z M188 15 H' + '145 v585 v') + _0x49221f + '\x20v585\x20h43z';
    case 'doublevert': return _0xbd4a3e['boRWm'](_0xbd4a3e['JaurW'](_0xbd4a3e['IZsyj']('M145 15 v585' + '\x20v' + _0x49221f + (' v585 c2.667' + ',10,9.667,15' + ',21,15\nc10,0' + ',16.667,-5,2' + '0,-15\x20v-585\x20' + 'v'), -_0x49221f), ' v-585 c-2.6' + '67,-10,-9.66' + '7,-15,-21,-1' + '5\nc-10,0,-16' + '.667,5,-20,1' + '5z\x20M188\x2015\x20H' + '145 v585 v') + _0x49221f, ' v585 h43z\nM' + '367\x2015\x20v585\x20' + 'v') + _0x49221f + ('\x20v585\x20c2.667' + ',10,9.667,15' + ',21,15\nc10,0' + ',16.667,-5,2' + '0,-15\x20v-585\x20' + 'v') + -_0x49221f + ('\x20v-585\x20c-2.6' + '67,-10,-9.66' + '7,-15,-21,-1' + '5\nc-10,0,-16' + '.667,5,-20,1' + '5z\x20M410\x2015\x20H' + '367 v585 v') + _0x49221f + ' v585 h43z';
    case 'lfloor': return _0xbd4a3e['FqDfB']('M319\x20602\x20V0\x20' + 'H403 V602 v', _0x49221f) + ('\x20v1715\x20h263\x20' + 'v84 H319z\nMM' + '319 602 V0 H' + '403 V602 v') + _0x49221f + ' v1715 H319z';
    case 'rfloor': return 'M319 602 V0 ' + 'H403\x20V602\x20v' + _0x49221f + ('\x20v1799\x20H0\x20v-' + '84 H319z\nMM3' + '19 602 V0 H4' + '03 V602 v') + _0x49221f + ' v1715 H319z';
    case 'lceil': return 'M403 1759 V8' + '4 H666 V0 H3' + '19 V1759 v' + _0x49221f + (' v602 h84z\nM' + '403\x201759\x20V0\x20' + 'H319 V1759 v') + _0x49221f + ' v602 h84z';
    case 'rceil': return 'M347\x201759\x20V0' + '\x20H0\x20V84\x20H263' + ' V1759 v' + _0x49221f + (' v602 h84z\nM' + '347 1759 V0 ' + 'h-84\x20V1759\x20v') + _0x49221f + ' v602 h84z';
    case 'lparen': return 'M863,9c0,-2,' + '-2,-5,-6,-9c' + '0,0,-17,0,-1' + '7,0c-12.7,0,' + '-19.3,0.3,-2' + '0,1\nc-5.3,5.' + '3,-10.3,11,-' + '15,17c-242.7' + ',294.7,-395.' + '3,682,-458,1' + '162c-21.3,16' + '3.3,-33.3,34' + '9,\n-36,557 l' + '0,' + (_0x49221f + 0x54) + ('c0.2,6,0,26,' + '0,60c2,159.3' + ',10,310.7,24' + ',454c53.3,52' + '8,210,\n949.7' + ',470,1265c4.' + '7,6,9.7,11.7' + ',15,17c0.7,0' + '.7,7,1,19,1c' + '0,0,18,0,18,' + '0c4,-4,6,-7,' + '6,-9\nc0,-2.7' + ',-3.3,-8.7,-' + '10,-18c-135.' + '3,-192.7,-23' + '5.5,-414.3,-' + '300.5,-665c-' + '65,-250.7,-1' + '02.5,\n-544.7' + ',-112.5,-882' + 'c-2,-104,-3,' + '-167,-3,-189' + '\x0al0,-') + (_0x49221f + 0x5c) + ('c0,-162.7,5.' + '7,-314,17,-4' + '54c20.7,-272' + ',63.7,-513,1' + '29,-723c65.3' + ',\n-210,155.3' + ',-396.3,270,' + '-559c6.7,-9.' + '3,10,-15.3,1' + '0,-18z');
    case 'rparen': return _0xbd4a3e['fPQBU'](_0xbd4a3e['jCbUL']('M76,0c-16.7,' + '0,-25,3,-25,' + '9c0,2,2,6.3,' + '6,13c21.3,28' + '.7,42.3,60.3' + ',\n63,95c96.7' + ',156.7,172.8' + ',332.5,228.5' + ',527.5c55.7,' + '195,92.8,416' + '.5,111.5,664' + '.5\nc11.3,139' + '.3,17,290.7,' + '17,454c0,28,' + '1.7,43,3.3,4' + '5l0,', _0xbd4a3e['fPQBU'](_0x49221f, 0x9)), '\nc-3,4,-3.3,' + '16.7,-3.3,38' + 'c0,162,-5.7,' + '313.7,-17,45' + '5c-18.7,248,' + '-55.8,469.3,' + '-111.5,664\nc' + '-55.7,194.7,' + '-131.8,370.3' + ',-228.5,527c' + '-20.7,34.7,-' + '41.7,66.3,-6' + '3,95c-2,3.3,' + '-4,7,-6,11\nc' + '0,7.3,5.7,11' + ',17,11c0,0,1' + '1,0,11,0c9.3' + ',0,14.3,-0.3' + ',15,-1c5.3,-' + '5.3,10.3,-11' + ',15,-17\nc242' + '.7,-294.7,39' + '5.3,-681.7,4' + '58,-1161c21.' + '3,-164.7,33.' + '3,-350.7,36,' + '-558\nl0,-') + (_0x49221f + 0x90) + ('c-2,-159.3,-' + '10,-310.7,-2' + '4,-454c-53.3' + ',-528,-210,-' + '949.7,\n-470,' + '-1265c-4.7,-' + '6,-9.7,-11.7' + ',-15,-17c-0.' + '7,-0.7,-6.7,' + '-1,-18,-1z');
    default: throw Error('Unknown stre' + 'tchy delimit' + 'er.');
  }
}, Ne = class {
  constructor(_0xe70e9a) {
    this['children'] = void 0x0, this['classes'] = void 0x0, this['height'] = void 0x0, this['depth'] = void 0x0, this['maxFontSize'] = void 0x0, this['style'] = void 0x0, this['children'] = _0xe70e9a, this['classes'] = [], this['height'] = 0x0, this['depth'] = 0x0, this['maxFontSize'] = 0x0, this['style'] = {};
  }
  ['hasClass'](_0x40ea73) {
    return w['contains'](this['classes'], _0x40ea73);
  }
  ['toNode']() {
    var _0x2d375c = {
      'lKTzI': function(_0x344038, _0x2b9ba3) {
        return _0x344038 < _0x2b9ba3;
      }
    };
    for (var _0x55c0b7 = document['createDocume' + 'ntFragment'](), _0x46858a = 0x0; _0x2d375c['lKTzI'](_0x46858a, this['children']['length']); _0x46858a++) _0x55c0b7['appendChild'](this['children'][_0x46858a]['toNode']());
    return _0x55c0b7;
  }
  ['toMarkup']() {
    for (var _0x294254 = '', _0x41829c = 0x0; _0x41829c < this['children']['length']; _0x41829c++) _0x294254 += this['children'][_0x41829c]['toMarkup']();
    return _0x294254;
  }
  ['toText']() {
    return this['children']['map'](_0x4cb295 => _0x4cb295['toText']())['join']('');
  }
}, Pe = {
  'AMS-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x41: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x42: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x43: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x44: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x45: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x46: [0x0, 0.68889, 0x0, 0x0, 0.61111], 0x47: [0x0, 0.68889, 0x0, 0x0, 0.77778], 0x48: [0x0, 0.68889, 0x0, 0x0, 0.77778], 0x49: [0x0, 0.68889, 0x0, 0x0, 0.38889], 0x4a: [0.16667, 0.68889, 0x0, 0x0, 0.5], 0x4b: [0x0, 0.68889, 0x0, 0x0, 0.77778], 0x4c: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x4d: [0x0, 0.68889, 0x0, 0x0, 0.94445], 0x4e: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x4f: [0.16667, 0.68889, 0x0, 0x0, 0.77778], 0x50: [0x0, 0.68889, 0x0, 0x0, 0.61111], 0x51: [0.16667, 0.68889, 0x0, 0x0, 0.77778], 0x52: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x53: [0x0, 0.68889, 0x0, 0x0, 0.55556], 0x54: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x55: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x56: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x57: [0x0, 0.68889, 0x0, 0x0, 0x1], 0x58: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x59: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x5a: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x6b: [0x0, 0.68889, 0x0, 0x0, 0.55556], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa5: [0x0, 0.675, 0.025, 0x0, 0.75], 0xae: [0.15559, 0.69224, 0x0, 0x0, 0.94666], 0xf0: [0x0, 0.68889, 0x0, 0x0, 0.55556], 0x127: [0x0, 0.68889, 0x0, 0x0, 0.54028], 0x2c6: [0x0, 0.825, 0x0, 0x0, 2.33334], 0x2dc: [0x0, 0.9, 0x0, 0x0, 2.33334], 0x302: [0x0, 0.825, 0x0, 0x0, 2.33334], 0x303: [0x0, 0.9, 0x0, 0x0, 2.33334], 0x3dd: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x3f0: [0x0, 0.43056, 0.04028, 0x0, 0.66667], 0x2035: [0x0, 0.54986, 0x0, 0x0, 0.275], 0x210f: [0x0, 0.68889, 0x0, 0x0, 0.54028], 0x2127: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x2132: [0x0, 0.68889, 0x0, 0x0, 0.55556], 0x2136: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x2137: [0x0, 0.68889, 0x0, 0x0, 0.44445], 0x2138: [0x0, 0.68889, 0x0, 0x0, 0.66667], 0x2141: [0x0, 0.68889, 0x0, 0x0, 0.63889], 0x2190: [-0.03598, 0.46402, 0x0, 0x0, 0.5], 0x2192: [-0.03598, 0.46402, 0x0, 0x0, 0.5], 0x219a: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x219b: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x219e: [0.01354, 0.52239, 0x0, 0x0, 0x1], 0x21a0: [0.01354, 0.52239, 0x0, 0x0, 0x1], 0x21a2: [0.01354, 0.52239, 0x0, 0x0, 1.11111], 0x21a3: [0.01354, 0.52239, 0x0, 0x0, 1.11111], 0x21ab: [0x0, 0.54986, 0x0, 0x0, 0x1], 0x21ac: [0x0, 0.54986, 0x0, 0x0, 0x1], 0x21ad: [-0.13313, 0.37788, 0x0, 0x0, 1.38889], 0x21ae: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21b0: [0x0, 0.69224, 0x0, 0x0, 0.5], 0x21b1: [0x0, 0.69224, 0x0, 0x0, 0.5], 0x21b6: [0x0, 0.43056, 0x0, 0x0, 0x1], 0x21b7: [0x0, 0.43056, 0x0, 0x0, 0x1], 0x21ba: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x21bb: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x21be: [0.19444, 0.69224, 0x0, 0x0, 0.41667], 0x21bf: [0.19444, 0.69224, 0x0, 0x0, 0.41667], 0x21c2: [0.19444, 0.69224, 0x0, 0x0, 0.41667], 0x21c3: [0.19444, 0.69224, 0x0, 0x0, 0.41667], 0x21c4: [0.1808, 0.675, 0x0, 0x0, 0x1], 0x21c6: [0.1808, 0.675, 0x0, 0x0, 0x1], 0x21c7: [0.1808, 0.675, 0x0, 0x0, 0x1], 0x21c8: [0.19444, 0.69224, 0x0, 0x0, 0.83334], 0x21c9: [0.1808, 0.675, 0x0, 0x0, 0x1], 0x21ca: [0.19444, 0.69224, 0x0, 0x0, 0.83334], 0x21cb: [0.01354, 0.52239, 0x0, 0x0, 0x1], 0x21cc: [0.01354, 0.52239, 0x0, 0x0, 0x1], 0x21cd: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21ce: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21cf: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21da: [0.13667, 0.63667, 0x0, 0x0, 0x1], 0x21db: [0.13667, 0.63667, 0x0, 0x0, 0x1], 0x21dd: [-0.13313, 0.37788, 0x0, 0x0, 0x1], 0x21e0: [-0.064, 0.437, 0x0, 0x0, 1.334], 0x21e2: [-0.064, 0.437, 0x0, 0x0, 1.334], 0x2201: [0x0, 0.825, 0x0, 0x0, 0.5], 0x2204: [0x0, 0.68889, 0x0, 0x0, 0.55556], 0x2205: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x220d: [0x0, 0.43056, 0x0, 0x0, 0.42917], 0x2212: [-0.03598, 0.46402, 0x0, 0x0, 0.5], 0x2214: [0.08198, 0.69224, 0x0, 0x0, 0.77778], 0x2216: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x221d: [0x0, 0.69224, 0x0, 0x0, 0.77778], 0x2220: [0x0, 0.69224, 0x0, 0x0, 0.72222], 0x2221: [0x0, 0.69224, 0x0, 0x0, 0.72222], 0x2222: [0.03517, 0.52239, 0x0, 0x0, 0.72222], 0x2223: [0.08167, 0.58167, 0x0, 0x0, 0.22222], 0x2224: [0.25142, 0.74111, 0x0, 0x0, 0.27778], 0x2225: [0.08167, 0.58167, 0x0, 0x0, 0.38889], 0x2226: [0.25142, 0.74111, 0x0, 0x0, 0.5], 0x2234: [0x0, 0.69224, 0x0, 0x0, 0.66667], 0x2235: [0x0, 0.69224, 0x0, 0x0, 0.66667], 0x223c: [-0.13313, 0.36687, 0x0, 0x0, 0.77778], 0x223d: [-0.13313, 0.37788, 0x0, 0x0, 0.77778], 0x2241: [-0.13313, 0.36687, 0x0, 0x0, 0.77778], 0x2242: [-0.03625, 0.46375, 0x0, 0x0, 0.77778], 0x2246: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x2248: [-0.01688, 0.48312, 0x0, 0x0, 0.77778], 0x224a: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x224e: [0.06062, 0.54986, 0x0, 0x0, 0.77778], 0x224f: [0.06062, 0.54986, 0x0, 0x0, 0.77778], 0x2251: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x2252: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x2253: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x2256: [0x0, 0.69224, 0x0, 0x0, 0.77778], 0x2257: [0.22958, 0.72958, 0x0, 0x0, 0.77778], 0x225c: [0.08198, 0.91667, 0x0, 0x0, 0.77778], 0x2266: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2267: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2268: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0x2269: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0x226c: [0.25583, 0.75583, 0x0, 0x0, 0.5], 0x226e: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x226f: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x2270: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x2271: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x2272: [0.22958, 0.72958, 0x0, 0x0, 0.77778], 0x2273: [0.22958, 0.72958, 0x0, 0x0, 0.77778], 0x2276: [0.1808, 0.675, 0x0, 0x0, 0.77778], 0x2277: [0.1808, 0.675, 0x0, 0x0, 0.77778], 0x227c: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x227d: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x227e: [0.22958, 0.72958, 0x0, 0x0, 0.77778], 0x227f: [0.22958, 0.72958, 0x0, 0x0, 0.77778], 0x2280: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x2281: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x2288: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x2289: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x228a: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x228b: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x228f: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x2290: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x229a: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x229b: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x229d: [0.08198, 0.58198, 0x0, 0x0, 0.77778], 0x229e: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x229f: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x22a0: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x22a1: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x22a8: [0x0, 0.69224, 0x0, 0x0, 0.61111], 0x22a9: [0x0, 0.69224, 0x0, 0x0, 0.72222], 0x22aa: [0x0, 0.69224, 0x0, 0x0, 0.88889], 0x22ac: [0x0, 0.68889, 0x0, 0x0, 0.61111], 0x22ad: [0x0, 0.68889, 0x0, 0x0, 0.61111], 0x22ae: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x22af: [0x0, 0.68889, 0x0, 0x0, 0.72222], 0x22b2: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x22b3: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x22b4: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x22b5: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x22b8: [0x0, 0.54986, 0x0, 0x0, 1.11111], 0x22ba: [0.19444, 0.43056, 0x0, 0x0, 0.55556], 0x22bb: [0.19444, 0.69224, 0x0, 0x0, 0.61111], 0x22bc: [0.19444, 0.69224, 0x0, 0x0, 0.61111], 0x22c5: [0x0, 0.54986, 0x0, 0x0, 0.27778], 0x22c7: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x22c9: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x22ca: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0x22cb: [0x0, 0.69224, 0x0, 0x0, 0.77778], 0x22cc: [0x0, 0.69224, 0x0, 0x0, 0.77778], 0x22cd: [-0.03598, 0.46402, 0x0, 0x0, 0.77778], 0x22ce: [0x0, 0.54986, 0x0, 0x0, 0.76042], 0x22cf: [0x0, 0.54986, 0x0, 0x0, 0.76042], 0x22d0: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x22d1: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x22d2: [0x0, 0.54986, 0x0, 0x0, 0.66667], 0x22d3: [0x0, 0.54986, 0x0, 0x0, 0.66667], 0x22d4: [0x0, 0.69224, 0x0, 0x0, 0.66667], 0x22d6: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x22d7: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x22d8: [0.03517, 0.54986, 0x0, 0x0, 1.33334], 0x22d9: [0.03517, 0.54986, 0x0, 0x0, 1.33334], 0x22da: [0.38569, 0.88569, 0x0, 0x0, 0.77778], 0x22db: [0.38569, 0.88569, 0x0, 0x0, 0.77778], 0x22de: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x22df: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x22e0: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x22e1: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x22e6: [0.23222, 0.74111, 0x0, 0x0, 0.77778], 0x22e7: [0.23222, 0.74111, 0x0, 0x0, 0.77778], 0x22e8: [0.23222, 0.74111, 0x0, 0x0, 0.77778], 0x22e9: [0.23222, 0.74111, 0x0, 0x0, 0.77778], 0x22ea: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x22eb: [0.20576, 0.70576, 0x0, 0x0, 0.77778], 0x22ec: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x22ed: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0x2322: [0.19444, 0.69224, 0x0, 0x0, 0.77778], 0x2323: [0.19444, 0.69224, 0x0, 0x0, 0.77778], 0x24c8: [0.15559, 0.69224, 0x0, 0x0, 0.90222], 0x250c: [0x0, 0.69224, 0x0, 0x0, 0.5], 0x2510: [0x0, 0.69224, 0x0, 0x0, 0.5], 0x2514: [0x0, 0.37788, 0x0, 0x0, 0.5], 0x2518: [0x0, 0.37788, 0x0, 0x0, 0.5], 0x2571: [0.19444, 0.68889, 0x0, 0x0, 0.88889], 0x2572: [0.19444, 0.74111, 0x0, 0x0, 0.88889], 0x25a0: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x25a1: [0x0, 0.675, 0x0, 0x0, 0.77778], 0x25b2: [0x0, 0.54986, 0x0, 0x0, 0.72222], 0x25b3: [0x0, 0.54986, 0x0, 0x0, 0.72222], 0x25b6: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x25bc: [0x0, 0.54986, 0x0, 0x0, 0.72222], 0x25bd: [0x0, 0.54986, 0x0, 0x0, 0.72222], 0x25c0: [0.03517, 0.54986, 0x0, 0x0, 0.77778], 0x25ca: [0.11111, 0.69224, 0x0, 0x0, 0.66667], 0x2605: [0.19444, 0.69224, 0x0, 0x0, 0.94445], 0x2713: [0x0, 0.69224, 0x0, 0x0, 0.83334], 0x2720: [0x0, 0.69224, 0x0, 0x0, 0.83334], 0x29eb: [0.11111, 0.69224, 0x0, 0x0, 0.66667], 0x2a5e: [0.19444, 0.75583, 0x0, 0x0, 0.61111], 0x2a7d: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x2a7e: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x2a85: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2a86: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2a87: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2a88: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2a89: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2a8a: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2a8b: [0.48256, 0.98256, 0x0, 0x0, 0.77778], 0x2a8c: [0.48256, 0.98256, 0x0, 0x0, 0.77778], 0x2a95: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x2a96: [0.13667, 0.63667, 0x0, 0x0, 0.77778], 0x2ab5: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0x2ab6: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0x2ab7: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2ab8: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2ab9: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2aba: [0.26167, 0.75726, 0x0, 0x0, 0.77778], 0x2ac5: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2ac6: [0.25583, 0.75583, 0x0, 0x0, 0.77778], 0x2acb: [0.28481, 0.79383, 0x0, 0x0, 0.77778], 0x2acc: [0.28481, 0.79383, 0x0, 0x0, 0.77778], 0xe006: [0.08167, 0.58167, 0x0, 0x0, 0.22222], 0xe007: [0.08167, 0.58167, 0x0, 0x0, 0.38889], 0xe008: [0.08167, 0.58167, 0x0, 0x0, 0.77778], 0xe009: [0x0, 0.43056, 0.04028, 0x0, 0.66667], 0xe00c: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe00d: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe00e: [0.41951, 0.91951, 0x0, 0x0, 0.77778], 0xe00f: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0xe010: [0.30274, 0.79383, 0x0, 0x0, 0.77778], 0xe011: [0.41951, 0.91951, 0x0, 0x0, 0.77778], 0xe016: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe017: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe018: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe019: [0.25142, 0.75726, 0x0, 0x0, 0.77778], 0xe01a: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0xe01b: [0.13597, 0.63597, 0x0, 0x0, 0.77778]
  }, 'Caligraphic-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x41: [0x0, 0.68333, 0x0, 0.19445, 0.79847], 0x42: [0x0, 0.68333, 0.03041, 0.13889, 0.65681], 0x43: [0x0, 0.68333, 0.05834, 0.13889, 0.52653], 0x44: [0x0, 0.68333, 0.02778, 0.08334, 0.77139], 0x45: [0x0, 0.68333, 0.08944, 0.11111, 0.52778], 0x46: [0x0, 0.68333, 0.09931, 0.11111, 0.71875], 0x47: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 0x48: [0x0, 0.68333, 0.00965, 0.11111, 0.84452], 0x49: [0x0, 0.68333, 0.07382, 0x0, 0.54452], 0x4a: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 0x4b: [0x0, 0.68333, 0.01445, 0.05556, 0.76195], 0x4c: [0x0, 0.68333, 0x0, 0.13889, 0.68972], 0x4d: [0x0, 0.68333, 0x0, 0.13889, 1.2009], 0x4e: [0x0, 0.68333, 0.14736, 0.08334, 0.82049], 0x4f: [0x0, 0.68333, 0.02778, 0.11111, 0.79611], 0x50: [0x0, 0.68333, 0.08222, 0.08334, 0.69556], 0x51: [0.09722, 0.68333, 0x0, 0.11111, 0.81667], 0x52: [0x0, 0.68333, 0x0, 0.08334, 0.8475], 0x53: [0x0, 0.68333, 0.075, 0.13889, 0.60556], 0x54: [0x0, 0.68333, 0.25417, 0x0, 0.54464], 0x55: [0x0, 0.68333, 0.09931, 0.08334, 0.62583], 0x56: [0x0, 0.68333, 0.08222, 0x0, 0.61278], 0x57: [0x0, 0.68333, 0.08222, 0.08334, 0.98778], 0x58: [0x0, 0.68333, 0.14643, 0.13889, 0.7133], 0x59: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 0x5a: [0x0, 0.68333, 0.07944, 0.13889, 0.72473], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25]
  }, 'Fraktur-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69141, 0x0, 0x0, 0.29574], 0x22: [0x0, 0.69141, 0x0, 0x0, 0.21471], 0x26: [0x0, 0.69141, 0x0, 0x0, 0.73786], 0x27: [0x0, 0.69141, 0x0, 0x0, 0.21201], 0x28: [0.24982, 0.74947, 0x0, 0x0, 0.38865], 0x29: [0.24982, 0.74947, 0x0, 0x0, 0.38865], 0x2a: [0x0, 0.62119, 0x0, 0x0, 0.27764], 0x2b: [0.08319, 0.58283, 0x0, 0x0, 0.75623], 0x2c: [0x0, 0.10803, 0x0, 0x0, 0.27764], 0x2d: [0.08319, 0.58283, 0x0, 0x0, 0.75623], 0x2e: [0x0, 0.10803, 0x0, 0x0, 0.27764], 0x2f: [0.24982, 0.74947, 0x0, 0x0, 0.50181], 0x30: [0x0, 0.47534, 0x0, 0x0, 0.50181], 0x31: [0x0, 0.47534, 0x0, 0x0, 0.50181], 0x32: [0x0, 0.47534, 0x0, 0x0, 0.50181], 0x33: [0.18906, 0.47534, 0x0, 0x0, 0.50181], 0x34: [0.18906, 0.47534, 0x0, 0x0, 0.50181], 0x35: [0.18906, 0.47534, 0x0, 0x0, 0.50181], 0x36: [0x0, 0.69141, 0x0, 0x0, 0.50181], 0x37: [0.18906, 0.47534, 0x0, 0x0, 0.50181], 0x38: [0x0, 0.69141, 0x0, 0x0, 0.50181], 0x39: [0.18906, 0.47534, 0x0, 0x0, 0.50181], 0x3a: [0x0, 0.47534, 0x0, 0x0, 0.21606], 0x3b: [0.12604, 0.47534, 0x0, 0x0, 0.21606], 0x3d: [-0.13099, 0.36866, 0x0, 0x0, 0.75623], 0x3f: [0x0, 0.69141, 0x0, 0x0, 0.36245], 0x41: [0x0, 0.69141, 0x0, 0x0, 0.7176], 0x42: [0x0, 0.69141, 0x0, 0x0, 0.88397], 0x43: [0x0, 0.69141, 0x0, 0x0, 0.61254], 0x44: [0x0, 0.69141, 0x0, 0x0, 0.83158], 0x45: [0x0, 0.69141, 0x0, 0x0, 0.66278], 0x46: [0.12604, 0.69141, 0x0, 0x0, 0.61119], 0x47: [0x0, 0.69141, 0x0, 0x0, 0.78539], 0x48: [0.06302, 0.69141, 0x0, 0x0, 0.7203], 0x49: [0x0, 0.69141, 0x0, 0x0, 0.55448], 0x4a: [0.12604, 0.69141, 0x0, 0x0, 0.55231], 0x4b: [0x0, 0.69141, 0x0, 0x0, 0.66845], 0x4c: [0x0, 0.69141, 0x0, 0x0, 0.66602], 0x4d: [0x0, 0.69141, 0x0, 0x0, 1.04953], 0x4e: [0x0, 0.69141, 0x0, 0x0, 0.83212], 0x4f: [0x0, 0.69141, 0x0, 0x0, 0.82699], 0x50: [0.18906, 0.69141, 0x0, 0x0, 0.82753], 0x51: [0.03781, 0.69141, 0x0, 0x0, 0.82699], 0x52: [0x0, 0.69141, 0x0, 0x0, 0.82807], 0x53: [0x0, 0.69141, 0x0, 0x0, 0.82861], 0x54: [0x0, 0.69141, 0x0, 0x0, 0.66899], 0x55: [0x0, 0.69141, 0x0, 0x0, 0.64576], 0x56: [0x0, 0.69141, 0x0, 0x0, 0.83131], 0x57: [0x0, 0.69141, 0x0, 0x0, 1.04602], 0x58: [0x0, 0.69141, 0x0, 0x0, 0.71922], 0x59: [0.18906, 0.69141, 0x0, 0x0, 0.83293], 0x5a: [0.12604, 0.69141, 0x0, 0x0, 0.60201], 0x5b: [0.24982, 0.74947, 0x0, 0x0, 0.27764], 0x5d: [0.24982, 0.74947, 0x0, 0x0, 0.27764], 0x5e: [0x0, 0.69141, 0x0, 0x0, 0.49965], 0x61: [0x0, 0.47534, 0x0, 0x0, 0.50046], 0x62: [0x0, 0.69141, 0x0, 0x0, 0.51315], 0x63: [0x0, 0.47534, 0x0, 0x0, 0.38946], 0x64: [0x0, 0.62119, 0x0, 0x0, 0.49857], 0x65: [0x0, 0.47534, 0x0, 0x0, 0.40053], 0x66: [0.18906, 0.69141, 0x0, 0x0, 0.32626], 0x67: [0.18906, 0.47534, 0x0, 0x0, 0.5037], 0x68: [0.18906, 0.69141, 0x0, 0x0, 0.52126], 0x69: [0x0, 0.69141, 0x0, 0x0, 0.27899], 0x6a: [0x0, 0.69141, 0x0, 0x0, 0.28088], 0x6b: [0x0, 0.69141, 0x0, 0x0, 0.38946], 0x6c: [0x0, 0.69141, 0x0, 0x0, 0.27953], 0x6d: [0x0, 0.47534, 0x0, 0x0, 0.76676], 0x6e: [0x0, 0.47534, 0x0, 0x0, 0.52666], 0x6f: [0x0, 0.47534, 0x0, 0x0, 0.48885], 0x70: [0.18906, 0.52396, 0x0, 0x0, 0.50046], 0x71: [0.18906, 0.47534, 0x0, 0x0, 0.48912], 0x72: [0x0, 0.47534, 0x0, 0x0, 0.38919], 0x73: [0x0, 0.47534, 0x0, 0x0, 0.44266], 0x74: [0x0, 0.62119, 0x0, 0x0, 0.33301], 0x75: [0x0, 0.47534, 0x0, 0x0, 0.5172], 0x76: [0x0, 0.52396, 0x0, 0x0, 0.5118], 0x77: [0x0, 0.52396, 0x0, 0x0, 0.77351], 0x78: [0.18906, 0.47534, 0x0, 0x0, 0.38865], 0x79: [0.18906, 0.47534, 0x0, 0x0, 0.49884], 0x7a: [0.18906, 0.47534, 0x0, 0x0, 0.39054], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x2018: [0x0, 0.69141, 0x0, 0x0, 0.21471], 0x2019: [0x0, 0.69141, 0x0, 0x0, 0.21471], 0xe300: [0x0, 0.62119, 0x0, 0x0, 0.49749], 0xe301: [0x0, 0.62119, 0x0, 0x0, 0.4983], 0xe302: [0.18906, 0.69141, 0x0, 0x0, 0.33328], 0xe303: [0.18906, 0.69141, 0x0, 0x0, 0.32923], 0xe304: [0.18906, 0.47534, 0x0, 0x0, 0.50343], 0xe305: [0x0, 0.69141, 0x0, 0x0, 0.33301], 0xe306: [0x0, 0.62119, 0x0, 0x0, 0.33409], 0xe307: [0x0, 0.47534, 0x0, 0x0, 0.50073]
  }, 'Main-Bold': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0x0, 0x0, 0.35], 0x22: [0x0, 0.69444, 0x0, 0x0, 0.60278], 0x23: [0.19444, 0.69444, 0x0, 0x0, 0.95833], 0x24: [0.05556, 0.75, 0x0, 0x0, 0.575], 0x25: [0.05556, 0.75, 0x0, 0x0, 0.95833], 0x26: [0x0, 0.69444, 0x0, 0x0, 0.89444], 0x27: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x28: [0.25, 0.75, 0x0, 0x0, 0.44722], 0x29: [0.25, 0.75, 0x0, 0x0, 0.44722], 0x2a: [0x0, 0.75, 0x0, 0x0, 0.575], 0x2b: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2c: [0.19444, 0.15556, 0x0, 0x0, 0.31944], 0x2d: [0x0, 0.44444, 0x0, 0x0, 0.38333], 0x2e: [0x0, 0.15556, 0x0, 0x0, 0.31944], 0x2f: [0.25, 0.75, 0x0, 0x0, 0.575], 0x30: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x31: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x32: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x33: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x34: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x35: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x36: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x37: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x38: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x39: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x3a: [0x0, 0.44444, 0x0, 0x0, 0.31944], 0x3b: [0.19444, 0.44444, 0x0, 0x0, 0.31944], 0x3c: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x3d: [-0.10889, 0.39111, 0x0, 0x0, 0.89444], 0x3e: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x3f: [0x0, 0.69444, 0x0, 0x0, 0.54305], 0x40: [0x0, 0.69444, 0x0, 0x0, 0.89444], 0x41: [0x0, 0.68611, 0x0, 0x0, 0.86944], 0x42: [0x0, 0.68611, 0x0, 0x0, 0.81805], 0x43: [0x0, 0.68611, 0x0, 0x0, 0.83055], 0x44: [0x0, 0.68611, 0x0, 0x0, 0.88194], 0x45: [0x0, 0.68611, 0x0, 0x0, 0.75555], 0x46: [0x0, 0.68611, 0x0, 0x0, 0.72361], 0x47: [0x0, 0.68611, 0x0, 0x0, 0.90416], 0x48: [0x0, 0.68611, 0x0, 0x0, 0.9], 0x49: [0x0, 0.68611, 0x0, 0x0, 0.43611], 0x4a: [0x0, 0.68611, 0x0, 0x0, 0.59444], 0x4b: [0x0, 0.68611, 0x0, 0x0, 0.90138], 0x4c: [0x0, 0.68611, 0x0, 0x0, 0.69166], 0x4d: [0x0, 0.68611, 0x0, 0x0, 1.09166], 0x4e: [0x0, 0.68611, 0x0, 0x0, 0.9], 0x4f: [0x0, 0.68611, 0x0, 0x0, 0.86388], 0x50: [0x0, 0.68611, 0x0, 0x0, 0.78611], 0x51: [0.19444, 0.68611, 0x0, 0x0, 0.86388], 0x52: [0x0, 0.68611, 0x0, 0x0, 0.8625], 0x53: [0x0, 0.68611, 0x0, 0x0, 0.63889], 0x54: [0x0, 0.68611, 0x0, 0x0, 0.8], 0x55: [0x0, 0.68611, 0x0, 0x0, 0.88472], 0x56: [0x0, 0.68611, 0.01597, 0x0, 0.86944], 0x57: [0x0, 0.68611, 0.01597, 0x0, 1.18888], 0x58: [0x0, 0.68611, 0x0, 0x0, 0.86944], 0x59: [0x0, 0.68611, 0.02875, 0x0, 0.86944], 0x5a: [0x0, 0.68611, 0x0, 0x0, 0.70277], 0x5b: [0.25, 0.75, 0x0, 0x0, 0.31944], 0x5c: [0.25, 0.75, 0x0, 0x0, 0.575], 0x5d: [0.25, 0.75, 0x0, 0x0, 0.31944], 0x5e: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x5f: [0.31, 0.13444, 0.03194, 0x0, 0.575], 0x61: [0x0, 0.44444, 0x0, 0x0, 0.55902], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x63: [0x0, 0.44444, 0x0, 0x0, 0.51111], 0x64: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x65: [0x0, 0.44444, 0x0, 0x0, 0.52708], 0x66: [0x0, 0.69444, 0.10903, 0x0, 0.35139], 0x67: [0.19444, 0.44444, 0.01597, 0x0, 0.575], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x69: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x6a: [0.19444, 0.69444, 0x0, 0x0, 0.35139], 0x6b: [0x0, 0.69444, 0x0, 0x0, 0.60694], 0x6c: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x6d: [0x0, 0.44444, 0x0, 0x0, 0.95833], 0x6e: [0x0, 0.44444, 0x0, 0x0, 0.63889], 0x6f: [0x0, 0.44444, 0x0, 0x0, 0.575], 0x70: [0.19444, 0.44444, 0x0, 0x0, 0.63889], 0x71: [0.19444, 0.44444, 0x0, 0x0, 0.60694], 0x72: [0x0, 0.44444, 0x0, 0x0, 0.47361], 0x73: [0x0, 0.44444, 0x0, 0x0, 0.45361], 0x74: [0x0, 0.63492, 0x0, 0x0, 0.44722], 0x75: [0x0, 0.44444, 0x0, 0x0, 0.63889], 0x76: [0x0, 0.44444, 0.01597, 0x0, 0.60694], 0x77: [0x0, 0.44444, 0.01597, 0x0, 0.83055], 0x78: [0x0, 0.44444, 0x0, 0x0, 0.60694], 0x79: [0.19444, 0.44444, 0.01597, 0x0, 0.60694], 0x7a: [0x0, 0.44444, 0x0, 0x0, 0.51111], 0x7b: [0.25, 0.75, 0x0, 0x0, 0.575], 0x7c: [0.25, 0.75, 0x0, 0x0, 0.31944], 0x7d: [0.25, 0.75, 0x0, 0x0, 0.575], 0x7e: [0.35, 0.34444, 0x0, 0x0, 0.575], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa3: [0x0, 0.69444, 0x0, 0x0, 0.86853], 0xa8: [0x0, 0.69444, 0x0, 0x0, 0.575], 0xac: [0x0, 0.44444, 0x0, 0x0, 0.76666], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.86944], 0xb1: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.51111], 0xc6: [0x0, 0.68611, 0x0, 0x0, 1.04166], 0xd7: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0xd8: [0.04861, 0.73472, 0x0, 0x0, 0.89444], 0xdf: [0x0, 0.69444, 0x0, 0x0, 0.59722], 0xe6: [0x0, 0.44444, 0x0, 0x0, 0.83055], 0xf7: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0xf8: [0.09722, 0.54167, 0x0, 0x0, 0.575], 0x131: [0x0, 0.44444, 0x0, 0x0, 0.31944], 0x152: [0x0, 0.68611, 0x0, 0x0, 1.16944], 0x153: [0x0, 0.44444, 0x0, 0x0, 0.89444], 0x237: [0.19444, 0.44444, 0x0, 0x0, 0.35139], 0x2c6: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x2c7: [0x0, 0.63194, 0x0, 0x0, 0.575], 0x2c9: [0x0, 0.59611, 0x0, 0x0, 0.575], 0x2ca: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x2d8: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x2d9: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.86944], 0x2dc: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x2dd: [0x0, 0.69444, 0x0, 0x0, 0.575], 0x393: [0x0, 0.68611, 0x0, 0x0, 0.69166], 0x394: [0x0, 0.68611, 0x0, 0x0, 0.95833], 0x398: [0x0, 0.68611, 0x0, 0x0, 0.89444], 0x39b: [0x0, 0.68611, 0x0, 0x0, 0.80555], 0x39e: [0x0, 0.68611, 0x0, 0x0, 0.76666], 0x3a0: [0x0, 0.68611, 0x0, 0x0, 0.9], 0x3a3: [0x0, 0.68611, 0x0, 0x0, 0.83055], 0x3a5: [0x0, 0.68611, 0x0, 0x0, 0.89444], 0x3a6: [0x0, 0.68611, 0x0, 0x0, 0.83055], 0x3a8: [0x0, 0.68611, 0x0, 0x0, 0.89444], 0x3a9: [0x0, 0.68611, 0x0, 0x0, 0.83055], 0x2013: [0x0, 0.44444, 0.03194, 0x0, 0.575], 0x2014: [0x0, 0.44444, 0.03194, 0x0, 1.14999], 0x2018: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x2019: [0x0, 0.69444, 0x0, 0x0, 0.31944], 0x201c: [0x0, 0.69444, 0x0, 0x0, 0.60278], 0x201d: [0x0, 0.69444, 0x0, 0x0, 0.60278], 0x2020: [0.19444, 0.69444, 0x0, 0x0, 0.51111], 0x2021: [0.19444, 0.69444, 0x0, 0x0, 0.51111], 0x2032: [0x0, 0.55556, 0x0, 0x0, 0.34444], 0x20d7: [0x0, 0.72444, 0.15486, 0x0, 0.575], 0x210f: [0x0, 0.69444, 0x0, 0x0, 0.66759], 0x2111: [0x0, 0.69444, 0x0, 0x0, 0.83055], 0x2113: [0x0, 0.69444, 0x0, 0x0, 0.47361], 0x2118: [0.19444, 0.44444, 0x0, 0x0, 0.74027], 0x211c: [0x0, 0.69444, 0x0, 0x0, 0.83055], 0x2135: [0x0, 0.69444, 0x0, 0x0, 0.70277], 0x2190: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x2191: [0.19444, 0.69444, 0x0, 0x0, 0.575], 0x2192: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x2193: [0.19444, 0.69444, 0x0, 0x0, 0.575], 0x2194: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x2195: [0.25, 0.75, 0x0, 0x0, 0.575], 0x2196: [0.19444, 0.69444, 0x0, 0x0, 1.14999], 0x2197: [0.19444, 0.69444, 0x0, 0x0, 1.14999], 0x2198: [0.19444, 0.69444, 0x0, 0x0, 1.14999], 0x2199: [0.19444, 0.69444, 0x0, 0x0, 1.14999], 0x21bc: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21bd: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21c0: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21c1: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21d0: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21d1: [0.19444, 0.69444, 0x0, 0x0, 0.70277], 0x21d2: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21d3: [0.19444, 0.69444, 0x0, 0x0, 0.70277], 0x21d4: [-0.10889, 0.39111, 0x0, 0x0, 1.14999], 0x21d5: [0.25, 0.75, 0x0, 0x0, 0.70277], 0x2200: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x2202: [0x0, 0.69444, 0.06389, 0x0, 0.62847], 0x2203: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x2205: [0.05556, 0.75, 0x0, 0x0, 0.575], 0x2207: [0x0, 0.68611, 0x0, 0x0, 0.95833], 0x2208: [0.08556, 0.58556, 0x0, 0x0, 0.76666], 0x220b: [0.08556, 0.58556, 0x0, 0x0, 0.76666], 0x2212: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2213: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2215: [0.25, 0.75, 0x0, 0x0, 0.575], 0x2216: [0.25, 0.75, 0x0, 0x0, 0.575], 0x2217: [-0.02778, 0.47222, 0x0, 0x0, 0.575], 0x2218: [-0.02639, 0.47361, 0x0, 0x0, 0.575], 0x2219: [-0.02639, 0.47361, 0x0, 0x0, 0.575], 0x221a: [0.18, 0.82, 0x0, 0x0, 0.95833], 0x221d: [0x0, 0.44444, 0x0, 0x0, 0.89444], 0x221e: [0x0, 0.44444, 0x0, 0x0, 1.14999], 0x2220: [0x0, 0.69224, 0x0, 0x0, 0.72222], 0x2223: [0.25, 0.75, 0x0, 0x0, 0.31944], 0x2225: [0.25, 0.75, 0x0, 0x0, 0.575], 0x2227: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x2228: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x2229: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x222a: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x222b: [0.19444, 0.69444, 0.12778, 0x0, 0.56875], 0x223c: [-0.10889, 0.39111, 0x0, 0x0, 0.89444], 0x2240: [0.19444, 0.69444, 0x0, 0x0, 0.31944], 0x2243: [0.00222, 0.50222, 0x0, 0x0, 0.89444], 0x2245: [0.027, 0.638, 0x0, 0x0, 0.894], 0x2248: [0.02444, 0.52444, 0x0, 0x0, 0.89444], 0x224d: [0.00222, 0.50222, 0x0, 0x0, 0.89444], 0x2261: [0.00222, 0.50222, 0x0, 0x0, 0.89444], 0x2264: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x2265: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x226a: [0.08556, 0.58556, 0x0, 0x0, 1.14999], 0x226b: [0.08556, 0.58556, 0x0, 0x0, 1.14999], 0x227a: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x227b: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x2282: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x2283: [0.08556, 0.58556, 0x0, 0x0, 0.89444], 0x2286: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x2287: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x228e: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x2291: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x2292: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x2293: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x2294: [0x0, 0.55556, 0x0, 0x0, 0.76666], 0x2295: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2296: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2297: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2298: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x2299: [0.13333, 0.63333, 0x0, 0x0, 0.89444], 0x22a2: [0x0, 0.69444, 0x0, 0x0, 0.70277], 0x22a3: [0x0, 0.69444, 0x0, 0x0, 0.70277], 0x22a4: [0x0, 0.69444, 0x0, 0x0, 0.89444], 0x22a5: [0x0, 0.69444, 0x0, 0x0, 0.89444], 0x22c4: [-0.02639, 0.47361, 0x0, 0x0, 0.575], 0x22c5: [-0.02639, 0.47361, 0x0, 0x0, 0.31944], 0x22c6: [-0.02778, 0.47222, 0x0, 0x0, 0.575], 0x2308: [0.25, 0.75, 0x0, 0x0, 0.51111], 0x2309: [0.25, 0.75, 0x0, 0x0, 0.51111], 0x230a: [0.25, 0.75, 0x0, 0x0, 0.51111], 0x230b: [0.25, 0.75, 0x0, 0x0, 0.51111], 0x2322: [-0.13889, 0.36111, 0x0, 0x0, 1.14999], 0x2323: [-0.13889, 0.36111, 0x0, 0x0, 1.14999], 0x25b3: [0.19444, 0.69444, 0x0, 0x0, 1.02222], 0x25b9: [-0.02778, 0.47222, 0x0, 0x0, 0.575], 0x25bd: [0.19444, 0.69444, 0x0, 0x0, 1.02222], 0x25c3: [-0.02778, 0.47222, 0x0, 0x0, 0.575], 0x25ef: [0.19444, 0.69444, 0x0, 0x0, 1.14999], 0x2660: [0.12963, 0.69444, 0x0, 0x0, 0.89444], 0x2661: [0.12963, 0.69444, 0x0, 0x0, 0.89444], 0x2662: [0.12963, 0.69444, 0x0, 0x0, 0.89444], 0x2663: [0.12963, 0.69444, 0x0, 0x0, 0.89444], 0x266d: [0x0, 0.75, 0x0, 0x0, 0.44722], 0x266e: [0.19444, 0.69444, 0x0, 0x0, 0.44722], 0x266f: [0.19444, 0.69444, 0x0, 0x0, 0.44722], 0x27e8: [0.25, 0.75, 0x0, 0x0, 0.44722], 0x27e9: [0.25, 0.75, 0x0, 0x0, 0.44722], 0x2a3f: [0x0, 0.68611, 0x0, 0x0, 0.9], 0x2aaf: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0x2ab0: [0.19667, 0.69667, 0x0, 0x0, 0.89444], 0xe020: [0.19444, 0.69444, 0x0, 0x0, 0x0]
  }, 'Main-BoldItalic': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0.11417, 0x0, 0.38611], 0x22: [0x0, 0.69444, 0.07939, 0x0, 0.62055], 0x23: [0.19444, 0.69444, 0.06833, 0x0, 0.94444], 0x25: [0.05556, 0.75, 0.12861, 0x0, 0.94444], 0x26: [0x0, 0.69444, 0.08528, 0x0, 0.88555], 0x27: [0x0, 0.69444, 0.12945, 0x0, 0.35555], 0x28: [0.25, 0.75, 0.15806, 0x0, 0.47333], 0x29: [0.25, 0.75, 0.03306, 0x0, 0.47333], 0x2a: [0x0, 0.75, 0.14333, 0x0, 0.59111], 0x2b: [0.10333, 0.60333, 0.03306, 0x0, 0.88555], 0x2c: [0.19444, 0.14722, 0x0, 0x0, 0.35555], 0x2d: [0x0, 0.44444, 0.02611, 0x0, 0.41444], 0x2e: [0x0, 0.14722, 0x0, 0x0, 0.35555], 0x2f: [0.25, 0.75, 0.15806, 0x0, 0.59111], 0x30: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x31: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x32: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x33: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x34: [0.19444, 0.64444, 0.13167, 0x0, 0.59111], 0x35: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x36: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x37: [0.19444, 0.64444, 0.13167, 0x0, 0.59111], 0x38: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x39: [0x0, 0.64444, 0.13167, 0x0, 0.59111], 0x3a: [0x0, 0.44444, 0.06695, 0x0, 0.35555], 0x3b: [0.19444, 0.44444, 0.06695, 0x0, 0.35555], 0x3d: [-0.10889, 0.39111, 0.06833, 0x0, 0.88555], 0x3f: [0x0, 0.69444, 0.11472, 0x0, 0.59111], 0x40: [0x0, 0.69444, 0.09208, 0x0, 0.88555], 0x41: [0x0, 0.68611, 0x0, 0x0, 0.86555], 0x42: [0x0, 0.68611, 0.0992, 0x0, 0.81666], 0x43: [0x0, 0.68611, 0.14208, 0x0, 0.82666], 0x44: [0x0, 0.68611, 0.09062, 0x0, 0.87555], 0x45: [0x0, 0.68611, 0.11431, 0x0, 0.75666], 0x46: [0x0, 0.68611, 0.12903, 0x0, 0.72722], 0x47: [0x0, 0.68611, 0.07347, 0x0, 0.89527], 0x48: [0x0, 0.68611, 0.17208, 0x0, 0.8961], 0x49: [0x0, 0.68611, 0.15681, 0x0, 0.47166], 0x4a: [0x0, 0.68611, 0.145, 0x0, 0.61055], 0x4b: [0x0, 0.68611, 0.14208, 0x0, 0.89499], 0x4c: [0x0, 0.68611, 0x0, 0x0, 0.69777], 0x4d: [0x0, 0.68611, 0.17208, 0x0, 1.07277], 0x4e: [0x0, 0.68611, 0.17208, 0x0, 0.8961], 0x4f: [0x0, 0.68611, 0.09062, 0x0, 0.85499], 0x50: [0x0, 0.68611, 0.0992, 0x0, 0.78721], 0x51: [0.19444, 0.68611, 0.09062, 0x0, 0.85499], 0x52: [0x0, 0.68611, 0.02559, 0x0, 0.85944], 0x53: [0x0, 0.68611, 0.11264, 0x0, 0.64999], 0x54: [0x0, 0.68611, 0.12903, 0x0, 0.7961], 0x55: [0x0, 0.68611, 0.17208, 0x0, 0.88083], 0x56: [0x0, 0.68611, 0.18625, 0x0, 0.86555], 0x57: [0x0, 0.68611, 0.18625, 0x0, 1.15999], 0x58: [0x0, 0.68611, 0.15681, 0x0, 0.86555], 0x59: [0x0, 0.68611, 0.19803, 0x0, 0.86555], 0x5a: [0x0, 0.68611, 0.14208, 0x0, 0.70888], 0x5b: [0.25, 0.75, 0.1875, 0x0, 0.35611], 0x5d: [0.25, 0.75, 0.09972, 0x0, 0.35611], 0x5e: [0x0, 0.69444, 0.06709, 0x0, 0.59111], 0x5f: [0.31, 0.13444, 0.09811, 0x0, 0.59111], 0x61: [0x0, 0.44444, 0.09426, 0x0, 0.59111], 0x62: [0x0, 0.69444, 0.07861, 0x0, 0.53222], 0x63: [0x0, 0.44444, 0.05222, 0x0, 0.53222], 0x64: [0x0, 0.69444, 0.10861, 0x0, 0.59111], 0x65: [0x0, 0.44444, 0.085, 0x0, 0.53222], 0x66: [0.19444, 0.69444, 0.21778, 0x0, 0.4], 0x67: [0.19444, 0.44444, 0.105, 0x0, 0.53222], 0x68: [0x0, 0.69444, 0.09426, 0x0, 0.59111], 0x69: [0x0, 0.69326, 0.11387, 0x0, 0.35555], 0x6a: [0.19444, 0.69326, 0.1672, 0x0, 0.35555], 0x6b: [0x0, 0.69444, 0.11111, 0x0, 0.53222], 0x6c: [0x0, 0.69444, 0.10861, 0x0, 0.29666], 0x6d: [0x0, 0.44444, 0.09426, 0x0, 0.94444], 0x6e: [0x0, 0.44444, 0.09426, 0x0, 0.64999], 0x6f: [0x0, 0.44444, 0.07861, 0x0, 0.59111], 0x70: [0.19444, 0.44444, 0.07861, 0x0, 0.59111], 0x71: [0.19444, 0.44444, 0.105, 0x0, 0.53222], 0x72: [0x0, 0.44444, 0.11111, 0x0, 0.50167], 0x73: [0x0, 0.44444, 0.08167, 0x0, 0.48694], 0x74: [0x0, 0.63492, 0.09639, 0x0, 0.385], 0x75: [0x0, 0.44444, 0.09426, 0x0, 0.62055], 0x76: [0x0, 0.44444, 0.11111, 0x0, 0.53222], 0x77: [0x0, 0.44444, 0.11111, 0x0, 0.76777], 0x78: [0x0, 0.44444, 0.12583, 0x0, 0.56055], 0x79: [0.19444, 0.44444, 0.105, 0x0, 0.56166], 0x7a: [0x0, 0.44444, 0.13889, 0x0, 0.49055], 0x7e: [0.35, 0.34444, 0.11472, 0x0, 0.59111], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa8: [0x0, 0.69444, 0.11473, 0x0, 0.59111], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.94888], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.53222], 0xc6: [0x0, 0.68611, 0.11431, 0x0, 1.02277], 0xd8: [0.04861, 0.73472, 0.09062, 0x0, 0.88555], 0xdf: [0.19444, 0.69444, 0.09736, 0x0, 0.665], 0xe6: [0x0, 0.44444, 0.085, 0x0, 0.82666], 0xf8: [0.09722, 0.54167, 0.09458, 0x0, 0.59111], 0x131: [0x0, 0.44444, 0.09426, 0x0, 0.35555], 0x152: [0x0, 0.68611, 0.11431, 0x0, 1.14054], 0x153: [0x0, 0.44444, 0.085, 0x0, 0.82666], 0x237: [0.19444, 0.44444, 0.04611, 0x0, 0.385], 0x2c6: [0x0, 0.69444, 0.06709, 0x0, 0.59111], 0x2c7: [0x0, 0.63194, 0.08271, 0x0, 0.59111], 0x2c9: [0x0, 0.59444, 0.10444, 0x0, 0.59111], 0x2ca: [0x0, 0.69444, 0.08528, 0x0, 0.59111], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.59111], 0x2d8: [0x0, 0.69444, 0.10333, 0x0, 0.59111], 0x2d9: [0x0, 0.69444, 0.12945, 0x0, 0.35555], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.94888], 0x2dc: [0x0, 0.69444, 0.11472, 0x0, 0.59111], 0x2dd: [0x0, 0.69444, 0.11472, 0x0, 0.59111], 0x393: [0x0, 0.68611, 0.12903, 0x0, 0.69777], 0x394: [0x0, 0.68611, 0x0, 0x0, 0.94444], 0x398: [0x0, 0.68611, 0.09062, 0x0, 0.88555], 0x39b: [0x0, 0.68611, 0x0, 0x0, 0.80666], 0x39e: [0x0, 0.68611, 0.15092, 0x0, 0.76777], 0x3a0: [0x0, 0.68611, 0.17208, 0x0, 0.8961], 0x3a3: [0x0, 0.68611, 0.11431, 0x0, 0.82666], 0x3a5: [0x0, 0.68611, 0.10778, 0x0, 0.88555], 0x3a6: [0x0, 0.68611, 0.05632, 0x0, 0.82666], 0x3a8: [0x0, 0.68611, 0.10778, 0x0, 0.88555], 0x3a9: [0x0, 0.68611, 0.0992, 0x0, 0.82666], 0x2013: [0x0, 0.44444, 0.09811, 0x0, 0.59111], 0x2014: [0x0, 0.44444, 0.09811, 0x0, 1.18221], 0x2018: [0x0, 0.69444, 0.12945, 0x0, 0.35555], 0x2019: [0x0, 0.69444, 0.12945, 0x0, 0.35555], 0x201c: [0x0, 0.69444, 0.16772, 0x0, 0.62055], 0x201d: [0x0, 0.69444, 0.07939, 0x0, 0.62055]
  }, 'Main-Italic': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0.12417, 0x0, 0.30667], 0x22: [0x0, 0.69444, 0.06961, 0x0, 0.51444], 0x23: [0.19444, 0.69444, 0.06616, 0x0, 0.81777], 0x25: [0.05556, 0.75, 0.13639, 0x0, 0.81777], 0x26: [0x0, 0.69444, 0.09694, 0x0, 0.76666], 0x27: [0x0, 0.69444, 0.12417, 0x0, 0.30667], 0x28: [0.25, 0.75, 0.16194, 0x0, 0.40889], 0x29: [0.25, 0.75, 0.03694, 0x0, 0.40889], 0x2a: [0x0, 0.75, 0.14917, 0x0, 0.51111], 0x2b: [0.05667, 0.56167, 0.03694, 0x0, 0.76666], 0x2c: [0.19444, 0.10556, 0x0, 0x0, 0.30667], 0x2d: [0x0, 0.43056, 0.02826, 0x0, 0.35778], 0x2e: [0x0, 0.10556, 0x0, 0x0, 0.30667], 0x2f: [0.25, 0.75, 0.16194, 0x0, 0.51111], 0x30: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x31: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x32: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x33: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x34: [0.19444, 0.64444, 0.13556, 0x0, 0.51111], 0x35: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x36: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x37: [0.19444, 0.64444, 0.13556, 0x0, 0.51111], 0x38: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x39: [0x0, 0.64444, 0.13556, 0x0, 0.51111], 0x3a: [0x0, 0.43056, 0.0582, 0x0, 0.30667], 0x3b: [0.19444, 0.43056, 0.0582, 0x0, 0.30667], 0x3d: [-0.13313, 0.36687, 0.06616, 0x0, 0.76666], 0x3f: [0x0, 0.69444, 0.1225, 0x0, 0.51111], 0x40: [0x0, 0.69444, 0.09597, 0x0, 0.76666], 0x41: [0x0, 0.68333, 0x0, 0x0, 0.74333], 0x42: [0x0, 0.68333, 0.10257, 0x0, 0.70389], 0x43: [0x0, 0.68333, 0.14528, 0x0, 0.71555], 0x44: [0x0, 0.68333, 0.09403, 0x0, 0.755], 0x45: [0x0, 0.68333, 0.12028, 0x0, 0.67833], 0x46: [0x0, 0.68333, 0.13305, 0x0, 0.65277], 0x47: [0x0, 0.68333, 0.08722, 0x0, 0.77361], 0x48: [0x0, 0.68333, 0.16389, 0x0, 0.74333], 0x49: [0x0, 0.68333, 0.15806, 0x0, 0.38555], 0x4a: [0x0, 0.68333, 0.14028, 0x0, 0.525], 0x4b: [0x0, 0.68333, 0.14528, 0x0, 0.76888], 0x4c: [0x0, 0.68333, 0x0, 0x0, 0.62722], 0x4d: [0x0, 0.68333, 0.16389, 0x0, 0.89666], 0x4e: [0x0, 0.68333, 0.16389, 0x0, 0.74333], 0x4f: [0x0, 0.68333, 0.09403, 0x0, 0.76666], 0x50: [0x0, 0.68333, 0.10257, 0x0, 0.67833], 0x51: [0.19444, 0.68333, 0.09403, 0x0, 0.76666], 0x52: [0x0, 0.68333, 0.03868, 0x0, 0.72944], 0x53: [0x0, 0.68333, 0.11972, 0x0, 0.56222], 0x54: [0x0, 0.68333, 0.13305, 0x0, 0.71555], 0x55: [0x0, 0.68333, 0.16389, 0x0, 0.74333], 0x56: [0x0, 0.68333, 0.18361, 0x0, 0.74333], 0x57: [0x0, 0.68333, 0.18361, 0x0, 0.99888], 0x58: [0x0, 0.68333, 0.15806, 0x0, 0.74333], 0x59: [0x0, 0.68333, 0.19383, 0x0, 0.74333], 0x5a: [0x0, 0.68333, 0.14528, 0x0, 0.61333], 0x5b: [0.25, 0.75, 0.1875, 0x0, 0.30667], 0x5d: [0.25, 0.75, 0.10528, 0x0, 0.30667], 0x5e: [0x0, 0.69444, 0.06646, 0x0, 0.51111], 0x5f: [0.31, 0.12056, 0.09208, 0x0, 0.51111], 0x61: [0x0, 0.43056, 0.07671, 0x0, 0.51111], 0x62: [0x0, 0.69444, 0.06312, 0x0, 0.46], 0x63: [0x0, 0.43056, 0.05653, 0x0, 0.46], 0x64: [0x0, 0.69444, 0.10333, 0x0, 0.51111], 0x65: [0x0, 0.43056, 0.07514, 0x0, 0.46], 0x66: [0.19444, 0.69444, 0.21194, 0x0, 0.30667], 0x67: [0.19444, 0.43056, 0.08847, 0x0, 0.46], 0x68: [0x0, 0.69444, 0.07671, 0x0, 0.51111], 0x69: [0x0, 0.65536, 0.1019, 0x0, 0.30667], 0x6a: [0.19444, 0.65536, 0.14467, 0x0, 0.30667], 0x6b: [0x0, 0.69444, 0.10764, 0x0, 0.46], 0x6c: [0x0, 0.69444, 0.10333, 0x0, 0.25555], 0x6d: [0x0, 0.43056, 0.07671, 0x0, 0.81777], 0x6e: [0x0, 0.43056, 0.07671, 0x0, 0.56222], 0x6f: [0x0, 0.43056, 0.06312, 0x0, 0.51111], 0x70: [0.19444, 0.43056, 0.06312, 0x0, 0.51111], 0x71: [0.19444, 0.43056, 0.08847, 0x0, 0.46], 0x72: [0x0, 0.43056, 0.10764, 0x0, 0.42166], 0x73: [0x0, 0.43056, 0.08208, 0x0, 0.40889], 0x74: [0x0, 0.61508, 0.09486, 0x0, 0.33222], 0x75: [0x0, 0.43056, 0.07671, 0x0, 0.53666], 0x76: [0x0, 0.43056, 0.10764, 0x0, 0.46], 0x77: [0x0, 0.43056, 0.10764, 0x0, 0.66444], 0x78: [0x0, 0.43056, 0.12042, 0x0, 0.46389], 0x79: [0.19444, 0.43056, 0.08847, 0x0, 0.48555], 0x7a: [0x0, 0.43056, 0.12292, 0x0, 0.40889], 0x7e: [0.35, 0.31786, 0.11585, 0x0, 0.51111], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa8: [0x0, 0.66786, 0.10474, 0x0, 0.51111], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.83129], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.46], 0xc6: [0x0, 0.68333, 0.12028, 0x0, 0.88277], 0xd8: [0.04861, 0.73194, 0.09403, 0x0, 0.76666], 0xdf: [0.19444, 0.69444, 0.10514, 0x0, 0.53666], 0xe6: [0x0, 0.43056, 0.07514, 0x0, 0.71555], 0xf8: [0.09722, 0.52778, 0.09194, 0x0, 0.51111], 0x152: [0x0, 0.68333, 0.12028, 0x0, 0.98499], 0x153: [0x0, 0.43056, 0.07514, 0x0, 0.71555], 0x2c6: [0x0, 0.69444, 0.06646, 0x0, 0.51111], 0x2c7: [0x0, 0.62847, 0.08295, 0x0, 0.51111], 0x2c9: [0x0, 0.56167, 0.10333, 0x0, 0.51111], 0x2ca: [0x0, 0.69444, 0.09694, 0x0, 0.51111], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.51111], 0x2d8: [0x0, 0.69444, 0.10806, 0x0, 0.51111], 0x2d9: [0x0, 0.66786, 0.11752, 0x0, 0.30667], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.83129], 0x2dc: [0x0, 0.66786, 0.11585, 0x0, 0.51111], 0x2dd: [0x0, 0.69444, 0.1225, 0x0, 0.51111], 0x393: [0x0, 0.68333, 0.13305, 0x0, 0.62722], 0x394: [0x0, 0.68333, 0x0, 0x0, 0.81777], 0x398: [0x0, 0.68333, 0.09403, 0x0, 0.76666], 0x39b: [0x0, 0.68333, 0x0, 0x0, 0.69222], 0x39e: [0x0, 0.68333, 0.15294, 0x0, 0.66444], 0x3a0: [0x0, 0.68333, 0.16389, 0x0, 0.74333], 0x3a3: [0x0, 0.68333, 0.12028, 0x0, 0.71555], 0x3a5: [0x0, 0.68333, 0.11111, 0x0, 0.76666], 0x3a6: [0x0, 0.68333, 0.05986, 0x0, 0.71555], 0x3a8: [0x0, 0.68333, 0.11111, 0x0, 0.76666], 0x3a9: [0x0, 0.68333, 0.10257, 0x0, 0.71555], 0x2013: [0x0, 0.43056, 0.09208, 0x0, 0.51111], 0x2014: [0x0, 0.43056, 0.09208, 0x0, 1.02222], 0x2018: [0x0, 0.69444, 0.12417, 0x0, 0.30667], 0x2019: [0x0, 0.69444, 0.12417, 0x0, 0.30667], 0x201c: [0x0, 0.69444, 0.1685, 0x0, 0.51444], 0x201d: [0x0, 0.69444, 0.06961, 0x0, 0.51444], 0x210f: [0x0, 0.68889, 0x0, 0x0, 0.54028]
  }, 'Main-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x22: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x23: [0.19444, 0.69444, 0x0, 0x0, 0.83334], 0x24: [0.05556, 0.75, 0x0, 0x0, 0.5], 0x25: [0.05556, 0.75, 0x0, 0x0, 0.83334], 0x26: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x27: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x28: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x29: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x2a: [0x0, 0.75, 0x0, 0x0, 0.5], 0x2b: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2c: [0.19444, 0.10556, 0x0, 0x0, 0.27778], 0x2d: [0x0, 0.43056, 0x0, 0x0, 0.33333], 0x2e: [0x0, 0.10556, 0x0, 0x0, 0.27778], 0x2f: [0.25, 0.75, 0x0, 0x0, 0.5], 0x30: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x31: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x32: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x33: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x34: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x35: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x36: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x37: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x38: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x39: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x3a: [0x0, 0.43056, 0x0, 0x0, 0.27778], 0x3b: [0.19444, 0.43056, 0x0, 0x0, 0.27778], 0x3c: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x3d: [-0.13313, 0.36687, 0x0, 0x0, 0.77778], 0x3e: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x3f: [0x0, 0.69444, 0x0, 0x0, 0.47222], 0x40: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x41: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x42: [0x0, 0.68333, 0x0, 0x0, 0.70834], 0x43: [0x0, 0.68333, 0x0, 0x0, 0.72222], 0x44: [0x0, 0.68333, 0x0, 0x0, 0.76389], 0x45: [0x0, 0.68333, 0x0, 0x0, 0.68056], 0x46: [0x0, 0.68333, 0x0, 0x0, 0.65278], 0x47: [0x0, 0.68333, 0x0, 0x0, 0.78472], 0x48: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x49: [0x0, 0.68333, 0x0, 0x0, 0.36111], 0x4a: [0x0, 0.68333, 0x0, 0x0, 0.51389], 0x4b: [0x0, 0.68333, 0x0, 0x0, 0.77778], 0x4c: [0x0, 0.68333, 0x0, 0x0, 0.625], 0x4d: [0x0, 0.68333, 0x0, 0x0, 0.91667], 0x4e: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x4f: [0x0, 0.68333, 0x0, 0x0, 0.77778], 0x50: [0x0, 0.68333, 0x0, 0x0, 0.68056], 0x51: [0.19444, 0.68333, 0x0, 0x0, 0.77778], 0x52: [0x0, 0.68333, 0x0, 0x0, 0.73611], 0x53: [0x0, 0.68333, 0x0, 0x0, 0.55556], 0x54: [0x0, 0.68333, 0x0, 0x0, 0.72222], 0x55: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x56: [0x0, 0.68333, 0.01389, 0x0, 0.75], 0x57: [0x0, 0.68333, 0.01389, 0x0, 1.02778], 0x58: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x59: [0x0, 0.68333, 0.025, 0x0, 0.75], 0x5a: [0x0, 0.68333, 0x0, 0x0, 0.61111], 0x5b: [0.25, 0.75, 0x0, 0x0, 0.27778], 0x5c: [0.25, 0.75, 0x0, 0x0, 0.5], 0x5d: [0.25, 0.75, 0x0, 0x0, 0.27778], 0x5e: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x5f: [0.31, 0.12056, 0.02778, 0x0, 0.5], 0x61: [0x0, 0.43056, 0x0, 0x0, 0.5], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x63: [0x0, 0.43056, 0x0, 0x0, 0.44445], 0x64: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x65: [0x0, 0.43056, 0x0, 0x0, 0.44445], 0x66: [0x0, 0.69444, 0.07778, 0x0, 0.30556], 0x67: [0.19444, 0.43056, 0.01389, 0x0, 0.5], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x69: [0x0, 0.66786, 0x0, 0x0, 0.27778], 0x6a: [0.19444, 0.66786, 0x0, 0x0, 0.30556], 0x6b: [0x0, 0.69444, 0x0, 0x0, 0.52778], 0x6c: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x6d: [0x0, 0.43056, 0x0, 0x0, 0.83334], 0x6e: [0x0, 0.43056, 0x0, 0x0, 0.55556], 0x6f: [0x0, 0.43056, 0x0, 0x0, 0.5], 0x70: [0.19444, 0.43056, 0x0, 0x0, 0.55556], 0x71: [0.19444, 0.43056, 0x0, 0x0, 0.52778], 0x72: [0x0, 0.43056, 0x0, 0x0, 0.39167], 0x73: [0x0, 0.43056, 0x0, 0x0, 0.39445], 0x74: [0x0, 0.61508, 0x0, 0x0, 0.38889], 0x75: [0x0, 0.43056, 0x0, 0x0, 0.55556], 0x76: [0x0, 0.43056, 0.01389, 0x0, 0.52778], 0x77: [0x0, 0.43056, 0.01389, 0x0, 0.72222], 0x78: [0x0, 0.43056, 0x0, 0x0, 0.52778], 0x79: [0.19444, 0.43056, 0.01389, 0x0, 0.52778], 0x7a: [0x0, 0.43056, 0x0, 0x0, 0.44445], 0x7b: [0.25, 0.75, 0x0, 0x0, 0.5], 0x7c: [0.25, 0.75, 0x0, 0x0, 0.27778], 0x7d: [0.25, 0.75, 0x0, 0x0, 0.5], 0x7e: [0.35, 0.31786, 0x0, 0x0, 0.5], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa3: [0x0, 0.69444, 0x0, 0x0, 0.76909], 0xa7: [0.19444, 0.69444, 0x0, 0x0, 0.44445], 0xa8: [0x0, 0.66786, 0x0, 0x0, 0.5], 0xac: [0x0, 0.43056, 0x0, 0x0, 0.66667], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.75], 0xb1: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0xb6: [0.19444, 0.69444, 0x0, 0x0, 0.61111], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.44445], 0xc6: [0x0, 0.68333, 0x0, 0x0, 0.90278], 0xd7: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0xd8: [0.04861, 0.73194, 0x0, 0x0, 0.77778], 0xdf: [0x0, 0.69444, 0x0, 0x0, 0.5], 0xe6: [0x0, 0.43056, 0x0, 0x0, 0.72222], 0xf7: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0xf8: [0.09722, 0.52778, 0x0, 0x0, 0.5], 0x131: [0x0, 0.43056, 0x0, 0x0, 0.27778], 0x152: [0x0, 0.68333, 0x0, 0x0, 1.01389], 0x153: [0x0, 0.43056, 0x0, 0x0, 0.77778], 0x237: [0.19444, 0.43056, 0x0, 0x0, 0.30556], 0x2c6: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2c7: [0x0, 0.62847, 0x0, 0x0, 0.5], 0x2c9: [0x0, 0.56778, 0x0, 0x0, 0.5], 0x2ca: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2d8: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2d9: [0x0, 0.66786, 0x0, 0x0, 0.27778], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.75], 0x2dc: [0x0, 0.66786, 0x0, 0x0, 0.5], 0x2dd: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x393: [0x0, 0.68333, 0x0, 0x0, 0.625], 0x394: [0x0, 0.68333, 0x0, 0x0, 0.83334], 0x398: [0x0, 0.68333, 0x0, 0x0, 0.77778], 0x39b: [0x0, 0.68333, 0x0, 0x0, 0.69445], 0x39e: [0x0, 0.68333, 0x0, 0x0, 0.66667], 0x3a0: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x3a3: [0x0, 0.68333, 0x0, 0x0, 0.72222], 0x3a5: [0x0, 0.68333, 0x0, 0x0, 0.77778], 0x3a6: [0x0, 0.68333, 0x0, 0x0, 0.72222], 0x3a8: [0x0, 0.68333, 0x0, 0x0, 0.77778], 0x3a9: [0x0, 0.68333, 0x0, 0x0, 0.72222], 0x2013: [0x0, 0.43056, 0.02778, 0x0, 0.5], 0x2014: [0x0, 0.43056, 0.02778, 0x0, 0x1], 0x2018: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x2019: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x201c: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x201d: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2020: [0.19444, 0.69444, 0x0, 0x0, 0.44445], 0x2021: [0.19444, 0.69444, 0x0, 0x0, 0.44445], 0x2026: [0x0, 0.123, 0x0, 0x0, 1.172], 0x2032: [0x0, 0.55556, 0x0, 0x0, 0.275], 0x20d7: [0x0, 0.71444, 0.15382, 0x0, 0.5], 0x210f: [0x0, 0.68889, 0x0, 0x0, 0.54028], 0x2111: [0x0, 0.69444, 0x0, 0x0, 0.72222], 0x2113: [0x0, 0.69444, 0x0, 0.11111, 0.41667], 0x2118: [0.19444, 0.43056, 0x0, 0.11111, 0.63646], 0x211c: [0x0, 0.69444, 0x0, 0x0, 0.72222], 0x2135: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x2190: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x2191: [0.19444, 0.69444, 0x0, 0x0, 0.5], 0x2192: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x2193: [0.19444, 0.69444, 0x0, 0x0, 0.5], 0x2194: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x2195: [0.25, 0.75, 0x0, 0x0, 0.5], 0x2196: [0.19444, 0.69444, 0x0, 0x0, 0x1], 0x2197: [0.19444, 0.69444, 0x0, 0x0, 0x1], 0x2198: [0.19444, 0.69444, 0x0, 0x0, 0x1], 0x2199: [0.19444, 0.69444, 0x0, 0x0, 0x1], 0x21a6: [0.011, 0.511, 0x0, 0x0, 0x1], 0x21a9: [0.011, 0.511, 0x0, 0x0, 1.126], 0x21aa: [0.011, 0.511, 0x0, 0x0, 1.126], 0x21bc: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21bd: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21c0: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21c1: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21cc: [0.011, 0.671, 0x0, 0x0, 0x1], 0x21d0: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21d1: [0.19444, 0.69444, 0x0, 0x0, 0.61111], 0x21d2: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21d3: [0.19444, 0.69444, 0x0, 0x0, 0.61111], 0x21d4: [-0.13313, 0.36687, 0x0, 0x0, 0x1], 0x21d5: [0.25, 0.75, 0x0, 0x0, 0.61111], 0x2200: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x2202: [0x0, 0.69444, 0.05556, 0.08334, 0.5309], 0x2203: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x2205: [0.05556, 0.75, 0x0, 0x0, 0.5], 0x2207: [0x0, 0.68333, 0x0, 0x0, 0.83334], 0x2208: [0.0391, 0.5391, 0x0, 0x0, 0.66667], 0x220b: [0.0391, 0.5391, 0x0, 0x0, 0.66667], 0x2212: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2213: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2215: [0.25, 0.75, 0x0, 0x0, 0.5], 0x2216: [0.25, 0.75, 0x0, 0x0, 0.5], 0x2217: [-0.03472, 0.46528, 0x0, 0x0, 0.5], 0x2218: [-0.05555, 0.44445, 0x0, 0x0, 0.5], 0x2219: [-0.05555, 0.44445, 0x0, 0x0, 0.5], 0x221a: [0.2, 0.8, 0x0, 0x0, 0.83334], 0x221d: [0x0, 0.43056, 0x0, 0x0, 0.77778], 0x221e: [0x0, 0.43056, 0x0, 0x0, 0x1], 0x2220: [0x0, 0.69224, 0x0, 0x0, 0.72222], 0x2223: [0.25, 0.75, 0x0, 0x0, 0.27778], 0x2225: [0.25, 0.75, 0x0, 0x0, 0.5], 0x2227: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x2228: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x2229: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x222a: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x222b: [0.19444, 0.69444, 0.11111, 0x0, 0.41667], 0x223c: [-0.13313, 0.36687, 0x0, 0x0, 0.77778], 0x2240: [0.19444, 0.69444, 0x0, 0x0, 0.27778], 0x2243: [-0.03625, 0.46375, 0x0, 0x0, 0.77778], 0x2245: [-0.022, 0.589, 0x0, 0x0, 0.778], 0x2248: [-0.01688, 0.48312, 0x0, 0x0, 0.77778], 0x224d: [-0.03625, 0.46375, 0x0, 0x0, 0.77778], 0x2250: [-0.133, 0.673, 0x0, 0x0, 0.778], 0x2261: [-0.03625, 0.46375, 0x0, 0x0, 0.77778], 0x2264: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2265: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x226a: [0.0391, 0.5391, 0x0, 0x0, 0x1], 0x226b: [0.0391, 0.5391, 0x0, 0x0, 0x1], 0x227a: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x227b: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x2282: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x2283: [0.0391, 0.5391, 0x0, 0x0, 0.77778], 0x2286: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2287: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x228e: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x2291: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2292: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2293: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x2294: [0x0, 0.55556, 0x0, 0x0, 0.66667], 0x2295: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2296: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2297: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2298: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2299: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x22a2: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x22a3: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x22a4: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x22a5: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x22a8: [0.249, 0.75, 0x0, 0x0, 0.867], 0x22c4: [-0.05555, 0.44445, 0x0, 0x0, 0.5], 0x22c5: [-0.05555, 0.44445, 0x0, 0x0, 0.27778], 0x22c6: [-0.03472, 0.46528, 0x0, 0x0, 0.5], 0x22c8: [0.005, 0.505, 0x0, 0x0, 0.9], 0x22ee: [0.03, 0.903, 0x0, 0x0, 0.278], 0x22ef: [-0.19, 0.313, 0x0, 0x0, 1.172], 0x22f1: [-0.1, 0.823, 0x0, 0x0, 1.282], 0x2308: [0.25, 0.75, 0x0, 0x0, 0.44445], 0x2309: [0.25, 0.75, 0x0, 0x0, 0.44445], 0x230a: [0.25, 0.75, 0x0, 0x0, 0.44445], 0x230b: [0.25, 0.75, 0x0, 0x0, 0.44445], 0x2322: [-0.14236, 0.35764, 0x0, 0x0, 0x1], 0x2323: [-0.14236, 0.35764, 0x0, 0x0, 0x1], 0x23b0: [0.244, 0.744, 0x0, 0x0, 0.412], 0x23b1: [0.244, 0.745, 0x0, 0x0, 0.412], 0x25b3: [0.19444, 0.69444, 0x0, 0x0, 0.88889], 0x25b9: [-0.03472, 0.46528, 0x0, 0x0, 0.5], 0x25bd: [0.19444, 0.69444, 0x0, 0x0, 0.88889], 0x25c3: [-0.03472, 0.46528, 0x0, 0x0, 0.5], 0x25ef: [0.19444, 0.69444, 0x0, 0x0, 0x1], 0x2660: [0.12963, 0.69444, 0x0, 0x0, 0.77778], 0x2661: [0.12963, 0.69444, 0x0, 0x0, 0.77778], 0x2662: [0.12963, 0.69444, 0x0, 0x0, 0.77778], 0x2663: [0.12963, 0.69444, 0x0, 0x0, 0.77778], 0x266d: [0x0, 0.75, 0x0, 0x0, 0.38889], 0x266e: [0.19444, 0.69444, 0x0, 0x0, 0.38889], 0x266f: [0.19444, 0.69444, 0x0, 0x0, 0.38889], 0x27e8: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x27e9: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x27ee: [0.244, 0.744, 0x0, 0x0, 0.412], 0x27ef: [0.244, 0.745, 0x0, 0x0, 0.412], 0x27f5: [0.011, 0.511, 0x0, 0x0, 1.609], 0x27f6: [0.011, 0.511, 0x0, 0x0, 1.638], 0x27f7: [0.011, 0.511, 0x0, 0x0, 1.859], 0x27f8: [0.024, 0.525, 0x0, 0x0, 1.609], 0x27f9: [0.024, 0.525, 0x0, 0x0, 1.638], 0x27fa: [0.024, 0.525, 0x0, 0x0, 1.858], 0x27fc: [0.011, 0.511, 0x0, 0x0, 1.638], 0x2a3f: [0x0, 0.68333, 0x0, 0x0, 0.75], 0x2aaf: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0x2ab0: [0.13597, 0.63597, 0x0, 0x0, 0.77778], 0xe020: [0.19444, 0.69444, 0x0, 0x0, 0x0]
  }, 'Math-BoldItalic': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x30: [0x0, 0.44444, 0x0, 0x0, 0.575], 0x31: [0x0, 0.44444, 0x0, 0x0, 0.575], 0x32: [0x0, 0.44444, 0x0, 0x0, 0.575], 0x33: [0.19444, 0.44444, 0x0, 0x0, 0.575], 0x34: [0.19444, 0.44444, 0x0, 0x0, 0.575], 0x35: [0.19444, 0.44444, 0x0, 0x0, 0.575], 0x36: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x37: [0.19444, 0.44444, 0x0, 0x0, 0.575], 0x38: [0x0, 0.64444, 0x0, 0x0, 0.575], 0x39: [0.19444, 0.44444, 0x0, 0x0, 0.575], 0x41: [0x0, 0.68611, 0x0, 0x0, 0.86944], 0x42: [0x0, 0.68611, 0.04835, 0x0, 0.8664], 0x43: [0x0, 0.68611, 0.06979, 0x0, 0.81694], 0x44: [0x0, 0.68611, 0.03194, 0x0, 0.93812], 0x45: [0x0, 0.68611, 0.05451, 0x0, 0.81007], 0x46: [0x0, 0.68611, 0.15972, 0x0, 0.68889], 0x47: [0x0, 0.68611, 0x0, 0x0, 0.88673], 0x48: [0x0, 0.68611, 0.08229, 0x0, 0.98229], 0x49: [0x0, 0.68611, 0.07778, 0x0, 0.51111], 0x4a: [0x0, 0.68611, 0.10069, 0x0, 0.63125], 0x4b: [0x0, 0.68611, 0.06979, 0x0, 0.97118], 0x4c: [0x0, 0.68611, 0x0, 0x0, 0.75555], 0x4d: [0x0, 0.68611, 0.11424, 0x0, 1.14201], 0x4e: [0x0, 0.68611, 0.11424, 0x0, 0.95034], 0x4f: [0x0, 0.68611, 0.03194, 0x0, 0.83666], 0x50: [0x0, 0.68611, 0.15972, 0x0, 0.72309], 0x51: [0.19444, 0.68611, 0x0, 0x0, 0.86861], 0x52: [0x0, 0.68611, 0.00421, 0x0, 0.87235], 0x53: [0x0, 0.68611, 0.05382, 0x0, 0.69271], 0x54: [0x0, 0.68611, 0.15972, 0x0, 0.63663], 0x55: [0x0, 0.68611, 0.11424, 0x0, 0.80027], 0x56: [0x0, 0.68611, 0.25555, 0x0, 0.67778], 0x57: [0x0, 0.68611, 0.15972, 0x0, 1.09305], 0x58: [0x0, 0.68611, 0.07778, 0x0, 0.94722], 0x59: [0x0, 0.68611, 0.25555, 0x0, 0.67458], 0x5a: [0x0, 0.68611, 0.06979, 0x0, 0.77257], 0x61: [0x0, 0.44444, 0x0, 0x0, 0.63287], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.52083], 0x63: [0x0, 0.44444, 0x0, 0x0, 0.51342], 0x64: [0x0, 0.69444, 0x0, 0x0, 0.60972], 0x65: [0x0, 0.44444, 0x0, 0x0, 0.55361], 0x66: [0.19444, 0.69444, 0.11042, 0x0, 0.56806], 0x67: [0.19444, 0.44444, 0.03704, 0x0, 0.5449], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.66759], 0x69: [0x0, 0.69326, 0x0, 0x0, 0.4048], 0x6a: [0.19444, 0.69326, 0.0622, 0x0, 0.47083], 0x6b: [0x0, 0.69444, 0.01852, 0x0, 0.6037], 0x6c: [0x0, 0.69444, 0.0088, 0x0, 0.34815], 0x6d: [0x0, 0.44444, 0x0, 0x0, 1.0324], 0x6e: [0x0, 0.44444, 0x0, 0x0, 0.71296], 0x6f: [0x0, 0.44444, 0x0, 0x0, 0.58472], 0x70: [0.19444, 0.44444, 0x0, 0x0, 0.60092], 0x71: [0.19444, 0.44444, 0.03704, 0x0, 0.54213], 0x72: [0x0, 0.44444, 0.03194, 0x0, 0.5287], 0x73: [0x0, 0.44444, 0x0, 0x0, 0.53125], 0x74: [0x0, 0.63492, 0x0, 0x0, 0.41528], 0x75: [0x0, 0.44444, 0x0, 0x0, 0.68102], 0x76: [0x0, 0.44444, 0.03704, 0x0, 0.56666], 0x77: [0x0, 0.44444, 0.02778, 0x0, 0.83148], 0x78: [0x0, 0.44444, 0x0, 0x0, 0.65903], 0x79: [0.19444, 0.44444, 0.03704, 0x0, 0.59028], 0x7a: [0x0, 0.44444, 0.04213, 0x0, 0.55509], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x393: [0x0, 0.68611, 0.15972, 0x0, 0.65694], 0x394: [0x0, 0.68611, 0x0, 0x0, 0.95833], 0x398: [0x0, 0.68611, 0.03194, 0x0, 0.86722], 0x39b: [0x0, 0.68611, 0x0, 0x0, 0.80555], 0x39e: [0x0, 0.68611, 0.07458, 0x0, 0.84125], 0x3a0: [0x0, 0.68611, 0.08229, 0x0, 0.98229], 0x3a3: [0x0, 0.68611, 0.05451, 0x0, 0.88507], 0x3a5: [0x0, 0.68611, 0.15972, 0x0, 0.67083], 0x3a6: [0x0, 0.68611, 0x0, 0x0, 0.76666], 0x3a8: [0x0, 0.68611, 0.11653, 0x0, 0.71402], 0x3a9: [0x0, 0.68611, 0.04835, 0x0, 0.8789], 0x3b1: [0x0, 0.44444, 0x0, 0x0, 0.76064], 0x3b2: [0.19444, 0.69444, 0.03403, 0x0, 0.65972], 0x3b3: [0.19444, 0.44444, 0.06389, 0x0, 0.59003], 0x3b4: [0x0, 0.69444, 0.03819, 0x0, 0.52222], 0x3b5: [0x0, 0.44444, 0x0, 0x0, 0.52882], 0x3b6: [0.19444, 0.69444, 0.06215, 0x0, 0.50833], 0x3b7: [0.19444, 0.44444, 0.03704, 0x0, 0.6], 0x3b8: [0x0, 0.69444, 0.03194, 0x0, 0.5618], 0x3b9: [0x0, 0.44444, 0x0, 0x0, 0.41204], 0x3ba: [0x0, 0.44444, 0x0, 0x0, 0.66759], 0x3bb: [0x0, 0.69444, 0x0, 0x0, 0.67083], 0x3bc: [0.19444, 0.44444, 0x0, 0x0, 0.70787], 0x3bd: [0x0, 0.44444, 0.06898, 0x0, 0.57685], 0x3be: [0.19444, 0.69444, 0.03021, 0x0, 0.50833], 0x3bf: [0x0, 0.44444, 0x0, 0x0, 0.58472], 0x3c0: [0x0, 0.44444, 0.03704, 0x0, 0.68241], 0x3c1: [0.19444, 0.44444, 0x0, 0x0, 0.6118], 0x3c2: [0.09722, 0.44444, 0.07917, 0x0, 0.42361], 0x3c3: [0x0, 0.44444, 0.03704, 0x0, 0.68588], 0x3c4: [0x0, 0.44444, 0.13472, 0x0, 0.52083], 0x3c5: [0x0, 0.44444, 0.03704, 0x0, 0.63055], 0x3c6: [0.19444, 0.44444, 0x0, 0x0, 0.74722], 0x3c7: [0.19444, 0.44444, 0x0, 0x0, 0.71805], 0x3c8: [0.19444, 0.69444, 0.03704, 0x0, 0.75833], 0x3c9: [0x0, 0.44444, 0.03704, 0x0, 0.71782], 0x3d1: [0x0, 0.69444, 0x0, 0x0, 0.69155], 0x3d5: [0.19444, 0.69444, 0x0, 0x0, 0.7125], 0x3d6: [0x0, 0.44444, 0.03194, 0x0, 0.975], 0x3f1: [0.19444, 0.44444, 0x0, 0x0, 0.6118], 0x3f5: [0x0, 0.44444, 0x0, 0x0, 0.48333], 0xe131: [0x0, 0.44444, 0x0, 0x0, 0.39352], 0xe237: [0.19444, 0.44444, 0x0, 0x0, 0.43889]
  }, 'Math-Italic': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x30: [0x0, 0.43056, 0x0, 0x0, 0.5], 0x31: [0x0, 0.43056, 0x0, 0x0, 0.5], 0x32: [0x0, 0.43056, 0x0, 0x0, 0.5], 0x33: [0.19444, 0.43056, 0x0, 0x0, 0.5], 0x34: [0.19444, 0.43056, 0x0, 0x0, 0.5], 0x35: [0.19444, 0.43056, 0x0, 0x0, 0.5], 0x36: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x37: [0.19444, 0.43056, 0x0, 0x0, 0.5], 0x38: [0x0, 0.64444, 0x0, 0x0, 0.5], 0x39: [0.19444, 0.43056, 0x0, 0x0, 0.5], 0x41: [0x0, 0.68333, 0x0, 0.13889, 0.75], 0x42: [0x0, 0.68333, 0.05017, 0.08334, 0.75851], 0x43: [0x0, 0.68333, 0.07153, 0.08334, 0.71472], 0x44: [0x0, 0.68333, 0.02778, 0.05556, 0.82792], 0x45: [0x0, 0.68333, 0.05764, 0.08334, 0.7382], 0x46: [0x0, 0.68333, 0.13889, 0.08334, 0.64306], 0x47: [0x0, 0.68333, 0x0, 0.08334, 0.78625], 0x48: [0x0, 0.68333, 0.08125, 0.05556, 0.83125], 0x49: [0x0, 0.68333, 0.07847, 0.11111, 0.43958], 0x4a: [0x0, 0.68333, 0.09618, 0.16667, 0.55451], 0x4b: [0x0, 0.68333, 0.07153, 0.05556, 0.84931], 0x4c: [0x0, 0.68333, 0x0, 0.02778, 0.68056], 0x4d: [0x0, 0.68333, 0.10903, 0.08334, 0.97014], 0x4e: [0x0, 0.68333, 0.10903, 0.08334, 0.80347], 0x4f: [0x0, 0.68333, 0.02778, 0.08334, 0.76278], 0x50: [0x0, 0.68333, 0.13889, 0.08334, 0.64201], 0x51: [0.19444, 0.68333, 0x0, 0.08334, 0.79056], 0x52: [0x0, 0.68333, 0.00773, 0.08334, 0.75929], 0x53: [0x0, 0.68333, 0.05764, 0.08334, 0.6132], 0x54: [0x0, 0.68333, 0.13889, 0.08334, 0.58438], 0x55: [0x0, 0.68333, 0.10903, 0.02778, 0.68278], 0x56: [0x0, 0.68333, 0.22222, 0x0, 0.58333], 0x57: [0x0, 0.68333, 0.13889, 0x0, 0.94445], 0x58: [0x0, 0.68333, 0.07847, 0.08334, 0.82847], 0x59: [0x0, 0.68333, 0.22222, 0x0, 0.58056], 0x5a: [0x0, 0.68333, 0.07153, 0.08334, 0.68264], 0x61: [0x0, 0.43056, 0x0, 0x0, 0.52859], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.42917], 0x63: [0x0, 0.43056, 0x0, 0.05556, 0.43276], 0x64: [0x0, 0.69444, 0x0, 0.16667, 0.52049], 0x65: [0x0, 0.43056, 0x0, 0.05556, 0.46563], 0x66: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 0x67: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.57616], 0x69: [0x0, 0.65952, 0x0, 0x0, 0.34451], 0x6a: [0.19444, 0.65952, 0.05724, 0x0, 0.41181], 0x6b: [0x0, 0.69444, 0.03148, 0x0, 0.5206], 0x6c: [0x0, 0.69444, 0.01968, 0.08334, 0.29838], 0x6d: [0x0, 0.43056, 0x0, 0x0, 0.87801], 0x6e: [0x0, 0.43056, 0x0, 0x0, 0.60023], 0x6f: [0x0, 0.43056, 0x0, 0.05556, 0.48472], 0x70: [0.19444, 0.43056, 0x0, 0.08334, 0.50313], 0x71: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 0x72: [0x0, 0.43056, 0.02778, 0.05556, 0.45116], 0x73: [0x0, 0.43056, 0x0, 0.05556, 0.46875], 0x74: [0x0, 0.61508, 0x0, 0.08334, 0.36111], 0x75: [0x0, 0.43056, 0x0, 0.02778, 0.57246], 0x76: [0x0, 0.43056, 0.03588, 0.02778, 0.48472], 0x77: [0x0, 0.43056, 0.02691, 0.08334, 0.71592], 0x78: [0x0, 0.43056, 0x0, 0.02778, 0.57153], 0x79: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 0x7a: [0x0, 0.43056, 0.04398, 0.05556, 0.46505], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x393: [0x0, 0.68333, 0.13889, 0.08334, 0.61528], 0x394: [0x0, 0.68333, 0x0, 0.16667, 0.83334], 0x398: [0x0, 0.68333, 0.02778, 0.08334, 0.76278], 0x39b: [0x0, 0.68333, 0x0, 0.16667, 0.69445], 0x39e: [0x0, 0.68333, 0.07569, 0.08334, 0.74236], 0x3a0: [0x0, 0.68333, 0.08125, 0.05556, 0.83125], 0x3a3: [0x0, 0.68333, 0.05764, 0.08334, 0.77986], 0x3a5: [0x0, 0.68333, 0.13889, 0.05556, 0.58333], 0x3a6: [0x0, 0.68333, 0x0, 0.08334, 0.66667], 0x3a8: [0x0, 0.68333, 0.11, 0.05556, 0.61222], 0x3a9: [0x0, 0.68333, 0.05017, 0.08334, 0.7724], 0x3b1: [0x0, 0.43056, 0.0037, 0.02778, 0.6397], 0x3b2: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 0x3b3: [0.19444, 0.43056, 0.05556, 0x0, 0.51773], 0x3b4: [0x0, 0.69444, 0.03785, 0.05556, 0.44444], 0x3b5: [0x0, 0.43056, 0x0, 0.08334, 0.46632], 0x3b6: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 0x3b7: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 0x3b8: [0x0, 0.69444, 0.02778, 0.08334, 0.46944], 0x3b9: [0x0, 0.43056, 0x0, 0.05556, 0.35394], 0x3ba: [0x0, 0.43056, 0x0, 0x0, 0.57616], 0x3bb: [0x0, 0.69444, 0x0, 0x0, 0.58334], 0x3bc: [0.19444, 0.43056, 0x0, 0.02778, 0.60255], 0x3bd: [0x0, 0.43056, 0.06366, 0.02778, 0.49398], 0x3be: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 0x3bf: [0x0, 0.43056, 0x0, 0.05556, 0.48472], 0x3c0: [0x0, 0.43056, 0.03588, 0x0, 0.57003], 0x3c1: [0.19444, 0.43056, 0x0, 0.08334, 0.51702], 0x3c2: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 0x3c3: [0x0, 0.43056, 0.03588, 0x0, 0.57141], 0x3c4: [0x0, 0.43056, 0.1132, 0.02778, 0.43715], 0x3c5: [0x0, 0.43056, 0.03588, 0.02778, 0.54028], 0x3c6: [0.19444, 0.43056, 0x0, 0.08334, 0.65417], 0x3c7: [0.19444, 0.43056, 0x0, 0.05556, 0.62569], 0x3c8: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 0x3c9: [0x0, 0.43056, 0.03588, 0x0, 0.62245], 0x3d1: [0x0, 0.69444, 0x0, 0.08334, 0.59144], 0x3d5: [0.19444, 0.69444, 0x0, 0.08334, 0.59583], 0x3d6: [0x0, 0.43056, 0.02778, 0x0, 0.82813], 0x3f1: [0.19444, 0.43056, 0x0, 0.08334, 0.51702], 0x3f5: [0x0, 0.43056, 0x0, 0.05556, 0.4059], 0xe131: [0x0, 0.43056, 0x0, 0.02778, 0.32246], 0xe237: [0.19444, 0.43056, 0x0, 0.08334, 0.38403]
  }, 'SansSerif-Bold': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0x0, 0x0, 0.36667], 0x22: [0x0, 0.69444, 0x0, 0x0, 0.55834], 0x23: [0.19444, 0.69444, 0x0, 0x0, 0.91667], 0x24: [0.05556, 0.75, 0x0, 0x0, 0.55], 0x25: [0.05556, 0.75, 0x0, 0x0, 1.02912], 0x26: [0x0, 0.69444, 0x0, 0x0, 0.83056], 0x27: [0x0, 0.69444, 0x0, 0x0, 0.30556], 0x28: [0.25, 0.75, 0x0, 0x0, 0.42778], 0x29: [0.25, 0.75, 0x0, 0x0, 0.42778], 0x2a: [0x0, 0.75, 0x0, 0x0, 0.55], 0x2b: [0.11667, 0.61667, 0x0, 0x0, 0.85556], 0x2c: [0.10556, 0.13056, 0x0, 0x0, 0.30556], 0x2d: [0x0, 0.45833, 0x0, 0x0, 0.36667], 0x2e: [0x0, 0.13056, 0x0, 0x0, 0.30556], 0x2f: [0.25, 0.75, 0x0, 0x0, 0.55], 0x30: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x31: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x32: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x33: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x34: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x35: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x36: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x37: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x38: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x39: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x3a: [0x0, 0.45833, 0x0, 0x0, 0.30556], 0x3b: [0.10556, 0.45833, 0x0, 0x0, 0.30556], 0x3d: [-0.09375, 0.40625, 0x0, 0x0, 0.85556], 0x3f: [0x0, 0.69444, 0x0, 0x0, 0.51945], 0x40: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x41: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x42: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x43: [0x0, 0.69444, 0x0, 0x0, 0.70278], 0x44: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x45: [0x0, 0.69444, 0x0, 0x0, 0.64167], 0x46: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x47: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x48: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x49: [0x0, 0.69444, 0x0, 0x0, 0.33056], 0x4a: [0x0, 0.69444, 0x0, 0x0, 0.51945], 0x4b: [0x0, 0.69444, 0x0, 0x0, 0.76389], 0x4c: [0x0, 0.69444, 0x0, 0x0, 0.58056], 0x4d: [0x0, 0.69444, 0x0, 0x0, 0.97778], 0x4e: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x4f: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x50: [0x0, 0.69444, 0x0, 0x0, 0.70278], 0x51: [0.10556, 0.69444, 0x0, 0x0, 0.79445], 0x52: [0x0, 0.69444, 0x0, 0x0, 0.70278], 0x53: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x54: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x55: [0x0, 0.69444, 0x0, 0x0, 0.76389], 0x56: [0x0, 0.69444, 0.01528, 0x0, 0.73334], 0x57: [0x0, 0.69444, 0.01528, 0x0, 1.03889], 0x58: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x59: [0x0, 0.69444, 0.0275, 0x0, 0.73334], 0x5a: [0x0, 0.69444, 0x0, 0x0, 0.67223], 0x5b: [0.25, 0.75, 0x0, 0x0, 0.34306], 0x5d: [0.25, 0.75, 0x0, 0x0, 0.34306], 0x5e: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x5f: [0.35, 0.10833, 0.03056, 0x0, 0.55], 0x61: [0x0, 0.45833, 0x0, 0x0, 0.525], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.56111], 0x63: [0x0, 0.45833, 0x0, 0x0, 0.48889], 0x64: [0x0, 0.69444, 0x0, 0x0, 0.56111], 0x65: [0x0, 0.45833, 0x0, 0x0, 0.51111], 0x66: [0x0, 0.69444, 0.07639, 0x0, 0.33611], 0x67: [0.19444, 0.45833, 0.01528, 0x0, 0.55], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.56111], 0x69: [0x0, 0.69444, 0x0, 0x0, 0.25556], 0x6a: [0.19444, 0.69444, 0x0, 0x0, 0.28611], 0x6b: [0x0, 0.69444, 0x0, 0x0, 0.53056], 0x6c: [0x0, 0.69444, 0x0, 0x0, 0.25556], 0x6d: [0x0, 0.45833, 0x0, 0x0, 0.86667], 0x6e: [0x0, 0.45833, 0x0, 0x0, 0.56111], 0x6f: [0x0, 0.45833, 0x0, 0x0, 0.55], 0x70: [0.19444, 0.45833, 0x0, 0x0, 0.56111], 0x71: [0.19444, 0.45833, 0x0, 0x0, 0.56111], 0x72: [0x0, 0.45833, 0.01528, 0x0, 0.37222], 0x73: [0x0, 0.45833, 0x0, 0x0, 0.42167], 0x74: [0x0, 0.58929, 0x0, 0x0, 0.40417], 0x75: [0x0, 0.45833, 0x0, 0x0, 0.56111], 0x76: [0x0, 0.45833, 0.01528, 0x0, 0.5], 0x77: [0x0, 0.45833, 0.01528, 0x0, 0.74445], 0x78: [0x0, 0.45833, 0x0, 0x0, 0.5], 0x79: [0.19444, 0.45833, 0.01528, 0x0, 0.5], 0x7a: [0x0, 0.45833, 0x0, 0x0, 0.47639], 0x7e: [0.35, 0.34444, 0x0, 0x0, 0.55], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa8: [0x0, 0.69444, 0x0, 0x0, 0.55], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0xb4: [0x0, 0.69444, 0x0, 0x0, 0.55], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.48889], 0x131: [0x0, 0.45833, 0x0, 0x0, 0.25556], 0x237: [0.19444, 0.45833, 0x0, 0x0, 0.28611], 0x2c6: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x2c7: [0x0, 0.63542, 0x0, 0x0, 0.55], 0x2c9: [0x0, 0.63778, 0x0, 0x0, 0.55], 0x2d8: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x2d9: [0x0, 0.69444, 0x0, 0x0, 0.30556], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x2dc: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x2dd: [0x0, 0.69444, 0x0, 0x0, 0.55], 0x393: [0x0, 0.69444, 0x0, 0x0, 0.58056], 0x394: [0x0, 0.69444, 0x0, 0x0, 0.91667], 0x398: [0x0, 0.69444, 0x0, 0x0, 0.85556], 0x39b: [0x0, 0.69444, 0x0, 0x0, 0.67223], 0x39e: [0x0, 0.69444, 0x0, 0x0, 0.73334], 0x3a0: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x3a3: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x3a5: [0x0, 0.69444, 0x0, 0x0, 0.85556], 0x3a6: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x3a8: [0x0, 0.69444, 0x0, 0x0, 0.85556], 0x3a9: [0x0, 0.69444, 0x0, 0x0, 0.79445], 0x2013: [0x0, 0.45833, 0.03056, 0x0, 0.55], 0x2014: [0x0, 0.45833, 0.03056, 0x0, 1.10001], 0x2018: [0x0, 0.69444, 0x0, 0x0, 0.30556], 0x2019: [0x0, 0.69444, 0x0, 0x0, 0.30556], 0x201c: [0x0, 0.69444, 0x0, 0x0, 0.55834], 0x201d: [0x0, 0.69444, 0x0, 0x0, 0.55834]
  }, 'SansSerif-Italic': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0.05733, 0x0, 0.31945], 0x22: [0x0, 0.69444, 0.00316, 0x0, 0.5], 0x23: [0.19444, 0.69444, 0.05087, 0x0, 0.83334], 0x24: [0.05556, 0.75, 0.11156, 0x0, 0.5], 0x25: [0.05556, 0.75, 0.03126, 0x0, 0.83334], 0x26: [0x0, 0.69444, 0.03058, 0x0, 0.75834], 0x27: [0x0, 0.69444, 0.07816, 0x0, 0.27778], 0x28: [0.25, 0.75, 0.13164, 0x0, 0.38889], 0x29: [0.25, 0.75, 0.02536, 0x0, 0.38889], 0x2a: [0x0, 0.75, 0.11775, 0x0, 0.5], 0x2b: [0.08333, 0.58333, 0.02536, 0x0, 0.77778], 0x2c: [0.125, 0.08333, 0x0, 0x0, 0.27778], 0x2d: [0x0, 0.44444, 0.01946, 0x0, 0.33333], 0x2e: [0x0, 0.08333, 0x0, 0x0, 0.27778], 0x2f: [0.25, 0.75, 0.13164, 0x0, 0.5], 0x30: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x31: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x32: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x33: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x34: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x35: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x36: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x37: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x38: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x39: [0x0, 0.65556, 0.11156, 0x0, 0.5], 0x3a: [0x0, 0.44444, 0.02502, 0x0, 0.27778], 0x3b: [0.125, 0.44444, 0.02502, 0x0, 0.27778], 0x3d: [-0.13, 0.37, 0.05087, 0x0, 0.77778], 0x3f: [0x0, 0.69444, 0.11809, 0x0, 0.47222], 0x40: [0x0, 0.69444, 0.07555, 0x0, 0.66667], 0x41: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x42: [0x0, 0.69444, 0.08293, 0x0, 0.66667], 0x43: [0x0, 0.69444, 0.11983, 0x0, 0.63889], 0x44: [0x0, 0.69444, 0.07555, 0x0, 0.72223], 0x45: [0x0, 0.69444, 0.11983, 0x0, 0.59722], 0x46: [0x0, 0.69444, 0.13372, 0x0, 0.56945], 0x47: [0x0, 0.69444, 0.11983, 0x0, 0.66667], 0x48: [0x0, 0.69444, 0.08094, 0x0, 0.70834], 0x49: [0x0, 0.69444, 0.13372, 0x0, 0.27778], 0x4a: [0x0, 0.69444, 0.08094, 0x0, 0.47222], 0x4b: [0x0, 0.69444, 0.11983, 0x0, 0.69445], 0x4c: [0x0, 0.69444, 0x0, 0x0, 0.54167], 0x4d: [0x0, 0.69444, 0.08094, 0x0, 0.875], 0x4e: [0x0, 0.69444, 0.08094, 0x0, 0.70834], 0x4f: [0x0, 0.69444, 0.07555, 0x0, 0.73611], 0x50: [0x0, 0.69444, 0.08293, 0x0, 0.63889], 0x51: [0.125, 0.69444, 0.07555, 0x0, 0.73611], 0x52: [0x0, 0.69444, 0.08293, 0x0, 0.64584], 0x53: [0x0, 0.69444, 0.09205, 0x0, 0.55556], 0x54: [0x0, 0.69444, 0.13372, 0x0, 0.68056], 0x55: [0x0, 0.69444, 0.08094, 0x0, 0.6875], 0x56: [0x0, 0.69444, 0.1615, 0x0, 0.66667], 0x57: [0x0, 0.69444, 0.1615, 0x0, 0.94445], 0x58: [0x0, 0.69444, 0.13372, 0x0, 0.66667], 0x59: [0x0, 0.69444, 0.17261, 0x0, 0.66667], 0x5a: [0x0, 0.69444, 0.11983, 0x0, 0.61111], 0x5b: [0.25, 0.75, 0.15942, 0x0, 0.28889], 0x5d: [0.25, 0.75, 0.08719, 0x0, 0.28889], 0x5e: [0x0, 0.69444, 0.0799, 0x0, 0.5], 0x5f: [0.35, 0.09444, 0.08616, 0x0, 0.5], 0x61: [0x0, 0.44444, 0.00981, 0x0, 0.48056], 0x62: [0x0, 0.69444, 0.03057, 0x0, 0.51667], 0x63: [0x0, 0.44444, 0.08336, 0x0, 0.44445], 0x64: [0x0, 0.69444, 0.09483, 0x0, 0.51667], 0x65: [0x0, 0.44444, 0.06778, 0x0, 0.44445], 0x66: [0x0, 0.69444, 0.21705, 0x0, 0.30556], 0x67: [0.19444, 0.44444, 0.10836, 0x0, 0.5], 0x68: [0x0, 0.69444, 0.01778, 0x0, 0.51667], 0x69: [0x0, 0.67937, 0.09718, 0x0, 0.23889], 0x6a: [0.19444, 0.67937, 0.09162, 0x0, 0.26667], 0x6b: [0x0, 0.69444, 0.08336, 0x0, 0.48889], 0x6c: [0x0, 0.69444, 0.09483, 0x0, 0.23889], 0x6d: [0x0, 0.44444, 0.01778, 0x0, 0.79445], 0x6e: [0x0, 0.44444, 0.01778, 0x0, 0.51667], 0x6f: [0x0, 0.44444, 0.06613, 0x0, 0.5], 0x70: [0.19444, 0.44444, 0.0389, 0x0, 0.51667], 0x71: [0.19444, 0.44444, 0.04169, 0x0, 0.51667], 0x72: [0x0, 0.44444, 0.10836, 0x0, 0.34167], 0x73: [0x0, 0.44444, 0.0778, 0x0, 0.38333], 0x74: [0x0, 0.57143, 0.07225, 0x0, 0.36111], 0x75: [0x0, 0.44444, 0.04169, 0x0, 0.51667], 0x76: [0x0, 0.44444, 0.10836, 0x0, 0.46111], 0x77: [0x0, 0.44444, 0.10836, 0x0, 0.68334], 0x78: [0x0, 0.44444, 0.09169, 0x0, 0.46111], 0x79: [0.19444, 0.44444, 0.10836, 0x0, 0.46111], 0x7a: [0x0, 0.44444, 0.08752, 0x0, 0.43472], 0x7e: [0.35, 0.32659, 0.08826, 0x0, 0.5], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa8: [0x0, 0.67937, 0.06385, 0x0, 0.5], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.73752], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.44445], 0x131: [0x0, 0.44444, 0.04169, 0x0, 0.23889], 0x237: [0.19444, 0.44444, 0.04169, 0x0, 0.26667], 0x2c6: [0x0, 0.69444, 0.0799, 0x0, 0.5], 0x2c7: [0x0, 0.63194, 0.08432, 0x0, 0.5], 0x2c9: [0x0, 0.60889, 0.08776, 0x0, 0.5], 0x2ca: [0x0, 0.69444, 0.09205, 0x0, 0.5], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2d8: [0x0, 0.69444, 0.09483, 0x0, 0.5], 0x2d9: [0x0, 0.67937, 0.07774, 0x0, 0.27778], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.73752], 0x2dc: [0x0, 0.67659, 0.08826, 0x0, 0.5], 0x2dd: [0x0, 0.69444, 0.09205, 0x0, 0.5], 0x393: [0x0, 0.69444, 0.13372, 0x0, 0.54167], 0x394: [0x0, 0.69444, 0x0, 0x0, 0.83334], 0x398: [0x0, 0.69444, 0.07555, 0x0, 0.77778], 0x39b: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x39e: [0x0, 0.69444, 0.12816, 0x0, 0.66667], 0x3a0: [0x0, 0.69444, 0.08094, 0x0, 0.70834], 0x3a3: [0x0, 0.69444, 0.11983, 0x0, 0.72222], 0x3a5: [0x0, 0.69444, 0.09031, 0x0, 0.77778], 0x3a6: [0x0, 0.69444, 0.04603, 0x0, 0.72222], 0x3a8: [0x0, 0.69444, 0.09031, 0x0, 0.77778], 0x3a9: [0x0, 0.69444, 0.08293, 0x0, 0.72222], 0x2013: [0x0, 0.44444, 0.08616, 0x0, 0.5], 0x2014: [0x0, 0.44444, 0.08616, 0x0, 0x1], 0x2018: [0x0, 0.69444, 0.07816, 0x0, 0.27778], 0x2019: [0x0, 0.69444, 0.07816, 0x0, 0.27778], 0x201c: [0x0, 0.69444, 0.14205, 0x0, 0.5], 0x201d: [0x0, 0.69444, 0.00316, 0x0, 0.5]
  }, 'SansSerif-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x21: [0x0, 0.69444, 0x0, 0x0, 0.31945], 0x22: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x23: [0.19444, 0.69444, 0x0, 0x0, 0.83334], 0x24: [0.05556, 0.75, 0x0, 0x0, 0.5], 0x25: [0.05556, 0.75, 0x0, 0x0, 0.83334], 0x26: [0x0, 0.69444, 0x0, 0x0, 0.75834], 0x27: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x28: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x29: [0.25, 0.75, 0x0, 0x0, 0.38889], 0x2a: [0x0, 0.75, 0x0, 0x0, 0.5], 0x2b: [0.08333, 0.58333, 0x0, 0x0, 0.77778], 0x2c: [0.125, 0.08333, 0x0, 0x0, 0.27778], 0x2d: [0x0, 0.44444, 0x0, 0x0, 0.33333], 0x2e: [0x0, 0.08333, 0x0, 0x0, 0.27778], 0x2f: [0.25, 0.75, 0x0, 0x0, 0.5], 0x30: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x31: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x32: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x33: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x34: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x35: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x36: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x37: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x38: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x39: [0x0, 0.65556, 0x0, 0x0, 0.5], 0x3a: [0x0, 0.44444, 0x0, 0x0, 0.27778], 0x3b: [0.125, 0.44444, 0x0, 0x0, 0.27778], 0x3d: [-0.13, 0.37, 0x0, 0x0, 0.77778], 0x3f: [0x0, 0.69444, 0x0, 0x0, 0.47222], 0x40: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x41: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x42: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x43: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x44: [0x0, 0.69444, 0x0, 0x0, 0.72223], 0x45: [0x0, 0.69444, 0x0, 0x0, 0.59722], 0x46: [0x0, 0.69444, 0x0, 0x0, 0.56945], 0x47: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x48: [0x0, 0.69444, 0x0, 0x0, 0.70834], 0x49: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x4a: [0x0, 0.69444, 0x0, 0x0, 0.47222], 0x4b: [0x0, 0.69444, 0x0, 0x0, 0.69445], 0x4c: [0x0, 0.69444, 0x0, 0x0, 0.54167], 0x4d: [0x0, 0.69444, 0x0, 0x0, 0.875], 0x4e: [0x0, 0.69444, 0x0, 0x0, 0.70834], 0x4f: [0x0, 0.69444, 0x0, 0x0, 0.73611], 0x50: [0x0, 0.69444, 0x0, 0x0, 0.63889], 0x51: [0.125, 0.69444, 0x0, 0x0, 0.73611], 0x52: [0x0, 0.69444, 0x0, 0x0, 0.64584], 0x53: [0x0, 0.69444, 0x0, 0x0, 0.55556], 0x54: [0x0, 0.69444, 0x0, 0x0, 0.68056], 0x55: [0x0, 0.69444, 0x0, 0x0, 0.6875], 0x56: [0x0, 0.69444, 0.01389, 0x0, 0.66667], 0x57: [0x0, 0.69444, 0.01389, 0x0, 0.94445], 0x58: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x59: [0x0, 0.69444, 0.025, 0x0, 0.66667], 0x5a: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x5b: [0.25, 0.75, 0x0, 0x0, 0.28889], 0x5d: [0.25, 0.75, 0x0, 0x0, 0.28889], 0x5e: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x5f: [0.35, 0.09444, 0.02778, 0x0, 0.5], 0x61: [0x0, 0.44444, 0x0, 0x0, 0.48056], 0x62: [0x0, 0.69444, 0x0, 0x0, 0.51667], 0x63: [0x0, 0.44444, 0x0, 0x0, 0.44445], 0x64: [0x0, 0.69444, 0x0, 0x0, 0.51667], 0x65: [0x0, 0.44444, 0x0, 0x0, 0.44445], 0x66: [0x0, 0.69444, 0.06944, 0x0, 0.30556], 0x67: [0.19444, 0.44444, 0.01389, 0x0, 0.5], 0x68: [0x0, 0.69444, 0x0, 0x0, 0.51667], 0x69: [0x0, 0.67937, 0x0, 0x0, 0.23889], 0x6a: [0.19444, 0.67937, 0x0, 0x0, 0.26667], 0x6b: [0x0, 0.69444, 0x0, 0x0, 0.48889], 0x6c: [0x0, 0.69444, 0x0, 0x0, 0.23889], 0x6d: [0x0, 0.44444, 0x0, 0x0, 0.79445], 0x6e: [0x0, 0.44444, 0x0, 0x0, 0.51667], 0x6f: [0x0, 0.44444, 0x0, 0x0, 0.5], 0x70: [0.19444, 0.44444, 0x0, 0x0, 0.51667], 0x71: [0.19444, 0.44444, 0x0, 0x0, 0.51667], 0x72: [0x0, 0.44444, 0.01389, 0x0, 0.34167], 0x73: [0x0, 0.44444, 0x0, 0x0, 0.38333], 0x74: [0x0, 0.57143, 0x0, 0x0, 0.36111], 0x75: [0x0, 0.44444, 0x0, 0x0, 0.51667], 0x76: [0x0, 0.44444, 0.01389, 0x0, 0.46111], 0x77: [0x0, 0.44444, 0.01389, 0x0, 0.68334], 0x78: [0x0, 0.44444, 0x0, 0x0, 0.46111], 0x79: [0.19444, 0.44444, 0.01389, 0x0, 0.46111], 0x7a: [0x0, 0.44444, 0x0, 0x0, 0.43472], 0x7e: [0.35, 0.32659, 0x0, 0x0, 0.5], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0xa8: [0x0, 0.67937, 0x0, 0x0, 0.5], 0xb0: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0xb8: [0.17014, 0x0, 0x0, 0x0, 0.44445], 0x131: [0x0, 0.44444, 0x0, 0x0, 0.23889], 0x237: [0.19444, 0.44444, 0x0, 0x0, 0.26667], 0x2c6: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2c7: [0x0, 0.63194, 0x0, 0x0, 0.5], 0x2c9: [0x0, 0.60889, 0x0, 0x0, 0.5], 0x2ca: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2cb: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2d8: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x2d9: [0x0, 0.67937, 0x0, 0x0, 0.27778], 0x2da: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x2dc: [0x0, 0.67659, 0x0, 0x0, 0.5], 0x2dd: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x393: [0x0, 0.69444, 0x0, 0x0, 0.54167], 0x394: [0x0, 0.69444, 0x0, 0x0, 0.83334], 0x398: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x39b: [0x0, 0.69444, 0x0, 0x0, 0.61111], 0x39e: [0x0, 0.69444, 0x0, 0x0, 0.66667], 0x3a0: [0x0, 0.69444, 0x0, 0x0, 0.70834], 0x3a3: [0x0, 0.69444, 0x0, 0x0, 0.72222], 0x3a5: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x3a6: [0x0, 0.69444, 0x0, 0x0, 0.72222], 0x3a8: [0x0, 0.69444, 0x0, 0x0, 0.77778], 0x3a9: [0x0, 0.69444, 0x0, 0x0, 0.72222], 0x2013: [0x0, 0.44444, 0.02778, 0x0, 0.5], 0x2014: [0x0, 0.44444, 0.02778, 0x0, 0x1], 0x2018: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x2019: [0x0, 0.69444, 0x0, 0x0, 0.27778], 0x201c: [0x0, 0.69444, 0x0, 0x0, 0.5], 0x201d: [0x0, 0.69444, 0x0, 0x0, 0.5]
  }, 'Script-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x41: [0x0, 0.7, 0.22925, 0x0, 0.80253], 0x42: [0x0, 0.7, 0.04087, 0x0, 0.90757], 0x43: [0x0, 0.7, 0.1689, 0x0, 0.66619], 0x44: [0x0, 0.7, 0.09371, 0x0, 0.77443], 0x45: [0x0, 0.7, 0.18583, 0x0, 0.56162], 0x46: [0x0, 0.7, 0.13634, 0x0, 0.89544], 0x47: [0x0, 0.7, 0.17322, 0x0, 0.60961], 0x48: [0x0, 0.7, 0.29694, 0x0, 0.96919], 0x49: [0x0, 0.7, 0.19189, 0x0, 0.80907], 0x4a: [0.27778, 0.7, 0.19189, 0x0, 1.05159], 0x4b: [0x0, 0.7, 0.31259, 0x0, 0.91364], 0x4c: [0x0, 0.7, 0.19189, 0x0, 0.87373], 0x4d: [0x0, 0.7, 0.15981, 0x0, 1.08031], 0x4e: [0x0, 0.7, 0.3525, 0x0, 0.9015], 0x4f: [0x0, 0.7, 0.08078, 0x0, 0.73787], 0x50: [0x0, 0.7, 0.08078, 0x0, 1.01262], 0x51: [0x0, 0.7, 0.03305, 0x0, 0.88282], 0x52: [0x0, 0.7, 0.06259, 0x0, 0.85], 0x53: [0x0, 0.7, 0.19189, 0x0, 0.86767], 0x54: [0x0, 0.7, 0.29087, 0x0, 0.74697], 0x55: [0x0, 0.7, 0.25815, 0x0, 0.79996], 0x56: [0x0, 0.7, 0.27523, 0x0, 0.62204], 0x57: [0x0, 0.7, 0.27523, 0x0, 0.80532], 0x58: [0x0, 0.7, 0.26006, 0x0, 0.94445], 0x59: [0x0, 0.7, 0.2939, 0x0, 0.70961], 0x5a: [0x0, 0.7, 0.24037, 0x0, 0.8212], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25]
  }, 'Size1-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x28: [0.35001, 0.85, 0x0, 0x0, 0.45834], 0x29: [0.35001, 0.85, 0x0, 0x0, 0.45834], 0x2f: [0.35001, 0.85, 0x0, 0x0, 0.57778], 0x5b: [0.35001, 0.85, 0x0, 0x0, 0.41667], 0x5c: [0.35001, 0.85, 0x0, 0x0, 0.57778], 0x5d: [0.35001, 0.85, 0x0, 0x0, 0.41667], 0x7b: [0.35001, 0.85, 0x0, 0x0, 0.58334], 0x7d: [0.35001, 0.85, 0x0, 0x0, 0.58334], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x2c6: [0x0, 0.72222, 0x0, 0x0, 0.55556], 0x2dc: [0x0, 0.72222, 0x0, 0x0, 0.55556], 0x302: [0x0, 0.72222, 0x0, 0x0, 0.55556], 0x303: [0x0, 0.72222, 0x0, 0x0, 0.55556], 0x2016: [-0.00099, 0.601, 0x0, 0x0, 0.77778], 0x2191: [0.00001, 0.6, 0x0, 0x0, 0.66667], 0x2193: [0.00001, 0.6, 0x0, 0x0, 0.66667], 0x21d1: [0.00001, 0.6, 0x0, 0x0, 0.77778], 0x21d3: [0.00001, 0.6, 0x0, 0x0, 0.77778], 0x220f: [0.25001, 0.75, 0x0, 0x0, 0.94445], 0x2210: [0.25001, 0.75, 0x0, 0x0, 0.94445], 0x2211: [0.25001, 0.75, 0x0, 0x0, 1.05556], 0x221a: [0.35001, 0.85, 0x0, 0x0, 0x1], 0x2223: [-0.00599, 0.606, 0x0, 0x0, 0.33333], 0x2225: [-0.00599, 0.606, 0x0, 0x0, 0.55556], 0x222b: [0.30612, 0.805, 0.19445, 0x0, 0.47222], 0x222c: [0.306, 0.805, 0.19445, 0x0, 0.47222], 0x222d: [0.306, 0.805, 0.19445, 0x0, 0.47222], 0x222e: [0.30612, 0.805, 0.19445, 0x0, 0.47222], 0x22c0: [0.25001, 0.75, 0x0, 0x0, 0.83334], 0x22c1: [0.25001, 0.75, 0x0, 0x0, 0.83334], 0x22c2: [0.25001, 0.75, 0x0, 0x0, 0.83334], 0x22c3: [0.25001, 0.75, 0x0, 0x0, 0.83334], 0x2308: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x2309: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x230a: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x230b: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x23d0: [-0.00099, 0.601, 0x0, 0x0, 0.66667], 0x27e8: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x27e9: [0.35001, 0.85, 0x0, 0x0, 0.47222], 0x2a00: [0.25001, 0.75, 0x0, 0x0, 1.11111], 0x2a01: [0.25001, 0.75, 0x0, 0x0, 1.11111], 0x2a02: [0.25001, 0.75, 0x0, 0x0, 1.11111], 0x2a04: [0.25001, 0.75, 0x0, 0x0, 0.83334], 0x2a06: [0.25001, 0.75, 0x0, 0x0, 0.83334]
  }, 'Size2-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x28: [0.65002, 1.15, 0x0, 0x0, 0.59722], 0x29: [0.65002, 1.15, 0x0, 0x0, 0.59722], 0x2f: [0.65002, 1.15, 0x0, 0x0, 0.81111], 0x5b: [0.65002, 1.15, 0x0, 0x0, 0.47222], 0x5c: [0.65002, 1.15, 0x0, 0x0, 0.81111], 0x5d: [0.65002, 1.15, 0x0, 0x0, 0.47222], 0x7b: [0.65002, 1.15, 0x0, 0x0, 0.66667], 0x7d: [0.65002, 1.15, 0x0, 0x0, 0.66667], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x2c6: [0x0, 0.75, 0x0, 0x0, 0x1], 0x2dc: [0x0, 0.75, 0x0, 0x0, 0x1], 0x302: [0x0, 0.75, 0x0, 0x0, 0x1], 0x303: [0x0, 0.75, 0x0, 0x0, 0x1], 0x220f: [0.55001, 1.05, 0x0, 0x0, 1.27778], 0x2210: [0.55001, 1.05, 0x0, 0x0, 1.27778], 0x2211: [0.55001, 1.05, 0x0, 0x0, 1.44445], 0x221a: [0.65002, 1.15, 0x0, 0x0, 0x1], 0x222b: [0.86225, 1.36, 0.44445, 0x0, 0.55556], 0x222c: [0.862, 1.36, 0.44445, 0x0, 0.55556], 0x222d: [0.862, 1.36, 0.44445, 0x0, 0.55556], 0x222e: [0.86225, 1.36, 0.44445, 0x0, 0.55556], 0x22c0: [0.55001, 1.05, 0x0, 0x0, 1.11111], 0x22c1: [0.55001, 1.05, 0x0, 0x0, 1.11111], 0x22c2: [0.55001, 1.05, 0x0, 0x0, 1.11111], 0x22c3: [0.55001, 1.05, 0x0, 0x0, 1.11111], 0x2308: [0.65002, 1.15, 0x0, 0x0, 0.52778], 0x2309: [0.65002, 1.15, 0x0, 0x0, 0.52778], 0x230a: [0.65002, 1.15, 0x0, 0x0, 0.52778], 0x230b: [0.65002, 1.15, 0x0, 0x0, 0.52778], 0x27e8: [0.65002, 1.15, 0x0, 0x0, 0.61111], 0x27e9: [0.65002, 1.15, 0x0, 0x0, 0.61111], 0x2a00: [0.55001, 1.05, 0x0, 0x0, 1.51112], 0x2a01: [0.55001, 1.05, 0x0, 0x0, 1.51112], 0x2a02: [0.55001, 1.05, 0x0, 0x0, 1.51112], 0x2a04: [0.55001, 1.05, 0x0, 0x0, 1.11111], 0x2a06: [0.55001, 1.05, 0x0, 0x0, 1.11111]
  }, 'Size3-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x28: [0.95003, 1.45, 0x0, 0x0, 0.73611], 0x29: [0.95003, 1.45, 0x0, 0x0, 0.73611], 0x2f: [0.95003, 1.45, 0x0, 0x0, 1.04445], 0x5b: [0.95003, 1.45, 0x0, 0x0, 0.52778], 0x5c: [0.95003, 1.45, 0x0, 0x0, 1.04445], 0x5d: [0.95003, 1.45, 0x0, 0x0, 0.52778], 0x7b: [0.95003, 1.45, 0x0, 0x0, 0.75], 0x7d: [0.95003, 1.45, 0x0, 0x0, 0.75], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x2c6: [0x0, 0.75, 0x0, 0x0, 1.44445], 0x2dc: [0x0, 0.75, 0x0, 0x0, 1.44445], 0x302: [0x0, 0.75, 0x0, 0x0, 1.44445], 0x303: [0x0, 0.75, 0x0, 0x0, 1.44445], 0x221a: [0.95003, 1.45, 0x0, 0x0, 0x1], 0x2308: [0.95003, 1.45, 0x0, 0x0, 0.58334], 0x2309: [0.95003, 1.45, 0x0, 0x0, 0.58334], 0x230a: [0.95003, 1.45, 0x0, 0x0, 0.58334], 0x230b: [0.95003, 1.45, 0x0, 0x0, 0.58334], 0x27e8: [0.95003, 1.45, 0x0, 0x0, 0.75], 0x27e9: [0.95003, 1.45, 0x0, 0x0, 0.75]
  }, 'Size4-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.25], 0x28: [1.25003, 1.75, 0x0, 0x0, 0.79167], 0x29: [1.25003, 1.75, 0x0, 0x0, 0.79167], 0x2f: [1.25003, 1.75, 0x0, 0x0, 1.27778], 0x5b: [1.25003, 1.75, 0x0, 0x0, 0.58334], 0x5c: [1.25003, 1.75, 0x0, 0x0, 1.27778], 0x5d: [1.25003, 1.75, 0x0, 0x0, 0.58334], 0x7b: [1.25003, 1.75, 0x0, 0x0, 0.80556], 0x7d: [1.25003, 1.75, 0x0, 0x0, 0.80556], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.25], 0x2c6: [0x0, 0.825, 0x0, 0x0, 1.8889], 0x2dc: [0x0, 0.825, 0x0, 0x0, 1.8889], 0x302: [0x0, 0.825, 0x0, 0x0, 1.8889], 0x303: [0x0, 0.825, 0x0, 0x0, 1.8889], 0x221a: [1.25003, 1.75, 0x0, 0x0, 0x1], 0x2308: [1.25003, 1.75, 0x0, 0x0, 0.63889], 0x2309: [1.25003, 1.75, 0x0, 0x0, 0.63889], 0x230a: [1.25003, 1.75, 0x0, 0x0, 0.63889], 0x230b: [1.25003, 1.75, 0x0, 0x0, 0.63889], 0x239b: [0.64502, 1.155, 0x0, 0x0, 0.875], 0x239c: [0.00001, 0.6, 0x0, 0x0, 0.875], 0x239d: [0.64502, 1.155, 0x0, 0x0, 0.875], 0x239e: [0.64502, 1.155, 0x0, 0x0, 0.875], 0x239f: [0.00001, 0.6, 0x0, 0x0, 0.875], 0x23a0: [0.64502, 1.155, 0x0, 0x0, 0.875], 0x23a1: [0.64502, 1.155, 0x0, 0x0, 0.66667], 0x23a2: [-0.00099, 0.601, 0x0, 0x0, 0.66667], 0x23a3: [0.64502, 1.155, 0x0, 0x0, 0.66667], 0x23a4: [0.64502, 1.155, 0x0, 0x0, 0.66667], 0x23a5: [-0.00099, 0.601, 0x0, 0x0, 0.66667], 0x23a6: [0.64502, 1.155, 0x0, 0x0, 0.66667], 0x23a7: [0.00001, 0.9, 0x0, 0x0, 0.88889], 0x23a8: [0.65002, 1.15, 0x0, 0x0, 0.88889], 0x23a9: [0.90001, 0x0, 0x0, 0x0, 0.88889], 0x23aa: [0x0, 0.3, 0x0, 0x0, 0.88889], 0x23ab: [0.00001, 0.9, 0x0, 0x0, 0.88889], 0x23ac: [0.65002, 1.15, 0x0, 0x0, 0.88889], 0x23ad: [0.90001, 0x0, 0x0, 0x0, 0.88889], 0x23b7: [0.88502, 0.915, 0x0, 0x0, 1.05556], 0x27e8: [1.25003, 1.75, 0x0, 0x0, 0.80556], 0x27e9: [1.25003, 1.75, 0x0, 0x0, 0.80556], 0xe000: [-0.00499, 0.605, 0x0, 0x0, 1.05556], 0xe001: [-0.00499, 0.605, 0x0, 0x0, 1.05556], 0xe150: [0x0, 0.12, 0x0, 0x0, 0.45], 0xe151: [0x0, 0.12, 0x0, 0x0, 0.45], 0xe152: [0x0, 0.12, 0x0, 0x0, 0.45], 0xe153: [0x0, 0.12, 0x0, 0x0, 0.45]
  }, 'Typewriter-Regular': {
    0x20: [0x0, 0x0, 0x0, 0x0, 0.525], 0x21: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x22: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x23: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x24: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x25: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x26: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x27: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x28: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x29: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x2a: [0x0, 0.52083, 0x0, 0x0, 0.525], 0x2b: [-0.08056, 0.53055, 0x0, 0x0, 0.525], 0x2c: [0.13889, 0.125, 0x0, 0x0, 0.525], 0x2d: [-0.08056, 0.53055, 0x0, 0x0, 0.525], 0x2e: [0x0, 0.125, 0x0, 0x0, 0.525], 0x2f: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x30: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x31: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x32: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x33: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x34: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x35: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x36: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x37: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x38: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x39: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x3b: [0.13889, 0.43056, 0x0, 0x0, 0.525], 0x3c: [-0.05556, 0.55556, 0x0, 0x0, 0.525], 0x3d: [-0.19549, 0.41562, 0x0, 0x0, 0.525], 0x3e: [-0.05556, 0.55556, 0x0, 0x0, 0.525], 0x3f: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x40: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x41: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x42: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x43: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x44: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x45: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x46: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x47: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x48: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x49: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4a: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4b: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4c: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4d: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4e: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x4f: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x50: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x51: [0.13889, 0.61111, 0x0, 0x0, 0.525], 0x52: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x53: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x54: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x55: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x56: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x57: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x58: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x59: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x5a: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x5b: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x5c: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x5d: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x5e: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x5f: [0.09514, 0x0, 0x0, 0x0, 0.525], 0x60: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x61: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x62: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x63: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x64: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x65: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x66: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x67: [0.22222, 0.43056, 0x0, 0x0, 0.525], 0x68: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x69: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x6a: [0.22222, 0.61111, 0x0, 0x0, 0.525], 0x6b: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x6c: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x6d: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x6e: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x6f: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x70: [0.22222, 0.43056, 0x0, 0x0, 0.525], 0x71: [0.22222, 0.43056, 0x0, 0x0, 0.525], 0x72: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x73: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x74: [0x0, 0.55358, 0x0, 0x0, 0.525], 0x75: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x76: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x77: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x78: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x79: [0.22222, 0.43056, 0x0, 0x0, 0.525], 0x7a: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x7b: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x7c: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x7d: [0.08333, 0.69444, 0x0, 0x0, 0.525], 0x7e: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x7f: [0x0, 0.61111, 0x0, 0x0, 0.525], 0xa0: [0x0, 0x0, 0x0, 0x0, 0.525], 0xb0: [0x0, 0.61111, 0x0, 0x0, 0.525], 0xb8: [0.19445, 0x0, 0x0, 0x0, 0.525], 0x131: [0x0, 0.43056, 0x0, 0x0, 0.525], 0x237: [0.22222, 0.43056, 0x0, 0x0, 0.525], 0x2c7: [0x0, 0.56597, 0x0, 0x0, 0.525], 0x2c9: [0x0, 0.56555, 0x0, 0x0, 0.525], 0x2ca: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2cb: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2d8: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2da: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x302: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x303: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x308: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x393: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x394: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x398: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x39b: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x39e: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a0: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a3: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a5: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a6: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a8: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x3a9: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2018: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2019: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2032: [0x0, 0.61111, 0x0, 0x0, 0.525], 0x2423: [0.11111, 0.21944, 0x0, 0x0, 0.525]
  }
}, Fe = {
  'slant': [0.25, 0.25, 0.25], 'space': [0x0, 0x0, 0x0], 'stretch': [0x0, 0x0, 0x0], 'shrink': [0x0, 0x0, 0x0], 'xHeight': [0.431, 0.431, 0.431], 'quad': [0x1, 1.171, 1.472], 'extraSpace': [0x0, 0x0, 0x0], 'num1': [0.677, 0.732, 0.925], 'num2': [0.394, 0.384, 0.387], 'num3': [0.444, 0.471, 0.504], 'denom1': [0.686, 0.752, 1.025], 'denom2': [0.345, 0.344, 0.532], 'sup1': [0.413, 0.503, 0.504], 'sup2': [0.363, 0.431, 0.404], 'sup3': [0.289, 0.286, 0.294], 'sub1': [0.15, 0.143, 0.2], 'sub2': [0.247, 0.286, 0.4], 'supDrop': [0.386, 0.353, 0.494], 'subDrop': [0.05, 0.071, 0.1], 'delim1': [2.39, 1.7, 1.98], 'delim2': [1.01, 1.157, 1.42], 'axisHeight': [0.25, 0.25, 0.25], 'defaultRuleThickness': [0.04, 0.049, 0.049], 'bigOpSpacing1': [0.111, 0.111, 0.111], 'bigOpSpacing2': [0.166, 0.166, 0.166], 'bigOpSpacing3': [0.2, 0.2, 0.2], 'bigOpSpacing4': [0.6, 0.611, 0.611], 'bigOpSpacing5': [0.1, 0.143, 0.143], 'sqrtRuleThickness': [0.04, 0.04, 0.04], 'ptPerEm': [0xa, 0xa, 0xa], 'doubleRuleSep': [0.2, 0.2, 0.2], 'arrayRuleWidth': [0.04, 0.04, 0.04], 'fboxsep': [0.3, 0.3, 0.3], 'fboxrule': [0.04, 0.04, 0.04]
}, Ie = {
  'Å': 'A', 'Ð': 'D', 'Þ': 'o', 'å': 'a', 'ð': 'd', 'þ': 'o', 'А': 'A', 'Б': 'B', 'В': 'B', 'Г': 'F', 'Д': 'A', 'Е': 'E', 'Ж': 'K', 'З': '3', 'И': 'N', 'Й': 'N', 'К': 'K', 'Л': 'N', 'М': 'M', 'Н': 'H', 'О': 'O', 'П': 'N', 'Р': 'P', 'С': 'C', 'Т': 'T', 'У': 'y', 'Ф': 'O', 'Х': 'X', 'Ц': 'U', 'Ч': 'h', 'Ш': 'W', 'Щ': 'W', 'Ъ': 'B', 'Ы': 'X', 'Ь': 'B', 'Э': '3', 'Ю': 'X', 'Я': 'R', 'а': 'a', 'б': 'b', 'в': 'a', 'г': 'r', 'д': 'y', 'е': 'e', 'ж': 'm', 'з': 'e', 'и': 'n', 'й': 'n', 'к': 'n', 'л': 'n', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'n', 'р': 'p', 'с': 'c', 'т': 'o', 'у': 'y', 'ф': 'b', 'х': 'x', 'ц': 'n', 'ч': 'n', 'ш': 'w', 'щ': 'w', 'ъ': 'a', 'ы': 'm', 'ь': 'a', 'э': 'e', 'ю': 'm', 'я': 'r'
};
function Le(_0x1fabee, _0x5271c9) {
  Pe[_0x1fabee] = _0x5271c9;
}
function Re(_0x92358d, _0x5457df, _0x35557b) {
  var _0x6e516a = {
    'uPRRn': function(_0xfed83e, _0x5a19c2) {
      return _0xfed83e in _0x5a19c2;
    }
  };
  if (!Pe[_0x5457df]) throw Error('Font\x20metrics' + ' not found f' + 'or\x20font:\x20' + _0x5457df + '.');
  var _0x15adc0 = _0x92358d['charCodeAt'](0x0), _0x53eed7 = Pe[_0x5457df][_0x15adc0];
  if (!_0x53eed7 && _0x6e516a['uPRRn'](_0x92358d[0x0], Ie) && (_0x15adc0 = Ie[_0x92358d[0x0]]['charCodeAt'](0x0), _0x53eed7 = Pe[_0x5457df][_0x15adc0]), !_0x53eed7 && _0x35557b === 'text' && be(_0x15adc0) && (_0x53eed7 = Pe[_0x5457df][0x4d]), _0x53eed7) return {
    'depth': _0x53eed7[0x0], 'height': _0x53eed7[0x1], 'italic': _0x53eed7[0x2], 'skew': _0x53eed7[0x3], 'width': _0x53eed7[0x4]
  };
}
var ze = {};
function Be(_0x493350) {
  var _0x7aec09 = _0x493350 >= 0x5 ? 0x0: _0x493350 >= 0x3 ? 0x1: 0x2;
  if (!ze[_0x7aec09]) {
    var _0xc41b0d = ze[_0x7aec09] = {
      'cssEmPerMu': Fe['quad'][_0x7aec09] / 0x12
    };
    for (var _0x43fd77 in Fe) Fe['hasOwnProper' + 'ty'](_0x43fd77) && (_0xc41b0d[_0x43fd77] = Fe[_0x43fd77][_0x7aec09]);
  }
  return ze[_0x7aec09];
}
var Ve = [[0x1, 0x1, 0x1], [0x2, 0x1, 0x1], [0x3, 0x1, 0x1], [0x4, 0x2, 0x1], [0x5, 0x2, 0x1], [0x6, 0x3, 0x1], [0x7, 0x4, 0x2], [0x8, 0x6, 0x3], [0x9, 0x7, 0x6], [0xa, 0x8, 0x7], [0xb, 0xa, 0x9]], He = [0.5, 0.6, 0.7, 0.8, 0.9, 0x1, 1.2, 1.44, 1.728, 2.074, 2.488], Ue = function(_0x583fb7, _0x2c5751) {
  return _0x2c5751['size'] < 0x2 ? _0x583fb7: Ve[_0x583fb7 - 0x1][_0x2c5751['size'] - 0x1];
}, We = class e {
  constructor(_0xb69ee6) {
    this['style'] = void 0x0, this['color'] = void 0x0, this['size'] = void 0x0, this['textSize'] = void 0x0, this['phantom'] = void 0x0, this['font'] = void 0x0, this['fontFamily'] = void 0x0, this['fontWeight'] = void 0x0, this['fontShape'] = void 0x0, this['sizeMultipli' + 'er'] = void 0x0, this['maxSize'] = void 0x0, this['minRuleThick' + 'ness'] = void 0x0, this['_fontMetrics'] = void 0x0, this['style'] = _0xb69ee6['style'], this['color'] = _0xb69ee6['color'], this['size'] = _0xb69ee6['size'] || e['BASESIZE'], this['textSize'] = _0xb69ee6['textSize'] || this['size'], this['phantom'] = !!_0xb69ee6['phantom'], this['font'] = _0xb69ee6['font'] || '', this['fontFamily'] = _0xb69ee6['fontFamily'] || '', this['fontWeight'] = _0xb69ee6['fontWeight'] || '', this['fontShape'] = _0xb69ee6['fontShape'] || '', this['sizeMultipli' + 'er'] = He[this['size'] - 0x1], this['maxSize'] = _0xb69ee6['maxSize'], this['minRuleThick' + 'ness'] = _0xb69ee6['minRuleThick' + 'ness'], this['_fontMetrics'] = void 0x0;
  }
  ['extend'](_0x28f9fd) {
    var _0x5e5b6a = {
      'style': this['style'], 'size': this['size'], 'textSize': this['textSize'], 'color': this['color'], 'phantom': this['phantom'], 'font': this['font'], 'fontFamily': this['fontFamily'], 'fontWeight': this['fontWeight'], 'fontShape': this['fontShape'], 'maxSize': this['maxSize'], 'minRuleThickness': this['minRuleThick' + 'ness']
    };
    for (var _0x417433 in _0x28f9fd) _0x28f9fd['hasOwnProper' + 'ty'](_0x417433) && (_0x5e5b6a[_0x417433] = _0x28f9fd[_0x417433]);
    return new e(_0x5e5b6a);
  }
  ['havingStyle'](_0x325eff) {
    return this['style'] === _0x325eff ? this: this['extend']({
      'style': _0x325eff, 'size': Ue(this['textSize'], _0x325eff)
    });
  }
  ['havingCrampe' + 'dStyle']() {
    return this['havingStyle'](this['style']['cramp']());
  }
  ['havingSize'](_0x5aa4d2) {
    var _0x1fa3bd = {
      'ahGTf': function(_0x2fbdbe, _0x136dd3) {
        return _0x2fbdbe === _0x136dd3;
      }
    };
    return _0x1fa3bd['ahGTf'](this['size'], _0x5aa4d2) && this['textSize'] === _0x5aa4d2 ? this: this['extend']({
      'style': this['style']['text'](), 'size': _0x5aa4d2, 'textSize': _0x5aa4d2, 'sizeMultiplier': He[_0x5aa4d2 - 0x1]
    });
  }
  ['havingBaseSt' + 'yle'](_0x20a980) {
    var _0x1c8dfe = {
      'eEFxU': function(_0x444903, _0x3c5d83, _0x40e124) {
        return _0x444903(_0x3c5d83, _0x40e124);
      }
    };
    _0x20a980 ||= this['style']['text']();
    var _0x34db59 = _0x1c8dfe['eEFxU'](Ue, e['BASESIZE'], _0x20a980);
    return this['size'] === _0x34db59 && this['textSize'] === e['BASESIZE'] && this['style'] === _0x20a980 ? this: this['extend']({
      'style': _0x20a980, 'size': _0x34db59
    });
  }
  ['havingBaseSi' + 'zing']() {
    var _0x3d33ad;
    switch (this['style']['id']) {
      case 0x4: case 0x5: _0x3d33ad = 0x3;
      break;
      case 0x6: case 0x7: _0x3d33ad = 0x1;
      break;
      default: _0x3d33ad = 0x6;
    }
    return this['extend']({
      'style': this['style']['text'](), 'size': _0x3d33ad
    });
  }
  ['withColor'](_0x551016) {
    return this['extend']({
      'color': _0x551016
    });
  }
  ['withPhantom']() {
    return this['extend']({
      'phantom': !0x0
    });
  }
  ['withFont'](_0x5dd1f0) {
    return this['extend']({
      'font': _0x5dd1f0
    });
  }
  ['withTextFont' + 'Family'](_0x431583) {
    return this['extend']({
      'fontFamily': _0x431583, 'font': ''
    });
  }
  ['withTextFont' + 'Weight'](_0x277d95) {
    return this['extend']({
      'fontWeight': _0x277d95, 'font': ''
    });
  }
  ['withTextFont' + 'Shape'](_0x3c30d5) {
    return this['extend']({
      'fontShape': _0x3c30d5, 'font': ''
    });
  }
  ['sizingClasse' + 's'](_0x1fb88d) {
    var _0x4f6fba = {
      'kjtYZ': function(_0x172d2a, _0x21b79b) {
        return _0x172d2a + _0x21b79b;
      }
    };
    return _0x1fb88d['size'] === this['size'] ? []: ['sizing', _0x4f6fba['kjtYZ']('reset-size', _0x1fb88d['size']), 'size' + this['size']];
  }
  ['baseSizingCl' + 'asses']() {
    var _0x587b79 = {
      'GRPlm': function(_0x1786b9, _0x4ae02d) {
        return _0x1786b9 === _0x4ae02d;
      }
    };
    return _0x587b79['GRPlm'](this['size'], e['BASESIZE']) ? []: ['sizing', 'reset-size' + this['size'], 'size' + e['BASESIZE']];
  }
  ['fontMetrics']() {
    return this['_fontMetrics'] ||= Be(this['size']), this['_fontMetrics'];
  }
  ['getColor']() {
    return this['phantom'] ? 'transparent': this['color'];
  }
};
We['BASESIZE'] = 0x6;
var Ge = {
  'pt': 0x1, 'mm': 0x1c3b / 0x9ec, 'cm': 0x1c3b / 0xfe, 'in': 72.27, 'bp': 0x323 / 0x320, 'pc': 0xc, 'dd': 0x4d6 / 0x485, 'cc': 0x3a08 / 0x485, 'nd': 0x2ad / 0x282, 'nc': 0x55a / 0x6b, 'sp': 0x1 / 0x10000, 'px': 0x323 / 0x320
}, Ke = {
  'ex': !0x0, 'em': !0x0, 'mu': !0x0
}, qe = function(_0x52e991) {
  var _0x59aeb6 = {
    'pFNwQ': function(_0x830531, _0x283462) {
      return _0x830531 in _0x283462;
    }, 'gWWur': function(_0x31975a, _0x3133d7) {
      return _0x31975a === _0x3133d7;
    }
  };
  return typeof _0x52e991 != 'string' && (_0x52e991 = _0x52e991['unit']), _0x59aeb6['pFNwQ'](_0x52e991, Ge) || _0x52e991 in Ke || _0x59aeb6['gWWur'](_0x52e991, 'ex');
}, k = function(_0x101388, _0x3c5715) {
  var _0x5a16f8 = {
    'UdjeT': function(_0x335de2, _0x2134d9) {
      return _0x335de2 === _0x2134d9;
    }, 'QuxUR': function(_0x2a154d, _0x578ae0) {
      return _0x2a154d + _0x578ae0;
    }, 'FIDGy': function(_0xda81d1, _0x3ea77f) {
      return _0xda81d1 + _0x3ea77f;
    }, 'KCHZi': function(_0x4c4984, _0x23ef74) {
      return _0x4c4984 !== _0x23ef74;
    }, 'Oppki': function(_0x21912e, _0x44ac81) {
      return _0x21912e / _0x44ac81;
    }
  }, _0x2b156f;
  if (_0x101388['unit']in Ge) _0x2b156f = Ge[_0x101388['unit']] / _0x3c5715['fontMetrics']()['ptPerEm'] / _0x3c5715['sizeMultipli' + 'er'];
  else {
    if (_0x101388['unit'] === 'mu') _0x2b156f = _0x3c5715['fontMetrics']()['cssEmPerMu'];
    else {
      var _0x4c87dc = _0x3c5715['style']['isTight']() ? _0x3c5715['havingStyle'](_0x3c5715['style']['text']()): _0x3c5715;
      if (_0x5a16f8['UdjeT'](_0x101388['unit'], 'ex')) _0x2b156f = _0x4c87dc['fontMetrics']()['xHeight'];
      else {
        if (_0x101388['unit'] === 'em') _0x2b156f = _0x4c87dc['fontMetrics']()['quad'];
        else throw new m(_0x5a16f8['QuxUR'](_0x5a16f8['FIDGy']('Invalid\x20unit' + ': \'', _0x101388['unit']), '\x27'));
      }
      _0x5a16f8['KCHZi'](_0x4c87dc, _0x3c5715) && (_0x2b156f *= _0x5a16f8['Oppki'](_0x4c87dc['sizeMultipli' + 'er'], _0x3c5715['sizeMultipli' + 'er']));
    }
  }
  return Math['min'](_0x101388['number'] * _0x2b156f, _0x3c5715['maxSize']);
}, A = function(_0xe4ae00) {
  return+_0xe4ae00['toFixed'](0x4) + 'em';
}, Je = function(_0x5ebd15) {
  return _0x5ebd15['filter'](_0x2b8b87 => _0x2b8b87)['join']('\x20');
}, Ye = function(_0x372e1f, _0x21fdd2, _0x3000f0) {
  if (this['classes'] = _0x372e1f || [], this['attributes'] = {}, this['height'] = 0x0, this['depth'] = 0x0, this['maxFontSize'] = 0x0, this['style'] = _0x3000f0 || {}, _0x21fdd2) {
    _0x21fdd2['style']['isTight']() && this['classes']['push']('mtight');
    var _0x214cc8 = _0x21fdd2['getColor']();
    _0x214cc8 && (this['style']['color'] = _0x214cc8);
  }
}, Xe = function(_0x3f4b18) {
  var _0x1d6958 = document['createElemen' + 't'](_0x3f4b18);
  for (var _0x30435d in(_0x1d6958['className'] = Je(this['classes']), this['style'])) this['style']['hasOwnProper' + 'ty'](_0x30435d) && (_0x1d6958['style'][_0x30435d] = this['style'][_0x30435d]);
  for (var _0x480a1a in this['attributes']) this['attributes']['hasOwnProper' + 'ty'](_0x480a1a) && _0x1d6958['setAttribute'](_0x480a1a, this['attributes'][_0x480a1a]);
  for (var _0x229ed3 = 0x0; _0x229ed3 < this['children']['length']; _0x229ed3++) _0x1d6958['appendChild'](this['children'][_0x229ed3]['toNode']());
  return _0x1d6958;
}, Ze = /[\s"'>/=\x00-\x1f]/, Qe = function(_0x5ef251) {
  var _0x54b62c = {
    'LiQow': function(_0x461e75, _0x4e3afb) {
      return _0x461e75(_0x4e3afb);
    }, 'lYeqy': function(_0x2f98e3, _0x54d42b) {
      return _0x2f98e3 + _0x54d42b;
    }
  }, _0x3e9432 = '<' + _0x5ef251;
  this['classes']['length'] && (_0x3e9432 += '\x20class=\x22' + w['escape'](_0x54b62c['LiQow'](Je, this['classes'])) + '\x22');
  var _0x33b035 = '';
  for (var _0x17cd8f in this['style']) this['style']['hasOwnProper' + 'ty'](_0x17cd8f) && (_0x33b035 += w['hyphenate'](_0x17cd8f) + ':' + this['style'][_0x17cd8f] + ';');
  for (var _0x33d916 in(_0x33b035 && (_0x3e9432 += ' style="' + w['escape'](_0x33b035) + '\x22'), this['attributes'])) if (this['attributes']['hasOwnProper' + 'ty'](_0x33d916)) {
    if (Ze['test'](_0x33d916)) throw new m(_0x54b62c['lYeqy']('Invalid\x20attr' + 'ibute name \'' + _0x33d916, '\x27'));
    _0x3e9432 += '\x20' + _0x33d916 + '=\x22' + w['escape'](this['attributes'][_0x33d916]) + '\x22';
  }
  _0x3e9432 += '>';
  for (var _0x7d95b7 = 0x0; _0x7d95b7 < this['children']['length']; _0x7d95b7++) _0x3e9432 += this['children'][_0x7d95b7]['toMarkup']();
  return _0x3e9432 += '</' + _0x5ef251 + '>', _0x3e9432;
}, $e = class {
  constructor(_0x1b5179, _0x510dec, _0x1fad9a, _0x178078) {
    this['children'] = void 0x0, this['attributes'] = void 0x0, this['classes'] = void 0x0, this['height'] = void 0x0, this['depth'] = void 0x0, this['width'] = void 0x0, this['maxFontSize'] = void 0x0, this['style'] = void 0x0, Ye['call'](this, _0x1b5179, _0x1fad9a, _0x178078), this['children'] = _0x510dec || [];
  }
  ['setAttribute'](_0xd9d582, _0x4c7bdb) {
    this['attributes'][_0xd9d582] = _0x4c7bdb;
  }
  ['hasClass'](_0x50faa0) {
    return w['contains'](this['classes'], _0x50faa0);
  }
  ['toNode']() {
    return Xe['call'](this, 'span');
  }
  ['toMarkup']() {
    return Qe['call'](this, 'span');
  }
}, et = class {
  constructor(_0x23a272, _0x24e5f7, _0x1ae05e, _0xb32749) {
    this['children'] = void 0x0, this['attributes'] = void 0x0, this['classes'] = void 0x0, this['height'] = void 0x0, this['depth'] = void 0x0, this['maxFontSize'] = void 0x0, this['style'] = void 0x0, Ye['call'](this, _0x24e5f7, _0xb32749), this['children'] = _0x1ae05e || [], this['setAttribute']('href', _0x23a272);
  }
  ['setAttribute'](_0x25521d, _0x1e99e2) {
    this['attributes'][_0x25521d] = _0x1e99e2;
  }
  ['hasClass'](_0x4aaa2d) {
    return w['contains'](this['classes'], _0x4aaa2d);
  }
  ['toNode']() {
    return Xe['call'](this, 'a');
  }
  ['toMarkup']() {
    return Qe['call'](this, 'a');
  }
}, tt = class {
  constructor(_0x3634bd, _0x2b7a9a, _0xdae452) {
    this['src'] = void 0x0, this['alt'] = void 0x0, this['classes'] = void 0x0, this['height'] = void 0x0, this['depth'] = void 0x0, this['maxFontSize'] = void 0x0, this['style'] = void 0x0, this['alt'] = _0x2b7a9a, this['src'] = _0x3634bd, this['classes'] = ['mord'], this['style'] = _0xdae452;
  }
  ['hasClass'](_0x54ac03) {
    return w['contains'](this['classes'], _0x54ac03);
  }
  ['toNode']() {
    var _0x162865 = document['createElemen' + 't']('img');
    for (var _0x11781d in(_0x162865['src'] = this['src'], _0x162865['alt'] = this['alt'], _0x162865['className'] = 'mord', this['style'])) this['style']['hasOwnProper' + 'ty'](_0x11781d) && (_0x162865['style'][_0x11781d] = this['style'][_0x11781d]);
    return _0x162865;
  }
  ['toMarkup']() {
    var _0x5718c9 = {
      'jEkGn': function(_0x1c48c1, _0x2c46ea) {
        return _0x1c48c1 + _0x2c46ea;
      }
    }, _0x33c6f0 = '<img src="' + w['escape'](this['src']) + '\x22' + ('\x20alt=\x22' + w['escape'](this['alt']) + '\x22'), _0x540aea = '';
    for (var _0xbe1e93 in this['style']) this['style']['hasOwnProper' + 'ty'](_0xbe1e93) && (_0x540aea += _0x5718c9['jEkGn'](w['hyphenate'](_0xbe1e93) + ':' + this['style'][_0xbe1e93], ';'));
    return _0x540aea && (_0x33c6f0 += ' style="' + w['escape'](_0x540aea) + '\x22'), _0x33c6f0 += '\'/>', _0x33c6f0;
  }
}, nt = {
  'î': 'ı̂', 'ï': 'ı̈', 'í': 'ı́', 'ì': 'ı̀'
}, rt = class {
  constructor(_0x3cad8f, _0x3e54ec, _0x274e09, _0x47cb31, _0x15fc7b, _0x101584, _0x504f5d, _0x26ecc3) {
    this['text'] = void 0x0, this['height'] = void 0x0, this['depth'] = void 0x0, this['italic'] = void 0x0, this['skew'] = void 0x0, this['width'] = void 0x0, this['maxFontSize'] = void 0x0, this['classes'] = void 0x0, this['style'] = void 0x0, this['text'] = _0x3cad8f, this['height'] = _0x3e54ec || 0x0, this['depth'] = _0x274e09 || 0x0, this['italic'] = _0x47cb31 || 0x0, this['skew'] = _0x15fc7b || 0x0, this['width'] = _0x101584 || 0x0, this['classes'] = _0x504f5d || [], this['style'] = _0x26ecc3 || {}, this['maxFontSize'] = 0x0;
    var _0x11b93b = ve(this['text']['charCodeAt'](0x0));
    _0x11b93b && this['classes']['push'](_0x11b93b + '_fallback'), /[îïíì]/['test'](this['text']) && (this['text'] = nt[this['text']]);
  }
  ['hasClass'](_0x484a86) {
    return w['contains'](this['classes'], _0x484a86);
  }
  ['toNode']() {
    var _0x305d15 = document['createTextNo' + 'de'](this['text']), _0x4720c7 = null;
    for (var _0x55398e in(this['italic'] > 0x0 && (_0x4720c7 = document['createElemen' + 't']('span'), _0x4720c7['style']['marginRight'] = A(this['italic'])), this['classes']['length'] > 0x0 && (_0x4720c7 ||= document['createElemen' + 't']('span'), _0x4720c7['className'] = Je(this['classes'])), this['style'])) this['style']['hasOwnProper' + 'ty'](_0x55398e) && (_0x4720c7 ||= document['createElemen' + 't']('span'), _0x4720c7['style'][_0x55398e] = this['style'][_0x55398e]);
    return _0x4720c7 ? (_0x4720c7['appendChild'](_0x305d15), _0x4720c7): _0x305d15;
  }
  ['toMarkup']() {
    var _0x48edec = {
      'fEqPZ': function(_0x51dfcf, _0x4a24dd) {
        return _0x51dfcf + _0x4a24dd;
      }
    }, _0x5c1425 = !0x1, _0x284ad0 = '<span';
    this['classes']['length'] && (_0x5c1425 = !0x0, _0x284ad0 += ' class="', _0x284ad0 += w['escape'](Je(this['classes'])), _0x284ad0 += '\x22');
    var _0x57b90e = '';
    for (var _0x4863cc in(this['italic'] > 0x0 && (_0x57b90e += 'margin-right' + ':' + this['italic'] + 'em;'), this['style'])) this['style']['hasOwnProper' + 'ty'](_0x4863cc) && (_0x57b90e += w['hyphenate'](_0x4863cc) + ':' + this['style'][_0x4863cc] + ';');
    _0x57b90e && (_0x5c1425 = !0x0, _0x284ad0 += _0x48edec['fEqPZ'](' style="', w['escape'](_0x57b90e)) + '\x22');
    var _0x4058e0 = w['escape'](this['text']);
    return _0x5c1425 ? (_0x284ad0 += '>', _0x284ad0 += _0x4058e0, _0x284ad0 += '</span>', _0x284ad0): _0x4058e0;
  }
}, it = class {
  constructor(_0x5b0796, _0x4d81aa) {
    this['children'] = void 0x0, this['attributes'] = void 0x0, this['children'] = _0x5b0796 || [], this['attributes'] = _0x4d81aa || {};
  }
  ['toNode']() {
    var _0x56c2cb = document['createElemen' + 'tNS']('http://www.w' + '3.org/2000/s' + 'vg', 'svg');
    for (var _0xb96870 in this['attributes']) Object['prototype']['hasOwnProper' + 'ty']['call'](this['attributes'], _0xb96870) && _0x56c2cb['setAttribute'](_0xb96870, this['attributes'][_0xb96870]);
    for (var _0x336281 = 0x0; _0x336281 < this['children']['length']; _0x336281++) _0x56c2cb['appendChild'](this['children'][_0x336281]['toNode']());
    return _0x56c2cb;
  }
  ['toMarkup']() {
    var _0x50cd1c = {
      'Tcjyf': function(_0x482dda, _0x608a53) {
        return _0x482dda + _0x608a53;
      }, 'tplwd': function(_0x1034f0, _0x4925ca) {
        return _0x1034f0 + _0x4925ca;
      }
    }, _0x1a42bf = '<svg\x20xmlns=\x22' + 'http://www.w' + '3.org/2000/s' + 'vg\x22';
    for (var _0x432bb3 in this['attributes']) Object['prototype']['hasOwnProper' + 'ty']['call'](this['attributes'], _0x432bb3) && (_0x1a42bf += _0x50cd1c['Tcjyf'](_0x50cd1c['tplwd']('\x20', _0x432bb3) + '=\x22' + w['escape'](this['attributes'][_0x432bb3]), '\x22'));
    _0x1a42bf += '>';
    for (var _0x4943c3 = 0x0; _0x4943c3 < this['children']['length']; _0x4943c3++) _0x1a42bf += this['children'][_0x4943c3]['toMarkup']();
    return _0x1a42bf += '</svg>', _0x1a42bf;
  }
}, at = class {
  constructor(_0x2350ec, _0x3851e4) {
    this['pathName'] = void 0x0, this['alternate'] = void 0x0, this['pathName'] = _0x2350ec, this['alternate'] = _0x3851e4;
  }
  ['toNode']() {
    var _0x3f2ca4 = document['createElemen' + 'tNS']('http://www.w' + '3.org/2000/s' + 'vg', 'path');
    return this['alternate'] ? _0x3f2ca4['setAttribute']('d', this['alternate']): _0x3f2ca4['setAttribute']('d', je[this['pathName']]), _0x3f2ca4;
  }
  ['toMarkup']() {
    return this['alternate'] ? '<path\x20d=\x22' + w['escape'](this['alternate']) + '"/>': '<path d="' + w['escape'](je[this['pathName']]) + '\x22/>';
  }
}, ot = class {
  constructor(_0x1d98fe) {
    this['attributes'] = void 0x0, this['attributes'] = _0x1d98fe || {};
  }
  ['toNode']() {
    var _0xb79f56 = document['createElemen' + 'tNS']('http://www.w' + '3.org/2000/s' + 'vg', 'line');
    for (var _0x1dcb48 in this['attributes']) Object['prototype']['hasOwnProper' + 'ty']['call'](this['attributes'], _0x1dcb48) && _0xb79f56['setAttribute'](_0x1dcb48, this['attributes'][_0x1dcb48]);
    return _0xb79f56;
  }
  ['toMarkup']() {
    var _0xa0736d = '<line';
    for (var _0x226891 in this['attributes']) Object['prototype']['hasOwnProper' + 'ty']['call'](this['attributes'], _0x226891) && (_0xa0736d += '\x20' + _0x226891 + '=\x22' + w['escape'](this['attributes'][_0x226891]) + '\x22');
    return _0xa0736d += '/>', _0xa0736d;
  }
};
function st(_0x3aae8b) {
  var _0x288287 = {
    'cSlcz': function(_0x291d76, _0x23f1c8) {
      return _0x291d76(_0x23f1c8);
    }
  };
  if (_0x3aae8b instanceof rt) return _0x3aae8b;
  throw Error('Expected\x20sym' + 'bolNode\x20but\x20' + 'got\x20' + _0x288287['cSlcz'](String, _0x3aae8b) + '.');
}
function ct(_0x4f4cd0) {
  var _0x5a8036 = {
    'kRCHI': function(_0x59e11b, _0x4852c8) {
      return _0x59e11b + _0x4852c8;
    }
  };
  if (_0x4f4cd0 instanceof $e) return _0x4f4cd0;
  throw Error(_0x5a8036['kRCHI']('Expected spa' + 'n<HtmlDomNod' + 'e>\x20but\x20got\x20' + String(_0x4f4cd0), '.'));
}
var lt = {
  'bin': 0x1, 'close': 0x1, 'inner': 0x1, 'open': 0x1, 'punct': 0x1, 'rel': 0x1
}, ut = {
  'accent-token': 0x1, 'mathord': 0x1, 'op-token': 0x1, 'spacing': 0x1, 'textord': 0x1
}, j = {
  'math': {}, 'text': {}
};
function M(_0x211311, _0x430efd, _0x353974, _0x4e71be, _0x29db82, _0x4a58ff) {
  var _0x42be7b = {
    'hBlBi': function(_0x4010d7, _0x54a368) {
      return _0x4010d7 && _0x54a368;
    }
  };
  j[_0x211311][_0x29db82] = {
    'font': _0x430efd, 'group': _0x353974, 'replace': _0x4e71be
  }, _0x42be7b['hBlBi'](_0x4a58ff, _0x4e71be) && (j[_0x211311][_0x4e71be] = j[_0x211311][_0x29db82]);
}
var N = 'math', P = 'text', F = 'main', I = 'ams', L = 'accent-token', R = 'bin', dt = 'close', ft = 'inner', z = 'mathord', pt = 'op-token', mt = 'open', ht = 'punct', B = 'rel', gt = 'spacing', V = 'textord';
M(N, F, B, '≡', '\\equiv', !0x0), M(N, F, B, '≺', '\x5cprec', !0x0), M(N, F, B, '≻', '\\succ', !0x0), M(N, F, B, '∼', '\x5csim', !0x0), M(N, F, B, '⊥', '\\perp'), M(N, F, B, '⪯', '\x5cpreceq', !0x0), M(N, F, B, '⪰', '\x5csucceq', !0x0), M(N, F, B, '≃', '\\simeq', !0x0), M(N, F, B, '∣', '\x5cmid', !0x0), M(N, F, B, '≪', '\x5cll', !0x0), M(N, F, B, '≫', '\\gg', !0x0), M(N, F, B, '≍', '\\asymp', !0x0), M(N, F, B, '∥', '\\parallel'), M(N, F, B, '⋈', '\\bowtie', !0x0), M(N, F, B, '⌣', '\\smile', !0x0), M(N, F, B, '⊑', '\\sqsubseteq', !0x0), M(N, F, B, '⊒', '\\sqsupseteq', !0x0), M(N, F, B, '≐', '\\doteq', !0x0), M(N, F, B, '⌢', '\x5cfrown', !0x0), M(N, F, B, '∋', '\\ni', !0x0), M(N, F, B, '∝', '\\propto', !0x0), M(N, F, B, '⊢', '\\vdash', !0x0), M(N, F, B, '⊣', '\x5cdashv', !0x0), M(N, F, B, '∋', '\\owns'), M(N, F, ht, '.', '\\ldotp'), M(N, F, ht, '⋅', '\x5ccdotp'), M(N, F, V, '#', '\x5c#'), M(P, F, V, '#', '\x5c#'), M(N, F, V, '&', '\x5c&'), M(P, F, V, '&', '\x5c&'), M(N, F, V, 'ℵ', '\\aleph', !0x0), M(N, F, V, '∀', '\x5cforall', !0x0), M(N, F, V, 'ℏ', '\\hbar', !0x0), M(N, F, V, '∃', '\\exists', !0x0), M(N, F, V, '∇', '\x5cnabla', !0x0), M(N, F, V, '♭', '\\flat', !0x0), M(N, F, V, 'ℓ', '\\ell', !0x0), M(N, F, V, '♮', '\\natural', !0x0), M(N, F, V, '♣', '\\clubsuit', !0x0), M(N, F, V, '℘', '\x5cwp', !0x0), M(N, F, V, '♯', '\\sharp', !0x0), M(N, F, V, '♢', '\\diamondsuit', !0x0), M(N, F, V, 'ℜ', '\x5cRe', !0x0), M(N, F, V, '♡', '\\heartsuit', !0x0), M(N, F, V, 'ℑ', '\x5cIm', !0x0), M(N, F, V, '♠', '\\spadesuit', !0x0), M(N, F, V, '§', '\x5cS', !0x0), M(P, F, V, '§', '\x5cS'), M(N, F, V, '¶', '\x5cP', !0x0), M(P, F, V, '¶', '\x5cP'), M(N, F, V, '†', '\\dag'), M(P, F, V, '†', '\\dag'), M(P, F, V, '†', '\\textdagger'), M(N, F, V, '‡', '\x5cddag'), M(P, F, V, '‡', '\\ddag'), M(P, F, V, '‡', '\\textdaggerd' + 'bl'), M(N, F, dt, '⎱', '\\rmoustache', !0x0), M(N, F, mt, '⎰', '\\lmoustache', !0x0), M(N, F, dt, '⟯', '\\rgroup', !0x0), M(N, F, mt, '⟮', '\\lgroup', !0x0), M(N, F, R, '∓', '\x5cmp', !0x0), M(N, F, R, '⊖', '\x5cominus', !0x0), M(N, F, R, '⊎', '\x5cuplus', !0x0), M(N, F, R, '⊓', '\\sqcap', !0x0), M(N, F, R, '∗', '\\ast'), M(N, F, R, '⊔', '\x5csqcup', !0x0), M(N, F, R, '◯', '\\bigcirc', !0x0), M(N, F, R, '∙', '\\bullet', !0x0), M(N, F, R, '‡', '\\ddagger'), M(N, F, R, '≀', '\\wr', !0x0), M(N, F, R, '⨿', '\x5camalg'), M(N, F, R, '&', '\\And'), M(N, F, B, '⟵', '\\longleftarr' + 'ow', !0x0), M(N, F, B, '⇐', '\\Leftarrow', !0x0), M(N, F, B, '⟸', '\\Longleftarr' + 'ow', !0x0), M(N, F, B, '⟶', '\x5clongrightar' + 'row', !0x0), M(N, F, B, '⇒', '\x5cRightarrow', !0x0), M(N, F, B, '⟹', '\\Longrightar' + 'row', !0x0), M(N, F, B, '↔', '\\leftrightar' + 'row', !0x0), M(N, F, B, '⟷', '\x5clongleftrig' + 'htarrow', !0x0), M(N, F, B, '⇔', '\\Leftrightar' + 'row', !0x0), M(N, F, B, '⟺', '\\Longleftrig' + 'htarrow', !0x0), M(N, F, B, '↦', '\x5cmapsto', !0x0), M(N, F, B, '⟼', '\\longmapsto', !0x0), M(N, F, B, '↗', '\\nearrow', !0x0), M(N, F, B, '↩', '\\hookleftarr' + 'ow', !0x0), M(N, F, B, '↪', '\x5chookrightar' + 'row', !0x0), M(N, F, B, '↘', '\\searrow', !0x0), M(N, F, B, '↼', '\\leftharpoon' + 'up', !0x0), M(N, F, B, '⇀', '\\rightharpoo' + 'nup', !0x0), M(N, F, B, '↙', '\\swarrow', !0x0), M(N, F, B, '↽', '\\leftharpoon' + 'down', !0x0), M(N, F, B, '⇁', '\\rightharpoo' + 'ndown', !0x0), M(N, F, B, '↖', '\\nwarrow', !0x0), M(N, F, B, '⇌', '\\rightleftha' + 'rpoons', !0x0), M(N, I, B, '≮', '\\nless', !0x0), M(N, I, B, '', '\x5c@nleqslant'), M(N, I, B, '', '\\@nleqq'), M(N, I, B, '⪇', '\\lneq', !0x0), M(N, I, B, '≨', '\\lneqq', !0x0), M(N, I, B, '', '\x5c@lvertneqq'), M(N, I, B, '⋦', '\\lnsim', !0x0), M(N, I, B, '⪉', '\\lnapprox', !0x0), M(N, I, B, '⊀', '\x5cnprec', !0x0), M(N, I, B, '⋠', '\x5cnpreceq', !0x0), M(N, I, B, '⋨', '\\precnsim', !0x0), M(N, I, B, '⪹', '\\precnapprox', !0x0), M(N, I, B, '≁', '\x5cnsim', !0x0), M(N, I, B, '', '\\@nshortmid'), M(N, I, B, '∤', '\\nmid', !0x0), M(N, I, B, '⊬', '\\nvdash', !0x0), M(N, I, B, '⊭', '\\nvDash', !0x0), M(N, I, B, '⋪', '\x5cntrianglele' + 'ft'), M(N, I, B, '⋬', '\\ntrianglele' + 'fteq', !0x0), M(N, I, B, '⊊', '\x5csubsetneq', !0x0), M(N, I, B, '', '\x5c@varsubsetn' + 'eq'), M(N, I, B, '⫋', '\x5csubsetneqq', !0x0), M(N, I, B, '', '\x5c@varsubsetn' + 'eqq'), M(N, I, B, '≯', '\\ngtr', !0x0), M(N, I, B, '', '\\@ngeqslant'), M(N, I, B, '', '\\@ngeqq'), M(N, I, B, '⪈', '\x5cgneq', !0x0), M(N, I, B, '≩', '\\gneqq', !0x0), M(N, I, B, '', '\x5c@gvertneqq'), M(N, I, B, '⋧', '\x5cgnsim', !0x0), M(N, I, B, '⪊', '\x5cgnapprox', !0x0), M(N, I, B, '⊁', '\x5cnsucc', !0x0), M(N, I, B, '⋡', '\x5cnsucceq', !0x0), M(N, I, B, '⋩', '\\succnsim', !0x0), M(N, I, B, '⪺', '\\succnapprox', !0x0), M(N, I, B, '≆', '\\ncong', !0x0), M(N, I, B, '', '\x5c@nshortpara' + 'llel'), M(N, I, B, '∦', '\\nparallel', !0x0), M(N, I, B, '⊯', '\x5cnVDash', !0x0), M(N, I, B, '⋫', '\x5cntriangleri' + 'ght'), M(N, I, B, '⋭', '\\ntriangleri' + 'ghteq', !0x0), M(N, I, B, '', '\\@nsupseteqq'), M(N, I, B, '⊋', '\\supsetneq', !0x0), M(N, I, B, '', '\\@varsupsetn' + 'eq'), M(N, I, B, '⫌', '\x5csupsetneqq', !0x0), M(N, I, B, '', '\x5c@varsupsetn' + 'eqq'), M(N, I, B, '⊮', '\x5cnVdash', !0x0), M(N, I, B, '⪵', '\x5cprecneqq', !0x0), M(N, I, B, '⪶', '\\succneqq', !0x0), M(N, I, B, '', '\\@nsubseteqq'), M(N, I, R, '⊴', '\x5cunlhd'), M(N, I, R, '⊵', '\x5cunrhd'), M(N, I, B, '↚', '\x5cnleftarrow', !0x0), M(N, I, B, '↛', '\\nrightarrow', !0x0), M(N, I, B, '⇍', '\\nLeftarrow', !0x0), M(N, I, B, '⇏', '\\nRightarrow', !0x0), M(N, I, B, '↮', '\\nleftrighta' + 'rrow', !0x0), M(N, I, B, '⇎', '\x5cnLeftrighta' + 'rrow', !0x0), M(N, I, B, '△', '\x5cvartriangle'), M(N, I, V, 'ℏ', '\\hslash'), M(N, I, V, '▽', '\x5ctriangledow' + 'n'), M(N, I, V, '◊', '\x5clozenge'), M(N, I, V, 'Ⓢ', '\\circledS'), M(N, I, V, '®', '\\circledR'), M(P, I, V, '®', '\x5ccircledR'), M(N, I, V, '∡', '\\measuredang' + 'le', !0x0), M(N, I, V, '∄', '\x5cnexists'), M(N, I, V, '℧', '\x5cmho'), M(N, I, V, 'Ⅎ', '\x5cFinv', !0x0), M(N, I, V, '⅁', '\x5cGame', !0x0), M(N, I, V, '‵', '\\backprime'), M(N, I, V, '▲', '\\blacktriang' + 'le'), M(N, I, V, '▼', '\\blacktriang' + 'ledown'), M(N, I, V, '■', '\\blacksquare'), M(N, I, V, '⧫', '\\blacklozeng' + 'e'), M(N, I, V, '★', '\\bigstar'), M(N, I, V, '∢', '\\sphericalan' + 'gle', !0x0), M(N, I, V, '∁', '\\complement', !0x0), M(N, I, V, 'ð', '\x5ceth', !0x0), M(P, F, V, 'ð', 'ð'), M(N, I, V, '╱', '\x5cdiagup'), M(N, I, V, '╲', '\x5cdiagdown'), M(N, I, V, '□', '\\square'), M(N, I, V, '□', '\x5cBox'), M(N, I, V, '◊', '\\Diamond'), M(N, I, V, '¥', '\\yen', !0x0), M(P, I, V, '¥', '\x5cyen', !0x0), M(N, I, V, '✓', '\x5ccheckmark', !0x0), M(P, I, V, '✓', '\x5ccheckmark'), M(N, I, V, 'ℶ', '\x5cbeth', !0x0), M(N, I, V, 'ℸ', '\\daleth', !0x0), M(N, I, V, 'ℷ', '\\gimel', !0x0), M(N, I, V, 'ϝ', '\\digamma', !0x0), M(N, I, V, 'ϰ', '\\varkappa'), M(N, I, mt, '┌', '\\@ulcorner', !0x0), M(N, I, dt, '┐', '\\@urcorner', !0x0), M(N, I, mt, '└', '\x5c@llcorner', !0x0), M(N, I, dt, '┘', '\\@lrcorner', !0x0), M(N, I, B, '≦', '\\leqq', !0x0), M(N, I, B, '⩽', '\\leqslant', !0x0), M(N, I, B, '⪕', '\\eqslantless', !0x0), M(N, I, B, '≲', '\\lesssim', !0x0), M(N, I, B, '⪅', '\\lessapprox', !0x0), M(N, I, B, '≊', '\\approxeq', !0x0), M(N, I, R, '⋖', '\x5clessdot'), M(N, I, B, '⋘', '\\lll', !0x0), M(N, I, B, '≶', '\x5clessgtr', !0x0), M(N, I, B, '⋚', '\x5clesseqgtr', !0x0), M(N, I, B, '⪋', '\\lesseqqgtr', !0x0), M(N, I, B, '≑', '\x5cdoteqdot'), M(N, I, B, '≓', '\x5crisingdotse' + 'q', !0x0), M(N, I, B, '≒', '\x5cfallingdots' + 'eq', !0x0), M(N, I, B, '∽', '\x5cbacksim', !0x0), M(N, I, B, '⋍', '\x5cbacksimeq', !0x0), M(N, I, B, '⫅', '\x5csubseteqq', !0x0), M(N, I, B, '⋐', '\x5cSubset', !0x0), M(N, I, B, '⊏', '\\sqsubset', !0x0), M(N, I, B, '≼', '\\preccurlyeq', !0x0), M(N, I, B, '⋞', '\\curlyeqprec', !0x0), M(N, I, B, '≾', '\x5cprecsim', !0x0), M(N, I, B, '⪷', '\\precapprox', !0x0), M(N, I, B, '⊲', '\x5cvartriangle' + 'left'), M(N, I, B, '⊴', '\\trianglelef' + 'teq'), M(N, I, B, '⊨', '\\vDash', !0x0), M(N, I, B, '⊪', '\x5cVvdash', !0x0), M(N, I, B, '⌣', '\x5csmallsmile'), M(N, I, B, '⌢', '\\smallfrown'), M(N, I, B, '≏', '\x5cbumpeq', !0x0), M(N, I, B, '≎', '\\Bumpeq', !0x0), M(N, I, B, '≧', '\\geqq', !0x0), M(N, I, B, '⩾', '\x5cgeqslant', !0x0), M(N, I, B, '⪖', '\\eqslantgtr', !0x0), M(N, I, B, '≳', '\\gtrsim', !0x0), M(N, I, B, '⪆', '\\gtrapprox', !0x0), M(N, I, R, '⋗', '\x5cgtrdot'), M(N, I, B, '⋙', '\\ggg', !0x0), M(N, I, B, '≷', '\x5cgtrless', !0x0), M(N, I, B, '⋛', '\\gtreqless', !0x0), M(N, I, B, '⪌', '\x5cgtreqqless', !0x0), M(N, I, B, '≖', '\\eqcirc', !0x0), M(N, I, B, '≗', '\x5ccirceq', !0x0), M(N, I, B, '≜', '\x5ctriangleq', !0x0), M(N, I, B, '∼', '\\thicksim'), M(N, I, B, '≈', '\\thickapprox'), M(N, I, B, '⫆', '\x5csupseteqq', !0x0), M(N, I, B, '⋑', '\\Supset', !0x0), M(N, I, B, '⊐', '\x5csqsupset', !0x0), M(N, I, B, '≽', '\x5csucccurlyeq', !0x0), M(N, I, B, '⋟', '\\curlyeqsucc', !0x0), M(N, I, B, '≿', '\\succsim', !0x0), M(N, I, B, '⪸', '\\succapprox', !0x0), M(N, I, B, '⊳', '\\vartriangle' + 'right'), M(N, I, B, '⊵', '\\trianglerig' + 'hteq'), M(N, I, B, '⊩', '\\Vdash', !0x0), M(N, I, B, '∣', '\\shortmid'), M(N, I, B, '∥', '\x5cshortparall' + 'el'), M(N, I, B, '≬', '\\between', !0x0), M(N, I, B, '⋔', '\\pitchfork', !0x0), M(N, I, B, '∝', '\\varpropto'), M(N, I, B, '◀', '\\blacktriang' + 'leleft'), M(N, I, B, '∴', '\\therefore', !0x0), M(N, I, B, '∍', '\\backepsilon'), M(N, I, B, '▶', '\x5cblacktriang' + 'leright'), M(N, I, B, '∵', '\\because', !0x0), M(N, I, B, '⋘', '\\llless'), M(N, I, B, '⋙', '\x5cgggtr'), M(N, I, R, '⊲', '\\lhd'), M(N, I, R, '⊳', '\x5crhd'), M(N, I, B, '≂', '\\eqsim', !0x0), M(N, F, B, '⋈', '\\Join'), M(N, I, B, '≑', '\\Doteq', !0x0), M(N, I, R, '∔', '\\dotplus', !0x0), M(N, I, R, '∖', '\\smallsetmin' + 'us'), M(N, I, R, '⋒', '\\Cap', !0x0), M(N, I, R, '⋓', '\\Cup', !0x0), M(N, I, R, '⩞', '\\doublebarwe' + 'dge', !0x0), M(N, I, R, '⊟', '\\boxminus', !0x0), M(N, I, R, '⊞', '\\boxplus', !0x0), M(N, I, R, '⋇', '\\divideontim' + 'es', !0x0), M(N, I, R, '⋉', '\\ltimes', !0x0), M(N, I, R, '⋊', '\x5crtimes', !0x0), M(N, I, R, '⋋', '\\leftthreeti' + 'mes', !0x0), M(N, I, R, '⋌', '\\rightthreet' + 'imes', !0x0), M(N, I, R, '⋏', '\x5ccurlywedge', !0x0), M(N, I, R, '⋎', '\\curlyvee', !0x0), M(N, I, R, '⊝', '\\circleddash', !0x0), M(N, I, R, '⊛', '\x5ccircledast', !0x0), M(N, I, R, '⋅', '\\centerdot'), M(N, I, R, '⊺', '\\intercal', !0x0), M(N, I, R, '⋒', '\\doublecap'), M(N, I, R, '⋓', '\\doublecup'), M(N, I, R, '⊠', '\\boxtimes', !0x0), M(N, I, B, '⇢', '\\dashrightar' + 'row', !0x0), M(N, I, B, '⇠', '\\dashleftarr' + 'ow', !0x0), M(N, I, B, '⇇', '\x5cleftleftarr' + 'ows', !0x0), M(N, I, B, '⇆', '\x5cleftrightar' + 'rows', !0x0), M(N, I, B, '⇚', '\\Lleftarrow', !0x0), M(N, I, B, '↞', '\\twoheadleft' + 'arrow', !0x0), M(N, I, B, '↢', '\\leftarrowta' + 'il', !0x0), M(N, I, B, '↫', '\\looparrowle' + 'ft', !0x0), M(N, I, B, '⇋', '\x5cleftrightha' + 'rpoons', !0x0), M(N, I, B, '↶', '\\curvearrowl' + 'eft', !0x0), M(N, I, B, '↺', '\x5ccirclearrow' + 'left', !0x0), M(N, I, B, '↰', '\x5cLsh', !0x0), M(N, I, B, '⇈', '\\upuparrows', !0x0), M(N, I, B, '↿', '\\upharpoonle' + 'ft', !0x0), M(N, I, B, '⇃', '\\downharpoon' + 'left', !0x0), M(N, F, B, '⊶', '\\origof', !0x0), M(N, F, B, '⊷', '\x5cimageof', !0x0), M(N, I, B, '⊸', '\\multimap', !0x0), M(N, I, B, '↭', '\x5cleftrightsq' + 'uigarrow', !0x0), M(N, I, B, '⇉', '\\rightrighta' + 'rrows', !0x0), M(N, I, B, '⇄', '\\rightleftar' + 'rows', !0x0), M(N, I, B, '↠', '\x5ctwoheadrigh' + 'tarrow', !0x0), M(N, I, B, '↣', '\\rightarrowt' + 'ail', !0x0), M(N, I, B, '↬', '\\looparrowri' + 'ght', !0x0), M(N, I, B, '↷', '\\curvearrowr' + 'ight', !0x0), M(N, I, B, '↻', '\\circlearrow' + 'right', !0x0), M(N, I, B, '↱', '\\Rsh', !0x0), M(N, I, B, '⇊', '\\downdownarr' + 'ows', !0x0), M(N, I, B, '↾', '\x5cupharpoonri' + 'ght', !0x0), M(N, I, B, '⇂', '\\downharpoon' + 'right', !0x0), M(N, I, B, '⇝', '\x5crightsquiga' + 'rrow', !0x0), M(N, I, B, '⇝', '\\leadsto'), M(N, I, B, '⇛', '\\Rrightarrow', !0x0), M(N, I, B, '↾', '\\restriction'), M(N, F, V, '‘', '`'), M(N, F, V, '$', '\x5c$'), M(P, F, V, '$', '\x5c$'), M(P, F, V, '$', '\\textdollar'), M(N, F, V, '%', '\x5c%'), M(P, F, V, '%', '\x5c%'), M(N, F, V, '_', '\x5c_'), M(P, F, V, '_', '\x5c_'), M(P, F, V, '_', '\\textundersc' + 'ore'), M(N, F, V, '∠', '\\angle', !0x0), M(N, F, V, '∞', '\\infty', !0x0), M(N, F, V, '′', '\x5cprime'), M(N, F, V, '△', '\\triangle'), M(N, F, V, 'Γ', '\x5cGamma', !0x0), M(N, F, V, 'Δ', '\\Delta', !0x0), M(N, F, V, 'Θ', '\x5cTheta', !0x0), M(N, F, V, 'Λ', '\\Lambda', !0x0), M(N, F, V, 'Ξ', '\x5cXi', !0x0), M(N, F, V, 'Π', '\\Pi', !0x0), M(N, F, V, 'Σ', '\\Sigma', !0x0), M(N, F, V, 'Υ', '\\Upsilon', !0x0), M(N, F, V, 'Φ', '\x5cPhi', !0x0), M(N, F, V, 'Ψ', '\\Psi', !0x0), M(N, F, V, 'Ω', '\\Omega', !0x0), M(N, F, V, 'A', 'Α'), M(N, F, V, 'B', 'Β'), M(N, F, V, 'E', 'Ε'), M(N, F, V, 'Z', 'Ζ'), M(N, F, V, 'H', 'Η'), M(N, F, V, 'I', 'Ι'), M(N, F, V, 'K', 'Κ'), M(N, F, V, 'M', 'Μ'), M(N, F, V, 'N', 'Ν'), M(N, F, V, 'O', 'Ο'), M(N, F, V, 'P', 'Ρ'), M(N, F, V, 'T', 'Τ'), M(N, F, V, 'X', 'Χ'), M(N, F, V, '¬', '\x5cneg', !0x0), M(N, F, V, '¬', '\\lnot'), M(N, F, V, '⊤', '\x5ctop'), M(N, F, V, '⊥', '\x5cbot'), M(N, F, V, '∅', '\\emptyset'), M(N, I, V, '∅', '\\varnothing'), M(N, F, z, 'α', '\x5calpha', !0x0), M(N, F, z, 'β', '\x5cbeta', !0x0), M(N, F, z, 'γ', '\\gamma', !0x0), M(N, F, z, 'δ', '\\delta', !0x0), M(N, F, z, 'ϵ', '\\epsilon', !0x0), M(N, F, z, 'ζ', '\x5czeta', !0x0), M(N, F, z, 'η', '\\eta', !0x0), M(N, F, z, 'θ', '\\theta', !0x0), M(N, F, z, 'ι', '\\iota', !0x0), M(N, F, z, 'κ', '\x5ckappa', !0x0), M(N, F, z, 'λ', '\\lambda', !0x0), M(N, F, z, 'μ', '\\mu', !0x0), M(N, F, z, 'ν', '\\nu', !0x0), M(N, F, z, 'ξ', '\x5cxi', !0x0), M(N, F, z, 'ο', '\x5comicron', !0x0), M(N, F, z, 'π', '\\pi', !0x0), M(N, F, z, 'ρ', '\x5crho', !0x0), M(N, F, z, 'σ', '\\sigma', !0x0), M(N, F, z, 'τ', '\\tau', !0x0), M(N, F, z, 'υ', '\x5cupsilon', !0x0), M(N, F, z, 'ϕ', '\\phi', !0x0), M(N, F, z, 'χ', '\\chi', !0x0), M(N, F, z, 'ψ', '\\psi', !0x0), M(N, F, z, 'ω', '\\omega', !0x0), M(N, F, z, 'ε', '\x5cvarepsilon', !0x0), M(N, F, z, 'ϑ', '\\vartheta', !0x0), M(N, F, z, 'ϖ', '\x5cvarpi', !0x0), M(N, F, z, 'ϱ', '\x5cvarrho', !0x0), M(N, F, z, 'ς', '\\varsigma', !0x0), M(N, F, z, 'φ', '\\varphi', !0x0), M(N, F, R, '∗', '*', !0x0), M(N, F, R, '+', '+'), M(N, F, R, '−', '-', !0x0), M(N, F, R, '⋅', '\\cdot', !0x0), M(N, F, R, '∘', '\\circ', !0x0), M(N, F, R, '÷', '\x5cdiv', !0x0), M(N, F, R, '±', '\\pm', !0x0), M(N, F, R, '×', '\\times', !0x0), M(N, F, R, '∩', '\x5ccap', !0x0), M(N, F, R, '∪', '\x5ccup', !0x0), M(N, F, R, '∖', '\\setminus', !0x0), M(N, F, R, '∧', '\\land'), M(N, F, R, '∨', '\\lor'), M(N, F, R, '∧', '\\wedge', !0x0), M(N, F, R, '∨', '\\vee', !0x0), M(N, F, V, '√', '\x5csurd'), M(N, F, mt, '⟨', '\\langle', !0x0), M(N, F, mt, '∣', '\\lvert'), M(N, F, mt, '∥', '\\lVert'), M(N, F, dt, '?', '?'), M(N, F, dt, '!', '!'), M(N, F, dt, '⟩', '\\rangle', !0x0), M(N, F, dt, '∣', '\\rvert'), M(N, F, dt, '∥', '\\rVert'), M(N, F, B, '=', '='), M(N, F, B, ':', ':'), M(N, F, B, '≈', '\\approx', !0x0), M(N, F, B, '≅', '\x5ccong', !0x0), M(N, F, B, '≥', '\x5cge'), M(N, F, B, '≥', '\\geq', !0x0), M(N, F, B, '←', '\x5cgets'), M(N, F, B, '>', '\\gt', !0x0), M(N, F, B, '∈', '\\in', !0x0), M(N, F, B, '', '\\@not'), M(N, F, B, '⊂', '\\subset', !0x0), M(N, F, B, '⊃', '\\supset', !0x0), M(N, F, B, '⊆', '\x5csubseteq', !0x0), M(N, F, B, '⊇', '\x5csupseteq', !0x0), M(N, I, B, '⊈', '\x5cnsubseteq', !0x0), M(N, I, B, '⊉', '\\nsupseteq', !0x0), M(N, F, B, '⊨', '\x5cmodels'), M(N, F, B, '←', '\\leftarrow', !0x0), M(N, F, B, '≤', '\x5cle'), M(N, F, B, '≤', '\\leq', !0x0), M(N, F, B, '<', '\\lt', !0x0), M(N, F, B, '→', '\\rightarrow', !0x0), M(N, F, B, '→', '\\to'), M(N, I, B, '≱', '\\ngeq', !0x0), M(N, I, B, '≰', '\\nleq', !0x0), M(N, F, gt, '\u00a0', '\x5c\x20'), M(N, F, gt, '\u00a0', '\\space'), M(N, F, gt, '\u00a0', '\x5cnobreakspac' + 'e'), M(P, F, gt, '\u00a0', '\x5c\x20'), M(P, F, gt, '\u00a0', '\x20'), M(P, F, gt, '\u00a0', '\\space'), M(P, F, gt, '\u00a0', '\\nobreakspac' + 'e'), M(N, F, gt, null, '\x5cnobreak'), M(N, F, gt, null, '\\allowbreak'), M(N, F, ht, ',', ','), M(N, F, ht, ';', ';'), M(N, I, R, '⊼', '\\barwedge', !0x0), M(N, I, R, '⊻', '\\veebar', !0x0), M(N, F, R, '⊙', '\x5codot', !0x0), M(N, F, R, '⊕', '\x5coplus', !0x0), M(N, F, R, '⊗', '\x5cotimes', !0x0), M(N, F, V, '∂', '\\partial', !0x0), M(N, F, R, '⊘', '\x5coslash', !0x0), M(N, I, R, '⊚', '\\circledcirc', !0x0), M(N, I, R, '⊡', '\x5cboxdot', !0x0), M(N, F, R, '△', '\\bigtriangle' + 'up'), M(N, F, R, '▽', '\\bigtriangle' + 'down'), M(N, F, R, '†', '\\dagger'), M(N, F, R, '⋄', '\\diamond'), M(N, F, R, '⋆', '\\star'), M(N, F, R, '◃', '\x5ctrianglelef' + 't'), M(N, F, R, '▹', '\\trianglerig' + 'ht'), M(N, F, mt, '{', '\x5c{'), M(P, F, V, '{', '\x5c{'), M(P, F, V, '{', '\\textbracele' + 'ft'), M(N, F, dt, '}', '\x5c}'), M(P, F, V, '}', '\x5c}'), M(P, F, V, '}', '\\textbraceri' + 'ght'), M(N, F, mt, '{', '\x5clbrace'), M(N, F, dt, '}', '\\rbrace'), M(N, F, mt, '[', '\\lbrack', !0x0), M(P, F, V, '[', '\\lbrack', !0x0), M(N, F, dt, ']', '\\rbrack', !0x0), M(P, F, V, ']', '\x5crbrack', !0x0), M(N, F, mt, '(', '\\lparen', !0x0), M(N, F, dt, ')', '\\rparen', !0x0), M(P, F, V, '<', '\\textless', !0x0), M(P, F, V, '>', '\x5ctextgreater', !0x0), M(N, F, mt, '⌊', '\\lfloor', !0x0), M(N, F, dt, '⌋', '\\rfloor', !0x0), M(N, F, mt, '⌈', '\x5clceil', !0x0), M(N, F, dt, '⌉', '\\rceil', !0x0), M(N, F, V, '\x5c', '\\backslash'), M(N, F, V, '∣', '|'), M(N, F, V, '∣', '\x5cvert'), M(P, F, V, '|', '\x5ctextbar', !0x0), M(N, F, V, '∥', '\x5c|'), M(N, F, V, '∥', '\x5cVert'), M(P, F, V, '∥', '\x5ctextbardbl'), M(P, F, V, '~', '\\textasciiti' + 'lde'), M(P, F, V, '\x5c', '\\textbacksla' + 'sh'), M(P, F, V, '^', '\x5ctextasciici' + 'rcum'), M(N, F, B, '↑', '\\uparrow', !0x0), M(N, F, B, '⇑', '\\Uparrow', !0x0), M(N, F, B, '↓', '\\downarrow', !0x0), M(N, F, B, '⇓', '\\Downarrow', !0x0), M(N, F, B, '↕', '\\updownarrow', !0x0), M(N, F, B, '⇕', '\\Updownarrow', !0x0), M(N, F, pt, '∐', '\\coprod'), M(N, F, pt, '⋁', '\\bigvee'), M(N, F, pt, '⋀', '\\bigwedge'), M(N, F, pt, '⨄', '\\biguplus'), M(N, F, pt, '⋂', '\x5cbigcap'), M(N, F, pt, '⋃', '\\bigcup'), M(N, F, pt, '∫', '\\int'), M(N, F, pt, '∫', '\\intop'), M(N, F, pt, '∬', '\x5ciint'), M(N, F, pt, '∭', '\x5ciiint'), M(N, F, pt, '∏', '\x5cprod'), M(N, F, pt, '∑', '\x5csum'), M(N, F, pt, '⨂', '\x5cbigotimes'), M(N, F, pt, '⨁', '\\bigoplus'), M(N, F, pt, '⨀', '\x5cbigodot'), M(N, F, pt, '∮', '\x5coint'), M(N, F, pt, '∯', '\\oiint'), M(N, F, pt, '∰', '\x5coiiint'), M(N, F, pt, '⨆', '\\bigsqcup'), M(N, F, pt, '∫', '\\smallint'), M(P, F, ft, '…', '\\textellipsi' + 's'), M(N, F, ft, '…', '\\mathellipsi' + 's'), M(P, F, ft, '…', '\\ldots', !0x0), M(N, F, ft, '…', '\\ldots', !0x0), M(N, F, ft, '⋯', '\\@cdots', !0x0), M(N, F, ft, '⋱', '\x5cddots', !0x0), M(N, F, V, '⋮', '\\varvdots'), M(P, F, V, '⋮', '\\varvdots'), M(N, F, L, 'ˊ', '\x5cacute'), M(N, F, L, 'ˋ', '\\grave'), M(N, F, L, '¨', '\\ddot'), M(N, F, L, '~', '\\tilde'), M(N, F, L, 'ˉ', '\\bar'), M(N, F, L, '˘', '\\breve'), M(N, F, L, 'ˇ', '\\check'), M(N, F, L, '^', '\\hat'), M(N, F, L, '⃗', '\\vec'), M(N, F, L, '˙', '\\dot'), M(N, F, L, '˚', '\\mathring'), M(N, F, z, '', '\\@imath'), M(N, F, z, '', '\\@jmath'), M(N, F, V, 'ı', 'ı'), M(N, F, V, 'ȷ', 'ȷ'), M(P, F, V, 'ı', '\x5ci', !0x0), M(P, F, V, 'ȷ', '\x5cj', !0x0), M(P, F, V, 'ß', '\x5css', !0x0), M(P, F, V, 'æ', '\\ae', !0x0), M(P, F, V, 'œ', '\\oe', !0x0), M(P, F, V, 'ø', '\x5co', !0x0), M(P, F, V, 'Æ', '\\AE', !0x0), M(P, F, V, 'Œ', '\\OE', !0x0), M(P, F, V, 'Ø', '\x5cO', !0x0), M(P, F, L, 'ˊ', '\x5c\x27'), M(P, F, L, 'ˋ', '\x5c`'), M(P, F, L, 'ˆ', '\x5c^'), M(P, F, L, '˜', '\x5c~'), M(P, F, L, 'ˉ', '\x5c='), M(P, F, L, '˘', '\x5cu'), M(P, F, L, '˙', '\x5c.'), M(P, F, L, '¸', '\x5cc'), M(P, F, L, '˚', '\x5cr'), M(P, F, L, 'ˇ', '\x5cv'), M(P, F, L, '¨', '\x5c\x22'), M(P, F, L, '˝', '\x5cH'), M(P, F, L, '◯', '\\textcircled');
var _t = {
  '--': !0x0, '---': !0x0, '``': !0x0, '\x27\x27': !0x0
};
M(P, F, V, '–', '--', !0x0), M(P, F, V, '–', '\\textendash'), M(P, F, V, '—', '---', !0x0), M(P, F, V, '—', '\\textemdash'), M(P, F, V, '‘', '`', !0x0), M(P, F, V, '‘', '\x5ctextquotele' + 'ft'), M(P, F, V, '’', '\x27', !0x0), M(P, F, V, '’', '\\textquoteri' + 'ght'), M(P, F, V, '“', '``', !0x0), M(P, F, V, '“', '\x5ctextquotedb' + 'lleft'), M(P, F, V, '”', '\x27\x27', !0x0), M(P, F, V, '”', '\\textquotedb' + 'lright'), M(N, F, V, '°', '\x5cdegree', !0x0), M(P, F, V, '°', '\\degree'), M(P, F, V, '°', '\x5ctextdegree', !0x0), M(N, F, V, '£', '\\pounds'), M(N, F, V, '£', '\x5cmathsterlin' + 'g', !0x0), M(P, F, V, '£', '\x5cpounds'), M(P, F, V, '£', '\\textsterlin' + 'g', !0x0), M(N, I, V, '✠', '\x5cmaltese'), M(P, I, V, '✠', '\\maltese');
for (var vt = '0123456789/@' + '.\x22', yt = 0x0; yt < vt['length']; yt++) {
  var bt = vt['charAt'](yt);
  M(N, F, V, bt, bt);
}
for (var xt = '0123456789!@' + '*()-=+";:?/.' + ',', St = 0x0; St < xt['length']; St++) {
  var Ct = xt['charAt'](St);
  M(P, F, V, Ct, Ct);
}
for (var wt = 'ABCDEFGHIJKL' + 'MNOPQRSTUVWX' + 'YZabcdefghij' + 'klmnopqrstuv' + 'wxyz', Tt = 0x0; Tt < wt['length']; Tt++) {
  var Et = wt['charAt'](Tt);
  M(N, F, z, Et, Et), M(P, F, V, Et, Et);
}
M(N, I, V, 'C', 'ℂ'), M(P, I, V, 'C', 'ℂ'), M(N, I, V, 'H', 'ℍ'), M(P, I, V, 'H', 'ℍ'), M(N, I, V, 'N', 'ℕ'), M(P, I, V, 'N', 'ℕ'), M(N, I, V, 'P', 'ℙ'), M(P, I, V, 'P', 'ℙ'), M(N, I, V, 'Q', 'ℚ'), M(P, I, V, 'Q', 'ℚ'), M(N, I, V, 'R', 'ℝ'), M(P, I, V, 'R', 'ℝ'), M(N, I, V, 'Z', 'ℤ'), M(P, I, V, 'Z', 'ℤ'), M(N, F, z, 'h', 'ℎ'), M(P, F, z, 'h', 'ℎ');
for (var H = '', Dt = 0x0; Dt < wt['length']; Dt++) {
  var U = wt['charAt'](Dt);
  H = String['fromCharCode'](0xd835, 0xdc00 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdc34 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdc68 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdd04 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdd6c + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdda0 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xddd4 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xde08 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xde70 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), Dt < 0x1a && (H = String['fromCharCode'](0xd835, 0xdd38 + Dt), M(N, F, z, U, H), M(P, F, V, U, H), H = String['fromCharCode'](0xd835, 0xdc9c + Dt), M(N, F, z, U, H), M(P, F, V, U, H));
}
H = String['fromCharCode'](0xd835, 0xdd5c), M(N, F, z, 'k', H), M(P, F, V, 'k', H);
for (var Ot = 0x0; Ot < 0xa; Ot++) {
  var kt = Ot['toString']();
  H = String['fromCharCode'](0xd835, 0xdfce + Ot), M(N, F, z, kt, H), M(P, F, V, kt, H), H = String['fromCharCode'](0xd835, 0xdfe2 + Ot), M(N, F, z, kt, H), M(P, F, V, kt, H), H = String['fromCharCode'](0xd835, 0xdfec + Ot), M(N, F, z, kt, H), M(P, F, V, kt, H), H = String['fromCharCode'](0xd835, 0xdff6 + Ot), M(N, F, z, kt, H), M(P, F, V, kt, H);
}
for (var At = 'ÐÞþ', jt = 0x0; jt < At['length']; jt++) {
  var Mt = At['charAt'](jt);
  M(N, F, z, Mt, Mt), M(P, F, V, Mt, Mt);
}
var Nt = [['mathbf', 'textbf', 'Main-Bold'], ['mathbf', 'textbf', 'Main-Bold'], ['mathnormal', 'textit', 'Math-Italic'], ['mathnormal', 'textit', 'Math-Italic'], ['boldsymbol', 'boldsymbol', 'Main-BoldIta' + 'lic'], ['boldsymbol', 'boldsymbol', 'Main-BoldIta' + 'lic'], ['mathscr', 'textscr', 'Script-Regul' + 'ar'], ['', '', ''], ['', '', ''], ['', '', ''], ['mathfrak', 'textfrak', 'Fraktur-Regu' + 'lar'], ['mathfrak', 'textfrak', 'Fraktur-Regu' + 'lar'], ['mathbb', 'textbb', 'AMS-Regular'], ['mathbb', 'textbb', 'AMS-Regular'], ['mathboldfrak', 'textboldfrak', 'Fraktur-Regu' + 'lar'], ['mathboldfrak', 'textboldfrak', 'Fraktur-Regu' + 'lar'], ['mathsf', 'textsf', 'SansSerif-Re' + 'gular'], ['mathsf', 'textsf', 'SansSerif-Re' + 'gular'], ['mathboldsf', 'textboldsf', 'SansSerif-Bo' + 'ld'], ['mathboldsf', 'textboldsf', 'SansSerif-Bo' + 'ld'], ['mathitsf', 'textitsf', 'SansSerif-It' + 'alic'], ['mathitsf', 'textitsf', 'SansSerif-It' + 'alic'], ['', '', ''], ['', '', ''], ['mathtt', 'texttt', 'Typewriter-R' + 'egular'], ['mathtt', 'texttt', 'Typewriter-R' + 'egular']], Pt = [['mathbf', 'textbf', 'Main-Bold'], ['', '', ''], ['mathsf', 'textsf', 'SansSerif-Re' + 'gular'], ['mathboldsf', 'textboldsf', 'SansSerif-Bo' + 'ld'], ['mathtt', 'texttt', 'Typewriter-R' + 'egular']], Ft = function(_0x13fcad, _0x52a336) {
  var _0x1aa75a = {
    'EqqGA': function(_0x23a4c2, _0x416570) {
      return _0x23a4c2 + _0x416570;
    }, 'ruFIl': function(_0x372226, _0x2915e0) {
      return _0x372226 - _0x2915e0;
    }, 'qtDEc': function(_0x1b8f3f, _0x1e61f3) {
      return _0x1b8f3f === _0x1e61f3;
    }, 'qZmWK': function(_0x11e5fa, _0x58d3a2) {
      return _0x11e5fa <= _0x58d3a2;
    }, 'wbByb': function(_0x348957, _0x1dc6d4) {
      return _0x348957 / _0x1dc6d4;
    }, 'JPSmd': function(_0x510886, _0xee0d3b) {
      return _0x510886 === _0xee0d3b;
    }
  }, _0x4d4a6b = _0x13fcad['charCodeAt'](0x0), _0xd56113 = _0x13fcad['charCodeAt'](0x1), _0x53109b = _0x1aa75a['EqqGA'](_0x1aa75a['ruFIl'](_0x4d4a6b, 0xd800) * 0x400 + (_0xd56113 - 0xdc00), 0x10000), _0x2ddc6c = _0x1aa75a['qtDEc'](_0x52a336, 'math') ? 0x0: 0x1;
  if (_0x1aa75a['qZmWK'](0x1d400, _0x53109b) && _0x53109b < 0x1d6a4) {
    var _0x4a5ec9 = Math['floor'](_0x1aa75a['wbByb'](_0x53109b - 0x1d400, 0x1a));
    return[Nt[_0x4a5ec9][0x2], Nt[_0x4a5ec9][_0x2ddc6c]];
  }
  if (0x1d7ce <= _0x53109b && _0x53109b <= 0x1d7ff) {
    var _0x43cc6d = Math['floor']((_0x53109b - 0x1d7ce) / 0xa);
    return[Pt[_0x43cc6d][0x2], Pt[_0x43cc6d][_0x2ddc6c]];
  }
  if (_0x53109b === 0x1d6a5 || _0x1aa75a['JPSmd'](_0x53109b, 0x1d6a6)) return[Nt[0x0][0x2], Nt[0x0][_0x2ddc6c]];
  if (0x1d6a6 < _0x53109b && _0x53109b < 0x1d7ce) return['', ''];
  throw new m('Unsupported ' + 'character: ' + _0x13fcad);
}, It = function(_0x3c227e, _0x6dbb83, _0x2565e1) {
  return j[_0x2565e1][_0x3c227e] && j[_0x2565e1][_0x3c227e]['replace'] && (_0x3c227e = j[_0x2565e1][_0x3c227e]['replace']), {
    'value': _0x3c227e, 'metrics': Re(_0x3c227e, _0x6dbb83, _0x2565e1)
  };
}, Lt = function(_0x291b9d, _0x370a2c, _0x3300c8, _0x10b825, _0x2db2c4) {
  var _0x475710 = {
    'zGoEq': function(_0x260be3, _0x2d6454, _0x2bc6e1, _0x4046e9) {
      return _0x260be3(_0x2d6454, _0x2bc6e1, _0x4046e9);
    }, 'pNdhK': function(_0x488c72, _0x1cc2ac) {
      return _0x488c72 === _0x1cc2ac;
    }, 'Hrbnl': function(_0x3cb6ea, _0x5c4093) {
      return _0x3cb6ea + _0x5c4093;
    }
  }, _0x4e003d = _0x475710['zGoEq'](It, _0x291b9d, _0x370a2c, _0x3300c8), _0x5f0f33 = _0x4e003d['metrics'];
  _0x291b9d = _0x4e003d['value'];
  var _0x247cc2;
  if (_0x5f0f33) {
    var _0x419e91 = _0x5f0f33['italic'];
    (_0x475710['pNdhK'](_0x3300c8, 'text') || _0x10b825 && _0x10b825['font'] === 'mathit') && (_0x419e91 = 0x0), _0x247cc2 = new rt(_0x291b9d, _0x5f0f33['height'], _0x5f0f33['depth'], _0x419e91, _0x5f0f33['skew'], _0x5f0f33['width'], _0x2db2c4);
  } else typeof console < 'u' && console['warn']('No character' + ' metrics ' + (_0x475710['Hrbnl']('for \'' + _0x291b9d + '\' in style \'' + _0x370a2c, '\' and mode \'') + _0x3300c8 + '\'')), _0x247cc2 = new rt(_0x291b9d, 0, 0, 0, 0, 0, _0x2db2c4);
  if (_0x10b825) {
    _0x247cc2.maxFontSize = _0x10b825['sizeMultipli' + 'er'], _0x10b825.style.isTight() && _0x247cc2.classes.push('mtight');
    var _0x2244a2 = _0x10b825.getColor();
    _0x2244a2 && (_0x247cc2.style.color = _0x2244a2);
  }
  return _0x247cc2;
}, Rt = function(_0x6dcdca, _0x37a69b, _0x143a5b, _0x9dc53) {
  var _0x2a8e79 = {
    'NDtwm': function(_0x5ad1b5, _0x224537) {
      return _0x5ad1b5 === _0x224537;
    }, 'mTwRj': function(_0x57bb49, _0x426b9b, _0x332ad4, _0x233f56, _0x176605, _0x5f4856) {
      return _0x57bb49(_0x426b9b, _0x332ad4, _0x233f56, _0x176605, _0x5f4856);
    }
  };
  return _0x2a8e79.NDtwm(_0x9dc53, void 0) && (_0x9dc53 = []), _0x143a5b.font === 'boldsymbol' && It(_0x6dcdca, 'Main-Bold', _0x37a69b).metrics ? Lt(_0x6dcdca, 'Main-Bold', _0x37a69b, _0x143a5b, _0x9dc53.concat(['mathbf'])): _0x6dcdca === '\\' || _0x2a8e79.NDtwm(j[_0x37a69b][_0x6dcdca].font, 'main') ? Lt(_0x6dcdca, 'Main-Regular', _0x37a69b, _0x143a5b, _0x9dc53): _0x2a8e79.mTwRj(Lt, _0x6dcdca, 'AMS-Regular', _0x37a69b, _0x143a5b, _0x9dc53.concat(['amsrm']));
}, zt = function(_0x4dcd57, _0x3e7317, _0x49b97c, _0x43760a, _0x246358) {
  return _0x246358 !== 'textord' && It(_0x4dcd57, 'Math-BoldIta' + 'lic', _0x3e7317).metrics ? {
    'fontName': 'Math-BoldIta' + 'lic', 'fontClass': 'boldsymbol'
  }
  : {
    'fontName': 'Main-Bold', 'fontClass': 'mathbf'
  };
}, Bt = function(_0x2a16fc, _0x4a5858, _0x17d746) {
  var _0x286ed6 = {
    'PTtAB': function(_0x16d8eb, _0x1b4661) {
      return _0x16d8eb > _0x1b4661;
    }, 'kTebS': function(_0x5225f0, _0x4a807c, _0x5dcfb4, _0x1fcbb9) {
      return _0x5225f0(_0x4a807c, _0x5dcfb4, _0x1fcbb9);
    }, 'PCGZi': function(_0x3d91d6, _0x1901d7, _0x5aec16, _0x2c25ae, _0x23688c, _0x57c3be) {
      return _0x3d91d6(_0x1901d7, _0x5aec16, _0x2c25ae, _0x23688c, _0x57c3be);
    }, 'VsrmI': function(_0x36075e, _0x54e760) {
      return _0x36075e === _0x54e760;
    }, 'zSSZF': function(_0x1cbd4e, _0x7f6d67, _0xd99dea, _0x3b4419, _0x43a2e9, _0x58dc36) {
      return _0x1cbd4e(_0x7f6d67, _0xd99dea, _0x3b4419, _0x43a2e9, _0x58dc36);
    }, 'RHDTx': function(_0xea8048, _0x7ffc6c, _0x2a498a, _0x38635f) {
      return _0xea8048(_0x7ffc6c, _0x2a498a, _0x38635f);
    }, 'NLuSw': function(_0x6b53b7, _0x327a35) {
      return _0x6b53b7 + _0x327a35;
    }, 'xGubA': function(_0x6f9759, _0x20dc44) {
      return _0x6f9759 + _0x20dc44;
    }
  }, _0x58300c = _0x2a16fc.mode, _0x57ad59 = _0x2a16fc.text, _0xb85d1d = ['mord'], _0x21597c = _0x58300c === 'math' || _0x58300c === 'text' && _0x4a5858.font, _0x410b90 = _0x21597c ? _0x4a5858.font: _0x4a5858.fontFamily, _0x2a40a3 = '', _0x277cb5 = '';
  if (_0x57ad59.charCodeAt(0) === 55349 && ([_0x2a40a3, _0x277cb5] = Ft(_0x57ad59, _0x58300c)), _0x286ed6.PTtAB(_0x2a40a3.length, 0)) return Lt(_0x57ad59, _0x2a40a3, _0x58300c, _0x4a5858, _0xb85d1d.concat(_0x277cb5));
  if (_0x410b90) {
    var _0x31f2ae, _0x333600;
    if (_0x410b90 === 'boldsymbol') {
      var _0x159751 = zt(_0x57ad59, _0x58300c, _0x4a5858, _0xb85d1d, _0x17d746);
      _0x31f2ae = _0x159751.fontName, _0x333600 = [_0x159751.fontClass];
    } else _0x21597c ? (_0x31f2ae = en[_0x410b90].fontName, _0x333600 = [_0x410b90]): (_0x31f2ae = _0x286ed6.kTebS($t, _0x410b90, _0x4a5858.fontWeight, _0x4a5858.fontShape), _0x333600 = [_0x410b90, _0x4a5858.fontWeight, _0x4a5858.fontShape]);
    if (_0x286ed6.kTebS(It, _0x57ad59, _0x31f2ae, _0x58300c).metrics) return _0x286ed6.PCGZi(Lt, _0x57ad59, _0x31f2ae, _0x58300c, _0x4a5858, _0xb85d1d.concat(_0x333600));
    if (_t['hasOwnProper' + 'ty'](_0x57ad59) && _0x31f2ae.slice(0, 10) === 'Typewriter') {
      for (var _0x57087f = [], _0x1f34be = 0; _0x1f34be < _0x57ad59.length; _0x1f34be++) _0x57087f.push(Lt(_0x57ad59[_0x1f34be], _0x31f2ae, _0x58300c, _0x4a5858, _0xb85d1d.concat(_0x333600)));
      return Jt(_0x57087f);
    }
  }
  if (_0x286ed6.VsrmI(_0x17d746, 'mathord')) return _0x286ed6.zSSZF(Lt, _0x57ad59, 'Math-Italic', _0x58300c, _0x4a5858, _0xb85d1d.concat(['mathnormal']));
  if (_0x17d746 === 'textord') {
    var _0x290b82 = j[_0x58300c][_0x57ad59] && j[_0x58300c][_0x57ad59].font;
    if (_0x290b82 === 'ams') return _0x286ed6.zSSZF(Lt, _0x57ad59, $t('amsrm', _0x4a5858.fontWeight, _0x4a5858.fontShape), _0x58300c, _0x4a5858, _0xb85d1d.concat('amsrm', _0x4a5858.fontWeight, _0x4a5858.fontShape));
    if (_0x290b82 === 'main' || !_0x290b82) return Lt(_0x57ad59, $t('textrm', _0x4a5858.fontWeight, _0x4a5858.fontShape), _0x58300c, _0x4a5858, _0xb85d1d.concat(_0x4a5858.fontWeight, _0x4a5858.fontShape));
    var _0x31a2cb = _0x286ed6.RHDTx($t, _0x290b82, _0x4a5858.fontWeight, _0x4a5858.fontShape);
    return Lt(_0x57ad59, _0x31a2cb, _0x58300c, _0x4a5858, _0xb85d1d.concat(_0x31a2cb, _0x4a5858.fontWeight, _0x4a5858.fontShape));
  }
  throw Error(_0x286ed6.NLuSw(_0x286ed6.xGubA('unexpected t' + 'ype: ', _0x17d746), ' in makeOrd'));
}, Vt = (_0x491309, _0x4138c5) => {
  var _0x4750ab = {
    'DrqWg': function(_0xe90d0c, _0x5299a2) {
      return _0xe90d0c !== _0x5299a2;
    }
  }, _0x4c3eae = '0|2|1|3|4'['split']('|'), _0xefe205 = 0;
  while (true) {
    switch (_0x4c3eae[_0xefe205++]) {
      case '0': if (Je(_0x491309.classes) !== Je(_0x4138c5.classes) || _0x4750ab.DrqWg(_0x491309.skew, _0x4138c5.skew) || _0x491309.maxFontSize !== _0x4138c5.maxFontSize) return!1;
      continue;
      case '1': for (var _0x281b92 in _0x491309.style) if (_0x491309.style['hasOwnProper' + 'ty'](_0x281b92) && _0x4750ab.DrqWg(_0x491309.style[_0x281b92], _0x4138c5.style[_0x281b92])) return!1;
      continue;
      case '2': if (_0x491309.classes.length === 1) {
        var _0x3a0a25 = _0x491309.classes[0];
        if (_0x3a0a25 === 'mbin' || _0x3a0a25 === 'mord') return!1;
      }
      continue;
      case '3': for (var _0xb82093 in _0x4138c5.style) if (_0x4138c5.style['hasOwnProper' + 'ty'](_0xb82093) && _0x491309.style[_0xb82093] !== _0x4138c5.style[_0xb82093]) return!1;
      continue;
      case '4': return!0;
    }
    break;
  }
}, Ht = _0x1a5144 => {
  var _0xaf0a2f = {
    'RuwMz': function(_0x1563f0, _0x3d8187) {
      return _0x1563f0 < _0x3d8187;
    }
  };
  for (var _0x5c1279 = 0; _0xaf0a2f.RuwMz(_0x5c1279, _0x1a5144.length - 1); _0x5c1279++) {
    var _0x46a940 = _0x1a5144[_0x5c1279], _0x4870df = _0x1a5144[_0x5c1279 + 1];
    _0x46a940 instanceof rt && _0x4870df instanceof rt && Vt(_0x46a940, _0x4870df) && (_0x46a940.text += _0x4870df.text, _0x46a940.height = Math.max(_0x46a940.height, _0x4870df.height), _0x46a940.depth = Math.max(_0x46a940.depth, _0x4870df.depth), _0x46a940.italic = _0x4870df.italic, _0x1a5144.splice(_0x5c1279 + 1, 1), _0x5c1279--);
  }
  return _0x1a5144;
}, Ut = function(_0x57135d) {
  for (var _0x4acd1b = 0, _0x4ba235 = 0, _0x41963a = 0, _0x1eccfb = 0; _0x1eccfb < _0x57135d.children.length; _0x1eccfb++) {
    var _0x2197ba = _0x57135d.children[_0x1eccfb];
    _0x2197ba.height > _0x4acd1b && (_0x4acd1b = _0x2197ba.height), _0x2197ba.depth > _0x4ba235 && (_0x4ba235 = _0x2197ba.depth), _0x2197ba.maxFontSize > _0x41963a && (_0x41963a = _0x2197ba.maxFontSize);
  }
  _0x57135d.height = _0x4acd1b, _0x57135d.depth = _0x4ba235, _0x57135d.maxFontSize = _0x41963a;
}, Wt = function(_0x53f88a, _0x49750d, _0x240959, _0x30a02a) {
  var _0x54d535 = new $e(_0x53f88a, _0x49750d, _0x240959, _0x30a02a);
  return Ut(_0x54d535), _0x54d535;
}, Gt = (_0xe79e54, _0x17099f, _0x13a8c7, _0x5d9a81) => new $e(_0xe79e54, _0x17099f, _0x13a8c7, _0x5d9a81), Kt = function(_0x44b6af, _0x2dd1b1, _0x220e46) {
  var _0x4ce8da = Wt([_0x44b6af], [], _0x2dd1b1);
  return _0x4ce8da.height = Math.max(_0x220e46 || _0x2dd1b1.fontMetrics()['defaultRuleT' + 'hickness'], _0x2dd1b1['minRuleThick' + 'ness']), _0x4ce8da.style['borderBottom' + 'Width'] = A(_0x4ce8da.height), _0x4ce8da.maxFontSize = 1, _0x4ce8da;
}, qt = function(_0x3ff966, _0x495b6f, _0x212248, _0xc29b46) {
  var _0x4944bf = new et(_0x3ff966, _0x495b6f, _0x212248, _0xc29b46);
  return Ut(_0x4944bf), _0x4944bf;
}, Jt = function(_0x5d900c) {
  var _0x256628 = new Ne(_0x5d900c);
  return Ut(_0x256628), _0x256628;
}, Yt = function(_0x5c26bd, _0x51d461) {
  return _0x5c26bd instanceof Ne ? Wt([], [_0x5c26bd], _0x51d461): _0x5c26bd;
}, Xt = function(_0x546ed9) {
  var _0xf0cc79 = {
    'vDOqn': function(_0x57c441, _0x11b9b1) {
      return _0x57c441(_0x11b9b1);
    }, 'nkmGW': function(_0x3811a6, _0x48a6b9) {
      return _0x3811a6 === _0x48a6b9;
    }, 'RvZuR': function(_0x151519, _0x503eb1) {
      return _0x151519 - _0x503eb1;
    }, 'qpqIx': function(_0x52aa30, _0x3db5e2) {
      return _0x52aa30 + _0x3db5e2;
    }
  };
  if (_0x546ed9.positionType === 'individualSh' + 'ift') {
    for (var _0x514f1d = _0x546ed9.children, _0x2199eb = [_0x514f1d[0]], _0x337d83 = -_0x514f1d[0].shift - _0x514f1d[0].elem.depth, _0x5f3f67 = _0x337d83, _0x2abeab = 1; _0x2abeab < _0x514f1d.length; _0x2abeab++) {
      var _0x4e58e8 = -_0x514f1d[_0x2abeab].shift - _0x5f3f67 - _0x514f1d[_0x2abeab].elem.depth, _0x32d8e1 = _0x4e58e8 - (_0x514f1d[_0x2abeab - 1].elem.height + _0x514f1d[_0x2abeab - 1].elem.depth);
      _0x5f3f67 += _0x4e58e8, _0x2199eb.push({
        'type': 'kern', 'size': _0x32d8e1
      }), _0x2199eb.push(_0x514f1d[_0x2abeab]);
    }
    return {
      'children': _0x2199eb, 'depth': _0x337d83
    };
  }
  var _0x147f2a;
  if (_0x546ed9.positionType === 'top') {
    for (var _0x4695e8 = _0x546ed9.positionData, _0x3d7c22 = 0; _0x3d7c22 < _0x546ed9.children.length; _0x3d7c22++) {
      var _0x4d0cc3 = _0x546ed9.children[_0x3d7c22];
      _0x4695e8 -= _0x4d0cc3.type === 'kern' ? _0x4d0cc3.size: _0x4d0cc3.elem.height + _0x4d0cc3.elem.depth;
    }
    _0x147f2a = _0x4695e8;
  } else {
    if (_0x546ed9.positionType === 'bottom') _0x147f2a = -_0x546ed9.positionData;
    else {
      var _0x364bfe = _0x546ed9.children[0];
      if (_0x364bfe.type !== 'elem') throw _0xf0cc79.vDOqn(Error, 'First child ' + 'must have ty' + 'pe "elem".');
      if (_0xf0cc79.nkmGW(_0x546ed9.positionType, 'shift')) _0x147f2a = _0xf0cc79.RvZuR(-_0x364bfe.elem.depth, _0x546ed9.positionData);
      else {
        if (_0x546ed9.positionType === 'firstBaselin' + 'e') _0x147f2a = -_0x364bfe.elem.depth;
        else throw Error(_0xf0cc79.qpqIx('Invalid posi' + 'tionType ', _0x546ed9.positionType) + '.');
      }
    }
  }
  return {
    'children': _0x546ed9.children, 'depth': _0x147f2a
  };
}, Zt = function(_0x17f7c8, _0x4cd1bd) {
  var _0x133ed9 = {
    'PNVyL': function(_0xf7caf5, _0x2a95fb) {
      return _0xf7caf5(_0x2a95fb);
    }, 'NITuK': function(_0x2b9fae, _0x28b99c) {
      return _0x2b9fae - _0x28b99c;
    }, 'dOAVS': function(_0x5b5729, _0x385e18) {
      return _0x5b5729 - _0x385e18;
    }, 'eSXcg': function(_0x278762, _0x527170) {
      return _0x278762 + _0x527170;
    }, 'LLMRX': function(_0x4f89df, _0x46bbce) {
      return _0x4f89df < _0x46bbce;
    }, 'skaAq': function(_0x37cdd1, _0x484992, _0x22c11d) {
      return _0x37cdd1(_0x484992, _0x22c11d);
    }, 'kPCsH': function(_0x30357c, _0x28ead8) {
      return _0x30357c(_0x28ead8);
    }
  };
  for (var {
    children: _0x5948e9, depth: _0x2676b6
  }
  = Xt(_0x17f7c8), _0xda1a7 = 0, _0x3d434e = 0; _0x3d434e < _0x5948e9.length; _0x3d434e++) {
    var _0x308864 = _0x5948e9[_0x3d434e];
    if (_0x308864.type === 'elem') {
      var _0x56bb1b = _0x308864.elem;
      _0xda1a7 = Math.max(_0xda1a7, _0x56bb1b.maxFontSize, _0x56bb1b.height);
    }
  }
  _0xda1a7 += 2;
  var _0x15e259 = Wt(['pstrut'], []);
  _0x15e259.style.height = _0x133ed9.PNVyL(A, _0xda1a7);
  for (var _0x3076b1 = [], _0x357958 = _0x2676b6, _0x1ae232 = _0x2676b6, _0x5c414b = _0x2676b6, _0x42f422 = 0; _0x42f422 < _0x5948e9.length; _0x42f422++) {
    var _0x3a9e36 = _0x5948e9[_0x42f422];
    if (_0x3a9e36.type === 'kern') _0x5c414b += _0x3a9e36.size;
    else {
      var _0x4bc797 = _0x3a9e36.elem, _0x15f67b = _0x3a9e36['wrapperClass' + 'es'] || [], _0x1cb5a4 = _0x3a9e36.wrapperStyle || {}, _0x45caf4 = Wt(_0x15f67b, [_0x15e259, _0x4bc797], void 0, _0x1cb5a4);
      _0x45caf4.style.top = _0x133ed9.PNVyL(A, _0x133ed9.NITuK(_0x133ed9.dOAVS(-_0xda1a7, _0x5c414b), _0x4bc797.depth)), _0x3a9e36.marginLeft && (_0x45caf4.style.marginLeft = _0x3a9e36.marginLeft), _0x3a9e36.marginRight && (_0x45caf4.style.marginRight = _0x3a9e36.marginRight), _0x3076b1.push(_0x45caf4), _0x5c414b += _0x133ed9.eSXcg(_0x4bc797.height, _0x4bc797.depth);
    }
    _0x357958 = Math.min(_0x357958, _0x5c414b), _0x1ae232 = Math.max(_0x1ae232, _0x5c414b);
  }
  var _0x2b6cb4 = Wt(['vlist'], _0x3076b1);
  _0x2b6cb4.style.height = A(_0x1ae232);
  var _0x5b067e;
  if (_0x133ed9.LLMRX(_0x357958, 0)) {
    var _0x5275ed = _0x133ed9.skaAq(Wt, ['vlist'], [Wt([], [])]);
    _0x5275ed.style.height = _0x133ed9.kPCsH(A, -_0x357958), _0x5b067e = [Wt(['vlist-r'], [_0x2b6cb4, Wt(['vlist-s'], [new rt('​')])]), Wt(['vlist-r'], [_0x5275ed])];
  } else _0x5b067e = [Wt(['vlist-r'], [_0x2b6cb4])];
  var _0x31d48e = Wt(['vlist-t'], _0x5b067e);
  return _0x5b067e.length === 2 && _0x31d48e.classes.push('vlist-t2'), _0x31d48e.height = _0x1ae232, _0x31d48e.depth = -_0x357958, _0x31d48e;
}, Qt = (_0x4f59a8, _0x5486b5) => {
  var _0x3bd83e = Wt(['mspace'], [], _0x5486b5), _0x383124 = k(_0x4f59a8, _0x5486b5);
  return _0x3bd83e.style.marginRight = A(_0x383124), _0x3bd83e;
}, $t = function(_0x1825ed, _0x4becd9, _0x2d5ecb) {
  var _0x47856d = {
    'RZyol': function(_0x598be4, _0x4b4885) {
      return _0x598be4 + _0x4b4885;
    }
  }, _0x3ba971 = '';
  switch (_0x1825ed) {
    case 'amsrm': _0x3ba971 = 'AMS';
    break;
    case 'textrm': _0x3ba971 = 'Main';
    break;
    case 'textsf': _0x3ba971 = 'SansSerif';
    break;
    case 'texttt': _0x3ba971 = 'Typewriter';
    break;
    default: _0x3ba971 = _0x1825ed;
  }
  var _0x531f97 = _0x4becd9 === 'textbf' && _0x2d5ecb === 'textit' ? 'BoldItalic': _0x4becd9 === 'textbf' ? 'Bold': _0x4becd9 === 'textit' ? 'Italic': 'Regular';
  return _0x47856d.RZyol(_0x3ba971 + '-', _0x531f97);
}, en = {
  'mathbf': {
    'variant': 'bold', 'fontName': 'Main-Bold'
  }, 'mathrm': {
    'variant': 'normal', 'fontName': 'Main-Regular'
  }, 'textit': {
    'variant': 'italic', 'fontName': 'Main-Italic'
  }, 'mathit': {
    'variant': 'italic', 'fontName': 'Main-Italic'
  }, 'mathnormal': {
    'variant': 'italic', 'fontName': 'Math-Italic'
  }, 'mathsfit': {
    'variant': 'sans-serif-i' + 'talic', 'fontName': 'SansSerif-It' + 'alic'
  }, 'mathbb': {
    'variant': 'double-struc' + 'k', 'fontName': 'AMS-Regular'
  }, 'mathcal': {
    'variant': 'script', 'fontName': 'Caligraphic-' + 'Regular'
  }, 'mathfrak': {
    'variant': 'fraktur', 'fontName': 'Fraktur-Regu' + 'lar'
  }, 'mathscr': {
    'variant': 'script', 'fontName': 'Script-Regul' + 'ar'
  }, 'mathsf': {
    'variant': 'sans-serif', 'fontName': 'SansSerif-Re' + 'gular'
  }, 'mathtt': {
    'variant': 'monospace', 'fontName': 'Typewriter-R' + 'egular'
  }
}, tn = {
  'vec': ['vec', 0.471, 0.714], 'oiintSize1': ['oiintSize1', 0.957, 0.499], 'oiintSize2': ['oiintSize2', 1.472, 0.659], 'oiiintSize1': ['oiiintSize1', 1.304, 0.499], 'oiiintSize2': ['oiiintSize2', 1.98, 0.659]
}, W = {
  'fontMap': en, 'makeSymbol': Lt, 'mathsym': Rt, 'makeSpan': Wt, 'makeSvgSpan': Gt, 'makeLineSpan': Kt, 'makeAnchor': qt, 'makeFragment': Jt, 'wrapFragment': Yt, 'makeVList': Zt, 'makeOrd': Bt, 'makeGlue': Qt, 'staticSvg': function(_0x398d9c, _0x1a7cc4) {
    var _0x5a12d6 = {
      'NBWDZ': function(_0x5e7d91, _0x556822, _0x80a9c, _0x38f4d3) {
        return _0x5e7d91(_0x556822, _0x80a9c, _0x38f4d3);
      }
    }, [_0xe2b2ee, _0x69c4dd, _0x170366] = tn[_0x398d9c], _0xea1281 = _0x5a12d6.NBWDZ(Gt, ['overlay'], [new it([new at(_0xe2b2ee)], {
      'width': A(_0x69c4dd), 'height': A(_0x170366), 'style': 'width:' + A(_0x69c4dd), 'viewBox': '0 0 ' + 1000 * _0x69c4dd + ' ' + 1000 * _0x170366, 'preserveAspectRatio': 'xMinYMin'
    })], _0x1a7cc4);
    return _0xea1281.height = _0x170366, _0xea1281.style.height = A(_0x170366), _0xea1281.style.width = A(_0x69c4dd), _0xea1281;
  }, 'svgData': tn, 'tryCombineChars': Ht
}, G = {
  'number': 3, 'unit': 'mu'
}, nn = {
  'number': 4, 'unit': 'mu'
}, rn = {
  'number': 5, 'unit': 'mu'
}, an = {
  'mord': {
    'mop': G, 'mbin': nn, 'mrel': rn, 'minner': G
  }, 'mop': {
    'mord': G, 'mop': G, 'mrel': rn, 'minner': G
  }, 'mbin': {
    'mord': nn, 'mop': nn, 'mopen': nn, 'minner': nn
  }, 'mrel': {
    'mord': rn, 'mop': rn, 'mopen': rn, 'minner': rn
  }, 'mopen': {}, 'mclose': {
    'mop': G, 'mbin': nn, 'mrel': rn, 'minner': G
  }, 'mpunct': {
    'mord': G, 'mop': G, 'mrel': rn, 'mopen': G, 'mclose': G, 'mpunct': G, 'minner': G
  }, 'minner': {
    'mord': G, 'mop': G, 'mbin': nn, 'mrel': rn, 'mopen': G, 'mpunct': G, 'minner': G
  }
}, on = {
  'mord': {
    'mop': G
  }, 'mop': {
    'mord': G, 'mop': G
  }, 'mbin': {}, 'mrel': {}, 'mopen': {}, 'mclose': {
    'mop': G
  }, 'mpunct': {}, 'minner': {
    'mop': G
  }
}, sn = {}, cn = {}, ln = {};
function K(_0x5af514) {
  for (var {
    type: _0x266c70, names: _0x35a809, props: _0xf0a1ea, handler: _0x238265, htmlBuilder: _0x3415c1, mathmlBuilder: _0xad8aa7
  }
  = _0x5af514, _0x45cf53 = {
    'type': _0x266c70, 'numArgs': _0xf0a1ea.numArgs, 'argTypes': _0xf0a1ea.argTypes, 'allowedInArgument': !!_0xf0a1ea['allowedInArg' + 'ument'], 'allowedInText': !!_0xf0a1ea['allowedInTex' + 't'], 'allowedInMath': _0xf0a1ea['allowedInMat' + 'h'] === void 0 || _0xf0a1ea['allowedInMat' + 'h'], 'numOptionalArgs': _0xf0a1ea['numOptionalA' + 'rgs'] || 0, 'infix': !!_0xf0a1ea.infix, 'primitive': !!_0xf0a1ea.primitive, 'handler': _0x238265
  }, _0x56a238 = 0; _0x56a238 < _0x35a809.length; ++_0x56a238) sn[_0x35a809[_0x56a238]] = _0x45cf53;
  _0x266c70 && (_0x3415c1 && (cn[_0x266c70] = _0x3415c1), _0xad8aa7 && (ln[_0x266c70] = _0xad8aa7));
}
function un(_0xa3e368) {
  var _0x4bb271 = {
    'dRLCl': function(_0x1adf2b, _0x5eb604) {
      return _0x1adf2b(_0x5eb604);
    }
  }, {
    type: _0x2318e3, htmlBuilder: _0x293438, mathmlBuilder: _0x5460db
  }
  = _0xa3e368;
  _0x4bb271.dRLCl(K, {
    'type': _0x2318e3, 'names': [], 'props': {
      'numArgs': 0
    }, 'handler'() {
      throw Error('Should never' + ' be called.');
    }, 'htmlBuilder': _0x293438, 'mathmlBuilder': _0x5460db
  });
}
var dn = function(_0x1e9fe8) {
  return _0x1e9fe8.type === 'ordgroup' && _0x1e9fe8.body.length === 1 ? _0x1e9fe8.body[0]: _0x1e9fe8;
}, q = function(_0x507253) {
  var _0x29015e = {
    'NoEqY': function(_0x51e7fe, _0x27f341) {
      return _0x51e7fe === _0x27f341;
    }
  };
  return _0x29015e.NoEqY(_0x507253.type, 'ordgroup') ? _0x507253.body: [_0x507253];
}, fn = W.makeSpan, pn = ['leftmost', 'mbin', 'mopen', 'mrel', 'mop', 'mpunct'], mn = ['rightmost', 'mrel', 'mclose', 'mpunct'], hn = {
  'display': O.DISPLAY, 'text': O.TEXT, 'script': O.SCRIPT, 'scriptscript': O.SCRIPTSCRIPT
}, gn = {
  'mord': 'mord', 'mop': 'mop', 'mbin': 'mbin', 'mrel': 'mrel', 'mopen': 'mopen', 'mclose': 'mclose', 'mpunct': 'mpunct', 'minner': 'minner'
}, _n = function(_0x1f534e, _0x36667b, _0x5212f0, _0x239a06) {
  var _0x209f79 = {
    'wCSAC': function(_0x395b6a, _0x2f3631, _0x17a55f) {
      return _0x395b6a(_0x2f3631, _0x17a55f);
    }, 'HFjdi': function(_0xdd2075, _0x32079f) {
      return _0xdd2075 === _0x32079f;
    }, 'jVzng': function(_0x188a3a, _0x14da66, _0x2aa5df, _0x2331cb, _0x563187, _0x49381e) {
      return _0x188a3a(_0x14da66, _0x2aa5df, _0x2331cb, _0x563187, _0x49381e);
    }
  };
  _0x239a06 === void 0 && (_0x239a06 = [null, null]);
  for (var _0x195d9f = [], _0x4166db = 0; _0x4166db < _0x1f534e.length; _0x4166db++) {
    var _0x2e4816 = _0x209f79.wCSAC(J, _0x1f534e[_0x4166db], _0x36667b);
    if (_0x2e4816 instanceof Ne) {
      var _0x1128a9 = _0x2e4816.children;
      _0x195d9f.push(..._0x1128a9);
    } else _0x195d9f.push(_0x2e4816);
  }
  if (W['tryCombineCh' + 'ars'](_0x195d9f), !_0x5212f0) return _0x195d9f;
  var _0x498fca = _0x36667b;
  if (_0x1f534e.length === 1) {
    var _0x48fab9 = _0x1f534e[0];
    _0x209f79.HFjdi(_0x48fab9.type, 'sizing') ? _0x498fca = _0x36667b.havingSize(_0x48fab9.size): _0x209f79.HFjdi(_0x48fab9.type, 'styling') && (_0x498fca = _0x36667b.havingStyle(hn[_0x48fab9.style]));
  }
  var _0x20a42e = fn([_0x239a06[0] || 'leftmost'], [], _0x36667b), _0x21a49d = fn([_0x239a06[1] || 'rightmost'], [], _0x36667b), _0x4701c5 = _0x5212f0 === 'root';
  return _0x209f79.jVzng(vn, _0x195d9f, (_0x453f51, _0x1a8da9) => {
    var _0x506ef0 = _0x1a8da9.classes[0], _0x9fd6e2 = _0x453f51.classes[0];
    _0x506ef0 === 'mbin' && w.contains(mn, _0x9fd6e2) ? _0x1a8da9.classes[0] = 'mord': _0x9fd6e2 === 'mbin' && w.contains(pn, _0x506ef0) && (_0x453f51.classes[0] = 'mord');
  }, {
    'node': _0x20a42e
  }, _0x21a49d, _0x4701c5), vn(_0x195d9f, (_0xa05284, _0x18c816) => {
    var _0x41cf65 = xn(_0x18c816), _0x23f102 = xn(_0xa05284), _0x2b10b9 = _0x41cf65 && _0x23f102 ? _0xa05284.hasClass('mtight') ? on[_0x41cf65][_0x23f102]: an[_0x41cf65][_0x23f102]: null;
    if (_0x2b10b9) return W.makeGlue(_0x2b10b9, _0x498fca);
  }, {
    'node': _0x20a42e
  }, _0x21a49d, _0x4701c5), _0x195d9f;
}, vn = function e(_0x4d0549, _0x21c399, _0x71e048, _0x21ac31, _0x24ae0b) {
  var _0x272622 = {
    'TUZOP': function(_0x65c78f, _0x130b5e) {
      return _0x65c78f < _0x130b5e;
    }, 'uEShN': function(_0x59082a, _0x49f1ca, _0x3a748d, _0x2c1ed2, _0x3daa56, _0x5be2bd) {
      return _0x59082a(_0x49f1ca, _0x3a748d, _0x2c1ed2, _0x3daa56, _0x5be2bd);
    }, 'pjksb': function(_0x1f4b53, _0x50d3b0) {
      return _0x1f4b53(_0x50d3b0);
    }
  };
  _0x21ac31 && _0x4d0549.push(_0x21ac31);
  for (var _0xe7838f = 0; _0x272622.TUZOP(_0xe7838f, _0x4d0549.length); _0xe7838f++) {
    var _0x309373 = _0x4d0549[_0xe7838f], _0x244fc7 = yn(_0x309373);
    if (_0x244fc7) {
      _0x272622.uEShN(e, _0x244fc7.children, _0x21c399, _0x71e048, null, _0x24ae0b);
      continue;
    }
    var _0x517fb4 = !_0x309373.hasClass('mspace');
    if (_0x517fb4) {
      var _0x26c1b6 = _0x21c399(_0x309373, _0x71e048.node);
      _0x26c1b6 && (_0x71e048.insertAfter ? _0x71e048.insertAfter(_0x26c1b6): (_0x4d0549.unshift(_0x26c1b6), _0xe7838f++));
    }
    _0x517fb4 ? _0x71e048.node = _0x309373: _0x24ae0b && _0x309373.hasClass('newline') && (_0x71e048.node = _0x272622.pjksb(fn, ['leftmost'])), _0x71e048.insertAfter = (_0x501c96 => _0x4f7ed3 => {
      _0x4d0549.splice(_0x501c96 + 1, 0, _0x4f7ed3), _0xe7838f++;
    })(_0xe7838f);
  }
  _0x21ac31 && _0x4d0549.pop();
}, yn = function(_0x6386ef) {
  var _0x134fc9 = {
    'kuQdI': function(_0x202198, _0x1c2059) {
      return _0x202198 instanceof _0x1c2059;
    }
  };
  return _0x6386ef instanceof Ne || _0x134fc9.kuQdI(_0x6386ef, et) || _0x134fc9.kuQdI(_0x6386ef, $e) && _0x6386ef.hasClass('enclosing') ? _0x6386ef: null;
}, bn = function e(_0x70f096, _0x8921ca) {
  var _0x49387a = {
    'tvHql': function(_0x20160a, _0x396435) {
      return _0x20160a(_0x396435);
    }, 'sdbJi': function(_0x36c6ba, _0x595be5) {
      return _0x36c6ba - _0x595be5;
    }
  }, _0x140360 = _0x49387a.tvHql(yn, _0x70f096);
  if (_0x140360) {
    var _0x5a9ad3 = _0x140360.children;
    if (_0x5a9ad3.length) {
      if (_0x8921ca === 'right') return e(_0x5a9ad3[_0x49387a.sdbJi(_0x5a9ad3.length, 1)], 'right');
      if (_0x8921ca === 'left') return e(_0x5a9ad3[0], 'left');
    }
  }
  return _0x70f096;
}, xn = function(_0x413313, _0x224586) {
  return _0x413313 ? (_0x224586 && (_0x413313 = bn(_0x413313, _0x224586)), gn[_0x413313.classes[0]] || null): null;
}, Sn = function(_0x4c1b85, _0x3bb2e3) {
  var _0x3a4a39 = ['nulldelimite' + 'r'].concat(_0x4c1b85['baseSizingCl' + 'asses']());
  return fn(_0x3bb2e3.concat(_0x3a4a39));
}, J = function(_0xcd023c, _0x152a18, _0x20389a) {
  var _0x4d9041 = {
    'CcIJI': function(_0x33931d, _0x4629e7) {
      return _0x33931d !== _0x4629e7;
    }, 'DntOa': function(_0x11115d, _0x4293fe) {
      return _0x11115d / _0x4293fe;
    }
  };
  if (!_0xcd023c) return fn();
  if (cn[_0xcd023c.type]) {
    var _0x17db40 = cn[_0xcd023c.type](_0xcd023c, _0x152a18);
    if (_0x20389a && _0x4d9041.CcIJI(_0x152a18.size, _0x20389a.size)) {
      _0x17db40 = fn(_0x152a18['sizingClasse' + 's'](_0x20389a), [_0x17db40], _0x152a18);
      var _0x216ff3 = _0x4d9041.DntOa(_0x152a18['sizeMultipli' + 'er'], _0x20389a['sizeMultipli' + 'er']);
      _0x17db40.height *= _0x216ff3, _0x17db40.depth *= _0x216ff3;
    }
    return _0x17db40;
  }
  throw new m('Got group of' + ' unknown typ' + 'e: \'' + _0xcd023c.type + '\'');
};
function Cn(_0x7e17d8, _0x1debd9) {
  var _0x2041f3 = fn(['base'], _0x7e17d8, _0x1debd9), _0x1a7af6 = fn(['strut']);
  return _0x1a7af6.style.height = A(_0x2041f3.height + _0x2041f3.depth), _0x2041f3.depth && (_0x1a7af6.style['verticalAlig' + 'n'] = A(-_0x2041f3.depth)), _0x2041f3.children.unshift(_0x1a7af6), _0x2041f3;
}
function wn(_0x2e8c9c, _0x572b3d) {
  var _0x1cd27a = {
    'GeXMX': function(_0x75aba3, _0x3087d0) {
      return _0x75aba3 === _0x3087d0;
    }, 'BvTzc': function(_0x55e659, _0x1ca102) {
      return _0x55e659 < _0x1ca102;
    }, 'kaPwC': function(_0x103698, _0xb4db50) {
      return _0x103698 > _0xb4db50;
    }, 'Uyrus': function(_0x4b25b4, _0x30ce10, _0x156cab, _0xb0b0d4) {
      return _0x4b25b4(_0x30ce10, _0x156cab, _0xb0b0d4);
    }
  }, _0x1a5a14 = null;
  _0x1cd27a.GeXMX(_0x2e8c9c.length, 1) && _0x2e8c9c[0].type === 'tag' && (_0x1a5a14 = _0x2e8c9c[0].tag, _0x2e8c9c = _0x2e8c9c[0].body);
  var _0x20549c = _n(_0x2e8c9c, _0x572b3d, 'root'), _0x269486;
  _0x20549c.length === 2 && _0x20549c[1].hasClass('tag') && (_0x269486 = _0x20549c.pop());
  for (var _0x1bc0f0 = [], _0x2351df = [], _0x5d7ff3 = 0; _0x5d7ff3 < _0x20549c.length; _0x5d7ff3++) if (_0x2351df.push(_0x20549c[_0x5d7ff3]), _0x20549c[_0x5d7ff3].hasClass('mbin') || _0x20549c[_0x5d7ff3].hasClass('mrel') || _0x20549c[_0x5d7ff3].hasClass('allowbreak')) {
    for (var _0x2f7210 = !1; _0x1cd27a.BvTzc(_0x5d7ff3, _0x20549c.length - 1) && _0x20549c[_0x5d7ff3 + 1].hasClass('mspace') && !_0x20549c[_0x5d7ff3 + 1].hasClass('newline'); ) _0x5d7ff3++, _0x2351df.push(_0x20549c[_0x5d7ff3]), _0x20549c[_0x5d7ff3].hasClass('nobreak') && (_0x2f7210 = !0);
    _0x2f7210 || (_0x1bc0f0.push(Cn(_0x2351df, _0x572b3d)), _0x2351df = []);
  } else _0x20549c[_0x5d7ff3].hasClass('newline') && (_0x2351df.pop(), _0x2351df.length > 0 && (_0x1bc0f0.push(Cn(_0x2351df, _0x572b3d)), _0x2351df = []), _0x1bc0f0.push(_0x20549c[_0x5d7ff3]));
  _0x1cd27a.kaPwC(_0x2351df.length, 0) && _0x1bc0f0.push(Cn(_0x2351df, _0x572b3d));
  var _0x258bc5;
  _0x1a5a14 ? (_0x258bc5 = Cn(_0x1cd27a.Uyrus(_n, _0x1a5a14, _0x572b3d, !0)), _0x258bc5.classes = ['tag'], _0x1bc0f0.push(_0x258bc5)): _0x269486 && _0x1bc0f0.push(_0x269486);
  var _0x3c356e = fn(['katex-html'], _0x1bc0f0);
  if (_0x3c356e.setAttribute('aria-hidden', 'true'), _0x258bc5) {
    var _0x14341d = _0x258bc5.children[0];
    _0x14341d.style.height = A(_0x3c356e.height + _0x3c356e.depth), _0x3c356e.depth && (_0x14341d.style['verticalAlig' + 'n'] = A(-_0x3c356e.depth));
  }
  return _0x3c356e;
}
function Tn(_0x39747f) {
  return new Ne(_0x39747f);
}
var En = class {
  constructor(_0x32ca5f, _0x55620d, _0x57f6d6) {
    this['type'] = void 0, this['attributes'] = void 0, this['children'] = void 0, this['classes'] = void 0, this['type'] = _0x32ca5f, this['attributes'] = {}, this['children'] = _0x55620d || [], this['classes'] = _0x57f6d6 || [];
  }
  ['setAttribute'](_0x8b246c, _0x473432) {
    this['attributes'][_0x8b246c] = _0x473432;
  }
  ['getAttribute'](_0x317389) {
    return this['attributes'][_0x317389];
  }
  ['toNode']() {
    var _0x1ceeec = {
      'luLFN': function(_0x92bd34, _0x2769b5) {
        return _0x92bd34 < _0x2769b5;
      }
    }, _0x3787f6 = document['createElemen' + 'tNS']('http://www.w' + '3.org/1998/M' + 'ath/MathML', this['type']);
    for (var _0x45c978 in this['attributes']) Object.prototype['hasOwnProper' + 'ty'].call(this['attributes'], _0x45c978) && _0x3787f6.setAttribute(_0x45c978, this['attributes'][_0x45c978]);
    this['classes'].length > 0 && (_0x3787f6.className = Je(this['classes']));
    for (var _0x127e28 = 0; _0x1ceeec.luLFN(_0x127e28, this['children'].length); _0x127e28++) if (this['children'][_0x127e28]instanceof Dn && this['children'][_0x127e28 + 1]instanceof Dn) {
      for (var _0x4fb737 = this['children'][_0x127e28].toText() + this['children'][++_0x127e28].toText(); this['children'][_0x127e28 + 1]instanceof Dn; ) _0x4fb737 += this['children'][++_0x127e28].toText();
      _0x3787f6.appendChild(new Dn(_0x4fb737).toNode());
    } else _0x3787f6.appendChild(this['children'][_0x127e28].toNode());
    return _0x3787f6;
  }
  ['toMarkup']() {
    var _0x5b223e = {
      'WNsSX': function(_0x54706c, _0x51774e) {
        return _0x54706c < _0x51774e;
      }, 'lMryI': function(_0x169308, _0x3af229) {
        return _0x169308 + _0x3af229;
      }
    }, _0x3cabd9 = '<' + this['type'];
    for (var _0x1f5664 in this['attributes']) Object.prototype['hasOwnProper' + 'ty'].call(this['attributes'], _0x1f5664) && (_0x3cabd9 += ' ' + _0x1f5664 + '="', _0x3cabd9 += w.escape(this['attributes'][_0x1f5664]), _0x3cabd9 += '"');
    this['classes'].length > 0 && (_0x3cabd9 += ' class ="' + w.escape(Je(this['classes'])) + '"'), _0x3cabd9 += '>';
    for (var _0x1cd79d = 0; _0x5b223e.WNsSX(_0x1cd79d, this['children'].length); _0x1cd79d++) _0x3cabd9 += this['children'][_0x1cd79d].toMarkup();
    return _0x3cabd9 += _0x5b223e.lMryI('</' + this['type'], '>'), _0x3cabd9;
  }
  ['toText']() {
    return this['children'].map(_0x2556c9 => _0x2556c9.toText()).join('');
  }
}, Dn = class {
  constructor(_0x26ca33) {
    this['text'] = void 0, this['text'] = _0x26ca33;
  }
  ['toNode']() {
    return document['createTextNo' + 'de'](this['text']);
  }
  ['toMarkup']() {
    return w.escape(this['toText']());
  }
  ['toText']() {
    return this['text'];
  }
}, Y = {
  'MathNode': En, 'TextNode': Dn, 'SpaceNode': class {
    constructor(_0x2011e8) {
      var _0x146a2e = {
        'NvbZB': function(_0x30508f, _0x194a52) {
          return _0x30508f <= _0x194a52;
        }, 'qeCWy': function(_0x32ea7f, _0x20632d) {
          return _0x32ea7f >= _0x20632d;
        }
      };
      this['width'] = void 0, this['character'] = void 0, this['width'] = _0x2011e8, this['character'] = _0x2011e8 >= 0.05555 && _0x146a2e.NvbZB(_0x2011e8, 0.05556) ? '\u200a': _0x2011e8 >= 0.1666 && _0x2011e8 <= 0.1667 ? '\u2009': _0x2011e8 >= 0.2222 && _0x2011e8 <= 0.2223 ? '\u2005': _0x2011e8 >= 0.2777 && _0x2011e8 <= 0.2778 ? '\u2005\u200a': _0x2011e8 >= -0.05556 && _0x2011e8 <= -0.05555 ? '\u200a⁣': _0x2011e8 >= -0.1667 && _0x146a2e.NvbZB(_0x2011e8, -0.1666) ? '\u2009⁣': _0x146a2e.qeCWy(_0x2011e8, -0.2223) && _0x2011e8 <= -0.2222 ? '\u205f⁣': _0x2011e8 >= -0.2778 && _0x2011e8 <= -0.2777 ? '\u2005⁣': null;
    }
    ['toNode']() {
      if (this['character']) return document['createTextNo' + 'de'](this['character']);
      var _0x54781e = document['createElemen' + 'tNS']('http://www.w' + '3.org/1998/M' + 'ath/MathML', 'mspace');
      return _0x54781e.setAttribute('width', A(this['width'])), _0x54781e;
    }
    ['toMarkup']() {
      var _0x555c2b = {
        'YoZPl': function(_0x3ef651, _0x321f26) {
          return _0x3ef651 + _0x321f26;
        }, 'PMEqU': function(_0x17273b, _0x5ae2ca) {
          return _0x17273b + _0x5ae2ca;
        }, 'FympL': function(_0x581f14, _0x581737) {
          return _0x581f14(_0x581737);
        }
      };
      return this['character'] ? _0x555c2b.YoZPl('<mtext>' + this['character'], '</mtext>'): _0x555c2b.PMEqU('<mspace widt' + 'h="' + _0x555c2b.FympL(A, this['width']), '"/>');
    }
    ['toText']() {
      return this['character'] ? this['character']: ' ';
    }
  }, 'newDocumentFragment': Tn
}, On = function(_0x3cc1bc, _0x561839, _0x59a68c) {
  var _0x466bd1 = {
    'cEOyc': function(_0x301738, _0x2eee2d) {
      return _0x301738 === _0x2eee2d;
    }
  };
  return j[_0x561839][_0x3cc1bc] && j[_0x561839][_0x3cc1bc].replace && _0x3cc1bc.charCodeAt(0) !== 55349 && !(_t['hasOwnProper' + 'ty'](_0x3cc1bc) && _0x59a68c && (_0x59a68c.fontFamily && _0x59a68c.fontFamily.slice(4, 6) === 'tt' || _0x59a68c.font && _0x466bd1.cEOyc(_0x59a68c.font.slice(4, 6), 'tt'))) && (_0x3cc1bc = j[_0x561839][_0x3cc1bc].replace), new Y[('TextNode')](_0x3cc1bc);
}, kn = function(_0x521106) {
  return _0x521106.length === 1 ? _0x521106[0]: new Y[('MathNode')]('mrow', _0x521106);
}, An = function(_0x30ee0d, _0x4652c5) {
  var _0x2106f6 = {
    'oaHqs': function(_0x274371, _0x497387) {
      return _0x274371 === _0x497387;
    }
  };
  if (_0x4652c5.fontFamily === 'texttt') return 'monospace';
  if (_0x4652c5.fontFamily === 'textsf') return _0x2106f6.oaHqs(_0x4652c5.fontShape, 'textit') && _0x4652c5.fontWeight === 'textbf' ? 'sans-serif-b' + 'old-italic': _0x4652c5.fontShape === 'textit' ? 'sans-serif-i' + 'talic': _0x4652c5.fontWeight === 'textbf' ? 'bold-sans-se' + 'rif': 'sans-serif';
  if (_0x4652c5.fontShape === 'textit' && _0x4652c5.fontWeight === 'textbf') return 'bold-italic';
  if (_0x4652c5.fontShape === 'textit') return 'italic';
  if (_0x4652c5.fontWeight === 'textbf') return 'bold';
  var _0x1692f6 = _0x4652c5.font;
  if (!_0x1692f6 || _0x1692f6 === 'mathnormal') return null;
  var _0x5ea7e2 = _0x30ee0d.mode;
  if (_0x1692f6 === 'mathit') return 'italic';
  if (_0x1692f6 === 'boldsymbol') return _0x30ee0d.type === 'textord' ? 'bold': 'bold-italic';
  if (_0x2106f6.oaHqs(_0x1692f6, 'mathbf')) return 'bold';
  if (_0x1692f6 === 'mathbb') return 'double-struc' + 'k';
  if (_0x1692f6 === 'mathsfit') return 'sans-serif-i' + 'talic';
  if (_0x1692f6 === 'mathfrak') return 'fraktur';
  if (_0x1692f6 === 'mathscr' || _0x1692f6 === 'mathcal') return 'script';
  if (_0x1692f6 === 'mathsf') return 'sans-serif';
  if (_0x1692f6 === 'mathtt') return 'monospace';
  var _0x4efca0 = _0x30ee0d.text;
  if (w.contains(['\\imath', '\\jmath'], _0x4efca0)) return null;
  j[_0x5ea7e2][_0x4efca0] && j[_0x5ea7e2][_0x4efca0].replace && (_0x4efca0 = j[_0x5ea7e2][_0x4efca0].replace);
  var _0x1ef3c4 = W.fontMap[_0x1692f6].fontName;
  return Re(_0x4efca0, _0x1ef3c4, _0x5ea7e2) ? W.fontMap[_0x1692f6].variant: null;
};
function jn(_0x52263f) {
  var _0xb902ce = {
    'hwtoo': function(_0x3da5b2, _0x5ac01a) {
      return _0x3da5b2 === _0x5ac01a;
    }
  };
  if (!_0x52263f) return!1;
  if (_0x52263f.type === 'mi' && _0x52263f.children.length === 1) {
    var _0x4c271c = _0x52263f.children[0];
    return _0x4c271c instanceof Dn && _0x4c271c.text === '.';
  }
  if (_0x52263f.type === 'mo' && _0xb902ce.hwtoo(_0x52263f.children.length, 1) && _0x52263f.getAttribute('separator') === 'true' && _0x52263f.getAttribute('lspace') === '0em' && _0x52263f.getAttribute('rspace') === '0em') {
    var _0xaec011 = _0x52263f.children[0];
    return _0xaec011 instanceof Dn && _0xb902ce.hwtoo(_0xaec011.text, ',');
  }
  return!1;
}
var Mn = function(_0x2855c3, _0x6901db, _0x1e681e) {
  var _0x30e502 = {
    'giOal': function(_0x5a22b6, _0x41dcc1) {
      return _0x5a22b6 === _0x41dcc1;
    }, 'GnNqk': function(_0x364472, _0x3a7a8c) {
      return _0x364472 < _0x3a7a8c;
    }, 'rEukG': function(_0x2f2d30, _0x2efbfd) {
      return _0x2f2d30 === _0x2efbfd;
    }, 'LxiFA': function(_0x153fbc, _0x50b1e7) {
      return _0x153fbc === _0x50b1e7;
    }, 'fZeEh': function(_0x366040, _0x17fad8) {
      return _0x366040 === _0x17fad8;
    }, 'KaKuB': function(_0x4c731d, _0x3b3b8d) {
      return _0x4c731d + _0x3b3b8d;
    }, 'wkSoa': function(_0x43ea4f, _0x4fdd6b) {
      return _0x43ea4f + _0x4fdd6b;
    }
  };
  if (_0x30e502.giOal(_0x2855c3.length, 1)) {
    var _0x57e010 = X(_0x2855c3[0], _0x6901db);
    return _0x1e681e && _0x57e010 instanceof En && _0x57e010.type === 'mo' && (_0x57e010.setAttribute('lspace', '0em'), _0x57e010.setAttribute('rspace', '0em')), [_0x57e010];
  }
  for (var _0x211853 = [], _0x43dbcc, _0x538798 = 0; _0x30e502.GnNqk(_0x538798, _0x2855c3.length); _0x538798++) {
    var _0x2e29d9 = X(_0x2855c3[_0x538798], _0x6901db);
    if (_0x2e29d9 instanceof En && _0x43dbcc instanceof En) {
      if (_0x2e29d9.type === 'mtext' && _0x30e502.rEukG(_0x43dbcc.type, 'mtext') && _0x30e502.LxiFA(_0x2e29d9.getAttribute('mathvariant'), _0x43dbcc.getAttribute('mathvariant'))) {
        _0x43dbcc.children.push(..._0x2e29d9.children);
        continue;
      }
      if (_0x2e29d9.type === 'mn' && _0x43dbcc.type === 'mn') {
        _0x43dbcc.children.push(..._0x2e29d9.children);
        continue;
      }
      if (jn(_0x2e29d9) && _0x43dbcc.type === 'mn') {
        _0x43dbcc.children.push(..._0x2e29d9.children);
        continue;
      }
      if (_0x2e29d9.type === 'mn' && jn(_0x43dbcc)) _0x2e29d9.children = [..._0x43dbcc.children, ..._0x2e29d9.children], _0x211853.pop();
      else {
        if ((_0x2e29d9.type === 'msup' || _0x30e502.giOal(_0x2e29d9.type, 'msub')) && _0x2e29d9.children.length >= 1 && (_0x43dbcc.type === 'mn' || jn(_0x43dbcc))) {
          var _0x513a23 = _0x2e29d9.children[0];
          _0x513a23 instanceof En && _0x513a23.type === 'mn' && (_0x513a23.children = [..._0x43dbcc.children, ..._0x513a23.children], _0x211853.pop());
        } else {
          if (_0x43dbcc.type === 'mi' && _0x43dbcc.children.length === 1) {
            var _0x5f080a = _0x43dbcc.children[0];
            if (_0x5f080a instanceof Dn && _0x5f080a.text === '̸' && (_0x30e502.fZeEh(_0x2e29d9.type, 'mo') || _0x30e502.fZeEh(_0x2e29d9.type, 'mi') || _0x2e29d9.type === 'mn')) {
              var _0x13aa7c = _0x2e29d9.children[0];
              _0x13aa7c instanceof Dn && _0x13aa7c.text.length > 0 && (_0x13aa7c.text = _0x30e502.KaKuB(_0x30e502.wkSoa(_0x13aa7c.text.slice(0, 1), '̸'), _0x13aa7c.text.slice(1)), _0x211853.pop());
            }
          }
        }
      }
    }
    _0x211853.push(_0x2e29d9), _0x43dbcc = _0x2e29d9;
  }
  return _0x211853;
}, Nn = function(_0x140ffc, _0x1d22b3, _0x4aef47) {
  var _0x41dd25 = {
    'uYkTB': function(_0x23cb2b, _0x3a40e0) {
      return _0x23cb2b(_0x3a40e0);
    }
  };
  return _0x41dd25.uYkTB(kn, Mn(_0x140ffc, _0x1d22b3, _0x4aef47));
}, X = function(_0x40abd1, _0x34df1b) {
  var _0x141139 = {
    'baUGL': function(_0x1dc52d, _0x444df3) {
      return _0x1dc52d + _0x444df3;
    }
  };
  if (!_0x40abd1) return new Y.MathNode('mrow');
  if (ln[_0x40abd1.type]) return ln[_0x40abd1.type](_0x40abd1, _0x34df1b);
  throw new m(_0x141139.baUGL('Got group of' + ' unknown typ' + 'e: \'', _0x40abd1.type) + '\'');
};
function Pn(_0x2d5342, _0x2e667e, _0x2eded1, _0x215774, _0x1b4199) {
  var _0x2f5dff = Mn(_0x2d5342, _0x2eded1), _0x3f6887 = _0x2f5dff.length === 1 && _0x2f5dff[0]instanceof En && w.contains(['mrow', 'mtable'], _0x2f5dff[0].type) ? _0x2f5dff[0]: new Y.MathNode('mrow', _0x2f5dff), _0x77ea5f = new Y.MathNode('annotation', [new Y.TextNode(_0x2e667e)]);
  _0x77ea5f.setAttribute('encoding', 'application/' + 'x-tex');
  var _0x737b9a = new Y[('MathNode')]('semantics', [_0x3f6887, _0x77ea5f]), _0x1cf202 = new Y[('MathNode')]('math', [_0x737b9a]);
  _0x1cf202.setAttribute('xmlns', 'http://www.w' + '3.org/1998/M' + 'ath/MathML'), _0x215774 && _0x1cf202.setAttribute('display', 'block');
  var _0x111bf5 = _0x1b4199 ? 'katex': 'katex-mathml';
  return W.makeSpan([_0x111bf5], [_0x1cf202]);
}
var Fn = function(_0x34552f) {
  return new We({
    'style': _0x34552f.displayMode ? O.DISPLAY: O.TEXT, 'maxSize': _0x34552f.maxSize, 'minRuleThickness': _0x34552f['minRuleThick' + 'ness']
  });
}, In = function(_0x4a659a, _0x29a24c) {
  if (_0x29a24c.displayMode) {
    var _0x3f4e22 = ['katex-displa' + 'y'];
    _0x29a24c.leqno && _0x3f4e22.push('leqno'), _0x29a24c.fleqn && _0x3f4e22.push('fleqn'), _0x4a659a = W.makeSpan(_0x3f4e22, [_0x4a659a]);
  }
  return _0x4a659a;
}, Ln = function(_0x1a0762, _0x16ecdd, _0x37cc5f) {
  var _0x4d598d = {
    'EnVni': function(_0x1ec619, _0x2a8a50) {
      return _0x1ec619 === _0x2a8a50;
    }
  }, _0x48df16 = Fn(_0x37cc5f), _0x5349eb;
  if (_0x4d598d.EnVni(_0x37cc5f.output, 'mathml')) return Pn(_0x1a0762, _0x16ecdd, _0x48df16, _0x37cc5f.displayMode, !0);
  if (_0x37cc5f.output === 'html') {
    var _0x4f8656 = wn(_0x1a0762, _0x48df16);
    _0x5349eb = W.makeSpan(['katex'], [_0x4f8656]);
  } else {
    var _0x3fb18c = Pn(_0x1a0762, _0x16ecdd, _0x48df16, _0x37cc5f.displayMode, !1), _0x4253db = wn(_0x1a0762, _0x48df16);
    _0x5349eb = W.makeSpan(['katex'], [_0x3fb18c, _0x4253db]);
  }
  return In(_0x5349eb, _0x37cc5f);
}, Rn = function(_0x2552b0, _0x365bc5, _0x490b0f) {
  var _0xb2769 = {
    'gJeZW': function(_0x5de46b, _0x338d08) {
      return _0x5de46b(_0x338d08);
    }
  }, _0x5c1f35 = wn(_0x2552b0, _0xb2769.gJeZW(Fn, _0x490b0f));
  return In(W.makeSpan(['katex'], [_0x5c1f35]), _0x490b0f);
}, zn = {
  'widehat': '^', 'widecheck': 'ˇ', 'widetilde': '~', 'utilde': '~', 'overleftarrow': '←', 'underleftarrow': '←', 'xleftarrow': '←', 'overrightarrow': '→', 'underrightarrow': '→', 'xrightarrow': '→', 'underbrace': '⏟', 'overbrace': '⏞', 'overgroup': '⏠', 'undergroup': '⏡', 'overleftrightarrow': '↔', 'underleftrightarrow': '↔', 'xleftrightarrow': '↔', 'Overrightarrow': '⇒', 'xRightarrow': '⇒', 'overleftharpoon': '↼', 'xleftharpoonup': '↼', 'overrightharpoon': '⇀', 'xrightharpoonup': '⇀', 'xLeftarrow': '⇐', 'xLeftrightarrow': '⇔', 'xhookleftarrow': '↩', 'xhookrightarrow': '↪', 'xmapsto': '↦', 'xrightharpoondown': '⇁', 'xleftharpoondown': '↽', 'xrightleftharpoons': '⇌', 'xleftrightharpoons': '⇋', 'xtwoheadleftarrow': '↞', 'xtwoheadrightarrow': '↠', 'xlongequal': '=', 'xtofrom': '⇄', 'xrightleftarrows': '⇄', 'xrightequilibrium': '⇌', 'xleftequilibrium': '⇋', '\\cdrightarrow': '→', '\\cdleftarrow': '←', '\\cdlongequal': '='
}, Bn = function(_0x380e67) {
  var _0x513aef = new Y.MathNode('mo', [new Y[('TextNode')](zn[_0x380e67.replace(/^\\/, '')])]);
  return _0x513aef.setAttribute('stretchy', 'true'), _0x513aef;
}, Vn = {
  'overrightarrow': [['rightarrow'], 0.888, 522, 'xMaxYMin'], 'overleftarrow': [['leftarrow'], 0.888, 522, 'xMinYMin'], 'underrightarrow': [['rightarrow'], 0.888, 522, 'xMaxYMin'], 'underleftarrow': [['leftarrow'], 0.888, 522, 'xMinYMin'], 'xrightarrow': [['rightarrow'], 1.469, 522, 'xMaxYMin'], '\\cdrightarrow': [['rightarrow'], 3, 522, 'xMaxYMin'], 'xleftarrow': [['leftarrow'], 1.469, 522, 'xMinYMin'], '\\cdleftarrow': [['leftarrow'], 3, 522, 'xMinYMin'], 'Overrightarrow': [['doublerighta' + 'rrow'], 0.888, 560, 'xMaxYMin'], 'xRightarrow': [['doublerighta' + 'rrow'], 1.526, 560, 'xMaxYMin'], 'xLeftarrow': [['doubleleftar' + 'row'], 1.526, 560, 'xMinYMin'], 'overleftharpoon': [['leftharpoon'], 0.888, 522, 'xMinYMin'], 'xleftharpoonup': [['leftharpoon'], 0.888, 522, 'xMinYMin'], 'xleftharpoondown': [['leftharpoond' + 'own'], 0.888, 522, 'xMinYMin'], 'overrightharpoon': [['rightharpoon'], 0.888, 522, 'xMaxYMin'], 'xrightharpoonup': [['rightharpoon'], 0.888, 522, 'xMaxYMin'], 'xrightharpoondown': [['rightharpoon' + 'down'], 0.888, 522, 'xMaxYMin'], 'xlongequal': [['longequal'], 0.888, 334, 'xMinYMin'], '\\cdlongequal': [['longequal'], 3, 334, 'xMinYMin'], 'xtwoheadleftarrow': [['twoheadlefta' + 'rrow'], 0.888, 334, 'xMinYMin'], 'xtwoheadrightarrow': [['twoheadright' + 'arrow'], 0.888, 334, 'xMaxYMin'], 'overleftrightarrow': [['leftarrow', 'rightarrow'], 0.888, 522], 'overbrace': [['leftbrace', 'midbrace', 'rightbrace'], 1.6, 548], 'underbrace': [['leftbraceund' + 'er', 'midbraceunde' + 'r', 'rightbraceun' + 'der'], 1.6, 548], 'underleftrightarrow': [['leftarrow', 'rightarrow'], 0.888, 522], 'xleftrightarrow': [['leftarrow', 'rightarrow'], 1.75, 522], 'xLeftrightarrow': [['doubleleftar' + 'row', 'doublerighta' + 'rrow'], 1.75, 560], 'xrightleftharpoons': [['leftharpoond' + 'ownplus', 'rightharpoon' + 'plus'], 1.75, 716], 'xleftrightharpoons': [['leftharpoonp' + 'lus', 'rightharpoon' + 'downplus'], 1.75, 716], 'xhookleftarrow': [['leftarrow', 'righthook'], 1.08, 522], 'xhookrightarrow': [['lefthook', 'rightarrow'], 1.08, 522], 'overlinesegment': [['leftlinesegm' + 'ent', 'rightlineseg' + 'ment'], 0.888, 522], 'underlinesegment': [['leftlinesegm' + 'ent', 'rightlineseg' + 'ment'], 0.888, 522], 'overgroup': [['leftgroup', 'rightgroup'], 0.888, 342], 'undergroup': [['leftgroupund' + 'er', 'rightgroupun' + 'der'], 0.888, 342], 'xmapsto': [['leftmapsto', 'rightarrow'], 1.5, 522], 'xtofrom': [['leftToFrom', 'rightToFrom'], 1.75, 528], 'xrightleftarrows': [['baraboveleft' + 'arrow', 'rightarrowab' + 'ovebar'], 1.75, 901], 'xrightequilibrium': [['baraboveshor' + 'tleftharpoon', 'rightharpoon' + 'aboveshortba' + 'r'], 1.75, 716], 'xleftequilibrium': [['shortbarabov' + 'eleftharpoon', 'shortrightha' + 'rpoonaboveba' + 'r'], 1.75, 716]
}, Hn = function(_0x1f6ac6) {
  return _0x1f6ac6.type === 'ordgroup' ? _0x1f6ac6.body.length: 1;
}, Un = {
  'encloseSpan': function(_0x10015f, _0x2635a4, _0x59336a, _0x564d56, _0x258233) {
    var _0x17ffd0 = {
      'fPfjx': function(_0x24dc73, _0x122d01) {
        return _0x24dc73 + _0x122d01;
      }, 'pAMdU': function(_0xbb69a1, _0x5381b3) {
        return _0xbb69a1(_0x5381b3);
      }
    }, _0x536ec0, _0x1ecd17 = _0x17ffd0.fPfjx(_0x10015f.height, _0x10015f.depth) + _0x59336a + _0x564d56;
    if (/fbox|color|angl/['test'](_0x2635a4)) {
      if (_0x536ec0 = W.makeSpan(['stretchy', _0x2635a4], [], _0x258233), _0x2635a4 === 'fbox') {
        var _0x14b6f7 = _0x258233.color && _0x258233.getColor();
        _0x14b6f7 && (_0x536ec0.style.borderColor = _0x14b6f7);
      }
    } else {
      var _0x50c175 = [];
      /^[bx]cancel$/['test'](_0x2635a4) && _0x50c175.push(new ot({
        'x1': '0', 'y1': '0', 'x2': '100%', 'y2': '100%', 'stroke-width': '0.046em'
      })), /^x?cancel$/['test'](_0x2635a4) && _0x50c175.push(new ot({
        'x1': '0', 'y1': '100%', 'x2': '100%', 'y2': '0', 'stroke-width': '0.046em'
      }));
      var _0x2d9979 = new it(_0x50c175, {
        'width': '100%', 'height': A(_0x1ecd17)
      });
      _0x536ec0 = W.makeSvgSpan([], [_0x2d9979], _0x258233);
    }
    return _0x536ec0.height = _0x1ecd17, _0x536ec0.style.height = _0x17ffd0.pAMdU(A, _0x1ecd17), _0x536ec0;
  }, 'mathMLnode': Bn, 'svgSpan': function(_0xb57742, _0x2f5dad) {
    var _0x4bd8d7 = {
      'HippS': function(_0x55e829, _0x1a0f20) {
        return _0x55e829 + _0x1a0f20;
      }, 'lxKfl': function(_0x307a1f, _0x3deca5) {
        return _0x307a1f === _0x3deca5;
      }, 'mFrHI': function(_0x10911c) {
        return _0x10911c();
      }
    };
    function _0x5e52e9() {
      var _0x2e24f2 = 400000, _0x3e0de6 = _0xb57742.label.slice(1);
      if (w.contains(['widehat', 'widecheck', 'widetilde', 'utilde'], _0x3e0de6)) {
        var _0x294905 = Hn(_0xb57742.base), _0x3fad34, _0x1016bb, _0x5eb16a;
        if (_0x294905 > 5) _0x3e0de6 === 'widehat' || _0x3e0de6 === 'widecheck' ? (_0x3fad34 = 420, _0x2e24f2 = 2364, _0x5eb16a = 0.42, _0x1016bb = _0x3e0de6 + '4'): (_0x3fad34 = 312, _0x2e24f2 = 2340, _0x5eb16a = 0.34, _0x1016bb = 'tilde4');
        else {
          var _0x26051a = [1, 1, 2, 2, 3, 3][_0x294905];
          _0x3e0de6 === 'widehat' || _0x3e0de6 === 'widecheck' ? (_0x2e24f2 = [0, 1062, 2364, 2364, 2364][_0x26051a], _0x3fad34 = [0, 239, 300, 360, 420][_0x26051a], _0x5eb16a = [0, 0.24, 0.3, 0.3, 0.36, 0.42][_0x26051a], _0x1016bb = _0x3e0de6 + _0x26051a): (_0x2e24f2 = [0, 600, 1033, 2339, 2340][_0x26051a], _0x3fad34 = [0, 260, 286, 306, 312][_0x26051a], _0x5eb16a = [0, 0.26, 0.286, 0.3, 0.306, 0.34][_0x26051a], _0x1016bb = _0x4bd8d7.HippS('tilde', _0x26051a));
        }
        var _0x203a0c = new it([new at(_0x1016bb)], {
          'width': '100%', 'height': A(_0x5eb16a), 'viewBox': _0x4bd8d7.HippS('0 0 ', _0x2e24f2) + ' ' + _0x3fad34, 'preserveAspectRatio': 'none'
        });
        return {
          'span': W.makeSvgSpan([], [_0x203a0c], _0x2f5dad), 'minWidth': 0, 'height': _0x5eb16a
        };
      }
      var _0x29a305 = [], _0x44ca3b = Vn[_0x3e0de6], [_0x4b0b59, _0x521f58, _0x2544f1] = _0x44ca3b, _0x917b20 = _0x2544f1 / 1000, _0x204b8e = _0x4b0b59.length, _0x5554ab, _0x43ab78;
      if (_0x204b8e === 1) {
        var _0x4c9ef1 = _0x44ca3b[3];
        _0x5554ab = ['hide-tail'], _0x43ab78 = [_0x4c9ef1];
      } else {
        if (_0x204b8e === 2) _0x5554ab = ['halfarrow-le' + 'ft', 'halfarrow-ri' + 'ght'], _0x43ab78 = ['xMinYMin', 'xMaxYMin'];
        else {
          if (_0x4bd8d7.lxKfl(_0x204b8e, 3)) _0x5554ab = ['brace-left', 'brace-center', 'brace-right'], _0x43ab78 = ['xMinYMin', 'xMidYMin', 'xMaxYMin'];
          else throw Error('Correct kate' + 'xImagesData ' + 'or update co' + 'de here to s' + 'upport\n     ' + '            ' + '   ' + _0x204b8e + ' children.');
        }
      }
      for (var _0x2dc73f = 0; _0x2dc73f < _0x204b8e; _0x2dc73f++) {
        var _0x4ef50e = new it([new at(_0x4b0b59[_0x2dc73f])], {
          'width': '400em', 'height': A(_0x917b20), 'viewBox': '0 0 ' + _0x2e24f2 + ' ' + _0x2544f1, 'preserveAspectRatio': _0x43ab78[_0x2dc73f] + ' slice'
        }), _0x479a2c = W.makeSvgSpan([_0x5554ab[_0x2dc73f]], [_0x4ef50e], _0x2f5dad);
        if (_0x204b8e === 1) return {
          'span': _0x479a2c, 'minWidth': _0x521f58, 'height': _0x917b20
        };
        _0x479a2c.style.height = A(_0x917b20), _0x29a305.push(_0x479a2c);
      }
      return {
        'span': W.makeSpan(['stretchy'], _0x29a305, _0x2f5dad), 'minWidth': _0x521f58, 'height': _0x917b20
      };
    }
    var {
      span: _0x133d0b, minWidth: _0x26a1a4, height: _0x556d5d
    }
    = _0x4bd8d7.mFrHI(_0x5e52e9);
    return _0x133d0b.height = _0x556d5d, _0x133d0b.style.height = A(_0x556d5d), _0x26a1a4 > 0 && (_0x133d0b.style.minWidth = A(_0x26a1a4)), _0x133d0b;
  }
};
function Z(_0x5bcc0c, _0x43fe92) {
  var _0x53b7fc = {
    'BYMAy': function(_0x5a1bee, _0x460fff) {
      return _0x5a1bee + _0x460fff;
    }
  };
  if (!_0x5bcc0c || _0x5bcc0c.type !== _0x43fe92) throw Error(_0x53b7fc.BYMAy('Expected nod' + 'e of type ' + _0x43fe92, ', but got ') + (_0x5bcc0c ? 'node of type' + ' ' + _0x5bcc0c.type: String(_0x5bcc0c)));
  return _0x5bcc0c;
}
function Wn(_0x2c0240) {
  var _0x4b9280 = {
    'cQVkY': function(_0x598b0d, _0x564b48) {
      return _0x598b0d + _0x564b48;
    }, 'tPOUU': function(_0x25be41, _0x4f9161) {
      return _0x25be41(_0x4f9161);
    }
  }, _0x2e3ec8 = Gn(_0x2c0240);
  if (!_0x2e3ec8) throw Error('Expected nod' + 'e of symbol ' + 'group type, ' + 'but got ' + (_0x2c0240 ? _0x4b9280.cQVkY('node of type' + ' ', _0x2c0240.type): _0x4b9280.tPOUU(String, _0x2c0240)));
  return _0x2e3ec8;
}
function Gn(_0x40fc75) {
  var _0x4e9c8e = {
    'sukoE': function(_0x4d5602, _0x393611) {
      return _0x4d5602 === _0x393611;
    }
  };
  return _0x40fc75 && (_0x4e9c8e.sukoE(_0x40fc75.type, 'atom') || ut['hasOwnProper' + 'ty'](_0x40fc75.type)) ? _0x40fc75: null;
}
var Kn = (_0x2d0436, _0x1a655b) => {
  var _0x5915a2 = {
    'TwGWd': function(_0x5f32a7, _0x4df31b) {
      return _0x5f32a7 === _0x4df31b;
    }, 'DxGVW': function(_0x47aaff, _0x53687a) {
      return _0x47aaff + _0x53687a;
    }
  }, _0x26b478, _0x22e3d9, _0x2ca374;
  _0x2d0436 && _0x5915a2.TwGWd(_0x2d0436.type, 'supsub') ? (_0x22e3d9 = Z(_0x2d0436.base, 'accent'), _0x26b478 = _0x22e3d9.base, _0x2d0436.base = _0x26b478, _0x2ca374 = ct(J(_0x2d0436, _0x1a655b)), _0x2d0436.base = _0x22e3d9): (_0x22e3d9 = Z(_0x2d0436, 'accent'), _0x26b478 = _0x22e3d9.base);
  var _0x1cc006 = J(_0x26b478, _0x1a655b['havingCrampe' + 'dStyle']()), _0x4e8d9f = _0x22e3d9.isShifty && w['isCharacterB' + 'ox'](_0x26b478), _0x1b862 = 0;
  _0x4e8d9f && (_0x1b862 = st(J(w.getBaseElem(_0x26b478), _0x1a655b['havingCrampe' + 'dStyle']())).skew);
  var _0x3a3993 = _0x22e3d9.label === '\\c', _0x291a0c = _0x3a3993 ? _0x1cc006.height + _0x1cc006.depth: Math.min(_0x1cc006.height, _0x1a655b.fontMetrics().xHeight), _0x17e380;
  if (_0x22e3d9.isStretchy) _0x17e380 = Un.svgSpan(_0x22e3d9, _0x1a655b), _0x17e380 = W.makeVList({
    'positionType': 'firstBaselin' + 'e', 'children': [{
      'type': 'elem', 'elem': _0x1cc006
    }, {
      'type': 'elem', 'elem': _0x17e380, 'wrapperClasses': ['svg-align'], 'wrapperStyle': _0x1b862 > 0 ? {
        'width': _0x5915a2.DxGVW('calc(100% - ' + A(2 * _0x1b862), ')'), 'marginLeft': A(2 * _0x1b862)
      }
      : void 0
    }]
  }, _0x1a655b);
  else {
    var _0x38cf30, _0x17654c;
    _0x22e3d9.label === '\\vec' ? (_0x38cf30 = W.staticSvg('vec', _0x1a655b), _0x17654c = W.svgData.vec[1]): (_0x38cf30 = W.makeOrd({
      'mode': _0x22e3d9.mode, 'text': _0x22e3d9.label
    }, _0x1a655b, 'textord'), _0x38cf30 = st(_0x38cf30), _0x38cf30.italic = 0, _0x17654c = _0x38cf30.width, _0x3a3993 && (_0x291a0c += _0x38cf30.depth)), _0x17e380 = W.makeSpan(['accent-body'], [_0x38cf30]);
    var _0x298c19 = _0x22e3d9.label === '\\textcircled';
    _0x298c19 && (_0x17e380.classes.push('accent-full'), _0x291a0c = _0x1cc006.height);
    var _0x5363e1 = _0x1b862;
    _0x298c19 || (_0x5363e1 -= _0x17654c / 2), _0x17e380.style.left = A(_0x5363e1), _0x22e3d9.label === '\\textcircled' && (_0x17e380.style.top = '.2em'), _0x17e380 = W.makeVList({
      'positionType': 'firstBaselin' + 'e', 'children': [{
        'type': 'elem', 'elem': _0x1cc006
      }, {
        'type': 'kern', 'size': -_0x291a0c
      }, {
        'type': 'elem', 'elem': _0x17e380
      }]
    }, _0x1a655b);
  }
  var _0x354327 = W.makeSpan(['mord', 'accent'], [_0x17e380], _0x1a655b);
  return _0x2ca374 ? (_0x2ca374.children[0] = _0x354327, _0x2ca374.height = Math.max(_0x354327.height, _0x2ca374.height), _0x2ca374.classes[0] = 'mord', _0x2ca374): _0x354327;
}, qn = (_0x33566e, _0x5c427c) => {
  var _0x2dc961 = {
    'gsOsZ': function(_0x3af136, _0x3d6bb2, _0x2d3060) {
      return _0x3af136(_0x3d6bb2, _0x2d3060);
    }
  }, _0x474af5 = _0x33566e.isStretchy ? Un.mathMLnode(_0x33566e.label): new Y[('MathNode')]('mo', [On(_0x33566e.label, _0x33566e.mode)]), _0x2be701 = new Y[('MathNode')]('mover', [_0x2dc961.gsOsZ(X, _0x33566e.base, _0x5c427c), _0x474af5]);
  return _0x2be701.setAttribute('accent', 'true'), _0x2be701;
}, Jn = new RegExp(['\\acute', '\\grave', '\\ddot', '\\tilde', '\\bar', '\\breve', '\\check', '\\hat', '\\vec', '\\dot', '\\mathring'].map(_0x330847 => '\\' + _0x330847).join('|'));
K({
  'type': 'accent', 'names': ['\\acute', '\\grave', '\\ddot', '\\tilde', '\\bar', '\\breve', '\\check', '\\hat', '\\vec', '\\dot', '\\mathring', '\\widecheck', '\\widehat', '\\widetilde', '\\overrightar' + 'row', '\\overleftarr' + 'ow', '\\Overrightar' + 'row', '\\overleftrig' + 'htarrow', '\\overgroup', '\\overlineseg' + 'ment', '\\overlefthar' + 'poon', '\\overrightha' + 'rpoon'], 'props': {
    'numArgs': 1
  }, 'handler': (_0xcba976, _0x45506f) => {
    var _0x3d8153 = {
      'hDRNw': function(_0x461c08, _0x5ee1d5) {
        return _0x461c08(_0x5ee1d5);
      }
    }, _0x188dbb = _0x3d8153.hDRNw(dn, _0x45506f[0]), _0x201da8 = !Jn.test(_0xcba976.funcName), _0x4ed54d = !_0x201da8 || _0xcba976.funcName === '\\widehat' || _0xcba976.funcName === '\\widetilde' || _0xcba976.funcName === '\\widecheck';
    return {
      'type': 'accent', 'mode': _0xcba976.parser.mode, 'label': _0xcba976.funcName, 'isStretchy': _0x201da8, 'isShifty': _0x4ed54d, 'base': _0x188dbb
    };
  }, 'htmlBuilder': Kn, 'mathmlBuilder': qn
}), K({
  'type': 'accent', 'names': ['\\\'', '\\`', '\\^', '\\~', '\\=', '\\u', '\\.', '\\"', '\\c', '\\r', '\\H', '\\v', '\\textcircled'], 'props': {
    'numArgs': 1, 'allowedInText': !0, 'allowedInMath': !0, 'argTypes': ['primitive']
  }, 'handler': (_0x802830, _0x9a7cd5) => {
    var _0x13ff35 = _0x9a7cd5[0], _0x3e2885 = _0x802830.parser.mode;
    return _0x3e2885 === 'math' && (_0x802830.parser.settings['reportNonstr' + 'ict']('mathVsTextAc' + 'cents', 'LaTeX\'s acce' + 'nt ' + _0x802830.funcName + (' works only ' + 'in text mode')), _0x3e2885 = 'text'), {
      'type': 'accent', 'mode': _0x3e2885, 'label': _0x802830.funcName, 'isStretchy': !1, 'isShifty': !0, 'base': _0x13ff35
    };
  }, 'htmlBuilder': Kn, 'mathmlBuilder': qn
}), K({
  'type': 'accentUnder', 'names': ['\\underleftar' + 'row', '\\underrighta' + 'rrow', '\\underleftri' + 'ghtarrow', '\\undergroup', '\\underlinese' + 'gment', '\\utilde'], 'props': {
    'numArgs': 1
  }, 'handler': (_0x11e479, _0x47dd24) => {
    var {
      parser: _0x2b4cdd, funcName: _0x4758f7
    }
    = _0x11e479, _0x88425 = _0x47dd24[0];
    return {
      'type': 'accentUnder', 'mode': _0x2b4cdd.mode, 'label': _0x4758f7, 'base': _0x88425
    };
  }, 'htmlBuilder': (_0x339a27, _0xfd7edf) => {
    var _0x16752f = {
      'EEwvP': function(_0x9b95af, _0x118dd8) {
        return _0x9b95af === _0x118dd8;
      }
    }, _0x1ae461 = J(_0x339a27.base, _0xfd7edf), _0x5579f8 = Un.svgSpan(_0x339a27, _0xfd7edf), _0x21806c = _0x16752f.EEwvP(_0x339a27.label, '\\utilde') ? 0.12: 0, _0x3c6e46 = W.makeVList({
      'positionType': 'top', 'positionData': _0x1ae461.height, 'children': [{
        'type': 'elem', 'elem': _0x5579f8, 'wrapperClasses': ['svg-align']
      }, {
        'type': 'kern', 'size': _0x21806c
      }, {
        'type': 'elem', 'elem': _0x1ae461
      }]
    }, _0xfd7edf);
    return W.makeSpan(['mord', 'accentunder'], [_0x3c6e46], _0xfd7edf);
  }, 'mathmlBuilder': (_0x742c90, _0x5c610f) => {
    var _0x31899e = Un.mathMLnode(_0x742c90.label), _0x903cbc = new Y[('MathNode')]('munder', [X(_0x742c90.base, _0x5c610f), _0x31899e]);
    return _0x903cbc.setAttribute('accentunder', 'true'), _0x903cbc;
  }
});
var Yn = _0xe98169 => {
  var _0x2404b0 = new Y[('MathNode')]('mpadded', _0xe98169 ? [_0xe98169]: []);
  return _0x2404b0.setAttribute('width', '+0.6em'), _0x2404b0.setAttribute('lspace', '0.3em'), _0x2404b0;
};
K({
  'type': 'xArrow', 'names': ['\\xleftarrow', '\\xrightarrow', '\\xLeftarrow', '\\xRightarrow', '\\xleftrighta' + 'rrow', '\\xLeftrighta' + 'rrow', '\\xhookleftar' + 'row', '\\xhookrighta' + 'rrow', '\\xmapsto', '\\xrightharpo' + 'ondown', '\\xrightharpo' + 'onup', '\\xleftharpoo' + 'ndown', '\\xleftharpoo' + 'nup', '\\xrightlefth' + 'arpoons', '\\xleftrighth' + 'arpoons', '\\xlongequal', '\\xtwoheadrig' + 'htarrow', '\\xtwoheadlef' + 'tarrow', '\\xtofrom', '\\xrightlefta' + 'rrows', '\\xrightequil' + 'ibrium', '\\xleftequili' + 'brium', '\\\\cdrightarr' + 'ow', '\\\\cdleftarro' + 'w', '\\\\cdlongequa' + 'l'], 'props': {
    'numArgs': 1, 'numOptionalArgs': 1
  }, 'handler'(_0x183f37, _0x40df1f, _0x307596) {
    var {
      parser: _0x428c76, funcName: _0x4a203a
    }
    = _0x183f37;
    return {
      'type': 'xArrow', 'mode': _0x428c76.mode, 'label': _0x4a203a, 'body': _0x40df1f[0], 'below': _0x307596[0]
    };
  }, 'htmlBuilder'(_0x5dc5e7, _0xf3fa28) {
    var _0x3a78e7 = {
      'YEZYW': function(_0x55b3ba, _0x1d9804) {
        return _0x55b3ba + _0x1d9804;
      }, 'CkubO': function(_0x35a78e, _0x4830de) {
        return _0x35a78e * _0x4830de;
      }, 'pvmYC': function(_0x4601db, _0x6aa6bd) {
        return _0x4601db === _0x6aa6bd;
      }, 'MCwPu': function(_0x467a5a, _0x1595ae) {
        return _0x467a5a * _0x1595ae;
      }
    }, _0x290d50 = _0xf3fa28.style, _0x148e1d = _0xf3fa28.havingStyle(_0x290d50.sup()), _0x39c649 = W.wrapFragment(J(_0x5dc5e7.body, _0x148e1d, _0xf3fa28), _0xf3fa28), _0x43b72d = _0x5dc5e7.label.slice(0, 2) === '\\x' ? 'x': 'cd';
    _0x39c649.classes.push(_0x43b72d + '-arrow-pad');
    var _0x169573;
    _0x5dc5e7.below && (_0x148e1d = _0xf3fa28.havingStyle(_0x290d50.sub()), _0x169573 = W.wrapFragment(J(_0x5dc5e7.below, _0x148e1d, _0xf3fa28), _0xf3fa28), _0x169573.classes.push(_0x43b72d + '-arrow-pad'));
    var _0x5c8301 = Un.svgSpan(_0x5dc5e7, _0xf3fa28), _0x285e47 = _0x3a78e7.YEZYW(-_0xf3fa28.fontMetrics().axisHeight, _0x3a78e7.CkubO(0.5, _0x5c8301.height)), _0x1fee00 = -_0xf3fa28.fontMetrics().axisHeight - 0.5 * _0x5c8301.height - 0.111;
    (_0x39c649.depth > 0.25 || _0x3a78e7.pvmYC(_0x5dc5e7.label, '\\xleftequili' + 'brium')) && (_0x1fee00 -= _0x39c649.depth);
    var _0x483a40;
    if (_0x169573) {
      var _0x27d5c1 = -_0xf3fa28.fontMetrics().axisHeight + _0x169573.height + _0x3a78e7.MCwPu(0.5, _0x5c8301.height) + 0.111;
      _0x483a40 = W.makeVList({
        'positionType': 'individualSh' + 'ift', 'children': [{
          'type': 'elem', 'elem': _0x39c649, 'shift': _0x1fee00
        }, {
          'type': 'elem', 'elem': _0x5c8301, 'shift': _0x285e47
        }, {
          'type': 'elem', 'elem': _0x169573, 'shift': _0x27d5c1
        }]
      }, _0xf3fa28);
    } else _0x483a40 = W.makeVList({
      'positionType': 'individualSh' + 'ift', 'children': [{
        'type': 'elem', 'elem': _0x39c649, 'shift': _0x1fee00
      }, {
        'type': 'elem', 'elem': _0x5c8301, 'shift': _0x285e47
      }]
    }, _0xf3fa28);
    return _0x483a40.children[0].children[0].children[1].classes.push('svg-align'), W.makeSpan(['mrel', 'x-arrow'], [_0x483a40], _0xf3fa28);
  }, 'mathmlBuilder'(_0x22716d, _0x9bf280) {
    var _0x5ba218 = Un.mathMLnode(_0x22716d.label);
    _0x5ba218.setAttribute('minsize', _0x22716d.label.charAt(0) === 'x' ? '1.75em': '3.0em');
    var _0xd620db;
    if (_0x22716d.body) {
      var _0x277598 = Yn(X(_0x22716d.body, _0x9bf280));
      if (_0x22716d.below) {
        var _0x4b2617 = Yn(X(_0x22716d.below, _0x9bf280));
        _0xd620db = new Y[('MathNode')]('munderover', [_0x5ba218, _0x4b2617, _0x277598]);
      } else _0xd620db = new Y.MathNode('mover', [_0x5ba218, _0x277598]);
    } else {
      if (_0x22716d.below) {
        var _0x35dcd1 = Yn(X(_0x22716d.below, _0x9bf280));
        _0xd620db = new Y.MathNode('munder', [_0x5ba218, _0x35dcd1]);
      } else _0xd620db = Yn(), _0xd620db = new Y[('MathNode')]('mover', [_0x5ba218, _0xd620db]);
    }
    return _0xd620db;
  }
});
var Xn = W.makeSpan;
function Zn(_0x5c56a0, _0x25dbdc) {
  var _0x3e921e = _n(_0x5c56a0.body, _0x25dbdc, !0);
  return Xn([_0x5c56a0.mclass], _0x3e921e, _0x25dbdc);
}
function Qn(_0x1f4ed3, _0x38787a) {
  var _0x1afad2 = {
    'nMBHi': function(_0x24d510, _0xe8abf5, _0x551194) {
      return _0x24d510(_0xe8abf5, _0x551194);
    }, 'WsLWM': function(_0x27808d, _0x1bca6e) {
      return _0x27808d === _0x1bca6e;
    }, 'sQKPu': function(_0x5d0805, _0x2901ea) {
      return _0x5d0805 === _0x2901ea;
    }
  }, _0x24484c, _0x422158 = _0x1afad2.nMBHi(Mn, _0x1f4ed3.body, _0x38787a);
  return _0x1f4ed3.mclass === 'minner' ? _0x24484c = new Y[('MathNode')]('mpadded', _0x422158): _0x1f4ed3.mclass === 'mord' ? _0x1f4ed3['isCharacterB' + 'ox'] ? (_0x24484c = _0x422158[0], _0x24484c.type = 'mi'): _0x24484c = new Y[('MathNode')]('mi', _0x422158): (_0x1f4ed3['isCharacterB' + 'ox'] ? (_0x24484c = _0x422158[0], _0x24484c.type = 'mo'): _0x24484c = new Y[('MathNode')]('mo', _0x422158), _0x1afad2.WsLWM(_0x1f4ed3.mclass, 'mbin') ? (_0x24484c.attributes.lspace = '0.22em', _0x24484c.attributes.rspace = '0.22em'): _0x1afad2.WsLWM(_0x1f4ed3.mclass, 'mpunct') ? (_0x24484c.attributes.lspace = '0em', _0x24484c.attributes.rspace = '0.17em'): _0x1afad2.sQKPu(_0x1f4ed3.mclass, 'mopen') || _0x1f4ed3.mclass === 'mclose' ? (_0x24484c.attributes.lspace = '0em', _0x24484c.attributes.rspace = '0em'): _0x1afad2.WsLWM(_0x1f4ed3.mclass, 'minner') && (_0x24484c.attributes.lspace = '0.0556em', _0x24484c.attributes.width = '+0.1111em')), _0x24484c;
}
K({
  'type': 'mclass', 'names': ['\\mathord', '\\mathbin', '\\mathrel', '\\mathopen', '\\mathclose', '\\mathpunct', '\\mathinner'], 'props': {
    'numArgs': 1, 'primitive': !0
  }, 'handler'(_0x32495b, _0x571a2b) {
    var _0x2be94a = {
      'keNUr': function(_0x239a0b, _0x2e0da2) {
        return _0x239a0b + _0x2e0da2;
      }
    }, {
      parser: _0x102326, funcName: _0x7d318f
    }
    = _0x32495b, _0x564f6e = _0x571a2b[0];
    return {
      'type': 'mclass', 'mode': _0x102326.mode, 'mclass': _0x2be94a.keNUr('m', _0x7d318f.slice(5)), 'body': q(_0x564f6e), 'isCharacterBox': w['isCharacterB' + 'ox'](_0x564f6e)
    };
  }, 'htmlBuilder': Zn, 'mathmlBuilder': Qn
});
var $n = _0xf04121 => {
  var _0x325e29 = {
    'uICpD': function(_0x13c902, _0x52f5f9) {
      return _0x13c902 === _0x52f5f9;
    }
  }, _0x2a5017 = _0xf04121.type === 'ordgroup' && _0xf04121.body.length ? _0xf04121.body[0]: _0xf04121;
  return _0x325e29.uICpD(_0x2a5017.type, 'atom') && (_0x2a5017.family === 'bin' || _0x2a5017.family === 'rel') ? 'm' + _0x2a5017.family: 'mord';
};
K({
  'type': 'mclass', 'names': ['\\@binrel'], 'props': {
    'numArgs': 2
  }, 'handler'(_0x331222, _0x349757) {
    var _0x15d831 = {
      'QFZtH': function(_0x29d7d8, _0x91e267) {
        return _0x29d7d8(_0x91e267);
      }
    }, {
      parser: _0x598aa6
    }
    = _0x331222;
    return {
      'type': 'mclass', 'mode': _0x598aa6.mode, 'mclass': $n(_0x349757[0]), 'body': _0x15d831.QFZtH(q, _0x349757[1]), 'isCharacterBox': w['isCharacterB' + 'ox'](_0x349757[1])
    };
  }
}), K({
  'type': 'mclass', 'names': ['\\stackrel', '\\overset', '\\underset'], 'props': {
    'numArgs': 2
  }, 'handler'(_0x174ea1, _0x5ce0d3) {
    var {
      parser: _0x33dc9a, funcName: _0x2f8be3
    }
    = _0x174ea1, _0x13d147 = _0x5ce0d3[1], _0x2364c0 = _0x5ce0d3[0], _0x5ad985 = _0x2f8be3 === '\\stackrel' ? 'mrel': $n(_0x13d147), _0x18edd7 = {
      'type': 'op', 'mode': _0x13d147.mode, 'limits': !0, 'alwaysHandleSupSub': !0, 'parentIsSupSub': !1, 'symbol': !1, 'suppressBaseShift': _0x2f8be3 !== '\\stackrel', 'body': q(_0x13d147)
    }, _0x34639d = {
      'type': 'supsub', 'mode': _0x2364c0.mode, 'base': _0x18edd7, 'sup': _0x2f8be3 === '\\underset' ? null: _0x2364c0, 'sub': _0x2f8be3 === '\\underset' ? _0x2364c0: null
    };
    return {
      'type': 'mclass', 'mode': _0x33dc9a.mode, 'mclass': _0x5ad985, 'body': [_0x34639d], 'isCharacterBox': w['isCharacterB' + 'ox'](_0x34639d)
    };
  }, 'htmlBuilder': Zn, 'mathmlBuilder': Qn
}), K({
  'type': 'pmb', 'names': ['\\pmb'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler'(_0x51a3b8, _0x158816) {
    var _0x37599f = {
      'HCkTH': function(_0x236580, _0x38c81a) {
        return _0x236580(_0x38c81a);
      }
    }, {
      parser: _0x3f32f9
    }
    = _0x51a3b8;
    return {
      'type': 'pmb', 'mode': _0x3f32f9.mode, 'mclass': _0x37599f.HCkTH($n, _0x158816[0]), 'body': q(_0x158816[0])
    };
  }, 'htmlBuilder'(_0x4c36d2, _0x23e417) {
    var _0xf93550 = {
      'LmyFa': function(_0x1665dc, _0x3b8696, _0x3a34fd, _0x1cea48) {
        return _0x1665dc(_0x3b8696, _0x3a34fd, _0x1cea48);
      }
    }, _0xfb7943 = _0xf93550.LmyFa(_n, _0x4c36d2.body, _0x23e417, !0), _0x302d61 = W.makeSpan([_0x4c36d2.mclass], _0xfb7943, _0x23e417);
    return _0x302d61.style.textShadow = '0.02em 0.01e' + 'm 0.04px', _0x302d61;
  }, 'mathmlBuilder'(_0x29396c, _0x5c4c3f) {
    var _0x363b44 = Mn(_0x29396c.body, _0x5c4c3f), _0x29b8f2 = new Y.MathNode('mstyle', _0x363b44);
    return _0x29b8f2.setAttribute('style', 'text-shadow:' + ' 0.02em 0.01' + 'em 0.04px'), _0x29b8f2;
  }
});
var er = {
  '>': '\\\\cdrightarr' + 'ow', '<': '\\\\cdleftarro' + 'w', '=': '\\\\cdlongequa' + 'l', 'A': '\\uparrow', 'V': '\\downarrow', '|': '\\Vert', '.': 'no arrow'
}, tr = () => ({
  'type': 'styling', 'body': [], 'mode': 'math', 'style': 'display'
}), nr = _0x5408ea => _0x5408ea.type === 'textord' && _0x5408ea.text === '@', rr = (_0x5a12a0, _0x30d1a3) => (_0x5a12a0.type === 'mathord' || _0x5a12a0.type === 'atom') && _0x5a12a0.text === _0x30d1a3;
function ir(_0x535561, _0x137921, _0x546954) {
  var _0xbf096c = er[_0x535561];
  switch (_0xbf096c) {
    case '\\\\cdrightarr' + 'ow': case '\\\\cdleftarro' + 'w': return _0x546954.callFunction(_0xbf096c, [_0x137921[0]], [_0x137921[1]]);
    case '\\uparrow': case '\\downarrow': var _0x5c7a17 = _0x546954.callFunction('\\\\cdleft', [_0x137921[0]], []), _0x411ebe = {
      'type': 'atom', 'text': _0xbf096c, 'mode': 'math', 'family': 'rel'
    }, _0x2363da = {
      'type': 'ordgroup', 'mode': 'math', 'body': [_0x5c7a17, _0x546954.callFunction('\\Big', [_0x411ebe], []), _0x546954.callFunction('\\\\cdright', [_0x137921[1]], [])]
    };
    return _0x546954.callFunction('\\\\cdparent', [_0x2363da], []);
    case '\\\\cdlongequa' + 'l': return _0x546954.callFunction('\\\\cdlongequa' + 'l', [], []);
    case '\\Vert': return _0x546954.callFunction('\\Big', [{
      'type': 'textord', 'text': '\\Vert', 'mode': 'math'
    }], []);
    default: return {
      'type': 'textord', 'text': ' ', 'mode': 'math'
    };
  }
}
function ar(_0x117df6) {
  var _0x17b894 = {
    'wRThq': function(_0x203abb, _0x56a471) {
      return _0x203abb === _0x56a471;
    }, 'kvWvu': function(_0x11faf9, _0x4a520e) {
      return _0x11faf9(_0x4a520e);
    }, 'YLoaw': function(_0x48b080, _0x105b89) {
      return _0x48b080 > _0x105b89;
    }, 'QjbrC': function(_0x59781c, _0x19a9e2) {
      return _0x59781c < _0x19a9e2;
    }, 'yzMRu': function(_0x52c119, _0xc34397) {
      return _0x52c119(_0xc34397);
    }
  }, _0x5d4f69 = [];
  for (_0x117df6.gullet.beginGroup(), _0x117df6.gullet.macros.set('\\cr', '\\\\\\relax'), _0x117df6.gullet.beginGroup(); ; ) {
    _0x5d4f69.push(_0x117df6['parseExpress' + 'ion'](!1, '\\\\')), _0x117df6.gullet.endGroup(), _0x117df6.gullet.beginGroup();
    var _0x566aca = _0x117df6.fetch().text;
    if (_0x17b894.wRThq(_0x566aca, '&') || _0x566aca === '\\\\') _0x117df6.consume();
    else {
      if (_0x566aca === '\\end') {
        _0x5d4f69[_0x5d4f69.length - 1].length === 0 && _0x5d4f69.pop();
        break;
      } else throw new m('Expected \\\\ ' + 'or \\cr or \\e' + 'nd', _0x117df6.nextToken);
    }
  }
  for (var _0x21beb0 = [], _0x42f423 = [_0x21beb0], _0x40f566 = 0; _0x40f566 < _0x5d4f69.length; _0x40f566++) {
    for (var _0x3fb04e = _0x5d4f69[_0x40f566], _0x753b32 = tr(), _0x45f2e8 = 0; _0x45f2e8 < _0x3fb04e.length; _0x45f2e8++) if (!_0x17b894.kvWvu(nr, _0x3fb04e[_0x45f2e8])) _0x753b32.body.push(_0x3fb04e[_0x45f2e8]);
    else {
      _0x21beb0.push(_0x753b32), _0x45f2e8 += 1;
      var _0x12b9d2 = Wn(_0x3fb04e[_0x45f2e8]).text, _0x4753c0 = [, , ];
      if (_0x4753c0[0] = {
        'type': 'ordgroup', 'mode': 'math', 'body': []
      }, _0x4753c0[1] = {
        'type': 'ordgroup', 'mode': 'math', 'body': []
      }, !_0x17b894.YLoaw('=|.'['indexOf'](_0x12b9d2), -1)) {
        if ('<>AV'['indexOf'](_0x12b9d2) > -1) for (var _0x5d4a15 = 0; _0x5d4a15 < 2; _0x5d4a15++) {
          for (var _0x2e45e5 = !0, _0x2dd0db = _0x45f2e8 + 1; _0x17b894.QjbrC(_0x2dd0db, _0x3fb04e.length); _0x2dd0db++) {
            if (rr(_0x3fb04e[_0x2dd0db], _0x12b9d2)) {
              _0x2e45e5 = !1, _0x45f2e8 = _0x2dd0db;
              break;
            }
            if (_0x17b894.yzMRu(nr, _0x3fb04e[_0x2dd0db])) throw new m('Missing a ' + _0x12b9d2 + (' character t' + 'o complete a' + ' CD arrow.'), _0x3fb04e[_0x2dd0db]);
            _0x4753c0[_0x5d4a15].body.push(_0x3fb04e[_0x2dd0db]);
          }
          if (_0x2e45e5) throw new m('Missing a ' + _0x12b9d2 + (' character t' + 'o complete a' + ' CD arrow.'), _0x3fb04e[_0x45f2e8]);
        } else throw new m('Expected one' + ' of "<>AV=|.' + '" after @', _0x3fb04e[_0x45f2e8]);
      }
      var _0x30e136 = {
        'type': 'styling', 'body': [ir(_0x12b9d2, _0x4753c0, _0x117df6)], 'mode': 'math', 'style': 'display'
      };
      _0x21beb0.push(_0x30e136), _0x753b32 = tr();
    }
    _0x40f566 % 2 == 0 ? _0x21beb0.push(_0x753b32): _0x21beb0.shift(), _0x21beb0 = [], _0x42f423.push(_0x21beb0);
  }
  return _0x117df6.gullet.endGroup(), _0x117df6.gullet.endGroup(), {
    'type': 'array', 'mode': 'math', 'body': _0x42f423, 'arraystretch': 1, 'addJot': !0, 'rowGaps': [null], 'cols': Array(_0x42f423[0].length).fill({
      'type': 'align', 'align': 'c', 'pregap': 0.25, 'postgap': 0.25
    }), 'colSeparationType': 'CD', 'hLinesBeforeRow': Array(_0x42f423.length + 1).fill([])
  };
}
K({
  'type': 'cdlabel', 'names': ['\\\\cdleft', '\\\\cdright'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x7449ab, _0x220b3f) {
    var {
      parser: _0x3b128b, funcName: _0x3da4bf
    }
    = _0x7449ab;
    return {
      'type': 'cdlabel', 'mode': _0x3b128b.mode, 'side': _0x3da4bf.slice(4), 'label': _0x220b3f[0]
    };
  }, 'htmlBuilder'(_0x3c1a34, _0x178fb1) {
    var _0x4c4fce = {
      'WFufz': function(_0x38cea4, _0x474f10, _0x2d15ee, _0xafeb2c) {
        return _0x38cea4(_0x474f10, _0x2d15ee, _0xafeb2c);
      }, 'mqAPs': function(_0x387df2, _0x370367) {
        return _0x387df2(_0x370367);
      }
    }, _0x53ccf8 = _0x178fb1.havingStyle(_0x178fb1.style.sup()), _0x25fd9e = W.wrapFragment(_0x4c4fce.WFufz(J, _0x3c1a34.label, _0x53ccf8, _0x178fb1), _0x178fb1);
    return _0x25fd9e.classes.push('cd-label-' + _0x3c1a34.side), _0x25fd9e.style.bottom = _0x4c4fce.mqAPs(A, 0.8 - _0x25fd9e.depth), _0x25fd9e.height = 0, _0x25fd9e.depth = 0, _0x25fd9e;
  }, 'mathmlBuilder'(_0x3232c5, _0x16a7a1) {
    var _0x2767dd = {
      'wdUSt': function(_0x4f92ba, _0x300cce) {
        return _0x4f92ba === _0x300cce;
      }
    }, _0xbabd72 = new Y.MathNode('mrow', [X(_0x3232c5.label, _0x16a7a1)]);
    return _0xbabd72 = new Y[('MathNode')]('mpadded', [_0xbabd72]), _0xbabd72.setAttribute('width', '0'), _0x2767dd.wdUSt(_0x3232c5.side, 'left') && _0xbabd72.setAttribute('lspace', '-1width'), _0xbabd72.setAttribute('voffset', '0.7em'), _0xbabd72 = new Y[('MathNode')]('mstyle', [_0xbabd72]), _0xbabd72.setAttribute('displaystyle', 'false'), _0xbabd72.setAttribute('scriptlevel', '1'), _0xbabd72;
  }
}), K({
  'type': 'cdlabelparen' + 't', 'names': ['\\\\cdparent'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x4c2c75, _0x865191) {
    var {
      parser: _0x348660
    }
    = _0x4c2c75;
    return {
      'type': 'cdlabelparen' + 't', 'mode': _0x348660.mode, 'fragment': _0x865191[0]
    };
  }, 'htmlBuilder'(_0x7bd398, _0x152903) {
    var _0x5ad506 = W.wrapFragment(J(_0x7bd398.fragment, _0x152903), _0x152903);
    return _0x5ad506.classes.push('cd-vert-arro' + 'w'), _0x5ad506;
  }, 'mathmlBuilder'(_0x42e127, _0x117742) {
    var _0x16825a = {
      'pYPMN': function(_0x4ab7ab, _0x187a53, _0x33bb5d) {
        return _0x4ab7ab(_0x187a53, _0x33bb5d);
      }
    };
    return new Y.MathNode('mrow', [_0x16825a.pYPMN(X, _0x42e127.fragment, _0x117742)]);
  }
}), K({
  'type': 'textord', 'names': ['\\@char'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler'(_0x89f302, _0x38811) {
    for (var {
      parser: _0xc20f9f
    }
    = _0x89f302, _0x47ce05 = Z(_0x38811[0], 'ordgroup').body, _0x238eb6 = '', _0x1a6552 = 0; _0x1a6552 < _0x47ce05.length; _0x1a6552++) {
      var _0x49a5a5 = Z(_0x47ce05[_0x1a6552], 'textord');
      _0x238eb6 += _0x49a5a5.text;
    }
    var _0x852d35 = parseInt(_0x238eb6), _0x4071cc;
    if (isNaN(_0x852d35)) throw new m('\\@char has n' + 'on-numeric a' + 'rgument ' + _0x238eb6);
    if (_0x852d35 < 0 || _0x852d35 >= 1114111) throw new m('\\@char with ' + 'invalid code' + ' point ' + _0x238eb6);
    return _0x852d35 <= 65535 ? _0x4071cc = String.fromCharCode(_0x852d35): (_0x852d35 -= 65536, _0x4071cc = String.fromCharCode((_0x852d35 >> 10) + 55296, (_0x852d35 & 1023) + 56320)), {
      'type': 'textord', 'mode': _0xc20f9f.mode, 'text': _0x4071cc
    };
  }
});
var or = (_0x5df3f0, _0x2728b0) => {
  var _0x4102d6 = _n(_0x5df3f0.body, _0x2728b0.withColor(_0x5df3f0.color), !1);
  return W.makeFragment(_0x4102d6);
}, sr = (_0x184aaf, _0x54ec9c) => {
  var _0x184e6c = Mn(_0x184aaf.body, _0x54ec9c.withColor(_0x184aaf.color)), _0x4e8ce6 = new Y.MathNode('mstyle', _0x184e6c);
  return _0x4e8ce6.setAttribute('mathcolor', _0x184aaf.color), _0x4e8ce6;
};
K({
  'type': 'color', 'names': ['\\textcolor'], 'props': {
    'numArgs': 2, 'allowedInText': !0, 'argTypes': ['color', 'original']
  }, 'handler'(_0x4e3c74, _0x35e9c9) {
    var {
      parser: _0x1fe0f8
    }
    = _0x4e3c74, _0x19bc13 = Z(_0x35e9c9[0], 'color-token').color, _0x24d04f = _0x35e9c9[1];
    return {
      'type': 'color', 'mode': _0x1fe0f8.mode, 'color': _0x19bc13, 'body': q(_0x24d04f)
    };
  }, 'htmlBuilder': or, 'mathmlBuilder': sr
}), K({
  'type': 'color', 'names': ['\\color'], 'props': {
    'numArgs': 1, 'allowedInText': !0, 'argTypes': ['color']
  }, 'handler'(_0x5506f0, _0x4b9ab3) {
    var {
      parser: _0x1ff219, breakOnTokenText: _0xd9be3a
    }
    = _0x5506f0, _0x2bf49e = Z(_0x4b9ab3[0], 'color-token').color;
    _0x1ff219.gullet.macros.set('\\current@col' + 'or', _0x2bf49e);
    var _0x2565c6 = _0x1ff219['parseExpress' + 'ion'](!0, _0xd9be3a);
    return {
      'type': 'color', 'mode': _0x1ff219.mode, 'color': _0x2bf49e, 'body': _0x2565c6
    };
  }, 'htmlBuilder': or, 'mathmlBuilder': sr
}), K({
  'type': 'cr', 'names': ['\\\\'], 'props': {
    'numArgs': 0, 'numOptionalArgs': 0, 'allowedInText': !0
  }, 'handler'(_0x2230f1, _0x1c1be1, _0x328456) {
    var {
      parser: _0x512de2
    }
    = _0x2230f1, _0x244b8c = _0x512de2.gullet.future().text === '[' ? _0x512de2['parseSizeGro' + 'up'](!0): null, _0x5adac2 = !_0x512de2.settings.displayMode || !_0x512de2.settings['useStrictBeh' + 'avior']('newLineInDis' + 'playMode', 'In LaTeX, \\\\' + ' or \\newline' + ' does nothin' + 'g in display' + ' mode');
    return {
      'type': 'cr', 'mode': _0x512de2.mode, 'newLine': _0x5adac2, 'size': _0x244b8c && Z(_0x244b8c, 'size').value
    };
  }, 'htmlBuilder'(_0x4612d5, _0x18e44f) {
    var _0x1aad4f = W.makeSpan(['mspace'], [], _0x18e44f);
    return _0x4612d5.newLine && (_0x1aad4f.classes.push('newline'), _0x4612d5.size && (_0x1aad4f.style.marginTop = A(k(_0x4612d5.size, _0x18e44f)))), _0x1aad4f;
  }, 'mathmlBuilder'(_0x17fba5, _0x43dac3) {
    var _0x1e8679 = new Y[('MathNode')]('mspace');
    return _0x17fba5.newLine && (_0x1e8679.setAttribute('linebreak', 'newline'), _0x17fba5.size && _0x1e8679.setAttribute('height', A(k(_0x17fba5.size, _0x43dac3)))), _0x1e8679;
  }
});
var cr = {
  '\\global': '\\global', '\\long': '\\\\globallong', '\\\\globallong': '\\\\globallong', '\\def': '\\gdef', '\\gdef': '\\gdef', '\\edef': '\\xdef', '\\xdef': '\\xdef', '\\let': '\\\\globallet', '\\futurelet': '\\\\globalfutu' + 're'
}, lr = _0x2662ee => {
  var _0x37e53b = _0x2662ee.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/['test'](_0x37e53b)) throw new m('Expected a c' + 'ontrol seque' + 'nce', _0x2662ee);
  return _0x37e53b;
}, ur = _0x20c92c => {
  var _0x155751 = _0x20c92c.gullet.popToken();
  return _0x155751.text === '=' && (_0x155751 = _0x20c92c.gullet.popToken(), _0x155751.text === ' ' && (_0x155751 = _0x20c92c.gullet.popToken())), _0x155751;
}, dr = (_0x41f6c2, _0x3da6b5, _0x4c947e, _0xb88570) => {
  var _0x2d97aa = _0x41f6c2.gullet.macros.get(_0x4c947e.text);
  _0x2d97aa ??= (_0x4c947e.noexpand = !0, {
    'tokens': [_0x4c947e], 'numArgs': 0, 'unexpandable': !_0x41f6c2.gullet.isExpandable(_0x4c947e.text)
  }), _0x41f6c2.gullet.macros.set(_0x3da6b5, _0x2d97aa, _0xb88570);
};
K({
  'type': 'internal', 'names': ['\\global', '\\long', '\\\\globallong'], 'props': {
    'numArgs': 0, 'allowedInText': !0
  }, 'handler'(_0x272c3e) {
    var {
      parser: _0xae8ca, funcName: _0x425cce
    }
    = _0x272c3e;
    _0xae8ca['consumeSpace' + 's']();
    var _0x11af56 = _0xae8ca.fetch();
    if (cr[_0x11af56.text]) return (_0x425cce === '\\global' || _0x425cce === '\\\\globallong') && (_0x11af56.text = cr[_0x11af56.text]), Z(_0xae8ca['parseFunctio' + 'n'](), 'internal');
    throw new m('Invalid toke' + 'n after macr' + 'o prefix', _0x11af56);
  }
}), K({
  'type': 'internal', 'names': ['\\def', '\\gdef', '\\edef', '\\xdef'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'primitive': !0
  }, 'handler'(_0x3018d4) {
    var _0x4ad78c = {
      'AXRjx': function(_0x3ee66c, _0x2f6e15) {
        return _0x3ee66c + _0x2f6e15;
      }
    }, {
      parser: _0x413331, funcName: _0x2c123f
    }
    = _0x3018d4, _0x43bbdc = _0x413331.gullet.popToken(), _0x47936b = _0x43bbdc.text;
    if (/^(?:[\\{}$&#^_]|EOF)$/['test'](_0x47936b)) throw new m('Expected a c' + 'ontrol seque' + 'nce', _0x43bbdc);
    for (var _0x3d6e89 = 0, _0x33ab55, _0x1257b7 = [[]]; _0x413331.gullet.future().text !== '{'; ) if (_0x43bbdc = _0x413331.gullet.popToken(), _0x43bbdc.text === '#') {
      if (_0x413331.gullet.future().text === '{') {
        _0x33ab55 = _0x413331.gullet.future(), _0x1257b7[_0x3d6e89].push('{');
        break;
      }
      if (_0x43bbdc = _0x413331.gullet.popToken(), !/^[1-9]$/['test'](_0x43bbdc.text)) throw new m(_0x4ad78c.AXRjx(_0x4ad78c.AXRjx('Invalid argu' + 'ment number ' + '"', _0x43bbdc.text), '"'));
      if (parseInt(_0x43bbdc.text) !== _0x3d6e89 + 1) throw new m('Argument num' + 'ber "' + _0x43bbdc.text + ('" out of ord' + 'er'));
      _0x3d6e89++, _0x1257b7.push([]);
    } else {
      if (_0x43bbdc.text === 'EOF') throw new m('Expected a m' + 'acro definit' + 'ion');
      else _0x1257b7[_0x3d6e89].push(_0x43bbdc.text);
    }
    var {
      tokens: _0x4c9e16
    }
    = _0x413331.gullet.consumeArg();
    return _0x33ab55 && _0x4c9e16.unshift(_0x33ab55), (_0x2c123f === '\\edef' || _0x2c123f === '\\xdef') && (_0x4c9e16 = _0x413331.gullet.expandTokens(_0x4c9e16), _0x4c9e16.reverse()), _0x413331.gullet.macros.set(_0x47936b, {
      'tokens': _0x4c9e16, 'numArgs': _0x3d6e89, 'delimiters': _0x1257b7
    }, _0x2c123f === cr[_0x2c123f]), {
      'type': 'internal', 'mode': _0x413331.mode
    };
  }
}), K({
  'type': 'internal', 'names': ['\\let', '\\\\globallet'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'primitive': !0
  }, 'handler'(_0x1b1e48) {
    var {
      parser: _0x449caa, funcName: _0x59f9b9
    }
    = _0x1b1e48, _0x11700e = lr(_0x449caa.gullet.popToken());
    return _0x449caa.gullet['consumeSpace' + 's'](), dr(_0x449caa, _0x11700e, ur(_0x449caa), _0x59f9b9 === '\\\\globallet'), {
      'type': 'internal', 'mode': _0x449caa.mode
    };
  }
}), K({
  'type': 'internal', 'names': ['\\futurelet', '\\\\globalfutu' + 're'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'primitive': !0
  }, 'handler'(_0x59fdf3) {
    var {
      parser: _0x223fd2, funcName: _0x32229e
    }
    = _0x59fdf3, _0xa655de = lr(_0x223fd2.gullet.popToken()), _0x348c10 = _0x223fd2.gullet.popToken(), _0x58e75e = _0x223fd2.gullet.popToken();
    return dr(_0x223fd2, _0xa655de, _0x58e75e, _0x32229e === '\\\\globalfutu' + 're'), _0x223fd2.gullet.pushToken(_0x58e75e), _0x223fd2.gullet.pushToken(_0x348c10), {
      'type': 'internal', 'mode': _0x223fd2.mode
    };
  }
});
var fr = function(_0x2b3b4e, _0x2b7889, _0x291552) {
  var _0x2f43d7 = {
    'NYZgq': function(_0xb0c5c7, _0x339a97) {
      return _0xb0c5c7(_0x339a97);
    }
  }, _0x39d83c = Re(j.math[_0x2b3b4e] && j.math[_0x2b3b4e].replace || _0x2b3b4e, _0x2b7889, _0x291552);
  if (!_0x39d83c) throw _0x2f43d7.NYZgq(Error, 'Unsupported ' + 'symbol ' + _0x2b3b4e + (' and font si' + 'ze ') + _0x2b7889 + '.');
  return _0x39d83c;
}, pr = function(_0x96f700, _0x550c24, _0x21c3bf, _0x3ac2e3) {
  var _0x4548ec = _0x21c3bf['havingBaseSt' + 'yle'](_0x550c24), _0x19525c = W.makeSpan(_0x3ac2e3.concat(_0x4548ec['sizingClasse' + 's'](_0x21c3bf)), [_0x96f700], _0x21c3bf), _0x280c29 = _0x4548ec['sizeMultipli' + 'er'] / _0x21c3bf['sizeMultipli' + 'er'];
  return _0x19525c.height *= _0x280c29, _0x19525c.depth *= _0x280c29, _0x19525c.maxFontSize = _0x4548ec['sizeMultipli' + 'er'], _0x19525c;
}, mr = function(_0x256fed, _0x346f60, _0xcea0e) {
  var _0x604208 = {
    'EOrpI': function(_0xd7978c, _0x53dded) {
      return _0xd7978c / _0x53dded;
    }
  }, _0x2254a9 = _0x346f60['havingBaseSt' + 'yle'](_0xcea0e), _0x3d0ef2 = (1 - _0x604208.EOrpI(_0x346f60['sizeMultipli' + 'er'], _0x2254a9['sizeMultipli' + 'er'])) * _0x346f60.fontMetrics().axisHeight;
  _0x256fed.classes.push('delimcenter'), _0x256fed.style.top = A(_0x3d0ef2), _0x256fed.height -= _0x3d0ef2, _0x256fed.depth += _0x3d0ef2;
}, hr = function(_0x318396, _0x317e29, _0x43a6db, _0xb04894, _0x15419d, _0xfc2690) {
  var _0x49a82f = pr(W.makeSymbol(_0x318396, 'Main-Regular', _0x15419d, _0xb04894), _0x317e29, _0xb04894, _0xfc2690);
  return _0x43a6db && mr(_0x49a82f, _0xb04894, _0x317e29), _0x49a82f;
}, gr = function(_0x2eccba, _0x57218b, _0x208f78, _0x25813d) {
  return W.makeSymbol(_0x2eccba, 'Size' + _0x57218b + '-Regular', _0x208f78, _0x25813d);
}, _r = function(_0x3e5f00, _0x22464a, _0x345635, _0x536462, _0x18d139, _0x153b5c) {
  var _0x187242 = {
    'LSDNW': function(_0x33b229, _0x63aa1d, _0x411916, _0x55bfda, _0x3a8af9) {
      return _0x33b229(_0x63aa1d, _0x411916, _0x55bfda, _0x3a8af9);
    }
  }, _0x58f2da = _0x187242.LSDNW(gr, _0x3e5f00, _0x22464a, _0x18d139, _0x536462), _0x3ad087 = pr(W.makeSpan(['delimsizing', 'size' + _0x22464a], [_0x58f2da], _0x536462), O.TEXT, _0x536462, _0x153b5c);
  return _0x345635 && mr(_0x3ad087, _0x536462, O.TEXT), _0x3ad087;
}, vr = function(_0x37d1b6, _0x1fdfbf, _0x3c230a) {
  var _0x4d0848 = _0x1fdfbf === 'Size1-Regula' + 'r' ? 'delim-size1': 'delim-size4';
  return {
    'type': 'elem', 'elem': W.makeSpan(['delimsizingi' + 'nner', _0x4d0848], [W.makeSpan([], [W.makeSymbol(_0x37d1b6, _0x1fdfbf, _0x3c230a)])])
  };
}, yr = function(_0xf36940, _0xe4d15b, _0x2a3e06) {
  var _0x3113cc = {
    'juXCX': function(_0x20c223, _0x28368d) {
      return _0x20c223 * _0x28368d;
    }, 'MwvHQ': function(_0x58efdb, _0x4f10b2) {
      return _0x58efdb(_0x4f10b2);
    }, 'dXXAq': function(_0x44280f, _0x55ecc4) {
      return _0x44280f * _0x55ecc4;
    }, 'wmOtJ': function(_0x6be418, _0x1bd752) {
      return _0x6be418 * _0x1bd752;
    }
  }, _0x4386fc = Pe['Size4-Regula' + 'r'][_0xf36940.charCodeAt(0)] ? Pe['Size4-Regula' + 'r'][_0xf36940.charCodeAt(0)][4]: Pe['Size1-Regula' + 'r'][_0xf36940.charCodeAt(0)][4], _0x1c6ce6 = new it([new at('inner', Ae(_0xf36940, Math.round(_0x3113cc.juXCX(1000, _0xe4d15b))))], {
    'width': _0x3113cc.MwvHQ(A, _0x4386fc), 'height': A(_0xe4d15b), 'style': 'width:' + A(_0x4386fc), 'viewBox': '0 0 ' + _0x3113cc.dXXAq(1000, _0x4386fc) + ' ' + Math.round(_0x3113cc.wmOtJ(1000, _0xe4d15b)), 'preserveAspectRatio': 'xMinYMin'
  }), _0x5120b3 = W.makeSvgSpan([], [_0x1c6ce6], _0x2a3e06);
  return _0x5120b3.height = _0xe4d15b, _0x5120b3.style.height = A(_0xe4d15b), _0x5120b3.style.width = A(_0x4386fc), {
    'type': 'elem', 'elem': _0x5120b3
  };
}, br = 0.008, xr = {
  'type': 'kern', 'size': -1 * br
}, Sr = ['|', '\\lvert', '\\rvert', '\\vert'], Cr = ['\\|', '\\lVert', '\\rVert', '\\Vert'], wr = function(_0x394c55, _0x19c4e7, _0x5c4b1a, _0x2608f7, _0x1f5681, _0x85b97f) {
  var _0x32b6ad = {
    'alfxu': function(_0x4dea30, _0x4d38f6) {
      return _0x4dea30 === _0x4d38f6;
    }, 'rKujQ': function(_0x829575, _0x3ebfb1) {
      return _0x829575 + _0x3ebfb1;
    }, 'XLxLL': function(_0x5e1774, _0x230f13) {
      return _0x5e1774 * _0x230f13;
    }, 'WChyZ': function(_0x8e0cc9, _0x39822c) {
      return _0x8e0cc9 - _0x39822c;
    }, 'gAusw': function(_0x171466, _0x397f5b) {
      return _0x171466 - _0x397f5b;
    }, 'ouMqk': function(_0x4d2607, _0x1ffffc) {
      return _0x4d2607 / _0x1ffffc;
    }, 'zZDdv': function(_0x1362da, _0x121596, _0x1fe75f, _0x190d87) {
      return _0x1362da(_0x121596, _0x1fe75f, _0x190d87);
    }
  }, _0x2268a2, _0x1027e2, _0x109ef5, _0x548c5f, _0x3c3910 = '', _0x36ca69 = 0;
  _0x2268a2 = _0x109ef5 = _0x548c5f = _0x394c55, _0x1027e2 = null;
  var _0xf090c9 = 'Size1-Regula' + 'r';
  _0x32b6ad.alfxu(_0x394c55, '\\uparrow') ? _0x109ef5 = _0x548c5f = '⏐': _0x394c55 === '\\Uparrow' ? _0x109ef5 = _0x548c5f = '‖': _0x394c55 === '\\downarrow' ? _0x2268a2 = _0x109ef5 = '⏐': _0x394c55 === '\\Downarrow' ? _0x2268a2 = _0x109ef5 = '‖': _0x394c55 === '\\updownarrow' ? (_0x2268a2 = '\\uparrow', _0x109ef5 = '⏐', _0x548c5f = '\\downarrow'): _0x394c55 === '\\Updownarrow' ? (_0x2268a2 = '\\Uparrow', _0x109ef5 = '‖', _0x548c5f = '\\Downarrow'): w.contains(Sr, _0x394c55) ? (_0x109ef5 = '∣', _0x3c3910 = 'vert', _0x36ca69 = 333): w.contains(Cr, _0x394c55) ? (_0x109ef5 = '∥', _0x3c3910 = 'doublevert', _0x36ca69 = 556): _0x394c55 === '[' || _0x394c55 === '\\lbrack' ? (_0x2268a2 = '⎡', _0x109ef5 = '⎢', _0x548c5f = '⎣', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'lbrack', _0x36ca69 = 667): _0x394c55 === ']' || _0x32b6ad.alfxu(_0x394c55, '\\rbrack') ? (_0x2268a2 = '⎤', _0x109ef5 = '⎥', _0x548c5f = '⎦', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'rbrack', _0x36ca69 = 667): _0x394c55 === '\\lfloor' || _0x394c55 === '⌊' ? (_0x109ef5 = _0x2268a2 = '⎢', _0x548c5f = '⎣', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'lfloor', _0x36ca69 = 667): _0x394c55 === '\\lceil' || _0x394c55 === '⌈' ? (_0x2268a2 = '⎡', _0x109ef5 = _0x548c5f = '⎢', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'lceil', _0x36ca69 = 667): _0x394c55 === '\\rfloor' || _0x394c55 === '⌋' ? (_0x109ef5 = _0x2268a2 = '⎥', _0x548c5f = '⎦', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'rfloor', _0x36ca69 = 667): _0x32b6ad.alfxu(_0x394c55, '\\rceil') || _0x394c55 === '⌉' ? (_0x2268a2 = '⎤', _0x109ef5 = _0x548c5f = '⎥', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'rceil', _0x36ca69 = 667): _0x394c55 === '(' || _0x394c55 === '\\lparen' ? (_0x2268a2 = '⎛', _0x109ef5 = '⎜', _0x548c5f = '⎝', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'lparen', _0x36ca69 = 875): _0x394c55 === ')' || _0x394c55 === '\\rparen' ? (_0x2268a2 = '⎞', _0x109ef5 = '⎟', _0x548c5f = '⎠', _0xf090c9 = 'Size4-Regula' + 'r', _0x3c3910 = 'rparen', _0x36ca69 = 875): _0x394c55 === '\\{' || _0x394c55 === '\\lbrace' ? (_0x2268a2 = '⎧', _0x1027e2 = '⎨', _0x548c5f = '⎩', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r'): _0x394c55 === '\\}' || _0x394c55 === '\\rbrace' ? (_0x2268a2 = '⎫', _0x1027e2 = '⎬', _0x548c5f = '⎭', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r'): _0x394c55 === '\\lgroup' || _0x394c55 === '⟮' ? (_0x2268a2 = '⎧', _0x548c5f = '⎩', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r'): _0x394c55 === '\\rgroup' || _0x32b6ad.alfxu(_0x394c55, '⟯') ? (_0x2268a2 = '⎫', _0x548c5f = '⎭', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r'): _0x394c55 === '\\lmoustache' || _0x394c55 === '⎰' ? (_0x2268a2 = '⎧', _0x548c5f = '⎭', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r'): (_0x32b6ad.alfxu(_0x394c55, '\\rmoustache') || _0x394c55 === '⎱') && (_0x2268a2 = '⎫', _0x548c5f = '⎩', _0x109ef5 = '⎪', _0xf090c9 = 'Size4-Regula' + 'r');
  var _0x421cc9 = fr(_0x2268a2, _0xf090c9, _0x1f5681), _0x2225da = _0x421cc9.height + _0x421cc9.depth, _0x2c85b6 = fr(_0x109ef5, _0xf090c9, _0x1f5681), _0x5b3a2b = _0x32b6ad.rKujQ(_0x2c85b6.height, _0x2c85b6.depth), _0x1ce5be = fr(_0x548c5f, _0xf090c9, _0x1f5681), _0x3af063 = _0x1ce5be.height + _0x1ce5be.depth, _0x5c75ca = 0, _0x5e20db = 1;
  if (_0x1027e2 !== null) {
    var _0x223df0 = fr(_0x1027e2, _0xf090c9, _0x1f5681);
    _0x5c75ca = _0x223df0.height + _0x223df0.depth, _0x5e20db = 2;
  }
  var _0x22936c = _0x2225da + _0x3af063 + _0x5c75ca, _0x5d556d = _0x22936c + _0x32b6ad.XLxLL(Math.max(0, Math.ceil((_0x19c4e7 - _0x22936c) / (_0x5e20db * _0x5b3a2b))) * _0x5e20db, _0x5b3a2b), _0x214da1 = _0x2608f7.fontMetrics().axisHeight;
  _0x5c4b1a && (_0x214da1 *= _0x2608f7['sizeMultipli' + 'er']);
  var _0x17614c = _0x32b6ad.WChyZ(_0x5d556d / 2, _0x214da1), _0x38f70c = [];
  if (_0x3c3910.length > 0) {
    var _0x500231 = _0x32b6ad.gAusw(_0x32b6ad.gAusw(_0x5d556d, _0x2225da), _0x3af063), _0x5dcf72 = Math.round(_0x5d556d * 1000), _0x1ac09e = Me(_0x3c3910, Math.round(_0x500231 * 1000)), _0x302cfc = new at(_0x3c3910, _0x1ac09e), _0x112b0a = _0x32b6ad.ouMqk(_0x36ca69, 1000).toFixed(3) + 'em', _0x365cad = (_0x5dcf72 / 1000).toFixed(3) + 'em', _0x13cf3b = new it([_0x302cfc], {
      'width': _0x112b0a, 'height': _0x365cad, 'viewBox': '0 0 ' + _0x36ca69 + ' ' + _0x5dcf72
    }), _0x1f8e44 = W.makeSvgSpan([], [_0x13cf3b], _0x2608f7);
    _0x1f8e44.height = _0x5dcf72 / 1000, _0x1f8e44.style.width = _0x112b0a, _0x1f8e44.style.height = _0x365cad, _0x38f70c.push({
      'type': 'elem', 'elem': _0x1f8e44
    });
  } else {
    if (_0x38f70c.push(vr(_0x548c5f, _0xf090c9, _0x1f5681)), _0x38f70c.push(xr), _0x1027e2 === null) {
      var _0x2b00de = _0x5d556d - _0x2225da - _0x3af063 + 2 * br;
      _0x38f70c.push(yr(_0x109ef5, _0x2b00de, _0x2608f7));
    } else {
      var _0x3e5fcf = _0x32b6ad.ouMqk(_0x32b6ad.gAusw(_0x5d556d, _0x2225da) - _0x3af063 - _0x5c75ca, 2) + 2 * br;
      _0x38f70c.push(yr(_0x109ef5, _0x3e5fcf, _0x2608f7)), _0x38f70c.push(xr), _0x38f70c.push(_0x32b6ad.zZDdv(vr, _0x1027e2, _0xf090c9, _0x1f5681)), _0x38f70c.push(xr), _0x38f70c.push(yr(_0x109ef5, _0x3e5fcf, _0x2608f7));
    }
    _0x38f70c.push(xr), _0x38f70c.push(vr(_0x2268a2, _0xf090c9, _0x1f5681));
  }
  var _0x31a1f4 = _0x2608f7['havingBaseSt' + 'yle'](O.TEXT), _0x575bc8 = W.makeVList({
    'positionType': 'bottom', 'positionData': _0x17614c, 'children': _0x38f70c
  }, _0x31a1f4);
  return pr(W.makeSpan(['delimsizing', 'mult'], [_0x575bc8], _0x31a1f4), O.TEXT, _0x2608f7, _0x85b97f);
}, Tr = 80, Er = 0.08, Dr = function(_0x585dfc, _0x1d25d2, _0x4e79d5, _0x35f731, _0x14c3fe) {
  var _0x46010f = {
    'YPNKG': function(_0x3f2a36, _0x2fb16b) {
      return _0x3f2a36 + _0x2fb16b;
    }
  }, _0x58c4cb = new it([new at(_0x585dfc, ke(_0x585dfc, _0x35f731, _0x4e79d5))], {
    'width': '400em', 'height': A(_0x1d25d2), 'viewBox': _0x46010f.YPNKG('0 0 400000 ', _0x4e79d5), 'preserveAspectRatio': 'xMinYMin sli' + 'ce'
  });
  return W.makeSvgSpan(['hide-tail'], [_0x58c4cb], _0x14c3fe);
}, Or = function(_0x1e2c2a, _0xce9cb5) {
  var _0x4706cc = {
    'qvhOk': function(_0x5b2408, _0x559569) {
      return _0x5b2408 + _0x559569;
    }, 'nGVEl': function(_0x146210, _0x2441e4) {
      return _0x146210 < _0x2441e4;
    }, 'sBBDs': function(_0x31707c, _0x1d350f) {
      return _0x31707c + _0x1d350f;
    }, 'hFcCH': function(_0x4c694c, _0x5be367) {
      return _0x4c694c === _0x5be367;
    }, 'CryTy': function(_0x253a7c, _0x5d55f7) {
      return _0x253a7c / _0x5d55f7;
    }, 'xrAhM': function(_0x3d2081, _0x12100b) {
      return _0x3d2081 + _0x12100b;
    }
  }, _0x32b649 = _0xce9cb5['havingBaseSi' + 'zing'](), _0x3cb8bc = Rr('\\surd', _0x1e2c2a * _0x32b649['sizeMultipli' + 'er'], Ir, _0x32b649), _0x1020f6 = _0x32b649['sizeMultipli' + 'er'], _0x4bd418 = Math.max(0, _0xce9cb5['minRuleThick' + 'ness'] - _0xce9cb5.fontMetrics()['sqrtRuleThic' + 'kness']), _0x35c9f2, _0x2b91af = 0, _0x53c191 = 0, _0x463150 = 0, _0x10e868;
  return _0x3cb8bc.type === 'small' ? (_0x463150 = _0x4706cc.qvhOk(1000, 1000 * _0x4bd418) + Tr, _0x1e2c2a < 1 ? _0x1020f6 = 1: _0x4706cc.nGVEl(_0x1e2c2a, 1.4) && (_0x1020f6 = 0.7), _0x2b91af = _0x4706cc.sBBDs(1 + _0x4bd418, Er) / _0x1020f6, _0x53c191 = (1 + _0x4bd418) / _0x1020f6, _0x35c9f2 = Dr('sqrtMain', _0x2b91af, _0x463150, _0x4bd418, _0xce9cb5), _0x35c9f2.style.minWidth = '0.853em', _0x10e868 = 0.833 / _0x1020f6): _0x4706cc.hFcCH(_0x3cb8bc.type, 'large') ? (_0x463150 = (1000 + Tr) * Mr[_0x3cb8bc.size], _0x53c191 = _0x4706cc.CryTy(_0x4706cc.xrAhM(Mr[_0x3cb8bc.size], _0x4bd418), _0x1020f6), _0x2b91af = (Mr[_0x3cb8bc.size] + _0x4bd418 + Er) / _0x1020f6, _0x35c9f2 = Dr('sqrtSize' + _0x3cb8bc.size, _0x2b91af, _0x463150, _0x4bd418, _0xce9cb5), _0x35c9f2.style.minWidth = '1.02em', _0x10e868 = 1 / _0x1020f6): (_0x2b91af = _0x4706cc.xrAhM(_0x4706cc.sBBDs(_0x1e2c2a, _0x4bd418), Er), _0x53c191 = _0x1e2c2a + _0x4bd418, _0x463150 = Math.floor(1000 * _0x1e2c2a + _0x4bd418) + Tr, _0x35c9f2 = Dr('sqrtTall', _0x2b91af, _0x463150, _0x4bd418, _0xce9cb5), _0x35c9f2.style.minWidth = '0.742em', _0x10e868 = 1.056), _0x35c9f2.height = _0x53c191, _0x35c9f2.style.height = A(_0x2b91af), {
    'span': _0x35c9f2, 'advanceWidth': _0x10e868, 'ruleWidth': (_0xce9cb5.fontMetrics()['sqrtRuleThic' + 'kness'] + _0x4bd418) * _0x1020f6
  };
}, kr = ['(', '\\lparen', ')', '\\rparen', '[', '\\lbrack', ']', '\\rbrack', '\\{', '\\lbrace', '\\}', '\\rbrace', '\\lfloor', '\\rfloor', '⌊', '⌋', '\\lceil', '\\rceil', '⌈', '⌉', '\\surd'], Ar = ['\\uparrow', '\\downarrow', '\\updownarrow', '\\Uparrow', '\\Downarrow', '\\Updownarrow', '|', '\\|', '\\vert', '\\Vert', '\\lvert', '\\rvert', '\\lVert', '\\rVert', '\\lgroup', '\\rgroup', '⟮', '⟯', '\\lmoustache', '\\rmoustache', '⎰', '⎱'], jr = ['<', '>', '\\langle', '\\rangle', '/', '\\backslash', '\\lt', '\\gt'], Mr = [0, 1.2, 1.8, 2.4, 3], Nr = function(_0x440e93, _0x19477f, _0xdd5c4f, _0xd4751, _0x3f855b) {
  var _0x19d33e = {
    'RXqXg': function(_0x162ffb, _0x2b1441) {
      return _0x162ffb === _0x2b1441;
    }, 'WXJRP': function(_0x4f49e6, _0x16528f) {
      return _0x4f49e6 + _0x16528f;
    }
  };
  if (_0x19d33e.RXqXg(_0x440e93, '<') || _0x440e93 === '\\lt' || _0x440e93 === '⟨' ? _0x440e93 = '\\langle': (_0x19d33e.RXqXg(_0x440e93, '>') || _0x440e93 === '\\gt' || _0x440e93 === '⟩') && (_0x440e93 = '\\rangle'), w.contains(kr, _0x440e93) || w.contains(jr, _0x440e93)) return _r(_0x440e93, _0x19477f, !1, _0xdd5c4f, _0xd4751, _0x3f855b);
  if (w.contains(Ar, _0x440e93)) return wr(_0x440e93, Mr[_0x19477f], !1, _0xdd5c4f, _0xd4751, _0x3f855b);
  throw new m(_0x19d33e.WXJRP('Illegal deli' + 'miter: \'' + _0x440e93, '\''));
}, Pr = [{
  'type': 'small', 'style': O.SCRIPTSCRIPT
}, {
  'type': 'small', 'style': O.SCRIPT
}, {
  'type': 'small', 'style': O.TEXT
}, {
  'type': 'large', 'size': 1
}, {
  'type': 'large', 'size': 2
}, {
  'type': 'large', 'size': 3
}, {
  'type': 'large', 'size': 4
}], Fr = [{
  'type': 'small', 'style': O.SCRIPTSCRIPT
}, {
  'type': 'small', 'style': O.SCRIPT
}, {
  'type': 'small', 'style': O.TEXT
}, {
  'type': 'stack'
}], Ir = [{
  'type': 'small', 'style': O.SCRIPTSCRIPT
}, {
  'type': 'small', 'style': O.SCRIPT
}, {
  'type': 'small', 'style': O.TEXT
}, {
  'type': 'large', 'size': 1
}, {
  'type': 'large', 'size': 2
}, {
  'type': 'large', 'size': 3
}, {
  'type': 'large', 'size': 4
}, {
  'type': 'stack'
}], Lr = function(_0x219a6f) {
  var _0x28bdfe = {
    'JlbJA': function(_0x1b79bf, _0x375cc4) {
      return _0x1b79bf === _0x375cc4;
    }, 'sBrVV': function(_0x386ea8, _0x4a09f3) {
      return _0x386ea8 + _0x4a09f3;
    }
  };
  if (_0x219a6f.type === 'small') return 'Main-Regular';
  if (_0x28bdfe.JlbJA(_0x219a6f.type, 'large')) return 'Size' + _0x219a6f.size + '-Regular';
  if (_0x219a6f.type === 'stack') return 'Size4-Regula' + 'r';
  throw Error(_0x28bdfe.sBrVV('Add support ' + 'for delim ty' + 'pe \'' + _0x219a6f.type, '\' here.'));
}, Rr = function(_0x25edf0, _0x28768c, _0x5dc92a, _0x559fba) {
  var _0x5c339d = {
    'GLqcl': function(_0x1bb0e6, _0x1d9bbf) {
      return _0x1bb0e6 - _0x1d9bbf;
    }
  };
  for (var _0x2140ac = Math.min(2, _0x5c339d.GLqcl(3, _0x559fba.style.size)); _0x2140ac < _0x5dc92a.length && _0x5dc92a[_0x2140ac].type !== 'stack'; _0x2140ac++) {
    var _0x3a56ea = fr(_0x25edf0, Lr(_0x5dc92a[_0x2140ac]), 'math'), _0x2e8ad3 = _0x3a56ea.height + _0x3a56ea.depth;
    if (_0x5dc92a[_0x2140ac].type === 'small') {
      var _0x18c4d4 = _0x559fba['havingBaseSt' + 'yle'](_0x5dc92a[_0x2140ac].style);
      _0x2e8ad3 *= _0x18c4d4['sizeMultipli' + 'er'];
    }
    if (_0x2e8ad3 > _0x28768c) return _0x5dc92a[_0x2140ac];
  }
  return _0x5dc92a[_0x5c339d.GLqcl(_0x5dc92a.length, 1)];
}, zr = function(_0x5cde74, _0x55548b, _0x5e921c, _0x4297d4, _0x4b0ab2, _0x1c2223) {
  var _0x4199bf = {
    'MgpHC': function(_0xf53ab6, _0x57f6a8) {
      return _0xf53ab6 === _0x57f6a8;
    }, 'iLSxY': function(_0x425758, _0x42d507, _0x42ccdb, _0x3c8e2c, _0x5a5573, _0x4dc99a, _0x5a7e6a) {
      return _0x425758(_0x42d507, _0x42ccdb, _0x3c8e2c, _0x5a5573, _0x4dc99a, _0x5a7e6a);
    }
  };
  _0x5cde74 === '<' || _0x4199bf.MgpHC(_0x5cde74, '\\lt') || _0x5cde74 === '⟨' ? _0x5cde74 = '\\langle': (_0x5cde74 === '>' || _0x5cde74 === '\\gt' || _0x5cde74 === '⟩') && (_0x5cde74 = '\\rangle');
  var _0x190b1b = w.contains(jr, _0x5cde74) ? Pr: w.contains(kr, _0x5cde74) ? Ir: Fr, _0x4853ae = Rr(_0x5cde74, _0x55548b, _0x190b1b, _0x4297d4);
  return _0x4853ae.type === 'small' ? hr(_0x5cde74, _0x4853ae.style, _0x5e921c, _0x4297d4, _0x4b0ab2, _0x1c2223): _0x4853ae.type === 'large' ? _r(_0x5cde74, _0x4853ae.size, _0x5e921c, _0x4297d4, _0x4b0ab2, _0x1c2223): _0x4199bf.iLSxY(wr, _0x5cde74, _0x55548b, _0x5e921c, _0x4297d4, _0x4b0ab2, _0x1c2223);
}, Br = {
  'sqrtImage': Or, 'sizedDelim': Nr, 'sizeToMaxHeight': Mr, 'customSizedDelim': zr, 'leftRightDelim': function(_0x50d73e, _0x4c37c8, _0x3b709a, _0x115982, _0x5a8b1a, _0x47260c) {
    var _0x587098 = {
      'vwlSZ': function(_0x2344e1, _0x32cf9f) {
        return _0x2344e1 / _0x32cf9f;
      }, 'XWDMZ': function(_0x2d41ed, _0x4d3b09) {
        return _0x2d41ed + _0x4d3b09;
      }, 'iZYKG': function(_0x46fae9, _0x8dfd4b, _0xad51c6, _0x4e06d3, _0x429dbe, _0x3b4658, _0x36f128) {
        return _0x46fae9(_0x8dfd4b, _0xad51c6, _0x4e06d3, _0x429dbe, _0x3b4658, _0x36f128);
      }
    }, _0x3cb618 = _0x115982.fontMetrics().axisHeight * _0x115982['sizeMultipli' + 'er'], _0x431fe1 = 901, _0x40db5e = _0x587098.vwlSZ(5, _0x115982.fontMetrics().ptPerEm), _0x7b9d3 = Math.max(_0x4c37c8 - _0x3cb618, _0x587098.XWDMZ(_0x3b709a, _0x3cb618));
    return _0x587098.iZYKG(zr, _0x50d73e, Math.max(_0x7b9d3 / 500 * _0x431fe1, 2 * _0x7b9d3 - _0x40db5e), !0, _0x115982, _0x5a8b1a, _0x47260c);
  }
}, Vr = {
  '\\bigl': {
    'mclass': 'mopen', 'size': 1
  }, '\\Bigl': {
    'mclass': 'mopen', 'size': 2
  }, '\\biggl': {
    'mclass': 'mopen', 'size': 3
  }, '\\Biggl': {
    'mclass': 'mopen', 'size': 4
  }, '\\bigr': {
    'mclass': 'mclose', 'size': 1
  }, '\\Bigr': {
    'mclass': 'mclose', 'size': 2
  }, '\\biggr': {
    'mclass': 'mclose', 'size': 3
  }, '\\Biggr': {
    'mclass': 'mclose', 'size': 4
  }, '\\bigm': {
    'mclass': 'mrel', 'size': 1
  }, '\\Bigm': {
    'mclass': 'mrel', 'size': 2
  }, '\\biggm': {
    'mclass': 'mrel', 'size': 3
  }, '\\Biggm': {
    'mclass': 'mrel', 'size': 4
  }, '\\big': {
    'mclass': 'mord', 'size': 1
  }, '\\Big': {
    'mclass': 'mord', 'size': 2
  }, '\\bigg': {
    'mclass': 'mord', 'size': 3
  }, '\\Bigg': {
    'mclass': 'mord', 'size': 4
  }
}, Hr = ('(,\\lparen,),' + '\\rparen,[,\\l' + 'brack,],\\rbr' + 'ack,\\{,\\lbra' + 'ce,\\},\\rbrac' + 'e,\\lfloor,\\r' + 'floor,⌊,⌋,\\l' + 'ceil,\\rceil,' + '⌈,⌉,<,>,\\lan' + 'gle,⟨,\\rangl' + 'e,⟩,\\lt,\\gt,' + '\\lvert,\\rver' + 't,\\lVert,\\rV' + 'ert,\\lgroup,' + '\\rgroup,⟮,⟯,' + '\\lmoustache,' + '\\rmoustache,' + '⎰,⎱,/,\\backs' + 'lash,|,\\vert' + ',\\|,\\Vert,\\u' + 'parrow,\\Upar' + 'row,\\downarr' + 'ow,\\Downarro' + 'w,\\updownarr' + 'ow,\\Updownar' + 'row,.').split(',');
function Ur(_0xf8ea7f, _0x1f13be) {
  var _0x4eaa9e = {
    'NhcfP': function(_0xb181b0, _0x20f4af) {
      return _0xb181b0 + _0x20f4af;
    }
  }, _0x25c160 = Gn(_0xf8ea7f);
  if (_0x25c160 && w.contains(Hr, _0x25c160.text)) return _0x25c160;
  throw _0x25c160 ? new m(_0x4eaa9e.NhcfP('Invalid deli' + 'miter \'' + _0x25c160.text + '\' after \'' + _0x1f13be.funcName, '\''), _0xf8ea7f): new m('Invalid deli' + 'miter type \'' + _0xf8ea7f.type + '\'', _0xf8ea7f);
}
K({
  'type': 'delimsizing', 'names': ['\\bigl', '\\Bigl', '\\biggl', '\\Biggl', '\\bigr', '\\Bigr', '\\biggr', '\\Biggr', '\\bigm', '\\Bigm', '\\biggm', '\\Biggm', '\\big', '\\Big', '\\bigg', '\\Bigg'], 'props': {
    'numArgs': 1, 'argTypes': ['primitive']
  }, 'handler': (_0x248bc5, _0x1b03a6) => {
    var _0xb3887b = Ur(_0x1b03a6[0], _0x248bc5);
    return {
      'type': 'delimsizing', 'mode': _0x248bc5.parser.mode, 'size': Vr[_0x248bc5.funcName].size, 'mclass': Vr[_0x248bc5.funcName].mclass, 'delim': _0xb3887b.text
    };
  }, 'htmlBuilder': (_0x5a014, _0x5567c0) => _0x5a014.delim === '.' ? W.makeSpan([_0x5a014.mclass]): Br.sizedDelim(_0x5a014.delim, _0x5a014.size, _0x5567c0, _0x5a014.mode, [_0x5a014.mclass]), 'mathmlBuilder': _0x49032a => {
    var _0x277acf = {
      'QAhZI': function(_0x1714b0, _0x2fb37c) {
        return _0x1714b0 === _0x2fb37c;
      }
    }, _0xac9f00 = [];
    _0x49032a.delim !== '.' && _0xac9f00.push(On(_0x49032a.delim, _0x49032a.mode));
    var _0x255141 = new Y[('MathNode')]('mo', _0xac9f00);
    _0x49032a.mclass === 'mopen' || _0x277acf.QAhZI(_0x49032a.mclass, 'mclose') ? _0x255141.setAttribute('fence', 'true'): _0x255141.setAttribute('fence', 'false'), _0x255141.setAttribute('stretchy', 'true');
    var _0x42f558 = A(Br['sizeToMaxHei' + 'ght'][_0x49032a.size]);
    return _0x255141.setAttribute('minsize', _0x42f558), _0x255141.setAttribute('maxsize', _0x42f558), _0x255141;
  }
});
function Wr(_0x17c867) {
  if (!_0x17c867.body) throw Error('Bug: The lef' + 'tright Parse' + 'Node wasn\'t ' + 'fully parsed' + '.');
}
K({
  'type': 'leftright-ri' + 'ght', 'names': ['\\right'], 'props': {
    'numArgs': 1, 'primitive': !0
  }, 'handler': (_0x4e70e3, _0x5c7b7c) => {
    var _0xa1714a = _0x4e70e3.parser.gullet.macros.get('\\current@col' + 'or');
    if (_0xa1714a && typeof _0xa1714a != 'string') throw new m('\\current@col' + 'or set to no' + 'n-string in ' + '\\right');
    return {
      'type': 'leftright-ri' + 'ght', 'mode': _0x4e70e3.parser.mode, 'delim': Ur(_0x5c7b7c[0], _0x4e70e3).text, 'color': _0xa1714a
    };
  }
}), K({
  'type': 'leftright', 'names': ['\\left'], 'props': {
    'numArgs': 1, 'primitive': !0
  }, 'handler': (_0x4a83b7, _0x971fd5) => {
    var _0x1eca23 = {
      'BsbSs': function(_0x60e28, _0x20b412, _0x18f7f5) {
        return _0x60e28(_0x20b412, _0x18f7f5);
      }
    }, _0x287f07 = '5|0|1|2|3|4'['split']('|'), _0x228bec = 0;
    while (true) {
      switch (_0x287f07[_0x228bec++]) {
        case '0': ++_0x56ce36['leftrightDep' + 'th'];
        continue;
        case '1': var _0x299410 = _0x56ce36['parseExpress' + 'ion'](!1);
        continue;
        case '2': --_0x56ce36['leftrightDep' + 'th'], _0x56ce36.expect('\\right', !1);
        continue;
        case '3': var _0x4533df = _0x1eca23.BsbSs(Z, _0x56ce36['parseFunctio' + 'n'](), 'leftright-ri' + 'ght');
        continue;
        case '4': return {
          'type': 'leftright', 'mode': _0x56ce36.mode, 'body': _0x299410, 'left': _0x141f5f.text, 'right': _0x4533df.delim, 'rightColor': _0x4533df.color
        };
        case '5': var _0x141f5f = Ur(_0x971fd5[0], _0x4a83b7), _0x56ce36 = _0x4a83b7.parser;
        continue;
      }
      break;
    }
  }, 'htmlBuilder': (_0x57a273, _0x785997) => {
    var _0x333253 = {
      'xSrZS': function(_0x577b4e, _0x2ea6aa, _0x181ab6) {
        return _0x577b4e(_0x2ea6aa, _0x181ab6);
      }
    }, _0x231d50 = ('0|4|7|1|2|6|' + '3|5').split('|'), _0x3c7e97 = 0;
    while (true) {
      switch (_0x231d50[_0x3c7e97++]) {
        case '0': Wr(_0x57a273);
        continue;
        case '1': var _0x191bc1 = _0x57a273.left === '.' ? Sn(_0x785997, ['mopen']): Br['leftRightDel' + 'im'](_0x57a273.left, _0x1c6832, _0x5d8b1c, _0x785997, _0x57a273.mode, ['mopen']);
        continue;
        case '2': if (_0x28d534.unshift(_0x191bc1), _0x251eb6) for (var _0x233799 = 1; _0x233799 < _0x28d534.length; _0x233799++) {
          var _0x3f035f = _0x28d534[_0x233799].isMiddle;
          _0x3f035f && (_0x28d534[_0x233799] = Br['leftRightDel' + 'im'](_0x3f035f.delim, _0x1c6832, _0x5d8b1c, _0x3f035f.options, _0x57a273.mode, []));
        }
        continue;
        case '3': if (_0x57a273.right === '.') _0x377df9 = _0x333253.xSrZS(Sn, _0x785997, ['mclose']);
        else {
          var _0x2ace4a = _0x57a273.rightColor ? _0x785997.withColor(_0x57a273.rightColor): _0x785997;
          _0x377df9 = Br['leftRightDel' + 'im'](_0x57a273.right, _0x1c6832, _0x5d8b1c, _0x2ace4a, _0x57a273.mode, ['mclose']);
        }
        continue;
        case '4': for (var _0x28d534 = _n(_0x57a273.body, _0x785997, !0, ['mopen', 'mclose']), _0x1c6832 = 0, _0x5d8b1c = 0, _0x251eb6 = !1, _0x43c3e5 = 0; _0x43c3e5 < _0x28d534.length; _0x43c3e5++) _0x28d534[_0x43c3e5].isMiddle ? _0x251eb6 = !0: (_0x1c6832 = Math.max(_0x28d534[_0x43c3e5].height, _0x1c6832), _0x5d8b1c = Math.max(_0x28d534[_0x43c3e5].depth, _0x5d8b1c));
        continue;
        case '5': return _0x28d534.push(_0x377df9), W.makeSpan(['minner'], _0x28d534, _0x785997);
        case '6': var _0x377df9;
        continue;
        case '7': _0x1c6832 *= _0x785997['sizeMultipli' + 'er'], _0x5d8b1c *= _0x785997['sizeMultipli' + 'er'];
        continue;
      }
      break;
    }
  }, 'mathmlBuilder': (_0x3f76c, _0x373ab4) => {
    var _0xe72053 = {
      'drofO': function(_0x29fd5b, _0x413cae, _0x5849d6) {
        return _0x29fd5b(_0x413cae, _0x5849d6);
      }
    };
    Wr(_0x3f76c);
    var _0x183ab2 = _0xe72053.drofO(Mn, _0x3f76c.body, _0x373ab4);
    if (_0x3f76c.left !== '.') {
      var _0x4fdad4 = new Y.MathNode('mo', [On(_0x3f76c.left, _0x3f76c.mode)]);
      _0x4fdad4.setAttribute('fence', 'true'), _0x183ab2.unshift(_0x4fdad4);
    }
    if (_0x3f76c.right !== '.') {
      var _0x3a8f62 = new Y.MathNode('mo', [On(_0x3f76c.right, _0x3f76c.mode)]);
      _0x3a8f62.setAttribute('fence', 'true'), _0x3f76c.rightColor && _0x3a8f62.setAttribute('mathcolor', _0x3f76c.rightColor), _0x183ab2.push(_0x3a8f62);
    }
    return kn(_0x183ab2);
  }
}), K({
  'type': 'middle', 'names': ['\\middle'], 'props': {
    'numArgs': 1, 'primitive': !0
  }, 'handler': (_0x107587, _0x482da3) => {
    var _0x2e4f1d = Ur(_0x482da3[0], _0x107587);
    if (!_0x107587.parser['leftrightDep' + 'th']) throw new m('\\middle with' + 'out precedin' + 'g \\left', _0x2e4f1d);
    return {
      'type': 'middle', 'mode': _0x107587.parser.mode, 'delim': _0x2e4f1d.text
    };
  }, 'htmlBuilder': (_0x1465e5, _0x4b204b) => {
    var _0x48df48;
    if (_0x1465e5.delim === '.') _0x48df48 = Sn(_0x4b204b, []);
    else {
      _0x48df48 = Br.sizedDelim(_0x1465e5.delim, 1, _0x4b204b, _0x1465e5.mode, []);
      var _0x745308 = {
        'delim': _0x1465e5.delim, 'options': _0x4b204b
      };
      _0x48df48.isMiddle = _0x745308;
    }
    return _0x48df48;
  }, 'mathmlBuilder': (_0x31e3ee, _0x15be05) => {
    var _0x253e02 = _0x31e3ee.delim === '\\vert' || _0x31e3ee.delim === '|' ? On('|', 'text'): On(_0x31e3ee.delim, _0x31e3ee.mode), _0x2a7c41 = new Y[('MathNode')]('mo', [_0x253e02]);
    return _0x2a7c41.setAttribute('fence', 'true'), _0x2a7c41.setAttribute('lspace', '0.05em'), _0x2a7c41.setAttribute('rspace', '0.05em'), _0x2a7c41;
  }
});
var Gr = (_0x5ce435, _0x74358c) => {
  var _0x390f94 = {
    'BHZUS': function(_0x1ea29c, _0x578ec3) {
      return _0x1ea29c === _0x578ec3;
    }, 'CjTuV': function(_0x28b746, _0x1a3889) {
      return _0x28b746 + _0x1a3889;
    }, 'xCqlE': function(_0x58a6c6, _0x3481e5) {
      return _0x58a6c6(_0x3481e5);
    }
  }, _0x661a7f = W.wrapFragment(J(_0x5ce435.body, _0x74358c), _0x74358c), _0x50dcc7 = _0x5ce435.label.slice(1), _0x1b2d9c = _0x74358c['sizeMultipli' + 'er'], _0x2c8e7a, _0x404903 = 0, _0x478732 = w['isCharacterB' + 'ox'](_0x5ce435.body);
  if (_0x390f94.BHZUS(_0x50dcc7, 'sout')) _0x2c8e7a = W.makeSpan(['stretchy', 'sout']), _0x2c8e7a.height = _0x74358c.fontMetrics()['defaultRuleT' + 'hickness'] / _0x1b2d9c, _0x404903 = -0.5 * _0x74358c.fontMetrics().xHeight;
  else {
    if (_0x50dcc7 === 'phase') {
      var _0x196da6 = k({
        'number': 0.6, 'unit': 'pt'
      }, _0x74358c), _0x3d6664 = k({
        'number': 0.35, 'unit': 'ex'
      }, _0x74358c), _0x36996c = _0x74358c['havingBaseSi' + 'zing']();
      _0x1b2d9c /= _0x36996c['sizeMultipli' + 'er'];
      var _0x416c5e = _0x661a7f.height + _0x661a7f.depth + _0x196da6 + _0x3d6664;
      _0x661a7f.style.paddingLeft = A(_0x416c5e / 2 + _0x196da6);
      var _0x4ec4e8 = Math.floor(1000 * _0x416c5e * _0x1b2d9c), _0x4a61b6 = new it([new at('phase', De(_0x4ec4e8))], {
        'width': '400em', 'height': A(_0x4ec4e8 / 1000), 'viewBox': '0 0 400000 ' + _0x4ec4e8, 'preserveAspectRatio': 'xMinYMin sli' + 'ce'
      });
      _0x2c8e7a = W.makeSvgSpan(['hide-tail'], [_0x4a61b6], _0x74358c), _0x2c8e7a.style.height = A(_0x416c5e), _0x404903 = _0x390f94.CjTuV(_0x390f94.CjTuV(_0x661a7f.depth, _0x196da6), _0x3d6664);
    } else {
      /cancel/['test'](_0x50dcc7) ? _0x478732 || _0x661a7f.classes.push('cancel-pad'): _0x390f94.BHZUS(_0x50dcc7, 'angl') ? _0x661a7f.classes.push('anglpad'): _0x661a7f.classes.push('boxpad');
      var _0x3db1cf = 0, _0x2f4ab9 = 0, _0x2040ce = 0;
      /box/['test'](_0x50dcc7) ? (_0x2040ce = Math.max(_0x74358c.fontMetrics().fboxrule, _0x74358c['minRuleThick' + 'ness']), _0x3db1cf = _0x74358c.fontMetrics().fboxsep + (_0x390f94.BHZUS(_0x50dcc7, 'colorbox') ? 0: _0x2040ce), _0x2f4ab9 = _0x3db1cf): _0x50dcc7 === 'angl' ? (_0x2040ce = Math.max(_0x74358c.fontMetrics()['defaultRuleT' + 'hickness'], _0x74358c['minRuleThick' + 'ness']), _0x3db1cf = 4 * _0x2040ce, _0x2f4ab9 = Math.max(0, 0.25 - _0x661a7f.depth)): (_0x3db1cf = _0x478732 ? 0.2: 0, _0x2f4ab9 = _0x3db1cf), _0x2c8e7a = Un.encloseSpan(_0x661a7f, _0x50dcc7, _0x3db1cf, _0x2f4ab9, _0x74358c), /fbox|boxed|fcolorbox/['test'](_0x50dcc7) ? (_0x2c8e7a.style.borderStyle = 'solid', _0x2c8e7a.style.borderWidth = _0x390f94.xCqlE(A, _0x2040ce)): _0x50dcc7 === 'angl' && _0x2040ce !== 0.049 && (_0x2c8e7a.style['borderTopWid' + 'th'] = A(_0x2040ce), _0x2c8e7a.style['borderRightW' + 'idth'] = A(_0x2040ce)), _0x404903 = _0x661a7f.depth + _0x2f4ab9, _0x5ce435['backgroundCo' + 'lor'] && (_0x2c8e7a.style['backgroundCo' + 'lor'] = _0x5ce435['backgroundCo' + 'lor'], _0x5ce435.borderColor && (_0x2c8e7a.style.borderColor = _0x5ce435.borderColor));
    }
  }
  var _0x28fe9b;
  if (_0x5ce435['backgroundCo' + 'lor']) _0x28fe9b = W.makeVList({
    'positionType': 'individualSh' + 'ift', 'children': [{
      'type': 'elem', 'elem': _0x2c8e7a, 'shift': _0x404903
    }, {
      'type': 'elem', 'elem': _0x661a7f, 'shift': 0
    }]
  }, _0x74358c);
  else {
    var _0x4cb3c1 = /cancel|phase/['test'](_0x50dcc7) ? ['svg-align']: [];
    _0x28fe9b = W.makeVList({
      'positionType': 'individualSh' + 'ift', 'children': [{
        'type': 'elem', 'elem': _0x661a7f, 'shift': 0
      }, {
        'type': 'elem', 'elem': _0x2c8e7a, 'shift': _0x404903, 'wrapperClasses': _0x4cb3c1
      }]
    }, _0x74358c);
  }
  return /cancel/['test'](_0x50dcc7) && (_0x28fe9b.height = _0x661a7f.height, _0x28fe9b.depth = _0x661a7f.depth), /cancel/['test'](_0x50dcc7) && !_0x478732 ? W.makeSpan(['mord', 'cancel-lap'], [_0x28fe9b], _0x74358c): W.makeSpan(['mord'], [_0x28fe9b], _0x74358c);
}, Kr = (_0x4bd352, _0x8e9a62) => {
  var _0x50010a = {
    'OatDi': function(_0x54b501, _0x3b7e40) {
      return _0x54b501 > _0x3b7e40;
    }, 'kcfGM': function(_0x5cbcd3, _0x188b5c) {
      return _0x5cbcd3 + _0x188b5c;
    }
  }, _0x24a71d = 0, _0x56715c = new Y.MathNode(_0x50010a.OatDi(_0x4bd352.label.indexOf('colorbox'), -1) ? 'mpadded': 'menclose', [X(_0x4bd352.body, _0x8e9a62)]);
  switch (_0x4bd352.label) {
    case '\\cancel': _0x56715c.setAttribute('notation', 'updiagonalst' + 'rike');
    break;
    case '\\bcancel': _0x56715c.setAttribute('notation', 'downdiagonal' + 'strike');
    break;
    case '\\phase': _0x56715c.setAttribute('notation', 'phasorangle');
    break;
    case '\\sout': _0x56715c.setAttribute('notation', 'horizontalst' + 'rike');
    break;
    case '\\fbox': _0x56715c.setAttribute('notation', 'box');
    break;
    case '\\angl': _0x56715c.setAttribute('notation', 'actuarial');
    break;
    case '\\fcolorbox': case '\\colorbox': if (_0x24a71d = _0x8e9a62.fontMetrics().fboxsep * _0x8e9a62.fontMetrics().ptPerEm, _0x56715c.setAttribute('width', _0x50010a.kcfGM('+', 2 * _0x24a71d) + 'pt'), _0x56715c.setAttribute('height', '+' + 2 * _0x24a71d + 'pt'), _0x56715c.setAttribute('lspace', _0x24a71d + 'pt'), _0x56715c.setAttribute('voffset', _0x24a71d + 'pt'), _0x4bd352.label === '\\fcolorbox') {
      var _0x3d37ca = Math.max(_0x8e9a62.fontMetrics().fboxrule, _0x8e9a62['minRuleThick' + 'ness']);
      _0x56715c.setAttribute('style', 'border: ' + _0x3d37ca + 'em solid ' + String(_0x4bd352.borderColor));
    }
    break;
    case '\\xcancel': _0x56715c.setAttribute('notation', 'updiagonalst' + 'rike downdia' + 'gonalstrike');
  }
  return _0x4bd352['backgroundCo' + 'lor'] && _0x56715c.setAttribute('mathbackgrou' + 'nd', _0x4bd352['backgroundCo' + 'lor']), _0x56715c;
};
K({
  'type': 'enclose', 'names': ['\\colorbox'], 'props': {
    'numArgs': 2, 'allowedInText': !0, 'argTypes': ['color', 'text']
  }, 'handler'(_0x251a69, _0x427224, _0x1621ea) {
    var {
      parser: _0x5d7c94, funcName: _0x158ec1
    }
    = _0x251a69, _0x50abbf = Z(_0x427224[0], 'color-token').color, _0x56fb7c = _0x427224[1];
    return {
      'type': 'enclose', 'mode': _0x5d7c94.mode, 'label': _0x158ec1, 'backgroundColor': _0x50abbf, 'body': _0x56fb7c
    };
  }, 'htmlBuilder': Gr, 'mathmlBuilder': Kr
}), K({
  'type': 'enclose', 'names': ['\\fcolorbox'], 'props': {
    'numArgs': 3, 'allowedInText': !0, 'argTypes': ['color', 'color', 'text']
  }, 'handler'(_0x1fbace, _0x3f2b95, _0x3e8d81) {
    var _0x72174c = {
      'nJRKn': function(_0x3a0040, _0x114237, _0x26292d) {
        return _0x3a0040(_0x114237, _0x26292d);
      }
    }, {
      parser: _0x2e722a, funcName: _0x1b4720
    }
    = _0x1fbace, _0xf99894 = Z(_0x3f2b95[0], 'color-token').color, _0x3f67e3 = _0x72174c.nJRKn(Z, _0x3f2b95[1], 'color-token').color, _0x487ed8 = _0x3f2b95[2];
    return {
      'type': 'enclose', 'mode': _0x2e722a.mode, 'label': _0x1b4720, 'backgroundColor': _0x3f67e3, 'borderColor': _0xf99894, 'body': _0x487ed8
    };
  }, 'htmlBuilder': Gr, 'mathmlBuilder': Kr
}), K({
  'type': 'enclose', 'names': ['\\fbox'], 'props': {
    'numArgs': 1, 'argTypes': ['hbox'], 'allowedInText': !0
  }, 'handler'(_0x3dfe51, _0x2bf328) {
    var {
      parser: _0x4a8052
    }
    = _0x3dfe51;
    return {
      'type': 'enclose', 'mode': _0x4a8052.mode, 'label': '\\fbox', 'body': _0x2bf328[0]
    };
  }
}), K({
  'type': 'enclose', 'names': ['\\cancel', '\\bcancel', '\\xcancel', '\\sout', '\\phase'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x20bf58, _0x3880e9) {
    var {
      parser: _0x195d5d, funcName: _0x183ed3
    }
    = _0x20bf58, _0xf7df7d = _0x3880e9[0];
    return {
      'type': 'enclose', 'mode': _0x195d5d.mode, 'label': _0x183ed3, 'body': _0xf7df7d
    };
  }, 'htmlBuilder': Gr, 'mathmlBuilder': Kr
}), K({
  'type': 'enclose', 'names': ['\\angl'], 'props': {
    'numArgs': 1, 'argTypes': ['hbox'], 'allowedInText': !1
  }, 'handler'(_0x3afded, _0x3c12df) {
    var {
      parser: _0x5c5a2e
    }
    = _0x3afded;
    return {
      'type': 'enclose', 'mode': _0x5c5a2e.mode, 'label': '\\angl', 'body': _0x3c12df[0]
    };
  }
});
var qr = {};
function Jr(_0x3dcc2b) {
  for (var {
    type: _0x404201, names: _0x2a5347, props: _0x5e956f, handler: _0x47f4d1, htmlBuilder: _0x214ae8, mathmlBuilder: _0xc4eb99
  }
  = _0x3dcc2b, _0xe4bfa2 = {
    'type': _0x404201, 'numArgs': _0x5e956f.numArgs || 0, 'allowedInText': !1, 'numOptionalArgs': 0, 'handler': _0x47f4d1
  }, _0x48211e = 0; _0x48211e < _0x2a5347.length; ++_0x48211e) qr[_0x2a5347[_0x48211e]] = _0xe4bfa2;
  _0x214ae8 && (cn[_0x404201] = _0x214ae8), _0xc4eb99 && (ln[_0x404201] = _0xc4eb99);
}
var Yr = {};
function Q(_0x216a13, _0x217be1) {
  Yr[_0x216a13] = _0x217be1;
}
function Xr(_0x375445) {
  var _0x3de78c = {
    'kCNiR': function(_0x40d572, _0x35f9db) {
      return _0x40d572 === _0x35f9db;
    }
  }, _0x8e49d5 = '2|3|0|1|4'['split']('|'), _0x5b7a7c = 0;
  while (true) {
    switch (_0x8e49d5[_0x5b7a7c++]) {
      case '0': var _0x152983 = _0x375445.fetch().text;
      continue;
      case '1': for (_0x152983 === '\\relax' && (_0x375445.consume(), _0x375445['consumeSpace' + 's'](), _0x152983 = _0x375445.fetch().text); _0x152983 === '\\hline' || _0x152983 === '\\hdashline'; ) _0x375445.consume(), _0x5a19cf.push(_0x3de78c.kCNiR(_0x152983, '\\hdashline')), _0x375445['consumeSpace' + 's'](), _0x152983 = _0x375445.fetch().text;
      continue;
      case '2': var _0x5a19cf = [];
      continue;
      case '3': _0x375445['consumeSpace' + 's']();
      continue;
      case '4': return _0x5a19cf;
    }
    break;
  }
}
var Zr = _0x2923f5 => {
  if (!_0x2923f5.parser.settings.displayMode) throw new m('{' + _0x2923f5.envName + ('} can be use' + 'd only in di' + 'splay mode.'));
};
function Qr(_0x2d29d2) {
  if (_0x2d29d2.indexOf('ed') === -1) return _0x2d29d2.indexOf('*') === -1;
}
function $r(_0x436ae2, _0x5d07d0, _0x262ea7) {
  var _0x4d6c24 = {
    'pgrzD': function(_0x4300e0, _0x2370a2) {
      return _0x4300e0 == _0x2370a2;
    }, 'sEIHf': function(_0x46f2f0, _0x1a3b5b) {
      return _0x46f2f0 || _0x1a3b5b;
    }, 'fltTC': function(_0x5291f2, _0x4f840a) {
      return _0x5291f2 === _0x4f840a;
    }, 'Ghbxm': function(_0x4defd7, _0x5e0687) {
      return _0x4defd7 < _0x5e0687;
    }, 'EBmtN': function(_0x54cec5) {
      return _0x54cec5();
    }, 'cenAQ': function(_0x12521c, _0xbd5359) {
      return _0x12521c(_0xbd5359);
    }, 'PEjqm': function(_0xcc099) {
      return _0xcc099();
    }
  }, {
    hskipBeforeAndAfter: _0x539d5c, addJot: _0x41cdac, cols: _0x2a540d, arraystretch: _0x1735f5, colSeparationType: _0x5d95ee, autoTag: _0x551fcb, singleRow: _0x2ad762, emptySingleRow: _0x3b9cbd, maxNumCols: _0x48ff21, leqno: _0x4845fc
  }
  = _0x5d07d0;
  if (_0x436ae2.gullet.beginGroup(), _0x2ad762 || _0x436ae2.gullet.macros.set('\\cr', '\\\\\\relax'), !_0x1735f5) {
    var _0x413d2f = _0x436ae2.gullet['expandMacroA' + 'sText']('\\arraystretc' + 'h');
    if (_0x4d6c24.pgrzD(_0x413d2f, null)) _0x1735f5 = 1;
    else {
      if (_0x1735f5 = parseFloat(_0x413d2f), !_0x1735f5 || _0x1735f5 < 0) throw new m('Invalid \\arr' + 'aystretch: ' + _0x413d2f);
    }
  }
  _0x436ae2.gullet.beginGroup();
  var _0x7cfc6a = [], _0x5f0134 = [_0x7cfc6a], _0x16202d = [], _0x290305 = [], _0x449992 = _0x551fcb == null ? void 0: [];
  function _0x964f84() {
    _0x551fcb && _0x436ae2.gullet.macros.set('\\@eqnsw', '1', !0);
  }
  function _0x478186() {
    _0x449992 && (_0x436ae2.gullet.macros.get('\\df@tag') ? (_0x449992.push(_0x436ae2.subparse([new p('\\df@tag')])), _0x436ae2.gullet.macros.set('\\df@tag', void 0, !0)): _0x449992.push(!!_0x551fcb && _0x436ae2.gullet.macros.get('\\@eqnsw') === '1'));
  }
  for (_0x964f84(), _0x290305.push(Xr(_0x436ae2)); ; ) {
    var _0x13bc53 = _0x436ae2['parseExpress' + 'ion'](!1, _0x2ad762 ? '\\end': '\\\\');
    _0x436ae2.gullet.endGroup(), _0x436ae2.gullet.beginGroup(), _0x13bc53 = {
      'type': 'ordgroup', 'mode': _0x436ae2.mode, 'body': _0x13bc53
    }, _0x262ea7 && (_0x13bc53 = {
      'type': 'styling', 'mode': _0x436ae2.mode, 'style': _0x262ea7, 'body': [_0x13bc53]
    }), _0x7cfc6a.push(_0x13bc53);
    var _0x317ed3 = _0x436ae2.fetch().text;
    if (_0x317ed3 === '&') {
      if (_0x48ff21 && _0x7cfc6a.length === _0x48ff21) {
        if (_0x4d6c24.sEIHf(_0x2ad762, _0x5d95ee)) throw new m('Too many tab' + ' characters:' + ' &', _0x436ae2.nextToken);
        _0x436ae2.settings['reportNonstr' + 'ict']('textEnv', 'Too few colu' + 'mns specifie' + 'd in the {ar' + 'ray} column ' + 'argument.');
      }
      _0x436ae2.consume();
    } else {
      if (_0x317ed3 === '\\end') {
        _0x478186(), _0x4d6c24.fltTC(_0x7cfc6a.length, 1) && _0x13bc53.type === 'styling' && _0x13bc53.body[0].body.length === 0 && (_0x5f0134.length > 1 || !_0x3b9cbd) && _0x5f0134.pop(), _0x4d6c24.Ghbxm(_0x290305.length, _0x5f0134.length + 1) && _0x290305.push([]);
        break;
      } else {
        if (_0x317ed3 === '\\\\') {
          _0x436ae2.consume();
          var _0x1e87e0 = void 0;
          _0x436ae2.gullet.future().text !== ' ' && (_0x1e87e0 = _0x436ae2['parseSizeGro' + 'up'](!0)), _0x16202d.push(_0x1e87e0 ? _0x1e87e0.value: null), _0x4d6c24.EBmtN(_0x478186), _0x290305.push(_0x4d6c24.cenAQ(Xr, _0x436ae2)), _0x7cfc6a = [], _0x5f0134.push(_0x7cfc6a), _0x4d6c24.PEjqm(_0x964f84);
        } else throw new m('Expected & o' + 'r \\\\ or \\cr ' + 'or \\end', _0x436ae2.nextToken);
      }
    }
  }
  return _0x436ae2.gullet.endGroup(), _0x436ae2.gullet.endGroup(), {
    'type': 'array', 'mode': _0x436ae2.mode, 'addJot': _0x41cdac, 'arraystretch': _0x1735f5, 'body': _0x5f0134, 'cols': _0x2a540d, 'rowGaps': _0x16202d, 'hskipBeforeAndAfter': _0x539d5c, 'hLinesBeforeRow': _0x290305, 'colSeparationType': _0x5d95ee, 'tags': _0x449992, 'leqno': _0x4845fc
  };
}
function ei(_0x86789d) {
  return _0x86789d.slice(0, 1) === 'd' ? 'display': 'text';
}
var ti = function(_0x1c6802, _0x45ce0b) {
  var _0x39a4b0 = {
    'xBmsl': function(_0x29c808, _0x4d2688) {
      return _0x29c808 / _0x4d2688;
    }, 'rrKIO': function(_0x4a0072, _0x487158) {
      return _0x4a0072 === _0x487158;
    }, 'aUoej': function(_0x159b72, _0x1d5777, _0x85aa20) {
      return _0x159b72(_0x1d5777, _0x85aa20);
    }, 'PjiRW': function(_0x13a274, _0x580491) {
      return _0x13a274 * _0x580491;
    }, 'ecvPl': function(_0x10e6ad, _0x53a1dc) {
      return _0x10e6ad * _0x53a1dc;
    }, 'nQFBD': function(_0x15242d, _0x4a8239) {
      return _0x15242d(_0x4a8239);
    }, 'uwMey': function(_0x27030c, _0x5e52a4) {
      return _0x27030c < _0x5e52a4;
    }, 'TdBpJ': function(_0x476f1c, _0x4a4346, _0x5533fb) {
      return _0x476f1c(_0x4a4346, _0x5533fb);
    }, 'BJRcb': function(_0x575b2f, _0x33b8a0) {
      return _0x575b2f + _0x33b8a0;
    }, 'VxdWT': function(_0x2d30b4, _0x4b4f47) {
      return _0x2d30b4 === _0x4b4f47;
    }
  }, _0x4f0775, _0x5aeca0, _0x3f32c4 = _0x1c6802.body.length, _0xd4fa57 = _0x1c6802['hLinesBefore' + 'Row'], _0x14e2d3 = 0, _0x321fcf = Array(_0x3f32c4), _0x2d0e8a = [], _0x5800f7 = Math.max(_0x45ce0b.fontMetrics()['arrayRuleWid' + 'th'], _0x45ce0b['minRuleThick' + 'ness']), _0x20c9f0 = _0x39a4b0.xBmsl(1, _0x45ce0b.fontMetrics().ptPerEm), _0x3a7ddd = 5 * _0x20c9f0;
  _0x1c6802['colSeparatio' + 'nType'] && _0x39a4b0.rrKIO(_0x1c6802['colSeparatio' + 'nType'], 'small') && (_0x3a7ddd = 0.2778 * (_0x45ce0b.havingStyle(O.SCRIPT)['sizeMultipli' + 'er'] / _0x45ce0b['sizeMultipli' + 'er']));
  var _0x35dd7a = _0x39a4b0.rrKIO(_0x1c6802['colSeparatio' + 'nType'], 'CD') ? _0x39a4b0.aUoej(k, {
    'number': 3, 'unit': 'ex'
  }, _0x45ce0b): _0x39a4b0.PjiRW(12, _0x20c9f0), _0xc55189 = 3 * _0x20c9f0, _0x516ea4 = _0x1c6802.arraystretch * _0x35dd7a, _0x1d8cd6 = 0.7 * _0x516ea4, _0x32555e = _0x39a4b0.ecvPl(0.3, _0x516ea4), _0x5e3923 = 0;
  function _0x2492fb(_0x55a15c) {
    for (var _0x529f59 = 0; _0x529f59 < _0x55a15c.length; ++_0x529f59) _0x529f59 > 0 && (_0x5e3923 += 0.25), _0x2d0e8a.push({
      'pos': _0x5e3923, 'isDashed': _0x55a15c[_0x529f59]
    });
  }
  for (_0x2492fb(_0xd4fa57[0]), _0x4f0775 = 0; _0x4f0775 < _0x1c6802.body.length; ++_0x4f0775) {
    var _0x3ad0ac = _0x1c6802.body[_0x4f0775], _0x588eca = _0x1d8cd6, _0x29617f = _0x32555e;
    _0x14e2d3 < _0x3ad0ac.length && (_0x14e2d3 = _0x3ad0ac.length);
    var _0x2d28c8 = _0x39a4b0.nQFBD(Array, _0x3ad0ac.length);
    for (_0x5aeca0 = 0; _0x39a4b0.uwMey(_0x5aeca0, _0x3ad0ac.length); ++_0x5aeca0) {
      var _0x36f980 = J(_0x3ad0ac[_0x5aeca0], _0x45ce0b);
      _0x29617f < _0x36f980.depth && (_0x29617f = _0x36f980.depth), _0x588eca < _0x36f980.height && (_0x588eca = _0x36f980.height), _0x2d28c8[_0x5aeca0] = _0x36f980;
    }
    var _0x5f37d1 = _0x1c6802.rowGaps[_0x4f0775], _0x5356b7 = 0;
    _0x5f37d1 && (_0x5356b7 = _0x39a4b0.TdBpJ(k, _0x5f37d1, _0x45ce0b), _0x5356b7 > 0 && (_0x5356b7 += _0x32555e, _0x29617f < _0x5356b7 && (_0x29617f = _0x5356b7), _0x5356b7 = 0)), _0x1c6802.addJot && (_0x29617f += _0xc55189), _0x2d28c8.height = _0x588eca, _0x2d28c8.depth = _0x29617f, _0x5e3923 += _0x588eca, _0x2d28c8.pos = _0x5e3923, _0x5e3923 += _0x29617f + _0x5356b7, _0x321fcf[_0x4f0775] = _0x2d28c8, _0x2492fb(_0xd4fa57[_0x39a4b0.BJRcb(_0x4f0775, 1)]);
  }
  var _0xee363d = _0x39a4b0.xBmsl(_0x5e3923, 2) + _0x45ce0b.fontMetrics().axisHeight, _0x4e4656 = _0x1c6802.cols || [], _0x124e71 = [], _0x1872fd, _0x3257b5, _0x109467 = [];
  if (_0x1c6802.tags && _0x1c6802.tags.some(_0x1a728d => _0x1a728d)) for (_0x4f0775 = 0; _0x4f0775 < _0x3f32c4; ++_0x4f0775) {
    var _0x2c5d2a = _0x321fcf[_0x4f0775], _0xdbce94 = _0x2c5d2a.pos - _0xee363d, _0xe7069b = _0x1c6802.tags[_0x4f0775], _0x48ea67 = void 0;
    _0x48ea67 = _0xe7069b === !0 ? W.makeSpan(['eqn-num'], [], _0x45ce0b): _0x39a4b0.rrKIO(_0xe7069b, !1) ? W.makeSpan([], [], _0x45ce0b): W.makeSpan([], _n(_0xe7069b, _0x45ce0b, !0), _0x45ce0b), _0x48ea67.depth = _0x2c5d2a.depth, _0x48ea67.height = _0x2c5d2a.height, _0x109467.push({
      'type': 'elem', 'elem': _0x48ea67, 'shift': _0xdbce94
    });
  }
  for (_0x5aeca0 = 0, _0x3257b5 = 0; _0x5aeca0 < _0x14e2d3 || _0x3257b5 < _0x4e4656.length; ++_0x5aeca0, ++_0x3257b5) {
    for (var _0x127a5b = _0x4e4656[_0x3257b5] || {}, _0x1954af = !0; _0x39a4b0.VxdWT(_0x127a5b.type, 'separator'); ) {
      if (_0x1954af || (_0x1872fd = W.makeSpan(['arraycolsep'], []), _0x1872fd.style.width = A(_0x45ce0b.fontMetrics()['doubleRuleSe' + 'p']), _0x124e71.push(_0x1872fd)), _0x127a5b.separator === '|' || _0x39a4b0.VxdWT(_0x127a5b.separator, ':')) {
        var _0x55c64f = _0x127a5b.separator === '|' ? 'solid': 'dashed', _0x365172 = W.makeSpan(['vertical-sep' + 'arator'], [], _0x45ce0b);
        _0x365172.style.height = A(_0x5e3923), _0x365172.style['borderRightW' + 'idth'] = A(_0x5800f7), _0x365172.style['borderRightS' + 'tyle'] = _0x55c64f, _0x365172.style.margin = '0 ' + _0x39a4b0.nQFBD(A, -_0x5800f7 / 2);
        var _0x434931 = _0x5e3923 - _0xee363d;
        _0x434931 && (_0x365172.style['verticalAlig' + 'n'] = A(-_0x434931)), _0x124e71.push(_0x365172);
      } else throw new m('Invalid sepa' + 'rator type: ' + _0x127a5b.separator);
      _0x3257b5++, _0x127a5b = _0x4e4656[_0x3257b5] || {}, _0x1954af = !1;
    }
    if (!(_0x5aeca0 >= _0x14e2d3)) {
      var _0x320de8 = void 0;
      (_0x5aeca0 > 0 || _0x1c6802['hskipBeforeA' + 'ndAfter']) && (_0x320de8 = w.deflt(_0x127a5b.pregap, _0x3a7ddd), _0x320de8 !== 0 && (_0x1872fd = W.makeSpan(['arraycolsep'], []), _0x1872fd.style.width = A(_0x320de8), _0x124e71.push(_0x1872fd)));
      var _0x42b358 = [];
      for (_0x4f0775 = 0; _0x39a4b0.uwMey(_0x4f0775, _0x3f32c4); ++_0x4f0775) {
        var _0x31130a = _0x321fcf[_0x4f0775], _0x2ae84e = _0x31130a[_0x5aeca0];
        if (_0x2ae84e) {
          var _0x352380 = _0x31130a.pos - _0xee363d;
          _0x2ae84e.depth = _0x31130a.depth, _0x2ae84e.height = _0x31130a.height, _0x42b358.push({
            'type': 'elem', 'elem': _0x2ae84e, 'shift': _0x352380
          });
        }
      }
      _0x42b358 = W.makeVList({
        'positionType': 'individualSh' + 'ift', 'children': _0x42b358
      }, _0x45ce0b), _0x42b358 = W.makeSpan(['col-align-' + (_0x127a5b.align || 'c')], [_0x42b358]), _0x124e71.push(_0x42b358), (_0x5aeca0 < _0x14e2d3 - 1 || _0x1c6802['hskipBeforeA' + 'ndAfter']) && (_0x320de8 = w.deflt(_0x127a5b.postgap, _0x3a7ddd), _0x320de8 !== 0 && (_0x1872fd = W.makeSpan(['arraycolsep'], []), _0x1872fd.style.width = A(_0x320de8), _0x124e71.push(_0x1872fd)));
    }
  }
  if (_0x321fcf = W.makeSpan(['mtable'], _0x124e71), _0x2d0e8a.length > 0) {
    for (var _0x2b9f3f = W.makeLineSpan('hline', _0x45ce0b, _0x5800f7), _0x282eca = W.makeLineSpan('hdashline', _0x45ce0b, _0x5800f7), _0x8d1af8 = [{
      'type': 'elem', 'elem': _0x321fcf, 'shift': 0
    }]; _0x2d0e8a.length > 0; ) {
      var _0x1fa380 = _0x2d0e8a.pop(), _0x339d1b = _0x1fa380.pos - _0xee363d;
      _0x1fa380.isDashed ? _0x8d1af8.push({
        'type': 'elem', 'elem': _0x282eca, 'shift': _0x339d1b
      }): _0x8d1af8.push({
        'type': 'elem', 'elem': _0x2b9f3f, 'shift': _0x339d1b
      });
    }
    _0x321fcf = W.makeVList({
      'positionType': 'individualSh' + 'ift', 'children': _0x8d1af8
    }, _0x45ce0b);
  }
  if (_0x109467.length === 0) return W.makeSpan(['mord'], [_0x321fcf], _0x45ce0b);
  var _0x568eaf = W.makeVList({
    'positionType': 'individualSh' + 'ift', 'children': _0x109467
  }, _0x45ce0b);
  return _0x568eaf = W.makeSpan(['tag'], [_0x568eaf], _0x45ce0b), W.makeFragment([_0x321fcf, _0x568eaf]);
}, ni = {
  'c': 'center ', 'l': 'left ', 'r': 'right '
}, ri = function(_0x46c9dc, _0xe2a116) {
  var _0x16efb3 = {
    'DUUMr': function(_0x4b3136, _0x25a93c, _0x38b7e3) {
      return _0x4b3136(_0x25a93c, _0x38b7e3);
    }, 'QDEbx': function(_0x2ccd89, _0x5dc537) {
      return _0x2ccd89 - _0x5dc537;
    }, 'BsnQw': function(_0x2f789a, _0x292cf6) {
      return _0x2f789a < _0x292cf6;
    }, 'rJWJw': function(_0x497000, _0x588bec) {
      return _0x497000 === _0x588bec;
    }, 'IpuSb': function(_0x588334, _0x383f7e) {
      return _0x588334 % _0x383f7e;
    }, 'RXGaR': function(_0x315ab2, _0x55c1bd) {
      return _0x315ab2 - _0x55c1bd;
    }, 'aYtvo': function(_0x3b5018, _0x5b67c1) {
      return _0x3b5018 < _0x5b67c1;
    }
  };
  for (var _0x4c0616 = [], _0xcb42a1 = new Y.MathNode('mtd', [], ['mtr-glue']), _0x3dd400 = new Y[('MathNode')]('mtd', [], ['mml-eqn-num']), _0x28e47f = 0; _0x28e47f < _0x46c9dc.body.length; _0x28e47f++) {
    for (var _0x4c8c84 = _0x46c9dc.body[_0x28e47f], _0x4df487 = [], _0x8484e1 = 0; _0x8484e1 < _0x4c8c84.length; _0x8484e1++) _0x4df487.push(new Y.MathNode('mtd', [_0x16efb3.DUUMr(X, _0x4c8c84[_0x8484e1], _0xe2a116)]));
    _0x46c9dc.tags && _0x46c9dc.tags[_0x28e47f] && (_0x4df487.unshift(_0xcb42a1), _0x4df487.push(_0xcb42a1), _0x46c9dc.leqno ? _0x4df487.unshift(_0x3dd400): _0x4df487.push(_0x3dd400)), _0x4c0616.push(new Y[('MathNode')]('mtr', _0x4df487));
  }
  var _0x576a28 = new Y.MathNode('mtable', _0x4c0616), _0x245348 = _0x46c9dc.arraystretch === 0.5 ? 0.1: 0.16 + _0x46c9dc.arraystretch - 1 + (_0x46c9dc.addJot ? 0.09: 0);
  _0x576a28.setAttribute('rowspacing', A(_0x245348));
  var _0x5c6f65 = '', _0xcf8563 = '';
  if (_0x46c9dc.cols && _0x46c9dc.cols.length > 0) {
    var _0x47912c = _0x46c9dc.cols, _0x3465a2 = '', _0x2c2f02 = !1, _0xc1c602 = 0, _0x37ba80 = _0x47912c.length;
    _0x47912c[0].type === 'separator' && (_0x5c6f65 += 'top ', _0xc1c602 = 1), _0x47912c[_0x16efb3.QDEbx(_0x47912c.length, 1)].type === 'separator' && (_0x5c6f65 += 'bottom ', --_0x37ba80);
    for (var _0x46fcbd = _0xc1c602; _0x16efb3.BsnQw(_0x46fcbd, _0x37ba80); _0x46fcbd++) _0x16efb3.rJWJw(_0x47912c[_0x46fcbd].type, 'align') ? (_0xcf8563 += ni[_0x47912c[_0x46fcbd].align], _0x2c2f02 && (_0x3465a2 += 'none '), _0x2c2f02 = !0): _0x47912c[_0x46fcbd].type === 'separator' && (_0x2c2f02 &&= (_0x3465a2 += _0x47912c[_0x46fcbd].separator === '|' ? 'solid ': 'dashed ', !1));
    _0x576a28.setAttribute('columnalign', _0xcf8563.trim()), /[sd]/['test'](_0x3465a2) && _0x576a28.setAttribute('columnlines', _0x3465a2.trim());
  }
  if (_0x46c9dc['colSeparatio' + 'nType'] === 'align') {
    for (var _0x175ac4 = _0x46c9dc.cols || [], _0x130f72 = '', _0xf92956 = 1; _0xf92956 < _0x175ac4.length; _0xf92956++) _0x130f72 += _0x16efb3.IpuSb(_0xf92956, 2) ? '0em ': '1em ';
    _0x576a28.setAttribute('columnspacin' + 'g', _0x130f72.trim());
  } else _0x46c9dc['colSeparatio' + 'nType'] === 'alignat' || _0x46c9dc['colSeparatio' + 'nType'] === 'gather' ? _0x576a28.setAttribute('columnspacin' + 'g', '0em'): _0x46c9dc['colSeparatio' + 'nType'] === 'small' ? _0x576a28.setAttribute('columnspacin' + 'g', '0.2778em'): _0x46c9dc['colSeparatio' + 'nType'] === 'CD' ? _0x576a28.setAttribute('columnspacin' + 'g', '0.5em'): _0x576a28.setAttribute('columnspacin' + 'g', '1em');
  var _0x335924 = '', _0x311734 = _0x46c9dc['hLinesBefore' + 'Row'];
  _0x5c6f65 += _0x311734[0].length > 0 ? 'left ': '', _0x5c6f65 += _0x311734[_0x16efb3.RXGaR(_0x311734.length, 1)].length > 0 ? 'right ': '';
  for (var _0x265dfc = 1; _0x265dfc < _0x311734.length - 1; _0x265dfc++) _0x335924 += _0x311734[_0x265dfc].length === 0 ? 'none ': _0x311734[_0x265dfc][0] ? 'dashed ': 'solid ';
  return /[sd]/['test'](_0x335924) && _0x576a28.setAttribute('rowlines', _0x335924.trim()), _0x5c6f65 !== '' && (_0x576a28 = new Y[('MathNode')]('menclose', [_0x576a28]), _0x576a28.setAttribute('notation', _0x5c6f65.trim())), _0x46c9dc.arraystretch && _0x16efb3.aYtvo(_0x46c9dc.arraystretch, 1) && (_0x576a28 = new Y.MathNode('mstyle', [_0x576a28]), _0x576a28.setAttribute('scriptlevel', '1')), _0x576a28;
}, ii = function(_0x523a2a, _0x453486) {
  var _0x2868aa = {
    'gTqpc': function(_0x279e85, _0xd3cdd2) {
      return _0x279e85 < _0xd3cdd2;
    }, 'CpfWf': function(_0x55dc86, _0xd309b0) {
      return _0x55dc86 < _0xd309b0;
    }, 'gpRvT': function(_0x4298c5, _0x34e994) {
      return _0x4298c5 / _0x34e994;
    }, 'RAYxe': function(_0x56161e, _0x1f0c11) {
      return _0x56161e + _0x1f0c11;
    }, 'NezYp': function(_0x401ebf, _0x1eb5f9) {
      return _0x401ebf === _0x1eb5f9;
    }, 'EjCOb': function(_0x286ab0, _0x5a9f2f) {
      return _0x286ab0 < _0x5a9f2f;
    }, 'ptjpH': function(_0xc4a3a1, _0x52be18, _0x311b5c) {
      return _0xc4a3a1(_0x52be18, _0x311b5c);
    }, 'DrdZh': function(_0x3ecfb0, _0x4f2470) {
      return _0x3ecfb0(_0x4f2470);
    }
  };
  _0x523a2a.envName.indexOf('ed') === -1 && Zr(_0x523a2a);
  var _0x2d7241 = [], _0x491276 = _0x523a2a.envName.indexOf('at') > -1 ? 'alignat': 'align', _0x1d3eae = _0x523a2a.envName === 'split', _0x37dc8c = $r(_0x523a2a.parser, {
    'cols': _0x2d7241, 'addJot': !0, 'autoTag': _0x1d3eae ? void 0: Qr(_0x523a2a.envName), 'emptySingleRow': !0, 'colSeparationType': _0x491276, 'maxNumCols': _0x1d3eae ? 2: void 0, 'leqno': _0x523a2a.parser.settings.leqno
  }, 'display'), _0x29009d, _0x3b87d1 = 0, _0xa5bc75 = {
    'type': 'ordgroup', 'mode': _0x523a2a.mode, 'body': []
  };
  if (_0x453486[0] && _0x2868aa.NezYp(_0x453486[0].type, 'ordgroup')) {
    for (var _0x48e3d3 = '', _0x49450c = 0; _0x2868aa.EjCOb(_0x49450c, _0x453486[0].body.length); _0x49450c++) {
      var _0x48c86c = _0x2868aa.ptjpH(Z, _0x453486[0].body[_0x49450c], 'textord');
      _0x48e3d3 += _0x48c86c.text;
    }
    _0x29009d = _0x2868aa.DrdZh(Number, _0x48e3d3), _0x3b87d1 = _0x29009d * 2;
  }
  var _0x1118b9 = !_0x3b87d1;
  _0x37dc8c.body.forEach(function(_0x335d53) {
    for (var _0x5f1cf4 = 1; _0x2868aa.gTqpc(_0x5f1cf4, _0x335d53.length); _0x5f1cf4 += 2) Z(Z(_0x335d53[_0x5f1cf4], 'styling').body[0], 'ordgroup').body.unshift(_0xa5bc75);
    if (_0x1118b9) _0x2868aa.CpfWf(_0x3b87d1, _0x335d53.length) && (_0x3b87d1 = _0x335d53.length);
    else {
      var _0x91f3ac = _0x2868aa.gpRvT(_0x335d53.length, 2);
      if (_0x29009d < _0x91f3ac) throw new m('Too many mat' + 'h in a row: ' + _0x2868aa.RAYxe(_0x2868aa.RAYxe('expected ', _0x29009d) + ', but got ', _0x91f3ac), _0x335d53[0]);
    }
  });
  for (var _0x115fce = 0; _0x115fce < _0x3b87d1; ++_0x115fce) {
    var _0x45fef7 = 'r', _0x12bf5f = 0;
    _0x115fce % 2 == 1 ? _0x45fef7 = 'l': _0x115fce > 0 && _0x1118b9 && (_0x12bf5f = 1), _0x2d7241[_0x115fce] = {
      'type': 'align', 'align': _0x45fef7, 'pregap': _0x12bf5f, 'postgap': 0
    };
  }
  return _0x37dc8c['colSeparatio' + 'nType'] = _0x1118b9 ? 'align': 'alignat', _0x37dc8c;
};
Jr({
  'type': 'array', 'names': ['array', 'darray'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x431aeb, _0x935c58) {
    var _0x12ea9c = {
      'VywjS': function(_0x54dd73, _0x32b52a) {
        return _0x54dd73 !== _0x32b52a;
      }, 'lNryT': function(_0x33c86c, _0x28b62b) {
        return _0x33c86c === _0x28b62b;
      }, 'ZJSjw': function(_0x1de4c6, _0x2e210e) {
        return _0x1de4c6(_0x2e210e);
      }, 'oSctJ': function(_0x51270f, _0x374a63, _0x4d61f4, _0xe3e6ea) {
        return _0x51270f(_0x374a63, _0x4d61f4, _0xe3e6ea);
      }
    }, _0x5c9689 = (_0x12ea9c.ZJSjw(Gn, _0x935c58[0]) ? [_0x935c58[0]]: Z(_0x935c58[0], 'ordgroup').body).map(function(_0x3c1cf1) {
      var _0x5a5286 = Wn(_0x3c1cf1).text;
      if (_0x12ea9c.VywjS('lcr'['indexOf'](_0x5a5286), -1)) return {
        'type': 'align', 'align': _0x5a5286
      };
      if (_0x12ea9c.lNryT(_0x5a5286, '|')) return {
        'type': 'separator', 'separator': '|'
      };
      if (_0x12ea9c.lNryT(_0x5a5286, ':')) return {
        'type': 'separator', 'separator': ':'
      };
      throw new m('Unknown colu' + 'mn alignment' + ': ' + _0x5a5286, _0x3c1cf1);
    }), _0x4a3e0d = {
      'cols': _0x5c9689, 'hskipBeforeAndAfter': !0, 'maxNumCols': _0x5c9689.length
    };
    return _0x12ea9c.oSctJ($r, _0x431aeb.parser, _0x4a3e0d, ei(_0x431aeb.envName));
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['matrix', 'pmatrix', 'bmatrix', 'Bmatrix', 'vmatrix', 'Vmatrix', 'matrix*', 'pmatrix*', 'bmatrix*', 'Bmatrix*', 'vmatrix*', 'Vmatrix*'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x3496a5) {
    var _0x3751af = {
      'mMRFt': function(_0x275d85, _0x4c22bc) {
        return _0x275d85 === _0x4c22bc;
      }, 'kiwJo': function(_0xcc2570, _0x177a20) {
        return _0xcc2570 === _0x177a20;
      }
    }, _0x29d7dd = {
      'matrix': null, 'pmatrix': ['(', ')'], 'bmatrix': ['[', ']'], 'Bmatrix': ['\\{', '\\}'], 'vmatrix': ['|', '|'], 'Vmatrix': ['\\Vert', '\\Vert']
    }
    [_0x3496a5.envName.replace('*', '')], _0x44a38c = 'c', _0x153a41 = {
      'hskipBeforeAndAfter': !1, 'cols': [{
        'type': 'align', 'align': _0x44a38c
      }]
    };
    if (_0x3751af.mMRFt(_0x3496a5.envName.charAt(_0x3496a5.envName.length - 1), '*')) {
      var _0x1bfd5c = _0x3496a5.parser;
      if (_0x1bfd5c['consumeSpace' + 's'](), _0x3751af.kiwJo(_0x1bfd5c.fetch().text, '[')) {
        if (_0x1bfd5c.consume(), _0x1bfd5c['consumeSpace' + 's'](), _0x44a38c = _0x1bfd5c.fetch().text, 'lcr'['indexOf'](_0x44a38c) === -1) throw new m('Expected l o' + 'r c or r', _0x1bfd5c.nextToken);
        _0x1bfd5c.consume(), _0x1bfd5c['consumeSpace' + 's'](), _0x1bfd5c.expect(']'), _0x1bfd5c.consume(), _0x153a41.cols = [{
          'type': 'align', 'align': _0x44a38c
        }];
      }
    }
    var _0x170823 = $r(_0x3496a5.parser, _0x153a41, ei(_0x3496a5.envName)), _0x1a6a6e = Math.max(0, ..._0x170823.body.map(_0x39d2f2 => _0x39d2f2.length));
    return _0x170823.cols = Array(_0x1a6a6e).fill({
      'type': 'align', 'align': _0x44a38c
    }), _0x29d7dd ? {
      'type': 'leftright', 'mode': _0x3496a5.mode, 'body': [_0x170823], 'left': _0x29d7dd[0], 'right': _0x29d7dd[1], 'rightColor': void 0
    }
    : _0x170823;
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['smallmatrix'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x46fe69) {
    var _0x2a82df = $r(_0x46fe69.parser, {
      'arraystretch': 0.5
    }, 'script');
    return _0x2a82df['colSeparatio' + 'nType'] = 'small', _0x2a82df;
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['subarray'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x5771bc, _0x4ecdaf) {
    var _0x3274ab = {
      'zSWFz': function(_0x210f52, _0x542bb5, _0x15c1e0) {
        return _0x210f52(_0x542bb5, _0x15c1e0);
      }
    }, _0x437f9b = (Gn(_0x4ecdaf[0]) ? [_0x4ecdaf[0]]: _0x3274ab.zSWFz(Z, _0x4ecdaf[0], 'ordgroup').body).map(function(_0x19a667) {
      var _0xad380c = Wn(_0x19a667).text;
      if ('lc'['indexOf'](_0xad380c) !== -1) return {
        'type': 'align', 'align': _0xad380c
      };
      throw new m('Unknown colu' + 'mn alignment' + ': ' + _0xad380c, _0x19a667);
    });
    if (_0x437f9b.length > 1) throw new m('{subarray} c' + 'an contain o' + 'nly one colu' + 'mn');
    var _0x2fedea = {
      'cols': _0x437f9b, 'hskipBeforeAndAfter': !1, 'arraystretch': 0.5
    };
    if (_0x2fedea = $r(_0x5771bc.parser, _0x2fedea, 'script'), _0x2fedea.body.length > 0 && _0x2fedea.body[0].length > 1) throw new m('{subarray} c' + 'an contain o' + 'nly one colu' + 'mn');
    return _0x2fedea;
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['cases', 'dcases', 'rcases', 'drcases'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x250c18) {
    var _0x1dae16 = $r(_0x250c18.parser, {
      'arraystretch': 1.2, 'cols': [{
        'type': 'align', 'align': 'l', 'pregap': 0, 'postgap': 1
      }, {
        'type': 'align', 'align': 'l', 'pregap': 0, 'postgap': 0
      }]
    }, ei(_0x250c18.envName));
    return {
      'type': 'leftright', 'mode': _0x250c18.mode, 'body': [_0x1dae16], 'left': _0x250c18.envName.indexOf('r') > -1 ? '.': '\\{', 'right': _0x250c18.envName.indexOf('r') > -1 ? '\\}': '.', 'rightColor': void 0
    };
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['align', 'align*', 'aligned', 'split'], 'props': {
    'numArgs': 0
  }, 'handler': ii, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['gathered', 'gather', 'gather*'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x54c578) {
    var _0x14f4b1 = {
      'FtsGb': function(_0x1732a2, _0x5ad3a4) {
        return _0x1732a2(_0x5ad3a4);
      }
    };
    w.contains(['gather', 'gather*'], _0x54c578.envName) && _0x14f4b1.FtsGb(Zr, _0x54c578);
    var _0x40dca7 = {
      'cols': [{
        'type': 'align', 'align': 'c'
      }], 'addJot': !0, 'colSeparationType': 'gather', 'autoTag': Qr(_0x54c578.envName), 'emptySingleRow': !0, 'leqno': _0x54c578.parser.settings.leqno
    };
    return $r(_0x54c578.parser, _0x40dca7, 'display');
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['alignat', 'alignat*', 'alignedat'], 'props': {
    'numArgs': 1
  }, 'handler': ii, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['equation', 'equation*'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x18a5eb) {
    var _0x1d3ab8 = {
      'xAYqS': function(_0x1eba8f, _0x442366) {
        return _0x1eba8f(_0x442366);
      }, 'syIPz': function(_0x5a3a4a, _0x3351a9) {
        return _0x5a3a4a(_0x3351a9);
      }
    };
    _0x1d3ab8.xAYqS(Zr, _0x18a5eb);
    var _0x71a079 = {
      'autoTag': _0x1d3ab8.syIPz(Qr, _0x18a5eb.envName), 'emptySingleRow': !0, 'singleRow': !0, 'maxNumCols': 1, 'leqno': _0x18a5eb.parser.settings.leqno
    };
    return $r(_0x18a5eb.parser, _0x71a079, 'display');
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Jr({
  'type': 'array', 'names': ['CD'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x33e233) {
    return Zr(_0x33e233), ar(_0x33e233.parser);
  }, 'htmlBuilder': ti, 'mathmlBuilder': ri
}), Q('\\nonumber', '\\gdef\\@eqnsw' + '{0}'), Q('\\notag', '\\nonumber'), K({
  'type': 'text', 'names': ['\\hline', '\\hdashline'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'allowedInMath': !0
  }, 'handler'(_0x4fd79e, _0x32e022) {
    var _0x5c0252 = {
      'rzPWc': function(_0x459136, _0x52815e) {
        return _0x459136 + _0x52815e;
      }
    };
    throw new m(_0x5c0252.rzPWc(_0x4fd79e.funcName, ' valid only ' + 'within array' + ' environment'));
  }
});
var ai = qr;
K({
  'type': 'environment', 'names': ['\\begin', '\\end'], 'props': {
    'numArgs': 1, 'argTypes': ['text']
  }, 'handler'(_0xd0556b, _0x4f16aa) {
    var _0x5cb4e3 = {
      'AIBsf': function(_0x288fad, _0x61e042) {
        return _0x288fad + _0x61e042;
      }
    }, {
      parser: _0x595c79, funcName: _0x232a5a
    }
    = _0xd0556b, _0x49dac6 = _0x4f16aa[0];
    if (_0x49dac6.type !== 'ordgroup') throw new m('Invalid envi' + 'ronment name', _0x49dac6);
    for (var _0x3c5b30 = '', _0x50c3de = 0; _0x50c3de < _0x49dac6.body.length; ++_0x50c3de) _0x3c5b30 += Z(_0x49dac6.body[_0x50c3de], 'textord').text;
    if (_0x232a5a === '\\begin') {
      var _0x3617eb = '2|3|0|1|5|4'['split']('|'), _0x58187e = 0;
      while (true) {
        switch (_0x3617eb[_0x58187e++]) {
          case '0': _0x595c79.expect('\\end', !1);
          continue;
          case '1': var _0x54baf0 = _0x595c79.nextToken, _0x34b5d3 = Z(_0x595c79['parseFunctio' + 'n'](), 'environment');
          continue;
          case '2': if (!ai['hasOwnProper' + 'ty'](_0x3c5b30)) throw new m('No such envi' + 'ronment: ' + _0x3c5b30, _0x49dac6);
          continue;
          case '3': var _0x52f67a = ai[_0x3c5b30], {
            args: _0x7544ad, optArgs: _0x420555
          }
          = _0x595c79['parseArgumen' + 'ts'](_0x5cb4e3.AIBsf('\\begin{' + _0x3c5b30, '}'), _0x52f67a), _0x2b106a = {
            'mode': _0x595c79.mode, 'envName': _0x3c5b30, 'parser': _0x595c79
          }, _0x3ce4bf = _0x52f67a.handler(_0x2b106a, _0x7544ad, _0x420555);
          continue;
          case '4': return _0x3ce4bf;
          case '5': if (_0x34b5d3.name !== _0x3c5b30) throw new m('Mismatch: \\b' + 'egin{' + _0x3c5b30 + ('} matched by' + ' \\end{') + _0x34b5d3.name + '}', _0x54baf0);
          continue;
        }
        break;
      }
    }
    return {
      'type': 'environment', 'mode': _0x595c79.mode, 'name': _0x3c5b30, 'nameGroup': _0x49dac6
    };
  }
});
var oi = (_0x29951a, _0x4c81f4) => {
  var _0x4d2db5 = _0x29951a.font, _0x2055e6 = _0x4c81f4.withFont(_0x4d2db5);
  return J(_0x29951a.body, _0x2055e6);
}, si = (_0x5a08b0, _0x2a44fe) => {
  var _0x10ed92 = {
    'WZBLg': function(_0x3b2712, _0xa8182e, _0x3b136a) {
      return _0x3b2712(_0xa8182e, _0x3b136a);
    }
  }, _0x48fd45 = _0x5a08b0.font, _0x42525e = _0x2a44fe.withFont(_0x48fd45);
  return _0x10ed92.WZBLg(X, _0x5a08b0.body, _0x42525e);
}, ci = {
  '\\Bbb': '\\mathbb', '\\bold': '\\mathbf', '\\frak': '\\mathfrak', '\\bm': '\\boldsymbol'
};
K({
  'type': 'font', 'names': ['\\mathrm', '\\mathit', '\\mathbf', '\\mathnormal', '\\mathsfit', '\\mathbb', '\\mathcal', '\\mathfrak', '\\mathscr', '\\mathsf', '\\mathtt', '\\Bbb', '\\bold', '\\frak'], 'props': {
    'numArgs': 1, 'allowedInArgument': !0
  }, 'handler': (_0x35fc4d, _0x22596b) => {
    var _0x17b81c = {
      'JXzQT': function(_0x16dab9, _0x23ec9f) {
        return _0x16dab9(_0x23ec9f);
      }
    }, {
      parser: _0x193b6a, funcName: _0x5b052b
    }
    = _0x35fc4d, _0x32f514 = _0x17b81c.JXzQT(dn, _0x22596b[0]), _0x150d67 = _0x5b052b;
    return _0x150d67 in ci && (_0x150d67 = ci[_0x150d67]), {
      'type': 'font', 'mode': _0x193b6a.mode, 'font': _0x150d67.slice(1), 'body': _0x32f514
    };
  }, 'htmlBuilder': oi, 'mathmlBuilder': si
}), K({
  'type': 'mclass', 'names': ['\\boldsymbol', '\\bm'], 'props': {
    'numArgs': 1
  }, 'handler': (_0x5630c4, _0x4a0e2a) => {
    var {
      parser: _0x5f4486
    }
    = _0x5630c4, _0x1c779d = _0x4a0e2a[0], _0x229328 = w['isCharacterB' + 'ox'](_0x1c779d);
    return {
      'type': 'mclass', 'mode': _0x5f4486.mode, 'mclass': $n(_0x1c779d), 'body': [{
        'type': 'font', 'mode': _0x5f4486.mode, 'font': 'boldsymbol', 'body': _0x1c779d
      }], 'isCharacterBox': _0x229328
    };
  }
}), K({
  'type': 'font', 'names': ['\\rm', '\\sf', '\\tt', '\\bf', '\\it', '\\cal'], 'props': {
    'numArgs': 0, 'allowedInText': !0
  }, 'handler': (_0x55abfe, _0x302e41) => {
    var {
      parser: _0x3f9161, funcName: _0x6bba12, breakOnTokenText: _0x377a69
    }
    = _0x55abfe, {
      mode: _0x3c2a18
    }
    = _0x3f9161, _0x12b6a9 = _0x3f9161['parseExpress' + 'ion'](!0, _0x377a69);
    return {
      'type': 'font', 'mode': _0x3c2a18, 'font': 'math' + _0x6bba12.slice(1), 'body': {
        'type': 'ordgroup', 'mode': _0x3f9161.mode, 'body': _0x12b6a9
      }
    };
  }, 'htmlBuilder': oi, 'mathmlBuilder': si
});
var li = (_0xbcd944, _0xe5259c) => {
  var _0x5af914 = {
    'SZfua': function(_0x33cfbf, _0x437e11) {
      return _0x33cfbf === _0x437e11;
    }, 'fGXtj': function(_0x2cccb4, _0xc0f3fb) {
      return _0x2cccb4 === _0xc0f3fb;
    }, 'JYouk': function(_0x3c3cc8, _0x23531d) {
      return _0x3c3cc8 === _0x23531d;
    }
  }, _0xf0c149 = _0xe5259c;
  return _0x5af914.SZfua(_0xbcd944, 'display') ? _0xf0c149 = _0xf0c149.id >= O.SCRIPT.id ? _0xf0c149.text(): O.DISPLAY: _0xbcd944 === 'text' && _0x5af914.fGXtj(_0xf0c149.size, O.DISPLAY.size) ? _0xf0c149 = O.TEXT: _0x5af914.JYouk(_0xbcd944, 'script') ? _0xf0c149 = O.SCRIPT: _0xbcd944 === 'scriptscript' && (_0xf0c149 = O.SCRIPTSCRIPT), _0xf0c149;
}, ui = (_0x5d717b, _0x4da0b8) => {
  var _0x931519 = {
    'vYVNE': function(_0x39201c, _0x2dbfe7, _0x2c0759, _0x32562b) {
      return _0x39201c(_0x2dbfe7, _0x2c0759, _0x32562b);
    }, 'NjYKS': function(_0x2e738a, _0x4ae075) {
      return _0x2e738a / _0x4ae075;
    }, 'tQKES': function(_0x42dd14, _0x12605f) {
      return _0x42dd14 < _0x12605f;
    }, 'iKlRx': function(_0x16c769, _0x4383c0) {
      return _0x16c769 === _0x4383c0;
    }, 'wmISk': function(_0x5a3b6a, _0x2b2569) {
      return _0x5a3b6a - _0x2b2569;
    }, 'JmGlC': function(_0x184d4f, _0x987000) {
      return _0x184d4f * _0x987000;
    }, 'gYXVl': function(_0x2ad42e, _0x41f365) {
      return _0x2ad42e - _0x41f365;
    }, 'PhOvA': function(_0x7e92f8, _0x56de30) {
      return _0x7e92f8 * _0x56de30;
    }, 'jwhPW': function(_0x2b8ab3, _0x5145f7) {
      return _0x2b8ab3 * _0x5145f7;
    }, 'RrWBM': function(_0x2b8424, _0x29619f) {
      return _0x2b8424 / _0x29619f;
    }
  }, _0x1e4319 = li(_0x5d717b.size, _0x4da0b8.style), _0x22f622 = _0x1e4319.fracNum(), _0x16e4b6 = _0x1e4319.fracDen(), _0x3054b5 = _0x4da0b8.havingStyle(_0x22f622), _0x35f8c4 = _0x931519.vYVNE(J, _0x5d717b.numer, _0x3054b5, _0x4da0b8);
  if (_0x5d717b.continued) {
    var _0x1514a9 = _0x931519.NjYKS(8.5, _0x4da0b8.fontMetrics().ptPerEm), _0x2be24d = 3.5 / _0x4da0b8.fontMetrics().ptPerEm;
    _0x35f8c4.height = _0x931519.tQKES(_0x35f8c4.height, _0x1514a9) ? _0x1514a9: _0x35f8c4.height, _0x35f8c4.depth = _0x35f8c4.depth < _0x2be24d ? _0x2be24d: _0x35f8c4.depth;
  }
  _0x3054b5 = _0x4da0b8.havingStyle(_0x16e4b6);
  var _0x4b3fd4 = J(_0x5d717b.denom, _0x3054b5, _0x4da0b8), _0x39d9e3, _0x49147c, _0x46361a;
  _0x5d717b.hasBarLine ? (_0x5d717b.barSize ? (_0x49147c = k(_0x5d717b.barSize, _0x4da0b8), _0x39d9e3 = W.makeLineSpan('frac-line', _0x4da0b8, _0x49147c)): _0x39d9e3 = W.makeLineSpan('frac-line', _0x4da0b8), _0x49147c = _0x39d9e3.height, _0x46361a = _0x39d9e3.height): (_0x39d9e3 = null, _0x49147c = 0, _0x46361a = _0x4da0b8.fontMetrics()['defaultRuleT' + 'hickness']);
  var _0x5c7cd2, _0x1f0827, _0x161291;
  _0x931519.iKlRx(_0x1e4319.size, O.DISPLAY.size) || _0x5d717b.size === 'display' ? (_0x5c7cd2 = _0x4da0b8.fontMetrics().num1, _0x1f0827 = _0x49147c > 0 ? 3 * _0x46361a: 7 * _0x46361a, _0x161291 = _0x4da0b8.fontMetrics().denom1): (_0x49147c > 0 ? (_0x5c7cd2 = _0x4da0b8.fontMetrics().num2, _0x1f0827 = _0x46361a): (_0x5c7cd2 = _0x4da0b8.fontMetrics().num3, _0x1f0827 = 3 * _0x46361a), _0x161291 = _0x4da0b8.fontMetrics().denom2);
  var _0x21b3bc;
  if (_0x39d9e3) {
    var _0x27006c = _0x4da0b8.fontMetrics().axisHeight;
    _0x931519.wmISk(_0x5c7cd2 - _0x35f8c4.depth, _0x27006c + _0x931519.JmGlC(0.5, _0x49147c)) < _0x1f0827 && (_0x5c7cd2 += _0x1f0827 - (_0x5c7cd2 - _0x35f8c4.depth - (_0x27006c + 0.5 * _0x49147c))), _0x27006c - 0.5 * _0x49147c - (_0x4b3fd4.height - _0x161291) < _0x1f0827 && (_0x161291 += _0x931519.gYXVl(_0x1f0827, _0x27006c - _0x931519.PhOvA(0.5, _0x49147c) - (_0x4b3fd4.height - _0x161291)));
    var _0x5abe3e = -(_0x27006c - _0x931519.jwhPW(0.5, _0x49147c));
    _0x21b3bc = W.makeVList({
      'positionType': 'individualSh' + 'ift', 'children': [{
        'type': 'elem', 'elem': _0x4b3fd4, 'shift': _0x161291
      }, {
        'type': 'elem', 'elem': _0x39d9e3, 'shift': _0x5abe3e
      }, {
        'type': 'elem', 'elem': _0x35f8c4, 'shift': -_0x5c7cd2
      }]
    }, _0x4da0b8);
  } else {
    var _0x226ded = _0x5c7cd2 - _0x35f8c4.depth - (_0x4b3fd4.height - _0x161291);
    _0x226ded < _0x1f0827 && (_0x5c7cd2 += 0.5 * (_0x1f0827 - _0x226ded), _0x161291 += _0x931519.jwhPW(0.5, _0x1f0827 - _0x226ded)), _0x21b3bc = W.makeVList({
      'positionType': 'individualSh' + 'ift', 'children': [{
        'type': 'elem', 'elem': _0x4b3fd4, 'shift': _0x161291
      }, {
        'type': 'elem', 'elem': _0x35f8c4, 'shift': -_0x5c7cd2
      }]
    }, _0x4da0b8);
  }
  _0x3054b5 = _0x4da0b8.havingStyle(_0x1e4319), _0x21b3bc.height *= _0x931519.RrWBM(_0x3054b5['sizeMultipli' + 'er'], _0x4da0b8['sizeMultipli' + 'er']), _0x21b3bc.depth *= _0x3054b5['sizeMultipli' + 'er'] / _0x4da0b8['sizeMultipli' + 'er'];
  var _0x1ac60a = _0x1e4319.size === O.DISPLAY.size ? _0x4da0b8.fontMetrics().delim1: _0x931519.iKlRx(_0x1e4319.size, O.SCRIPTSCRIPT.size) ? _0x4da0b8.havingStyle(O.SCRIPT).fontMetrics().delim2: _0x4da0b8.fontMetrics().delim2, _0x11d044 = _0x5d717b.leftDelim == null ? Sn(_0x4da0b8, ['mopen']): Br['customSizedD' + 'elim'](_0x5d717b.leftDelim, _0x1ac60a, !0, _0x4da0b8.havingStyle(_0x1e4319), _0x5d717b.mode, ['mopen']), _0xbe601e = _0x5d717b.continued ? W.makeSpan([]): _0x5d717b.rightDelim == null ? Sn(_0x4da0b8, ['mclose']): Br['customSizedD' + 'elim'](_0x5d717b.rightDelim, _0x1ac60a, !0, _0x4da0b8.havingStyle(_0x1e4319), _0x5d717b.mode, ['mclose']);
  return W.makeSpan(['mord'].concat(_0x3054b5['sizingClasse' + 's'](_0x4da0b8)), [_0x11d044, W.makeSpan(['mfrac'], [_0x21b3bc]), _0xbe601e], _0x4da0b8);
}, di = (_0x31954a, _0x4e1301) => {
  var _0x3b2a31 = {
    'Knerl': function(_0x86271b, _0xe6a154, _0x593ce9) {
      return _0x86271b(_0xe6a154, _0x593ce9);
    }, 'FlUqJ': function(_0x4fd20f, _0x50ecc9) {
      return _0x4fd20f === _0x50ecc9;
    }, 'GHvls': function(_0x4ee2e2, _0x11a091) {
      return _0x4ee2e2 != _0x11a091;
    }
  }, _0x49a349 = new Y[('MathNode')]('mfrac', [_0x3b2a31.Knerl(X, _0x31954a.numer, _0x4e1301), _0x3b2a31.Knerl(X, _0x31954a.denom, _0x4e1301)]);
  if (!_0x31954a.hasBarLine) _0x49a349.setAttribute('linethicknes' + 's', '0px');
  else {
    if (_0x31954a.barSize) {
      var _0x100b29 = k(_0x31954a.barSize, _0x4e1301);
      _0x49a349.setAttribute('linethicknes' + 's', A(_0x100b29));
    }
  }
  var _0x4feee1 = li(_0x31954a.size, _0x4e1301.style);
  if (_0x4feee1.size !== _0x4e1301.style.size) {
    _0x49a349 = new Y[('MathNode')]('mstyle', [_0x49a349]);
    var _0x288507 = _0x3b2a31.FlUqJ(_0x4feee1.size, O.DISPLAY.size) ? 'true': 'false';
    _0x49a349.setAttribute('displaystyle', _0x288507), _0x49a349.setAttribute('scriptlevel', '0');
  }
  if (_0x31954a.leftDelim != null || _0x31954a.rightDelim != null) {
    var _0x55848e = [];
    if (_0x31954a.leftDelim != null) {
      var _0x14b365 = new Y.MathNode('mo', [new Y[('TextNode')](_0x31954a.leftDelim.replace('\\', ''))]);
      _0x14b365.setAttribute('fence', 'true'), _0x55848e.push(_0x14b365);
    }
    if (_0x55848e.push(_0x49a349), _0x3b2a31.GHvls(_0x31954a.rightDelim, null)) {
      var _0x2e55c0 = new Y[('MathNode')]('mo', [new Y.TextNode(_0x31954a.rightDelim.replace('\\', ''))]);
      _0x2e55c0.setAttribute('fence', 'true'), _0x55848e.push(_0x2e55c0);
    }
    return kn(_0x55848e);
  }
  return _0x49a349;
};
K({
  'type': 'genfrac', 'names': ['\\dfrac', '\\frac', '\\tfrac', '\\dbinom', '\\binom', '\\tbinom', '\\\\atopfrac', '\\\\bracefrac', '\\\\brackfrac'], 'props': {
    'numArgs': 2, 'allowedInArgument': !0
  }, 'handler': (_0x2ab430, _0x4d1c9e) => {
    var {
      parser: _0x194c8a, funcName: _0x5e8e3e
    }
    = _0x2ab430, _0x3b3441 = _0x4d1c9e[0], _0x2a8966 = _0x4d1c9e[1], _0x566b89, _0x1e5f48 = null, _0x1c7592 = null, _0x35e350 = 'auto';
    switch (_0x5e8e3e) {
      case '\\dfrac': case '\\frac': case '\\tfrac': _0x566b89 = !0;
      break;
      case '\\\\atopfrac': _0x566b89 = !1;
      break;
      case '\\dbinom': case '\\binom': case '\\tbinom': _0x566b89 = !1, _0x1e5f48 = '(', _0x1c7592 = ')';
      break;
      case '\\\\bracefrac': _0x566b89 = !1, _0x1e5f48 = '\\{', _0x1c7592 = '\\}';
      break;
      case '\\\\brackfrac': _0x566b89 = !1, _0x1e5f48 = '[', _0x1c7592 = ']';
      break;
      default: throw Error('Unrecognized' + ' genfrac com' + 'mand');
    }
    switch (_0x5e8e3e) {
      case '\\dfrac': case '\\dbinom': _0x35e350 = 'display';
      break;
      case '\\tfrac': case '\\tbinom': _0x35e350 = 'text';
    }
    return {
      'type': 'genfrac', 'mode': _0x194c8a.mode, 'continued': !1, 'numer': _0x3b3441, 'denom': _0x2a8966, 'hasBarLine': _0x566b89, 'leftDelim': _0x1e5f48, 'rightDelim': _0x1c7592, 'size': _0x35e350, 'barSize': null
    };
  }, 'htmlBuilder': ui, 'mathmlBuilder': di
}), K({
  'type': 'genfrac', 'names': ['\\cfrac'], 'props': {
    'numArgs': 2
  }, 'handler': (_0x18af53, _0x417daa) => {
    var {
      parser: _0x3515e5, funcName: _0x88884c
    }
    = _0x18af53, _0x401d8c = _0x417daa[0], _0x1eb029 = _0x417daa[1];
    return {
      'type': 'genfrac', 'mode': _0x3515e5.mode, 'continued': !0, 'numer': _0x401d8c, 'denom': _0x1eb029, 'hasBarLine': !0, 'leftDelim': null, 'rightDelim': null, 'size': 'display', 'barSize': null
    };
  }
}), K({
  'type': 'infix', 'names': ['\\over', '\\choose', '\\atop', '\\brace', '\\brack'], 'props': {
    'numArgs': 0, 'infix': !0
  }, 'handler'(_0x36542a) {
    var {
      parser: _0x1cd9e5, funcName: _0x1afbee, token: _0x2ce69a
    }
    = _0x36542a, _0x1bd75e;
    switch (_0x1afbee) {
      case '\\over': _0x1bd75e = '\\frac';
      break;
      case '\\choose': _0x1bd75e = '\\binom';
      break;
      case '\\atop': _0x1bd75e = '\\\\atopfrac';
      break;
      case '\\brace': _0x1bd75e = '\\\\bracefrac';
      break;
      case '\\brack': _0x1bd75e = '\\\\brackfrac';
      break;
      default: throw Error('Unrecognized' + ' infix genfr' + 'ac command');
    }
    return {
      'type': 'infix', 'mode': _0x1cd9e5.mode, 'replaceWith': _0x1bd75e, 'token': _0x2ce69a
    };
  }
});
var fi = ['display', 'text', 'script', 'scriptscript'], pi = function(_0x1b47f7) {
  var _0x52ecf7 = {
    'LLYmY': function(_0x87486, _0x548cc0) {
      return _0x87486 > _0x548cc0;
    }
  }, _0x49f49b = null;
  return _0x52ecf7.LLYmY(_0x1b47f7.length, 0) && (_0x49f49b = _0x1b47f7, _0x49f49b = _0x49f49b === '.' ? null: _0x49f49b), _0x49f49b;
};
K({
  'type': 'genfrac', 'names': ['\\genfrac'], 'props': {
    'numArgs': 6, 'allowedInArgument': !0, 'argTypes': ['math', 'math', 'size', 'text', 'math', 'math']
  }, 'handler'(_0x883ebb, _0x443b21) {
    var _0x1977bc = {
      'SaIDn': function(_0x5c8869, _0x2a007d) {
        return _0x5c8869 === _0x2a007d;
      }, 'YIBBW': function(_0xdbef28, _0x375dbc, _0x43b68e) {
        return _0xdbef28(_0x375dbc, _0x43b68e);
      }
    }, {
      parser: _0x54cf40
    }
    = _0x883ebb, _0x5d2393 = _0x443b21[4], _0x36f46a = _0x443b21[5], _0x5b9503 = dn(_0x443b21[0]), _0xacb027 = _0x1977bc.SaIDn(_0x5b9503.type, 'atom') && _0x5b9503.family === 'open' ? pi(_0x5b9503.text): null, _0x4e54f2 = dn(_0x443b21[1]), _0x182779 = _0x4e54f2.type === 'atom' && _0x4e54f2.family === 'close' ? pi(_0x4e54f2.text): null, _0x20c4dc = _0x1977bc.YIBBW(Z, _0x443b21[2], 'size'), _0x30e2c5, _0x3d9be3 = null;
    _0x20c4dc.isBlank ? _0x30e2c5 = !0: (_0x3d9be3 = _0x20c4dc.value, _0x30e2c5 = _0x3d9be3.number > 0);
    var _0x4aece3 = 'auto', _0x3f18f3 = _0x443b21[3];
    if (_0x3f18f3.type === 'ordgroup') {
      if (_0x3f18f3.body.length > 0) {
        var _0x407c88 = _0x1977bc.YIBBW(Z, _0x3f18f3.body[0], 'textord');
        _0x4aece3 = fi[Number(_0x407c88.text)];
      }
    } else _0x3f18f3 = Z(_0x3f18f3, 'textord'), _0x4aece3 = fi[Number(_0x3f18f3.text)];
    return {
      'type': 'genfrac', 'mode': _0x54cf40.mode, 'numer': _0x5d2393, 'denom': _0x36f46a, 'continued': !1, 'hasBarLine': _0x30e2c5, 'barSize': _0x3d9be3, 'leftDelim': _0xacb027, 'rightDelim': _0x182779, 'size': _0x4aece3
    };
  }, 'htmlBuilder': ui, 'mathmlBuilder': di
}), K({
  'type': 'infix', 'names': ['\\above'], 'props': {
    'numArgs': 1, 'argTypes': ['size'], 'infix': !0
  }, 'handler'(_0x15759c, _0x49deb5) {
    var {
      parser: _0x951c5b, funcName: _0x4cabbb, token: _0x5ecf76
    }
    = _0x15759c;
    return {
      'type': 'infix', 'mode': _0x951c5b.mode, 'replaceWith': '\\\\abovefrac', 'size': Z(_0x49deb5[0], 'size').value, 'token': _0x5ecf76
    };
  }
}), K({
  'type': 'genfrac', 'names': ['\\\\abovefrac'], 'props': {
    'numArgs': 3, 'argTypes': ['math', 'size', 'math']
  }, 'handler': (_0xfde2b1, _0x4fb87b) => {
    var _0x27a197 = {
      'bTCjU': function(_0x272f1d, _0x76baab, _0x118996) {
        return _0x272f1d(_0x76baab, _0x118996);
      }
    }, {
      parser: _0x478642, funcName: _0x470ef0
    }
    = _0xfde2b1, _0x5cc32f = _0x4fb87b[0], _0x38d17a = ee(_0x27a197.bTCjU(Z, _0x4fb87b[1], 'infix').size), _0x131b21 = _0x4fb87b[2], _0x51265d = _0x38d17a.number > 0;
    return {
      'type': 'genfrac', 'mode': _0x478642.mode, 'numer': _0x5cc32f, 'denom': _0x131b21, 'continued': !1, 'hasBarLine': _0x51265d, 'barSize': _0x38d17a, 'leftDelim': null, 'rightDelim': null, 'size': 'auto'
    };
  }, 'htmlBuilder': ui, 'mathmlBuilder': di
});
var mi = (_0x1ce679, _0x315331) => {
  var _0x12f6a2 = {
    'xVpYT': function(_0x22bb0b, _0x1b6f67) {
      return _0x22bb0b === _0x1b6f67;
    }, 'BtXXI': function(_0x3e0f4a, _0x58b5d5, _0x20e040, _0x3b2031) {
      return _0x3e0f4a(_0x58b5d5, _0x20e040, _0x3b2031);
    }
  }, _0x17fb4d = _0x315331.style, _0x4b152a, _0x1294e2;
  _0x12f6a2.xVpYT(_0x1ce679.type, 'supsub') ? (_0x4b152a = _0x1ce679.sup ? _0x12f6a2.BtXXI(J, _0x1ce679.sup, _0x315331.havingStyle(_0x17fb4d.sup()), _0x315331): J(_0x1ce679.sub, _0x315331.havingStyle(_0x17fb4d.sub()), _0x315331), _0x1294e2 = Z(_0x1ce679.base, 'horizBrace')): _0x1294e2 = Z(_0x1ce679, 'horizBrace');
  var _0x2763eb = J(_0x1294e2.base, _0x315331['havingBaseSt' + 'yle'](O.DISPLAY)), _0x124581 = Un.svgSpan(_0x1294e2, _0x315331), _0x438670;
  if (_0x1294e2.isOver ? (_0x438670 = W.makeVList({
    'positionType': 'firstBaselin' + 'e', 'children': [{
      'type': 'elem', 'elem': _0x2763eb
    }, {
      'type': 'kern', 'size': 0.1
    }, {
      'type': 'elem', 'elem': _0x124581
    }]
  }, _0x315331), _0x438670.children[0].children[0].children[1].classes.push('svg-align')): (_0x438670 = W.makeVList({
    'positionType': 'bottom', 'positionData': _0x2763eb.depth + 0.1 + _0x124581.height, 'children': [{
      'type': 'elem', 'elem': _0x124581
    }, {
      'type': 'kern', 'size': 0.1
    }, {
      'type': 'elem', 'elem': _0x2763eb
    }]
  }, _0x315331), _0x438670.children[0].children[0].children[0].classes.push('svg-align')), _0x4b152a) {
    var _0x2c4d07 = W.makeSpan(['mord', _0x1294e2.isOver ? 'mover': 'munder'], [_0x438670], _0x315331);
    _0x438670 = _0x1294e2.isOver ? W.makeVList({
      'positionType': 'firstBaselin' + 'e', 'children': [{
        'type': 'elem', 'elem': _0x2c4d07
      }, {
        'type': 'kern', 'size': 0.2
      }, {
        'type': 'elem', 'elem': _0x4b152a
      }]
    }, _0x315331): W.makeVList({
      'positionType': 'bottom', 'positionData': _0x2c4d07.depth + 0.2 + _0x4b152a.height + _0x4b152a.depth, 'children': [{
        'type': 'elem', 'elem': _0x4b152a
      }, {
        'type': 'kern', 'size': 0.2
      }, {
        'type': 'elem', 'elem': _0x2c4d07
      }]
    }, _0x315331);
  }
  return W.makeSpan(['mord', _0x1294e2.isOver ? 'mover': 'munder'], [_0x438670], _0x315331);
};
K({
  'type': 'horizBrace', 'names': ['\\overbrace', '\\underbrace'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x3f01ec, _0x5c46a7) {
    var {
      parser: _0x239acd, funcName: _0x196b9b
    }
    = _0x3f01ec;
    return {
      'type': 'horizBrace', 'mode': _0x239acd.mode, 'label': _0x196b9b, 'isOver': /^\\over/['test'](_0x196b9b), 'base': _0x5c46a7[0]
    };
  }, 'htmlBuilder': mi, 'mathmlBuilder': (_0x189591, _0x51c443) => {
    var _0x16162d = {
      'ZQCMc': function(_0x2d905e, _0x4e3f51, _0x3e71c8) {
        return _0x2d905e(_0x4e3f51, _0x3e71c8);
      }
    }, _0x4f9a5a = Un.mathMLnode(_0x189591.label);
    return new Y[('MathNode')](_0x189591.isOver ? 'mover': 'munder', [_0x16162d.ZQCMc(X, _0x189591.base, _0x51c443), _0x4f9a5a]);
  }
}), K({
  'type': 'href', 'names': ['\\href'], 'props': {
    'numArgs': 2, 'argTypes': ['url', 'original'], 'allowedInText': !0
  }, 'handler': (_0x1cdded, _0x67a96a) => {
    var {
      parser: _0x51cf58
    }
    = _0x1cdded, _0x428d81 = _0x67a96a[1], _0x263388 = Z(_0x67a96a[0], 'url').url;
    return _0x51cf58.settings.isTrusted({
      'command': '\\href', 'url': _0x263388
    }) ? {
      'type': 'href', 'mode': _0x51cf58.mode, 'href': _0x263388, 'body': q(_0x428d81)
    }
    : _0x51cf58['formatUnsupp' + 'ortedCmd']('\\href');
  }, 'htmlBuilder': (_0x99ba12, _0x55dfd3) => {
    var _0x4d8057 = _n(_0x99ba12.body, _0x55dfd3, !1);
    return W.makeAnchor(_0x99ba12.href, [], _0x4d8057, _0x55dfd3);
  }, 'mathmlBuilder': (_0x3abab0, _0x346562) => {
    var _0x2176f6 = Nn(_0x3abab0.body, _0x346562);
    return _0x2176f6 instanceof En || (_0x2176f6 = new En('mrow', [_0x2176f6])), _0x2176f6.setAttribute('href', _0x3abab0.href), _0x2176f6;
  }
}), K({
  'type': 'href', 'names': ['\\url'], 'props': {
    'numArgs': 1, 'argTypes': ['url'], 'allowedInText': !0
  }, 'handler': (_0x1f30a6, _0x341d27) => {
    var {
      parser: _0x4bc8c5
    }
    = _0x1f30a6, _0x7bbc63 = Z(_0x341d27[0], 'url').url;
    if (!_0x4bc8c5.settings.isTrusted({
      'command': '\\url', 'url': _0x7bbc63
    })) return _0x4bc8c5['formatUnsupp' + 'ortedCmd']('\\url');
    for (var _0xa0ad67 = [], _0x11c28d = 0; _0x11c28d < _0x7bbc63.length; _0x11c28d++) {
      var _0x404e6d = _0x7bbc63[_0x11c28d];
      _0x404e6d === '~' && (_0x404e6d = '\\textasciiti' + 'lde'), _0xa0ad67.push({
        'type': 'textord', 'mode': 'text', 'text': _0x404e6d
      });
    }
    var _0x4d24f5 = {
      'type': 'text', 'mode': _0x4bc8c5.mode, 'font': '\\texttt', 'body': _0xa0ad67
    };
    return {
      'type': 'href', 'mode': _0x4bc8c5.mode, 'href': _0x7bbc63, 'body': q(_0x4d24f5)
    };
  }
}), K({
  'type': 'hbox', 'names': ['\\hbox'], 'props': {
    'numArgs': 1, 'argTypes': ['text'], 'allowedInText': !0, 'primitive': !0
  }, 'handler'(_0x157f11, _0x549f43) {
    var {
      parser: _0x4e25e8
    }
    = _0x157f11;
    return {
      'type': 'hbox', 'mode': _0x4e25e8.mode, 'body': q(_0x549f43[0])
    };
  }, 'htmlBuilder'(_0xc153b3, _0x5f30b7) {
    var _0x469890 = _n(_0xc153b3.body, _0x5f30b7, !1);
    return W.makeFragment(_0x469890);
  }, 'mathmlBuilder'(_0x46752d, _0x41d637) {
    return new Y[('MathNode')]('mrow', Mn(_0x46752d.body, _0x41d637));
  }
}), K({
  'type': 'html', 'names': ['\\htmlClass', '\\htmlId', '\\htmlStyle', '\\htmlData'], 'props': {
    'numArgs': 2, 'argTypes': ['raw', 'original'], 'allowedInText': !0
  }, 'handler': (_0x3d9b53, _0x5da110) => {
    var {
      parser: _0x300a5d, funcName: _0x4607f9, token: _0x5a7042
    }
    = _0x3d9b53, _0x1718a5 = Z(_0x5da110[0], 'raw').string, _0x28ee75 = _0x5da110[1];
    _0x300a5d.settings.strict && _0x300a5d.settings['reportNonstr' + 'ict']('htmlExtensio' + 'n', 'HTML extensi' + 'on is disabl' + 'ed on strict' + ' mode');
    var _0x26e69d, _0x37bf5b = {};
    switch (_0x4607f9) {
      case '\\htmlClass': _0x37bf5b['class'] = _0x1718a5, _0x26e69d = {
        'command': '\\htmlClass', 'class': _0x1718a5
      };
      break;
      case '\\htmlId': _0x37bf5b.id = _0x1718a5, _0x26e69d = {
        'command': '\\htmlId', 'id': _0x1718a5
      };
      break;
      case '\\htmlStyle': _0x37bf5b.style = _0x1718a5, _0x26e69d = {
        'command': '\\htmlStyle', 'style': _0x1718a5
      };
      break;
      case '\\htmlData': for (var _0x45d264 = _0x1718a5.split(','), _0x477570 = 0; _0x477570 < _0x45d264.length; _0x477570++) {
        var _0x4bbc66 = _0x45d264[_0x477570].split('=');
        if (_0x4bbc66.length !== 2) throw new m('Error parsin' + 'g key-value ' + 'for \\htmlDat' + 'a');
        _0x37bf5b['data-' + _0x4bbc66[0].trim()] = _0x4bbc66[1].trim();
      }
      _0x26e69d = {
        'command': '\\htmlData', 'attributes': _0x37bf5b
      };
      break;
      default: throw Error('Unrecognized' + ' html comman' + 'd');
    }
    return _0x300a5d.settings.isTrusted(_0x26e69d) ? {
      'type': 'html', 'mode': _0x300a5d.mode, 'attributes': _0x37bf5b, 'body': q(_0x28ee75)
    }
    : _0x300a5d['formatUnsupp' + 'ortedCmd'](_0x4607f9);
  }, 'htmlBuilder': (_0x4236ae, _0x49941e) => {
    var _0x197723 = _n(_0x4236ae.body, _0x49941e, !1), _0x4e04d2 = ['enclosing'];
    _0x4236ae.attributes['class'] && _0x4e04d2.push(..._0x4236ae.attributes['class'].trim().split(/\s+/));
    var _0x5287c8 = W.makeSpan(_0x4e04d2, _0x197723, _0x49941e);
    for (var _0x19334d in _0x4236ae.attributes) _0x19334d !== 'class' && _0x4236ae.attributes['hasOwnProper' + 'ty'](_0x19334d) && _0x5287c8.setAttribute(_0x19334d, _0x4236ae.attributes[_0x19334d]);
    return _0x5287c8;
  }, 'mathmlBuilder': (_0x505bd0, _0xe833e6) => Nn(_0x505bd0.body, _0xe833e6)
}), K({
  'type': 'htmlmathml', 'names': ['\\html@mathml'], 'props': {
    'numArgs': 2, 'allowedInText': !0
  }, 'handler': (_0x4a0fae, _0x3b70f1) => {
    var {
      parser: _0x296630
    }
    = _0x4a0fae;
    return {
      'type': 'htmlmathml', 'mode': _0x296630.mode, 'html': q(_0x3b70f1[0]), 'mathml': q(_0x3b70f1[1])
    };
  }, 'htmlBuilder': (_0x374bef, _0x561d35) => {
    var _0x3331ff = _n(_0x374bef.html, _0x561d35, !1);
    return W.makeFragment(_0x3331ff);
  }, 'mathmlBuilder': (_0x5effed, _0x355da3) => Nn(_0x5effed.mathml, _0x355da3)
});
var hi = function(_0x3f3cb9) {
  if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/['test'](_0x3f3cb9)) return {
    'number': +_0x3f3cb9, 'unit': 'bp'
  };
  var _0x56073c = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/['exec'](_0x3f3cb9);
  if (!_0x56073c) throw new m('Invalid size' + ': \'' + _0x3f3cb9 + ('\' in \\includ' + 'egraphics'));
  var _0x4a94c1 = {
    'number': +(_0x56073c[1] + _0x56073c[2]), 'unit': _0x56073c[3]
  };
  if (!qe(_0x4a94c1)) throw new m('Invalid unit' + ': \'' + _0x4a94c1.unit + ('\' in \\includ' + 'egraphics.'));
  return _0x4a94c1;
};
K({
  'type': 'includegraph' + 'ics', 'names': ['\\includegrap' + 'hics'], 'props': {
    'numArgs': 1, 'numOptionalArgs': 1, 'argTypes': ['raw', 'url'], 'allowedInText': !1
  }, 'handler': (_0x41c520, _0x210dbc, _0x3722f0) => {
    var _0x4b825a = {
      'eMHDh': function(_0x6d5ac, _0x2876f3) {
        return _0x6d5ac(_0x2876f3);
      }, 'OdKpO': function(_0x2930b9, _0x1b5482) {
        return _0x2930b9 + _0x1b5482;
      }
    }, {
      parser: _0x34fa07
    }
    = _0x41c520, _0x583221 = {
      'number': 0, 'unit': 'em'
    }, _0x206c87 = {
      'number': 0.9, 'unit': 'em'
    }, _0x249912 = {
      'number': 0, 'unit': 'em'
    }, _0xbb6a5a = '';
    if (_0x3722f0[0]) for (var _0x5b3455 = Z(_0x3722f0[0], 'raw').string.split(','), _0xdedd11 = 0; _0xdedd11 < _0x5b3455.length; _0xdedd11++) {
      var _0x150ac7 = _0x5b3455[_0xdedd11].split('=');
      if (_0x150ac7.length === 2) {
        var _0x52a257 = _0x150ac7[1].trim();
        switch (_0x150ac7[0].trim()) {
          case 'alt': _0xbb6a5a = _0x52a257;
          break;
          case 'width': _0x583221 = _0x4b825a.eMHDh(hi, _0x52a257);
          break;
          case 'height': _0x206c87 = hi(_0x52a257);
          break;
          case 'totalheight': _0x249912 = hi(_0x52a257);
          break;
          default: throw new m(_0x4b825a.OdKpO('Invalid key:' + ' \'', _0x150ac7[0]) + ('\' in \\includ' + 'egraphics.'));
        }
      }
    }
    var _0x388b6c = Z(_0x210dbc[0], 'url').url;
    return _0xbb6a5a === '' && (_0xbb6a5a = _0x388b6c, _0xbb6a5a = _0xbb6a5a.replace(/^.*[\\/]/, ''), _0xbb6a5a = _0xbb6a5a.substring(0, _0xbb6a5a.lastIndexOf('.'))), _0x34fa07.settings.isTrusted({
      'command': '\\includegrap' + 'hics', 'url': _0x388b6c
    }) ? {
      'type': 'includegraph' + 'ics', 'mode': _0x34fa07.mode, 'alt': _0xbb6a5a, 'width': _0x583221, 'height': _0x206c87, 'totalheight': _0x249912, 'src': _0x388b6c
    }
    : _0x34fa07['formatUnsupp' + 'ortedCmd']('\\includegrap' + 'hics');
  }, 'htmlBuilder': (_0x39b7a4, _0x1be696) => {
    var _0x515a63 = {
      'CyAts': function(_0x2857ef, _0x3f9a7f, _0xd8bb9b) {
        return _0x2857ef(_0x3f9a7f, _0xd8bb9b);
      }, 'ezVzp': function(_0x3248bc, _0x45621f) {
        return _0x3248bc(_0x45621f);
      }
    }, _0x16c797 = _0x515a63.CyAts(k, _0x39b7a4.height, _0x1be696), _0x5a2936 = 0;
    _0x39b7a4.totalheight.number > 0 && (_0x5a2936 = k(_0x39b7a4.totalheight, _0x1be696) - _0x16c797);
    var _0x22c529 = 0;
    _0x39b7a4.width.number > 0 && (_0x22c529 = k(_0x39b7a4.width, _0x1be696));
    var _0x4d70ac = {
      'height': _0x515a63.ezVzp(A, _0x16c797 + _0x5a2936)
    };
    _0x22c529 > 0 && (_0x4d70ac.width = A(_0x22c529)), _0x5a2936 > 0 && (_0x4d70ac['verticalAlig' + 'n'] = A(-_0x5a2936));
    var _0x464a97 = new tt(_0x39b7a4.src, _0x39b7a4.alt, _0x4d70ac);
    return _0x464a97.height = _0x16c797, _0x464a97.depth = _0x5a2936, _0x464a97;
  }, 'mathmlBuilder': (_0x2dd192, _0x5e8984) => {
    var _0x413991 = {
      'qcqEK': function(_0x285fc2, _0x52fc7d) {
        return _0x285fc2(_0x52fc7d);
      }
    }, _0x5e1659 = new Y[('MathNode')]('mglyph', []);
    _0x5e1659.setAttribute('alt', _0x2dd192.alt);
    var _0x4fd174 = k(_0x2dd192.height, _0x5e8984), _0xc9f96 = 0;
    if (_0x2dd192.totalheight.number > 0 && (_0xc9f96 = k(_0x2dd192.totalheight, _0x5e8984) - _0x4fd174, _0x5e1659.setAttribute('valign', _0x413991.qcqEK(A, -_0xc9f96))), _0x5e1659.setAttribute('height', A(_0x4fd174 + _0xc9f96)), _0x2dd192.width.number > 0) {
      var _0xcb11ab = k(_0x2dd192.width, _0x5e8984);
      _0x5e1659.setAttribute('width', A(_0xcb11ab));
    }
    return _0x5e1659.setAttribute('src', _0x2dd192.src), _0x5e1659;
  }
}), K({
  'type': 'kern', 'names': ['\\kern', '\\mkern', '\\hskip', '\\mskip'], 'props': {
    'numArgs': 1, 'argTypes': ['size'], 'primitive': !0, 'allowedInText': !0
  }, 'handler'(_0x2836dd, _0x757778) {
    var _0x4e8c1a = {
      'XillH': function(_0x1fef0b, _0xa534ca) {
        return _0x1fef0b === _0xa534ca;
      }, 'GeMWd': function(_0x3f70e4, _0x23eee4) {
        return _0x3f70e4 + _0x23eee4;
      }
    }, {
      parser: _0x3b2f41, funcName: _0x2dcaa8
    }
    = _0x2836dd, _0xf97500 = Z(_0x757778[0], 'size');
    if (_0x3b2f41.settings.strict) {
      var _0x4932f7 = _0x2dcaa8[1] === 'm', _0x52c621 = _0x4e8c1a.XillH(_0xf97500.value.unit, 'mu');
      _0x4932f7 ? (_0x52c621 || _0x3b2f41.settings['reportNonstr' + 'ict']('mathVsTextUn' + 'its', 'LaTeX\'s ' + _0x2dcaa8 + (' supports on' + 'ly mu units,' + ' ') + ('not ' + _0xf97500.value.unit + ' units')), _0x3b2f41.mode !== 'math' && _0x3b2f41.settings['reportNonstr' + 'ict']('mathVsTextUn' + 'its', 'LaTeX\'s ' + _0x2dcaa8 + (' works only ' + 'in math mode'))): _0x52c621 && _0x3b2f41.settings['reportNonstr' + 'ict']('mathVsTextUn' + 'its', _0x4e8c1a.GeMWd('LaTeX\'s ', _0x2dcaa8) + (' doesn\'t sup' + 'port mu unit' + 's'));
    }
    return {
      'type': 'kern', 'mode': _0x3b2f41.mode, 'dimension': _0xf97500.value
    };
  }, 'htmlBuilder'(_0x2e83c8, _0x3fa454) {
    return W.makeGlue(_0x2e83c8.dimension, _0x3fa454);
  }, 'mathmlBuilder'(_0x25da4a, _0x383502) {
    var _0xd67e98 = k(_0x25da4a.dimension, _0x383502);
    return new Y[('SpaceNode')](_0xd67e98);
  }
}), K({
  'type': 'lap', 'names': ['\\mathllap', '\\mathrlap', '\\mathclap'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler': (_0x4461eb, _0x4084a8) => {
    var {
      parser: _0x48b5de, funcName: _0x3c69c8
    }
    = _0x4461eb, _0x212450 = _0x4084a8[0];
    return {
      'type': 'lap', 'mode': _0x48b5de.mode, 'alignment': _0x3c69c8.slice(5), 'body': _0x212450
    };
  }, 'htmlBuilder': (_0x597796, _0x452aef) => {
    var _0x35e589;
    _0x597796.alignment === 'clap' ? (_0x35e589 = W.makeSpan([], [J(_0x597796.body, _0x452aef)]), _0x35e589 = W.makeSpan(['inner'], [_0x35e589], _0x452aef)): _0x35e589 = W.makeSpan(['inner'], [J(_0x597796.body, _0x452aef)]);
    var _0x22a689 = W.makeSpan(['fix'], []), _0x5e1efa = W.makeSpan([_0x597796.alignment], [_0x35e589, _0x22a689], _0x452aef), _0x4a0ce1 = W.makeSpan(['strut']);
    return _0x4a0ce1.style.height = A(_0x5e1efa.height + _0x5e1efa.depth), _0x5e1efa.depth && (_0x4a0ce1.style['verticalAlig' + 'n'] = A(-_0x5e1efa.depth)), _0x5e1efa.children.unshift(_0x4a0ce1), _0x5e1efa = W.makeSpan(['thinbox'], [_0x5e1efa], _0x452aef), W.makeSpan(['mord', 'vbox'], [_0x5e1efa], _0x452aef);
  }, 'mathmlBuilder': (_0x392a21, _0x3531a4) => {
    var _0x2fafbd = new Y.MathNode('mpadded', [X(_0x392a21.body, _0x3531a4)]);
    if (_0x392a21.alignment !== 'rlap') {
      var _0x2bfb8d = _0x392a21.alignment === 'llap' ? '-1': '-0.5';
      _0x2fafbd.setAttribute('lspace', _0x2bfb8d + 'width');
    }
    return _0x2fafbd.setAttribute('width', '0px'), _0x2fafbd;
  }
}), K({
  'type': 'styling', 'names': ['\\(', '$'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'allowedInMath': !1
  }, 'handler'(_0x2e543a, _0x1768ec) {
    var {
      funcName: _0x5df765, parser: _0x19cc9a
    }
    = _0x2e543a, _0x1482b7 = _0x19cc9a.mode;
    _0x19cc9a.switchMode('math');
    var _0x4f1fd9 = _0x5df765 === '\\(' ? '\\)': '$', _0x1a407b = _0x19cc9a['parseExpress' + 'ion'](!1, _0x4f1fd9);
    return _0x19cc9a.expect(_0x4f1fd9), _0x19cc9a.switchMode(_0x1482b7), {
      'type': 'styling', 'mode': _0x19cc9a.mode, 'style': 'text', 'body': _0x1a407b
    };
  }
}), K({
  'type': 'text', 'names': ['\\)', '\\]'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'allowedInMath': !1
  }, 'handler'(_0x221c0c, _0x533e39) {
    var _0x64eb37 = {
      'czHWl': function(_0x529b69, _0x2fdabb) {
        return _0x529b69 + _0x2fdabb;
      }
    };
    throw new m(_0x64eb37.czHWl('Mismatched ', _0x221c0c.funcName));
  }
});
var gi = (_0x7ac0e2, _0x9e8355) => {
  switch (_0x9e8355.style.size) {
    case O.DISPLAY.size: return _0x7ac0e2.display;
    case O.TEXT.size: return _0x7ac0e2.text;
    case O.SCRIPT.size: return _0x7ac0e2.script;
    case O.SCRIPTSCRIPT.size: return _0x7ac0e2.scriptscript;
    default: return _0x7ac0e2.text;
  }
};
K({
  'type': 'mathchoice', 'names': ['\\mathchoice'], 'props': {
    'numArgs': 4, 'primitive': !0
  }, 'handler': (_0x210826, _0x38f74f) => {
    var {
      parser: _0x17db16
    }
    = _0x210826;
    return {
      'type': 'mathchoice', 'mode': _0x17db16.mode, 'display': q(_0x38f74f[0]), 'text': q(_0x38f74f[1]), 'script': q(_0x38f74f[2]), 'scriptscript': q(_0x38f74f[3])
    };
  }, 'htmlBuilder': (_0x22792d, _0x13c2f2) => {
    var _0x238787 = {
      'xcpVE': function(_0x42ac59, _0x28211a, _0x4f4a63, _0x6ad7cf) {
        return _0x42ac59(_0x28211a, _0x4f4a63, _0x6ad7cf);
      }
    }, _0x4e818f = _0x238787.xcpVE(_n, gi(_0x22792d, _0x13c2f2), _0x13c2f2, !1);
    return W.makeFragment(_0x4e818f);
  }, 'mathmlBuilder': (_0x4f21ea, _0x19f71f) => Nn(gi(_0x4f21ea, _0x19f71f), _0x19f71f)
});
var _i = (_0xad6f5f, _0x3edcf3, _0x513f1c, _0x136940, _0x52c904, _0x3b64e8, _0x5cfabc) => {
  var _0x5aa6f0 = {
    'qitAM': function(_0x120765, _0x517f2a) {
      return _0x120765 + _0x517f2a;
    }, 'UUHuv': function(_0x4835da, _0x340c43) {
      return _0x4835da(_0x340c43);
    }, 'njIEQ': function(_0x50154e, _0x209f4f) {
      return _0x50154e(_0x209f4f);
    }
  };
  _0xad6f5f = W.makeSpan([], [_0xad6f5f]);
  var _0x37946c = _0x513f1c && w['isCharacterB' + 'ox'](_0x513f1c), _0x50fbd7, _0x3f5295;
  if (_0x3edcf3) {
    var _0x44a2a8 = J(_0x3edcf3, _0x136940.havingStyle(_0x52c904.sup()), _0x136940);
    _0x3f5295 = {
      'elem': _0x44a2a8, 'kern': Math.max(_0x136940.fontMetrics()['bigOpSpacing' + '1'], _0x136940.fontMetrics()['bigOpSpacing' + '3'] - _0x44a2a8.depth)
    };
  }
  if (_0x513f1c) {
    var _0x16a3d6 = J(_0x513f1c, _0x136940.havingStyle(_0x52c904.sub()), _0x136940);
    _0x50fbd7 = {
      'elem': _0x16a3d6, 'kern': Math.max(_0x136940.fontMetrics()['bigOpSpacing' + '2'], _0x136940.fontMetrics()['bigOpSpacing' + '4'] - _0x16a3d6.height)
    };
  }
  var _0x18195b;
  if (_0x3f5295 && _0x50fbd7) {
    var _0x3aa7df = _0x5aa6f0.qitAM(_0x136940.fontMetrics()['bigOpSpacing' + '5'] + _0x50fbd7.elem.height, _0x50fbd7.elem.depth) + _0x50fbd7.kern + _0xad6f5f.depth + _0x5cfabc;
    _0x18195b = W.makeVList({
      'positionType': 'bottom', 'positionData': _0x3aa7df, 'children': [{
        'type': 'kern', 'size': _0x136940.fontMetrics()['bigOpSpacing' + '5']
      }, {
        'type': 'elem', 'elem': _0x50fbd7.elem, 'marginLeft': _0x5aa6f0.UUHuv(A, -_0x3b64e8)
      }, {
        'type': 'kern', 'size': _0x50fbd7.kern
      }, {
        'type': 'elem', 'elem': _0xad6f5f
      }, {
        'type': 'kern', 'size': _0x3f5295.kern
      }, {
        'type': 'elem', 'elem': _0x3f5295.elem, 'marginLeft': _0x5aa6f0.njIEQ(A, _0x3b64e8)
      }, {
        'type': 'kern', 'size': _0x136940.fontMetrics()['bigOpSpacing' + '5']
      }]
    }, _0x136940);
  } else {
    if (_0x50fbd7) {
      var _0x593630 = _0xad6f5f.height - _0x5cfabc;
      _0x18195b = W.makeVList({
        'positionType': 'top', 'positionData': _0x593630, 'children': [{
          'type': 'kern', 'size': _0x136940.fontMetrics()['bigOpSpacing' + '5']
        }, {
          'type': 'elem', 'elem': _0x50fbd7.elem, 'marginLeft': A(-_0x3b64e8)
        }, {
          'type': 'kern', 'size': _0x50fbd7.kern
        }, {
          'type': 'elem', 'elem': _0xad6f5f
        }]
      }, _0x136940);
    } else {
      if (_0x3f5295) {
        var _0x2c2dd8 = _0xad6f5f.depth + _0x5cfabc;
        _0x18195b = W.makeVList({
          'positionType': 'bottom', 'positionData': _0x2c2dd8, 'children': [{
            'type': 'elem', 'elem': _0xad6f5f
          }, {
            'type': 'kern', 'size': _0x3f5295.kern
          }, {
            'type': 'elem', 'elem': _0x3f5295.elem, 'marginLeft': _0x5aa6f0.njIEQ(A, _0x3b64e8)
          }, {
            'type': 'kern', 'size': _0x136940.fontMetrics()['bigOpSpacing' + '5']
          }]
        }, _0x136940);
      } else return _0xad6f5f;
    }
  }
  var _0xeaa231 = [_0x18195b];
  if (_0x50fbd7 && _0x3b64e8 !== 0 && !_0x37946c) {
    var _0x4b332d = W.makeSpan(['mspace'], [], _0x136940);
    _0x4b332d.style.marginRight = A(_0x3b64e8), _0xeaa231.unshift(_0x4b332d);
  }
  return W.makeSpan(['mop', 'op-limits'], _0xeaa231, _0x136940);
}, vi = ['\\smallint'], yi = (_0x1936ad, _0x4e6894) => {
  var _0xf2bf13 = {
    'UhMxG': function(_0x3057d4, _0x5b48ab, _0x300eb6) {
      return _0x3057d4(_0x5b48ab, _0x300eb6);
    }, 'ZGRuT': function(_0x5d70d5, _0x42e613) {
      return _0x5d70d5 === _0x42e613;
    }, 'QvZKX': function(_0x59c556, _0x9328b4) {
      return _0x59c556 + _0x9328b4;
    }, 'Mfljh': function(_0x4a8f65, _0x4e8fc1) {
      return _0x4a8f65 < _0x4e8fc1;
    }, 'TZkPi': function(_0x31bcf8, _0x5b7113) {
      return _0x31bcf8 - _0x5b7113;
    }
  }, _0x2c1cc7, _0x6113e8, _0x5062e1 = !1, _0x37bace;
  _0x1936ad.type === 'supsub' ? (_0x2c1cc7 = _0x1936ad.sup, _0x6113e8 = _0x1936ad.sub, _0x37bace = _0xf2bf13.UhMxG(Z, _0x1936ad.base, 'op'), _0x5062e1 = !0): _0x37bace = Z(_0x1936ad, 'op');
  var _0x3109e7 = _0x4e6894.style, _0x426a5c = !1;
  _0xf2bf13.ZGRuT(_0x3109e7.size, O.DISPLAY.size) && _0x37bace.symbol && !w.contains(vi, _0x37bace.name) && (_0x426a5c = !0);
  var _0x578ca8;
  if (_0x37bace.symbol) {
    var _0x2d8d4b = _0x426a5c ? 'Size2-Regula' + 'r': 'Size1-Regula' + 'r', _0x42c516 = '';
    if ((_0x37bace.name === '\\oiint' || _0xf2bf13.ZGRuT(_0x37bace.name, '\\oiiint')) && (_0x42c516 = _0x37bace.name.slice(1), _0x37bace.name = _0x42c516 === 'oiint' ? '\\iint': '\\iiint'), _0x578ca8 = W.makeSymbol(_0x37bace.name, _0x2d8d4b, 'math', _0x4e6894, ['mop', 'op-symbol', _0x426a5c ? 'large-op': 'small-op']), _0x42c516.length > 0) {
      var _0x52811c = _0x578ca8.italic, _0x40d803 = W.staticSvg(_0xf2bf13.QvZKX(_0x42c516 + 'Size', _0x426a5c ? '2': '1'), _0x4e6894);
      _0x578ca8 = W.makeVList({
        'positionType': 'individualSh' + 'ift', 'children': [{
          'type': 'elem', 'elem': _0x578ca8, 'shift': 0
        }, {
          'type': 'elem', 'elem': _0x40d803, 'shift': _0x426a5c ? 0.08: 0
        }]
      }, _0x4e6894), _0x37bace.name = '\\' + _0x42c516, _0x578ca8.classes.unshift('mop'), _0x578ca8.italic = _0x52811c;
    }
  } else {
    if (_0x37bace.body) {
      var _0x9f0f3b = _n(_0x37bace.body, _0x4e6894, !0);
      _0x9f0f3b.length === 1 && _0x9f0f3b[0]instanceof rt ? (_0x578ca8 = _0x9f0f3b[0], _0x578ca8.classes[0] = 'mop'): _0x578ca8 = W.makeSpan(['mop'], _0x9f0f3b, _0x4e6894);
    } else {
      for (var _0x984d4f = [], _0x599287 = 1; _0xf2bf13.Mfljh(_0x599287, _0x37bace.name.length); _0x599287++) _0x984d4f.push(W.mathsym(_0x37bace.name[_0x599287], _0x37bace.mode, _0x4e6894));
      _0x578ca8 = W.makeSpan(['mop'], _0x984d4f, _0x4e6894);
    }
  }
  var _0x86c839 = 0, _0x8d1cdc = 0;
  return (_0x578ca8 instanceof rt || _0x37bace.name === '\\oiint' || _0x37bace.name === '\\oiiint') && !_0x37bace['suppressBase' + 'Shift'] && (_0x86c839 = _0xf2bf13.TZkPi(_0x578ca8.height, _0x578ca8.depth) / 2 - _0x4e6894.fontMetrics().axisHeight, _0x8d1cdc = _0x578ca8.italic), _0x5062e1 ? _i(_0x578ca8, _0x2c1cc7, _0x6113e8, _0x4e6894, _0x3109e7, _0x8d1cdc, _0x86c839): (_0x86c839 && (_0x578ca8.style.position = 'relative', _0x578ca8.style.top = A(_0x86c839)), _0x578ca8);
}, bi = (_0x400745, _0x5c24ba) => {
  var _0x23fdf3 = {
    'jtHin': function(_0x1bbc8b, _0x20adae, _0x22a51f) {
      return _0x1bbc8b(_0x20adae, _0x22a51f);
    }
  }, _0x5e9039;
  if (_0x400745.symbol) _0x5e9039 = new En('mo', [On(_0x400745.name, _0x400745.mode)]), w.contains(vi, _0x400745.name) && _0x5e9039.setAttribute('largeop', 'false');
  else {
    if (_0x400745.body) _0x5e9039 = new En('mo', _0x23fdf3.jtHin(Mn, _0x400745.body, _0x5c24ba));
    else {
      _0x5e9039 = new En('mi', [new Dn(_0x400745.name.slice(1))]);
      var _0x197800 = new En('mo', [On('⁡', 'text')]);
      _0x5e9039 = _0x400745['parentIsSupS' + 'ub'] ? new En('mrow', [_0x5e9039, _0x197800]): Tn([_0x5e9039, _0x197800]);
    }
  }
  return _0x5e9039;
}, xi = {
  '∏': '\\prod', '∐': '\\coprod', '∑': '\\sum', '⋀': '\\bigwedge', '⋁': '\\bigvee', '⋂': '\\bigcap', '⋃': '\\bigcup', '⨀': '\\bigodot', '⨁': '\\bigoplus', '⨂': '\\bigotimes', '⨄': '\\biguplus', '⨆': '\\bigsqcup'
};
K({
  'type': 'op', 'names': ('\\coprod.\\big' + 'vee.\\bigwedg' + 'e.\\biguplus.' + '\\bigcap.\\big' + 'cup.\\intop.\\' + 'prod.\\sum.\\b' + 'igotimes.\\bi' + 'goplus.\\bigo' + 'dot.\\bigsqcu' + 'p.\\smallint.' + '∏.∐.∑.⋀.⋁.⋂.' + '⋃.⨀.⨁.⨂.⨄.⨆').split('.'), 'props': {
    'numArgs': 0
  }, 'handler': (_0x23001e, _0x2433c0) => {
    var _0x22d77f = {
      'BvUgD': function(_0x3bf741, _0x81f3f0) {
        return _0x3bf741 === _0x81f3f0;
      }
    }, {
      parser: _0x36bb57, funcName: _0x300960
    }
    = _0x23001e, _0x2c617b = _0x300960;
    return _0x22d77f.BvUgD(_0x2c617b.length, 1) && (_0x2c617b = xi[_0x2c617b]), {
      'type': 'op', 'mode': _0x36bb57.mode, 'limits': !0, 'parentIsSupSub': !1, 'symbol': !0, 'name': _0x2c617b
    };
  }, 'htmlBuilder': yi, 'mathmlBuilder': bi
}), K({
  'type': 'op', 'names': ['\\mathop'], 'props': {
    'numArgs': 1, 'primitive': !0
  }, 'handler': (_0x875171, _0x4c6670) => {
    var _0x5be8dc = {
      'KNCxk': function(_0x1aa3bd, _0x470404) {
        return _0x1aa3bd(_0x470404);
      }
    }, {
      parser: _0x8d081d
    }
    = _0x875171, _0x1933f8 = _0x4c6670[0];
    return {
      'type': 'op', 'mode': _0x8d081d.mode, 'limits': !1, 'parentIsSupSub': !1, 'symbol': !1, 'body': _0x5be8dc.KNCxk(q, _0x1933f8)
    };
  }, 'htmlBuilder': yi, 'mathmlBuilder': bi
});
var Si = {
  '∫': '\\int', '∬': '\\iint', '∭': '\\iiint', '∮': '\\oint', '∯': '\\oiint', '∰': '\\oiiint'
};
K({
  'type': 'op', 'names': ('\\arcsin.\\arc' + 'cos.\\arctan.' + '\\arctg.\\arcc' + 'tg.\\arg.\\ch.' + '\\cos.\\cosec.' + '\\cosh.\\cot.\\' + 'cotg.\\coth.\\' + 'csc.\\ctg.\\ct' + 'h.\\deg.\\dim.' + '\\exp.\\hom.\\k' + 'er.\\lg.\\ln.\\' + 'log.\\sec.\\si' + 'n.\\sinh.\\sh.' + '\\tan.\\tanh.\\' + 'tg.\\th').split('.'), 'props': {
    'numArgs': 0
  }, 'handler'(_0x359aca) {
    var {
      parser: _0xf179e4, funcName: _0x435001
    }
    = _0x359aca;
    return {
      'type': 'op', 'mode': _0xf179e4.mode, 'limits': !1, 'parentIsSupSub': !1, 'symbol': !1, 'name': _0x435001
    };
  }, 'htmlBuilder': yi, 'mathmlBuilder': bi
}), K({
  'type': 'op', 'names': ['\\det', '\\gcd', '\\inf', '\\lim', '\\max', '\\min', '\\Pr', '\\sup'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x3b0fa9) {
    var {
      parser: _0x37ca3e, funcName: _0x8a7089
    }
    = _0x3b0fa9;
    return {
      'type': 'op', 'mode': _0x37ca3e.mode, 'limits': !0, 'parentIsSupSub': !1, 'symbol': !1, 'name': _0x8a7089
    };
  }, 'htmlBuilder': yi, 'mathmlBuilder': bi
}), K({
  'type': 'op', 'names': ['\\int', '\\iint', '\\iiint', '\\oint', '\\oiint', '\\oiiint', '∫', '∬', '∭', '∮', '∯', '∰'], 'props': {
    'numArgs': 0
  }, 'handler'(_0x50fd79) {
    var _0x38c07b = {
      'pOFdv': function(_0x55facb, _0xf0601e) {
        return _0x55facb === _0xf0601e;
      }
    }, {
      parser: _0x20c55a, funcName: _0x147bdf
    }
    = _0x50fd79, _0x4d08aa = _0x147bdf;
    return _0x38c07b.pOFdv(_0x4d08aa.length, 1) && (_0x4d08aa = Si[_0x4d08aa]), {
      'type': 'op', 'mode': _0x20c55a.mode, 'limits': !1, 'parentIsSupSub': !1, 'symbol': !0, 'name': _0x4d08aa
    };
  }, 'htmlBuilder': yi, 'mathmlBuilder': bi
});
var Ci = (_0x511375, _0x278145) => {
  var _0x4f400c = {
    'SPOOC': function(_0x901cac, _0x43c7e8) {
      return _0x901cac === _0x43c7e8;
    }, 'fKCqj': function(_0x169bb5, _0x50afbd, _0x3d9dcc, _0x3c7487, _0x1f3d10, _0x1927f9, _0x2046d4, _0x1f41d2) {
      return _0x169bb5(_0x50afbd, _0x3d9dcc, _0x3c7487, _0x1f3d10, _0x1927f9, _0x2046d4, _0x1f41d2);
    }
  }, _0x45ea9d, _0x47ecb0, _0x2ccf3c = !1, _0x492af3;
  _0x4f400c.SPOOC(_0x511375.type, 'supsub') ? (_0x45ea9d = _0x511375.sup, _0x47ecb0 = _0x511375.sub, _0x492af3 = Z(_0x511375.base, 'operatorname'), _0x2ccf3c = !0): _0x492af3 = Z(_0x511375, 'operatorname');
  var _0x4903aa;
  if (_0x492af3.body.length > 0) {
    for (var _0x48cf04 = _n(_0x492af3.body.map(_0x4cd8a4 => {
      var _0x17e1c8 = _0x4cd8a4.text; return typeof _0x17e1c8 == 'string' ? {
        'type': 'textord', 'mode': _0x4cd8a4.mode, 'text': _0x17e1c8
      }
      : _0x4cd8a4;
    }), _0x278145.withFont('mathrm'), !0), _0x27b59 = 0; _0x27b59 < _0x48cf04.length; _0x27b59++) {
      var _0xb83215 = _0x48cf04[_0x27b59];
      _0xb83215 instanceof rt && (_0xb83215.text = _0xb83215.text.replace(/\u2212/, '-').replace(/\u2217/, '*'));
    }
    _0x4903aa = W.makeSpan(['mop'], _0x48cf04, _0x278145);
  } else _0x4903aa = W.makeSpan(['mop'], [], _0x278145);
  return _0x2ccf3c ? _0x4f400c.fKCqj(_i, _0x4903aa, _0x45ea9d, _0x47ecb0, _0x278145, _0x278145.style, 0, 0): _0x4903aa;
};
K({
  'type': 'operatorname', 'names': ['\\operatornam' + 'e@', '\\operatornam' + 'ewithlimits'], 'props': {
    'numArgs': 1
  }, 'handler': (_0x4eac92, _0xc935cc) => {
    var _0x131de6 = {
      'JflQr': function(_0x3578cd, _0x32fdf6) {
        return _0x3578cd(_0x32fdf6);
      }
    }, {
      parser: _0x5603d8, funcName: _0xdfafa7
    }
    = _0x4eac92, _0x589bcf = _0xc935cc[0];
    return {
      'type': 'operatorname', 'mode': _0x5603d8.mode, 'body': _0x131de6.JflQr(q, _0x589bcf), 'alwaysHandleSupSub': _0xdfafa7 === '\\operatornam' + 'ewithlimits', 'limits': !1, 'parentIsSupSub': !1
    };
  }, 'htmlBuilder': Ci, 'mathmlBuilder': (_0x12486c, _0x19c2fd) => {
    for (var _0x7e6a18 = Mn(_0x12486c.body, _0x19c2fd.withFont('mathrm')), _0x2c7137 = !0, _0x59cfca = 0; _0x59cfca < _0x7e6a18.length; _0x59cfca++) {
      var _0x2d9864 = _0x7e6a18[_0x59cfca];
      if (!(_0x2d9864 instanceof Y.SpaceNode)) {
        if (_0x2d9864 instanceof Y.MathNode) switch (_0x2d9864.type) {
          case 'mi': case 'mn': case 'ms': case 'mspace': case 'mtext': break;
          case 'mo': var _0x157755 = _0x2d9864.children[0];
          _0x2d9864.children.length === 1 && _0x157755 instanceof Y.TextNode ? _0x157755.text = _0x157755.text.replace(/\u2212/, '-').replace(/\u2217/, '*'): _0x2c7137 = !1;
          break;
          default: _0x2c7137 = !1;
        } else _0x2c7137 = !1;
      }
    }
    if (_0x2c7137) {
      var _0x587748 = _0x7e6a18.map(_0x4ca59d => _0x4ca59d.toText()).join('');
      _0x7e6a18 = [new Y[('TextNode')](_0x587748)];
    }
    var _0x296b02 = new Y.MathNode('mi', _0x7e6a18);
    _0x296b02.setAttribute('mathvariant', 'normal');
    var _0x5ac123 = new Y[('MathNode')]('mo', [On('⁡', 'text')]);
    return _0x12486c['parentIsSupS' + 'ub'] ? new Y.MathNode('mrow', [_0x296b02, _0x5ac123]): Y['newDocumentF' + 'ragment']([_0x296b02, _0x5ac123]);
  }
}), Q('\\operatornam' + 'e', '\\@ifstar\\ope' + 'ratornamewit' + 'hlimits\\oper' + 'atorname@'), un({
  'type': 'ordgroup', 'htmlBuilder'(_0x148e0e, _0x1e2250) {
    var _0x2c6c1f = {
      'NwGIF': function(_0x44ec3a, _0x187282, _0x6069ed, _0xfcee8a) {
        return _0x44ec3a(_0x187282, _0x6069ed, _0xfcee8a);
      }
    };
    return _0x148e0e.semisimple ? W.makeFragment(_0x2c6c1f.NwGIF(_n, _0x148e0e.body, _0x1e2250, !1)): W.makeSpan(['mord'], _0x2c6c1f.NwGIF(_n, _0x148e0e.body, _0x1e2250, !0), _0x1e2250);
  }, 'mathmlBuilder'(_0x465b49, _0x3b9af0) {
    return Nn(_0x465b49.body, _0x3b9af0, !0);
  }
}), K({
  'type': 'overline', 'names': ['\\overline'], 'props': {
    'numArgs': 1
  }, 'handler'(_0x2a6989, _0x12398e) {
    var {
      parser: _0x40d0ca
    }
    = _0x2a6989, _0xd282df = _0x12398e[0];
    return {
      'type': 'overline', 'mode': _0x40d0ca.mode, 'body': _0xd282df
    };
  }, 'htmlBuilder'(_0x3514c5, _0x4a232d) {
    var _0x23e5a8 = J(_0x3514c5.body, _0x4a232d['havingCrampe' + 'dStyle']()), _0x4977cc = W.makeLineSpan('overline-lin' + 'e', _0x4a232d), _0x1d1fa1 = _0x4a232d.fontMetrics()['defaultRuleT' + 'hickness'], _0x36a5da = W.makeVList({
      'positionType': 'firstBaselin' + 'e', 'children': [{
        'type': 'elem', 'elem': _0x23e5a8
      }, {
        'type': 'kern', 'size': 3 * _0x1d1fa1
      }, {
        'type': 'elem', 'elem': _0x4977cc
      }, {
        'type': 'kern', 'size': _0x1d1fa1
      }]
    }, _0x4a232d);
    return W.makeSpan(['mord', 'overline'], [_0x36a5da], _0x4a232d);
  }, 'mathmlBuilder'(_0x1b4aeb, _0x22758e) {
    var _0x541a62 = new Y[('MathNode')]('mo', [new Y.TextNode('‾')]);
    _0x541a62.setAttribute('stretchy', 'true');
    var _0x3d1507 = new Y.MathNode('mover', [X(_0x1b4aeb.body, _0x22758e), _0x541a62]);
    return _0x3d1507.setAttribute('accent', 'true'), _0x3d1507;
  }
}), K({
  'type': 'phantom', 'names': ['\\phantom'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler': (_0x5a8db8, _0x31038a) => {
    var {
      parser: _0x832084
    }
    = _0x5a8db8, _0x150c51 = _0x31038a[0];
    return {
      'type': 'phantom', 'mode': _0x832084.mode, 'body': q(_0x150c51)
    };
  }, 'htmlBuilder': (_0x168afe, _0x136934) => {
    var _0x5c90d3 = _n(_0x168afe.body, _0x136934.withPhantom(), !1);
    return W.makeFragment(_0x5c90d3);
  }, 'mathmlBuilder': (_0x2548c8, _0x3fbf95) => {
    var _0x2d6008 = Mn(_0x2548c8.body, _0x3fbf95);
    return new Y[('MathNode')]('mphantom', _0x2d6008);
  }
}), K({
  'type': 'hphantom', 'names': ['\\hphantom'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler': (_0x65dda5, _0x1b48a6) => {
    var {
      parser: _0x3bc7f2
    }
    = _0x65dda5, _0x55bb88 = _0x1b48a6[0];
    return {
      'type': 'hphantom', 'mode': _0x3bc7f2.mode, 'body': _0x55bb88
    };
  }, 'htmlBuilder': (_0x7bfff6, _0x37a948) => {
    var _0x41d339 = {
      'sjrWL': function(_0x4f8074, _0xb182a7, _0x4d71f9) {
        return _0x4f8074(_0xb182a7, _0x4d71f9);
      }, 'IsjFF': function(_0x478390, _0x554224) {
        return _0x478390 < _0x554224;
      }
    }, _0x47eb4e = W.makeSpan([], [_0x41d339.sjrWL(J, _0x7bfff6.body, _0x37a948.withPhantom())]);
    if (_0x47eb4e.height = 0, _0x47eb4e.depth = 0, _0x47eb4e.children) {
      for (var _0x201bf2 = 0; _0x41d339.IsjFF(_0x201bf2, _0x47eb4e.children.length); _0x201bf2++) _0x47eb4e.children[_0x201bf2].height = 0, _0x47eb4e.children[_0x201bf2].depth = 0;
    }
    return _0x47eb4e = W.makeVList({
      'positionType': 'firstBaselin' + 'e', 'children': [{
        'type': 'elem', 'elem': _0x47eb4e
      }]
    }, _0x37a948), W.makeSpan(['mord'], [_0x47eb4e], _0x37a948);
  }, 'mathmlBuilder': (_0x311544, _0x442d3d) => {
    var _0x46ce58 = {
      'CFOLA': function(_0x4eb52b, _0x6fbb53, _0x35186d) {
        return _0x4eb52b(_0x6fbb53, _0x35186d);
      }
    }, _0x3c53dc = _0x46ce58.CFOLA(Mn, q(_0x311544.body), _0x442d3d), _0x4f6dc8 = new Y[('MathNode')]('mphantom', _0x3c53dc), _0x378974 = new Y.MathNode('mpadded', [_0x4f6dc8]);
    return _0x378974.setAttribute('height', '0px'), _0x378974.setAttribute('depth', '0px'), _0x378974;
  }
}), K({
  'type': 'vphantom', 'names': ['\\vphantom'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler': (_0x41e4cd, _0x22ef37) => {
    var {
      parser: _0x51b502
    }
    = _0x41e4cd, _0xaca770 = _0x22ef37[0];
    return {
      'type': 'vphantom', 'mode': _0x51b502.mode, 'body': _0xaca770
    };
  }, 'htmlBuilder': (_0x73b05b, _0x12144c) => {
    var _0x95a821 = W.makeSpan(['inner'], [J(_0x73b05b.body, _0x12144c.withPhantom())]), _0xd25e81 = W.makeSpan(['fix'], []);
    return W.makeSpan(['mord', 'rlap'], [_0x95a821, _0xd25e81], _0x12144c);
  }, 'mathmlBuilder': (_0x70a7f, _0x2dabb9) => {
    var _0x571320 = {
      'KgGGo': function(_0x3b9f88, _0xe9b8a3, _0x38bf63) {
        return _0x3b9f88(_0xe9b8a3, _0x38bf63);
      }
    }, _0x285b33 = _0x571320.KgGGo(Mn, q(_0x70a7f.body), _0x2dabb9), _0x1a9df4 = new Y[('MathNode')]('mphantom', _0x285b33), _0x4f7519 = new Y[('MathNode')]('mpadded', [_0x1a9df4]);
    return _0x4f7519.setAttribute('width', '0px'), _0x4f7519;
  }
}), K({
  'type': 'raisebox', 'names': ['\\raisebox'], 'props': {
    'numArgs': 2, 'argTypes': ['size', 'hbox'], 'allowedInText': !0
  }, 'handler'(_0x4e1cae, _0x4d1791) {
    var {
      parser: _0x4a48b4
    }
    = _0x4e1cae, _0x51021f = Z(_0x4d1791[0], 'size').value, _0x543fbd = _0x4d1791[1];
    return {
      'type': 'raisebox', 'mode': _0x4a48b4.mode, 'dy': _0x51021f, 'body': _0x543fbd
    };
  }, 'htmlBuilder'(_0x3eaa68, _0x348279) {
    var _0x4a7248 = {
      'LuBqR': function(_0x44ac75, _0x125d0e, _0x16df3d) {
        return _0x44ac75(_0x125d0e, _0x16df3d);
      }
    }, _0xa4d58c = _0x4a7248.LuBqR(J, _0x3eaa68.body, _0x348279), _0x44de87 = _0x4a7248.LuBqR(k, _0x3eaa68.dy, _0x348279);
    return W.makeVList({
      'positionType': 'shift', 'positionData': -_0x44de87, 'children': [{
        'type': 'elem', 'elem': _0xa4d58c
      }]
    }, _0x348279);
  }, 'mathmlBuilder'(_0x544b80, _0x3c01a2) {
    var _0x4d948e = new Y.MathNode('mpadded', [X(_0x544b80.body, _0x3c01a2)]), _0x1a4581 = _0x544b80.dy.number + _0x544b80.dy.unit;
    return _0x4d948e.setAttribute('voffset', _0x1a4581), _0x4d948e;
  }
}), K({
  'type': 'internal', 'names': ['\\relax'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'allowedInArgument': !0
  }, 'handler'(_0x4a8747) {
    var {
      parser: _0x1f375b
    }
    = _0x4a8747;
    return {
      'type': 'internal', 'mode': _0x1f375b.mode
    };
  }
}), K({
  'type': 'rule', 'names': ['\\rule'], 'props': {
    'numArgs': 2, 'numOptionalArgs': 1, 'allowedInText': !0, 'allowedInMath': !0, 'argTypes': ['size', 'size', 'size']
  }, 'handler'(_0x36b17f, _0x3c7650, _0x39c0dd) {
    var {
      parser: _0xd663a1
    }
    = _0x36b17f, _0x154ea2 = _0x39c0dd[0], _0x123fd2 = Z(_0x3c7650[0], 'size'), _0x14ca41 = Z(_0x3c7650[1], 'size');
    return {
      'type': 'rule', 'mode': _0xd663a1.mode, 'shift': _0x154ea2 && Z(_0x154ea2, 'size').value, 'width': _0x123fd2.value, 'height': _0x14ca41.value
    };
  }, 'htmlBuilder'(_0x142890, _0xbea851) {
    var _0x6ed6de = {
      'hzhTz': function(_0x369cb3, _0x544acc, _0x598a23) {
        return _0x369cb3(_0x544acc, _0x598a23);
      }, 'MnIbn': function(_0xe9455c, _0x4a413e) {
        return _0xe9455c(_0x4a413e);
      }, 'eIgbZ': function(_0x2b2551, _0x567817) {
        return _0x2b2551 * _0x567817;
      }
    }, _0x31afd1 = W.makeSpan(['mord', 'rule'], [], _0xbea851), _0x1ccfb6 = k(_0x142890.width, _0xbea851), _0xf63acb = k(_0x142890.height, _0xbea851), _0x252a66 = _0x142890.shift ? _0x6ed6de.hzhTz(k, _0x142890.shift, _0xbea851): 0;
    return _0x31afd1.style['borderRightW' + 'idth'] = A(_0x1ccfb6), _0x31afd1.style['borderTopWid' + 'th'] = _0x6ed6de.MnIbn(A, _0xf63acb), _0x31afd1.style.bottom = A(_0x252a66), _0x31afd1.width = _0x1ccfb6, _0x31afd1.height = _0xf63acb + _0x252a66, _0x31afd1.depth = -_0x252a66, _0x31afd1.maxFontSize = _0x6ed6de.eIgbZ(_0xf63acb, 1.125) * _0xbea851['sizeMultipli' + 'er'], _0x31afd1;
  }, 'mathmlBuilder'(_0x2d880c, _0x48af87) {
    var _0x1fbe25 = {
      'UKXLR': function(_0x3e61b6, _0xdf1bf1) {
        return _0x3e61b6(_0xdf1bf1);
      }
    }, _0x53cdb2 = k(_0x2d880c.width, _0x48af87), _0x4c290a = k(_0x2d880c.height, _0x48af87), _0x3927cc = _0x2d880c.shift ? k(_0x2d880c.shift, _0x48af87): 0, _0x485358 = _0x48af87.color && _0x48af87.getColor() || 'black', _0x3eb599 = new Y[('MathNode')]('mspace');
    _0x3eb599.setAttribute('mathbackgrou' + 'nd', _0x485358), _0x3eb599.setAttribute('width', A(_0x53cdb2)), _0x3eb599.setAttribute('height', A(_0x4c290a));
    var _0x440cca = new Y.MathNode('mpadded', [_0x3eb599]);
    return _0x3927cc >= 0 ? _0x440cca.setAttribute('height', _0x1fbe25.UKXLR(A, _0x3927cc)): (_0x440cca.setAttribute('height', A(_0x3927cc)), _0x440cca.setAttribute('depth', A(-_0x3927cc))), _0x440cca.setAttribute('voffset', A(_0x3927cc)), _0x440cca;
  }
});
function wi(_0x3ea897, _0x41485d, _0x2aa7c4) {
  var _0x4b20ae = {
    'mHZCs': function(_0x208226, _0x2a5d12) {
      return _0x208226 + _0x2a5d12;
    }
  };
  for (var _0x3fc7c9 = _n(_0x3ea897, _0x41485d, !1), _0x160d5f = _0x41485d['sizeMultipli' + 'er'] / _0x2aa7c4['sizeMultipli' + 'er'], _0x14bb25 = 0; _0x14bb25 < _0x3fc7c9.length; _0x14bb25++) {
    var _0xc1a033 = _0x3fc7c9[_0x14bb25].classes.indexOf('sizing');
    _0xc1a033 < 0 ? Array.prototype.push.apply(_0x3fc7c9[_0x14bb25].classes, _0x41485d['sizingClasse' + 's'](_0x2aa7c4)): _0x3fc7c9[_0x14bb25].classes[_0xc1a033 + 1] === 'reset-size' + _0x41485d.size && (_0x3fc7c9[_0x14bb25].classes[_0xc1a033 + 1] = _0x4b20ae.mHZCs('reset-size', _0x2aa7c4.size)), _0x3fc7c9[_0x14bb25].height *= _0x160d5f, _0x3fc7c9[_0x14bb25].depth *= _0x160d5f;
  }
  return W.makeFragment(_0x3fc7c9);
}
var Ti = ['\\tiny', '\\sixptsize', '\\scriptsize', '\\footnotesiz' + 'e', '\\small', '\\normalsize', '\\large', '\\Large', '\\LARGE', '\\huge', '\\Huge'];
K({
  'type': 'sizing', 'names': Ti, 'props': {
    'numArgs': 0, 'allowedInText': !0
  }, 'handler': (_0x16ebef, _0x3ecb8b) => {
    var {
      breakOnTokenText: _0x534237, funcName: _0x4ec81c, parser: _0xda8f1a
    }
    = _0x16ebef, _0x32b6f4 = _0xda8f1a['parseExpress' + 'ion'](!1, _0x534237);
    return {
      'type': 'sizing', 'mode': _0xda8f1a.mode, 'size': Ti.indexOf(_0x4ec81c) + 1, 'body': _0x32b6f4
    };
  }, 'htmlBuilder': (_0x1e4378, _0x5cf169) => {
    var _0x32a72c = _0x5cf169.havingSize(_0x1e4378.size);
    return wi(_0x1e4378.body, _0x32a72c, _0x5cf169);
  }, 'mathmlBuilder': (_0x448a39, _0x25be89) => {
    var _0x54f5ba = {
      'jFtNI': function(_0x2042a1, _0x438dd, _0x533cff) {
        return _0x2042a1(_0x438dd, _0x533cff);
      }
    }, _0x5a2ac5 = _0x25be89.havingSize(_0x448a39.size), _0x24a55f = _0x54f5ba.jFtNI(Mn, _0x448a39.body, _0x5a2ac5), _0x41dc61 = new Y.MathNode('mstyle', _0x24a55f);
    return _0x41dc61.setAttribute('mathsize', A(_0x5a2ac5['sizeMultipli' + 'er'])), _0x41dc61;
  }
}), K({
  'type': 'smash', 'names': ['\\smash'], 'props': {
    'numArgs': 1, 'numOptionalArgs': 1, 'allowedInText': !0
  }, 'handler': (_0x5413f4, _0x414f13, _0x362cf8) => {
    var {
      parser: _0x25a50f
    }
    = _0x5413f4, _0x438899 = !1, _0x274591 = !1, _0x416b40 = _0x362cf8[0] && Z(_0x362cf8[0], 'ordgroup');
    if (_0x416b40) {
      for (var _0x53f434 = '', _0x5e3ae6 = 0; _0x5e3ae6 < _0x416b40.body.length; ++_0x5e3ae6) if (_0x53f434 = _0x416b40.body[_0x5e3ae6].text, _0x53f434 === 't') _0x438899 = !0;
      else {
        if (_0x53f434 === 'b') _0x274591 = !0;
        else {
          _0x438899 = !1, _0x274591 = !1;
          break;
        }
      }
    } else _0x438899 = !0, _0x274591 = !0;
    var _0x447b49 = _0x414f13[0];
    return {
      'type': 'smash', 'mode': _0x25a50f.mode, 'body': _0x447b49, 'smashHeight': _0x438899, 'smashDepth': _0x274591
    };
  }, 'htmlBuilder': (_0x467754, _0x5e227d) => {
    var _0x21fe1a = '4|3|1|2|0|5'['split']('|'), _0x2f277b = 0;
    while (true) {
      switch (_0x21fe1a[_0x2f277b++]) {
        case '0': var _0xca00f3 = W.makeVList({
          'positionType': 'firstBaselin' + 'e', 'children': [{
            'type': 'elem', 'elem': _0x2888fe
          }]
        }, _0x5e227d);
        continue;
        case '1': if (_0x467754.smashHeight && (_0x2888fe.height = 0, _0x2888fe.children)) {
          for (var _0xec3563 = 0; _0xec3563 < _0x2888fe.children.length; _0xec3563++) _0x2888fe.children[_0xec3563].height = 0;
        }
        continue;
        case '2': if (_0x467754.smashDepth && (_0x2888fe.depth = 0, _0x2888fe.children)) {
          for (var _0x2bb710 = 0; _0x2bb710 < _0x2888fe.children.length; _0x2bb710++) _0x2888fe.children[_0x2bb710].depth = 0;
        }
        continue;
        case '3': if (!_0x467754.smashHeight && !_0x467754.smashDepth) return _0x2888fe;
        continue;
        case '4': var _0x2888fe = W.makeSpan([], [J(_0x467754.body, _0x5e227d)]);
        continue;
        case '5': return W.makeSpan(['mord'], [_0xca00f3], _0x5e227d);
      }
      break;
    }
  }, 'mathmlBuilder': (_0x3d704f, _0x41a72b) => {
    var _0x4ead0d = {
      'SotLn': function(_0x3a01eb, _0xcc3dc8, _0x50f10c) {
        return _0x3a01eb(_0xcc3dc8, _0x50f10c);
      }
    }, _0x3f0570 = new Y.MathNode('mpadded', [_0x4ead0d.SotLn(X, _0x3d704f.body, _0x41a72b)]);
    return _0x3d704f.smashHeight && _0x3f0570.setAttribute('height', '0px'), _0x3d704f.smashDepth && _0x3f0570.setAttribute('depth', '0px'), _0x3f0570;
  }
}), K({
  'type': 'sqrt', 'names': ['\\sqrt'], 'props': {
    'numArgs': 1, 'numOptionalArgs': 1
  }, 'handler'(_0x3dcea8, _0x1b60e6, _0x249338) {
    var {
      parser: _0x5d9f1b
    }
    = _0x3dcea8, _0x2fef82 = _0x249338[0], _0x10a85c = _0x1b60e6[0];
    return {
      'type': 'sqrt', 'mode': _0x5d9f1b.mode, 'body': _0x10a85c, 'index': _0x2fef82
    };
  }, 'htmlBuilder'(_0x4f1e56, _0x43a29e) {
    var _0x445027 = {
      'hatpx': function(_0x32b956, _0x252c09, _0x23c564) {
        return _0x32b956(_0x252c09, _0x23c564);
      }, 'RaqsC': function(_0xcb4550, _0x4f4cbc) {
        return _0xcb4550 < _0x4f4cbc;
      }, 'gKHIy': function(_0x15026b, _0x11720f) {
        return _0x15026b / _0x11720f;
      }, 'IwdQI': function(_0x1c91db, _0x3d1178) {
        return _0x1c91db - _0x3d1178;
      }, 'lRMsK': function(_0x31bd10, _0xff4eca) {
        return _0x31bd10 - _0xff4eca;
      }, 'euJPG': function(_0xf01454, _0x320639) {
        return _0xf01454 + _0x320639;
      }, 'IQWrj': function(_0x5e7a67, _0x5e0c77, _0x3cbe3c, _0x39b972) {
        return _0x5e7a67(_0x5e0c77, _0x3cbe3c, _0x39b972);
      }
    }, _0x1b35e0 = _0x445027.hatpx(J, _0x4f1e56.body, _0x43a29e['havingCrampe' + 'dStyle']());
    _0x1b35e0.height === 0 && (_0x1b35e0.height = _0x43a29e.fontMetrics().xHeight), _0x1b35e0 = W.wrapFragment(_0x1b35e0, _0x43a29e);
    var _0x1e154e = _0x43a29e.fontMetrics()['defaultRuleT' + 'hickness'], _0x313280 = _0x1e154e;
    _0x445027.RaqsC(_0x43a29e.style.id, O.TEXT.id) && (_0x313280 = _0x43a29e.fontMetrics().xHeight);
    var _0x4092f3 = _0x1e154e + _0x445027.gKHIy(_0x313280, 4), _0x165a27 = _0x1b35e0.height + _0x1b35e0.depth + _0x4092f3 + _0x1e154e, {
      span: _0x3a8362, ruleWidth: _0x560e9f, advanceWidth: _0x38d03c
    }
    = Br.sqrtImage(_0x165a27, _0x43a29e), _0x38c2f8 = _0x3a8362.height - _0x560e9f;
    _0x38c2f8 > _0x1b35e0.height + _0x1b35e0.depth + _0x4092f3 && (_0x4092f3 = (_0x445027.IwdQI(_0x4092f3 + _0x38c2f8, _0x1b35e0.height) - _0x1b35e0.depth) / 2);
    var _0x4bf975 = _0x445027.IwdQI(_0x445027.lRMsK(_0x3a8362.height, _0x1b35e0.height) - _0x4092f3, _0x560e9f);
    _0x1b35e0.style.paddingLeft = A(_0x38d03c);
    var _0x5d57a9 = W.makeVList({
      'positionType': 'firstBaselin' + 'e', 'children': [{
        'type': 'elem', 'elem': _0x1b35e0, 'wrapperClasses': ['svg-align']
      }, {
        'type': 'kern', 'size': -_0x445027.euJPG(_0x1b35e0.height, _0x4bf975)
      }, {
        'type': 'elem', 'elem': _0x3a8362
      }, {
        'type': 'kern', 'size': _0x560e9f
      }]
    }, _0x43a29e);
    if (_0x4f1e56.index) {
      var _0x30685a = _0x43a29e.havingStyle(O.SCRIPTSCRIPT), _0xd9b5e0 = _0x445027.IQWrj(J, _0x4f1e56.index, _0x30685a, _0x43a29e), _0x38caeb = 0.6 * _0x445027.IwdQI(_0x5d57a9.height, _0x5d57a9.depth), _0xba039f = W.makeVList({
        'positionType': 'shift', 'positionData': -_0x38caeb, 'children': [{
          'type': 'elem', 'elem': _0xd9b5e0
        }]
      }, _0x43a29e), _0x5bf6da = W.makeSpan(['root'], [_0xba039f]);
      return W.makeSpan(['mord', 'sqrt'], [_0x5bf6da, _0x5d57a9], _0x43a29e);
    }
    return W.makeSpan(['mord', 'sqrt'], [_0x5d57a9], _0x43a29e);
  }, 'mathmlBuilder'(_0x163604, _0x9a5ab6) {
    var {
      body: _0x160aea, index: _0x4f3c10
    }
    = _0x163604;
    return _0x4f3c10 ? new Y.MathNode('mroot', [X(_0x160aea, _0x9a5ab6), X(_0x4f3c10, _0x9a5ab6)]): new Y[('MathNode')]('msqrt', [X(_0x160aea, _0x9a5ab6)]);
  }
});
var Ei = {
  'display': O.DISPLAY, 'text': O.TEXT, 'script': O.SCRIPT, 'scriptscript': O.SCRIPTSCRIPT
};
K({
  'type': 'styling', 'names': ['\\displaystyl' + 'e', '\\textstyle', '\\scriptstyle', '\\scriptscrip' + 'tstyle'], 'props': {
    'numArgs': 0, 'allowedInText': !0, 'primitive': !0
  }, 'handler'(_0x214c2c, _0x4b07e4) {
    var {
      breakOnTokenText: _0x14a94e, funcName: _0x452241, parser: _0x36f6af
    }
    = _0x214c2c, _0x2ce4a8 = _0x36f6af['parseExpress' + 'ion'](!0, _0x14a94e), _0x49e684 = _0x452241.slice(1, _0x452241.length - 5);
    return {
      'type': 'styling', 'mode': _0x36f6af.mode, 'style': _0x49e684, 'body': _0x2ce4a8
    };
  }, 'htmlBuilder'(_0x5c34b9, _0x4eaa55) {
    var _0x5cb23b = {
      'nztqn': function(_0x17895e, _0x50ae7a, _0x2148d7, _0x32736c) {
        return _0x17895e(_0x50ae7a, _0x2148d7, _0x32736c);
      }
    }, _0x267a88 = Ei[_0x5c34b9.style], _0x1d9bed = _0x4eaa55.havingStyle(_0x267a88).withFont('');
    return _0x5cb23b.nztqn(wi, _0x5c34b9.body, _0x1d9bed, _0x4eaa55);
  }, 'mathmlBuilder'(_0x1fc09b, _0x1a956c) {
    var _0x339f18 = Ei[_0x1fc09b.style], _0x3b3b11 = _0x1a956c.havingStyle(_0x339f18), _0x5dbb68 = Mn(_0x1fc09b.body, _0x3b3b11), _0xb70136 = new Y.MathNode('mstyle', _0x5dbb68), _0x51dd9d = {
      'display': ['0', 'true'], 'text': ['0', 'false'], 'script': ['1', 'false'], 'scriptscript': ['2', 'false']
    }
    [_0x1fc09b.style];
    return _0xb70136.setAttribute('scriptlevel', _0x51dd9d[0]), _0xb70136.setAttribute('displaystyle', _0x51dd9d[1]), _0xb70136;
  }
});
var Di = function(_0x11ad00, _0x25d4c9) {
  var _0x118c6a = {
    'nWFAm': function(_0x44d569, _0xee8ed8) {
      return _0x44d569 === _0xee8ed8;
    }
  }, _0x18dd1c = _0x11ad00.base;
  return _0x18dd1c ? _0x118c6a.nWFAm(_0x18dd1c.type, 'op') ? _0x18dd1c.limits && (_0x25d4c9.style.size === O.DISPLAY.size || _0x18dd1c['alwaysHandle' + 'SupSub']) ? yi: null: _0x18dd1c.type === 'operatorname' ? _0x18dd1c['alwaysHandle' + 'SupSub'] && (_0x118c6a.nWFAm(_0x25d4c9.style.size, O.DISPLAY.size) || _0x18dd1c.limits) ? Ci: null: _0x18dd1c.type === 'accent' ? w['isCharacterB' + 'ox'](_0x18dd1c.base) ? Kn: null: _0x18dd1c.type === 'horizBrace' && !_0x11ad00.sub === _0x18dd1c.isOver ? mi: null: null;
};
un({
  'type': 'supsub', 'htmlBuilder'(_0x3ec152, _0x5b08f0) {
    var _0x392d26 = {
      'VZrxT': function(_0x4c2ba0, _0x29ae9d, _0x4d2e11) {
        return _0x4c2ba0(_0x29ae9d, _0x4d2e11);
      }, 'zEuRS': function(_0x5a57bb, _0x434d1b) {
        return _0x5a57bb * _0x434d1b;
      }, 'LGncQ': function(_0x387701, _0x16aa49) {
        return _0x387701 === _0x16aa49;
      }, 'LHMqX': function(_0x51fac7, _0xb32826) {
        return _0x51fac7 instanceof _0xb32826;
      }, 'NPDPN': function(_0x3d2a5a, _0x301097) {
        return _0x3d2a5a && _0x301097;
      }, 'OorPU': function(_0x410b30, _0x4833f2) {
        return _0x410b30 * _0x4833f2;
      }, 'eeyiW': function(_0x4910c0, _0x395caa) {
        return _0x4910c0 - _0x395caa;
      }, 'rlivo': function(_0x30d943, _0x3b111c) {
        return _0x30d943 + _0x3b111c;
      }, 'OEWTe': function(_0x5b1c73, _0x523b23) {
        return _0x5b1c73 - _0x523b23;
      }
    }, _0x520488 = Di(_0x3ec152, _0x5b08f0);
    if (_0x520488) return _0x520488(_0x3ec152, _0x5b08f0);
    var {
      base: _0x4a872c, sup: _0x1afb99, sub: _0x31bd96
    }
    = _0x3ec152, _0x3ba8f4 = _0x392d26.VZrxT(J, _0x4a872c, _0x5b08f0), _0x432f4f, _0x3d5f8f, _0x52b1b5 = _0x5b08f0.fontMetrics(), _0x2fbf9d = 0, _0x1850de = 0, _0x51d613 = _0x4a872c && w['isCharacterB' + 'ox'](_0x4a872c);
    if (_0x1afb99) {
      var _0xf0b6c = _0x5b08f0.havingStyle(_0x5b08f0.style.sup());
      _0x432f4f = J(_0x1afb99, _0xf0b6c, _0x5b08f0), _0x51d613 || (_0x2fbf9d = _0x3ba8f4.height - _0x392d26.zEuRS(_0xf0b6c.fontMetrics().supDrop, _0xf0b6c['sizeMultipli' + 'er']) / _0x5b08f0['sizeMultipli' + 'er']);
    }
    if (_0x31bd96) {
      var _0x3df1b6 = _0x5b08f0.havingStyle(_0x5b08f0.style.sub());
      _0x3d5f8f = J(_0x31bd96, _0x3df1b6, _0x5b08f0), _0x51d613 || (_0x1850de = _0x3ba8f4.depth + _0x3df1b6.fontMetrics().subDrop * _0x3df1b6['sizeMultipli' + 'er'] / _0x5b08f0['sizeMultipli' + 'er']);
    }
    var _0x1261fd = _0x5b08f0.style === O.DISPLAY ? _0x52b1b5.sup1: _0x5b08f0.style.cramped ? _0x52b1b5.sup3: _0x52b1b5.sup2, _0x1e708f = _0x5b08f0['sizeMultipli' + 'er'], _0x54245d = A(0.5 / _0x52b1b5.ptPerEm / _0x1e708f), _0x596cc2 = null;
    if (_0x3d5f8f) {
      var _0x1ff149 = _0x3ec152.base && _0x3ec152.base.type === 'op' && _0x3ec152.base.name && (_0x3ec152.base.name === '\\oiint' || _0x392d26.LGncQ(_0x3ec152.base.name, '\\oiiint'));
      (_0x392d26.LHMqX(_0x3ba8f4, rt) || _0x1ff149) && (_0x596cc2 = A(-_0x3ba8f4.italic));
    }
    var _0x293827;
    if (_0x392d26.NPDPN(_0x432f4f, _0x3d5f8f)) {
      _0x2fbf9d = Math.max(_0x2fbf9d, _0x1261fd, _0x432f4f.depth + 0.25 * _0x52b1b5.xHeight), _0x1850de = Math.max(_0x1850de, _0x52b1b5.sub2);
      var _0x5510c5 = _0x392d26.OorPU(4, _0x52b1b5['defaultRuleT' + 'hickness']);
      if (_0x392d26.eeyiW(_0x2fbf9d - _0x432f4f.depth, _0x3d5f8f.height - _0x1850de) < _0x5510c5) {
        _0x1850de = _0x392d26.rlivo(_0x5510c5 - (_0x2fbf9d - _0x432f4f.depth), _0x3d5f8f.height);
        var _0x5d6c90 = _0x392d26.OEWTe(0.8 * _0x52b1b5.xHeight, _0x2fbf9d - _0x432f4f.depth);
        _0x5d6c90 > 0 && (_0x2fbf9d += _0x5d6c90, _0x1850de -= _0x5d6c90);
      }
      var _0x8b829 = [{
        'type': 'elem', 'elem': _0x3d5f8f, 'shift': _0x1850de, 'marginRight': _0x54245d, 'marginLeft': _0x596cc2
      }, {
        'type': 'elem', 'elem': _0x432f4f, 'shift': -_0x2fbf9d, 'marginRight': _0x54245d
      }];
      _0x293827 = W.makeVList({
        'positionType': 'individualSh' + 'ift', 'children': _0x8b829
      }, _0x5b08f0);
    } else {
      if (_0x3d5f8f) {
        _0x1850de = Math.max(_0x1850de, _0x52b1b5.sub1, _0x3d5f8f.height - 0.8 * _0x52b1b5.xHeight);
        var _0xdfda4d = [{
          'type': 'elem', 'elem': _0x3d5f8f, 'marginLeft': _0x596cc2, 'marginRight': _0x54245d
        }];
        _0x293827 = W.makeVList({
          'positionType': 'shift', 'positionData': _0x1850de, 'children': _0xdfda4d
        }, _0x5b08f0);
      } else {
        if (_0x432f4f) _0x2fbf9d = Math.max(_0x2fbf9d, _0x1261fd, _0x432f4f.depth + 0.25 * _0x52b1b5.xHeight), _0x293827 = W.makeVList({
          'positionType': 'shift', 'positionData': -_0x2fbf9d, 'children': [{
            'type': 'elem', 'elem': _0x432f4f, 'marginRight': _0x54245d
          }]
        }, _0x5b08f0);
        else throw Error('supsub must ' + 'have either ' + 'sup or sub.');
      }
    }
    var _0x3d3f20 = xn(_0x3ba8f4, 'right') || 'mord';
    return W.makeSpan([_0x3d3f20], [_0x3ba8f4, W.makeSpan(['msupsub'], [_0x293827])], _0x5b08f0);
  }, 'mathmlBuilder'(_0xf1c5fe, _0x152bca) {
    var _0x12bef7 = {
      'VGmNy': '1|6|0|5|4|3|' + '2', 'FWiYT': function(_0x17b552, _0x240c2a, _0x4b6c7a) {
        return _0x17b552(_0x240c2a, _0x4b6c7a);
      }, 'ZxMfr': function(_0x24236b, _0x4a28d6) {
        return _0x24236b === _0x4a28d6;
      }, 'FIlwR': function(_0x10a37f, _0x72b53f) {
        return _0x10a37f === _0x72b53f;
      }, 'cYxfa': function(_0x2e37da, _0xe71fad) {
        return _0x2e37da === _0xe71fad;
      }
    }, _0x36a684 = _0x12bef7.VGmNy.split('|'), _0x84ad9f = 0;
    while (true) {
      switch (_0x36a684[_0x84ad9f++]) {
        case '0': var _0x335bbd = [_0x12bef7.FWiYT(X, _0xf1c5fe.base, _0x152bca)];
        continue;
        case '1': var _0x455544 = !1, _0x1c8312, _0x462963;
        continue;
        case '2': return new Y[('MathNode')](_0x11709a, _0x335bbd);
        case '3': if (_0x455544) _0x11709a = _0x1c8312 ? 'mover': 'munder';
        else {
          if (!_0xf1c5fe.sub) {
            var _0x1e72a8 = _0xf1c5fe.base;
            _0x11709a = _0x1e72a8 && _0x1e72a8.type === 'op' && _0x1e72a8.limits && (_0x152bca.style === O.DISPLAY || _0x1e72a8['alwaysHandle' + 'SupSub']) || _0x1e72a8 && _0x12bef7.ZxMfr(_0x1e72a8.type, 'operatorname') && _0x1e72a8['alwaysHandle' + 'SupSub'] && (_0x1e72a8.limits || _0x152bca.style === O.DISPLAY) ? 'mover': 'msup';
          } else {
            if (_0xf1c5fe.sup) {
              var _0x2d4fba = _0xf1c5fe.base;
              _0x11709a = _0x2d4fba && _0x12bef7.ZxMfr(_0x2d4fba.type, 'op') && _0x2d4fba.limits && _0x152bca.style === O.DISPLAY || _0x2d4fba && _0x2d4fba.type === 'operatorname' && _0x2d4fba['alwaysHandle' + 'SupSub'] && (_0x152bca.style === O.DISPLAY || _0x2d4fba.limits) ? 'munderover': 'msubsup';
            } else {
              var _0x505141 = _0xf1c5fe.base;
              _0x11709a = _0x505141 && _0x505141.type === 'op' && _0x505141.limits && (_0x12bef7.ZxMfr(_0x152bca.style, O.DISPLAY) || _0x505141['alwaysHandle' + 'SupSub']) || _0x505141 && _0x505141.type === 'operatorname' && _0x505141['alwaysHandle' + 'SupSub'] && (_0x505141.limits || _0x152bca.style === O.DISPLAY) ? 'munder': 'msub';
            }
          }
        }
        continue;
        case '4': var _0x11709a;
        continue;
        case '5': _0xf1c5fe.sub && _0x335bbd.push(X(_0xf1c5fe.sub, _0x152bca)), _0xf1c5fe.sup && _0x335bbd.push(X(_0xf1c5fe.sup, _0x152bca));
        continue;
        case '6': _0xf1c5fe.base && _0xf1c5fe.base.type === 'horizBrace' && (_0x462963 = !!_0xf1c5fe.sup, _0x12bef7.FIlwR(_0x462963, _0xf1c5fe.base.isOver) && (_0x455544 = !0, _0x1c8312 = _0xf1c5fe.base.isOver)), _0xf1c5fe.base && (_0x12bef7.cYxfa(_0xf1c5fe.base.type, 'op') || _0xf1c5fe.base.type === 'operatorname') && (_0xf1c5fe.base['parentIsSupS' + 'ub'] = !0);
        continue;
      }
      break;
    }
  }
}), un({
  'type': 'atom', 'htmlBuilder'(_0x27f0b6, _0x17796b) {
    return W.mathsym(_0x27f0b6.text, _0x27f0b6.mode, _0x17796b, ['m' + _0x27f0b6.family]);
  }, 'mathmlBuilder'(_0x3dd5f1, _0x29e197) {
    var _0x10083e = {
      'TwaYw': function(_0x20707e, _0x4ae7bd, _0x4de856) {
        return _0x20707e(_0x4ae7bd, _0x4de856);
      }, 'mXYhN': function(_0x40b296, _0x1766ea) {
        return _0x40b296 === _0x1766ea;
      }
    }, _0xaf3af7 = new Y[('MathNode')]('mo', [_0x10083e.TwaYw(On, _0x3dd5f1.text, _0x3dd5f1.mode)]);
    if (_0x3dd5f1.family === 'bin') {
      var _0x257807 = _0x10083e.TwaYw(An, _0x3dd5f1, _0x29e197);
      _0x257807 === 'bold-italic' && _0xaf3af7.setAttribute('mathvariant', _0x257807);
    } else _0x10083e.mXYhN(_0x3dd5f1.family, 'punct') ? _0xaf3af7.setAttribute('separator', 'true'): (_0x3dd5f1.family === 'open' || _0x3dd5f1.family === 'close') && _0xaf3af7.setAttribute('stretchy', 'false');
    return _0xaf3af7;
  }
});
var Oi = {
  'mi': 'italic', 'mn': 'normal', 'mtext': 'normal'
};
un({
  'type': 'mathord', 'htmlBuilder'(_0x493935, _0x58fe70) {
    return W.makeOrd(_0x493935, _0x58fe70, 'mathord');
  }, 'mathmlBuilder'(_0x56b13d, _0x2a898f) {
    var _0xed6a28 = new Y[('MathNode')]('mi', [On(_0x56b13d.text, _0x56b13d.mode, _0x2a898f)]), _0x182d62 = An(_0x56b13d, _0x2a898f) || 'italic';
    return _0x182d62 !== Oi[_0xed6a28.type] && _0xed6a28.setAttribute('mathvariant', _0x182d62), _0xed6a28;
  }
}), un({
  'type': 'textord', 'htmlBuilder'(_0x962027, _0x19f069) {
    return W.makeOrd(_0x962027, _0x19f069, 'textord');
  }, 'mathmlBuilder'(_0x4930f9, _0x577b25) {
    var _0x5ece6c = {
      'bHsxx': function(_0x255b95, _0x14eb92) {
        return _0x255b95 !== _0x14eb92;
      }
    }, _0x5685ec = On(_0x4930f9.text, _0x4930f9.mode, _0x577b25), _0x467897 = An(_0x4930f9, _0x577b25) || 'normal', _0x15e667 = _0x4930f9.mode === 'text' ? new Y[('MathNode')]('mtext', [_0x5685ec]): /[0-9]/['test'](_0x4930f9.text) ? new Y.MathNode('mn', [_0x5685ec]): _0x4930f9.text === '\\prime' ? new Y[('MathNode')]('mo', [_0x5685ec]): new Y[('MathNode')]('mi', [_0x5685ec]);
    return _0x5ece6c.bHsxx(_0x467897, Oi[_0x15e667.type]) && _0x15e667.setAttribute('mathvariant', _0x467897), _0x15e667;
  }
});
var ki = {
  '\\nobreak': 'nobreak', '\\allowbreak': 'allowbreak'
}, Ai = {
  ' ': {}, '\\ ': {}, '~': {
    'className': 'nobreak'
  }, '\\space': {}, '\\nobreakspace': {
    'className': 'nobreak'
  }
};
un({
  'type': 'spacing', 'htmlBuilder'(_0x2839ff, _0x2ac5fd) {
    var _0x381cc9 = {
      'Dprzy': function(_0x33a4fb, _0x5e412c) {
        return _0x33a4fb + _0x5e412c;
      }
    };
    if (Ai['hasOwnProper' + 'ty'](_0x2839ff.text)) {
      var _0x35d829 = Ai[_0x2839ff.text].className || '';
      if (_0x2839ff.mode === 'text') {
        var _0x5c9a25 = W.makeOrd(_0x2839ff, _0x2ac5fd, 'textord');
        return _0x5c9a25.classes.push(_0x35d829), _0x5c9a25;
      }
      return W.makeSpan(['mspace', _0x35d829], [W.mathsym(_0x2839ff.text, _0x2839ff.mode, _0x2ac5fd)], _0x2ac5fd);
    }
    if (ki['hasOwnProper' + 'ty'](_0x2839ff.text)) return W.makeSpan(['mspace', ki[_0x2839ff.text]], [], _0x2ac5fd);
    throw new m(_0x381cc9.Dprzy('Unknown type' + ' of space "', _0x2839ff.text) + '"');
  }, 'mathmlBuilder'(_0x34b600, _0x1b2d12) {
    var _0x534892;
    if (Ai['hasOwnProper' + 'ty'](_0x34b600.text)) _0x534892 = new Y[('MathNode')]('mtext', [new Y.TextNode('\u00a0')]);
    else {
      if (ki['hasOwnProper' + 'ty'](_0x34b600.text)) return new Y.MathNode('mspace');
      else throw new m('Unknown type' + ' of space "' + _0x34b600.text + '"');
    }
    return _0x534892;
  }
});
var ji = () => {
  var _0x1caf27 = new Y[('MathNode')]('mtd', []);
  return _0x1caf27.setAttribute('width', '50%'), _0x1caf27;
};
un({
  'type': 'tag', 'mathmlBuilder'(_0x195c09, _0x305571) {
    var _0xf32d60 = {
      'TZduo': function(_0x4f2d6c, _0x53ef7d, _0x2b8279) {
        return _0x4f2d6c(_0x53ef7d, _0x2b8279);
      }, 'tIakJ': function(_0x215256) {
        return _0x215256();
      }
    }, _0x1db958 = new Y.MathNode('mtable', [new Y[('MathNode')]('mtr', [ji(), new Y[('MathNode')]('mtd', [_0xf32d60.TZduo(Nn, _0x195c09.body, _0x305571)]), _0xf32d60.tIakJ(ji), new Y.MathNode('mtd', [Nn(_0x195c09.tag, _0x305571)])])]);
    return _0x1db958.setAttribute('width', '100%'), _0x1db958;
  }
});
var Mi = {
  '\\text': void 0, '\\textrm': 'textrm', '\\textsf': 'textsf', '\\texttt': 'texttt', '\\textnormal': 'textrm'
}, Ni = {
  '\\textbf': 'textbf', '\\textmd': 'textmd'
}, Pi = {
  '\\textit': 'textit', '\\textup': 'textup'
}, Fi = (_0x5aaccf, _0x2c54fb) => {
  var _0x5b5a67 = _0x5aaccf.font;
  return _0x5b5a67 ? Mi[_0x5b5a67] ? _0x2c54fb['withTextFont' + 'Family'](Mi[_0x5b5a67]): Ni[_0x5b5a67] ? _0x2c54fb['withTextFont' + 'Weight'](Ni[_0x5b5a67]): _0x5b5a67 === '\\emph' ? _0x2c54fb.fontShape === 'textit' ? _0x2c54fb['withTextFont' + 'Shape']('textup'): _0x2c54fb['withTextFont' + 'Shape']('textit'): _0x2c54fb['withTextFont' + 'Shape'](Pi[_0x5b5a67]): _0x2c54fb;
};
K({
  'type': 'text', 'names': ['\\text', '\\textrm', '\\textsf', '\\texttt', '\\textnormal', '\\textbf', '\\textmd', '\\textit', '\\textup', '\\emph'], 'props': {
    'numArgs': 1, 'argTypes': ['text'], 'allowedInArgument': !0, 'allowedInText': !0
  }, 'handler'(_0x456129, _0x282584) {
    var {
      parser: _0x6c4f30, funcName: _0x4c2eba
    }
    = _0x456129, _0x345ab4 = _0x282584[0];
    return {
      'type': 'text', 'mode': _0x6c4f30.mode, 'body': q(_0x345ab4), 'font': _0x4c2eba
    };
  }, 'htmlBuilder'(_0x2867ef, _0x58323f) {
    var _0x5307dd = Fi(_0x2867ef, _0x58323f), _0x171da2 = _n(_0x2867ef.body, _0x5307dd, !0);
    return W.makeSpan(['mord', 'text'], _0x171da2, _0x5307dd);
  }, 'mathmlBuilder'(_0x14e147, _0x113eaf) {
    var _0x47f8da = Fi(_0x14e147, _0x113eaf);
    return Nn(_0x14e147.body, _0x47f8da);
  }
}), K({
  'type': 'underline', 'names': ['\\underline'], 'props': {
    'numArgs': 1, 'allowedInText': !0
  }, 'handler'(_0x2c61b5, _0x39559d) {
    var {
      parser: _0x380856
    }
    = _0x2c61b5;
    return {
      'type': 'underline', 'mode': _0x380856.mode, 'body': _0x39559d[0]
    };
  }, 'htmlBuilder'(_0x361be0, _0x52fc90) {
    var _0x1ab08e = {
      'znqjA': function(_0x2ca989, _0x369728, _0xc402f4) {
        return _0x2ca989(_0x369728, _0xc402f4);
      }
    }, _0x3db209 = _0x1ab08e.znqjA(J, _0x361be0.body, _0x52fc90), _0x4278f2 = W.makeLineSpan('underline-li' + 'ne', _0x52fc90), _0x4681e4 = _0x52fc90.fontMetrics()['defaultRuleT' + 'hickness'], _0x1eb342 = W.makeVList({
      'positionType': 'top', 'positionData': _0x3db209.height, 'children': [{
        'type': 'kern', 'size': _0x4681e4
      }, {
        'type': 'elem', 'elem': _0x4278f2
      }, {
        'type': 'kern', 'size': 3 * _0x4681e4
      }, {
        'type': 'elem', 'elem': _0x3db209
      }]
    }, _0x52fc90);
    return W.makeSpan(['mord', 'underline'], [_0x1eb342], _0x52fc90);
  }, 'mathmlBuilder'(_0x3d59d0, _0xa50008) {
    var _0x569d25 = new Y.MathNode('mo', [new Y.TextNode('‾')]);
    _0x569d25.setAttribute('stretchy', 'true');
    var _0x2cabcf = new Y[('MathNode')]('munder', [X(_0x3d59d0.body, _0xa50008), _0x569d25]);
    return _0x2cabcf.setAttribute('accentunder', 'true'), _0x2cabcf;
  }
}), K({
  'type': 'vcenter', 'names': ['\\vcenter'], 'props': {
    'numArgs': 1, 'argTypes': ['original'], 'allowedInText': !1
  }, 'handler'(_0x23baad, _0x4e3007) {
    var {
      parser: _0x3bc165
    }
    = _0x23baad;
    return {
      'type': 'vcenter', 'mode': _0x3bc165.mode, 'body': _0x4e3007[0]
    };
  }, 'htmlBuilder'(_0x35170c, _0x405b6e) {
    var _0x454106 = {
      'zILUp': function(_0x2ae7d3, _0x109299) {
        return _0x2ae7d3 - _0x109299;
      }
    }, _0x148a7b = J(_0x35170c.body, _0x405b6e), _0x31a794 = _0x405b6e.fontMetrics().axisHeight, _0x4f185a = 0.5 * _0x454106.zILUp(_0x148a7b.height - _0x31a794, _0x148a7b.depth + _0x31a794);
    return W.makeVList({
      'positionType': 'shift', 'positionData': _0x4f185a, 'children': [{
        'type': 'elem', 'elem': _0x148a7b
      }]
    }, _0x405b6e);
  }, 'mathmlBuilder'(_0x224177, _0x4a74dd) {
    var _0x1058c9 = {
      'sAYOJ': function(_0x2f12fb, _0x567e58, _0x5c37e6) {
        return _0x2f12fb(_0x567e58, _0x5c37e6);
      }
    };
    return new Y.MathNode('mpadded', [_0x1058c9.sAYOJ(X, _0x224177.body, _0x4a74dd)], ['vcenter']);
  }
}), K({
  'type': 'verb', 'names': ['\\verb'], 'props': {
    'numArgs': 0, 'allowedInText': !0
  }, 'handler'(_0x2a8c04, _0x5c8797, _0x16e31c) {
    throw new m('\\verb ended ' + 'by end of li' + 'ne instead o' + 'f matching d' + 'elimiter');
  }, 'htmlBuilder'(_0x128fc3, _0x22e5f7) {
    for (var _0x57bee8 = Ii(_0x128fc3), _0x4321c1 = [], _0x11493a = _0x22e5f7.havingStyle(_0x22e5f7.style.text()), _0x47a863 = 0; _0x47a863 < _0x57bee8.length; _0x47a863++) {
      var _0xca7969 = _0x57bee8[_0x47a863];
      _0xca7969 === '~' && (_0xca7969 = '\\textasciiti' + 'lde'), _0x4321c1.push(W.makeSymbol(_0xca7969, 'Typewriter-R' + 'egular', _0x128fc3.mode, _0x11493a, ['mord', 'texttt']));
    }
    return W.makeSpan(['mord', 'text'].concat(_0x11493a['sizingClasse' + 's'](_0x22e5f7)), W['tryCombineCh' + 'ars'](_0x4321c1), _0x11493a);
  }, 'mathmlBuilder'(_0x26f3a6, _0x1411e6) {
    var _0x110d7c = new Y[('TextNode')](Ii(_0x26f3a6)), _0x567700 = new Y[('MathNode')]('mtext', [_0x110d7c]);
    return _0x567700.setAttribute('mathvariant', 'monospace'), _0x567700;
  }
});
var Ii = _0x1e3dc8 => _0x1e3dc8.body.replace(/ /g, _0x1e3dc8.star ? '␣': '\u00a0'), Li = sn, Ri = '[ \r\n\t]', zi = '\\\\[a-zA-Z@]+', Bi = '\\\\[^�-�]', Vi = '(' + zi + ')' + Ri + '*', Hi = '\\\\(\n|[ \r\t]+\n' + '?)[ \r\t]*', Ui = '[̀-ͯ]', Wi = RegExp(Ui + '+$'), Gi = '(' + Ri + '+)|' + (Hi + '|') + ('([!-\\[\\]-‧‪-' + '퟿豈-￿]') + (Ui + '*') + '|[�-�][�-�]' + (Ui + '*') + ('|\\\\verb\\*([^' + ']).*?\\4|\\\\ve' + 'rb([^*a-zA-Z' + ']).*?\\5') + ('|' + Vi) + ('|' + Bi + ')'), Ki = class {
  constructor(_0x2f61ce, _0x10c214) {
    this['input'] = void 0, this['settings'] = void 0, this['tokenRegex'] = void 0, this['catcodes'] = void 0, this['input'] = _0x2f61ce, this['settings'] = _0x10c214, this['tokenRegex'] = new RegExp(Gi, 'g'), this['catcodes'] = {
      '%': 14, '~': 13
    };
  }
  ['setCatcode'](_0x3749f7, _0x2ee289) {
    this['catcodes'][_0x3749f7] = _0x2ee289;
  }
  ['lex']() {
    var _0x278004 = {
      'VrNrD': function(_0x289801, _0x2d0aac) {
        return _0x289801 !== _0x2d0aac;
      }
    }, _0x352018 = this['input'], _0x2e718d = this['tokenRegex'].lastIndex;
    if (_0x2e718d === _0x352018.length) return new p('EOF', new f(this, _0x2e718d, _0x2e718d));
    var _0x5c5c53 = this['tokenRegex'].exec(_0x352018);
    if (_0x5c5c53 === null || _0x278004.VrNrD(_0x5c5c53.index, _0x2e718d)) throw new m('Unexpected c' + 'haracter: \'' + _0x352018[_0x2e718d] + '\'', new p(_0x352018[_0x2e718d], new f(this, _0x2e718d, _0x2e718d + 1)));
    var _0x24f5c5 = _0x5c5c53[6] || _0x5c5c53[3] || (_0x5c5c53[2] ? '\\ ': ' ');
    if (this['catcodes'][_0x24f5c5] === 14) {
      var _0x38eedb = _0x352018.indexOf('\n', this['tokenRegex'].lastIndex);
      return _0x38eedb === -1 ? (this['tokenRegex'].lastIndex = _0x352018.length, this['settings']['reportNonstr' + 'ict']('commentAtEnd', '% comment ha' + 's no termina' + 'ting newline' + '; LaTeX woul' + 'd fail becau' + 'se of commen' + 'ting the end' + ' of math mod' + 'e (e.g. $)')): this['tokenRegex'].lastIndex = _0x38eedb + 1, this['lex']();
    }
    return new p(_0x24f5c5, new f(this, _0x2e718d, this['tokenRegex'].lastIndex));
  }
}, qi = class {
  constructor(_0x2d41f4, _0x2e5032) {
    _0x2d41f4 === void 0 && (_0x2d41f4 = {}), _0x2e5032 === void 0 && (_0x2e5032 = {}), this['current'] = void 0, this['builtins'] = void 0, this['undefStack'] = void 0, this['current'] = _0x2e5032, this['builtins'] = _0x2d41f4, this['undefStack'] = [];
  }
  ['beginGroup']() {
    this['undefStack'].push({});
  }
  ['endGroup']() {
    if (this['undefStack'].length === 0) throw new m('Unbalanced n' + 'amespace des' + 'truction: at' + 'tempt to pop' + ' global name' + 'space; pleas' + 'e report thi' + 's as a bug');
    var _0x582200 = this['undefStack'].pop();
    for (var _0x58eaad in _0x582200) _0x582200['hasOwnProper' + 'ty'](_0x58eaad) && (_0x582200[_0x58eaad] == null ? delete this['current'][_0x58eaad]: this['current'][_0x58eaad] = _0x582200[_0x58eaad]);
  }
  ['endGroups']() {
    for (; this['undefStack'].length > 0; ) this['endGroup']();
  }
  ['has'](_0x27f475) {
    return this['current']['hasOwnProper' + 'ty'](_0x27f475) || this['builtins']['hasOwnProper' + 'ty'](_0x27f475);
  }
  ['get'](_0x4bc729) {
    return this['current']['hasOwnProper' + 'ty'](_0x4bc729) ? this['current'][_0x4bc729]: this['builtins'][_0x4bc729];
  }
  ['set'](_0xc5be99, _0x253520, _0xe48cb3) {
    var _0xf89b2f = {
      'tNUhh': function(_0x22b324, _0x622721) {
        return _0x22b324 < _0x622721;
      }, 'aHmNJ': function(_0x499321, _0x2652f1) {
        return _0x499321 == _0x2652f1;
      }
    };
    if (_0xe48cb3 === void 0 && (_0xe48cb3 = !1), _0xe48cb3) {
      for (var _0x5de1d3 = 0; _0xf89b2f.tNUhh(_0x5de1d3, this['undefStack'].length); _0x5de1d3++) delete this['undefStack'][_0x5de1d3][_0xc5be99];
      this['undefStack'].length > 0 && (this['undefStack'][this['undefStack'].length - 1][_0xc5be99] = _0x253520);
    } else {
      var _0x2ce234 = this['undefStack'][this['undefStack'].length - 1];
      _0x2ce234 && !_0x2ce234['hasOwnProper' + 'ty'](_0xc5be99) && (_0x2ce234[_0xc5be99] = this['current'][_0xc5be99]);
    }
    _0xf89b2f.aHmNJ(_0x253520, null) ? delete this['current'][_0xc5be99]: this['current'][_0xc5be99] = _0x253520;
  }
}, Ji = Yr;
Q('\\noexpand', function(_0x36f2a7) {
  var _0x1d8c29 = _0x36f2a7.popToken();
  return _0x36f2a7.isExpandable(_0x1d8c29.text) && (_0x1d8c29.noexpand = !0, _0x1d8c29.treatAsRelax = !0), {
    'tokens': [_0x1d8c29], 'numArgs': 0
  };
}), Q('\\expandafter', function(_0x732bd) {
  var _0x16fbc9 = _0x732bd.popToken();
  return _0x732bd.expandOnce(!0), {
    'tokens': [_0x16fbc9], 'numArgs': 0
  };
}), Q('\\@firstoftwo', function(_0x322bdb) {
  return {
    'tokens': _0x322bdb.consumeArgs(2)[0], 'numArgs': 0
  };
}), Q('\\@secondoftw' + 'o', function(_0x1f56fa) {
  return {
    'tokens': _0x1f56fa.consumeArgs(2)[1], 'numArgs': 0
  };
}), Q('\\@ifnextchar', function(_0x68e58e) {
  var _0x1f0052 = {
    'YsLnz': function(_0xe52b33, _0x582595) {
      return _0xe52b33 === _0x582595;
    }
  }, _0x434f4c = _0x68e58e.consumeArgs(3);
  _0x68e58e['consumeSpace' + 's']();
  var _0x2ddeec = _0x68e58e.future();
  return _0x1f0052.YsLnz(_0x434f4c[0].length, 1) && _0x434f4c[0][0].text === _0x2ddeec.text ? {
    'tokens': _0x434f4c[1], 'numArgs': 0
  }
  : {
    'tokens': _0x434f4c[2], 'numArgs': 0
  };
}), Q('\\@ifstar', '\\@ifnextchar' + ' *{\\@firstof' + 'two{#1}}'), Q('\\TextOrMath', function(_0x22793a) {
  var _0x4246bd = _0x22793a.consumeArgs(2);
  return _0x22793a.mode === 'text' ? {
    'tokens': _0x4246bd[0], 'numArgs': 0
  }
  : {
    'tokens': _0x4246bd[1], 'numArgs': 0
  };
});
var Yi = {
  0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 'a': 10, 'A': 10, 'b': 11, 'B': 11, 'c': 12, 'C': 12, 'd': 13, 'D': 13, 'e': 14, 'E': 14, 'f': 15, 'F': 15
};
Q('\\char', function(_0x43b781) {
  var _0x58528f = {
    'yIaZj': function(_0x6c6bf1, _0x4c3b78) {
      return _0x6c6bf1 === _0x4c3b78;
    }, 'KMIny': function(_0x1bcc73, _0x58fb57) {
      return _0x1bcc73 == _0x58fb57;
    }, 'jrjQn': function(_0x33d689, _0x2f5964) {
      return _0x33d689 + _0x2f5964;
    }
  }, _0x31b96d = _0x43b781.popToken(), _0x3c29b2, _0x5ee56d = '';
  if (_0x31b96d.text === '\'') _0x3c29b2 = 8, _0x31b96d = _0x43b781.popToken();
  else {
    if (_0x31b96d.text === '"') _0x3c29b2 = 16, _0x31b96d = _0x43b781.popToken();
    else {
      if (_0x31b96d.text === '`') {
        if (_0x31b96d = _0x43b781.popToken(), _0x58528f.yIaZj(_0x31b96d.text[0], '\\')) _0x5ee56d = _0x31b96d.text.charCodeAt(1);
        else {
          if (_0x58528f.yIaZj(_0x31b96d.text, 'EOF')) throw new m('\\char` missi' + 'ng argument');
          else _0x5ee56d = _0x31b96d.text.charCodeAt(0);
        }
      } else _0x3c29b2 = 10;
    }
  }
  if (_0x3c29b2) {
    if (_0x5ee56d = Yi[_0x31b96d.text], _0x58528f.KMIny(_0x5ee56d, null) || _0x5ee56d >= _0x3c29b2) throw new m(_0x58528f.jrjQn('Invalid base' + '-' + _0x3c29b2 + ' digit ', _0x31b96d.text));
    for (var _0x5286a9; (_0x5286a9 = Yi[_0x43b781.future().text]) != null && _0x5286a9 < _0x3c29b2; ) _0x5ee56d *= _0x3c29b2, _0x5ee56d += _0x5286a9, _0x43b781.popToken();
  }
  return '\\@char{' + _0x5ee56d + '}';
});
var Xi = (_0x153fb5, _0x2521b6, _0x280321, _0xcf3022) => {
  var _0x9c9288 = ('7|1|4|0|2|3|' + '6|5').split('|'), _0x1931a7 = 0;
  while (true) {
    switch (_0x9c9288[_0x1931a7++]) {
      case '0': if (_0x331b41 && !_0x2521b6) throw new m('\\newcommand{' + _0x4459b4 + ('} attempting' + ' to redefine' + ' ') + (_0x4459b4 + ('; use \\renew' + 'command')));
      continue;
      case '1': if (_0x4ba8aa.length !== 1) throw new m('\\newcommand\'' + 's first argu' + 'ment must be' + ' a macro nam' + 'e');
      continue;
      case '2': if (!_0x331b41 && !_0x280321) throw new m('\\renewcomman' + 'd{' + _0x4459b4 + ('} when comma' + 'nd ') + _0x4459b4 + (' does not ye' + 't exist; use' + ' \\newcommand'));
      continue;
      case '3': var _0x2d8dce = 0;
      continue;
      case '4': var _0x4459b4 = _0x4ba8aa[0].text, _0x331b41 = _0x153fb5.isDefined(_0x4459b4);
      continue;
      case '5': return _0x331b41 && _0xcf3022 || _0x153fb5.macros.set(_0x4459b4, {
        'tokens': _0x4ba8aa, 'numArgs': _0x2d8dce
      }), '';
      case '6': if (_0x4ba8aa = _0x153fb5.consumeArg().tokens, _0x4ba8aa.length === 1 && _0x4ba8aa[0].text === '[') {
        for (var _0x3ce527 = '', _0x4d1227 = _0x153fb5['expandNextTo' + 'ken'](); _0x4d1227.text !== ']' && _0x4d1227.text !== 'EOF'; ) _0x3ce527 += _0x4d1227.text, _0x4d1227 = _0x153fb5['expandNextTo' + 'ken']();
        if (!_0x3ce527.match(/^\s*[0-9]+\s*$/)) throw new m('Invalid numb' + 'er of argume' + 'nts: ' + _0x3ce527);
        _0x2d8dce = parseInt(_0x3ce527), _0x4ba8aa = _0x153fb5.consumeArg().tokens;
      }
      continue;
      case '7': var _0x4ba8aa = _0x153fb5.consumeArg().tokens;
      continue;
    }
    break;
  }
};
Q('\\newcommand', _0x569d77 => Xi(_0x569d77, !1, !0, !1)), Q('\\renewcomman' + 'd', _0x7e26ce => Xi(_0x7e26ce, !0, !1, !1)), Q('\\providecomm' + 'and', _0x2392d9 => Xi(_0x2392d9, !0, !0, !0)), Q('\\message', _0x361f6d => {
  var _0x4f16d1 = _0x361f6d.consumeArgs(1)[0];
  return console.log(_0x4f16d1.reverse().map(_0x48a0eb => _0x48a0eb.text).join('')), '';
}), Q('\\errmessage', _0x5db07b => {
  var _0x65a342 = _0x5db07b.consumeArgs(1)[0];
  return console.error(_0x65a342.reverse().map(_0x2ff133 => _0x2ff133.text).join('')), '';
}), Q('\\show', _0x2c466b => {
  var _0x52749f = _0x2c466b.popToken(), _0xb9d629 = _0x52749f.text;
  return console.log(_0x52749f, _0x2c466b.macros.get(_0xb9d629), Li[_0xb9d629], j.math[_0xb9d629], j.text[_0xb9d629]), '';
}), Q('\\bgroup', '{'), Q('\\egroup', '}'), Q('~', '\\nobreakspac' + 'e'), Q('\\lq', '`'), Q('\\rq', '\''), Q('\\aa', '\\r a'), Q('\\AA', '\\r A'), Q('\\textcopyrig' + 'ht', '\\html@mathml' + '{\\textcircle' + 'd{c}}{\\char`' + '©}'), Q('\\copyright', '\\TextOrMath{' + '\\textcopyrig' + 'ht}{\\text{\\t' + 'extcopyright' + '}}'), Q('\\textregiste' + 'red', '\\html@mathml' + '{\\textcircle' + 'd{\\scriptsiz' + 'e R}}{\\char`' + '®}'), Q('ℬ', '\\mathscr{B}'), Q('ℰ', '\\mathscr{E}'), Q('ℱ', '\\mathscr{F}'), Q('ℋ', '\\mathscr{H}'), Q('ℐ', '\\mathscr{I}'), Q('ℒ', '\\mathscr{L}'), Q('ℳ', '\\mathscr{M}'), Q('ℛ', '\\mathscr{R}'), Q('ℭ', '\\mathfrak{C}'), Q('ℌ', '\\mathfrak{H}'), Q('ℨ', '\\mathfrak{Z}'), Q('\\Bbbk', '\\Bbb{k}'), Q('·', '\\cdotp'), Q('\\llap', '\\mathllap{\\t' + 'extrm{#1}}'), Q('\\rlap', '\\mathrlap{\\t' + 'extrm{#1}}'), Q('\\clap', '\\mathclap{\\t' + 'extrm{#1}}'), Q('\\mathstrut', '\\vphantom{(}'), Q('\\underbar', '\\underline{\\' + 'text{#1}}'), Q('\\not', '\\html@mathml' + '{\\mathrel{\\m' + 'athrlap\\@not' + '}}{\\char"338' + '}'), Q('\\neq', '\\html@mathml' + '{\\mathrel{\\n' + 'ot=}}{\\mathr' + 'el{\\char`≠}}'), Q('\\ne', '\\neq'), Q('≠', '\\neq'), Q('\\notin', '\\html@mathml' + '{\\mathrel{{\\' + 'in}\\mathllap' + '{/\\mskip1mu}' + '}}{\\mathrel{' + '\\char`∉}}'), Q('∉', '\\notin'), Q('≘', '\\html@mathml' + '{\\mathrel{=\\' + 'kern{-1em}\\r' + 'aisebox{0.4e' + 'm}{$\\scripts' + 'ize\\frown$}}' + '}{\\mathrel{\\' + 'char`≘}}'), Q('≙', '\\html@mathml' + '{\\stackrel{\\' + 'tiny\\wedge}{' + '=}}{\\mathrel' + '{\\char`≘}}'), Q('≚', '\\html@mathml' + '{\\stackrel{\\' + 'tiny\\vee}{=}' + '}{\\mathrel{\\' + 'char`≚}}'), Q('≛', '\\html@mathml' + '{\\stackrel{\\' + 'scriptsize\\s' + 'tar}{=}}{\\ma' + 'threl{\\char`' + '≛}}'), Q('≝', '\\html@mathml' + '{\\stackrel{\\' + 'tiny\\mathrm{' + 'def}}{=}}{\\m' + 'athrel{\\char' + '`≝}}'), Q('≞', '\\html@mathml' + '{\\stackrel{\\' + 'tiny\\mathrm{' + 'm}}{=}}{\\mat' + 'hrel{\\char`≞' + '}}'), Q('≟', '\\html@mathml' + '{\\stackrel{\\' + 'tiny?}{=}}{\\' + 'mathrel{\\cha' + 'r`≟}}'), Q('⟂', '\\perp'), Q('‼', '\\mathclose{!' + '\\mkern-0.8mu' + '!}'), Q('∌', '\\notni'), Q('⌜', '\\ulcorner'), Q('⌝', '\\urcorner'), Q('⌞', '\\llcorner'), Q('⌟', '\\lrcorner'), Q('©', '\\copyright'), Q('®', '\\textregiste' + 'red'), Q('️', '\\textregiste' + 'red'), Q('\\ulcorner', '\\html@mathml' + '{\\@ulcorner}' + '{\\mathop{\\ch' + 'ar"231c}}'), Q('\\urcorner', '\\html@mathml' + '{\\@urcorner}' + '{\\mathop{\\ch' + 'ar"231d}}'), Q('\\llcorner', '\\html@mathml' + '{\\@llcorner}' + '{\\mathop{\\ch' + 'ar"231e}}'), Q('\\lrcorner', '\\html@mathml' + '{\\@lrcorner}' + '{\\mathop{\\ch' + 'ar"231f}}'), Q('\\vdots', '{\\varvdots\\r' + 'ule{0pt}{15p' + 't}}'), Q('⋮', '\\vdots'), Q('\\varGamma', '\\mathit{\\Gam' + 'ma}'), Q('\\varDelta', '\\mathit{\\Del' + 'ta}'), Q('\\varTheta', '\\mathit{\\The' + 'ta}'), Q('\\varLambda', '\\mathit{\\Lam' + 'bda}'), Q('\\varXi', '\\mathit{\\Xi}'), Q('\\varPi', '\\mathit{\\Pi}'), Q('\\varSigma', '\\mathit{\\Sig' + 'ma}'), Q('\\varUpsilon', '\\mathit{\\Ups' + 'ilon}'), Q('\\varPhi', '\\mathit{\\Phi' + '}'), Q('\\varPsi', '\\mathit{\\Psi' + '}'), Q('\\varOmega', '\\mathit{\\Ome' + 'ga}'), Q('\\substack', '\\begin{subar' + 'ray}{c}#1\\en' + 'd{subarray}'), Q('\\colon', '\\nobreak\\msk' + 'ip2mu\\mathpu' + 'nct{}\\mathch' + 'oice{\\mkern-' + '3mu}{\\mkern-' + '3mu}{}{}{:}\\' + 'mskip6mu\\rel' + 'ax'), Q('\\boxed', '\\fbox{$\\disp' + 'laystyle{#1}' + '$}'), Q('\\iff', '\\DOTSB\\;\\Lon' + 'gleftrightar' + 'row\\;'), Q('\\implies', '\\DOTSB\\;\\Lon' + 'grightarrow\\' + ';'), Q('\\impliedby', '\\DOTSB\\;\\Lon' + 'gleftarrow\\;'), Q('\\dddot', '{\\overset{\\r' + 'aisebox{-0.1' + 'ex}{\\normals' + 'ize ...}}{#1' + '}}'), Q('\\ddddot', '{\\overset{\\r' + 'aisebox{-0.1' + 'ex}{\\normals' + 'ize ....}}{#' + '1}}');
var Zi = {
  ',': '\\dotsc', '\\not': '\\dotsb', '+': '\\dotsb', '=': '\\dotsb', '<': '\\dotsb', '>': '\\dotsb', '-': '\\dotsb', '*': '\\dotsb', ':': '\\dotsb', '\\DOTSB': '\\dotsb', '\\coprod': '\\dotsb', '\\bigvee': '\\dotsb', '\\bigwedge': '\\dotsb', '\\biguplus': '\\dotsb', '\\bigcap': '\\dotsb', '\\bigcup': '\\dotsb', '\\prod': '\\dotsb', '\\sum': '\\dotsb', '\\bigotimes': '\\dotsb', '\\bigoplus': '\\dotsb', '\\bigodot': '\\dotsb', '\\bigsqcup': '\\dotsb', '\\And': '\\dotsb', '\\longrightarrow': '\\dotsb', '\\Longrightarrow': '\\dotsb', '\\longleftarrow': '\\dotsb', '\\Longleftarrow': '\\dotsb', '\\longleftrightarrow': '\\dotsb', '\\Longleftrightarrow': '\\dotsb', '\\mapsto': '\\dotsb', '\\longmapsto': '\\dotsb', '\\hookrightarrow': '\\dotsb', '\\doteq': '\\dotsb', '\\mathbin': '\\dotsb', '\\mathrel': '\\dotsb', '\\relbar': '\\dotsb', '\\Relbar': '\\dotsb', '\\xrightarrow': '\\dotsb', '\\xleftarrow': '\\dotsb', '\\DOTSI': '\\dotsi', '\\int': '\\dotsi', '\\oint': '\\dotsi', '\\iint': '\\dotsi', '\\iiint': '\\dotsi', '\\iiiint': '\\dotsi', '\\idotsint': '\\dotsi', '\\DOTSX': '\\dotsx'
};
Q('\\dots', function(_0x49e739) {
  var _0x3d779e = '\\dotso', _0x9ad7fb = _0x49e739['expandAfterF' + 'uture']().text;
  return _0x9ad7fb in Zi ? _0x3d779e = Zi[_0x9ad7fb]: (_0x9ad7fb.slice(0, 4) === '\\not' || _0x9ad7fb in j.math && w.contains(['bin', 'rel'], j.math[_0x9ad7fb].group)) && (_0x3d779e = '\\dotsb'), _0x3d779e;
});
var Qi = {
  ')': !0, ']': !0, '\\rbrack': !0, '\\}': !0, '\\rbrace': !0, '\\rangle': !0, '\\rceil': !0, '\\rfloor': !0, '\\rgroup': !0, '\\rmoustache': !0, '\\right': !0, '\\bigr': !0, '\\biggr': !0, '\\Bigr': !0, '\\Biggr': !0, '$': !0, ';': !0, '.': !0, ',': !0
};
Q('\\dotso', function(_0x5d9db3) {
  return _0x5d9db3.future().text in Qi ? '\\ldots\\,': '\\ldots';
}), Q('\\dotsc', function(_0x32fce6) {
  var _0x49e942 = _0x32fce6.future().text;
  return _0x49e942 in Qi && _0x49e942 !== ',' ? '\\ldots\\,': '\\ldots';
}), Q('\\cdots', function(_0x31ecef) {
  var _0x17bd87 = {
    'gVLGw': function(_0x4dd6a3, _0x17f7bc) {
      return _0x4dd6a3 in _0x17f7bc;
    }
  };
  return _0x17bd87.gVLGw(_0x31ecef.future().text, Qi) ? '\\@cdots\\,': '\\@cdots';
}), Q('\\dotsb', '\\cdots'), Q('\\dotsm', '\\cdots'), Q('\\dotsi', '\\!\\cdots'), Q('\\dotsx', '\\ldots\\,'), Q('\\DOTSI', '\\relax'), Q('\\DOTSB', '\\relax'), Q('\\DOTSX', '\\relax'), Q('\\tmspace', '\\TextOrMath{' + '\\kern#1#3}{\\' + 'mskip#1#2}\\r' + 'elax'), Q('\\,', '\\tmspace+{3m' + 'u}{.1667em}'), Q('\\thinspace', '\\,'), Q('\\>', '\\mskip{4mu}'), Q('\\:', '\\tmspace+{4m' + 'u}{.2222em}'), Q('\\medspace', '\\:'), Q('\\;', '\\tmspace+{5m' + 'u}{.2777em}'), Q('\\thickspace', '\\;'), Q('\\!', '\\tmspace-{3m' + 'u}{.1667em}'), Q('\\negthinspac' + 'e', '\\!'), Q('\\negmedspace', '\\tmspace-{4m' + 'u}{.2222em}'), Q('\\negthickspa' + 'ce', '\\tmspace-{5m' + 'u}{.277em}'), Q('\\enspace', '\\kern.5em '), Q('\\enskip', '\\hskip.5em\\r' + 'elax'), Q('\\quad', '\\hskip1em\\re' + 'lax'), Q('\\qquad', '\\hskip2em\\re' + 'lax'), Q('\\tag', '\\@ifstar\\tag' + '@literal\\tag' + '@paren'), Q('\\tag@paren', '\\tag@literal' + '{({#1})}'), Q('\\tag@literal', _0x42b564 => {
  if (_0x42b564.macros.get('\\df@tag')) throw new m('Multiple \\ta' + 'g');
  return '\\gdef\\df@tag' + '{\\text{#1}}';
}), Q('\\bmod', '\\mathchoice{' + '\\mskip1mu}{\\' + 'mskip1mu}{\\m' + 'skip5mu}{\\ms' + 'kip5mu}\\math' + 'bin{\\rm mod}' + '\\mathchoice{' + '\\mskip1mu}{\\' + 'mskip1mu}{\\m' + 'skip5mu}{\\ms' + 'kip5mu}'), Q('\\pod', '\\allowbreak\\' + 'mathchoice{\\' + 'mkern18mu}{\\' + 'mkern8mu}{\\m' + 'kern8mu}{\\mk' + 'ern8mu}(#1)'), Q('\\pmod', '\\pod{{\\rm mo' + 'd}\\mkern6mu#' + '1}'), Q('\\mod', '\\allowbreak\\' + 'mathchoice{\\' + 'mkern18mu}{\\' + 'mkern12mu}{\\' + 'mkern12mu}{\\' + 'mkern12mu}{\\' + 'rm mod}\\,\\,#' + '1'), Q('\\newline', '\\\\\\relax'), Q('\\TeX', '\\textrm{\\htm' + 'l@mathml{T\\k' + 'ern-.1667em\\' + 'raisebox{-.5' + 'ex}{E}\\kern-' + '.125emX}{TeX' + '}}');
var $i = A(Pe['Main-Regular'][84][1] - 0.7 * Pe['Main-Regular'][65][1]);
Q('\\LaTeX', '\\textrm{\\htm' + 'l@mathml{' + ('L\\kern-.36em' + '\\raisebox{' + $i + ('}{\\scriptsty' + 'le A}')) + ('\\kern-.15em\\' + 'TeX}{LaTeX}}')), Q('\\KaTeX', '\\textrm{\\htm' + 'l@mathml{' + ('K\\kern-.17em' + '\\raisebox{' + $i + ('}{\\scriptsty' + 'le A}')) + ('\\kern-.15em\\' + 'TeX}{KaTeX}}')), Q('\\hspace', '\\@ifstar\\@hs' + 'pacer\\@hspac' + 'e'), Q('\\@hspace', '\\hskip #1\\re' + 'lax'), Q('\\@hspacer', '\\rule{0pt}{0' + 'pt}\\hskip #1' + '\\relax'), Q('\\ordinarycol' + 'on', ':'), Q('\\vcentcolon', '\\mathrel{\\ma' + 'thop\\ordinar' + 'ycolon}'), Q('\\dblcolon', '\\html@mathml' + '{\\mathrel{\\v' + 'centcolon\\ma' + 'threl{\\mkern' + '-.9mu}\\vcent' + 'colon}}{\\mat' + 'hop{\\char"22' + '37}}'), Q('\\coloneqq', '\\html@mathml' + '{\\mathrel{\\v' + 'centcolon\\ma' + 'threl{\\mkern' + '-1.2mu}=}}{\\' + 'mathop{\\char' + '"2254}}'), Q('\\Coloneqq', '\\html@mathml' + '{\\mathrel{\\d' + 'blcolon\\math' + 'rel{\\mkern-1' + '.2mu}=}}{\\ma' + 'thop{\\char"2' + '237\\char"3d}' + '}'), Q('\\coloneq', '\\html@mathml' + '{\\mathrel{\\v' + 'centcolon\\ma' + 'threl{\\mkern' + '-1.2mu}\\math' + 'rel{-}}}{\\ma' + 'thop{\\char"3' + 'a\\char"2212}' + '}'), Q('\\Coloneq', '\\html@mathml' + '{\\mathrel{\\d' + 'blcolon\\math' + 'rel{\\mkern-1' + '.2mu}\\mathre' + 'l{-}}}{\\math' + 'op{\\char"223' + '7\\char"2212}' + '}'), Q('\\eqqcolon', '\\html@mathml' + '{\\mathrel{=\\' + 'mathrel{\\mke' + 'rn-1.2mu}\\vc' + 'entcolon}}{\\' + 'mathop{\\char' + '"2255}}'), Q('\\Eqqcolon', '\\html@mathml' + '{\\mathrel{=\\' + 'mathrel{\\mke' + 'rn-1.2mu}\\db' + 'lcolon}}{\\ma' + 'thop{\\char"3' + 'd\\char"2237}' + '}'), Q('\\eqcolon', '\\html@mathml' + '{\\mathrel{\\m' + 'athrel{-}\\ma' + 'threl{\\mkern' + '-1.2mu}\\vcen' + 'tcolon}}{\\ma' + 'thop{\\char"2' + '239}}'), Q('\\Eqcolon', '\\html@mathml' + '{\\mathrel{\\m' + 'athrel{-}\\ma' + 'threl{\\mkern' + '-1.2mu}\\dblc' + 'olon}}{\\math' + 'op{\\char"221' + '2\\char"2237}' + '}'), Q('\\colonapprox', '\\html@mathml' + '{\\mathrel{\\v' + 'centcolon\\ma' + 'threl{\\mkern' + '-1.2mu}\\appr' + 'ox}}{\\mathop' + '{\\char"3a\\ch' + 'ar"2248}}'), Q('\\Colonapprox', '\\html@mathml' + '{\\mathrel{\\d' + 'blcolon\\math' + 'rel{\\mkern-1' + '.2mu}\\approx' + '}}{\\mathop{\\' + 'char"2237\\ch' + 'ar"2248}}'), Q('\\colonsim', '\\html@mathml' + '{\\mathrel{\\v' + 'centcolon\\ma' + 'threl{\\mkern' + '-1.2mu}\\sim}' + '}{\\mathop{\\c' + 'har"3a\\char"' + '223c}}'), Q('\\Colonsim', '\\html@mathml' + '{\\mathrel{\\d' + 'blcolon\\math' + 'rel{\\mkern-1' + '.2mu}\\sim}}{' + '\\mathop{\\cha' + 'r"2237\\char"' + '223c}}'), Q('∷', '\\dblcolon'), Q('∹', '\\eqcolon'), Q('≔', '\\coloneqq'), Q('≕', '\\eqqcolon'), Q('⩴', '\\Coloneqq'), Q('\\ratio', '\\vcentcolon'), Q('\\coloncolon', '\\dblcolon'), Q('\\colonequals', '\\coloneqq'), Q('\\coloncolone' + 'quals', '\\Coloneqq'), Q('\\equalscolon', '\\eqqcolon'), Q('\\equalscolon' + 'colon', '\\Eqqcolon'), Q('\\colonminus', '\\coloneq'), Q('\\coloncolonm' + 'inus', '\\Coloneq'), Q('\\minuscolon', '\\eqcolon'), Q('\\minuscolonc' + 'olon', '\\Eqcolon'), Q('\\coloncolona' + 'pprox', '\\Colonapprox'), Q('\\coloncolons' + 'im', '\\Colonsim'), Q('\\simcolon', '\\mathrel{\\si' + 'm\\mathrel{\\m' + 'kern-1.2mu}\\' + 'vcentcolon}'), Q('\\simcoloncol' + 'on', '\\mathrel{\\si' + 'm\\mathrel{\\m' + 'kern-1.2mu}\\' + 'dblcolon}'), Q('\\approxcolon', '\\mathrel{\\ap' + 'prox\\mathrel' + '{\\mkern-1.2m' + 'u}\\vcentcolo' + 'n}'), Q('\\approxcolon' + 'colon', '\\mathrel{\\ap' + 'prox\\mathrel' + '{\\mkern-1.2m' + 'u}\\dblcolon}'), Q('\\notni', '\\html@mathml' + '{\\not\\ni}{\\m' + 'athrel{\\char' + '`∌}}'), Q('\\limsup', '\\DOTSB\\opera' + 'torname*{lim' + '\\,sup}'), Q('\\liminf', '\\DOTSB\\opera' + 'torname*{lim' + '\\,inf}'), Q('\\injlim', '\\DOTSB\\opera' + 'torname*{inj' + '\\,lim}'), Q('\\projlim', '\\DOTSB\\opera' + 'torname*{pro' + 'j\\,lim}'), Q('\\varlimsup', '\\DOTSB\\opera' + 'torname*{\\ov' + 'erline{lim}}'), Q('\\varliminf', '\\DOTSB\\opera' + 'torname*{\\un' + 'derline{lim}' + '}'), Q('\\varinjlim', '\\DOTSB\\opera' + 'torname*{\\un' + 'derrightarro' + 'w{lim}}'), Q('\\varprojlim', '\\DOTSB\\opera' + 'torname*{\\un' + 'derleftarrow' + '{lim}}'), Q('\\gvertneqq', '\\html@mathml' + '{\\@gvertneqq' + '}{≩}'), Q('\\lvertneqq', '\\html@mathml' + '{\\@lvertneqq' + '}{≨}'), Q('\\ngeqq', '\\html@mathml' + '{\\@ngeqq}{≱}'), Q('\\ngeqslant', '\\html@mathml' + '{\\@ngeqslant' + '}{≱}'), Q('\\nleqq', '\\html@mathml' + '{\\@nleqq}{≰}'), Q('\\nleqslant', '\\html@mathml' + '{\\@nleqslant' + '}{≰}'), Q('\\nshortmid', '\\html@mathml' + '{\\@nshortmid' + '}{∤}'), Q('\\nshortparal' + 'lel', '\\html@mathml' + '{\\@nshortpar' + 'allel}{∦}'), Q('\\nsubseteqq', '\\html@mathml' + '{\\@nsubseteq' + 'q}{⊈}'), Q('\\nsupseteqq', '\\html@mathml' + '{\\@nsupseteq' + 'q}{⊉}'), Q('\\varsubsetne' + 'q', '\\html@mathml' + '{\\@varsubset' + 'neq}{⊊}'), Q('\\varsubsetne' + 'qq', '\\html@mathml' + '{\\@varsubset' + 'neqq}{⫋}'), Q('\\varsupsetne' + 'q', '\\html@mathml' + '{\\@varsupset' + 'neq}{⊋}'), Q('\\varsupsetne' + 'qq', '\\html@mathml' + '{\\@varsupset' + 'neqq}{⫌}'), Q('\\imath', '\\html@mathml' + '{\\@imath}{ı}'), Q('\\jmath', '\\html@mathml' + '{\\@jmath}{ȷ}'), Q('\\llbracket', '\\html@mathml' + '{\\mathopen{[' + '\\mkern-3.2mu' + '[}}{\\mathope' + 'n{\\char`⟦}}'), Q('\\rrbracket', '\\html@mathml' + '{\\mathclose{' + ']\\mkern-3.2m' + 'u]}}{\\mathcl' + 'ose{\\char`⟧}' + '}'), Q('⟦', '\\llbracket'), Q('⟧', '\\rrbracket'), Q('\\lBrace', '\\html@mathml' + '{\\mathopen{\\' + '{\\mkern-3.2m' + 'u[}}{\\mathop' + 'en{\\char`⦃}}'), Q('\\rBrace', '\\html@mathml' + '{\\mathclose{' + ']\\mkern-3.2m' + 'u\\}}}{\\mathc' + 'lose{\\char`⦄' + '}}'), Q('⦃', '\\lBrace'), Q('⦄', '\\rBrace'), Q('\\minuso', '\\mathbin{\\ht' + 'ml@mathml{{\\' + 'mathrlap{\\ma' + 'thchoice{\\ke' + 'rn{0.145em}}' + '{\\kern{0.145' + 'em}}{\\kern{0' + '.1015em}}{\\k' + 'ern{0.0725em' + '}}\\circ}{-}}' + '}{\\char`⦵}}'), Q('⦵', '\\minuso'), Q('\\darr', '\\downarrow'), Q('\\dArr', '\\Downarrow'), Q('\\Darr', '\\Downarrow'), Q('\\lang', '\\langle'), Q('\\rang', '\\rangle'), Q('\\uarr', '\\uparrow'), Q('\\uArr', '\\Uparrow'), Q('\\Uarr', '\\Uparrow'), Q('\\N', '\\mathbb{N}'), Q('\\R', '\\mathbb{R}'), Q('\\Z', '\\mathbb{Z}'), Q('\\alef', '\\aleph'), Q('\\alefsym', '\\aleph'), Q('\\Alpha', '\\mathrm{A}'), Q('\\Beta', '\\mathrm{B}'), Q('\\bull', '\\bullet'), Q('\\Chi', '\\mathrm{X}'), Q('\\clubs', '\\clubsuit'), Q('\\cnums', '\\mathbb{C}'), Q('\\Complex', '\\mathbb{C}'), Q('\\Dagger', '\\ddagger'), Q('\\diamonds', '\\diamondsuit'), Q('\\empty', '\\emptyset'), Q('\\Epsilon', '\\mathrm{E}'), Q('\\Eta', '\\mathrm{H}'), Q('\\exist', '\\exists'), Q('\\harr', '\\leftrightar' + 'row'), Q('\\hArr', '\\Leftrightar' + 'row'), Q('\\Harr', '\\Leftrightar' + 'row'), Q('\\hearts', '\\heartsuit'), Q('\\image', '\\Im'), Q('\\infin', '\\infty'), Q('\\Iota', '\\mathrm{I}'), Q('\\isin', '\\in'), Q('\\Kappa', '\\mathrm{K}'), Q('\\larr', '\\leftarrow'), Q('\\lArr', '\\Leftarrow'), Q('\\Larr', '\\Leftarrow'), Q('\\lrarr', '\\leftrightar' + 'row'), Q('\\lrArr', '\\Leftrightar' + 'row'), Q('\\Lrarr', '\\Leftrightar' + 'row'), Q('\\Mu', '\\mathrm{M}'), Q('\\natnums', '\\mathbb{N}'), Q('\\Nu', '\\mathrm{N}'), Q('\\Omicron', '\\mathrm{O}'), Q('\\plusmn', '\\pm'), Q('\\rarr', '\\rightarrow'), Q('\\rArr', '\\Rightarrow'), Q('\\Rarr', '\\Rightarrow'), Q('\\real', '\\Re'), Q('\\reals', '\\mathbb{R}'), Q('\\Reals', '\\mathbb{R}'), Q('\\Rho', '\\mathrm{P}'), Q('\\sdot', '\\cdot'), Q('\\sect', '\\S'), Q('\\spades', '\\spadesuit'), Q('\\sub', '\\subset'), Q('\\sube', '\\subseteq'), Q('\\supe', '\\supseteq'), Q('\\Tau', '\\mathrm{T}'), Q('\\thetasym', '\\vartheta'), Q('\\weierp', '\\wp'), Q('\\Zeta', '\\mathrm{Z}'), Q('\\argmin', '\\DOTSB\\opera' + 'torname*{arg' + '\\,min}'), Q('\\argmax', '\\DOTSB\\opera' + 'torname*{arg' + '\\,max}'), Q('\\plim', '\\DOTSB\\matho' + 'p{\\operatorn' + 'ame{plim}}\\l' + 'imits'), Q('\\bra', '\\mathinner{\\' + 'langle{#1}|}'), Q('\\ket', '\\mathinner{|' + '{#1}\\rangle}'), Q('\\braket', '\\mathinner{\\' + 'langle{#1}\\r' + 'angle}'), Q('\\Bra', '\\left\\langle' + '#1\\right|'), Q('\\Ket', '\\left|#1\\rig' + 'ht\\rangle');
var ea = _0x71d90 => _0x5a1cd6 => {
  var _0x41391d = _0x5a1cd6.consumeArg().tokens, _0x196d67 = _0x5a1cd6.consumeArg().tokens, _0x59b254 = _0x5a1cd6.consumeArg().tokens, _0x281a5a = _0x5a1cd6.consumeArg().tokens, _0x1e7ec5 = _0x5a1cd6.macros.get('|'), _0x37f58e = _0x5a1cd6.macros.get('\\|');
  _0x5a1cd6.macros.beginGroup();
  var _0x2497eb = _0x2243e3 => _0x1d140e => {
    _0x71d90 && (_0x1d140e.macros.set('|', _0x1e7ec5), _0x59b254.length && _0x1d140e.macros.set('\\|', _0x37f58e));
    var _0x24b61b = _0x2243e3;
    return!_0x2243e3 && _0x59b254.length && _0x1d140e.future().text === '|' && (_0x1d140e.popToken(), _0x24b61b = !0), {
      'tokens': _0x24b61b ? _0x59b254: _0x196d67, 'numArgs': 0
    };
  };
  _0x5a1cd6.macros.set('|', _0x2497eb(!1)), _0x59b254.length && _0x5a1cd6.macros.set('\\|', _0x2497eb(!0));
  var _0x89f62d = _0x5a1cd6.consumeArg().tokens, _0x590776 = _0x5a1cd6.expandTokens([..._0x281a5a, ..._0x89f62d, ..._0x41391d]);
  return _0x5a1cd6.macros.endGroup(), {
    'tokens': _0x590776.reverse(), 'numArgs': 0
  };
};
Q('\\bra@ket', ea(!1)), Q('\\bra@set', ea(!0)), Q('\\Braket', '\\bra@ket{\\le' + 'ft\\langle}{\\' + ',\\middle\\ver' + 't\\,}{\\,\\midd' + 'le\\vert\\,}{\\' + 'right\\rangle' + '}'), Q('\\Set', '\\bra@set{\\le' + 'ft\\{\\:}{\\;\\m' + 'iddle\\vert\\;' + '}{\\;\\middle\\' + 'Vert\\;}{\\:\\r' + 'ight\\}}'), Q('\\set', '\\bra@set{\\{\\' + ',}{\\mid}{}{\\' + ',\\}}'), Q('\\angln', '{\\angl n}'), Q('\\blue', '\\textcolor{#' + '#6495ed}{#1}'), Q('\\orange', '\\textcolor{#' + '#ffa500}{#1}'), Q('\\pink', '\\textcolor{#' + '#ff00af}{#1}'), Q('\\red', '\\textcolor{#' + '#df0030}{#1}'), Q('\\green', '\\textcolor{#' + '#28ae7b}{#1}'), Q('\\gray', '\\textcolor{g' + 'ray}{#1}'), Q('\\purple', '\\textcolor{#' + '#9d38bd}{#1}'), Q('\\blueA', '\\textcolor{#' + '#ccfaff}{#1}'), Q('\\blueB', '\\textcolor{#' + '#80f6ff}{#1}'), Q('\\blueC', '\\textcolor{#' + '#63d9ea}{#1}'), Q('\\blueD', '\\textcolor{#' + '#11accd}{#1}'), Q('\\blueE', '\\textcolor{#' + '#0c7f99}{#1}'), Q('\\tealA', '\\textcolor{#' + '#94fff5}{#1}'), Q('\\tealB', '\\textcolor{#' + '#26edd5}{#1}'), Q('\\tealC', '\\textcolor{#' + '#01d1c1}{#1}'), Q('\\tealD', '\\textcolor{#' + '#01a995}{#1}'), Q('\\tealE', '\\textcolor{#' + '#208170}{#1}'), Q('\\greenA', '\\textcolor{#' + '#b6ffb0}{#1}'), Q('\\greenB', '\\textcolor{#' + '#8af281}{#1}'), Q('\\greenC', '\\textcolor{#' + '#74cf70}{#1}'), Q('\\greenD', '\\textcolor{#' + '#1fab54}{#1}'), Q('\\greenE', '\\textcolor{#' + '#0d923f}{#1}'), Q('\\goldA', '\\textcolor{#' + '#ffd0a9}{#1}'), Q('\\goldB', '\\textcolor{#' + '#ffbb71}{#1}'), Q('\\goldC', '\\textcolor{#' + '#ff9c39}{#1}'), Q('\\goldD', '\\textcolor{#' + '#e07d10}{#1}'), Q('\\goldE', '\\textcolor{#' + '#a75a05}{#1}'), Q('\\redA', '\\textcolor{#' + '#fca9a9}{#1}'), Q('\\redB', '\\textcolor{#' + '#ff8482}{#1}'), Q('\\redC', '\\textcolor{#' + '#f9685d}{#1}'), Q('\\redD', '\\textcolor{#' + '#e84d39}{#1}'), Q('\\redE', '\\textcolor{#' + '#bc2612}{#1}'), Q('\\maroonA', '\\textcolor{#' + '#ffbde0}{#1}'), Q('\\maroonB', '\\textcolor{#' + '#ff92c6}{#1}'), Q('\\maroonC', '\\textcolor{#' + '#ed5fa6}{#1}'), Q('\\maroonD', '\\textcolor{#' + '#ca337c}{#1}'), Q('\\maroonE', '\\textcolor{#' + '#9e034e}{#1}'), Q('\\purpleA', '\\textcolor{#' + '#ddd7ff}{#1}'), Q('\\purpleB', '\\textcolor{#' + '#c6b9fc}{#1}'), Q('\\purpleC', '\\textcolor{#' + '#aa87ff}{#1}'), Q('\\purpleD', '\\textcolor{#' + '#7854ab}{#1}'), Q('\\purpleE', '\\textcolor{#' + '#543b78}{#1}'), Q('\\mintA', '\\textcolor{#' + '#f5f9e8}{#1}'), Q('\\mintB', '\\textcolor{#' + '#edf2df}{#1}'), Q('\\mintC', '\\textcolor{#' + '#e0e5cc}{#1}'), Q('\\grayA', '\\textcolor{#' + '#f6f7f7}{#1}'), Q('\\grayB', '\\textcolor{#' + '#f0f1f2}{#1}'), Q('\\grayC', '\\textcolor{#' + '#e3e5e6}{#1}'), Q('\\grayD', '\\textcolor{#' + '#d6d8da}{#1}'), Q('\\grayE', '\\textcolor{#' + '#babec2}{#1}'), Q('\\grayF', '\\textcolor{#' + '#888d93}{#1}'), Q('\\grayG', '\\textcolor{#' + '#626569}{#1}'), Q('\\grayH', '\\textcolor{#' + '#3b3e40}{#1}'), Q('\\grayI', '\\textcolor{#' + '#21242c}{#1}'), Q('\\kaBlue', '\\textcolor{#' + '#314453}{#1}'), Q('\\kaGreen', '\\textcolor{#' + '#71B307}{#1}');
var ta = {
  '^': !0, '_': !0, '\\limits': !0, '\\nolimits': !0
}, na = class {
  constructor(_0x362561, _0x28e6af, _0x3053d1) {
    this['settings'] = void 0, this['expansionCou' + 'nt'] = void 0, this['lexer'] = void 0, this['macros'] = void 0, this['stack'] = void 0, this['mode'] = void 0, this['settings'] = _0x28e6af, this['expansionCou' + 'nt'] = 0, this['feed'](_0x362561), this['macros'] = new qi(Ji, _0x28e6af.macros), this['mode'] = _0x3053d1, this['stack'] = [];
  }
  ['feed'](_0x35fb71) {
    this['lexer'] = new Ki(_0x35fb71, this['settings']);
  }
  ['switchMode'](_0x132b3f) {
    this['mode'] = _0x132b3f;
  }
  ['beginGroup']() {
    this['macros'].beginGroup();
  }
  ['endGroup']() {
    this['macros'].endGroup();
  }
  ['endGroups']() {
    this['macros'].endGroups();
  }
  ['future']() {
    var _0x5ad680 = {
      'QYbEX': function(_0x34cf7d, _0x6f3672) {
        return _0x34cf7d - _0x6f3672;
      }
    };
    return this['stack'].length === 0 && this['pushToken'](this['lexer'].lex()), this['stack'][_0x5ad680.QYbEX(this['stack'].length, 1)];
  }
  ['popToken']() {
    return this['future'](), this['stack'].pop();
  }
  ['pushToken'](_0x1330c1) {
    this['stack'].push(_0x1330c1);
  }
  ['pushTokens'](_0x290455) {
    this['stack'].push(..._0x290455);
  }
  ['scanArgument'](_0x864bf4) {
    var _0x14a2cf, _0x1df7bb, _0x38a1ba;
    if (_0x864bf4) {
      if (this['consumeSpace' + 's'](), this['future']().text !== '[') return null;
      _0x14a2cf = this['popToken'](), {
        tokens: _0x38a1ba, end: _0x1df7bb
      }
      = this['consumeArg']([']']);
    } else({
      tokens: _0x38a1ba, start: _0x14a2cf, end: _0x1df7bb
    }
    = this['consumeArg']());
    return this['pushToken'](new p('EOF', _0x1df7bb.loc)), this['pushTokens'](_0x38a1ba), _0x14a2cf.range(_0x1df7bb, '');
  }
  ['consumeSpace' + 's']() {
    var _0x11325c = {
      'XucUD': function(_0x5a6f56, _0x565141) {
        return _0x5a6f56 === _0x565141;
      }
    };
    for (; _0x11325c.XucUD(this['future']().text, ' '); ) this['stack'].pop();
  }
  ['consumeArg'](_0x3fe27c) {
    var _0x2819f1 = {
      'FLFgC': function(_0x4678d2, _0x448d41) {
        return _0x4678d2 === _0x448d41;
      }, 'Raqgi': function(_0x490c60, _0x240988) {
        return _0x490c60 === _0x240988;
      }, 'WvYjC': function(_0x19d3d4, _0x2f0dc9) {
        return _0x19d3d4 === _0x2f0dc9;
      }
    }, _0x30c00a = [], _0x51f5db = _0x3fe27c && _0x3fe27c.length > 0;
    _0x51f5db || this['consumeSpace' + 's']();
    var _0x91d94d = this['future'](), _0x33a009, _0x320c95 = 0, _0x2d60a5 = 0;
    do {
      if (_0x33a009 = this['popToken'](), _0x30c00a.push(_0x33a009), _0x2819f1.FLFgC(_0x33a009.text, '{'))++_0x320c95;
      else {
        if (_0x33a009.text === '}') {
          if (--_0x320c95, _0x320c95 === -1) throw new m('Extra }', _0x33a009);
        } else {
          if (_0x33a009.text === 'EOF') throw new m('Unexpected e' + 'nd of input ' + 'in a macro a' + 'rgument, exp' + 'ected \'' + (_0x3fe27c && _0x51f5db ? _0x3fe27c[_0x2d60a5]: '}') + '\'', _0x33a009);
        }
      }
      if (_0x3fe27c && _0x51f5db) {
        if ((_0x320c95 === 0 || _0x2819f1.FLFgC(_0x320c95, 1) && _0x3fe27c[_0x2d60a5] === '{') && _0x2819f1.Raqgi(_0x33a009.text, _0x3fe27c[_0x2d60a5])) {
          if (++_0x2d60a5, _0x2819f1.WvYjC(_0x2d60a5, _0x3fe27c.length)) {
            _0x30c00a.splice(-_0x2d60a5, _0x2d60a5);
            break;
          }
        } else _0x2d60a5 = 0;
      }
    } while (_0x320c95 !== 0 || _0x51f5db);
    return _0x91d94d.text === '{' && _0x30c00a[_0x30c00a.length - 1].text === '}' && (_0x30c00a.pop(), _0x30c00a.shift()), _0x30c00a.reverse(), {
      'tokens': _0x30c00a, 'start': _0x91d94d, 'end': _0x33a009
    };
  }
  ['consumeArgs'](_0x50ec16, _0x3a6e7f) {
    var _0x4e9972 = {
      'sdNjl': function(_0x4ac574, _0x1e35db) {
        return _0x4ac574 !== _0x1e35db;
      }
    };
    if (_0x3a6e7f) {
      if (_0x3a6e7f.length !== _0x50ec16 + 1) throw new m('The length o' + 'f delimiters' + ' doesn\'t mat' + 'ch the numbe' + 'r of args!');
      for (var _0x3a0b8f = _0x3a6e7f[0], _0x7ee92b = 0; _0x7ee92b < _0x3a0b8f.length; _0x7ee92b++) {
        var _0x1b17db = this['popToken']();
        if (_0x4e9972.sdNjl(_0x3a0b8f[_0x7ee92b], _0x1b17db.text)) throw new m('Use of the m' + 'acro doesn\'t' + ' match its d' + 'efinition', _0x1b17db);
      }
    }
    for (var _0x4dcf62 = [], _0x1bab56 = 0; _0x1bab56 < _0x50ec16; _0x1bab56++) _0x4dcf62.push(this['consumeArg'](_0x3a6e7f && _0x3a6e7f[_0x1bab56 + 1]).tokens);
    return _0x4dcf62;
  }
  ['countExpansi' + 'on'](_0x261a2b) {
    if (this['expansionCou' + 'nt'] += _0x261a2b, this['expansionCou' + 'nt'] > this['settings'].maxExpand) throw new m('Too many exp' + 'ansions: inf' + 'inite loop o' + 'r need to in' + 'crease maxEx' + 'pand setting');
  }
  ['expandOnce'](_0x4649a4) {
    var _0x39395a = {
      'CiotN': '2|0|5|1|3|4', 'fOqid': function(_0x8ef3f3, _0x364547) {
        return _0x8ef3f3 + _0x364547;
      }, 'qrsXy': function(_0x2822ab, _0x262332) {
        return _0x2822ab - _0x262332;
      }, 'sHfBF': function(_0x2a3a48, _0x6490e5) {
        return _0x2a3a48 + _0x6490e5;
      }
    }, _0x4718b9 = _0x39395a.CiotN.split('|'), _0x3caa6d = 0;
    while (true) {
      switch (_0x4718b9[_0x3caa6d++]) {
        case '0': if (_0x27af1b == null || _0x4649a4 && _0x27af1b.unexpandable) {
          if (_0x4649a4 && _0x27af1b == null && _0x4bcc99[0] === '\\' && !this['isDefined'](_0x4bcc99)) throw new m(_0x39395a.fOqid('Undefined co' + 'ntrol sequen' + 'ce: ', _0x4bcc99));
          return this['pushToken'](_0x2abd19), !1;
        }
        continue;
        case '1': var _0x3e1b71 = _0x27af1b.tokens, _0x8f0543 = this['consumeArgs'](_0x27af1b.numArgs, _0x27af1b.delimiters);
        continue;
        case '2': var _0x2abd19 = this['popToken'](), _0x4bcc99 = _0x2abd19.text, _0x27af1b = _0x2abd19.noexpand ? null: this['_getExpansio' + 'n'](_0x4bcc99);
        continue;
        case '3': if (_0x27af1b.numArgs) {
          _0x3e1b71 = _0x3e1b71.slice();
          for (var _0x2dffe3 = _0x39395a.qrsXy(_0x3e1b71.length, 1); _0x2dffe3 >= 0; --_0x2dffe3) {
            var _0x4e5000 = _0x3e1b71[_0x2dffe3];
            if (_0x4e5000.text === '#') {
              if (_0x2dffe3 === 0) throw new m('Incomplete p' + 'laceholder a' + 't end of mac' + 'ro body', _0x4e5000);
              if (_0x4e5000 = _0x3e1b71[--_0x2dffe3], _0x4e5000.text === '#') _0x3e1b71.splice(_0x39395a.sHfBF(_0x2dffe3, 1), 1);
              else {
                if (/^[1-9]$/['test'](_0x4e5000.text)) _0x3e1b71.splice(_0x2dffe3, 2, ..._0x8f0543[_0x4e5000.text - 1]);
                else throw new m('Not a valid ' + 'argument num' + 'ber', _0x4e5000);
              }
            }
          }
        }
        continue;
        case '4': return this['pushTokens'](_0x3e1b71), _0x3e1b71.length;
        case '5': this['countExpansi' + 'on'](1);
        continue;
      }
      break;
    }
  }
  ['expandAfterF' + 'uture']() {
    return this['expandOnce'](), this['future']();
  }
  ['expandNextTo' + 'ken']() {
    var _0x38ae2e = {
      'tGjCz': function(_0x2f914f, _0x411157) {
        return _0x2f914f === _0x411157;
      }
    };
    for (; ; ) if (_0x38ae2e.tGjCz(this['expandOnce'](), !1)) {
      var _0x3e633f = this['stack'].pop();
      return _0x3e633f.treatAsRelax && (_0x3e633f.text = '\\relax'), _0x3e633f;
    }
    throw Error();
  }
  ['expandMacro'](_0x367198) {
    return this['macros'].has(_0x367198) ? this['expandTokens']([new p(_0x367198)]): void 0;
  }
  ['expandTokens'](_0x3372bc) {
    var _0x2a951c = [], _0x9aa5a8 = this['stack'].length;
    for (this['pushTokens'](_0x3372bc); this['stack'].length > _0x9aa5a8; ) if (this['expandOnce'](!0) === !1) {
      var _0x32b2df = this['stack'].pop();
      _0x32b2df.treatAsRelax &&= (_0x32b2df.noexpand = !1, !1), _0x2a951c.push(_0x32b2df);
    }
    return this['countExpansi' + 'on'](_0x2a951c.length), _0x2a951c;
  }
  ['expandMacroA' + 'sText'](_0xffd23d) {
    var _0xc10c87 = this['expandMacro'](_0xffd23d);
    return _0xc10c87 && _0xc10c87.map(_0x542c13 => _0x542c13.text).join('');
  }
  ['_getExpansio' + 'n'](_0xe7844f) {
    var _0x1d0205 = {
      'caiqw': function(_0x2a388c, _0x540ef3) {
        return _0x2a388c == _0x540ef3;
      }, 'KIoUG': function(_0x247549, _0x536608) {
        return _0x247549 + _0x536608;
      }, 'Wkfal': function(_0x245ca2, _0xc76e6d) {
        return _0x245ca2 !== _0xc76e6d;
      }
    }, _0x423e9c = this['macros'].get(_0xe7844f);
    if (_0x423e9c == null) return _0x423e9c;
    if (_0xe7844f.length === 1) {
      var _0x3cd625 = this['lexer'].catcodes[_0xe7844f];
      if (_0x3cd625 != null && _0x3cd625 !== 13) return;
    }
    var _0x57ea11 = _0x1d0205.caiqw(typeof _0x423e9c, 'function') ? _0x423e9c(this): _0x423e9c;
    if (typeof _0x57ea11 == 'string') {
      var _0x3948de = 0;
      if (_0x57ea11.indexOf('#') !== -1) {
        for (var _0x40ba74 = _0x57ea11.replace(/##/g, ''); _0x40ba74.indexOf('#' + _0x1d0205.KIoUG(_0x3948de, 1)) !== -1; )++_0x3948de;
      }
      for (var _0x307a75 = new Ki(_0x57ea11, this['settings']), _0x167a04 = [], _0x2082e9 = _0x307a75.lex(); _0x1d0205.Wkfal(_0x2082e9.text, 'EOF'); ) _0x167a04.push(_0x2082e9), _0x2082e9 = _0x307a75.lex();
      return _0x167a04.reverse(), {
        'tokens': _0x167a04, 'numArgs': _0x3948de
      };
    }
    return _0x57ea11;
  }
  ['isDefined'](_0x2318ca) {
    return this['macros'].has(_0x2318ca) || Li['hasOwnProper' + 'ty'](_0x2318ca) || j.math['hasOwnProper' + 'ty'](_0x2318ca) || j.text['hasOwnProper' + 'ty'](_0x2318ca) || ta['hasOwnProper' + 'ty'](_0x2318ca);
  }
  ['isExpandable'](_0x1f82a5) {
    var _0x276870 = this['macros'].get(_0x1f82a5);
    return _0x276870 == null ? Li['hasOwnProper' + 'ty'](_0x1f82a5) && !Li[_0x1f82a5].primitive: typeof _0x276870 == 'string' || typeof _0x276870 == 'function' || !_0x276870.unexpandable;
  }
}, ra = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, ia = Object.freeze({
  '₊': '+', '₋': '-', '₌': '=', '₍': '(', '₎': ')', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o', 'ₚ': 'p', 'ᵣ': 'r', 'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x', 'ᵦ': 'β', 'ᵧ': 'γ', 'ᵨ': 'ρ', 'ᵩ': 'ϕ', 'ᵪ': 'χ', '⁺': '+', '⁻': '-', '⁼': '=', '⁽': '(', '⁾': ')', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ᴬ': 'A', 'ᴮ': 'B', 'ᴰ': 'D', 'ᴱ': 'E', 'ᴳ': 'G', 'ᴴ': 'H', 'ᴵ': 'I', 'ᴶ': 'J', 'ᴷ': 'K', 'ᴸ': 'L', 'ᴹ': 'M', 'ᴺ': 'N', 'ᴼ': 'O', 'ᴾ': 'P', 'ᴿ': 'R', 'ᵀ': 'T', 'ᵁ': 'U', 'ⱽ': 'V', 'ᵂ': 'W', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g', 'ʰ': 'h', 'ⁱ': 'i', 'ʲ': 'j', 'ᵏ': 'k', 'ˡ': 'l', 'ᵐ': 'm', 'ⁿ': 'n', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵗ': 't', 'ᵘ': 'u', 'ᵛ': 'v', 'ʷ': 'w', 'ˣ': 'x', 'ʸ': 'y', 'ᶻ': 'z', 'ᵝ': 'β', 'ᵞ': 'γ', 'ᵟ': 'δ', 'ᵠ': 'ϕ', 'ᵡ': 'χ', 'ᶿ': 'θ'
}), aa = {
  '́': {
    'text': '\\\'', 'math': '\\acute'
  }, '̀': {
    'text': '\\`', 'math': '\\grave'
  }, '̈': {
    'text': '\\"', 'math': '\\ddot'
  }, '̃': {
    'text': '\\~', 'math': '\\tilde'
  }, '̄': {
    'text': '\\=', 'math': '\\bar'
  }, '̆': {
    'text': '\\u', 'math': '\\breve'
  }, '̌': {
    'text': '\\v', 'math': '\\check'
  }, '̂': {
    'text': '\\^', 'math': '\\hat'
  }, '̇': {
    'text': '\\.', 'math': '\\dot'
  }, '̊': {
    'text': '\\r', 'math': '\\mathring'
  }, '̋': {
    'text': '\\H'
  }, '̧': {
    'text': '\\c'
  }
}, oa = {
  'á': 'á', 'à': 'à', 'ä': 'ä', 'ǟ': 'ǟ', 'ã': 'ã', 'ā': 'ā', 'ă': 'ă', 'ắ': 'ắ', 'ằ': 'ằ', 'ẵ': 'ẵ', 'ǎ': 'ǎ', 'â': 'â', 'ấ': 'ấ', 'ầ': 'ầ', 'ẫ': 'ẫ', 'ȧ': 'ȧ', 'ǡ': 'ǡ', 'å': 'å', 'ǻ': 'ǻ', 'ḃ': 'ḃ', 'ć': 'ć', 'ḉ': 'ḉ', 'č': 'č', 'ĉ': 'ĉ', 'ċ': 'ċ', 'ç': 'ç', 'ď': 'ď', 'ḋ': 'ḋ', 'ḑ': 'ḑ', 'é': 'é', 'è': 'è', 'ë': 'ë', 'ẽ': 'ẽ', 'ē': 'ē', 'ḗ': 'ḗ', 'ḕ': 'ḕ', 'ĕ': 'ĕ', 'ḝ': 'ḝ', 'ě': 'ě', 'ê': 'ê', 'ế': 'ế', 'ề': 'ề', 'ễ': 'ễ', 'ė': 'ė', 'ȩ': 'ȩ', 'ḟ': 'ḟ', 'ǵ': 'ǵ', 'ḡ': 'ḡ', 'ğ': 'ğ', 'ǧ': 'ǧ', 'ĝ': 'ĝ', 'ġ': 'ġ', 'ģ': 'ģ', 'ḧ': 'ḧ', 'ȟ': 'ȟ', 'ĥ': 'ĥ', 'ḣ': 'ḣ', 'ḩ': 'ḩ', 'í': 'í', 'ì': 'ì', 'ï': 'ï', 'ḯ': 'ḯ', 'ĩ': 'ĩ', 'ī': 'ī', 'ĭ': 'ĭ', 'ǐ': 'ǐ', 'î': 'î', 'ǰ': 'ǰ', 'ĵ': 'ĵ', 'ḱ': 'ḱ', 'ǩ': 'ǩ', 'ķ': 'ķ', 'ĺ': 'ĺ', 'ľ': 'ľ', 'ļ': 'ļ', 'ḿ': 'ḿ', 'ṁ': 'ṁ', 'ń': 'ń', 'ǹ': 'ǹ', 'ñ': 'ñ', 'ň': 'ň', 'ṅ': 'ṅ', 'ņ': 'ņ', 'ó': 'ó', 'ò': 'ò', 'ö': 'ö', 'ȫ': 'ȫ', 'õ': 'õ', 'ṍ': 'ṍ', 'ṏ': 'ṏ', 'ȭ': 'ȭ', 'ō': 'ō', 'ṓ': 'ṓ', 'ṑ': 'ṑ', 'ŏ': 'ŏ', 'ǒ': 'ǒ', 'ô': 'ô', 'ố': 'ố', 'ồ': 'ồ', 'ỗ': 'ỗ', 'ȯ': 'ȯ', 'ȱ': 'ȱ', 'ő': 'ő', 'ṕ': 'ṕ', 'ṗ': 'ṗ', 'ŕ': 'ŕ', 'ř': 'ř', 'ṙ': 'ṙ', 'ŗ': 'ŗ', 'ś': 'ś', 'ṥ': 'ṥ', 'š': 'š', 'ṧ': 'ṧ', 'ŝ': 'ŝ', 'ṡ': 'ṡ', 'ş': 'ş', 'ẗ': 'ẗ', 'ť': 'ť', 'ṫ': 'ṫ', 'ţ': 'ţ', 'ú': 'ú', 'ù': 'ù', 'ü': 'ü', 'ǘ': 'ǘ', 'ǜ': 'ǜ', 'ǖ': 'ǖ', 'ǚ': 'ǚ', 'ũ': 'ũ', 'ṹ': 'ṹ', 'ū': 'ū', 'ṻ': 'ṻ', 'ŭ': 'ŭ', 'ǔ': 'ǔ', 'û': 'û', 'ů': 'ů', 'ű': 'ű', 'ṽ': 'ṽ', 'ẃ': 'ẃ', 'ẁ': 'ẁ', 'ẅ': 'ẅ', 'ŵ': 'ŵ', 'ẇ': 'ẇ', 'ẘ': 'ẘ', 'ẍ': 'ẍ', 'ẋ': 'ẋ', 'ý': 'ý', 'ỳ': 'ỳ', 'ÿ': 'ÿ', 'ỹ': 'ỹ', 'ȳ': 'ȳ', 'ŷ': 'ŷ', 'ẏ': 'ẏ', 'ẙ': 'ẙ', 'ź': 'ź', 'ž': 'ž', 'ẑ': 'ẑ', 'ż': 'ż', 'Á': 'Á', 'À': 'À', 'Ä': 'Ä', 'Ǟ': 'Ǟ', 'Ã': 'Ã', 'Ā': 'Ā', 'Ă': 'Ă', 'Ắ': 'Ắ', 'Ằ': 'Ằ', 'Ẵ': 'Ẵ', 'Ǎ': 'Ǎ', 'Â': 'Â', 'Ấ': 'Ấ', 'Ầ': 'Ầ', 'Ẫ': 'Ẫ', 'Ȧ': 'Ȧ', 'Ǡ': 'Ǡ', 'Å': 'Å', 'Ǻ': 'Ǻ', 'Ḃ': 'Ḃ', 'Ć': 'Ć', 'Ḉ': 'Ḉ', 'Č': 'Č', 'Ĉ': 'Ĉ', 'Ċ': 'Ċ', 'Ç': 'Ç', 'Ď': 'Ď', 'Ḋ': 'Ḋ', 'Ḑ': 'Ḑ', 'É': 'É', 'È': 'È', 'Ë': 'Ë', 'Ẽ': 'Ẽ', 'Ē': 'Ē', 'Ḗ': 'Ḗ', 'Ḕ': 'Ḕ', 'Ĕ': 'Ĕ', 'Ḝ': 'Ḝ', 'Ě': 'Ě', 'Ê': 'Ê', 'Ế': 'Ế', 'Ề': 'Ề', 'Ễ': 'Ễ', 'Ė': 'Ė', 'Ȩ': 'Ȩ', 'Ḟ': 'Ḟ', 'Ǵ': 'Ǵ', 'Ḡ': 'Ḡ', 'Ğ': 'Ğ', 'Ǧ': 'Ǧ', 'Ĝ': 'Ĝ', 'Ġ': 'Ġ', 'Ģ': 'Ģ', 'Ḧ': 'Ḧ', 'Ȟ': 'Ȟ', 'Ĥ': 'Ĥ', 'Ḣ': 'Ḣ', 'Ḩ': 'Ḩ', 'Í': 'Í', 'Ì': 'Ì', 'Ï': 'Ï', 'Ḯ': 'Ḯ', 'Ĩ': 'Ĩ', 'Ī': 'Ī', 'Ĭ': 'Ĭ', 'Ǐ': 'Ǐ', 'Î': 'Î', 'İ': 'İ', 'Ĵ': 'Ĵ', 'Ḱ': 'Ḱ', 'Ǩ': 'Ǩ', 'Ķ': 'Ķ', 'Ĺ': 'Ĺ', 'Ľ': 'Ľ', 'Ļ': 'Ļ', 'Ḿ': 'Ḿ', 'Ṁ': 'Ṁ', 'Ń': 'Ń', 'Ǹ': 'Ǹ', 'Ñ': 'Ñ', 'Ň': 'Ň', 'Ṅ': 'Ṅ', 'Ņ': 'Ņ', 'Ó': 'Ó', 'Ò': 'Ò', 'Ö': 'Ö', 'Ȫ': 'Ȫ', 'Õ': 'Õ', 'Ṍ': 'Ṍ', 'Ṏ': 'Ṏ', 'Ȭ': 'Ȭ', 'Ō': 'Ō', 'Ṓ': 'Ṓ', 'Ṑ': 'Ṑ', 'Ŏ': 'Ŏ', 'Ǒ': 'Ǒ', 'Ô': 'Ô', 'Ố': 'Ố', 'Ồ': 'Ồ', 'Ỗ': 'Ỗ', 'Ȯ': 'Ȯ', 'Ȱ': 'Ȱ', 'Ő': 'Ő', 'Ṕ': 'Ṕ', 'Ṗ': 'Ṗ', 'Ŕ': 'Ŕ', 'Ř': 'Ř', 'Ṙ': 'Ṙ', 'Ŗ': 'Ŗ', 'Ś': 'Ś', 'Ṥ': 'Ṥ', 'Š': 'Š', 'Ṧ': 'Ṧ', 'Ŝ': 'Ŝ', 'Ṡ': 'Ṡ', 'Ş': 'Ş', 'Ť': 'Ť', 'Ṫ': 'Ṫ', 'Ţ': 'Ţ', 'Ú': 'Ú', 'Ù': 'Ù', 'Ü': 'Ü', 'Ǘ': 'Ǘ', 'Ǜ': 'Ǜ', 'Ǖ': 'Ǖ', 'Ǚ': 'Ǚ', 'Ũ': 'Ũ', 'Ṹ': 'Ṹ', 'Ū': 'Ū', 'Ṻ': 'Ṻ', 'Ŭ': 'Ŭ', 'Ǔ': 'Ǔ', 'Û': 'Û', 'Ů': 'Ů', 'Ű': 'Ű', 'Ṽ': 'Ṽ', 'Ẃ': 'Ẃ', 'Ẁ': 'Ẁ', 'Ẅ': 'Ẅ', 'Ŵ': 'Ŵ', 'Ẇ': 'Ẇ', 'Ẍ': 'Ẍ', 'Ẋ': 'Ẋ', 'Ý': 'Ý', 'Ỳ': 'Ỳ', 'Ÿ': 'Ÿ', 'Ỹ': 'Ỹ', 'Ȳ': 'Ȳ', 'Ŷ': 'Ŷ', 'Ẏ': 'Ẏ', 'Ź': 'Ź', 'Ž': 'Ž', 'Ẑ': 'Ẑ', 'Ż': 'Ż', 'ά': 'ά', 'ὰ': 'ὰ', 'ᾱ': 'ᾱ', 'ᾰ': 'ᾰ', 'έ': 'έ', 'ὲ': 'ὲ', 'ή': 'ή', 'ὴ': 'ὴ', 'ί': 'ί', 'ὶ': 'ὶ', 'ϊ': 'ϊ', 'ΐ': 'ΐ', 'ῒ': 'ῒ', 'ῑ': 'ῑ', 'ῐ': 'ῐ', 'ό': 'ό', 'ὸ': 'ὸ', 'ύ': 'ύ', 'ὺ': 'ὺ', 'ϋ': 'ϋ', 'ΰ': 'ΰ', 'ῢ': 'ῢ', 'ῡ': 'ῡ', 'ῠ': 'ῠ', 'ώ': 'ώ', 'ὼ': 'ὼ', 'Ύ': 'Ύ', 'Ὺ': 'Ὺ', 'Ϋ': 'Ϋ', 'Ῡ': 'Ῡ', 'Ῠ': 'Ῠ', 'Ώ': 'Ώ', 'Ὼ': 'Ὼ'
}, sa = class e {
  constructor(_0x5ca52f, _0x4fbc2c) {
    this['mode'] = void 0, this['gullet'] = void 0, this['settings'] = void 0, this['leftrightDep' + 'th'] = void 0, this['nextToken'] = void 0, this['mode'] = 'math', this['gullet'] = new na(_0x5ca52f, _0x4fbc2c, this['mode']), this['settings'] = _0x4fbc2c, this['leftrightDep' + 'th'] = 0;
  }
  ['expect'](_0x23adf3, _0x517d9d) {
    if (_0x517d9d === void 0 && (_0x517d9d = !0), this['fetch']().text !== _0x23adf3) throw new m('Expected \'' + _0x23adf3 + '\', got \'' + this['fetch']().text + '\'', this['fetch']());
    _0x517d9d && this['consume']();
  }
  ['consume']() {
    this['nextToken'] = null;
  }
  ['fetch']() {
    return this['nextToken'] ??= this['gullet']['expandNextTo' + 'ken'](), this['nextToken'];
  }
  ['switchMode'](_0x2318f6) {
    this['mode'] = _0x2318f6, this['gullet'].switchMode(_0x2318f6);
  }
  ['parse']() {
    this['settings'].globalGroup || this['gullet'].beginGroup(), this['settings']['colorIsTextC' + 'olor'] && this['gullet'].macros.set('\\color', '\\textcolor');
    try {
      var _0x102a53 = this['parseExpress' + 'ion'](!1);
      return this['expect']('EOF'), this['settings'].globalGroup || this['gullet'].endGroup(), _0x102a53;
    } finally {
      this['gullet'].endGroups();
    }
  }
  ['subparse'](_0x5b5628) {
    var _0x17074c = this['nextToken'];
    this['consume'](), this['gullet'].pushToken(new p('}')), this['gullet'].pushTokens(_0x5b5628);
    var _0x15f1b1 = this['parseExpress' + 'ion'](!1);
    return this['expect']('}'), this['nextToken'] = _0x17074c, _0x15f1b1;
  }
  ['parseExpress' + 'ion'](_0x46d07d, _0x496ccd) {
    var _0x8856 = {
      'ISZrb': function(_0x4b1234, _0x36800b) {
        return _0x4b1234 !== _0x36800b;
      }
    };
    for (var _0x1a75eb = []; ; ) {
      this['mode'] === 'math' && this['consumeSpace' + 's']();
      var _0x428f7c = this['fetch']();
      if (e['endOfExpress' + 'ion'].indexOf(_0x428f7c.text) !== -1 || _0x496ccd && _0x428f7c.text === _0x496ccd || _0x46d07d && Li[_0x428f7c.text] && Li[_0x428f7c.text].infix) break;
      var _0xd6a052 = this['parseAtom'](_0x496ccd);
      if (!_0xd6a052) break;
      _0x8856.ISZrb(_0xd6a052.type, 'internal') && _0x1a75eb.push(_0xd6a052);
    }
    return this['mode'] === 'text' && this['formLigature' + 's'](_0x1a75eb), this['handleInfixN' + 'odes'](_0x1a75eb);
  }
  ['handleInfixN' + 'odes'](_0x2c0270) {
    var _0xefcf98 = {
      'cRgWG': function(_0x49a2d7, _0x28d348) {
        return _0x49a2d7 === _0x28d348;
      }
    };
    for (var _0x192d49 = -1, _0x47f659, _0x18bb94 = 0; _0x18bb94 < _0x2c0270.length; _0x18bb94++) if (_0xefcf98.cRgWG(_0x2c0270[_0x18bb94].type, 'infix')) {
      if (_0x192d49 !== -1) throw new m('only one inf' + 'ix operator ' + 'per group', _0x2c0270[_0x18bb94].token);
      _0x192d49 = _0x18bb94, _0x47f659 = _0x2c0270[_0x18bb94].replaceWith;
    }
    if (_0x192d49 !== -1 && _0x47f659) {
      var _0x2ce2ec, _0x2b2e35, _0x1007a3 = _0x2c0270.slice(0, _0x192d49), _0x1ffaa2 = _0x2c0270.slice(_0x192d49 + 1);
      return _0x2ce2ec = _0xefcf98.cRgWG(_0x1007a3.length, 1) && _0xefcf98.cRgWG(_0x1007a3[0].type, 'ordgroup') ? _0x1007a3[0]: {
        'type': 'ordgroup', 'mode': this['mode'], 'body': _0x1007a3
      }, _0x2b2e35 = _0x1ffaa2.length === 1 && _0x1ffaa2[0].type === 'ordgroup' ? _0x1ffaa2[0]: {
        'type': 'ordgroup', 'mode': this['mode'], 'body': _0x1ffaa2
      }, [_0x47f659 === '\\\\abovefrac' ? this['callFunction'](_0x47f659, [_0x2ce2ec, _0x2c0270[_0x192d49], _0x2b2e35], []): this['callFunction'](_0x47f659, [_0x2ce2ec, _0x2b2e35], [])];
    }
    return _0x2c0270;
  }
  ['handleSupSub' + 'script'](_0x12de1e) {
    var _0x4d3558 = this['fetch'](), _0x8b00be = _0x4d3558.text;
    this['consume'](), this['consumeSpace' + 's']();
    var _0x29b981;
    do _0x29b981 = this['parseGroup'](_0x12de1e);
    while (_0x29b981?.['type'] === 'internal');
    if (!_0x29b981) throw new m('Expected gro' + 'up after \'' + _0x8b00be + '\'', _0x4d3558);
    return _0x29b981;
  }
  ['formatUnsupp' + 'ortedCmd'](_0x3a8880) {
    for (var _0x27d30c = [], _0x5a7204 = 0; _0x5a7204 < _0x3a8880.length; _0x5a7204++) _0x27d30c.push({
      'type': 'textord', 'mode': 'text', 'text': _0x3a8880[_0x5a7204]
    });
    var _0x51d942 = {
      'type': 'text', 'mode': this['mode'], 'body': _0x27d30c
    };
    return {
      'type': 'color', 'mode': this['mode'], 'color': this['settings'].errorColor, 'body': [_0x51d942]
    };
  }
  ['parseAtom'](_0x2c66ff) {
    var _0x5a7a84 = {
      'fZtyo': function(_0x1a5e0b, _0x5142e6) {
        return _0x1a5e0b === _0x5142e6;
      }
    }, _0x235ff8 = this['parseGroup']('atom', _0x2c66ff);
    if (_0x235ff8?.['type'] === 'internal' || this['mode'] === 'text') return _0x235ff8;
    for (var _0x496b9d, _0x932bf3; ; ) {
      this['consumeSpace' + 's']();
      var _0x453ca6 = this['fetch']();
      if (_0x453ca6.text === '\\limits' || _0x453ca6.text === '\\nolimits') {
        if (_0x235ff8 && _0x5a7a84.fZtyo(_0x235ff8.type, 'op')) _0x235ff8.limits = _0x453ca6.text === '\\limits', _0x235ff8['alwaysHandle' + 'SupSub'] = !0;
        else {
          if (_0x235ff8 && _0x235ff8.type === 'operatorname') _0x235ff8['alwaysHandle' + 'SupSub'] && (_0x235ff8.limits = _0x5a7a84.fZtyo(_0x453ca6.text, '\\limits'));
          else throw new m('Limit contro' + 'ls must foll' + 'ow a math op' + 'erator', _0x453ca6);
        }
        this['consume']();
      } else {
        if (_0x453ca6.text === '^') {
          if (_0x496b9d) throw new m('Double super' + 'script', _0x453ca6);
          _0x496b9d = this['handleSupSub' + 'script']('superscript');
        } else {
          if (_0x453ca6.text === '_') {
            if (_0x932bf3) throw new m('Double subsc' + 'ript', _0x453ca6);
            _0x932bf3 = this['handleSupSub' + 'script']('subscript');
          } else {
            if (_0x453ca6.text === '\'') {
              if (_0x496b9d) throw new m('Double super' + 'script', _0x453ca6);
              var _0x571f99 = {
                'type': 'textord', 'mode': this['mode'], 'text': '\\prime'
              }, _0x540c7d = [_0x571f99];
              for (this['consume'](); this['fetch']().text === '\''; ) _0x540c7d.push(_0x571f99), this['consume']();
              this['fetch']().text === '^' && _0x540c7d.push(this['handleSupSub' + 'script']('superscript')), _0x496b9d = {
                'type': 'ordgroup', 'mode': this['mode'], 'body': _0x540c7d
              };
            } else {
              if (ia[_0x453ca6.text]) {
                var _0x450fff = ra.test(_0x453ca6.text), _0x4f5708 = [];
                for (_0x4f5708.push(new p(ia[_0x453ca6.text])), this['consume'](); ; ) {
                  var _0x207333 = this['fetch']().text;
                  if (!ia[_0x207333] || ra.test(_0x207333) !== _0x450fff) break;
                  _0x4f5708.unshift(new p(ia[_0x207333])), this['consume']();
                }
                var _0x4877c5 = this['subparse'](_0x4f5708);
                _0x450fff ? _0x932bf3 = {
                  'type': 'ordgroup', 'mode': 'math', 'body': _0x4877c5
                }
                : _0x496b9d = {
                  'type': 'ordgroup', 'mode': 'math', 'body': _0x4877c5
                };
              } else break;
            }
          }
        }
      }
    }
    return _0x496b9d || _0x932bf3 ? {
      'type': 'supsub', 'mode': this['mode'], 'base': _0x235ff8, 'sup': _0x496b9d, 'sub': _0x932bf3
    }
    : _0x235ff8;
  }
  ['parseFunctio' + 'n'](_0x316a01, _0x2a3142) {
    var _0x324801 = {
      'ibNFd': function(_0x10e842, _0x57ec2b) {
        return _0x10e842 !== _0x57ec2b;
      }, 'GPisK': function(_0x3bc938, _0x1eb288) {
        return _0x3bc938 + _0x1eb288;
      }, 'snALw': function(_0x3fdb05, _0x416f00) {
        return _0x3fdb05 === _0x416f00;
      }
    }, _0xb4fb0b = ('0|3|4|5|6|2|' + '1').split('|'), _0x27103a = 0;
    while (true) {
      switch (_0xb4fb0b[_0x27103a++]) {
        case '0': var _0x3f5594 = this['fetch'](), _0x2d49e1 = _0x3f5594.text, _0x5f3001 = Li[_0x2d49e1];
        continue;
        case '1': return this['callFunction'](_0x2d49e1, _0x1bc26e, _0x515143, _0x3f5594, _0x316a01);
        case '2': var {
          args: _0x1bc26e, optArgs: _0x515143
        }
        = this['parseArgumen' + 'ts'](_0x2d49e1, _0x5f3001);
        continue;
        case '3': if (!_0x5f3001) return null;
        continue;
        case '4': if (this['consume'](), _0x2a3142 && _0x324801.ibNFd(_0x2a3142, 'atom') && !_0x5f3001['allowedInArg' + 'ument']) throw new m('Got function' + ' \'' + _0x2d49e1 + ('\' with no ar' + 'guments') + (_0x2a3142 ? ' as ' + _0x2a3142: ''), _0x3f5594);
        continue;
        case '5': if (this['mode'] === 'text' && !_0x5f3001['allowedInTex' + 't']) throw new m(_0x324801.GPisK('Can\'t use fu' + 'nction \'', _0x2d49e1) + ('\' in text mo' + 'de'), _0x3f5594);
        continue;
        case '6': if (this['mode'] === 'math' && _0x324801.snALw(_0x5f3001['allowedInMat' + 'h'], !1)) throw new m('Can\'t use fu' + 'nction \'' + _0x2d49e1 + ('\' in math mo' + 'de'), _0x3f5594);
        continue;
      }
      break;
    }
  }
  ['callFunction'](_0x46e909, _0x2d4eab, _0x5e8c79, _0xa346db, _0x4a633f) {
    var _0xa949c2 = {
      'funcName': _0x46e909, 'parser': this, 'token': _0xa346db, 'breakOnTokenText': _0x4a633f
    }, _0x570e69 = Li[_0x46e909];
    if (_0x570e69 && _0x570e69.handler) return _0x570e69.handler(_0xa949c2, _0x2d4eab, _0x5e8c79);
    throw new m('No function ' + 'handler for ' + _0x46e909);
  }
  ['parseArgumen' + 'ts'](_0x5a824f, _0x57efec) {
    var _0x251eda = _0x57efec.numArgs + _0x57efec['numOptionalA' + 'rgs'];
    if (_0x251eda === 0) return {
      'args': [], 'optArgs': []
    };
    for (var _0x224ab8 = [], _0xfad6a9 = [], _0x31eba6 = 0; _0x31eba6 < _0x251eda; _0x31eba6++) {
      var _0x5f074d = _0x57efec.argTypes && _0x57efec.argTypes[_0x31eba6], _0x365ed2 = _0x31eba6 < _0x57efec['numOptionalA' + 'rgs'];
      (_0x57efec.primitive && _0x5f074d == null || _0x57efec.type === 'sqrt' && _0x31eba6 === 1 && _0xfad6a9[0] == null) && (_0x5f074d = 'primitive');
      var _0x58bb84 = this['parseGroupOf' + 'Type']('argument to ' + '\'' + _0x5a824f + '\'', _0x5f074d, _0x365ed2);
      if (_0x365ed2) _0xfad6a9.push(_0x58bb84);
      else {
        if (_0x58bb84 != null) _0x224ab8.push(_0x58bb84);
        else throw new m('Null argumen' + 't, please re' + 'port this as' + ' a bug');
      }
    }
    return {
      'args': _0x224ab8, 'optArgs': _0xfad6a9
    };
  }
  ['parseGroupOf' + 'Type'](_0x16c10a, _0x5c8091, _0x57a7fb) {
    switch (_0x5c8091) {
      case 'color': return this['parseColorGr' + 'oup'](_0x57a7fb);
      case 'size': return this['parseSizeGro' + 'up'](_0x57a7fb);
      case 'url': return this['parseUrlGrou' + 'p'](_0x57a7fb);
      case 'math': case 'text': return this['parseArgumen' + 'tGroup'](_0x57a7fb, _0x5c8091);
      case 'hbox': var _0x255f5b = this['parseArgumen' + 'tGroup'](_0x57a7fb, 'text');
      return _0x255f5b == null ? null: {
        'type': 'styling', 'mode': _0x255f5b.mode, 'body': [_0x255f5b], 'style': 'text'
      };
      case 'raw': var _0x4173ce = this['parseStringG' + 'roup']('raw', _0x57a7fb);
      return _0x4173ce == null ? null: {
        'type': 'raw', 'mode': 'text', 'string': _0x4173ce.text
      };
      case 'primitive': if (_0x57a7fb) throw new m('A primitive ' + 'argument can' + 'not be optio' + 'nal');
      var _0x584e34 = this['parseGroup'](_0x16c10a);
      if (_0x584e34 == null) throw new m('Expected gro' + 'up as ' + _0x16c10a, this['fetch']());
      return _0x584e34;
      case 'original': case null: case void 0: return this['parseArgumen' + 'tGroup'](_0x57a7fb);
      default: throw new m('Unknown grou' + 'p type as ' + _0x16c10a, this['fetch']());
    }
  }
  ['consumeSpace' + 's']() {
    for (; this['fetch']().text === ' '; ) this['consume']();
  }
  ['parseStringG' + 'roup'](_0x4d0fb8, _0x539cb1) {
    var _0x1bc4f9 = {
      'sgERR': function(_0x1414bb, _0x8c3141) {
        return _0x1414bb == _0x8c3141;
      }, 'gYRGg': function(_0x3fd69e, _0x2b4517) {
        return _0x3fd69e !== _0x2b4517;
      }
    }, _0x49d6e4 = this['gullet'].scanArgument(_0x539cb1);
    if (_0x1bc4f9.sgERR(_0x49d6e4, null)) return null;
    for (var _0x441860 = '', _0xa7b1d4; _0x1bc4f9.gYRGg((_0xa7b1d4 = this['fetch']()).text, 'EOF'); ) _0x441860 += _0xa7b1d4.text, this['consume']();
    return this['consume'](), _0x49d6e4.text = _0x441860, _0x49d6e4;
  }
  ['parseRegexGr' + 'oup'](_0xe72168, _0x4e47fd) {
    var _0x491357 = {
      'ACKVc': function(_0x1d3571, _0x7e3623) {
        return _0x1d3571 + _0x7e3623;
      }
    };
    for (var _0x4ed3d7 = this['fetch'](), _0x15bfd3 = _0x4ed3d7, _0x58138f = '', _0x2d8c5b; (_0x2d8c5b = this['fetch']()).text !== 'EOF' && _0xe72168.test(_0x58138f + _0x2d8c5b.text); ) _0x15bfd3 = _0x2d8c5b, _0x58138f += _0x15bfd3.text, this['consume']();
    if (_0x58138f === '') throw new m(_0x491357.ACKVc('Invalid ' + _0x4e47fd + ': \'', _0x4ed3d7.text) + '\'', _0x4ed3d7);
    return _0x4ed3d7.range(_0x15bfd3, _0x58138f);
  }
  ['parseColorGr' + 'oup'](_0x7c7306) {
    var _0x129d31 = {
      'CezDK': function(_0x27a909, _0x32dd4b) {
        return _0x27a909 == _0x32dd4b;
      }, 'ZyNaE': function(_0x2e9e20, _0x18ccd6) {
        return _0x2e9e20 + _0x18ccd6;
      }
    }, _0x23b7c3 = this['parseStringG' + 'roup']('color', _0x7c7306);
    if (_0x129d31.CezDK(_0x23b7c3, null)) return null;
    var _0x15426b = /^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(_0x23b7c3.text);
    if (!_0x15426b) throw new m(_0x129d31.ZyNaE('Invalid colo' + 'r: \'' + _0x23b7c3.text, '\''), _0x23b7c3);
    var _0xee330d = _0x15426b[0];
    return /^[0-9a-f]{6}$/i.test(_0xee330d) && (_0xee330d = '#' + _0xee330d), {
      'type': 'color-token', 'mode': this['mode'], 'color': _0xee330d
    };
  }
  ['parseSizeGro' + 'up'](_0x222f69) {
    var _0x15659a = {
      'fAMkB': function(_0x2f25c9, _0x294964) {
        return _0x2f25c9 !== _0x294964;
      }, 'pBfCm': function(_0x50ed45, _0x4cc531) {
        return _0x50ed45 + _0x4cc531;
      }
    }, _0x93bdec = ('0|2|1|7|6|4|' + '5|3').split('|'), _0x2abe9f = 0;
    while (true) {
      switch (_0x93bdec[_0x2abe9f++]) {
        case '0': var _0xf371f9, _0x3ee6d5 = !1;
        continue;
        case '1': !_0x222f69 && _0xf371f9.text.length === 0 && (_0xf371f9.text = '0pt', _0x3ee6d5 = !0);
        continue;
        case '2': if (this['gullet']['consumeSpace' + 's'](), _0xf371f9 = !_0x222f69 && _0x15659a.fAMkB(this['gullet'].future().text, '{') ? this['parseRegexGr' + 'oup'](/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, 'size'): this['parseStringG' + 'roup']('size', _0x222f69), !_0xf371f9) return null;
        continue;
        case '3': return {
          'type': 'size', 'mode': this['mode'], 'value': _0xa70739, 'isBlank': _0x3ee6d5
        };
        case '4': var _0xa70739 = {
          'number': +(_0x16c62b[1] + _0x16c62b[2]), 'unit': _0x16c62b[3]
        };
        continue;
        case '5': if (!qe(_0xa70739)) throw new m('Invalid unit' + ': \'' + _0xa70739.unit + '\'', _0xf371f9);
        continue;
        case '6': if (!_0x16c62b) throw new m(_0x15659a.pBfCm('Invalid size' + ': \'' + _0xf371f9.text, '\''), _0xf371f9);
        continue;
        case '7': var _0x16c62b = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/['exec'](_0xf371f9.text);
        continue;
      }
      break;
    }
  }
  ['parseUrlGrou' + 'p'](_0x923720) {
    this['gullet'].lexer.setCatcode('%', 13), this['gullet'].lexer.setCatcode('~', 12);
    var _0x1820be = this['parseStringG' + 'roup']('url', _0x923720);
    if (this['gullet'].lexer.setCatcode('%', 14), this['gullet'].lexer.setCatcode('~', 13), _0x1820be == null) return null;
    var _0x4fdad0 = _0x1820be.text.replace(/\\([#$%&~_^{}])/g, '$1');
    return {
      'type': 'url', 'mode': this['mode'], 'url': _0x4fdad0
    };
  }
  ['parseArgumen' + 'tGroup'](_0x2259c7, _0x5a9608) {
    var _0x227a61 = {
      'evRNk': function(_0x42d441, _0x3b6338) {
        return _0x42d441 == _0x3b6338;
      }
    }, _0x23c118 = this['gullet'].scanArgument(_0x2259c7);
    if (_0x227a61.evRNk(_0x23c118, null)) return null;
    var _0x1007de = this['mode'];
    _0x5a9608 && this['switchMode'](_0x5a9608), this['gullet'].beginGroup();
    var _0x572731 = this['parseExpress' + 'ion'](!1, 'EOF');
    this['expect']('EOF'), this['gullet'].endGroup();
    var _0x3157a5 = {
      'type': 'ordgroup', 'mode': this['mode'], 'loc': _0x23c118.loc, 'body': _0x572731
    };
    return _0x5a9608 && this['switchMode'](_0x1007de), _0x3157a5;
  }
  ['parseGroup'](_0x4731c0, _0x342c42) {
    var _0x220e27 = {
      'yRAKG': function(_0x4fc36a, _0x5545d8) {
        return _0x4fc36a === _0x5545d8;
      }, 'QUntw': function(_0x508fa1, _0x2718cc) {
        return _0x508fa1 === _0x2718cc;
      }
    }, _0x34c79c = this['fetch'](), _0x2e598e = _0x34c79c.text, _0x1c2379;
    if (_0x220e27.yRAKG(_0x2e598e, '{') || _0x2e598e === '\\begingroup') {
      this['consume']();
      var _0x1b73d2 = _0x2e598e === '{' ? '}': '\\endgroup';
      this['gullet'].beginGroup();
      var _0x1ae0f5 = this['parseExpress' + 'ion'](!1, _0x1b73d2), _0x34d1b5 = this['fetch']();
      this['expect'](_0x1b73d2), this['gullet'].endGroup(), _0x1c2379 = {
        'type': 'ordgroup', 'mode': this['mode'], 'loc': f.range(_0x34c79c, _0x34d1b5), 'body': _0x1ae0f5, 'semisimple': _0x2e598e === '\\begingroup' || void 0
      };
    } else {
      if (_0x1c2379 = this['parseFunctio' + 'n'](_0x342c42, _0x4731c0) || this['parseSymbol'](), _0x1c2379 == null && _0x220e27.QUntw(_0x2e598e[0], '\\') && !ta['hasOwnProper' + 'ty'](_0x2e598e)) {
        if (this['settings'].throwOnError) throw new m('Undefined co' + 'ntrol sequen' + 'ce: ' + _0x2e598e, _0x34c79c);
        _0x1c2379 = this['formatUnsupp' + 'ortedCmd'](_0x2e598e), this['consume']();
      }
    }
    return _0x1c2379;
  }
  ['formLigature' + 's'](_0x552b72) {
    var _0x5d95e7 = {
      'KKgtq': function(_0x9e90a5, _0xf419be) {
        return _0x9e90a5 + _0xf419be;
      }, 'wzfHa': function(_0x45564a, _0x2690b7) {
        return _0x45564a + _0x2690b7;
      }, 'rUZXJ': function(_0x445614, _0x583b5d) {
        return _0x445614 + _0x583b5d;
      }
    };
    for (var _0x5ae779 = _0x552b72.length - 1, _0xd8f541 = 0; _0xd8f541 < _0x5ae779; ++_0xd8f541) {
      var _0x98b1e4 = _0x552b72[_0xd8f541], _0x59cf14 = _0x98b1e4.text;
      _0x59cf14 === '-' && _0x552b72[_0xd8f541 + 1].text === '-' && (_0xd8f541 + 1 < _0x5ae779 && _0x552b72[_0xd8f541 + 2].text === '-' ? (_0x552b72.splice(_0xd8f541, 3, {
        'type': 'textord', 'mode': 'text', 'loc': f.range(_0x98b1e4, _0x552b72[_0x5d95e7.KKgtq(_0xd8f541, 2)]), 'text': '---'
      }), _0x5ae779 -= 2): (_0x552b72.splice(_0xd8f541, 2, {
        'type': 'textord', 'mode': 'text', 'loc': f.range(_0x98b1e4, _0x552b72[_0xd8f541 + 1]), 'text': '--'
      }), --_0x5ae779)), (_0x59cf14 === '\'' || _0x59cf14 === '`') && _0x552b72[_0xd8f541 + 1].text === _0x59cf14 && (_0x552b72.splice(_0xd8f541, 2, {
        'type': 'textord', 'mode': 'text', 'loc': f.range(_0x98b1e4, _0x552b72[_0x5d95e7.wzfHa(_0xd8f541, 1)]), 'text': _0x5d95e7.rUZXJ(_0x59cf14, _0x59cf14)
      }), --_0x5ae779);
    }
  }
  ['parseSymbol']() {
    var _0x4defb4 = {
      'dlXhh': function(_0x577265, _0x350512) {
        return _0x577265 !== _0x350512;
      }, 'kQNfc': function(_0x377d17, _0x5be9be) {
        return _0x377d17 === _0x5be9be;
      }, 'DlRwF': function(_0x52fa54, _0x3ff6d9) {
        return _0x52fa54 + _0x3ff6d9;
      }, 'QAbEM': '1|2|0|3|4', 'SShWf': function(_0x2df506, _0x47c520) {
        return _0x2df506 + _0x47c520;
      }
    }, _0x39f24f = this['fetch'](), _0x5f56ea = _0x39f24f.text;
    if (/^\\verb[^a-zA-Z]/['test'](_0x5f56ea)) {
      this['consume']();
      var _0x251890 = _0x5f56ea.slice(5), _0x58495a = _0x251890.charAt(0) === '*';
      if (_0x58495a && (_0x251890 = _0x251890.slice(1)), _0x251890.length < 2 || _0x4defb4.dlXhh(_0x251890.charAt(0), _0x251890.slice(-1))) throw new m('\\verb assert' + 'ion failed -' + '-\n          ' + '          pl' + 'ease report ' + 'what input c' + 'aused this b' + 'ug');
      return _0x251890 = _0x251890.slice(1, -1), {
        'type': 'verb', 'mode': 'text', 'body': _0x251890, 'star': _0x58495a
      };
    }
    oa['hasOwnProper' + 'ty'](_0x5f56ea[0]) && !j[this['mode']][_0x5f56ea[0]] && (this['settings'].strict && this['mode'] === 'math' && this['settings']['reportNonstr' + 'ict']('unicodeTextI' + 'nMathMode', 'Accented Uni' + 'code text ch' + 'aracter "' + _0x5f56ea[0] + ('" used in ma' + 'th mode'), _0x39f24f), _0x5f56ea = oa[_0x5f56ea[0]] + _0x5f56ea.slice(1));
    var _0x5149c5 = Wi.exec(_0x5f56ea);
    _0x5149c5 && (_0x5f56ea = _0x5f56ea.substring(0, _0x5149c5.index), _0x5f56ea === 'i' ? _0x5f56ea = 'ı': _0x5f56ea === 'j' && (_0x5f56ea = 'ȷ'));
    var _0x19bc73;
    if (j[this['mode']][_0x5f56ea]) {
      this['settings'].strict && _0x4defb4.kQNfc(this['mode'], 'math') && At.indexOf(_0x5f56ea) >= 0 && this['settings']['reportNonstr' + 'ict']('unicodeTextI' + 'nMathMode', 'Latin-1/Unic' + 'ode text cha' + 'racter "' + _0x5f56ea[0] + ('" used in ma' + 'th mode'), _0x39f24f);
      var _0x2b0e0a = j[this['mode']][_0x5f56ea].group, _0x4cb84e = f.range(_0x39f24f), _0x1d827d;
      if (lt['hasOwnProper' + 'ty'](_0x2b0e0a)) {
        var _0x4d7930 = _0x2b0e0a;
        _0x1d827d = {
          'type': 'atom', 'mode': this['mode'], 'family': _0x4d7930, 'loc': _0x4cb84e, 'text': _0x5f56ea
        };
      } else _0x1d827d = {
        'type': _0x2b0e0a, 'mode': this['mode'], 'loc': _0x4cb84e, 'text': _0x5f56ea
      };
      _0x19bc73 = _0x1d827d;
    } else {
      if (_0x5f56ea.charCodeAt(0) >= 128) this['settings'].strict && (be(_0x5f56ea.charCodeAt(0)) ? this['mode'] === 'math' && this['settings']['reportNonstr' + 'ict']('unicodeTextI' + 'nMathMode', 'Unicode text' + ' character "' + _0x5f56ea[0] + ('" used in ma' + 'th mode'), _0x39f24f): this['settings']['reportNonstr' + 'ict']('unknownSymbo' + 'l', _0x4defb4.DlRwF('Unrecognized' + ' Unicode cha' + 'racter "', _0x5f56ea[0]) + '"' + (' (' + _0x5f56ea.charCodeAt(0) + ')'), _0x39f24f)), _0x19bc73 = {
        'type': 'textord', 'mode': 'text', 'loc': f.range(_0x39f24f), 'text': _0x5f56ea
      };
      else return null;
    }
    if (this['consume'](), _0x5149c5) for (var _0x16ea63 = 0; _0x16ea63 < _0x5149c5[0].length; _0x16ea63++) {
      var _0xe5468d = _0x4defb4.QAbEM.split('|'), _0x1b2d5d = 0;
      while (true) {
        switch (_0xe5468d[_0x1b2d5d++]) {
          case '0': var _0x3ae5cd = aa[_0x17e485][this['mode']] || aa[_0x17e485].text;
          continue;
          case '1': var _0x17e485 = _0x5149c5[0][_0x16ea63];
          continue;
          case '2': if (!aa[_0x17e485]) throw new m(_0x4defb4.SShWf('Unknown acce' + 'nt \' ', _0x17e485) + '\'', _0x39f24f);
          continue;
          case '3': if (!_0x3ae5cd) throw new m('Accent ' + _0x17e485 + (' unsupported' + ' in ') + this['mode'] + ' mode', _0x39f24f);
          continue;
          case '4': _0x19bc73 = {
            'type': 'accent', 'mode': this['mode'], 'loc': f.range(_0x39f24f), 'label': _0x3ae5cd, 'isStretchy': !1, 'isShifty': !0, 'base': _0x19bc73
          };
          continue;
        }
        break;
      }
    }
    return _0x19bc73;
  }
};
sa['endOfExpress' + 'ion'] = ['}', '\\endgroup', '\\end', '\\right', '&'];
var ca = function(_0x1142bc, _0xbd6f8d) {
  if (!(typeof _0x1142bc == 'string' || _0x1142bc instanceof String)) throw TypeError('KaTeX can on' + 'ly parse str' + 'ing typed ex' + 'pression');
  var _0x2d0311 = new sa(_0x1142bc, _0xbd6f8d);
  delete _0x2d0311.gullet.macros.current['\\df@tag'];
  var _0x18a4a4 = _0x2d0311.parse();
  if (delete _0x2d0311.gullet.macros.current['\\current@col' + 'or'], delete _0x2d0311.gullet.macros.current['\\color'], _0x2d0311.gullet.macros.get('\\df@tag')) {
    if (!_0xbd6f8d.displayMode) throw new m('\\tag works o' + 'nly in displ' + 'ay equations');
    _0x18a4a4 = [{
      'type': 'tag', 'mode': 'text', 'body': _0x18a4a4, 'tag': _0x2d0311.subparse([new p('\\df@tag')])
    }];
  }
  return _0x18a4a4;
}, la = function(_0x35b70f, _0x505ea5, _0x7e3d8b) {
  _0x505ea5.textContent = '';
  var _0x4a68b1 = pa(_0x35b70f, _0x7e3d8b).toNode();
  _0x505ea5.appendChild(_0x4a68b1);
};
typeof document < 'u' && document.compatMode !== 'CSS1Compat' && (typeof console < 'u' && console.warn('Warning: KaT' + 'eX doesn\'t w' + 'ork in quirk' + 's mode. Make' + ' sure your w' + 'ebsite has a' + ' suitable do' + 'ctype.'), la = function() {
  throw new m('KaTeX doesn\'' + 't work in qu' + 'irks mode.');
});
var ua = function(_0xd85f28, _0x47b223) {
  return pa(_0xd85f28, _0x47b223).toMarkup();
}, da = function(_0x19cbeb, _0x218b63) {
  return ca(_0x19cbeb, new ne(_0x218b63));
}, fa = function(_0x145895, _0x1e54fb, _0x43b261) {
  var _0x11a7a1 = {
    'PFydg': function(_0x28dbce, _0x31ea63) {
      return _0x28dbce instanceof _0x31ea63;
    }
  };
  if (_0x43b261.throwOnError || !_0x11a7a1.PFydg(_0x145895, m)) throw _0x145895;
  var _0xf5195 = W.makeSpan(['katex-error'], [new rt(_0x1e54fb)]);
  return _0xf5195.setAttribute('title', _0x145895.toString()), _0xf5195.setAttribute('style', 'color:' + _0x43b261.errorColor), _0xf5195;
}, pa = function(_0x17a81f, _0x671d94) {
  var _0xfba53c = {
    'SpVgx': function(_0x3a1b6a, _0x2a0fd1, _0x3b12a7, _0x1c5ddb) {
      return _0x3a1b6a(_0x2a0fd1, _0x3b12a7, _0x1c5ddb);
    }
  }, _0xe4265a = new ne(_0x671d94);
  try {
    return Ln(ca(_0x17a81f, _0xe4265a), _0x17a81f, _0xe4265a);
  } catch (_0x402d55) {
    return _0xfba53c.SpVgx(fa, _0x402d55, _0x17a81f, _0xe4265a);
  }
}, ma = {
  'version': '0.16.22', 'render': la, 'renderToString': ua, 'ParseError': m, 'SETTINGS_SCHEMA': te, '__parse': da, '__renderToDomTree': pa, '__renderToHTMLTree': function(_0x19783a, _0x4fdbbd) {
    var _0x5973d9 = {
      'Sxhit': function(_0x13d896, _0x3f876e, _0x1e6d06, _0x54fa98) {
        return _0x13d896(_0x3f876e, _0x1e6d06, _0x54fa98);
      }
    }, _0x6bb80e = new ne(_0x4fdbbd);
    try {
      return Rn(ca(_0x19783a, _0x6bb80e), _0x19783a, _0x6bb80e);
    } catch (_0x1631f7) {
      return _0x5973d9.Sxhit(fa, _0x1631f7, _0x19783a, _0x6bb80e);
    }
  }, '__setFontMetrics': Le, '__defineSymbol': M, '__defineFunction': K, '__defineMacro': Q, '__domTree': {
    'Span': $e, 'Anchor': et, 'SymbolNode': rt, 'SvgNode': it, 'PathNode': at, 'LineNode': ot
  }
};
function ha() {
  var _0x116fb8 = {
    'ceGXV': function(_0x30cf26, _0x13ecb8) {
      return _0x30cf26(_0x13ecb8);
    }, 'mQsNE': function(_0x5654af) {
      return _0x5654af();
    }, 'RQJDv': function(_0x256678, _0x4190ea) {
      return _0x256678(_0x4190ea);
    }, 'LjDik': function(_0x5cbcd4) {
      return _0x5cbcd4();
    }, 'Mzluh': function(_0x24321b) {
      return _0x24321b();
    }, 'QYFIe': function(_0x278466, _0x59769c) {
      return _0x278466 == _0x59769c;
    }, 'TqtOd': function(_0x20b2df, _0xfda7f1) {
      return _0x20b2df == _0xfda7f1;
    }, 'OkXrR': function(_0x41f6b3) {
      return _0x41f6b3();
    }, 'wLGDi': function(_0x2d8dbf) {
      return _0x2d8dbf();
    }, 'NTdWD': function(_0x1634b0, _0x50499c) {
      return _0x1634b0 === _0x50499c;
    }, 'dAZzo': function(_0x34b75d, _0x10a39b) {
      return _0x34b75d / _0x10a39b;
    }, 'easWs': function(_0x5a8426, _0xf1e3a, _0x550e16) {
      return _0x5a8426(_0xf1e3a, _0x550e16);
    }, 'RebFW': function(_0x5fc2d7, _0x10fba7) {
      return _0x5fc2d7(_0x10fba7);
    }, 'LRQOQ': function(_0x59f4d9) {
      return _0x59f4d9();
    }, 'CMxgI': function(_0x6535dc, _0x11a1d4) {
      return _0x6535dc(_0x11a1d4);
    }, 'WVAoc': function(_0x1d16a6, _0x432515) {
      return _0x1d16a6 === _0x432515;
    }, 'kfBnl': function(_0x4e6bd3, _0x1f0a76) {
      return _0x4e6bd3 * _0x1f0a76;
    }, 'XBHTe': function(_0x3ae89c, _0x1cecff) {
      return _0x3ae89c + _0x1cecff;
    }, 'xulsG': function(_0xa180ac) {
      return _0xa180ac();
    }, 'VUdeE': function(_0x4daec0) {
      return _0x4daec0();
    }, 'kXKmr': function(_0x4736fe) {
      return _0x4736fe();
    }, 'qCxgd': function(_0x297bbc, _0x2c9e68) {
      return _0x297bbc(_0x2c9e68);
    }, 'QyALf': function(_0x2184f8, _0x407e42) {
      return _0x2184f8(_0x407e42);
    }, 'Vlewd': function(_0x2d25d1, _0x4b6e21) {
      return _0x2d25d1 >= _0x4b6e21;
    }, 'HSMEY': function(_0x3aea1e, _0x56e4ba) {
      return _0x3aea1e(_0x56e4ba);
    }, 'AIvCs': function(_0x4d754f) {
      return _0x4d754f();
    }
  };
  let _0x4b8faf = _0x2fb5ce => document['getElementBy' + 'Id'](_0x2fb5ce), _0x44fab0 = _0x4b8faf('ai-search-in' + 'put'), _0xa0671d = _0x4b8faf('sidebar-chat' + 's'), _0x270c6c = _0x4b8faf('new-chat-btn' + '-inline'), _0x1c8536 = _0x116fb8.RebFW(_0x4b8faf, 'ai-empty'), _0x358c90 = _0x4b8faf('ai-chat'), _0x33fa87 = _0x116fb8.HSMEY(_0x4b8faf, 'ai-chat-titl' + 'e'), _0x47bc93 = _0x4b8faf('ai-chat-dele' + 'te'), _0x5a4d05;
  window['addEventList' + 'ener']('storage', _0x2303d3 => {
    (!_0x2303d3.key || _0x2303d3.key === 'a3') && (_0x5a4d05 = void 0, _0x103fb7());
  });
  function _0x50e28a() {
    try {
      if (!_0x5a4d05) {
        let _0x5b9671 = JSON.parse(localStorage.getItem('a3') || '[]');
        _0x5a4d05 = Array.isArray(_0x5b9671) ? _0x5b9671: [];
      }
      return _0x5a4d05;
    } catch {
      return[];
    }
  }
  function _0x31ba76(_0x1d1031) {
    _0x5a4d05 = _0x1d1031;
    try {
      localStorage.setItem('a3', JSON.stringify(_0x1d1031));
    } catch {}
  }
  let _0x1296d7 = null;
  function _0x559977(_0x26afc1) {
    _0x5ae678 && _0xe26417(), _0x1296d7 = _0x26afc1;
    let _0x2f6394 = _0x50e28a().find(_0x49e894 => _0x49e894.id === _0x26afc1);
    if (!_0x2f6394) {
      _0x358c90.hidden = !0, _0x1c8536.hidden = !1, _0x103fb7();
      return;
    }
    _0x33fa87.textContent = _0x2f6394.name, _0x1c8536.hidden = !0, _0x358c90.hidden = !1, _0x225199(_0x2f6394), _0x103fb7(), _0x533143(), _0x1f37cb.disabled || _0x1f37cb.focus();
  }
  function _0x38d4cc() {
    let _0x5b8070 = _0x50e28a(), _0x3f9687 = {
      'id': Date.now() + '-' + Math.random().toString(36).slice(2, 8), 'name': 'New Chat', 'createdAt': Date.now()
    };
    _0x5b8070.unshift(_0x3f9687), _0x31ba76(_0x5b8070), _0x44fab0.value = '', _0x559977(_0x3f9687.id);
  }
  function _0x4c37d7(_0x5f18ed) {
    let _0x426c98 = _0x50e28a(), _0x1647ca = _0x426c98.find(_0x4e8360 => _0x4e8360.id === _0x5f18ed);
    if (!_0x1647ca || !window.confirm('Delete "' + _0x1647ca.name + '"?')) return;
    let _0x35b235 = _0x426c98.filter(_0x237775 => _0x237775.id !== _0x5f18ed);
    if (_0x31ba76(_0x35b235), _0x1296d7 === _0x5f18ed) {
      _0x35b235.length ? _0x116fb8.ceGXV(_0x559977, _0x35b235[0].id): _0x38d4cc();
      return;
    }
    _0x116fb8.mQsNE(_0x103fb7);
  }
  function _0x103fb7() {
    let _0xb12a99 = _0x44fab0.value.trim().toLowerCase(), _0x41f965 = _0x50e28a(), _0x569813 = _0x41f965.filter(_0x345877 => _0x345877.name.toLowerCase().includes(_0xb12a99));
    if (_0xa0671d.innerHTML = '', _0x569813.length) _0x569813.forEach(_0xe0fd6a => {
      let _0x3723cb = document['createElemen' + 't']('li');
      _0x3723cb.className = 'sidebar-chat' + '-row', _0xe0fd6a.id === _0x1296d7 && _0x3723cb.classList.add('current');
      let _0x1e66f5 = document['createElemen' + 't']('button');
      _0x1e66f5.type = 'button', _0x1e66f5.className = 'sidebar-chat' + '-item', _0x1e66f5.innerHTML = '<i data-luci' + 'de="message-' + 'square"></i>' + '<span class=' + '"sidebar-cha' + 't-name"></sp' + 'an>', _0x1e66f5['querySelecto' + 'r']('.sidebar-cha' + 't-name').textContent = _0xe0fd6a.name, _0x1e66f5['addEventList' + 'ener']('click', () => _0x559977(_0xe0fd6a.id));
      let _0x1a9082 = document['createElemen' + 't']('button');
      _0x1a9082.type = 'button', _0x1a9082.className = 'sidebar-chat' + '-delete', _0x1a9082.setAttribute('aria-label', 'Delete ' + _0xe0fd6a.name), _0x1a9082.innerHTML = '<i data-luci' + 'de="trash-2"' + '></i>', _0x1a9082['addEventList' + 'ener']('click', _0x55cabc => {
        _0x55cabc['stopPropagat' + 'ion'](), _0x4c37d7(_0xe0fd6a.id);
      }), _0x3723cb.append(_0x1e66f5, _0x1a9082), _0xa0671d.appendChild(_0x3723cb);
    });
    else {
      let _0x2b5c15 = document['createElemen' + 't']('li');
      _0x2b5c15.className = 'sidebar-chat' + 's-empty', _0x2b5c15.textContent = _0x41f965.length ? 'No chats mat' + 'ch your sear' + 'ch.': 'No chats yet' + '.', _0xa0671d.appendChild(_0x2b5c15);
    }
    _0x358bb6();
  }
  let _0x1f37cb = _0x4b8faf('ai-chat-inpu' + 't'), _0x2ce2e3 = _0x4b8faf('ai-chat-send'), _0x31a60a = _0x4b8faf('ai-chat-mess' + 'ages'), _0x510d69 = _0xfdb72(_0x31a60a), _0x59f0db = !1;
  function _0x1534b5(_0x3378df) {
    return Array.isArray(_0x3378df.messages) ? _0x3378df.messages: [];
  }
  let _0x44ff6b = /^(?:https?:\/\/[^/]+)?\/(?:api\/ai\/)?img\?(.+)$/, _0x278d6e = new Map();
  function _0x2d01e2(_0x254457) {
    return _0x278d6e.has(_0x254457) || _0x278d6e.set(_0x254457, _0x116fb8.ceGXV(fetch, _0x254457).then(async _0x3a9662 => {
      if (!_0x3a9662.ok) {
        let _0x2de067 = await _0x3a9662.json()['catch'](() => ({}));
        return _0x278d6e['delete'](_0x254457), {
          'error': _0x2de067.error || 'Couldn\'t cre' + 'ate that ima' + 'ge.'
        };
      }
      let _0xafe8d4 = await _0x3a9662.blob();
      return {
        'url': URL['createObject' + 'URL'](_0xafe8d4), 'ext': {
          'image/png': 'png', 'image/webp': 'webp'
        }
        [_0xafe8d4.type] || 'jpg'
      };
    })['catch'](() => (_0x278d6e['delete'](_0x254457), {
      'error': 'Couldn\'t rea' + 'ch the serve' + 'r.'
    }))), _0x278d6e.get(_0x254457);
  }
  function _0x236bdc(_0x3609a4, _0x3fe4b7, _0x2c8b1c) {
    let _0x189a8f = _0x44ff6b.exec(_0x3fe4b7);
    if (!_0x189a8f) return document['createTextNo' + 'de'](_0x3609a4 || '');
    let _0x4fe927 = '/api/ai/img?' + _0x189a8f[1], _0x922922 = document['createElemen' + 't']('div');
    _0x922922.className = 'ai-img';
    let _0x2e4b39 = document['createElemen' + 't']('div');
    return _0x2e4b39.className = 'ai-img-statu' + 's', _0x2e4b39.innerHTML = '<i data-luci' + 'de="image"><' + '/i><span></s' + 'pan>', _0x2e4b39['querySelecto' + 'r']('span').textContent = 'Creating ima' + 'ge… this can' + ' take up to ' + 'a minute', _0x922922.appendChild(_0x2e4b39), _0x2c8b1c ? _0x922922: (_0x2d01e2(_0x4fe927).then(_0x4f3ccb => {
      if (_0x4f3ccb.error) {
        _0x922922.classList.add('ai-img-faile' + 'd'), _0x2e4b39['querySelecto' + 'r']('span').textContent = _0x4f3ccb.error;
        return;
      }
      let _0x1a4736 = document['createElemen' + 't']('img');
      _0x1a4736.src = _0x4f3ccb.url, _0x1a4736.alt = _0x3609a4 || 'Generated im' + 'age';
      let _0x586952 = document['createElemen' + 't']('a');
      _0x586952.className = 'ai-img-save', _0x586952.href = _0x4f3ccb.url, _0x586952.download = ((_0x3609a4 || 'image').replace(/[^a-z0-9 _-]+/gi, '').trim().slice(0, 60) || 'image') + '.' + _0x4f3ccb.ext, _0x586952.title = 'Download', _0x586952.setAttribute('aria-label', 'Download ima' + 'ge'), _0x586952.innerHTML = '<i data-luci' + 'de="download' + '"></i>', _0x1a4736['addEventList' + 'ener']('load', () => _0x1194ee(), {
        'once': !0
      }), _0x922922['replaceChild' + 'ren'](_0x1a4736, _0x586952), _0x358bb6();
    }), _0x358bb6(), _0x922922);
  }
  let _0x4842f3 = !1, _0xcfa5f1 = 'none';
  function _0x4028f5(_0x229721) {
    let _0x19bc68 = _0x229721.classList.contains('ai-math-disp' + 'lay');
    try {
      ma.render(_0x229721.dataset.tex, _0x229721, {
        'displayMode': _0x19bc68, 'output': _0xcfa5f1 === 'ready' ? 'htmlAndMathm' + 'l': 'mathml', 'throwOnError': !1, 'trust': !1, 'strict': 'ignore'
      });
    } catch {
      _0x229721.textContent = _0x229721.dataset.tex;
    }
  }
  function _0x3619c7() {
    if (_0xcfa5f1 !== 'none') return;
    _0xcfa5f1 = 'loading';
    let _0x14f78d = document['createElemen' + 't']('link');
    _0x14f78d.rel = 'stylesheet', _0x14f78d.href = 'https://cdn.' + 'jsdelivr.net' + '/npm/katex@0' + '.16.22/dist/' + 'katex.min.cs' + 's', _0x14f78d.crossOrigin = 'anonymous', _0x14f78d.onload = () => {
      _0xcfa5f1 = 'ready', document['querySelecto' + 'rAll']('.ai-math[dat' + 'a-tex]').forEach(_0x4028f5);
    }, _0x14f78d.onerror = () => {
      _0xcfa5f1 = 'failed', _0x14f78d.remove();
    }, document.head.appendChild(_0x14f78d);
  }
  function _0xdc8cae(_0x1ec0fa, _0x1e3149) {
    let _0x4a5210 = document['createElemen' + 't'](_0x1e3149 ? 'div': 'span');
    return _0x4a5210.className = _0x1e3149 ? 'ai-math ai-m' + 'ath-display': 'ai-math', _0x4a5210.dataset.tex = _0x1ec0fa, _0x116fb8.RQJDv(_0x4028f5, _0x4a5210), _0x116fb8.mQsNE(_0x3619c7), _0x4a5210;
  }
  let _0x1a041d = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/, _0x43e5f6 = /^(?:\\\(([\s\S]+?)\\\)|\$((?!\s)[^$\n]+?(?<!\s))\$)$/;
  function _0x137fc1(_0x178da2, _0x3063e9) {
    _0x3063e9.split(/(!\[[^\]]*\]\([^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|\\\([\s\S]+?\\\)|\$(?!\s)[^$\n]+?(?<!\s)\$(?!\d))/)['forEach'](_0x237bbd => {
      if (!_0x237bbd) return;
      let _0x156c31 = /^!\[([^\]]*)\]\(([^)\s]+)\)$/['exec'](_0x237bbd), _0x49705b = _0x43e5f6['exec'](_0x237bbd);
      if (_0x49705b) _0x178da2['appendChild'](_0xdc8cae(_0x49705b[0x1] ?? _0x49705b[0x2], !0x1));
      else {
        if (_0x156c31) _0x178da2['appendChild'](_0x236bdc(_0x156c31[0x1], _0x156c31[0x2], _0x4842f3));
        else {
          if (/^`[^`]+`$/['test'](_0x237bbd)) {
            let _0x35c347 = document['createElemen' + 't']('code');
            _0x35c347.textContent = _0x237bbd.slice(1, -1), _0x178da2.appendChild(_0x35c347);
          } else {
            if (/^\*\*[^*]+\*\*$/['test'](_0x237bbd)) {
              let _0x5569a4 = document['createElemen' + 't']('strong');
              _0x5569a4.textContent = _0x237bbd.slice(2, -2), _0x178da2.appendChild(_0x5569a4);
            } else _0x178da2.appendChild(document['createTextNo' + 'de'](_0x237bbd));
          }
        }
      }
    });
  }
  function _0x5087a7(_0x34dca5) {
    var _0x4586dc = {
      'yGxOP': function(_0x2814ff, _0x476b42, _0x5c43ea) {
        return _0x2814ff(_0x476b42, _0x5c43ea);
      }, 'SoZtP': function(_0x1fe501) {
        return _0x1fe501();
      }, 'RSbLL': function(_0x22f584) {
        return _0x116fb8.mQsNE(_0x22f584);
      }
    };
    let _0x2150b3 = document['createDocume' + 'ntFragment'](), _0x313f39 = _0x34dca5.split('\n'), _0x4f8a09 = [], _0x22c4eb = null, _0x17d152 = () => {
      if (!_0x4f8a09.length) return;
      let _0x407bfc = document['createElemen' + 't']('div');
      _0x407bfc.className = 'ai-msg-text', _0x4586dc.yGxOP(_0x137fc1, _0x407bfc, _0x4f8a09.join('\n')), _0x2150b3.appendChild(_0x407bfc), _0x4f8a09 = [];
    }, _0x7e7adc = () => {
      _0x22c4eb && _0x2150b3.appendChild(_0x22c4eb), _0x22c4eb = null;
    };
    return _0x313f39.forEach(_0x293d9b => {
      let _0x71d95d = _0x293d9b.match(/^(#{1,6})\s+(.*)$/), _0x53e334 = _0x293d9b.match(/^\s*[-*]\s+(.*)$/), _0xa1db56 = _0x293d9b.match(/^\s*\d+[.)]\s+(.*)$/);
      if (_0x71d95d) {
        _0x17d152(), _0x4586dc.SoZtP(_0x7e7adc);
        let _0xb9d5a5 = document['createElemen' + 't']('div');
        _0xb9d5a5.className = 'ai-msg-headi' + 'ng', _0x137fc1(_0xb9d5a5, _0x71d95d[2]), _0x2150b3.appendChild(_0xb9d5a5);
      } else {
        if (_0x53e334 || _0xa1db56) {
          _0x4586dc.RSbLL(_0x17d152);
          let _0x3e34ba = _0xa1db56 ? 'ol': 'ul';
          (!_0x22c4eb || _0x22c4eb.tagName.toLowerCase() !== _0x3e34ba) && (_0x7e7adc(), _0x22c4eb = document['createElemen' + 't'](_0x3e34ba), _0x22c4eb.className = 'ai-msg-list');
          let _0x2a7593 = document['createElemen' + 't']('li');
          _0x137fc1(_0x2a7593, (_0x53e334 || _0xa1db56)[1]), _0x22c4eb.appendChild(_0x2a7593);
        } else _0x293d9b.trim() ? (_0x7e7adc(), _0x4f8a09.push(_0x293d9b)): (_0x17d152(), _0x7e7adc());
      }
    }), _0x116fb8.LjDik(_0x17d152), _0x116fb8.Mzluh(_0x7e7adc), _0x2150b3;
  }
  function _0xa10f66(_0x3e9d8a) {
    let _0x4b6727 = document['createDocume' + 'ntFragment']();
    return _0x3e9d8a.split(/```(?:[a-zA-Z0-9+-]*)\n?/)['forEach']((_0x366c14, _0x1192b3) => {
      if (_0x366c14) {
        if (_0x116fb8['QYFIe'](_0x1192b3 % 0x2, 0x1)) {
          let _0x1b3336 = document['createElemen' + 't']('pre'), _0x4d7c3c = document['createElemen' + 't']('code');
          _0x4d7c3c['textContent'] = _0x366c14['replace'](/\n$/, ''), _0x1b3336['appendChild'](_0x4d7c3c), _0x4b6727['appendChild'](_0x1b3336);
          return;
        }
        _0x366c14['split'](_0x1a041d)['forEach']((_0x4eef6d, _0x27ad79) => {
          _0x4eef6d && (_0x27ad79 % 0x2 == 0x1 ? _0x4b6727['appendChild'](_0xdc8cae(_0x4eef6d['slice'](0x2, -0x2), !0x0)): _0x4b6727['appendChild'](_0x5087a7(_0x4eef6d)));
        });
      }
    }), _0x4b6727;
  }
  function _0x416904(_0x25b0b0) {
    let _0x5e77e4 = document['createElemen' + 't']('div');
    _0x5e77e4['className'] = 'ai-msg\x20ai-ms' + 'g-' + _0x25b0b0['role'];
    let _0x241dee = document['createElemen' + 't']('div');
    if (_0x241dee['className'] = 'ai-msg-bubbl' + 'e', _0x25b0b0['role'] === 'assistant') _0x241dee['appendChild'](_0x116fb8['ceGXV'](_0xa10f66, _0x25b0b0['content']));
    else {
      if (_0x116fb8['TqtOd'](typeof _0x25b0b0['image'], 'string') && _0x25b0b0['image']['startsWith']('data:image/j' + 'peg;base64,')) {
        let _0x2dab9f = document['createElemen' + 't']('img');
        _0x2dab9f['className'] = 'ai-msg-image', _0x2dab9f['src'] = _0x25b0b0['image'], _0x2dab9f['alt'] = 'Uploaded ima' + 'ge', _0x241dee['appendChild'](_0x2dab9f);
      }
      if (_0x25b0b0['content']) {
        let _0x300892 = document['createElemen' + 't']('span');
        _0x300892['className'] = 'ai-msg-capti' + 'on', _0x300892['textContent'] = _0x25b0b0['content'], _0x241dee['appendChild'](_0x300892);
      }
    }
    return _0x25b0b0['error'] && _0x5e77e4['classList']['add']('ai-msg-error'), _0x5e77e4['appendChild'](_0x241dee), _0x241dee['querySelecto' + 'r']('.ai-msg-imag' + 'e') && _0x241dee['classList']['add']('has-image'), _0x5e77e4;
  }
  function _0x225199(_0x3633bc) {
    let _0x3be642 = _0x1534b5(_0x3633bc);
    if (_0x31a60a['innerHTML'] = '', !_0x3be642['length']) {
      _0x31a60a['innerHTML'] = _0x510d69, _0x116fb8['Mzluh'](_0x550eb7), _0x358bb6();
      return;
    }
    _0x3be642['forEach'](_0x44baf8 => _0x31a60a['appendChild'](_0x416904(_0x44baf8))), _0x1194ee();
  }
  function _0x1194ee() {
    _0x31a60a['scrollTop'] = _0x31a60a['scrollHeight'];
  }
  function _0x550eb7() {
    document['querySelecto' + 'rAll']('.ai-prompt-c' + 'ard')['forEach'](_0x446f88 => {
      _0x446f88['addEventList' + 'ener']('click', () => {
        _0x1f37cb['value'] = _0x446f88['dataset']['prompt'] || '', _0x202e83(), _0x1f37cb['disabled'] || _0x1f37cb['focus']();
      });
    });
  }
  _0x550eb7();
  function _0x598a65(_0x1e472e, _0x20962e) {
    let _0x5790ce = _0x50e28a(), _0x82b1fb = _0x5790ce['find'](_0x28fed7 => _0x28fed7['id'] === _0x1e472e);
    _0x82b1fb && (_0x82b1fb['messages'] = _0x1534b5(_0x82b1fb)['concat'](_0x20962e), _0x82b1fb['name'] === 'New Chat' && _0x20962e['role'] === 'user' && (_0x82b1fb['name'] = _0x20962e['content']['slice'](0x0, 0x28) + (_0x20962e['content']['length'] > 0x28 ? '…': ''), _0x33fa87['textContent'] = _0x82b1fb['name']), _0x31ba76(_0x5790ce), _0x20962e['role'] === 'user' && _0x103fb7());
  }
  function _0x353bd3(_0x3c6e66) {
    _0x59f0db = _0x3c6e66, _0x1f37cb['disabled'] = _0x3c6e66, _0x2ce2e3['disabled'] = _0x3c6e66 || !(_0x1f37cb['value']['trim']() || _0x5ae678);
  }
  function _0x4ddac4(_0x3d9184) {
    let _0x5b6552 = {
      'messages': _0x3d9184['map'](_0xb73d90 => ({
        'role': _0xb73d90['role'], 'content': _0xb73d90['content']
      }))
    };
    if (_0x116fb8['Mzluh'](_0x3c55af) !== _0x8ce353 && (_0x5b6552['model'] = _0x116fb8['OkXrR'](_0x3c55af)), _0x542a94(_0x3c55af())) for (let _0x3b2761 = _0x3d9184['length'] - 0x1; _0x3b2761 >= Math['max'](0x0, _0x3d9184['length'] - 0x14); _0x3b2761--) {
      let _0x14b856 = _0x3d9184[_0x3b2761]['id'] && _0x34d304['get'](_0x3d9184[_0x3b2761]['id']);
      if (_0x14b856) {
        _0x5b6552['image'] = _0x14b856, _0x5b6552['imageAt'] = _0x3b2761;
        break;
      }
    }
    return _0x5b6552;
  }
  function _0x4d9eb3() {
    let _0xed75d7 = document['createElemen' + 't']('div');
    return _0xed75d7['className'] = 'ai-msg ai-ms' + 'g-assistant ' + 'ai-msg-typin' + 'g', _0xed75d7['innerHTML'] = '<div class="' + 'ai-msg-bubbl' + 'e\x22><span></s' + 'pan><span></' + 'span><span><' + '/span></div>', _0x31a60a['appendChild'](_0xed75d7), _0x1194ee(), _0xed75d7;
  }
  let _0x4b09e1 = _0x4b8faf('ai-chat-atta' + 'ch'), _0x388381 = _0x4b8faf('ai-chat-file'), _0x137fb6 = _0x4b8faf('ai-chat-atta' + 'chment'), _0x34d304 = new Map(), _0x5ae678 = null, _0x8ce353 = 'gpt-5.6-luna', _0x270fe2 = {
    'id': 'command-a-vi' + 'sion', 'name': 'Command\x20A\x20Vi' + 'sion'
  }, _0x918561 = {
    [_0x8ce353]: 'GPT-5.6\x20Luna', [_0x270fe2['id']]: _0x270fe2['name'], 'gpt-4.1': _0x270fe2['name']
  }, _0x5c886b = !0x1, _0x119204 = null, _0x542a94 = _0x32f989 => _0x32f989 === _0x270fe2['id'] || _0x32f989 === 'gpt-4.1' || !!_0x53c5e2['find'](_0xb5d20 => _0xb5d20['id'] === _0x32f989)?.['vision'];
  function _0x3c55af() {
    return _0x5c886b ? _0x537871 || _0x8ce353: _0x116fb8['wLGDi'](_0x50e28a)['find'](_0x24ed55 => _0x24ed55['id'] === _0x1296d7)?.['model'] || _0x8ce353;
  }
  function _0x533143() {
    let _0x274fd7 = document['querySelecto' + 'r']('.ai-model-tr' + 'igger span'), _0x2aa419 = _0x3c55af();
    _0x274fd7 && (_0x274fd7['textContent'] = _0x53c5e2['find'](_0x54e75f => _0x54e75f['id'] === _0x2aa419)?.['name'] || _0x918561[_0x2aa419] || _0x2aa419);
  }
  function _0x4e8059(_0x455138) {
    if (_0x5c886b) {
      _0x537871 = _0x455138;
      try {
        localStorage['setItem'](_0x537342, _0x455138);
      } catch {}
    } else {
      let _0x5c4a9d = _0x116fb8['Mzluh'](_0x50e28a), _0x44b26d = _0x5c4a9d['find'](_0x52cb78 => _0x52cb78['id'] === _0x1296d7);
      if (!_0x44b26d) return;
      _0x116fb8['NTdWD'](_0x455138, _0x8ce353) ? delete _0x44b26d['model']: _0x44b26d['model'] = _0x455138, _0x31ba76(_0x5c4a9d);
    }
    _0x116fb8['mQsNE'](_0x533143);
  }
  function _0x5492ca() {
    _0x5ae678 && !_0x542a94(_0x3c55af()) && (_0x119204 = null, _0xe26417());
  }
  function _0x202e83() {
    _0x2ce2e3['disabled'] = _0x59f0db || !(_0x1f37cb['value']['trim']() || _0x5ae678);
  }
  async function _0x183ddc(_0xec6f24) {
    let _0x54f971 = URL['createObject' + 'URL'](_0xec6f24);
    try {
      let _0x5883e0 = new Image();
      _0x5883e0['src'] = _0x54f971, await _0x5883e0['decode']();
      let _0x47d1f6 = (_0x153e44, _0x16d094) => {
        let _0x474e20 = Math['min'](0x1, _0x116fb8['dAZzo'](_0x153e44, Math['max'](_0x5883e0['naturalWidth'], _0x5883e0['naturalHeigh' + 't']))), _0x200608 = document['createElemen' + 't']('canvas');
        _0x200608['width'] = Math['max'](0x1, Math['round'](_0x5883e0['naturalWidth'] * _0x474e20)), _0x200608['height'] = Math['max'](0x1, Math['round'](_0x5883e0['naturalHeigh' + 't'] * _0x474e20));
        let _0x53921d = _0x200608['getContext']('2d');
        return _0x53921d['fillStyle'] = '#fff', _0x53921d['fillRect'](0x0, 0x0, _0x200608['width'], _0x200608['height']), _0x53921d['drawImage'](_0x5883e0, 0x0, 0x0, _0x200608['width'], _0x200608['height']), _0x200608['toDataURL']('image/jpeg', _0x16d094);
      };
      return {
        'full': _0x47d1f6(0x620, 0.85), 'thumb': _0x116fb8['easWs'](_0x47d1f6, 0x140, 0.7)
      };
    } finally {
      URL['revokeObject' + 'URL'](_0x54f971);
    }
  }
  async function _0x1113cb(_0x2f2653) {
    if (_0x2f2653 && _0x2f2653['type']['startsWith']('image/') && !_0x59f0db) {
      try {
        _0x5ae678 = await _0x183ddc(_0x2f2653);
      } catch {
        window['alert']('Couldn\x27t\x20rea' + 'd\x20that\x20image' + '.');
        return;
      }
      _0x542a94(_0x116fb8['Mzluh'](_0x3c55af)) || (_0x119204 = _0x3c55af(), _0x116fb8['RebFW'](_0x4e8059, _0x270fe2['id'])), _0x137fb6['querySelecto' + 'r']('img')['src'] = _0x5ae678['thumb'], _0x137fb6['hidden'] = !0x1, _0x202e83(), _0x1f37cb['focus']();
    }
  }
  function _0xe26417() {
    _0x119204 &&= (_0x4e8059(_0x119204), null), _0x5ae678 = null, _0x137fb6['hidden'] = !0x0, _0x137fb6['querySelecto' + 'r']('img')['removeAttrib' + 'ute']('src'), _0x388381['value'] = '', _0x202e83();
  }
  _0x4b09e1['addEventList' + 'ener']('click', () => _0x388381['click']()), _0x388381['addEventList' + 'ener']('change', () => _0x1113cb(_0x388381['files'][0x0])), _0x4b8faf('ai-chat-atta' + 'chment-remov' + 'e')['addEventList' + 'ener']('click', _0xe26417), _0x1f37cb['addEventList' + 'ener']('paste', _0x93aed9 => {
    let _0x484dd2 = [..._0x93aed9['clipboardDat' + 'a']?.['files'] || []]['find'](_0xf651f6 => _0xf651f6['type']['startsWith']('image/'));
    _0x484dd2 && (_0x93aed9['preventDefau' + 'lt'](), _0x1113cb(_0x484dd2));
  }), _0x358c90['addEventList' + 'ener']('dragover', _0x3eae57 => _0x3eae57['preventDefau' + 'lt']()), _0x358c90['addEventList' + 'ener']('drop', _0x29e2eb => {
    let _0x82e66a = [..._0x29e2eb['dataTransfer']?.['files'] || []]['find'](_0x3783b8 => _0x3783b8['type']['startsWith']('image/'));
    _0x82e66a && (_0x29e2eb['preventDefau' + 'lt'](), _0x1113cb(_0x82e66a));
  });
  async function _0x4ad9d4() {
    var _0x137310 = {
      'Dmoce': function(_0xc41227) {
        return _0x116fb8['LRQOQ'](_0xc41227);
      }
    };
    let _0x224c9c = _0x1f37cb['value']['trim']();
    if (!_0x224c9c && !_0x5ae678 || _0x59f0db || !_0x1296d7) return;
    let _0x49c8e0 = _0x5ae678, _0x225cf6 = _0x224c9c || (_0x49c8e0 ? 'What is in t' + 'his\x20image?': ''), _0x56fb08 = _0x1296d7, _0x580f1c = _0x50e28a()['find'](_0x92f71d => _0x92f71d['id'] === _0x56fb08);
    if (!_0x580f1c) return;
    _0x1534b5(_0x580f1c)['length'] || (_0x31a60a['innerHTML'] = ''), _0x1f37cb['value'] = '', _0x49c8e0 && (_0x119204 = null, _0x116fb8['LjDik'](_0xe26417)), _0x353bd3(!0x0);
    let _0x177e8d = {
      'role': 'user', 'content': _0x225cf6
    };
    _0x49c8e0 && (_0x177e8d['id'] = Date['now']() + '-' + Math['random']()['toString'](0x24)['slice'](0x2, 0x8), _0x177e8d['image'] = _0x49c8e0['thumb'], _0x34d304['set'](_0x177e8d['id'], _0x49c8e0['full'])), _0x598a65(_0x56fb08, _0x177e8d), _0x31a60a['appendChild'](_0x416904(_0x177e8d)), _0x1194ee();
    let _0x21e0e7 = _0x4d9eb3(), _0x353d0a = _0x116fb8['ceGXV'](_0x1534b5, _0x50e28a()['find'](_0x56a127 => _0x56a127['id'] === _0x56fb08)), _0x5509a7 = null, _0x356acb = '', _0x3f47c5 = 0x0, _0x3eb910 = () => {
      if (_0x3f47c5 = 0x0, _0x1296d7 === _0x56fb08) {
        if (!_0x5509a7?.['isConnected']) {
          _0x21e0e7['remove']();
          let _0x31aa31 = _0x416904({
            'role': 'assistant', 'content': ''
          });
          _0x5509a7 = _0x31aa31['querySelecto' + 'r']('.ai-msg-bubb' + 'le'), _0x31a60a['appendChild'](_0x31aa31);
        }
        _0x5509a7['innerHTML'] = '', _0x4842f3 = !0x0;
        try {
          _0x5509a7['appendChild'](_0xa10f66(_0x356acb));
        } finally {
          _0x4842f3 = !0x1;
        }
        _0x137310['Dmoce'](_0x1194ee);
      }
    }, _0x31cd5d = _0x4ddac4(_0x353d0a);
    try {
      let _0x3eda32 = await _0x116fb8['easWs'](fetch, '/api/ai/chat', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify'](_0x31cd5d)
      });
      if (!_0x3eda32['ok'] || !_0x3eda32['body']) {
        let _0x35609d = await _0x3eda32['json']()['catch'](() => ({}));
        _0x21e0e7['remove'](), _0x35609d['usage'] && _0x116fb8['CMxgI'](_0x15a946, _0x35609d['usage']);
        let _0x331300 = {
          'role': 'assistant', 'content': _0x35609d['error'] || 'Something we' + 'nt wrong.', 'error': !0x0
        };
        _0x598a65(_0x56fb08, _0x331300), _0x1296d7 === _0x56fb08 && (_0x31a60a['appendChild'](_0x116fb8['CMxgI'](_0x416904, _0x331300)), _0x1194ee());
        return;
      }
      let _0x3ec06c = _0x3eda32['body']['getReader'](), _0x1df2a1 = new TextDecoder(), _0x28ac45 = '', _0x1251c6 = null, _0x34d0a4 = !0x1;
      for (; ; ) {
        let {
          done: _0xbe97ca, value: _0x5ef4f9
        }
        = await _0x3ec06c['read']();
        if (_0xbe97ca) break;
        _0x28ac45 += _0x1df2a1['decode'](_0x5ef4f9, {
          'stream': !0x0
        });
        let _0x579fd7 = _0x28ac45['split']('\x0a\x0a');
        _0x28ac45 = _0x579fd7['pop']();
        for (let _0x3a871d of _0x579fd7) {
          let _0x57b857 = _0x3a871d['split']('\x0a')['find'](_0x1dff21 => _0x1dff21['startsWith']('data:'));
          if (!_0x57b857) continue;
          let _0x781fc7;
          try {
            _0x781fc7 = JSON['parse'](_0x57b857['slice'](0x5)['trim']());
          } catch {
            continue;
          }
          _0x781fc7['delta'] && (_0x356acb += _0x781fc7['delta'], _0x3f47c5 ||= requestAnimationFrame(_0x3eb910)), _0x781fc7['error'] && (_0x1251c6 = _0x781fc7['error']), _0x781fc7['truncated'] && (_0x34d0a4 = !0x0), _0x781fc7['usage'] && _0x15a946(_0x781fc7['usage']);
        }
      }
      cancelAnimationFrame(_0x3f47c5), _0x21e0e7['remove']();
      let _0x388aaa = _0x356acb['trim']();
      if (_0x388aaa) {
        let _0x5ca533 = {
          'role': 'assistant', 'content': _0x388aaa
        };
        _0x116fb8['easWs'](_0x598a65, _0x56fb08, _0x5ca533), _0x116fb8['WVAoc'](_0x1296d7, _0x56fb08) && (_0x5509a7?.['isConnected'] ? _0x5509a7['parentNode']['replaceWith'](_0x416904(_0x5ca533)): _0x31a60a['appendChild'](_0x416904(_0x5ca533)));
      }
      if (_0x34d0a4 && _0x1296d7 === _0x56fb08) {
        let _0x5ecdc5 = document['createElemen' + 't']('div');
        _0x5ecdc5['className'] = 'ai-msg ai-ms' + 'g-note', _0x5ecdc5['textContent'] = 'Response\x20hit' + '\x20the\x20length\x20' + 'limit.', _0x31a60a['appendChild'](_0x5ecdc5);
      }
      if (_0x1251c6) {
        let _0xfed23 = {
          'role': 'assistant', 'content': _0x1251c6, 'error': !0x0
        };
        _0x116fb8['easWs'](_0x598a65, _0x56fb08, _0xfed23), _0x1296d7 === _0x56fb08 && _0x31a60a['appendChild'](_0x116fb8['CMxgI'](_0x416904, _0xfed23));
      }
      _0x1296d7 === _0x56fb08 && _0x1194ee();
    } catch {
      _0x21e0e7['remove']();
      let _0x278910 = _0x356acb['trim']() ? {
        'role': 'assistant', 'content': _0x356acb['trim']()
      }
      : {
        'role': 'assistant', 'content': 'Could not re' + 'ach the serv' + 'er.', 'error': !0x0
      };
      _0x598a65(_0x56fb08, _0x278910), _0x1296d7 === _0x56fb08 && (_0x5509a7?.['isConnected'] ? _0x5509a7['parentNode']['replaceWith'](_0x416904(_0x278910)): _0x31a60a['appendChild'](_0x416904(_0x278910)));
    } finally {
      cancelAnimationFrame(_0x3f47c5), _0x353bd3(!0x1), _0x1296d7 === _0x56fb08 && _0x1f37cb['focus']();
    }
  }
  _0x1f37cb['disabled'] = !0x1, _0x1f37cb['addEventList' + 'ener']('input', _0x202e83), _0x1f37cb['addEventList' + 'ener']('keydown', _0x169165 => {
    _0x169165['key'] === 'Enter' && !_0x169165['shiftKey'] && (_0x169165['preventDefau' + 'lt'](), _0x4ad9d4());
  }), _0x2ce2e3['addEventList' + 'ener']('click', _0x4ad9d4), _0x47bc93['addEventList' + 'ener']('click', () => {
    _0x1296d7 && _0x4c37d7(_0x1296d7);
  }), _0x270c6c['addEventList' + 'ener']('click', _0x38d4cc);
  let _0x44c52a;
  _0x44fab0['addEventList' + 'ener']('input', () => {
    clearTimeout(_0x44c52a), _0x44c52a = setTimeout(_0x103fb7, 0x96);
  });
  let _0x3f09dc = _0x4b8faf('ai-chat-shar' + 'e'), _0x563b6e = _0x116fb8['QyALf'](_0x4b8faf, 'ai-share'), _0x251c92 = _0x4b8faf('ai-share-vid' + 'eo'), _0x1bb535 = _0x4b8faf('ai-share-sto' + 'p'), _0x33d275 = _0x4b8faf('ai-share-inp' + 'ut'), _0x435129 = _0x4b8faf('ai-share-sen' + 'd'), _0x175d35 = _0x4b8faf('ai-share-out' + 'put'), _0x57599b = _0x4b8faf('ai-share-emp' + 'ty'), _0x114085 = _0x4b8faf('ai-share-sta' + 'ndby'), _0x3bee38 = !!(navigator['mediaDevices'] && navigator['mediaDevices']['getDisplayMe' + 'dia']), _0x521ac0 = null, _0x486097 = !0x1, _0x27ecf7 = null;
  function _0x18ae76() {
    var _0x4d3358 = {
      'inrDf': function(_0x2f6720, _0x23b4de, _0x1dce82) {
        return _0x2f6720(_0x23b4de, _0x1dce82);
      }
    };
    return _0x251c92['readyState'] >= 0x2 && _0x251c92['videoWidth'] ? Promise['resolve'](): new Promise(_0x4d698d => {
      let _0x4d45d6 = () => _0x4d698d();
      _0x251c92['requestVideo' + 'FrameCallbac' + 'k'] ? _0x251c92['requestVideo' + 'FrameCallbac' + 'k'](_0x4d45d6): _0x251c92['addEventList' + 'ener']('loadeddata', _0x4d45d6, {
        'once': !0x0
      }), _0x4d3358['inrDf'](setTimeout, _0x4d45d6, 0x7d0);
    });
  }
  function _0x130199() {
    let _0xca4093 = _0x251c92['videoWidth'], _0xf9c117 = _0x251c92['videoHeight'];
    if (!_0xca4093 || !_0xf9c117 || _0x251c92['readyState'] < 0x2) return null;
    let _0x233cab = Math['min'](0x1, 0x500 / _0xca4093), _0x44229f = document['createElemen' + 't']('canvas');
    return _0x44229f['width'] = Math['round'](_0x116fb8['kfBnl'](_0xca4093, _0x233cab)), _0x44229f['height'] = Math['round'](_0xf9c117 * _0x233cab), _0x44229f['getContext']('2d')['drawImage'](_0x251c92, 0x0, 0x0, _0x44229f['width'], _0x44229f['height']), _0x44229f['toDataURL']('image/jpeg', 0.72);
  }
  let _0x6b5dca = {
    'width': 0x12c, 'height': 0x190
  };
  function _0x156653(_0xdcbea) {
    document['querySelecto' + 'rAll']('link[rel=\x22st' + 'ylesheet"], ' + 'style')['forEach'](_0x406aa6 => {
      let _0xb15c3b = _0x406aa6['cloneNode'](!0x0);
      _0xb15c3b['tagName'] === 'LINK' && (_0xb15c3b['href'] = _0x406aa6['href']), _0xdcbea['head']['appendChild'](_0xb15c3b);
    });
  }
  function _0x3f7162() {
    let _0x2e881d = [window];
    try {
      window['top'] && window['top'] !== window && _0x2e881d['unshift'](window['top']);
    } catch {}for (let _0x12b26b of _0x2e881d) try {
      let _0x179b80 = _0x12b26b['documentPict' + 'ureInPicture'];
      if (_0x179b80 && _0x179b80['requestWindo' + 'w']) return _0x179b80;
    } catch {}return null;
  }
  function _0x5dc6db() {
    let _0x7e5f63 = window['screen'] || {}, _0x3ad4c3 = _0x7e5f63['availLeft'] || 0x0, _0x4208cb = _0x7e5f63['availTop'] || 0x0;
    return {
      'left': Math['round'](_0x116fb8['XBHTe'](_0x3ad4c3, _0x7e5f63['availWidth'] || window['innerWidth']) - _0x6b5dca['width'] - 0x10), 'top': Math['round'](_0x116fb8['XBHTe'](_0x4208cb, _0x7e5f63['availHeight'] || window['innerHeight']) - _0x6b5dca['height'] - 0x10)
    };
  }
  async function _0x43197a() {
    let _0x38187b = _0x3f7162();
    if (_0x38187b) try {
      _0x27ecf7 = await _0x38187b['requestWindo' + 'w']({
        ..._0x6b5dca, 'disallowReturnToOpener': !0x0
      });
    } catch {
      _0x27ecf7 = null;
    }
    if (!_0x27ecf7) {
      let {
        left: _0x3cb20b, top: _0xab2f71
      }
      = _0x116fb8['xulsG'](_0x5dc6db);
      _0x27ecf7 = window['open']('', 'achroma-scre' + 'en-share', 'popup=yes,wi' + 'dth=' + _0x6b5dca['width'] + ',height=' + _0x6b5dca['height'] + ',left=' + _0x3cb20b + ',top=' + _0xab2f71);
    }
    return _0x27ecf7 ? (_0x156653(_0x27ecf7['document']), _0x27ecf7['document']['title'] = 'Ask about yo' + 'ur\x20screen', _0x27ecf7['document']['body']['className'] = 'ai-share-det' + 'ached', _0x27ecf7['document']['body']['appendChild'](_0x563b6e), _0x563b6e['hidden'] = !0x1, _0x27ecf7['addEventList' + 'ener']('pagehide', () => _0xed7fa5()), !0x0): !0x1;
  }
  function _0x229f56() {
    _0x563b6e['hidden'] || _0x27ecf7 || (_0x563b6e['style']['left'] = '', _0x563b6e['style']['top'] = '');
  }
  function _0x439f35() {
    _0x251c92['srcObject'] = _0x521ac0, ['loadeddata', 'playing']['forEach'](_0x285973 => _0x251c92['addEventList' + 'ener'](_0x285973, () => {
      _0x114085['hidden'] = !0x0;
    }, {
      'once': !0x0
    })), _0x251c92['play']()['catch'](() => {});
  }
  function _0x2218cb() {
    if (!_0x27ecf7) return;
    let _0x2c81c2 = _0x27ecf7;
    _0x27ecf7 = null, _0x563b6e['parentElemen' + 't'] !== document['body'] && document['body']['appendChild'](_0x563b6e);
    try {
      _0x2c81c2['close']();
    } catch {}
  }
  function _0xed7fa5() {
    _0x521ac0 && _0x521ac0['getTracks']()['forEach'](_0x20084d => _0x20084d['stop']()), _0x521ac0 = null, _0x251c92['srcObject'] = null, _0x114085['hidden'] = !0x1, _0x2218cb(), _0x563b6e['hidden'] = !0x0, _0x3f09dc['classList']['remove']('sharing'), _0x33d275['value'] = '', _0x435129['disabled'] = !0x0;
  }
  async function _0x339413() {
    if (_0x521ac0) {
      _0xed7fa5();
      return;
    }
    if (!_0x3bee38) {
      window['alert']('Screen\x20shari' + 'ng needs a b' + 'rowser that ' + 'supports\x20it,' + ' over https ' + 'or localhost' + '.');
      return;
    }
    _0x3ec534(), await _0x43197a() || (_0x563b6e['hidden'] = !0x1, _0x229f56());
    try {
      _0x521ac0 = await navigator['mediaDevices']['getDisplayMe' + 'dia']({
        'video': {
          'frameRate': 0x5
        }, 'audio': !0x1
      });
    } catch {
      _0x116fb8['VUdeE'](_0x2218cb), _0x563b6e['hidden'] = !0x0;
      return;
    }
    _0x3f09dc['classList']['add']('sharing'), _0x439f35(), _0x116fb8['xulsG'](_0x18ae76)['then'](() => {
      _0x251c92['readyState'] >= 0x2 && _0x251c92['videoWidth'] && (_0x114085['hidden'] = !0x0);
    }), _0x33d275['focus'](), _0x521ac0['getVideoTrac' + 'ks']()['forEach'](_0x226f07 => _0x226f07['addEventList' + 'ener']('ended', _0xed7fa5));
  }
  function _0x3ec534() {
    _0x175d35['querySelecto' + 'rAll']('.ai-share-q,' + ' .ai-share-a')['forEach'](_0x419e7f => _0x419e7f['remove']()), _0x57599b['hidden'] = !0x1;
  }
  async function _0x4fa947() {
    let _0x5345cf = _0x33d275['value']['trim']();
    if (!_0x5345cf || _0x486097 || !_0x521ac0) return;
    await _0x116fb8['kXKmr'](_0x18ae76);
    let _0x17e9f9 = _0x130199();
    if (!_0x17e9f9) {
      window['alert']('Could not re' + 'ad the share' + 'd screen yet' + ' — try again' + '\x20in\x20a\x20second' + '.');
      return;
    }
    _0x486097 = !0x0, _0x33d275['value'] = '', _0x33d275['disabled'] = !0x0, _0x435129['disabled'] = !0x0, _0x57599b['hidden'] = !0x0;
    let _0x1c9e9b = document['createElemen' + 't']('div');
    _0x1c9e9b['className'] = 'ai-share-q', _0x1c9e9b['textContent'] = _0x5345cf;
    let _0x2a3a3f = document['createElemen' + 't']('div');
    _0x2a3a3f['className'] = 'ai-share-a', _0x175d35['append'](_0x1c9e9b, _0x2a3a3f), _0x175d35['scrollTop'] = _0x175d35['scrollHeight'];
    let _0x22b5d2 = '';
    _0x116fb8['RQJDv'](_0x4ddac4, history);
    try {
      let _0x3c980e = await fetch('/api/ai/chat', {
        'method': 'POST', 'headers': {
          'Content-Type': 'application/' + 'json'
        }, 'body': JSON['stringify']({
          'messages': [{
            'role': 'user', 'content': _0x5345cf
          }], 'image': _0x17e9f9
        })
      });
      if (!_0x3c980e['ok'] || !_0x3c980e['body']) {
        let _0x2d364e = await _0x3c980e['json']()['catch'](() => ({}));
        _0x2d364e['usage'] && _0x116fb8['qCxgd'](_0x15a946, _0x2d364e['usage']), _0x2a3a3f['classList']['add']('error'), _0x2a3a3f['textContent'] = _0x2d364e['error'] || 'Something we' + 'nt\x20wrong.';
        return;
      }
      let _0x4da28b = _0x3c980e['body']['getReader'](), _0x3fbc52 = new TextDecoder(), _0x188ec2 = '';
      for (; ; ) {
        let {
          done: _0x1c2ec5, value: _0x564264
        }
        = await _0x4da28b['read']();
        if (_0x1c2ec5) break;
        _0x188ec2 += _0x3fbc52['decode'](_0x564264, {
          'stream': !0x0
        });
        let _0x445c7b = _0x188ec2['split']('\x0a\x0a');
        _0x188ec2 = _0x445c7b['pop']();
        for (let _0x124173 of _0x445c7b) {
          let _0x46db1a = _0x124173['split']('\x0a')['find'](_0x2314ae => _0x2314ae['startsWith']('data:'));
          if (!_0x46db1a) continue;
          let _0x16ed25;
          try {
            _0x16ed25 = JSON['parse'](_0x46db1a['slice'](0x5)['trim']());
          } catch {
            continue;
          }
          _0x16ed25['delta'] && (_0x22b5d2 += _0x16ed25['delta'], _0x2a3a3f['innerHTML'] = '', _0x2a3a3f['appendChild'](_0x116fb8['RebFW'](_0xa10f66, _0x22b5d2)), _0x175d35['scrollTop'] = _0x175d35['scrollHeight']), _0x16ed25['error'] && (_0x2a3a3f['classList']['add']('error'), _0x2a3a3f['textContent'] = _0x16ed25['error']), _0x16ed25['usage'] && _0x15a946(_0x16ed25['usage']);
        }
      }
      !_0x22b5d2['trim']() && !_0xf3ee20(_0x2a3a3f) && (_0x2a3a3f['classList']['add']('error'), _0x2a3a3f['textContent'] = 'No response ' + '— try asking' + ' differently' + '.');
    } catch {
      _0x2a3a3f['classList']['add']('error'), _0x2a3a3f['textContent'] = 'Could not re' + 'ach the serv' + 'er.';
    } finally {
      _0x486097 = !0x1, _0x33d275['disabled'] = !0x1, _0x435129['disabled'] = !_0x33d275['value']['trim'](), _0x33d275['focus'](), _0x175d35['scrollTop'] = _0x175d35['scrollHeight'];
    }
  }
  _0x3bee38 || (_0x3f09dc['hidden'] = !0x0), _0x3f09dc['addEventList' + 'ener']('click', _0x339413), _0x1bb535['addEventList' + 'ener']('click', _0xed7fa5), _0x435129['addEventList' + 'ener']('click', _0x4fa947), _0x33d275['addEventList' + 'ener']('input', () => {
    _0x435129['disabled'] = _0x486097 || !_0x33d275['value']['trim']();
  }), _0x33d275['addEventList' + 'ener']('keydown', _0xdcd60a => {
    _0xdcd60a['key'] === 'Enter' && !_0xdcd60a['shiftKey'] && (_0xdcd60a['preventDefau' + 'lt'](), _0x4fa947());
  }), window['addEventList' + 'ener']('pagehide', _0xed7fa5), window['addEventList' + 'ener']('beforeunload', _0x2218cb);
  let _0x23ac77 = {
    'plan': 'Free', 'resetsIn': '—', 'requests': {
      'used': 0x0, 'limit': 0x0
    }, 'tokens': {
      'used': 0x0, 'limit': 0x0
    }
  };
  function _0x15a946(_0x5ea43f) {
    _0x23ac77 = _0x5ea43f, _0xb46941();
  }
  async function _0x1911d8() {
    try {
      let _0x6349bf = await _0x116fb8['QyALf'](fetch, '/api/ai/usag' + 'e');
      _0x6349bf['ok'] && _0x15a946(await _0x6349bf['json']());
    } catch {}
  }
  function _0x3ae26d(_0x66a41b) {
    return _0x66a41b >= 0xf4240 ? (_0x66a41b / 0xf4240)['toFixed'](_0x66a41b >= 0x989680 ? 0x0: 0x1) + 'M': _0x66a41b >= 0x3e8 ? (_0x66a41b / 0x3e8)['toFixed'](_0x116fb8['Vlewd'](_0x66a41b, 0x2710) ? 0x0: 0x1) + 'K': String(_0x66a41b);
  }
  function _0x2cd1aa(_0x2fbe98) {
    return _0x2fbe98['limit'] ? Math['min'](0x64, _0x2fbe98['used'] / _0x2fbe98['limit'] * 0x64): 0x0;
  }
  function _0x4b36b2(_0x3be2ab, _0x2decab, _0x4be4a9) {
    let _0x45f8c4 = document['querySelecto' + 'r']('.ai-usage-me' + 'ter[data-met' + 'er="' + _0x3be2ab + '\x22]'), _0x947ea = _0x4b8faf('usage-' + _0x3be2ab), _0x44478a = _0x4b8faf('usage-' + _0x3be2ab + '-bar');
    _0x45f8c4 && _0x947ea && _0x44478a && (_0x947ea['textContent'] = _0x4be4a9, _0x44478a['style']['width'] = _0x2decab + '%', _0x45f8c4['classList']['toggle']('near-limit', _0x2decab >= 0x5a));
  }
  function _0xe77857(_0x170783, _0x37d29b) {
    _0x4b36b2(_0x170783, _0x2cd1aa(_0x37d29b), _0x3ae26d(_0x37d29b['used']) + ' / ' + _0x3ae26d(_0x37d29b['limit']));
  }
  function _0xb46941() {
    _0x116fb8['RebFW'](_0x4b8faf, 'usage-reset')['textContent'] = 'Resets\x20in\x20' + _0x23ac77['resetsIn'], _0xe77857('requests', _0x23ac77['requests']), _0xe77857('tokens', _0x23ac77['tokens']);
    let _0x4cf382 = Math['max'](_0x2cd1aa(_0x23ac77['requests']), _0x2cd1aa(_0x23ac77['tokens']));
    _0x4b36b2('total', _0x4cf382, Math['round'](_0x4cf382) + '%');
  }
  _0xb46941(), _0x1911d8();
  let _0x537342 = 'achroma-ai-m' + 'odel', _0x537871 = null, _0x53c5e2 = [];
  ((async() => {
    let _0x5c5595;
    try {
      let _0x2d90a8 = await fetch('/api/ai/mode' + 'ls');
      if (!_0x2d90a8['ok']) return;
      _0x5c5595 = await _0x2d90a8['json']();
    } catch {
      return;
    }
    if (!_0x5c5595?.['premium'] || !Array['isArray'](_0x5c5595['models']) || !_0x5c5595['models']['length']) return;
    let _0x3f9693 = _0x5c5595['models'];
    _0x53c5e2 = _0x3f9693, _0x5c886b = !0x0;
    let _0x45cedf = document['querySelecto' + 'r']('.ai-model-tr' + 'igger'), _0x4511cf = document['querySelecto' + 'r']('.ai-model-pi' + 'cker');
    if (!_0x45cedf || !_0x4511cf) return;
    let _0x31c642 = null;
    try {
      _0x31c642 = localStorage['getItem'](_0x537342);
    } catch {}_0x537871 = _0x3f9693['some'](_0x3ecba5 => _0x3ecba5['id'] === _0x31c642) ? _0x31c642: _0x5c5595['default'], _0x45cedf['setAttribute']('role', 'button'), _0x45cedf['tabIndex'] = 0x0, _0x45cedf['setAttribute']('aria-haspopu' + 'p', 'listbox'), _0x45cedf['setAttribute']('aria-expande' + 'd', 'false'), _0x45cedf['innerHTML'] = '<span></span' + '><i\x20data-luc' + 'ide=\x22chevron' + '-down"></i>', _0x533143(), _0x5492ca();
    let _0x43fe3d = document['createElemen' + 't']('div');
    _0x43fe3d['className'] = 'ai-model-men' + 'u', _0x43fe3d['hidden'] = !0x0;
    let _0x491610 = document['createElemen' + 't']('input');
    _0x491610['className'] = 'ai-model-sea' + 'rch', _0x491610['placeholder'] = 'Search ' + _0x3f9693['length'] + ' models', _0x491610['autocomplete'] = 'off';
    let _0x12aeb0 = document['createElemen' + 't']('ul');
    _0x12aeb0['className'] = 'ai-model-lis' + 't', _0x12aeb0['setAttribute']('role', 'listbox'), _0x43fe3d['append'](_0x491610, _0x12aeb0), _0x4511cf['appendChild'](_0x43fe3d);
    function _0x215180() {
      let _0xe68840 = _0x491610['value']['trim']()['toLowerCase']();
      _0x12aeb0['innerHTML'] = '', _0x3f9693['filter'](_0x3c5b43 => !_0xe68840 || _0x3c5b43['name']['toLowerCase']()['includes'](_0xe68840) || _0x3c5b43['id']['toLowerCase']()['includes'](_0xe68840))['forEach'](_0x40a135 => {
        let _0x329bcb = document['createElemen' + 't']('li');
        _0x329bcb['className'] = 'ai-model-opt' + 'ion' + (_0x40a135['id'] === _0x537871 ? ' selected': ''), _0x329bcb['setAttribute']('role', 'option'), _0x329bcb['innerHTML'] = '<span\x20class=' + '"ai-model-op' + 'tion-name"><' + '/span>' + (_0x40a135['vision'] ? '<i data-luci' + 'de="image" c' + 'lass="ai-mod' + 'el-vision" a' + 'ria-label="R' + 'eads images"' + '></i>': '') + ('<i data-luci' + 'de=\x22check\x22\x20c' + 'lass="ai-mod' + 'el-check"></' + 'i>'), _0x329bcb['querySelecto' + 'r']('.ai-model-op' + 'tion-name')['textContent'] = _0x40a135['name'], _0x329bcb['title'] = _0x40a135['id'], _0x329bcb['addEventList' + 'ener']('click', () => {
          _0x119204 = null, _0x4e8059(_0x40a135['id']), _0x5492ca(), _0x51c12a();
        }), _0x12aeb0['appendChild'](_0x329bcb);
      }), _0x12aeb0['children']['length'] || (_0x12aeb0['innerHTML'] = '<li class="a' + 'i-model-empt' + 'y">No models' + ' match</li>'), _0x358bb6();
    }
    function _0x276e7e() {
      _0x43fe3d['classList']['remove']('closing'), _0x491610['value'] = '', _0x215180(), _0x43fe3d['hidden'] = !0x1, _0x45cedf['setAttribute']('aria-expande' + 'd', 'true'), _0x12aeb0['querySelecto' + 'r']('.selected')?.['scrollIntoVi' + 'ew']({
        'block': 'nearest'
      }), _0x491610['focus']();
    }
    function _0x51c12a() {
      if (_0x43fe3d['hidden'] || _0x43fe3d['classList']['contains']('closing')) return;
      _0x45cedf['setAttribute']('aria-expande' + 'd', 'false'), _0x43fe3d['classList']['add']('closing');
      let _0x2bfee2 = !0x1, _0xa6847f = () => {
        _0x2bfee2 || (_0x2bfee2 = !0x0, _0x43fe3d['classList']['remove']('closing'), _0x43fe3d['hidden'] = !0x0);
      };
      _0x43fe3d['addEventList' + 'ener']('animationend', _0xa6847f, {
        'once': !0x0
      }), setTimeout(_0xa6847f, 0xb4);
    }
    _0x45cedf['addEventList' + 'ener']('click', () => _0x43fe3d['hidden'] ? _0x276e7e(): _0x51c12a()), _0x45cedf['addEventList' + 'ener']('keydown', _0x140270 => {
      (_0x140270['key'] === 'Enter' || _0x140270['key'] === '\x20') && (_0x140270['preventDefau' + 'lt'](), _0x45cedf['click']());
    }), _0x491610['addEventList' + 'ener']('input', _0x215180), _0x491610['addEventList' + 'ener']('keydown', _0x17c960 => {
      _0x17c960['key'] === 'Escape' && (_0x116fb8['kXKmr'](_0x51c12a), _0x45cedf['focus']()), _0x17c960['key'] === 'Enter' && (_0x17c960['preventDefau' + 'lt'](), _0x12aeb0['querySelecto' + 'r']('.ai-model-op' + 'tion')?.['click']());
    }), document['addEventList' + 'ener']('click', _0x256e89 => {
      !_0x43fe3d['hidden'] && !_0x4511cf['contains'](_0x256e89['target']) && _0x51c12a();
    }), _0x358bb6();
  })()), _0x358bb6(), _0x116fb8['AIvCs'](_0x50e28a)['length'] || _0x31ba76([{
    'id': Date['now']() + '-' + Math['random']()['toString'](0x24)['slice'](0x2, 0x8), 'name': 'New\x20Chat', 'createdAt': Date['now']()
  }]), _0x559977(_0x50e28a()[0x0]['id']);
}
var $ = _0x3c3d3c();
function ga() {
  return (0x0, u['useEffect'])(() => {
    ha();
  }, []), (0x0, u['useEffect'])(() => _0x19b265({
    'nav': '#sidebar-cha' + 'ts li, #new-' + 'chat-btn-inl' + 'ine'
  }), []), (0x0, $['jsxs'])($['Fragment'], {
    'children': [(0x0, $['jsxs'])('div', {
      'className': 'ai-shell', 'children': [(0x0, $['jsx'])(_0x443ce4, {
        'name': 'nav', 'label': 'Chats', 'className': 'drawer-fab'
      }), (0x0, $['jsxs'])('aside', {
        'className': 'ai-sidebar', 'data-drawer': 'nav', 'children': [(0x0, $['jsx'])('div', {
          'className': 'sidebar-head' + 'ing', 'children': 'AI Assistant'
        }), (0x0, $['jsxs'])('div', {
          'className': 'ai-search', 'children': [(0x0, $['jsx'])('i', {
            'data-lucide': 'search'
          }), (0x0, $['jsx'])('input', {
            'type': 'text', 'id': 'ai-search-in' + 'put', 'placeholder': 'Search\x20chats' + '...', 'autoComplete': 'off'
          })]
        }), (0x0, $['jsx'])('div', {
          'className': 'sidebar-divi' + 'der'
        }), (0x0, $['jsxs'])('div', {
          'className': 'chats-label', 'children': [(0x0, $['jsx'])('span', {
            'children': 'Chats'
          }), (0x0, $['jsxs'])('button', {
            'type': 'button', 'className': 'chats-add', 'id': 'new-chat-btn' + '-inline', 'aria-label': 'New chat', 'children': ['New', (0x0, $['jsx'])('i', {
              'data-lucide': 'plus'
            })]
          })]
        }), (0x0, $['jsx'])('ul', {
          'className': 'sidebar-chat' + 's', 'id': 'sidebar-chat' + 's'
        }), (0x0, $['jsx'])('div', {
          'className': 'ai-usage-div' + 'ider'
        }), (0x0, $['jsxs'])('div', {
          'className': 'ai-model', 'children': [(0x0, $['jsx'])('div', {
            'className': 'ai-model-lab' + 'el', 'children': (0x0, $['jsx'])('span', {
              'children': 'Model'
            })
          }), (0x0, $['jsx'])('div', {
            'className': 'ai-model-pic' + 'ker', 'children': (0x0, $['jsx'])('div', {
              'className': 'ai-model-tri' + 'gger', 'aria-label': 'Active\x20model', 'children': (0x0, $['jsx'])('span', {
                'children': 'GPT-5.6 Luna'
              })
            })
          })]
        }), (0x0, $['jsx'])('div', {
          'className': 'ai-usage-div' + 'ider'
        }), (0x0, $['jsxs'])('div', {
          'className': 'ai-usage', 'children': [(0x0, $['jsx'])('div', {
            'className': 'ai-usage-lab' + 'el', 'children': (0x0, $['jsx'])('span', {
              'children': 'Usage'
            })
          }), (0x0, $['jsxs'])('div', {
            'className': 'ai-usage-met' + 'ers', 'children': [(0x0, $['jsxs'])('div', {
              'className': 'ai-usage-met' + 'er', 'data-meter': 'requests', 'children': [(0x0, $['jsxs'])('div', {
                'className': 'ai-usage-met' + 'er-top', 'children': [(0x0, $['jsx'])('span', {
                  'children': 'Requests'
                }), (0x0, $['jsx'])('span', {
                  'className': 'ai-usage-met' + 'er-value', 'id': 'usage-reques' + 'ts'
                })]
              }), (0x0, $['jsx'])('div', {
                'className': 'ai-usage-bar', 'children': (0x0, $['jsx'])('span', {
                  'id': 'usage-reques' + 'ts-bar'
                })
              })]
            }), (0x0, $['jsxs'])('div', {
              'className': 'ai-usage-met' + 'er', 'data-meter': 'tokens', 'children': [(0x0, $['jsxs'])('div', {
                'className': 'ai-usage-met' + 'er-top', 'children': [(0x0, $['jsx'])('span', {
                  'children': 'Tokens'
                }), (0x0, $['jsx'])('span', {
                  'className': 'ai-usage-met' + 'er-value', 'id': 'usage-tokens'
                })]
              }), (0x0, $['jsx'])('div', {
                'className': 'ai-usage-bar', 'children': (0x0, $['jsx'])('span', {
                  'id': 'usage-tokens' + '-bar'
                })
              })]
            }), (0x0, $['jsxs'])('div', {
              'className': 'ai-usage-met' + 'er', 'data-meter': 'total', 'children': [(0x0, $['jsxs'])('div', {
                'className': 'ai-usage-met' + 'er-top', 'children': [(0x0, $['jsx'])('span', {
                  'children': 'Total used'
                }), (0x0, $['jsx'])('span', {
                  'className': 'ai-usage-met' + 'er-value', 'id': 'usage-total'
                })]
              }), (0x0, $['jsx'])('div', {
                'className': 'ai-usage-bar', 'children': (0x0, $['jsx'])('span', {
                  'id': 'usage-total-' + 'bar'
                })
              })]
            })]
          }), (0x0, $['jsxs'])('div', {
            'className': 'ai-usage-res' + 'et', 'children': [(0x0, $['jsx'])('i', {
              'data-lucide': 'rotate-ccw'
            }), (0x0, $['jsx'])('span', {
              'id': 'usage-reset', 'children': 'Resets\x20in\x203d' + '\x204h'
            })]
          })]
        })]
      }), (0x0, $['jsxs'])('main', {
        'className': 'ai-main', 'children': [(0x0, $['jsxs'])('div', {
          'className': 'ai-empty', 'id': 'ai-empty', 'children': [(0x0, $['jsx'])('i', {
            'data-lucide': 'sparkles'
          }), (0x0, $['jsx'])('p', {
            'className': 'ai-empty-tit' + 'le', 'children': 'No\x20chat\x20sele' + 'cted'
          }), (0x0, $['jsx'])('p', {
            'className': 'ai-empty-sub' + 'title', 'children': 'Start\x20a\x20new\x20' + 'chat or pick' + '\x20one\x20from\x20th' + 'e sidebar.'
          })]
        }), (0x0, $['jsxs'])('div', {
          'className': 'ai-chat', 'id': 'ai-chat', 'hidden': !0x0, 'children': [(0x0, $['jsxs'])('header', {
            'className': 'ai-chat-head' + 'er', 'children': [(0x0, $['jsx'])('span', {
              'className': 'ai-chat-head' + 'er-icon', 'children': (0x0, $['jsx'])('i', {
                'data-lucide': 'message-squa' + 're'
              })
            }), (0x0, $['jsx'])('h2', {
              'id': 'ai-chat-titl' + 'e'
            }), (0x0, $['jsx'])('button', {
              'type': 'button', 'className': 'ai-chat-shar' + 'e', 'id': 'ai-chat-shar' + 'e', 'aria-label': 'Share your s' + 'creen with t' + 'he\x20AI', 'title': 'Share screen', 'children': (0x0, $['jsx'])('i', {
                'data-lucide': 'monitor'
              })
            }), (0x0, $['jsx'])('button', {
              'type': 'button', 'className': 'ai-chat-dele' + 'te', 'id': 'ai-chat-dele' + 'te', 'aria-label': 'Delete this ' + 'chat', 'children': (0x0, $['jsx'])('i', {
                'data-lucide': 'trash-2'
              })
            })]
          }), (0x0, $['jsx'])('div', {
            'className': 'ai-chat-mess' + 'ages', 'id': 'ai-chat-mess' + 'ages', 'children': (0x0, $['jsxs'])('div', {
              'className': 'ai-chat-plac' + 'eholder', 'children': [(0x0, $['jsxs'])('div', {
                'className': 'ai-prompt-in' + 'tro', 'children': [(0x0, $['jsx'])('h3', {
                  'children': 'What\x20can\x20I\x20h' + 'elp with?'
                }), (0x0, $['jsx'])('p', {
                  'children': 'Pick a start' + 'ing\x20point,\x20o' + 'r just start' + '\x20typing\x20belo' + 'w.'
                })]
              }), (0x0, $['jsxs'])('div', {
                'className': 'ai-prompt-ca' + 'rds', 'children': [(0x0, $['jsxs'])('button', {
                  'type': 'button', 'className': 'ai-prompt-ca' + 'rd', 'data-prompt': 'Explain\x20how\x20' + 'this\x20works,\x20' + 'step by step' + ':', 'children': [(0x0, $['jsx'])('span', {
                    'className': 'ai-prompt-ic' + 'on', 'children': (0x0, $['jsx'])('i', {
                      'data-lucide': 'book-open'
                    })
                  }), (0x0, $['jsxs'])('span', {
                    'className': 'ai-prompt-co' + 'py', 'children': [(0x0, $['jsx'])('strong', {
                      'children': 'Explain a co' + 'ncept'
                    }), (0x0, $['jsx'])('small', {
                      'children': 'Break\x20down\x20a' + '\x20tricky\x20topi' + 'c\x20in\x20plain\x20l' + 'anguage'
                    })]
                  })]
                }), (0x0, $['jsxs'])('button', {
                  'type': 'button', 'className': 'ai-prompt-ca' + 'rd', 'data-prompt': 'Write\x20a\x20func' + 'tion that ', 'children': [(0x0, $['jsx'])('span', {
                    'className': 'ai-prompt-ic' + 'on', 'children': (0x0, $['jsx'])('i', {
                      'data-lucide': 'code-xml'
                    })
                  }), (0x0, $['jsxs'])('span', {
                    'className': 'ai-prompt-co' + 'py', 'children': [(0x0, $['jsx'])('strong', {
                      'children': 'Write some c' + 'ode'
                    }), (0x0, $['jsx'])('small', {
                      'children': 'Draft\x20a\x20func' + 'tion,\x20script' + ',\x20or\x20snippet'
                    })]
                  })]
                }), (0x0, $['jsxs'])('button', {
                  'type': 'button', 'className': 'ai-prompt-ca' + 'rd', 'data-prompt': 'Summarize th' + 'e\x20key\x20points' + ' of this:', 'children': [(0x0, $['jsx'])('span', {
                    'className': 'ai-prompt-ic' + 'on', 'children': (0x0, $['jsx'])('i', {
                      'data-lucide': 'file-text'
                    })
                  }), (0x0, $['jsxs'])('span', {
                    'className': 'ai-prompt-co' + 'py', 'children': [(0x0, $['jsx'])('strong', {
                      'children': 'Summarize so' + 'mething'
                    }), (0x0, $['jsx'])('small', {
                      'children': 'Condense lon' + 'g text down ' + 'to what matt' + 'ers'
                    })]
                  })]
                }), (0x0, $['jsxs'])('button', {
                  'type': 'button', 'className': 'ai-prompt-ca' + 'rd', 'data-prompt': 'Give me ten ' + 'ideas for ', 'children': [(0x0, $['jsx'])('span', {
                    'className': 'ai-prompt-ic' + 'on', 'children': (0x0, $['jsx'])('i', {
                      'data-lucide': 'lightbulb'
                    })
                  }), (0x0, $['jsxs'])('span', {
                    'className': 'ai-prompt-co' + 'py', 'children': [(0x0, $['jsx'])('strong', {
                      'children': 'Brainstorm i' + 'deas'
                    }), (0x0, $['jsx'])('small', {
                      'children': 'Get a spread' + ' of angles t' + 'o\x20start\x20from'
                    })]
                  })]
                })]
              })]
            })
          }), (0x0, $['jsxs'])('div', {
            'className': 'ai-chat-atta' + 'chment', 'id': 'ai-chat-atta' + 'chment', 'hidden': !0x0, 'children': [(0x0, $['jsx'])('img', {
              'alt': 'Attached ima' + 'ge'
            }), (0x0, $['jsx'])('button', {
              'type': 'button', 'id': 'ai-chat-atta' + 'chment-remov' + 'e', 'aria-label': 'Remove\x20image', 'children': (0x0, $['jsx'])('i', {
                'data-lucide': 'x'
              })
            })]
          }), (0x0, $['jsxs'])('div', {
            'className': 'ai-chat-comp' + 'oser', 'children': [(0x0, $['jsxs'])('div', {
              'className': 'ai-chat-fiel' + 'd', 'children': [(0x0, $['jsx'])('input', {
                'type': 'file', 'id': 'ai-chat-file', 'accept': 'image/png,im' + 'age/jpeg,ima' + 'ge/webp,imag' + 'e/gif', 'hidden': !0x0
              }), (0x0, $['jsx'])('input', {
                'type': 'text', 'id': 'ai-chat-inpu' + 't', 'placeholder': 'Message...', 'autoComplete': 'off', 'disabled': !0x0
              }), (0x0, $['jsx'])('button', {
                'type': 'button', 'className': 'ai-chat-atta' + 'ch', 'id': 'ai-chat-atta' + 'ch', 'aria-label': 'Attach an im' + 'age', 'title': 'Attach\x20an\x20im' + 'age', 'children': (0x0, $['jsx'])('i', {
                  'data-lucide': 'image-plus'
                })
              })]
            }), (0x0, $['jsx'])('button', {
              'type': 'button', 'className': 'ai-chat-send', 'id': 'ai-chat-send', 'aria-label': 'Send', 'disabled': !0x0, 'children': (0x0, $['jsx'])('i', {
                'data-lucide': 'arrow-up-rig' + 'ht'
              })
            })]
          })]
        })]
      })]
    }), (0x0, $['jsxs'])('div', {
      'className': 'ai-share', 'id': 'ai-share', 'hidden': !0x0, 'children': [(0x0, $['jsxs'])('header', {
        'className': 'ai-share-hea' + 'd', 'children': [(0x0, $['jsxs'])('span', {
          'className': 'ai-share-liv' + 'e', 'children': [(0x0, $['jsx'])('i', {
            'data-lucide': 'monitor'
          }), 'Sharing your' + ' screen']
        }), (0x0, $['jsxs'])('button', {
          'type': 'button', 'className': 'ai-share-sto' + 'p', 'id': 'ai-share-sto' + 'p', 'children': [(0x0, $['jsx'])('i', {
            'data-lucide': 'x'
          }), 'Stop']
        })]
      }), (0x0, $['jsxs'])('div', {
        'className': 'ai-share-vie' + 'wport', 'children': [(0x0, $['jsx'])('div', {
          'className': 'ai-share-sta' + 'ndby', 'id': 'ai-share-sta' + 'ndby', 'children': (0x0, $['jsx'])('i', {
            'data-lucide': 'monitor'
          })
        }), (0x0, $['jsx'])('video', {
          'className': 'ai-share-pre' + 'view', 'id': 'ai-share-vid' + 'eo', 'autoPlay': !0x0, 'muted': !0x0, 'playsInline': !0x0
        })]
      }), (0x0, $['jsx'])('div', {
        'className': 'ai-share-out' + 'put', 'id': 'ai-share-out' + 'put', 'children': (0x0, $['jsxs'])('div', {
          'className': 'ai-share-emp' + 'ty', 'id': 'ai-share-emp' + 'ty', 'children': [(0x0, $['jsx'])('i', {
            'data-lucide': 'sparkles'
          }), (0x0, $['jsx'])('p', {
            'children': 'Ask the AI a' + '\x20question'
          })]
        })
      }), (0x0, $['jsxs'])('div', {
        'className': 'ai-share-com' + 'poser', 'children': [(0x0, $['jsx'])('div', {
          'className': 'ai-share-fie' + 'ld', 'children': (0x0, $['jsx'])('input', {
            'type': 'text', 'id': 'ai-share-inp' + 'ut', 'placeholder': 'Ask\x20about\x20th' + 'is screen...', 'autoComplete': 'off'
          })
        }), (0x0, $['jsx'])('button', {
          'type': 'button', 'className': 'ai-share-sen' + 'd', 'id': 'ai-share-sen' + 'd', 'aria-label': 'Ask', 'disabled': !0x0, 'children': (0x0, $['jsx'])('i', {
            'data-lucide': 'arrow-up-rig' + 'ht'
          })
        })]
      })]
    })]
  });
}
_0x834f93(), _0x217b0d({
  'mode': 'auto'
}), (0x0, d['createRoot'])(document['getElementBy' + 'Id']('root'))['render']((0x0, $['jsx'])(ga, {}));

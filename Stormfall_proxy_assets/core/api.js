((() => {
  var _0x443812 = {
    './node_modules/.pnpm/semver@7.7.3/node_modules/semver/classes/semver.js'(_0x289db8, _0x261749, _0x42ef76) {
      const _0x33454f = _0x42ef76('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/debug.js'), {
        MAX_LENGTH: _0x51e7e8, MAX_SAFE_INTEGER: _0x54f3d4
      }
      = _0x42ef76('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/constants.js'), {
        safeRe: _0x5b09a7, t: _0x4a5dbe
      }
      = _0x42ef76('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/re.js'), _0x3e97bb = _0x42ef76('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/parse-options.js'), {
        compareIdentifiers: _0x107071
      }
      = _0x42ef76('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/identifiers.js');
      class _0x528ead {
        constructor(_0x103ca1, _0x59ccad) {
          _0x59ccad = _0x3e97bb(_0x59ccad);
          if (_0x103ca1 instanceof _0x528ead) {
            if (_0x103ca1.loose === !!_0x59ccad.loose && _0x103ca1.includePrerelease === !!_0x59ccad.includePrerelease) return _0x103ca1;
            else _0x103ca1 = _0x103ca1.version;
          } else {
            if (typeof _0x103ca1 !== 'string') throw new TypeError('Invalid version. Must be a string. Got type "' + typeof _0x103ca1 + '".');
          }
          if (_0x103ca1.length > _0x51e7e8) throw new TypeError('version is longer than ' + _0x51e7e8 + ' characters');
          _0x33454f('SemVer', _0x103ca1, _0x59ccad), this['options'] = _0x59ccad, this['loose'] = !!_0x59ccad.loose, this['includePrerelease'] = !!_0x59ccad.includePrerelease;
          const _0x4f99cd = _0x103ca1.trim().match(_0x59ccad.loose ? _0x5b09a7[_0x4a5dbe.LOOSE]: _0x5b09a7[_0x4a5dbe.FULL]);
          if (!_0x4f99cd) throw new TypeError('Invalid Version: ' + _0x103ca1);
          this['raw'] = _0x103ca1, this['major'] = +_0x4f99cd[1], this['minor'] = +_0x4f99cd[2], this['patch'] = +_0x4f99cd[3];
          if (this['major'] > _0x54f3d4 || this['major'] < 0) throw new TypeError('Invalid major version');
          if (this['minor'] > _0x54f3d4 || this['minor'] < 0) throw new TypeError('Invalid minor version');
          if (this['patch'] > _0x54f3d4 || this['patch'] < 0) throw new TypeError('Invalid patch version');
          !_0x4f99cd[4] ? this['prerelease'] = []: this['prerelease'] = _0x4f99cd[4].split('.').map(_0x3687f3 => {
            if (/^[0-9]+$/['test'](_0x3687f3)) {
              const _0x1b5358 = +_0x3687f3;
              if (_0x1b5358 >= 0 && _0x1b5358 < _0x54f3d4) return _0x1b5358;
            }
            return _0x3687f3;
          }), this['build'] = _0x4f99cd[5] ? _0x4f99cd[5].split('.'): [], this['format']();
        }
        ['format']() {
          return this['version'] = this['major'] + '.' + this['minor'] + '.' + this['patch'], this['prerelease'].length && (this['version'] += '-' + this['prerelease'].join('.')), this['version'];
        }
        ['toString']() {
          return this['version'];
        }
        ['compare'](_0xcd7267) {
          _0x33454f('SemVer.compare', this['version'], this['options'], _0xcd7267);
          if (!(_0xcd7267 instanceof _0x528ead)) {
            if (typeof _0xcd7267 === 'string' && _0xcd7267 === this['version']) return 0;
            _0xcd7267 = new _0x528ead(_0xcd7267, this['options']);
          }
          if (_0xcd7267.version === this['version']) return 0;
          return this['compareMain'](_0xcd7267) || this['comparePre'](_0xcd7267);
        }
        ['compareMain'](_0x31ab29) {
          !(_0x31ab29 instanceof _0x528ead) && (_0x31ab29 = new _0x528ead(_0x31ab29, this['options']));
          if (this['major'] < _0x31ab29.major) return-1;
          if (this['major'] > _0x31ab29.major) return 1;
          if (this['minor'] < _0x31ab29.minor) return-1;
          if (this['minor'] > _0x31ab29.minor) return 1;
          if (this['patch'] < _0x31ab29.patch) return-1;
          if (this['patch'] > _0x31ab29.patch) return 1;
          return 0;
        }
        ['comparePre'](_0x47ca40) {
          !(_0x47ca40 instanceof _0x528ead) && (_0x47ca40 = new _0x528ead(_0x47ca40, this['options']));
          if (this['prerelease'].length && !_0x47ca40.prerelease.length) return-1;
          else {
            if (!this['prerelease'].length && _0x47ca40.prerelease.length) return 1;
            else {
              if (!this['prerelease'].length && !_0x47ca40.prerelease.length) return 0;
            }
          }
          let _0x593abf = 0;
          do {
            const _0x1c881f = this['prerelease'][_0x593abf], _0x26490f = _0x47ca40.prerelease[_0x593abf];
            _0x33454f('prerelease compare', _0x593abf, _0x1c881f, _0x26490f);
            if (_0x1c881f === undefined && _0x26490f === undefined) return 0;
            else {
              if (_0x26490f === undefined) return 1;
              else {
                if (_0x1c881f === undefined) return-1;
                else {
                  if (_0x1c881f === _0x26490f) continue;
                  else return _0x107071(_0x1c881f, _0x26490f);
                }
              }
            }
          } while (++_0x593abf);
        }
        ['compareBuild'](_0x3d348c) {
          !(_0x3d348c instanceof _0x528ead) && (_0x3d348c = new _0x528ead(_0x3d348c, this['options']));
          let _0x359f74 = 0;
          do {
            const _0x12c566 = this['build'][_0x359f74], _0x2c6533 = _0x3d348c.build[_0x359f74];
            _0x33454f('build compare', _0x359f74, _0x12c566, _0x2c6533);
            if (_0x12c566 === undefined && _0x2c6533 === undefined) return 0;
            else {
              if (_0x2c6533 === undefined) return 1;
              else {
                if (_0x12c566 === undefined) return-1;
                else {
                  if (_0x12c566 === _0x2c6533) continue;
                  else return _0x107071(_0x12c566, _0x2c6533);
                }
              }
            }
          } while (++_0x359f74);
        }
        ['inc'](_0x44cd05, _0x283239, _0x5957dc) {
          if (_0x44cd05.startsWith('pre')) {
            if (!_0x283239 && _0x5957dc === false) throw new Error('invalid increment argument: identifier is empty');
            if (_0x283239) {
              const _0x1f14f4 = ('-' + _0x283239).match(this['options'].loose ? _0x5b09a7[_0x4a5dbe.PRERELEASELOOSE]: _0x5b09a7[_0x4a5dbe.PRERELEASE]);
              if (!_0x1f14f4 || _0x1f14f4[1] !== _0x283239) throw new Error('invalid identifier: ' + _0x283239);
            }
          }
          switch (_0x44cd05) {
            case 'premajor': this['prerelease'].length = 0, this['patch'] = 0, this['minor'] = 0, this['major']++, this['inc']('pre', _0x283239, _0x5957dc);
            break;
            case 'preminor': this['prerelease'].length = 0, this['patch'] = 0, this['minor']++, this['inc']('pre', _0x283239, _0x5957dc);
            break;
            case 'prepatch': this['prerelease'].length = 0, this['inc']('patch', _0x283239, _0x5957dc), this['inc']('pre', _0x283239, _0x5957dc);
            break;
            case 'prerelease': this['prerelease'].length === 0 && this['inc']('patch', _0x283239, _0x5957dc);
            this['inc']('pre', _0x283239, _0x5957dc);
            break;
            case 'release': if (this['prerelease'].length === 0) throw new Error('version ' + this['raw'] + ' is not a prerelease');
            this['prerelease'].length = 0;
            break;
            case 'major': (this['minor'] !== 0 || this['patch'] !== 0 || this['prerelease'].length === 0) && this['major']++;
            this['minor'] = 0, this['patch'] = 0, this['prerelease'] = [];
            break;
            case 'minor': (this['patch'] !== 0 || this['prerelease'].length === 0) && this['minor']++;
            this['patch'] = 0, this['prerelease'] = [];
            break;
            case 'patch': this['prerelease'].length === 0 && this['patch']++;
            this['prerelease'] = [];
            break;
            case 'pre': {
              const _0x468825 = Number(_0x5957dc) ? 1: 0;
              if (this['prerelease'].length === 0) this['prerelease'] = [_0x468825];
              else {
                let _0x135f10 = this['prerelease'].length;
                while (--_0x135f10 >= 0) {
                  typeof this['prerelease'][_0x135f10] === 'number' && (this['prerelease'][_0x135f10]++, _0x135f10 = -2);
                }
                if (_0x135f10 === -1) {
                  if (_0x283239 === this['prerelease'].join('.') && _0x5957dc === false) throw new Error('invalid increment argument: identifier already exists');
                  this['prerelease'].push(_0x468825);
                }
              }
              if (_0x283239) {
                let _0xb42806 = [_0x283239, _0x468825];
                _0x5957dc === false && (_0xb42806 = [_0x283239]), _0x107071(this['prerelease'][0], _0x283239) === 0 ? isNaN(this['prerelease'][1]) && (this['prerelease'] = _0xb42806): this['prerelease'] = _0xb42806;
              }
              break;
            }
            default: throw new Error('invalid increment argument: ' + _0x44cd05);
          }
          return this['raw'] = this['format'](), this['build'].length && (this['raw'] += '+' + this['build'].join('.')), this;
        }
      }
      _0x289db8.exports = _0x528ead;
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/functions/parse.js'(_0x357ab4, _0xcb485e, _0x391a69) {
      const _0x3c5066 = _0x391a69('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/classes/semver.js'), _0x530e94 = (_0x488ace, _0x3edf5f, _0x2eaa8e = false) => {
        if (_0x488ace instanceof _0x3c5066) return _0x488ace;
        try {
          return new _0x3c5066(_0x488ace, _0x3edf5f);
        } catch (_0x43f7c0) {
          if (!_0x2eaa8e) return null;
          throw _0x43f7c0;
        }
      };
      _0x357ab4.exports = _0x530e94;
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/constants.js'(_0x511897) {
      const _0x30c997 = '2.0.0', _0x487b26 = 256, _0x10d978 = Number.MAX_SAFE_INTEGER || 9007199254740991, _0xdbd769 = 16, _0xa41a26 = _0x487b26 - 6, _0x2c1708 = ['major', 'premajor', 'minor', 'preminor', 'patch', 'prepatch', 'prerelease'];
      _0x511897.exports = {
        'MAX_LENGTH': _0x487b26, 'MAX_SAFE_COMPONENT_LENGTH': _0xdbd769, 'MAX_SAFE_BUILD_LENGTH': _0xa41a26, 'MAX_SAFE_INTEGER': _0x10d978, 'RELEASE_TYPES': _0x2c1708, 'SEMVER_SPEC_VERSION': _0x30c997, 'FLAG_INCLUDE_PRERELEASE': 1, 'FLAG_LOOSE': 2
      };
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/debug.js'(_0x2f62bc) {
      const _0x1df2b9 = typeof process === 'object' && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (..._0x4ec619) => console.error('SEMVER', ..._0x4ec619): () => {};
      _0x2f62bc.exports = _0x1df2b9;
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/identifiers.js'(_0x740993) {
      const _0xbccc95 = /^[0-9]+$/, _0x38d234 = (_0x17462d, _0x53ac3b) => {
        if (typeof _0x17462d === 'number' && typeof _0x53ac3b === 'number') return _0x17462d === _0x53ac3b ? 0: _0x17462d < _0x53ac3b ? -1: 1;
        const _0x498f7b = _0xbccc95.test(_0x17462d), _0x1ff79b = _0xbccc95.test(_0x53ac3b);
        return _0x498f7b && _0x1ff79b && (_0x17462d = +_0x17462d, _0x53ac3b = +_0x53ac3b), _0x17462d === _0x53ac3b ? 0: _0x498f7b && !_0x1ff79b ? -1: _0x1ff79b && !_0x498f7b ? 1: _0x17462d < _0x53ac3b ? -1: 1;
      }, _0xe15aad = (_0x2e2015, _0x2413f8) => _0x38d234(_0x2413f8, _0x2e2015);
      _0x740993.exports = {
        'compareIdentifiers': _0x38d234, 'rcompareIdentifiers': _0xe15aad
      };
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/parse-options.js'(_0x174771) {
      const _0x326f53 = Object.freeze({
        'loose': true
      }), _0x65da8c = Object.freeze({}), _0x4a1adb = _0x291cb8 => {
        if (!_0x291cb8) return _0x65da8c;
        if (typeof _0x291cb8 !== 'object') return _0x326f53;
        return _0x291cb8;
      };
      _0x174771.exports = _0x4a1adb;
    }, './node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/re.js'(_0xeb918, _0x2ceec3, _0x5bd784) {
      const {
        MAX_SAFE_COMPONENT_LENGTH: _0xe8876c, MAX_SAFE_BUILD_LENGTH: _0x53889c, MAX_LENGTH: _0x360211
      }
      = _0x5bd784('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/constants.js'), _0x1e44ee = _0x5bd784('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/internal/debug.js');
      _0x2ceec3 = _0xeb918.exports = {};
      const _0xd763af = _0x2ceec3.re = [], _0x3aa0a1 = _0x2ceec3.safeRe = [], _0x4b10cb = _0x2ceec3.src = [], _0x1075ec = _0x2ceec3.safeSrc = [], _0x196484 = _0x2ceec3.t = {};
      let _0x3ffe07 = 0;
      const _0x2c91f2 = '[a-zA-Z0-9-]', _0x20c838 = [['\\s', 1], ['\\d', _0x360211], [_0x2c91f2, _0x53889c]], _0x1a41cc = _0x45f32a => {
        for (const[_0x1b670c, _0x1c7a1f]of _0x20c838) {
          _0x45f32a = _0x45f32a.split(_0x1b670c + '*').join(_0x1b670c + '{0,' + _0x1c7a1f + '}').split(_0x1b670c + '+').join(_0x1b670c + '{1,' + _0x1c7a1f + '}');
        }
        return _0x45f32a;
      }, _0x517adf = (_0xcdfbd2, _0xcac0f1, _0x5c3aa2) => {
        const _0x5cf5cc = _0x1a41cc(_0xcac0f1), _0x5e79f9 = _0x3ffe07++;
        _0x1e44ee(_0xcdfbd2, _0x5e79f9, _0xcac0f1), _0x196484[_0xcdfbd2] = _0x5e79f9, _0x4b10cb[_0x5e79f9] = _0xcac0f1, _0x1075ec[_0x5e79f9] = _0x5cf5cc, _0xd763af[_0x5e79f9] = new RegExp(_0xcac0f1, _0x5c3aa2 ? 'g': undefined), _0x3aa0a1[_0x5e79f9] = new RegExp(_0x5cf5cc, _0x5c3aa2 ? 'g': undefined);
      };
      _0x517adf('NUMERICIDENTIFIER', '0|[1-9]\\d*'), _0x517adf('NUMERICIDENTIFIERLOOSE', '\\d+'), _0x517adf('NONNUMERICIDENTIFIER', '\\d*[a-zA-Z-]' + _0x2c91f2 + '*'), _0x517adf('MAINVERSION', '(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIER] + ')\\.' + ('(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIER] + ')\\.') + ('(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIER] + ')')), _0x517adf('MAINVERSIONLOOSE', '(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIERLOOSE] + ')\\.' + ('(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIERLOOSE] + ')\\.') + ('(' + _0x4b10cb[_0x196484.NUMERICIDENTIFIERLOOSE] + ')')), _0x517adf('PRERELEASEIDENTIFIER', '(?:' + _0x4b10cb[_0x196484.NONNUMERICIDENTIFIER] + '|' + _0x4b10cb[_0x196484.NUMERICIDENTIFIER] + ')'), _0x517adf('PRERELEASEIDENTIFIERLOOSE', '(?:' + _0x4b10cb[_0x196484.NONNUMERICIDENTIFIER] + '|' + _0x4b10cb[_0x196484.NUMERICIDENTIFIERLOOSE] + ')'), _0x517adf('PRERELEASE', '(?:-(' + _0x4b10cb[_0x196484.PRERELEASEIDENTIFIER] + '(?:\\.' + _0x4b10cb[_0x196484.PRERELEASEIDENTIFIER] + ')*))'), _0x517adf('PRERELEASELOOSE', '(?:-?(' + _0x4b10cb[_0x196484.PRERELEASEIDENTIFIERLOOSE] + '(?:\\.' + _0x4b10cb[_0x196484.PRERELEASEIDENTIFIERLOOSE] + ')*))'), _0x517adf('BUILDIDENTIFIER', _0x2c91f2 + '+'), _0x517adf('BUILD', '(?:\\+(' + _0x4b10cb[_0x196484.BUILDIDENTIFIER] + '(?:\\.' + _0x4b10cb[_0x196484.BUILDIDENTIFIER] + ')*))'), _0x517adf('FULLPLAIN', 'v?' + _0x4b10cb[_0x196484.MAINVERSION] + _0x4b10cb[_0x196484.PRERELEASE] + '?' + _0x4b10cb[_0x196484.BUILD] + '?'), _0x517adf('FULL', '^' + _0x4b10cb[_0x196484.FULLPLAIN] + '$'), _0x517adf('LOOSEPLAIN', '[v=\\s]*' + _0x4b10cb[_0x196484.MAINVERSIONLOOSE] + _0x4b10cb[_0x196484.PRERELEASELOOSE] + '?' + _0x4b10cb[_0x196484.BUILD] + '?'), _0x517adf('LOOSE', '^' + _0x4b10cb[_0x196484.LOOSEPLAIN] + '$'), _0x517adf('GTLT', '((?:<|>)?=?)'), _0x517adf('XRANGEIDENTIFIERLOOSE', _0x4b10cb[_0x196484.NUMERICIDENTIFIERLOOSE] + '|x|X|\\*'), _0x517adf('XRANGEIDENTIFIER', _0x4b10cb[_0x196484.NUMERICIDENTIFIER] + '|x|X|\\*'), _0x517adf('XRANGEPLAIN', '[v=\\s]*(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIER] + ')' + ('(?:\\.(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIER] + ')') + ('(?:\\.(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIER] + ')') + ('(?:' + _0x4b10cb[_0x196484.PRERELEASE] + ')?' + _0x4b10cb[_0x196484.BUILD] + '?') + ')?)?'), _0x517adf('XRANGEPLAINLOOSE', '[v=\\s]*(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIERLOOSE] + ')' + ('(?:\\.(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIERLOOSE] + ')') + ('(?:\\.(' + _0x4b10cb[_0x196484.XRANGEIDENTIFIERLOOSE] + ')') + ('(?:' + _0x4b10cb[_0x196484.PRERELEASELOOSE] + ')?' + _0x4b10cb[_0x196484.BUILD] + '?') + ')?)?'), _0x517adf('XRANGE', '^' + _0x4b10cb[_0x196484.GTLT] + '\\s*' + _0x4b10cb[_0x196484.XRANGEPLAIN] + '$'), _0x517adf('XRANGELOOSE', '^' + _0x4b10cb[_0x196484.GTLT] + '\\s*' + _0x4b10cb[_0x196484.XRANGEPLAINLOOSE] + '$'), _0x517adf('COERCEPLAIN', '' + ('(^|[^\\d])' + '(\\d{1,') + _0xe8876c + '})' + ('(?:\\.(\\d{1,' + _0xe8876c + '}))?') + ('(?:\\.(\\d{1,' + _0xe8876c + '}))?')), _0x517adf('COERCE', _0x4b10cb[_0x196484.COERCEPLAIN] + '(?:$|[^\\d])'), _0x517adf('COERCEFULL', _0x4b10cb[_0x196484.COERCEPLAIN] + ('(?:' + _0x4b10cb[_0x196484.PRERELEASE] + ')?') + ('(?:' + _0x4b10cb[_0x196484.BUILD] + ')?') + '(?:$|[^\\d])'), _0x517adf('COERCERTL', _0x4b10cb[_0x196484.COERCE], true), _0x517adf('COERCERTLFULL', _0x4b10cb[_0x196484.COERCEFULL], true), _0x517adf('LONETILDE', '(?:~>?)'), _0x517adf('TILDETRIM', '(\\s*)' + _0x4b10cb[_0x196484.LONETILDE] + '\\s+', true), _0x2ceec3.tildeTrimReplace = '$1~', _0x517adf('TILDE', '^' + _0x4b10cb[_0x196484.LONETILDE] + _0x4b10cb[_0x196484.XRANGEPLAIN] + '$'), _0x517adf('TILDELOOSE', '^' + _0x4b10cb[_0x196484.LONETILDE] + _0x4b10cb[_0x196484.XRANGEPLAINLOOSE] + '$'), _0x517adf('LONECARET', '(?:\\^)'), _0x517adf('CARETTRIM', '(\\s*)' + _0x4b10cb[_0x196484.LONECARET] + '\\s+', true), _0x2ceec3.caretTrimReplace = '$1^', _0x517adf('CARET', '^' + _0x4b10cb[_0x196484.LONECARET] + _0x4b10cb[_0x196484.XRANGEPLAIN] + '$'), _0x517adf('CARETLOOSE', '^' + _0x4b10cb[_0x196484.LONECARET] + _0x4b10cb[_0x196484.XRANGEPLAINLOOSE] + '$'), _0x517adf('COMPARATORLOOSE', '^' + _0x4b10cb[_0x196484.GTLT] + '\\s*(' + _0x4b10cb[_0x196484.LOOSEPLAIN] + ')$|^$'), _0x517adf('COMPARATOR', '^' + _0x4b10cb[_0x196484.GTLT] + '\\s*(' + _0x4b10cb[_0x196484.FULLPLAIN] + ')$|^$'), _0x517adf('COMPARATORTRIM', '(\\s*)' + _0x4b10cb[_0x196484.GTLT] + '\\s*(' + _0x4b10cb[_0x196484.LOOSEPLAIN] + '|' + _0x4b10cb[_0x196484.XRANGEPLAIN] + ')', true), _0x2ceec3.comparatorTrimReplace = '$1$2$3', _0x517adf('HYPHENRANGE', '^\\s*(' + _0x4b10cb[_0x196484.XRANGEPLAIN] + ')' + '\\s+-\\s+' + ('(' + _0x4b10cb[_0x196484.XRANGEPLAIN] + ')') + '\\s*$'), _0x517adf('HYPHENRANGELOOSE', '^\\s*(' + _0x4b10cb[_0x196484.XRANGEPLAINLOOSE] + ')' + '\\s+-\\s+' + ('(' + _0x4b10cb[_0x196484.XRANGEPLAINLOOSE] + ')') + '\\s*$'), _0x517adf('STAR', '(<|>)?=?\\s*\\*'), _0x517adf('GTE0', '^\\s*>=\\s*0\\.0\\.0\\s*$'), _0x517adf('GTE0PRE', '^\\s*>=\\s*0\\.0\\.0-0\\s*$');
    }, './packages/sdk/src/symbols.ts'(_0x502489, _0x101388, _0x3f9a61) {
      _0x3f9a61.r(_0x101388), _0x3f9a61.d(_0x101388, {
        'FRAMEHANDLE': () => _0x2324fc
      });
      const _0x2324fc = Symbol['for']('controller frame handle');
    }, './packages/sdk/src/version.ts'(_0x23ff43, _0x192306, _0x104756) {
      _0x104756.r(_0x192306), _0x104756.d(_0x192306, {
        'assertRuntimeCOREVersion': () => _0x4a7d1b, 'versionInfo': () => _0x505993
      });
      var _0x28d47a = _0x104756('./packages/core/dist/net-external.mjs'), _0x11abec = _0x104756('./node_modules/.pnpm/semver@7.7.3/node_modules/semver/functions/parse.js'), _0x54ec32 = _0x104756.n(_0x11abec);
      const _0x505993 = {
        'version': '0.0.15', 'build': 'bb5a8550', 'date': '2026-11-25T22:54:13.013Z'
      };
      function _0x46a2c1(_0x931c7, _0x3534b5) {
        const _0x1f1f87 = _0x54ec32()(_0x931c7), _0x56823e = _0x54ec32()(_0x3534b5);
        if (!_0x1f1f87 || !_0x56823e) return false;
        if (_0x1f1f87.prerelease.length > 0 || _0x56823e.prerelease.length > 0) return _0x1f1f87.compare(_0x56823e) === 0;
        return _0x1f1f87.major === _0x56823e.major && _0x1f1f87.minor === _0x56823e.minor;
      }
      function _0x18446f(_0x24dd8f) {
        const _0x35b7a4 = _0x54ec32()(_0x24dd8f);
        if (!_0x35b7a4) return _0x24dd8f;
        if (_0x35b7a4.prerelease.length > 0) return _0x35b7a4.version;
        return _0x35b7a4.major + '.' + _0x35b7a4.minor + '.x';
      }
      function _0x3bb26d(_0x4342bb, _0x2e6553, _0x533dad) {
        if (!_0x46a2c1(_0x2e6553, _0x533dad)) throw new Error(_0x4342bb + ' version mismatch: this build expects ' + _0x18446f(_0x2e6553) + ', but the loaded runtime is ' + _0x533dad);
      }
      function _0x4a7d1b() {
        if (typeof _0x28d47a.versionInfo === 'undefined') throw new Error('@vendorkit/net is not loaded. Load net before the controller.');
        _0x3bb26d('@vendorkit/net', '3.0.0-alpha', _0x28d47a.versionInfo.version);
      }
    }, './packages/rpc/index.ts'(_0x280f86, _0x577ac1, _0x3db85e) {
      _0x3db85e.r(_0x577ac1), _0x3db85e.d(_0x577ac1, {
        'RpcHelper': () => _0x426d96
      });
      class _0x426d96 {
        ['methods'];
        ['id'];
        ['sendRaw'];
        ['counter'] = 0;
        ['promiseCallbacks'] = new Map();
        constructor(_0x199739, _0x523d53, _0x32a64b) {
          this['methods'] = _0x199739, this['id'] = _0x523d53, this['sendRaw'] = _0x32a64b;
        }
        ['recieve'](_0x5d4674) {
          if (_0x5d4674 === undefined || _0x5d4674 === null || typeof _0x5d4674 !== 'object') return;
          const _0x37d44d = _0x5d4674[this['id']];
          if (_0x37d44d === undefined || _0x37d44d === null || typeof _0x37d44d !== 'object') return;
          const _0x694fff = _0x37d44d.$type;
          if (_0x694fff === 'response') {
            const _0x48f913 = _0x37d44d.$token, _0x325748 = _0x37d44d.$data, _0x496faa = _0x37d44d.$error, _0x420985 = this['promiseCallbacks'].get(_0x48f913);
            if (!_0x420985) return;
            this['promiseCallbacks']['delete'](_0x48f913), _0x496faa !== undefined ? _0x420985.reject(new Error(_0x496faa)): _0x420985.resolve(_0x325748);
          } else {
            if (_0x694fff === 'request') {
              const _0x3ea3a9 = _0x37d44d.$method, _0x59de63 = _0x37d44d.$args;
              this['methods'][_0x3ea3a9](_0x59de63).then(_0x1b1611 => {
                this['sendRaw']({
                  [this['id']]: {
                    '$type': 'response', '$token': _0x37d44d.$token, '$data': _0x1b1611?.[0]
                  }
                }, _0x1b1611?.[1]);
              })['catch'](_0x1afdf7 => {
                console.error(_0x1afdf7), this['sendRaw']({
                  [this['id']]: {
                    '$type': 'response', '$token': _0x37d44d.$token, '$error': _0x1afdf7?.['toString']() || 'Unknown error'
                  }
                }, []);
              });
            }
          }
        }
        ['call'](_0x2b395d, _0x54f749, _0x2bd5f0 = []) {
          const _0x19906a = this['counter']++;
          return new Promise((_0x3a2641, _0x3e5ade) => {
            this['promiseCallbacks'].set(_0x19906a, {
              'resolve': _0x3a2641, 'reject': _0x3e5ade
            }), this['sendRaw']({
              [this['id']]: {
                '$type': 'request', '$method': _0x2b395d, '$args': _0x54f749, '$token': _0x19906a
              }
            }, _0x2bd5f0);
          });
        }
      }
    }, './node_modules/.pnpm/@fastify+deepmerge@3.2.1/node_modules/@fastify/deepmerge/index.js'(_0x1199d0) {
      const _0x464aba = Object.getPrototypeOf({});
      function _0xbc001b() {
        return function _0xb7fb04(_0x36ae6f) {
          return typeof _0x36ae6f === 'object' && _0x36ae6f !== null && !(_0x36ae6f instanceof RegExp) && !(_0x36ae6f instanceof Date);
        };
      }
      function _0x88ea4f(_0x4d8007) {
        function _0x5f317e(_0x2b30f7) {
          return _0x2b30f7 !== 'constructor' && _0x2b30f7 !== 'prototype' && _0x2b30f7 !== '__proto__';
        }
        function _0xdf911(_0x4963df) {
          let _0x28a606 = 0;
          const _0x211d0d = _0x4963df.length, _0x3e70ae = new Array(_0x211d0d);
          for (_0x28a606; _0x28a606 < _0x211d0d; ++_0x28a606) {
            _0x3e70ae[_0x28a606] = _0x574dd9(_0x4963df[_0x28a606]);
          }
          return _0x3e70ae;
        }
        function _0x1770d9(_0xbbfb9c) {
          const _0x2d35d4 = {};
          if (_0x536f9b && Object.getPrototypeOf(_0xbbfb9c) !== _0x464aba) return _0x536f9b(_0xbbfb9c);
          const _0x161a61 = _0x3ee0f2(_0xbbfb9c);
          let _0xda24d1, _0x58e491, _0x28d430;
          for (_0xda24d1 = 0, _0x58e491 = _0x161a61.length; _0xda24d1 < _0x58e491; ++_0xda24d1) {
            _0x5f317e(_0x28d430 = _0x161a61[_0xda24d1]) && (_0x2d35d4[_0x28d430] = _0x574dd9(_0xbbfb9c[_0x28d430]));
          }
          return _0x2d35d4;
        }
        function _0x2a0c09(_0x1f88c0, _0x252290) {
          const _0x4e0ded = _0x1f88c0.length, _0x200924 = _0x252290.length;
          let _0x30f57 = 0;
          const _0x2487da = new Array(_0x4e0ded + _0x200924);
          for (_0x30f57; _0x30f57 < _0x4e0ded; ++_0x30f57) {
            _0x2487da[_0x30f57] = _0x574dd9(_0x1f88c0[_0x30f57]);
          }
          for (_0x30f57 = 0; _0x30f57 < _0x200924; ++_0x30f57) {
            _0x2487da[_0x30f57 + _0x4e0ded] = _0x574dd9(_0x252290[_0x30f57]);
          }
          return _0x2487da;
        }
        const _0x265581 = Object.prototype.propertyIsEnumerable;
        function _0x2910ad(_0xdfb023) {
          const _0xfac43c = Object.keys(_0xdfb023), _0x8178dd = Object.getOwnPropertySymbols(_0xdfb023);
          for (let _0x11749a = 0, _0x21d30f = _0x8178dd.length; _0x11749a < _0x21d30f; ++_0x11749a) {
            _0x265581.call(_0xdfb023, _0x8178dd[_0x11749a]) && _0xfac43c.push(_0x8178dd[_0x11749a]);
          }
          return _0xfac43c;
        }
        const _0x3ee0f2 = _0x4d8007?.['symbols'] ? _0x2910ad: Object.keys, _0x536f9b = typeof _0x4d8007?.['cloneProtoObject'] === 'function' ? _0x4d8007.cloneProtoObject: undefined, _0x5104b3 = typeof _0x4d8007?.['isMergeableObject'] === 'function' ? _0x4d8007.isMergeableObject: _0xbc001b(), _0x1e22e9 = _0x4d8007?.['onlyDefinedProperties'] === true;
        function _0x5b345c(_0x1f5db3) {
          return typeof _0x1f5db3 !== 'object' || _0x1f5db3 === null;
        }
        const _0x1d567f = _0x4d8007 && typeof _0x4d8007.mergeArray === 'function' ? _0x4d8007.mergeArray({
          'clone': _0x574dd9, 'deepmerge': _0x1222c3, 'getKeys': _0x3ee0f2, 'isMergeableObject': _0x5104b3
        }): _0x2a0c09;
        function _0x574dd9(_0x578069) {
          return _0x5104b3(_0x578069) ? Array.isArray(_0x578069) ? _0xdf911(_0x578069): _0x1770d9(_0x578069): _0x578069;
        }
        function _0x3b60c2(_0x55d4ef, _0x1e1f84) {
          const _0x353081 = {}, _0x13b440 = _0x3ee0f2(_0x55d4ef), _0x5f037c = _0x3ee0f2(_0x1e1f84);
          let _0x349b35, _0x50cbe6, _0x47e5a3;
          for (_0x349b35 = 0, _0x50cbe6 = _0x13b440.length; _0x349b35 < _0x50cbe6; ++_0x349b35) {
            _0x5f317e(_0x47e5a3 = _0x13b440[_0x349b35]) && _0x5f037c.indexOf(_0x47e5a3) === -1 && (_0x353081[_0x47e5a3] = _0x574dd9(_0x55d4ef[_0x47e5a3]));
          }
          for (_0x349b35 = 0, _0x50cbe6 = _0x5f037c.length; _0x349b35 < _0x50cbe6; ++_0x349b35) {
            if (!_0x5f317e(_0x47e5a3 = _0x5f037c[_0x349b35])) continue;
            if (_0x47e5a3 in _0x55d4ef) _0x13b440.indexOf(_0x47e5a3) !== -1 && (_0x536f9b && _0x5104b3(_0x1e1f84[_0x47e5a3]) && Object.getPrototypeOf(_0x1e1f84[_0x47e5a3]) !== _0x464aba ? _0x353081[_0x47e5a3] = _0x536f9b(_0x1e1f84[_0x47e5a3]): _0x353081[_0x47e5a3] = _0x1222c3(_0x55d4ef[_0x47e5a3], _0x1e1f84[_0x47e5a3]));
            else {
              if (_0x1e22e9 && typeof _0x1e1f84[_0x47e5a3] === 'undefined') continue;
              _0x353081[_0x47e5a3] = _0x574dd9(_0x1e1f84[_0x47e5a3]);
            }
          }
          return _0x353081;
        }
        function _0x1222c3(_0x13ab99, _0x1b110c) {
          if (_0x1e22e9 && typeof _0x1b110c === 'undefined') return _0x574dd9(_0x13ab99);
          const _0x221735 = Array.isArray(_0x1b110c), _0x21ef80 = Array.isArray(_0x13ab99);
          if (_0x5b345c(_0x1b110c)) return _0x1b110c;
          else {
            if (!_0x5104b3(_0x13ab99)) return _0x574dd9(_0x1b110c);
            else {
              if (_0x221735 && _0x21ef80) return _0x1d567f(_0x13ab99, _0x1b110c);
              else return _0x221735 !== _0x21ef80 ? _0x574dd9(_0x1b110c): _0x3b60c2(_0x13ab99, _0x1b110c);
            }
          }
        }
        function _0x46992f() {
          switch (arguments['length']) {
            case 0: return {};
            case 1: return _0x574dd9(arguments[0]);
            case 2: return _0x1222c3(arguments[0], arguments[1]);
          }
          let _0x355ccc;
          for (let _0x5113cb = 0, _0x4a39b9 = arguments['length']; _0x5113cb < _0x4a39b9; ++_0x5113cb) {
            _0x355ccc = _0x1222c3(_0x355ccc, arguments[_0x5113cb]);
          }
          return _0x355ccc;
        }
        return _0x4d8007?.['all'] ? _0x46992f: _0x1222c3;
      }
      _0x1199d0.exports = _0x88ea4f, _0x1199d0.exports['default'] = _0x88ea4f, _0x1199d0.exports.deepmerge = _0x88ea4f, Object.defineProperty(_0x1199d0.exports, 'isMergeableObject', {
        'get': _0xbc001b
      });
    }, './node_modules/.pnpm/@vendorkit+proxy-relays@1.0.2/node_modules/@vendorkit/proxy-relays/dist/index.mjs'(_0x4e8cd4, _0x87c464, _0x4ae643) {
      _0x4ae643.r(_0x87c464), _0x4ae643.d(_0x87c464, {
        'ConduitCompatibleClient': () => _0x5bc1a1, 'ConduitCompatibleWebSocket': () => _0x53893b, 'ConduitResponse': () => _0x5d3826
      });
      const _0x40ef08 = {
        'CLOSED': WebSocket.CLOSED, 'CONNECTING': WebSocket.CONNECTING, 'OPEN': WebSocket.OPEN
      };
      class _0x53893b extends EventTarget {
        ['transport'];
        ['url'];
        ['readyState'] = _0x40ef08.CONNECTING;
        ['extensions'] = '';
        ['protocol'] = '';
        ['_data'];
        ['_close'];
        constructor(_0x502b51, _0x2ee166, _0x42429c, _0x4816a4) {
          super(), this['transport'] = _0x42429c, this['url'] = _0x502b51.toString();
          !_0x4816a4 && (_0x4816a4 = []);
          !_0x2ee166 && (_0x2ee166 = []);
          typeof _0x2ee166 === 'string' && (_0x2ee166 = [_0x2ee166]);
          const _0x7a769c = (_0x4efe39, _0x4c812b) => {
            this['protocol'] = _0x4efe39, this['extensions'] = _0x4c812b, this['readyState'] = _0x40ef08.OPEN;
            const _0x9885e2 = new Event('open');
            this['dispatchEvent'](_0x9885e2);
          }, _0x577c93 = async _0x5ef9e0 => {
            const _0x5c7e9b = new MessageEvent('message', {
              'data': _0x5ef9e0
            });
            this['dispatchEvent'](_0x5c7e9b);
          }, _0x2e33f9 = (_0x435fa6, _0x5ab2fa) => {
            this['readyState'] = _0x40ef08.CLOSED;
            const _0x26245f = new CloseEvent('close', {
              'code': _0x435fa6, 'reason': _0x5ab2fa
            });
            this['dispatchEvent'](_0x26245f);
          }, _0x32f288 = () => {
            this['readyState'] = _0x40ef08.CLOSED;
            const _0x1a7ce5 = new Event('error');
            this['dispatchEvent'](_0x1a7ce5);
          };
          ((async() => {
            !_0x42429c.ready && await _0x42429c.init();
            const[_0xea37a8, _0x4bea8c] = _0x42429c.connect(new URL(_0x502b51), _0x2ee166, _0x4816a4, _0x7a769c, _0x577c93, _0x2e33f9, _0x32f288);
            this['_data'] = _0xea37a8, this['_close'] = _0x4bea8c;
          })());
        }
        async['send'](_0x3f2979) {
          !this['transport'].ready && await this['transport'].init();
          if (this['readyState'] === _0x40ef08.CONNECTING) throw new DOMException('Failed to execute \'send\' on \'WebSocket\': Still in CONNECTING state.');
          if (typeof _0x3f2979 === 'object' && 'buffer' in _0x3f2979 && _0x3f2979.buffer) {
            let _0x19a66e = _0x3f2979;
            _0x3f2979 = _0x19a66e.buffer.slice(_0x19a66e.byteOffset, _0x19a66e.byteOffset + _0x19a66e.byteLength);
          }
          this['_data'](_0x3f2979);
        }
        ['close'](_0x3a80f9, _0x5104a2) {
          this['_close'](_0x3a80f9, _0x5104a2);
        }
      }
      const _0x52fff2 = '!#$%&\'*+-.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ^_`abcdefghijklmnopqrstuvwxyz|~';
      function _0x58c76b(_0x4150a1) {
        for (let _0x4c3c3f = 0; _0x4c3c3f < _0x4150a1.length; _0x4c3c3f++) {
          const _0x5a09df = _0x4150a1[_0x4c3c3f];
          if (!_0x52fff2.includes(_0x5a09df)) return false;
        }
        return true;
      }
      const _0x422d71 = ['ws:', 'wss:'], _0x280718 = [101, 204, 205, 304], _0x393dea = [301, 302, 303, 307, 308], _0x38b73a = fetch;
      function _0x5496c3(_0x52dbaf) {
        return[..._0x52dbaf];
      }
      class _0x5d3826 extends Response {
        ['url'];
        ['rawHeaders'];
        ['redirected'] = false;
        static['fromTransferrableResponse'](_0x263673, _0x27bc57) {
          const _0x5af7d1 = new _0x5d3826(_0x280718.includes(_0x263673.status) ? undefined: _0x263673.body, {
            'headers': new Headers(_0x263673.headers), 'status': _0x263673.status, 'statusText': _0x263673.statusText
          });
          return _0x5af7d1.url = _0x27bc57, _0x5af7d1.redirected = _0x263673.status >= 300 && _0x263673.status < 400 && _0x263673.headers.location !== undefined, _0x5af7d1.rawHeaders = _0x263673.headers, _0x5af7d1;
        }
        static['fromNativeResponse'](_0x4fa6ea) {
          let _0xc3797 = _0x280718.includes(_0x4fa6ea.status) ? undefined: _0x4fa6ea.body;
          const _0x115634 = new _0x5d3826(_0xc3797, {
            'headers': _0x4fa6ea.headers, 'status': _0x4fa6ea.status, 'statusText': _0x4fa6ea.statusText
          });
          return _0x115634.url = _0x4fa6ea.url, _0x115634.rawHeaders = _0x5496c3(_0x4fa6ea.headers), _0x115634.redirected = _0x4fa6ea.redirected, _0x115634;
        }
      }
      const _0x3ccf2e = 20;
      class _0x5bc1a1 {
        ['transport'];
        constructor(_0x21a14b) {
          this['transport'] = _0x21a14b;
        }
        ['createWebSocket'](_0xa269a8, _0x135ea9 = [], _0x1ce59d) {
          try {
            _0xa269a8 = new URL(_0xa269a8);
          } catch (_0x36b1f4) {
            throw new DOMException('Faiiled to construct \'WebSocket\': The URL \'' + _0xa269a8 + '\' is invalid.');
          }
          if (!_0x422d71.includes(_0xa269a8.protocol)) throw new DOMException('Failed to construct \'WebSocket\': The URL\'s scheme must be either \'ws\' or \'wss\'. \'' + _0xa269a8.protocol + '\' is not allowed.');
          if (!Array.isArray(_0x135ea9)) _0x135ea9 = [_0x135ea9];
          _0x135ea9 = _0x135ea9.map(String);
          for (const _0x528463 of _0x135ea9) if (!_0x58c76b(_0x528463)) throw new DOMException('Failed to construct \'WebSocket\': The subprotocol \'' + _0x528463 + '\' is invalid.');
          _0x1ce59d = _0x1ce59d || [];
          const _0x33e3a9 = new _0x53893b(_0xa269a8, _0x135ea9, this['transport'], _0x1ce59d);
          return _0x33e3a9;
        }
        async['fetch'](_0x40b4bd, _0x450d6c) {
          !this['transport'].ready && await this['transport'].init();
          let _0x383498 = _0x450d6c?.['maxRedirects'] || _0x3ccf2e;
          const _0x54760e = _0x450d6c?.['body'], _0x197bbf = _0x450d6c?.['headers'] || [], _0x39bd68 = _0x450d6c?.['method'] || 'GET', _0x2c1938 = _0x450d6c?.['redirect'] || 'follow';
          let _0x98329c = new URL(_0x40b4bd);
          if (_0x98329c.protocol.startsWith('blob:')) {
            const _0x1ead26 = await _0x38b73a(_0x98329c);
            return _0x5d3826.fromNativeResponse(_0x1ead26);
          }
          for (let _0x58ad73 = 0; ; _0x58ad73++) {
            const _0x3612b5 = await this['transport'].request(_0x98329c, _0x39bd68, _0x54760e, _0x197bbf, undefined), _0xcceaa6 = _0x5d3826.fromTransferrableResponse(_0x3612b5, _0x98329c.toString());
            if (_0x393dea.includes(_0xcceaa6.status)) switch (_0x2c1938) {
              case 'follow': {
                const _0x4e0e8a = _0xcceaa6.headers.get('location');
                if (_0x383498 > _0x58ad73 && _0x4e0e8a !== null) {
                  _0x98329c = new URL(_0x4e0e8a, _0x98329c);
                  continue;
                } else throw new TypeError('Failed to fetch');
              }
              case 'error': throw new TypeError('Failed to fetch');
              case 'manual': return _0xcceaa6;
            } else return _0xcceaa6;
          }
        }
      }
    }, './packages/core/dist/net-external.mjs'(_0x24b55f, _0x30260e, _0x3c2c86) {
      _0x3c2c86.r(_0x30260e), _0x3c2c86.d(_0x30260e, {
        'CARRIED_HEADER_PREFIX': () => _0x5074c0, 'CookieJar': () => _0x1076fe, 'GlobalScope': () => _0x4de8db, 'IncrementalHtmlRewriter': () => _0x24173e, 'MAX_REFERRER_LENGTH': () => _0x453eb1, 'Plugin': () => _0x2d32e0, 'RAWFRAMES': () => _0xcd26f4, 'CONNECTIONCLIENT': () => _0x2ea0bb, 'CONNECTIONCLIENTNAME': () => _0x21375c, 'SCRIPT_SOURCE_ATTRIBUTE': () => _0x51aea8, 'ConnectionClient': () => _0x454fc1, 'ConnectionFetchHandler': () => _0x2ae6e1, 'ConnectionHeaders': () => _0x13877b, 'Tap': () => _0x5f302b, 'canHaveItsURLRewritten': () => _0x4fd178, 'carriedHeaderName': () => _0x87fe71, 'createLocationProxy': () => _0x13a8b4, 'cssMayHoldUrl': () => _0x1c7b9b, 'defaultConfig': () => _0xcbd745, 'defaultConfigDev': () => _0x27bffd, 'eventAttributes': () => _0x18bcd6, 'eventHandlerPrelude': () => _0x3b2c3a, 'flagEnabled': () => _0x2ac260, 'flagValue': () => _0x4de6a0, 'frozenBaseUrl': () => _0x51832a, 'generatedFrameName': () => _0x4c54df, 'getOwnPropertyDescriptorHandler': () => _0x2ef537, 'getRewriter': () => _0x126cae, 'getScriptBlockTypeString': () => _0x5501aa, 'htmlRules': () => _0x2d5a01, 'isArchiveMimeType': () => _0x18fe6b, 'isAudioOrVideoMimeType': () => _0x448ebb, 'isCarriedHeaderName': () => _0x4f8c5b, 'isFetchPreload': () => _0x149d9a, 'isFontMimeType': () => _0x23f381, 'isFragmentOnly': () => _0x4eb657, 'isGeneratedFrameName': () => _0xc8cd96, 'isHtmlMimeType': () => _0x4108de, 'isImageMimeType': () => _0x41ca4f, 'isInlineDisplayableMimeType': () => _0x1b184f, 'isJavascriptMimeType': () => _0x2acd18, 'isJavascriptMimeTypeEssenceMatch': () => _0x2096ba, 'isModuleScriptType': () => _0x284abb, 'isScriptType': () => _0x53bb4e, 'isScriptableMimeType': () => _0x5f0fab, 'isXmlMimeType': () => _0x418727, 'isZipBasedMimeType': () => _0x133659, 'isdedicated': () => _0x324198, 'isshared': () => _0x2b72df, 'issw': () => _0x3da630, 'iswindow': () => _0x52edb0, 'isworker': () => _0x15f8c3, 'openWindowSteps': () => _0x176d27, 'parseMimeType': () => _0x5a7833, 'readAddEventListenerOptions': () => _0x1df9c9, 'readCookieInit': () => _0x29a1aa, 'readCookieStoreDeleteOptions': () => _0x4aa7fd, 'readCookieStoreGetOptions': () => _0x4310ef, 'readEventListenerOptions': () => _0x20a81b, 'readEventSourceInit': () => _0x397c3d, 'readWorkerOptions': () => _0x4bc44c, 'readWorkletOptions': () => _0x44106c, 'rwBlob': () => _0x5be1f3, 'rwCss': () => _0x1bced9, 'rwHistoryUrl': () => _0x16b1af, 'rwHtml': () => _0x222b84, 'rwJs': () => _0x4e2b05, 'rwJsInner': () => _0xf8c58e, 'rwSrcset': () => _0x39f6a2, 'rwUrl': () => _0x30e4d3, 'rwWorkers': () => _0x3040e2, 'sameDocumentUrl': () => _0x5df10f, 'setWasm': () => _0x16aaff, 'splitFragment': () => _0x1dea36, 'uncarriedHeaderName': () => _0x4091cd, 'unrwBlob': () => _0x4bf3a9, 'unrwCss': () => _0xdf8198, 'unrwHtml': () => _0x40a5e6, 'unrwUrl': () => _0x266bd7, 'versionInfo': () => _0xe263dc
      });
      const _0x3f0373 = globalThis.$net, {
        CARRIED_HEADER_PREFIX: _0x5074c0, CookieJar: _0x1076fe, GlobalScope: _0x4de8db, IncrementalHtmlRewriter: _0x24173e, MAX_REFERRER_LENGTH: _0x453eb1, Plugin: _0x2d32e0, RAWFRAMES: _0xcd26f4, CONNECTIONCLIENT: _0x2ea0bb, CONNECTIONCLIENTNAME: _0x21375c, SCRIPT_SOURCE_ATTRIBUTE: _0x51aea8, ConnectionClient: _0x454fc1, ConnectionFetchHandler: _0x2ae6e1, ConnectionHeaders: _0x13877b, Tap: _0x5f302b, canHaveItsURLRewritten: _0x4fd178, carriedHeaderName: _0x87fe71, createLocationProxy: _0x13a8b4, cssMayHoldUrl: _0x1c7b9b, defaultConfig: _0xcbd745, defaultConfigDev: _0x27bffd, eventAttributes: _0x18bcd6, eventHandlerPrelude: _0x3b2c3a, flagEnabled: _0x2ac260, flagValue: _0x4de6a0, frozenBaseUrl: _0x51832a, generatedFrameName: _0x4c54df, getOwnPropertyDescriptorHandler: _0x2ef537, getRewriter: _0x126cae, getScriptBlockTypeString: _0x5501aa, htmlRules: _0x2d5a01, isArchiveMimeType: _0x18fe6b, isAudioOrVideoMimeType: _0x448ebb, isCarriedHeaderName: _0x4f8c5b, isFetchPreload: _0x149d9a, isFontMimeType: _0x23f381, isFragmentOnly: _0x4eb657, isGeneratedFrameName: _0xc8cd96, isHtmlMimeType: _0x4108de, isImageMimeType: _0x41ca4f, isInlineDisplayableMimeType: _0x1b184f, isJavascriptMimeType: _0x2acd18, isJavascriptMimeTypeEssenceMatch: _0x2096ba, isModuleScriptType: _0x284abb, isScriptType: _0x53bb4e, isScriptableMimeType: _0x5f0fab, isXmlMimeType: _0x418727, isZipBasedMimeType: _0x133659, isdedicated: _0x324198, isshared: _0x2b72df, issw: _0x3da630, iswindow: _0x52edb0, isworker: _0x15f8c3, openWindowSteps: _0x176d27, parseMimeType: _0x5a7833, readAddEventListenerOptions: _0x1df9c9, readCookieInit: _0x29a1aa, readCookieStoreDeleteOptions: _0x4aa7fd, readCookieStoreGetOptions: _0x4310ef, readEventListenerOptions: _0x20a81b, readEventSourceInit: _0x397c3d, readWorkerOptions: _0x4bc44c, readWorkletOptions: _0x44106c, rwBlob: _0x5be1f3, rwCss: _0x1bced9, rwHistoryUrl: _0x16b1af, rwHtml: _0x222b84, rwJs: _0x4e2b05, rwJsInner: _0xf8c58e, rwSrcset: _0x39f6a2, rwUrl: _0x30e4d3, rwWorkers: _0x3040e2, sameDocumentUrl: _0x5df10f, setWasm: _0x16aaff, splitFragment: _0x1dea36, uncarriedHeaderName: _0x4091cd, unrwBlob: _0x4bf3a9, unrwCss: _0xdf8198, unrwHtml: _0x40a5e6, unrwUrl: _0x266bd7, versionInfo: _0xe263dc
      }
      = _0x3f0373;
    }
  }, _0x166700 = {};
  function _0x48fd55(_0x165cec) {
    var _0x1577d2 = _0x166700[_0x165cec];
    if (_0x1577d2 !== undefined) return _0x1577d2.exports;
    var _0x1bce51 = _0x166700[_0x165cec] = {
      'exports': {}
    };
    return _0x443812[_0x165cec](_0x1bce51, _0x1bce51.exports, _0x48fd55), _0x1bce51.exports;
  }
  ((() => {
    _0x48fd55.n = _0x5b3ff7 => {
      var _0x246b77 = _0x5b3ff7 && _0x5b3ff7.__esModule ? () => _0x5b3ff7['default']: () => _0x5b3ff7;
      return _0x48fd55.d(_0x246b77, {
        'a': _0x246b77
      }), _0x246b77;
    };
  })()), ((() => {
    _0x48fd55.d = (_0x2bdf8a, _0x1d9302) => {
      for (var _0x256a9f in _0x1d9302) {
        _0x48fd55.o(_0x1d9302, _0x256a9f) && !_0x48fd55.o(_0x2bdf8a, _0x256a9f) && Object.defineProperty(_0x2bdf8a, _0x256a9f, {
          'enumerable': true, 'get': _0x1d9302[_0x256a9f]
        });
      }
    };
  })()), ((() => {
    _0x48fd55.o = (_0x4deade, _0x5e26c4) => Object.prototype.hasOwnProperty.call(_0x4deade, _0x5e26c4);
  })()), ((() => {
    _0x48fd55.r = _0x2c62c5 => {
      typeof Symbol !== 'undefined' && Symbol.toStringTag && Object.defineProperty(_0x2c62c5, Symbol.toStringTag, {
        'value': 'Module'
      }), Object.defineProperty(_0x2c62c5, '__esModule', {
        'value': true
      });
    };
  })());
  var _0x45107b = {};
  ((() => {
    _0x48fd55.r(_0x45107b), _0x48fd55.d(_0x45107b, {
      'Controller': () => _0x10c0fb, 'Frame': () => _0x42696c, 'ManagedPlugin': () => _0x5c59c3, 'config': () => _0x159e76, 'versionInfo': () => _0x2045c6.versionInfo
    });
    var _0x5e2b65 = _0x48fd55('./packages/rpc/index.ts'), _0x303f55 = _0x48fd55('./node_modules/.pnpm/@vendorkit+proxy-relays@1.0.2/node_modules/@vendorkit/proxy-relays/dist/index.mjs'), _0x48b54b = _0x48fd55('./node_modules/.pnpm/@fastify+deepmerge@3.2.1/node_modules/@fastify/deepmerge/index.js'), _0x3d7ab4 = _0x48fd55.n(_0x48b54b), _0x247036 = _0x48fd55('./packages/core/dist/net-external.mjs'), _0x20d589 = _0x48fd55('./packages/sdk/src/symbols.ts'), _0x2045c6 = _0x48fd55('./packages/sdk/src/version.ts');
    const _0x159e76 = {
      'prefix': '/__c/', 'netPath': '/net/runtime.js?v=3c', 'injectPath': '/core/inject.js?v=3c', 'wasmPath': '/net/runtime.wasm?v=3c', 'virtualWasmPath': 'net.wasm.js', 'veilPath': '/ui.js', 'codec': {
        'encode': _0x10f59d => {
          if (!_0x10f59d) return _0x10f59d;
          return encodeURIComponent(_0x10f59d);
        }, 'decode': _0x5e4603 => {
          if (!_0x5e4603) return _0x5e4603;
          return decodeURIComponent(_0x5e4603);
        }
      }
    }, _0x4adee6 = {
      'flags': {
        ..._0x247036.defaultConfig.flags
      }, 'maskedfiles': ['inject.js', 'net.wasm.js']
    };
    class _0x5c59c3 extends _0x247036.Plugin {
      ['frame'] = null;
      ['dependencies'] = [];
      constructor(_0x1a0b1e, _0x345161) {
        super(_0x1a0b1e), this['dependencies'] = _0x345161;
      }
      ['install'](_0x150881) {
        this['frame'] = _0x150881;
      }
    }
    const _0x1d19a8 = 'a7f3c19b2e40', _0x785229 = 'j1', _0x1d67e6 = 'j2', _0x4e64d3 = 'a7f3c19b2e40s', _0x20a92f = String.fromCharCode(95, 95, 110, 101, 116, 95, 115, 100, 107), _0x16d8f1 = 'state', _0x31d08c = 'cookies';
    let _0x3222cd = null;
    function _0x2df197(_0x1aa822) {
      if (typeof _0x1aa822 !== 'object' || _0x1aa822 === null || typeof _0x1aa822.updatedAt !== 'number' || !Number.isFinite(_0x1aa822.updatedAt) || typeof _0x1aa822.cookies !== 'string') return null;
      return _0x1aa822;
    }
    function _0x4fb796(_0x548719) {
      return new Promise((_0x4e5cbf, _0x5c3bf9) => {
        _0x548719.onsuccess = () => _0x4e5cbf(_0x548719.result), _0x548719.onerror = () => _0x5c3bf9(_0x548719.error ?? new Error('IndexedDB request failed'));
      });
    }
    function _0xc9ab4a(_0x401af2) {
      return new Promise((_0x36b5ab, _0x2f366b) => {
        _0x401af2.oncomplete = () => _0x36b5ab(), _0x401af2.onabort = () => _0x2f366b(_0x401af2.error ?? new Error('IndexedDB transaction aborted')), _0x401af2.onerror = () => _0x2f366b(_0x401af2.error ?? new Error('IndexedDB transaction failed'));
      });
    }
    function _0x1d8625() {
      if (_0x3222cd) return _0x3222cd;
      return _0x3222cd = new Promise((_0x48af3c, _0x7feee1) => {
        const _0x333d2d = indexedDB.open(_0x1d19a8, 1);
        _0x333d2d.onupgradeneeded = () => {
          const _0x135c46 = _0x333d2d.result;
          !_0x135c46.objectStoreNames.contains(_0x785229) && _0x135c46.createObjectStore(_0x785229);
        }, _0x333d2d.onsuccess = () => {
          _0x48af3c(_0x333d2d.result), _0x49342f(_0x333d2d.result);
        }, _0x333d2d.onerror = () => _0x7feee1(_0x333d2d.error ?? new Error('Failed to open cookie database'));
      }), _0x3222cd;
    }
    function _0x49342f(_0x2c8c51) {
      try {
        const _0x3ded1b = indexedDB.open(_0x20a92f);
        _0x3ded1b.onerror = () => {}, _0x3ded1b.onblocked = () => {}, _0x3ded1b.onsuccess = () => {
          const _0x3554f1 = _0x3ded1b.result;
          try {
            if (!_0x3554f1.objectStoreNames.contains(_0x16d8f1)) {
              _0x3554f1.close(), indexedDB.deleteDatabase(_0x20a92f);
              return;
            }
            const _0x4b1f34 = _0x3554f1.transaction(_0x16d8f1, 'readonly').objectStore(_0x16d8f1).get(_0x31d08c);
            _0x4b1f34.onerror = () => {}, _0x4b1f34.onsuccess = () => {
              const _0xffbe6e = _0x4b1f34.result;
              _0x3554f1.close(), indexedDB.deleteDatabase(_0x20a92f);
              if (!_0xffbe6e || typeof _0xffbe6e.cookies !== 'string') return;
              try {
                const _0x27f561 = _0x2c8c51.transaction(_0x785229, 'readwrite');
                _0x27f561.objectStore(_0x785229).put(_0xffbe6e, _0x1d67e6);
              } catch (_0xe7e619) {
                console.error('Failed to migrate persisted sdk cookies:', _0xe7e619);
              }
            };
          } catch (_0x59392f) {
            console.error('Failed to migrate persisted sdk cookies:', _0x59392f);
          }
        };
      } catch (_0x38128e) {
        console.error('Failed to migrate persisted sdk cookies:', _0x38128e);
      }
    }
    async function _0x88ba69() {
      try {
        const _0x111c74 = await _0x1d8625(), _0x3aad4d = _0x111c74.transaction(_0x785229, 'readonly'), _0x1cf375 = _0x3aad4d.objectStore(_0x785229), _0x480ae0 = await _0x4fb796(_0x1cf375.get(_0x1d67e6));
        return await _0xc9ab4a(_0x3aad4d), _0x2df197(_0x480ae0);
      } catch (_0x365ac8) {
        return console.error('Failed to read persisted sdk cookies:', _0x365ac8), null;
      }
    }
    async function _0x303003(_0x5bdd14, _0x54c6d7) {
      try {
        const _0x3d4af1 = await _0x1d8625(), _0x32b90f = _0x3d4af1.transaction(_0x785229, 'readwrite'), _0x42c6c3 = _0x32b90f.objectStore(_0x785229), _0x1a0f9b = _0x2df197(await _0x4fb796(_0x42c6c3.get(_0x1d67e6))), _0xdef4e7 = Math.max(Date.now(), _0x54c6d7 + 1, (_0x1a0f9b?.['updatedAt'] ?? 0) + 1), _0x4e6b85 = {
          'updatedAt': _0xdef4e7, 'cookies': _0x5bdd14
        };
        return _0x42c6c3.put(_0x4e6b85, _0x1d67e6), await _0xc9ab4a(_0x32b90f), _0xdef4e7;
      } catch (_0x3994bd) {
        return console.error('Failed to persist sdk cookies:', _0x3994bd), _0x54c6d7;
      }
    }
    function _0x5e7ffc() {
      return Math.random().toString(36).substring(2, 10);
    }
    const _0x5cb34f = (0, _0x48b54b.deepmerge)();
    class _0x10c0fb {
      ['init'];
      ['id'];
      ['config'];
      ['netConfig'];
      ['prefix'];
      ['cookieJar'] = new _0x247036.CookieJar();
      ['frames'] = [];
      ['swController'];
      ['ready'];
      ['readyResolve'];
      ['isReady'] = false;
      ['rpc'];
      ['port'] = null;
      ['transport'];
      ['cookieUpdatedAt'] = 0;
      ['cookieSyncPromise'] = null;
      ['cookieSyncDirty'] = true;
      ['cookieSyncChannel'] = new BroadcastChannel(_0x4e64d3);
      ['wasmAlreadyFetched'] = false;
      ['wasmPayload'] = null;
      ['onTabChannelMessage'] = _0x3f6fc2 => {
        this['rpc'].recieve(_0x3f6fc2.data);
      };
      ['onCookieSyncMessage'] = _0x320edc => {
        const _0x3115d7 = typeof _0x320edc.data === 'object' && _0x320edc.data !== null ? _0x320edc.data.updatedAt: undefined;
        if (typeof _0x3115d7 !== 'number' || _0x3115d7 <= this['cookieUpdatedAt']) return;
        this['cookieSyncDirty'] = true, void this['loadSavedCookies']();
      };
      async['loadCOREWasm']() {
        if (this['wasmAlreadyFetched']) return;
        const _0x3f52d6 = await fetch(this['config'].wasmPath);
        (0, _0x247036.setWasm)(await _0x3f52d6.arrayBuffer()), this['wasmAlreadyFetched'] = true;
      }
      ['methods'] = {
        'ready': async() => {
          this['readyResolve']();
        }, 'request': async data => {
          const path = new URL(data.rawUrl).pathname, frame = this['frames'].find(f => path.startsWith(f.prefix));
          if (!frame) throw new Error('No frame found for request');
          try {
            await this['loadSavedCookies']();
            if (path === frame.prefix + this['config'].virtualWasmPath) {
              if (!this['wasmPayload']) {
                const resp = await fetch(this['config'].wasmPath), buf = await resp.arrayBuffer(), b64 = btoa(new Uint8Array(buf).reduce((data, byte) => (data.push(String.fromCharCode(byte)), data), []).join(''));
                this['wasmPayload'] = 'self.WASM = \'' + b64 + '\';';
              }
              return[{
                'body': this['wasmPayload'], 'status': 200, 'statusText': 'OK', 'headers': [['Content-Type', 'application/javascript']]
              }, []];
            }
            const sjheaders = _0x247036.ConnectionHeaders.fromRawHeaders(data.initialHeaders), fetchresponse = await frame.fetchHandler.handleFetch({
              'initialHeaders': sjheaders, 'rawClientUrl': data.rawClientUrl ? new URL(data.rawClientUrl): undefined, 'rawUrl': new URL(data.rawUrl), 'rawReferrer': data.rawReferrer, 'rawReferrerPolicy': data.rawReferrerPolicy, 'rawDestination': data.destination, 'method': data.method, 'mode': data.mode, 'referrer': data.referrer, 'body': data.body, 'cache': data.cache, 'clientId': data.clientId
            });
            return[{
              'body': fetchresponse.body, 'status': fetchresponse.status, 'statusText': fetchresponse.statusText, 'headers': fetchresponse.headers.toRawHeaders()
            }, fetchresponse.body instanceof ReadableStream || fetchresponse.body instanceof ArrayBuffer ? [fetchresponse.body]: []];
          } catch (e) {
            const reqcontext = {
              'rawrequest': data, 'error': e
            }, reqprops = {
              'setResponse': undefined, 'suppressError': false
            };
            await _0x247036.Tap.dispatch(frame.hooks.error.request, reqcontext, reqprops);
            !reqprops.suppressError && console.error('Error in sdk request handler:', e);
            if (reqprops.setResponse) return[reqprops.setResponse, []];
            throw e;
          }
        }, 'initRemoteTransport': async port => {
          const rpc = new _0x5e2b65.RpcHelper({
            'request': async({
              remote: remote, method: method, body: body, headers: headers
            }) => {
              const response = await this['transport'].request(new URL(remote), method, body, headers, undefined);
              return[response, [response.body]];
            }, 'sendSetCookie': async({
              cookies: cookies, options: options
            }) => {
              await this['loadSavedCookies'](true), options?.['clear'] && this['cookieJar'].clear(), this['applyCookieSyncEntries'](cookies), await this['persistCookies'](), await this['propagateCookieSync'](cookies, options);
            }, 'connect': async({
              url: url, protocols: protocols, requestHeaders: requestHeaders, port: port
            }) => {
              let resolve;
              const promise = new Promise(res => resolve = res), [send, close] = this['transport'].connect(new URL(url), protocols, requestHeaders, (protocol, extensions) => {
                resolve({
                  'result': 'success', 'protocol': protocol, 'extensions': extensions
                });
              }, data => {
                port.postMessage({
                  'type': 'data', 'data': data
                }, data instanceof ArrayBuffer ? [data]: []);
              }, (close, reason) => {
                port.postMessage({
                  'type': 'close', 'code': close, 'reason': reason
                });
              }, error => {
                resolve({
                  'result': 'failure', 'error': error
                });
              });
              return port.onmessageerror = ev => {
                console.error('Transport port messageerror (this should never happen!)', ev);
              }, port.onmessage = ({
                data: data
              }) => {
                if (data.type === 'data') send(data.data);
                else data.type === 'close' && close(data.code, data.reason);
              }, [await promise, []];
            }
          }, 'transport', (data, transfer) => port.postMessage(data, transfer));
          port.onmessageerror = ev => {
            console.error('Transport port messageerror (this should never happen!)', ev);
          }, port.onmessage = e => {
            rpc.recieve(e.data);
          }, rpc.call('ready', undefined, []);
        }
      };
      constructor(_0x1c999d) {
        this['init'] = _0x1c999d, (0, _0x2045c6.assertRuntimeCOREVersion)(), this['id'] = _0x5e7ffc(), this['config'] = _0x5cb34f(_0x159e76, _0x1c999d.config || {}), this['netConfig'] = _0x5cb34f(_0x4adee6, _0x247036.defaultConfig), this['netConfig'] = _0x5cb34f(this['netConfig'], _0x1c999d.netConfig || {}), this['prefix'] = this['config'].prefix + this['id'] + '/', this['swController'] = _0x1c999d.serviceworker, this['ready'] = Promise.all([new Promise(_0x369552 => {
          this['readyResolve'] = _0x369552;
        }), this['loadCOREWasm'](), this['loadSavedCookies'](true)]).then(() => undefined), this['rpc'] = new _0x5e2b65.RpcHelper(this['methods'], 'tabchannel-' + this['id'], (_0x353d85, _0x389595) => {
          if (!this['port']) throw new Error('Port not found');
          this['port'].postMessage(_0x353d85, _0x389595);
        }), this['transport'] = _0x1c999d.transport, this['cookieSyncChannel'].addEventListener('message', this['onCookieSyncMessage']), this['setupMessagePort'](), navigator.serviceWorker.addEventListener('controllerchange', () => {
          const _0x80b848 = navigator.serviceWorker.controller;
          if (!_0x80b848 || _0x80b848 === this['swController']) return;
          this['swController'] = _0x80b848, this['setupMessagePort']();
        }), navigator.serviceWorker.addEventListener('message', _0x2c299d => {
          if (_0x2c299d.data?.['$controller$setCookie'] && typeof _0x2c299d.data.$controller$setCookie === 'object') {
            const _0x3f1410 = _0x2c299d.data.$controller$setCookie;
            _0x3f1410.options?.['clear'] && this['cookieJar'].clear();
            this['applyCookieSyncEntries'](_0x3f1410.cookies);
            typeof _0x3f1410.id === 'string' && this['swController'].postMessage({
              '$sw$setCookieDone': {
                'id': _0x3f1410.id
              }
            });
            return;
          }
          const _0x15689c = _0x2c299d.data?.['$sdk$swrevive'];
          if (_0x15689c && typeof _0x15689c === 'object') {
            if (_0x15689c.id !== undefined && _0x15689c.id !== this['id']) return;
            _0x2c299d.source instanceof ServiceWorker && (this['swController'] = _0x2c299d.source), this['setupMessagePort']();
          }
        });
      }
      ['setupMessagePort']() {
        if (this['port']) {
          this['port'].removeEventListener('message', this['onTabChannelMessage']);
          try {
            this['port'].close();
          } catch {}this['port'] = null;
        }
        const _0x4eb0a7 = new MessageChannel();
        this['port'] = _0x4eb0a7.port1, this['port'].addEventListener('message', this['onTabChannelMessage']), this['port'].start(), this['swController'].postMessage({
          '$controller$init': {
            'prefix': this['prefix'], 'basePrefix': this['config'].prefix, 'id': this['id']
          }
        }, [_0x4eb0a7.port2]);
      }
      ['applyCookieSyncEntries'](_0x2c2806) {
        if (!Array.isArray(_0x2c2806)) return;
        for (const _0x39ed38 of _0x2c2806) {
          if (typeof _0x39ed38?.['url'] !== 'string' || typeof _0x39ed38.cookie !== 'string') continue;
          this['cookieJar'].setCookies(_0x39ed38.cookie, new URL(_0x39ed38.url));
        }
      }
      async['propagateCookieSync'](_0x5f0e30, _0x1ed5f6 = {}) {
        if (!this['port']) return;
        await this['rpc'].call('sendSetCookie', {
          'cookies': _0x5f0e30, 'options': _0x1ed5f6
        });
      }
      async['loadSavedCookies'](_0x3abbe5 = false) {
        if (!_0x3abbe5 && !this['cookieSyncDirty']) return;
        if (this['cookieSyncPromise']) return this['cookieSyncPromise'];
        return this['cookieSyncPromise'] = (async() => {
          const _0x1ebf11 = await _0x88ba69();
          _0x1ebf11 && _0x1ebf11.updatedAt > this['cookieUpdatedAt'] && (this['cookieJar'].load(_0x1ebf11.cookies), this['cookieUpdatedAt'] = _0x1ebf11.updatedAt), this['cookieSyncDirty'] = false;
        })()['finally'](() => {
          this['cookieSyncPromise'] = null;
        }), this['cookieSyncPromise'];
      }
      async['persistCookies']() {
        const _0x54f630 = await _0x303003(this['cookieJar'].dump(), this['cookieUpdatedAt']);
        if (_0x54f630 <= this['cookieUpdatedAt']) return;
        this['cookieUpdatedAt'] = _0x54f630, this['cookieSyncDirty'] = false, this['cookieSyncChannel'].postMessage({
          'updatedAt': _0x54f630
        });
      }
      ['useTransport'](_0x39290d) {
        this['transport'] = _0x39290d;
        for (const _0x130b32 of this['frames']) {
          _0x130b32.controller.transport = _0x39290d, _0x130b32.fetchHandler.client.transport = _0x39290d;
        }
      }
      ['createFrame'](_0x189e70, _0x19cab8 = {}) {
        if (!this['ready']) throw new Error('Controller is not ready! Try awaiting controller.wait()');
        _0x189e70 ??= document.createElement('iframe');
        const _0x175b58 = new _0x42696c(this, _0x189e70, _0x19cab8);
        return this['frames'].push(_0x175b58), _0x175b58;
      }
      async['wait']() {
        await this['ready'];
      }
    }
    function _0x148679(_0x26b25e) {
      return btoa(new TextEncoder().encode(_0x26b25e).reduce((_0x3d98a7, _0x1d5c8d) => (_0x3d98a7.push(String.fromCharCode(_0x1d5c8d)), _0x3d98a7), []).join(''));
    }
    function _0x461549(_0x32336e, _0x5dec7d, _0x5b9d6b, _0x4908cd, _0x416ecc, _0x378f3d) {
      const _0x3ffda6 = (_0x79ad64, _0x2b9ba9, _0x5622db, _0x1d7933) => {
        function _0x1297ed(_0x340031) {
          return btoa(new TextEncoder().encode(_0x340031).reduce((_0x3f3ecb, _0x2c3d1a) => (_0x3f3ecb.push(String.fromCharCode(_0x2c3d1a)), _0x3f3ecb), []).join(''));
        }
        return[_0x1d7933(_0x32336e.netPath), _0x1d7933(_0x5b9d6b.href + _0x32336e.virtualWasmPath), _0x1d7933(_0x32336e.injectPath), ..._0x32336e.veilPath ? [_0x1d7933(_0x32336e.veilPath)]: [], _0x1d7933('data:text/javascript;charset=utf-8;base64,' + _0x1297ed('\n\t\t\t\t\tdocument.querySelectorAll("script[net-injected]").forEach(script => script.remove());\n\t\t\t\t\t$netCtl.load({\n\t\t\t\t\t\tconfig: ' + JSON.stringify(_0x32336e) + ',\n\t\t\t\t\t\tsjconfig: ' + JSON.stringify(_0x5dec7d) + ',\n\t\t\t\t\t\tprefix: new URL("' + _0x5b9d6b.href + '"),\n\t\t\t\t\t\tcookies: ' + JSON.stringify(_0x4908cd.dump()) + ',\n\t\t\t\t\t\tyieldGetInjectScripts: ' + _0x461549.toString() + ',\n\t\t\t\t\t\tcodecEncode: ' + _0x416ecc.toString() + ',\n\t\t\t\t\t\tcodecDecode: ' + _0x378f3d.toString() + ',\n\t\t\t\t\t\tinitHeaders: ' + JSON.stringify(_0x5622db.headers ?? []) + ',\n\t\t\t\t\t\treferrer: ' + JSON.stringify(_0x5622db.referrer) + ',\n\t\t\t\t\t})\n\t\t\t\t'))];
      };
      return _0x3ffda6;
    }
    class _0x42696c {
      ['controller'];
      ['element'];
      ['options'];
      ['id'];
      ['prefix'];
      ['netConfig'];
      ['fetchHandler'];
      ['hooks'];
      get['context']() {
        return {
          'config': this['netConfig'], 'prefix': new URL(this['prefix'], location.href), 'cookieJar': this['controller'].cookieJar, 'interface': {
            'getInjectScripts': _0x461549(this['controller'].config, this['netConfig'], new URL(this['prefix'], location.href), this['controller'].cookieJar, this['controller'].config.codec.encode, this['controller'].config.codec.decode), 'getWorkerInjectScripts': (_0x3ab799, _0x596216, _0x4f70cb) => {
              let _0x10d59d = '';
              return _0x10d59d += _0x4f70cb(this['controller'].config.netPath), _0x10d59d += _0x4f70cb('data:text/javascript;charset=utf-8;base64,' + _0x148679('\n\t\t\t\t\t(()=>{\n\t\t\t\t\t\tconst { ConnectionClient, CookieJar, setWasm } = $net;\n\n\t\t\t\t\t\t// achroma patch 2026-12-29: straight from its real file. The made-up net.wasm.js goes through\n\t\t\t\t\t\t// the service worker, which hung every worker in Firefox and was a 404 in Safari.\n\t\t\t\t\t\tconst wasm = new XMLHttpRequest();\n\t\t\t\t\t\twasm.open("GET", new URL(' + JSON.stringify(this['controller'].config.wasmPath) + ', location.origin), false);\n\t\t\t\t\t\twasm.responseType = "arraybuffer";\n\t\t\t\t\t\twasm.send();\n\t\t\t\t\t\tsetWasm(new Uint8Array(wasm.response));\n\n\t\t\t\t\t\tconst sjconfig = ' + JSON.stringify(this['netConfig']) + ';\n\t\t\t\t\t\tconst prefix = new URL("' + this['prefix'] + '", location.href);\n\n\t\t\t\t\t\tconst context = {\n\t\t\t\t\t\t\tconfig: sjconfig,\n\t\t\t\t\t\t\tprefix,\n\t\t\t\t\t\t\tinterface: {\n\t\t\t\t\t\t\t\tcodecEncode: ' + this['controller'].config.codec.encode.toString() + ',\n\t\t\t\t\t\t\t\tcodecDecode: ' + this['controller'].config.codec.decode.toString() + ',\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t};\n\n\t\t\t\t\t\tconst client = new ConnectionClient(globalThis, {\n\t\t\t\t\t\t\tcontext,\n\t\t\t\t\t\t\ttransport: null,\n\t\t\t\t\t\t});\n\n\t\t\t\t\t\tclient.hook();\n\t\t\t\t\t})();\n\t\t\t\t\t')), _0x10d59d;
            }, 'codecEncode': this['controller'].config.codec.encode, 'codecDecode': this['controller'].config.codec.decode
          }
        };
      }
      ['plugins'] = [];
      constructor(_0x1c61ac, _0x21bc67, _0x31fcf9 = {}) {
        this['controller'] = _0x1c61ac, this['element'] = _0x21bc67, this['options'] = _0x31fcf9, this['id'] = _0x5e7ffc(), this['prefix'] = this['controller'].prefix + this['id'] + '/', this['netConfig'] = _0x31fcf9.flags ? {
          ..._0x1c61ac.netConfig, 'flags': {
            ..._0x1c61ac.netConfig.flags, ..._0x31fcf9.flags
          }
        }
        : _0x1c61ac.netConfig, this['fetchHandler'] = new _0x247036.ConnectionFetchHandler({
          'crossOriginIsolated': self.crossOriginIsolated, 'context': this['context'], 'transport': _0x1c61ac.transport, async 'sendSetCookie'(_0x22993e, _0x3c2a6a) {
            await _0x1c61ac.persistCookies(), await _0x1c61ac.propagateCookieSync(_0x22993e.map(({
              url: _0x530a2c, cookie: _0x4a36a1
            }) => ({
              'url': _0x530a2c.href, 'cookie': _0x4a36a1
            })), _0x3c2a6a);
          }, async 'fetchBlobUrl'(_0x6e2421) {
            return _0x303f55.ConduitResponse.fromNativeResponse(await fetch(_0x6e2421));
          }, async 'fetchDataUrl'(_0x4a9c93) {
            return _0x303f55.ConduitResponse.fromNativeResponse(await fetch(_0x4a9c93));
          }
        }), this['hooks'] = {
          'fetch': this['fetchHandler'].hooks.fetch, 'init': _0x247036.Tap.create(), 'error': _0x247036.Tap.create()
        }, _0x21bc67[_0x20d589.FRAMEHANDLE] = this, this['plugins'] = _0x31fcf9.plugins ?? [];
        for (const _0x54f5c7 of this['plugins']) {
          for (const _0x54feaa of _0x54f5c7.dependencies) {
            const _0x46c81b = this['plugins'].find(_0x54ba41 => _0x54ba41.name === _0x54feaa);
            if (!_0x46c81b) throw new Error('Dependency ' + _0x54feaa + ' not found for plugin ' + _0x54f5c7.name);
          }
          _0x54f5c7.install(this);
        }
      }
      ['getPlugin'](_0x1130e5) {
        const _0x23f035 = this['plugins'].find(_0x17b10a => _0x17b10a.name === _0x1130e5);
        if (!_0x23f035) throw new Error('Plugin ' + _0x1130e5 + ' not found');
        return _0x23f035;
      }
      ['back']() {
        this['element'].contentWindow?.['history'].back();
      }
      ['forward']() {
        this['element'].contentWindow?.['history'].forward();
      }
      ['reload']() {
        this['element'].contentWindow?.['location'].reload();
      }
      ['go'](_0x5d845b) {
        const _0x7146bb = (0, _0x247036.rwUrl)(_0x5d845b, this['context'], {
          'origin': new URL(location.href), 'base': new URL(location.href)
        });
        this['element'].src = this['sameDocument'](_0x5d845b) ?? _0x7146bb;
      }
      ['sameDocument'](_0x3bca92) {
        let _0x3f2fde;
        try {
          _0x3f2fde = this['element'].contentWindow?.['location'].href;
        } catch {
          return null;
        }
        if (!_0x3f2fde) return null;
        let _0x56ebfb, _0x395d9a;
        try {
          _0x56ebfb = new URL(_0x3bca92), _0x395d9a = new URL((0, _0x247036.unrwUrl)(_0x3f2fde, this['context']));
        } catch {
          return null;
        }
        const[_0x3162dd, _0x3c79e8] = (0, _0x247036.splitFragment)(_0x56ebfb.href);
        if (_0x3c79e8 === null) return null;
        if ((0, _0x247036.splitFragment)(_0x395d9a.href)[0] !== _0x3162dd) return null;
        return (0, _0x247036.splitFragment)(_0x3f2fde)[0] + (_0x3c79e8 ?? '');
      }
    }
  })()), self.$netCtl = _0x45107b;
})());

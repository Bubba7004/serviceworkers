import {
  t as _0x10ce7e
}
from './jsx-runtime-asHndjer.js';
var t = _0x10ce7e(), n = {
  'menu': (0, t.jsxs)(t.Fragment, {
    'children': [(0, t.jsx)('line', {
      'x1': '4', 'x2': '20', 'y1': '6', 'y2': '6'
    }), (0, t.jsx)('line', {
      'x1': '4', 'x2': '20', 'y1': '12', 'y2': '12'
    }), (0, t.jsx)('line', {
      'x1': '4', 'x2': '20', 'y1': '18', 'y2': '18'
    })]
  }), 'users': (0, t.jsxs)(t.Fragment, {
    'children': [(0, t.jsx)('path', {
      'd': 'M16 21v-2a4 ' + '4 0 0 0-4-4H' + '6a4 4 0 0 0-' + '4 4v2'
    }), (0, t.jsx)('circle', {
      'cx': '9', 'cy': '7', 'r': '4'
    }), (0, t.jsx)('path', {
      'd': 'M22 21v-2a4 ' + '4 0 0 0-3-3.' + '87'
    }), (0, t.jsx)('path', {
      'd': 'M16 3.13a4 4' + ' 0 0 1 0 7.7' + '5'
    })]
  })
};
function r({
  name: _0x30dfaf, label: _0xe425b4, icon: _0x5008ae = 'menu', className: _0x4eb1b2 = ''
}) {
  return (0, t.jsx)('button', {
    'type': 'button', 'className': 'drawer-toggl' + 'e ' + _0x4eb1b2, 'data-drawer-toggle': _0x30dfaf, 'aria-label': _0xe425b4, 'title': _0xe425b4, 'children': (0, t.jsx)('svg', {
      'viewBox': '0 0 24 24', 'fill': 'none', 'stroke': 'currentColor', 'strokeWidth': '2', 'strokeLinecap': 'round', 'strokeLinejoin': 'round', 'aria-hidden': 'true', 'children': n[_0x5008ae]
    })
  });
}
export {
  r as t
};

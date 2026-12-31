var e = !1;
function t() {
  !e && window.lucide && (e = !0, requestAnimationFrame(() => {
    e = !1, window.lucide.createIcons();
  }));
}
export {
  t
};

// Your Estate: a hall the House can stand in. The upgrade sheet stays on the Signature tray.
'use strict';

const EstateView = { open: false };

EstateView.start = function () {
  Living.pauseForEncounter();
  if (this.open) return;
  document.querySelectorAll('.toast').forEach((el) => el.remove());
  this.open = true;
  this.seed = (typeof WorldArt !== 'undefined' && WorldArt.seedHere) ? WorldArt.seedHere() : 812;
  this.cv = h('canvas', { class: 'town-canvas estate-canvas' });
  this.say = h('div', { class: 'camp-say' });
  this.btns = h('div', { class: 'estate-sheet' });
  this.el = h('div', { class: 'townview estateview' }, this.cv, UI.goldPill(), UI.sceneHouseBtn(), h('div', { class: 'camp-ui town-ui estate-ui' }, this.say, this.btns));
  document.body.append(this.el);
  this.greet();
  this.renderButtons();
  const loop = () => { if (!this.open) return; try { this.draw(); } catch (err) { console.error(err); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
EstateView.close = function () {
  if (!this.open) return;
  this.open = false;
  if (this.el) this.el.remove();
  this.el = null;
  UI.closeDrawer();
  UI.refresh();
};
EstateView.sync = function () {
  if (!this.open) return;
  UI.syncGold();
  this.renderButtons();
};
EstateView.greet = function () {
  const hs = G.house, cur = GD.ESTATE[hs.tier];
  this.say.replaceChildren(h('div', {}, h('p', {}, `${cur.name} of House ${hs.name}. The hall is lit, and the House banner hangs above the hearth.`)));
};
EstateView.draw = function () {
  const cv = this.cv;
  const dpr = window.devicePixelRatio || 1;
  const W = this.W = cv.clientWidth, H = this.H = cv.clientHeight;
  if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  WorldArt.drawEstateHall(c, W, H, this.seed);
};
EstateView.renderButtons = function (tab) {
  if (!this.open || !this.btns) return;
  if (typeof UI.fillEstateSheet === 'function') UI.fillEstateSheet(this.btns, tab || this.tab || 'seat');
};
(() => {
  const closeAll = UI.closeAll;
  UI.closeAll = function (...args) {
    if (EstateView.open) EstateView.close();
    return closeAll.apply(this, args);
  };
})();

import{$ as Vn,$n as i$,$t as G,A as ja,Ar as xI,At as za,B as J,Br as zy,Bt as Ce$1,C as Zi$1,Cn as Ul,Dn as Wu,Dr as wd,Dt as vs,E as bn,En as WC,Er as vw,F as ti,Fn as _w,Fr as y$,Ft as AC,Gn as f_,Gt as Dm,H as Mr,Hn as dr,Ht as Cn,I as Bb,Ir as yb,It as Am,J as Ss,Jt as Ee,K as Or$1,Kn as fm,Kt as Do,L as Ee$1,Ln as am,Lr as ym,Lt as Av,M as ma$1,Mn as Zd,Mt as $,Nn as Zf,Nr as xv,Nt as $C,On as Xs,Or as wt$1,Pn as _b,Pr as y,Pt as $l,Q as Vl$1,Qn as hm,Qt as Fm,R as Gt,Rn as ap,Rr as z,Rt as Bl,Sn as Tb,Sr as vm,St as pt$1,Tn as W$1,Tr as vr,U as Mt,Un as ed,Ut as Ct$1,Vn as dI,Vt as Cm,W as N,Wn as ee,Wt as D_,X as Ub,Xn as gr,Xt as Ev,Y as Tb$1,Yt as Em,Z as Ur,Zn as he,Zt as Ew,_ as Lr,_n as Qm,_r as qs,_t as ke,a as bt$1,ar as kr,bn as Sb,br as sm,c as pa$1,cn as Nb,ct as en,dn as Or,dr as om,dt as ft$1,en as Gl,er as iB,et as Vu,fn as P,g as Hr,gn as Qe,gr as qf,gt as jc,hn as Q,hr as qC,ht as hn,i as _a,in as Ks,ir as kn,it as _s,jn as ZC,jr as xe$1,jt as zr,k as ir,kn as YC,kt as yn,l as va,ln as No,lr as nr,lt as ep,m as Ft,mn as Pv,mr as pm,mt as hg,n as q,nn as Hl,nr as jv,nt as _l,o as fa$1,on as Mo,or as m$,pn as Pl,pr as pe,pt as gt$1,q as Pp,qn as g,qt as Ds,r as Bt,rn as Im,rr as k,rt as _m,s as ga$1,sn as Mv,sr as mm,t as P$1,tn as HC,tr as jl,tt as Xt,u as ya,un as Oo,ur as oB,ut as fs,vn as RC,w as _r,wn as Vl,wr as vp,wt as re$1,xn as Sv,xr as ue,xt as pn,yn as Rs,yr as s$,zn as bb,zr as zl}from"./main-UMDYGYQT.js";import{t as U}from"./chunk-HkwDPjeT.js";import{n as qe,t as Oe}from"./chunk-DMwnJXri.js";import{n as Uu,r as Ye,t as Gu}from"./chunk-ezn5v28G.js";import{t as _}from"./chunk-CGLtNS9o.js";var ct=new y(`MAT_MENU_PANEL`);var xe=(()=>{class n{_isAnchor;_elementRef=g(Qe);_document=g(P);_focusMonitor=g(yn);_parentMenu=g(ct,{optional:!0});_changeDetectorRef=g(Xs);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new W$1;_focused=new W$1;_highlighted=!1;_triggersSubmenu=!1;constructor(){g(f_).load(fs),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let i=0;i<t.length;i++)t[i].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function i(a,o){a&1&&(ap(),Rs(0,`svg`,2),pm(1,`polygon`,3),Pl())}return Mo({type:n,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(o,s){o&1&&vm(`click`,function(u){return s._checkDisabled(u)})(`mouseenter`,function(){return s._handleMouseEnter()}),o&2&&(Oo(`role`,s.role)(`tabindex`,s._getTabIndex())(`aria-disabled`,s._getAriaDisabled())(`disabled`,s._getDisabled()),qs(`mat-mdc-menu-item-highlighted`,s._highlighted)(`mat-mdc-menu-item-submenu-trigger`,s._triggersSubmenu)(`mat-mdc-menu-item-disabled`,s.disabled)(`mat-mdc-menu-item-disabled-interactive`,s.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,ed],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ed],disableRipple:[2,`disableRipple`,`disableRipple`,ed]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(o,s){o&1&&(Ul(e),$l(0),Rs(1,`span`,0),$l(2,1),Pl(),pm(3,`div`,1),AC(4,i,2,0,`svg`,2)),o&2&&(xI(3),fm(`matRippleDisabled`,s.disableRipple||s.disabled)(`matRippleTrigger`,s._getHostElement()),xI(),RC(s._triggersSubmenu?4:-1))},dependencies:[Pp],encapsulation:2})})()}return n})();var Pi=new y(`MatMenuContent`);var Bi=new y(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var lt=`_mat-menu-enter`;var $e=`_mat-menu-exit`;var Ce=(()=>{class n{_elementRef=g(Qe);_changeDetectorRef=g(Xs);_injector=g(ee);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=ft$1();_allItems;_directDescendantItems=new Ds;_classList={};_panelAnimationState=`void`;_animationDone=new W$1;_isAnimating=nr(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,i=k({},this._classList);t&&t.length&&t.split(` `).forEach(a=>{i[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(a=>{i[a]=!0}),this._elementRef.nativeElement.className=``),this._classList=i}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new xe$1;close=this.closed;panelId=g(pt$1).getId(`mat-menu-panel-`);constructor(){let e=g(Bi);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new za(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(Pv(this._directDescendantItems),kn(e=>Av(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let i=e.toArray(),a=Math.max(0,Math.min(i.length-1,t.activeItemIndex||0));i[a]&&!i[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Pv(this._directDescendantItems),kn(t=>Av(...t.map(i=>i._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,i=this._keyManager;switch(t){case 27:re$1(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&i.setFocusOrigin(`keyboard`),i.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=dI(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let i=this._keyManager;i.setFocusOrigin(e).setFirstItemActive(),!i.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=G(k({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===$e;(t||e===lt)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===lt||e===$e)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone($e),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?lt:$e)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Pv(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`];function t(i,a){if(i&1){let o=HC();jl(0,`div`,0),Dm(`click`,function(){qf(o);let l=$C();return Zf(l.closed.emit(`click`))})(`animationstart`,function(l){qf(o);let u=$C();return Zf(u._onAnimationStart(l.animationName))})(`animationend`,function(l){qf(o);let u=$C();return Zf(u._onAnimationDone(l.animationName))})(`animationcancel`,function(l){qf(o);let u=$C();return Zf(u._onAnimationDone(l.animationName))}),jl(1,`div`,1),$l(2),Vl()()}if(i&2){let o=$C();zl(o._classList),qs(`mat-menu-panel-animations-disabled`,o._animationsDisabled)(`mat-menu-panel-exit-animation`,o._panelAnimationState===`void`)(`mat-menu-panel-animating`,o._isAnimating()),ym(`id`,o.panelId),Oo(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o.ariaLabelledby||null)(`aria-describedby`,o.ariaDescribedby||null)}}return Mo({type:n,selectors:[[`mat-menu`]],contentQueries:function(a,o,s){if(a&1&&Em(s,Pi,5)(s,xe,5)(s,xe,4),a&2){let l;WC(l=qC())&&(o.lazyContent=l.first),WC(l=qC())&&(o._allItems=l),WC(l=qC())&&(o.items=l)}},viewQuery:function(a,o){if(a&1&&Im(dr,5),a&2){let s;WC(s=qC())&&(o.templateRef=s.first)}},hostVars:3,hostBindings:function(a,o){a&2&&Oo(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,ed],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,i=>i==null?null:ed(i)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[Fm([{provide:ct,useExisting:n}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(a,o){a&1&&(Ul(),am(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return n})();var Li=new y(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=g(ee);return()=>zr(n)}});var we=/* @__PURE__ */ new WeakMap;var Hi=(()=>{class n{_canHaveBackdrop;_element=g(Qe);_viewContainerRef=g(vr);_menuItemInstance=g(xe,{optional:!0,self:!0});_dir=g(D_,{optional:!0});_focusMonitor=g(yn);_ngZone=g(Q);_injector=g(ee);_scrollStrategy=g(Li);_changeDetectorRef=g(Xs);_animationsDisabled=ft$1();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=$.EMPTY;_menuCloseSubscription=$.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=g(ct,{optional:!0});this._parentMaterialMenu=t instanceof Ce?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&we.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let i=we.get(t);we.set(t,this),i&&i!==this&&i._closeMenu();let a=this._createOverlay(t),o=a.getConfig(),s=o.positionStrategy;this._setPosition(t,s),this._canHaveBackdrop?o.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:o.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof Ce&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(jv(t.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,i=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),i instanceof Ce&&this._ownsMenu(i)?(this._pendingRemoval=i._animationDone.pipe(Ee(1)).subscribe(()=>{t.detach(),we.has(i)||i.lazyContent?.detach()}),i._setIsOpen(!1)):(t.detach(),i?.lazyContent?.detach()),i&&this._ownsMenu(i)&&we.delete(i),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=ke(this._injector,t),this._overlayRef.keydownEvents().subscribe(i=>{this._menu instanceof Ce&&this._menu._handleKeydown(i)})}return this._overlayRef}_getOverlayConfig(e){return new Xt({positionStrategy:Ur(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(i=>{this._ngZone.run(()=>{let a=i.connectionPair.overlayX===`start`?`after`:`before`,o=i.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(a,o)})})}_setPosition(e,t){let[i,a]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[o,s]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[l,u]=[o,s],[f,b]=[i,a],C=0;if(this._triggersSubmenu()){if(b=i=e.xPosition===`before`?`start`:`end`,a=f=i===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let D=this._parentMaterialMenu.items.first;this._parentInnerPadding=D?D._getHostElement().offsetTop:0}C=o===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=o===`top`?`bottom`:`top`,u=s===`top`?`bottom`:`top`);t.withPositions([{originX:i,originY:l,overlayX:f,overlayY:o,offsetY:C},{originX:a,originY:l,overlayX:b,overlayY:o,offsetY:C},{originX:i,originY:u,overlayX:f,overlayY:s,offsetY:-C},{originX:a,originY:u,overlayX:b,overlayY:s,offsetY:-C}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),i=this._parentMaterialMenu?this._parentMaterialMenu.closed:pe(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(wt$1(o=>this._menuOpen&&o!==this._menuItemInstance)):pe();return Av(e,i,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new Mt(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return we.get(e)===this}_triggerIsAriaDisabled(){return ed(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){_w()};static ɵdir=No({type:n})}return n})();var oi=(()=>{class n extends Hi{_cleanupTouchstart;_hoverSubscription=$.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new xe$1;onMenuOpen=this.menuOpened;menuClosed=new xe$1;onMenuClose=this.menuClosed;constructor(){super(!0);let e=g(Do);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{pn(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){hn(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,i){t&1&&vm(`click`,function(o){return i._handleClick(o)})(`mousedown`,function(o){return i._handleMousedown(o)})(`keydown`,function(o){return i._handleKeydown(o)}),t&2&&Oo(`aria-haspopup`,i.menu?`menu`:null)(`aria-expanded`,i.menuOpen)(`aria-controls`,i.menuOpen?i.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[om]})}return n})();var ri=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce$1({type:n});static ɵinj=he({imports:[vs,Ee$1,zy,Mr]})}return n})();var W=new y(`CDK_TABLE`);var Ge=(()=>{class n{template=g(dr);static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`cdkCellDef`,``]]})}return n})();var Ze=(()=>{class n{template=g(dr);static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`cdkHeaderCellDef`,``]]})}return n})();var ci=(()=>{class n{template=g(dr);static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`cdkFooterCellDef`,``]]})}return n})();var re=(()=>{class n{_table=g(W,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,`-`),this._updateColumnCssClassName())}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`cdkColumnDef`,``]],contentQueries:function(t,i,a){if(t&1&&Em(a,Ge,5)(a,Ze,5)(a,ci,5),t&2){let o;WC(o=qC())&&(i.cell=o.first),WC(o=qC())&&(i.headerCell=o.first),WC(o=qC())&&(i.footerCell=o.first)}},inputs:{name:[0,`cdkColumnDef`,`name`],sticky:[2,`sticky`,`sticky`,ed],stickyEnd:[2,`stickyEnd`,`stickyEnd`,ed]}})}return n})();var Ke=class{constructor(r,e){e.nativeElement.classList.add(...r._columnCssClassName)}};var mi=(()=>{class n extends Ke{constructor(){super(g(re),g(Qe))}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[`cdk-header-cell`],[`th`,`cdk-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`cdk-header-cell`],features:[om]})}return n})();var ui=(()=>{class n extends Ke{constructor(){let e=g(re),t=g(Qe);super(e,t);let i=e._table?._getCellRole();i&&t.nativeElement.setAttribute(`role`,i)}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[`cdk-cell`],[`td`,`cdk-cell`,``]],hostAttrs:[1,`cdk-cell`],features:[om]})}return n})();var ut=(()=>{class n{template=g(dr);_differs=g(Qm);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Ie?e.headerCell.template:this instanceof ht?e.footerCell.template:e.cell.template}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,features:[Wu]})}return n})();var Ie=(()=>{class n extends ut{_table=g(W,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`cdkHeaderRowDef`,``]],inputs:{columns:[0,`cdkHeaderRowDef`,`columns`],sticky:[2,`cdkHeaderRowDefSticky`,`sticky`,ed]},features:[om,Wu]})}return n})();var ht=(()=>{class n extends ut{_table=g(W,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`cdkFooterRowDef`,``]],inputs:{columns:[0,`cdkFooterRowDef`,`columns`],sticky:[2,`cdkFooterRowDefSticky`,`sticky`,ed]},features:[om,Wu]})}return n})();var Je=(()=>{class n extends ut{_table=g(W,{optional:!0});when;static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`cdkRowDef`,``]],inputs:{columns:[0,`cdkRowDefColumns`,`columns`],when:[0,`cdkRowDefWhen`,`when`]},features:[om]})}return n})();var me=(()=>{class n{_viewContainer=g(vr);cells;context;static mostRecentCellOutlet=null;constructor(){n.mostRecentCellOutlet=this}ngOnDestroy(){n.mostRecentCellOutlet===this&&(n.mostRecentCellOutlet=null)}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`cdkCellOutlet`,``]]})}return n})();var pt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Mo({type:n,selectors:[[`cdk-header-row`],[`tr`,`cdk-header-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-header-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&mm(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var ft=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Mo({type:n,selectors:[[`cdk-row`],[`tr`,`cdk-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&mm(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var hi=(()=>{class n{templateRef=g(dr);_contentClassNames=[`cdk-no-data-row`,`cdk-row`];_cellClassNames=[`cdk-cell`,`cdk-no-data-cell`];_cellSelector=`td, cdk-cell, [cdk-cell], .cdk-cell`;static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[`ng-template`,`cdkNoDataRow`,``]]})}return n})();var si=[`top`,`bottom`,`left`,`right`];var mt=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=/* @__PURE__ */ new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(r=>this._updateCachedSizes(r)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(r,e,t=!0,i=!0,a,o,s){this._isNativeHtmlTable=r,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=i,this.direction=a,this._positionListener=o,this._tableInjector=s,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(r,e){(e.includes(`left`)||e.includes(`right`))&&this._removeFromStickyColumnReplayQueue(r);let t=[];for(let i of r)i.nodeType===i.ELEMENT_NODE&&t.push(i,...Array.from(i.children));dI({write:()=>{for(let i of t)this._removeStickyStyle(i,e)}},{injector:this._tableInjector})}updateStickyColumns(r,e,t,i=!0,a=!0){if(!r.length||!this._isBrowser||!(e.some(q=>q)||t.some(q=>q))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let o=r[0],s=o.children.length,l=this.direction===`rtl`,u=l?`right`:`left`,f=l?`left`:`right`,b=e.lastIndexOf(!0),C=t.indexOf(!0),D,Dt,St;a&&this._updateStickyColumnReplayQueue({rows:[...r],stickyStartStates:[...e],stickyEndStates:[...t]}),dI({earlyRead:()=>{D=this._getCellWidths(o,i),Dt=this._getStickyStartColumnPositions(D,e),St=this._getStickyEndColumnPositions(D,t)},write:()=>{for(let q of r)for(let L=0;L<s;L++){let Mt=q.children[L];e[L]&&this._addStickyStyle(Mt,u,Dt[L],L===b),t[L]&&this._addStickyStyle(Mt,f,St[L],L===C)}this._positionListener&&D.some(q=>!!q)&&(this._positionListener.stickyColumnsUpdated({sizes:b===-1?[]:D.slice(0,b+1).map((q,L)=>e[L]?q:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:C===-1?[]:D.slice(C).map((q,L)=>t[L+C]?q:null).reverse()}))}},{injector:this._tableInjector})}stickRows(r,e,t){if(!this._isBrowser)return;let i=t===`bottom`?r.slice().reverse():r,a=t===`bottom`?e.slice().reverse():e,o=[],s=[],l=[];dI({earlyRead:()=>{for(let u=0,f=0;u<i.length;u++){if(!a[u])continue;o[u]=f;let b=i[u];l[u]=this._isNativeHtmlTable?Array.from(b.children):[b];let C=this._retrieveElementSize(b).height;f+=C,s[u]=C}},write:()=>{let u=a.lastIndexOf(!0);for(let f=0;f<i.length;f++){if(!a[f])continue;let b=o[f],C=f===u;for(let D of l[f])this._addStickyStyle(D,t,b,C)}t===`top`?this._positionListener?.stickyHeaderRowsUpdated({sizes:s,offsets:o,elements:l}):this._positionListener?.stickyFooterRowsUpdated({sizes:s,offsets:o,elements:l})}},{injector:this._tableInjector})}updateStickyFooterContainer(r,e){this._isNativeHtmlTable&&dI({write:()=>{let t=r.querySelector(`tfoot`);t&&(e.some(i=>!i)?this._removeStickyStyle(t,[`bottom`]):this._addStickyStyle(t,`bottom`,0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(r,e){if(!r.classList.contains(this._stickCellCss))return;for(let i of e)r.style[i]=``,r.classList.remove(this._borderCellCss[i]);si.some(i=>e.indexOf(i)===-1&&r.style[i])?r.style.zIndex=this._getCalculatedZIndex(r):(r.style.zIndex=``,this._needsPositionStickyOnElement&&(r.style.position=``),r.classList.remove(this._stickCellCss))}_addStickyStyle(r,e,t,i){r.classList.add(this._stickCellCss),i&&r.classList.add(this._borderCellCss[e]),r.style[e]=`${t}px`,r.style.zIndex=this._getCalculatedZIndex(r),this._needsPositionStickyOnElement&&(r.style.cssText+=`position: -webkit-sticky; position: sticky; `)}_getCalculatedZIndex(r){let e={top:100,bottom:10,left:1,right:1},t=0;for(let i of si)r.style[i]&&(t+=e[i]);return t?`${t}`:``}_getCellWidths(r,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],i=r.children;for(let a=0;a<i.length;a++){let o=i[a];t.push(this._retrieveElementSize(o).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(r,e){let t=[],i=0;for(let a=0;a<r.length;a++)e[a]&&(t[a]=i,i+=r[a]);return t}_getStickyEndColumnPositions(r,e){let t=[],i=0;for(let a=r.length;a>0;a--)e[a]&&(t[a]=i,i+=r[a]);return t}_retrieveElementSize(r){let e=this._elemSizeCache.get(r);if(e)return e;let t=r.getBoundingClientRect(),i={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(r,i),this._resizeObserver.observe(r,{box:`border-box`})),i}_updateStickyColumnReplayQueue(r){this._removeFromStickyColumnReplayQueue(r.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(r)}_removeFromStickyColumnReplayQueue(r){let e=new Set(r);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(i=>!e.has(i));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(r){let e=!1;for(let t of r){let i=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};i.width!==this._elemSizeCache.get(t.target)?.width&&Vi(t.target)&&(e=!0),this._elemSizeCache.set(t.target,i)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function Vi(n){return[`cdk-cell`,`cdk-header-cell`,`cdk-footer-cell`].some(r=>n.classList.contains(r))}function li(n){return Error(`Could not find column with id "${n}".`)}var Te=new y(`STICKY_POSITIONING_LISTENER`);var gt=(()=>{class n{viewContainer=g(vr);elementRef=g(Qe);constructor(){let e=g(W);e._rowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`rowOutlet`,``]]})}return n})();var _t=(()=>{class n{viewContainer=g(vr);elementRef=g(Qe);constructor(){let e=g(W);e._headerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`headerRowOutlet`,``]]})}return n})();var yt=(()=>{class n{viewContainer=g(vr);elementRef=g(Qe);constructor(){let e=g(W);e._footerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`footerRowOutlet`,``]]})}return n})();var bt=(()=>{class n{viewContainer=g(vr);elementRef=g(Qe);constructor(){let e=g(W);e._noDataRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=No({type:n,selectors:[[``,`noDataRowOutlet`,``]]})}return n})();var wt=(()=>{class n{_differs=g(Qm);_changeDetectorRef=g(Xs);_elementRef=g(Qe);_dir=g(D_,{optional:!0});_platform=g(N);_viewRepeater;_viewportRuler=g(en);_injector=g(ee);_virtualScrollViewport=g(hg,{optional:!0,host:!0});_positionListener=g(Te,{optional:!0})||g(Te,{optional:!0,skipSelf:!0});_document=g(P);_data;_renderedRange;_onDestroy=new W$1;_renderRows;_renderChangeSubscription=null;_columnDefsByName=/* @__PURE__ */ new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=/* @__PURE__ */ new Set;_customRowDefs=/* @__PURE__ */ new Set;_customHeaderRowDefs=/* @__PURE__ */ new Set;_customFooterRowDefs=/* @__PURE__ */ new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=/* @__PURE__ */ new Map;_rowDefsByView=/* @__PURE__ */ new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass=`cdk-table-sticky`;needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new W$1;_footerRowStickyUpdates=new W$1;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute(`role`);return e===`grid`||e===`treegrid`?`gridcell`:`cell`}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new W$1;_dataStream=new W$1;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new xe$1;viewChange=new Or({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){g(new Ks(`role`),{optional:!0})||this._elementRef.nativeElement.setAttribute(`role`,`table`),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName===`TABLE`,this._dataDiffer=this._differs.find([]).create((t,i)=>this.trackBy?this.trackBy(i.dataIndex,i.data):i)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(jv(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new Vl$1:new bt$1,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),Ub(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(i,a,o)=>this._getEmbeddedViewArgs(i.item,o),i=>i.item.data,i=>{if(i.operation===Vn.INSERTED&&i.context){this._renderCellTemplateForItem(i.record.item.rowDef,i.context);let a=t.get(i.record.currentIndex);this._rowDefsByView.set(a,i.record.item.rowDef)}}),e.forEachIdentityChange(i=>{let a=i.currentIndex,o=t.get(a);if(this._rowDefsByView.get(o)!==i.item.rowDef){t.remove(a);let s=this._renderRow(this._rowOutlet,i.item.rowDef,a,{$implicit:i.item.data});this._rowDefsByView.set(s,i.item.rowDef)}else o.context.$implicit=i.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let i=di(this._headerRowOutlet,`thead`);i&&(i.style.display=e.length?``:`none`)}let t=this._headerRowDefs.map(i=>i.sticky);this._stickyStyler.clearStickyPositioning(e,[`top`]),this._stickyStyler.stickRows(e,t,`top`),this._headerRowDefs.forEach(i=>i.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let i=di(this._footerRowOutlet,`tfoot`);i&&(i.style.display=e.length?``:`none`)}let t=this._footerRowDefs.map(i=>i.sticky);this._stickyStyler.clearStickyPositioning(e,[`bottom`]),this._stickyStyler.stickRows(e,t,`bottom`),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(i=>i.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),i=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...i],[`left`,`right`]),this._stickyColumnStylesNeedReset=!1),e.forEach((a,o)=>{this._addStickyColumnStyles([a],this._headerRowDefs[o])}),this._rowDefs.forEach(a=>{let o=[];for(let s=0;s<t.length;s++)this._renderRows[s].rowDef===a&&o.push(t[s]);this._addStickyColumnStyles(o,a)}),i.forEach((a,o)=>{this._addStickyColumnStyles([a],this._footerRowDefs[o])}),Array.from(this._columnDefsByName.values()).forEach(a=>a.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),i=this._cachedRenderRowsMap;this._cachedRenderRowsMap=/* @__PURE__ */ new Map;for(let a=this._renderedRange.start;a<t;a++){let o=this._data[a],s=this._getRenderRowsForData(o,a,i.get(o));this._cachedRenderRowsMap.has(o)||this._cachedRenderRowsMap.set(o,/* @__PURE__ */ new WeakMap);for(let l=0;l<s.length;l++){let u=s[l],f=this._cachedRenderRowsMap.get(u.data);f.has(u.rowDef)?f.get(u.rowDef).push(u):f.set(u.rowDef,[u]),e.push(u)}}return e}_getRenderRowsForData(e,t,i){return this._getRowDefs(e,t).map(o=>{let s=i&&i.has(o)?i.get(o):[];if(s.length){let l=s.shift();return l.dataIndex=t,l}else return{data:e,rowDef:o,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),Xe(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=Xe(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=Xe(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=Xe(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(o,s)=>{let l=!!s.getColumnsDiff();return o||l},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let i=this._headerRowDefs.reduce(e,!1);i&&this._forceRenderHeaderRows();let a=this._footerRowDefs.reduce(e,!1);return a&&this._forceRenderFooterRows(),t||i||a}_switchDataSource(e){this._data=[],Ub(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;Ub(this.dataSource)?e=this.dataSource.connect(this):Ct$1(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=pe(this.dataSource)),this._renderChangeSubscription=Ev([e,this.viewChange]).pipe(jv(this._onDestroy)).subscribe(([t,i])=>{this._data=t||[],this._renderedRange=i,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let i=Array.from(t?.columns||[]).map(s=>{let l=this._columnDefsByName.get(s);if(!l)throw li(s);return l}),a=i.map(s=>s.sticky),o=i.map(s=>s.stickyEnd);this._stickyStyler.updateStickyColumns(e,a,o,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let i=0;i<e.viewContainer.length;i++){let a=e.viewContainer.get(i);t.push(a.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let i=[];if(this.multiTemplateDataRows)i=this._rowDefs.filter(a=>!a.when||a.when(t,e));else{let a=this._rowDefs.find(o=>o.when&&o.when(t,e))||this._defaultRowDef;a&&i.push(a)}return i.length,i}_getEmbeddedViewArgs(e,t){let i=e.rowDef,a={$implicit:e.data};return{templateRef:i.template,context:a,index:t}}_renderRow(e,t,i,a={}){let o=e.viewContainer.createEmbeddedView(t.template,a,i);return this._renderCellTemplateForItem(t,a),o}_renderCellTemplateForItem(e,t){for(let i of this._getCellTemplates(e))me.mostRecentCellOutlet&&me.mostRecentCellOutlet._viewContainer.createEmbeddedView(i,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,i=e.length;t<i;t++){let o=e.get(t).context;o.count=i,o.first=t===0,o.last=t===i-1,o.even=t%2===0,o.odd=!o.even,this.multiTemplateDataRows?(o.dataIndex=this._renderRows[t].dataIndex,o.renderIndex=t):o.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let i=this._columnDefsByName.get(t);if(!i)throw li(t);return e.extractCellTemplate(i)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,i)=>t||i.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:`ltr`,t=this._injector;this._stickyStyler=new mt(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:pe()).pipe(jv(this._onDestroy)).subscribe(i=>{this._stickyStyler.direction=i,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<`u`?Mv:Sv;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(xv(0,t),jv(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(i,a)=>this._measureRangeSize(i,a)}),Ev([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(jv(this._onDestroy)).subscribe(([i,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let s=a.elements[o];if(s){let l=a.offsets[o],u=i!==0?Math.max(i-l,l):-l;for(let f of s)f.style.top=`${-u}px`}}}),Ev([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(jv(this._onDestroy)).subscribe(([i,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let s=a.elements[o];if(s)for(let l of s)l.style.bottom=`${i+a.offsets[o]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let i=this._noDataRowOutlet.viewContainer;if(t){let a=i.createEmbeddedView(e.templateRef),o=a.rootNodes[0];if(a.rootNodes.length===1&&o?.nodeType===this._document.ELEMENT_NODE){o.setAttribute(`role`,`row`),o.classList.add(...e._contentClassNames);let s=o.querySelectorAll(e._cellSelector);for(let l=0;l<s.length;l++)s[l].classList.add(...e._cellClassNames)}}else i.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!==`vertical`)return 0;let i=this.viewChange.value,a=this._rowOutlet.viewContainer;e.start<i.start||(e.end,i.end);let o=e.start-i.start,s=e.end-e.start,l,u;for(let C=0;C<s;C++){let D=a.get(C+o);if(D&&D.rootNodes.length){l=u=D.rootNodes[0];break}}for(let C=s-1;C>-1;C--){let D=a.get(C+o);if(D&&D.rootNodes.length){u=D.rootNodes[D.rootNodes.length-1];break}}let f=l?.getBoundingClientRect?.(),b=u?.getBoundingClientRect?.();return f&&b?b.bottom-f.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function i(s,l){s&1&&$l(0,2)}function a(s,l){s&1&&(Rs(0,`thead`,0),mm(1,1),Pl(),Rs(2,`tbody`,0),mm(3,2)(4,3),Pl(),Rs(5,`tfoot`,0),mm(6,4),Pl())}function o(s,l){s&1&&mm(0,1)(1,2)(2,3)(3,4)}return Mo({type:n,selectors:[[`cdk-table`],[`table`,`cdk-table`,``]],contentQueries:function(l,u,f){if(l&1&&Em(f,hi,5)(f,re,5)(f,Je,5)(f,Ie,5)(f,ht,5),l&2){let b;WC(b=qC())&&(u._noDataRow=b.first),WC(b=qC())&&(u._contentColumnDefs=b),WC(b=qC())&&(u._contentRowDefs=b),WC(b=qC())&&(u._contentHeaderRowDefs=b),WC(b=qC())&&(u._contentFooterRowDefs=b)}},hostAttrs:[1,`cdk-table`],hostVars:2,hostBindings:function(l,u){l&2&&qs(`cdk-table-fixed-layout`,u.fixedLayout)},inputs:{trackBy:`trackBy`,dataSource:`dataSource`,multiTemplateDataRows:[2,`multiTemplateDataRows`,`multiTemplateDataRows`,ed],fixedLayout:[2,`fixedLayout`,`fixedLayout`,ed],recycleRows:[2,`recycleRows`,`recycleRows`,ed]},outputs:{contentChanged:`contentChanged`},exportAs:[`cdkTable`],features:[Fm([{provide:W,useExisting:n},{provide:Te,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(l,u){l&1&&(Ul(e),$l(0),$l(1,1),AC(2,i,1,0),AC(3,a,7,0)(4,o,4,0)),l&2&&(xI(2),RC(u._isServer?2:-1),xI(),RC(u._isNativeHtmlTable?3:4))},dependencies:[_t,gt,bt,yt],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return n})();function Xe(n,r){return n.concat(Array.from(r))}function di(n,r){let e=r.toUpperCase(),t=n.viewContainer.element.nativeElement;for(;t;){let i=t.nodeType===1?t.nodeName:null;if(i===e)return t;if(i===`TABLE`)break;t=t.parentNode}return null}var pi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce$1({type:n});static ɵinj=he({imports:[Or$1]})}return n})();var fi=new y(`MAT_SORT_DEFAULT_OPTIONS`);var Ct=(()=>{class n{_defaultOptions;_initializedStream=new kr(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new W$1;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new xe$1;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let t=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,i=Ui(e.start||this.start,t),a=i.indexOf(this.direction)+1;return a>=i.length&&(a=0),i[a]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(t){return new(t||n)(Cn(fi,8))};static ɵdir=No({type:n,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,ed],disabled:[2,`matSortDisabled`,`disabled`,ed]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[Wu]})}return n})();function Ui(n,r){let e=[`asc`,`desc`];return n==`desc`&&e.reverse(),r||e.push(``),e}var gi=(()=>{class n{_sort=g(Ct,{optional:!0});_columnDef=g(re,{optional:!0});_changeDetectorRef=g(Xs);_focusMonitor=g(yn);_elementRef=g(Qe);_ariaDescriber=g(ep,{optional:!0});_renderChanges;_animationsDisabled=ft$1();_recentlyCleared=nr(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){g(f_).load(fs);let e=g(fi,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=Av(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),t=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?t:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],t=[`*`,`[matSortHeaderIcon]`];function i(o,s){o&1&&(ap(),jl(0,`svg`,3),hm(1,`path`,4),Vl())}function a(o,s){o&1&&(jl(0,`div`,2),$l(1,1,null,i,2,0),Vl())}return Mo({type:n,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(s,l){s&1&&vm(`click`,function(){return l._toggleOnInteraction()})(`keydown`,function(f){return l._handleKeydown(f)})(`mouseleave`,function(){return l._recentlyCleared.set(null)}),s&2&&(Oo(`aria-sort`,l._getAriaSortAttribute()),qs(`mat-sort-header-disabled`,l._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,ed],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,ed]},exportAs:[`matSortHeader`],ngContentSelectors:t,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(s,l){s&1&&(Ul(e),jl(0,`div`,0)(1,`div`,1),$l(2),Vl(),AC(3,a,3,0,`div`,2),Vl()),s&2&&(qs(`mat-sort-header-sorted`,l._isSorted())(`mat-sort-header-position-before`,l.arrowPosition===`before`)(`mat-sort-header-descending`,l._sort.direction===`desc`)(`mat-sort-header-ascending`,l._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,l._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,l._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,l._animationsDisabled),Oo(`tabindex`,l._isDisabled()?null:0)(`role`,l._isDisabled()?null:`button`),xI(3),RC(l._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return n})();var _i=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce$1({type:n});static ɵinj=he({imports:[zy]})}return n})();var yi=(()=>{class n extends wt{stickyCssClass=`mat-mdc-table-sticky`;needsPositionStickyOnElement=!1;static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function i(s,l){s&1&&$l(0,2)}function a(s,l){s&1&&(Rs(0,`thead`,0),mm(1,1),Pl(),Rs(2,`tbody`,2),mm(3,3)(4,4),Pl(),Rs(5,`tfoot`,0),mm(6,5),Pl())}function o(s,l){s&1&&mm(0,1)(1,3)(2,4)(3,5)}return Mo({type:n,selectors:[[`mat-table`],[`table`,`mat-table`,``]],hostAttrs:[1,`mat-mdc-table`,`mdc-data-table__table`],hostVars:2,hostBindings:function(l,u){l&2&&qs(`mat-table-fixed-layout`,u.fixedLayout)},exportAs:[`matTable`],features:[Fm([{provide:wt,useExisting:n},{provide:W,useExisting:n},{provide:Te,useValue:null}]),om],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`role`,`rowgroup`,1,`mdc-data-table__content`],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(l,u){l&1&&(Ul(e),$l(0),$l(1,1),AC(2,i,1,0),AC(3,a,7,0)(4,o,4,0)),l&2&&(xI(2),RC(u._isServer?2:-1),xI(),RC(u._isNativeHtmlTable?3:4))},dependencies:[_t,gt,bt,yt],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var bi=(()=>{class n extends Ge{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`matCellDef`,``]],features:[Fm([{provide:Ge,useExisting:n}]),om]})}return n})();var wi=(()=>{class n extends Ze{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`matHeaderCellDef`,``]],features:[Fm([{provide:Ze,useExisting:n}]),om]})}return n})();var Ci=(()=>{class n extends re{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`matColumnDef`,``]],inputs:{name:[0,`matColumnDef`,`name`]},features:[Fm([{provide:re,useExisting:n}]),om]})}return n})();var vi=(()=>{class n extends mi{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[`mat-header-cell`],[`th`,`mat-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`mat-mdc-header-cell`,`mdc-data-table__header-cell`],features:[om]})}return n})();var Di=(()=>{class n extends ui{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[`mat-cell`],[`td`,`mat-cell`,``]],hostAttrs:[1,`mat-mdc-cell`,`mdc-data-table__cell`],features:[om]})}return n})();var Si=(()=>{class n extends Ie{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`matHeaderRowDef`,``]],inputs:{columns:[0,`matHeaderRowDef`,`columns`],sticky:[2,`matHeaderRowDefSticky`,`sticky`,ed]},features:[Fm([{provide:Ie,useExisting:n}]),om]})}return n})();var Mi=(()=>{class n extends Je{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵdir=No({type:n,selectors:[[``,`matRowDef`,``]],inputs:{columns:[0,`matRowDefColumns`,`columns`],when:[0,`matRowDefWhen`,`when`]},features:[Fm([{provide:Je,useExisting:n}]),om]})}return n})();var Ri=(()=>{class n extends pt{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵcmp=Mo({type:n,selectors:[[`mat-header-row`],[`tr`,`mat-header-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-header-row`,`mdc-data-table__header-row`],exportAs:[`matHeaderRow`],features:[Fm([{provide:pt,useExisting:n}]),om],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&mm(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var xi=(()=>{class n extends ft{static ɵfac=(()=>{let e;return function(i){return(e||(e=gr(n)))(i||n)}})();static ɵcmp=Mo({type:n,selectors:[[`mat-row`],[`tr`,`mat-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-row`,`mdc-data-table__row`],exportAs:[`matRow`],features:[Fm([{provide:ft,useExisting:n}]),om],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&mm(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var ki=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce$1({type:n});static ɵinj=he({imports:[pi,zy]})}return n})();var Wi=[`*`];var Ti=(()=>{class n{constructor(){this.id=oB.required(),this.dataSource=new Ye(Uu),this.destroyRef=g(ue),this.apiService=g(_),this.translate=g(wd),vp(()=>{this.apiService.user(this.id()).pipe(Zd(500),q(this.destroyRef)).subscribe({next:e=>{this.dataSource.setData(e)},error:()=>{let e=this.translate.instant(`error.unexpected-exception`);this.dataSource.setError(e)}})})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Mo({type:n,selectors:[[`app-post-list-detail`]],inputs:{id:[1,`id`]},ngContentSelectors:Wi,decls:8,vars:10,consts:[[1,`mb-2`,`font-bold`],[1,`my-2`,`font-bold`],[3,`user`,`isLoading`]],template:function(t,i){t&1&&(Ul(),Rs(0,`div`,0),yb(1),Sb(2,`translate`),Pl(),$l(3),Rs(4,`div`,1),yb(5),Sb(6,`translate`),Pl(),pm(7,`app-user-info`,2)),t&2&&(xI(),Am(Nb(2,6,`post-detail.about-post`)),xI(3),qs(`blur-sm`,i.dataSource.state()===`loading`),xI(),Gl(` `,Nb(6,8,`post-detail.about-author`),`
`),xI(2),fm(`user`,i.dataSource.data())(`isLoading`,i.dataSource.state()===`loading`))},dependencies:[U,y$,m$],encapsulation:2})}}return n})();var Ii=()=>n=>n.pipe(z(r=>{let e=r.get(`pageIndex`),t=r.get(`pageSize`);return{pageIndex:e?+e:1,pageSize:t?+t:5}}));var Ei=()=>n=>n.pipe(z(r=>r.get(`query`)||``));var Oi=()=>n=>n.pipe(z(r=>({sortBy:r.get(`sortBy`)||`id`,sortDirection:r.get(`sortDirection`)||`asc`})));var vt=n=>[n];var $i=()=>[`expandedDetail`];var Xi=(n,r)=>[n,r];function Ki(n,r){if(n&1){let e=HC();Rs(0,`button`,27),Sb(1,`translate`),Sb(2,`translate`),vm(`click`,function(){qf(e);let i=$C();return Zf(i.onQueryRemove())}),Rs(3,`mat-icon`),yb(4,`close`),Pl()()}n&2&&(fm(`matTooltip`,Nb(1,2,`uni.clear`)),Oo(`aria-label`,Nb(2,4,`uni.clear`)))}function Gi(n,r){n&1&&(Rs(0,`th`,28),yb(1),Sb(2,`translate`),Pl()),n&2&&(xI(),Am(Nb(2,1,`table.posts.id.title`)))}function Zi(n,r){if(n&1&&(Rs(0,`td`,29),yb(1),Pl()),n&2){let e=r.$implicit;xI(),Gl(` `,`#`+e.id,` `)}}function Ji(n,r){n&1&&(Rs(0,`th`,28),yb(1),Sb(2,`translate`),Pl()),n&2&&(xI(),Gl(` `,Nb(2,1,`table.posts.user-id.title`),` `))}function ea(n,r){if(n&1&&(Rs(0,`td`,29),yb(1),Pl()),n&2){let e=r.$implicit;xI(),Am(`#`+e.userId)}}function ta(n,r){n&1&&(Rs(0,`th`,28),yb(1),Sb(2,`translate`),Pl()),n&2&&(xI(),Am(Nb(2,1,`table.posts.title.title`)))}function na(n,r){if(n&1&&(Rs(0,`td`,30),yb(1),Pl()),n&2){let e=r.$implicit;xI(),Am(e.title)}}function ia(n,r){n&1&&(Rs(0,`th`,28),yb(1),Sb(2,`translate`),Pl()),n&2&&(xI(),Am(Nb(2,1,`table.posts.body.title`)))}function aa(n,r){if(n&1&&(Rs(0,`td`,29),yb(1),Pl()),n&2){let e=r.$implicit;xI(),Am(e.body)}}function oa(n,r){n&1&&(Rs(0,`th`,31),yb(1,`\xA0`),Pl())}function ra(n,r){if(n&1){let e=HC();Rs(0,`td`,29)(1,`button`,32),Sb(2,`translate`),Rs(3,`mat-icon`),yb(4,`more_vert`),Pl()(),Rs(5,`mat-menu`,null,0)(7,`a`,33),Sb(8,`localize`),Rs(9,`mat-icon`),yb(10,`info`),Pl(),Rs(11,`span`),yb(12),Sb(13,`translate`),Pl()(),Rs(14,`a`,33),Sb(15,`localize`),Rs(16,`mat-icon`),yb(17,`edit`),Pl(),Rs(18,`span`),yb(19),Sb(20,`translate`),Pl()(),Rs(21,`button`,34),vm(`deleted`,function(){let i=qf(e).$implicit,a=$C();return Zf(a.onDeleted(i.id))}),Rs(22,`mat-icon`),yb(23,`delete`),Pl(),Rs(24,`span`),yb(25),Sb(26,`translate`),Pl()()()()}if(n&2){let e=r.$implicit,t=YC(6),i=$C();xI(),fm(`matMenuTriggerFor`,t),Oo(`aria-label`,Nb(2,8,`uni.aria-label.show-actions`)),xI(6),fm(`routerLink`,_b(20,Xi,Nb(8,10,`/`),e.id)),xI(5),Am(Nb(13,12,`uni.detail`)),xI(2),fm(`routerLink`,Tb(23,vt,Nb(15,14,`/`+e.id+`/`+i.ROUTE_DEFINITION.POSTS.EDIT))),xI(5),Am(Nb(20,16,`uni.edit`)),xI(2),fm(`appPostDelete`,e.id),xI(4),Am(Nb(26,18,`uni.delete`))}}function sa(n,r){n&1&&(Rs(0,`th`,31),Sb(1,`translate`),yb(2,`\xA0`),Pl()),n&2&&Oo(`aria-label`,Nb(1,1,`uni.aria-label.row-actions`))}function la(n,r){n&1&&(Rs(0,`mat-icon`),yb(1,`keyboard_arrow_up`),Pl())}function da(n,r){n&1&&(Rs(0,`mat-icon`),yb(1,`keyboard_arrow_down`),Pl())}function ca(n,r){if(n&1){let e=HC();Rs(0,`td`,29)(1,`button`,35),Sb(2,`translate`),vm(`click`,function(i){let a=qf(e).$implicit,o=$C();return Zf(o.onExpand(i,a))}),AC(3,la,2,0,`mat-icon`)(4,da,2,0,`mat-icon`),Pl()()}if(n&2){let e=r.$implicit,t=$C();xI(),Oo(`aria-label`,Nb(2,2,`uni.aria-label.expand-row`)),xI(2),RC(t.expandedElement===e?3:4)}}function ma(n,r){if(n&1&&(Rs(0,`div`)(1,`app-post-list-detail`,37)(2,`table`)(3,`colgroup`),pm(4,`col`,8)(5,`col`),Pl(),Rs(6,`tbody`)(7,`tr`,38)(8,`td`,39),yb(9),Sb(10,`translate`),Pl(),Rs(11,`td`),yb(12),Pl()(),Rs(13,`tr`,38)(14,`td`,39),yb(15),Sb(16,`translate`),Pl(),Rs(17,`td`),yb(18),Pl()(),Rs(19,`tr`,38)(20,`td`,39),yb(21),Sb(22,`translate`),Pl(),Rs(23,`td`),yb(24),Pl()(),Rs(25,`tr`,38)(26,`td`,39),yb(27),Sb(28,`translate`),Pl(),Rs(29,`td`),yb(30),Pl()()()()()()),n&2){let e=$C().$implicit,t=$C();qs(`my-2`,e===t.expandedElement),xI(),fm(`id`,e.userId),xI(8),Am(Nb(10,11,`table.posts.id.title`)),xI(3),Am(`#`+e.id),xI(3),Am(Nb(16,13,`table.posts.user-id.title`)),xI(3),Am(`#`+e.userId),xI(3),Am(Nb(22,15,`table.posts.title.title`)),xI(3),Am(e.title),xI(3),Am(Nb(28,17,`table.posts.body.title`)),xI(3),Am(e.body)}}function ua(n,r){if(n&1&&(Rs(0,`td`,29)(1,`div`),AC(2,ma,31,19,`div`,36),Pl()()),n&2){let e=r.$implicit,t=$C();Oo(`colspan`,t.displayedColumnsExpanded.length),xI(),fm(`@detailExpand`,e===t.expandedElement?`expanded`:`collapsed`),xI(),RC(t.expandedElement===e?2:-1)}}function ha(n,r){n&1&&pm(0,`tr`,40)}function pa(n,r){n&1&&pm(0,`tr`,41)}function fa(n,r){n&1&&pm(0,`tr`,42)}function ga(n,r){n&1&&(Rs(0,`div`,43)(1,`a`,44),Sb(2,`localize`),yb(3),Sb(4,`translate`),Pl()()),n&2&&(xI(),fm(`routerLink`,Tb(6,vt,Nb(2,2,`/`))),xI(2),Am(Nb(4,4,`breadcrumbs.app.posts`)))}var ns=(()=>{class n{constructor(){this.apiService=g(_),this.cdr=g(Xs),this.router=g(J),this.route=g(gt$1),this.breadcrumbsPortalService=g(Bb),this.portalContent=iB.required(_m),this.ROUTE_DEFINITION=P$1,this.displayedColumns=[`id`,`title`,`actions`],this.displayedColumnsExpanded=[...this.displayedColumns,`expand`],this.pageSizeOptions=[5,10,25,100],this.data=nr([]),this.totalCount=nr(0),this.query=nr(``),this.pageSize=nr(5),this.pageIndex=nr(1),this.sortBy=nr(`id`),this.sortDirection=nr(`asc`),this.expandedElement=null,this.destroyRef=g(ue),vp(()=>{this.apiService.list({page:this.pageIndex(),limit:this.pageSize(),sort:this.sortBy(),order:this.sortDirection(),query:this.query()}).pipe(q(this.destroyRef)).subscribe(e=>{this.data.set(e.items),this.totalCount.set(e.totalCount)})})}ngOnDestroy(){this.portalContent()?.detach()}ngOnInit(){this.breadcrumbsPortalService.setPortal(this.portalContent()),Ev([this.route.queryParamMap.pipe(Ii()),this.route.queryParamMap.pipe(Ei()),this.route.queryParamMap.pipe(Oi())]).pipe(Zd(1e3),q(this.destroyRef)).subscribe(([e,t,i])=>{this.query.set(t),this.pageIndex.set(e.pageIndex||1),this.pageSize.set(e.pageSize||5),this.sortBy.set(i.sortBy||`id`),this.sortDirection.set(i.sortDirection||`asc`)})}onSortChange(e){this.setFiltersToRoute({sortBy:e.active,sortDirection:e.direction,pageIndex:null})}onPageChange(e){let t=null;e.pageSize===this.pageSize()&&(t=e.pageIndex+1>1?e.pageIndex+1:null),this.setFiltersToRoute({pageIndex:t,pageSize:e.pageSize})}onQueryChange(e){let t=e.target.value;this.setFiltersToRoute({query:t?encodeURIComponent(t):null,pageIndex:null})}onQueryRemove(){this.setFiltersToRoute({query:null,pageIndex:null})}onClear(){this.setFiltersToRoute({query:null,pageIndex:null,pageSize:null,sortBy:null,sortDirection:null})}onDeleted(e){this.data.update(t=>t.filter(i=>i.id!==e))}onExpand(e,t){this.expandedElement=this.expandedElement===t?null:t,this.cdr.markForCheck(),e.stopPropagation()}trackByPostId(e,t){return t.id}setFiltersToRoute(e){this.router.navigate([],{queryParams:e,queryParamsHandling:`merge`,replaceUrl:!0})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Mo({type:n,selectors:[[`app-post-list`]],viewQuery:function(t,i){t&1&&Cm(i.portalContent,_m,5),t&2&&ZC()},hostAttrs:[1,`block`,`container`,`py-4`,`space-y-2`],decls:47,vars:35,consts:[[`menu`,`matMenu`],[1,`w-full`],[`matInput`,``,3,`input`,`ngModelChange`,`placeholder`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,3,`matTooltip`],[1,`flex`,`items-end`,`justify-end`,`gap-2`],[`mat-button`,``,3,`click`],[`mat-button`,``,3,`routerLink`],[`mat-table`,``,`matSort`,``,`matSortDisableClear`,``,`multiTemplateDataRows`,``,3,`matSortChange`,`fixedLayout`,`dataSource`,`matSortActive`,`matSortDirection`,`trackBy`],[`width`,`120`],[`width`,`auto`],[`width`,`50`],[`matColumnDef`,`id`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``,4,`matHeaderCellDef`],[`mat-cell`,``,4,`matCellDef`],[`matColumnDef`,`userId`],[`matColumnDef`,`title`],[`mat-cell`,``,`class`,`font-bold`,4,`matCellDef`],[`matColumnDef`,`body`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,4,`matHeaderCellDef`],[`matColumnDef`,`expand`],[`matColumnDef`,`expandedDetail`],[`mat-header-row`,``,4,`matHeaderRowDef`],[`mat-row`,``,4,`matRowDef`,`matRowDefColumns`],[`mat-row`,``,`class`,`h-0!`,4,`matRowDef`,`matRowDefColumns`],[3,`page`,`pageSizeOptions`,`pageSize`,`pageIndex`,`length`],[`class`,`container py-4`,4,`cdkPortal`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`,`matTooltip`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``],[`mat-cell`,``],[`mat-cell`,``,1,`font-bold`],[`mat-header-cell`,``],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`mat-menu-item`,``,3,`routerLink`],[`mat-menu-item`,``,3,`deleted`,`appPostDelete`],[`mat-icon-button`,``,3,`click`],[3,`my-2`],[3,`id`],[1,`align-baseline`],[1,`font-bold`],[`mat-header-row`,``],[`mat-row`,``],[`mat-row`,``,1,`h-0!`],[1,`container`,`py-4`],[`mat-button`,``,`color`,`primary`,3,`routerLink`]],template:function(t,i){t&1&&(Rs(0,`mat-form-field`,1)(1,`mat-label`),yb(2),Sb(3,`translate`),Pl(),Rs(4,`input`,2),Sb(5,`translate`),vw(),vm(`input`,function(o){return i.onQueryChange(o)})(`ngModelChange`,function(o){return i.query.set(o)}),Pl(),AC(6,Ki,5,6,`button`,3),Pl(),Rs(7,`div`,4)(8,`button`,5),vm(`click`,function(){return i.onClear()}),yb(9),Sb(10,`translate`),Pl(),Rs(11,`a`,6),Sb(12,`localize`),yb(13),Sb(14,`translate`),Pl()(),Rs(15,`table`,7),vm(`matSortChange`,function(o){return i.onSortChange(o)}),Rs(16,`colgroup`),pm(17,`col`,8)(18,`col`,9)(19,`col`,10)(20,`col`,10),Pl(),Bl(21,11),sm(22,Gi,3,3,`th`,12)(23,Zi,2,1,`td`,13),Hl(),Bl(24,14),sm(25,Ji,3,3,`th`,12)(26,ea,2,1,`td`,13),Hl(),Bl(27,15),sm(28,ta,3,3,`th`,12)(29,na,2,1,`td`,16),Hl(),Bl(30,17),sm(31,ia,3,3,`th`,12)(32,aa,2,1,`td`,13),Hl(),Bl(33,18),sm(34,oa,2,0,`th`,19)(35,ra,27,25,`td`,13),Hl(),Bl(36,20),sm(37,sa,3,3,`th`,19)(38,ca,5,4,`td`,13),Hl(),Bl(39,21),sm(40,ua,3,3,`td`,13),Hl(),sm(41,ha,1,0,`tr`,22)(42,pa,1,0,`tr`,23)(43,fa,1,0,`tr`,24),Pl(),Rs(44,`mat-paginator`,25),Sb(45,`translate`),vm(`page`,function(o){return i.onPageChange(o)}),Pl(),sm(46,ga,5,8,`div`,26)),t&2&&(xI(2),Am(Nb(3,20,`input.search.label`)),xI(2),fm(`placeholder`,Nb(5,22,`input.search.placeholder`))(`ngModel`,i.query()),Ew(),xI(2),RC(i.query()?6:-1),xI(3),Am(Nb(10,24,`uni.clear-filters`)),xI(2),fm(`routerLink`,Tb(32,vt,Nb(12,26,`/`+i.ROUTE_DEFINITION.POSTS.CREATE))),xI(2),Am(Nb(14,28,`uni.create`)),xI(2),fm(`fixedLayout`,!0)(`dataSource`,i.data())(`matSortActive`,i.sortBy())(`matSortDirection`,i.sortDirection())(`trackBy`,i.trackByPostId),xI(26),fm(`matHeaderRowDef`,i.displayedColumnsExpanded),xI(),fm(`matRowDefColumns`,i.displayedColumnsExpanded),xI(),fm(`matRowDefColumns`,bb(34,$i)),xI(),fm(`pageSizeOptions`,i.pageSizeOptions)(`pageSize`,i.pageSize())(`pageIndex`,i.pageIndex()-1)(`length`,i.totalCount()),Oo(`aria-label`,Nb(45,30,`uni.aria-label.select-page-of-posts`)))},dependencies:[Hr,bn,Lr,Zi$1,Vu,Ss,_s,jc,ma$1,ti,Ft,ir,s$,i$,qe,Oe,ri,Ce,xe,oi,pa$1,Bt,_i,Ct,gi,ki,yi,wi,Si,Ci,bi,Mi,vi,Di,Ri,xi,ja,_r,Ti,_l,y$,Gt,_m,Gu,Tb$1,m$],encapsulation:2,data:{animation:[ga$1(`detailExpand`,[va(`collapsed`,_a({height:`0px`,minHeight:`0`})),va(`expanded`,_a({height:`*`})),ya(`expanded <=> collapsed`,fa$1(`225ms cubic-bezier(0.4, 0.0, 0.2, 1)`))])]}})}}return n})();export{ns as PostListComponent};
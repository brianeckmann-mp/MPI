import{R as pe,p as U,a as ue,P as ge,c as fe,b as ve,d as he,F as me,f as be,e as Pe,g as xe,h as Ce,i as Se,j as Te,k as ye,l as Re,m as we,n as Ie,o as Oe,q as Ee,r as ke,C as Fe,s as Z,t as Me,v as je,w as Ae,x as ze,y as He,I as Be,z as Ge,A as Ne,B as _e,D as De,E as Ue,G as $e,H as Le,J as Ve,u as Ke}from"./chunk-HRZOY4YX-CWBcgebF.js";import{r as a,a as $,t as q,b as W,e as We,c as ee,d as qe,i as Ye,k as Je,j as c,l as te,n as Qe,u as Y,o as oe,p as ne,q as z,s as Ze,v as Xe,w as et,F as tt,f as ot,m as nt,g as M}from"./main-D9Av7VSo.js";import{u as rt,s as st,a as at,b as it,c as ct,d as lt,e as dt,f as pt,g as ut,h as gt,i as ft}from"./useTriggerFocusGuards-B5zh-cs0.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./_commonjsHelpers-CqkleIqs.js";const re=a.createContext(void 0);function I(e){const t=a.useContext(re);if(t===void 0&&!e)throw new Error($(47));return t}const vt={...U,disabled:e=>e.disabled,instantType:e=>e.instantType==="trigger-change"&&!U.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===W&&U.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod==="touch"&&e.openChangeReason===W,hasTriggerFocusGuards:(e,t)=>U.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin};class ht extends pe{constructor(t,o,i){const r=new he;super(mt(t,r,o,i),bt(r),vt)}setOpen=(t,o)=>{const i=o.reason===q,r=o.reason===W&&o.event.detail===0,h=!t&&(o.reason===We||o.reason==null),l=ue(o),u=this.select("activeTriggerId");if(!t&&o.reason===ee&&o.trigger==null&&u!=null&&(o.trigger=this.context.triggerElements.getById(u)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(t,o),o.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(t,o);const d=()=>{const g=fe(this.state,t,o.trigger,l());g.openChangeReason=o.reason,this.update(g)};i?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(ge,()=>{this.context.stickIfOpen=!1}),qe.flushSync(d)):d();let n;r?n="click":h?n="dismiss":o.reason===Ye&&(n="focus"),this.set("instantType",n)}}function mt(e,t,o,i=!1){const r={...ve(t,o,i),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r}function bt(e){return{popupRef:a.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:a.createRef(),beforeTriggerFocusGuardRef:a.createRef(),beforeContentFocusGuardRef:a.createRef(),stickIfOpenTimeout:new Je,stickIfOpen:!0,triggerElements:e}}const X=be(function({props:t}){const{children:o,open:i,defaultOpen:r=!1,onOpenChange:h,onOpenChangeComplete:l,modal:u=!1,handle:d,triggerId:n,defaultTriggerId:g=null}=t,s=xt(d,{modal:u,open:r,openProp:i,activeTriggerId:g,triggerIdProp:n});s.useControlledProp("openProp",i),s.useControlledProp("triggerIdProp",n);const v=s.useState("open"),b=s.useState("mounted"),P=s.useState("payload");s.useContextCallback("onOpenChange",h),s.useContextCallback("onOpenChangeComplete",l),Pe(s,v),xe(s);const{forceUnmount:S}=Ce(v,s,()=>{s.context.stickIfOpen=!0,s.set("openChangeReason",null)});s.useSyncedValues({modal:u}),a.useEffect(()=>{v||s.context.stickIfOpenTimeout.clear()},[s,v]),a.useImperativeHandle(t.actionsRef,()=>({unmount:S,close:()=>s.setOpen(!1,te(Qe))}),[S,s]);const O=v||b||d!=null;return c.jsxs(re.Provider,{value:s,children:[d&&c.jsx(Se,{handle:d,store:s}),O&&c.jsx(Ct,{store:s,modal:u}),typeof o=="function"?o({payload:P}):o]})});function Pt(e){return I(!0)?c.jsx(X,{props:e}):c.jsx(me,{children:c.jsx(X,{props:e})})}function xt(e,t){const o=Te((i,r)=>new ht(t,i,r));return a.useEffect(()=>o.context.stickIfOpenTimeout.disposeEffect(),[o]),o}function Ct({store:e,modal:t}){const o=e.useState("floatingRootContext"),i=ye(o,{outsidePressEvent:{mouse:t==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),r=i.reference,h=i.floating;return Re(e,{activeTriggerProps:r,inactiveTriggerProps:r,popupProps:h}),null}const St=300,Tt=we(function(t,o){const{render:i,className:r,style:h,disabled:l=!1,nativeButton:u=!0,handle:d,payload:n,openOnHover:g=!1,delay:s=St,closeDelay:v=0,id:b,...P}=t,S=I(!0),p=Ie(d)??S;if(!p)throw new Error($(74));const m=Y(b),f=p.useState("isTriggerActive",m),E=p.useState("floatingRootContext"),T=p.useState("isOpenedByTrigger",m),y=p.useState("triggerPopupId",m),x=a.useRef(null),{registerTrigger:C,isMountedByThisTrigger:R}=Oe(m,x,p,{payload:n,disabled:l,openOnHover:g,closeDelay:v}),k=p.useState("isPressOpenedByTrigger",m),H=p.useState("isTouchPressOpen",g),B=p.useState("hasTriggerFocusGuards",m),j=rt(E,{enabled:!l&&g&&!H,mouseOnly:!0,move:!1,handleClose:st(),restMs:s,delay:{close:v},triggerElementRef:x,isActiveTrigger:f,isClosing:()=>p.select("transitionStatus")==="ending"}),G=oe(()=>p.context.stickIfOpen),A=Ee(E,{stickIfOpen:G}),N=ke(()=>p.select("open"),D=>{p.set("openMethod",D)}),w=p.useState("triggerProps",R),{getButtonProps:_,buttonRef:F}=ne({disabled:l,native:u}),L={open(D){return k?Me.open(D):je.open(D)}},{handlePreFocusGuardFocus:V,handleFocusTargetFocus:K}=at(p,x),de=z("button",t,{state:{disabled:l,open:T},ref:[F,o,C,x],props:[A.reference,j,w,N,{[Fe]:"",id:m,"aria-haspopup":"dialog","aria-expanded":T,"aria-controls":y},P,_],stateAttributesMapping:L}),Q=c.jsx(a.Fragment,{children:de},m);return B?c.jsxs(a.Fragment,{children:[c.jsx(Z,{ref:p.context.beforeTriggerFocusGuardRef,onFocus:V}),Q,c.jsx(Z,{ref:p.context.triggerFocusTargetRef,onFocus:K})]}):Q}),se=a.createContext(void 0);function yt(){const e=a.useContext(se);if(e===void 0)throw new Error($(45));return e}const Rt=a.forwardRef(function(t,o){const{keepMounted:i=!1,...r}=t;return I().useState("mounted")||i?c.jsx(se.Provider,{value:i,children:c.jsx(Ae,{ref:o,...r})}):null}),ae=a.createContext(void 0);function ie(){const e=a.useContext(ae);if(!e)throw new Error($(46));return e}const wt=a.forwardRef(function(t,o){const{render:i,className:r,style:h,anchor:l,positionMethod:u,side:d,align:n,sideOffset:g,alignOffset:s,collisionBoundary:v="clipping-ancestors",collisionPadding:b,arrowPadding:P,sticky:S,disableAnchorTracking:O=!1,collisionAvoidance:p=ze,...m}=t,f=I(),E=yt(),T=He(),y=f.useState("floatingRootContext"),x=f.useState("mounted"),C=f.useState("open"),R=f.useState("openChangeReason"),k=f.useState("activeTriggerElement"),H=f.useState("modal"),B=f.useState("openMethod"),j=f.useState("positionerElement"),G=f.useState("instantType"),A=f.useState("transitionStatus"),N=f.useState("adaptiveOrigin"),w=it({anchor:l,floatingRootContext:y,positionMethod:u,mounted:x,side:d,sideOffset:g,align:n,alignOffset:s,arrowPadding:P,collisionBoundary:v,collisionPadding:b,sticky:S,disableAnchorTracking:O,keepMounted:E,nodeId:T,collisionAvoidance:p,adaptiveOrigin:N}),_=y.useState("domReferenceElement");ct({store:f,domReference:_,positionerElement:j,open:C});const F=H===!0&&R!==q;lt(C&&F,B==="touch",j,k);const L=f.useStateSetter("positionerElement"),V={open:C,side:w.side,align:w.align,anchorHidden:w.anchorHidden,instant:G},K=dt(t,V,{styles:w.positionerStyles,transitionStatus:A,props:m,refs:[o,L],hidden:!x,inert:!C});return c.jsxs(ae.Provider,{value:w,children:[x&&F&&c.jsx(Be,{inert:Ge(!C),cutout:k}),c.jsx(Ne,{id:T,children:K})]})}),ce=a.createContext(void 0);function It(){const[e,t]=a.useState(0),o=oe(()=>(t(r=>r+1),()=>{t(r=>Math.max(0,r-1))}));return{context:a.useMemo(()=>({register:o}),[o]),hasClosePart:e>0}}function Ot(){const e=a.useContext(ce);Ze(()=>e?.register(),[e])}const Et=a.forwardRef(function(t,o){const{render:i,className:r,style:h,initialFocus:l,finalFocus:u,...d}=t,n=I(),g=ie(),s=pt()!=null,{context:v,hasClosePart:b}=It(),P=n.useState("open"),S=n.useState("openMethod"),O=n.useState("instantType"),p=n.useState("transitionStatus"),m=n.useState("popupProps"),f=n.useState("titleElementId"),E=n.useState("descriptionElementId"),T=n.useState("modal"),y=n.useState("mounted"),x=n.useState("openChangeReason"),C=n.useState("activeTriggerElement"),R=n.useState("floatingRootContext"),k=R.useState("floatingId"),H=n.useState("disabled"),B=n.useState("openOnHover"),j=n.useState("closeDelay");Xe({open:P,ref:n.context.popupRef,onComplete(){P&&n.context.onOpenChangeComplete?.(!0)}}),ut(R,{enabled:B&&!H,closeDelay:j});const G=l===void 0?_e(n.context.popupRef):l,A=T!==!1&&b;n.useSyncedValue("focusManagerModal",A);const N=n.useStateSetter("popupElement"),w={open:P,side:g.side,align:g.align,instant:O,transitionStatus:p},_=z("div",t,{state:w,ref:[o,n.context.popupRef,N],props:[m,{id:k,role:"dialog",...De,"aria-labelledby":f,"aria-describedby":E,onKeyDown(F){s&&$e.has(F.key)&&F.stopPropagation()}},gt(p),d],stateAttributesMapping:Ue});return c.jsx(Le,{context:R,openInteractionType:S,modal:A,disabled:!y||x===q,initialFocus:G,returnFocus:u,restoreFocus:"popup",getInsideElements:()=>[n.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:et(C)?C:void 0,nextFocusableElement:n.context.triggerFocusTargetRef,beforeContentFocusGuardRef:n.context.beforeContentFocusGuardRef,children:c.jsx(ce.Provider,{value:v,children:_})})}),kt=a.forwardRef(function(t,o){const{render:i,className:r,style:h,...l}=t,d=I().useState("open"),{arrowRef:n,side:g,align:s,arrowUncentered:v,arrowStyles:b}=ie();return z("div",t,{state:{open:d,side:g,align:s,uncentered:v},ref:[o,n],props:[{style:b,"aria-hidden":!0},l],stateAttributesMapping:Ve})}),Ft=a.forwardRef(function(t,o){const{render:i,className:r,style:h,...l}=t,u=I(),d=Y(l.id);return u.useSyncedValueWithCleanup("titleElementId",d),z("h2",t,{ref:o,props:[{id:d},l]})}),Mt=a.forwardRef(function(t,o){const{render:i,className:r,style:h,...l}=t,u=I(),d=Y(l.id);return u.useSyncedValueWithCleanup("descriptionElementId",d),z("p",t,{ref:o,props:[{id:d},l]})}),le=a.forwardRef(function(t,o){const{render:i,className:r,style:h,disabled:l=!1,nativeButton:u=!0,...d}=t,{buttonRef:n,getButtonProps:g}=ne({disabled:l,focusableWhenDisabled:!1,native:u}),s=I();return Ot(),z("button",t,{ref:[o,n],props:[{onClick(b){s.setOpen(!1,te(ee,b.nativeEvent))}},d,g]})});var J=e=>`
  font-family: var(--font-sans);
  font-size: var(--font-${e}-size);
  font-weight: var(--font-${e}-weight);
  letter-spacing: var(--font-${e}-tracking, normal);
  line-height: var(--font-${e}-line-height);
`,jt=M(wt)`
  z-index: var(--popover-z-index);

  /* Base UI measures the space between the anchor and the viewport edge and
     publishes it here. Handing it to the popup keeps tall content scrolling
     inside the popup instead of running off-screen. */
  --popover-available-height: var(--available-height);
  --popover-available-width: var(--available-width);
`,At=M(Et)`
  background-color: var(--popover-background);
  border: var(--popover-border-width) solid var(--popover-border-color);
  border-radius: var(--popover-border-radius);
  box-shadow: var(--popover-shadow);
  box-sizing: border-box;
  color: var(--popover-text);
  ${J("body-90-reg")}
  /* A column so the content below can shrink to what is left of
     max-block-size and scroll, rather than pushing the popup taller. */
  display: flex;
  flex-direction: column;
  max-block-size: var(--popover-available-height);
  max-inline-size: min(
    var(--popover-max-inline-size),
    var(--popover-available-width)
  );
  outline: none;
  position: relative;

  /* Base UI sets --transform-origin to the point nearest the trigger, so the
     popup scales out of the control that opened it rather than its own centre. */
  transform-origin: var(--transform-origin);
  transition:
    opacity 120ms ease-out,
    transform 120ms ease-out;

  &[data-starting-style],
  &[data-ending-style] {
    opacity: 0;
    transform: scale(0.96);
  }

  /* Set when the popup is opened by keyboard or reopened mid-transition --
     animating then lags behind the focus that has already moved. */
  &[data-instant] {
    transition-duration: 0s;
  }

  @media (prefers-reduced-motion: reduce) {
    transition-duration: 0s;
  }
`,zt=M.div`
  border-radius: inherit;
  box-sizing: border-box;
  min-block-size: 0;
  overflow: auto;
  padding: var(--popover-padding);
`,Ht=M(kt)`
  --popover-arrow-inset: calc(
    var(--popover-arrow-size) / -2 - var(--popover-border-width) / 2
  );

  block-size: var(--popover-arrow-size);
  inline-size: var(--popover-arrow-size);

  &::before {
    background-color: var(--popover-background);
    border: 0 solid var(--popover-border-color);
    box-sizing: border-box;
    content: "";
    inset: 0;
    position: absolute;
    transform: rotate(45deg);
  }

  /* Popup below the trigger: the arrow is on its top edge, pointing up. */
  &[data-side="bottom"] {
    top: var(--popover-arrow-inset);
  }
  &[data-side="bottom"]::before {
    border-left-width: var(--popover-border-width);
    border-top-width: var(--popover-border-width);
  }

  &[data-side="top"] {
    bottom: var(--popover-arrow-inset);
  }
  &[data-side="top"]::before {
    border-bottom-width: var(--popover-border-width);
    border-right-width: var(--popover-border-width);
  }

  /* Popup to the left of the trigger: arrow on its right edge, pointing right.
     In left-to-right that is inline-start; in right-to-left, inline-end. */
  &[data-side="left"],
  &[data-side="inline-start"]:not([data-direction="rtl"]),
  &[data-side="inline-end"][data-direction="rtl"] {
    right: var(--popover-arrow-inset);
  }
  &[data-side="left"]::before,
  &[data-side="inline-start"]:not([data-direction="rtl"])::before,
  &[data-side="inline-end"][data-direction="rtl"]::before {
    border-right-width: var(--popover-border-width);
    border-top-width: var(--popover-border-width);
  }

  /* Popup to the right of the trigger: arrow on its left edge, pointing left. */
  &[data-side="right"],
  &[data-side="inline-end"]:not([data-direction="rtl"]),
  &[data-side="inline-start"][data-direction="rtl"] {
    left: var(--popover-arrow-inset);
  }
  &[data-side="right"]::before,
  &[data-side="inline-end"]:not([data-direction="rtl"])::before,
  &[data-side="inline-start"][data-direction="rtl"]::before {
    border-bottom-width: var(--popover-border-width);
    border-left-width: var(--popover-border-width);
  }
`,Bt=M(Ft)`
  ${J("heading-90-bold")}
  color: var(--popover-title-text);
  margin: 0;
`,Gt=M(Mt)`
  ${J("body-90-reg")}
  color: var(--popover-description-text);
  margin: 0;
`,Nt=M(le)`
  align-items: center;
  background: none;
  border: none;
  border-radius: var(--radius-25);
  color: var(--popover-close-icon);
  cursor: pointer;
  display: inline-flex;
  block-size: var(--popover-close-size);
  inline-size: var(--popover-close-size);
  inset-block-start: var(--spacing-50);
  inset-inline-end: var(--spacing-50);
  justify-content: center;
  padding: 0;
  position: absolute;

  /* FAIcon takes its box from these and draws nothing without them. */
  --icon-width: var(--popover-close-icon-size);
  --icon-height: var(--popover-close-icon-size);

  &:hover,
  &:focus-visible {
    background-color: var(--popover-close-background-hover);
  }

  /* Same ring as a focused field: blue, so it can't be mistaken for an
     error state. */
  &:focus-visible {
    outline: var(--field-focus-ring-width) solid var(--field-focus-ring-color);
    outline-offset: 1px;
  }
`,_t=4,Dt=10,Ut=Math.ceil(Dt*Math.SQRT2/2);function Jt({trigger:e,nativeButton:t=!0,children:o,openOnHover:i=!1,delay:r,closeDelay:h,arrow:l=!1,side:u="bottom",align:d="center",sideOffset:n,alignOffset:g,collisionPadding:s,collisionAvoidance:v,open:b,defaultOpen:P,onOpenChange:S,modal:O=!1,disabled:p=!1,container:m,"aria-label":f,className:E,triggerRef:T}){const y=a.useRef(null),x=ft(),C=Ke(y),R=a.useMemo(()=>nt(y,T),[T]),k=m===void 0?C:m??void 0;return c.jsxs(Pt,{open:b,defaultOpen:P,onOpenChange:S,modal:O,children:[c.jsx(Tt,{ref:R,render:e,nativeButton:t,disabled:p,openOnHover:i,delay:r,closeDelay:h}),c.jsx(Rt,{container:k,children:c.jsx(jt,{side:u,align:d,collisionPadding:s,collisionAvoidance:v,sideOffset:n??_t+(l?Ut:0),alignOffset:g??0,children:c.jsxs(At,{className:E,"aria-label":f,children:[l&&c.jsx(Ht,{"data-popover-arrow":"","data-direction":x}),c.jsx(zt,{"data-popover-content":"",children:o})]})})})]})}function Qt({children:e,className:t}){return c.jsx(Bt,{className:t,children:e})}function Zt({children:e,className:t}){return c.jsx(Gt,{className:t,children:e})}function $t(e){return a.Children.toArray(e).every(t=>t==="")}function Xt({children:e,render:t,"aria-label":o,className:i}){if(t)return c.jsx(le,{render:t,className:i,"aria-label":o,...e===void 0?{}:{children:e}});const r=$t(e);return c.jsx(Nt,{className:i,"aria-label":o??(r?"Close":void 0),children:r?c.jsx(tt,{icon:ot.faTimes}):e})}export{Xt as PopoverClose,Zt as PopoverDescription,Jt as PopoverImpl,Qt as PopoverTitle};

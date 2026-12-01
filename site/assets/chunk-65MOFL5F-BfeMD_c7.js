import{r as u,s as A,x as _,y as G,a as z,l as j,n as W,j as v,q as R,p as V,c as Y,u as N,z as q,v as J,g as B}from"./main-DIUz_1ZB.js";import{k as Q,K as X,l as Z,R as $,p as ee,c as te,b as oe,d as ne,j as se,e as ae,g as re,h as ie,i as le,E as de,J as pe,B as ue,H as ce,D as ge,G as fe,w as me,I as he,z as Se,m as be,n as xe,o as De,q as Pe,r as Ce,v as ve,C as Re}from"./chunk-HRZOY4YX-FjUuAp9L.js";function ye({store:e,parentContext:o,isDrawer:n}){const r=e.useState("open"),c=e.useState("mounted"),g=e.useState("disablePointerDismissal"),s=e.useState("modal"),d=e.useState("popupElement"),i=e.useState("floatingRootContext"),[t,f]=u.useState(0),[m,h]=u.useState(0),b=t===0,l=Q(i,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(a){if(!e.context.outsidePressEnabledRef.current||"button"in a&&a.button!==0)return!1;if("touches"in a){if(a.type==="touchend"){if(a.changedTouches.length!==1||a.touches.length!==0)return!1}else if(a.touches.length!==1)return!1}const S=_(a);if(b&&!g){if(s){const D=e.context.internalBackdropRef.current,x=e.context.backdropRef.current;return D||x?D===S||x===S||G(S,d)&&!S?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:b});return X(r&&s===!0,d),e.useContextCallback("onNestedDialogOpen",(a,S)=>{!e.select("open")&&!e.select("mounted")||(f(a),h(S))}),A(()=>{!r&&!c&&(f(0),h(0))},[r,c]),A(()=>(o?.onNestedDialogOpen&&r&&o.onNestedDialogOpen(t+1,m+(n?1:0)),()=>{o?.onNestedDialogOpen&&r&&o.onNestedDialogOpen(0,0)}),[n,r,t,m,o]),Z(e,{activeTriggerProps:l.reference,inactiveTriggerProps:l.trigger,popupProps:l.floating,nestedOpenDialogCount:t,nestedOpenDrawerCount:m}),null}const U=u.createContext(void 0);function P(e){const o=u.useContext(U);if(!e&&o===void 0)throw new Error(z(27));return o}const Oe={...ee,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role};class we extends ${constructor(o,n,r){const c=new ne,g=Ee(o,c,n,r);super(g,Ie(c),Oe)}setOpen=(o,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!o&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(o,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(o,n),this.update(te(this.state,o,n.trigger)))}}function Ee(e,o,n,r=!1){return{...oe(o,n,r),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function Ie(e){return{popupRef:u.createRef(),backdropRef:u.createRef(),internalBackdropRef:u.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}function Ae(e,o){const{children:n,open:r,defaultOpen:c=!1,onOpenChange:g,onOpenChangeComplete:s,disablePointerDismissal:d=!1,modal:i=!0,actionsRef:t,handle:f,triggerId:m,defaultTriggerId:h=null}=o,b=e==="drawer",l=e==="alert-dialog",a=l?!0:i,S=l||d,D=l?"alertdialog":"dialog",x=P(!0),y=x!=null,O={modal:a,disablePointerDismissal:S,nested:y,role:D},p=se((M,T)=>new we({open:c,openProp:r,activeTriggerId:h,triggerIdProp:m,...O},M,T),!0);p.useControlledProp("openProp",r),p.useControlledProp("triggerIdProp",m),p.useSyncedValues(O),p.useContextCallback("onOpenChange",g),p.useContextCallback("onOpenChangeComplete",s);const C=p.useState("open"),E=p.useState("mounted"),I=p.useState("payload");ae(p,C),re(p);const{forceUnmount:w}=ie(C,p);u.useImperativeHandle(t,()=>({unmount:w,close:()=>p.setOpen(!1,j(W))}),[w,p]);const k=C||E||f!=null;return v.jsxs(U.Provider,{value:p,children:[f&&v.jsx(le,{handle:f,store:p}),k&&v.jsx(ye,{store:p,parentContext:x?.context,isDrawer:b}),typeof n=="function"?n({payload:I}):n]})}const ke=u.forwardRef(function(o,n){const{render:r,className:c,style:g,forceRender:s=!1,...d}=o,i=P(),t=i.useState("open"),f=i.useState("nested"),m=i.useState("mounted"),h=i.useState("transitionStatus");return R("div",o,{state:{open:t,transitionStatus:h},ref:[i.context.backdropRef,n],stateAttributesMapping:de,props:[{role:"presentation",hidden:!m,style:{userSelect:"none",WebkitUserSelect:"none"}},d],enabled:s||!f})}),je=u.forwardRef(function(o,n){const{render:r,className:c,style:g,disabled:s=!1,nativeButton:d=!0,...i}=o,t=P(),f=t.useState("open"),{getButtonProps:m,buttonRef:h}=V({disabled:s,native:d}),b={disabled:s};function l(a){f&&t.setOpen(!1,j(Y,a.nativeEvent))}return R("button",o,{state:b,ref:[n,h],props:[{onClick:l},i,m]})}),Ve=u.forwardRef(function(o,n){const{render:r,className:c,style:g,id:s,...d}=o,i=P(),t=N(s);return i.useSyncedValueWithCleanup("descriptionElementId",t),R("p",o,{ref:n,props:[{id:t},d]})}),H=u.createContext(void 0);function K(){const e=u.useContext(H);if(e===void 0)throw new Error(z(26));return e}const Te="--nested-dialogs",Me="data-nested-dialog-open",L={...pe,...q,nestedDialogOpen(e){return e?{[Me]:""}:null}},Be=u.forwardRef(function(o,n){const{render:r,className:c,style:g,finalFocus:s,initialFocus:d,...i}=o,t=P(),f=t.useState("descriptionElementId"),m=t.useState("disablePointerDismissal"),h=t.useState("floatingRootContext"),b=t.useState("popupProps"),l=t.useState("modal"),a=t.useState("mounted"),S=t.useState("nested"),D=t.useState("nestedOpenDialogCount"),x=t.useState("open"),y=t.useState("openMethod"),O=t.useState("titleElementId"),p=t.useState("transitionStatus"),C=t.useState("role"),E=h.useState("floatingId");K(),J({open:x,ref:t.context.popupRef,onComplete(){x&&t.context.onOpenChangeComplete?.(!0)}});const I=d===void 0?ue(t.context.popupRef):d,w=D>0,k=t.useStateSetter("popupElement"),T=R("div",o,{state:{open:x,nested:S,transitionStatus:p,nestedDialogOpen:w},props:[b,{id:E,"aria-labelledby":O,"aria-describedby":f,role:C,...ge,hidden:!a,onKeyDown(F){fe.has(F.key)&&F.stopPropagation()},style:{[Te]:D}},i],ref:[n,t.context.popupRef,k],stateAttributesMapping:L});return v.jsx(ce,{context:h,openInteractionType:y,disabled:!a,closeOnFocusOut:!m,initialFocus:I,returnFocus:s,modal:l!==!1,restoreFocus:"popup",children:T})}),Ue=u.forwardRef(function(o,n){const{keepMounted:r=!1,...c}=o,g=P(),s=g.useState("mounted"),d=g.useState("modal"),i=g.useState("open");return s||r?v.jsx(H.Provider,{value:r,children:v.jsxs(me,{ref:n,...c,children:[s&&d===!0&&v.jsx(he,{ref:g.context.internalBackdropRef,inert:Se(!i)}),o.children]})}):null}),He=u.forwardRef(function(o,n){const{render:r,className:c,style:g,id:s,...d}=o,i=P(),t=N(s);return i.useSyncedValueWithCleanup("titleElementId",t),R("h2",o,{ref:n,props:[{id:t},d]})}),Ke=be(function(o,n){const{render:r,className:c,style:g,disabled:s=!1,nativeButton:d=!0,id:i,payload:t,handle:f,...m}=o,h=P(!0),l=xe(f)??h;if(!l)throw new Error(z(79));const a=N(i),S=l.useState("floatingRootContext"),D=l.useState("isOpenedByTrigger",a),x=l.useState("triggerPopupId",a),y=u.useRef(null),{registerTrigger:O,isMountedByThisTrigger:p}=De(a,y,l,{payload:t}),{getButtonProps:C,buttonRef:E}=V({disabled:s,native:d}),I=Pe(S),w=Ce(()=>l.select("open"),T=>{l.set("openMethod",T)}),k={disabled:s,open:D},M=l.useState("triggerProps",p);return R("button",o,{state:k,ref:[E,n,O,y],props:[I.reference,M,w,{[Re]:"",id:a,"aria-haspopup":"dialog","aria-expanded":D,"aria-controls":x},m,C],stateAttributesMapping:ve})}),ze=u.forwardRef(function(o,n){const{render:r,className:c,style:g,children:s,...d}=o,i=K(),t=P(),f=t.useState("open"),m=t.useState("nested"),h=t.useState("transitionStatus"),b=t.useState("nestedOpenDialogCount"),l=t.useState("mounted"),a=t.useStateSetter("viewportElement"),S=b>0;return R("div",o,{enabled:i||l,state:{open:f,nested:m,transitionStatus:h,nestedDialogOpen:S},ref:[n,a],stateAttributesMapping:L,props:[{role:"presentation",hidden:!l,style:{pointerEvents:f?void 0:"none"},children:s},d]})});var Le=B(ke)`
  background-color: var(--dialog-backdrop-color);
  position: fixed;
  inset: 0;
  z-index: var(--dialog-z-index);

  transition: opacity 160ms ease-out;

  &[data-starting-style],
  &[data-ending-style] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    transition-duration: 0s;
  }
`,_e=B(ze)`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--dialog-viewport-padding);
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: var(--dialog-z-index);
`,Ge=B(Be)`
  /* Centred: auto margins on both sides of a column flex item split the free
     space evenly. A sheet keeps the auto above and drops the one below, which
     puts it on the bottom edge. */
  --dialog-popup-placement-margin-block-end: auto;
  --dialog-popup-placement-end-radius: var(--dialog-popup-border-radius);

  &[data-placement="bottom"] {
    --dialog-popup-placement-margin-block-end: 0;
    --dialog-popup-placement-end-radius: 0;
  }

  background-color: var(--dialog-popup-background);
  border-start-start-radius: var(--dialog-popup-border-radius);
  border-start-end-radius: var(--dialog-popup-border-radius);
  border-end-start-radius: var(
    --dialog-popup-end-radius,
    var(--dialog-popup-placement-end-radius)
  );
  border-end-end-radius: var(
    --dialog-popup-end-radius,
    var(--dialog-popup-placement-end-radius)
  );
  box-shadow: var(--dialog-popup-shadow);
  box-sizing: border-box;
  color: var(--dialog-popup-text);
  display: flex;
  flex: none;
  flex-direction: column;
  inline-size: 100%;
  margin-block: auto
    var(
      --dialog-popup-margin-block-end,
      var(--dialog-popup-placement-margin-block-end)
    );
  max-block-size: min(var(--dialog-popup-max-block-size), 100%);
  max-inline-size: var(--dialog-popup-max-inline-size);
  /* A flex item's floor is its content, so without this a long body would
     push the popup past its max-block-size instead of scrolling inside it. */
  min-block-size: 0;
  outline: none;
  overflow: hidden;
  pointer-events: auto;
  position: relative;
  text-rendering: optimizeLegibility;

  transform-origin: center;
  transition:
    opacity 160ms ease-out,
    transform 160ms ease-out;

  &[data-starting-style],
  &[data-ending-style] {
    opacity: 0;
    transform: translateY(var(--spacing-25)) scale(0.98);
  }

  &[data-placement="bottom"][data-starting-style],
  &[data-placement="bottom"][data-ending-style] {
    transform: translateY(var(--spacing-200));
  }

  @media (prefers-reduced-motion: reduce) {
    transition-duration: 0s;

    &[data-starting-style],
    &[data-ending-style] {
      transform: none;
    }
  }
`,We=B.h2`
  block-size: 1px;
  border: 0;
  clip-path: inset(50%);
  inline-size: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
`;export{Le as D,_e as a,Ge as b,Ke as c,Ue as d,He as e,Ve as f,je as g,We as h,Ae as u};

import{u as w,c as j,d as A,e as R,f as S,g as z,D as C,a as T,b as P}from"./chunk-65MOFL5F-CNbUNlS7.js";import{u as B}from"./chunk-HRZOY4YX-DM0YrbxW.js";import{r as l,m as E,j as a,g as o,T as n}from"./main-B4IoMBeE.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./_commonjsHelpers-CqkleIqs.js";function M(r){return w("alert-dialog",r)}const O=j;var V=o(C)`
  --dialog-backdrop-color: var(--alert-dialog-backdrop-color);
  z-index: var(--alert-dialog-z-index);
`,q=o(T)`
  padding: var(--alert-dialog-viewport-padding);
  z-index: var(--alert-dialog-z-index);
`,F=o(P)`
  --dialog-popup-background: var(--alert-dialog-popup-background);
  --dialog-popup-border-radius: var(--alert-dialog-popup-border-radius);
  --dialog-popup-shadow: var(--alert-dialog-popup-shadow);
  --dialog-popup-max-inline-size: var(--alert-dialog-popup-max-inline-size);

  font-family: var(--font-sans);
  /* Dialog caps the popup at the viewport and clips it, leaving scrolling to
     a body region Modal adds and this doesn't. On a short screen or with
     enlarged text the question and answers can outgrow that cap, so the
     popup scrolls as one -- every answer stays reachable. */
  overflow-y: auto;
  overscroll-behavior: contain;
`,I=o.div`
  display: flex;
  flex-direction: column;
  gap: var(--alert-dialog-content-gap);
  padding-block: var(--alert-dialog-padding-block);
  padding-inline: var(--alert-dialog-padding-inline);
  text-align: center;
`,G=o(n).attrs({forwardedAs:"h2",variant:"heading-100-bold"})`
  color: var(--alert-dialog-title-text);
`,H=o(n).attrs({forwardedAs:"p",variant:"detail-100-reg"})`
  color: var(--alert-dialog-description-text);
`,J=o(n).attrs({forwardedAs:"button",variant:"action-90-semibold"})`
  appearance: none;
  background-color: transparent;
  border: none;
  border-block-start: 1px solid var(--alert-dialog-divider-color);
  color: var(--alert-dialog-action-text);
  cursor: pointer;
  inline-size: 100%;
  min-block-size: var(--alert-dialog-action-min-block-size);
  padding-block: var(--alert-dialog-action-padding-block);
  padding-inline: var(--alert-dialog-padding-inline);
  text-align: center;
  transition: background-color 160ms ease-out;

  &[data-intent="success"] {
    color: var(--alert-dialog-action-text-success);
  }
  &[data-intent="danger"] {
    color: var(--alert-dialog-action-text-danger);
  }
  &[data-intent="warning"] {
    color: var(--alert-dialog-action-text-warning);
  }
  &[data-intent="info"] {
    color: var(--alert-dialog-action-text-info);
  }

  &:hover,
  &:focus-visible {
    background-color: color-mix(
      in srgb,
      currentColor var(--alert-dialog-action-hover-opacity),
      transparent
    );
  }

  @media (prefers-reduced-motion: reduce) {
    transition-duration: 0s;
  }
`;function W({trigger:r,title:c,description:p,actions:v,open:u,defaultOpen:x,onOpenChange:b,container:t,className:h,triggerRef:d}){const s=l.useRef(null),f=l.useMemo(()=>E(s,d),[d]),g=l.useRef(null),m=B(s,{enabled:t===void 0}),D=t===void 0?m:t??void 0;return a.jsxs(M,{open:u,defaultOpen:x,onOpenChange:(e,i)=>b?.(e,i),children:[r&&a.jsx(O,{ref:f,render:r}),a.jsxs(A,{container:D,children:[a.jsx(V,{"data-dialog-backdrop":""}),a.jsx(q,{children:a.jsxs(F,{className:h,initialFocus:g,children:[a.jsxs(I,{children:[a.jsx(R,{render:a.jsx(G,{}),children:c}),a.jsx(S,{render:a.jsx(H,{}),children:p})]}),v.map(({label:e,intent:i="neutral",onClick:y},k)=>a.jsx(z,{render:a.jsx(J,{ref:k===0?g:void 0,type:"button","data-intent":i}),onClick:y,children:e},e))]})})]})]})}export{W as AlertDialogImpl};

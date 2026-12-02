import{DialogClose as t,DialogRoot as S,DialogTrigger as D,DialogPortal as M,DialogTitle as T,DialogDescription as C}from"./Dialog.impl-LKKQ47OD-DwXKIoF5.js";import{D as A,a as $,b as B}from"./chunk-65MOFL5F-CNbUNlS7.js";import{j as o,h as l,F as R,f as F,g as a,T as p}from"./main-B4IoMBeE.js";import"./chunk-HRZOY4YX-DM0YrbxW.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./_commonjsHelpers-CqkleIqs.js";var d=e=>`
  &[data-size="${e}"] {
    --modal-popup-size-cap: var(--modal-popup-size-${e});
  }
`,P=a(A)`
  --dialog-backdrop-color: var(--modal-backdrop-color);
  z-index: var(--modal-popup-z-index);
`,V=a($)`
  padding: var(--modal-viewport-padding);
  z-index: var(--modal-popup-z-index);
`,E=a(B)`
  --dialog-popup-background: var(--modal-popup-background);
  --dialog-popup-border-radius: var(--modal-popup-border-radius);
  --dialog-popup-shadow: var(--modal-popup-shadow);
  --dialog-popup-text: var(--modal-body-text);
  --dialog-popup-max-inline-size: var(
    --modal-popup-max-inline-size,
    var(--modal-popup-size-cap)
  );

  font-family: var(--font-sans);

  ${d("small")}
  ${d("medium")}
  ${d("large")}
`,H=a.div`
  display: flex;
  align-items: flex-start;
  flex: none;
  gap: var(--modal-header-close-gap);
  padding-block-start: var(--modal-padding-block);
  padding-inline: var(--modal-padding-inline);

  /* A modal with a title and nothing else -- no body, no actions -- still
     needs a bottom edge, and there is no section after it to supply one. */
  &:last-child {
    padding-block-end: var(--modal-padding-block);
  }
`,I=a.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--modal-header-gap);
  min-inline-size: 0;
`,K=a(p).attrs({forwardedAs:"h2",variant:"heading-125-bold"})`
  color: var(--modal-title-text);
`,N=a(p).attrs({forwardedAs:"p",variant:"detail-90-reg"})`
  color: var(--modal-description-text);
`,O=a.button`
  align-items: center;
  background-color: var(--modal-close-background);
  border: none;
  border-radius: var(--modal-close-border-radius);
  block-size: var(--modal-close-size);
  color: var(--modal-close-icon);
  cursor: pointer;
  display: inline-flex;
  flex: none;
  inline-size: var(--modal-close-size);
  justify-content: center;
  padding: 0;

  --icon-width: var(--modal-close-icon-size);
  --icon-height: var(--modal-close-icon-size);

  &:hover,
  &:focus-visible {
    background-color: var(--modal-close-background-hover);
    color: var(--modal-close-icon-hover);
  }
`,q=a.div`
  flex: 1 1 auto;
  min-block-size: 0;
  overflow-y: auto;
  padding-block-start: var(--modal-section-gap);
  padding-inline: var(--modal-padding-inline);
  /* Keeps a focused control off the clip edge when the browser scrolls it into
     view, so its ring survives in a body long enough to scroll as well. */
  scroll-padding-block: var(--modal-section-gap);

  /* A footer follows. */
  &:not(:last-child) {
    padding-block-end: var(--modal-footer-padding-block-start);
  }

  /* Nothing follows, so the body is what meets the popup's bottom edge and
     takes the outer inset rather than the gap between sections. */
  &:last-child {
    padding-block-end: var(--modal-padding-block);
  }
`,G=a.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: var(--modal-footer-gap);
  justify-content: flex-end;
  padding-block: 0 var(--modal-padding-block);
  padding-inline: var(--modal-padding-inline);

  &:nth-child(2) {
    padding-block-start: var(--modal-footer-padding-block-start);
  }
`;function Y({trigger:e,title:c,description:i,children:r,footer:n,size:g="medium",open:m,defaultOpen:v,onOpenChange:u,modal:s=!0,dismissible:h=!0,showCloseButton:x=!0,closeLabel:b="Close",initialFocus:f,finalFocus:y,container:k,className:j,triggerRef:w}){return o.jsxs(S,{open:m,defaultOpen:v,modal:s,dismissible:h,onOpenChange:z=>u?.(z),children:[e&&o.jsx(D,{triggerRef:w,children:e}),o.jsxs(M,{container:k,children:[s===!0&&o.jsx(P,{"data-dialog-backdrop":""}),o.jsx(V,{children:o.jsxs(E,{className:j,"data-size":g,initialFocus:f,finalFocus:y,children:[o.jsxs(H,{children:[o.jsxs(I,{children:[o.jsx(T,{render:o.jsx(K,{}),children:c}),l(i)&&o.jsx(C,{render:o.jsx(N,{}),children:i})]}),x&&o.jsx(t,{children:o.jsx(O,{"aria-label":b,children:o.jsx(R,{icon:F.faTimes})})})]}),l(r)&&o.jsx(q,{children:r}),l(n)&&o.jsx(G,{children:n})]})})]})]})}function Z({children:e}){return o.jsx(t,{children:e})}export{Z as ModalClose,Y as ModalImpl};

import{b as D,r as t,j as r,i as vt,X as at,L as xt,B as wt,C as gt}from"./index-DwS3cIq4.js";var Jt=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Qt(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}const yt=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],kt=D("chevron-right",yt);const Et=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Mt=D("download",Et);const jt=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{width:"18",height:"12",x:"3",y:"10",rx:"2",key:"l0tzu3"}],["path",{d:"M7 10V7a5 5 0 0 1 9.33-2.5",key:"car5b7"}]],Nt=D("lock-keyhole-open",jt);const Ct=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],Tt=D("lock-keyhole",Ct);const Lt=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Rt=D("maximize",Lt);const _t=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],Pt=D("minimize",_t);const zt=[["path",{d:"M5 12h14",key:"1ays0h"}]],At=D("minus",zt);const $t=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Dt=D("plus",$t);const Ft=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],St=D("rotate-cw",Ft),It=100,ze=72,Ae=2,st=60,$e=`
  flex-none flex items-center justify-center
  w-[34px] h-[34px] rounded-full
  border border-[#94a3b8] bg-[#263244] text-white text-xl leading-none select-none
  hover:text-white hover:bg-[#35465d] hover:border-[#f5ce85]
  active:scale-95 transition duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-2)]
  disabled:opacity-50 disabled:pointer-events-none
`;function Bt({zoom:o,onZoomIn:c,onZoomOut:u,onReset:l,scrollRef:i,minZoom:f=25,maxZoom:d=300,hidden:F=!1,onActivity:M,onPan:w,onPositionChange:L,positionLocked:b=!1,onTogglePositionLock:g}){const j=t.useRef(null),[S,K]=t.useState(.5),[R,v]=t.useState(!1),[_,W]=t.useState(!1),h=t.useRef({startX:0,startPos:0}),N=t.useRef(null),k=t.useCallback(()=>{const a=i.current;if(!a)return;const m=a.scrollWidth-a.clientWidth;m>1?(v(!0),K(Math.min(1,Math.max(0,a.scrollLeft/m)))):(v(!1),K(.5))},[i]);t.useEffect(()=>{const a=i.current;if(!a)return;a.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k);let m;return typeof ResizeObserver<"u"&&(m=new ResizeObserver(k),m.observe(a),Array.from(a.children).forEach(P=>m?.observe(P))),()=>{a.removeEventListener("scroll",k),window.removeEventListener("resize",k),m?.disconnect()}},[i,k]),t.useEffect(()=>{const a=requestAnimationFrame(k);return()=>cancelAnimationFrame(a)},[o,k]);const y=t.useCallback(()=>{N.current!==null&&(window.clearInterval(N.current),N.current=null)},[]);t.useEffect(()=>y,[y]);const V=a=>m=>{m.preventDefault(),M?.(),y(),a(),N.current=window.setInterval(()=>{M?.(),a()},It)},U=()=>{const a=j.current;return a?a.clientWidth-ze-Ae*2:0},Z=a=>{const m=i.current;if(!m||b)return;const P=Math.min(1,Math.max(0,a));w?.(),m.scrollLeft=P*Math.max(0,m.scrollWidth-m.clientWidth),L?.(P),k()},I=a=>{b||(a.preventDefault(),a.stopPropagation(),M?.(),a.currentTarget.setPointerCapture(a.pointerId),h.current={startX:a.clientX,startPos:S},W(!0))},Q=a=>{if(!_||!R)return;const m=U();m<=0||(M?.(),Z(h.current.startPos+(a.clientX-h.current.startX)/m))},G=a=>{a.currentTarget.hasPointerCapture(a.pointerId)&&a.currentTarget.releasePointerCapture(a.pointerId),W(!1)},ke=a=>{const m=i.current;if(!m||a.key!=="ArrowLeft"&&a.key!=="ArrowRight")return;const P=m.scrollWidth-m.clientWidth;P>1&&Z((m.scrollLeft+(a.key==="ArrowLeft"?-st:st))/P),a.preventDefault(),a.stopPropagation(),M?.()},ee=F&&!_;return r.jsxs("div",{role:"group","aria-label":"Controles de zoom e rolagem horizontal","aria-hidden":ee,onPointerDown:M,className:`
        fixed left-1/2 z-30 -translate-x-1/2
        bottom-[calc(14px+env(safe-area-inset-bottom,0px))]
        flex items-center gap-1.5 p-1
        w-[min(94vw,400px)]
        rounded-full border border-[var(--border-2)]
        bg-[var(--bg-2)]/60 backdrop-blur-sm
        select-none transition-[opacity,transform] duration-500 ease-out
        ${ee?"opacity-0 translate-y-3 pointer-events-none":"opacity-100"}
      `,children:[r.jsx("button",{type:"button",className:$e,"aria-label":"Diminuir zoom",title:"Diminuir zoom (−)",disabled:o<=f,onClick:a=>{a.detail===0&&u()},onPointerDown:V(u),onPointerUp:y,onPointerLeave:y,onPointerCancel:y,children:r.jsx(At,{className:"h-5 w-5",strokeWidth:2.8,"aria-hidden":"true"})}),g&&r.jsx("button",{type:"button",className:`${$e} border ${b?"!border-[#ffe0a3] !bg-[#f5ce85] !text-[#211708] hover:!text-[#211708] hover:!bg-[#ffe0a3] shadow-[0_0_12px_rgba(245,206,133,0.3)]":"!border-[#94a3b8] !bg-[#263244] !text-white hover:!text-white hover:!bg-[#35465d]"}`,"aria-label":b?"Destravar posição":"Travar posição",title:b?"Posição travada · clique para ajustar":"Travar posição horizontal","aria-pressed":b,onClick:g,children:b?r.jsx(Tt,{className:"h-[18px] w-[18px]",strokeWidth:2.2,"aria-hidden":"true"}):r.jsx(Nt,{className:"h-[18px] w-[18px]",strokeWidth:2.2,"aria-hidden":"true"})}),r.jsxs("div",{ref:j,className:`
          relative flex-1 h-[34px] rounded-full overflow-hidden
          bg-[var(--bg)] border border-[var(--border)]
          shadow-[inset_0_2px_6px_rgba(0,0,0,.6)]
        `,style:{backgroundImage:"repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 14px)"},children:[r.jsx("span",{"aria-hidden":!0,className:"absolute left-2.5 top-1/2 -translate-y-1/2 text-[15px] leading-none text-white/25 pointer-events-none",children:"‹"}),r.jsx("span",{"aria-hidden":!0,className:"absolute right-2.5 top-1/2 -translate-y-1/2 text-[15px] leading-none text-white/25 pointer-events-none",children:"›"}),r.jsxs("div",{role:"slider",tabIndex:0,"aria-label":"Mover a página para os lados","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(S*100),"aria-disabled":!R||b,"aria-valuetext":R?`${b?"Travada":"Posição"} em ${Math.round(S*100)}%`:void 0,title:R?b?"Destrave a posição para ajustar":"Arraste para ajustar e use o cadeado para travar":"Aumente o zoom para rolar para os lados",onPointerDown:I,onPointerMove:Q,onPointerUp:G,onPointerCancel:G,onDoubleClick:b?void 0:l,onKeyDown:ke,className:`
            absolute top-[2px] h-7 flex items-center justify-center
            rounded-full border-2 bg-[var(--bg)]
            text-[13px] font-bold text-white touch-none
            focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--gold-bright)]
            ${R?"border-[var(--gold)]":"border-[var(--gold-dark)] opacity-60"}
            ${_?"cursor-grabbing border-[var(--gold-bright)] shadow-[0_0_14px_rgba(240,224,184,.45)]":"cursor-grab transition-[left] duration-150"}
          `,style:{width:ze,left:`calc(${Ae}px + (100% - ${ze+Ae*2}px) * ${S})`},children:[Math.round(o),"%"]})]}),r.jsx("button",{type:"button",className:$e,"aria-label":"Aumentar zoom",title:"Aumentar zoom (+)",disabled:o>=d,onClick:a=>{a.detail===0&&c()},onPointerDown:V(c),onPointerUp:y,onPointerLeave:y,onPointerCancel:y,children:r.jsx(Dt,{className:"h-5 w-5",strokeWidth:2.8,"aria-hidden":"true"})})]})}const ge=25,ye=300,De=100,we=5;function Ot({containerRef:o,viewport:c,pageWidth:u,pageHeight:l,rotation:i,enabled:f}){const{isMobile:d,isTablet:F}=c,[M,w]=t.useState(De/100),[L,b]=t.useState("fit"),g=t.useCallback(()=>{const v=o.current;if(!v)return De/100;const _=v.clientWidth,W=v.clientHeight;if(!_||!W)return De/100;const h=i%180!==0,N=h?l:u,k=h?u:l,y=d?0:32,V=d?24:48,U=Math.max(_-y,200)/N,Z=Math.max(W-V,200)/k,I=d||F?U:Math.min(U,Z);return Math.min(Math.max(I,ge/100),ye/100)},[o,d,F,l,u,i]);t.useEffect(()=>{if(!f||L!=="fit")return;const v=requestAnimationFrame(()=>w(g()));return()=>cancelAnimationFrame(v)},[g,f,L,c.width,c.height,u,l,i]);const j=t.useCallback(v=>{const _=Math.max(ge,Math.min(ye,v));b("manual"),w(_/100)},[]),S=t.useCallback(()=>{b("manual"),w(v=>Math.min(ye,(Math.floor(Math.round(v*100)/we)+1)*we)/100)},[]),K=t.useCallback(()=>{b("manual"),w(v=>Math.max(ge,(Math.ceil(Math.round(v*100)/we)-1)*we)/100)},[]),R=t.useCallback(()=>{b("fit"),w(g()),window.requestAnimationFrame(()=>{o.current?.scrollTo({top:0,left:0,behavior:"smooth"})})},[g,o]);return{scale:M,zoomMode:L,zoomPercentage:`${Math.round(M*100)}%`,zoomIn:S,zoomOut:K,setManualZoom:j,fitToScreen:R}}function Ht(o,c,u){return Math.min(Math.max(o,c),u)}function Wt(o){const[c,u]=t.useState(!1);t.useEffect(()=>{const i=()=>{u(!!document.fullscreenElement&&document.fullscreenElement===o.current)};return document.addEventListener("fullscreenchange",i),()=>{document.removeEventListener("fullscreenchange",i)}},[o]);const l=t.useCallback(async()=>{try{document.fullscreenElement?await document.exitFullscreen():await o.current?.requestFullscreen()}catch(i){console.warn("Não foi possível alternar o fullscreen.",i)}},[o]);return{isFullscreen:c,toggleFullscreen:l}}function Ut(o=!0){t.useEffect(()=>{if(!o)return;const c=document.documentElement,u=document.body.style.overflow,l=c.style.overscrollBehavior;return document.body.style.overflow="hidden",c.style.overscrollBehavior="none",()=>{document.body.style.overflow=u,c.style.overscrollBehavior=l}},[o])}function ot({idleMs:o=3200,suspended:c=!1}={}){const[u,l]=t.useState(!0),i=t.useRef(null),f=t.useCallback(()=>{i.current!==null&&(window.clearTimeout(i.current),i.current=null)},[]),d=t.useCallback(()=>{f(),!c&&(i.current=window.setTimeout(()=>{l(!1)},o))},[f,o,c]),F=t.useCallback(()=>{l(!0),d()},[d]),M=t.useCallback(()=>{l(w=>{const L=!w;return L?d():f(),L})},[d,f]);return t.useEffect(()=>{if(c){l(!0),f();return}return d(),f},[c,d,f]),{visible:u,wake:F,toggle:M}}async function en(o,c){if(!vt(o))return;const u=c.replace(/[\\/:*?"<>|]+/g," ").trim()||"livro",l=(i,f)=>{const d=document.createElement("a");d.href=i,d.download=u,f&&(d.target="_blank",d.rel="noopener noreferrer"),document.body.appendChild(d),d.click(),d.remove()};try{const i=await fetch(o,{mode:"cors",credentials:"omit"});if(!i.ok)throw new Error(`HTTP ${i.status}`);const f=URL.createObjectURL(await i.blob());l(f,!1),window.setTimeout(()=>URL.revokeObjectURL(f),6e4)}catch{l(o,!0)}}function Zt(){const[o,c]=t.useState(!1);return t.useEffect(()=>{const u=requestAnimationFrame(()=>c(!0));return()=>cancelAnimationFrame(u)},[]),o?"opacity-100 scale-100":"opacity-0 scale-[0.98]"}const tn=595,nn=842;function qt(){const o=()=>({width:typeof window<"u"?window.innerWidth:1280,height:typeof window<"u"?window.innerHeight:800}),[c,u]=t.useState(o);return t.useEffect(()=>{const l=()=>u(o());return window.addEventListener("resize",l),window.addEventListener("orientationchange",l),()=>{window.removeEventListener("resize",l),window.removeEventListener("orientationchange",l)}},[]),{...c,isMobile:c.width<640,isTablet:c.width>=640&&c.width<1024,isDesktop:c.width>=1024}}const Xt=`
  flex items-center justify-center
  rounded-xl
  transition-all duration-200
  text-[var(--text-sub)]
  hover:text-[var(--gold)]
  hover:bg-[var(--gold-glow)]
  active:scale-95
  disabled:opacity-30
  disabled:pointer-events-none
`,rn=`
  text-[var(--gold)]
  bg-[var(--gold-glow)]
`,Kt=350,Vt=160,de=Xt,ct=`
  fixed
  top-1/2
  -translate-y-1/2
  z-20
  flex
  items-center
  w-14 sm:w-24
  h-40 sm:h-[55vh]
  text-white
  opacity-15
  hover:opacity-80
  focus-visible:opacity-80
  active:opacity-80
  disabled:opacity-0
  disabled:pointer-events-none
  transition-opacity
  duration-200
`;function an({ref:o,title:c,author:u,formatLabel:l,coverUrl:i,onClose:f,loading:d,loadingTitle:F,loadingSubtitle:M,error:w,errorTitle:L,errorPrimary:b,pageNumber:g,numPages:j,canPrev:S,canNext:K,onPrev:R,onNext:v,pageWidth:_,pageHeight:W,continuousScroll:h=!1,resumePage:N,onVisiblePageChange:k,onDownload:y,headerExtras:V,panel:U,panelTitle:Z,panelOpen:I=!1,onClosePanel:Q,onTogglePanel:G,children:ke}){const ee=t.useRef(null),a=t.useRef(null),m=t.useRef(null),P=t.useRef(null),Fe=qt(),{isMobile:Se}=Fe,[Y,it]=t.useState(0),[q,Ie]=t.useState(!1),[B,lt]=t.useState(g??1),O=!d&&!w,Be=t.useRef(k);t.useEffect(()=>{Be.current=k},[k]);const ut=Ot({containerRef:a,viewport:Fe,pageWidth:_,pageHeight:W,rotation:Y,enabled:O}),{scale:C,zoomMode:Oe,zoomIn:te,zoomOut:ne,setManualZoom:He,fitToScreen:We}=ut,{isFullscreen:Ee,toggleFullscreen:Me}=Wt(ee),fe=t.useCallback(e=>{const n=a.current,s=n?.querySelector(`[data-reader-page="${e}"]`);if(!n||!s)return;const p=n.scrollTop+s.getBoundingClientRect().top-n.getBoundingClientRect().top;n.scrollTo({top:p,behavior:"smooth"})},[]),re=t.useCallback(()=>{h?fe(Math.max(B-1,1)):R()},[B,h,R,fe]),ae=t.useCallback(()=>{h?fe(Math.min(B+1,j??B)):v()},[B,h,j,v,fe]),Ue=t.useRef({x:.5,y:.5}),Ze=t.useRef({left:0,top:0}),qe=t.useRef(!1),se=t.useRef(!1),X=t.useRef(null),oe=t.useRef(null),je=t.useRef(null),z=t.useCallback(()=>{const e=a.current;if(!e)return;const{scrollLeft:n,scrollTop:s,scrollWidth:p,scrollHeight:x,clientWidth:$,clientHeight:E}=e;Ze.current={left:n,top:s},Ue.current={x:p?(n+$/2)/p:.5,y:x?(s+E/2)/x:.5}},[]),ce=t.useRef(.5),[dt,ft]=t.useState(!1),he=t.useRef(!1),J=t.useRef(0),me=t.useRef(!1),ie=t.useCallback(()=>!he.current&&(me.current||performance.now()<J.current),[]),be=t.useCallback((e=Kt)=>{J.current=Math.max(J.current,performance.now()+e)},[]),Ne=t.useCallback(()=>{const e=a.current;if(!e)return;const n=e.scrollWidth-e.clientWidth;n<=1||(ce.current=Math.min(1,Math.max(0,e.scrollLeft/n)))},[]),A=t.useCallback(()=>{const e=a.current;if(!e)return;const n=e.scrollWidth-e.clientWidth;if(n<=1)return;const s=Math.round(ce.current*n);Math.abs(e.scrollLeft-s)>1&&(e.scrollLeft=s)},[]),le=t.useCallback(()=>{he.current||(ce.current=.5),J.current=0,We()},[We]),ue=t.useCallback(()=>{X.current!==null&&(window.clearTimeout(X.current),X.current=null),je.current?.(),je.current=null,oe.current?.disconnect(),oe.current=null,se.current=!1},[]),pe=t.useCallback(()=>{const e=a.current;if(!e)return;se.current||z(),se.current=!0,J.current=0;const n=()=>{const{top:s}=Ze.current;A(),e.scrollTop!==s&&(e.scrollTop=s)};if(n(),window.requestAnimationFrame(n),X.current===null){const s=()=>{ue(),z()},p=["wheel","touchmove","pointerdown","keydown"];p.forEach(x=>e.addEventListener(x,s,{passive:!0})),je.current=()=>p.forEach(x=>e.removeEventListener(x,s)),typeof ResizeObserver<"u"&&(oe.current=new ResizeObserver(n),oe.current.observe(e),Array.from(e.children).forEach(x=>oe.current?.observe(x)))}else window.clearTimeout(X.current);X.current=window.setTimeout(()=>{X.current=null,n(),ue(),z()},450)},[A,z,ue]);t.useEffect(()=>{const e=a.current;if(!e||!h||!O||!N||N<=1)return;let n=!1;const s=()=>{n=!0};e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("touchstart",s,{passive:!0}),e.addEventListener("keydown",s);const p=()=>{if(n)return;const E=e.querySelector(`[data-reader-page="${N}"]`);E&&(e.scrollTop+=E.getBoundingClientRect().top-e.getBoundingClientRect().top)},x=window.requestAnimationFrame(p),$=[250,700,1500].map(E=>window.setTimeout(p,E));return()=>{window.cancelAnimationFrame(x),$.forEach(window.clearTimeout),e.removeEventListener("wheel",s),e.removeEventListener("touchstart",s),e.removeEventListener("keydown",s)}},[h,O,N]),t.useEffect(()=>{const e=a.current;if(!e)return;let n=0;const s=()=>{n=0;const _e=e.getBoundingClientRect().top+e.clientHeight/2,tt=Array.from(e.querySelectorAll("[data-reader-page]")).reduce((nt,Pe)=>{const rt=Math.abs(Pe.getBoundingClientRect().top+Pe.offsetHeight/2-_e);return rt<nt.distance?{page:Number(Pe.dataset.readerPage),distance:rt}:nt},{page:1,distance:Number.POSITIVE_INFINITY});lt(tt.page),Be.current?.(tt.page)},p=()=>{if(se.current){ie()||A();return}ie()?(be(Vt),Ne()):A(),z(),h&&!n&&(n=window.requestAnimationFrame(s))},x=()=>be(),$=()=>{me.current=!0},E=()=>{me.current=!1},et=_e=>{_e.ctrlKey||x()};return e.addEventListener("scroll",p,{passive:!0}),e.addEventListener("wheel",et,{passive:!0}),e.addEventListener("touchmove",x,{passive:!0}),e.addEventListener("pointerdown",$,{passive:!0}),window.addEventListener("pointerup",E),window.addEventListener("pointercancel",E),()=>{e.removeEventListener("scroll",p),e.removeEventListener("wheel",et),e.removeEventListener("touchmove",x),e.removeEventListener("pointerdown",$),window.removeEventListener("pointerup",E),window.removeEventListener("pointercancel",E),n&&window.cancelAnimationFrame(n),me.current=!1,ue()}},[A,h,be,Ne,z,ue,ie]),t.useEffect(()=>{const e=a.current;if(!e||typeof ResizeObserver>"u")return;const n=new ResizeObserver(()=>{!se.current&&!ie()&&A()});return n.observe(e),Array.from(e.children).forEach(s=>n.observe(s)),()=>n.disconnect()},[A,g,C,Y,O,ie]),t.useLayoutEffect(()=>{const e=a.current;if(e&&!(h&&!O)){if(h&&!qe.current){e.scrollLeft=0,e.scrollTop=0,qe.current=!0,ce.current=e.scrollWidth-e.clientWidth>1?0:.5,z();return}A(),e.scrollTop=Ue.current.y*e.scrollHeight-e.clientHeight/2,z()}},[A,h,O,C,z]);const Xe=t.useRef(g);t.useLayoutEffect(()=>{const e=Xe.current;Xe.current=g,!(e===null||g===null||e===g)&&pe()},[g,pe]),Ut();const{visible:Ke,wake:Ve}=ot({suspended:d||!!w||q||I}),{visible:ht,wake:Ge}=ot({idleMs:2500,suspended:d||!!w}),T=t.useCallback(()=>{Ve(),Ge()},[Ve,Ge]),mt=Zt(),Ce=t.useCallback(()=>{it(e=>(e+90)%360)},[]);t.useEffect(()=>{const e=n=>{const s=n.target instanceof HTMLElement?n.target:null;if(!n.defaultPrevented&&!(s?.tagName==="INPUT"||s?.tagName==="TEXTAREA"||s?.tagName==="SELECT"||n.key===" "&&s?.closest('button, a, [role="button"]')||s?.isContentEditable)&&!(n.ctrlKey||n.metaKey||n.altKey))switch(T(),n.key){case"Escape":q?Ie(!1):I?Q?.():document.fullscreenElement?document.exitFullscreen().catch(()=>{}):f();break;case"ArrowRight":case"PageDown":case" ":n.preventDefault(),ae();break;case"ArrowLeft":case"PageUp":n.preventDefault(),re();break;case"+":case"=":n.preventDefault(),te();break;case"-":case"_":n.preventDefault(),ne();break;case"0":n.preventDefault(),le();break;case"r":case"R":n.preventDefault(),Ce();break;case"f":case"F":n.preventDefault(),Me();break;case"t":case"T":G&&(n.preventDefault(),G());break}};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[le,f,Q,ae,re,G,I,Ce,q,Me,T,te,ne]);const ve=t.useCallback(e=>{e<0?te():ne()},[te,ne]);t.useEffect(()=>{const e=a.current;if(!e)return;const n=s=>{s.ctrlKey&&(s.preventDefault(),ve(s.deltaY))};return e.addEventListener("wheel",n,{passive:!1}),()=>e.removeEventListener("wheel",n)},[ve]),t.useEffect(()=>{if(!q)return;const e=n=>{m.current?.contains(n.target)||Ie(!1)};return document.addEventListener("mousedown",e),document.addEventListener("touchstart",e),()=>{document.removeEventListener("mousedown",e),document.removeEventListener("touchstart",e)}},[q]),t.useEffect(()=>{q&&P.current?.scrollIntoView({block:"center"})},[q]);const H=t.useRef(null),xe=t.useRef(0),Te=t.useRef(C),Ye=t.useRef(Y);t.useEffect(()=>{Te.current=C,Ye.current=Y},[C,Y]);const Le=t.useCallback((e,n)=>{if(T(),Math.hypot(e,n)<10){const s=Date.now();s-xe.current<300?(xe.current=0,Oe==="manual"?le():He(C*1.5)):xe.current=s;return}xe.current=0,!h&&Math.abs(e)>60&&Math.abs(n)<100&&C<=1.3&&(e<0?ae():re())},[h,le,ae,re,C,He,T,Oe]),bt=e=>{if(T(),e.touches.length!==1){H.current=null;return}H.current={x:e.touches[0].clientX,y:e.touches[0].clientY}},pt=e=>{const n=H.current;if(H.current=null,!n)return;const s=e.changedTouches[0];Le(s.clientX-n.x,s.clientY-n.y)};t.useImperativeHandle(o,()=>({wake:T,localTouchStart:(e,n)=>{H.current={x:e,y:n}},localTouchEnd:(e,n)=>{const s=H.current;if(H.current=null,!s)return;const p=Ye.current*Math.PI/180,x=e-s.x,$=n-s.y,E=Te.current;Le((x*Math.cos(p)-$*Math.sin(p))*E,(x*Math.sin(p)+$*Math.cos(p))*E)},localTouchCancel:()=>{H.current=null},isPanMode:()=>Te.current>1.3,wheelZoom:ve,holdScroll:pe}),[pe,Le,T,ve]);const Re=h?B:g,Je=`${Re??"—"} / ${j??"—"}`,Qe=Re&&j&&j>1?Ht((Re-1)/(j-1)*100,0,100):0;return r.jsxs("div",{ref:ee,role:"dialog","aria-modal":"true","aria-label":`Leitor de ${c}`,className:`
        pdf-reader-root
        fixed inset-0 z-[1000]
        flex flex-col
        bg-[#09090b]
        text-[var(--text)]
        overflow-hidden
        transition-[opacity,transform]
        duration-300 ease-out
        ${mt}
      `,onMouseMove:T,onClick:e=>{e.target===e.currentTarget&&T()},children:[r.jsxs("header",{"aria-hidden":!ht,className:`
          relative
          z-30
          flex
          items-center
          gap-2
          px-3 sm:px-4
          py-2
          min-h-[56px]
          shrink-0
          bg-[var(--bg-2)]
          shadow-lg
          transition-[opacity,transform]
          duration-300 ease-out
          ${Ke?"opacity-100 translate-y-0 pointer-events-auto":"opacity-0 -translate-y-3 pointer-events-none"}
        `,children:[r.jsx("button",{type:"button",onClick:f,className:de+" w-10 h-10 hover:text-red-400 hover:bg-red-400/10","aria-label":"Fechar leitor",title:"Fechar (Esc)",children:r.jsx(at,{className:"w-5 h-5"})}),!Se&&i&&r.jsx("img",{src:i,alt:"",className:"w-8 h-11 object-cover rounded-md shadow-lg shrink-0",onError:e=>{e.target.style.display="none"}}),r.jsxs("div",{className:"flex-1 min-w-0",children:[r.jsx("p",{className:"text-sm font-semibold truncate",children:c}),r.jsx("p",{className:"text-[11px] text-[var(--text-muted)] truncate",children:Se?Je:`${u} · ${l} · ${Je}`})]}),V,r.jsxs("div",{className:`
            flex
            items-center
            gap-0.5
            p-1
            rounded-xl
            bg-[var(--bg-3)]
            border
            border-[var(--border)]
            shrink-0
          `,role:"toolbar","aria-label":"Ações do leitor",children:[r.jsx("button",{type:"button",onClick:()=>{Me()},className:de+" w-9 h-9",title:Ee?"Sair da tela cheia (F)":"Tela cheia (F)","aria-label":Ee?"Sair da tela cheia":"Tela cheia",children:Ee?r.jsx(Pt,{className:"w-4 h-4"}):r.jsx(Rt,{className:"w-4 h-4"})}),r.jsx("button",{type:"button",onClick:Ce,className:de+" w-9 h-9",title:"Girar página / orientação (R)","aria-label":"Girar página",children:r.jsx(St,{className:"w-4 h-4"})}),y&&r.jsx("button",{type:"button",onClick:y,className:de+" w-9 h-9",title:`Baixar ${l}`,"aria-label":`Baixar ${l}`,children:r.jsx(Mt,{className:"w-4 h-4"})})]})]}),r.jsx("div",{role:"progressbar","aria-label":"Progresso de leitura","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(Qe),className:"relative z-30 h-[3px] shrink-0 bg-white/10",children:r.jsx("div",{className:"h-full bg-[var(--gold)] transition-[width] duration-300 ease-out",style:{width:`${Qe}%`}})}),r.jsxs("main",{ref:a,className:`
          relative
          flex-1
          min-h-0
          overflow-auto
          bg-[#18181c]
          scrollbar-thin
        `,onTouchStart:bt,onTouchEnd:pt,children:[r.jsx("div",{className:`
            pointer-events-none
            fixed
            inset-0
            opacity-30
            bg-[radial-gradient(circle_at_center,rgba(255,255,255,.04),transparent_60%)]
          `}),d&&!w&&r.jsxs("div",{className:`
              absolute
              inset-0
              z-20
              flex
              flex-col
              items-center
              justify-center
              gap-4
              bg-[#18181c]
            `,children:[r.jsx("div",{className:`
                w-14 h-14
                rounded-2xl
                flex
                items-center
                justify-center
                bg-[var(--gold-glow)]
              `,children:r.jsx(xt,{className:"w-7 h-7 animate-spin text-[var(--gold)]"})}),r.jsxs("div",{className:"text-center",children:[r.jsx("p",{className:"text-sm font-medium",children:F}),r.jsx("p",{className:"mt-1 text-xs text-[var(--text-muted)]",children:M})]})]}),w&&r.jsx("div",{className:`
              absolute
              inset-0
              z-20
              flex
              items-center
              justify-center
              p-6
            `,children:r.jsxs("div",{className:`
                max-w-md
                w-full
                p-8
                rounded-3xl
                text-center
                bg-[var(--bg-2)]
                border
                border-[var(--border)]
                shadow-2xl
              `,children:[r.jsx("div",{className:`
                  mx-auto
                  mb-5
                  w-16 h-16
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  bg-red-500/10
                `,children:r.jsx(wt,{className:"w-8 h-8 text-red-400"})}),r.jsx("h2",{className:"text-base font-semibold",children:L}),r.jsx("p",{className:"mt-2 text-sm leading-relaxed text-[var(--text-muted)]",children:w}),r.jsxs("div",{className:"mt-6 flex flex-wrap justify-center gap-2",children:[b&&r.jsx("button",{type:"button",onClick:b.onClick,className:`
                      px-4 py-2.5
                      rounded-xl
                      text-sm
                      font-medium
                      bg-[var(--gold)]
                      text-[var(--bg)]
                      hover:brightness-110
                      transition
                    `,children:b.label}),y&&r.jsx("button",{type:"button",onClick:y,className:`
                      px-4 py-2.5
                      rounded-xl
                      text-sm
                      font-medium
                      bg-[var(--bg-3)]
                      border
                      border-[var(--border)]
                      hover:bg-[var(--bg-4)]
                      transition
                    `,children:"Baixar"}),r.jsx("button",{type:"button",onClick:f,className:`
                    px-4 py-2.5
                    rounded-xl
                    text-sm
                    font-medium
                    bg-red-500/10
                    text-red-400
                    hover:bg-red-500/20
                    transition
                  `,children:"Fechar"})]})]})}),r.jsx("div",{className:`
            relative
            z-10
            flex
            min-h-full
            min-w-full
            w-max
            ${h?"items-start justify-start":"items-center justify-center"}
            px-0
            sm:px-4
            py-3
            sm:py-6
          `,style:{touchAction:C>1.25?"pan-x pan-y":"pan-y"},children:r.jsx("div",{className:h?"w-max min-w-full select-none":"select-none",children:ke({scale:C,rotation:Y})})}),O&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",onClick:re,disabled:h?B<=1:!S,className:`${ct} left-0 justify-start pl-1 sm:pl-3`,title:"Página anterior (←)","aria-label":"Página anterior",children:r.jsx(gt,{className:"w-7 h-7 sm:w-9 sm:h-9"})}),r.jsx("button",{type:"button",onClick:ae,disabled:h?B>=(j??0):!K,className:`${ct} right-0 justify-end pr-1 sm:pr-3`,title:"Próxima página (→)","aria-label":"Próxima página",children:r.jsx(kt,{className:"w-7 h-7 sm:w-9 sm:h-9"})})]}),I&&U&&r.jsxs("aside",{className:`
              fixed
              left-0
              bottom-0
              z-40
              w-[300px]
              max-w-[85vw]
              bg-[var(--bg-2)]
              border-r
              border-[var(--border)]
              shadow-2xl
              overflow-y-auto
            `,style:{top:59},children:[r.jsxs("div",{className:`
                sticky
                top-0
                z-10
                flex items-center
                justify-between
                px-4 py-3
                bg-[var(--bg-2)]
                border-b
                border-[var(--border)]
              `,children:[r.jsx("h2",{className:"text-sm font-semibold text-[var(--text)]",children:Z}),r.jsx("button",{type:"button",onClick:Q,className:de+" w-8 h-8","aria-label":`Fechar ${Z??"painel"}`,children:r.jsx(at,{className:"w-4 h-4"})})]}),r.jsx("nav",{className:"p-2",children:U})]})]}),O&&r.jsx(Bt,{zoom:Math.round(C*100),onZoomIn:te,onZoomOut:ne,onReset:le,onPan:be,positionLocked:dt,onPositionChange:e=>{ce.current=e},onTogglePositionLock:()=>{const e=!he.current;e&&Ne(),he.current=e,J.current=0,ft(e),T()},scrollRef:a,minZoom:ge,maxZoom:ye,hidden:!Ke,onActivity:T})]})}function sn({width:o,height:c,scale:u,rotation:l,children:i}){const f=l%180!==0;return r.jsx("div",{className:"relative shrink-0",style:{width:(f?c:o)*u,height:(f?o:c)*u},children:r.jsx("div",{className:"absolute",style:{left:"50%",top:"50%",width:o,height:c,transform:`translate(-50%, -50%) rotate(${l}deg) scale(${u})`,transformOrigin:"center center"},children:i})})}export{nn as P,an as R,sn as S,tn as a,Xt as b,Jt as c,rn as d,Qt as g,en as t};

var tt=Object.defineProperty;var nt=(s,t,n)=>t in s?tt(s,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):s[t]=n;var y=(s,t,n)=>nt(s,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const e of r)if(e.type==="childList")for(const l of e.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const e={};return r.integrity&&(e.integrity=r.integrity),r.referrerPolicy&&(e.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?e.credentials="include":r.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function o(r){if(r.ep)return;r.ep=!0;const e=n(r);fetch(r.href,e)}})();const oe=430,ie=450,z=443,st=[440,442,443],L={viola:{id:"viola",name:"Viola",subtitle:"Bratsche · C3 – G3 – D4 – A4",defaultStringId:"A4",minFreq:95,maxFreq:650,strings:[{id:"C3",name:"C3",label:"C-Saite",semitonesFromA4:-21},{id:"G3",name:"G3",label:"G-Saite",semitonesFromA4:-14},{id:"D4",name:"D4",label:"D-Saite",semitonesFromA4:-7},{id:"A4",name:"A4",label:"A-Saite",semitonesFromA4:0}]},violin:{id:"violin",name:"Violine",subtitle:"Geige · G3 – D4 – A4 – E5",defaultStringId:"A4",minFreq:145,maxFreq:900,strings:[{id:"G3",name:"G3",label:"G-Saite",semitonesFromA4:-14},{id:"D4",name:"D4",label:"D-Saite",semitonesFromA4:-7},{id:"A4",name:"A4",label:"A-Saite",semitonesFromA4:0},{id:"E5",name:"E5",label:"E-Saite",semitonesFromA4:7}]},cello:{id:"cello",name:"Cello",subtitle:"Violoncello · C2 – G2 – D3 – A3",defaultStringId:"A3",minFreq:55,maxFreq:350,strings:[{id:"C2",name:"C2",label:"C-Saite",semitonesFromA4:-33},{id:"G2",name:"G2",label:"G-Saite",semitonesFromA4:-26},{id:"D3",name:"D3",label:"D-Saite",semitonesFromA4:-19},{id:"A3",name:"A3",label:"A-Saite",semitonesFromA4:-12}]},voice:{id:"voice",name:"Gesang",subtitle:"Gesangsstimme · Chromatisch (E2 – C6)",defaultStringId:"A4",minFreq:75,maxFreq:1100,chromatic:!0,strings:[{id:"C4",name:"C4",label:"C-Referenz",semitonesFromA4:-9},{id:"E4",name:"E4",label:"E-Referenz",semitonesFromA4:-5},{id:"G4",name:"G4",label:"G-Referenz",semitonesFromA4:-2},{id:"A4",name:"A4",label:"A-Referenz",semitonesFromA4:0}]}},ot=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function Ge(s){return Number.isFinite(s)?Math.max(oe,Math.min(ie,Math.round(s))):z}function _e(s,t){return t*Math.pow(2,s/12)}function $(s,t){return L[s].strings.map(n=>({...n,freq:_e(n.semitonesFromA4,t)}))}function re(s,t){return 1200*Math.log2(s/t)}function it(s,t,n){if(L[t].chromatic){const u=Math.round(12*Math.log2(s/n)),f=69+u,b=(f%12+12)%12,x=Math.floor(f/12)-1,g=`${ot[b]}${x}`;return{id:g,name:g,label:"Gesangston",semitonesFromA4:u,freq:_e(u,n)}}const r=$(t,n);let e=r[0],l=1/0;for(const u of r){const f=Math.abs(re(s,u.freq));f<l&&(l=f,e=u)}return e}function H(s,t=2){return`${s.toFixed(t).replace(".",",")} Hz`}function rt(s){const t=Math.round(s),n=Object.is(t,-0)?0:t;return`${n>0?"+":""}${n} Cent`}const at=4,qe=15,ne=50,Ve="stimmer:settings",V={instrument:"viola",a4Freq:z,mode:"auto",toneVolume:.45};function lt(s,t,n=at){const o=re(s,t.freq),r=Math.max(-ne,Math.min(ne,o)),e=r/ne*90;return Math.abs(o)<=n?{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"in-tune",severity:"ok",statusLabel:"Perfekt gestimmt!"}:o<0?{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"flat",severity:o<-qe?"far":"near",statusLabel:"Zu tief (höher stimmen)"}:{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"sharp",severity:o>qe?"far":"near",statusLabel:"Zu hoch (tiefer stimmen)"}}function ct(s){try{const t=s??globalThis.localStorage,n=t==null?void 0:t.getItem(Ve);if(!n)return{...V};const o=JSON.parse(n),r=typeof o.instrument=="string"&&o.instrument in L?o.instrument:V.instrument,e=typeof o.a4Freq=="number"?Ge(o.a4Freq):V.a4Freq,l=o.mode==="auto"||o.mode==="manual"?o.mode:V.mode,u=typeof o.toneVolume=="number"&&Number.isFinite(o.toneVolume)?Math.max(0,Math.min(1,o.toneVolume)):V.toneVolume;return{instrument:r,a4Freq:e,mode:l,toneVolume:u}}catch{return{...V}}}function dt(s,t){try{const n=t??globalThis.localStorage;n==null||n.setItem(Ve,JSON.stringify(s))}catch{}}const se={alto:"Altschlüssel",treble:"Violinschlüssel",bass:"Bassschlüssel"},K={C:0,D:1,E:2,F:3,G:4,A:5,B:6},ut={alto:21+K.F,treble:28+K.E,bass:14+K.G},mt=94,ft=6;function ze(s){if(!s)return null;const t=/^([A-G])(#)?(\d)$/.exec(s.trim());return t?{letter:t[1],accidental:t[2]?"#":null,octave:Number.parseInt(t[3],10)}:null}function xt(s){return s.octave*7+K[s.letter]}function bt(s,t){if(s==="viola")return"alto";if(s==="violin")return"treble";if(s==="cello")return"bass";const n=ze(t);return n&&n.octave<4?"bass":"treble"}function pt(s,t){const n=ze(s);if(!n)return null;const o=xt(n)-ut[t],r=[];if(o<=-2)for(let e=-2;e>=o;e-=2)r.push(e);else if(o>=10)for(let e=10;e<=o;e+=2)r.push(e);return{step:o,ledgerLines:r,accidental:n.accidental}}function Ie(s){return mt-s*ft}function gt(s){return s==="alto"?`
      <rect x="20" y="46" width="4.5" height="48" rx="1" fill="#e0b86c" />
      <rect x="28" y="46" width="1.8" height="48" fill="#e0b86c" />
      <path d="M 32 46 C 48 45, 50 64, 34 70 C 50 76, 48 95, 32 94" fill="none" stroke="#e0b86c" stroke-width="3" stroke-linecap="round" />
      <circle cx="38" cy="57" r="2.2" fill="#e0b86c" />
      <circle cx="38" cy="83" r="2.2" fill="#e0b86c" />
    `:s==="bass"?`
      <circle cx="26" cy="58" r="4.2" fill="#e0b86c" />
      <path d="M 26 58 C 26 44, 46 44, 46 60 C 46 75, 33 85, 22 92" fill="none" stroke="#e0b86c" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="53" cy="52" r="2.3" fill="#e0b86c" />
      <circle cx="53" cy="64" r="2.3" fill="#e0b86c" />
    `:`
    <path d="M 34 106 C 28 106, 26 101, 29 98 C 32 95, 36 98, 35 102 C 34 106, 38 106, 38 98 L 35 34 C 35 28, 41 28, 41 36 C 41 46, 24 58, 24 75 C 24 88, 34 94, 43 91 C 50 88, 51 78, 44 74 C 38 71, 32 76, 34 82 C 36 86, 41 86, 42 82" fill="none" stroke="#e0b86c" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" />
  `}function ht(s,t,n){if(!s)return"";const o=pt(s,t);if(!o)return"";const r=Ie(o.step),e=108,l=o.ledgerLines.map(g=>{const d=Ie(g);return`<line x1="${e-14}" y1="${d}" x2="${e+14}" y2="${d}" stroke="#78716c" stroke-width="1.5" />`}).join(""),u=o.accidental?`<text x="${e-20}" y="${r+5}" fill="${n}" font-size="16" font-weight="700" text-anchor="middle">♯</text>`:"",f=o.step<4,b=f?e+6.5:e-6.5,x=f?r-30:r+30;return`
    ${l}
    ${u}
    <line x1="${b}" y1="${r}" x2="${b}" y2="${x}" stroke="${n}" stroke-width="2" stroke-linecap="round" />
    <ellipse cx="${e}" cy="${r}" rx="7.2" ry="5.2" transform="rotate(-18 ${e} ${r})" fill="${n}" />
  `}const vt=95,yt=900,wt=.012,At=.14;function kt(s,t,n={}){const o=n.minFreq??vt,r=n.maxFreq??yt,e=n.rmsThreshold??wt,l=n.yinThreshold??At,u=s.length,f=Math.floor(u/2);if(f<2)return-1;let b=0;for(let m=0;m<u;m++){const F=s[m];b+=F*F}if(Math.sqrt(b/u)<e)return-1;const g=Math.max(1,Math.floor(t/r)),d=Math.min(f-1,Math.ceil(t/o));if(g>=d)return-1;const w=new Float32Array(d+1);for(let m=1;m<=d;m++){let F=0;for(let C=0;C<f;C++){const E=s[C]-s[C+m];F+=E*E}w[m]=F}w[0]=1;let A=0;for(let m=1;m<=d;m++)A+=w[m],w[m]=A>0?w[m]*m/A:1;let v=-1;for(let m=g;m<=d;m++)if(w[m]<l){for(;m+1<=d&&w[m+1]<w[m];)m++;v=m;break}if(v===-1)return-1;let k=v;if(v>0&&v<d){const m=w[v-1],F=w[v],C=w[v+1],E=2*(2*F-C-m);E!==0&&(k=v+(C-m)/E)}const q=t/k;return q<o||q>r?-1:q}function St(s,t,n=.22,o=80){return s===null||Math.abs(re(t,s))>o?t:s*(1-n)+t*n}let j=null;function Pe(){if(!j){const s=window.AudioContext??window.webkitAudioContext;j=new s}return j.state==="suspended"&&j.resume(),j}const Ct=4096,Tt=900;class Ft{constructor(t=Pe){y(this,"resolveContext");y(this,"ctx",null);y(this,"stream",null);y(this,"source",null);y(this,"analyser",null);y(this,"buffer",null);y(this,"rafId",null);y(this,"smoothedFreq",null);y(this,"lastDetectedTime",0);y(this,"range",{minFreq:95,maxFreq:650});y(this,"onPitch",null);y(this,"active",!1);y(this,"tick",()=>{var o,r;if(!this.active||!this.analyser||!this.buffer||!this.ctx)return;this.analyser.getFloatTimeDomainData(this.buffer);const t=kt(this.buffer,this.ctx.sampleRate,this.range),n=performance.now();t>0?(this.lastDetectedTime=n,this.smoothedFreq=St(this.smoothedFreq,t),(o=this.onPitch)==null||o.call(this,this.smoothedFreq)):n-this.lastDetectedTime>Tt&&(this.smoothedFreq=null,(r=this.onPitch)==null||r.call(this,null)),this.rafId=requestAnimationFrame(this.tick)});this.resolveContext=t}get isActive(){return this.active}updateRange(t){this.range=t,this.smoothedFreq=null}async start(t,n){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("Dein Browser unterstützt keinen Mikrofonzugriff (getUserMedia).");this.range=t,this.onPitch=n,this.ctx=this.resolveContext(),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,autoGainControl:!1,noiseSuppression:!1}}),this.source=this.ctx.createMediaStreamSource(this.stream),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=Ct,this.analyser.smoothingTimeConstant=0,this.source.connect(this.analyser),this.buffer=new Float32Array(this.analyser.fftSize),this.smoothedFreq=null,this.lastDetectedTime=0,this.active=!0,this.tick()}stop(){if(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.source){try{this.source.disconnect()}catch{}this.source=null}this.analyser=null,this.buffer=null,this.smoothedFreq=null,this.onPitch=null,this.active=!1}}const De=1.0012,Ne=.45;class Et{constructor(t=Pe){y(this,"resolveContext");y(this,"ctx",null);y(this,"nodes",null);this.resolveContext=t}get isPlaying(){return this.nodes!==null}start(t,n){this.stop();const o=this.resolveContext();this.ctx=o;const r=o.currentTime,e=o.createOscillator();e.type="triangle",e.frequency.setValueAtTime(t,r);const l=o.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(t*De,r);const u=o.createGain();u.gain.setValueAtTime(.65,r);const f=o.createGain();f.gain.setValueAtTime(.22,r);const b=o.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(Math.min(t*3.5,2200),r),b.Q.setValueAtTime(1.2,r);const x=o.createGain();x.gain.setValueAtTime(1e-4,r),x.gain.exponentialRampToValueAtTime(Math.max(.001,n*Ne),r+.12),e.connect(u),l.connect(f),u.connect(b),f.connect(b),b.connect(x),x.connect(o.destination),e.start(r),l.start(r),this.nodes={osc1:e,osc2:l,filter:b,masterGain:x}}updateFrequency(t){if(!this.nodes||!this.ctx)return;const n=this.ctx.currentTime;this.nodes.osc1.frequency.setTargetAtTime(t,n,.03),this.nodes.osc2.frequency.setTargetAtTime(t*De,n,.03),this.nodes.filter.frequency.setTargetAtTime(Math.min(t*3.5,2200),n,.03)}updateVolume(t){if(!this.nodes||!this.ctx)return;const n=this.ctx.currentTime;this.nodes.masterGain.gain.setTargetAtTime(Math.max(1e-4,t*Ne),n,.03)}stop(){if(!this.nodes||!this.ctx){this.nodes=null;return}const t=this.ctx.currentTime,n=this.nodes;this.nodes=null;try{n.masterGain.gain.cancelScheduledValues(t),n.masterGain.gain.setValueAtTime(Math.max(1e-4,n.masterGain.gain.value),t),n.masterGain.gain.exponentialRampToValueAtTime(1e-4,t+.08),setTimeout(()=>{try{n.osc1.stop(),n.osc2.stop(),n.osc1.disconnect(),n.osc2.disconnect()}catch{}},100)}catch{}}}function Mt(s){s.innerHTML=`
    <div class="w-full max-w-2xl mx-auto px-2.5 sm:px-5 py-4 sm:py-8 flex flex-col gap-4 sm:gap-5">
      <header class="flex flex-col gap-3.5 border-b border-ebony-700/80 pb-4">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500/20 to-ebony-800 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
              </svg>
            </div>
            <div>
              <h1 id="app-title" class="text-xl sm:text-2xl font-semibold tracking-tight text-stone-100">Stimmer</h1>
              <p id="instrument-subtitle" class="text-xs text-stone-400">Bratsche &middot; C3 &ndash; G3 &ndash; D4 &ndash; A4</p>
            </div>
          </div>

          <button id="mic-toggle-btn" type="button" aria-pressed="false" class="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-medium text-sm transition-all duration-200 bg-gold-500 hover:bg-gold-400 text-ebony-950 shadow-lg shadow-gold-500/10 active:scale-95">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" x2="12" y1="19" y2="22"></line>
            </svg>
            <span id="mic-btn-text">Mikrofon starten</span>
          </button>
        </div>

        <div class="flex items-center justify-between gap-2">
          <div role="group" aria-label="Instrument wählen" class="grid grid-cols-2 sm:grid-cols-4 w-full rounded-xl bg-ebony-900 p-1 border border-ebony-700/80 gap-1">
            <button id="instrument-viola-btn" type="button" aria-pressed="true" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm">
              Viola <span class="block text-[11px] font-normal opacity-80">(C–G–D–A)</span>
            </button>
            <button id="instrument-violin-btn" type="button" aria-pressed="false" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200">
              Violine <span class="block text-[11px] font-normal opacity-80">(G–D–A–E)</span>
            </button>
            <button id="instrument-cello-btn" type="button" aria-pressed="false" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200">
              Cello <span class="block text-[11px] font-normal opacity-80">(C–G–D–A)</span>
            </button>
            <button id="instrument-voice-btn" type="button" aria-pressed="false" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200">
              Gesang <span class="block text-[11px] font-normal opacity-80">(Chromat.)</span>
            </button>
          </div>
        </div>
      </header>

      <div id="message-banner" role="alert" class="hidden rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200 flex items-start gap-3">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-red-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" x2="12" y1="8" y2="12"></line>
          <line x1="12" x2="12.01" y1="16" y2="16"></line>
        </svg>
        <span id="message-text"></span>
      </div>

      <main class="flex flex-col gap-5">
        <section id="tuner-card" class="relative rounded-2xl bg-ebony-900 border border-ebony-700/80 px-2.5 py-4 sm:p-6 flex flex-col items-center transition-all duration-300">
          <div class="w-full flex items-center justify-between mb-2">
            <span class="text-xs font-medium uppercase tracking-wider text-stone-400">Modus</span>
            <div role="group" aria-label="Stimmmodus" class="inline-flex rounded-xl bg-ebony-950 p-1 border border-ebony-700/70">
              <button id="mode-auto-btn" type="button" aria-pressed="true" class="px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm">
                Auto
              </button>
              <button id="mode-manual-btn" type="button" aria-pressed="false" class="px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all text-stone-400 hover:text-stone-200">
                Manuell
              </button>
            </div>
          </div>

          <div class="w-full max-w-[440px] flex flex-col items-center my-1">
            <svg id="tuner-gauge-svg" role="img" aria-label="Stimmanzeige von -50 bis +50 Cent mit integriertem Notenblatt" viewBox="0 0 300 185" class="w-full h-auto overflow-visible">
              <path d="M 18 165 A 132 132 0 0 1 282 165" fill="none" stroke="#2b2723" stroke-width="12" stroke-linecap="round" />
              <path d="M 133.5 34.0 A 132 132 0 0 1 166.5 34.0" fill="none" stroke="#10b981" stroke-width="12" stroke-linecap="round" opacity="0.85" />
              <g id="gauge-ticks" stroke="#57534e" stroke-width="1.5"></g>
              <text x="14" y="182" fill="#a8a29e" font-size="11" font-weight="500" text-anchor="middle">-50</text>
              <text x="48" y="62" fill="#a8a29e" font-size="10" font-weight="500" text-anchor="middle">-25</text>
              <text x="150" y="18" fill="#10b981" font-size="11" font-weight="700" text-anchor="middle">0</text>
              <text x="252" y="62" fill="#a8a29e" font-size="10" font-weight="500" text-anchor="middle">+25</text>
              <text x="286" y="182" fill="#a8a29e" font-size="11" font-weight="500" text-anchor="middle">+50</text>

              <!-- Embedded Musical Staff inside the semicircular dome -->
              <g id="embedded-staff" transform="translate(81 40) scale(0.86)">
                <rect x="6" y="20" width="148" height="106" rx="12" fill="#0b0a09" fill-opacity="0.55" stroke="#2b2723" stroke-width="1" />
                <g stroke="#57534e" stroke-width="1.2">
                  <line x1="14" y1="46" x2="146" y2="46" />
                  <line x1="14" y1="58" x2="146" y2="58" />
                  <line x1="14" y1="70" x2="146" y2="70" />
                  <line x1="14" y1="82" x2="146" y2="82" />
                  <line x1="14" y1="94" x2="146" y2="94" />
                </g>
                <g id="staff-clef-group"></g>
                <g id="staff-note-group"></g>
              </g>

              <!-- Needle gliding cleanly over the center -->
              <g id="tuner-needle" style="transform: rotate(0deg);">
                <line x1="150" y1="165" x2="150" y2="39" stroke="#e0b86c" stroke-width="3.2" stroke-linecap="round" opacity="0.92" id="needle-line" />
                <circle cx="150" cy="165" r="7.5" fill="#141210" stroke="#e0b86c" stroke-width="3" id="needle-hub" />
              </g>
            </svg>

            <div class="flex items-baseline justify-center gap-2.5 mt-1">
              <div id="note-display" class="text-5xl sm:text-6xl font-bold tracking-tight text-stone-200 leading-none">
                &mdash;
              </div>
              <span id="staff-clef-label" class="text-xs font-medium text-stone-400 px-2 py-0.5 rounded-md bg-ebony-950/80 border border-ebony-800">Altschlüssel</span>
            </div>
          </div>

          <div id="status-badge" aria-live="polite" class="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-ebony-800 text-stone-300 border border-ebony-700 transition-colors duration-200">
            Mikrofon starten &amp; Saite anspielen
          </div>

          <div class="w-full grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-ebony-700/70 text-center">
            <div class="bg-ebony-950/70 rounded-xl p-2.5 border border-ebony-800">
              <div class="text-[11px] uppercase tracking-wider text-stone-400">Abweichung</div>
              <div id="cents-display" class="text-base sm:text-lg font-semibold text-stone-200 mt-0.5 tabular-nums">0 Cent</div>
            </div>
            <div class="bg-ebony-950/70 rounded-xl p-2.5 border border-ebony-800">
              <div class="text-[11px] uppercase tracking-wider text-stone-400">Gemessen</div>
              <div id="freq-display" class="text-base sm:text-lg font-semibold text-stone-200 mt-0.5 tabular-nums">&mdash; Hz</div>
            </div>
            <div class="bg-ebony-950/70 rounded-xl p-2.5 border border-ebony-800">
              <div class="text-[11px] uppercase tracking-wider text-stone-400">Ziel</div>
              <div id="target-freq-display" class="text-base sm:text-lg font-semibold text-gold-400 mt-0.5 tabular-nums">&mdash; Hz</div>
            </div>
          </div>
        </section>

        <section class="rounded-2xl bg-ebony-900 border border-ebony-700/80 p-4 sm:p-5 flex flex-col gap-4">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-semibold text-stone-200">Saiten &amp; Referenzton</h2>
              <p class="text-xs text-stone-400">Tippen zum Wählen (Manuell) oder Ton abspielen</p>
            </div>
            <button id="stop-tone-btn" type="button" class="hidden text-xs font-medium px-3 py-1.5 min-h-[34px] rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition">
              Ton stoppen
            </button>
          </div>

          <div id="strings-grid" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5"></div>

          <div class="flex items-center gap-3 pt-2 border-t border-ebony-700/60">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-stone-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
            <label for="volume-slider" class="text-xs text-stone-400 whitespace-nowrap">Lautstärke</label>
            <input id="volume-slider" type="range" min="0" max="100" value="45" class="w-full" />
            <span id="volume-value" class="text-xs font-medium text-stone-300 w-9 text-right tabular-nums">45%</span>
          </div>
        </section>

        <section class="rounded-2xl bg-ebony-900 border border-ebony-700/80 p-4 sm:p-5 flex flex-col gap-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-semibold text-stone-200">Kammerton (A4)</h2>
              <p class="text-xs text-stone-400">Alle Zielfrequenzen passen sich automatisch an</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button id="a4-minus-btn" type="button" class="w-10 h-10 rounded-xl bg-ebony-800 hover:bg-ebony-700 border border-ebony-700 text-stone-200 font-bold text-lg flex items-center justify-center active:scale-95 transition" aria-label="Kammerton um 1 Hz verringern">&minus;</button>
              <div class="px-3 py-1.5 rounded-xl bg-ebony-950 border border-ebony-700 min-w-[82px] text-center">
                <span id="a4-display" class="text-base font-bold text-gold-400 tabular-nums">${z}</span>
                <span class="text-xs text-stone-400 ml-0.5">Hz</span>
              </div>
              <button id="a4-plus-btn" type="button" class="w-10 h-10 rounded-xl bg-ebony-800 hover:bg-ebony-700 border border-ebony-700 text-stone-200 font-bold text-lg flex items-center justify-center active:scale-95 transition" aria-label="Kammerton um 1 Hz erhöhen">+</button>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <label for="a4-slider" class="visually-hidden">Kammerton A4 Frequenz in Hertz</label>
            <span class="text-[11px] text-stone-400 tabular-nums">${oe}</span>
            <input id="a4-slider" type="range" min="${oe}" max="${ie}" step="1" value="${z}" class="w-full" />
            <span class="text-[11px] text-stone-400 tabular-nums">${ie}</span>
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <span class="text-xs text-stone-400">Schnellwahl:</span>
            <div class="flex items-center gap-2">
              ${st.map(t=>`<button type="button" data-a4="${t}" aria-pressed="${t===z?"true":"false"}" class="a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-ebony-800 border-ebony-700 text-stone-300 hover:border-gold-500/40">${t} Hz</button>`).join("")}
            </div>
          </div>
        </section>
      </main>

      <footer class="w-full text-center py-2 text-xs text-stone-400 flex flex-col gap-1">
        <span>Präzise Tonhöhenerkennung (YIN) &middot; Viola, Violine, Cello &amp; Gesang</span>
        <span id="offline-status" class="text-[11px] text-stone-500">Offline-fähig (PWA)</span>
      </footer>
    </div>
  `}function Lt(s,t={}){const n=t.mic??new Ft,o=t.tone??new Et,r=ct(t.storage),e={instrument:r.instrument,a4Freq:r.a4Freq,mode:r.mode,selectedStringId:L[r.instrument].defaultStringId,activeToneStringId:null,toneVolume:r.toneVolume},l=i=>{const a=s.querySelector(i);if(!a)throw new Error(`Missing required element: ${i}`);return a},u=l("#instrument-subtitle"),f=l("#instrument-viola-btn"),b=l("#instrument-violin-btn"),x=l("#instrument-cello-btn"),g=l("#instrument-voice-btn"),d=l("#mic-toggle-btn"),w=l("#mic-btn-text"),A=l("#message-banner"),v=l("#message-text"),k=l("#mode-auto-btn"),q=l("#mode-manual-btn"),m=l("#tuner-card"),F=l("#tuner-needle"),C=l("#needle-line"),E=l("#needle-hub"),I=l("#note-display"),P=l("#status-badge"),ae=l("#cents-display"),le=l("#freq-display"),U=l("#target-freq-display"),ce=l("#strings-grid"),Q=l("#stop-tone-btn"),G=l("#volume-slider"),de=l("#volume-value"),Be=l("#a4-display"),B=l("#a4-slider"),ue=l("#a4-minus-btn"),me=l("#a4-plus-btn"),fe=Array.from(s.querySelectorAll(".a4-preset-btn")),xe=l("#gauge-ticks"),Re=l("#tuner-gauge-svg"),Oe=l("#staff-clef-group"),He=l("#staff-note-group"),je=l("#staff-clef-label");function R(i,a="#e0b86c"){const c=bt(e.instrument,i);Oe.innerHTML=gt(c),He.innerHTML=ht(i,c,a),je.textContent=se[c],Re.setAttribute("aria-label",i?`Stimmanzeige mit Notenblatt im ${se[c]}: ${i}`:`Stimmanzeige mit Notenblatt im ${se[c]}`)}function _(){dt({instrument:e.instrument,a4Freq:e.a4Freq,mode:e.mode,toneVolume:e.toneVolume},t.storage)}function be(i){v.textContent=i,A.classList.remove("hidden")}function pe(){A.classList.add("hidden")}function Ue(){xe.innerHTML="";for(let i=-50;i<=50;i+=5){const c=(i/50*90-90)*(Math.PI/180),p=i%25===0,h=i===0,S=138,T=h?118:p?122:127,Ke=150+S*Math.cos(c),Qe=165+S*Math.sin(c),Je=150+T*Math.cos(c),et=165+T*Math.sin(c),M=document.createElementNS("http://www.w3.org/2000/svg","line");M.setAttribute("x1",Ke.toFixed(1)),M.setAttribute("y1",Qe.toFixed(1)),M.setAttribute("x2",Je.toFixed(1)),M.setAttribute("y2",et.toFixed(1)),h?(M.setAttribute("stroke","#10b981"),M.setAttribute("stroke-width","2.5")):p&&(M.setAttribute("stroke","#a8a29e"),M.setAttribute("stroke-width","2")),xe.appendChild(M)}}function ge(){const i=L[e.instrument];u.textContent=i.subtitle;const a=[["viola",f],["violin",b],["cello",x],["voice",g]];for(const[c,p]of a){const h=e.instrument===c;p.setAttribute("aria-pressed",String(h)),p.className=h?"px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm":"px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200"}}function W(){const i=e.mode==="auto";k.setAttribute("aria-pressed",String(i)),q.setAttribute("aria-pressed",String(!i)),k.className=i?"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm":"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all text-stone-400 hover:text-stone-200",q.className=i?"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all text-stone-400 hover:text-stone-200":"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm"}function X(){if(e.mode!=="manual")return;const i=$(e.instrument,e.a4Freq).find(a=>a.id===e.selectedStringId);i&&(U.textContent=H(i.freq,2),n.isActive||(I.textContent=i.name,R(i.name,"#e0b86c")))}function D(){const i=$(e.instrument,e.a4Freq);ce.innerHTML="";for(const a of i){const c=e.mode==="manual"&&e.selectedStringId===a.id,p=e.activeToneStringId===a.id,h=document.createElement("div");h.className=`rounded-xl p-3 border transition-all flex flex-col justify-between gap-2.5 ${c?"bg-ebony-800 border-gold-500/70 shadow-md shadow-gold-500/10":"bg-ebony-950/70 border-ebony-800 hover:border-ebony-600"}`;const S=document.createElement("button");S.type="button",S.dataset.selectString=a.id,S.setAttribute("aria-pressed",String(c)),S.className="w-full text-left flex items-baseline justify-between rounded-md",S.innerHTML=`
        <div>
          <span class="text-xl font-bold ${c?"text-gold-300":"text-stone-100"}">${a.name}</span>
          <span class="block text-[11px] text-stone-400">${a.label}</span>
        </div>
        <span class="text-xs font-medium text-stone-400 tabular-nums">${H(a.freq,2)}</span>
      `,S.addEventListener("click",()=>{e.mode="manual",e.selectedStringId=a.id,_(),W(),D(),X()});const T=document.createElement("button");T.type="button",T.dataset.playString=a.id,T.setAttribute("aria-pressed",String(p)),T.setAttribute("aria-label",p?`Referenzton ${a.name} stoppen`:`Referenzton ${a.name} abspielen`),T.className=`w-full py-2 px-2.5 min-h-[38px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95 ${p?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/50":"bg-ebony-800 hover:bg-ebony-700 text-stone-200 border border-ebony-700"}`,T.innerHTML=p?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg> Stopp':'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg> Ton',T.addEventListener("click",()=>We(a.id)),h.appendChild(S),h.appendChild(T),ce.appendChild(h)}Q.classList.toggle("hidden",e.activeToneStringId===null)}function J(){o.stop(),e.activeToneStringId=null,D()}function We(i){if(e.activeToneStringId===i){J();return}const a=$(e.instrument,e.a4Freq).find(c=>c.id===i);if(a)try{pe(),o.start(a.freq,e.toneVolume),e.activeToneStringId=i,D()}catch(c){const p=c instanceof Error?c.message:String(c);be(`Fehler beim Erzeugen des Referenztons: ${p}`)}}function Y(i){if(e.instrument===i)return;e.instrument=i;const a=L[i].strings;a.some(p=>p.id===e.selectedStringId)||(e.selectedStringId=L[i].defaultStringId),e.activeToneStringId&&!a.some(p=>p.id===e.activeToneStringId)&&J();const c=L[i];n.updateRange({minFreq:c.minFreq,maxFreq:c.maxFreq}),_(),ge(),D(),n.isActive?X():N("Mikrofon starten & Saite anspielen")}function O(i){const a=Ge(i);e.a4Freq=a,Be.textContent=String(a),B.value=String(a),te(B);for(const c of fe){const h=Number.parseInt(c.dataset.a4??"0",10)===a;c.setAttribute("aria-pressed",String(h)),c.className=h?"a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-gold-500/20 border-gold-500/50 text-gold-300":"a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-ebony-800 border-ebony-700 text-stone-300 hover:border-gold-500/40"}if(e.activeToneStringId){const c=$(e.instrument,e.a4Freq).find(p=>p.id===e.activeToneStringId);c&&o.updateFrequency(c.freq)}_(),D(),X()}function ee(){const i=n.isActive;d.setAttribute("aria-pressed",String(i)),i?(d.className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-medium text-sm transition-all duration-200 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 active:scale-95",w.textContent="Stoppen"):(d.className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-medium text-sm transition-all duration-200 bg-gold-500 hover:bg-gold-400 text-ebony-950 shadow-lg shadow-gold-500/10 active:scale-95",w.textContent="Mikrofon starten")}function N(i){if(m.classList.remove("border-emerald-500/50","glow-emerald"),m.classList.add("border-ebony-700/80"),F.style.transform="rotate(0deg)",C.setAttribute("stroke","#e0b86c"),E.setAttribute("stroke","#e0b86c"),I.className="text-5xl sm:text-6xl font-bold tracking-tight text-stone-300 leading-none transition-colors",e.mode==="manual"){const a=$(e.instrument,e.a4Freq).find(c=>c.id===e.selectedStringId);I.textContent=a?a.name:"—",U.textContent=a?H(a.freq,2):"— Hz",R(a?a.name:null,"#e0b86c")}else I.textContent="—",U.textContent="— Hz",R(null,"#e0b86c");ae.textContent="0 Cent",le.textContent="— Hz",P.className="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-ebony-800 text-stone-300 border border-ebony-700 transition-colors",P.textContent=i}function Xe(i){const a=e.mode==="auto"?it(i,e.instrument,e.a4Freq):$(e.instrument,e.a4Freq).find(S=>S.id===e.selectedStringId);if(!a)return;const c=lt(i,a);if(F.style.transform=`rotate(${c.needleAngleDeg.toFixed(1)}deg)`,I.textContent=a.name,ae.textContent=rt(c.cents),le.textContent=H(i,1),U.textContent=H(a.freq,2),P.textContent=c.statusLabel,c.status==="in-tune"){m.classList.add("border-emerald-500/50","glow-emerald"),m.classList.remove("border-ebony-700/80"),C.setAttribute("stroke","#10b981"),E.setAttribute("stroke","#10b981"),R(a.name,"#10b981"),I.className="text-5xl sm:text-6xl font-bold tracking-tight text-emerald-400 leading-none transition-colors",P.className="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 transition-colors";return}m.classList.remove("border-emerald-500/50","glow-emerald"),m.classList.add("border-ebony-700/80");const p=c.severity==="far",h=p?"#f87171":"#f59e0b";C.setAttribute("stroke",h),E.setAttribute("stroke",h),R(a.name,h),I.className=`text-5xl sm:text-6xl font-bold tracking-tight ${p?"text-red-400":"text-amber-400"} leading-none transition-colors`,P.className=`mt-2 px-4 py-1.5 rounded-full text-sm font-semibold ${p?"bg-red-500/15 text-red-300 border-red-500/40":"bg-amber-500/15 text-amber-300 border-amber-500/40"} border transition-colors`}async function Ye(){if(n.isActive){n.stop(),ee(),N("Mikrofon starten & Saite anspielen");return}pe();const i=L[e.instrument];try{await n.start({minFreq:i.minFreq,maxFreq:i.maxFreq},a=>{a!==null?Xe(a):N("Saite anspielen...")}),ee(),N("Saite anspielen...")}catch(a){let c="Mikrofonzugriff fehlgeschlagen.";a instanceof Error&&(a.name==="NotAllowedError"||a.name==="PermissionDeniedError"?c="Mikrofonzugriff wurde verweigert. Bitte erlaube den Zugriff in den Browser-Einstellungen, um das Stimmgerät zu nutzen.":a.name==="NotFoundError"?c="Es wurde kein Mikrofon gefunden.":a.message&&(c=a.message)),be(c),n.stop(),ee(),N("Mikrofon starten & Saite anspielen")}}function te(i){const a=Number(i.min)||0,c=Number(i.max)||100,p=Number(i.value)||0,h=c>a?(p-a)/(c-a)*100:0;i.style.setProperty("--progress",`${h}%`)}const he=()=>Y("viola"),ve=()=>Y("violin"),ye=()=>Y("cello"),we=()=>Y("voice"),Ae=()=>void Ye(),ke=()=>{e.mode="auto",_(),W(),D(),n.isActive||N("Mikrofon starten & Saite anspielen")},Se=()=>{e.mode="manual",_(),W(),D(),X()},Ce=()=>J(),Te=()=>{const i=Number.parseInt(G.value,10);e.toneVolume=i/100,de.textContent=`${i}%`,te(G),o.updateVolume(e.toneVolume),_()},Fe=()=>O(Number.parseInt(B.value,10)),Ee=()=>O(e.a4Freq-1),Me=()=>O(e.a4Freq+1);f.addEventListener("click",he),b.addEventListener("click",ve),x.addEventListener("click",ye),g.addEventListener("click",we),d.addEventListener("click",Ae),k.addEventListener("click",ke),q.addEventListener("click",Se),Q.addEventListener("click",Ce),G.addEventListener("input",Te),B.addEventListener("input",Fe),ue.addEventListener("click",Ee),me.addEventListener("click",Me);const Ze=fe.map(i=>{const a=()=>O(Number.parseInt(i.dataset.a4??String(z),10));return i.addEventListener("click",a),{btn:i,handler:a}}),Le=Math.round(e.toneVolume*100);return G.value=String(Le),de.textContent=`${Le}%`,te(G),Ue(),ge(),W(),O(e.a4Freq),N("Mikrofon starten & Saite anspielen"),{destroy(){n.stop(),o.stop(),f.removeEventListener("click",he),b.removeEventListener("click",ve),x.removeEventListener("click",ye),g.removeEventListener("click",we),d.removeEventListener("click",Ae),k.removeEventListener("click",ke),q.removeEventListener("click",Se),Q.removeEventListener("click",Ce),G.removeEventListener("input",Te),B.removeEventListener("input",Fe),ue.removeEventListener("click",Ee),me.removeEventListener("click",Me);for(const{btn:i,handler:a}of Ze)i.removeEventListener("click",a)}}}const qt="modulepreload",It=function(s,t){return new URL(s,t).href},$e={},Dt=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let l=function(x){return Promise.all(x.map(g=>Promise.resolve(g).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const u=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),b=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=l(n.map(x=>{if(x=It(x,o),x in $e)return;$e[x]=!0;const g=x.endsWith(".css"),d=g?'[rel="stylesheet"]':"";if(!!o)for(let v=u.length-1;v>=0;v--){const k=u[v];if(k.href===x&&(!g||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${d}`))return;const A=document.createElement("link");if(A.rel=g?"stylesheet":qt,g||(A.as="script"),A.crossOrigin="",A.href=x,b&&A.setAttribute("nonce",b),document.head.appendChild(A),g)return new Promise((v,k)=>{A.addEventListener("load",v),A.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${x}`)))})}))}function e(l){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=l,window.dispatchEvent(u),!u.defaultPrevented)throw l}return r.then(l=>{for(const u of l||[])u.status==="rejected"&&e(u.reason);return t().catch(e)})};function Nt(s={}){const{immediate:t=!1,onNeedReload:n,onNeedRefresh:o,onOfflineReady:r,onRegistered:e,onRegisteredSW:l,onRegisterError:u}=s;let f,b;const x=async(d=!0)=>{await b};async function g(){if("serviceWorker"in navigator){if(f=await Dt(async()=>{const{Workbox:d}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:d}},[],import.meta.url).then(({Workbox:d})=>new d("./sw.js",{scope:"./",type:"classic"})).catch(d=>{u==null||u(d)}),!f)return;f.addEventListener("activated",d=>{(d.isUpdate||d.isExternal)&&(n?n():window.location.reload())}),f.addEventListener("installed",d=>{d.isUpdate||r==null||r()}),f.register({immediate:t}).then(d=>{l?l("./sw.js",d):e==null||e(d)}).catch(d=>{u==null||u(d)})}}return b=g(),x}function $t(s){const t=o=>{s&&(navigator.onLine?o?s.textContent="Offline bereit (PWA)":s.textContent="Offline-fähig (PWA)":s.textContent="Offline-Modus aktiv")};let n=!1;window.addEventListener("online",()=>t(n)),window.addEventListener("offline",()=>t(n)),t(n),Nt({immediate:!0,onOfflineReady(){n=!0,t(n)}})}const Z=document.getElementById("app");Z&&(Mt(Z),Lt(Z),$t(Z.querySelector("#offline-status")));

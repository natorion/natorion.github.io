var Je=Object.defineProperty;var et=(s,t,n)=>t in s?Je(s,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):s[t]=n;var y=(s,t,n)=>et(s,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const e of r)if(e.type==="childList")for(const l of e.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const e={};return r.integrity&&(e.integrity=r.integrity),r.referrerPolicy&&(e.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?e.credentials="include":r.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function o(r){if(r.ep)return;r.ep=!0;const e=n(r);fetch(r.href,e)}})();const ne=430,se=450,Ne=440,tt=[440,442,443],q={viola:{id:"viola",name:"Viola",subtitle:"Bratsche · C3 – G3 – D4 – A4",defaultStringId:"A4",minFreq:95,maxFreq:650,strings:[{id:"C3",name:"C3",label:"C-Saite",semitonesFromA4:-21},{id:"G3",name:"G3",label:"G-Saite",semitonesFromA4:-14},{id:"D4",name:"D4",label:"D-Saite",semitonesFromA4:-7},{id:"A4",name:"A4",label:"A-Saite",semitonesFromA4:0}]},violin:{id:"violin",name:"Violine",subtitle:"Geige · G3 – D4 – A4 – E5",defaultStringId:"A4",minFreq:145,maxFreq:900,strings:[{id:"G3",name:"G3",label:"G-Saite",semitonesFromA4:-14},{id:"D4",name:"D4",label:"D-Saite",semitonesFromA4:-7},{id:"A4",name:"A4",label:"A-Saite",semitonesFromA4:0},{id:"E5",name:"E5",label:"E-Saite",semitonesFromA4:7}]},voice:{id:"voice",name:"Gesang",subtitle:"Gesangsstimme · Chromatisch (E2 – C6)",defaultStringId:"A4",minFreq:75,maxFreq:1100,chromatic:!0,strings:[{id:"C4",name:"C4",label:"C-Referenz",semitonesFromA4:-9},{id:"E4",name:"E4",label:"E-Referenz",semitonesFromA4:-5},{id:"G4",name:"G4",label:"G-Referenz",semitonesFromA4:-2},{id:"A4",name:"A4",label:"A-Referenz",semitonesFromA4:0}]}},nt=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function $e(s){return Number.isFinite(s)?Math.max(ne,Math.min(se,Math.round(s))):Ne}function De(s,t){return t*Math.pow(2,s/12)}function $(s,t){return q[s].strings.map(n=>({...n,freq:De(n.semitonesFromA4,t)}))}function oe(s,t){return 1200*Math.log2(s/t)}function st(s,t,n){if(q[t].chromatic){const d=Math.round(12*Math.log2(s/n)),m=69+d,b=(m%12+12)%12,x=Math.floor(m/12)-1,g=`${nt[b]}${x}`;return{id:g,name:g,label:"Gesangston",semitonesFromA4:d,freq:De(d,n)}}const r=$(t,n);let e=r[0],l=1/0;for(const d of r){const m=Math.abs(oe(s,d.freq));m<l&&(l=m,e=d)}return e}function R(s,t=2){return`${s.toFixed(t).replace(".",",")} Hz`}function ot(s){const t=Math.round(s),n=Object.is(t,-0)?0:t;return`${n>0?"+":""}${n} Cent`}const it=4,Fe=15,ee=50,_e="stimmer:settings",G={instrument:"viola",a4Freq:Ne,mode:"auto",toneVolume:.45};function rt(s,t,n=it){const o=oe(s,t.freq),r=Math.max(-ee,Math.min(ee,o)),e=r/ee*90;return Math.abs(o)<=n?{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"in-tune",severity:"ok",statusLabel:"Perfekt gestimmt!"}:o<0?{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"flat",severity:o<-Fe?"far":"near",statusLabel:"Zu tief (höher stimmen)"}:{target:t,cents:o,clampedCents:r,needleAngleDeg:e,status:"sharp",severity:o>Fe?"far":"near",statusLabel:"Zu hoch (tiefer stimmen)"}}function at(s){try{const t=s??globalThis.localStorage,n=t==null?void 0:t.getItem(_e);if(!n)return{...G};const o=JSON.parse(n),r=typeof o.instrument=="string"&&o.instrument in q?o.instrument:G.instrument,e=typeof o.a4Freq=="number"?$e(o.a4Freq):G.a4Freq,l=o.mode==="auto"||o.mode==="manual"?o.mode:G.mode,d=typeof o.toneVolume=="number"&&Number.isFinite(o.toneVolume)?Math.max(0,Math.min(1,o.toneVolume)):G.toneVolume;return{instrument:r,a4Freq:e,mode:l,toneVolume:d}}catch{return{...G}}}function lt(s,t){try{const n=t??globalThis.localStorage;n==null||n.setItem(_e,JSON.stringify(s))}catch{}}const te={alto:"Altschlüssel",treble:"Violinschlüssel",bass:"Bassschlüssel"},X={C:0,D:1,E:2,F:3,G:4,A:5,B:6},ct={alto:21+X.F,treble:28+X.E,bass:14+X.G},dt=94,ut=6;function Ge(s){if(!s)return null;const t=/^([A-G])(#)?(\d)$/.exec(s.trim());return t?{letter:t[1],accidental:t[2]?"#":null,octave:Number.parseInt(t[3],10)}:null}function mt(s){return s.octave*7+X[s.letter]}function ft(s,t){if(s==="viola")return"alto";if(s==="violin")return"treble";const n=Ge(t);return n&&n.octave<4?"bass":"treble"}function xt(s,t){const n=Ge(s);if(!n)return null;const o=mt(n)-ct[t],r=[];if(o<=-2)for(let e=-2;e>=o;e-=2)r.push(e);else if(o>=10)for(let e=10;e<=o;e+=2)r.push(e);return{step:o,ledgerLines:r,accidental:n.accidental}}function Me(s){return dt-s*ut}function bt(s){return s==="alto"?`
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
  `}function pt(s,t,n){if(!s)return"";const o=xt(s,t);if(!o)return"";const r=Me(o.step),e=108,l=o.ledgerLines.map(g=>{const u=Me(g);return`<line x1="${e-14}" y1="${u}" x2="${e+14}" y2="${u}" stroke="#78716c" stroke-width="1.5" />`}).join(""),d=o.accidental?`<text x="${e-20}" y="${r+5}" fill="${n}" font-size="16" font-weight="700" text-anchor="middle">♯</text>`:"",m=o.step<4,b=m?e+6.5:e-6.5,x=m?r-30:r+30;return`
    ${l}
    ${d}
    <line x1="${b}" y1="${r}" x2="${b}" y2="${x}" stroke="${n}" stroke-width="2" stroke-linecap="round" />
    <ellipse cx="${e}" cy="${r}" rx="7.2" ry="5.2" transform="rotate(-18 ${e} ${r})" fill="${n}" />
  `}const gt=95,ht=900,vt=.012,yt=.14;function wt(s,t,n={}){const o=n.minFreq??gt,r=n.maxFreq??ht,e=n.rmsThreshold??vt,l=n.yinThreshold??yt,d=s.length,m=Math.floor(d/2);if(m<2)return-1;let b=0;for(let f=0;f<d;f++){const C=s[f];b+=C*C}if(Math.sqrt(b/d)<e)return-1;const g=Math.max(1,Math.floor(t/r)),u=Math.min(m-1,Math.ceil(t/o));if(g>=u)return-1;const w=new Float32Array(u+1);for(let f=1;f<=u;f++){let C=0;for(let E=0;E<m;E++){const k=s[E]-s[E+f];C+=k*k}w[f]=C}w[0]=1;let A=0;for(let f=1;f<=u;f++)A+=w[f],w[f]=A>0?w[f]*f/A:1;let h=-1;for(let f=g;f<=u;f++)if(w[f]<l){for(;f+1<=u&&w[f+1]<w[f];)f++;h=f;break}if(h===-1)return-1;let S=h;if(h>0&&h<u){const f=w[h-1],C=w[h],E=w[h+1],k=2*(2*C-E-f);k!==0&&(S=h+(E-f)/k)}const M=t/S;return M<o||M>r?-1:M}function At(s,t,n=.22,o=80){return s===null||Math.abs(oe(t,s))>o?t:s*(1-n)+t*n}let O=null;function Ve(){if(!O){const s=window.AudioContext??window.webkitAudioContext;O=new s}return O.state==="suspended"&&O.resume(),O}const kt=4096,St=900;class Tt{constructor(t=Ve){y(this,"resolveContext");y(this,"ctx",null);y(this,"stream",null);y(this,"source",null);y(this,"analyser",null);y(this,"buffer",null);y(this,"rafId",null);y(this,"smoothedFreq",null);y(this,"lastDetectedTime",0);y(this,"range",{minFreq:95,maxFreq:650});y(this,"onPitch",null);y(this,"active",!1);y(this,"tick",()=>{var o,r;if(!this.active||!this.analyser||!this.buffer||!this.ctx)return;this.analyser.getFloatTimeDomainData(this.buffer);const t=wt(this.buffer,this.ctx.sampleRate,this.range),n=performance.now();t>0?(this.lastDetectedTime=n,this.smoothedFreq=At(this.smoothedFreq,t),(o=this.onPitch)==null||o.call(this,this.smoothedFreq)):n-this.lastDetectedTime>St&&(this.smoothedFreq=null,(r=this.onPitch)==null||r.call(this,null)),this.rafId=requestAnimationFrame(this.tick)});this.resolveContext=t}get isActive(){return this.active}updateRange(t){this.range=t,this.smoothedFreq=null}async start(t,n){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("Dein Browser unterstützt keinen Mikrofonzugriff (getUserMedia).");this.range=t,this.onPitch=n,this.ctx=this.resolveContext(),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,autoGainControl:!1,noiseSuppression:!1}}),this.source=this.ctx.createMediaStreamSource(this.stream),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=kt,this.analyser.smoothingTimeConstant=0,this.source.connect(this.analyser),this.buffer=new Float32Array(this.analyser.fftSize),this.smoothedFreq=null,this.lastDetectedTime=0,this.active=!0,this.tick()}stop(){if(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.source){try{this.source.disconnect()}catch{}this.source=null}this.analyser=null,this.buffer=null,this.smoothedFreq=null,this.onPitch=null,this.active=!1}}const Le=1.0012,qe=.45;class Ct{constructor(t=Ve){y(this,"resolveContext");y(this,"ctx",null);y(this,"nodes",null);this.resolveContext=t}get isPlaying(){return this.nodes!==null}start(t,n){this.stop();const o=this.resolveContext();this.ctx=o;const r=o.currentTime,e=o.createOscillator();e.type="triangle",e.frequency.setValueAtTime(t,r);const l=o.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(t*Le,r);const d=o.createGain();d.gain.setValueAtTime(.65,r);const m=o.createGain();m.gain.setValueAtTime(.22,r);const b=o.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(Math.min(t*3.5,2200),r),b.Q.setValueAtTime(1.2,r);const x=o.createGain();x.gain.setValueAtTime(1e-4,r),x.gain.exponentialRampToValueAtTime(Math.max(.001,n*qe),r+.12),e.connect(d),l.connect(m),d.connect(b),m.connect(b),b.connect(x),x.connect(o.destination),e.start(r),l.start(r),this.nodes={osc1:e,osc2:l,filter:b,masterGain:x}}updateFrequency(t){if(!this.nodes||!this.ctx)return;const n=this.ctx.currentTime;this.nodes.osc1.frequency.setTargetAtTime(t,n,.03),this.nodes.osc2.frequency.setTargetAtTime(t*Le,n,.03),this.nodes.filter.frequency.setTargetAtTime(Math.min(t*3.5,2200),n,.03)}updateVolume(t){if(!this.nodes||!this.ctx)return;const n=this.ctx.currentTime;this.nodes.masterGain.gain.setTargetAtTime(Math.max(1e-4,t*qe),n,.03)}stop(){if(!this.nodes||!this.ctx){this.nodes=null;return}const t=this.ctx.currentTime,n=this.nodes;this.nodes=null;try{n.masterGain.gain.cancelScheduledValues(t),n.masterGain.gain.setValueAtTime(Math.max(1e-4,n.masterGain.gain.value),t),n.masterGain.gain.exponentialRampToValueAtTime(1e-4,t+.08),setTimeout(()=>{try{n.osc1.stop(),n.osc2.stop(),n.osc1.disconnect(),n.osc2.disconnect()}catch{}},100)}catch{}}}function Et(s){s.innerHTML=`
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
          <div role="group" aria-label="Instrument wählen" class="grid grid-cols-3 w-full rounded-xl bg-ebony-900 p-1 border border-ebony-700/80 gap-1">
            <button id="instrument-viola-btn" type="button" aria-pressed="true" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm">
              Viola <span class="block sm:inline text-[11px] font-normal opacity-80">(C–G–D–A)</span>
            </button>
            <button id="instrument-violin-btn" type="button" aria-pressed="false" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200">
              Violine <span class="block sm:inline text-[11px] font-normal opacity-80">(G–D–A–E)</span>
            </button>
            <button id="instrument-voice-btn" type="button" aria-pressed="false" class="px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200">
              Gesang <span class="block sm:inline text-[11px] font-normal opacity-80">(Chromat.)</span>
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
                <span id="a4-display" class="text-base font-bold text-gold-400 tabular-nums">440</span>
                <span class="text-xs text-stone-400 ml-0.5">Hz</span>
              </div>
              <button id="a4-plus-btn" type="button" class="w-10 h-10 rounded-xl bg-ebony-800 hover:bg-ebony-700 border border-ebony-700 text-stone-200 font-bold text-lg flex items-center justify-center active:scale-95 transition" aria-label="Kammerton um 1 Hz erhöhen">+</button>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <label for="a4-slider" class="visually-hidden">Kammerton A4 Frequenz in Hertz</label>
            <span class="text-[11px] text-stone-400 tabular-nums">${ne}</span>
            <input id="a4-slider" type="range" min="${ne}" max="${se}" step="1" value="440" class="w-full" />
            <span class="text-[11px] text-stone-400 tabular-nums">${se}</span>
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <span class="text-xs text-stone-400">Schnellwahl:</span>
            <div class="flex items-center gap-2">
              ${tt.map(t=>`<button type="button" data-a4="${t}" aria-pressed="${t===440?"true":"false"}" class="a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-ebony-800 border-ebony-700 text-stone-300 hover:border-gold-500/40">${t} Hz</button>`).join("")}
            </div>
          </div>
        </section>
      </main>

      <footer class="w-full text-center py-2 text-xs text-stone-400 flex flex-col gap-1">
        <span>Präzise Tonhöhenerkennung (YIN) &middot; Viola, Violine &amp; Gesang</span>
        <span id="offline-status" class="text-[11px] text-stone-500">Offline-fähig (PWA)</span>
      </footer>
    </div>
  `}function Ft(s,t={}){const n=t.mic??new Tt,o=t.tone??new Ct,r=at(t.storage),e={instrument:r.instrument,a4Freq:r.a4Freq,mode:r.mode,selectedStringId:q[r.instrument].defaultStringId,activeToneStringId:null,toneVolume:r.toneVolume},l=i=>{const a=s.querySelector(i);if(!a)throw new Error(`Missing required element: ${i}`);return a},d=l("#instrument-subtitle"),m=l("#instrument-viola-btn"),b=l("#instrument-violin-btn"),x=l("#instrument-voice-btn"),g=l("#mic-toggle-btn"),u=l("#mic-btn-text"),w=l("#message-banner"),A=l("#message-text"),h=l("#mode-auto-btn"),S=l("#mode-manual-btn"),M=l("#tuner-card"),f=l("#tuner-needle"),C=l("#needle-line"),E=l("#needle-hub"),k=l("#note-display"),V=l("#status-badge"),ie=l("#cents-display"),re=l("#freq-display"),H=l("#target-freq-display"),ae=l("#strings-grid"),Y=l("#stop-tone-btn"),D=l("#volume-slider"),le=l("#volume-value"),ze=l("#a4-display"),z=l("#a4-slider"),ce=l("#a4-minus-btn"),de=l("#a4-plus-btn"),ue=Array.from(s.querySelectorAll(".a4-preset-btn")),me=l("#gauge-ticks"),Pe=l("#tuner-gauge-svg"),Be=l("#staff-clef-group"),Re=l("#staff-note-group"),Oe=l("#staff-clef-label");function P(i,a="#e0b86c"){const c=ft(e.instrument,i);Be.innerHTML=bt(c),Re.innerHTML=pt(i,c,a),Oe.textContent=te[c],Pe.setAttribute("aria-label",i?`Stimmanzeige mit Notenblatt im ${te[c]}: ${i}`:`Stimmanzeige mit Notenblatt im ${te[c]}`)}function _(){lt({instrument:e.instrument,a4Freq:e.a4Freq,mode:e.mode,toneVolume:e.toneVolume},t.storage)}function fe(i){A.textContent=i,w.classList.remove("hidden")}function xe(){w.classList.add("hidden")}function He(){me.innerHTML="";for(let i=-50;i<=50;i+=5){const c=(i/50*90-90)*(Math.PI/180),p=i%25===0,v=i===0,T=138,F=v?118:p?122:127,Ye=150+T*Math.cos(c),Ze=165+T*Math.sin(c),Ke=150+F*Math.cos(c),Qe=165+F*Math.sin(c),L=document.createElementNS("http://www.w3.org/2000/svg","line");L.setAttribute("x1",Ye.toFixed(1)),L.setAttribute("y1",Ze.toFixed(1)),L.setAttribute("x2",Ke.toFixed(1)),L.setAttribute("y2",Qe.toFixed(1)),v?(L.setAttribute("stroke","#10b981"),L.setAttribute("stroke-width","2.5")):p&&(L.setAttribute("stroke","#a8a29e"),L.setAttribute("stroke-width","2")),me.appendChild(L)}}function be(){const i=q[e.instrument];d.textContent=i.subtitle;const a=[["viola",m],["violin",b],["voice",x]];for(const[c,p]of a){const v=e.instrument===c;p.setAttribute("aria-pressed",String(v)),p.className=v?"px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm":"px-2 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-all text-stone-400 hover:text-stone-200"}}function j(){const i=e.mode==="auto";h.setAttribute("aria-pressed",String(i)),S.setAttribute("aria-pressed",String(!i)),h.className=i?"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm":"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all text-stone-400 hover:text-stone-200",S.className=i?"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all text-stone-400 hover:text-stone-200":"px-3.5 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all bg-ebony-700 text-gold-300 shadow-sm"}function U(){if(e.mode!=="manual")return;const i=$(e.instrument,e.a4Freq).find(a=>a.id===e.selectedStringId);i&&(H.textContent=R(i.freq,2),n.isActive||(k.textContent=i.name,P(i.name,"#e0b86c")))}function I(){const i=$(e.instrument,e.a4Freq);ae.innerHTML="";for(const a of i){const c=e.mode==="manual"&&e.selectedStringId===a.id,p=e.activeToneStringId===a.id,v=document.createElement("div");v.className=`rounded-xl p-3 border transition-all flex flex-col justify-between gap-2.5 ${c?"bg-ebony-800 border-gold-500/70 shadow-md shadow-gold-500/10":"bg-ebony-950/70 border-ebony-800 hover:border-ebony-600"}`;const T=document.createElement("button");T.type="button",T.dataset.selectString=a.id,T.setAttribute("aria-pressed",String(c)),T.className="w-full text-left flex items-baseline justify-between rounded-md",T.innerHTML=`
        <div>
          <span class="text-xl font-bold ${c?"text-gold-300":"text-stone-100"}">${a.name}</span>
          <span class="block text-[11px] text-stone-400">${a.label}</span>
        </div>
        <span class="text-xs font-medium text-stone-400 tabular-nums">${R(a.freq,2)}</span>
      `,T.addEventListener("click",()=>{e.mode="manual",e.selectedStringId=a.id,_(),j(),I(),U()});const F=document.createElement("button");F.type="button",F.dataset.playString=a.id,F.setAttribute("aria-pressed",String(p)),F.setAttribute("aria-label",p?`Referenzton ${a.name} stoppen`:`Referenzton ${a.name} abspielen`),F.className=`w-full py-2 px-2.5 min-h-[38px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95 ${p?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/50":"bg-ebony-800 hover:bg-ebony-700 text-stone-200 border border-ebony-700"}`,F.innerHTML=p?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg> Stopp':'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg> Ton',F.addEventListener("click",()=>je(a.id)),v.appendChild(T),v.appendChild(F),ae.appendChild(v)}Y.classList.toggle("hidden",e.activeToneStringId===null)}function Z(){o.stop(),e.activeToneStringId=null,I()}function je(i){if(e.activeToneStringId===i){Z();return}const a=$(e.instrument,e.a4Freq).find(c=>c.id===i);if(a)try{xe(),o.start(a.freq,e.toneVolume),e.activeToneStringId=i,I()}catch(c){const p=c instanceof Error?c.message:String(c);fe(`Fehler beim Erzeugen des Referenztons: ${p}`)}}function K(i){if(e.instrument===i)return;e.instrument=i;const a=q[i].strings;a.some(p=>p.id===e.selectedStringId)||(e.selectedStringId=q[i].defaultStringId),e.activeToneStringId&&!a.some(p=>p.id===e.activeToneStringId)&&Z();const c=q[i];n.updateRange({minFreq:c.minFreq,maxFreq:c.maxFreq}),_(),be(),I(),n.isActive?U():N("Mikrofon starten & Saite anspielen")}function B(i){const a=$e(i);e.a4Freq=a,ze.textContent=String(a),z.value=String(a),J(z);for(const c of ue){const v=Number.parseInt(c.dataset.a4??"0",10)===a;c.setAttribute("aria-pressed",String(v)),c.className=v?"a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-gold-500/20 border-gold-500/50 text-gold-300":"a4-preset-btn px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold border transition bg-ebony-800 border-ebony-700 text-stone-300 hover:border-gold-500/40"}if(e.activeToneStringId){const c=$(e.instrument,e.a4Freq).find(p=>p.id===e.activeToneStringId);c&&o.updateFrequency(c.freq)}_(),I(),U()}function Q(){const i=n.isActive;g.setAttribute("aria-pressed",String(i)),i?(g.className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-medium text-sm transition-all duration-200 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 active:scale-95",u.textContent="Stoppen"):(g.className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-medium text-sm transition-all duration-200 bg-gold-500 hover:bg-gold-400 text-ebony-950 shadow-lg shadow-gold-500/10 active:scale-95",u.textContent="Mikrofon starten")}function N(i){if(M.classList.remove("border-emerald-500/50","glow-emerald"),M.classList.add("border-ebony-700/80"),f.style.transform="rotate(0deg)",C.setAttribute("stroke","#e0b86c"),E.setAttribute("stroke","#e0b86c"),k.className="text-5xl sm:text-6xl font-bold tracking-tight text-stone-300 leading-none transition-colors",e.mode==="manual"){const a=$(e.instrument,e.a4Freq).find(c=>c.id===e.selectedStringId);k.textContent=a?a.name:"—",H.textContent=a?R(a.freq,2):"— Hz",P(a?a.name:null,"#e0b86c")}else k.textContent="—",H.textContent="— Hz",P(null,"#e0b86c");ie.textContent="0 Cent",re.textContent="— Hz",V.className="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-ebony-800 text-stone-300 border border-ebony-700 transition-colors",V.textContent=i}function Ue(i){const a=e.mode==="auto"?st(i,e.instrument,e.a4Freq):$(e.instrument,e.a4Freq).find(T=>T.id===e.selectedStringId);if(!a)return;const c=rt(i,a);if(f.style.transform=`rotate(${c.needleAngleDeg.toFixed(1)}deg)`,k.textContent=a.name,ie.textContent=ot(c.cents),re.textContent=R(i,1),H.textContent=R(a.freq,2),V.textContent=c.statusLabel,c.status==="in-tune"){M.classList.add("border-emerald-500/50","glow-emerald"),M.classList.remove("border-ebony-700/80"),C.setAttribute("stroke","#10b981"),E.setAttribute("stroke","#10b981"),P(a.name,"#10b981"),k.className="text-5xl sm:text-6xl font-bold tracking-tight text-emerald-400 leading-none transition-colors",V.className="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 transition-colors";return}M.classList.remove("border-emerald-500/50","glow-emerald"),M.classList.add("border-ebony-700/80");const p=c.severity==="far",v=p?"#f87171":"#f59e0b";C.setAttribute("stroke",v),E.setAttribute("stroke",v),P(a.name,v),k.className=`text-5xl sm:text-6xl font-bold tracking-tight ${p?"text-red-400":"text-amber-400"} leading-none transition-colors`,V.className=`mt-2 px-4 py-1.5 rounded-full text-sm font-semibold ${p?"bg-red-500/15 text-red-300 border-red-500/40":"bg-amber-500/15 text-amber-300 border-amber-500/40"} border transition-colors`}async function We(){if(n.isActive){n.stop(),Q(),N("Mikrofon starten & Saite anspielen");return}xe();const i=q[e.instrument];try{await n.start({minFreq:i.minFreq,maxFreq:i.maxFreq},a=>{a!==null?Ue(a):N("Saite anspielen...")}),Q(),N("Saite anspielen...")}catch(a){let c="Mikrofonzugriff fehlgeschlagen.";a instanceof Error&&(a.name==="NotAllowedError"||a.name==="PermissionDeniedError"?c="Mikrofonzugriff wurde verweigert. Bitte erlaube den Zugriff in den Browser-Einstellungen, um das Stimmgerät zu nutzen.":a.name==="NotFoundError"?c="Es wurde kein Mikrofon gefunden.":a.message&&(c=a.message)),fe(c),n.stop(),Q(),N("Mikrofon starten & Saite anspielen")}}function J(i){const a=Number(i.min)||0,c=Number(i.max)||100,p=Number(i.value)||0,v=c>a?(p-a)/(c-a)*100:0;i.style.setProperty("--progress",`${v}%`)}const pe=()=>K("viola"),ge=()=>K("violin"),he=()=>K("voice"),ve=()=>void We(),ye=()=>{e.mode="auto",_(),j(),I(),n.isActive||N("Mikrofon starten & Saite anspielen")},we=()=>{e.mode="manual",_(),j(),I(),U()},Ae=()=>Z(),ke=()=>{const i=Number.parseInt(D.value,10);e.toneVolume=i/100,le.textContent=`${i}%`,J(D),o.updateVolume(e.toneVolume),_()},Se=()=>B(Number.parseInt(z.value,10)),Te=()=>B(e.a4Freq-1),Ce=()=>B(e.a4Freq+1);m.addEventListener("click",pe),b.addEventListener("click",ge),x.addEventListener("click",he),g.addEventListener("click",ve),h.addEventListener("click",ye),S.addEventListener("click",we),Y.addEventListener("click",Ae),D.addEventListener("input",ke),z.addEventListener("input",Se),ce.addEventListener("click",Te),de.addEventListener("click",Ce);const Xe=ue.map(i=>{const a=()=>B(Number.parseInt(i.dataset.a4??"440",10));return i.addEventListener("click",a),{btn:i,handler:a}}),Ee=Math.round(e.toneVolume*100);return D.value=String(Ee),le.textContent=`${Ee}%`,J(D),He(),be(),j(),B(e.a4Freq),N("Mikrofon starten & Saite anspielen"),{destroy(){n.stop(),o.stop(),m.removeEventListener("click",pe),b.removeEventListener("click",ge),x.removeEventListener("click",he),g.removeEventListener("click",ve),h.removeEventListener("click",ye),S.removeEventListener("click",we),Y.removeEventListener("click",Ae),D.removeEventListener("input",ke),z.removeEventListener("input",Se),ce.removeEventListener("click",Te),de.removeEventListener("click",Ce);for(const{btn:i,handler:a}of Xe)i.removeEventListener("click",a)}}}const Mt="modulepreload",Lt=function(s,t){return new URL(s,t).href},Ie={},qt=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let l=function(x){return Promise.all(x.map(g=>Promise.resolve(g).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const d=document.getElementsByTagName("link"),m=document.querySelector("meta[property=csp-nonce]"),b=(m==null?void 0:m.nonce)||(m==null?void 0:m.getAttribute("nonce"));r=l(n.map(x=>{if(x=Lt(x,o),x in Ie)return;Ie[x]=!0;const g=x.endsWith(".css"),u=g?'[rel="stylesheet"]':"";if(!!o)for(let h=d.length-1;h>=0;h--){const S=d[h];if(S.href===x&&(!g||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${u}`))return;const A=document.createElement("link");if(A.rel=g?"stylesheet":Mt,g||(A.as="script"),A.crossOrigin="",A.href=x,b&&A.setAttribute("nonce",b),document.head.appendChild(A),g)return new Promise((h,S)=>{A.addEventListener("load",h),A.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${x}`)))})}))}function e(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return r.then(l=>{for(const d of l||[])d.status==="rejected"&&e(d.reason);return t().catch(e)})};function It(s={}){const{immediate:t=!1,onNeedReload:n,onNeedRefresh:o,onOfflineReady:r,onRegistered:e,onRegisteredSW:l,onRegisterError:d}=s;let m,b;const x=async(u=!0)=>{await b};async function g(){if("serviceWorker"in navigator){if(m=await qt(async()=>{const{Workbox:u}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:u}},[],import.meta.url).then(({Workbox:u})=>new u("./sw.js",{scope:"./",type:"classic"})).catch(u=>{d==null||d(u)}),!m)return;m.addEventListener("activated",u=>{(u.isUpdate||u.isExternal)&&(n?n():window.location.reload())}),m.addEventListener("installed",u=>{u.isUpdate||r==null||r()}),m.register({immediate:t}).then(u=>{l?l("./sw.js",u):e==null||e(u)}).catch(u=>{d==null||d(u)})}}return b=g(),x}function Nt(s){const t=o=>{s&&(navigator.onLine?o?s.textContent="Offline bereit (PWA)":s.textContent="Offline-fähig (PWA)":s.textContent="Offline-Modus aktiv")};let n=!1;window.addEventListener("online",()=>t(n)),window.addEventListener("offline",()=>t(n)),t(n),It({immediate:!0,onOfflineReady(){n=!0,t(n)}})}const W=document.getElementById("app");W&&(Et(W),Ft(W),Nt(W.querySelector("#offline-status")));

var _l=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return $p(this.animations,"duration")}get iterationDuration(){return $p(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function $p(n,e){let t=0;for(let i=0;i<n.length;i++){let s=n[i][e];s!==null&&s>t&&(t=s)}return t}var fr=class extends _l{then(e,t){return this.finished.finally(e).then(()=>{})}};function Ch(n,e){n.indexOf(e)===-1&&n.push(e)}function Ci(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var Tn=(n,e,t)=>t>e?e:t<n?n:t;var en={};var To=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var Ts=n=>typeof n=="object"&&n!==null;var wo=n=>/^0[^.\s]+$/u.test(n);function Ph(n){let e;return()=>(e===void 0&&(e=n()),e)}var Pi=n=>n;var Ao=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var ws=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var dr=class{constructor(){this.subscriptions=[]}add(e){return Ch(this.subscriptions,e),()=>this.remove(e)}remove(e){Ci(this.subscriptions,e)}notify(e,t,i){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](e,t,i);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var tn=n=>n*1e3,wn=n=>n/1e3;var Ih=(n,e)=>e?n*(1e3/e):0;var Zp=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var Dh=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function $i(n,e,t,i){return n===e&&t===i?Pi:s=>{let r=0,o=1,a=s;for(let l=0;;l++){a>=r&&a<=o||(a=(r+o)/2);let c=Dh(a,n,t)-s;if(c*c<1e-28||l===40)break;c>0?o=a:r=a,a-=c*1e-7/(Dh(a+1e-7,n,t)-s-c)}return Dh(a,e,i)}}var yl=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var As=n=>e=>1-n(1-e);var Lh=$i(.33,1.53,.69,.99),Eo=As(Lh),Kp=yl(Eo);var Jp=n=>n>=1?1:(n*=2)<1?.5*Eo(n):.5*(2-Math.pow(2,-10*(n-1)));var vl=n=>1-Math.sin(Math.acos(n)),jp=As(vl),Qp=yl(vl);var Nh=$i(.42,0,1,1),Uh=$i(0,0,.58,1),pr=$i(.42,0,.58,1);var Ii=n=>Array.isArray(n)&&typeof n[0]!="number";function Ro(n,e){return Ii(n)?n[Zp(0,n.length,e)]:n}var Es=n=>Array.isArray(n)&&typeof n[0]=="number";var ty={linear:Pi,easeIn:Nh,easeInOut:pr,easeOut:Uh,circIn:vl,circInOut:Qp,circOut:jp,backIn:Eo,backInOut:Kp,backOut:Lh,anticipate:Jp},ny=n=>typeof n=="string",Wn=n=>{if(Es(n)){typeof process<"u";let[e,t,i,s]=n;return $i(e,t,i,s)}else if(ny(n))return typeof process<"u",ty[n];return n};var nn={delta:0,timestamp:0,isProcessing:!1};var Sl;function iy(){Sl=void 0}var Ut={now:()=>(Sl===void 0&&Ut.set(nn.isProcessing||en.useManualTiming?nn.timestamp:performance.now()),Sl),set:n=>{Sl=n,queueMicrotask(iy)}};var Rs=n=>n.startsWith("--");function Cs(n,e,t){Rs(e)?n.style.setProperty(e,t):n.style[e]=t}var em=(n,e,t)=>n.animate(e,t),tm=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function mr(n,{repeat:e,repeatType:t="loop"},i,s=1){let r,o,a=0;for(let u=0;u<n.length;u++){let h=n[u];h!==null&&(a++||(r=h),o=h)}let c=s<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||i===void 0?c?o:r:i}var Ps=(n,e,t=10)=>{let i="",s=Math.max(Math.round(e/t),2);for(let r=0;r<s;r++)i+=Math.round(n(r/(s-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function gr(n,e=50,t=2e4,i){let s=0,r=n.next(s);for(i?.push(r.value);!r.done&&s<t;)s+=e,r=n.next(s),i?.push(r.value);return s>=t?1/0:s}function Is(n,e=100,t){let{keyframes:i,velocity:s}=n,r=i&&i[i.length-1]-i[0],o=t({...n,velocity:s&&r?s*e/r:s,keyframes:[0,e]}),a=Math.min(gr(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:wn(a)}}var nm=100,im=10,sy=1,ry=800,om=.3,oy=.3,ay=.01,ly=2,cy=.005,uy=.5,hy=.01,fy=10,sm=.05,am=n=>n<0?1/Math.max(1+n,sm):Math.max(1-n,sm);function lm(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,s=n+t,r=2*t*Math.exp(-e)*(1+e);return cm(o=>s*Math.exp(-i*o)-i*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-i*o),e)/e}function Vh(n,e){return n*Math.sqrt(1-e*e)}var dy=12;function cm(n,e,t){let i=t;for(let s=1;s<dy;s++)i=i-n(i)/e(i);return i}var Oh=.001;function py({duration:n=ry,bounce:e=om}){let t,i,s=am(e);n=Tn(hy,fy,wn(n)),s<1?(t=c=>{let u=c*s,h=u*n,f=Vh(c,s),d=Math.exp(-h);return Oh-u/f*d},i=c=>{let h=c*s*n,f=s*s*c*c*n,d=Math.exp(-h),g=Vh(c*c,s);return(-t(c)+Oh>0?-1:1)*-f*d/g}):(t=c=>{let u=Math.exp(-c*n),h=c*n+1;return-Oh+u*h},i=c=>{let u=Math.exp(-c*n),h=-c*(n*n);return u*h});let r=5/n,o=cm(t,i,r),a=o*lm(s,o*n),l=a*a;return{stiffness:l,damping:s*2*Math.sqrt(l),duration:tn(n)}}var zh=(n,e)=>(e?n>=0:n>0)&&n<1/0;function Bh(n,e){if(zh(n,e))return n}function um(n){let e=Bh(n.stiffness),t=Bh(n.damping,!0),i=Bh(n.mass),s={...n,stiffness:e??nm,damping:t??im,mass:i??sy,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(s.isTimeDefined){if(n.visualDuration){let r=am(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*lm(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,py(s)),s.isResolvedFromDuration=!0;(!zh(s.stiffness)||!zh(s.damping,!0))&&(s.stiffness=nm,s.damping=im)}return s}function rm(n=oy,e=om){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],s=t.keyframes[t.keyframes.length-1],r={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:h}=um(t),f=m=>u?0:-wn(m),d=a/(2*Math.sqrt(o*l)),g=wn(Math.sqrt(o/l)),_=d*g,p={target:s,delta:s-i,velocity:f(t.velocity)||0,restSpeed:0,restDelta:0},x=()=>{let m=Math.abs(p.delta)<5;p.restSpeed=t.restSpeed||(m?ay:ly),p.restDelta=t.restDelta||(m?cy:uy)};x();let b,A,S;if(d<1){let m=Vh(g,d),v={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{v.A=(p.velocity+_*p.delta)/m,v.sinC=_*v.A+p.delta*m,v.cosC=_*p.delta-v.A*m};let P=R=>{R!==v.t&&(v.t=R,v.env=Math.exp(-_*R),v.sin=Math.sin(m*R),v.cos=Math.cos(m*R))};b=R=>(P(R),p.target-v.env*(v.A*v.sin+p.delta*v.cos)),A=R=>(P(R),v.env*(v.sinC*v.sin+v.cosC*v.cos))}else if(d===1){let m={C:0};S=()=>{m.C=p.velocity+g*p.delta},b=v=>p.target-Math.exp(-g*v)*(p.delta+m.C*v),A=v=>Math.exp(-g*v)*(g*m.C*v-p.velocity)}else{let m=g*Math.sqrt(d*d-1),v=_-m,P=_+m,R=m<1||h?1/0:300/m,N=(L,V)=>Math.exp(V>R?(_-L)*R-_*V:-L*V),B={S:0,F:0};S=()=>{let L=(p.velocity+_*p.delta)/m;B.S=(p.delta+L)/2,B.F=(p.delta-L)/2},b=L=>p.target-B.S*N(v,L)-B.F*N(P,L),A=L=>v*B.S*N(v,L)+P*B.F*N(P,L)}S();let E=u&&c||null,M={calculatedDuration:E,retarget:(m,v)=>{p.target=m[m.length-1],p.delta=p.target-m[0],p.velocity=f(v),t.restSpeed&&t.restDelta||x(),M.calculatedDuration=E,r.done=!1,S()},velocity:m=>tn(A(m)),next:m=>{let v=b(m);if(u)r.done=m>=c;else{let P=tn(A(m));r.done=Math.abs(P)<=p.restSpeed&&Math.abs(p.target-v)<=p.restDelta}return r.value=r.done?p.target:v,r},toString:()=>{let m=Math.min(gr(M),2e4),v=Ps(P=>M.next(m*P).value,m,30);return m+"ms "+v}};return M}var li=Object.assign(rm,{applyToOptions:n=>{let e=Is(n,100,rm);return n.ease=e.ease,n.duration=tn(e.duration),n.type="keyframes",n}});function Ds({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let h=n[0],f={done:!1,value:h},d=m=>m<a||m>l,g=m=>a===void 0?l:l===void 0||Math.abs(a-m)<Math.abs(l-m)?a:l,_=t*e,p=h+_,x=o?o(p):p;x!==p&&(_=x-h);let b=m=>-_*Math.exp(-m/i),A=m=>{let v=b(m);f.done=Math.abs(v)<=c,f.value=f.done?x:m?x+v:h},S,E,M=m=>{d(f.value)&&(S=m,E=li({keyframes:[f.value,g(f.value)],velocity:-b(m)/i*1e3,damping:s,stiffness:r,restDelta:c,restSpeed:u}))};return M(0),{calculatedDuration:null,next:m=>{let v=!1;return!E&&S===void 0&&(v=!0,A(m),M(m)),S!==void 0&&m>=S?E.next(m-S):(!v&&A(m),f)}}}var Ml=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function hm(n){let e=new Set,t=new Set,i=!1,s=!1,r,o=new Set,a;function l(u){o.has(u)&&(t.add(u),n());try{(r=u)(a)}catch(h){queueMicrotask(()=>{throw h})}}let c={schedule:(u,h=!1,f=!1)=>{let d=f&&i,g=d?e:t;return h&&o.add(u),d&&u!==r&&g.delete(u),g.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){s=!0;return}i=!0;let h=e;e=t,t=h,e.forEach(l),e.clear(),r=void 0,i=!1,s&&(s=!1,c.process(u))}};return c}var my=40;function fm(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,s=!0,r=()=>i=!0,o={},a={};for(let A of Ml){let S=o[A]=hm(r);a[A]=(E,M=!1,m=!1)=>(i||x(),S.schedule(E,M,m))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:h,update:f,preRender:d,render:g,postRender:_}=o,p=()=>{let A=en.useManualTiming,S=A?t.timestamp:performance.now();i=!1,A||(t.delta=s?1e3/60:Math.max(Math.min(S-t.timestamp,my),1)),t.timestamp=S,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),h.process(t),f.process(t),d.process(t),g.process(t),_.process(t),t.isProcessing=!1,i&&e&&(s=!1,n(p))},x=()=>{i=!0,s=!0,t.isProcessing||n(p)};return{schedule:a,cancel:A=>{for(let S=0;S<Ml.length;S++)o[Ml[S]].cancel(A)},state:t,steps:o}}var dm=fm(typeof requestAnimationFrame<"u"?requestAnimationFrame:Pi,!0,nn),kt=dm.schedule,pm=dm.cancel;var mm=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>kt.update(e,t),stop:()=>pm(e),now:()=>nn.isProcessing?nn.timestamp:Ut.now()}};var ci=n=>Math.round(n*1e5)/1e5;var gy=n=>e=>typeof e=="string"&&e.startsWith(n);var xy=gy("var(--"),xr=n=>xy(n)?_y.test(n.split("/*")[0].trim()):!1,_y=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function bl(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var kh=n=>typeof n=="number",Tl={test:kh,parse:parseFloat,transform:n=>n},Di={test:kh,parse:parseFloat,transform:n=>Tn(0,1,n)},Co={test:kh,parse:parseFloat,transform:n=>n,default:1};var wl=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var gm=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var _r=(n,e)=>t=>!!(typeof t=="string"&&gm.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Al=(n,e,t)=>i=>{if(typeof i!="string")return i;let[s,r,o,a]=i.match(wl);return{[n]:parseFloat(s),[e]:parseFloat(r),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Gh={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(Tn(0,255,n))},Hh=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+Gh.transform(n)+", "+Gh.transform(e)+", "+Gh.transform(t)+", "+ci(Di.transform(i))+")",Zi={test:_r("rgb","red"),parse:Al("red","green","blue"),transform:Hh};var El=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function yy(n){let e=n.length>5?2:1,t=El(n,3,e);return{red:parseInt(El(n,0,e),16),green:parseInt(El(n,1,e),16),blue:parseInt(El(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var Po={test:_r("#"),parse:yy,transform:Hh};var Io=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Xn=Io("deg"),Ki=Io("%"),Ve=Io("px"),xm=Io("vh"),_m=Io("vw"),Wh={...Ki,parse:n=>Ki.parse(n)/100,transform:n=>Ki.transform(n*100)};var Ji={test:_r("hsl","hue"),parse:Al("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+Ki.transform(ci(e))+", "+Ki.transform(ci(t))+", "+ci(Di.transform(i))+")"};var qn={test:n=>Zi.test(n)||Po.test(n)||Ji.test(n),parse:n=>Zi.test(n)?Zi.parse(n):Ji.test(n)?Ji.parse(n):Po.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Zi.transform(n):Ji.transform(n),getAnimatableNone:n=>{let e=qn.parse(n);return e.alpha=0,qn.transform(e)}};var vy=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,Sy=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function My(n){return isNaN(n)&&typeof n=="string"&&Xh(n)}var vm="number",Sm="color",by="var",Ty="var(",ym="${}",wy=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Xh(n){let e=n.toString();return vy.test(e)||Sy.test(e)}function yr(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},s=[],r=0,a=e.replace(wy,l=>(qn.test(l)?(i.color.push(r),s.push(Sm),t.push(qn.parse(l))):l.startsWith(Ty)?(i.var.push(r),s.push(by),t.push(l)):(i.number.push(r),s.push(vm),t.push(parseFloat(l))),++r,ym)).split(ym);return{values:t,split:a,indexes:i,types:s}}function Ay(n){return yr(n).values}function Rl({split:n,types:e}){let t=n.length;return i=>{let s="";for(let r=0;r<t;r++)if(s+=n[r],i[r]!==void 0){let o=e[r];o===vm?s+=ci(i[r]):o===Sm?s+=qn.transform(i[r]):s+=i[r]}return s}}function Ey(n){return Rl(yr(n))}var Ry=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:qn.test(n)?qn.getAnimatableNone(n):n;function Cy(n){let e=yr(n);return Rl(e)(e.values.map((i,s)=>Ry(i,e.split[s])))}var An={test:My,parse:Ay,createTransformer:Ey,getAnimatableNone:Cy};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function Mm({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let s=0,r=0,o=0;if(!e)s=r=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;s=qh(l,a,n+1/3),r=qh(l,a,n),o=qh(l,a,n-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:i}}function vr(n,e){return t=>t>0?e:n}var Yn=(n,e,t)=>n+(e-n)*t,Yh=(n,e)=>t=>Yn(n,e,t);var $h=(n,e,t)=>{let i=n*n,s=t*(e*e-i)+i;return s<0?0:Math.sqrt(s)},Py=[Po,Zi,Ji],Iy=n=>Py.find(e=>e.test(n));function bm(n){let e=Iy(n);if(!e)return!1;let t=e.parse(n);return e===Ji&&(t=Mm(t)),t}var Zh=(n,e)=>{let t=bm(n),i=bm(e);if(!t||!i)return vr(n,e);let s={...t};return r=>(s.red=$h(t.red,i.red,r),s.green=$h(t.green,i.green,r),s.blue=$h(t.blue,i.blue,r),s.alpha=Yn(t.alpha,i.alpha,r),Zi.transform(s))};var Cl=new Set(["none","hidden"]);function Tm(n,e){return Cl.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function Pl(n){return typeof n=="number"?Yh:typeof n=="string"?xr(n)?vr:qn.test(n)?Zh:Ny:Array.isArray(n)?wm:typeof n=="object"?qn.test(n)?Zh:Dy:vr}function wm(n,e){let t=[...n],i=t.length,s=n.map((r,o)=>Pl(r)(r,e[o]));return r=>{for(let o=0;o<i;o++)t[o]=s[o](r);return t}}function Dy(n,e){let t={...n,...e},i={};for(let s in t)n[s]!==void 0&&e[s]!==void 0&&(i[s]=Pl(n[s])(n[s],e[s]));return s=>{for(let r in i)t[r]=i[r](s);return t}}function Ly(n,e){let t=[],i={color:0,var:0,number:0};for(let s=0;s<e.values.length;s++){let r=e.types[s],o=n.indexes[r][i[r]],a=n.values[o]??0;t[s]=a,i[r]++}return t}var Ny=(n,e)=>{let t=yr(n),i=yr(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Cl.has(n)&&!i.values.length||Cl.has(e)&&!t.values.length?Tm(n,e):Ao(wm(Ly(t,i),i.values),Rl(i)):vr(n,e)};var Am=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function Uy(n,e){let t=Am.exec(n);if(!t)return;let i=Am.exec(e);if(!i||t[2]!==i[2])return;let s=t[2],r=parseFloat(t[1]),o=parseFloat(i[1]);return a=>ci(Yn(r,o,a))+s}function Sr(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return Yn(n,e,t);if(typeof n=="string"&&typeof e=="string"){let s=Uy(n,e);if(s)return s}return Pl(n)(n,e)}function Fy(n,e,t){let i=[],s=en.mix||Sr,r=n.length-1;for(let o=0;o<r;o++){let a=t?.(n[o],n[o+1])||s(n[o],n[o+1]);if(e){let l=Array.isArray(e)?e[o]||Pi:e;a=Ao(l,a)}i.push(a)}return i}function Em(n,e,{clamp:t=!0,ease:i,mixer:s}={}){let r=n.length;if(r===1)return()=>e[0];if(r===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[r-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=Fy(e,i,s),l=a.length,c=u=>{if(o&&u<n[0])return e[0];let h=0;if(l>1)for(;h<n.length-2&&!(u<n[h+1]);h++);let f=ws(n[h],n[h+1],u);return a[h](f)};return t?u=>c(Tn(n[0],n[r-1],u)):c}function Ls(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function Rm(n,e){return n.map(t=>t*e)}function Oy(n,e){return n.map(()=>e||pr).splice(0,n.length-1)}function On(n){return By(n,Sr,Em)}function By({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:s},r,o){let a=typeof e[0]=="number"?void 0:s,l=Ii(i)?i.map(Wn):Wn(i)||pr,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let g=1;g<e.length;g++)if(e[g]!==e[g-1]){if(u>=0){u=-2;break}u=g-1}}let h=t&&t.length===e.length?t:Ls(e);if(u>=0||!o){let g=h[u]*n,_=h[u+1]*n,p=e[u],x=e[u+1],b=Array.isArray(l)?l[u]:l,A=(en.mix||r)(p,x),S=e.length-2;return{calculatedDuration:n,next:E=>(c.value=u&&E<g?A(0):u<S&&(E>=_||!n)?typeof x=="number"?x:A(1):A(b(E>=_||!n?1:E<=g?0:(E-g)/(_-g))),c.done=E>=n,c)}}let f=Rm(h,n),d=o(f,e,{ease:Array.isArray(l)?l:Oy(e,l),mixer:a});return{calculatedDuration:n,next:g=>(c.value=d(g),c.done=g>=n,c)}}var Vy={decay:Ds,inertia:Ds,spring:li};function Il(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:Vy[t])}function Ns(n,e){let{options:t}=n;Il(t,On);let{type:i,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=i||On;if(e&&c===On&&o!=="mirror"){Cm(n,t.duration??300,s,r),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==On&&typeof l[0]!="number"){let h=t.mixer?.(l[0],l[1])||Sr(l[0],l[1]);n.mixKeyframes=f=>h(f/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=gr(u)),Cm(n,u.calculatedDuration,s,r),n.generator=u}function Cm(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function Kh(n,e,t){let{generator:i,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:h}=n.options;if(t){let _=n.delayState||(n.delayState={done:!1,value:void 0});return _.value=l[0],_}let f=e,d=i;if(c){let _=Math.min(e,s)/a,p=Math.floor(_),x=_%1;!x&&_>=1&&(x=1),x===1&&p--,p=Math.min(p,c+1),p%2&&(u==="reverse"?(x=1-x,h&&(x-=h/a)):u==="mirror"&&(d=o)),f=Tn(0,1,x)*a}let g=d.next(f);return r&&(g.value=r(g.value)),g}var zy=40,Pm=(n,e)=>e-n>zy&&!en.useManualTiming?e:n;function ky(n,e){return{kind:n,animation:e,timestamp:Ut.now(),frameTimestamp:nn.timestamp,frameIsProcessing:nn.isProcessing}}function Im(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...ky("animation-start",n),options:t?{...e,...t}:e})}catch{}}var Do=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var Mr=new WeakMap,Dl={};var Lo=new Set,Gy=0,Bo=(n,e)=>{e?Lo.add(n):Lo.delete(n),Gy=Lo.size},Hy=6,No=new Map,Li=new Map,Dm=n=>n.size>=Hy,Um=()=>Dm(Li)||Dm(No);var Nl=new Set,Fs=1e3/60,Uo=Fs,Ul=0,Fl=0,Us=0,Fo=0,Ll=0,jh=0,Oo=0,Jh,Wy=()=>Fo=performance.now(),Qh=4,Fm=()=>{let n=performance.now();if(!Us||n-Fo>500)return Oo=0;jh+=Math.max(n-Oo-Qh-1,0),Oo=n,setTimeout(Fm,Qh)},Ol={computer:2e3,touch:100,max:500},Lm,Om=()=>typeof matchMedia<"u"&&(Lm||(Lm=matchMedia("(pointer:coarse)"))).matches,ef=n=>Math.max(Li.size,No.size)>n,Bm=()=>ef(Om()?Ol.touch:Ol.computer),Nm=n=>Uo>Fs*n&&Ul>(ef(Ol.max)&&Om()?ef(Ol.max*2)?1/0:Fs:Math.max(Fs,Fl)/4),Vl=!1,Bl=0,tf=0,nf=30,Xy=n=>n.schedule(!0),sf=n=>{Vl=n,Bl=12,tf=0,n?(Nl.forEach(Xy),Nl.clear()):Lo.forEach(Vm)},qy=()=>{let{timestamp:n}=nn;if(Us&&n-Us<500&&(Uo+=(Math.min(n-Us,100)-Uo)*.1,Ul+=(Math.max(jh-Ll,0)-Ul)*.1,Fl+=(Ll-Fl)*.1,Fs=Math.max(4,Math.min(Fs,Uo))),Us=n,jh=0,Ll=(Fo=performance.now())-n,!Jh&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;Jh=e.port2,e.port1.onmessage=()=>{Ll+=performance.now()-Fo,requestAnimationFrame(Wy)}}Oo||(Oo=Fo,setTimeout(Fm,Qh)),Jh?.postMessage(0),!(Bl&&--Bl)&&(Vl?Nm(1.1)?tf=0:++tf>=nf&&(nf*=2,sf(!1)):Nm(1.25)?sf(!0):Lo.forEach(Vm))},Vo=n=>!!(Dl.mark=rf)&&Um()&&!Vl&&Bm()&&!!Nl.add(n),Vm=n=>n.isScrolling||Vo(n)&&n.demote(!0),br=n=>Nl.delete(n),zm=()=>{No=Li,Li=new Map,No.forEach((n,e)=>n?.animation?.state==="running"&&Li.set(e,n)),Um()&&Bm()?qy():(sf(!0),Vl=!1,Bl=Us=Ul=Fl=0,Uo=Fs=1e3/60,nf=30),No.size?kt.postRender(zm):Us=0},rf=(n,e)=>{if(Li.has(n)){e&&Li.set(n,e);return}Li.size||kt.postRender(zm),Li.set(n,e)};var zo=class extends Do{constructor(e,t,i,s,r){super(),this.parent=e,this.options=t,this.value=i,this.plan=s,this.onDone=r,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>Yy(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),Ns(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&Gm(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??Ym(this.parent,this,$y(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||Ns(this);let{options:s,totalDuration:r}=this;return e-=s.delay||0,!i&&e>=r&&s.type!==Ds?mr(s.keyframes,s,t?void 0:s.finalKeyframe):Kh(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(Zm(e,this),this.generator||Ns(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=Wm(this,...t);i.playbackRate=e.playbackSpeed,ko(e,i)}catch{}}sync(){Xm(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(Ut.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===Ds?this.sampleAt(Ut.now()):af(this)),of(this))}};function Gm(n){lf(n.parent,Ut.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function of(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&br(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&Km(e)}function af(n){let{options:e}=n;return mr(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function Yy(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),Jm(n),Ky(n.parent,n))}var kl={},Tr=class extends Do{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,s){let r=new zo(this,e,t,i,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(e,t=e){Im(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:s,options:r}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){cf(this),this.options.autoplay===!1?uf(this):Ar(this,!1,!0),ji(this,e=>ko(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],Vo(e)))return e.init();e.resolver=void 0;let s=Zy(e,i),r;s&&$n?.[0]===this&&$n[1]===t&&$n[2]===s?($n[4][e.name]=e.options.keyframes,r=$n[3],zl.set(r,(zl.get(r)||1)+1),r.effect.setKeyframes($n[4]),ui(e.native=r,e)):(r=Wm(e,t,i),s&&r.effect.setKeyframes&&($n||queueMicrotask(()=>$n=void 0),$n=[this,t,s,r,Hm]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),ko(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;lf(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:s,tracks:r}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-s/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=i===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,h=$m(this),f=this.numPending,d=0,g=!1;for(let _=0;_<r.length;_++){let p=r[_];if(p.isDone||p.isStopped||!p.isReady)continue;let{options:x}=p,b=x.delay||0,A=p.totalDuration,S=Ym(this,p,o,h)-(a?b:-b),E=a?S<0:S>A,M=c?A:Math.max(S,0);if(g||(g=!0,this.currentTime=M),p.native||!c&&!this.isCancelling&&p.isAccelerated()){f++,d++;continue}if(E&&!c&&p.value.get?.()===x.keyframes[0]&&!p.plan.transition.onUpdate&&!p.value.passiveEffect){f++;continue}p.generator||Ns(p);let m=Kh(p,M,E),{value:v}=m,P=!E&&(a?p.calculatedDuration<1/0?M>=A:m.done:M<=0),R=c||u&&P;R&&x.type!==Ds&&(v=af(p)),p.update(v),R?of(p):f++}this.numOut&&(this.tracks=r.filter(_=>!_.isStopped),this.numOut=0),this.isOffloaded=f>0&&f===d,!f&&(u||c)&&this.finish()}finish(){wr(this,"finished"),Km(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||jm(this,e);this.isStopped=!0,hf(this),this.state!=="idle"&&(wr(this),Gl(this,"onStop")),ff(this)}};function $y(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function Gl(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var $n,Hm,Zy=({name:n,plan:e,options:{delay:t,times:i,keyframes:s}},[r,o])=>n!=="transform"&&n!=="opacity"||r.pseudoElement||o||i?"":[r.duration,r.easing,r.iterations,r.direction,t,s.length,e.base.allowFlatten]+"",zl=new WeakMap;function Wm(n,e,[t,i]){let{name:s,keyframes:r,times:o,delay:a}=n.options,l=Hm={[s]:r};o&&(l.offset=o),i&&(l.easing=i);let c=em(e,l,{...t,delay:a});return ui(n.native=c,n),c}function ko(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=lf(n,Ut.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function lf(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=Pm(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function ji(n,e,t){for(let i of n.tracks){let{native:s}=i;s&&!i.isStopped&&(t||!i.isScrolling)&&e(s,i)}}function Xm(n,e){let t=Ut.now(),{state:i,playbackSpeed:s}=n.parent,r=e(t);return n.value.setWithVelocity(i==="running"&&s?e(t-10):r,r,10),r}var qm=(n,e)=>n.sampleTime(n.at(e),!1,!0);function Ym(n,{calculatedDuration:e,options:t},i,s=$m(n)){return s?i*(e+(t.delay||0))/s:i}function $m(n){return n.unfollow&&tn(n.iterationDuration)}function Zm(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,ui(t,e,!1),$n?.[3]===t&&($n=void 0);let s=(zl.get(t)||1)-1,r=s>0;if(r&&zl.set(t,s),r&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=Xm(e,a=>qm(e,a));i||Qm(e,o)}i||r||t.cancel()}function Km(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,wr(n,"finished")),n.isInterrupted||n.notifyFinished())}function cf(n){let{driver:e=mm,startTime:t}=n.options;n.driver||(n.driver=e(s=>{n.tick(s),n.isOffloaded&&n.driver?.stop()})),Gl(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function uf(n){n.state="paused",n.updateTime(Ut.now()),n.holdTime=n.currentTime}function Ar(n,e,t){for(let i of n.tracks){let{group:s}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?Gm(i):s&&!s.isJS&&s.schedule(!1,e))}}function Jm(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function hf(n){n.tracks.forEach(Jm)}function ff(n){for(let e of n.tracks)e.group?.release(e)}function wr(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function jm(n,e){if(e.pooled&&br(e),e.native)Zm(n,e);else if(e.isAccelerated())e.sync();else{let t=Ut.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(qm(e,t)))}}function Ky(n,e){jm(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&wr(n)}function Jy(){let n=this.tracks;if(ui(this),!n[0].options.pseudoElement){for(let e of n){let t=af(e);e.update(t),Qm(e,t)}this.cancel()}n.forEach(e=>e.isStopped||of(e))}var Qm=(n,e)=>{let t=n.value.owner.current;t&&Cs(t,n.name,e)};function ui(n,e,t=!0){let i=n.tracks||[];for(let s of e?[e]:i)s.pooled&&Bo(s,!!e&&t);i=e?i.filter(s=>s!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?Jy:null}var eg={};function Hl(n,e){let t=Ph(n);return()=>eg[e]??t()}var tg=Hl(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Os=n=>n*180/Math.PI,df=n=>{let e=Os(Math.atan2(n[1],n[0]));return pf(e)},jy={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:df,rotateZ:df,skewX:n=>Os(Math.atan(n[1])),skewY:n=>Os(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},pf=n=>(n=n%360,n<0&&(n+=360),n),ng=df,ig=n=>Math.hypot(n[0],n[1]),sg=n=>Math.hypot(n[4],n[5]),Qy={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:ig,scaleY:sg,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(ig(n)+sg(n))/2,rotateX:n=>pf(Os(Math.atan2(n[6],n[5]))),rotateY:n=>pf(Os(Math.atan2(-n[2],n[0]))),rotateZ:ng,rotate:ng,skewX:n=>Os(Math.atan(n[4])),skewY:n=>Os(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Wl(n){return n.includes("scale")?1:0}function Xl(n,e){if(!n||n==="none")return Wl(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Wl(e);let i=(t[1]?Qy:jy)[e],s=t[2].split(",").map(r=>parseFloat(r));return typeof i=="function"?i(s):s[i]}var mf=!1,gf,xf;function rg(n){mf=!0;try{n()}finally{mf=!1,gf=xf=void 0}}var og=(n,e)=>((!mf||n!==gf)&&(gf=n,xf=getComputedStyle(n).transform||"none"),Xl(xf,e));var ev=new Set(["brightness","contrast","saturate","opacity"]);function tv(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(wl)||[];if(!i)return n;let s=t.replace(i,""),r=ev.has(e)?1:0;return i!==t&&(r*=100),e+"("+r+s+")"}var nv=/\b([a-z-]*)\(.*?\)/gu,ag=Object.assign({},An,{getAnimatableNone:n=>{let e=n.match(nv);return e?e.map(tv).join(" "):n}});var lg=Object.assign({},An,{getAnimatableNone:n=>{let e=An.parse(n);return An.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var cg,ug,_f;function ql(n,e){return n===cg&&e===ug||(_f=(n==="filter"||n==="WebkitFilter"?ag:n==="mask"||n==="WebkitMask"?lg:An).getAnimatableNone(e),cg=n,ug=e),_f}function Yl(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var En=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],yn=new Set([...En,"pathRotation"]);var yf=n=>n===Tl||n===Ve,iv=new Set(["x","y","z"]),sv=En.filter(n=>!iv.has(n));function pg(n){let e=[];return sv.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let s=i.get(),r=Wl(t);if(s===r)return;e.push([t,s]),i.set(r)}}),e}var mg=new Set(["bottom","right"]);function hg(n,e,t,i,s,r){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return r==="border-box"?c:c-parseFloat(i)-parseFloat(s)}var fg=({transform:n})=>Xl(n,"x"),dg=({transform:n})=>Xl(n,"y"),$l={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},s)=>hg(n,s,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},s)=>hg(n,s,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:fg,y:dg,translateX:fg,translateY:dg};var Bs=new Set,vf=!1,Sf=!1,Mf=!1;function gg(){if(Sf){let n=[],e=new Set,t=new Set;Bs.forEach(s=>{s.needsMeasurement&&(n.push(s),e.add(s.element),mg.has(s.name)&&t.add(s.element))});let i=new Map;t.forEach(s=>{let r=pg(s);r.length&&(i.set(s,r),s.render())}),n.forEach(s=>s.measureInitialState()),e.forEach(s=>{s.render();let r=i.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),n.forEach(s=>s.measureEndState()),n.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}Sf=!1,vf=!1,Bs.forEach(n=>n.complete(Mf)),Bs.clear()}function xg(){rg(()=>Bs.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Sf=!0)}))}function Rr(){Mf=!0,xg(),gg(),Mf=!1}function rv(n,e,t){if(typeof n=="string"){if(To(n)||wo(n))return parseFloat(n);if(!An.test(n)&&An.test(t))return ql(e,t)}return n??void 0}function ov(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var Er=class{constructor(e,t,i,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Bs.add(this),vf||(vf=!0,kt.read(xg),kt.resolveKeyframes(gg))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:s}=this;if(e[0]===null){let r=s?.get(),o=e[e.length-1];if(r!==void 0)e[0]=r;else if(i&&t){let a=rv(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),s&&r===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?ov(s,a,i,t):s.set(a)}}Yl(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Bs.delete(this)}cancel(){this.state==="scheduled"&&(Bs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function av(n,e){n.numPending&&Rr();let t=e.timeline&&tg(),i=!1;for(let s of n.tracks){let{options:r}=s;if(s.isStopped)continue;t&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&Ns(s))),o&&t&&(ui(o),s.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),s.composition&&(t&&s.canAccelerate?s.scrollTimeline=e:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var bf=()=>{kl.attach=av};var Qi=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var Tf={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var Zl={rotate:Xn,pathRotation:Xn,rotateX:Xn,rotateY:Xn,rotateZ:Xn,scale:Co,scaleX:Co,scaleY:Co,scaleZ:Co,skew:Xn,skewX:Xn,skewY:Xn,distance:Ve,translateX:Ve,translateY:Ve,translateZ:Ve,x:Ve,y:Ve,z:Ve,perspective:Ve,transformPerspective:Ve,opacity:Di,originX:Wh,originY:Wh,originZ:Ve};var hi=Object.assign({borderWidth:Ve,borderTopWidth:Ve,borderRightWidth:Ve,borderBottomWidth:Ve,borderLeftWidth:Ve,borderRadius:Ve,borderTopLeftRadius:Ve,borderTopRightRadius:Ve,borderBottomRightRadius:Ve,borderBottomLeftRadius:Ve,width:Ve,maxWidth:Ve,height:Ve,maxHeight:Ve,top:Ve,right:Ve,bottom:Ve,left:Ve,inset:Ve,insetBlock:Ve,insetBlockStart:Ve,insetBlockEnd:Ve,insetInline:Ve,insetInlineStart:Ve,insetInlineEnd:Ve,padding:Ve,paddingTop:Ve,paddingRight:Ve,paddingBottom:Ve,paddingLeft:Ve,paddingBlock:Ve,paddingBlockStart:Ve,paddingBlockEnd:Ve,paddingInline:Ve,paddingInlineStart:Ve,paddingInlineEnd:Ve,margin:Ve,marginTop:Ve,marginRight:Ve,marginBottom:Ve,marginLeft:Ve,marginBlock:Ve,marginBlockStart:Ve,marginBlockEnd:Ve,marginInline:Ve,marginInlineStart:Ve,marginInlineEnd:Ve,fontSize:Ve,backgroundPositionX:Ve,backgroundPositionY:Ve},Zl,{zIndex:Tf,fillOpacity:Di,strokeOpacity:Di,numOctaves:Tf});var lv={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},_g={},Kl=(n,e,t=Qi(e,Zl[n]))=>(_g[n]||(_g[n]=(lv[n]||n)+"("))+t+")",wf=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function Jl(n,e,t,i=En){let s="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=t&&(e[a]=Qi(l,hi[a]));wf(a,l)||(s+=(s&&" ")+Kl(a,l,c||void 0))}let r=n.pathRotation;return r&&(s+=(s&&" ")+Kl("rotate",r)),t?t(e,s):s||"none"}var Ni=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var Go={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ni([0,.65,.55,1]),circOut:Ni([.55,0,1,.45]),backIn:Ni([.31,.01,.66,-.59]),backOut:Ni([.33,1.53,.69,.99])};var es=new Set(["opacity","clipPath","filter","transform"]);var cv=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,yg=n=>n.some(e=>typeof e=="string"&&cv.test(e));var vg=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var uv=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Af=()=>!en.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function Ef(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!vg(n)}function Sg(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:s,damping:r,keyframes:o}=n,a=!!(t&&es.has(t));if(!a&&!(t&&uv.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Af()&&(a||yg(o))&&!i&&s!=="mirror"&&r!==0&&Ef(n,t==="transform")}var Cr=Hl(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Nf={},Lf=50,Rf=new Map,hv=(n,e,t)=>{n=Math.ceil(n);let i=Rf.get(n);if(!i){let s=i=new Set;Rf.set(n,i),setTimeout(()=>{Rf.delete(n),s.forEach(r=>r())},n-e)}return i.add(t),()=>i.delete(t)},Mg=16,fv=100,bg=new WeakMap,dv=(n,e)=>{let t=bg.get(n);return t?.[0]!==e&&bg.set(n,t=[e,Ps(n,e+1,1)]),t[1]},pv=(n,e)=>{if(Es(n))return Ni(n);let t=typeof n=="string"&&Go[n];return t&&t[0]!=="c"?t:dv(Wn(n),e)},Tg=(n,e)=>n-e,wg=n=>n.motionValue.owner,Ag=n=>Mr.get(n),Cf=({state:n})=>n==="idle"||n==="finished",Zn=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),Pf=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,Vs=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},If=n=>{let e="";for(let t in n)e+=Kl(t,n[t])+" ";return e||"none"},mv={canAccelerate:gv,join:vv},Eg=(n,e,t)=>(n!=="pathRotation"&&yn.has(n)||t&&n!=="transform"&&es.has(n))&&e.owner?.current instanceof HTMLElement&&Af()&&Cr()?mv:void 0;function gv(n){let e=wg(n);return(Vs(e,"transform")||"none")==="none"&&!Vs(e,"pathRotation")&&!e.projection?.isProjecting()&&Ef(n,!0)}function xv(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:s,totalDuration:r,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:h,type:f,delay:d}=o,g=Tn(2,Lf,Math.ceil(i/10)),{ease:_,times:p}=o,x=p||Ls(l),b;if(!(s<1/0)||!a||u==="mirror"||e&&c||x.length!==l.length||x[0]||x[x.length-1]!==1||x.some((P,R)=>R&&P<=x[R-1]))return;if(f===On)_??(_="easeInOut"),b=x.slice(1).map((P,R)=>pv(Ii(_)?_[R]||"linear":_,g));else{let P=parseFloat(l[0]),R=parseFloat(l[1])-P;if(!(Math.abs(R)>0))return;x=[0,1],b=[Ps(N=>(parseFloat(n.sampleTime(d+N*i,!0))-P)/R,g+1,1)]}let A=l,S=t+d/a,E=c?s:r,M=c+1,m=u==="reverse",v=()=>{x.unshift(0),A=[A[0],...A],b.unshift("linear")};if(e){if(d){let P=r/(d+r);x=x.map(R=>1-P+R*P),v()}S=E=0,M=a=1}else if(c&&h){let P=i/s,R=m?(1-P)/2:0;x=[...x.map(N=>R+N*P),1],A=[...A,A[A.length-1]],b.push("linear"),m&&(v(),S-=R*s/a),M-=1-P-R}return[S,E,M,c&&m?"alternate":"normal",a,x,A,b]}var Pr,_v=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Ho,Df=100,yv=n=>{Ho||queueMicrotask(()=>{let e=Ho;Ho=void 0,e.forEach(t=>t())}),(Ho||(Ho=[])).push(n)};function vv(n){let e=wg(n.options),t=Ag(e.current)||Sv(e);return t.tracks.add(n),t}function Sv(n){let e=n.current,t=new Set,i={},s=[],r=[],o=new Set,a=new Map,l,c=()=>nt(!0),u=$=>{clearTimeout(l),$===void 0||(l=setTimeout(c,$))},h,f,d,g=0,_=0,p=!1,x=!1,b,A=!1,S=!1,E=!1,M=!1,m=!1,v=-1/0,P=$=>{for(let K of t)if(K.name===$)return!0},R=()=>{let $={},K;for(let Z of En){let se=Vs(n,Z);se!==void 0&&(K=$[Z]=se)}o.forEach(Z=>{let se=Vs(n,Z);se!==void 0&&Cs(e,Z,se)}),K!==void 0&&Cs(e,"transform",Jl($,{}))},N=($=!0)=>{$&&R(),clearTimeout(l),b?.(),h=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=d=void 0,ue.isScrolling=!1,Bo(ue,!1))},B=$=>{let K={};i={},r=[];for(let Z of t){let{name:se}=Z;K[se]=Z,yn.has(se)||(r.push(se),o.add(se),Zn(Z)&&(i[se]=Z.sampleAt($)))}return s=En.filter(Z=>{let se=K[Z];if(se&&!Zn(se))return!0;let Qe=i[Z]=se?se.sampleAt($):Vs(n,Z);return Qe!==void 0&&!wf(Z,Qe)}),K},L=()=>{let $=s.length?{transform:[]}:{};for(let K of r)$[K]=[];return $},V=($,K)=>{let Z=tm(e,$,K);return Z.oncancel=()=>f===Z&&j(),f||Bo(ue,!0),f=Z},G=($,K)=>{let Z={},se,Qe=!1,fe=[],Oe=s.concat(r),et={};for(let me of Oe){let w=$[me];if(!w||Zn(w))continue;let y=xv(w,K);if(!y)return;Z[me]=y;let{curve:O}=w.options;O&&!(et[O]?.[1]>=y[1])&&(et[O]=y)}for(let me in Z){let w=Z[me],y=et[$[me].options.curve];if(y&&(w[1]=y[1],w[7]=y[7]),se){if(w[2]!==se[2]||w[3]!==se[3]||w[4]!==se[4])return;Qe||(Qe=Math.abs(w[0]-se[0])>1||Math.abs(w[1]-se[1])>1)}se||(se=w)}if(!se)return null;let{0:X,1:ie,2:ce,3:be,4:he}=se,ze=Object.values(Z);if(Qe){if(ce!==1||!(he>0))return;X=Math.min(...ze.map(w=>w[0])),ie=Math.max(...ze.map(([w,y])=>(w-X)*he+y));let me=X;for(let[w,y]of[...ze].sort((O,re)=>O[0]-re[0])){if(w>me+1)return;me=Math.max(me,w+y/he)}for(let w of ze){let y=(w[0]-X)*he;w[5]=w[5].map(O=>(y+O*w[1])/ie)}}for(let me of ze)for(let w of me[5])fe.includes(w)||fe.push(w);if(fe.sort(Tg),ze.every(me=>me[5].length===fe.length)){let me=[],w=L(),y=!0;for(let O=0;O<fe.length;O++){let re={},Y;for(let ye of Oe){let ve=Z[ye],J=ve?ve[6][O]:i[ye];ve&&J!==ve[6][O+1]&&(Y&&Y!==ve[7][O]&&(y=!1),Y=ve[7][O]),w[ye]?w[ye].push(J):re[ye]=J}w.transform?.push(If(re)),O<fe.length-1&&me.push(Y||"linear")}if(y)return[X,ie,ce,be,he,fe,w,me]}let Ie=ce===1&&!K,$e=me=>X+me*ie/he,We=(me,w)=>{let y=me.length-1,O=me.indexOf(w);return O>=0||w>me[y]?O>=0?O:y:me.findIndex(re=>re>w)-1},tt=(me,w)=>w>=0&&w<me.length-1&&me[w]!==me[w+1],I=fe.slice(1).map((me,w)=>{let y="linear",O,re=!0;for(let Y in Z){let{5:ye,6:ve,7:J}=Z[Y],Q=We(ye,fe[w]);if(!tt(ve,Q))continue;let Te=J[Q];((ye[Q]!==fe[w]||ye[Q+1]!==me)&&(K||Te!=="linear")||O&&O!==Te)&&(re=!1),y=O=Te}if(re)return y}),dt=0;if(I.forEach((me,w)=>me===void 0&&(dt+=fe[w+1]-fe[w])),dt&&!Ie)return;let Je=Math.max(2*Mg*he/ie,2*dt/Lf),ht=[],de=[],wt=L(),Ne=(me,w,y)=>{let O={};for(let re of Oe){let Y=i[re];if(Z[re]){let{5:ye,6:ve}=Z[re],J=We(ye,fe[w]);if(Y=ve[Math.max(J,0)],tt(ve,J)&&(y||ye[J]!==me)){let Q=Y;if(Y=$[re].sampleAt($e(me)),typeof Y!=typeof Q)return!0}}wt[re]?wt[re].push(Y):O[re]=Y}wt.transform?.push(If(O)),ht.push(me)};for(let me=0;me<fe.length;me++){if(Ne(fe[me],me))return;if(me<I.length){let w=I[me];if(w===void 0){for(let y=fe[me]+Je;y<fe[me+1]-Je/2;y+=Je)if(de.push("linear"),Ne(y,me,!0))return}de.push(w||"linear")}}return A=Qe,[X,ie,ce,be,he,ht,wt,de]},te=($,K)=>{let Z=[K,s+"",r+""];for(let fe of s.concat(r)){let Oe=$[fe];if(Oe&&!Zn(Oe)){let{delay:et,velocity:X,times:ie,keyframes:ce}=Oe.options;Z.push(Oe.plan,Oe.startTime,Oe.speed,et,X,ie+"",ce.length,...ce)}else Z.push(i[fe])}let se;if(Pr&&_v(Pr[0],Z))[,se,A]=Pr;else{if(se=G($),!se)return se;Pr||kt.postRender(()=>Pr=void 0),Pr=[Z,se,A]}let Qe=[...se];return Qe[6]={...se[6]},Qe},z=($,K)=>{let Z=1/0,se=[],Qe=[];for(let ie of t){if(ie.speed<0)return;Zn(ie)||(Qe.push(ie),Z=Math.min(Z,Pf(ie)))}if(!(Z<1/0))return;let fe=Z-K,Oe=Math.max(Mg,fe/Lf);for(let ie=K;ie<Z;ie+=Oe)se.push(ie);se.push(Z);for(let ie of Qe){let{startTime:ce,speed:be,resolvedDuration:he,options:ze}=ie,{delay:Ie,repeat:$e,repeatType:We}=ze;if(!$e||We!=="loop")continue;let tt=ce+Ie/be,I=he/be;for(let dt=tt+I*Math.ceil((K-tt)/I);dt<Z;dt+=I)dt>K&&se.push(dt,dt+.01)}se.sort(Tg);let et=(ie,ce)=>{let be=$[ie];return be&&!Zn(be)?be.sampleAt(ce):i[ie]},X=L();for(let ie of se){let ce={};for(let be of s)ce[be]=et(be,ie);X.transform?.push(If(ce));for(let be of r)X[be].push(et(be,ie))}return[K,fe,1,"normal",1,se.map(ie=>(ie-K)/fe),X]},oe=$=>{E=!1,a.clear();for(let $e of t)a.set($e,[$e.at($),$e.speed,Zn($e)]);let K=B($);A=!1;let Z=te(K,$);if(Z===void 0&&(Z=z(K,$)),N(!1),Z===null)return R(),!0;if(!Z)return;let[se,Qe,fe,Oe,et,X,ie,ce]=Z,be=0;if(fe===1&&et>0){let $e=Object.values(ie),We=dt=>$e.map(Je=>Je[dt])+"",tt=0,I=X.length-1;for(;tt<I&&We(tt+1)===We(tt);)tt++;for(;I>tt&&We(I-1)===We(I);)I--;if(tt<I){let dt=X[tt],Je=X[I]-dt;se+=dt*Qe/et,be=(1-X[I])*Qe,Qe*=Je,X=X.slice(tt,I+1).map(de=>(de-dt)/Je);for(let de in ie)ie[de]=ie[de].slice(tt,I+1);ce&&(ce=ce.slice(tt,I));let ht=Math.floor((se-Df)/Df)*Df-$;if(ht>0)return t.forEach(de=>de.sync()),u(h=ht),!0}}let he=null,ze=!1;for(let $e in ie){let We=ie[$e];We.some(tt=>tt!==We[0])?(he||(he={}))[$e]=We:ze=!0}ze&&R(),he&&X.length>2&&(he.offset=X,ce?.some($e=>$e!=="linear")&&(he.easing=ce)),g=se-$,_=Qe*fe+be;let Ie=V(he,{duration:Qe,iterations:fe,direction:Oe,endDelay:be,easing:X.length>2?"linear":ce?.[0]||"linear",fill:"both"});return et!==1&&(Ie.playbackRate=et),Ie.startTime=Ut.now()+g,fe<1/0&&(Ie.onfinish=c),!0},W=$=>{a.clear();let K=G(B(Ut.now()),!0);if(N(!1),!K)return K===null?R():j(!0);let Z=K[6];Z.offset=K[5],Z.easing=K[7];let se=V(Z,{duration:1e3,fill:"both"});se.timeline=$.timeline,$.onAttach?$.onAttach(se):se.play(),d=se,ue.isScrolling=!0,br(ue)},le=()=>t.size?!1:(M=!0,br(ue),Ag(e)===ue&&Mr.delete(e),ue.isJS||N(),!0),Se=()=>{let $=Ut.now();if(ue.isJS||(ue.isFinishing=!0,t.forEach(fe=>{if(fe.state!=="running"||fe.scrollTimeline)return;let{speed:Oe}=fe;(Oe>0?Pf(fe)<=$+1:Oe<0&&fe.at($)<=1)&&(fe.complete(),i[fe.name]=Vs(n,fe.name),a.has(fe)||(p=!0))}),ue.isFinishing=!1),x=!1,M||(t.forEach(fe=>Cf(fe)&&t.delete(fe)),le()))return;let K=!1;for(let fe of t){let{scrollTimeline:Oe}=fe;if(!fe.canAccelerate||K!==!1&&Oe!==K)return j(!0);K=Oe}if(!K&&Vo(ue))return j(!0);ue.isJS&&(ue.isJS=!1,p=!0);let Z=p,se=m,Qe=S&&f;if(p=m=S=!1,K)return W(K);if(E||(E=!!Qe),!Qe&&(Z||E||!Nf.retime?.(t,a,f,h,g,_,u,$,se))){if(se){if($-v<fv)return j();v=$}if(!oe($))return j(!0)}else if(h!==void 0&&!se)return;Ee($),t.forEach(fe=>Zn(fe)&&fe.sync())},Ee=$=>{if(b?.(),!f||!A)return;let K=1/0,Z=0;for(let se of t){if(Zn(se)||se.speed<=0)continue;let Qe=Pf(se);Qe>$+1&&(K=Math.min(K,Qe)),Z=Math.max(Z,Qe)}K<Z-1&&(b=hv(K,$,()=>{let se=x;nt(!1),S=!se}))},nt=($,K)=>{M||(S=!1,p||(p=$),m||(m=!!K),x||(x=!0,nn.isProcessing?kt.render(Se,!1,!0):yv(Se)))},j=$=>{if(!(ue.isJS||M))return t.forEach(K=>{K.isAccelerated()&&K.sync(),$||(K.canAccelerate=!1)}),ue.isJS=!0,a.clear(),N(),t.forEach(K=>Cf(K)||K.parent.js?.start()),t.forEach(K=>K.scrollTimeline&&K.observe()),!0},ue={tracks:t,isJS:!1,isFinishing:!1,schedule:nt,demote:j,scrollTime($){let K=!ue.isJS&&d?.effect?.getComputedTiming().progress;return typeof K=="number"?K*$.iterationDuration*1e3:void 0},release($){Cf($)&&t.delete($),le()||nt(!0)},check(){if(!ue.isJS){for(let $ in i)if(Vs(n,$)!==i[$]&&!P($))return nt(!0,!0)}}};return Mr.set(e,ue),ue}var Rg=(n,e,t,i,s,r,o,a,l)=>{let c,u=0,h;for(let d of n){h=d;let g=e.get(d);if(!g)return!1;let[_,p,x]=g,b=d.at(a),A=Zn(d);if(x){if(A&&(b===_||!t))continue;return!1}let S=(b-_)/p,E=A?0:d.speed/p;if(c===void 0)c=S,u=E;else if(Math.abs(S-c)>1||E!==u)return!1}if(i!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(h.at(a)/-h.speed+16);else if(u){let d=(i-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let f=c-s;return f<0&&(l||s<=0)||f>=r?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-f)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-f/u):(t.startTime=null,t.currentTime=f),!0)};function Dg(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function Cg(n,e,t){Dg(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:s}=n;i?(n.startTime===null||n.holdTime!==null||!s?n.holdTime=e:n.startTime=i.now()-e/s,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),ji(n,(r,o)=>{ui(r,o),r.currentTime=e,n.holdTime===null&&r.play()}),t&&Ar(n,!0)}var Mv={get duration(){return this.numPending&&Rr(),wn(this.calculatedDuration)},get iterationDuration(){this.numPending&&Rr();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return wn(n)},play(){this.isStopped||(this.state==="finished"&&Dg(this),this.isCancelled=!1,cf(this),ji(this,(n,e)=>{ui(n,e),n.play()}),Ar(this,!1,!0))},pause(){uf(this),ji(this,n=>ko(this,n)),Ar(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),ji(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),wr(this),Gl(this,"onCancel"),hf(this),this.isCancelling=!1,ji(this,n=>{ui(n),n.cancel()},!0),ff(this)},get time(){return this.isOffloaded&&this.tick(Ut.now()),wn(this.currentTime)},set time(n){Cg(this,tn(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(Ut.now()),this.playbackSpeed=n,e&&Cg(this,this.currentTime),ji(this,t=>t.playbackRate=n),Ar(this)},attachTimeline(n){return kl.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},bv={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||Rr(),wn(this.calculatedDuration)},get iterationDuration(){return this.duration+wn(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},Pg=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},Ig,zs=()=>{Ig||(Ig=!0,Pg(Tr.prototype,Mv),Pg(zo.prototype,bv),Nf.retime=Rg)};function Uf(n,e){if(n)return typeof n=="function"?Cr()?Ps(n,e):"ease-out":Es(n)?Ni(n):Array.isArray(n)?n.map(t=>Uf(t,e)||Go.easeOut):Go[n]}function ks(n){return typeof n=="function"&&"applyToOptions"in n}var Lg=30,Ng=n=>!isNaN(parseFloat(n)),Ug={current:void 0},jl=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Ut.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Ng(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new dr)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let s=(t=this.events||(this.events={})).change||(t.change=new dr);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){kt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=Ut.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=Ut.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Ng(e)),e!==i&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){Ug.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=Ut.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Lg)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Lg),{current:i,prevFrameValue:s}=this;return Ih(typeof i=="number"&&typeof s=="number"?i-s:parseFloat(i)-parseFloat(s),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,s;s=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),t?.()}),i||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Ui(n,e){return new jl(n,e)}var Ff=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(An.test(n)||n==="0")&&!n.startsWith("url("));function Tv(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function Fg(n,e,t,i){let s=n[0];if(s===null)return!1;if(e==="display"||e==="visibility")return!0;let r=n[n.length-1],o=Ff(s,e),a=Ff(r,e);return!o||!a?!1:Tv(n)||(t==="spring"||ks(t))&&i}var wv={type:"spring",stiffness:500,damping:25,restSpeed:10},Av=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),Ev={type:"keyframes",duration:.8},Rv={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Og=(n,{keyframes:e})=>e.length>2?Ev:yn.has(n)?n.startsWith("scale")?Av(e[1]):wv:Rv;function Bg(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function Vg(n,e){let t=n?.[e]??n?.default??n;return t!==n?Bg(t,n):t}var Cv=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function zg(n){for(let e in n)if(!Cv.has(e))return!0;return!1}function Of(n){n.duration=0,n.type="keyframes"}function kg(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function Pv(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!Iv(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var Iv=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function Dv(n,e,t,i){let s={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,zg(e)||Object.assign(s,Og(n,{keyframes:t})),s.duration&&(s.duration=tn(s.duration)),s.repeatDelay&&(s.repeatDelay=tn(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(en.instantAnimations||en.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(r||o)&&Of(s),s.allowFlatten=!e.type&&!e.ease,kg(s),{transition:e,base:s,isInstant:r,isSkipped:o,isLong:t.length>2,target:t[1]}}function Lv(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=Ii(e)?e:Wn(e)}return n.ease}function Nv(n,e,t,i,s){let r=n.plans||(n.plans={}),o=r[e];return(!o||!Pv(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[e]=Dv(e,t,i,s)),o}function Gg(n,e){let{type:t,repeat:i=0,repeatType:s,pseudoElement:r}=n,{duration:o=300}=n;if(ks(t))Cr()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==On)return!1;let a=Uf(e==="anticipate"||e==="backInOut"||e==="circInOut"?Wn(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},l?a:void 0]}function Uv(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return Yl(t),t}function Fv(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,s=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",r=s+i;if(!e[r]){let o=Is(n,i,li);e[r]={ease:o.ease,duration:tn(o.duration),type:On,curve:s}}Object.assign(n,e[r])}function Ov(n,e,t,i,s){let{options:r}=n,o=(l,c)=>{let{name:u,type:h,velocity:f,delay:d}=r,g=Fg(l,u,h,f);if(g||((en.instantAnimations||!d)&&n.update(mr(l,r,c)),l[0]=l[l.length-1],Of(r),r.repeat=0),r.finalKeyframe=c,r.keyframes=l,s&&g&&Fv(r,s),g&&!n.composition&&Sg(r)){Il(r,On);let{plan:_}=n,p=r.type===On?_.waapi??(_.waapi=Gg(r,_.base.ease)):Gg(r,_.base.ease);if(n.isStopped||e.isStopped)return;if(p)try{return e.pool(n,t.owner.current,p)}catch{}}n.init()},a=i&&(i.KeyframeResolver||Er);if(a){let l=new a(r.keyframes,o,r.name,t,i);n.resolver=l,l.scheduleResolve()}else o(Uv(r.keyframes,t))}var Ql=(n,e,t,i,s={},r,o,a,l)=>c=>{let u=n||{},h=Vg(s,e)||{},f=Array.isArray(i)?i:[null,i],d=Nv(u,e,h,f,o),{base:g}=d,_=d.isSkipped?0:-((s.elapsed||0)-tn(h.delay||s.delay||0));if(g.from!==void 0&&(f[0]=g.from),(d.isSkipped||d.isInstant&&!_)&&!l&&t.get()!==void 0){let P=mr(f,h);if(P!==void 0){kt.update(()=>{t.set(P),h.onUpdate?.(P),c(),h.onComplete?.()});return}}let p="velocity"in h?h.velocity:t.getVelocity(),x=r?.(e,t,a),b=u.animation||(u.animation=new Tr(g.driver)),A=b.options;g.autoplay===!1&&(A.autoplay=!1),A.startTime??(A.startTime=g.startTime);let S=l||g.isSync?void 0:o,E={...g,element:S,ease:x?g.ease:Lv(d),keyframes:f,times:h.times,delay:_,velocity:p,motionValue:t},{type:M}=E,m=x&&(M==="spring"||M===li)&&!p&&(u.springs||(u.springs={})),v=b.add(E,t,d,c);return v.composition=x,Ov(v,b,t,S,m),n||b.start(),v};var Bv=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Vv(n){let e=Bv.exec(n);if(!e)return[,];let[,t,i,s]=e;return[`--${t??i}`,s]}function Bf(n,e,t=1){let[i,s]=Vv(n);if(!i)return;let r=window.getComputedStyle(e).getPropertyValue(i);if(r){let o=r.trim();return To(o)?parseFloat(o):o}return xr(s)?Bf(s,e,t+1):s}var ec=new Set(["width","height","top","left","right","bottom",...En]);var Gs=n=>!!(n&&n.getVelocity);var Hg={test:n=>n==="auto",parse:n=>n};var Wg=n=>e=>e.test(n);var zv=[Tl,Ve,Ki,Xn,_m,xm,Hg],Vf=n=>zv.find(Wg(n));function Xg(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||wo(n):!0}var kv=new Set(["auto","none","0"]);function qg(n,e,t){let i=0,s;for(;i<n.length&&!s;){let r=n[i];typeof r=="string"&&!kv.has(r)&&Xh(r)&&(s=n[i]),i++}if(s&&t)for(let r of e)n[r]!==s&&(n[r]=ql(t,s))}var tc=class extends Er{constructor(e,t,i,s,r){super(e,t,i,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,s=e[0]??i?.get();if(!t?.current||s===void 0)return!1;for(let r=0;r<e.length;r++)if(bl(r?e[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let h=e[u];if(typeof h=="string"&&(h=h.trim(),xr(h))){let f=Bf(h,t.current);f!==void 0&&(e[u]=f),u===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!ec.has(i)||e.length!==2)return;let[s,r]=e;if(typeof s=="number"&&typeof r=="number")return;let o=Vf(s),a=Vf(r),l=bl(s),c=bl(r);if(l!==c&&$l[i]){this.needsMeasurement=!0;return}if(o!==a)if(yf(o)&&yf(a))for(let u=0;u<e.length;u++){let h=e[u];typeof h=="string"&&(e[u]=parseFloat(h))}else $l[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let s=0;s<e.length;s++)(e[s]===null||Xg(e[s]))&&i.push(s);i.length&&qg(e,i,t)}measure(){let{element:e,name:t}=this;return $l[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let s=t[t.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,s=t[i];t[i]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function zf(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let s=ws(0,e,i);n.push(Yn(t,1,s))}}var kf=[];function Gf(n){nc(n),kf.unshift(n)}function nc(n){Ci(kf,n)}function Hf(n){return kf.find(e=>e.test(n))}function ic(n,e,t={},i,s){zs();let r=[],{velocity:o,path:a}=t,l=s||{},c=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,r));let u=!1,h=i?.current instanceof HTMLElement;if(h)for(let d in e)u||(u=yn.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let g=e[d];if(g===void 0)continue;let _=n(d),p=_.get();if(p!==void 0&&!_.isAnimating()&&!Array.isArray(g)&&g===p&&!o){kt.update(()=>_.set(g));continue}_.run(Ql(l,d,_,g,c&&ec.has(d)?{type:!1}:t,Eg,i,u)),_.animation&&r.push(_.animation),h&&!(yn.has(d)||es.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&rf(i.current,_)}s||l.animation?.start();let{transitionEnd:f}=e;if(f){let d=()=>kt.update(()=>{for(let g in f)n(g).set(f[g])});r.length?Promise.all(r).then(d):d()}return r}function Yg(n,e,t,i,s){return ic(r=>{let o=n.getValue(r);if(!o){let a=e[r],l=Gv(a)??n.readValue(r,a);o=n.getValue(r,l)}return o},e,t,i,s)}var Wf=(n,e,t,i,s,r)=>Yg(n.node(e),t,i,s,r);function Gv(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var Ir=new WeakMap;function $g(n){return Ts(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Wo(n){return Ts(n)&&"ownerSVGElement"in n}var vn={};function Xf(n){return vn.current?.add(n),n}var qf=n=>vn.current?vn.current.bind(n):n;function Xo(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:vn.current?.root||document,s=t?.[n]??i.querySelectorAll(n);return s?Array.from(s):[]}return Array.from(n).filter(i=>i!=null)}var Zg=()=>({min:0,max:0}),Kg=()=>({x:Zg(),y:Zg()});var Hv={},Jg=new Map;function Wv(n){let e=Jg.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let s=0;s<i.length;s++)i[s].flush();t.nodes.length&&n(t.flush)}};Jg.set(n,e=t)}return e}var sc=class{constructor(e=kt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=Wv(e)}set(e,t,i){this.unbind(e);let{latestValues:s,isSync:r,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(s[e]=l,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=c=>{r&&nn.isProcessing?i?.(c):(s[e]=c,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===i&&(s[r]=s[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=Ui(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let s=0;s<i;s++)if(t[s]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let s in t){let r=t[s]?.render;r&&i[s]!==void 0&&(!e||e(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return Kg()}getProps(){return Hv}};function Dr(n,{step:e,sync:t,nodes:i,...s}={}){let r=new WeakMap,o=c=>{let u=i?.get(c);return u?.bind===n?u:r.get(c)},a=c=>{let u=o(c);return u||(u=new sc(e,t),u.current=c,u.bind=n,u.read=s.read,(i&&!i.has(c)?i:r).set(c,u)),u};return Object.assign((c,u)=>{let h=a(c),f=[];for(let d in u)f.push(n(c,h,d,u[d]));return()=>{for(let d of f)d()}},s,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var oc=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},Xv=/^(c[xy]|r[xy]?)$/,rc=(n,e)=>Qi(n.latestValues[e],hi[e]||(Xv.test(e)?Ve:void 0)),qv={},Yv=(n,e,t)=>{let i=oc(e,"transform",()=>{let o=[],a=f=>e.values?.get(f)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",h=()=>{Mr.get(n)?.check();let{latestValues:f}=e;if(f.transform)return;let{transformTemplate:d}=e.getProps(),g=Jl(f,d?{}:qv,d,l),_=g==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=_?"translateX(0px)":g,_&&e.schedule?.(h),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=f.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(h,{keys:o})}),{keys:s}=i,r=t?En.indexOf(t):-1;if(r>=0&&!s.includes(t)){let o=s.length;for(;o&&En.indexOf(s[o-1])>r;)o--;s.splice(o,0,t)}return i},Yf=(n,e,t)=>yn.has(t)?Yv(n,e,t):t.startsWith("origin")?oc(e,"origin",()=>()=>{n.style.transformOrigin=`${rc(e,"originX")??"50%"} ${rc(e,"originY")??"50%"} ${rc(e,"originZ")??0}`}):$v(n,e,t),$v=(n,e,t)=>{let i=es.has(t);return()=>{if(!i){let s=e.values?.get(t);s?.isAnimating()&&Dl.mark?.(n,s)}Cs(n,t,rc(e,t))}},Zv=(n,e,t,i)=>e.set(t,i,Yf(n,e,t)),jg=n=>$g(n)||Wo(n),ac=(n,e)=>{if(yn.has(e))return og(n,e);let t=getComputedStyle(n),i=Rs(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},$f=Dr(Zv,{nodes:Ir});function qo(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var Qg=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Kv(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var Zf=(n,{latestValues:e},t,i=t)=>{let s=Kv(n,i);!s&&(i.startsWith("data")||i.startsWith("aria"))&&(i=qo(i));let r=hi[t]||hi[i];return s?()=>{n[i]=Qi(e[t],hi[t])}:()=>{let o=Qi(e[t],r);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var Jv=n=>yn.has(n)||n.startsWith("origin")||Rs(n),jv=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!yn.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:oc(e,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):t.startsWith("attr")?Zf(n,e,t,t0(t)):t==="d"?()=>{let s=i.d?.replace(/path\(|["')]/g,"");s===void 0?n.removeAttribute(t):n.setAttribute(t,s)}:(Jv(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?Yf:Zf)(n,e,t)},Qv=(n,e,t,i)=>e.set(t,i,jv(n,e,t)),e0=(n,e)=>yn.has(e)?hi[e]?.default||0:Rs(e)||Qg.includes(e)?ac(n,e)||n.getAttribute(qo(e))||0:(e=t0(e),n.getAttribute(qo(e))??n.getAttribute(e)??void 0),Kf=Dr(Qv,{nodes:Ir});function t0(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function n0({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function i0(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function s0(n,e){return n0(i0(n.getBoundingClientRect(),e))}var eS=()=>(Object.assign($f,{test:jg,read:ac}),Object.assign(Kf,{test:Wo,read:e0}),[$f,Kf]),tS=eS();function nS(){return s0(this.current)}function r0(n){let e=tS[Wo(n)?1:0],t=Ir.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=tc,t.measureViewportBox=nS,t.read||(t.read=e.read)),t}function Jf(n,e,t,i=r0(n),s){return vn.current?.track(n),ic(r=>i.getValue(r,null),e,t,i,s)}var jf=Dr((n,e,t,i)=>e.set(t,i,(s=i.get())=>{n[t]=s}),{test:n=>Ts(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});function Lr(n=.1,{startDelay:e=0,from:t=0,ease:i,grid:s}={}){let r={};return(o,a)=>{let l=r[a];if(!l){let[h,f]=s||[1/0,1],d=Math.min(h,a)-1,g=Math.max(f,Math.ceil(a/h))-1,_=typeof t=="number",p=t==="first"?0:t==="last"?1:.5,x=_?t%h:d*p,b=_?Math.floor(t/h):g*p;l=r[a]=[];for(let A=0;A<a;A++){let S=A%h,E=Math.floor(A/h),M=Math.min(S,d-S),m=Math.min(E,g-E);if(t==="random"){let v=Math.random()*(A+1)|0;l[A]=l[v],l[v]=A}else l[A]=t==="edges"?Math.min(d?M:m,g?m:M):Math.hypot(S-x,E-b)}l.push(s?Math.max(...l):a)}let c=n*l[o],u=n*l[a];return i&&u&&(c=Wn(i)(c/u)*u),e+c}}function Yo(n,e,t){zs();let i=Gs(n)?n:Ui(n);return i.run(Ql(void 0,"",i,e,t)),i.animation}function $o(n){return typeof n=="object"&&!Array.isArray(n)}function lc(n,e,t,i){return n==null?[]:typeof n=="string"&&$o(e)?Xo(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(s=>s!=null):[n]}function o0(n,e,t){return n*(e+1)+t*e}function Qf(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function a0(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Qf(e,i)??n}function iS(n,e,t){for(let i=0;i<n.length;i++){let s=n[i];s.at>e&&s.at<t&&(Ci(n,s),i--)}}function c0(n,e,t,i,s,r){let o=l0.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>s&&iS(n,s,r);for(let a=0;a<e.length;a++){let l=Yn(s,r,i[a]);l>o&&(o=l),n.push({value:e[a],at:l,easing:Ro(t,a)})}l0.set(n,o)}var l0=new WeakMap;function u0(n,e,t=0){let i=e+1+e*t;for(let s=0;s<n.length;s++)n[s]=n[s]/i}function h0(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var sS="easeInOut",rS=20;function p0(n,{defaultTransition:e={},...t}={},i,s,r){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,h=0,f=0,d=0,g=(x,b)=>{let A=b,S=E=>typeof E=="number"?b+E:a0(f,E,h,u);for(let E=0;E<x.length;E++){let M=x[E];if(typeof M=="string"){u.set(M,f);continue}else if(!Array.isArray(M)){let B=M.at===void 0?f:S(M.at);"sequence"in M?(h=f=B,f=g(M.sequence,B),h=B,A=Math.max(A,f)):u.set(M.name,B);continue}let[m,v,P={}]=M;P.at!==void 0&&(f=S(P.at));let R=0,N=(B,L,V,G=0,te=0)=>{let z=oS(B),{delay:oe=0,times:W=Ls(z),type:le=e.type||"keyframes",repeat:Se,repeatType:Ee,repeatDelay:nt=0,...j}=L,{ease:ue=e.ease||"easeOut",duration:$}=L;V.mixer||(V.mixer=L.mixer);let K=typeof oe=="function"?oe(G,te):oe,Z=z.length,se=ks(le)?le:s?.[le||"keyframes"];if(Z<=2&&se){let et=100;if(Z===2&&cS(z)){let ce=z[1]-z[0];et=Math.abs(ce)}let X={...e,...j};$!==void 0&&(X.duration=tn($));let ie=Is(X,et,se);ue=ie.ease,$=ie.duration}$??($=o);let Qe=f+K;W.length===1&&W[0]===0&&(W[1]=1);let fe=W.length-z.length;if(fe>0&&zf(W,fe),z.length===1&&z.unshift(null),Se&&typeof process<"u",Se&&Se<rS){let et=$>0?nt/$:0;$=o0($,Se,nt);let X=[...z],ie=[...W];ue=Array.isArray(ue)?[...ue]:[ue];let ce=[...ue],be=Ee==="reverse"||Ee==="mirror",he=X,ze=ce;be&&(he=[...X].reverse(),Ee==="reverse"&&(ze=[...ce].reverse().map(Ie=>typeof Ie=="function"?As(Ie):Ie)));for(let Ie=0;Ie<Se;Ie++){let $e=be&&Ie%2===0,We=$e?he:X,tt=$e?ze:ce,I=(Ie+1)*(1+et);et>0&&(z.push(z[z.length-1]),W.push(I),ue.push("linear")),z.push(...We);for(let dt=0;dt<We.length;dt++)W.push(ie[dt]+I),ue.push(dt===0?"linear":Ro(tt,dt-1))}u0(W,Se,et)}let Oe=Qe+$;c0(V,z,ue,W,Qe,Oe),R=Math.max(K+$,R),d=Math.max(Oe,d)};if(Gs(m)){let B=f0(m,l);N(v,P,d0("default",B))}else{let B=lc(m,v,i,c),L=B.length;for(let V=0;V<L;V++){v=v,P=P;let G=B[V],te=f0(G,l);for(let z in v)N(v[z],aS(P,z),d0(z,te),V,L)}}h=f,f+=R,A=Math.max(A,f)}return A};g(n,0),r&&(r.duration=d,r.labels=u);let{type:_,...p}=e;return l.forEach((x,b)=>{for(let A in x){let S=x[A];S.sort(h0);let E=[],M=[],m=[];for(let P=0;P<S.length;P++){let{at:R,value:N,easing:B}=S[P];E.push(N),M.push(ws(0,d,R)),m.push(B||"easeOut")}M[0]!==0&&(M.unshift(0),E.unshift(E[0]),m.unshift(sS)),M[M.length-1]!==1&&(M.push(1),E.push(null)),a.has(b)||a.set(b,{keyframes:{},transition:{}});let v=a.get(b);v.keyframes[A]=E,v.transition[A]={...p,duration:d,ease:m,times:M,mixer:S.mixer||e.mixer,...t}}}),a}function f0(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function d0(n,e){return e[n]||(e[n]=[]),e[n]}function oS(n){return Array.isArray(n)?n:[n]}function aS(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var lS=n=>typeof n=="number",cS=n=>n.every(lS);function uS(n,e){return Gs(n)||typeof n=="number"||typeof n=="string"&&!$o(e)}function cc(n,e,t,i,s){let r=[];if(uS(n,e))r.push(Yo(n,$o(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return r;let o=lc(n,e,i),a=o.length,l=s||{};for(let c=0;c<a;c++){let u=o[c],h=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?r.push(...Jf(u,e,h,void 0,l)):r.push(...Wf(Hf(u)??jf,u,e,h,void 0,l))}s||l.animation?.start()}return r}function m0(n,e,t,i){let s=[],r=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],h=Ui(0);return h.on("change",u),c.length===1?[h,[0,1]]:c.length===2?[h,[0,1],c[1]]:[h,c[1],c[2]]}return c}),o=p0(r,e,t,{spring:li},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},h)=>{s.push(...cc(h,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),s}var g0=0;function Nr({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},s,r,o){let a=s+e,l=o===void 0;if(l){let c=Math.max(0,r-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,r=Math.min(c-o*a,s)}return t!=="loop"&&o%2&&(r=s-r),[o,l?r:i+o*a+r]}function hS(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var x0=(n,e)=>e===void 0?n:{name:n,at:e};function _0(n){n.pause(),n.time=0,n.stop()}var Zo=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=vn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},zs(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(s=>this.add(s)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new fr(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+g0++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+g0++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,s=this.time,[r]=Nr(this.options,i,s),o=Nr(this.options,i,t,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return bf(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(_0(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,_0(t)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...h}=this.options,f={};u?.reduceMotion!==void 0&&(f.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(f.skipAnimations=u.skipAnimations),Object.assign(f,h);let d=new Map,g={},_=vn.current;vn.current=this.motionScope;let p;try{p=m0(this.toSequence(d),{defaultTransition:s,...f},u,g)}finally{vn.current=_}let x=g.labels,b=f.duration??g.duration,A=g.duration?b/g.duration:1;if(x.forEach((R,N)=>x.set(N,R*A)),this.markers=[],d.forEach((R,N)=>{R.time=x.get(N),x.delete(N),b=Math.max(b,R.time),this.markers.push(R)}),this.markers.sort((R,N)=>R.time-N.time),this.labels=x,this.totalDuration=b,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let R=this.clock=Ui(0);R.on("change",N=>R===this.clock&&this.onClock(N)),p.unshift(this.clockAnimation=Yo(R,[0,b],{...f,duration:b,ease:"linear"}))}let S=this.group=new fr(p),{delay:E=0,repeat:M=0,repeatDelay:m=0}=this.options,[v,P]=Nr(this.options,e,i);i>E&&(i=Nr(this.options,b,Math.min(P,b),v)[1]),this.isDone&&i<E+(M+1)*(b+m)-m&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),i&&(S.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:s})=>s?(e.set(s.name,s),x0(s.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?x0(t,i):i===void 0?t:Array.isArray(t)?hS(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:Qf(e,this.labels)??this.time}currentRepeat(){return Nr(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:s,repeatType:r="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,s?.(),t=r==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,s=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&s(this.stopAt)&&(t=this.stopAt);let r=i?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Nr(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,s=this.speed<0&&i||t,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Ci(e.animations,this)})}};function fS(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function y0(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function s(r,o,a){let l=vn.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),i!==void 0&&(c.skipAnimations=i);let u;if(fS(r)){let h={...c,...o,scope:e};l&&(h.defaultTransition={...l,...h.defaultTransition}),h.reduceMotion=o?.reduceMotion??h.defaultTransition?.reduceMotion??t,u=new Zo(r,h)}else{let{onComplete:h,...f}=a||{},d={...c,...l,...f},{onUpdate:g}=f,_=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[r,o],{...d,onUpdate:void 0}]:[r,o,d];u=new Zo([_],{...c,onComplete:h,scope:e},cc(r,o,d,e))}return u}return s}var cn=Object.assign(y0(),{addEffect:Gf,removeEffect:nc});var dS={some:0,all:1};function uc(n,e,{root:t,margin:i,amount:s="some"}={}){let r=Xo(n);e=qf(e);let o=new WeakMap,a=c=>{c.forEach(u=>{let h=o.get(u.target);if(u.isIntersecting!==!!h)if(u.isIntersecting){let f=e(u.target,u);typeof f=="function"?o.set(u.target,f):l.unobserve(u.target)}else typeof h=="function"&&(h(u),o.delete(u.target))})},l=new IntersectionObserver(a,{root:t,rootMargin:i,threshold:typeof s=="number"?s:dS[s]});return r.forEach(c=>l.observe(c)),Xf(()=>l.disconnect())}var ts=!0;var v0=globalThis.process?.env?.NODE_ENV,pS=v0&&!v0.toLowerCase().startsWith("prod");var PN=String.raw,td=String.raw,S0=ts&&(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0})(),M0=ts&&typeof CSS<"u"&&CSS.supports&&CSS.supports("line-height","mod(1,1)"),dc=ts&&typeof matchMedia<"u"?matchMedia("(prefers-reduced-motion: reduce)"):null,Jo="--_number-flow-d-opacity",pc="--_number-flow-d-width",Ko="--_number-flow-dx",mc="--_number-flow-d",b0=(()=>{try{return CSS.registerProperty({name:Jo,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:Ko,syntax:"<length>",inherits:!0,initialValue:"0px"}),CSS.registerProperty({name:pc,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:mc,syntax:"<number>",inherits:!0,initialValue:"0"}),!0}catch{return!1}})(),fc="round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)",ns=`calc(${fc} * 2)`,ed="var(--number-flow-mask-width, 0.5em)",Hs=`calc(${ed} / var(--scale-x))`,hc="#000 0, transparent 71%",gc=td`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:1}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${pc}) / var(--width));transform:translateX(var(${Ko})) scaleX(var(--scale-x));margin:0 calc(-1 * ${ed});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${Hs},#000 calc(100% - ${Hs}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${ns},#000 calc(100% - ${ns}),transparent 100% ),radial-gradient(at bottom right,${hc}),radial-gradient(at bottom left,${hc}),radial-gradient(at top left,${hc}),radial-gradient(at top right,${hc});-webkit-mask-size:100% calc(100% - ${ns} * 2),calc(100% - ${Hs} * 2) 100%,${Hs} ${ns},${Hs} ${ns},${Hs} ${ns},${Hs} ${ns};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${fc} ${ed};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${Ko})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${mc})}.digit__num,.number .section::after{padding:${fc} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${Jo}))}`,T0=ts&&typeof HTMLElement<"u"?HTMLElement:class{},w0=td`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:1}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${fc} 0}.symbol{white-space:pre}`;var A0=(n="")=>td`:where(number-flow${n}){line-height:1}number-flow${n} > span{font-kerning:none;display:inline-block;padding:${ns} 0}`;var is=(n,e,t)=>{let i=document.createElement(n),[s,r]=Array.isArray(e)?[void 0,e]:[e,t];return s&&Object.assign(i,s),r?.forEach(o=>i.appendChild(o)),i},xS=(n,e)=>{var t;return e==="left"?n.offsetLeft:(((t=n.offsetParent instanceof HTMLElement?n.offsetParent:null)==null?void 0:t.offsetWidth)??0)-n.offsetWidth-n.offsetLeft},_S=n=>n.offsetWidth>0&&n.offsetHeight>0,E0=(n,e)=>{ts&&typeof HTMLElement<"u"&&typeof customElements<"u"&&!customElements.get(n)&&customElements.define(n,e)};function yS(n,e,{reverse:t=!1}={}){let i=n.length;for(let s=t?i-1:0;t?s>=0:s<i;t?s--:s++)e(n[s],s)}function R0(n,e,t,i){let s=e.formatToParts(n);t&&s.unshift({type:"prefix",value:t}),i&&s.push({type:"suffix",value:i});let r=[],o=[],a=[],l=[],c={},u=_=>`${_}:${c[_]=(c[_]??-1)+1}`,h="",f=!1,d=!1;for(let _ of s){h+=_.value;let p=_.type==="minusSign"||_.type==="plusSign"?"sign":_.type;p==="integer"?(f=!0,o.push(..._.value.split("").map(x=>({type:p,value:parseInt(x)})))):p==="group"?o.push({type:p,value:_.value}):p==="decimal"?(d=!0,a.push({type:p,value:_.value,key:u(p)})):p==="fraction"?a.push(..._.value.split("").map(x=>({type:p,value:parseInt(x),key:u(p),pos:-1-c[p]}))):(f||d?l:r).push({type:p,value:_.value,key:u(p)})}let g=[];for(let _=o.length-1;_>=0;_--){let p=o[_];g.unshift(p.type==="integer"?{...p,key:u(p.type),pos:c[p.type]}:{...p,key:u(p.type)})}return{pre:r,integer:g,fraction:a,post:l,valueAsString:h,value:typeof n=="string"?parseFloat(n):n}}var nd=M0&&S0&&b0,jo=class extends T0{constructor(){super(),this.created=!1,this.batched=!1,this._preUpdated=!1;let{animated:e,...t}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,t)}get animated(){return this._animated}set animated(e){var t;this.animated!==e&&(this._animated=e,(t=this.shadowRoot)==null||t.getAnimations().forEach(i=>i.finish()))}set data(e){var t,i;if(e==null||e===this._data)return;let{pre:s,integer:r,fraction:o,post:a,value:l}=e;if(this.created){let c=this._data;this._data=e,this.computedTrend=typeof this.trend=="function"?this.trend(c.value,l):this.trend,this.computedAnimated=nd&&this._animated&&(!this.respectMotionPreference||!((t=dc)!=null&&t.matches))&&_S(this)&&this.ownerDocument.visibilityState==="visible",(i=this.plugins)==null||i.forEach(u=>{var h;return(h=u.onUpdate)==null?void 0:h.call(u,e,c,this)}),this.batched||this.willUpdate(),this._pre.update(s),this._num.update({integer:r,fraction:o}),this._post.update(a),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:"open"});try{this._internals??(this._internals=this.attachInternals()),this._internals.role="img"}catch{}let c=document.createElement("style");this.nonce&&(c.nonce=this.nonce),c.textContent=gc,this.shadowRoot.appendChild(c),this._pre=new yc(this,s,{justify:"right",part:"left"}),this.shadowRoot.appendChild(this._pre.el),this._num=new id(this,r,o),this.shadowRoot.appendChild(this._num.el),this._post=new yc(this,a,{justify:"left",part:"right"}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){var e;this._preUpdated=nd&&this._animated&&(!this.respectMotionPreference||!((e=dc)!=null&&e.matches))&&this.ownerDocument.visibilityState==="visible",this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event("animationsstart")),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(t=>t.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event("animationsfinish")),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};jo.defaultProps={transformTiming:{duration:900,easing:"linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"},spinTiming:void 0,opacityTiming:{duration:450,easing:"ease-out"},animated:!0,trend:(n,e)=>Math.sign(e-n),respectMotionPreference:!0,plugins:void 0,digits:void 0};var id=class{constructor(e,t,i,{className:s,...r}={}){this.flow=e,this._integer=new _c(e,t,{justify:"right",part:"integer"}),this._fraction=new _c(e,i,{justify:"left",part:"fraction"}),this._inner=is("span",{className:"number__inner"},[this._integer.el,this._fraction.el]),this.el=is("span",{...r,part:"number",className:`number ${s??""}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:e,fraction:t}){this._integer.update(e),this._fraction.update(t)}didUpdate(){let e=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let t=this._prevLeft-e.left,i=this.el.offsetWidth,s=this._prevWidth-i;this.el.style.setProperty("--width",String(i)),this.el.animate({[Ko]:[`${t}px`,"0px"],[pc]:[s,0]},{...this.flow.transformTiming,composite:"accumulate"})}},xc=class{constructor(e,t,{justify:i,className:s,...r},o){this.flow=e,this.children=new Map,this.onCharRemove=l=>()=>{this.children.delete(l)},this.justify=i;let a=t.map(l=>this.addChar(l).el);this.el=is("span",{...r,className:`section section--justify-${i} ${s??""}`},o?o(a):a)}addChar(e,{startDigitsAtZero:t=!1,...i}={}){let s=e.type==="integer"||e.type==="fraction"?new ea(this,e.type,t?0:e.value,e.pos,{...i,onRemove:this.onCharRemove(e.key)}):new sd(this,e.type,e.value,{...i,onRemove:this.onCharRemove(e.key)});return this.children.set(e.key,s),s}unpop(e){e.el.removeAttribute("inert"),e.el.style.top="",e.el.style[this.justify]=""}pop(e){e.forEach(t=>{t.el.style.top=`${t.el.offsetTop}px`,t.el.style[this.justify]=`${xS(t.el,this.justify)}px`}),e.forEach(t=>{t.el.setAttribute("inert",""),t.present=!1})}addNewAndUpdateExisting(e){let t=new Map,i=new Map,s=this.justify==="left",r=s?"prepend":"append";if(yS(e,o=>{let a;this.children.has(o.key)?(a=this.children.get(o.key),i.set(o,a),this.unpop(a),a.present=!0):(a=this.addChar(o,{startDigitsAtZero:!0,animateIn:!0}),t.set(o,a)),this.el[r](a.el)},{reverse:s}),this.flow.computedAnimated){let o=this.el.getBoundingClientRect();t.forEach(a=>{a.willUpdate(o)})}t.forEach((o,a)=>{o.update(a.value)}),i.forEach((o,a)=>{o.update(a.value)})}willUpdate(){let e=this.el.getBoundingClientRect();this._prevOffset=e[this.justify],this.children.forEach(t=>t.willUpdate(e))}didUpdate(){let e=this.el.getBoundingClientRect();this.children.forEach(s=>s.didUpdate(e));let t=e[this.justify],i=this._prevOffset-t;i&&this.children.size&&this.el.animate({transform:[`translateX(${i}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}},_c=class extends xc{update(e){let t=new Map;this.children.forEach((i,s)=>{e.find(r=>r.key===s)||t.set(s,i),this.unpop(i)}),this.addNewAndUpdateExisting(e),t.forEach(i=>{i instanceof ea&&i.update(0)}),this.pop(t)}},yc=class extends xc{update(e){let t=new Map;this.children.forEach((i,s)=>{e.find(r=>r.key===s)||t.set(s,i)}),this.pop(t),this.addNewAndUpdateExisting(e)}},Qo=class{constructor(e,t,{onRemove:i,animateIn:s=!1}={}){this.flow=e,this.el=t,this._present=!0,this._remove=()=>{var r;this.el.remove(),(r=this._onRemove)==null||r.call(this)},this.el.classList.add("animate-presence"),this.flow.computedAnimated&&s&&this.el.animate({[Jo]:[-.9999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),this._onRemove=i}get present(){return this._present}set present(e){if(this._present!==e){if(this._present=e,e?this.el.removeAttribute("inert"):this.el.setAttribute("inert",""),!this.flow.computedAnimated){e||this._remove();return}this.el.style.setProperty("--_number-flow-d-opacity",e?"0":"-.999"),this.el.animate({[Jo]:e?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),e?this.flow.removeEventListener("animationsfinish",this._remove):this.flow.addEventListener("animationsfinish",this._remove,{once:!0})}}},vc=class extends Qo{constructor(e,t,i,s){super(e.flow,i,s),this.section=e,this.value=t,this.el=i}},ea=class extends vc{constructor(e,t,i,s,r){var o,a;let l=(((a=(o=e.flow.digits)==null?void 0:o[s])==null?void 0:a.max)??9)+1,c=Array.from({length:l}).map((h,f)=>{let d=is("span",{className:"digit__num"},[document.createTextNode(String(f))]);return f!==i&&d.setAttribute("inert",""),d.style.setProperty("--n",String(f)),d}),u=is("span",{part:`digit ${t}-digit`,className:"digit"},c);u.style.setProperty("--current",String(i)),u.style.setProperty("--length",String(l)),super(e,i,u,r),this.pos=s,this._onAnimationsFinish=()=>{this.el.classList.remove("is-spinning")},this._numbers=c,this.length=l}willUpdate(e){let t=this.el.getBoundingClientRect();this._prevValue=this.value;let i=t[this.section.justify]-e[this.section.justify],s=t.width/2;this._prevCenter=this.section.justify==="left"?i+s:i-s}update(e){this.el.style.setProperty("--current",String(e)),this._numbers.forEach((t,i)=>i===e?t.removeAttribute("inert"):t.setAttribute("inert","")),this.value=e}didUpdate(e){let t=this.el.getBoundingClientRect(),i=t[this.section.justify]-e[this.section.justify],s=t.width/2,r=this.section.justify==="left"?i+s:i-s,o=this._prevCenter-r;o&&this.el.animate({transform:[`translateX(${o}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"});let a=this.getDelta();a&&(this.el.classList.add("is-spinning"),this.el.animate({[mc]:[-a,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:"accumulate"}),this.flow.addEventListener("animationsfinish",this._onAnimationsFinish,{once:!0}))}getDelta(){var e;if(this.flow.plugins)for(let s of this.flow.plugins){let r=(e=s.getDelta)==null?void 0:e.call(s,this.value,this._prevValue,this);if(r!=null)return r}let t=this.value-this._prevValue,i=this.flow.computedTrend||Math.sign(t);return i<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:i>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:t}},sd=class extends vc{constructor(e,t,i,s){let r=is("span",{className:"symbol__value",textContent:i});super(e,i,is("span",{part:`symbol ${t}`,className:"symbol"},[r]),s),this.type=t,this._children=new Map,this._onChildRemove=o=>()=>{this._children.delete(o)},this._children.set(i,new Qo(this.flow,r,{onRemove:this._onChildRemove(i)}))}willUpdate(e){if(this.type==="decimal")return;let t=this.el.getBoundingClientRect();this._prevOffset=t[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let t=this._children.get(this.value);t&&(t.present=!1);let i=this._children.get(e);if(i)i.present=!0;else{let s=is("span",{className:"symbol__value",textContent:e});this.el.appendChild(s),this._children.set(e,new Qo(this.flow,s,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type==="decimal")return;let t=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],i=this._prevOffset-t;i&&this.el.animate({transform:[`translateX(${i}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};var C0=n=>[w0,A0(n),gc];var YN=C0(),vS="number-flow-connect",SS="number-flow-update";var rd=class extends jo{constructor(){super(...arguments),this.connected=!1}connectedCallback(){this.connected=!0,this.dispatchEvent(new Event(vS,{bubbles:!0}))}disconnectedCallback(){this.connected=!1}get value(){return this._value}update(e){(!this._formatter||this._prevFormat!==this.format||this._prevLocales!==this.locales)&&(this._formatter=new Intl.NumberFormat(this.locales,this.format),this._prevFormat=this.format,this._prevLocales=this.locales),e!=null&&(this._value=e),this.dispatchEvent(new Event(SS,{bubbles:!0})),this.data=R0(this._value,this._formatter,this.numberPrefix,this.numberSuffix)}};E0("number-flow",rd);var dx=0,Hd=1,px=2;var Ya=1,mx=2,po=3,gs=0,Yt=1,Nn=2,er=0,xs=1,$a=2,Wd=3,Xd=4,gx=5;var tr=100,xx=101,_x=102,yx=103,vx=104,Sx=200,Mx=201,bx=202,Tx=203,qd=204,Yd=205,wx=206,Ax=207,Ex=208,Rx=209,Cx=210,Px=211,Ix=212,Dx=213,Lx=214,Qc=0,eu=1,tu=2,Kr=3,nu=4,iu=5,su=6,ru=7,Iu=0,Nx=1,Ux=2,Mi=0,$d=1,Zd=2,Kd=3,Za=4,Jd=5,jd=6,Qd=7;var ep=300,Wi=301,_s=302,Ka=303,Ja=304,Jr=1e3,pi=1001,ou=1002,Bt=1003,Du=1004;var tp=1005;var Sn=1006,Fx=1007;var nr=1008;var bn=1009,np=1010,ip=1011,mo=1012,Lu=1013,ni=1014,Un=1015,ii=1016,Nu=1017,Uu=1018,ir=1020,sp=35902,rp=35899,op=1021,ap=1022,si=1023,mi=1026,bi=1027,Fu=1028,Ou=1029,ys=1030,Bu=1031;var Vu=1033,ja=33776,Qa=33777,el=33778,tl=33779,zu=35840,ku=35841,Gu=35842,Hu=35843,Wu=36196,Xu=37492,qu=37496,Yu=37488,$u=37489,nl=37490,Zu=37491,Ku=37808,Ju=37809,ju=37810,Qu=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,uh=36492,hh=36494,fh=36495,dh=36283,ph=36284,il=36285,mh=36286;var fa=2300,au=2301,Jc=2302,Id=2303,Dd=2400,Ld=2401,Nd=2402;var Ox=3200;var sl=0,Bx=1,Xi="",fn="srgb",da="srgb-linear",pa="linear",Et="srgb";var jc=7680;var Vx=519,zx=512,kx=513,Gx=514,lp=515,Hx=516,Wx=517,cp=518,up=519,Xx=35044;var hp="300 es",Vn=2e3,jr=2001;function MS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var bS={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bS.Float16Array=Float16Array);function TS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qx(){let n=ma("canvas");return n.style.display="block",n}var P0={},Qr=null;function fp(...n){let e="THREE."+n.shift();Qr?Qr("log",e,...n):console.log(e,...n)}function Yx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ct(...n){n=Yx(n);let e="THREE."+n.shift();if(Qr)Qr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Yx(n);let e="THREE."+n.shift();if(Qr)Qr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zn(...n){let e=n.join(" ");e in P0||(P0[e]=!0,ct(...n))}function $x(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zx={[Qc]:Qc,[tu]:su,[nu]:nu,[Kr]:iu,[eu]:eu,[su]:tu,[ru]:ru,[iu]:Kr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],I0=1234567,la=Math.PI/180,eo=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function dp(n,e){return(n%e+e)%e}function wS(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function AS(n,e,t){return n!==e?(t-n)/(e-n):0}function ca(n,e,t){return(1-t)*n+t*e}function ES(n,e,t,i){return ca(n,e,1-Math.exp(-t*i))}function RS(n,e=1){return e-Math.abs(dp(n,e*2)-e)}function CS(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function PS(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function IS(n,e){return n+Math.floor(Math.random()*(e-n+1))}function DS(n,e){return n+Math.random()*(e-n)}function LS(n){return n*(.5-Math.random())}function NS(n){n!==void 0&&(I0=n);let e=I0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function US(n){return n*la}function FS(n){return n*eo}function OS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function BS(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function rl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function VS(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var gh={DEG2RAD:la,RAD2DEG:eo,generateUUID:sr,clamp:_t,euclideanModulo:dp,mapLinear:wS,inverseLerp:AS,lerp:ca,damp:ES,pingpong:RS,smoothstep:CS,smootherstep:PS,randInt:IS,randFloat:DS,randFloatSpread:LS,seededRandom:NS,degToRad:US,radToDeg:FS,isPowerOfTwo:OS,ceilPowerOfTwo:BS,floorPowerOfTwo:rl,setQuaternionFromProperEuler:VS,normalize:Jx,denormalize:Kx},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let x=1-a;if(p<.9995){let b=Math.acos(p),A=Math.sin(b);x=Math.sin(x*b)/A,a=Math.sin(a*b)/A,l=l*x+f*a,c=c*x+d*a,u=u*x+g*a,h=h*x+_*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+g*a,h=h*x+_*a;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(D0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return od.copy(this).projectOnVector(e),this.sub(od)}reflect(e){return this.sub(od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},od=new F,D0=new xi,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],p=s[3],x=s[6],b=s[1],A=s[4],S=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*_+a*b+l*E,r[3]=o*p+a*A+l*M,r[6]=o*x+a*S+l*m,r[1]=c*_+u*b+h*E,r[4]=c*p+u*A+h*M,r[7]=c*x+u*S+h*m,r[2]=f*_+d*b+g*E,r[5]=f*p+d*A+g*M,r[8]=f*x+d*S+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ad.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ad.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ad=new ft,L0=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zS(){let n={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[da]:{primaries:e,whitePoint:i,transfer:pa,toXYZ:L0,fromXYZ:N0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:L0,fromXYZ:N0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Mt=zS();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,lu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ur===void 0&&(Ur=ma("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kS=0,to=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ld(s[o].image)):r.push(ld(s[o]))}else r=ld(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ld(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var GS=0,cd=new F,Mn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=Sn,o=nr,a=si,l=bn,c=n.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=sr(),this.name="",this.source=new to(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cd).x}get height(){return this.source.getSize(cd).y}get depth(){return this.source.getSize(cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=ep;Mn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(d+1)/2,E=(x+1)/2,M=(u+f)/4,m=(h+_)/4,v=(g+p)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=M/i,r=m/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=v/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=v/r),this.set(i,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new to(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends cu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uu=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=g,x[11]=_,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HS,e,WS)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ss.crossVectors(i,Rn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ss.crossVectors(i,Rn)),ss.normalize(),Sc.crossVectors(Rn,ss),s[0]=ss.x,s[4]=Sc.x,s[8]=Rn.x,s[1]=ss.y,s[5]=Sc.y,s[9]=Rn.y,s[2]=ss.z,s[6]=Sc.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],p=i[10],x=i[14],b=i[3],A=i[7],S=i[11],E=i[15],M=s[0],m=s[4],v=s[8],P=s[12],R=s[1],N=s[5],B=s[9],L=s[13],V=s[2],G=s[6],te=s[10],z=s[14],oe=s[3],W=s[7],le=s[11],Se=s[15];return r[0]=o*M+a*R+l*V+c*oe,r[4]=o*m+a*N+l*G+c*W,r[8]=o*v+a*B+l*te+c*le,r[12]=o*P+a*L+l*z+c*Se,r[1]=u*M+h*R+f*V+d*oe,r[5]=u*m+h*N+f*G+d*W,r[9]=u*v+h*B+f*te+d*le,r[13]=u*P+h*L+f*z+d*Se,r[2]=g*M+_*R+p*V+x*oe,r[6]=g*m+_*N+p*G+x*W,r[10]=g*v+_*B+p*te+x*le,r[14]=g*P+_*L+p*z+x*Se,r[3]=b*M+A*R+S*V+E*oe,r[7]=b*m+A*N+S*G+E*W,r[11]=b*v+A*B+S*te+E*le,r[15]=b*P+A*L+S*z+E*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],x=e[15],b=l*d-c*f,A=a*d-c*h,S=a*f-l*h,E=o*d-c*u,M=o*f-l*u,m=o*h-a*u;return t*(_*b-p*A+x*S)-i*(g*b-p*E+x*M)+s*(g*A-_*E+x*m)-r*(g*S-_*M+p*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],x=e[15],b=t*a-i*o,A=t*l-s*o,S=t*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,v=u*_-h*g,P=u*p-f*g,R=u*x-d*g,N=h*p-f*_,B=h*x-d*_,L=f*x-d*p,V=b*L-A*B+S*N+E*R-M*P+m*v;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/V;return e[0]=(a*L-l*B+c*N)*G,e[1]=(s*B-i*L-r*N)*G,e[2]=(_*m-p*M+x*E)*G,e[3]=(f*M-h*m-d*E)*G,e[4]=(l*R-o*L-c*P)*G,e[5]=(t*L-s*R+r*P)*G,e[6]=(p*S-g*m-x*A)*G,e[7]=(u*m-f*S+d*A)*G,e[8]=(o*B-a*R+c*v)*G,e[9]=(i*R-t*B-r*v)*G,e[10]=(g*M-_*S+x*b)*G,e[11]=(h*S-u*M-d*b)*G,e[12]=(a*P-o*N-l*v)*G,e[13]=(t*N-i*P+s*v)*G,e[14]=(_*A-g*E-p*b)*G,e[15]=(u*E-h*A+f*b)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,_=o*u,p=o*h,x=a*h,b=l*c,A=l*u,S=l*h,E=i.x,M=i.y,m=i.z;return s[0]=(1-(_+x))*E,s[1]=(d+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+x))*M,s[6]=(p+b)*M,s[7]=0,s[8]=(g+A)*m,s[9]=(p-b)*m,s[10]=(1-(f+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,u=1/a,h=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===jr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Vn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===jr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fr=new F,Kn=new Rt,HS=new F(0,0,0),WS=new F(1,1,1),ss=new F,Sc=new F,Rn=new F,U0=new Rt,F0=new xi,kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},XS=0,O0=new F,Or=new xi,Fi=new Rt,Mc=new F,ta=new F,qS=new F,YS=new xi,B0=new F(1,0,0),V0=new F(0,1,0),z0=new F(0,0,1),k0={type:"added"},$S={type:"removed"},Br={type:"childadded",child:null},ud={type:"childremoved",child:null},hd=!0,fd=!0,rn=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XS++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new kn,i=new xi,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ft}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=hd,this.matrixWorldAutoUpdate=fd,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mc.copy(e):Mc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ta,Mc,this.up):Fi.lookAt(Mc,ta,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Fi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k0),Br.child=e,this.dispatchEvent(Br),Br.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($S),ud.child=e,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k0),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,qS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,YS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd=e}};rn.DEFAULT_UP=new F(0,1,0);var sn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZS={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),x=this._getHandJoint(c,_);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ZS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function dd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=dp(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=dd(o,r,e+1/3),this.g=dd(o,r,e),this.b=dd(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Mt.workingToColorSpace(hn.copy(this),e),Math.round(_t(hn.r*255,0,255))*65536+Math.round(_t(hn.g*255,0,255))*256+Math.round(_t(hn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=fn){Mt.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ws),Jn.s===0&&(Jn.h=Ws.h),Ws.s===0&&(Ws.h=Jn.h);let i=ca(Jn.h,Ws.h,t),s=ca(Jn.s,Ws.s,t),r=ca(Jn.l,Ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new pt;pt.NAMES=jx;var Ks=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new F,Oi=new F,pd=new F,Bi=new F,Vr=new F,zr=new F,G0=new F,md=new F,gd=new F,xd=new F,_d=new Dt,yd=new Dt,vd=new Dt,_a=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Oi.subVectors(i,t),pd.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Oi),l=jn.dot(pd),c=Oi.dot(Oi),u=Oi.dot(pd),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return _d.setScalar(0),yd.setScalar(0),vd.setScalar(0),_d.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,i),vd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_d,r.x),o.addScaledVector(yd,r.y),o.addScaledVector(vd,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Oi.subVectors(e,t),jn.cross(Oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),jn.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,i),zr.subVectors(r,i),md.subVectors(e,i);let l=Vr.dot(md),c=zr.dot(md);if(l<=0&&c<=0)return t.copy(i);gd.subVectors(e,s);let u=Vr.dot(gd),h=zr.dot(gd);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Vr,o);xd.subVectors(e,r);let d=Vr.dot(xd),g=zr.dot(xd);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(zr,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return G0.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(G0,a);let x=1/(p+_+f);return o=_*x,a=f*x,t.copy(i).addScaledVector(Vr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(na),Tc.subVectors(this.max,na),kr.subVectors(e.a,na),Gr.subVectors(e.b,na),Hr.subVectors(e.c,na),!Sd(KS,kr,Gr,Hr,Tc)))return!1;rs.subVectors(Gr,kr),os.subVectors(Hr,Gr),Xs.subVectors(kr,Hr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Xs.z,Xs.y,rs.z,0,-rs.x,os.z,0,-os.x,Xs.z,0,-Xs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Xs.y,Xs.x,0];return Sd(t,kr,Gr,Hr,Tc)?(wc.crossVectors(rs,os),t=[wc.x,wc.y,wc.z],Sd(t,kr,Gr,Hr,Tc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,bc=new _i,kr=new F,Gr=new F,Hr=new F,rs=new F,os=new F,Xs=new F,na=new F,Tc=new F,wc=new F,qs=new F,KS=[1,0,0,0,1,0,0,0,1];function Sd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),u=i.dot(qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Gt=new F,Ac=new we,JS=0,pn=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xx,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?pp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jx(e,this.array)}};var ya=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tt=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},jS=new _i,ia=new F,Md=new F,Gi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jS.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Md)),this.expandByPoint(ia.copy(e.center).sub(Md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},QS=0,Bn=new Rt,bd=new rn,Wr=new F,Cn=new _i,sa=new _i,fi=new F,Ec=new F,Rc=new F,Xt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QS++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(MS(e)?va:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ec.addVectors(this.boundingBox.min,Cn.min),Rc.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ec),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ec.addVectors(Cn.min,sa.min),Rc.addVectors(Cn.max,sa.max),Cn.expandByPoint(Ec),Cn.expandByPoint(Rc)):(Cn.expandByPoint(sa.min),Cn.expandByPoint(sa.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fi.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),fi.add(Wr)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new F,l[P]=new F;let u=new F,h=new F,f=new F,d=new we,g=new we,_=new we,p=new F,x=new F;function b(P,R,N){c[P]=c[R]=c[N]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),h.sub(u),f.sub(u),g.sub(d),_.sub(d);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(B),x.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(B),a[P].add(p),a[R].add(p),a[N].add(p),l[P].add(x),l[R].add(x),l[N].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,R=A.length;P<R;++P){let N=A[P],B=N.start,L=N.count;for(let V=B,G=Math.min(e.count,B+L);V<G;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new F,E=new F,M=new F,m=new F;function v(P){M.fromBufferAttribute(s,P),m.copy(M);let R=a[P];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),E.crossVectors(m,R);let B=E.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,B)}for(let P=0,R=i.count;P<R;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let x=0;x<u;x++)f[g++]=c[d++]}return new pn(f,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Td=new F,eM=new F,tM=new ft,ei=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Td.subVectors(i,t).cross(eM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tM.getNormalMatrix(e),s=this.coplanarPoint(Td).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nM=0,yi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=xs,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Yd,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new F,wd=new F,Cc=new F,Pc=new F,Sa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wd.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(wd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cc),a=Pc.dot(this.direction),l=-Pc.dot(Cc),c=Pc.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wd).addScaledVector(Cc,f),d}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,_=t.y-o.y,p=t.z-o.z,x=i.x-o.x,b=i.y-o.y,A=i.z-o.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(u),m,v,P,R,N,B,L,V,G,te,z,oe;if(S>=E&&S>=M?(P=l,B=h,G=g,oe=x,l>=0?(m=c,v=u,R=f,N=d,L=_,V=p,te=b,z=A):(m=u,v=c,R=d,N=f,L=p,V=_,te=A,z=b)):E>=M?(P=c,B=f,G=_,oe=b,c>=0?(m=u,v=l,R=d,N=h,L=p,V=g,te=A,z=x):(m=l,v=u,R=h,N=d,L=g,V=p,te=x,z=A)):(P=u,B=d,G=p,oe=A,u>=0?(m=l,v=c,R=h,N=f,L=g,V=_,te=x,z=b):(m=c,v=l,R=f,N=h,L=_,V=g,te=b,z=x)),P===0)return null;let W=m/P,le=v/P,Se=1/P,Ee=R-W*B,nt=N-le*B,j=L-W*G,ue=V-le*G,$=te-W*oe,K=z-le*oe,Z=$*ue-K*j,se=Ee*K-nt*$,Qe=j*nt-ue*Ee;if(s){if(Z<0||se<0||Qe<0)return null}else if((Z<0||se<0||Qe<0)&&(Z>0||se>0||Qe>0))return null;let fe=Z+se+Qe;if(fe===0)return null;let Oe=Se*(Z*B+se*G+Qe*oe);return(fe>0?Oe<0:Oe>0)?null:this.at(Oe/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},H0=new Rt,Ys=new Sa,Ic=new Gi,W0=new F,Dc=new F,Lc=new F,Nc=new F,X0=new F,q0=new F,Y0=new F,Uc=new we,Fc=new we,Oc=new we,Ad=new Dt,Bc=new Dt,$0=new F,Vc=new F,Ct=class extends rn{constructor(e=new Xt,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Bc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Ad.fromBufferAttribute(o[c],t),a?Bc.addScaledVector(Ad,h):Bc.addScaledVector(Ad.sub(i),h))}i.add(Bc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Ic.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ic,W0)===null||Ys.origin.distanceToSquared(W0)>(e.far-e.near)**2))&&(H0.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(H0),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],x=o[p.materialIndex],b=Math.max(p.start,d.start),A=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=b,E=A;S<E;S+=3){let M=a.getX(S),m=a.getX(S+1),v=a.getX(S+2);s=zc(this,x,e,i,c,u,h,M,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,x=_;p<x;p+=3){let b=a.getX(p),A=a.getX(p+1),S=a.getX(p+2);s=zc(this,o,e,i,c,u,h,b,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],x=o[p.materialIndex],b=Math.max(p.start,d.start),A=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=b,E=A;S<E;S+=3){let M=S,m=S+1,v=S+2;s=zc(this,x,e,i,c,u,h,M,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,x=_;p<x;p+=3){let b=p,A=p+1,S=p+2;s=zc(this,o,e,i,c,u,h,b,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function iM(n,e,t,i,s,r,o,a){let l;if(e.side===Yt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===gs,a),l===null)return null;Vc.copy(a),Vc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vc);return c<t.near||c>t.far?null:{distance:c,point:Vc.clone(),object:n}}function zc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Dc),n.getVertexAttribute("position",l,Lc),n.getVertexAttribute("position",c,Nc);let u=iM(n,e,t,i,Dc,Lc,Nc,$0);if(u){let h=new F;_a.getBarycoord($0,Dc,Lc,Nc,h),s&&(n.getVertexAttribute("uv",a,Uc),n.getVertexAttribute("uv",l,Fc),n.getVertexAttribute("uv",c,Oc),u.uv=new we().addScaledVector(Uc,h.x).addScaledVector(Fc,h.y).addScaledVector(Oc,h.z)),r&&(n.getVertexAttribute("uv1",a,Uc),n.getVertexAttribute("uv1",l,Fc),n.getVertexAttribute("uv1",c,Oc),u.uv1=new we().addScaledVector(Uc,h.x).addScaledVector(Fc,h.y).addScaledVector(Oc,h.z)),o&&(n.getVertexAttribute("normal",a,X0),n.getVertexAttribute("normal",l,q0),n.getVertexAttribute("normal",c,Y0),u.normal=new F().addScaledVector(X0,h.x).addScaledVector(q0,h.y).addScaledVector(Y0,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};_a.getNormal(Dc,Lc,Nc,f.normal),u.face=f,u.barycoord=h}return u}var Ma=class extends Mn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Bt,u=Bt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends pn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new Rt,Z0=new Rt,kc=[],K0=new _i,sM=new Rt,ra=new Ct,oa=new Gi,Ta=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),K0.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(K0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),oa.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Z0.multiplyMatrices(i,Xr),ra.matrixWorld=Z0,ra.raycast(e,kc);for(let o=0,a=kc.length;o<a;o++){let l=kc[o];l.instanceId=r,l.object=this,t.push(l)}kc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,Fu,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Gi,rM=new we(.5,.5),Gc=new F,cs=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],x=r[11],b=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,x-g,E-b).normalize(),s[1].setComponents(c+o,d+u,x+g,E+b).normalize(),s[2].setComponents(c+a,d+h,x+_,E+A).normalize(),s[3].setComponents(c-a,d-h,x-_,E-A).normalize(),i)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,d-f,x-p,E-S).normalize();else if(s[4].setComponents(c-l,d-f,x-p,E-S).normalize(),t===Vn)s[5].setComponents(c+l,d+f,x+p,E+S).normalize();else if(t===jr)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=rM.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gc.x=s.normal.x>0?e.max.x:e.min.x,Gc.y=s.normal.y>0?e.max.y:e.min.y,Gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},J0=new Rt,hu=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];J0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(J0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var io=class extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},j0=new Rt,Ud=new Sa,Hc=new Gi,Wc=new F,so=class extends rn{constructor(e=new Xt,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;j0.copy(s).invert(),Ud.copy(e.ray).applyMatrix4(j0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);Wc.fromBufferAttribute(h,p),Q0(Wc,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Wc.fromBufferAttribute(h,g),Q0(Wc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Q0(n,e,t,i,s,r,o){let a=Ud.distanceSqToPoint(n);if(a<t){let l=new F;Ud.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wa=class extends Mn{constructor(e=[],t=Wi,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Mn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Mn{constructor(e,t,i=ni,s,r,o,a=Bt,l=Bt,c,u=mi,h=1){if(u!==mi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new to(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends Hi{constructor(e,t=ni,i=Wi,s,r,o=Bt,a=Bt,l,c=mi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class n extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function g(_,p,x,b,A,S,E,M,m,v,P){let R=S/m,N=E/v,B=S/2,L=E/2,V=M/2,G=m+1,te=v+1,z=0,oe=0,W=new F;for(let le=0;le<te;le++){let Se=le*N-L;for(let Ee=0;Ee<G;Ee++){let nt=Ee*R-B;W[_]=nt*b,W[p]=Se*A,W[x]=V,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[x]=M>0?1:-1,u.push(W.x,W.y,W.z),h.push(Ee/m),h.push(1-le/v),z+=1}}for(let le=0;le<v;le++)for(let Se=0;Se<m;Se++){let Ee=f+Se+G*le,nt=f+Se+G*(le+1),j=f+(Se+1)+G*(le+1),ue=f+(Se+1)+G*le;l.push(Ee,nt,ue),l.push(nt,j,ue),oe+=6}a.addGroup(d,oe,P),d+=oe,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ra=class n extends Xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,u=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(a,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},us=class n extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],p=i/2,x=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(d,2));function b(){let S=new F,E=new F,M=0,m=(t-e)/i;for(let v=0;v<=r;v++){let P=[],R=v/r,N=R*(t-e)+e;for(let B=0;B<=s;B++){let L=B/s,V=L*l+a,G=Math.sin(V),te=Math.cos(V);E.x=N*G,E.y=-R*i+p,E.z=N*te,h.push(E.x,E.y,E.z),S.set(G,m,te).normalize(),f.push(S.x,S.y,S.z),d.push(L,1-R),P.push(g++)}_.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let R=_[P][v],N=_[P+1][v],B=_[P+1][v+1],L=_[P][v+1];(e>0||P!==0)&&(u.push(R,N,L),M+=3),(t>0||P!==r-1)&&(u.push(N,B,L),M+=3)}c.addGroup(x,M,0),x+=M}function A(S){let E=g,M=new we,m=new F,v=0,P=S===!0?e:t,R=S===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),g++;let N=g;for(let B=0;B<=s;B++){let V=B/s*l+a,G=Math.cos(V),te=Math.sin(V);m.x=P*te,m.y=p*R,m.z=P*G,h.push(m.x,m.y,m.z),f.push(0,R,0),M.x=G*.5+.5,M.y=te*.5*R+.5,d.push(M.x,M.y),g++}for(let B=0;B<s;B++){let L=E+B,V=N+B;S===!0?u.push(V,V+1,L):u.push(V+1,V,L),v+=3}c.addGroup(x,v,S===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class n extends us{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new Rt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends In{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends oo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mp(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ex=new F,tx=new F,Ed=new mp,Rd=new mp,Cd=new mp,hs=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(tx.subVectors(s[0],s[1]).add(s[0]),c=tx);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ex.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ex),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ed.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),Rd.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),Cd.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Rd.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Cd.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Ed.calc(l),Rd.calc(l),Cd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nx(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function oM(n,e){let t=1-n;return t*t*e}function aM(n,e){return 2*(1-n)*n*e}function lM(n,e){return n*n*e}function ua(n,e,t,i){return oM(n,e)+aM(n,t)+lM(n,i)}function cM(n,e){let t=1-n;return t*t*t*e}function uM(n,e){let t=1-n;return 3*t*t*n*e}function hM(n,e){return 3*(1-n)*n*n*e}function fM(n,e){return n*n*n*e}function ha(n,e,t,i,s){return cM(n,e)+uM(n,t)+hM(n,i)+fM(n,s)}var Pa=class extends In{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends In{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y),ha(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends In{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends In{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends In{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends In{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y),ua(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(nx(a,l.x,c.x,u.x,h.x),nx(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:hs,CubicBezierCurve:Pa,CubicBezierCurve3:du,EllipseCurve:oo,LineCurve:Ia,LineCurve3:pu,QuadraticBezierCurve:Da,QuadraticBezierCurve3:La,SplineCurve:Na}),gu=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ua=class extends gu{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ia(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Da(this.currentPoint.clone(),new we(e,t),new we(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Pa(this.currentPoint.clone(),new we(e,t),new we(i,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new oo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ao=class extends Ua{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}};function dM(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Qx(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=_M(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Fa(r,o,t,a,l,c,0),o}function Qx(n,e,t,i,s){let r;if(s===CM(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=ix(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=ix(o/i|0,n[o],n[o+1],r);return r&&lo(r,r.next)&&(Ba(r),r=r.next),r}function Js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(lo(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&bM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mM(n,i,s,r):pM(n)){e.push(l.i,n.i,c.i),Ba(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gM(Js(n),e),Fa(n,e,t,i,s,r,2)):o===2&&xM(n,e,t,i,s,r):Fa(Js(n),e,t,i,s,r,1);break}}}function pM(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&aa(s,a,r,l,o,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mM(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),_=Math.max(a,l,c),p=Math.max(u,h,f),x=Fd(d,g,e,t,i),b=Fd(_,p,e,t,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=x&&S&&S.z<=b;){if(A.x>=d&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==o&&aa(a,u,l,h,c,f,A.x,A.y)&&Ot(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&aa(a,u,l,h,c,f,S.x,S.y)&&Ot(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=x;){if(A.x>=d&&A.x<=_&&A.y>=g&&A.y<=p&&A!==s&&A!==o&&aa(a,u,l,h,c,f,A.x,A.y)&&Ot(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&aa(a,u,l,h,c,f,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function gM(n,e){let t=n;do{let i=t.prev,s=t.next.next;!lo(i,s)&&t_(i,t,t.next,s)&&Oa(i,s)&&Oa(s,i)&&(e.push(i.i,t.i,s.i),Ba(t),Ba(t.next),t=n=s),t=t.next}while(t!==n);return Js(t)}function xM(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&AM(o,a)){let l=n_(o,a);o=Js(o,o.next),l=Js(l,l.next),Fa(o,e,t,i,s,r,0),Fa(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function _M(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Qx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wM(c))}s.sort(yM);for(let r=0;r<s.length;r++)t=vM(s[r],t);return t}function yM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function vM(n,e){let t=SM(n,e);if(!t)return e;let i=n_(t,n);return Js(i,i.next),Js(t,t.next)}function SM(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(lo(n,t))return t;do{if(lo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&e_(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Oa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&MM(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function MM(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function bM(n,e,t,i){let s=n;do s.z===0&&(s.z=Fd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,TM(s)}function TM(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Fd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function e_(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function aa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&e_(n,e,t,i,s,r,o,a)}function AM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!EM(n,e)&&(Oa(n,e)&&Oa(e,n)&&RM(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||lo(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lo(n,e){return n.x===e.x&&n.y===e.y}function t_(n,e,t,i){let s=qc(Ot(n,e,t)),r=qc(Ot(n,e,i)),o=qc(Ot(t,i,n)),a=qc(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&Xc(n,t,e)||r===0&&Xc(n,i,e)||o===0&&Xc(t,n,i)||a===0&&Xc(t,e,i))}function Xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qc(n){return n>0?1:n<0?-1:0}function EM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&t_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oa(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function RM(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function n_(n,e){let t=Od(n.i,n.x,n.y),i=Od(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ix(n,e,t,i){let s=Od(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Od(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function CM(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Bd=class{static triangulate(e,t,i=2){return dM(e,t,i)}},Zs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sx(e),rx(i,e);let o=e.length;t.forEach(sx);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rx(i,t[l]);let a=Bd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Va=class n extends Xt{constructor(e=new ao([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:PM,A,S=!1,E,M,m,v;if(x){A=x.getSpacedPoints(u),S=!0,f=!1;let X=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,X),M=new F,m=new F,v=new F}f||(p=0,d=0,g=0,_=0);let P=a.extractPoints(c),R=P.shape,N=P.holes;!Zs.isClockWise(R)&&(R=R.reverse());for(let X=0,ie=N.length;X<ie;X++){let ce=N[X];Zs.isClockWise(ce)&&(N[X]=ce.reverse())}function L(X){let ce=10000000000000001e-36,be=X[0];for(let he=1;he<=X.length;he++){let ze=he%X.length,Ie=X[ze],$e=Ie.x-be.x,We=Ie.y-be.y,tt=$e*$e+We*We,I=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(be.x),Math.abs(be.y)),dt=ce*I*I;if(tt<=dt){X.splice(ze,1),he--;continue}be=Ie}}L(R),N.forEach(L);let V=N.length,G=R;for(let X=0;X<V;X++){let ie=N[X];R=R.concat(ie)}function te(X,ie,ce){return ie||lt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ie,ce)}let z=R.length;function oe(X,ie,ce){let be,he,ze,Ie=X.x-ie.x,$e=X.y-ie.y,We=ce.x-X.x,tt=ce.y-X.y,I=Ie*Ie+$e*$e,dt=Ie*tt-$e*We;if(Math.abs(dt)>Number.EPSILON){let Je=Math.sqrt(I),ht=Math.sqrt(We*We+tt*tt),de=ie.x-$e/Je,wt=ie.y+Ie/Je,Ne=ce.x-tt/ht,me=ce.y+We/ht,w=((Ne-de)*tt-(me-wt)*We)/(Ie*tt-$e*We);be=de+Ie*w-X.x,he=wt+$e*w-X.y;let y=be*be+he*he;if(y<=2)return new we(be,he);ze=Math.sqrt(y/2)}else{let Je=!1;Ie>Number.EPSILON?We>Number.EPSILON&&(Je=!0):Ie<-Number.EPSILON?We<-Number.EPSILON&&(Je=!0):Math.sign($e)===Math.sign(tt)&&(Je=!0),Je?(be=-$e,he=Ie,ze=Math.sqrt(I)):(be=Ie,he=$e,ze=Math.sqrt(I/2))}return new we(be/ze,he/ze)}let W=[];for(let X=0,ie=G.length,ce=ie-1,be=X+1;X<ie;X++,ce++,be++)ce===ie&&(ce=0),be===ie&&(be=0),W[X]=oe(G[X],G[ce],G[be]);let le=[],Se,Ee=W.concat();for(let X=0,ie=V;X<ie;X++){let ce=N[X];Se=[];for(let be=0,he=ce.length,ze=he-1,Ie=be+1;be<he;be++,ze++,Ie++)ze===he&&(ze=0),Ie===he&&(Ie=0),Se[be]=oe(ce[be],ce[ze],ce[Ie]);le.push(Se),Ee=Ee.concat(Se)}let nt;if(p===0)nt=Zs.triangulateShape(G,N);else{let X=[],ie=[];for(let ce=0;ce<p;ce++){let be=ce/p,he=d*Math.cos(be*Math.PI/2),ze=g*Math.sin(be*Math.PI/2)+_;for(let Ie=0,$e=G.length;Ie<$e;Ie++){let We=te(G[Ie],W[Ie],ze);se(We.x,We.y,-he),be===0&&X.push(We)}for(let Ie=0,$e=V;Ie<$e;Ie++){let We=N[Ie];Se=le[Ie];let tt=[];for(let I=0,dt=We.length;I<dt;I++){let Je=te(We[I],Se[I],ze);se(Je.x,Je.y,-he),be===0&&tt.push(Je)}be===0&&ie.push(tt)}}nt=Zs.triangulateShape(X,ie)}let j=nt.length,ue=g+_;for(let X=0;X<z;X++){let ie=f?te(R[X],Ee[X],ue):R[X];S?(m.copy(E.normals[0]).multiplyScalar(ie.x),M.copy(E.binormals[0]).multiplyScalar(ie.y),v.copy(A[0]).add(m).add(M),se(v.x,v.y,v.z)):se(ie.x,ie.y,0)}for(let X=1;X<=u;X++)for(let ie=0;ie<z;ie++){let ce=f?te(R[ie],Ee[ie],ue):R[ie];S?(m.copy(E.normals[X]).multiplyScalar(ce.x),M.copy(E.binormals[X]).multiplyScalar(ce.y),v.copy(A[X]).add(m).add(M),se(v.x,v.y,v.z)):se(ce.x,ce.y,h/u*X)}for(let X=p-1;X>=0;X--){let ie=X/p,ce=d*Math.cos(ie*Math.PI/2),be=g*Math.sin(ie*Math.PI/2)+_;for(let he=0,ze=G.length;he<ze;he++){let Ie=te(G[he],W[he],be);se(Ie.x,Ie.y,h+ce)}for(let he=0,ze=N.length;he<ze;he++){let Ie=N[he];Se=le[he];for(let $e=0,We=Ie.length;$e<We;$e++){let tt=te(Ie[$e],Se[$e],be);S?se(tt.x,tt.y+A[u-1].y,A[u-1].x+ce):se(tt.x,tt.y,h+ce)}}}$(),K();function $(){let X=s.length/3;if(f){let ie=0,ce=z*ie;for(let be=0;be<j;be++){let he=nt[be];Qe(he[2]+ce,he[1]+ce,he[0]+ce)}ie=u+p*2,ce=z*ie;for(let be=0;be<j;be++){let he=nt[be];Qe(he[0]+ce,he[1]+ce,he[2]+ce)}}else{for(let ie=0;ie<j;ie++){let ce=nt[ie];Qe(ce[2],ce[1],ce[0])}for(let ie=0;ie<j;ie++){let ce=nt[ie];Qe(ce[0]+z*u,ce[1]+z*u,ce[2]+z*u)}}i.addGroup(X,s.length/3-X,0)}function K(){let X=s.length/3,ie=0;Z(G,ie),ie+=G.length;for(let ce=0,be=N.length;ce<be;ce++){let he=N[ce];Z(he,ie),ie+=he.length}i.addGroup(X,s.length/3-X,1)}function Z(X,ie){let ce=X.length;for(;--ce>=0;){let be=ce,he=ce-1;he<0&&(he=X.length-1);for(let ze=0,Ie=u+p*2;ze<Ie;ze++){let $e=z*ze,We=z*(ze+1),tt=ie+be+$e,I=ie+he+$e,dt=ie+he+We,Je=ie+be+We;fe(tt,I,dt,Je)}}}function se(X,ie,ce){l.push(X),l.push(ie),l.push(ce)}function Qe(X,ie,ce){Oe(X),Oe(ie),Oe(ce);let be=s.length/3,he=b.generateTopUV(i,s,be-3,be-2,be-1);et(he[0]),et(he[1]),et(he[2])}function fe(X,ie,ce,be){Oe(X),Oe(ie),Oe(be),Oe(ie),Oe(ce),Oe(be);let he=s.length/3,ze=b.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);et(ze[0]),et(ze[1]),et(ze[3]),et(ze[1]),et(ze[2]),et(ze[3])}function Oe(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function et(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return IM(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mu[s.type]().fromJSON(s)),new n(i,e.options)}},PM={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-h),new we(f,1-g),new we(_,1-x)]:[new we(a,1-l),new we(u,1-h),new we(d,1-g),new we(p,1-x)]}};function IM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var co=class n extends Xt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new F,f=new we,d=new F,g=new F,_=new F,p=0,x=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,d.x=x*1,d.y=-p,d.z=x*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[b+1].x-e[b].x,x=e[b+1].y-e[b].y,d.x=x*1,d.y=-p,d.z=x*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let b=0;b<=t;b++){let A=i+b*u*s,S=Math.sin(A),E=Math.cos(A);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*S,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),f.x=b/t,f.y=M/(e.length-1),a.push(f.x,f.y);let m=l[3*M+0]*S,v=l[3*M+1],P=l[3*M+0]*E;c.push(m,v,P)}}for(let b=0;b<t;b++)for(let A=0;A<e.length-1;A++){let S=A+b*e.length,E=S,M=S+e.length,m=S+e.length+1,v=S+1;r.push(E,M,v),r.push(m,v,M)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ti=class n extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let x=0;x<u;x++){let b=x*f-o;for(let A=0;A<c;A++){let S=A*h-r;g.push(S,-b,0),_.push(0,0,1),p.push(A/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<a;b++){let A=b+c*x,S=b+c*(x+1),E=b+1+c*(x+1),M=b+1+c*x;d.push(A,S,M),d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var vi=class n extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,d=[],g=[],_=[],p=[];for(let x=0;x<=i;x++){let b=[],A=x/i,S=o+A*a,E=e*Math.cos(S),M=Math.sqrt(e*e-E*E),m=0;x===0&&o===0?m=.5/t:x===i&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let P=v/t,R=s+P*r;h.x=-M*Math.cos(R),h.y=E,h.z=M*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(P+m,1-A),b.push(c++)}u.push(b)}for(let x=0;x<i;x++)for(let b=0;b<t;b++){let A=u[x][b+1],S=u[x][b],E=u[x+1][b],M=u[x+1][b+1];(x!==0||o>0)&&d.push(A,S,M),(x!==i-1||l<Math.PI)&&d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var uo=class n extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new F,d=new F,g=new F;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let x=0;x<=s;x++){let b=x/s*r;d.x=(e+t*Math.cos(p))*Math.cos(b),d.y=(e+t*Math.cos(p))*Math.sin(b),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(x/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let x=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,A=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(x,b,S),l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var js=class n extends Xt{constructor(e=new La(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new we,u=new F,h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(d,2));function _(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),b(),x()}function p(A){u=e.getPointAt(A/t,u);let S=o.normals[A],E=o.binormals[A];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,v=Math.sin(m),P=-Math.cos(m);l.x=P*S.x+v*E.x,l.y=P*S.y+v*E.y,l.z=P*S.z+v*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function x(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let E=(s+1)*(A-1)+(S-1),M=(s+1)*A+(S-1),m=(s+1)*A+S,v=(s+1)*(A-1)+S;g.push(E,M,v),g.push(M,m,v)}}function b(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new mu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ox(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ox(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let s in i)e[s]=i[s]}return e}function ox(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function DM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var i_={clone:rr,merge:mn},LM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LM,this.fragmentShader=NM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=DM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new pt().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qs=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var za=class extends yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Iu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_u=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vu=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ld:r=e,a=2*t-i;break;case Nd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ld:o=e,l=2*i-t;break;case Nd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,x=-f*p+2*f*_-f*g,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,A=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let E=0;E!==a;++E)r[E]=x*o[u+E]+b*o[c+E]+A*o[l+E]+S*o[h+E];return r}},Su=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Mu=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bu=class extends fs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],x=d*f+g*2,b=h[x],A=h[x+1],S=e*f+g*2,E=u[S],M=u[S+1],m=FM(i,t,b,E,s);r[g]=s_(m,_,A,M,p)}return r}};function s_(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function UM(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function FM(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=s_(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=UM(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Yc(e.settings)&&(i.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case au:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case Id:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return au;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return Id}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Yc(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Yc(this.settings)&&(lx(this.settings.inTangents,e),lx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&TS(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function lx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=au;var ds=class extends Ln{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=fa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Tu.prototype.ValueTypeName="color";var wu=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};wu.prototype.ValueTypeName="number";var Au=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ka=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ln{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=fa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Eu.prototype.ValueTypeName="vector";var Ru=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},r_=new Ru,Cu=class{constructor(e){this.manager=e!==void 0?e:r_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pd=new Rt,cx=new F,ux=new F,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cx.setFromMatrixPosition(e.matrixWorld),t.position.copy(cx),ux.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ux),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===jr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$c=new F,Zc=new xi,di=new F,Wa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($c,Zc,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Zc,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose($c,Zc,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Zc,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new F,hx=new we,fx=new we,dn=class extends Wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,hx,fx),t.subVectors(fx,hx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vd=class extends Ha{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},ms=class extends ho{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xa=class extends Wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zd=class extends Ha{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new zd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yr=-90,$r=1,fo=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Yr,$r,e,t);s.layers=this.layers,this.add(s);let r=new dn(Yr,$r,e,t);r.layers=this.layers,this.add(r);let o=new dn(Yr,$r,e,t);o.layers=this.layers,this.add(o);let a=new dn(Yr,$r,e,t);a.layers=this.layers,this.add(a);let l=new dn(Yr,$r,e,t);l.layers=this.layers,this.add(l);let c=new dn(Yr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Pu=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xp="\\[\\]\\.:\\/",OM=new RegExp("["+xp+"]","g"),_p="[^"+xp+"]",BM="[^"+xp.replace("\\.","")+"]",VM=/((?:WC+[\/:])*)/.source.replace("WC",_p),zM=/(WCOD+)?/.source.replace("WCOD",BM),kM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),GM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),HM=new RegExp("^"+VM+zM+kM+GM+"$"),WM=["material","materials","bones","map"],Kc=["__proto__","constructor","prototype"],kd=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(OM,"")}static parseTrackName(e){let t=HM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);WM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kc.includes(i)||Kc.includes(t.objectIndex)||Kc.includes(s)||Kc.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=kd;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZN=new Float32Array(1);var Gd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function yp(n,e,t,i){let s=XM(i);switch(t){case op:return n*e;case Fu:return n*e/s.components*s.byteLength;case Ou:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case Bu:return n*e*2/s.components*s.byteLength;case ap:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case Vu:return n*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:case Hu:return Math.max(n,16)*Math.max(e,8)/4;case zu:case Gu:return Math.max(n,8)*Math.max(e,8)/2;case Wu:case Xu:case Yu:case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qu:case nl:case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ju:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uh:case hh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XM(n){switch(n){case bn:case np:return{byteLength:1,components:1};case mo:case ip:case ii:return{byteLength:2,components:1};case Nu:case Uu:return{byteLength:2,components:4};case ni:case Lu:case Un:return{byteLength:4,components:1};case sp:case rp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function E_(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function YM(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let _=f[d],p=f[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let p=f[g];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var $M=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,KM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ob=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ab=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_b=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ab=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Vb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_T=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ST=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ET=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,IT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,DT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,LT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,UT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,OT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$T=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,e1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,n1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,f1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,p1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,m1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:$M,alphahash_pars_fragment:ZM,alphamap_fragment:KM,alphamap_pars_fragment:JM,alphatest_fragment:jM,alphatest_pars_fragment:QM,aomap_fragment:eb,aomap_pars_fragment:tb,batching_pars_vertex:nb,batching_vertex:ib,begin_vertex:sb,beginnormal_vertex:rb,bsdfs:ob,iridescence_fragment:ab,bumpmap_pars_fragment:lb,clipping_planes_fragment:cb,clipping_planes_pars_fragment:ub,clipping_planes_pars_vertex:hb,clipping_planes_vertex:fb,color_fragment:db,color_pars_fragment:pb,color_pars_vertex:mb,color_vertex:gb,common:xb,defaultnormal_vertex:_b,displacementmap_pars_vertex:yb,displacementmap_vertex:vb,emissivemap_fragment:Sb,emissivemap_pars_fragment:Mb,colorspace_fragment:bb,colorspace_pars_fragment:Tb,envmap_fragment:wb,envmap_common_pars_fragment:Ab,envmap_pars_fragment:Eb,envmap_pars_vertex:Rb,envmap_physical_pars_fragment:Vb,envmap_vertex:Cb,fog_vertex:Pb,fog_pars_vertex:Ib,fog_fragment:Db,fog_pars_fragment:Lb,gradientmap_pars_fragment:Nb,lightmap_pars_fragment:Ub,lights_lambert_fragment:Fb,lights_lambert_pars_fragment:Ob,lights_pars_begin:Bb,lights_toon_fragment:zb,lights_toon_pars_fragment:kb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Hb,lights_physical_fragment:Wb,lights_physical_pars_fragment:Xb,lights_fragment_begin:qb,lights_fragment_maps:Yb,lights_fragment_end:$b,lightprobes_pars_fragment:Zb,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:Jb,logdepthbuf_pars_vertex:jb,logdepthbuf_vertex:Qb,map_fragment:eT,map_pars_fragment:tT,map_particle_fragment:nT,map_particle_pars_fragment:iT,metalnessmap_fragment:sT,metalnessmap_pars_fragment:rT,morphinstance_vertex:oT,morphcolor_vertex:aT,morphnormal_vertex:lT,morphtarget_pars_vertex:cT,morphtarget_vertex:uT,normal_fragment_begin:hT,normal_fragment_maps:fT,normal_pars_fragment:dT,normal_pars_vertex:pT,normal_vertex:mT,normalmap_pars_fragment:gT,clearcoat_normal_fragment_begin:xT,clearcoat_normal_fragment_maps:_T,clearcoat_pars_fragment:yT,iridescence_pars_fragment:vT,opaque_fragment:ST,packing:MT,premultiplied_alpha_fragment:bT,project_vertex:TT,dithering_fragment:wT,dithering_pars_fragment:AT,roughnessmap_fragment:ET,roughnessmap_pars_fragment:RT,shadowmap_pars_fragment:CT,shadowmap_pars_vertex:PT,shadowmap_vertex:IT,shadowmask_pars_fragment:DT,skinbase_vertex:LT,skinning_pars_vertex:NT,skinning_vertex:UT,skinnormal_vertex:FT,specularmap_fragment:OT,specularmap_pars_fragment:BT,tonemapping_fragment:VT,tonemapping_pars_fragment:zT,transmission_fragment:kT,transmission_pars_fragment:GT,uv_pars_fragment:HT,uv_pars_vertex:WT,uv_vertex:XT,worldpos_vertex:qT,background_vert:YT,background_frag:$T,backgroundCube_vert:ZT,backgroundCube_frag:KT,cube_vert:JT,cube_frag:jT,depth_vert:QT,depth_frag:e1,distance_vert:t1,distance_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:a1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:u1,meshmatcap_vert:h1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:_1,meshtoon_vert:y1,meshtoon_frag:v1,points_vert:S1,points_frag:M1,shadow_vert:b1,shadow_frag:T1,sprite_vert:w1,sprite_frag:A1},ll=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qt(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:er});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===nr&&(t.minFilter=Sn),new fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fo(1,10,null),this._boxMesh=new Ct(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(n,e,t){return new ll(n,{minFilter:nr,generateMipmaps:e,type:ii,colorSpace:da,depthBuffer:t})}function _o(n,e,t){return new Dn({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Yt,blending:er,depthTest:!1,depthWrite:!1})}function o_(n){return _o(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function a_(n){return _o(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E1=256,l_=256,R1=512,Mp=class{constructor(e){this._cubeMapGenerator=new yh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(rl(6/r),16),E1),a=Math.min(2*o,l_),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=vh(o,!1,!1),i.texture.minFilter=Sn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=C1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rl(s),l_),R1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function C1(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Le={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},wi={basic:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:mn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:mn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new pt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:mn([Le.points,Le.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:mn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:mn([Le.common,Le.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:mn([Le.sprite,Le.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:mn([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:mn([Le.lights,Le.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};wi.physical={uniforms:mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var xh={r:0,b:0,g:0},P1=new Rt,R_=new ft;R_.set(-1,0,0,0,1,0,0,0,1);function I1(n,e,t,i,s,r){let o=new pt(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,g=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Wi||m===_s||m===Ka||m===Ja)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(E):M=e.get(M)}return M}function p(E){let M=E.background,m=d.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(E,m));let v=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==v){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Mp(n)),m.renderTarget=g.fromTexture(M,v,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function x(E){let M=!1,m=_(E);m===null?A(o,a):m&&m.isColor&&(A(m,1),M=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new Ct(new qt(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:rr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(R_),c.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Et,(u!==m||h!==m.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ct(new ti(2,2),new Dn({name:"BackgroundMaterial",uniforms:rr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(xh,gp(n)),t.buffers.color.setClear(xh.r,xh.g,xh.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,A(o,a)},render:x,addToRenderList:b,dispose:S}}function D1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,B,L,V,G){let te=!1,z=h(N,V,L,B);r!==z&&(r=z,c(r.object)),te=d(N,V,L,G),te&&g(N,V,L,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,S(N,B,L,V),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,B,L,V){let G=V.wireframe===!0,te=i[B.id];te===void 0&&(te={},i[B.id]=te);let z=N.isInstancedMesh===!0?N.id:0,oe=te[z];oe===void 0&&(oe={},te[z]=oe);let W=oe[L.id];W===void 0&&(W={},oe[L.id]=W);let le=W[G];return le===void 0&&(le=f(l()),W[G]=le),le}function f(N){let B=[],L=[],V=[];for(let G=0;G<t;G++)B[G]=0,L[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:V,object:N,attributes:{},index:null}}function d(N,B,L,V){let G=r.attributes,te=B.attributes,z=0,oe=L.getAttributes();for(let W in oe)if(oe[W].location>=0){let Se=G[W],Ee=te[W];if(Ee===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),Se===void 0||Se.attribute!==Ee||Ee&&Se.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function g(N,B,L,V){let G={},te=B.attributes,z=0,oe=L.getAttributes();for(let W in oe)if(oe[W].location>=0){let Se=te[W];Se===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor));let Ee={};Ee.attribute=Se,Se&&Se.data&&(Ee.data=Se.data),G[W]=Ee,z++}r.attributes=G,r.attributesNum=z,r.index=V}function _(){let N=r.newAttributes;for(let B=0,L=N.length;B<L;B++)N[B]=0}function p(N){x(N,0)}function x(N,B){let L=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;L[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),G[N]!==B&&(n.vertexAttribDivisor(N,B),G[N]=B)}function b(){let N=r.newAttributes,B=r.enabledAttributes;for(let L=0,V=B.length;L<V;L++)B[L]!==N[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function A(N,B,L,V,G,te,z){z===!0?n.vertexAttribIPointer(N,B,L,G,te):n.vertexAttribPointer(N,B,L,V,G,te)}function S(N,B,L,V){_();let G=V.attributes,te=L.getAttributes(),z=B.defaultAttributeValues;for(let oe in te){let W=te[oe];if(W.location>=0){let le=G[oe];if(le===void 0&&(oe==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),oe==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),le!==void 0){let Se=le.normalized,Ee=le.itemSize,nt=e.get(le);if(nt===void 0)continue;let j=nt.buffer,ue=nt.type,$=nt.bytesPerElement,K=ue===n.INT||ue===n.UNSIGNED_INT||le.gpuType===Lu;if(le.isInterleavedBufferAttribute){let Z=le.data,se=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Qe=le.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)x(W.location+fe,Z.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let fe=0;fe<W.locationSize;fe++)p(W.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<W.locationSize;fe++)A(W.location+fe,Ee/W.locationSize,ue,Se,se*$,(Qe+Ee/W.locationSize*fe)*$,K)}else{if(le.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)x(W.location+Z,le.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Z=0;Z<W.locationSize;Z++)p(W.location+Z);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Z=0;Z<W.locationSize;Z++)A(W.location+Z,Ee/W.locationSize,ue,Se,Ee*$,Ee/W.locationSize*Z*$,K)}}else if(z!==void 0){let Se=z[oe];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(W.location,Se);break;case 3:n.vertexAttrib3fv(W.location,Se);break;case 4:n.vertexAttrib4fv(W.location,Se);break;default:n.vertexAttrib1fv(W.location,Se)}}}}b()}function E(){P();for(let N in i){let B=i[N];for(let L in B){let V=B[L];for(let G in V){let te=V[G];for(let z in te)u(te[z].object),delete te[z];delete V[G]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let L in B){let V=B[L];for(let G in V){let te=V[G];for(let z in te)u(te[z].object),delete te[z];delete V[G]}}delete i[N.id]}function m(N){for(let B in i){let L=i[B];for(let V in L){let G=L[V];if(G[N.id]===void 0)continue;let te=G[N.id];for(let z in te)u(te[z].object),delete te[z];delete G[N.id]}}}function v(N){for(let B in i){let L=i[B],V=N.isInstancedMesh===!0?N.id:0,G=L[V];if(G!==void 0){for(let te in G){let z=G[te];for(let oe in z)u(z[oe].object),delete z[oe];delete G[te]}delete L[V],Object.keys(L).length===0&&delete i[B]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function L1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==si&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==bn&&m!==Un&&!v&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:M}}function U1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,x=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let b=r?0:i,A=b*4,S=x.clippingState||null;l.value=S,S=u(g,f,A,d);for(let E=0;E!==A;++E)S[E]=t[E];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let x=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<x)&&(p=new Float32Array(x));for(let A=0,S=d;A!==_;++A,S+=4)o.copy(h[A]).applyMatrix4(b,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var c_=256,F1=3,O1=20,C_=256,P_=16,B1=3,V1=new F,z1=new pt,xo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=V1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(z1));let p=new fo(i,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(c_,rl(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===_s?this._setSize(e.image.length===0?c_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),i=Math.log2(e)-F1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=G1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/P_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-B1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(C_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function k1(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G1(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H1(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function W1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ka||d===Ja)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new ll(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Ka||d===Ja,_=d===Wi||d===_s;if(g||_){let p=t.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new xo(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new xo(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===Ka?f.mapping=Wi:d===Ja&&(f.mapping=_s),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function X1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zn("WebGLRenderer: "+i+" extension not supported."),s}}}function q1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let b=_!==null?_.count:p.count-1,A=p.count>=65535?va:ya,S=new A(Math.ceil(b/3)*6,1),E=S.array;if(_!==null){let m=_.array;x=_.version;for(let v=0,P=0;v<b;v+=3){let R=m[v+0],N=m[v+1],B=m[v+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=B,E[P++]=B,E[P++]=R}}else{x=p.version;for(let m=0,v=0;m<b;m+=3){let P=m+0,R=m+1,N=m+2;E[v++]=P,E[v++]=R,E[v++]=R,E[v++]=N,E[v++]=N,E[v++]=P}}S.version=x;let M=r.get(g);M&&e.remove(M),r.set(g,S)}function f(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Y1(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Z1(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let S=a.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*E*4*h),m=new ga(M,S,E,h);m.type=Un,m.needsUpdate=!0;let v=A*4;for(let R=0;R<h;R++){let N=p[R],B=x[R],L=b[R],V=S*E*4*R;for(let G=0;G<N.count;G++){let te=G*v;d===!0&&(s.fromBufferAttribute(N,G),M[V+te+0]=s.x,M[V+te+1]=s.y,M[V+te+2]=s.z,M[V+te+3]=0),g===!0&&(s.fromBufferAttribute(B,G),M[V+te+4]=s.x,M[V+te+5]=s.y,M[V+te+6]=s.z,M[V+te+7]=0),_===!0&&(s.fromBufferAttribute(L,G),M[V+te+8]=s.x,M[V+te+9]=s.y,M[V+te+10]=s.z,M[V+te+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:m,size:new we(S,E)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K1(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var J1={[$d]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[Kd]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Qd]:"NEUTRAL_TONE_MAPPING",[Jd]:"CUSTOM_TONE_MAPPING"};function j1(n,e,t,i,s,r){let o=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Xt;u.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let h=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(u,h),d=new Xa(-1,1,1,-1,0,1),g=null,_=null,p=!1,x,b=null,A=[],S=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let v=0;v<A.length;v++){let P=A[v];P.setSize&&P.setSize(M,m)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let m=o.width,v=o.height;A.length>0&&a===null&&(a=new Pn(m,v,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(m,v,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Hi(m,v),r===!0&&(c.format=bi,c.type=ir)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let N=A[R];N.setSize&&N.setSize(m,v),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===Mi&&A.length===0)return!1;if(b=m,m!==null){let v=m.width,P=m.height;(o.width!==v||o.height!==P)&&this.setSize(v,P)}return S===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Mi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=x,p=!0;let m=performance.now(),v=(m-E)/1e3;E=m;let P=o,R=a;for(let N=0;N<A.length;N++){let B=A[N];B.enabled!==!1&&(B.render(M,R,P,v),B.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,h.defines={},Mt.getTransfer(g)===Et&&(h.defines.SRGB_TRANSFER="");let N=J1[_];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(b),M.render(f,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var I_=new Mn,D_=new Hi(1,1),L_=new Aa(1),N_=new ga,U_=new uu,F_=new wa,u_=[],h_=[],f_=new Float32Array(16),d_=new Float32Array(9),p_=new Float32Array(4);function yo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=u_[s];if(r===void 0&&(r=new Float32Array(s),u_[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mh(n,e){let t=h_[e];t===void 0&&(t=new Int32Array(e),h_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function iw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;p_.set(i),n.uniformMatrix2fv(this.addr,!1,p_),Zt(t,i)}}function sw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;d_.set(i),n.uniformMatrix3fv(this.addr,!1,d_),Zt(t,i)}}function rw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;f_.set(i),n.uniformMatrix4fv(this.addr,!1,f_),Zt(t,i)}}function ow(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function uw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function bh(n){return n.version===0&&(n.compareFunction=up,n.needsUpdate=!0),n}function pw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bh(D_):r=I_,t.setTexture2D(e||r,s)}function mw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||U_,s)}function gw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bh(L_):r=F_,t.setTextureCube(e||r,s)}function xw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||N_,s)}function _w(n){switch(n){case 5126:return Q1;case 35664:return ew;case 35665:return tw;case 35666:return nw;case 35674:return iw;case 35675:return sw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return aw;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return uw;case 36294:return hw;case 36295:return fw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return xw}}function yw(n,e){n.uniform1fv(this.addr,e)}function vw(n,e){let t=yo(e,this.size,2);n.uniform2fv(this.addr,t)}function Sw(n,e){let t=yo(e,this.size,3);n.uniform3fv(this.addr,t)}function Mw(n,e){let t=yo(e,this.size,4);n.uniform4fv(this.addr,t)}function bw(n,e){let t=yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tw(n,e){let t=yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ww(n,e){let t=yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Aw(n,e){n.uniform1iv(this.addr,e)}function Ew(n,e){n.uniform2iv(this.addr,e)}function Rw(n,e){n.uniform3iv(this.addr,e)}function Cw(n,e){n.uniform4iv(this.addr,e)}function Pw(n,e){n.uniform1uiv(this.addr,e)}function Iw(n,e){n.uniform2uiv(this.addr,e)}function Dw(n,e){n.uniform3uiv(this.addr,e)}function Lw(n,e){n.uniform4uiv(this.addr,e)}function Nw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=bh(D_):o=I_;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Uw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||U_,r[o])}function Fw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bh(L_):o=F_;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ow(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||N_,r[o])}function Bw(n){switch(n){case 5126:return yw;case 35664:return vw;case 35665:return Sw;case 35666:return Mw;case 35674:return bw;case 35675:return Tw;case 35676:return ww;case 5124:case 35670:return Aw;case 35667:case 35671:return Ew;case 35668:case 35672:return Rw;case 35669:case 35673:return Cw;case 5125:return Pw;case 36294:return Iw;case 36295:return Dw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Uw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Ow}}var bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_w(t.type)}},Tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bw(t.type)}},wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},vp=/(\w+)(\])?(\[|\.)?/g;function m_(n,e){n.seq.push(e),n.map[e.id]=e}function Vw(n,e,t){let i=n.name,s=i.length;for(vp.lastIndex=0;;){let r=vp.exec(i),o=vp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){m_(t,c===void 0?new bp(a,n,e):new Tp(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new wp(a),m_(t,h)),t=h}}}var go=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Vw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function g_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zw=37297,kw=0;function Gw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var x_=new ft;function Hw(n){Mt._getMatrix(x_,Mt.workingColorSpace,n);let e=`mat3( ${x_.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case pa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function __(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Gw(n.getShaderSource(e),a)}else return r}function Ww(n,e){let t=Hw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xw={[$d]:"Linear",[Zd]:"Reinhard",[Kd]:"Cineon",[Za]:"ACESFilmic",[jd]:"AgX",[Qd]:"Neutral",[Jd]:"Custom"};function qw(n,e){let t=Xw[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new F;function Yw(){Mt.getLuminanceCoefficients(_h);let n=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $w(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function Zw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function al(n){return n!==""}function y_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(n){return n.replace(Jw,jw)}function jw(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ap(t)}var Qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S_(n){return n.replace(Qw,eA)}function eA(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M_(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tA={[Ya]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function nA(n){return tA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iA={[_s]:"ENVMAP_MODE_REFRACTION"};function sA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rA={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[Nx]:"ENVMAP_BLENDING_MIX",[Ux]:"ENVMAP_BLENDING_ADD"};function oA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rA[n.combine]||"ENVMAP_BLENDING_NONE"}function aA(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sA(t),h=oA(t),f=$w(t),d=Zw(r),g=s.createProgram(),_,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(al).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(al).join(`
`),p.length>0&&(p+=`
`)):(_=[M_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),p=[M_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Ww("linearToOutputTexel",t.outputColorSpace),Yw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(al).join(`
`)),o=Ap(o),o=y_(o,t),o=v_(o,t),a=Ap(a),a=y_(a,t),a=v_(a,t),o=S_(o),a=S_(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+_+o,A=x+p+a,S=g_(s,s.VERTEX_SHADER,b),E=g_(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",V=N.trim(),G=B.trim(),te=L.trim(),z=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let W=__(s,S,"vertex"),le=__(s,E,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+W+`
`+le)}else V!==""?ct("WebGLProgram: Program Info Log:",V):(G===""||te==="")&&(oe=!1);oe&&(R.diagnostics={runnable:z,programLog:V,vertexShader:{log:G,prefix:_},fragmentShader:{log:te,prefix:p}})}s.deleteShader(S),s.deleteShader(E),m=new go(s,g),v=Kw(s,g)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,zw)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var lA=0,Ep=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rp(e),t.set(e,i)),i}},Rp=class{constructor(e){this.id=lA++,this.code=e,this.usedTimes=0}};function cA(n){return n===ys||n===nl||n===il}function uA(n,e,t,i,s,r){let o=new xa,a=new Ep,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,v,P,R,N,B){let L=R.fog,V=N.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||G,te),oe=f[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&ct("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=le!==void 0?le.length:0,Ee=0;V.morphAttributes.position!==void 0&&(Ee=1),V.morphAttributes.normal!==void 0&&(Ee=2),V.morphAttributes.color!==void 0&&(Ee=3);let nt,j,ue,$;if(oe){let De=wi[oe];nt=De.vertexShader,j=De.fragmentShader}else{nt=m.vertexShader,j=m.fragmentShader;let De=a.getVertexShaderStage(m),gt=a.getFragmentShaderStage(m);a.update(m,De,gt),ue=De.id,$=gt.id}let K=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),se=N.isInstancedMesh===!0,Qe=N.isBatchedMesh===!0,fe=!!m.map,Oe=!!m.matcap,et=!!z,X=et&&z.isPMREMTexture===!0,ie=!!m.aoMap,ce=!!m.lightMap,be=!!m.bumpMap&&m.wireframe===!1,he=!!m.normalMap,ze=!!m.displacementMap,Ie=!!m.emissiveMap,$e=!!m.metalnessMap,We=!!m.roughnessMap,tt=m.anisotropy>0,I=m.clearcoat>0,dt=m.diffuseRoughness>0,Je=m.dispersion>0,ht=m.retroreflectivity>0,de=m.iridescence>0,wt=m.sheen>0,Ne=m.transmission>0,me=tt&&!!m.anisotropyMap,w=I&&!!m.clearcoatMap,y=I&&!!m.clearcoatNormalMap,O=I&&!!m.clearcoatRoughnessMap,re=dt&&!!m.diffuseRoughnessMap,Y=de&&!!m.iridescenceMap,ye=de&&!!m.iridescenceThicknessMap,ve=wt&&!!m.sheenColorMap,J=wt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,Te=!!m.specularColorMap,Fe=!!m.specularIntensityMap,C=Ne&&!!m.transmissionMap,ee=Ne&&!!m.thicknessMap,pe=!!m.gradientMap,Me=!!m.alphaMap,Ae=m.alphaTest>0,Re=!!m.alphaHash,st=!!m.extensions,ge=Mi;m.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=n.toneMapping);let rt=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ze={shaderID:oe,shaderType:m.type,shaderName:m.name,vertexShader:nt,fragmentShader:j,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Qe,batchingColor:Qe&&N._colorsTexture!==null,instancing:se,instancingColor:se&&N.instanceColor!==null,instancingMorph:se&&N.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:fe,matcap:Oe,envMap:et,envMapMode:et&&z.mapping,envMapPMREM:X,envMapMaxLod:X?rt.length-1:null,envMapSize:X?rt[0].width:null,aoMap:ie,lightMap:ce,bumpMap:be,normalMap:he,displacementMap:ze,emissiveMap:Ie,normalMapObjectSpace:he&&m.normalMapType===Bx,normalMapTangentSpace:he&&m.normalMapType===sl,packedNormalMap:he&&m.normalMapType===sl&&cA(m.normalMap.format),metalnessMap:$e,roughnessMap:We,anisotropy:tt,anisotropyMap:me,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:dt,diffuseRoughnessMap:re,dispersion:Je,retroreflection:ht,iridescence:de,iridescenceMap:Y,iridescenceThicknessMap:ye,sheen:wt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:Q,specularColorMap:Te,specularIntensityMap:Fe,transmission:Ne,transmissionMap:C,thicknessMap:ee,gradientMap:pe,opaque:m.transparent===!1&&m.blending===xs&&m.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:Re,combine:m.combine,mapUv:fe&&d(m.map.channel),aoMapUv:ie&&d(m.aoMap.channel),lightMapUv:ce&&d(m.lightMap.channel),bumpMapUv:be&&d(m.bumpMap.channel),normalMapUv:he&&d(m.normalMap.channel),displacementMapUv:ze&&d(m.displacementMap.channel),emissiveMapUv:Ie&&d(m.emissiveMap.channel),metalnessMapUv:$e&&d(m.metalnessMap.channel),roughnessMapUv:We&&d(m.roughnessMap.channel),anisotropyMapUv:me&&d(m.anisotropyMap.channel),clearcoatMapUv:w&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(m.sheenRoughnessMap.channel),specularMapUv:Q&&d(m.specularMap.channel),specularColorMapUv:Te&&d(m.specularColorMap.channel),specularIntensityMapUv:Fe&&d(m.specularIntensityMap.channel),transmissionMapUv:C&&d(m.transmissionMap.channel),thicknessMapUv:ee&&d(m.thicknessMap.channel),alphaMapUv:Me&&d(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||tt),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(fe||Me),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&he===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ee,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:fe&&m.map.isVideoTexture===!0&&Mt.getTransfer(m.map.colorSpace)===Et,decodeVideoTextureEmissive:Ie&&m.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(m.emissiveMap.colorSpace)===Et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nn,flipSided:m.side===Yt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:st&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&m.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)v.push(P),v.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(p(v,m),x(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function x(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let v=f[m.type],P;if(v){let R=wi[v];P=i_.clone(R.uniforms)}else P=m.uniforms;return P}function A(m,v){let P=u.get(v);return P!==void 0?++P.usedTimes:(P=new aA(n,v,m,s),c.push(P),u.set(v,P)),P}function S(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function hA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function b_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function T_(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,p,x){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:x},n[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=g,b.materialVariant=o(f),b.groupOrder=_,b.renderOrder=f.renderOrder,b.z=p,b.group=x),e++,b}function l(f,d,g,_,p,x,b){b.reversedDepth===!0&&(p=-p);let A=a(f,d,g,_,p,x);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function c(f,d,g,_,p,x){let b=a(f,d,g,_,p,x);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,d){t.length>1&&t.sort(f||fA),i.length>1&&i.sort(d||b_),s.length>1&&s.sort(d||b_)}function h(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dA(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new T_,n.set(i,[o])):s>=r.length?(o=new T_,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new pt};break;case"SpotLight":t={position:new F,direction:new F,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function mA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gA=0;function xA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _A(n){let e=new pA,t=mA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Rt,o=new Rt;function a(c){let u=0,h=0,f=0,d=0,g=0,_=0,p=0,x=0,b=0,A=0,S=0,E=0,M=0,m=0,v=0,P=0;c.sort(xA);for(let N=0,B=c.length;N<B;N++){let L=c[N],V=L.color,G=L.intensity,te=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ys?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=V.r*G,h+=V.g*G,f+=V.b*G;else if(L.isSunLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,le=t.get(L);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=le,i.sunShadowMap[g]=z;let Se=W.getViewportCount();for(let Ee=0;Ee<Se;Ee++)i.sunShadowMatrix[_+Ee]=W.getMatrix(Ee),i.sunShadowCascade[_+Ee]=W._cascadeData[Ee];_+=Se,g++}i.sun[d]=oe,d++}else if(L.isDirectionalLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,le=t.get(L);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,i.directionalShadow[p]=le,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=oe,p++}else if(L.isSpotLight){let oe=e.get(L);oe.position.setFromMatrixPosition(L.matrixWorld),oe.color.copy(V).multiplyScalar(G),oe.distance=te,oe.coneCos=Math.cos(L.angle),oe.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),oe.decay=L.decay,i.spot[b]=oe;let W=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,W.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[b]=W.matrix,L.castShadow){let le=t.get(L);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,i.spotShadow[b]=le,i.spotShadowMap[b]=z,m++}b++}else if(L.isRectAreaLight){let oe=e.get(L);oe.color.copy(V).multiplyScalar(G),oe.halfWidth.set(L.width*.5,0,0),oe.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=oe,A++}else if(L.isPointLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),oe.distance=L.distance,oe.decay=L.decay,L.castShadow){let W=L.shadow,le=t.get(L);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,le.shadowCameraNear=W.camera.near,le.shadowCameraFar=W.camera.far,i.pointShadow[x]=le,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=L.shadow.matrix,M++}i.point[x]=oe,x++}else if(L.isHemisphereLight){let oe=e.get(L);oe.skyColor.copy(L.color).multiplyScalar(G),oe.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[S]=oe,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==b||R.rectAreaLength!==A||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==v)&&(i.sun.length=d,i.directional.length=p,i.spot.length=b,i.rectArea.length=A,i.point.length=x,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-P,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=x,R.spotLength=b,R.rectAreaLength=A,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=v,i.version=gA++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,p=0,x=u.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),g++}else if(S.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:i}}function w_(n){let e=new _A(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yA(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new w_(n),e.set(s,[a])):r>=o.length?(a=new w_(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,MA=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],bA=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],A_=new Rt,ol=new F,Sp=new F;function TA(n,e,t){let i=new cs,s=new we,r=new we,o=new Dt,a=new _u,l=new yu,c={},u=t.maxTextureSize,h={[gs]:Yt,[Yt]:gs,[Nn]:Nn},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:vA,fragmentShader:SA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ct(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let x=this.type;this.render=function(M,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===mx&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ya);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(er),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=x!==this.type;L&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(G=>G.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,G=M.length;V<G;V++){let te=M[V],z=te.shadow;if(z===void 0){ct("WebGLShadowMap:",te,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let oe=z.getFrameExtents();s.multiply(oe),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===po){if(te.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Pn(s.x,s.y,{format:ys,type:ii,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),z.map.texture.name=te.name+".shadowMap",z.map.depthTexture=new Hi(s.x,s.y,Un),z.map.depthTexture.name=te.name+".shadowMapDepth",z.map.depthTexture.format=mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt}else te.isPointLight?(z.map=new ll(s.x),z.map.depthTexture=new Aa(s.x,ni)):(z.map=new Pn(s.x,s.y),z.map.depthTexture=new Hi(s.x,s.y,ni)),z.map.depthTexture.name=te.name+".shadowMap",z.map.depthTexture.format=mi,this.type===Ya?(z.map.depthTexture.compareFunction=W?cp:lp,z.map.depthTexture.minFilter=Sn,z.map.depthTexture.magFilter=Sn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let le=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();te.isPointLight!==!0&&z.updateMatrices(te,v);let Se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let Ee=0;Ee<le;Ee++){let nt=z.getCamera(Ee);if(te.isPointLight){let j=z.camera,ue=z.matrix,$=te.distance||j.far;$!==j.far&&(j.far=$,j.updateProjectionMatrix()),ol.setFromMatrixPosition(te.matrixWorld),j.position.copy(ol),Sp.copy(j.position),Sp.add(MA[Ee]),j.up.copy(bA[Ee]),j.lookAt(Sp),j.updateMatrixWorld(),ue.makeTranslation(-ol.x,-ol.y,-ol.z),A_.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(A_,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(z.map),n.clear());let j=z.getViewport(Ee);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o)}i=z.getFrustum(Ee),S(m,v,nt,te,Se,this.type)}z.isPointLightShadow!==!0&&this.type===po&&b(z,v),z.needsUpdate=!1}x=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,N)};function b(M,m){let v=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Pn(s.x,s.y,{format:ys,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,v,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,v,d,_,null)}function A(M,m,v,P){let R=null,N=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=v.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=R.uuid,L=m.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let G=V[L];G===void 0&&(G=R.clone(),V[L]=G,m.addEventListener("dispose",E)),R=G}if(R.visible=m.visible,R.wireframe=m.wireframe,P===po?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:h[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=v}return R}function S(M,m,v,P,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===po)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let V=e.update(M),G=M.material;if(Array.isArray(G)){let te=V.groups;for(let z=0,oe=te.length;z<oe;z++){let W=te[z],le=G[W.materialIndex];if(le&&le.visible){let Se=A(M,le,P,N);M.onBeforeShadow(n,M,m,v,V,Se,W),n.renderBufferDirect(v,null,V,Se,M,W),M.onAfterShadow(n,M,m,v,V,Se,W)}}}else if(G.visible){let te=A(M,G,P,N);M.onBeforeShadow(n,M,m,v,V,te,null),n.renderBufferDirect(v,null,V,te,M,null),M.onAfterShadow(n,M,m,v,V,te,null)}}let L=M.children;for(let V=0,G=L.length;V<G;V++)S(L[V],m,v,P,R,N)}function E(M){M.target.removeEventListener("dispose",E);for(let v in c){let P=c[v],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function wA(n,e){function t(){let C=!1,ee=new Dt,pe=null,Me=new Dt(0,0,0,0);return{setMask:function(Ae){pe!==Ae&&!C&&(n.colorMask(Ae,Ae,Ae,Ae),pe=Ae)},setLocked:function(Ae){C=Ae},setClear:function(Ae,Re,st,ge,rt){rt===!0&&(Ae*=ge,Re*=ge,st*=ge),ee.set(Ae,Re,st,ge),Me.equals(ee)===!1&&(n.clearColor(Ae,Re,st,ge),Me.copy(ee))},reset:function(){C=!1,pe=null,Me.set(-1,0,0,0)}}}function i(){let C=!1,ee=!1,pe=null,Me=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){let st=e.get("EXT_clip_control");Re?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let ge=Ae;Ae=null,this.setClear(ge)}},getReversed:function(){return ee},setTest:function(Re){Re?Z(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Re){pe!==Re&&!C&&(n.depthMask(Re),pe=Re)},setFunc:function(Re){if(ee&&(Re=Zx[Re]),Me!==Re){switch(Re){case Qc:n.depthFunc(n.NEVER);break;case eu:n.depthFunc(n.ALWAYS);break;case tu:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case nu:n.depthFunc(n.EQUAL);break;case iu:n.depthFunc(n.GEQUAL);break;case su:n.depthFunc(n.GREATER);break;case ru:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Re}},setLocked:function(Re){C=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),n.clearDepth(Re))},reset:function(){C=!1,pe=null,Me=null,Ae=null,ee=!1}}}function s(){let C=!1,ee=null,pe=null,Me=null,Ae=null,Re=null,st=null,ge=null,rt=null;return{setTest:function(Ze){C||(Ze?Z(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(Ze){ee!==Ze&&!C&&(n.stencilMask(Ze),ee=Ze)},setFunc:function(Ze,De,gt){(pe!==Ze||Me!==De||Ae!==gt)&&(n.stencilFunc(Ze,De,gt),pe=Ze,Me=De,Ae=gt)},setOp:function(Ze,De,gt){(Re!==Ze||st!==De||ge!==gt)&&(n.stencilOp(Ze,De,gt),Re=Ze,st=De,ge=gt)},setLocked:function(Ze){C=Ze},setClear:function(Ze){rt!==Ze&&(n.clearStencil(Ze),rt=Ze)},reset:function(){C=!1,ee=null,pe=null,Me=null,Ae=null,Re=null,st=null,ge=null,rt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],_=null,p=!1,x=null,b=null,A=null,S=null,E=null,M=null,m=null,v=new pt(0,0,0),P=0,R=!1,N=null,B=null,L=null,V=null,G=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,oe=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=oe>=2);let le=null,Se={},Ee=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),j=new Dt().fromArray(Ee),ue=new Dt().fromArray(nt);function $(C,ee,pe,Me){let Ae=new Uint8Array(4),Re=n.createTexture();n.bindTexture(C,Re),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<pe;st++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ee+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Re}let K={};K[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Kr),he(!1),ze(Hd),Z(n.CULL_FACE),ce(er);function Z(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function se(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Qe(C,ee){return C===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ee&&f[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),f[n.DRAW_FRAMEBUFFER]=ee,f[n.READ_FRAMEBUFFER]=ee,!0):f[C]===ee?!1:(n.bindFramebuffer(C,ee),f[C]=ee,!0)}function fe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),f[C]||null}function Oe(C,ee){let pe=g,Me=!1;if(C){pe=d.get(ee),pe===void 0&&(pe=[],d.set(ee,pe));let Ae=C.textures;if(pe.length!==Ae.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,st=Ae.length;Re<st;Re++)pe[Re]=n.COLOR_ATTACHMENT0+Re;pe.length=Ae.length,Me=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(pe)}function et(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let X={[tr]:n.FUNC_ADD,[xx]:n.FUNC_SUBTRACT,[_x]:n.FUNC_REVERSE_SUBTRACT};X[yx]=n.MIN,X[vx]=n.MAX;let ie={[Sx]:n.ZERO,[Mx]:n.ONE,[bx]:n.SRC_COLOR,[qd]:n.SRC_ALPHA,[Cx]:n.SRC_ALPHA_SATURATE,[Ex]:n.DST_COLOR,[wx]:n.DST_ALPHA,[Tx]:n.ONE_MINUS_SRC_COLOR,[Yd]:n.ONE_MINUS_SRC_ALPHA,[Rx]:n.ONE_MINUS_DST_COLOR,[Ax]:n.ONE_MINUS_DST_ALPHA,[Px]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Dx]:n.CONSTANT_ALPHA,[Lx]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(C,ee,pe,Me,Ae,Re,st,ge,rt,Ze){if(C===er){p===!0&&(se(n.BLEND),p=!1);return}if(p===!1&&(Z(n.BLEND),p=!0),C!==gx){if(C!==x||Ze!==R){if((b!==tr||E!==tr)&&(n.blendEquation(n.FUNC_ADD),b=tr,E=tr),Ze)switch(C){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFunc(n.ONE,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",C);break}else switch(C){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wd:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",C);break}A=null,S=null,M=null,m=null,v.set(0,0,0),P=0,x=C,R=Ze}return}Ae=Ae||ee,Re=Re||pe,st=st||Me,(ee!==b||Ae!==E)&&(n.blendEquationSeparate(X[ee],X[Ae]),b=ee,E=Ae),(pe!==A||Me!==S||Re!==M||st!==m)&&(n.blendFuncSeparate(ie[pe],ie[Me],ie[Re],ie[st]),A=pe,S=Me,M=Re,m=st),(ge.equals(v)===!1||rt!==P)&&(n.blendColor(ge.r,ge.g,ge.b,rt),v.copy(ge),P=rt),x=C,R=!1}function be(C,ee){C.side===Nn?se(n.CULL_FACE):Z(n.CULL_FACE);let pe=C.side===Yt;ee&&(pe=!pe),he(pe),C.blending===xs&&C.transparent===!1?ce(er):ce(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let Me=C.stencilWrite;a.setTest(Me),Me&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$e(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function ze(C){C!==dx?(Z(n.CULL_FACE),C!==B&&(C===Hd?n.cullFace(n.BACK):C===px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),B=C}function Ie(C){C!==L&&(z&&n.lineWidth(C),L=C)}function $e(C,ee,pe){C?(Z(n.POLYGON_OFFSET_FILL),(V!==ee||G!==pe)&&(V=ee,G=pe,o.getReversed()&&(ee=-ee,pe=-pe),n.polygonOffset(ee,pe))):se(n.POLYGON_OFFSET_FILL)}function We(C){C?Z(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function tt(C){C===void 0&&(C=n.TEXTURE0+te-1),le!==C&&(n.activeTexture(C),le=C)}function I(C,ee,pe){pe===void 0&&(le===null?pe=n.TEXTURE0+te-1:pe=le);let Me=Se[pe];Me===void 0&&(Me={type:void 0,texture:void 0},Se[pe]=Me),(Me.type!==C||Me.texture!==ee)&&(le!==pe&&(n.activeTexture(pe),le=pe),n.bindTexture(C,ee||K[C]),Me.type=C,Me.texture=ee)}function dt(){let C=Se[le];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Je(){try{n.compressedTexImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function de(){try{n.texSubImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function wt(){try{n.texSubImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function w(){try{n.texStorage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function O(){try{n.texImage2D(...arguments)}catch(C){lt("WebGLState:",C)}}function re(){try{n.texImage3D(...arguments)}catch(C){lt("WebGLState:",C)}}function Y(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function ye(C,ee){h[C]!==ee&&(n.pixelStorei(C,ee),h[C]=ee)}function ve(C){j.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function J(C){ue.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ue.copy(C))}function Q(C,ee){let pe=c.get(ee);pe===void 0&&(pe=new WeakMap,c.set(ee,pe));let Me=pe.get(C);Me===void 0&&(Me=n.getUniformBlockIndex(ee,C.name),n.uniformBlockBinding(ee,Me,Me),pe.set(C,Me))}function Te(C,ee,pe){let Ae=c.get(ee).get(C);l[Ae]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,pe),l[Ae]=pe)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},le=null,Se={},f={},l={},d=new WeakMap,g=[],_=null,p=!1,x=null,b=null,A=null,S=null,E=null,M=null,m=null,v=new pt(0,0,0),P=0,R=!1,N=null,B=null,L=null,V=null,G=null,j.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:se,bindFramebuffer:Qe,getBoundFramebuffer:fe,drawBuffers:Oe,useProgram:et,setBlending:ce,setMaterial:be,setFlipSided:he,setCullFace:ze,setLineWidth:Ie,setPolygonOffset:$e,setScissorTest:We,activeTexture:tt,bindTexture:I,unbindTexture:dt,compressedTexImage2D:Je,compressedTexImage3D:ht,texImage2D:O,texImage3D:re,pixelStorei:ye,getParameter:Y,updateUBOMapping:Q,uniformBlockBinding:Te,texStorage2D:w,texStorage3D:y,texSubImage2D:de,texSubImage3D:wt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:me,scissor:ve,viewport:J,reset:Fe}}function AA(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,y){return p?new OffscreenCanvas(w,y):ma("canvas")}function b(w,y,O){let re=1,Y=me(w);if((Y.width>O||Y.height>O)&&(re=O/Math.max(Y.width,Y.height)),re<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ye=Math.floor(re*Y.width),ve=Math.floor(re*Y.height);f===void 0&&(f=x(ye,ve));let J=y?x(ye,ve):f;return J.width=ye,J.height=ve,J.getContext("2d").drawImage(w,0,0,ye,ve),ct("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ye+"x"+ve+")."),J}else return"data"in w&&ct("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function A(w){return w.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,y,O,re,Y,ye=!1){if(w!==null){if(n[w]!==void 0)return n[w];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8),O===n.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),O===n.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),y===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8),O===n.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),O===n.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(O===n.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),O===n.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let Q=ye?pa:Mt.getTransfer(Y);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=Q===Et?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),O===n.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(w,y){let O;return w?y===null||y===ni||y===ir?O=n.DEPTH24_STENCIL8:y===Un?O=n.DEPTH32F_STENCIL8:y===mo&&(O=n.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ni||y===ir?O=n.DEPTH_COMPONENT24:y===Un?O=n.DEPTH_COMPONENT32F:y===mo&&(O=n.DEPTH_COMPONENT16),O}function v(w,y){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Bt&&w.minFilter!==Sn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function P(w){let y=new WeakRef(w);i.get(w).__ref=y,g.add(y),_.register(w,y,y)}function R(w){let y=i.get(w).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function N(w){L(w.target)}function B(w){V(w.target)}function L(w){w.removeEventListener("dispose",N),R(w),te(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function V(w){w.removeEventListener("dispose",B),R(w),oe(w)}function G(){for(let w of g){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):L(y))}g.clear(),h.clear()}function te(w){let y=i.get(w);if(y.__webglInit===void 0)return;let O=w.source,re=d.get(O);if(re){let Y=re[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&z(w),Object.keys(re).length===0&&d.delete(O)}i.remove(w)}function z(w){let y=i.get(w);n.deleteTexture(y.__webglTexture);let O=w.source,re=d.get(O);delete re[y.__cacheKey],o.memory.textures--}function oe(w){let y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&L(O),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ye=0;ye<y.__webglFramebuffer[Y].length;ye++)n.deleteFramebuffer(y.__webglFramebuffer[Y][ye]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let re=w.textures;for(let Y=0,ye=re.length;Y<ye;Y++){let ve=i.get(re[Y]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(re[Y])}i.remove(w)}let W=0;function le(){W=0}function Se(){return W}function Ee(w){W=w}function nt(){let w=W;return w>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function j(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ue(w,y){let O=i.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let re=w.image;if(re===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(O,w,y);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function $(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ce(O,w,y);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function K(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ce(O,w,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function Z(w,y){let O=i.get(w);if(w.version>0&&O.__version!==w.version){be(O,w,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}let se={[Jr]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},Qe={[Bt]:n.NEAREST,[Du]:n.NEAREST_MIPMAP_NEAREST,[tp]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[Fx]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},fe={[zx]:n.NEVER,[up]:n.ALWAYS,[kx]:n.LESS,[lp]:n.LEQUAL,[Gx]:n.EQUAL,[cp]:n.GEQUAL,[Hx]:n.GREATER,[Wx]:n.NOTEQUAL};function Oe(w,y){let O=y.magFilter,re=y.minFilter;if(y.type===Un&&y.format!==mi&&y.format!==bi&&e.has("OES_texture_float_linear")===!1&&((O!==Bt||re!==Bt&&re!==Du)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Bt,re=re!==Bt&&re!==Sn&&y.mipmaps.length>0?Du:Bt),n.texParameteri(w,n.TEXTURE_WRAP_S,se[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,se[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,se[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Qe[O]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Qe[re]),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Bt||y.minFilter!==tp&&y.minFilter!==nr||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function et(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",N),P(y));let re=y.source,Y=d.get(re);Y===void 0&&(Y={},d.set(re,Y));let ye=j(y);if(ye!==w.__cacheKey){Y[ye]===void 0&&(Y[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Y[ye].usedTimes++;let ve=Y[w.__cacheKey];ve!==void 0&&(Y[w.__cacheKey].usedTimes--,ve.usedTimes===0&&z(y)),w.__cacheKey=ye,w.__webglTexture=Y[ye].texture}return O}function X(w,y,O){return Math.floor(Math.floor(w/O)/y)}function ie(w,y,O,re){let ye=w.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,re,y.data);else{ye.sort((Fe,C)=>Fe.start-C.start);let ve=0;for(let Fe=1;Fe<ye.length;Fe++){let C=ye[ve],ee=ye[Fe],pe=C.start+C.count,Me=X(ee.start,y.width,4),Ae=X(C.start,y.width,4);ee.start<=pe+1&&Me===Ae&&X(ee.start+ee.count-1,y.width,4)===Me?C.count=Math.max(C.count,ee.start+ee.count-C.start):(++ve,ye[ve]=ee)}ye.length=ve+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,C=ye.length;Fe<C;Fe++){let ee=ye[Fe],pe=Math.floor(ee.start/4),Me=Math.ceil(ee.count/4),Ae=pe%y.width,Re=Math.floor(pe/y.width),st=Me,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Re,st,ge,O,re,y.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function ce(w,y,O){let re=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=n.TEXTURE_3D);let Y=et(w,y),ye=y.source;t.bindTexture(re,w.__webglTexture,n.TEXTURE0+O);let ve=i.get(ye);if(ye.version!==ve.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ge=Mt.getPrimaries(Mt.workingColorSpace),rt=y.colorSpace===Xi?null:Mt.getPrimaries(y.colorSpace),Ze=y.colorSpace===Xi||ge===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=b(y.image,!1,s.maxTextureSize);Q=Ne(y,Q);let Te=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),C=M(y.internalFormat,Te,Fe,y.normalized,y.colorSpace,y.isVideoTexture);Oe(re,y);let ee,pe=y.mipmaps,Me=y.isVideoTexture!==!0,Ae=ve.__version===void 0||Y===!0,Re=ye.dataReady,st=v(y,Q);if(y.isDepthTexture)C=m(y.format===bi,y.type),Ae&&(Me?t.texStorage2D(n.TEXTURE_2D,1,C,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,Te,Fe,null));else if(y.isDataTexture)if(pe.length>0){Me&&Ae&&t.texStorage2D(n.TEXTURE_2D,st,C,pe[0].width,pe[0].height);for(let ge=0,rt=pe.length;ge<rt;ge++)ee=pe[ge],Me?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ee.width,ee.height,Te,Fe,ee.data):t.texImage2D(n.TEXTURE_2D,ge,C,ee.width,ee.height,0,Te,Fe,ee.data);y.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(n.TEXTURE_2D,st,C,Q.width,Q.height),Re&&ie(y,Q,Te,Fe)):t.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,Te,Fe,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,C,pe[0].width,pe[0].height,Q.depth);for(let ge=0,rt=pe.length;ge<rt;ge++)if(ee=pe[ge],y.format!==si)if(Te!==null)if(Me){if(Re)if(y.layerUpdates.size>0){let Ze=yp(ee.width,ee.height,y.format,y.type);for(let De of y.layerUpdates){let gt=ee.data.subarray(De*Ze/ee.data.BYTES_PER_ELEMENT,(De+1)*Ze/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,De,ee.width,ee.height,1,Te,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,ee.width,ee.height,Q.depth,Te,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,C,ee.width,ee.height,Q.depth,0,ee.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,ee.width,ee.height,Q.depth,Te,Fe,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,C,ee.width,ee.height,Q.depth,0,Te,Fe,ee.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(n.TEXTURE_2D,st,C,pe[0].width,pe[0].height);for(let ge=0,rt=pe.length;ge<rt;ge++)ee=pe[ge],y.format!==si?Te!==null?Me?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,ee.width,ee.height,Te,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,C,ee.width,ee.height,0,ee.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ee.width,ee.height,Te,Fe,ee.data):t.texImage2D(n.TEXTURE_2D,ge,C,ee.width,ee.height,0,Te,Fe,ee.data)}else if(y.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,C,Q.width,Q.height,Q.depth),Re)if(y.layerUpdates.size>0){let ge=yp(Q.width,Q.height,y.format,y.type);for(let rt of y.layerUpdates){let Ze=Q.data.subarray(rt*ge/Q.data.BYTES_PER_ELEMENT,(rt+1)*ge/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,Q.width,Q.height,1,Te,Fe,Ze)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Te,Fe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,Te,Fe,Q.data);else if(y.isData3DTexture)Me?(Ae&&t.texStorage3D(n.TEXTURE_3D,st,C,Q.width,Q.height,Q.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Te,Fe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,Te,Fe,Q.data);else if(y.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(n.TEXTURE_2D,st,C,Q.width,Q.height);else{let ge=Q.width,rt=Q.height;for(let Ze=0;Ze<st;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,C,ge,rt,0,Te,Fe,null),ge>>=1,rt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ge=n.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ge){ge.appendChild(Q),h.add(y),ge.onpaint=gt=>{let Vt=gt.changedElements;for(let Jt of h)Vt.includes(Jt.image)&&(Jt.needsUpdate=!0)},ge.requestPaint();return}let rt;try{rt=ge.getElementImageDefaultSize(Q)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;ge.requestPaint();return}let Ze=Math.ceil(rt.width),De=Math.ceil(rt.height);if(Ze===0||De===0)return;(Ae||w.__width!==Ze||w.__height!==De)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ze,De,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Ze,w.__height=De),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ze,height:De}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Me&&Ae){let ge=me(pe[0]);t.texStorage2D(n.TEXTURE_2D,st,C,ge.width,ge.height)}for(let ge=0,rt=pe.length;ge<rt;ge++)ee=pe[ge],Me?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Te,Fe,ee):t.texImage2D(n.TEXTURE_2D,ge,C,Te,Fe,ee);y.generateMipmaps=!1}else if(Me){if(Ae){let ge=me(Q);t.texStorage2D(n.TEXTURE_2D,st,C,ge.width,ge.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Fe,Q)}else t.texImage2D(n.TEXTURE_2D,0,C,Te,Fe,Q);A(y)&&y.mipmapsAutoUpdate===!0&&S(re),ve.__version=ye.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function be(w,y,O){if(y.image.length!==6)return;let re=et(w,y),Y=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let ye=i.get(Y);if(Y.version!==ye.__version||re===!0){t.activeTexture(n.TEXTURE0+O);let ve=Mt.getPrimaries(Mt.workingColorSpace),J=y.colorSpace===Xi?null:Mt.getPrimaries(y.colorSpace),Q=y.colorSpace===Xi||ve===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,C=[];for(let De=0;De<6;De++)!Te&&!Fe?C[De]=b(y.image[De],!0,s.maxCubemapSize):C[De]=Fe?y.image[De].image:y.image[De],C[De]=Ne(y,C[De]);let ee=C[0],pe=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),Ae=M(y.internalFormat,pe,Me,y.normalized,y.colorSpace),Re=y.isVideoTexture!==!0,st=ye.__version===void 0||re===!0,ge=Y.dataReady,rt=v(y,ee);Oe(n.TEXTURE_CUBE_MAP,y);let Ze;if(y.isDepthTexture){if(Ae=m(y.format===bi,y.type),st)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let De=0;De<6;De++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,ee.width,ee.height,0,pe,Me,null)}else if(Te){Re&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Ae,ee.width,ee.height);for(let De=0;De<6;De++){Ze=C[De].mipmaps;for(let gt=0;gt<Ze.length;gt++){let Vt=Ze[gt];y.format!==si?pe!==null?Re?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,0,0,Vt.width,Vt.height,pe,Vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,Ae,Vt.width,Vt.height,0,Vt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,0,0,Vt.width,Vt.height,pe,Me,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,Ae,Vt.width,Vt.height,0,pe,Me,Vt.data)}}}else{if(Ze=y.mipmaps,Re&&st){Ze.length>0&&rt++;let De=me(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Ae,De.width,De.height)}for(let De=0;De<6;De++)if(Fe){Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,C[De].width,C[De].height,pe,Me,C[De].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,C[De].width,C[De].height,0,pe,Me,C[De].data);for(let gt=0;gt<Ze.length;gt++){let Jt=Ze[gt].image[De].image;Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,0,0,Jt.width,Jt.height,pe,Me,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,Ae,Jt.width,Jt.height,0,pe,Me,Jt.data)}}else{Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,pe,Me,C[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,pe,Me,C[De]);for(let gt=0;gt<Ze.length;gt++){let Vt=Ze[gt];Re?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,0,0,pe,Me,Vt.image[De]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,Ae,pe,Me,Vt.image[De])}}}A(y)&&y.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ye.__version=Y.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function he(w,y,O,re,Y,ye){let ve=r.convert(O.format,O.colorSpace),J=r.convert(O.type),Q=M(O.internalFormat,ve,J,O.normalized,O.colorSpace),Te=i.get(y),Fe=i.get(O);if(Fe.__renderTarget=y,!Te.__hasExternalTextures){let C=Math.max(1,y.width>>ye),ee=Math.max(1,y.height>>ye);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,ye,Q,C,ee,y.depth,0,ve,J,null):t.texImage2D(Y,ye,Q,C,ee,0,ve,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),de(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Y,Fe.__webglTexture,0,ht(y)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,Y,Fe.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(w,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer){let re=y.depthTexture,Y=re&&re.isDepthTexture?re.type:null,ye=m(y.stencilBuffer,Y),ve=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(y),ye,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(y),ye,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ye,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,w)}else{let re=y.textures;for(let Y=0;Y<re.length;Y++){let ye=re[Y],ve=r.convert(ye.format,ye.colorSpace),J=r.convert(ye.type),Q=M(ye.internalFormat,ve,J,ye.normalized,ye.colorSpace);de(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(y),Q,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(w,y,O){let re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(y.depthTexture);Y.__renderTarget=y;let ye=re?y.depthTexture.image[0]:y.depthTexture.image;(!Y.__webglTexture||ye.width!==y.width||ye.height!==y.height)&&(ye.width=y.width,ye.height=y.height,y.depthTexture.needsUpdate=!0),re?Z(y.depthTexture,0):ue(y.depthTexture,0);let ve=Y.__webglTexture,J=ht(y),Q=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,Te=y.depthTexture.format===bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===mi)de(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,Q,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,Te,Q,ve,0);else if(y.depthTexture.format===bi)de(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,Q,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,Te,Q,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(w){let y=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let re=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",Y)};re.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=re}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let re=0;re<6;re++)Ie(y.__webglFramebuffer[re],w,re);else w.texture.mipmaps.length>0?Ie(y.__webglFramebuffer[0],w,0):Ie(y.__webglFramebuffer,w,0);else if(O){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=n.createRenderbuffer(),ze(y.__webglDepthbuffer[re],w,!1);else{let Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ye)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ze(y.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(w,y,O){let re=i.get(w);y!==void 0&&he(re.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&$e(w)}function tt(w){let y=w.texture,O=i.get(w),re=i.get(y);w.addEventListener("dispose",B),P(w);let Y=w.textures,ye=w.isWebGLCubeRenderTarget===!0,ve=Y.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=y.version,o.memory.textures++),ye){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)O.__webglFramebuffer[J][Q]=n.createFramebuffer()}else O.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)O.__webglFramebuffer[J]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ve)for(let J=0,Q=Y.length;J<Q;J++){let Te=i.get(Y[J]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&de(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<Y.length;J++){let Q=Y[J];O.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let Te=r.convert(Q.format,Q.colorSpace),Fe=r.convert(Q.type),C=M(Q.internalFormat,Te,Fe,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),ee=ht(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,O.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(O.__webglFramebuffer[J][Q],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else he(O.__webglFramebuffer[J],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,Q=Y.length;J<Q;J++){let Te=Y[J],Fe=i.get(Te),C=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Fe.__webglTexture),Oe(C,Te),he(O.__webglFramebuffer,w,Te,n.COLOR_ATTACHMENT0+J,C,0),A(Te)&&S(C)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),Oe(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(O.__webglFramebuffer[Q],w,y,n.COLOR_ATTACHMENT0,J,Q);else he(O.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,J,0);A(y)?S(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&$e(w)}function I(w){let y=w.textures;for(let O=0,re=y.length;O<re;O++){let Y=y[O];if(A(Y)&&Y.mipmapsAutoUpdate===!0){let ye=E(w),ve=i.get(Y).__webglTexture;t.bindTexture(ye,ve),S(ye),t.unbindTexture()}}}let dt=[];function Je(w){if(w.samples>0){if(de(w)===!1){let y=w.textures,O=w.width,re=w.height,Y=n.COLOR_BUFFER_BIT,ye=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(w),J=y.length>1;if(J)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);let Fe=i.get(y[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,O,re,0,0,O,re,Y,n.NEAREST),l===!0&&(dt.length=0,dt.push(n.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&dt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);let Fe=i.get(y[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function de(w){let y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(w){let y=o.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Ne(w,y){let O=w.colorSpace,re=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==da&&O!==Xi&&(Mt.getTransfer(O)===Et?(re!==si||Y!==bn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",O)),y}function me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=le,this.getTextureUnits=Se,this.setTextureUnits=Ee,this.setTexture2D=ue,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=Z,this.rebindTextures=We,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=he,this.useMultisampledRTT=de,this.dispose=G}function EA(n,e){function t(i,s=Xi){let r,o=Mt.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Nu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===np)return n.BYTE;if(i===ip)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===op)return n.ALPHA;if(i===ap)return n.RGB;if(i===si)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===bi)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===Ou)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===Vu)return n.RGBA_INTEGER;if(i===ja||i===Qa||i===el||i===tl)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===ku||i===Gu||i===Hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wu||i===Xu||i===qu||i===Yu||i===$u||i===nl||i===Zu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wu||i===Xu)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yu)return r.COMPRESSED_R11_EAC;if(i===$u)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nl)return r.COMPRESSED_RG11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ku||i===Ju||i===ju||i===Qu||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ku)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ju)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ju)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uh||i===hh||i===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uh)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===ph||i===il||i===mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var RA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:RA,fragmentShader:CA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pp=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new Cp,x={},b=t.getContextAttributes(),A=null,S=null,E=[],M=[],m=new we,v=null,P=null,R=new dn;R.viewport=new Dt;let N=new dn;N.viewport=new Dt;let B=[R,N],L=new Pu,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=E[j];return ue===void 0&&(ue=new no,E[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=E[j];return ue===void 0&&(ue=new no,E[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=E[j];return ue===void 0&&(ue=new no,E[j]=ue),ue.getHandSpace()};function te(j){let ue=M.indexOf(j.inputSource);if(ue===-1)return;let $=E[ue];$!==void 0&&($.update(j.inputSource,j.frame,c||o),$.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",oe);for(let j=0;j<E.length;j++){let ue=M[j];ue!==null&&(M[j]=null,E[j].disconnect(ue))}V=null,G=null,p.reset();for(let j in x)delete x[j];if(e.setRenderTarget(A),d=null,f=null,h=null,s=null,S=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",z),s.addEventListener("inputsourceschange",oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,K=null,Z=null;b.depth&&(Z=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=b.stencil?bi:mi,K=b.stencil?ir:ni);let se={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Pn(f.textureWidth,f.textureHeight,{format:si,type:bn,depthTexture:new Hi(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pn(d.framebufferWidth,d.framebufferHeight,{format:si,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(j){for(let ue=0;ue<j.removed.length;ue++){let $=j.removed[ue],K=M.indexOf($);K>=0&&(M[K]=null,E[K].disconnect($))}for(let ue=0;ue<j.added.length;ue++){let $=j.added[ue],K=M.indexOf($);if(K===-1){for(let se=0;se<E.length;se++)if(se>=M.length){M.push($),K=se;break}else if(M[se]===null){M[se]=$,K=se;break}if(K===-1)break}let Z=E[K];Z&&Z.connect($)}}function W(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ue=j.near,$=j.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&($=p.depthFar)),L.near=N.near=R.near=ue,L.far=N.far=R.far=$,(V!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,G=L.far),L.layers.mask=j.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let K=j.parent,Z=L.cameras;W(L,K);for(let se=0;se<Z.length;se++)W(Z[se],K);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),le(j,L,K)};function le(j,ue,$){$===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy($.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=eo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(j){return x[j]};let Se=null;function Ee(j,ue){if(u=ue.getViewerPose(c||o),g=ue,u!==null){let $=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let K=!1;$.length!==L.cameras.length&&(L.cameras.length=0,K=!0);for(let fe=0;fe<$.length;fe++){let Oe=$[fe],et=null;if(d!==null)et=d.getViewport(Oe);else{let ie=h.getViewSubImage(f,Oe);et=ie.viewport,fe===0&&(e.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(S))}let X=B[fe];X===void 0&&(X=new dn,X.layers.enable(fe),X.viewport=new Dt,B[fe]=X),X.matrix.fromArray(Oe.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Oe.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(et.x,et.y,et.width,et.height),fe===0&&(L.matrix.copy(X.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),K===!0&&L.cameras.push(X)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let fe=h.getDepthInformation($[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,s.renderState)}if(Z&&Z.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<$.length;fe++){let Oe=$[fe].camera;if(Oe){let et=x[Oe];et||(et=new Ea,x[Oe]=et);let X=h.getCameraImage(Oe);et.sourceTexture=X}}}}for(let $=0;$<E.length;$++){let K=M[$],Z=E[$];K!==null&&Z!==void 0&&Z.update(K,ue,c||o)}Se&&Se(j,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let nt=new E_;nt.setAnimationLoop(Ee),this.setAnimationLoop=function(j){Se=j},this.dispose=function(){}}},PA=new Rt,O_=new ft;O_.set(-1,0,0,0,1,0,0,0,1);function IA(n,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,gp(n)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,b,A,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),h(p,x)):x.isMeshPhongMaterial?(r(p,x),u(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&d(p,x,S)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),_(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,b,A):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Yt&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Yt&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let b=e.get(x),A=b.envMap,S=b.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(PA.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(O_),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,b,A){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*b,p.scale.value=A*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function u(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function h(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,b){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Yt&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function _(p,x){let b=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DA(n,e,t,i){let s={},r={};function o(b,A){let S=A.program;i.uniformBlockBinding(b,S,s[b.id])}function a(b,A){let S=s[b.id];S===void 0&&(g(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",p));let E=A.program;i.updateUBOMapping(b,E);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let A=n.createBuffer(),S=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,m=S.length;M<m;M++){let v=S[M];if(Array.isArray(v))for(let P=0,R=v.length;P<R;P++)u(v[P],M,P,E);else u(v,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,A,S,E){if(f(b,A,S,E)===!0){let M=b.__offset,m=b.value;if(Array.isArray(m)){let v=0;for(let P=0;P<m.length;P++){let R=m[P],N=_(R,!0);h(R,b.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function h(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function f(b,A,S,E){let M=b.value,m=A+"_"+S;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let v=E[m],P=!1;for(let R=0;R<M.length;R++)d(M[R],v,R)===!0&&(P=!0);return P}return d(M,E,m)}function d(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let E=A[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let A=b.uniforms,S=0,E=16;for(let m=0,v=A.length;m<v;m++){let P=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,N=P.length;R<N;R++){let B=P[R],L=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(A[m])||Array.isArray(B.value),G=S;for(let z=0,oe=L.length;z<oe;z++){let W=L[z],le=_(W,V),Se=S%E,Ee=Se%le.boundary,nt=Se+Ee;S+=Ee,nt!==0&&E-nt<le.storage&&(S+=E-nt),z===0&&(G=S),S+=le.storage}let te=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new te((S-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let M=S%E;return M>0&&(S+=E-M),b.__size=S,b.__cache={},this}function _(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(b){let A=b.target;A.removeEventListener("dispose",p),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:x}}var LA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function NA(){return Ti===null&&(Ti=new Ma(LA,16,16,ys,ii),Ti.name="DFG_LUT",Ti.minFilter=Sn,Ti.magFilter=Sn,Ti.wrapS=pi,Ti.wrapT=pi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Sh=class{constructor(e={}){let{canvas:t=qx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,p=new Set([Vu,Bu,Ou]),x=new Set([bn,ni,mo,ir,Nu,Uu]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,L=null,V=null,G=null;this._outputColorSpace=fn;let te=0,z=0,oe=null,W=-1,le=null,Se=new Dt,Ee=new Dt,nt=null,j=new pt(0),ue=0,$=t.width,K=t.height,Z=1,se=null,Qe=null,fe=new Dt(0,0,$,K),Oe=new Dt(0,0,$,K),et=!1,X=new cs,ie=new hu,ce=!1,be=!1,he=new Rt,ze=new F,Ie=new Dt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function tt(){return oe===null?Z:1}let I=i;function dt(T,U){return t.getContext(T,U)}let Je,ht,de,wt,Ne,me,w,y,O,re,Y,ye,ve,J,Q,Te,Fe,C,ee,pe,Me,Ae,Re;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",De,!1),I===null){let U="webgl2";if(I=dt(U,T),I===null)throw dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),lt("WebGLRenderer: "+T.message),T}function st(){Je=new X1(I),Je.init(),Me=new EA(I,Je),ht=new N1(I,Je,e,Me),de=new wA(I,Je),ht.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),L=I.createFramebuffer(),V=I.createFramebuffer(),G=I.createFramebuffer(),wt=new $1(I),Ne=new hA,me=new AA(I,Je,de,Ne,ht,Me,wt),w=new W1(R),y=new YM(I),Ae=new D1(I,y),O=new q1(I,y,wt,Ae),re=new K1(I,O,y,Ae,wt),C=new Z1(I,ht,me),Q=new U1(Ne),Y=new uA(R,w,Je,ht,Ae,Q),ye=new IA(R,Ne),ve=new dA,J=new yA(Je),Fe=new I1(R,w,de,re,g,l),Te=new TA(R,re,ht),Re=new DA(I,wt,ht,de),ee=new L1(I,Je,wt),pe=new Y1(I,Je,wt),wt.programs=Y.programs,R.capabilities=ht,R.extensions=Je,R.properties=Ne,R.renderLists=ve,R.shadowMap=Te,R.state=de,R.info=wt}_!==bn&&(P=new j1(_,t.width,t.height,a,s,r));let ge=new Pp(R,I);this.xr=ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=Je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T===void 0||T===Z||(Z=T,this.setSize($,K,!1))},this.getSize=function(T){return T.set($,K)},this.setSize=function(T,U,q=!0){if(ge.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,K=U,t.width=Math.floor(T*Z),t.height=Math.floor(U*Z),q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set($*Z,K*Z).floor()},this.setDrawingBufferSize=function(T,U,q){$=T,K=U,Z=q,t.width=Math.floor(T*q),t.height=Math.floor(U*q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===bn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Se)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,U,q,k){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,U,q,k),de.viewport(Se.copy(fe).multiplyScalar(tt()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,U,q,k){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,U,q,k),de.scissor(Ee.copy(Oe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){de.setScissorTest(et=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){Qe=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let k=0;if(T){let H=!1;if(oe!==null){let Ce=oe.texture.format;H=p.has(Ce)}if(H){let Ce=oe.texture.type,Ge=x.has(Ce),Pe=Fe.getClearColor(),Ue=Fe.getClearAlpha(),ot=Pe.r,ut=Pe.g,St=Pe.b;Ge?(b[0]=ot,b[1]=ut,b[2]=St,b[3]=Ue,I.clearBufferuiv(I.COLOR,0,b)):(A[0]=ot,A[1]=ut,A[2]=St,A[3]=Ue,I.clearBufferiv(I.COLOR,0,A))}else k|=I.COLOR_BUFFER_BIT}U&&(k|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),P!==null&&P.dispose(),Fe.dispose(),ve.dispose(),J.dispose(),me.dispose(),Ne.dispose(),w.dispose(),re.dispose(),O.dispose(),Ae.dispose(),Re.dispose(),Y.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",bo),ge.removeEventListener("sessionend",hr),D.stop()};function rt(T){T.preventDefault(),fp("WebGLRenderer: Context Lost."),N=!0}function Ze(){fp("WebGLRenderer: Context Restored."),N=!1;let T=wt.autoReset,U=Te.enabled,q=Te.autoUpdate,k=Te.needsUpdate,H=Te.type;st(),wt.autoReset=T,Te.enabled=U,Te.autoUpdate=q,Te.needsUpdate=k,Te.type=H}function De(T){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function gt(T){let U=T.target;U.removeEventListener("dispose",gt),Vt(U)}function Vt(T){Jt(T),Ne.remove(T)}function Jt(T){let U=Ne.get(T).programs;U!==void 0&&(U.forEach(function(q){Y.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,k,H,Ce){U===null&&(U=$e);let Ge=H.isMesh&&H.matrixWorld.determinantAffine()<0,Pe=mt(T,U,q,k,H);de.setMaterial(k,Ge);let Ue=q.index,ot=1;if(k.wireframe===!0){if(Ue=O.getWireframeAttribute(q),Ue===void 0)return;ot=2}let ut=q.drawRange,St=q.attributes.position,Ke=ut.start*ot,vt=(ut.start+ut.count)*ot;Ce!==null&&(Ke=Math.max(Ke,Ce.start*ot),vt=Math.min(vt,(Ce.start+Ce.count)*ot)),Ue!==null?(Ke=Math.max(Ke,0),vt=Math.min(vt,Ue.count)):St!=null&&(Ke=Math.max(Ke,0),vt=Math.min(vt,St.count));let zt=vt-Ke;if(zt<0||zt===1/0)return;Ae.setup(H,k,Pe,q,Ue);let It,Pt=ee;if(Ue!==null&&(It=y.get(Ue),Pt=pe,Pt.setIndex(It)),H.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*tt()),Pt.setMode(I.LINES)):Pt.setMode(I.TRIANGLES);else if(H.isLine){let an=k.linewidth;an===void 0&&(an=1),de.setLineWidth(an*tt()),H.isLineSegments?Pt.setMode(I.LINES):H.isLineLoop?Pt.setMode(I.LINE_LOOP):Pt.setMode(I.LINE_STRIP)}else H.isPoints?Pt.setMode(I.POINTS):H.isSprite&&Pt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let an=H._multiDrawStarts,He=H._multiDrawCounts,_n=H._multiDrawCount,At=Ue?y.get(Ue).bytesPerElement:1,Ms=Ne.get(k).currentProgram.getUniforms();for(let ln=0;ln<_n;ln++)Ms.setValue(I,"_gl_DrawID",ln),Pt.render(an[ln]/At,He[ln])}else if(H.isInstancedMesh)Pt.renderInstances(Ke,zt,H.count);else if(q.isInstancedBufferGeometry){let an=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,He=Math.min(q.instanceCount,an);Pt.renderInstances(Ke,zt,He)}else Pt.render(Ke,zt)};function Ss(T,U,q,k){B!==null&&T.isNodeMaterial&&B.setObject(k,T),ce===!0&&Q.setState(T,q,!1),T.transparent===!0&&T.side===Nn&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,Be(T,U,k),T.side=gs,T.needsUpdate=!0,Be(T,U,k),T.side=Nn):Be(T,U,k)}this.compile=function(T,U,q=null){q===null&&(q=T),B!==null&&B.renderStart(T,U,q),M=J.get(q),M.init(U),v.push(M),q.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),be=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,be),ce===!0&&Q.setGlobalState(this.clippingPlanes,U),B!==null&&Te.render(M.state.shadowsArray,q,U);let k=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ce=H.material;if(Ce)if(Array.isArray(Ce))for(let Ge=0;Ge<Ce.length;Ge++){let Pe=Ce[Ge];Ss(Pe,q,U,H),k.add(Pe)}else Ss(Ce,q,U,H),k.add(Ce)}),M=v.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(T,U,q=null){let k=this.compile(T,U,q);return new Promise(H=>{function Ce(){if(k.forEach(function(Ge){let Ue=Ne.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&k.delete(Ge)}),k.size===0){H(T);return}setTimeout(Ce,10)}Je.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Mo=null;function gl(T){Mo&&Mo(T)}function bo(){D.stop()}function hr(){D.start()}let D=new E_;D.setAnimationLoop(gl),typeof self<"u"&&D.setContext(self),this.setAnimationLoop=function(T){Mo=T,ge.setAnimationLoop(T),T===null?D.stop():D.start()},ge.addEventListener("sessionstart",bo),ge.addEventListener("sessionend",hr),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(T,U);let q=ge.enabled===!0&&ge.isPresenting===!0,k=P!==null&&(oe===null||q)&&P.begin(R,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(U),U=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,oe),M=J.get(T,v.length),M.init(U),M.state.textureUnits=me.getTextureUnits(),v.push(M),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ie.setFromArrayCamera(U):X.setFromProjectionMatrix(he,Vn,U.reversedDepth),be=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,be),E=ve.get(T,m.length),E.init(),m.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&ne(Ge,U,-1/0,R.sortObjects)}ne(T,U,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(se,Qe),We=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,We&&Fe.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Q.beginShadows();let H=M.state.shadowsArray;if(Te.render(H,T,U),ce===!0&&Q.endShadows(),(k&&P.hasRenderPass())===!1){let Ge=E.opaque,Pe=E.transmissive;if(M.setupLights(),U.isArrayCamera){let Ue=U.cameras;if(Pe.length>0)for(let ot=0,ut=Ue.length;ot<ut;ot++){let St=Ue[ot];ae(Ge,Pe,T,St)}We&&Fe.render(T);for(let ot=0,ut=Ue.length;ot<ut;ot++){let St=Ue[ot];xe(E,T,St,St.viewport)}}else Pe.length>0&&ae(Ge,Pe,T,U),We&&Fe.render(T),xe(E,T,U)}oe!==null&&z===0&&(me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe)),k&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),Ae.resetDefaultState(),W=-1,le=null,v.pop(),v.length>0?(M=v[v.length-1],me.setTextureUnits(M.state.textureUnits),ce===!0&&Q.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,B!==null&&B.renderEnd()};function ne(T,U,q,k){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ge=U.isArrayCamera?ie:X;if(!T.frustumCulled||T.intersectsFrustum(Ge)){k&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);let Pe=re.update(T),Ue=T.material;Ue.visible&&E.push(T,Pe,Ue,q,Ie.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ge=U.isArrayCamera?ie:X;if(!T.frustumCulled||T.intersectsFrustum(Ge)){let Pe=re.update(T),Ue=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ie.copy(Pe.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(Ue)){let ot=Pe.groups;for(let ut=0,St=ot.length;ut<St;ut++){let Ke=ot[ut],vt=Ue[Ke.materialIndex];vt&&vt.visible&&E.push(T,Pe,vt,q,Ie.z,Ke,U)}}else Ue.visible&&E.push(T,Pe,Ue,q,Ie.z,null,U)}}}let Ce=T.children;for(let Ge=0,Pe=Ce.length;Ge<Pe;Ge++)ne(Ce[Ge],U,q,k)}function xe(T,U,q,k){let{opaque:H,transmissive:Ce,transparent:Ge}=T;M.setupLightsView(q),ce===!0&&Q.setGlobalState(R.clippingPlanes,q),k&&de.viewport(Se.copy(k)),H.length>0&&_e(H,U,q),Ce.length>0&&_e(Ce,U,q),Ge.length>0&&_e(Ge,U,q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ae(T,U,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let Ke=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Pn(1,1,{generateMipmaps:!0,type:Ke?ii:bn,minFilter:nr,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ce=M.state.transmissionRenderTarget[k.id],Ge=k.viewport||Se;Ce.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Pe=R.getRenderTarget(),Ue=R.getActiveCubeFace(),ot=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(j),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),We&&Fe.render(q);let ut=R.toneMapping;R.toneMapping=Mi;let St=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),ce===!0&&Q.setGlobalState(R.clippingPlanes,k),_e(T,q,k),me.updateMultisampleRenderTarget(Ce),me.updateRenderTargetMipmap(Ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let vt=0,zt=U.length;vt<zt;vt++){let It=U[vt],{object:Pt,geometry:an,material:He,group:_n}=It;if(He.side===Nn&&Pt.layers.test(k.layers)){let At=He.side;He.side=Yt,He.needsUpdate=!0,ke(Pt,q,k,an,He,_n),He.side=At,He.needsUpdate=!0,Ke=!0}}Ke===!0&&(me.updateMultisampleRenderTarget(Ce),me.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Pe,Ue,ot),R.setClearColor(j,ue),St!==void 0&&(k.viewport=St),R.toneMapping=ut}function _e(T,U,q){let k=U.isScene===!0?U.overrideMaterial:null;for(let H=0,Ce=T.length;H<Ce;H++){let Ge=T[H],{object:Pe,geometry:Ue,group:ot}=Ge,ut=Ge.material;ut.allowOverride===!0&&k!==null&&(ut=k),Pe.layers.test(q.layers)&&ke(Pe,U,q,Ue,ut,ot)}}function ke(T,U,q,k,H,Ce){B!==null&&H.isNodeMaterial&&B.setObject(T,H),T.onBeforeRender(R,U,q,k,H,Ce),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,U,q,k,T,Ce),H.transparent===!0&&H.side===Nn&&H.forceSinglePass===!1?(H.side=Yt,H.needsUpdate=!0,R.renderBufferDirect(q,U,k,H,T,Ce),H.side=gs,H.needsUpdate=!0,R.renderBufferDirect(q,U,k,H,T,Ce),H.side=Nn):R.renderBufferDirect(q,U,k,H,T,Ce),T.onAfterRender(R,U,q,k,H,Ce)}function it(T){let U=0;for(let q of T)q.texture!==null&&U++;return U}function Be(T,U,q){U.isScene!==!0&&(U=$e);let k=Ne.get(T),H=M.state.lights,Ce=M.state.shadowsArray,Ge=H.state.version,Pe=Y.getParameters(T,H.state,Ce,U,q,M.state.lightProbeGridArray),Ue=Y.getProgramCacheKey(Pe),ot=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=w.get(T.envMap||k.environment,ut),k.envMapRotation=k.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,ot===void 0&&(T.addEventListener("dispose",gt),ot=new Map,k.programs=ot,k.programVariants=new Map);let St=ot.get(Ue);if(St!==void 0){if(k.currentProgram===St&&k.lightsStateVersion===Ge)return je(T,Pe),St}else Pe.uniforms=Y.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,q,Pe),T.onBeforeCompile(Pe,R),St=Y.acquireProgram(Pe,Ue),ot.set(Ue,St),k.uniforms=Pe.uniforms;let Ke=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=Q.uniform),je(T,Pe),k.needsLights=Lt(T),k.lightsStateVersion=Ge,k.needsLights&&(Ke.ambientLightColor.value=H.state.ambient,Ke.sunLights.value=H.state.sun,Ke.sunLightShadows.value=H.state.sunShadow,Ke.directionalLights.value=H.state.directional,Ke.directionalLightShadows.value=H.state.directionalShadow,Ke.spotLights.value=H.state.spot,Ke.spotLightShadows.value=H.state.spotShadow,Ke.rectAreaLights.value=H.state.rectArea,Ke.ltc_1.value=H.state.rectAreaLTC1,Ke.ltc_2.value=H.state.rectAreaLTC2,Ke.pointLights.value=H.state.point,Ke.pointLightShadows.value=H.state.pointShadow,Ke.hemisphereLights.value=H.state.hemi,Ke.sunShadowMatrix.value=H.state.sunShadowMatrix,Ke.sunShadowCascade.value=H.state.sunShadowCascade,Ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ke.spotLightMatrix.value=H.state.spotLightMatrix,Ke.spotLightMap.value=H.state.spotLightMap,Ke.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=it(M.state.lightProbeGridArray),k.currentProgram=St,k.uniformsList=null,St}function xt(T,U,q,k,H){let Ce=Ne.get(T),Ge=Ce.currentProgram.id+","+k+","+H,Pe=Ce.programVariants.get(Ge);return Pe===void 0?(Pe=Be(T,U,q),Ce.programVariants.set(Ge,Pe)):(Ce.currentProgram=Pe,Ce.uniformsList=null,Ce.outputColorSpace=k,Ce.toneMapping=H),Pe}function at(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=go.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function je(T,U){let q=Ne.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function mt(T,U,q,k,H){U.isScene!==!0&&(U=$e),me.resetTextureUnits();let Ce=U.fog,Ge=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,Pe=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Mt.workingColorSpace,Ue=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ot=w.get(k.envMap||Ge,Ue),ut=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,St=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ke=!!q.morphAttributes.position,vt=!!q.morphAttributes.normal,zt=!!q.morphAttributes.color,It=Mi;k.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(It=R.toneMapping);let Pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,an=Pt!==void 0?Pt.length:0,He=Ne.get(k),_n=M.state.lights;if(ce===!0&&(be===!0||T!==le)){let Nt=T===le&&k.id===W;Q.setState(k,T,Nt)}let At=!1,Ms=!1;k.version===He.__version?He.needsLights&&He.lightsStateVersion!==_n.state.version||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==ot||k.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Q.numPlanes||He.numIntersection!==Q.numIntersection)||He.vertexAlphas!==ut||He.vertexTangents!==St||He.morphTargets!==Ke||He.morphNormals!==vt||He.morphColors!==zt||He.morphTargetsCount!==an||He.numLightProbeGrids!==it(M.state.lightProbeGridArray)?At=!0:(He.outputColorSpace!==Pe||He.toneMapping!==It)&&(Ms=!0):(At=!0,He.__version=k.version);let ln=He.currentProgram;(At===!0||Ms===!0)&&(ln=Ms===!0?xt(k,U,H,Pe,It):Be(k,U,H),B&&k.isNodeMaterial&&B.onUpdateProgram(k,ln,He));let xl=!1,Yi=!1,bs=!1,bt=ln.getUniforms(),jt=He.uniforms;if(de.useProgram(ln.program)&&(xl=!0,Yi=!0,bs=!0),k.id!==W&&(W=k.id,Yi=!0),xl||le!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",T.projectionMatrix),bt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Wt=bt.map.cameraPosition;Wt!==void 0&&Wt.setValue(I,ze.setFromMatrixPosition(T.matrixWorld)),ht.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&bt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),le!==T&&(le=T,Yi=!0,bs=!0)}if(He.needsLights&&(_n.state.sunShadowMap.length>0&&bt.setValue(I,"sunShadowMap",_n.state.sunShadowMap,me),_n.state.directionalShadowMap.length>0&&bt.setValue(I,"directionalShadowMap",_n.state.directionalShadowMap,me),_n.state.spotShadowMap.length>0&&bt.setValue(I,"spotShadowMap",_n.state.spotShadowMap,me),_n.state.pointShadowMap.length>0&&bt.setValue(I,"pointShadowMap",_n.state.pointShadowMap,me)),H.isSkinnedMesh){bt.setOptional(I,H,"bindMatrix"),bt.setOptional(I,H,"bindMatrixInverse");let Nt=H.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(I,"boneTexture",Nt.boneTexture,me))}H.isBatchedMesh&&(bt.setOptional(I,H,"batchingTexture"),bt.setValue(I,"batchingTexture",H._matricesTexture,me),bt.setOptional(I,H,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",H._indirectTexture,me),bt.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",H._colorsTexture,me));let Hn=q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&C.update(H,q,ln),(Yi||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,bt.setValue(I,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=NA()),Yi){if(bt.setValue(I,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&Xe(jt,bs),Ce&&k.fog===!0&&ye.refreshFogUniforms(jt,Ce),ye.refreshMaterialUniforms(jt,k,Z,K,M.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Nt=S,Wt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(Nt.textures[Wt]=ai.texture,Nt.min[Wt]=ai.boundingBox.min,Nt.max[Wt]=ai.boundingBox.max,Nt.resolution[Wt]=ai.resolution,Nt.intensity[Wt]=ai.intensity,Wt++);for(let ai in Nt)Nt[ai].length=Wt;jt.probesSH.value=Nt.textures,jt.probesMin.value=Nt.min,jt.probesMax.value=Nt.max,jt.probesResolution.value=Nt.resolution,jt.probesIntensity.value=Nt.intensity}go.upload(I,at(He),jt,me)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(go.upload(I,at(He),jt,me),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&bt.setValue(I,"center",H.center),bt.setValue(I,"modelViewMatrix",H.modelViewMatrix),bt.setValue(I,"normalMatrix",H.normalMatrix),bt.setValue(I,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Nt=k.uniformsGroups;for(let Wt=0,ai=Nt.length;Wt<ai;Wt++){let Yp=Nt[Wt];Re.update(Yp,ln),Re.bind(Yp,ln)}}return ln}function Xe(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Lt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,U,q){let k=Ne.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let q=Ne.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,q=0){oe=T,te=U,z=q;let k=null,H=!1,Ce=!1;if(T){let Pe=Ne.get(T);if(Pe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(I.FRAMEBUFFER,Pe.__webglFramebuffer),Se.copy(T.viewport),Ee.copy(T.scissor),nt=T.scissorTest,de.viewport(Se),de.scissor(Ee),de.setScissorTest(nt),W=-1;return}else if(Pe.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Pe.__hasExternalTextures)me.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ut=T.depthTexture;if(Pe.__boundDepthTexture!==ut){if(ut!==null&&Ne.has(ut)&&(T.width!==ut.image.width||T.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}let Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let ot=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ot[U])?k=ot[U][q]:k=ot[U],H=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?k=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(ot)?k=ot[q]:k=ot,Se.copy(T.viewport),Ee.copy(T.scissor),nt=T.scissorTest}else Se.copy(fe).multiplyScalar(Z).round(),Ee.copy(Oe).multiplyScalar(Z).round(),nt=et;if(q!==0&&(k=L),de.bindFramebuffer(I.FRAMEBUFFER,k)&&de.drawBuffers(T,k),de.viewport(Se),de.scissor(Ee),de.setScissorTest(nt),H){let Pe=Ne.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,q)}else if(Ce){let Pe=U;for(let Ue=0;Ue<T.textures.length;Ue++){let ot=Ne.get(T.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,ot.__webglTexture,q,Pe)}}else if(T!==null&&q!==0){let Pe=Ne.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pe.__webglTexture,q)}W=-1};function on(T){let U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ht.textureFormatReadable(T.format),U.__typeReadable=ht.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,q,k,H,Ce,Ge,Pe=0){if(!(T&&T.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let ot=de.getBoundFramebuffer(I.READ_FRAMEBUFFER);de.bindFramebuffer(I.READ_FRAMEBUFFER,Ue);try{let ut=T.textures[Pe],St=ut.format,Ke=ut.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe);let vt=on(ut);if(vt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-k&&q>=0&&q<=T.height-H&&I.readPixels(U,q,k,H,Me.convert(St),Me.convert(Ke),Ce)}finally{de.bindFramebuffer(I.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,k,H,Ce,Ge,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(U>=0&&U<=T.width-k&&q>=0&&q<=T.height-H){let ot=de.getBoundFramebuffer(I.READ_FRAMEBUFFER);de.bindFramebuffer(I.READ_FRAMEBUFFER,Ue);let ut=T.textures[Pe],St=ut.format,Ke=ut.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe);let vt=on(ut);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(U,q,k,H,Me.convert(St),Me.convert(Ke),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(I.READ_FRAMEBUFFER,ot);let It=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $x(I,It,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(zt),I.deleteSync(It),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,q=0){let k=Math.pow(2,-q),H=Math.floor(T.image.width*k),Ce=Math.floor(T.image.height*k),Ge=U!==null?U.x:0,Pe=U!==null?U.y:0;me.setTexture2D(T,0),de.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Ge,Pe,H,Ce),de.unbindTexture()},this.copyTextureToTexture=function(T,U,q=null,k=null,H=0,Ce=0){let Ge,Pe,Ue,ot,ut,St,Ke,vt,zt,It=T.isCompressedTexture?T.mipmaps[Ce]:T.image;if(q!==null)Ge=q.max.x-q.min.x,Pe=q.max.y-q.min.y,Ue=q.isBox3?q.max.z-q.min.z:1,ot=q.min.x,ut=q.min.y,St=q.isBox3?q.min.z:0;else{let bt=Math.pow(2,-H);Ge=Math.floor(T.width*bt),Pe=Math.floor(T.height*bt),T.isDataArrayTexture?Ue=It.depth:T.isData3DTexture?Ue=Math.floor(It.depth*bt):Ue=1,ot=0,ut=0,St=0}k!==null?(Ke=k.x,vt=k.y,zt=k.z):(Ke=0,vt=0,zt=0);let Pt=Me.convert(U.format),an=Me.convert(U.type),He;U.isData3DTexture?(me.setTexture3D(U,0),He=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(me.setTexture2DArray(U,0),He=I.TEXTURE_2D_ARRAY):(me.setTexture2D(U,0),He=I.TEXTURE_2D),de.activeTexture(I.TEXTURE0),de.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let _n=de.getParameter(I.UNPACK_ROW_LENGTH),At=de.getParameter(I.UNPACK_IMAGE_HEIGHT),Ms=de.getParameter(I.UNPACK_SKIP_PIXELS),ln=de.getParameter(I.UNPACK_SKIP_ROWS),xl=de.getParameter(I.UNPACK_SKIP_IMAGES);de.pixelStorei(I.UNPACK_ROW_LENGTH,It.width),de.pixelStorei(I.UNPACK_IMAGE_HEIGHT,It.height),de.pixelStorei(I.UNPACK_SKIP_PIXELS,ot),de.pixelStorei(I.UNPACK_SKIP_ROWS,ut),de.pixelStorei(I.UNPACK_SKIP_IMAGES,St);let Yi=T.isDataArrayTexture||T.isData3DTexture,bs=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let bt=Ne.get(T),jt=Ne.get(U),Hn=Ne.get(bt.__renderTarget),Nt=Ne.get(jt.__renderTarget);de.bindFramebuffer(I.READ_FRAMEBUFFER,Hn.__webglFramebuffer),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Wt=0;Wt<Ue;Wt++)Yi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,St+Wt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,Ce,zt+Wt)),I.blitFramebuffer(ot,ut,ot+Ge,ut+Pe,Ke,vt,Ke+Ge,vt+Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let bt=Ne.get(T),jt=Ne.get(U);de.bindFramebuffer(I.READ_FRAMEBUFFER,V),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let Hn=0;Hn<Ue;Hn++)Yi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,H,St+Hn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,H),bs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,jt.__webglTexture,Ce,zt+Hn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,jt.__webglTexture,Ce),H!==0?I.blitFramebuffer(ot,ut,ot+Ge,ut+Pe,Ke,vt,Ke+Ge,vt+Pe,I.COLOR_BUFFER_BIT,I.NEAREST):bs?I.copyTexSubImage3D(He,Ce,Ke,vt,zt+Hn,ot,ut,Ge,Pe):I.copyTexSubImage2D(He,Ce,Ke,vt,ot,ut,Ge,Pe);de.bindFramebuffer(I.READ_FRAMEBUFFER,null),de.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else bs?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(He,Ce,Ke,vt,zt,Ge,Pe,Ue,Pt,an,It.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(He,Ce,Ke,vt,zt,It.width,It.height,Ue,Pt,It.data):I.texSubImage3D(He,Ce,Ke,vt,zt,Ge,Pe,Ue,Pt,an,It):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,Ke,vt,Ge,Pe,Pt,an,It.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,Ke,vt,It.width,It.height,Pt,It.data):I.texSubImage2D(I.TEXTURE_2D,Ce,Ke,vt,Ge,Pe,Pt,an,It);de.pixelStorei(I.UNPACK_ROW_LENGTH,_n),de.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At),de.pixelStorei(I.UNPACK_SKIP_PIXELS,Ms),de.pixelStorei(I.UNPACK_SKIP_ROWS,ln),de.pixelStorei(I.UNPACK_SKIP_IMAGES,xl),Ce===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(He),de.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){te=0,z=0,oe=null,de.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Th=class extends Ks{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qt;e.deleteAttribute("uv");let t=new Si({side:Yt}),i=new Si,s=new ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ta(e,i,6),a=new rn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ct(e,vo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ct(e,vo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ct(e,vo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ct(e,vo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ct(e,vo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ct(e,vo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function vo(n){return new za({color:0,emissive:16777215,emissiveIntensity:n})}var or="#e5203a",ri="#ffc02e",ar="#fff3d6",oi="#1a0f2e",cl="#ff4f8b",FA="#0fb5a6",Gn=gh.lerp,gn=gh.clamp,xn=n=>n*n*(3-2*n),qe=(n,e)=>n+Math.random()*(e-n),Ai=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ro(i);return s.colorSpace=fn,s.anisotropy=8,s},qi=n=>`400 ${n}px "Dela Gothic One", sans-serif`;function Ip(n,e,t,i,s,r){n.save(),n.translate(e,t),n.scale(i,i),n.strokeStyle=n.fillStyle=s,n.lineWidth=100,n.stroke(new Path2D("M-182 -32C-250 -192 -212 -352 -80 -352H80C212 -352 250 -192 182 -32"));let o=new Path2D("M-140 350A286 286 0 1 1 140 350Z");n.lineWidth=56,n.lineJoin="round",n.fill(o),n.stroke(o),n.fillStyle=r,[164,284,68,284,164].forEach((a,l)=>{n.beginPath(),n.roundRect((l-2)*90-31,100-a/2,62,a,31),n.fill()}),n.restore()}function B_(n,e,t,i,s,r,o){for(let a=0;a<s;a++)n.fillStyle=a%2?r:o,n.beginPath(),n.moveTo(e,t),n.arc(e,t,i,a/s*6.2832,(a+1)/s*6.2832),n.fill()}function V_(n){let e=new Sh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(devicePixelRatio,1.75)),e.toneMapping=Za,e.toneMappingExposure=1.15,e.shadowMap.enabled=!0;let t=new Ks,i=new dn(32,1,.1,220);t.environment=new xo(e).fromScene(new Th,.04).texture,t.environmentIntensity=.42;let s=D=>new Si({roughness:.6,...D}),r=(D,ne,xe,ae=0,_e=0,ke=0)=>{let it=new Ct(ne,xe);return it.position.set(ae,_e,ke),it.castShadow=it.receiveShadow=!0,D.add(it),it},o=(D,ne,xe,ae=40)=>new us(D,ne,xe,ae),a=new Ct(new vi(150,32,24),new Dn({side:Yt,depthWrite:!1,uniforms:{f:{value:0},u:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float f,u;void main(){float h=p.y+u;vec3 a=vec3(1.,.36,.22),b=vec3(.62,.12,.42),c=vec3(.13,.07,.36),d=vec3(.025,.02,.11);vec3 k=mix(a,b,smoothstep(-.06,.09,h));k=mix(k,c,smoothstep(.05,.3,h));k=mix(k,d,smoothstep(.22,.75,h));k+=vec3(1.,.75,.4)*f*.5;gl_FragColor=vec4(pow(k,vec3(.88)),1.);}"}));t.add(a);let l=new Float32Array(1500);for(let D=0;D<500;D++){let ne=qe(0,6.283),xe=qe(.12,1.4);l.set([Math.cos(ne)*Math.cos(xe)*120,Math.sin(xe)*120,Math.sin(ne)*Math.cos(xe)*120],D*3)}t.add(new so(new Xt().setAttribute("position",new pn(l,3)),new io({color:16773341,size:1.7,sizeAttenuation:!1,transparent:!0,opacity:.75})));let c=(D,ne,xe,ae)=>Ai(2048,512,(_e,ke,it)=>{let Be=D,xt=()=>(Be=Be*16807%2147483647)/2147483647;for(let at=0;at<ke;){let je=50+xt()*95,mt=90+xt()*ae;_e.fillStyle=ne,_e.fillRect(at,it-mt,je+1,mt),xt()>.62?(_e.fillRect(at+je*.3,it-mt-34,je*.34,30),_e.fillRect(at+je*.34,it-mt-8,4,10),_e.fillRect(at+je*.58,it-mt-8,4,10)):xt()>.5&&_e.fillRect(at+je*.5,it-mt-46,3,48);for(let Xe=at+9;Xe<at+je-13;Xe+=17)for(let Lt=it-mt+13;Lt<it-8;Lt+=23)xt()>.76&&(_e.fillStyle=xe[Math.floor(xt()*xe.length)],_e.globalAlpha=.45+xt()*.55,_e.fillRect(Xe,Lt,8,11),_e.globalAlpha=1);at+=je}});for(let[D,ne,xe,ae,_e]of[[c(77,"#4a1f5e",["#ff9e6b","#ffc98a"],210),-46,1.3,110,27],[c(991,"#1e1038",["#ffd27a","#ff8a5c","#7fe3e0"],230),-30,-2.6,84,21]]){let ke=new Ct(new ti(ae,_e),new ls({map:D,transparent:!0,toneMapped:!1}));ke.position.set(0,xe,ne),t.add(ke)}let u=new sn;t.add(u);let h=Ai(1024,256,(D,ne,xe)=>{D.fillStyle="#26a69a",D.fillRect(0,0,ne,xe);for(let ae=0;ae<900;ae++)D.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"10,40,60"},${Math.random()*.09})`,D.beginPath(),D.ellipse(Math.random()*ne,Math.random()*xe,qe(3,34),qe(2,12),0,0,7),D.fill();D.fillStyle="#ffd98a";for(let ae=0;ae<ne;ae+=128)D.beginPath(),D.moveTo(ae+64,82),D.lineTo(ae+104,138),D.lineTo(ae+64,194),D.lineTo(ae+24,138),D.fill(),D.fillStyle="#e5484d",D.beginPath(),D.arc(ae+64,138,17,0,7),D.fill(),D.fillStyle="#ffd98a"});h.wrapS=Jr,h.repeat.x=3.4,r(u,new qt(34,2.5,1.5),s({map:h,roughness:.9}),0,-1.45,0),r(u,new qt(34,.2,1.9),s({color:"#f1d3b0",roughness:.85}),0,-.1,0);let f=[ri,cl,"#59e0d2","#ff7a3d"],d=new hs([-13,-8,-3,2,7,13].map((D,ne)=>new F(D,ne%2?5.1:6.9,-2.6)));r(u,new js(d,80,.018,6),s({color:oi}));let g=Array.from({length:34},(D,ne)=>{let xe=new ls({color:f[ne%4],toneMapped:!1}),ae=new Ct(new vi(.085,12,10),xe),_e=d.getPoint(ne/33);return ae.position.set(_e.x,_e.y-.13,_e.z),u.add(ae),xe}),_=new sn;u.add(_);let p=[[0,.02],[.42,.02],[.48,.1],[.48,1.02],[.43,1.24],[.23,1.5],[.19,1.66],[.19,1.98],[.235,2],[.235,2.12],[.17,2.12],[.15,1.9],[.15,1.62]].map(D=>new we(...D)),x=new Qs({color:"#3fd49a",roughness:.04,transparent:!0,opacity:.4,clearcoat:1,envMapIntensity:3.6,side:Nn,depthWrite:!1}),b=new Ct(new co(p,56),x);b.castShadow=!0,b.renderOrder=3,_.add(b);let A=Ai(1024,320,(D,ne,xe)=>{D.fillStyle=ar,D.fillRect(0,0,ne,xe);for(let ae of[0,512])D.fillStyle=or,D.fillRect(ae+14,18,484,284),D.fillStyle=ri,D.font=qi(92),D.textAlign="center",D.fillText("SODA",ae+256,150),D.fillStyle=ar,D.font=qi(44),D.fillText("no sugar in 2027",ae+256,232)}),S=new Ct(o(.488,.488,.52,56).clone(),s({map:A,roughness:.8}));S.geometry=new us(.488,.488,.5,56,1,!0),S.position.y=.58,S.rotation.y=-1.6,_.add(S);let E=new sn;t.add(E);let M=.3,m=1.55,v=Ai(2048,1024,(D,ne,xe)=>{D.fillStyle=or,D.fillRect(0,0,ne,xe);for(let ae of[0,1024]){D.save(),D.beginPath(),D.rect(ae,190,1024,644),D.clip(),B_(D,ae+512,512,760,36,or,"#ff5a36"),D.restore(),D.fillStyle=ar,D.beginPath(),D.arc(ae+512,452,226,0,7),D.fill(),D.fillStyle=ri,D.beginPath(),D.arc(ae+512,452,200,0,7),D.fill(),Ip(D,ae+512,442,.36,oi,ri),D.textAlign="center",D.font=qi(150),D.lineJoin="round",D.lineWidth=26,D.strokeStyle=oi,D.strokeText("2027",ae+512,806),D.fillStyle=ar,D.fillText("2027",ae+512,806),D.fillStyle=FA,D.beginPath();for(let _e=0;_e<16;_e++){let ke=_e/16*6.283,it=_e%2?34:74;D.lineTo(ae+Math.cos(ke)*it,512+Math.sin(ke)*it)}D.fill()}for(let ae of[0,xe-176]){D.fillStyle=oi,D.fillRect(0,ae,ne,176),D.fillStyle=ri,D.fillRect(0,ae+12,ne,12),D.fillRect(0,ae+152,ne,12);for(let _e=0;_e<ne;_e+=64)D.fillStyle=_e/64%2?cl:ri,D.beginPath(),D.moveTo(_e,ae+146),D.lineTo(_e+32,ae+30),D.lineTo(_e+64,ae+146),D.fill()}}),P=new Qs({color:"#ffb52b",metalness:1,roughness:.24,envMapIntensity:2.6}),R=r(E,new us(M,M,m,64,1,!0),new Qs({map:v,roughness:.38,clearcoat:.7,clearcoatRoughness:.3}),0,m/2,0);R.rotation.y=-Math.PI/2,r(E,new co([[.36,0],[.36,.07],[.31,.1],[.27,.28],[.19,.52],[.085,.74],[0,.84]].map(D=>new we(...D)),56),P,0,m,0),r(E,o(.33,.33,.09,56),P,0,.03,0),r(E,o(.17,.24,.16,32),s({color:oi}),0,-.08,0);let N=new ao;N.moveTo(0,.58),N.quadraticCurveTo(.34,.4,.38,-.16),N.lineTo(0,.04);let B=new Va(N,{depth:.035,bevelSize:.012,bevelThickness:.012,bevelSegments:2});for(let D=0;D<3;D++){let ne=new sn;ne.rotation.y=D*2.094+.5,E.add(ne),r(ne,B,s({color:D?cl:"#19c3b2",roughness:.45}),M-.015,.02,-.017)}r(E,o(.035,.03,3.3,14),s({color:"#e0b673",roughness:.8}),0,-1.35,-.02);let L=new hs([[.05,-.14,.1],[.17,-.3,.27],[.4,-.27,.36],[.52,-.05,.42],[.66,.02,.5]].map(D=>new F(...D))),V=new js(L,60,.02,8),G=r(E,V,s({color:"#f5e6c8"})),te=V.index.count,z=document.createElement("canvas");z.width=640,z.height=300;let oe=new ro(z);oe.colorSpace=fn;let W=new sn;W.position.set(-.3,1.32,.16),E.add(W);let le=r(W,new ti(1.36,.64),new Si({map:oe,side:Nn,roughness:.85}),-.74,-.4,.1);le.rotation.z=.1,r(W,new js(new hs([[.05,.06,.05],[-.12,-.08,.1],[-.2,-.24,.09]].map(D=>new F(...D))),16,.011,6),s({color:ar}));function Se(D){let ne=z.getContext("2d");ne.fillStyle=ar,ne.fillRect(0,0,640,300),ne.strokeStyle=or,ne.lineWidth=10,ne.strokeRect(16,16,608,268),ne.fillStyle=or,ne.textAlign="center",ne.font="600 38px Onest, sans-serif",ne.fillText("I owe 2027",320,76),ne.fillStyle=oi;let xe=D.split(" "),ae=[""],_e=62;ne.font=qi(_e);for(let ke of xe){let it=ae.length-1;ae[it]&&ne.measureText(ae[it]+" "+ke).width>540?ae.push(ke):ae[it]=(ae[it]+" "+ke).trim()}for(;_e>24&&(ae.some(ke=>ne.measureText(ke).width>560)||ae.length*_e*1.12>175);)ne.font=qi(--_e);ae.forEach((ke,it)=>ne.fillText(ke,320,186+(it-(ae.length-1)/2)*_e*1.12+_e*.32)),oe.needsUpdate=!0}let Ee=new sn;Ee.position.set(1.72,.2,.62),Ee.rotation.y=-.16,u.add(Ee);let nt=Ai(640,400,(D,ne,xe)=>{D.fillStyle=ri,D.fillRect(0,0,ne,xe),B_(D,320,220,460,28,ri,"#ff8a1f"),D.lineWidth=16,D.strokeStyle=oi,D.strokeRect(12,12,ne-24,xe-24),Ip(D,320,168,.27,oi,ri),D.fillStyle=oi,D.font=qi(58),D.textAlign="center",D.fillText("NO EXCUSES",320,346)}),j=Ai(512,128,(D,ne,xe)=>{D.fillStyle="#3a1a1c",D.fillRect(0,0,ne,xe);for(let ae=0;ae<2600;ae++)D.fillStyle=Math.random()>.5?"#5d2b2b":"#1f0d10",D.fillRect(Math.random()*ne,Math.random()*xe,2,2)}),ue=s({color:"#d8432b"}),$=s({map:j,roughness:1});r(Ee,new qt(1.35,.4,.84),[ue,ue,s({map:nt}),ue,$,ue]),Ee.children[0].rotation.x=0;let K=new sn;t.add(K),r(K,new qt(.045,.95,.045),s({color:"#f0cf96"}),0,.5,0);let Z=r(K,new vi(.062,20,16),s({color:"#c3202f",roughness:.8}),0,0,0);Z.scale.y=1.4;let se=[],Qe=(D,ne)=>(D.onBeforeCompile=xe=>{xe.uniforms.uB=ne,xe.vertexShader=`varying vec3 vQ;
`+xe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.)).xyz;`),xe.fragmentShader=`varying vec3 vQ;uniform float uB;float h3(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+xe.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
float q=n3(vQ*7.)*.7+n3(vQ*17.)*.3;float e=uB*1.25-q-.02;if(uB>0.&&e>0.)discard;if(uB>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(3.,1.1,.2),smoothstep(-.16,0.,e));`)},D);function fe(D,ne,xe,ae){let _e=new sn,ke={value:0},it=je=>Qe(s(je),ke),Be=new sn;_e.add(Be),ne(Be,it),Be.scale.setScalar(ae);let xt=Ai(640,150,(je,mt,Xe)=>{je.fillStyle=oi,je.beginPath(),je.roundRect(4,4,mt-8,Xe-8,71),je.fill(),je.fillStyle=ar,je.textAlign="center";let Lt=62;for(je.font=qi(Lt);je.measureText(D).width>560;)je.font=qi(--Lt);je.fillText(D,mt/2,Xe/2+Lt*.35)}),at=new Ct(new ti(1.42,.333),Qe(new ls({map:xt,transparent:!0,toneMapped:!1}),ke));at.position.set(0,-.74,.35),_e.add(at),t.add(_e),se.push({g:_e,u:ke,body:Be,home:xe,p:at,k:se.length*1.7})}fe("Bas ek aur...",(D,ne)=>{let xe=ne({color:"#e39a3b",roughness:.45}),ae=r(D,new vi(.5,36,20,0,6.3,0,1.57),xe,0,.1,0);ae.scale.y=.75,r(D,o(.52,.5,.1),ne({color:"#4fae3a"}),0,.05,0),r(D,new qt(.86,.04,.86),ne({color:"#ffc928"}),0,-.02,0).rotation.y=.7,r(D,o(.51,.51,.15),ne({color:"#5e2a17"}),0,-.12,0),r(D,o(.5,.42,.17),xe,0,-.28,0);let _e=ne({color:"#fff0c9"});for(let ke=0;ke<16;ke++){let it=ke*2.4,Be=.08+ke*.022;r(D,new vi(.026,8,6),_e,Math.cos(it)*Be,.1+Math.sqrt(.25-Be*Be)*.75,Math.sin(it)*Be).scale.set(1,.6,1.6)}},[-1.85,.55,.3],.92),fe("3 am reels",(D,ne)=>{r(D,new qt(.62,1.12,.09),ne({color:"#241a38",roughness:.3}));let xe=r(D,new ti(.55,1.04),ne({color:"#000",emissive:"#fff",emissiveIntensity:.9,emissiveMap:Ai(256,484,ae=>{let _e=ae.createLinearGradient(0,0,256,484);_e.addColorStop(0,cl),_e.addColorStop(1,"#5b3df5"),ae.fillStyle=_e,ae.fillRect(0,0,256,484),ae.fillStyle="#fff",ae.beginPath(),ae.moveTo(98,190),ae.lineTo(98,294),ae.lineTo(184,242),ae.fill();for(let ke=0;ke<3;ke++)ae.beginPath(),ae.arc(222,290+ke*50,15,0,7),ae.fill();ae.fillRect(20,430,130,14)})}),0,0,.048);xe.castShadow=!1},[1.8,1.3,-.2],.82),fe("5 more minutes",(D,ne)=>{let xe=ne({color:"#19b8a8",roughness:.35}),ae=r(D,o(.46,.46,.24,48),xe);ae.rotation.x=1.5708;let _e=r(D,new Ra(.38,40),ne({color:"#fff6e0"}),0,0,.125);_e.castShadow=!1;let ke=ne({color:oi});r(D,new qt(.045,.26,.02),ke,0,.11,.14),r(D,new qt(.2,.045,.02),ke,.08,0,.14);let it=ne({color:"#ffc02e",metalness:.8,roughness:.25});for(let Be of[-1,1]){let xt=r(D,new vi(.19,24,14,0,6.3,0,1.57),it,Be*.29,.4,0);xt.rotation.z=-Be*.6,r(D,o(.035,.03,.24,10),ke,Be*.27,-.48,0).rotation.z=Be*.4}},[-1.55,-.95,.5],.86),fe("Kal se pakka",(D,ne)=>{r(D,new qt(.98,.95,.1),ne({color:"#fff6e0"})),r(D,new qt(1,.27,.12),ne({color:or}),0,.37,0);let xe=r(D,new ti(.94,.64),ne({map:Ai(376,256,_e=>{_e.fillStyle="#fff6e0",_e.fillRect(0,0,376,256);for(let ke=0;ke<15;ke++){let it=26+ke%5*68,Be=20+(ke/5|0)*78;_e.fillStyle="#e9d6b4",_e.fillRect(it,Be,52,58),_e.strokeStyle=or,_e.lineWidth=9,ke<12&&(_e.beginPath(),_e.moveTo(it+10,Be+12),_e.lineTo(it+42,Be+46),_e.moveTo(it+42,Be+12),_e.lineTo(it+10,Be+46),_e.stroke())}})}),0,-.12,.056);xe.castShadow=!1;let ae=ne({color:"#bfa98d",metalness:.8});for(let _e of[-.28,.28]){let ke=r(D,new uo(.075,.02,8,20),ae,_e,.51,0);ke.rotation.y=1.57}},[1.62,-.72,.5],.84),fe("Cheat day, daily",(D,ne)=>{let xe=new Ca(.56,.86,3,10),ae=xe.attributes.position;for(let _e=0;_e<ae.count;_e++){let ke=Math.sin(ae.getX(_e)*21)*Math.cos(ae.getY(_e)*17)*.018;ae.setX(_e,ae.getX(_e)*(1+ke)),ae.setZ(_e,ae.getZ(_e)*(1+ke))}xe.computeVertexNormals(),r(D,xe,ne({color:"#d98a2b",roughness:.55})).rotation.y=.5,r(D,new uo(.36,.055,10,3),ne({color:"#b96a1a"}),0,-.4,0).rotation.set(1.57,0,.02)},[-.95,2.05,-.5],.82),t.add(new Ga("#8f86ff","#5a2030",.75));let Oe=new qa("#ffd3a1",2.5);Oe.position.set(4,7,6),Oe.castShadow=!0,Oe.shadow.mapSize.set(1024,1024),Object.assign(Oe.shadow.camera,{left:-5,right:5,top:6,bottom:-3}),Oe.shadow.normalBias=.03,t.add(Oe);let et=new ms("#ff4f8b",30,14);et.position.set(-3.4,3.6,-2.2),t.add(et);let X=new ms("#ffa040",0,12,1.5);t.add(X);let ie=Ai(64,64,D=>{let ne=D.createRadialGradient(32,32,0,32,32,32);ne.addColorStop(0,"#fff"),ne.addColorStop(.25,"rgba(255,255,255,.75)"),ne.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=ne,D.fillRect(0,0,64,64)});function ce(D,ne){let xe=new Xt,ae=new Float32Array(D*3).fill(-999),_e=new Float32Array(D*3),ke=new Float32Array(D*2),it=Array.from({length:D},()=>({l:0})),Be=0;xe.setAttribute("position",new pn(ae,3)),xe.setAttribute("color",new pn(_e,3)),xe.setAttribute("a",new pn(ke,2));let xt=new Dn({transparent:!0,depthWrite:!1,blending:ne,uniforms:{t:{value:ie},k:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 v;uniform float k;void main(){v=vec4(color,a.y);vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=a.x*k/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"uniform sampler2D t;varying vec4 v;void main(){float s=texture2D(t,gl_PointCoord).r*texture2D(t,gl_PointCoord).a;gl_FragColor=vec4(v.rgb,s*v.a);}"}),at=new so(xe,xt);return at.frustumCulled=!1,at.renderOrder=5,t.add(at),{m:xt,emit(je){let mt=it[Be];Be=(Be+1)%D,Object.assign(mt,{vx:0,vy:0,vz:0,g:0,d:.98,s:.1,tw:0,aim:null,grow:0,o:1},je),mt.L=mt.l},step(je){for(let mt=0;mt<D;mt++){let Xe=it[mt];if(Xe.l<=0){ke[mt*2+1]=0;continue}if(Xe.l-=je,Xe.aim&&Xe.L-Xe.l<Xe.hold){let on=1-Math.exp(-je*3.6);Xe.x+=(Xe.aim[0]-Xe.x)*on,Xe.y+=(Xe.aim[1]-Xe.y)*on,Xe.z+=(Xe.aim[2]-Xe.z)*on}else{let on=Math.pow(Xe.d,je*60);Xe.vx*=on,Xe.vy=Xe.vy*on-Xe.g*je,Xe.vz*=on,Xe.x+=Xe.vx*je,Xe.y+=Xe.vy*je,Xe.z+=Xe.vz*je}let Lt=Math.max(0,Xe.l/Xe.L);ae.set([Xe.x,Xe.y,Xe.z],mt*3),_e.set(Xe.c,mt*3),ke[mt*2]=Xe.s*(1+Xe.grow*(1-Lt)),ke[mt*2+1]=Math.min(1,Lt*2.4)*Xe.o*(Xe.tw?.55+.45*Math.sin(Xe.l*17+mt):1)}for(let mt of["position","color","a"])xe.attributes[mt].needsUpdate=!0}}}let be=ce(260,xs),he=ce(2600,$a),ze=D=>{let ne=new pt(D);return[ne.r*1.5,ne.g*1.5,ne.b*1.5]},Ie=[ze("#fff1b8"),ze("#ffb02e"),ze("#ff6a1f")],$e=[ri,cl,"#4ff0df","#ff7a3d","#fff3d6"].map(ze),We=D=>D[Math.random()*D.length|0],tt=(D,ne,xe=1.6)=>{for(let ae=0;ae<ne;ae++)he.emit({x:D.x,y:D.y,z:D.z,vx:qe(-1,1)*xe,vy:qe(-.5,1.3)*xe,vz:qe(-1,1)*xe,g:3,d:.95,l:qe(.2,.6),s:qe(.05,.15),c:We(Ie)})},I=(D,ne,xe,ae,_e,ke)=>{for(let it=0;it<ae;it++){let Be=qe(-1,1),xt=qe(0,6.283),at=Math.sqrt(1-Be*Be),je=_e*qe(.75,1.05);he.emit({x:D,y:ne,z:xe,vx:Math.cos(xt)*at*je,vy:Be*je,vz:Math.sin(xt)*at*je,g:1.1,d:.955,l:qe(1.3,2.3),s:qe(.16,.34),tw:1,c:Math.random()<.8?ke:Ie[0]})}};function dt(D,ne,xe,ae){let _e=document.createElement("canvas");_e.width=ne,_e.height=xe;let ke=_e.getContext("2d",{willReadFrequently:!0});ke.fillStyle="#fff",D(ke,ne,xe);let it=ke.getImageData(0,0,ne,xe).data,Be=[];for(let xt=0;xt<xe;xt+=3)for(let at=0;at<ne;at+=3)it[(xt*ne+at)*4+3]>128&&it[(xt*ne+at)*4]>128&&Be.push([at/ne-.5,.5-xt/xe]);return Array.from({length:ae},()=>We(Be))}let Je=0,ht=0,de=!0,wt=0,Ne=0,me="story",w=0,y=performance.now(),O=0,re=!0,Y=null,ye=!1,ve=0,J=0,Q={},Te={},Fe=new F(0,2,0),C=new F(0,2.4,9),ee=0,pe=0,Me=0,Ae=matchMedia("(prefers-reduced-motion:reduce)").matches,Re=new F,st=new F,ge=new kn,rt=17;function Ze(){let D=n.getBoundingClientRect();!D.width||D.width===Je&&D.height===ht||(Je=D.width,ht=D.height,de=Je>860,e.setSize(Je,ht,!1),i.aspect=Je/ht,i.fov=de?32:32+gn((ht/Je-1)*11,0,14),be.m.uniforms.k.value=he.m.uniforms.k.value=ht*e.getPixelRatio()*1.6)}let De=()=>de?{eye:[[0,2.6,8.4],[0,2.3,10.2],[0,4.4,9.4],[.7,2.2,11.2]],look:[[0,2.75,0],[0,2.55,0],[0,4.6,0],[.7,1.95,0]],rp:[[-.1,1.95,1.2],[0,1.95,0],[3.4,5.4,-3.5],[0,2.22,0]],rr:[[.12,-.3,-.5],[.05,.5,.14],[.2,1.6,-.6],[0,0,0]],sx:[.24,.245,0,.2],sy:[0,0,0,0]}:{eye:[[0,2.6,10.4],[0,2.4,11.8],[0,4.4,10],[.42,2.2,13.2]],look:[[0,2.6,0],[0,2.4,0],[0,4.6,0],[.35,2,0]],rp:[[-.1,1.7,1],[0,1.5,0],[2.4,6.4,-4],[0,2.22,0]],rr:[[.12,-.3,-.5],[.05,.5,.14],[.2,1.6,-.6],[0,0,0]],sx:[0,0,0,0],sy:[.2,.19,0,.2]},gt=[[-1.75,5,-2.2],[2,2.75,-2.2],[3.55,1.75,-2],[3.5,3.7,-2.2],[1.55,4.75,-2.4]],Vt=[[-1.5,4.55,-2],[1.95,3.05,-2],[2.1,1.7,-2],[-1.45,2.1,-2],[1.6,4.55,-2]],Jt=(D,ne,xe)=>{let ae=gn(Math.floor(ne),0,D.length-2),_e=xn(gn(ne-ae,0,1));return Array.isArray(D[0])?xe.set(...D[ae].map((ke,it)=>Gn(ke,D[ae+1][it],_e))):Gn(D[ae],D[ae+1],_e)},Ss=(D,ne,xe)=>{w>=ne&&!Te[D]&&(Te[D]=1,xe())};function Mo(D){let ne=Math.min(.09,(D-y)/1e3),xe=D/1e3;y=D,Ze();let ae=De();Ne+=(wt-Ne)*(1-Math.exp(-ne*7)),w+=ne;let _e=me==="story"?xn(gn((Ne-2.25)*2.4,0,1)):1;if(_.visible=Ee.visible=_e>.01,_.scale.setScalar(Math.max(.01,_e)),Ee.scale.setScalar(Math.max(.01,_e)),g.forEach((Be,xt)=>Be.color.set(f[xt%4]).multiplyScalar(.75+.5*Math.sin(xe*2.4+xt*1.3))),me!=="sky"){Jt(ae.eye,Ne,C),Jt(ae.look,Ne,Fe),Jt(ae.rp,Ne,st);let Be=Jt(ae.rr,Ne,Re);if(pe=Jt(ae.sx,Ne),Me=Jt(ae.sy,Ne),Ne>2){let at=Ne-2;st.set(Gn(ae.rp[2][0],0,xn(gn(at*1.8,0,1))),Gn(ae.rp[2][1],at<.55?5.9:2.22,at<.55?xn(at/.55):1),Gn(ae.rp[2][2],0,xn(gn(at*1.8,0,1)))),at>=.55&&(st.y=Gn(5.9,2.22,xn((at-.55)/.45))),Be.multiplyScalar(1);let je=1-xn(gn(at*1.8,0,1));Be.set(ae.rr[2][0]*je,ae.rr[2][1]*je,ae.rr[2][2]*je)}let xt=Ae?0:gn(3-Ne,0,1);E.position.copy(st),E.position.y+=Math.sin(xe*1.3)*.07*xt,E.rotation.set(Be.x,Be.y+(Ae?0:Math.sin(xe*.6)*.35*xt),Be.z+Math.sin(xe*.9)*.03*xt)}W.rotation.z=Ae?0:Math.sin(xe*1.9)*.07,W.visible=Ne>2.2||me!=="story",se.forEach((Be,xt)=>{let at=gn(1-Math.abs(Ne-1)*1.25,0,1),je=gn((Ne-2.35)*1.8,0,1),mt=Math.max(xn(at),xn(je));if(Be.g.visible=mt>.01&&Be.u.value<1&&me!=="sky",!Be.g.visible)return;let Xe=Ne>2,Lt=Xe?(de?gt:Vt)[xt]:[Be.home[0]*(de?1:.8),Be.home[1]+2.5,Be.home[2]];Be.g.position.set(Lt[0]*Gn(1.7,1,mt),Lt[1]+Math.sin(xe*1.2+Be.k)*.08*!Ae,Lt[2]),Be.g.scale.setScalar(mt*(Xe?de?.8:.62:de?.88:.74)),Be.body.rotation.y=Math.sin(xe*.7+Be.k)*.5,Be.body.rotation.x=Math.sin(xe*.5+Be.k)*.12}),K.visible=me!=="sky"&&Ne>2.4;let ke=L.getPoint(1).add(E.position);if(me==="story"){Ee.updateWorldMatrix(!0,!1);let Be=Re.set(-.5,.38,.72).applyMatrix4(Ee.matrixWorld);Y?K.position.lerp(Y,1-Math.exp(-ne*26)):K.position.lerp(Be,1-Math.exp(-ne*6)),K.rotation.set(-.5,0,Y?.5:.32),!Y&&!Ae&&(K.position.x+=Math.sin(xe*2.2)*.012)}if(X.intensity*=Math.exp(-ne*6),me==="burn"){if(gn(w/.95,0,1)<1?(K.position.lerp(ke,1-Math.exp(-ne*5)),K.rotation.x=Gn(K.rotation.x,-.2,.08),K.rotation.z=Gn(K.rotation.z,-.9,.08)):(K.position.x+=ne*2.6,K.position.y-=ne*1.5),w<1.8){for(let je=0;je<2;je++)he.emit({x:K.position.x+qe(-.03,.03),y:K.position.y+.03,z:K.position.z,vy:qe(.7,1.4),vx:qe(-.15,.15),l:qe(.2,.42),s:qe(.16,.34),d:.97,c:We(Ie)});X.position.copy(K.position),X.intensity=9+Math.random()*3}let xt=gn((w-.95)/3.1,0,1);if(Ss("fuse",.95,()=>Q.fuse?.()),xt>0&&(V.setDrawRange(0,Math.floor(te*(1-xt)/48)*48),xt<1)){let je=L.getPoint(1-xt).add(E.position);tt(je,5,1.7),X.position.copy(je),X.intensity=12+Math.random()*8}se.forEach((je,mt)=>{let Xe=gn((w-1.15-mt*.52)/.95,0,1);if(Ss("h"+mt,1.15+mt*.52,()=>Q.habit?.(mt)),je.u.value=Xe,Xe>0&&Xe<1){je.g.updateWorldMatrix(!0,!1);for(let Lt=0;Lt<3;Lt++){let on=je.g.position;he.emit({x:on.x+qe(-.5,.5),y:on.y+qe(-.5,.5),z:on.z+.4,vy:qe(.4,1.5),vx:qe(-.3,.3),l:qe(.4,.9),s:qe(.05,.13),c:We(Ie)})}}});let at=w-4.15;if(at>0){Ss("go",0,()=>{ve=1,Q.launch?.()});let je=at*at*6.2;E.position.y=2.22+je,E.position.x=Math.sin(at*9)*.025,E.rotation.y+=ne*5;let mt=E.position.y-.25;for(let Lt=0;Lt<26;Lt++){let on=Math.random()*ne*at*12;he.emit({x:E.position.x+qe(-.1,.1),y:mt-on,z:qe(-.1,.1),vx:qe(-.55,.55),vy:qe(-5,-1.5),vz:qe(-.55,.55),g:1,l:qe(.25,.8),s:qe(.14,.42),c:We(Ie)})}for(let Lt=0;Lt<3;Lt++)be.emit({x:qe(-.2,.2),y:mt-qe(0,.5),z:qe(-.2,.2),vx:qe(-.9,.9),vy:qe(-1.4,-.2),vz:qe(-.4,.8),d:.95,l:qe(1.2,2.4),s:qe(.5,.9),grow:2.4,o:.32,c:[.86,.72,.74]});X.position.set(0,mt-.4,.6),X.intensity=40;let Xe=gn((at-.25)/1.15,0,1);C.y=Gn(C.y,rt-2.6,xn(Xe)),C.z=Gn(C.z,de?15:21,xn(Xe)),C.x*=1-xn(Xe),Fe.y=Gn(Fe.y,rt-1.4,xn(Xe)),Fe.x*=1-xn(Xe),pe*=1-xn(Xe),Me*=1-xn(Xe),je>rt-2.2&&gl()}}me==="sky"&&(C.set(Ae?0:Math.sin(xe*.12)*.7,rt-2.6,de?15:21),Fe.set(0,rt-1.4,0),pe=Me=0,xe>ee&&w>4.6&&(ee=xe+qe(.7,1.5),I(qe(-7,7)*(de?1.2:.6),rt+qe(-1.6,3.4),qe(-9,-4),90,qe(3,5),We($e))),Ss("bell",2.6,()=>{let Be=de?5:4.2;dt((at,je,mt)=>Ip(at,je/2,mt/2+6,.3,"#fff","#000"),300,300,760).forEach(at=>he.emit({x:qe(-4,4),y:rt+qe(-1,1),z:0,aim:[at[0]*Be,rt+.3+at[1]*Be,0],hold:2.1,vx:qe(-.8,.8),vy:qe(-.6,.8),g:1,l:qe(2.6,3.8),s:qe(.12,.2),tw:1,c:We([ze(ri),ze("#ff9a2e")])}))})),a.material.uniforms.u.value=gn((C.y-5)/10,0,1)*.17,a.material.uniforms.f.value=J*=Math.exp(-ne*3.2),ve*=Math.exp(-ne*1.7);let it=Ae?0:ve*.05;i.position.set(C.x+qe(-it,it),C.y+qe(-it,it),C.z),i.lookAt(Fe),i.setViewOffset(Je,ht,-pe*Je,-Me*ht,Je,ht),i.updateProjectionMatrix(),be.step(ne),he.step(ne),e.render(t,i)}function gl(){me="sky",w=0,Te={},E.visible=!1,J=1,ee=0,Q.boom?.();let D=de?9.4:6.6;dt((xe,ae,_e)=>{xe.font=qi(190),xe.textAlign="center",xe.fillText("2027",ae/2,_e*.76)},600,260,1250).forEach((xe,ae)=>{let _e=$e[Math.floor((xe[0]+.5)*4)%4];he.emit({x:0,y:rt-.4,z:0,aim:[xe[0]*D,rt+.4+xe[1]*D*.433,qe(-.1,.1)],hold:2.3,vx:xe[0]*2+qe(-.5,.5),vy:qe(-.4,.8),g:1.2,l:qe(2.7,3.9),s:qe(.13,.24),tw:1,c:_e})}),I(0,rt-.4,0,220,9,ze("#fff3d6"))}let bo=D=>{O=requestAnimationFrame(bo),Mo(D)},hr=()=>{cancelAnimationFrame(O),!document.hidden&&re&&(y=performance.now(),O=requestAnimationFrame(bo))};return document.addEventListener("visibilitychange",hr),Se("my best shape"),hr(),new IntersectionObserver(([D])=>{re!==D.isIntersecting&&(re=D.isIntersecting,hr())}).observe(n),{set scroll(D){wt=D},promise:Se,on(D){Q=D},boxAt(){return Re.set(0,.1,.42).applyMatrix4(Ee.matrixWorld).project(i),{x:(Re.x+1)/2*Je,y:(1-Re.y)/2*ht,r:ht/(i.fov*Math.PI/180)/C.z}},drag(D,ne){let xe=n.getBoundingClientRect();D-=xe.left,ne-=xe.top,Re.set(D/Je*2-1,1-ne/ht*2,.5).unproject(i),Re.sub(i.position).normalize();let ae=(1.2-i.position.z)/Re.z;Y=new F().copy(i.position).addScaledVector(Re,ae),Y.y=gn(Y.y,.12,.5),Y.z=1.12},scratch(D){tt(K.position,D,1.1)},release(){Y=null},light(){me==="story"&&(me="burn",w=0,Te={},Y=null,tt(K.position,60,2.2))},party(){ee=0;for(let D=0;D<4;D++)I(qe(-6,6)*(de?1.2:.5),rt+qe(-1,3),qe(-7,-4),110,qe(4,6),We($e))},skip(){Ne=wt=3,gl()},reset(){me="story",Te={},E.visible=!0,V.setDrawRange(0,1/0),se.forEach(D=>{D.u.value=0})}}}var Ye=n=>document.getElementById(n),Ri=(n,e=document)=>[...e.querySelectorAll(n)],Fp=n=>new Promise(e=>setTimeout(e,n)),Kt=matchMedia("(prefers-reduced-motion:reduce)").matches,ur=document.body.classList,ml=(window.DECIBELL_ENDPOINT||"").trim(),Eh=!ml&&!!window.DECIBELL_PREVIEW,X_=new URL("./",location.href).href,Qt=null,Fn="story",vs="my best shape",hl="",Op=0,Ht,lr,z_,ul=!1;function Hp(){if(Ht)return Ht.resume();Ht=new AudioContext,lr=Ht.createGain(),lr.gain.value=ul?0:.5,lr.connect(Ht.destination)}function cr(n,e,t,i,s,r=.8){if(!Ht)return;let o=Ht.createBuffer(1,Ht.sampleRate*n,Ht.sampleRate),a=o.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;let l=Ht.createBufferSource(),c=Ht.createBiquadFilter(),u=Ht.createGain(),h=Ht.currentTime;return l.buffer=o,c.type=e,c.Q.value=r,c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(i,h+n),u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(s,h+Math.min(.05,n/4)),u.gain.exponentialRampToValueAtTime(1e-4,h+n),l.connect(c).connect(u).connect(lr),l.start(),{stop(){u.gain.cancelScheduledValues(Ht.currentTime),u.gain.setTargetAtTime(0,Ht.currentTime,.06)}}}var q_=()=>{if(!Ht)return;let n=Ht.createOscillator(),e=Ht.createGain(),t=Ht.currentTime;n.frequency.setValueAtTime(130,t),n.frequency.exponentialRampToValueAtTime(34,t+.7),e.gain.setValueAtTime(.9,t),e.gain.exponentialRampToValueAtTime(.001,t+.9),n.connect(e).connect(lr),n.start(),n.stop(t+.95),cr(1.5,"lowpass",2600,160,.5),cr(1.9,"highpass",3800,7200,.07)};Ye("mute").onclick=()=>{ul=!ul,lr&&(lr.gain.value=ul?0:.5),Ye("mute").textContent=ul?"Sound off":"Sound on"};var Bp=["my best shape","showing up daily","zero excuses","one more rep"],Dp=0,OA=0,dl=0;async function Y_(){let n=Ye("vow");if(Dp=(Dp+1)%Bp.length,vs=Bp[Dp],Qt?.promise(vs),Kt){n.textContent=vs+".";return}await cn(n,{y:"-45%",opacity:0,filter:"blur(8px)"},{duration:.22,ease:"easeIn"}),n.textContent=vs+".",cn(n,{y:["45%","0%"],opacity:[0,1],filter:["blur(8px)","blur(0px)"]},{type:"spring",duration:.7,bounce:.25})}Kt||(dl=setInterval(()=>{Fn==="story"&&(Y_(),++OA>=Bp.length&&clearInterval(dl))},2800));Ye("pick").onclick=()=>{clearInterval(dl),Y_()};var Ei=Ye("strike"),pl=!1,Vp=0,zp=0,So=0,k_=0,Wp=()=>{Ye("heat").style.scale=`${Math.min(1,So/330)} 1`,Ei.classList.toggle("hot",So>0)};function $_(){if(Fn==="story"&&Qt){let n=Qt.boxAt();Ei.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%)`,Ei.style.width=Math.max(150,n.r*2.3)+"px",Ei.style.height=Math.max(90,n.r*1.05)+"px"}requestAnimationFrame($_)}Ei.onpointerdown=n=>{pl=!0,Vp=n.clientX,zp=performance.now(),Ei.setPointerCapture(n.pointerId),Hp(),Qt?.drag(n.clientX,n.clientY)};Ei.onpointermove=n=>{if(!pl||Fn!=="story"||!Qt)return;let e=performance.now(),t=0;for(let s of n.getCoalescedEvents?.().length?n.getCoalescedEvents():[n])t+=Math.abs(s.clientX-Vp),Vp=s.clientX;let i=t/Math.max(8,e-zp);zp=e,Qt.drag(n.clientX,n.clientY),t>2&&(So+=t*Math.min(1.4,.6+i),Qt.scratch(Math.min(7,1+i*4|0)),e-k_>90&&(k_=e,cr(.13,"bandpass",2600,4600,.3,1.4))),Wp(),So>330&&Xp()};Ei.onpointerup=Ei.onpointercancel=()=>{pl=!1,Fn==="story"&&(Qt?.release(),setTimeout(()=>{!pl&&Fn==="story"&&(So=0,Wp())},500))};Ei.onkeydown=n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Hp(),Xp())};var BA=["Bas ek aur","3 am reels","5 more minutes","Kal se pakka","Cheat day, daily"];function Xp(){if(Fn==="story"){if(pl=!1,So=0,Wp(),clearInterval(dl),scrollTo({top:0,behavior:"instant"}),!Qt||Kt){Fn="burn",Qt?Qt.skip():Z_();return}Fn="burn",ur.add("burning"),cr(.7,"highpass",1800,5200,.5),Qt.light()}}var VA={fuse(){z_=cr(3.2,"highpass",4200,6400,.16)},habit(n){let e=document.createElement("s");e.textContent=BA[n],Ye("bye").replaceChildren(e),cr(.4,"bandpass",900,300,.22)},launch(){Ye("bye").replaceChildren(),z_?.stop(),cr(2,"bandpass",380,2600,.85,.6)},boom(){q_(),navigator.vibrate?.(120),Z_()}};async function Z_(){Fn="sky",ur.remove("burning"),ur.add("sky"),await Fp(Kt?0:2200),Kt||(Ye("wish").hidden=!1,cn("#wish *",{opacity:[0,1],y:[30,0],scale:[.9,1]},{delay:Lr(.12),type:"spring",duration:.8,bounce:.3}),await Fp(2100),await cn("#wish",{opacity:0},{duration:.3}),Ye("wish").hidden=!0,Ye("wish").style.opacity=""),Fn==="sky"&&K_()}function K_(){Ye("after").hidden=!1,ur.add("soft"),Ye("ask").hidden=!!hl,Ye("thanks").hidden=!hl,Ye("vowLine").textContent=`I owe 2027: ${vs}`,Kt||cn("#after .glass",{opacity:[0,1],y:[60,0],scale:[.96,1]},{type:"spring",duration:.9,bounce:.2}),hl?zA():innerWidth>860&&Ye("ask").querySelector("input").focus({preventScroll:!0})}function zA(){Qt?.party(),Fn==="sky"&&Ht&&q_(),Ye("thanks").focus({preventScroll:!0}),Kt||cn("#thanks > *",{opacity:[0,1],y:[18,0]},{delay:Lr(.09,{startDelay:.15}),duration:.5,ease:"easeOut"});let n=`I owe 2027: ${vs}. I just joined the Decibell waitlist. Your turn.`;Ye("share").href="https://x.com/intent/tweet?text="+encodeURIComponent(n)+"&url="+encodeURIComponent(X_)}Ye("again").onclick=()=>{Fn="story",ur.remove("sky","soft"),Ye("after").hidden=!0,Qt?.reset()};Ye("copy").onclick=async()=>{try{await navigator.clipboard.writeText(X_),Ye("copy").textContent="Link copied"}catch{Ye("copy").textContent="Copy it from the address bar"}setTimeout(()=>{Ye("copy").textContent="Copy link"},2500)};function qp(n){if(Number.isFinite(n)){Op=n;for(let e of Ri(".count")){e.hidden=!1,e.querySelector(".none").hidden=n>0;let t=e.querySelector(".some");t.hidden=n<1,t.querySelector("number-flow").update(n),t.querySelector(".w").textContent=n===1?"person has joined":"people have joined"}}}var G_=async()=>{try{let n=await(await fetch(ml)).json();n.ok&&qp(n.count)}catch{}};ml?(G_(),setInterval(()=>{document.hidden||G_()},6e4)):Eh&&qp(0);async function J_(n){if(Eh)return await Fp(500),{ok:!0,count:Op+1,place:Op+1};let e=await(await fetch(ml,{method:"POST",body:JSON.stringify(n)})).json();if(!e.ok)throw new Error(e.error);return e}for(let n of Ri("form.join"))n.onsubmit=async e=>{e.preventDefault();let t=n.querySelector("[type=email]"),i=n.querySelector("button"),s=n.querySelector(".err"),r=t.value.trim();if(s.textContent="",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)){s.textContent="Enter an email like you@example.com",t.focus(),Kt||cn(n,{x:[0,-8,7,-4,0]},{duration:.35});return}if(!ml&&!Eh){s.textContent="Sign-ups aren't open yet, so nothing was saved. Please come back soon.";return}clearInterval(dl),Hp(),i.disabled=!0,i.textContent="Saving...";try{let o=await J_({email:r,promise:vs,website:n.querySelector("[name=website]").value});hl=r,o.count&&qp(o.count),Ye("place").hidden=!o.place,o.place&&(Ye("placeN").textContent=o.place);for(let a of Ri("form.join")){a.hidden=!0;let l=document.createElement("p");l.className="in",l.textContent="You're on the list. See you in 2027.",a.after(l)}Fn==="story"?Xp():(scrollTo({top:0,behavior:Kt?"instant":"smooth"}),K_())}catch{s.textContent="That didn't save. Check your internet and try again.",i.disabled=!1,i.textContent="Join the waitlist"}};Ye("tell").onsubmit=async n=>{n.preventDefault();let e=Ye("why").value.trim(),t=Ye("tell").querySelector("button");if(!e)return Ye("why").focus();t.disabled=!0,Ye("tellErr").textContent="";try{await J_({email:hl,criticism:e});let i=document.createElement("p");i.className="in",i.textContent="Thank you. We'll build it so that doesn't happen.",Ye("tell").replaceWith(i)}catch{Ye("tellErr").textContent="That didn't send. Please try again.",t.disabled=!1}};Eh&&(Ye("note").hidden=!1);var wh=[["\u0939\u093F\u0928\u094D\u0926\u0940","\u090F\u0915 \u0914\u0930 \u0938\u0947\u091F!","hi"],["\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD","\u0B87\u0BA9\u0BCD\u0BA9\u0BC1\u0BAE\u0BCD \u0B92\u0BB0\u0BC1 \u0B9A\u0BC6\u0B9F\u0BCD!","ta"],["\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41","\u0C07\u0C02\u0C15\u0C4B \u0C38\u0C46\u0C1F\u0C4D!","te"],["\u09AC\u09BE\u0982\u09B2\u09BE","\u0986\u09B0 \u098F\u0995\u099F\u09BE \u09B8\u09C7\u099F!","bn"],["\u092E\u0930\u093E\u0920\u0940","\u0905\u091C\u0942\u0928 \u090F\u0915 \u0938\u0947\u091F!","mr"],["\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0","\u0AB9\u0A9C\u0AC1 \u0A8F\u0A95 \u0AB8\u0AC7\u0A9F!","gu"],["\u0C95\u0CA8\u0CCD\u0CA8\u0CA1","\u0C87\u0CA8\u0CCD\u0CA8\u0CCA\u0C82\u0CA6\u0CC1 \u0CB8\u0CC6\u0C9F\u0CCD!","kn"],["\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02","\u0D12\u0D30\u0D41 \u0D38\u0D46\u0D31\u0D4D\u0D31\u0D4D \u0D15\u0D42\u0D1F\u0D3F!","ml"],["\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40","\u0A07\u0A71\u0A15 \u0A39\u0A4B\u0A30 \u0A38\u0A48\u0A71\u0A1F!","pa"],["English","One more set!","en"]];Ye("bars").innerHTML="<i></i>".repeat(33);var kA=Ri("#bars i"),Ah=!1,Lp=0,GA=0,j_=n=>{let[e,t,i]=wh[n%wh.length];Ye("said").lang=Ye("lang").lang=i,Ye("said").textContent=t,Ye("lang").textContent=e,Kt||cn("#said",{opacity:[0,1],y:[22,0],filter:["blur(6px)","blur(0px)"]},{type:"spring",duration:.6,bounce:.3})};j_(0);var Rh=n=>{Ah!==n&&(Ah=n,Ye("hold").classList.toggle("on",n),Ye("hold").querySelector("span").textContent=n?"Listening":"Hold to talk",n&&j_(++GA))};Ye("hold").onpointerdown=n=>{Ye("hold").setPointerCapture(n.pointerId),Rh(!0)};Ye("hold").onpointerup=Ye("hold").onpointercancel=Ye("hold").onblur=()=>Rh(!1);Ye("hold").oncontextmenu=n=>n.preventDefault();Ye("hold").onkeydown=n=>{(n.key===" "||n.key==="Enter")&&!n.repeat&&(n.preventDefault(),Rh(!0))};Ye("hold").onkeyup=()=>Rh(!1);var kp=!1;uc("#voice",()=>(kp=!0,Q_(),()=>{kp=!1}));function Q_(){if(!kp)return;Lp+=((Ah?1:.22)-Lp)*.12;let n=performance.now()/1e3;kA.forEach((e,t)=>{let i=1-Math.abs(t-16)/19,s=.5+.5*Math.sin(n*(Kt?0:7)+t*.9)*Math.sin(n*(Kt?0:3.1)+t*1.7);e.style.scale=`1 ${Math.max(.05,i*s*Lp).toFixed(3)}`}),(!Kt||Ah)&&requestAnimationFrame(Q_)}Ye("strip").innerHTML=[wh.slice(0,5),wh.slice(5)].map((n,e)=>`<div class="marquee${e?" back":""}">${`<ul>${[...n,...n].map(([,t,i])=>`<li lang="${i}">${t}</li>`).join("")}</ul>`.repeat(2)}</div>`).join("");Ri("#strip ul + ul").forEach(n=>n.setAttribute("aria-hidden","true"));var fl=[["Rohan",4],["Meera",3],["You",2],["Kabir",1]],Gp=Ye("board");Gp.innerHTML=fl.map(([n,e])=>`<li data-n="${n}"><b>${n}</b><i><u></u></i><span></span></li>`).join("");function ey(n){let e=Ri("li",Gp),t=new Map(e.map(i=>[i,i.offsetTop]));[...e].sort((i,s)=>fl.find(r=>r[0]===s.dataset.n)[1]-fl.find(r=>r[0]===i.dataset.n)[1]||(s.dataset.n==="You")-(i.dataset.n==="You")).forEach(i=>Gp.append(i));for(let i of e){let s=fl.find(o=>o[0]===i.dataset.n)[1];i.querySelector("span").textContent=s+(s===1?" day":" days"),i.querySelector("u").style.width=s/7*100+"%";let r=t.get(i)-i.offsetTop;r&&!n&&!Kt&&cn(i,{y:[r,0]},{type:"spring",duration:.6,bounce:.25})}}ey(!0);Ye("train").onclick=()=>{let n=fl.find(e=>e[0]==="You");n[1]>=6&&(n[1]=1),n[1]++,ey(),Ye("train").textContent=n[1]>=6?"You win. Again?":n[1]>=4?"You lead. Keep going":"Add a workout"};var H_=["Plank. 60 seconds. Go.","20 squats before this song ends.","Last set? Make it two.","Text a friend. Make them come.","Rest today. You earned it."],Np=-1;Ye("gift").onclick=async()=>{let n=Ye("giftIn");Np=(Np+1)%H_.length,Kt||await cn(n,{rotateY:[0,90]},{duration:.18,ease:"easeIn"}),n.classList.add("open"),n.textContent=H_[Np],Kt||cn(n,{rotateY:[-90,0]},{type:"spring",duration:.7,bounce:.35}),Ye("giftGo").textContent="Another one"};var W_=["Day 1","Week 2","Week 4","Week 7","Week 10"];Ye("grow").oninput=n=>{let e=+n.target.value;n.target.setAttribute("aria-valuetext",W_[e]),Ye("age").textContent=W_[e],Ri("#forms img").forEach((t,i)=>{t.classList.toggle("on",i===e)}),Kt||cn(Ri("#forms img")[e],{scale:[.9,1]},{type:"spring",duration:.5,bounce:.5})};var Up=Ye("film").querySelector("video");Ye("play").onclick=()=>{Ye("play").remove(),Up.controls=!0,Up.focus(),Up.play().catch(()=>{})};for(let n of Ri(".card"))n.onpointermove=e=>{let t=n.getBoundingClientRect();n.style.setProperty("--x",e.clientX-t.left+"px"),n.style.setProperty("--y",e.clientY-t.top+"px")};if(!Kt)for(let n of Ri("[data-in]")){let e=[...n.children];e.forEach(t=>{t.style.opacity=0}),uc(n,()=>{cn(e,{opacity:[0,1],y:[36,0]},{delay:Lr(.09),type:"spring",duration:.9,bounce:.12}).then(()=>e.forEach(t=>{t.style.transform=""}))},{amount:.15})}Kt||cn(".say > *",{opacity:[0,1],y:[26,0]},{delay:Lr(.1),type:"spring",duration:.9,bounce:.1});await Promise.all([document.fonts.load('400 60px "Dela Gothic One"'),document.fonts.load("600 30px Onest")]).catch(()=>{});try{Qt=V_(Ye("gl")),Qt.on(VA),Qt.promise(vs),Qt.scroll=3,ur.add("live"),$_()}catch(n){console.warn("3D is not available here. The page still works.",n),ur.add("flat")}
/*! For license information please see main.js.LEGAL.txt */

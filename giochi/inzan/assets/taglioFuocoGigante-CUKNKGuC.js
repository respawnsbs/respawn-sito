import{b as O,o as V,I as G,F as j,n as P,aV as E,M as R,Z as T,Y as U,ay as Y}from"./three.module-Ds8Iw5zK.js";import{a as C,P as S,V as Z}from"./ondaGiganteFx-BJ_pMpIL.js";const k=.3;function L(F,p){const o={value:0},b=.04,z=Array.from({length:12},()=>{const a=new O({uniforms:{ora:o,inizio:{value:-10}},side:V,vertexColors:!0,vertexShader:`
        varying vec3 p,c;
        void main(){
          p=(modelMatrix*vec4(position,1.)).xyz;
          c=color;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform float ora,inizio;varying vec3 p,c;
        float seme(vec3 v){
          vec3 a=fract(v*vec3(.1031,.103,.0973));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        float vena(vec3 v){
          vec3 a=floor(v),b=fract(v);
          b=b*b*(3.-2.*b);
          vec3 x=vec3(1.,0.,0.),y=x.zxy,z=x.yzx;
          return mix(mix(mix(seme(a),seme(a+x),b.x),mix(seme(a+y),seme(a+x+y),b.x),b.y),
                     mix(mix(seme(a+z),seme(a+x+z),b.x),mix(seme(a+y+z),seme(a+x+y+z),b.x),b.y),b.z);
        }
        void main(){
          float t=(ora-inizio)/.30;
          vec3 v=p*vec3(.69,.33,.69);
          v.y-=floor(t*8.)*.078;
          float n=.60*vena(v)+.23*vena(v*3.2)+.08*seme(floor(p*3.));
          float d=t*1.55-.18-n+.09*sin(p.x*3.+p.z*1.8+p.y*4.);
          if(d>.41)discard;
          vec3 col=mix(c,vec3(.18,.014,.003),.59);
          if(d>-.31)col=vec3(1.,.049,.003);
          if(d>-.145)col=vec3(2.,.45,.012);
          if(d>-.035)col=vec3(3.1,1.58,.22);
          if(d>.013)col=vec3(1.33,.115,.002);
          if(d>.057)col=vec3(.14,.014,.003);
          if(d>.14)col=vec3(.021,.012,.021);
          if(d>.353)col=vec3(1.62,.21,.005);
          gl_FragColor=vec4(col,0.);
          #include <colorspace_fragment>
        }`});return a.forceSinglePass=!0,a}),f=p?448:1152,r=new G;r.setAttribute("position",new j([0,-1,0,1,0,0,0,1,0,-1,0,0],3)),r.setIndex([0,1,2,2,3,0]);const m=new P(new Float32Array(f*4).fill(-10),4).setUsage(E),c=[];for(let a=0;a<f;a++)c.push(.618*a%1,(.37*a*a+.4621*a)%1,.3723*a%1,.857*a%1);r.setAttribute("nascita",m),r.setAttribute("seme",new P(new Float32Array(c),4)),r.instanceCount=f;const s=new O({uniforms:{ora:o},side:V,vertexShader:`
      attribute vec4 nascita,seme;uniform float ora;
      varying float fase;
      void main(){
        float t=clamp((ora-nascita.w)/(.56+seme.y*.72),0.,1.);
        float ang=6.283*seme.x;
        vec3 p=nascita.xyz+vec3(cos(ang),0.,sin(ang))*t*(1.+5.*seme.y);
        p.y+=t*(5.+11.*seme.z)-t*t*3.;
        float r=sin(t*3.14159)*(.048+.21*seme.w);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float a=t*7.+ang;
        mv.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*vec2(r,r*1.65);
        fase=t+.43*seme.w;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float fase;
      void main(){
        vec3 c=fase<.43?vec3(2.4,.74,.03):fase<.74?vec3(1.45,.095,.006):fase<.97?vec3(.17,.032,.01):vec3(.03,.022,.035);
        gl_FragColor=vec4(c,0.);
        #include <colorspace_fragment>
      }`}),i=new R(r,s);i.name="Cenere delle strutture",i.frustumCulled=!1,i.visible=!1,F.add(i);let l=0,x=-10;const u=new T;return{aggiorna(a){o.value+=a,i.visible=o.value-x<1.6},accendi(a){const w=Math.floor(o.value/b),y=z[w%z.length];y.uniforms.inizio.value=w*b;const h=Math.min(p?62:154,12+Math.ceil(a.sfera.radius*9));a.gruppo.updateWorldMatrix(!0,!0);for(let d=0;d<h;d++){const e=a.pezzi[Math.floor(d*a.pezzi.length/h)],t=e.geometry.attributes.position;u.fromBufferAttribute(t,Math.floor((d*.618033+.263)%1*t.count)).applyMatrix4(e.matrixWorld),m.setXYZW(l,u.x,u.y,u.z,o.value+d/h*.23),l=(l+1)%f}return m.needsUpdate=!0,x=o.value,i.visible=!0,y},azzera(){x=-10,m.array.fill(-10),m.needsUpdate=!0,i.visible=!1}}}function q(F,p,o,b){const z=L(F,b),f=new U,r=new U,m=new Y,c=new T,s=[],i=new Map;let l=!1,x=-1,u=0;function a(){s.length=0,o.volo.updateWorldMatrix(!0,!1),f.copy(o.volo.matrixWorld).invert(),f.elements[14]+=o.distanza;for(const e of p.oggetti){if(e.inMano||!e.pezzi.length||i.has(e))continue;e.gruppo.updateWorldMatrix(!0,!1),r.multiplyMatrices(f,e.gruppo.matrixWorld),c.copy(e.sfera.center).applyMatrix4(r);const t=e.sfera.radius;if(Math.abs(c.x)>C+t||c.z+t<-11||c.z-t>S||c.y+t<-16||c.y-t>13)continue;let n=1/0;for(const A of e.pezzi){m.copy(A.geometry.boundingBox).translate(A.position).applyMatrix4(r);const{min:g,max:M}=m;if(!(M.x<-C||g.x>C||M.z<-11||g.z>S||M.y<-16))for(let B=-16;B<=16;B++){const v=B/16,I=v*C;if(I<g.x-.43||I>M.x+.43||g.y>4+4.4*v*v-3.85*v)continue;const W=8.6*v*v+1.6*v**6,D=Math.max(0,Math.abs(v)*.18-.045)*S/Z,_=Math.max(0,g.z+W,D);_<=M.z+W+.48&&(n=Math.min(n,_))}}n<=S&&s.push({o:e,distanza:n})}s.sort((e,t)=>t.distanza-e.distanza)}function w(e){if(!p.oggetti.has(e)||e.inMano||!e.pezzi.length)return;const t=z.accendi(e);if(e.corpo||e.mucchio){p.togli(e);return}const n=e.unita?[e.unita]:e.pezzi,A=n[0].material;for(const g of n)g.material=t;i.set(e,{superfici:n,originale:A,fine:u+k})}function y(e){for(const t of e.superfici)t.material=e.originale}function h(e){if(!(e<=0)){if(u+=e,z.aggiorna(e),o.volo.visible){const t=o.distanza;for((!l||t<x)&&a(),l=!0,x=t;s.length&&s.at(-1).distanza<=t;)w(s.pop().o)}else l&&(l=!1,s.length=0);for(const[t,n]of i)u<n.fine||(y(n),i.delete(t),p.togli(t))}}function d(){for(const e of i.values())y(e);i.clear(),s.length=0,l=!1,x=-1,z.azzera()}return{aggiorna:h,azzera:d}}export{q as creaTaglioFuocoGigante};

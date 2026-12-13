import{G as so,a0 as xo,a_ as go,al as bo,b6 as zo,F as wt,af as ro,Y as Mt,an as wo,Z as j,c as U,aW as Mo,$ as co,I as It,n as rt,b as ct,aD as $,aH as ft,aF as At,o as Ot,M as zt,B as Ao,i as Xt,aV as Ht,V as So,aG as ht,aC as lo,aE as uo}from"./three.module-Ds8Iw5zK.js";import{s as Fo,S as Kt,c as Po,T as _o,D as ko,t as Co,p as Vo,L as To}from"./ondaGiganteFx-BJ_pMpIL.js";const W=(...c)=>new j(...c),H=(c,l,s)=>U.smoothstep(c,l,s),qo=["Indice","Medio","Anulare","Mignolo","Pollice"];function Io(c,l=!1,s=1){const m=Fo(l),S=new so,y=[],x=[],f=[],r=[];function t(g,h,k){const M=new wo;return M.name=g,M.position.copy(h),k&&M.position.sub(x[k.idO]),M.position.multiplyScalar(s),M.idO=y.length,y.push(M),x.push(h),(k||S).add(M),M}const a=t("Origine",W()),o=t("Bacino",W(0,421,0),a),i=t("Vita",W(0,468,0),o),u=t("Torace",W(0,551,0),i),p=t("Collo",W(0,630,0),u),b=t("Testa",W(0,652,0),p),F=new xo;F.name="Centro_petto_Kizami",F.position.set(0,39*s,0),u.add(F);for(const g of[-1,1]){const h=g<0?"_D":"_S",k=W(38*g,421,16*g),M=W(81*g,236,24*g+9),I=W(98*g,40,24*g),n=t("Coscia"+h,k,o),G=t("Gamba"+h,M,n),O=t("Piede"+h,I,G),D=t("Avampiede"+h,W(113*g,13,24*g+44),O);r.push({s:g,h:k,k:M,p:I,coscia:n,tibia:G,piede:O,punta:D})}for(const[g,{arto:h}]of m.entries()){if(!h)continue;const{a:k,b:M,c:I,m:n,dita:G}=h,O=g%2?-1:1,D=(g<5?"_Alta":"_Bassa")+(O<0?"_D":"_S"),N=t("Clavicola"+D,W(21*O,616,k.z),u),v=t("Braccio"+D,k,N),P=t("Avambraccio"+D,M,v),e=t("Mano"+D,I,P),T=t("Presa"+D,n,e);for(const[d,C]of G.entries()){let w=e;C.ossa=C.punti.slice(0,3).map((z,B)=>w=t(qo[d]+(B+1)+D,z,w)),C.segmenti=C.punti.slice(0,3).map((z,B)=>new go(z,C.punti[B+1]))}const q=M.clone().sub(k).normalize().add(I.clone().sub(M).normalize()).normalize(),A=I.clone().sub(M).normalize();f.push({s:O,clavicola:N,braccio:v,avambraccio:P,mano:e,presa:T,daGomito:q,daPolso:A,arto:h})}S.updateMatrixWorld(!0);const _=new bo(y),V=m.map(({geo:g,arto:h,oggetto:k,gambe:M},I)=>{const n=W(),G=W(),O=g.index.array,D=g.attributes.position.count,N=new Uint16Array(D*4),v=new Float32Array(D*4),P=new Uint8Array(D);for(let T=0;T<O.length;T++){const q=O[T];if(P[q])continue;P[q]=1,n.fromBufferAttribute(g.attributes.position,q);let A,d,C=0;if(I===0){const w=r[T<M[0]?0:T<M[1]?1:n.x<0?0:1],z=n.y;z>335?(A=w.coscia,d=o,C=T>=M[1]&&z>370?1:H(z,367,441)):z>130?(A=w.tibia,d=w.coscia,C=H(z,196,275)):z>32?(A=w.piede,d=w.tibia,C=H(z,34,67)):(A=w.piede,d=w.punta,C=H(n.z-w.p.z,31,57))}else if(I===1)n.y<505?(A=o,d=i,C=H(n.y,464,503)):n.y<621?(A=i,d=u,C=H(n.y,505,586)):(A=u,d=p,C=H(n.y,626,655));else if(I===2)A=b;else{const w=f[I-3];if(T>=k[0]&&T<k[1])A=w.presa;else if(T>=h.inizioPalmo&&T<h.finePalmo){A=w.mano;const z=h.dita.find(B=>T>=B.inizio&&T<B.fine);if(z){let B=0,L=1/0;for(const[nt,X]of z.segmenti.entries()){const Z=X.closestPointToPointParameter(n,!0),R=X.at(Z,G).distanceToSquared(n);R<L&&(L=R,B=nt+Z)}const J=Math.min(2,Math.floor(B+.5));A=J?z.ossa[J-1]:w.mano,d=z.ossa[J],C=H(B,J-.38,J+.38)}}else{const z=G.subVectors(n,h.b).dot(w.daGomito),B=G.subVectors(n,h.c).dot(w.daPolso);z<-30?(A=w.clavicola,d=w.braccio,C=H(n.distanceTo(h.a),4,37)):B<-19?(A=w.braccio,d=w.avambraccio,C=H(z,-27,27)):(A=w.avambraccio,d=w.mano,C=H(B,-15,11))}}N[q*4]=A.idO,N[q*4+1]=(d||A).idO,v[q*4]=1-C,v[q*4+1]=C}g.setAttribute("skinIndex",new zo(N,4)),g.setAttribute("skinWeight",new wt(v,4)),s!==1&&g.scale(s,s,s);const e=new ro(g,c);return e.name="Superficie_"+I,e.renderOrder=6,e.frustumCulled=!1,S.add(e),e.bind(_,new Mt),e});return{gruppo:S,parti:m,superfici:V,ossa:y,scheletro:_,origine:a,bacino:o,vita:i,torace:u,collo:p,testa:b,arti:f,gambe:r,scala:s,centroPetto:F}}const E=(...c)=>new j(...c),st=()=>new co,Oo=2*Math.PI,po=1.36,xt=402,Bo=2.12,gt=232,K=(c,l,s)=>U.smoothstep(s,c,l);function lt(c,l){for(let s=1;s<l.length;s++){const[m,S,y]=l[s-1],[x,f,r]=l[s];if(c>x)continue;const t=x-m,a=(c-m)/t;return S+(f-S)*a*a*(3-2*a)+t*a*(1-a)*((1-a)*y-a*r)}return l.at(-1)[1]}const Do=[[0,87,-xt],[.43,87-.43*xt,-xt],[.61,-152,0],[.82,1,1120],[.948,99,0],[1,87,-xt]],Go=[[0,0,0],[.43,0,0],[.59,61,0],[.83,33,-144],[1,0,0]],Lo=[[0,-.09,1.8],[.09,0,0],[.285,0,0],[.43,.57,5],[.58,1.11,0],[.8,.29,-5],[.945,-.135,0],[1,-.09,1.8]],No=[[0,72,-gt],[.62,72-.62*gt,-gt],[.68,-80,0],[.865,26,690],[.966,76,0],[1,72,-gt]],Ro=[[0,0,0],[.62,0,0],[.735,17,0],[.88,9,-49],[1,0,0]],Uo=[[0,-.14,1.15],[.14,0,0],[.45,0,0],[.62,.35,2.4],[.7,.45,0],[.89,-.055,-1.7],[.963,-.16,0],[1,-.14,1.15]],ut=U.lerp;function jo(c){const{gambe:l,arti:s,bacino:m,vita:S,torace:y,collo:x,testa:f,scala:r}=c,t=E(),a=E(),o=E(),i=E(),u=E(),p=E(),b=E(),F=st(),_=st(),V=st(),g=new Mo(0,0,0,"YXZ"),h=E(),k=E(),M=new Mt,I=st(),n=st(),G=st(),O=E();function D(v,P,e){return h.crossVectors(v,P).normalize(),k.crossVectors(h,v).normalize(),e.setFromRotationMatrix(M.makeBasis(v,k,h))}for(const[v,P]of s.entries()){if(v<2)continue;const e=v===2?.5:-.75;P.filo=E(Math.sin(e),-Math.cos(e),0),P.riposo=D(p.subVectors(P.arto.c,P.arto.b).normalize(),P.filo,st()).invert()}for(const v of l){v.alto=v.k.clone().sub(v.h),v.basso=v.p.clone().sub(v.k),v.l1=v.alto.length(),v.l2=v.basso.length(),v.suola=[],v.centro=E(),v.peso=1;const P=c.parti[0].geo,e=P.attributes.position;for(let T=0;T<e.count;T++)e.getY(T)>9*r||e.getX(T)*v.s<0||v.suola.push(E().fromBufferAttribute(e,T).divideScalar(r).sub(v.p))}function N(v,P,e,T,q,A){const d=v.s,C=ut(lt(P,Lo),lt(P,Uo),T),w=d*(d<0?.59:.28);V.setFromEuler(g.set(C*e+A*(d<0?.29:.46),(.08*d-w)*e-d*.24*A,0));let z=0;for(const Z of v.suola)z=Math.min(z,p.copy(Z).applyQuaternion(V).y);const B=ut(lt(P,Go),lt(P,Ro),T),L=C>0?69:-24,J=ut(lt(P,Do),lt(P,No),T)+(L*(1-Math.cos(C))+39*Math.sin(C))*(1-K(0,58-41*T,B));a.set(d*(53+6*K(.43,.64,P)*(1-K(.72,.99,P))),.35-z+B,J).lerp(v.p,1-e),A&&(a.x-=d*33*A,a.y+=(d<0?34:73)*A,a.z+=(d<0?69:-103)*A),t.copy(v.h).sub(b.set(0,421,0)).applyQuaternion(m.quaternion).addScaledVector(m.position,1/r),o.subVectors(a,t);const nt=Math.min(o.length(),v.l1+v.l2-.01);o.normalize(),i.set(d*.23,0,1),i.addScaledVector(o,-i.dot(o)).normalize();const X=(v.l1*v.l1-v.l2*v.l2+nt*nt)/(2*nt);u.copy(t).addScaledVector(o,X).addScaledVector(i,Math.sqrt(Math.max(0,v.l1*v.l1-X*X))),e<1&&u.lerp(v.k,1-K(0,.35,e+q)),F.setFromUnitVectors(p.copy(v.alto).normalize(),b.subVectors(u,t).normalize()),_.setFromUnitVectors(p.copy(v.basso).normalize(),b.subVectors(a,u).normalize()),v.coscia.quaternion.copy(m.quaternion).invert().multiply(F),v.tibia.quaternion.copy(F).invert().multiply(_),v.piede.quaternion.copy(_).invert().multiply(V),v.centro.copy(t).add(p.copy(v.alto).applyQuaternion(F)).add(b.copy(v.basso).applyQuaternion(_)),v.peso=(1-e*K(0,61-44*T,B)*.87)*(1-A)}return function(P,e=0,T=P/po,q=0,A=0,d=0,C=0){c.origine.rotation.y=0,c.origine.position.y=0;const w=T%1,z=w*Oo,B=Math.cos(z-.34),L=Math.sin(z+.09),J=Math.cos(2*z+.51),nt=(1-e)*Math.sin(P*1.86),X=1-.68*q;m.position.set(-(10+7*q)*L*e,421+e*ut(-23+12*J,-12-4.1*Math.cos(2*z-.52),q),0).multiplyScalar(r),m.position.x+=d*r*12,m.position.y-=A*r*14,m.position.z+=A*r*20,m.rotation.set(0,(.093+.026*q)*B*e,-.035*L*e),S.rotation.set(.103*e*X,-.084*B*e,.034*L*e),y.rotation.set((.049+.024*Math.sin(2*z))*e*X,-.104*Math.cos(z-.59)*e,.032*L*e),y.position.y=(83+2.1*nt)*r,x.rotation.set(-.065*e*X,.041*B*e,-.013*L*e),f.rotation.set(-.066*e*X+.018*e*Math.sin(2*z-.55)+.032*(1-e)*Math.sin(P*1.86+.5),.081*(1-e)*Math.sin(P*.91)+.044*B*e,-.02*e*L),N(l[0],w,e,q,A,C),N(l[1],(w+.5)%1,e,q,A,C);for(let Z=0;Z<4;Z++){const{s:R,clavicola:Bt,braccio:ot,avambraccio:Qt,mano:$t}=s[Z],tt=Z<2,Y=R*Math.cos(z-(tt?.66:.31))*(1-.38*q);Bt.rotation.y=e*(tt?.038:-.053)*Math.cos(z-.66),Bt.rotation.z=e*R*(.029+.019*Y);const yo=.014*(1-e)*Math.sin(P*1.43+(Z+3)*2.7),ho=.011*(1-e)*Math.cos(P*1.63+(Z+3)*2.1),Dt=K(0,.52,e),Ft=e*K(.5,1,e);if(ot.rotation.set(ho+(tt?e*.064*Y:(-.38+.19*q)*e-.195*Y*Ft),0,yo+(tt?e*((R<0?.09:.18)+.049*Y):R*(.154*Dt+.034*Y*Ft))),Qt.rotation.set(tt?e*(-.12-.065*Y):(-.5+.25*q)*e-.095*Y*Ft,0,tt?e*R*.104:R*.15*Dt),$t.rotation.set(tt?e*.045:.125*e+.032*Y*Ft,0,tt?e*-.052:R*(.09*Dt-.17*e)),!tt){const it=K(.25,1,e)*(1-K(0,1,q));if(it<=0)continue;const Zt=s[Z];ot.rotation.x=ut(ot.rotation.x,.16-.28*Y,it),ot.rotation.z=ut(ot.rotation.z,.065*R,it),G.copy(m.quaternion).multiply(S.quaternion).multiply(y.quaternion).multiply(Bt.quaternion).multiply(ot.quaternion),p.set(-R*.08,.16+.28*Y,1).normalize(),b.set(R*.16,.82+.12*Y,.59-.11*Y).normalize(),D(p,b,I).multiply(Zt.riposo),O.copy(Zt.filo).applyQuaternion(I),n.setFromUnitVectors(O,b).multiply(I),$t.quaternion.slerp(F.copy(I).invert().multiply(n),it),Qt.quaternion.slerp(_.copy(G).invert().multiply(I),it);const Yt=Math.sin(Math.PI*it);ot.rotation.z+=R*.4*Yt,ot.rotation.y+=R*(.32+.19*K(.18,.66,it))*Yt}}}}const fo=1.88,Et=.435,Wo=.655,Q=(c,l,s)=>U.smoothstep(s,c,l),Pt=(c,l,s,m)=>Q(c,l,m)*(1-Q(l,s,m)),at=()=>new j,St=()=>new co,_t=at(),vt=at(),kt=at(),Gt=at(),Ct=at(),pt=at(),Lt=at(),Jt=at(),to=St(),Vt=St(),mt=St(),oo=St(),Tt=St(),dt=new Mt;function Eo(c,l,s,m,S){const{s:y,arto:x,braccio:f,avambraccio:r,mano:t}=l,a=Q(-.035,.345,s),o=Q(.352,.648,s),i=a*(1-o),u=Q(.701,1.1,s),p=m*U.lerp(Q(-.105,.255,s),1,S)*(1-u),b=Math.sin(Math.PI*p);if(f.rotation.z+=y*.31*b,f.rotation.y+=y*(y<0?.43:.29)*b,p<=0)return;dt.identity();for(let n=f.parent;n!==c.gruppo;n=n.parent)n.updateMatrix(),dt.premultiply(n.matrix);to.setFromRotationMatrix(dt),Jt.copy(f.position).applyMatrix4(dt).divideScalar(c.scala);const F=Q(.297,.605,s);_t.set(y*(.55-.22*i-.66*F+.37*u),-.84+1.12*i+(y<0?.18:.29)*F,.32+.61*i+.52*F).normalize(),Vt.setFromUnitVectors(kt.subVectors(x.b,x.a).normalize(),_t),Vt.multiply(Tt.setFromAxisAngle(kt,y<0?.65:-.28)),pt.copy(Jt).addScaledVector(_t,x.b.distanceTo(x.a));const _=.14+.77*i-(y<0?1.65:1.75)*o+.24*u;vt.set(-y*(.12+.12*i+.09*o),Math.sin(_),Math.cos(_)).normalize(),pt.addScaledVector(vt,x.c.distanceTo(x.b)),Ct.set(y*.16,Math.cos(_),-Math.sin(_)),Gt.crossVectors(vt,Ct).normalize(),Ct.crossVectors(Gt,vt),mt.setFromRotationMatrix(dt.makeBasis(vt,Ct,Gt)).multiply(l.riposo),kt.copy(l.filo).applyQuaternion(mt);const V=.93+.64*i-2.02*Q(.386,Wo,s);Lt.set(y*(.19-.26*o),Math.sin(V),Math.cos(V)).normalize();const g=Q(.52,.622,s),h=y<0?346:368,k=18+(y>0?4:0),M=y*5,I=Math.sqrt(Math.max(100,(h+28)**2-(pt.y-k)**2-(pt.x-M)**2));Lt.lerp(_t.set(M-pt.x,k-pt.y,I).normalize(),g).normalize(),oo.setFromUnitVectors(kt,Lt).multiply(mt),f.quaternion.slerp(Tt.copy(to).invert().multiply(Vt),p),r.quaternion.slerp(Tt.copy(Vt).invert().multiply(mt),p),t.quaternion.slerp(Tt.copy(mt).invert().multiply(oo),p),f.rotation.y+=y*(y<0?.3:.23)*b*(1-u*1.8),f.rotation.z+=y*.26*b*(1-u*1.8)}function Qo(c){return 1-Q(0,.415,c)+Q(1.34,fo,c)}function $o(c,l,s,m=l,S=0,y=0,x=0,f=0){const r=Q(0,.29,l)*(1-Q(1.235,1.675,l)),t=Pt(.34,.665,.945,l),a=Pt(.77,1.1,1.49,l),o=t+a,i=Pt(.02,.31,.56,l)+.58*Pt(.61,.78,1,l);s(m,S,y,x,.62*r+3.94*t+2.7*a,t-a);const u=.19*(t-a)-.115*i;c.vita.rotation.y+=u*.4,c.torace.rotation.y+=u*.6,c.vita.rotation.x+=.216*o-.047*i,c.torace.rotation.x+=.25*o-.06*i,c.torace.rotation.z+=.059*(a-t),c.testa.rotation.y-=u*.82,c.testa.rotation.x+=.11*r-.17*o;for(let p=0;p<4;p++){const b=c.arti[p],{s:F,clavicola:_,braccio:V,avambraccio:g}=b;p<2?(_.rotation.y-=u*.92,V.rotation.z+=(p===0?.046:.33)*r,V.rotation.x-=.46*o):(V.rotation.z+=F*.21*r,V.rotation.x-=.23*r,g.rotation.x-=.27*r,g.rotation.z+=F*.2*r,Eo(c,b,l-(p===2?0:Et),r,f))}}function Zo(c,l){const s=l?28:60,m=new It;m.setAttribute("position",new wt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),m.setIndex([0,1,2,2,1,3]);const S=[];for(let t=0;t<2*s;t++)S.push(t%2,t%6<2?1:0,t*.618034%1,(t*.31+t*t*.137)%1);m.setAttribute("seme",new rt(new Float32Array(S),4)),m.instanceCount=2*s;const y=[new j,new j],x={value:-1},f=new ct({transparent:!0,side:Ot,depthWrite:!0,blending:At,blendSrc:ft,blendDst:$,blendSrcAlpha:$,blendDstAlpha:$,uniforms:{tempo:x,punti:{value:y},ritardo:{value:Et}},vertexShader:`
      attribute vec4 seme;uniform float tempo,ritardo;uniform vec3 punti[2];
      varying vec4 v;varying float fase;
      void main(){
        float a=seme.z*6.2832,k=seme.w,f=seme.y;
        float age=tempo-ritardo*seme.x-.609-k*.038;
        float t=clamp(age/(.28+.18*k),0.,1.);
        float vita=smoothstep(.0,.11,t)*(1.-smoothstep(.24,1.,t));
        vec3 dir=vec3(cos(a),0.,sin(a));
        vec3 p=punti[int(seme.x)]+dir*((14.+132.*t)*(1.1-.52*f)*(.62+k*.58));
        p.y+=mix(12.+(190.+260.*k)*t*(1.-t),2.+13.*t,f);
        float h=mix(9.+19.*k,57.+91.*k,f)*vita;
        p+=position.y*h*(vec3(0.,1.,0.)+dir*(.29+.55*k));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.x+=position.x*mix(2.+k*3.,14.+16.*k,f)*vita*length(modelMatrix[0].xyz);
        v=vec4(position.xy,t,f);fase=seme.z;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec4 v;varying float fase;
      void main(){
        float a=floor(v.z*9.)+fase*42.;
        float x=v.x+.25*v.w*sin(7.*v.y-a)*v.y;
        float d=abs(x)+pow(v.y,1.42)+.18*v.w*cos(6.*v.y+a);
        if(d>1.)discard;
        float c=d+.62*v.z;
        vec3 col=c<.44?vec3(3.,1.85,.34):c<.82?vec3(2.,.57,.013):c<1.12?vec3(1.7,.135,.002):vec3(.99,.026,.004);
        gl_FragColor=vec4(col,0.);
        #include <colorspace_fragment>
      }`});f.forceSinglePass=!0;const r=new zt(m,f);return r.name="Faville del doppio taglio",r.visible=!1,r.frustumCulled=!1,r.renderOrder=8,c.add(r),{aggiorna(t){x.value=t,r.visible=t>.609&&t<1.56},punta(t,a,o){o<=.62&&y[t].set(a.x,0,a.z)},elimina(){r.removeFromParent(),f.dispose(),m.dispose()}}}function Yo(c,l){const s=Zo(c.gruppo,l),m=28,S={value:0},y=new ct({uniforms:{tempo:S},transparent:!0,side:Ot,depthWrite:!0,blending:At,blendSrc:ft,blendDst:$,blendSrcAlpha:$,blendDstAlpha:$,vertexShader:`attribute float istante;uniform float tempo;varying vec2 v;
      void main(){
        v=vec2(uv.x,max(0.,tempo-istante)/.106);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 v;uniform float tempo;
      void main(){
        float x=v.x,y=v.y;
        float t=floor(tempo*25.)*.04;
        float u=x+.048*sin(8.*y+15.*x+11.*t)+.017*cos(13.*y-31.*x+6.*t);
        float calore=sin(u*37.+t*22.-y*5.)+.57*sin(79.*u-y*8.+t*32.)+.32*sin(u*135.+t*44.);
        float d=x-.66*y-.09+y*.26*calore;
        float bordo=1.-x-.043*y*calore;
        float coda=.4+.53*x+.15*calore+.08*sin(48.*x-7.*y);
        if(y>coda)discard;
        if(d<0.||y>1.||bordo<0.)discard;
        float c=1.-smoothstep(.0,.62,bordo+.16*y-.06*calore);
        vec3 col=mix(vec3(.94,.022,.002),vec3(1.38,.146,.002),smoothstep(.26,.32,c));
        col=mix(col,vec3(1.8,.58,.02),smoothstep(.63,.68,c));
        col=mix(col,vec3(2.8,1.63,.43),1.-smoothstep(.018,.056,bordo+.05*y));
        if(coda-y<.055||d<.04)col=vec3(1.,.049,.002);
        gl_FragColor=vec4(col,0.);
        #include <colorspace_fragment>
      }`});y.forceSinglePass=!0;const x=new Mt,f=new j,r=c.arti.slice(2).map(({presa:a},o)=>{const i=new Ao,u=new Float32Array(6*m),p=new Float32Array(2*m),b=[],F=[];for(let g=0;g<m;g++){b.push(0,0,1,0);const h=g*2;g&&F.push(h-2,h-1,h,h,h-1,h+1)}i.setIndex(F),i.setAttribute("uv",new wt(b,2)),i.setAttribute("position",new Xt(u,3).setUsage(Ht)),i.setAttribute("istante",new Xt(p,1).setUsage(Ht));const _=new zt(i,y);_.name="Scia di fuoco "+o,_.visible=!1,_.frustumCulled=!1,_.renderOrder=9,c.gruppo.add(_);const V=o?-.75:.5;return{m:_,g:i,presa:a,vertici:u,date:p,dx:Math.sin(V),dy:-Math.cos(V),l:o?368:346,usati:0}});function t(a){S.value=a,s.aggiorna(a);for(let o=0;o<2;o++){const i=r[o],u=a-Et*o;if(u<.37||u>.76){i.m.visible=!1,i.usati=0;continue}if(u<=.644&&(!i.usati||a-i.date[0]>=.004)){x.identity();for(let p=i.presa;p!==c.gruppo;p=p.parent)p.updateMatrix(),x.premultiply(p.matrix);i.vertici.copyWithin(6,0,6*(m-1)),i.date.copyWithin(2,0,2*(m-1));for(let p=0;p<2;p++){const b=p?i.l:36;f.set(i.dx*b,i.dy*b,0).applyMatrix4(x).toArray(i.vertici,3*p),p&&s.punta(o,f,u),i.date[p]=a}i.usati=Math.min(m,i.usati+1),i.g.attributes.position.needsUpdate=i.g.attributes.istante.needsUpdate=!0,i.g.setDrawRange(0,6*(i.usati-1))}i.m.visible=i.usati>1}}return{aggiorna:t,elimina(){s.elimina();for(const a of r)a.g.dispose();y.dispose()}}}const vo=2.65,Nt=1.02,eo=(c,l,s)=>U.smoothstep(s,c,l),et=(c,l,s,m,S)=>eo(c,l,S)*(1-eo(s,m,S));function Xo(c){return 1-et(0,.39,2.14,vo,c)}function Ho(c,l,s,m=l,S=0,y=0,x=0){const f=et(.1,.67,.69,.985,l),r=et(.24,.7,1.88,2.36,l),t=et(.672,1.025,1.73,2.11,l),a=et(1.735,2.03,2.04,2.39,l),o=f+.64*a;s(m,S,y,x,.69*r+4.12*t,0),c.vita.rotation.x+=.145*t-.05*f,c.torace.rotation.x+=.128*t-.082*f,c.testa.rotation.x+=.26*t-.4*et(1.12,1.61,1.85,2.23,l),c.arti[0].braccio.rotation.x-=.33*r,c.arti[0].braccio.rotation.z+=.21*r;const i=c.arti[1];i.braccio.rotation.z+=.26*r+.38*o-.152*t,i.braccio.rotation.y-=.38*r,i.avambraccio.rotation.x-=.3*t,i.mano.rotation.z+=.1*r+.086*t;for(let u=2;u<4;u++){const p=c.arti[u],b=p.s,F=et(.075,.35,.37,.61,l)+et(1.93,2.14,2.17,2.44,l);p.braccio.rotation.x-=(b<0?.34:.6)*r+.33*o-b*.14*F,p.avambraccio.rotation.x+=.21*r-.49*o,p.braccio.rotation.z+=b*(b<0?.125:.09)*r,p.avambraccio.rotation.z+=b*(b<0?.14:.06)*r,p.mano.rotation.z+=b*(b<0?.14:.39)*r}}const mo=56,Ko={transparent:!0,side:Ot,depthWrite:!0,depthTest:!0,blending:At,blendSrc:ft,blendDst:$,blendSrcAlpha:$,blendDstAlpha:$},Rt=`
 uniform float tempo,forza;
 uniform vec2 ritardo;
 const float tau=6.2831853;
 float metro(float h){
   return 4.65+17.35*pow(h,2.38)+3.6*pow(1.-h,18.)+.6*sin(14.*h-tempo*4.);
 }
 vec3 centro(float h){
   vec2 asse=vec2(sin(h*6.4-tempo*1.83),cos(h*5.3-tempo*1.46))*sin(3.14159*h)*2.65;
   asse+=ritardo*h*h;
   return vec3(asse.x,h*${mo.toFixed(1)},asse.y);
 }
 vec3 costola(float a,float h,float r){
   return centro(h)+vec3(cos(a),0.,sin(a))*r;
 }
`,Ut=`
 vec3 fuoco(float k){
   vec3 c=vec3(.195,.006,.003);
   if(k>.20)c=vec3(.61,.018,.002);
   if(k>.34)c=vec3(1.,.056,.002);
   if(k>.53)c=vec3(1.48,.21,.003);
   if(k>.69)c=vec3(2.,.60,.014);
   if(k>.855)c=vec3(2.85,1.42,.155);
   return c;
 }
`;function Jo(c,l){const s=new so;s.name="Tornado di fuoco",s.visible=!1,c.add(s);const m={tempo:{value:0},forza:{value:0},ritardo:{value:new So}};function S(f,r,t,a,o={}){const i=new ct({...Ko,uniforms:m,vertexShader:t,fragmentShader:a,...o});i.forceSinglePass=!0;const u=new zt(r,i);return u.frustumCulled=!1,u.name=f,u.renderOrder=10,s.add(u),u}S("Imbuto ardente",new ht(1,1,l?66:112,l?74:112),Rt+`
    varying vec3 v;
    void main(){
      float a=uv.x*tau,h=uv.y;
      float t=tempo*3.1;
      float g=a-7.*h-t;
      float piega=sin(3.*g-4.*h+.67*sin(a*5.+t))+.45*sin(6.*g+7.*h+.57*cos(t));
      float r=metro(h)*(1.+.085*piega)+.32*sin(g*11.-h*9.);
      vec3 p=costola(a,h,r);
      p.y+=smoothstep(.72,1.,h)*(1.7*piega+1.15*sin(9.*a-3.*t))-.65;
      v=vec3(a,h,piega);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,Ut+`
    uniform float tempo;varying vec3 v;
    void main(){
      float t=floor(tempo*25.)/25., h=v.y;
      float a=v.x-t*2.88-6.1*h;
      float u=h*21.-t*3.;
      float q=a+.20*sin(3.*a+u*.44)+.066*cos(7.*a-u+.8*sin(u));
      float f=sin(q*3.-u*.56)+.61*sin(q*6.+u*.56)+.32*cos(11.*q-u*1.17);
      float bruciato=.44*f+.26*sin(9.*q+u*1.4+f)+.21*sin(q*16.-u*2.2+1.3*f);
      float d=(h-.835)*7.+bruciato*.66+.16*sin(a*23.+u);
      if(d>.88)discard;
      float k=.425+.35*bruciato+.055*v.z+.2*(1.-h)+.095*cos(4.*u-q*6.+f);
      k+=.16*(1.-smoothstep(.0,.17,h))-.16*smoothstep(.70,1.,h);
      if(d>.5)k=.34;
      vec3 c=fuoco(k);
      gl_FragColor=vec4(c,0.);
      #include <colorspace_fragment>
    }`);function y(f,r){const t=new It;t.setIndex(r.index),t.setAttribute("position",r.attributes.position),t.setAttribute("uv",r.attributes.uv);const a=[];for(let o=0;o<f;o++)a.push(.61803399*o%1,(.193*o+.073*o*o)%1,(.35723*o+.437)%1,(.1463*o+.21*o*o)%1);return t.setAttribute("seme",new rt(new Float32Array(a),4)),t.instanceCount=f,t}S("Lingue in spirale",y(l?62:118,new ht(1,1,3,l?16:26)),Rt+`
    attribute vec4 seme; varying vec4 v;
    void main(){
      float s=uv.y,b=uv.x*2.-1., t=tempo;
      float piede=1.-step(.19,seme.y);
      float corona=step(.79,seme.y);
      float h0=mix(.025,.80,clamp((seme.y-.19)/.60,0.,1.));
      h0=mix(h0,.018,piede);
      h0+=.032*sin(t*3.+seme.z*31.);
      float l=.14+.25*seme.w;
      float h=clamp(h0+s*l*(1.-.72*piede)+.018*b,0.,1.);
      float ang=seme.x*tau+t*(3.25-.85*h0+seme.z*.64)+s*(1.07+seme.z*2.04);
      float ond=sin(s*7.+t*6.7+seme.y*57.)+.33*cos(s*15.-t*4.+seme.w*32.);
      ang+=ond*.10;
      float forma=pow(max(0.,sin(3.14159*pow(s,.74))),.68);
      float sp=forma*(.7+2.55*seme.z)*(.84+.21*ond);
      float r=metro(h)+.05+(.55+3.35*seme.w)*sin(s*2.2)+.55*ond;
      r+=piede*(2.+seme.w*5.)*(1.-s)+.58*b*sp;
      vec3 p=costola(ang,h,r);
      p.y+=sp*b+s*ond*1.18+corona*s*s*(4.+4.4*seme.z);
      p.y=max(.04,p.y-piede*.65);
      v=vec4(b,s,seme.z,ond);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,Ut+`
    varying vec4 v;
    void main(){
      float b=v.x,s=v.y;
      float x=b+.14*sin(16.*s+v.w*2.)+.07*sin(33.*s+5.*b);
      float d=abs(x);
      if(d>.97||s>.62&&x>.24&&x<.49&&s>.9-.23*v.w)discard;
      float k=.53+.37*v.z+.14*v.w-.26*b-.36*s;
      if(d>.8)k=.32;
      if(d<.21&&s<.72)k+=.2;
      if(v.z<.18)k=.13+.33*s;
      gl_FragColor=vec4(fuoco(k),0.);
      #include <colorspace_fragment>
    }`),S("Braci e cenere nel vento",y(l?276:720,new ht(1,1)),Rt+`
    attribute vec4 seme;varying vec3 v;
    void main(){
      float h=fract(seme.y+tempo*(.17+.18*seme.w));
      float a=seme.x*tau+tempo*(2.5+seme.z*1.5)+h*6.;
      float r=metro(h)+1.+seme.z*9.;
      vec3 p=costola(a,h,r);
      float k=sin(h*3.14159);
      float len=(.21+1.6*pow(seme.w,4.))*k;
      p+=vec3(-sin(a),.44,cos(a))*position.y*len*2.4;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=vec2(position.x*.33,position.y*.59)*k*(.55+seme.z)*forza;
      v=vec3(uv,seme.w);
      gl_Position=projectionMatrix*mv;
    }`,Ut+`
    varying vec3 v;
    void main(){
      if(abs(v.x-.5)+.78*abs(v.y-.5)>.49)discard;
      gl_FragColor=vec4(v.z<.22?vec3(.055,.016,.009):fuoco(.45+.55*v.z),0.);
      #include <colorspace_fragment>
    }`);const x=S("Luce al suolo",new ht(49,49),`
    varying vec2 v;
    void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
    varying vec2 v;
    void main(){
      float a=1.-smoothstep(.14,.96,length(v));
      gl_FragColor=vec4(1.,.17,.003,.71*a*a);
      #include <colorspace_fragment>
    }`,{depthWrite:!1,blendSrc:uo,blendDst:lo,blendDstAlpha:ft});return x.rotation.x=-Math.PI/2,x.position.y=.12,x.renderOrder=5,{gruppo:s,metti(f,r,t){m.tempo.value=f,m.forza.value=r,m.ritardo.value.set(-t.x*.34,-t.z*.34);const a=Math.max(1e-4,r),o=Math.sqrt(a);s.scale.set(o,a,o)},elimina(){for(const f of s.children)f.geometry.dispose(),f.material.dispose();s.removeFromParent()}}}const Wt=12,bt=1.15,qt=bt+Wt+1.25,ao=200,te=21,no=8,jt=[],yt=(c,l,s)=>U.smoothstep(s,c,l);function oe(c,{bassa:l,terreno:s,avversari:m=()=>jt,alDanno:S}={}){const y=Jo(c,l),x=y.gruppo.position,f=new j,r=new j,t=new j,a=()=>s?s.altezza(x.x,x.z):0;let o=-1,i=null,u=jt,p=0,b=0;function F(){o=-1,i=null,u=jt,f.set(0,0,0),y.gruppo.visible=!1}function _(h){return o>=0?!1:(o=p=b=0,x.set(0,0,24).applyQuaternion(h.quaternion).add(h.position),x.y=a(),r.copy(x),y.gruppo.visible=!0,y.metti(0,0,f),!0)}function V(){u=m();let h=null,k=ao*ao;for(const M of u){const I=(M.x-x.x)**2+(M.z-x.z)**2;if(!(I>k)){if(M===i)return;h=M,k=I}}i=h}function g(h){if(o<0||h<=0)return;if(o+=h,o>=qt){F();return}const k=yt(0,bt,o)*(1-yt(bt+Wt,qt,o));if(p-=h,p<=0&&(V(),p=.1),i?t.copy(i):t.set(r.x+Math.sin(.71*o)*7,0,r.z+Math.sin(.42*o)*6),t.sub(x),t.y=0,t.multiplyScalar(2.6).clampLength(0,te),f.lerp(t,1-Math.exp(-4.6*h)),x.addScaledVector(f,h*yt(.64,1.35,o)*k),x.y=U.lerp(x.y,a(),1-Math.exp(-18*h)),o>=bt&&o<bt+Wt&&(b-=h,b<=0)){b+=.4;for(const M of u)M.y<x.y-3||M.y>x.y+mo||(M.x-x.x)**2+(M.z-x.z)**2<no*no&&S?.(M,12)}y.metti(o,k,f)}return{evoca:_,azzera:F,aggiorna:g,pos:x,get bersaglio(){return i},get attivo(){return o>=0},get vista(){return o<0?0:yt(0,1.32,o)*(1-yt(qt-1.23,qt,o))},elimina(){F(),y.elimina()}}}const ee=`
uniform float uT;
attribute vec4 radice;
attribute vec4 verso;
#include <skinning_pars_vertex>
varying vec4 v;
varying float fase;
void main(){
  float t=floor(uT*24.)/24.;
  float seme=radice.w;
  float eta=fract(t*(.76+fract(seme*.153)*.81)+seme);
  float vita=sin(eta*3.14159);
  #include <skinbase_vertex>
  vec3 transformed=radice.xyz,objectNormal=verso.xyz;
  #include <skinning_vertex>
  #include <skinnormal_vertex>
  vec4 c=modelViewMatrix*vec4(transformed,1.);
  vec3 n=normalize(normalMatrix*objectNormal);
  float bordo=1.-smoothstep(.15,.83,abs(dot(n,normalize(c.xyz))));
  float scala=length(modelMatrix[0].xyz)*verso.w;
  float forza=.52+.48*bordo;
  float h=(.46+.76*vita)*scala*forza;
  fase=t*8.+seme*37.;
  float y=position.y;
  c.x+=h*(.41*position.x+eta*eta*.19*sin(seme*9.));
  c.y+=h*(y-.15)+scala*.61*eta*eta;
  c.xy+=n.xy*h*(.08+.22*y);
  c.z+=h*.058;
  v=vec4(position.xy,vita,bordo);
  gl_Position=projectionMatrix*c;
}`,ae=`
varying vec4 v;
varying float fase;
void main(){
  float y=v.y;
  float x=v.x+.18*sin(8.*y-fase)+.085*sin(17.*y-fase*1.36)+.18*y*cos(fase*.68);
  float d=abs(x)*1.46+pow(y,1.3)+.12*sin(y*13.-fase*.91+x*6.);
  float c=(1.-smoothstep(.05,.88,d))*smoothstep(.0,.24,y)*(1.-smoothstep(.78,.97,abs(v.x)));
  float a=c*(.21+v.w*.64);
  if(d<.58)a+=.35*v.w*smoothstep(.04,.31,y);
  if(a<.006)discard;
  vec3 col=mix(vec3(1.,.026,.001),vec3(1.46,.17,.002),smoothstep(.23,.27,c));
  col=mix(col,vec3(1.95,.58,.012),smoothstep(.48,.53,c));
  gl_FragColor=vec4(col,min(1.,a)*v.z);
  #include <colorspace_fragment>
}`;function ne(c,l,s){const m=new ct({vertexShader:ee,fragmentShader:ae,uniforms:{uT:l},transparent:!0,depthWrite:!1,blending:At,blendSrc:uo,blendDst:lo,blendSrcAlpha:$,blendDstAlpha:ft});let S=417;const y=()=>(S=Math.imul(1664525,S)+1013904223>>>0)/4294967296,x=[];for(const[f,r]of c.entries()){const t=r.geometry,a=t.index.array,{position:o,fuoco:i}=t.attributes,u=new j,p=new j,b=new j,F=[],_=[];let V=0;for(let O=0;O<a.length;O+=3){if(i.getX(a[O])>=1||i.getZ(a[O]))continue;u.fromBufferAttribute(o,a[O]),p.fromBufferAttribute(o,a[O+1]),b.fromBufferAttribute(o,a[O+2]);const D=p.sub(u).cross(b.sub(u)).length();D<.001||(V+=D,F.push(O),_.push(V))}const g=Math.floor([530,256,140,505,258,198,198][f]*(s?.43:1)),h=[],k=[],M=[],I=[];for(let O=0,D=0;O<g;O++){const N=V*(O+y())/g;for(;_[D]<N;)D++;const v=F[D];for(let A=0;A<4;A++)M.push(t.attributes.skinIndex.array[a[v]*4+A]),I.push(t.attributes.skinWeight.array[a[v]*4+A]);u.fromBufferAttribute(o,a[v]),p.fromBufferAttribute(o,a[v+1]).sub(u),b.fromBufferAttribute(o,a[v+2]).sub(u);const P=Math.sqrt(y()),e=y();u.addScaledVector(p,P*e).addScaledVector(b,P*(1-e)),p.cross(b).normalize();const q=(f===3&&u.y>746&&u.x>-173&&u.z>-92||f===4&&u.x>222&&Math.abs(u.y-624)<58||f>=5&&u.y>328&&u.y<438?24:f===2||u.y<50?39:f===3?79:61)*(.57+.82*y())*(s?1.24:1);h.push(u.x,u.y,u.z,y()*99),k.push(p.x,p.y,p.z,q)}const n=new It;n.setAttribute("position",new wt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,2,3,0]),n.setAttribute("radice",new rt(new Float32Array(h),4)),n.setAttribute("verso",new rt(new Float32Array(k),4)),n.instanceCount=g,n.setAttribute("skinIndex",new rt(new Float32Array(M),4)),n.setAttribute("skinWeight",new rt(new Float32Array(I),4));const G=new ro(n,m);G.name="Aura "+r.name,G.bind(r.skeleton,new Mt),G.renderOrder=7,G.frustumCulled=!1,r.parent.add(G),x.push(G)}return{elimina(){for(const f of x)f.geometry.dispose();m.dispose()}}}const io={transparent:!0,depthWrite:!0,depthTest:!0,side:Ot,blending:At,blendSrc:ft,blendDst:$,blendSrcAlpha:$,blendDstAlpha:$},ie=`
uniform float uT;
attribute vec3 fuoco;
#include <skinning_pars_vertex>
varying vec3 vCol,vP,vN,vV,vF;
void main(){
  #include <skinbase_vertex>
  #include <beginnormal_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec3 p=transformed;
  float t=floor(uT*18.)/18.;
  float a=fuoco.z*31.+t*7.-fuoco.y*6.;
  float presa=fuoco.y*fuoco.y;
  p.xz+=presa*vec2(sin(a)*10.+sin(a*.41)*7.5,cos(a*.94)*9.);
  p.y+=presa*(10.*sin(a*.8)+6.*cos(t*6.+p.x*.04));
  vP=p;vCol=color;vF=fuoco;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vN=normalMatrix*objectNormal;vV=-mv.xyz;
  gl_Position=projectionMatrix*mv;
}`,se=`
uniform float uT;
varying vec3 vCol,vP,vN,vV,vF;
void main(){
  vec3 N=normalize(vN);
  if(!gl_FrontFacing)N=-N;
  float vista=abs(dot(N,normalize(vV)));
  float luce=dot(N,normalize(vec3(-.44,.81,.45)));
  float bordo=1.-smoothstep(.10,.31,vista);
  float ombra=.59+.29*smoothstep(-.2,-.12,luce)+.32*smoothstep(.57,.60,luce);
  float t=floor(uT*16.)/16.;
  float vena=sin(vP.y*.044+vP.x*.032+sin(vP.z*.055-vP.y*.063+t*2.)*1.6-t*3.3);
  vec3 col=vCol*ombra;
  float caldo=smoothstep(.05,.55,vCol.r);
  col+=vec3(.11,.009,.0004)*caldo*smoothstep(.39,.42,vena);
  col+=vec3(.18,.016,.001)*(1.-smoothstep(.25,.57,vista));
  col=mix(col,vec3(1.18,.346,.019),bordo*.94);
  float fronte=vP.y*.076-t*6.+1.8*sin(vP.x*.087+vP.z*.065+sin(vP.y*.041-t*3.));
  float onda=sin(fronte)+.42*sin(fronte*1.83+vP.z*.11-t*1.6);
  col+=vec3(.46,.058,.002)*smoothstep(.75,1.22,onda)*(.16+.84*(1.-vista));
  col+=vec3(.84,.16,.003)*smoothstep(.98,1.29,onda)*(1.-smoothstep(.18,.62,vista));
  if(vF.x>.5){
    float ora=sin(uT*3.+vP.y*.018);
    if(vF.x<.9){
      col=vCol*(.9+.32*ombra);
      col+=vec3(.47,.13,.002)*smoothstep(.46,.56,vena);
      col+=vec3(.49,.18,.01)*smoothstep(.76,1.11,onda);
      col=mix(col,vec3(1.6,.59,.041),bordo);
    }else{
      col=vCol*(1.01+.16*ora+.25*smoothstep(.45,.51,vena));
      if(vF.x>1.3)col=vec3(4.,2.65,.73);
    }
  }
  gl_FragColor=vec4(col,0.);
  #include <colorspace_fragment>
}`,re=`
  attribute vec4 seme;
  uniform float uT;
  varying float vL;
  void main(){
    float vita=fract(seme.w+uT*(.24+.32*seme.y));
    float a=seme.x*6.283+sin(vita*8.+seme.w*74.)*.23;
    vec3 centro=vec3(sin(a)*(123.+80.*seme.z),seme.y*686.+vita*158.,cos(a)*(48.+72.*seme.z));
    vec4 p=modelViewMatrix*vec4(centro,1.);
    vL=sin(vita*3.14159);
    p.xy+=position.xy*vec2(1.2,3.8)*length(modelMatrix[0].xyz)*vL*(.53+seme.z);
    p.x+=position.y*sin(a)*1.8*length(modelMatrix[0].xyz)*vL;
    gl_Position=projectionMatrix*p;
  }`,ce=`
varying float vL;
void main(){
  gl_FragColor=vec4(vec3(2.,.09+vL*.53,.009),0.);
  #include <colorspace_fragment>
}`;function pe(c,{bassa:l=!1,corsa:s=!1,cammino:m=!1,terreno:S,avversari:y,alDanno:x}={}){const f={value:0},r=new ct({...io,vertexColors:!0,uniforms:{uT:f},vertexShader:ie,fragmentShader:se});r.forceSinglePass=!0;const t=Io(r,l),{gruppo:a,parti:o}=t,i=jo(t),u=ne(t.superfici,f,l);a.name="Gigante di fuoco",a.scale.setScalar(Kt);const p=Yo(t,l),b=Po(t,l),F=oe(c,{bassa:l,terreno:S,avversari:y,alDanno:x});let _=!1,V=!1,g=s||m?1:0,h=0,k=m?1:0,M=0,I=0,n=-1;const G=new It;G.setAttribute("position",new wt([0,-1,0,1,0,0,0,1,0,-1,0,0],3)),G.setIndex([0,1,2,2,3,0]);const O=[];for(let d=0;d<164;d++)O.push(.618*d%1,(.33436*d+.16527*d*d)%1,.7382*d%1,.15173*d%1);G.setAttribute("seme",new rt(new Float32Array(O),4)),G.instanceCount=l?62:164;const D=new ct({...io,uniforms:{uT:f},vertexShader:re,fragmentShader:ce});D.forceSinglePass=!0;const N=new zt(G,D);N.name="Braci",N.frustumCulled=!1,N.renderOrder=7,a.add(N);const v=new ht(540,670),P=new j,e=new j,T=new ct({transparent:!0,depthWrite:!1,uniforms:{uT:f,dx:{value:P},sx:{value:e}},vertexShader:`varying vec2 v;
      void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float uT;uniform vec3 dx,sx;
      void main(){
        vec2 p=v-dx.xy, q=v-sx.xy;
        float d=min(length(vec2(p.x,p.y*.57))+(1.-dx.z)*62.,length(vec2(q.x,q.y*.59))+(1.-sx.z)*62.);
        float calore=1.-smoothstep(16.,92.,d);
        float ombra=1.-smoothstep(20.,40.,d);
        vec3 c=mix(vec3(1.,.154,.013),vec3(.039,.003,.003),ombra);
        gl_FragColor=vec4(c,calore*(.47+.053*sin(uT*3.1+v.x*.01))+.44*ombra);
        #include <colorspace_fragment>
      }`}),q=new zt(v,T);return q.rotation.x=-Math.PI/2,q.position.y=.6,q.renderOrder=5,q.name="Riflesso sulle pietre",a.add(q),c.add(a),{gruppo:a,altezza:_o,rig:t,onda:b,turbine:F,interrompi(){n=-1,_=V=!1,p.aggiorna(-1),b.aggiorna(-1),F.azzera(),g=0,m=s=!1,i(f.value)},corri(d){s=d,m=!1},cammina(d){m=d,s=!1},leggero(){return n>=0?!1:(_=V=!1,I=U.smoothstep(g,.35,.96)*(1-U.smoothstep(k,0,1)),n=0,!0)},pesante(){return n>=0?!1:(_=!0,V=!1,n=0,!0)},speciale(){return n>=0||F.attivo?!1:(V=!0,_=!1,n=0,!0)},get attacca(){return n>=0},get distanza(){return M},aggiorna(d){if(!a.visible)return;const C=!V&&n>=0&&n<1.27&&n+d>.36?Math.min(12,Math.max(1,Math.ceil(d*120))):1;for(let w=0;w<C;w++){const z=To-n;_&&n>=0&&z>0&&z<d/C?(A(z),A(d/C-z)):A(d/C)}for(const w of t.gambe){const z=t.origine.rotation.y,B=Math.cos(z),L=Math.sin(z);(w.s>0?P:e).set(w.centro.x*B+w.centro.z*L,w.centro.x*L-w.centro.z*B-14,w.peso)}},elimina(){F.elimina(),b.elimina(),p.elimina(),t.scheletro.dispose(),u.elimina(),a.removeFromParent(),v.dispose(),T.dispose(),G.dispose(),D.dispose(),r.dispose();for(const{geo:d}of o)d.dispose()}};function A(d){const C=s||m;if(g=U.clamp(g+d*(C?1.32:-1.32),0,1),C){const L=m?1:0;k=g<=d*1.32?L:U.clamp(k+(L?1:-1)*d*1.32,0,1)}V&&n>=0&&n<Nt&&n+d>=Nt?(F.evoca(a),F.aggiorna(n+d-Nt)):F.aggiorna(d),n>=0&&(n+=d);const w=g*g*(3-2*g)*(n<0?1:V?Xo(n):_?Vo(n):Qo(n)),z=k*k*(3-2*k),B=d*w/U.lerp(po,Bo,z);h+=B,M+=B*U.lerp(xt,gt,z)*Kt,f.value+=d,n>=0&&(n>=(V?vo:_?ko:fo)&&(n=-1),V?n>=0&&Ho(t,n,i,f.value,w,h,z):_?(n>=0&&Co(t,n,i,f.value,w,h,z),b.aggiorna(n)):(n>=0&&$o(t,n,i,f.value,w,h,z,I),p.aggiorna(n))),n<0&&i(f.value,w,h,z)}}export{pe as creaGiganteFuocoFx};

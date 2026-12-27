// Живой фон: каменный барельеф замка. В картинке лежат только рельеф и тени, свет считается на лету.
function wallBg(){
 const cv=document.createElement('canvas');cv.id='wall';cv.setAttribute('aria-hidden','true');
 const g=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:WARP_GL.failIfMajorPerformanceCaveat});if(!g)return null;
 document.body.prepend(cv);
 const V='#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
 const F=`#version 300 es
precision highp float;uniform sampler2D W;uniform vec2 cv,pt;uniform vec4 map;uniform float sw,on,tm;out vec4 o;
vec3 lit(vec3 n,vec3 l,vec3 c,float ao){float d=max(dot(n,l)*.95+.05,0.);vec3 h=normalize(l+vec3(0,0,1));float s=pow(max(dot(n,h),0.),34.);return c*(d*d*d*.9+s*.6*ao);}
void main(){vec2 f=vec2(gl_FragCoord.x,cv.y-gl_FragCoord.y);vec2 p=f/cv.y;float as=cv.x/cv.y,nar=clamp(as*.75+.25,.5,1.);vec4 t=texture(W,f*map.xy+map.zw);
 vec2 q=t.rg*2.-1.;vec3 n=normalize(vec3(q.x,q.y,sqrt(max(.02,1.-dot(q,q)))));float ao=t.b*t.b;
 vec3 c=vec3(.0024,.0020,.0023)*ao;
 // тёплый свет у курсора
 vec2 d=pt-p;float r=length(d);vec3 l=normalize(vec3(d.x,-d.y,.17));c+=lit(n,l,vec3(1.,.70,.40),ao)*ao*.21*nar*exp(-r*r*9.);
 // красный свет затмения идёт по стене вместе с прокруткой
 vec2 e=vec2(sw*as,.30)-p;float R=length(e);l=normalize(vec3(e.x,-e.y,.22));c+=lit(n,l,vec3(.95,.085,.11),ao)*ao*.24*nar*nar*exp(-R*R*2.6);
 // холодный отблеск сверху
 c+=lit(n,normalize(vec3(.15,.9,.35)),vec3(.55,.68,.9),ao)*ao*.0085*(1.-p.y*.6);
 vec2 v=f/cv-.5;c*=1.-dot(v,v)*.9;c=c/(1.+c*.6);c=pow(c,vec3(1./2.2))*on;
 float z=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));o=vec4(c+(z-.5)/255.,1);}`;
 // искры: положение считает вершина, процессор не участвует
 const EV=`#version 300 es
uniform vec2 cv;uniform float tm,sc,on;out float a;float h(float x){return fract(sin(x*91.7)*43758.5);}
void main(){float i=float(gl_VertexID),s=.5+h(i+3.),y=fract(h(i)-tm*.022*s-sc*.00009*s),x=fract(h(i+9.)+.018*sin(tm*.5*s+i)+.011*sin(tm*1.3*s+i*2.)+(1.-y)*.05);
 gl_Position=vec4(x*2.-1.,1.-y*2.,0,1);gl_PointSize=(2.+4.5*h(i+5.)*h(i+6.))*cv.y/700.;a=on*smoothstep(0.,.25,y)*smoothstep(1.,.85,y)*(.45+.55*sin(tm*(2.+3.*h(i+1.))+i*4.))*.75;}`;
 const EF='#version 300 es\nprecision mediump float;in float a;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float k=exp(-d*d*5.)*a;o=vec4(vec3(1.,.42,.16)*k,0);}';
 const mk=(v,f)=>{const P=g.createProgram();for(const[k,x]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const s=g.createShader(k);g.shaderSource(s,x);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(s));g.attachShader(P,s)}g.linkProgram(P);const u={};for(let i=0;i<g.getProgramParameter(P,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(P,i).name;u[n]=g.getUniformLocation(P,n)}return{P,u}};
 let A,B,ready=false,on=0,tm=0,W=0,H=0,k=1,px=.72,py=.4,tx=.72,ty=.4,last=0,touch=matchMedia('(hover: none)').matches,dead=false,sw=.2;
 let bits=null;const load=async()=>{const r=await fetch('media/wall.webp');if(!r.ok)throw r.status;return bits=await Pack.strips(await r.blob(),240,true)};
 const init=()=>{A=mk(V,F);B=mk(EV,EF);g.bindVertexArray(g.createVertexArray());const t=g.createTexture(),p=bits;bits=null;g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1+Math.floor(Math.log2(Math.max(p.w,p.h))),g.RGB8,p.w,p.h);
  p.S.forEach((b,n)=>slice(()=>{if(!dead)g.texSubImage2D(g.TEXTURE_2D,0,0,n*p.rows,g.RGB,g.UNSIGNED_BYTE,b);b.close()}));slice(()=>{if(dead)return;g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);g.blendFunc(g.ONE,g.ONE);ready=true;W=0;kick()})};
 load().then(init).catch(e=>console.warn(e));
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false});cv.addEventListener('webglcontextrestored',()=>load().then(init).catch(()=>{}));
 const mv=e=>{if(e.pointerType==='mouse'){touch=false;tx=e.clientX/innerHeight;ty=e.clientY/innerHeight;kick()}};addEventListener('pointermove',mv,{passive:true});
 return{resize(){W=0},
  // рисуем 30 раз в секунду в покое и на каждый такт во время прокрутки
  draw(dt,y,fast){if(!ready||dead)return false;tm+=dt;last+=dt;if(on>=1&&!fast&&last<.031)return true;const D=last;last=0;
   const w=innerWidth,h=innerHeight;if(W!==w||H!==h){W=w;H=h;k=Math.min(1400/w,Math.min(devicePixelRatio||1,1.5)*.7);cv.width=Math.round(w*k);cv.height=Math.round(h*k);g.viewport(0,0,cv.width,cv.height)}
   if(touch){tx=w/h*(.5+.34*Math.sin(tm*.23));ty=.42+.2*Math.sin(tm*.31)}const s=1-Math.exp(-D*5);px+=(tx-px)*s;py+=(ty-py)*s;on=Math.min(1,on+D/.8);
   const T=Math.max(w,1100),m=1/(T*k),to=.5+.42*Math.sin(y/h*.55-1);sw+=(to-sw)*(1-Math.exp(-D*4));
   g.disable(g.BLEND);g.useProgram(A.P);g.uniform2f(A.u.cv,cv.width,cv.height);g.uniform2f(A.u.pt,px,py);g.uniform4f(A.u.map,m,m/1.5,(T-w)/2/T,(y*.35%(T*1.5))/(T*1.5));g.uniform1f(A.u.sw,sw);g.uniform1f(A.u.on,on);g.drawArrays(g.TRIANGLES,0,3);
   g.enable(g.BLEND);g.useProgram(B.P);g.uniform2f(B.u.cv,cv.width,cv.height);g.uniform1f(B.u.tm,tm);g.uniform1f(B.u.sc,y);g.uniform1f(B.u.on,on);g.drawArrays(g.POINTS,0,44);return !calm},
  stop(){dead=true;removeEventListener('pointermove',mv);cv.remove()}}
}

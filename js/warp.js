// Движение между готовыми кадрами. Два соседних кадра сдвигаются навстречу друг другу по карте движения (flow/*.webp),
// поэтому на экране одна чёткая картинка на каждый такт монитора, а не две полупрозрачные.
const FW=160,WARP_GL={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!/[?&]gl=1/.test(location.search)};
const WARP_V='#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
const WARP_F=`#version 300 es
precision highp float;uniform sampler2D A,B,M;uniform vec4 rc,ua,tile,fade;uniform vec2 px,cv;uniform float t,two,solid,al;out vec4 o;
// у шлема прозрачность лежит второй половиной кадра
vec4 S(sampler2D s,vec2 p){if(al<.5)return texture(s,p);p.y=clamp(p.y,.0012,.9988)*.5;return vec4(texture(s,p).rgb,texture(s,p+vec2(0,.5)).r);}
void main(){vec2 p=(vec2(gl_FragCoord.x,cv.y-gl_FragCoord.y)-rc.xy)/rc.zw;vec4 c=vec4(0);
 if(p.x>=0.&&p.y>=0.&&p.x<=1.&&p.y<=1.){
  if(two<.5)c=S(A,ua.xy+p*ua.zw);
  else{vec2 m=vec2(0);if(tile.z>0.){m=texture(M,(tile.xy+clamp(p,.5/vec2(${FW}.,${FW}.),1.-.5/vec2(${FW}.,${FW}.)))*tile.zw).xy/px;}
   vec2 a=p-t*m,b=p+(1.-t)*m;vec4 x=S(A,a),y=S(B,b);
   // где кадры расходятся (предмет закрыл фон), берём ближний кадр, чтобы не было призраков
   vec3 d=abs(x.rgb-y.rgb);float k=clamp((max(d.r,max(d.g,d.b))-.12)*4.,0.,1.),u=mix(t,smoothstep(.35,.65,t),k);
   vec2 ia=step(vec2(0),a)*step(a,vec2(1)),ib=step(vec2(0),b)*step(b,vec2(1));float wa=(1.-u)*(ia.x*ia.y+.001),wb=u*(ib.x*ib.y+.001);c=(x*wa+y*wb)/(wa+wb+1e-6);}
  float f=1.;if(fade.x>0.)f*=clamp(min(p.x,1.-p.x)/fade.x,0.,1.);if(fade.y>0.)f*=clamp(p.y/fade.y,0.,1.);if(fade.z>0.)f*=clamp((1.-p.y)/fade.z,0.,1.);c*=f;}
 o=solid>.5?vec4(c.rgb,1):c;}`;
class Warp{
 constructor(cv,frag=WARP_F){const g=this.g=cv.getContext('webgl2',WARP_GL);if(!g)throw 0;this.cv=cv;
  const s=(k,x)=>{const h=g.createShader(k);g.shaderSource(h,x);g.compileShader(h);return h},P=g.createProgram();
  g.attachShader(P,s(g.VERTEX_SHADER,WARP_V));g.attachShader(P,s(g.FRAGMENT_SHADER,frag));g.linkProgram(P);this.P=P;g.bindVertexArray(g.createVertexArray());this.u={};this.tx=new Map;this.n=0;
  // программа собирается в фоне; спрашиваем о ней, только когда готова или уже нужна
  const x=this.px=g.getExtension('KHR_parallel_shader_compile');if(x){const w=()=>{if(this.dead||this.set||g.isContextLost())return;g.getProgramParameter(P,x.COMPLETION_STATUS_KHR)?this.setup():setTimeout(w,40)};setTimeout(w,40)}}
 setup(){if(this.set)return;this.set=true;const g=this.g,P=this.P0??=this.P;if(!g.getProgramParameter(P,g.LINK_STATUS)&&!g.isContextLost())throw Error(g.getProgramInfoLog(P));g.useProgram(P);
  for(const n of['A','B','M','rc','ua','tile','fade','px','cv','t','two','solid','al'])this.u[n]=g.getUniformLocation(P,n);g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);g.uniform1i(this.u.M,2)}
 params(){const g=this.g;for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v)}
 // текстура кадра; старые переиспользуются, память не растёт
 tex(b,keep){let e=this.tx.get(b);const g=this.g;if(e){e.at=++this.n;return e.t}
  let old=null;if(!keep){const L=[...this.tx].filter(([,v])=>!v.keep);if(L.length>=7)old=L.reduce((a,x)=>x[1].at<a[1].at?x:a)}
  g.activeTexture(g.TEXTURE3);if(old&&old[1].w===b.width&&old[1].h===b.height){e=old[1];this.tx.delete(old[0]);g.bindTexture(g.TEXTURE_2D,e.t)}
  else{e={t:g.createTexture(),w:b.width,h:b.height,keep};g.bindTexture(g.TEXTURE_2D,e.t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,b.width,b.height);this.params()}
  g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,b);e.at=++this.n;this.tx.set(b,e);return e.t}
 // заранее отдать видеокарте один следующий кадр, чтобы он не грузился в момент показа
 warm(L){for(const b of L)if(b&&!this.tx.has(b)){this.tex(b);return true}return false}
 flow(d,w,h,tw,th){const g=this.g;this.M=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.M);g.texImage2D(g.TEXTURE_2D,0,g.RG16F,w,h,0,g.RG,g.FLOAT,d);this.params();this.tw=tw/w;this.th=th/h;this.cols=w/tw|0}
 draw({A,B,t,i,rect,fade,solid,w,h,view}){this.setup();const g=this.g,u=this.u,ta=A.t||this.tex(A.b,A.keep),tb=B&&(B.t||this.tex(B.b));g.viewport(0,0,this.cv.width,this.cv.height);
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,ta);if(B){g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tb)}
  g.uniform4f(u.rc,...rect);g.uniform1f(u.al,A.a?1:0);if(A.t)g.uniform4f(u.ua,0,0,1,1);else g.uniform4f(u.ua,A.x/A.b.width,A.y/A.b.height,A.w/A.b.width,A.h/A.b.height);g.uniform2f(u.cv,this.cv.width,this.cv.height);g.uniform2f(u.px,w,h);g.uniform1f(u.t,t);g.uniform1f(u.two,B?1:0);g.uniform1f(u.solid,solid);g.uniform4f(u.fade,...fade,0);
  this.M?g.uniform4f(u.tile,i%this.cols,i/this.cols|0,this.tw,this.th):g.uniform4f(u.tile,0,0,0,0);g.drawArrays(g.TRIANGLES,0,3)}
 free(){for(const[b,e]of this.tx)if(!e.keep){this.g.deleteTexture(e.t);this.tx.delete(b)}}
 end(){this.dead=true;this.tx.clear();this.g.getExtension('WEBGL_lose_context')?.loseContext()}
}

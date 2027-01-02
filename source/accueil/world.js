/* Le monde du fort : un seul décor WebGL2, sans bibliothèque. Chaque image peinte a sa carte de profondeur,
   la caméra avance dedans au défilement et une torche suit le curseur. */
(() => {
const V = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const F = `#version 300 es
precision highp float;
uniform sampler2D A,A2,Ad,B,Bd;uniform vec4 mA,mB,cA,cB;uniform vec2 res,P,mouse,lamp;
uniform float mixA,R,Rm,time,lampK,shade;uniform int kA,kB;uniform vec3 glow;out vec4 o;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
/* point de l'image vu en p quand la caméra avance (c.z) et se décale */
vec2 warp(sampler2D d,vec2 p,vec4 c){vec2 uv=p;for(int i=0;i<7;i++){float h=texture(d,uv).r;uv=c.xy+(p-c.xy)/(1.+c.z*(.5+h*c.w*30.))-mouse*c.w*(h-.35);}return uv;}
vec3 fx(vec3 c,vec2 uv,float h,int k){
  float l=dot(c,vec3(.3,.59,.11)),warm=smoothstep(.28,.6,c.r-c.b)*smoothstep(.45,.8,c.r),cool=smoothstep(.12,.35,min(c.b,c.r+.25)-c.g)*smoothstep(.45,.8,c.b);
  if(k==0||k==1||k==5){float fl=.75+.5*ns(vec2(time*3.2,uv.x*7.))+.2*sin(time*7.+uv.x*30.);c+=c*warm*(fl-1.)*.55;c+=c*cool*(.35*sin(time*1.3+uv.x*14.+uv.y*9.));}
  if(k==2&&h<.2){float s=ns(uv*vec2(60.,90.)+vec2(time*.5,-time*.3))*ns(uv*vec2(42.,70.)-vec2(time*.4,time*.2));c+=vec3(.55,.75,.8)*smoothstep(.42,.72,s)*.5;}
  if(k==4){vec2 g=floor(uv*vec2(260.,150.));c*=1.+warm*(.55*sin(time*(.4+h2(g)*1.6)+h2(g+3.)*6.28));}
  return c;}
vec3 look(sampler2D t,sampler2D d,vec2 s,vec4 m,vec4 c,int k,out float h,out vec2 uv){
  uv=warp(d,m.xy+s*m.zw,c);h=texture(d,uv).r;
  if(k==2&&h<.2)uv+=vec2(sin(uv.y*90.+time*1.4),cos(uv.x*80.+time*1.1))*.0009;
  if(k==5){vec2 q=(uv-c.xy)*vec2(m.w/m.z*res.x/res.y,1.);float r=length(q),a=(1.-smoothstep(.1,.19,r));float w=a*.05*sin(time*.9-r*30.);uv+=vec2(-q.y,q.x)*w;}
  return texture(t,uv).rgb;}
void main(){
  vec2 s=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res,asp=vec2(res.x/res.y,1.);
  vec2 q=(s-P)*asp;float r=length(q),an=atan(q.y,q.x);
  float e=R+(R>0.?(ns(vec2(cos(an),sin(an))*2.6+time*.7)-.5)*.07*smoothstep(0.,.25,R):0.);
  float in_=R>0.?smoothstep(e+.004,e-.004,r):0.;vec3 col;float h;vec2 uv;
  if(in_<1.){
    col=look(A,Ad,s,mA,cA,kA,h,uv);if(mixA>0.)col=mix(col,texture(A2,uv).rgb,mixA);
    col=fx(col,uv,h,kA);
    if(lampK>0.){vec2 px=vec2(.0035,.0035*res.x/res.y);float hx=texture(Ad,uv+vec2(px.x,0)).r-texture(Ad,uv-vec2(px.x,0)).r,hy=texture(Ad,uv+vec2(0,px.y)).r-texture(Ad,uv-vec2(0,px.y)).r;
      vec2 dl=(lamp-s)*asp;vec3 n=normalize(vec3(-hx*5.,-hy*5.,1.)),L=normalize(vec3(dl,.16));
      float near=exp(-dot(dl,dl)*9.);col+=(col*1.25+.035)*vec3(1.,.72,.4)*max(dot(n,L),0.)*near*lampK*smoothstep(.02,.1,h)*(.92+.08*sin(time*9.));}
  }
  if(in_>0.){float t=clamp(R/Rm,0.,1.),k=clamp(.43/max(R,.01),1.,1.85);vec2 f=(cB.xy-mB.xy)/mB.zw;f=vec2(clamp(f.x,.3,.7),clamp(f.y,.45,.55));vec2 c=mix(f,P,t),s2=c+(s-P)*k;
    vec3 b=look(B,Bd,s2,mB,cB,kB,h,uv);b=fx(b,uv,h,kB);col=mix(col,b,in_);}
  if(R>0.){float g=exp(-abs(r-e)*34.)*smoothstep(0.,.08,R);col+=glow*g*.85;}
  col*=1.-shade*smoothstep(.34,1.,s.y)*.8;col*=1.-.42*smoothstep(.16,0.,s.y);
  col+=(h2(gl_FragCoord.xy+fract(time))-.5)/255.;o=vec4(col,1);}`;
/* poussières du décor : lucioles, neige, braises, aura */
const PV = `#version 300 es
in vec4 a;uniform float time,dpr;uniform vec2 res,mouse,P;uniform int k;out float f;
void main(){vec2 s;float z=.4+a.z*1.3,t=time;f=1.;
 if(k==4){s=vec2(fract(a.x+sin(t*.3+a.w*6.28)*.03+t*.008*z),fract(a.y+t*.045*z));f=.85;}
 else if(k==3||k==1){s=vec2(fract(a.x+sin(t*.5+a.w*9.)*.03),1.-fract(a.y+t*.05*z));f=(1.-s.y*.2)*(.5+.5*sin(t*4.+a.w*40.));}
 else if(k==5){float r=fract(a.y-t*.05*z)*.75+.04,an=a.x*6.283+t*.25+r*3.;s=P+vec2(cos(an)*res.y/res.x,sin(an))*r;f=smoothstep(.79,.5,r);}
 else if(k==2){s=vec2(0.);f=0.;}
 else{s=vec2(fract(a.x+sin(t*.17*z+a.w*6.28)*.06),.35+.65*fract(a.y+cos(t*.13+a.w*5.)*.05));f=pow(.5+.5*sin(t*1.5*z+a.w*30.),3.);}
 s+=mouse*.03*z;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0,1);gl_PointSize=(k==4?3.5:5.)*z*dpr*(res.y/900./dpr*.6+.6);}`;
const PF = `#version 300 es
precision highp float;in float f;uniform vec3 c;uniform float al;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*5.)*smoothstep(1.,.7,d);o=vec4(c*g*f*al,g*f*al*.0);}`;

window.World = function (cv, SC, opt) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const mk = (v, f, names) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; names.split(' ').forEach(n => u[n] = gl.getUniformLocation(p, n)); return { p, u }; };
  const M = mk(V, F, 'A A2 Ad B Bd mA mB cA cB res P mouse lamp mixA R Rm time lampK shade kA kB glow'), D = mk(PV, PF, 'time dpr res mouse P k c al');
  const arr = (p, n, size, data) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return v; };
  const quad = arr(M.p, 'p', 2, new Float32Array([-1, -1, 3, -1, -1, 3])), N = 260, dust = arr(D.p, 'a', 4, Float32Array.from({ length: N * 4 }, Math.random));
  const tex = {};
  const load = src => tex[src] ||= (async () => { const im = new Image(); im.src = src; await im.decode(); const b = window.createImageBitmap ? await createImageBitmap(im) : im;
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    const r = tex[src] = { t, w: im.naturalWidth, h: im.naturalHeight }; b.close && b.close(); return r; })();
  const got = src => tex[src] && tex[src].t ? tex[src] : null;
  let q = Math.min(devicePixelRatio || 1, 1.75), W = 0, H = 0; const qMin = .55;
  const size = () => { W = Math.round(innerWidth * q); H = Math.round(cv.clientHeight * q); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } };
  /* cadrage : l'image couvre l'écran, son point fort reste visible */
  const frame = (sc, im) => { const sa = W / H, ia = im.w / im.h, over = sc.over || .93, sx = (sa > ia ? 1 : sa / ia) * over, sy = (sa > ia ? ia / sa : 1) * over;
    const ox = Math.min(Math.max(sc.f[0] - sx * (sc.at ? sc.at[0] : .5), 0), 1 - sx), oy = Math.min(Math.max(sc.f[1] - sy * (sc.at ? sc.at[1] : .4), 0), 1 - sy); return [ox, oy, sx, sy]; };
  const S = { a: 0, b: 1, za: 0, zb: 0, R: 0, day: 0, mouse: [0, 0], lamp: [.5, .5], lampK: 0, shade: .6, fps: 0, q, ready: false };
  const bind = (u, n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(u, n); };
  S.layers = i => SC[i].img(S.day);               /* [image, image suivante, mélange] */
  S.need = i => { const [a, b, m] = S.layers(i); return Promise.all([load(a), load(SC[i].depth()), m > 0 ? load(b) : 0]); };
  S.has = i => { const [a] = S.layers(i); return !!(got(a) && got(SC[i].depth())); };
  S.portal = i => { const im = got(S.layers(i)[0]); if (!im) return [.5, .4]; size(); const m = frame(SC[i], im), g = SC[i].gate || SC[i].f; return [(g[0] - m[0]) / m[2], (g[1] - m[1]) / m[3]]; };
  S.full = P => Math.hypot(Math.max(P[0], 1 - P[0]) * W / H, Math.max(P[1], 1 - P[1])) + .12;
  let last = 0, acc = 0, n = 0, slow = 0, good = 0;
  S.draw = (now, calm) => { size(); const dt = now - last; last = now;
    if (dt > 0 && dt < 250) { acc += dt; if (++n >= 40) { S.fps = Math.round(1000 / (acc / n)); /* le décor baisse sa finesse avant de saccader */
      if (S.fps < 48) { slow++; good = 0; if (slow > 0 && q > qMin) { q = Math.max(qMin, q * .8); slow = 0; } } else slow = 0; S.q = q; acc = n = 0; } }
    if (!S.has(S.a)) return; const [a, a2, mx] = S.layers(S.a), A = got(a), A2 = got(a2), sa = SC[S.a], m = frame(sa, A), g = sa.gate || sa.f, t = calm ? 0 : now / 1000;
    const P = S.P || [(g[0] - m[0]) / m[2], (g[1] - m[1]) / m[3]]; const open = S.R > 0 && S.has(S.b); const sb = SC[open ? S.b : S.a], Bt = open ? got(S.layers(S.b)[0]) : A;
    gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.useProgram(M.p); const u = M.u; bind(u.A, 0, A); bind(u.A2, 1, A2 || A); bind(u.Ad, 2, got(sa.depth())); bind(u.B, 3, Bt); bind(u.Bd, 4, got(sb.depth()));
    gl.uniform4fv(u.mA, m); gl.uniform4fv(u.mB, frame(sb, Bt)); gl.uniform4f(u.cA, g[0], g[1], S.za, sa.amp); const gb = sb.gate || sb.f; gl.uniform4f(u.cB, gb[0], gb[1], S.zb, sb.amp);
    gl.uniform2f(u.res, W, H); gl.uniform2fv(u.P, P); gl.uniform2fv(u.mouse, S.mouse); gl.uniform2fv(u.lamp, S.lamp); gl.uniform1f(u.mixA, A2 ? mx : 0); gl.uniform1f(u.R, open ? S.R : 0); gl.uniform1f(u.Rm, S.full(P)); gl.uniform1f(u.time, t); gl.uniform1f(u.lampK, S.lampK); gl.uniform1f(u.shade, S.shade); gl.uniform1i(u.kA, sa.k); gl.uniform1i(u.kB, sb.k); gl.uniform3fv(u.glow, sb.glow);
    gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!calm) { const half = open && S.R > S.full(P) * .5, sc = half ? sb : sa, al = open ? Math.abs(1 - 2 * Math.min(1, S.R / S.full(P))) : 1; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(D.p); const d = D.u; gl.uniform1f(d.time, t); gl.uniform1f(d.dpr, q); gl.uniform2f(d.res, W, H); gl.uniform2fv(d.mouse, S.mouse); gl.uniform2fv(d.P, half ? S.portal(S.b) : P); gl.uniform1i(d.k, sc.k); gl.uniform3fv(d.c, sc.dust(S.day)); gl.uniform1f(d.al, al); gl.bindVertexArray(dust); gl.drawArrays(gl.POINTS, 0, N); } };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); opt.lost(); });
  return S;
};
})();

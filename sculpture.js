/* Three procedural studies. All geometry, lighting and interaction are local. */
'use strict';
const createSculpture = (() => {
  const {sin, cos, PI, sqrt, hypot, abs, pow, min, max} = Math;
  const turn=2*PI, surfaces=new Map();
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>{const n=hypot(...a)||1;return a.map(v=>v/n)};
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  function path(k,t) {
    if (k===0) return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),1.04*sin(3*t)];
    if (k===1) return [2.76*sin(t),1.4*sin(2*t),1.08*cos(t)];
    const r=2.03+.28*cos(4*t);
    return [r*cos(t),r*sin(t),1.08*sin(3*t)];
  }
  // A revolving, softly rounded cross-section with a finely fluted edge.
  function shape(k,soft) {
    const key=k+':'+soft;
    if(surfaces.has(key)) return surfaces.get(key);
    const flutes=[144,110,92][k], rings=flutes*(soft?2:6), sides=soft?24:52;
    const tris=[];
    const mesh=new Float32Array((rings+1)*(sides+1)*9);
    const radii=[[.81,.61],[.85,.54],[1.03,.49]][k];
    const rounding=[.76,.55,.58][k];
    const curve=i=>path(k,i*turn/rings);
    const rounded=x=>Math.sign(x)*pow(abs(x),rounding);
    const stations=Array.from({length:58},(_,i)=>path(k,turn*i/58));
    for(let i=0;i<=rings;i++) {
      const t=turn*i/rings, p=curve(i);
      const tangent=unit(sub(curve(i+1),curve(i-1)));
      const across=unit(cross(tangent,[0,0,1]));
      const vertical=cross(tangent,across);
      const twist=[t+.28*cos(3*t),t+.92*sin(t*2),2*t+.3*sin(3*t)][k]+.41;
      const x=across.map((v,c)=>v*cos(twist)+vertical[c]*sin(twist));
      const y=across.map((v,c)=>vertical[c]*cos(twist)-v*sin(twist));
      const flute=cos(t*flutes);
      const width=1+.009*flute;
      for(let j=0;j<=sides;j++) {
        const angle=j*turn/sides;
        const a=radii[0]*rounded(cos(angle)), b=radii[1]*rounded(sin(angle));
        const off=x.map((v,c)=>v*a+y[c]*b);
        const pos=p.map((v,c)=>v+off[c]*width);
        const normal=unit(x.map((v,c)=>v*Math.sign(a)*pow(abs(a/radii[0]),2/rounding-1)/radii[0]+y[c]*Math.sign(b)*pow(abs(b/radii[1]),2/rounding-1)/radii[1]));
        // Estimate occlusion from other turns of the same ribbon.
        let occlusion=0;
        for(const point of stations) {
          const dx=point[0]-pos[0],dy=point[1]-pos[1],dz=point[2]-pos[2];
          const d2=dx*dx+dy*dy+dz*dz;
          if(d2>9) continue;
          const w=(dx*normal[0]+dy*normal[1]+dz*normal[2])/sqrt(d2+.01);
          occlusion+=max(0,w)*(1-d2/9)/(1+d2);
        }
        const q=i*(sides+1)+j;
        mesh.set(pos,q*9);mesh.set(normal,q*9+3);
        mesh.set([t*flutes,angle,min(.83,occlusion*.26)],q*9+6);
        if(i<rings&&j<sides) {
          const r=q+sides+1;
          tris.push(q,r,q+1,r,r+1,q+1);
        }
      }
    }
    const res={mesh,indices:new Uint16Array(tris),sides,rings};
    surfaces.set(key,res);
    return res;
  }
  function basis(a,b,c) {
    const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
    return [cc*ca-sc*sb*sa,sc*ca+cc*sb*sa,-cb*sa,
      -sc*cb,cc*cb,sb,cc*sa+sc*sb*ca,sc*sa-cc*sb*ca,cb*ca];
  }
  const vertex=`
    attribute vec3 aPos, aNormal, aInfo;
    uniform mat3 rot;
    uniform vec4 frame;
    varying vec3 pos, n, info;
    void main(){
      pos=rot*aPos;
      n=rot*aNormal;
      info=aInfo;
      float w=1.-pos.z*.038;
      gl_Position=vec4(pos.xy*frame.xy+frame.zw*w,-pos.z*.14,w);
    }
  `;
  // Analytic reflections from a curved sky, two studio strips and a thin rim.
  const fragment=`
    precision highp float;
    varying vec3 pos, n, info;
    uniform float style;
    float band(float z,float w){return exp(-z*z/(w*w));}
    void main(){
      vec3 V=normalize(vec3(0.,0.,26.)-pos);
      vec3 N=normalize(n);
      float side=dot(N,V);
      float rim=pow(1.-max(side,0.),3.);
      vec3 R=reflect(-V,N);
      float occl=info.z;
      float stream=info.x*.009+info.y*.5;
      float d=clamp(.45+.36*N.y+.14*N.x+.08*pos.z+.14*sin(stream*2.)-.28*occl,0.,1.);
      vec3 shadow=vec3(.023,.031,.22);
      vec3 blue=vec3(.036,.185,.99);
      vec3 sky=vec3(.17,.73,1.);
      if(style>.5) {blue=vec3(.025,.34,.83);sky=vec3(.11,.9,.96);}
      if(style>1.5) {blue=vec3(.25,.15,.84);sky=vec3(.65,.58,1.);}
      vec3 col=mix(shadow,blue,smoothstep(.08,.55,d));
      col=mix(col,sky,smoothstep(.49,.93,d));
      vec3 pearl=vec3(.94,.975,1.);
      col=mix(col,pearl,.65*smoothstep(.74,1.,d));
      float mainLight=R.y+.22*R.x+.24*R.z;
      float gleam=.84*band(mainLight-.39,.23)+.76*band(mainLight-.57,.035);
      float stripe=R.x-.37*R.y-.22*R.z;
      gleam+=.76*band(stripe+.49,.14)+.6*band(stripe+.28,.026);
      gleam+=.65*band(mainLight+.74,.11);
      float pearlTone=smoothstep(.35,.95,sin(stream*2.2+N.x*1.6+.6*pos.y));
      col=mix(col,vec3(.67,.48,1.),pearlTone*.33);
      col*=1.-.4*band(mainLight+.31,.21);
      col=mix(col,pearl,clamp(gleam,0.,1.)*.87);
      float ridge=.5+.5*cos(info.x);
      float foil=.5+.5*sin(info.x+.65);
      col*=.87+.13*ridge;
      col+=vec3(.12,.18,.26)*pow(foil,5.)*(.45+gleam);
      col=mix(col,vec3(.06,.09,.37),.24*pow(1.-ridge,6.));
      col+=vec3(.10,.15,.29)*pow(.5+.5*cos(info.y*8.),36.);
      col=mix(col,vec3(.69,.91,1.),rim*.79);
      col*=1.-.80*occl;
      col+=vec3(.1,.31,.52)*band(side,.13);
      gl_FragColor=vec4(col,1.);
    }
  `;
  function gpu(gl) {
    const program=gl.createProgram();
    const shaders=[[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]].map(([type,text])=>{
      const s=gl.createShader(type);
      gl.shaderSource(s,text);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);
      return s;
    });
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    shaders.forEach(s=>gl.deleteShader(s));
    const verts=gl.createBuffer(), indices=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,verts);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
    ['aPos','aNormal','aInfo'].forEach((name,i)=>{
      const id=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id,3,gl.FLOAT,false,36,i*12);
    });
    const uniform=key=>gl.getUniformLocation(program,key);
    const rot=uniform('rot'),frame=uniform('frame'),style=uniform('style');
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);
    let last;
    return {
      draw(obj,m,f,k){
        if(last!==obj){
          gl.bufferData(gl.ARRAY_BUFFER,obj.mesh,gl.STATIC_DRAW);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,obj.indices,gl.STATIC_DRAW);
          gl.uniform1f(style,k);
          last=obj;
        }
        gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniformMatrix3fv(rot,false,m);
        gl.uniform4fv(frame,f);
        gl.drawElements(gl.TRIANGLES,obj.indices.length,gl.UNSIGNED_SHORT,0);
      },
      dispose(){gl.deleteBuffer(verts);gl.deleteBuffer(indices);gl.deleteProgram(program)}
    };
  }
  // A depth-sorted 3D renderer for browsers that have disabled WebGL.
  function software(ctx) {
    const pts=[], faces=[];
    return {dispose(){},draw({mesh:v,rings,sides},m,f,k){
      const W=ctx.canvas.width,H=ctx.canvas.height;
      ctx.clearRect(0,0,W,H);
      faces.length=0;
      for(let idx=0;idx<v.length;idx+=9) {
        const i=idx/9, a=v[idx],b=v[idx+1],c=v[idx+2];
        const x=m[0]*a+m[3]*b+m[6]*c,y=m[1]*a+m[4]*b+m[7]*c,z=m[2]*a+m[5]*b+m[8]*c;
        const p=pts[i]||(pts[i]=[]);
        p[0]=W*.5*(1+f[2]+x*f[0]/(1-z*.038));p[1]=H*.5*(1-f[3]-y*f[1]/(1-z*.038));p[2]=z;
        for(let j=0;j<3;j++)p[j+3]=m[j]*v[idx+3]+m[j+3]*v[idx+4]+m[j+6]*v[idx+5];
        if(i<sides+1||i%(sides+1)===0||p[5]<-.19)continue;
        faces.push(i);
      }
      faces.sort((a,b)=>pts[a][2]-pts[b][2]);
      ctx.lineWidth=.88;ctx.lineJoin='round';
      for(const i of faces) {
        const a=pts[i],b=pts[i-1],c=pts[i-sides-2],d=pts[i-sides-1];
        const x=a[3],y=a[4],z=a[5], edge=pow(max(0,1-z),3);
        const u=x*z*2,vv=y*z*2,w=2*z*z-1;
        const light=vv+.22*u+.24*w, side=u-.37*vv-.22*w;
        const stripe=Math.exp(-pow((light-.39)*5,2))+Math.exp(-pow((side+.47)*7,2))+.62*Math.exp(-pow((light+.74)*8,2));
        let l=41+y*23+x*5+a[2]*8+stripe*31+edge*19+sin(v[i*9]*.009+v[i*9+1])*6-v[i*9+8]*40;
        if(Math.floor(i/(sides+1))%2)l+=12;
        const paint='hsl('+([227,205,250][k]-18*y+9*x)+' 91% '+max(9,min(97,l))+'%)';
        ctx.strokeStyle=ctx.fillStyle=paint;
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
        ctx.stroke();ctx.fill();
      }
    }};
  }
  function mount(canvas,kind,paused) {
    let engine,soft=false;
    try {
      const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
      if(gl)engine=gpu(gl);
    }catch{
      const fresh=canvas.cloneNode(false);
      canvas.replaceWith(fresh);canvas=fresh;
    }
    if(!engine){engine=software(canvas.getContext('2d'));soft=true}
    canvas.dataset.renderer=soft?'canvas3d':'webgl';
    let mesh=shape(kind,soft), distance=0, tilt=0, phase=0, hoverX=0,hoverY=0,aimX=0,aimY=0;
    let dragging=null, active=true, req=0, last=0,dirty=true,off=false;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const actions=new AbortController(), opts={signal:actions.signal};
    function draw() {
      const angle=phase;
      const m=basis([.28,-.18,.33][kind]+distance+.39*sin(angle)+hoverX,
        [-.29,.35,.12][kind]+tilt+.14*sin(angle*1.4)+hoverY,
        [.32,.42,-.33][kind]+angle*.31);
      let minX=8,minY=8,maxX=-8,maxY=-8;
      const values=mesh.mesh;
      for(let j=0;j<values.length;j+=18) {
        const a=values[j],b=values[j+1],c=values[j+2];
        const q=1/(1-.038*(a*m[2]+b*m[5]+c*m[8]));
        const x=(a*m[0]+b*m[3]+c*m[6])*q,y=(a*m[1]+b*m[4]+c*m[7])*q;
        minX=min(x,minX);maxX=max(x,maxX);minY=min(y,minY);maxY=max(y,maxY);
      }
      const aspect=canvas.width/canvas.height;
      const s=min(1.82*aspect/(maxX-minX),1.87/(maxY-minY),.36);
      engine.draw(mesh,m,[s/aspect,s,-(minX+maxX)*.5*s/aspect,-(minY+maxY)*.5*s],kind);
      dirty=false;
    }
    function tick(now) {
      req=0;
      if(off||!active||document.hidden)return;
      if(!dirty&&now-last<(soft?78:30)){schedule();return}
      const delta=last?min(65,now-last):0;
      last=now;
      if(!paused&&!dragging)phase+=delta*.00024;
      const ease=motion.matches?1:.18;
      hoverX+=(aimX-hoverX)*ease;hoverY+=(aimY-hoverY)*ease;
      draw();
      if((!paused&&!dragging)||abs(aimX-hoverX)+abs(aimY-hoverY)>.001)schedule();
    }
    function schedule(){if(!req&&!off)req=requestAnimationFrame(tick)}
    function redraw(){dirty=true;schedule()}
    function resize(){
      const size=canvas.getBoundingClientRect(),ratio=min(soft?1.4:2,devicePixelRatio||1);
      canvas.width=max(1,Math.round(size.width*ratio));canvas.height=max(1,Math.round(size.height*ratio));redraw();
    }
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(list=>{active=list[0].isIntersecting;if(active)redraw()});io.observe(canvas);
    document.addEventListener('visibilitychange',redraw,opts);
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0||dragging)return;
      dragging={id:e.pointerId,x:e.clientX,y:e.clientY};
      canvas.setPointerCapture(e.pointerId);canvas.classList.add('held');
    },opts);
    canvas.addEventListener('pointermove',e=>{
      if(dragging&&dragging.id===e.pointerId) {
        distance+=(e.clientX-dragging.x)*.011;tilt-=(e.clientY-dragging.y)*.009;
        dragging.x=e.clientX;dragging.y=e.clientY;redraw();
      }else if(e.pointerType==='mouse'&&!paused&&!motion.matches){
        aimX=(e.offsetX/canvas.clientWidth-.5)*.4;aimY=(e.offsetY/canvas.clientHeight-.5)*.3;schedule();
      }
    },opts);
    canvas.addEventListener('pointerleave',()=>{aimX=aimY=0;redraw()},opts);
    canvas.addEventListener('lostpointercapture',()=>{dragging=null;canvas.classList.remove('held');redraw()},opts);
    canvas.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
      e.preventDefault();
      if(e.key==='Home')reset();
      distance+=(e.key==='ArrowLeft'?-.22:e.key==='ArrowRight'?.22:0);
      tilt+=(e.key==='ArrowDown'?-.22:e.key==='ArrowUp'?.22:0);redraw();
    },opts);
    canvas.addEventListener('webglcontextrestored',()=>{engine=gpu(canvas.getContext('webgl'));redraw()},opts);
    function reset(){distance=tilt=phase=aimX=aimY=hoverX=hoverY=0;redraw()}
    resize();
    return {
      switchTo(index){kind=index;mesh=shape(index,soft);reset()},
      pause(value){paused=value;aimX=aimY=hoverX=hoverY=0;redraw()},
      reset,
      dispose(){off=true;cancelAnimationFrame(req);actions.abort();ro.disconnect();io.disconnect();engine.dispose()}
    };
  }
  return mount;
})();

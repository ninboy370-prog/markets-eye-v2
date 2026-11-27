/* Adapted from original Markets Eye home.js: isolated original curtain renderer. */
(()=>{'use strict';const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function initAurora(){
 let canvas=document.getElementById('aurora');if(!canvas||reduced)return;
 const section=document.querySelector('.contact-atmosphere');
 const image=new Image();image.decoding='async';image.src=new URL('case-atmosphere.webp',document.currentScript.src).href;
 let gl=null,ctx2=null,drawFrame=()=>{},active=false,raf=0,last=0,W=0,H=0,DPR=1,ready=false,auroraFrames=0,initialized=false;
 const startTime=performance.now();
 const compile=(g,type,source)=>{const sh=g.createShader(type);g.shaderSource(sh,source);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(sh));return sh};
 function initRenderer(){
  try{
   const g=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});
   if(!g)return false;gl=g;
   const vert=`#version 300 es
precision highp float;
in vec2 a;out vec2 uv;
void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
   const frag=`#version 300 es
precision highp float;
in vec2 uv;out vec4 fragColor;
uniform sampler2D art;uniform float t;uniform vec2 cover;
void main(){
  vec2 v=(uv-.5)*cover+.5;
  v.y+=(1.-cover.y)*.5;
  // Three independent vertical curtains create internal movement, not a drifting bitmap.
  float foldA=sin(v.x*15.3+t*.63+1.3*sin(v.y*5.4-t*.22));
  float foldB=sin(v.x*34.1-t*.47+.8*sin(v.y*10.2+t*.18));
  float foldC=sin(v.x*8.2+t*.29+sin(v.y*3.1+t*.16));
  vec2 movement=vec2(.016*foldA+.006*foldB+.003*foldC,
                     .005*sin(v.x*23.5-t*.26+v.y*7.2));
  vec2 sampleUV=clamp(v+movement,vec2(.004),vec2(.996));
  vec3 c=texture(art,sampleUV).rgb;
  // Luminous pulses travel through existing bright columns; dark regions stay dark.
  float streak=pow(max(0.,sin(v.x*31.+1.7*sin(v.y*5.2-t*.19)-t*.58)),3.);
  float slowGlow=.5+.5*sin(v.x*11.5-t*.32+sin(v.y*6.)*.8);
  float illumination=smoothstep(.025,.29,dot(c,vec3(.2126,.7152,.0722)));
  c*=1.+illumination*(.18*streak+.09*slowGlow+.035*foldB);
  // Preserve a completely black lower edge through the entire movement.
  c*=smoothstep(.016,.23,uv.y);
  fragColor=vec4(c,1.);
 }`;
   const program=g.createProgram();g.attachShader(program,compile(g.VERTEX_SHADER,vert));g.attachShader(program,compile(g.FRAGMENT_SHADER,frag));g.linkProgram(program);
   if(!g.getProgramParameter(program,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(program));g.useProgram(program);
   const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);
   const loc=g.getAttribLocation(program,'a');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
   const tex=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex);
   g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,image);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
   g.uniform1i(g.getUniformLocation(program,'art'),0);
   const coverLoc=g.getUniformLocation(program,'cover'),timeLoc=g.getUniformLocation(program,'t');
   drawFrame=t=>{
    const displayAspect=W/H,srcAspect=image.width/image.height;
    const coverX=displayAspect<srcAspect?displayAspect/srcAspect:1;
    const coverY=displayAspect>srcAspect?srcAspect/displayAspect:1;
    g.viewport(0,0,canvas.width,canvas.height);g.useProgram(program);
    g.uniform2f(coverLoc,coverX,coverY);g.uniform1f(timeLoc,t);
    g.drawArrays(g.TRIANGLES,0,6);
   };
   canvas.dataset.renderer='webgl2';
   canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();active=false;cancelAnimationFrame(raf);raf=0;
    canvas.classList.remove('is-ready');ready=false;
   },{once:true});
   canvas.addEventListener('webglcontextrestored',()=>{
    if(!initRenderer()&&!fallbackCanvas())return;
    resize();last=0;setActive(section.getBoundingClientRect().top<innerHeight&&section.getBoundingClientRect().bottom>0);
   },{once:true});
   return true;
  }catch(e){console.warn('Aurora WebGL unavailable; fallback:',e);gl=null;return false}
 }
 function fallbackCanvas(){
   try{
    ctx2=canvas.getContext('2d',{alpha:false});
    // A canvas cannot switch context types. If WebGL initialization failed after
    // creating its context, replace only the canvas before choosing the 2D fallback.
    if(!ctx2){const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;ctx2=canvas.getContext('2d',{alpha:false});resize()}
    if(!ctx2)return false;
   }catch(e){return false}
   canvas.dataset.renderer='canvas2d';
   drawFrame=t=>{
    ctx2.clearRect(0,0,W,H);
    const ratio=Math.max(W/image.width,H/image.height),sourceWidth=W/ratio,sourceHeight=H/ratio;
    const srcX=(image.width-sourceWidth)/2,srcY=0;
    const strips=128,stepW=W/strips,sourceStep=sourceWidth/strips;
    for(let i=0;i<strips;i++){
      const u=i/strips;
      const dx=i*stepW;
      // Inverse-map moving light curtains into a fixed output grid: no visible black gaps.
      const fold=Math.sin(u*15.3+t*.63+1.3*Math.sin(.7-t*.22))*.012;
      const secondary=Math.sin(u*34.1-t*.47+.8*Math.sin(.9+t*.18))*.005;
      const shift=(fold+secondary)*sourceWidth;
      const sx=Math.max(0,Math.min(image.width-sourceStep-2,srcX+i*sourceStep+shift));
      ctx2.drawImage(image,sx,srcY,sourceStep+1.8,sourceHeight,dx-.8,-1,stepW+1.8,H+2);
    }
    // Tiny moving light variations are composited only over already-illuminated artwork.
    ctx2.save();ctx2.globalCompositeOperation='screen';
    for(let i=0;i<15;i++){
      const x=(.5+.47*Math.sin(i*2.48+t*.21+.35*Math.sin(t*.17+i)))*W;
      const width=(3+6*(.5+.5*Math.sin(i*1.17+t*.12)));
      ctx2.fillStyle='rgba(238,43,56,.028)';
      ctx2.fillRect(x,0,width,H*.60);
    }
    ctx2.restore();
    ctx2.globalAlpha=1;
    const dark=ctx2.createLinearGradient(0,H*.76,0,H);
    dark.addColorStop(0,'rgba(0,0,0,0)');dark.addColorStop(1,'rgba(0,0,0,1)');
    ctx2.fillStyle=dark;ctx2.fillRect(0,H*.76,W,H*.24);
   };
   return true;
 }
 function resize(){const r=section.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));DPR=Math.min(devicePixelRatio||1,1.35);canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);if(ctx2)ctx2.setTransform(DPR,0,0,DPR,0,0)}
 function step(now){raf=0;if(!active||document.hidden)return;if(now-last>=41){last=now;drawFrame((now-startTime)/1000);auroraFrames++;if(auroraFrames%12===0)canvas.dataset.frameCount=String(auroraFrames);if(!ready){ready=true;canvas.classList.add('is-ready')}}raf=requestAnimationFrame(step)}
 function setActive(yes){if(!drawFrame||!image.complete||!image.naturalWidth)return;if(yes&&!document.hidden){active=true;if(!raf)raf=requestAnimationFrame(step)}else{active=false;if(raf)cancelAnimationFrame(raf);raf=0}}
 image.onload=()=>{
  if(initialized)return; initialized=true;
  resize();if(!initRenderer()&&!fallbackCanvas())return;
  if('IntersectionObserver'in window){new IntersectionObserver(es=>setActive(es[0].isIntersecting),{rootMargin:'180px 0px'}).observe(section)}else setActive(true);
  addEventListener('resize',()=>{clearTimeout(initAurora._r);initAurora._r=setTimeout(()=>{resize();if(!active)drawFrame((performance.now()-startTime)/1000)},140)},{passive:true});
  addEventListener('pageshow',()=>{if(section.getBoundingClientRect().top<innerHeight&&section.getBoundingClientRect().bottom>0)setActive(true)});
  document.addEventListener('visibilitychange',()=>requestAnimationFrame(()=>setActive(!document.hidden&&section.getBoundingClientRect().top<innerHeight&&section.getBoundingClientRect().bottom>0)));
  addEventListener('focus',()=>requestAnimationFrame(()=>setActive(!document.hidden&&section.getBoundingClientRect().top<innerHeight&&section.getBoundingClientRect().bottom>0)));
 };
 if(image.complete&&image.naturalWidth)image.onload();
}
initAurora();
})();

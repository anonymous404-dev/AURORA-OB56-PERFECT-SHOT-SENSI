(async()=>{const d=await loadData();shell('Home',`
<section class="hero hero-text">
 <div class="hero-copy">
  <div class="eyebrow">OB56 COMMUNITY AIM LAB · PLAYER EDITION</div>
  <h1>YOUR AIM.<br><span class="gradient">YOUR CONTROL.</span></h1>
  <p class="lead">Welcome to AURORA SENSI OB56 — a practical Free Fire toolkit built to help you explore device-based sensitivity starting points, compare setups and shape a HUD that feels natural to play.</p>
  <div class="actions"><a class="btn" href="generator.html">⚡ GENERATE MY SENSI</a><a class="btn secondary" href="devices.html">EXPLORE DEVICES</a></div>
  <p class="muted hero-meta">${d.profiles.length} supplied profiles · ${d.devices.brands.length} brands · ${allDevices(d).length} device entries</p>
 </div>
 <aside class="hero-console">
  <div class="console-top"><span>FIELD NOTES / 001</span><span class="live-dot">● READY</span></div>
  <div class="console-orbit"><div class="orbit-ring"></div><div class="orbit-core">A</div></div>
  <div class="console-caption">PRECISION IS A HABIT</div>
  <p>Build a repeatable setup. Train with it. Adjust with purpose.</p>
 </aside>
</section>
<section class="section">
 <div class="section-head"><div><div class="eyebrow">THE PLAYER'S TOOLKIT</div><h2>CHOOSE YOUR NEXT MOVE</h2><p class="sub">Fast, lightweight tools designed for mobile players.</p></div></div>
 <div class="grid">
  <a class="card feature-card" href="generator.html"><div class="icon">🎯</div><h3>Sensitivity Generator</h3><p>Find a dataset-based starting profile using your device, RAM and refresh preference.</p><span>OPEN TOOL ↗</span></a>
  <a class="card feature-card" href="devices.html"><div class="icon">📱</div><h3>Device Database</h3><p>Search device entries and check which specifications are confirmed or still need verification.</p><span>EXPLORE ↗</span></a>
  <a class="card feature-card" href="compare.html"><div class="icon">⚖️</div><h3>Compare Profiles</h3><p>Compare supplied sensitivity profiles side by side before choosing a starting point.</p><span>COMPARE ↗</span></a>
  <a class="card feature-card" href="hud-builder.html"><div class="icon">🕹️</div><h3>HUD Gallery & Builder</h3><p>Review the supplied two- and three-finger HUD references and arrange sample controls.</p><span>BUILD HUD ↗</span></a>
  <a class="card feature-card" href="dpi-calculator.html"><div class="icon">⌗</div><h3>DPI Utility</h3><p>Understand display density and scaling without assuming one DPI fits every phone.</p><span>OPEN UTILITY ↗</span></a>
  <a class="card feature-card" href="crosshair-guide.html"><div class="icon">✛</div><h3>Aim & Crosshair Tips</h3><p>Simple practice principles for steadier tracking and more consistent aim.</p><span>READ TIPS ↗</span></a>
 </div>
</section>
<section class="section tips-section">
 <div class="eyebrow">AURORA FIELD GUIDE</div><h2>4 SMALL HABITS. BETTER CONTROL.</h2>
 <div class="tip-grid">
  <article class="tip-card"><b>01 / TRACK</b><h3>Keep your crosshair ready</h3><p>Move with your crosshair near the level where opponents are likely to appear. Avoid starting every engagement by flicking from the floor.</p></article>
  <article class="tip-card"><b>02 / TUNE</b><h3>Make one change at a time</h3><p>Adjust one sensitivity value, test it in training, then decide whether it helped. Changing everything together makes results hard to judge.</p></article>
  <article class="tip-card"><b>03 / CONTROL</b><h3>Use a comfortable HUD</h3><p>Place buttons where your fingers can reach them naturally. Comfort and repeatability matter more than copying another player's layout.</p></article>
  <article class="tip-card"><b>04 / PRACTICE</b><h3>Build consistency first</h3><p>Practice the same movement and aim routine for a few sessions before deciding a profile is not working.</p></article>
 </div>
</section>
<section class="section">
 <div class="creator-card"><div><div class="eyebrow">CREATOR</div><h2>BUILT FOR THE COMMUNITY.</h2><p class="sub">AURORA SENSI OB56 is a free community toolkit. Use the recommendations as starting points and personalize them in-game.</p><a class="btn secondary" href="https://www.instagram.com/_n4ndhu_sudo_su/" target="_blank" rel="noopener">VISIT CREATOR ↗</a></div></div>
</section>
`);})();// AURORA NOEL splash + real-time Three.js particle reveal
const noelStyle=document.createElement('style');
noelStyle.textContent=`
#noel-cover{position:fixed;inset:0;z-index:9999;background:#050b19;color:#fff;display:grid;place-items:center;overflow:hidden}
#noel-cover .cover-art{position:absolute;inset:0;background-image:linear-gradient(180deg,rgba(2,7,20,.12),rgba(2,7,20,.78)),url('assets/winterlands-cover.webp');background-position:center;background-size:cover}
#noel-cover .cover-content{position:relative;text-align:center;padding:24px;width:min(900px,94vw)}
#noel-cover .noel-kicker{letter-spacing:.28em;font-size:clamp(11px,2vw,15px);color:#c9f3ff;text-shadow:0 0 16px #6be7ff}
#noel-cover h1{font-size:clamp(34px,8vw,84px);line-height:.95;margin:14px 0;text-transform:uppercase;font-weight:900;letter-spacing:-.04em;text-shadow:0 5px 30px #001a4c}
#noel-cover p{color:#e3f4ff;font-size:clamp(13px,2.4vw,18px);margin:16px auto 28px;max-width:560px}
#noel-enter,#noel-continue{border:1px solid rgba(206,247,255,.8);border-radius:999px;padding:15px 30px;background:linear-gradient(110deg,#0c83c8,#4dd9ed,#b9f5ff);color:#031323;font-weight:900;letter-spacing:.12em;box-shadow:0 0 35px #42d6ff66;cursor:pointer}
#noel-canvas{position:absolute;inset:0;width:100%;height:100%;display:none}
#noel-cover.particles .cover-art,#noel-cover.particles .cover-content{display:none}
#noel-cover.particles #noel-canvas{display:block}
#noel-message{position:absolute;z-index:2;bottom:8%;left:0;right:0;text-align:center;padding:0 16px}
#noel-message h2{font-size:clamp(28px,6vw,60px);margin:0;color:#fff;text-shadow:0 0 22px #8beaff;letter-spacing:.08em}
#noel-message p{margin:10px 0 22px;color:#d6f6ff}
#noel-continue{display:none}
@media(prefers-reduced-motion:reduce){#noel-cover *{animation:none!important;transition:none!important}}
`;
document.head.appendChild(noelStyle);
const cover=document.createElement('section');cover.id='noel-cover';
cover.innerHTML=`<div class="cover-art"></div><div class="cover-content"><div class="noel-kicker">AURORA SENSI OB56 PRESENTS</div><h1>WINTERLANDS<br>BEFORE DAWN</h1><p>Step into a new dawn — discover a magical winter particle universe.</p><button id="noel-enter">✦ ENTER AURORA NOEL ✦</button></div><canvas id="noel-canvas"></canvas><div id="noel-message"><h2>AURORA NOEL</h2><p>Premium Christmas Particle Experience</p><button id="noel-continue">ENTER THE TOOLKIT →</button></div>`;
document.body.appendChild(cover);const msg=cover.querySelector('#noel-message');msg.style.display='none';
cover.querySelector('#noel-enter').addEventListener('click',()=>{cover.classList.add('particles');msg.style.display='block';const btn=cover.querySelector('#noel-continue');btn.style.display='inline-block';btn.onclick=()=>cover.remove();if(!window.THREE){const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r160/three.min.js';sc.onload=runNoel;document.head.appendChild(sc);}else runNoel();});
function runNoel(){if(!window.THREE)return;const canvas=cover.querySelector('#noel-canvas'),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight);renderer.setClearColor(0x030817,1);const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.z=18;const count=innerWidth<700?3500:6500,positions=new Float32Array(count*3),colors=new Float32Array(count*3),sizes=new Float32Array(count),vel=new Float32Array(count*3);for(let i=0;i<count;i++){let tree=i<count*.62,y=Math.random()*11-5.5,radius=tree?(5.4*(1-(y+5.5)/11)):12,a=Math.random()*Math.PI*2;positions[i*3]=tree?Math.cos(a)*radius*Math.random():(Math.random()-.5)*25;positions[i*3+1]=tree?y:(Math.random()-.5)*17;positions[i*3+2]=(Math.random()-.5)*10;colors[i*3]=tree?.95:.65;colors[i*3+1]=tree?.72:.9;colors[i*3+2]=tree?.35:1;sizes[i]=tree?1.2+Math.random()*2.2:.8+Math.random()*1.5;vel[i*3]=(Math.random()-.5)*.018;vel[i*3+1]=-.015-Math.random()*.035;vel[i*3+2]=(Math.random()-.5)*.01;}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('color',new THREE.BufferAttribute(colors,3));geo.setAttribute('size',new THREE.BufferAttribute(sizes,1));const mat=new THREE.ShaderMaterial({vertexShader:`attribute float size; varying vec3 vColor; uniform float uTime; void main(){vColor=color;vec3 p=position;p.x+=sin(uTime*.4+p.y)*.12;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=size*(280./-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float glow=pow(1.-d*2.,2.);gl_FragColor=vec4(vColor,glow);}`,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,uniforms:{uTime:{value:0}}});const points=new THREE.Points(geo,mat);scene.add(points);let t=0;function frame(){requestAnimationFrame(frame);t+=.016;mat.uniforms.uTime.value=t;for(let i=0;i<count;i++){let k=i*3;positions[k]+=vel[k]+Math.sin(t+i*.01)*.001;positions[k+1]+=vel[k+1];positions[k+2]+=vel[k+2];if(positions[k+1]<-8){positions[k+1]=8;positions[k]=(Math.random()-.5)*24;}}geo.attributes.position.needsUpdate=true;points.rotation.y=Math.sin(t*.16)*.12;camera.position.x=Math.sin(t*.12)*.35;camera.lookAt(0,0,0);renderer.render(scene,camera);}frame();addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));});}

// Geometry is generated once. The vertex shader opens each petal independently.
function createGlyphRose(canvas) {
  const gl = canvas.getContext('webgl', {alpha:true, antialias:false, powerPreference:'low-power'});
  if (!gl) return null;
  const vertex = `
    attribute vec4 bud, bloom, ink;
    uniform vec4 motion; // growth, time, yaw, pitch
    uniform vec3 view;
    uniform float scatter;
    varying vec3 color;
    varying vec2 cell;
    varying float visibility;
    void main(){
      float f=motion.x, t=motion.y, seed=ink.w;
      float growth=smoothstep(bud.w,bud.w+0.075,f);
      float open=smoothstep(bloom.w,bloom.w+0.31,f);
      vec3 p=mix(bud.xyz,bloom.xyz,open);

      float dust=step(1.5,bloom.w);
      float flight=(1.-growth)*.62;
      float a=seed*348.2+t*.35;
      p+=flight*vec3(cos(a)*.24,.36*seed,sin(a)*.24);
      if(dust>0.){
        float age=fract(t*.12+seed*32.);
        p.x+=.19*sin(seed*145.+age*4.);
        p.y+=age*.48;
        growth*=sin(age*3.14159)*.8;
      }
      if(scatter>0.){
        if(dust>0.){
          growth*=1.-smoothstep(.0,.55,scatter);
        }else if(bloom.w>.5){
          // The opening time is shared by all points on a petal. Keep them
          // together through the first turn, then loosen the individual glyphs.
          float layer=clamp((bloom.w-.56)/.14,0.,1.);
          float phase=bloom.w*591.;
          float start=.36*layer+.065*(1.+sin(phase));
          float age=clamp((scatter-start)/.55,0.,1.);
          float lift=age*age*(3.-2.*age);
          float turn=lift*(1.5+.55*sin(phase));
          mat2 spin=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          vec2 outward=normalize(p.xz+vec2(.0001));
          vec2 wind=vec2(cos(phase),sin(phase));
          p.xz=spin*(p.xz+lift*(outward*.34+wind*.61));
          p.y+=sin(age*3.14159)*(.08+.21*cos(phase))-age*age*1.56;
          float release=smoothstep(.29,.94,age);
          p+=release*vec3(.58*cos(a),.74*(seed-.5),.54*sin(a));
          growth*=1.-smoothstep(.34+.23*seed,.81+.19*seed,age);
        }else{
          // Dissolve the calyx, leaves and stem from the top down.
          float age=smoothstep(.56-.49*bud.w,1.-.36*bud.w,scatter);
          p+=age*vec3(.36*cos(a),.34*seed,.28*sin(a));
          growth*=1.-age;
        }
      }
      p.x+=.022*sin(t*.76)*smoothstep(-1.4,.5,p.y);
      float yaw=motion.z,pitch=motion.w;
      vec3 q=vec3(cos(yaw)*p.x+sin(yaw)*p.z,p.y,cos(yaw)*p.z-sin(yaw)*p.x);
      vec2 xy=vec2(q.x,q.y*cos(pitch)-q.z*sin(pitch));
      float depth=q.y*sin(pitch)+q.z*cos(pitch);
      xy.y+=.105;
      gl_Position=vec4(xy*view.xy,-depth*.45,1.);
      gl_PointSize=max(1.,view.z*(.75+seed*.43)*(.85+.15*growth));
      float light=clamp(.92-.30*q.x+.13*q.z,.62,1.18);
      color=ink.rgb*light*(.86+.24*seed+.055*sin(a+t));
      visibility=growth;
      cell=vec2(mod(floor(seed*64.),8.),floor(seed*8.));
      if(growth<.015) gl_Position.x=4.;
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 color;
    varying vec2 cell;
    varying float visibility;
    uniform sampler2D atlas;
    void main(){
      float mark=texture2D(atlas,(cell+gl_PointCoord)/8.).a;
      vec2 xy=gl_PointCoord-.5;
      float haze=max(0.,1.-4.*dot(xy,xy));
      float opacity=visibility*(mark*.96+haze*.35);
      if(opacity<.057)discard;
      gl_FragColor=vec4(color*opacity,opacity);
    }`;
  const program=gl.createProgram();
  for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(kind);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return null;
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
  gl.useProgram(program);
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=256;
  const ctx=atlas.getContext('2d');
  ctx.font='bold 27px monospace';
  ctx.textAlign='center';
  ctx.fillStyle='#fff';
  const glyphs='01{}+*%#abcdef3456789@=-';
  for(let i=0;i<64;i++)ctx.fillText(glyphs[i%glyphs.length],16+32*(i%8),25+32*(i>>3));
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);

  const {sin,cos,pow,PI}=Math;
  let seed=414;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  const compact = canvas.clientWidth < 370;
  let data=new Float32Array((compact ? 75000 : 145000)*12);
  let size=0;
  function point(p,start,color,end=p,opening=0){
    if (size === data.length) {
      const larger = new Float32Array(data.length * 2);
      larger.set(data);
      data = larger;
    }
    for(let i=0;i<3;i++){
      data[size+i]=p[i];
      data[size+i+4]=end[i];
      data[size+i+8]=color[i];
    }
    data[size+3]=start;
    data[size+7]=opening;
    data[size+11]=random();
    size+=12;
  }
  const green=l=>[.19*l,.93*l,.64*l];
  const pink=l=>[1.19*l,.04*l+.42*l*l,.54*l+.30*l*l];
  const stem=y=>-.08*sin(-y*2.4);
  for(let i=0;i<175;i++){
    const u=i/174, y=-1.41+u*1.52;
    for(let j=0;j<14;j++){
      const a=j*PI/7+u*.9;
      point([stem(y)+.034*cos(a),y,.035*sin(a)],.245*u,green(.14+.46*pow(sin(a*.5),6)));
    }
  }
  // Folded blades with a midrib, arched spine and tapered tip.
  for(const [base,dir,len,z,light,start] of [
    [-.79,-1,.91,.12,1,.20],[-.43,1,.84,-.18,.55,.24],[-1.07,1,.46,.36,.92,.28]
  ]){
    for(let i=0;i<=72;i++)for(let j=-18;j<=18;j++){
      const u=i/72,v=j/18, w=pow(sin(PI*u),.87)*len*.37;
      const y=base+len*(.33*sin(PI*u)-.32*u*u);
      const rib=j===0?.35:0;
      point([stem(base)+dir*len*u,y+w*(v*.79-.42*Math.abs(v)),z*u+w*v],
        start+u*.13,green(light*(.25+.52*(1-v*v)+rib+.1*sin(i*.8-4*Math.abs(v)))));
    }
  }
  for(let k=0;k<7;k++)for(let i=0;i<42;i++)for(let j=-5;j<=5;j++){
    const u=i/42, a=k*2*PI/7+.39*j/5*(1-u);
    point([.34*u*cos(a),-.01+.13*u*u,.34*u*sin(a)],.36+u*.06,green(.42-.25*u));
  }
  // Outside to inside: count, lip radius, crown height, angular span, roll.
  const layers=[
    [5,1.04,.575,.97,.155],[5,.875,.80,.94,.122],[4,.73,.97,1.1,.102],
    [4,.57,1.06,1.14,.068],[4,.423,1.09,1.14,.063],[3,.28,1.115,1.33,.043],
    [3,.165,1.085,1.38,.024],[2,.084,1.08,1.8,.012]
  ];
  layers.forEach(([count,radius,height,span,roll],layer)=>{
    for(let k=0;k<count;k++){
      const az=2*PI*k/count+layer*2.39+.15;
      const density=compact ? .68 : 1;
      const rows=Math.ceil((33+radius*31)*density),cols=Math.ceil((14+radius*91)*density);
      const opening=.56+layer*.017+random()*.018;
      const variation=.045*sin(az*3+layer);
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
        const u=(i+.36*random())/(rows+.36),v=2*(j+.4*random())/(cols+.4)-1;
        const a=az+span*v*(.74+.26*u)+.35*(1-u);
        const rim=pow(u,7), curve=sin(PI*u*.5);
        const r=radius*(.075+.78*curve+.145*rim+v*.106-.21*v*v-.16*pow(Math.abs(v),8))*(.68+.32*u);
        const y=.03+(height+variation)*curve-.14*v*v*u+v*.166*u
          -roll*rim+.021*sin(6*v+az)*u*u+.005*sin(13*v+az)*rim;
        const closedR=(.095+.29*pow(sin(PI*u),.74))*(1-layer*.103)*(1+.16*v);
        const closedY=.045+u*(1.06-.14*v*v+.06*v+variation);
        const bud=[closedR*cos(a),closedY,closedR*sin(a)];
        const target=[r*cos(a),y,r*sin(a)];
        const l=(.10+.17*curve+.57*pow(u,5)+.34*pow(u,16))*
          (1-.4*v*v)*(1.03+.12*cos(az))*(1-.033*layer);
        point(bud,.405+.15*u+.029*random(),pink(l),target,opening);
      }
    }
  });
  for(let i=0;i<85;i++){
    const a=random()*2*PI,r=.8+random()*.44;
    point([cos(a)*r,random()*.94-.22,sin(a)*r],.78+random()*.12,pink(.88),[0,0,0],2);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,size),gl.STATIC_DRAW);
  ['bud','bloom','ink'].forEach((name,i)=>{
    const index=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index,4,gl.FLOAT,false,48,i*16);
  });
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const motion=gl.getUniformLocation(program,'motion'),view=gl.getUniformLocation(program,'view');
  const scatterLocation=gl.getUniformLocation(program,'scatter');
  const count=size/12;
  return {count,draw(f,t,yaw,pitch,scatter=0){
    const w=canvas.width,h=canvas.height,unit=Math.min(w/2.35,h/2.83);
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(scatterLocation,scatter);
    gl.uniform4f(motion,f,t,yaw,pitch);
    gl.uniform3f(view,2*unit/w,2*unit/h,unit*(compact ? .047 : .033));
    gl.drawArrays(gl.POINTS,0,count);
  }};
}

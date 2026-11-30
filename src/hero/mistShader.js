import { MIST_REST_START } from '../config.js';

export const VERTEX_SHADER_SOURCE = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

const FRAGMENT_TEMPLATE = `#version 300 es
#define OCT __OCT__
precision highp float;
uniform vec2 R;
uniform float T;
uniform float S;
out vec4 O;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<OCT;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
void main(){
vec2 uv=gl_FragCoord.xy/R; uv.y=1.-uv.y; vec2 p=vec2(uv.x*R.x/R.y,uv.y); float t=T*.04;
vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
float d=fbm(p*1.8+w*1.6+vec2(t*1.5,-t*.9));
float low=smoothstep(MIST_REST_START,1.02,uv.y+(d-.5)*.36);
float band=smoothstep(.35,.7,d)*smoothstep(.45,.7,uv.y)*(1.-smoothstep(.8,1.,uv.y))*.30;
float rest=clamp(low*.92+band,0.,1.);
float front=1.05-S*.85;
float rise=smoothstep(front-.02,front+.28,uv.y+(d-.5)*.5);
float a=clamp(max(rest,max(rise*.96,S*(.25+.45*d))),0.,1.);
vec3 c=mix(vec3(.80,.90,.91),vec3(.99,1.,1.),clamp(d*1.2,0.,1.));
c=mix(c,vec3(.957,.984,.984),smoothstep(.88,1.,uv.y));
O=vec4(c*a,a);
}`;

export function buildMistFragmentShader(octaves = 4) {
  const safeRestStart = Number(MIST_REST_START).toFixed(2);
  return FRAGMENT_TEMPLATE.replace('__OCT__', String(octaves)).replace(
    'MIST_REST_START',
    safeRestStart
  );
}

export function createMistProgram(gl, octaves = 4) {
  const compile = (type, src) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fs = compile(gl.FRAGMENT_SHADER, buildMistFragmentShader(octaves));
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  const vao = gl.createVertexArray();

  return {
    program: prog,
    vao,
    uR: gl.getUniformLocation(prog, 'R'),
    uT: gl.getUniformLocation(prog, 'T'),
    uS: gl.getUniformLocation(prog, 'S'),
    dispose() {
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    },
  };
}

/* empty css                       */import{r as R}from"./index.RH_Wq4ov.js";var p={exports:{}},l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T;function P(){if(T)return l;T=1;var f=Symbol.for("react.transitional.element"),m=Symbol.for("react.fragment");function c(d,o,r){var e=null;if(r!==void 0&&(e=""+r),o.key!==void 0&&(e=""+o.key),"key"in o){r={};for(var s in o)s!=="key"&&(r[s]=o[s])}else r=o;return o=r.ref,{$$typeof:f,type:d,key:e,ref:o!==void 0?o:null,props:r}}return l.Fragment=m,l.jsx=c,l.jsxs=c,l}var h;function C(){return h||(h=1,p.exports=P()),p.exports}var u=C();const E={none:"backdrop-blur-none",sm:"backdrop-blur-sm",md:"backdrop-blur-md",lg:"backdrop-blur-lg",xl:"backdrop-blur-xl","2xl":"backdrop-blur-2xl","3xl":"backdrop-blur-3xl"},y=`
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`,k=`
  precision mediump float;

  uniform vec2 iResolution;
  uniform float iTime;
  uniform vec3 uColor;

  #define SPIN_ROTATION -2.0
  #define SPIN_SPEED 7.0
  #define OFFSET vec2(0.0)
  #define COLOUR_1 vec4(uColor.rgb, 1.0)
  #define COLOUR_2 vec4(0.0, 0.42, 0.706, 1.0)
  #define COLOUR_3 vec4(0.086, 0.137, 0.145, 1.0)
  #define CONTRAST 3.5
  #define LIGTHING 0.4
  #define SPIN_AMOUNT 0.25
  #define PIXEL_FILTER 745.0
  #define SPIN_EASE 1.0
  #define PI 3.14159265359
  #define IS_ROTATE false

  vec4 effect(vec2 screenSize, vec2 screen_coords) {
      float pixel_size = length(screenSize.xy) / PIXEL_FILTER;
      vec2 uv = (floor(screen_coords.xy*(1./pixel_size))*pixel_size - 0.5*screenSize.xy)/length(screenSize.xy) - OFFSET;
      float uv_len = length(uv);

      float speed = (SPIN_ROTATION*SPIN_EASE*0.2);
      if(IS_ROTATE){
         speed = iTime * speed;
      }
      speed += 302.2;

      float new_pixel_angle = atan(uv.y, uv.x) + speed - SPIN_EASE*20.*(1.*SPIN_AMOUNT*uv_len + (1. - 1.*SPIN_AMOUNT));
      vec2 mid = (screenSize.xy/length(screenSize.xy))/2.;
      uv = (vec2((uv_len * cos(new_pixel_angle) + mid.x), (uv_len * sin(new_pixel_angle) + mid.y)) - mid);

      uv *= 30.;
      speed = iTime*(SPIN_SPEED);
      vec2 uv2 = vec2(uv.x+uv.y);

      for(int i=0; i < 5; i++) {
          uv2 += sin(max(uv.x, uv.y)) + uv;
          uv  += 0.5*vec2(cos(5.1123314 + 0.353*uv2.y + speed*0.131121),sin(uv2.x - 0.113*speed));
          uv  -= 1.0*cos(uv.x + uv.y) - 1.0*sin(uv.x*0.711 - uv.y);
      }

      float contrast_mod = (0.25*CONTRAST + 0.5*SPIN_AMOUNT + 1.2);
      float paint_res = min(2., max(0.,length(uv)*(0.035)*contrast_mod));
      float c1p = max(0.,1. - contrast_mod*abs(1.-paint_res));
      float c2p = max(0.,1. - contrast_mod*abs(paint_res));
      float c3p = 1. - min(1., c1p + c2p);
      float light = (LIGTHING - 0.2)*max(c1p*5. - 4., 0.) + LIGTHING*max(c2p*5. - 4., 0.);

      return (0.3/CONTRAST)*COLOUR_1 + (1. - 0.3/CONTRAST)*(COLOUR_1*c1p + COLOUR_2*c2p + vec4(c3p*COLOUR_3.rgb, c3p*COLOUR_1.a)) + light;
  }

  void mainImage(out vec4 fragColor, in vec2 fragCoord) {
      vec2 uv = fragCoord/iResolution.xy;
      fragColor = effect(iResolution.xy, uv * iResolution.xy);
  }

  void main() {
      mainImage(gl_FragColor, gl_FragCoord.xy);
  }
`;function U({backdropBlurAmount:f="none",className:m="",color:c="#DE443B"}){const d=R.useRef(null);R.useEffect(()=>{const r=d.current;if(!r)return;const e=r.getContext("webgl");if(!e){console.error("WebGL not supported");return}const s=(a,t)=>{const i=e.createShader(a);return i?(e.shaderSource(i,t),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(console.error("Shader compilation error:",e.getShaderInfoLog(i)),e.deleteShader(i),null)):null},x=s(e.VERTEX_SHADER,y),_=s(e.FRAGMENT_SHADER,k);if(!x||!_)return;const n=e.createProgram();if(!n)return;if(e.attachShader(n,x),e.attachShader(n,_),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){console.error("Program linking error:",e.getProgramInfoLog(n));return}e.useProgram(n);const A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const S=e.getAttribLocation(n,"a_position");e.enableVertexAttribArray(S),e.vertexAttribPointer(S,2,e.FLOAT,!1,0,0);const I=e.getUniformLocation(n,"iResolution"),O=e.getUniformLocation(n,"iTime"),b=e.getUniformLocation(n,"uColor"),L=a=>{const t=parseInt(a.replace("#",""),16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}};let N=Date.now();const g=()=>{const a=r.clientWidth,t=r.clientHeight;r.width=a,r.height=t,e.viewport(0,0,a,t);const i=(Date.now()-N)/1e3;e.uniform2f(I,a,t),e.uniform1f(O,i);const v=L(c);e.uniform3f(b,v.r,v.g,v.b),e.drawArrays(e.TRIANGLES,0,6),requestAnimationFrame(g)};g()},[c]);const o=E[f]||E.sm;return u.jsxs("div",{className:`container-fondo w-full max-w-screen h-full overflow-hidden ${m}`,children:[u.jsx("canvas",{ref:d,className:"container-fondo absolute inset-0 w-full max-w-screen h-full overflow-hidden",style:{display:"block"}}),u.jsx("div",{className:`absolute inset-0 ${o}`})]})}const j=()=>u.jsx("div",{className:"background-effect",children:u.jsx(U,{})});export{j as Background};

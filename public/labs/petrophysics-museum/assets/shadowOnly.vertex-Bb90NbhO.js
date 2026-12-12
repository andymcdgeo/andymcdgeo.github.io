import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Co as t,Do as n,Eo as r,Fd as i,Gs as a,Hd as o,Hs as s,Id as c,Jd as l,Ks as u,Md as d,Nd as f,Oo as p,Pd as m,So as h,To as g,Vd as _,Vs as v,Xd as y,Yd as b,_o as x,ac as S,bo as C,go as w,ho as T,ic as E,ig as D,jd as O,ko as k,mo as A,nc as j,qd as M,rc as N,rg as P,wo as F,xo as I}from"./index-BT12T_OK.js";var L,R,z,B;e((()=>{D(),y(),l(),_(),a(),v(),S(),r(),k(),w(),A(),i(),m(),d(),N(),C(),g(),h(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<__decl__sceneVertex>
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;vPositionW=vec3(worldPos);
#ifdef NORMAL
vNormalW=normalize(vec3(finalWorld*vec4(normal,0.0)));
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,P.ShadersStore[L]||(P.ShadersStore[L]=R),z=[b,M,o,u,s,E,n,p,x,T,c,f,O,j,I,F,t];for(let e of z)P.IncludesShadersStore[e.name]||(P.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};
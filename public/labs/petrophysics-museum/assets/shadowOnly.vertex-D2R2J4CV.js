import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Ad as t,As as n,Cd as r,Fs as i,Gs as a,Id as o,Js as s,Ks as c,Ld as l,Ps as u,Rd as d,Sd as f,Td as p,Xh as m,Yh as h,_o as g,ao as _,bd as v,do as y,fo as b,go as x,ho as S,io as C,jd as w,js as T,lo as E,mo as D,oo as O,po as k,qs as A,ro as j,uo as M,vo as N,wd as P,xd as F,zd as I}from"./index-D57ALl6p.js";var L,R,z,B;e((()=>{m(),I(),l(),t(),u(),n(),s(),S(),N(),_(),j(),P(),r(),F(),c(),E(),D(),y(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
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
`,h.ShadersStore[L]||(h.ShadersStore[L]=R),z=[d,o,w,i,T,A,x,g,O,C,p,f,v,a,M,k,b];for(let e of z)h.IncludesShadersStore[e.name]||(h.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};
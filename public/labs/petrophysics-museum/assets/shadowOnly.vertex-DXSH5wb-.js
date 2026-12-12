import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bd as t,Cd as n,Dd as r,Ed as i,Hd as a,Js as o,Ls as s,Nd as c,Ns as l,Od as u,Pd as d,Ps as f,Rs as p,Td as m,Vd as h,Xh as g,Xs as _,Yh as v,Ys as y,Zs as b,_o as x,bo as S,co as C,fo as w,go as T,ho as E,lo as D,mo as O,oo as k,po as A,so as j,vo as M,wd as N,xo as P,yo as F,zd as I}from"./index-DlsAC4-3.js";var L,R,z,B;e((()=>{g(),a(),t(),c(),s(),l(),b(),M(),P(),C(),k(),r(),i(),N(),y(),w(),x(),O(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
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
`,v.ShadersStore[L]||(v.ShadersStore[L]=R),z=[h,I,d,p,f,_,F,S,D,j,u,m,n,o,A,T,E];for(let e of z)v.IncludesShadersStore[e.name]||(v.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};
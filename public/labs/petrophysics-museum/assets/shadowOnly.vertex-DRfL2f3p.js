import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bd as t,Cd as n,Ed as r,Fs as i,Is as a,Js as o,Ks as s,Ld as c,Md as l,Ms as u,Rd as d,Sd as f,Td as p,Xh as m,Ys as h,Zh as g,_o as _,ao as v,do as y,fo as b,go as x,ho as S,io as C,jd as w,js as T,mo as E,oo as D,po as O,qs as k,so as A,uo as j,vo as M,wd as N,xd as P,yo as F,zd as I}from"./index-xB5mHXd-.js";var L,R,z,B;e((()=>{g(),t(),d(),w(),i(),T(),h(),x(),F(),D(),C(),p(),N(),f(),k(),j(),S(),b(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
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
`,m.ShadersStore[L]||(m.ShadersStore[L]=R),z=[I,c,l,a,u,o,_,M,A,v,r,n,P,s,y,E,O];for(let e of z)m.IncludesShadersStore[e.name]||(m.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};
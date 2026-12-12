import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$s as t,Ad as n,Bs as r,Co as i,Dd as a,Ed as o,Fd as s,Fs as c,Hd as l,Id as u,Is as d,Od as f,Qh as p,Qs as m,So as h,Td as g,Ud as _,Vd as v,Wd as y,Xs as b,Zh as x,Zs as S,_o as C,bo as w,co as T,do as E,go as D,ho as O,kd as k,lo as A,mo as j,uo as M,vo as N,xo as P,yo as F,zs as I}from"./index-BBj7cYF4.js";var L,R,z,B;e((()=>{p(),y(),l(),s(),I(),c(),t(),w(),i(),M(),T(),k(),f(),o(),S(),j(),F(),D(),L=`shadowOnlyVertexShader`,R=`precision highp float;attribute vec3 position;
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
`,x.ShadersStore[L]||(x.ShadersStore[L]=R),z=[_,v,u,r,d,m,P,h,E,A,n,a,g,b,O,N,C];for(let e of z)x.IncludesShadersStore[e.name]||(x.IncludesShadersStore[e.name]=e.shader);B={name:L,shader:R}}))();export{B as shadowOnlyVertexShader};
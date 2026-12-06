import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Ad as t,Cd as n,Gs as r,Id as i,Js as a,Ks as o,Ld as s,Rd as c,Sd as l,Td as u,Xh as d,Yh as f,_o as p,ao as m,bd as h,do as g,fo as _,go as v,ho as y,io as b,jd as x,lo as S,mo as C,oo as w,po as T,qs as E,ro as D,uo as O,vo as k,wd as A,xd as j,zd as M}from"./index-D57ALl6p.js";var N,P,F,I;e((()=>{d(),M(),s(),t(),a(),y(),k(),m(),D(),A(),n(),j(),o(),S(),C(),g(),N=`normalVertexShader`,P=`precision highp float;attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
uniform mat4 view;uniform mat4 viewProjection;
#ifdef DIFFUSE
varying vec2 vDiffuseUV;uniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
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
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
#ifdef DIFFUSE
if (vDiffuseInfos.x==0.)
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv,1.0,0.0));}
else
{vDiffuseUV=vec2(diffuseMatrix*vec4(uv2,1.0,0.0));}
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
`,f.ShadersStore[N]||(f.ShadersStore[N]=P),F=[c,i,x,E,v,p,w,b,u,l,h,r,O,T,_];for(let e of F)f.IncludesShadersStore[e.name]||(f.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as normalVertexShader};
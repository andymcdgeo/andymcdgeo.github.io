import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Do as t,Eo as n,Fd as r,Gs as i,Hd as a,Hs as o,Id as s,Ks as c,Oo as l,To as u,Vd as d,Vs as f,ac as p,bo as m,ic as h,ig as g,ko as _,nc as v,rc as y,rg as b,wo as x,xo as S}from"./index-BDbN6DbD.js";var C,w,T,E;e((()=>{g(),d(),i(),f(),n(),_(),p(),r(),u(),y(),m(),C=`gridVertexShader`,w=`precision highp float;attribute vec3 position;attribute vec3 normal;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#include<instancesDeclaration>
#include<__decl__sceneVertex>
varying vec3 vPosition;varying vec3 vNormal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
varying vec3 vWorldPos;
#endif
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#ifdef OPACITY
varying vec2 vOpacityUV;uniform mat4 opacityMatrix;uniform vec2 vOpacityInfos;
#endif
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
vec4 worldPos=finalWorld*vec4(position,1.0);
#include<fogVertex>
vec4 cameraSpacePosition=view*worldPos;gl_Position=projection*cameraSpacePosition;
#ifdef OPACITY
#ifndef UV1
vec2 uv=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2=vec2(0.,0.);
#endif
if (vOpacityInfos.x==0.)
{vOpacityUV=vec2(opacityMatrix*vec4(uv,1.0,0.0));}
else
{vOpacityUV=vec2(opacityMatrix*vec4(uv2,1.0,0.0));}
#endif 
#include<clipPlaneVertex>
#include<logDepthVertex>
vPosition=position;vNormal=normal;
#if defined(HORIZON_FADE) || defined(BELOW_LINE_COLOR) || defined(ORIGIN_MARKER)
vWorldPos=worldPos.xyz;
#endif
#define CUSTOM_VERTEX_MAIN_END
}`,b.ShadersStore[C]||(b.ShadersStore[C]=w),T=[a,c,o,t,l,h,s,x,v,S];for(let e of T)b.IncludesShadersStore[e.name]||(b.IncludesShadersStore[e.name]=e.shader);E={name:C,shader:w}}))();export{E as gridVertexShader};
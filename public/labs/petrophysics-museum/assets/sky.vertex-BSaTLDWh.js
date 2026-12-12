import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Do as t,Eo as n,Oo as r,To as i,ac as a,bo as o,ic as s,ig as c,ko as l,nc as u,rc as d,rg as f,wo as p,xo as m}from"./index-DUwvUTuj.js";var h,g,_,v;e((()=>{c(),n(),a(),l(),d(),o(),i(),h=`skyVertexShader`,g=`precision highp float;attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
uniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;
#ifdef POINTSIZE
uniform float pointSize;
#endif
varying vec3 vPositionW;
#ifdef VERTEXCOLOR
varying vec4 vColor;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
gl_Position=viewProjection*world*vec4(position,1.0);vec4 worldPos=world*vec4(position,1.0);vPositionW=vec3(worldPos);
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vColor=color;
#endif
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,f.ShadersStore[h]||(f.ShadersStore[h]=g),_=[t,s,r,u,m,p];for(let e of _)f.IncludesShadersStore[e.name]||(f.IncludesShadersStore[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShader};
import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Js as t,Xh as n,Xs as r,Yh as i,Ys as a,Zs as o,_o as s,bo as c,fo as l,go as u,po as d,vo as f,xo as p,yo as m}from"./index-DlsAC4-3.js";var h,g,_,v;e((()=>{n(),f(),o(),p(),a(),l(),s(),h=`skyVertexShader`,g=`precision highp float;attribute vec3 position;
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
`,i.ShadersStore[h]||(i.ShadersStore[h]=g),_=[m,r,c,t,d,u];for(let e of _)i.IncludesShadersStore[e.name]||(i.IncludesShadersStore[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShader};
import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Gs as t,Js as n,Ks as r,Xh as i,Yh as a,_o as o,go as s,ho as c,lo as l,mo as u,po as d,qs as f,uo as p,vo as m}from"./index-D57ALl6p.js";var h,g,_,v;e((()=>{i(),c(),n(),m(),r(),l(),u(),h=`skyVertexShader`,g=`precision highp float;attribute vec3 position;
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
`,a.ShadersStore[h]||(a.ShadersStore[h]=g),_=[s,f,o,t,p,d];for(let e of _)a.IncludesShadersStore[e.name]||(a.IncludesShadersStore[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShader};
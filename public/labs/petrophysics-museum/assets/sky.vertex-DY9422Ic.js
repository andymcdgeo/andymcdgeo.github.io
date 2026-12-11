import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Js as t,Ks as n,Xh as r,Ys as i,Zh as a,_o as o,do as s,go as c,ho as l,mo as u,qs as d,uo as f,vo as p,yo as m}from"./index-xB5mHXd-.js";var h,g,_,v;e((()=>{a(),c(),i(),m(),d(),f(),l(),h=`skyVertexShader`,g=`precision highp float;attribute vec3 position;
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
`,r.ShadersStore[h]||(r.ShadersStore[h]=g),_=[o,t,p,n,s,u];for(let e of _)r.IncludesShadersStore[e.name]||(r.IncludesShadersStore[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShader};
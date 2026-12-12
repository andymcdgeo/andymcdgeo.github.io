import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$s as t,Co as n,Qh as r,Qs as i,So as a,Xs as o,Zh as s,Zs as c,bo as l,ho as u,mo as d,vo as f,xo as p,yo as m}from"./index-BBj7cYF4.js";var h,g,_,v;e((()=>{r(),l(),t(),n(),c(),d(),m(),h=`skyVertexShader`,g=`precision highp float;attribute vec3 position;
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
`,s.ShadersStore[h]||(s.ShadersStore[h]=g),_=[p,i,a,o,u,f];for(let e of _)s.IncludesShadersStore[e.name]||(s.IncludesShadersStore[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShader};
import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$o as t,Jo as n,Js as r,Qo as i,Xs as a,Yo as o,Ys as s,Zs as c,as as l,es as u,ig as d,is as f,rg as p,ts as m}from"./index-DUwvUTuj.js";var h,g,_,v;e((()=>{d(),u(),c(),l(),s(),n(),t(),h=`skyVertexShader`,g=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
uniform world: mat4x4f;uniform view: mat4x4f;uniform viewProjection: mat4x4f;
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<logDepthDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=uniforms.viewProjection*uniforms.world* vec4f(vertexInputs.position,1.0);var worldPos: vec4f=uniforms.world* vec4f(vertexInputs.position,1.0);vertexOutputs.vPositionW= worldPos.xyz;
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#ifdef VERTEXCOLOR
vertexOutputs.vColor=vertexInputs.color;
#endif
#define CUSTOM_VERTEX_MAIN_END
}
`,p.ShadersStoreWGSL[h]||(p.ShadersStoreWGSL[h]=g),_=[m,a,f,r,o,i];for(let e of _)p.IncludesShadersStoreWGSL[e.name]||(p.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};
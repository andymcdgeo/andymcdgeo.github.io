import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bs as t,Ho as n,Jo as r,Lo as i,Ls as a,Ro as o,Rs as s,Uo as c,Vo as l,Wo as u,Xh as d,Yh as f,qo as p,zs as m}from"./index-BkFtZ2jy.js";var h,g,_,v;e((()=>{d(),c(),t(),r(),s(),i(),n(),h=`skyVertexShader`,g=`attribute position: vec3f;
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
`,f.ShadersStoreWGSL[h]||(f.ShadersStoreWGSL[h]=g),_=[u,m,p,a,o,l];for(let e of _)f.IncludesShadersStoreWGSL[e.name]||(f.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};
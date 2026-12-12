import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$o as t,Gs as n,Ho as r,Hs as i,Jo as a,Ko as o,Qh as s,Qo as c,Uo as l,Us as u,Ws as d,Yo as f,Zh as p,qo as m}from"./index-BBj7cYF4.js";var h,g,_,v;e((()=>{s(),a(),n(),t(),u(),r(),m(),h=`skyVertexShader`,g=`attribute position: vec3f;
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
`,p.ShadersStoreWGSL[h]||(p.ShadersStoreWGSL[h]=g),_=[f,d,c,i,l,o];for(let e of _)p.IncludesShadersStoreWGSL[e.name]||(p.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};
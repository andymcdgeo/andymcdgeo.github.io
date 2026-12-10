import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bs as t,Go as n,Ho as r,Jo as i,Ro as a,Rs as o,Uo as s,Vs as c,Wo as l,Xh as u,Yo as d,Zh as f,zo as p,zs as m}from"./index-Bv4nS186.js";var h,g,_,v;e((()=>{f(),l(),c(),d(),m(),a(),s(),h=`skyVertexShader`,g=`attribute position: vec3f;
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
`,u.ShadersStoreWGSL[h]||(u.ShadersStoreWGSL[h]=g),_=[n,t,i,o,p,r];for(let e of _)u.IncludesShadersStoreWGSL[e.name]||(u.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};
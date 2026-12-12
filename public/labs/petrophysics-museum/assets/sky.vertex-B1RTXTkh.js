import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bo as t,Bs as n,Go as r,Hs as i,Ko as a,Us as o,Vo as s,Vs as c,Wo as l,Xh as u,Xo as d,Yh as f,Zo as p,qo as m}from"./index-DlsAC4-3.js";var h,g,_,v;e((()=>{u(),a(),o(),p(),c(),t(),r(),h=`skyVertexShader`,g=`attribute position: vec3f;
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
`,f.ShadersStoreWGSL[h]||(f.ShadersStoreWGSL[h]=g),_=[m,i,d,n,s,l];for(let e of _)f.IncludesShadersStoreWGSL[e.name]||(f.IncludesShadersStoreWGSL[e.name]=e.shader);v={name:h,shader:g}}))();export{v as skyVertexShaderWGSL};
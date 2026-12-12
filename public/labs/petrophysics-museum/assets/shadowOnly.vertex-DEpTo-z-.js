import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Bo as t,Bs as n,Go as r,Ho as i,Hs as a,Jo as o,Ko as s,Uo as c,Us as l,Vo as u,Vs as d,Wo as f,Xh as p,Xo as m,Yh as h,Yo as g,Zo as _,_d as v,ad as y,bd as b,dd as x,fd as S,id as C,nd as w,od as T,oi as E,ou as D,qo as O,rd as k,si as A,su as j,td as M,vd as N,yd as P}from"./index-DlsAC4-3.js";var F,I,L,R;e((()=>{p(),b(),N(),x(),D(),l(),s(),_(),E(),o(),y(),C(),w(),d(),t(),r(),i(),F=`shadowOnlyVertexShader`,I=`attribute position: vec3f;
#ifdef NORMAL
attribute normal: vec3f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<sceneUboDeclaration>
#ifdef POINTSIZE
uniform pointSize: f32;
#endif
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#ifdef VERTEXCOLOR
varying vColor: vec4f;
#endif
#include<clipPlaneVertexDeclaration>
#include<logDepthDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=scene.viewProjection*worldPos;vertexOutputs.vPositionW= worldPos.xyz;
#ifdef NORMAL
vertexOutputs.vNormalW=normalize(( finalWorld* vec4f(vertexInputs.normal,0.0)).xyz);
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#define CUSTOM_VERTEX_MAIN_END
}
`,h.ShadersStoreWGSL[F]||(h.ShadersStoreWGSL[F]=I),L=[P,v,S,j,a,O,m,A,g,T,k,M,n,u,f,c];for(let e of L)h.IncludesShadersStoreWGSL[e.name]||(h.IncludesShadersStoreWGSL[e.name]=e.shader);R={name:F,shader:I}}))();export{R as shadowOnlyVertexShaderWGSL};
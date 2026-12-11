import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$u as t,Bo as n,Bs as r,Go as i,Ho as a,Jo as o,Ko as s,Ro as c,Rs as l,Uo as u,Vo as d,Vs as f,Wo as p,Xh as m,Yo as h,Zh as g,_d as _,ai as v,au as y,ed as b,gd as x,hd as S,id as C,ii as w,iu as T,ld as E,nd as D,qo as O,rd as k,td as A,ud as j,vd as M,zo as N,zs as P}from"./index-xB5mHXd-.js";var F,I,L,R;e((()=>{g(),M(),x(),E(),T(),f(),p(),h(),w(),s(),k(),D(),b(),P(),c(),u(),n(),F=`shadowOnlyVertexShader`,I=`attribute position: vec3f;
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
`,m.ShadersStoreWGSL[F]||(m.ShadersStoreWGSL[F]=I),L=[_,S,j,y,r,i,o,v,O,C,A,t,l,N,a,d];for(let e of L)m.IncludesShadersStoreWGSL[e.name]||(m.IncludesShadersStoreWGSL[e.name]=e.shader);R={name:F,shader:I}}))();export{R as shadowOnlyVertexShaderWGSL};
import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$o as t,Dd as n,Ed as r,Jo as i,Js as a,Od as o,Qo as s,Td as c,Xo as l,Xs as u,Yo as d,Ys as f,Zo as p,Zs as m,as as h,bd as g,dd as _,es as v,fd as y,hi as b,hu as x,ig as S,is as C,ld as w,md as T,mi as E,mu as D,ns as O,pd as k,rg as A,rs as j,ts as M,ud as N,yd as P}from"./index-BDbN6DbD.js";var F,I,L,R;e((()=>{S(),o(),r(),P(),D(),m(),v(),h(),E(),O(),k(),y(),N(),f(),i(),t(),l(),F=`shadowOnlyVertexShader`,I=`attribute position: vec3f;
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
`,A.ShadersStoreWGSL[F]||(A.ShadersStoreWGSL[F]=I),L=[n,c,g,x,u,M,C,b,j,T,_,w,a,d,s,p];for(let e of L)A.IncludesShadersStoreWGSL[e.name]||(A.IncludesShadersStoreWGSL[e.name]=e.shader);R={name:F,shader:I}}))();export{R as shadowOnlyVertexShaderWGSL};
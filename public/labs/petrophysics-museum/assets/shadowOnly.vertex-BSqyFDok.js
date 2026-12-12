import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$o as t,Go as n,Gs as r,Ho as i,Hs as a,Jo as o,Ko as s,Qh as c,Qo as l,Sd as u,Uo as d,Us as f,Wo as p,Ws as m,Xo as h,Yo as g,Zh as _,Zo as v,ad as y,bd as b,cd as x,ci as S,cu as C,id as w,li as T,lu as E,md as D,od as O,pd as k,qo as A,rd as j,sd as M,xd as N,yd as P}from"./index-BBj7cYF4.js";var F,I,L,R;e((()=>{c(),u(),b(),k(),C(),r(),o(),t(),S(),h(),M(),O(),w(),f(),i(),A(),p(),F=`shadowOnlyVertexShader`,I=`attribute position: vec3f;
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
`,_.ShadersStoreWGSL[F]||(_.ShadersStoreWGSL[F]=I),L=[N,P,D,E,m,g,l,T,v,x,y,j,a,d,s,n];for(let e of L)_.IncludesShadersStoreWGSL[e.name]||(_.IncludesShadersStoreWGSL[e.name]=e.shader);R={name:F,shader:I}}))();export{R as shadowOnlyVertexShaderWGSL};
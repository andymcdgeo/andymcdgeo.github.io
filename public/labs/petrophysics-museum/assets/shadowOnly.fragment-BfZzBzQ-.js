import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Ao as t,Do as n,Eo as r,Fo as i,Io as a,Jo as o,Js as s,Ks as c,Lo as l,Oo as u,Po as d,Qh as f,Ro as p,To as m,Yo as h,Ys as g,Zh as _,cu as v,fu as y,jo as b,ko as x,lu as S,pu as C,qs as w,wo as T,zo as E}from"./index-BBj7cYF4.js";var D,O,k,A;e((()=>{f(),v(),C(),p(),a(),d(),g(),o(),b(),w(),u(),r(),m(),D=`shadowOnlyPixelShader`,O=`#include<sceneUboDeclaration>
uniform alpha: f32;uniform shadowColor: vec3f;
#define ADDITIONAL_UBO_DECLARATION
varying vPositionW: vec3f;
#ifdef NORMAL
varying vNormalW: vec3f;
#endif
#include<helperFunctions>
#include<lightUboDeclaration>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying vViewDepth: f32;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);
#ifdef NORMAL
var normalW: vec3f=normalize(fragmentInputs.vNormalW);
#else
var normalW: vec3f= vec3f(1.0,1.0,1.0);
#endif
var diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;var shadow: f32=1.;var glossiness: f32=0.;var aggShadow: f32=0.;var numLights: f32=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
var color: vec4f= vec4f(uniforms.shadowColor,(1.0-clamp(shadow,0.,1.))*uniforms.alpha);
#include<logDepthFragment>
#include<fogFragment>
fragmentOutputs.color=color;
#define CUSTOM_FRAGMENT_MAIN_END
}
`,_.ShadersStoreWGSL[D]||(_.ShadersStoreWGSL[D]=O),k=[S,y,E,l,i,s,h,t,c,x,n,T];for(let e of k)_.IncludesShadersStoreWGSL[e.name]||(_.IncludesShadersStoreWGSL[e.name]=e.shader);A={name:D,shader:O}}))();export{A as shadowOnlyPixelShaderWGSL};
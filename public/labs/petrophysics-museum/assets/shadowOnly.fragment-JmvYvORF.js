import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$a as t,Fs as n,Is as r,Ja as i,Qa as a,Qh as o,Xa as s,Ya as c,Za as l,Zh as u,_a as d,ac as f,ao as p,bo as m,co as h,do as g,ec as _,eo as v,ic as y,io as b,lo as x,nc as S,oi as C,oo as w,rc as T,si as E,so as D,tc as O,to as k,uo as A,va as j,xo as M}from"./index-BBj7cYF4.js";var N,P,F,I;e((()=>{o(),d(),n(),f(),A(),h(),w(),b(),T(),m(),k(),O(),a(),s(),c(),E(),N=`shadowOnlyPixelShader`,P=`precision highp float;
#include<__decl__sceneFragment>
uniform float alpha;uniform vec3 shadowColor;
#define ADDITIONAL_FRAGMENT_DECLARATION
varying vec3 vPositionW;
#ifdef NORMAL
varying vec3 vNormalW;
#endif
#include<helperFunctions>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<lightsFragmentFunctions>
#include<shadowsFragmentFunctions>
#include<clipPlaneFragmentDeclaration>
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=vec3(1.0,1.0,1.0);
#endif
vec3 diffuseBase=vec3(0.,0.,0.);lightingInfo info;float shadow=1.;float glossiness=0.;float aggShadow=0.;float numLights=0.;
#include<lightFragment>[0..1]
#define CUSTOM_FRAGMENT_BEFORE_LIGHT_COMPOSITION
vec4 color=vec4(shadowColor,(1.0-clamp(shadow,0.,1.))*alpha);
#include<logDepthFragment>
#include<fogFragment>
gl_FragColor=color;
#include<imageProcessingCompatibility>
#define CUSTOM_FRAGMENT_MAIN_END
}`,u.ShadersStore[N]||(u.ShadersStore[N]=P),F=[j,r,y,g,x,D,p,S,M,v,_,t,l,i,C];for(let e of F)u.IncludesShadersStore[e.name]||(u.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};
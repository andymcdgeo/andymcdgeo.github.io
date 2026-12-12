import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$a as t,$s as n,Ja as r,Ka as i,Ns as a,Ps as o,Qa as s,Qs as c,Xa as l,Xh as u,Ya as d,Yh as f,Za as p,ai as m,ao as h,co as g,ec as _,ga as v,ha as y,ii as b,io as x,lo as S,nc as C,no as w,oo as T,qa as E,rc as D,ro as O,so as k,tc as A,vo as j,yo as M}from"./index-DlsAC4-3.js";var N,P,F,I;e((()=>{u(),y(),a(),D(),g(),T(),x(),w(),A(),j(),t(),n(),l(),r(),E(),m(),N=`shadowOnlyPixelShader`,P=`precision highp float;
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
}`,f.ShadersStore[N]||(f.ShadersStore[N]=P),F=[v,o,C,S,k,h,O,_,M,s,c,p,d,i,b];for(let e of F)f.IncludesShadersStore[e.name]||(f.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};
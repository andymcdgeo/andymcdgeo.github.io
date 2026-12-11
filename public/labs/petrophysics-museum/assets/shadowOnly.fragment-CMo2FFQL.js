import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$s as t,Ga as n,Ja as r,Ka as i,Ms as a,Qs as o,Wa as s,Xa as c,Xh as l,Xs as u,Ya as d,Za as f,Zh as p,Zs as m,_o as h,ao as g,ec as _,eo as v,go as y,io as b,js as x,ma as S,ni as C,no as w,oo as T,pa as E,qa as D,ri as O,ro as k,so as A,tc as j,to as M}from"./index-D6YVUtcn.js";var N,P,F,I;e((()=>{p(),E(),x(),j(),T(),b(),w(),v(),t(),y(),f(),m(),r(),i(),n(),O(),N=`shadowOnlyPixelShader`,P=`precision highp float;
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
}`,l.ShadersStore[N]||(l.ShadersStore[N]=P),F=[S,a,_,A,g,k,M,o,h,c,u,d,D,s,C];for(let e of F)l.IncludesShadersStore[e.name]||(l.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};
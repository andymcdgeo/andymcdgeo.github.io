import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Ca as t,Do as n,Eo as r,Hs as i,Vs as a,_o as o,ao as s,cc as c,dc as l,do as u,eo as d,fi as f,fo as p,go as m,ho as h,ig as g,io as _,lc as v,mo as y,no as b,oc as x,oo as S,pi as C,po as w,rg as T,ro as E,sc as D,so as O,to as k,uc as A,uo as j,wa as M}from"./index-BT12T_OK.js";var N,P,F,I;e((()=>{g(),t(),a(),l(),m(),y(),p(),j(),v(),r(),O(),D(),_(),b(),k(),C(),N=`shadowOnlyPixelShader`,P=`precision highp float;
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
}`,T.ShadersStore[N]||(T.ShadersStore[N]=P),F=[M,i,A,o,h,w,u,c,n,S,x,s,E,d,f];for(let e of F)T.IncludesShadersStore[e.name]||(T.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};
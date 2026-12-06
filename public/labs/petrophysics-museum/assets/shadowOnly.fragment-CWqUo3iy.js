import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{$a as t,$s as n,As as r,Ga as i,Ja as a,Ka as o,Qs as s,Ua as c,Wa as l,Xa as u,Xh as d,Xs as f,Ya as p,Yh as m,Ys as h,Zs as g,ao as _,ec as v,eo as y,fa as b,go as x,ho as S,io as C,js as w,ni as T,no as E,oo as D,pa as O,qa as k,ro as A,ti as j,to as M}from"./index-D57ALl6p.js";var N,P,F,I;e((()=>{d(),b(),r(),v(),_(),A(),M(),t(),s(),S(),u(),f(),k(),i(),l(),T(),N=`shadowOnlyPixelShader`,P=`precision highp float;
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
}`,m.ShadersStore[N]||(m.ShadersStore[N]=P),F=[O,w,n,D,C,E,y,g,x,p,h,a,o,c,j];for(let e of F)m.IncludesShadersStore[e.name]||(m.IncludesShadersStore[e.name]=e.shader);I={name:N,shader:P}}))();export{I as shadowOnlyPixelShader};
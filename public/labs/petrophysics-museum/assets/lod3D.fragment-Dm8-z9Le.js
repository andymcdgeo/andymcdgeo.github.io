import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{dc as t,ig as n,rg as r,uc as i}from"./index-BDbN6DbD.js";var a,o,s,c;e((()=>{n(),t(),a=`lod3DPixelShader`,o=`precision highp float;precision highp sampler3D;
#ifndef USE_EXACT_SRGB_CONVERSIONS
#define USE_EXACT_SRGB_CONVERSIONS
#endif
#include<helperFunctions>
varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma; 
void main(void)
{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));} else if (gamma==2) {gl_FragColor.rgb=toGammaSpaceExact(gl_FragColor.rgb);}}
`,r.ShadersStore[a]||(r.ShadersStore[a]=o),s=[i];for(let e of s)r.IncludesShadersStore[e.name]||(r.IncludesShadersStore[e.name]=e.shader);c={name:a,shader:o}}))();export{c as lod3DPixelShader};
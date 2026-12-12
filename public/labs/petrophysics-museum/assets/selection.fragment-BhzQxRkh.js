import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{cc as t,ig as n,lc as r,oc as i,rg as a,sc as o}from"./index-DUwvUTuj.js";var s,c,l,u;e((()=>{n(),r(),o(),s=`selectionPixelShader`,c=`#ifdef INSTANCES
flat varying float vSelectionId;
#else
uniform float selectionId;
#endif
#ifdef STORE_CAMERASPACE_Z
varying float vViewPosZ;
#else
varying float vDepthMetric;
#endif
#ifdef ALPHATEST
varying vec2 vUV;uniform sampler2D diffuseSampler;
#endif
#include<clipPlaneFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#ifdef ALPHATEST
if (texture2D(diffuseSampler,vUV).a<0.4)
discard;
#endif
#ifdef INSTANCES
float id=vSelectionId;
#else
float id=selectionId;
#endif
#ifdef STORE_CAMERASPACE_Z
gl_FragColor=vec4(id,vViewPosZ,0.0,1.0);
#else
gl_FragColor=vec4(id,vDepthMetric,0.0,1.0);
#endif
#define CUSTOM_FRAGMENT_MAIN_END
}
`,a.ShadersStore[s]||(a.ShadersStore[s]=c),l=[t,i];for(let e of l)a.IncludesShadersStore[e.name]||(a.IncludesShadersStore[e.name]=e.shader);u={name:s,shader:c}}))();export{u as selectionPixelShader};
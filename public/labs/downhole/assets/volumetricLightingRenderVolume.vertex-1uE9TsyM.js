import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Xh as t,Yh as n,au as r,iu as i,ou as a,ru as o}from"./index-BkFtZ2jy.js";var s,c,l,u;e((()=>{t(),o(),r(),s=`volumetricLightingRenderVolumeVertexShader`,c=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute position : vec3f;varying vWorldPos: vec4f;@vertex
fn main(input : VertexInputs)->FragmentInputs {let worldPos=mesh.world*vec4f(vertexInputs.position,1.0);vertexOutputs.vWorldPos=worldPos;vertexOutputs.position=scene.viewProjection*worldPos;}
`,n.ShadersStoreWGSL[s]||(n.ShadersStoreWGSL[s]=c),l=[i,a];for(let e of l)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);u={name:s,shader:c}}))();export{u as volumetricLightingRenderVolumeVertexShaderWGSL};
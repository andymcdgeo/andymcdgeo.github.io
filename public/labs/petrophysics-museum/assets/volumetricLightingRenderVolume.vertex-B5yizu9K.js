import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{_u as t,gu as n,hu as r,ig as i,mu as a,rg as o}from"./index-DUwvUTuj.js";var s,c,l,u;e((()=>{i(),a(),n(),s=`volumetricLightingRenderVolumeVertexShader`,c=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute position : vec3f;varying vWorldPos: vec4f;@vertex
fn main(input : VertexInputs)->FragmentInputs {let worldPos=mesh.world*vec4f(vertexInputs.position,1.0);vertexOutputs.vWorldPos=worldPos;vertexOutputs.position=scene.viewProjection*worldPos;}
`,o.ShadersStoreWGSL[s]||(o.ShadersStoreWGSL[s]=c),l=[r,t];for(let e of l)o.IncludesShadersStoreWGSL[e.name]||(o.IncludesShadersStoreWGSL[e.name]=e.shader);u={name:s,shader:c}}))();export{u as volumetricLightingRenderVolumeVertexShaderWGSL};
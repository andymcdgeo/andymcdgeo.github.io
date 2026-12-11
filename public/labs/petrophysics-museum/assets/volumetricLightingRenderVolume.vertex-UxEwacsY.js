import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Xh as t,Zh as n,au as r,iu as i,ou as a,su as o}from"./index-xB5mHXd-.js";var s,c,l,u;e((()=>{n(),i(),a(),s=`volumetricLightingRenderVolumeVertexShader`,c=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute position : vec3f;varying vWorldPos: vec4f;@vertex
fn main(input : VertexInputs)->FragmentInputs {let worldPos=mesh.world*vec4f(vertexInputs.position,1.0);vertexOutputs.vWorldPos=worldPos;vertexOutputs.position=scene.viewProjection*worldPos;}
`,t.ShadersStoreWGSL[s]||(t.ShadersStoreWGSL[s]=c),l=[r,o];for(let e of l)t.IncludesShadersStoreWGSL[e.name]||(t.IncludesShadersStoreWGSL[e.name]=e.shader);u={name:s,shader:c}}))();export{u as volumetricLightingRenderVolumeVertexShaderWGSL};
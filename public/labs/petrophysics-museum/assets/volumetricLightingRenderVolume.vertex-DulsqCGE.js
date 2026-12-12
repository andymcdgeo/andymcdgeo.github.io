import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Qh as t,Zh as n,cu as r,du as i,lu as a,uu as o}from"./index-BBj7cYF4.js";var s,c,l,u;e((()=>{t(),r(),o(),s=`volumetricLightingRenderVolumeVertexShader`,c=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute position : vec3f;varying vWorldPos: vec4f;@vertex
fn main(input : VertexInputs)->FragmentInputs {let worldPos=mesh.world*vec4f(vertexInputs.position,1.0);vertexOutputs.vWorldPos=worldPos;vertexOutputs.position=scene.viewProjection*worldPos;}
`,n.ShadersStoreWGSL[s]||(n.ShadersStoreWGSL[s]=c),l=[a,i];for(let e of l)n.IncludesShadersStoreWGSL[e.name]||(n.IncludesShadersStoreWGSL[e.name]=e.shader);u={name:s,shader:c}}))();export{u as volumetricLightingRenderVolumeVertexShaderWGSL};
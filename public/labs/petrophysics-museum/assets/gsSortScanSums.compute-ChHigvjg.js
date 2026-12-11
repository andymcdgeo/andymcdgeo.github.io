import{n as e}from"./rolldown-runtime-DoHqwKmD.js";import{Xh as t,Zh as n}from"./index-xB5mHXd-.js";var r,i,a;e((()=>{n(),r=`gsSortScanSumsComputeShader`,i=`struct GsSortPassParams {count : u32,
numBlocks : u32,
shift : u32,
chunkCount : u32,}
@group(0) @binding(0) var<storage,read> params : GsSortPassParams;@group(0) @binding(1) var<storage,read_write> chunkSums : array<u32>;var<workgroup> sums : array<u32,256>;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u) {let t=lid.x;let v=select(0u,chunkSums[t],t<params.chunkCount);sums[t]=v;workgroupBarrier();for (var off=1u; off<256u; off=off<<1u) {var add=0u;if (t>=off) {add=sums[t-off];}
workgroupBarrier();sums[t]+=add;workgroupBarrier();}
if (t<params.chunkCount) {chunkSums[t]=sums[t]-v;}}
`,t.ShadersStoreWGSL[r]||(t.ShadersStoreWGSL[r]=i),a={name:r,shader:i}}))();export{a as gsSortScanSumsComputeShaderWGSL};
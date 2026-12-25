export type Domain = {name:string;category:string;score:number|null;source:"Demo"|"User";};
export const exampleDomains:Domain[]=[{name:"SampleCognition.ai",category:"Artificial Intelligence",score:93,source:"Demo"},{name:"SampleQuantum.ai",category:"Quantum Computing",score:91,source:"Demo"},{name:"SampleBrand.com",category:"Brandable",score:87,source:"Demo"},{name:"SampleBio.si",category:"Life Sciences",score:84,source:"Demo"},{name:"SampleAgent.ai",category:"Agentic AI",score:82,source:"Demo"}];
export const normalizeDomain=(value:string)=>value.trim().toLowerCase();
export const isDomain=(value:string)=>/^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value);
export const DEMO_NOTICE="Preview mode: data, scores and AI responses are demonstrations only. No live domain availability, transaction pricing, authentication, or AI API is connected.";

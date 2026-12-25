"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEMO_NOTICE,exampleDomains,isDomain,normalizeDomain,type Domain} from "@/lib/data";

const key="gen-domains-demo-v1";
type Store={portfolio:Domain[];watchlist:string[];agentTlds:string;agentTerms:string;};
const initial:Store={portfolio:[],watchlist:[],agentTlds:".ai, .com, .si",agentTerms:"Single words, AI technology, brandable names"};
const heading:Record<string,[string,string]>={
chat:["Gen Chat","Research domains using your dedicated intelligence workspace."],
hunter:["Gen Hunter","Find and shortlist opportunities from the demonstration dataset."],
valuation:["Gen Value","Review a domain using a structured investment analysis framework."],
trends:["Gen Trends","Explore emerging technologies and domain naming themes."],
portfolio:["Gen Portfolio","Organize your personal domain inventory."],
watchlist:["Watchlist","Keep track of names worth researching."],
agents:["Gen Agents","Configure your future automated discovery strategy."],
billing:["Subscription","Manage your planned Gen membership."],
settings:["Settings","Customize your local preview workspace."]};
const label=(name:string)=> <label className="muted" style={{display:"block",marginBottom:7,fontSize:13}}>{name}</label>;
export function WorkspaceModule({section}:{section:string}){
const [store,setStore]=useState<Store>(initial);
const [loaded,setLoaded]=useState(false);
const [message,setMessage]=useState("");
const [domain,setDomain]=useState("");
const [checked,setChecked]=useState("");
const [filter,setFilter]=useState("All");
const [question,setQuestion]=useState("");
const [chat,setChat]=useState<{question:string;response:string}[]>([]);
const [lang,setLang]=useState("English");
useEffect(()=>{try{const saved=localStorage.getItem(key);if(saved){const parsed=JSON.parse(saved) as Partial<Store>;setStore({...initial,...parsed});}}catch{}setLoaded(true)},[]);
useEffect(()=>{if(loaded)localStorage.setItem(key,JSON.stringify(store));},[store,loaded]);
const patch=(value:Partial<Store>)=>setStore(prev=>({...prev,...value}));
const addDomain=(raw:string)=>{const name=normalizeDomain(raw);if(!isDomain(name)){setMessage("Enter a valid domain name.");return;}if(store.portfolio.some(d=>d.name===name)){setMessage("Already in your portfolio.");return;}patch({portfolio:[...store.portfolio,{name,score:null,category:"User supplied",source:"User"}]});setDomain("");setMessage(name+" was added to your local demo portfolio.");};
const toggleWatch=(name:string)=>patch({watchlist:store.watchlist.includes(name)?store.watchlist.filter(d=>d!==name):[...store.watchlist,name]});
const send=()=>{if(!question.trim())return;setChat(p=>[...p,{question:question.trim(),response:"Demo response only. In production, Gen Chat will use a server-side model to retrieve verified domain data, explain its sources and provide confidence-aware analysis. Live AI is not connected."}]);setQuestion("");};
const rows=(list:Domain[],kind:"portfolio"|"hunter")=><div className="table-wrap"><table className="table"><thead><tr><th>Domain</th><th>Category</th><th>Score</th><th>Actions</th></tr></thead><tbody>{list.map(d=><tr key={d.name}><td><b>{d.name}</b></td><td className="muted">{d.category}</td><td>{d.score===null?"Not scored":<span className="score">{d.score} demo</span>}</td><td><div className="row">{kind==="hunter"?<button className="btn small" onClick={()=>toggleWatch(d.name)}>{store.watchlist.includes(d.name)?"Remove saved":"☆ Save"}</button>:<button className="btn small" onClick={()=>{patch({portfolio:store.portfolio.filter(x=>x.name!==d.name)});setMessage("Removed from local portfolio.")}}>Remove</button>}<Link className="btn small" href={"/dashboard/valuation?domain="+encodeURIComponent(d.name)}>Analyze ↗</Link></div></td></tr>)}</tbody></table>{list.length===0&&<p className="muted">No domains here yet.</p>}</div>;
const trends=[["Physical AI","Robotics and embodied intelligence"],["Post-Quantum","Cryptography and security"],["World Models","Spatial intelligence and simulation"],["Agentic AI","Autonomous software agents"]];
return <><div className="section-head"><div><h1 className="section-title">{heading[section][0]}</h1><p className="subtitle">{heading[section][1]}</p></div><span className="tag">Gen-1 · Preview</span></div>
{message&&<div className="demo" role="status">{message}</div>}
{section==="chat"&&<div className="card" style={{maxWidth:850}}><span className="tag">Gen-1 Pro · Demo</span><h2 style={{marginTop:25}}>What are you researching?</h2><p className="muted">Ask about names, industry keywords, brandability or domain investments.</p><div className="chatlog" aria-live="polite">{chat.map((entry,i)=><div key={i}><div className="message"><b>You</b><p>{entry.question}</p></div><div className="message"><b>Gen AI · Demo</b><p>{entry.response}</p></div></div>)}</div><textarea className="field" aria-label="Your domain research question" placeholder="Ask anything about domains..." value={question} onChange={e=>setQuestion(e.target.value)}/><div className="row" style={{justifyContent:"flex-end",marginTop:12}}><button className="btn primary" onClick={send}>Send message ↑</button></div></div>}
{(section==="hunter"||section==="watchlist")&&<div className="card"><div className="section-head"><div><h2 style={{margin:0}}>{section==="hunter"?"Featured domain examples":"Your saved examples"}</h2><p className="muted" style={{marginBottom:0}}>Not an actual expired-domain feed.</p></div><div className="row">{["All",".ai",".com",".si"].map(t=><button key={t} className={"btn small"+(filter===t?" primary":"")} onClick={()=>setFilter(t)}>{t}</button>)}</div></div>{rows((section==="hunter"?exampleDomains:exampleDomains.filter(d=>store.watchlist.includes(d.name))).filter(d=>filter==="All"||d.name.endsWith(filter)),"hunter")}</div>}
{section==="valuation"&&<Valuation onAdd={addDomain}/>}
{section==="trends"&&<div className="grid two">{trends.map(([name,description])=><div className="card" key={name}><span className="tag">Research topic · Demo</span><h2 style={{marginTop:22}}>{name}</h2><p className="muted">{description}</p><Link className="btn" href="/dashboard/chat">Explore in Chat ↗</Link></div>)}</div>}
{section==="portfolio"&&<><div className="grid two" style={{marginBottom:18}}><div className="card"><div className="muted">Domains tracked</div><div className="value">{store.portfolio.length}</div></div><div className="card"><div className="muted">Estimated portfolio value</div><div className="value">—</div><span className="muted">Requires licensed market data</span></div></div><div className="card"><h2>Add a domain</h2><div className="row"><input className="field" style={{flex:1,minWidth:180}} placeholder="example.ai" value={domain} onChange={e=>setDomain(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addDomain(domain)}}/><button className="btn primary" onClick={()=>addDomain(domain)}>＋ Add domain</button></div><div style={{marginTop:20}}>{rows(store.portfolio,"portfolio")}</div></div></>}
{section==="agents"&&<div className="card" style={{maxWidth:720}}><h2>Hunter strategy</h2><p className="muted">Local configuration only — no recurring jobs will run.</p>{label("TLD filters")}<input className="field" value={store.agentTlds} onChange={e=>patch({agentTlds:e.target.value})}/><div style={{height:17}}/>{label("Investment criteria")}<textarea className="field" value={store.agentTerms} onChange={e=>patch({agentTerms:e.target.value})}/><p className="muted" style={{marginTop:16}}>Changes are automatically stored in your browser.</p></div>}
{section==="billing"&&<div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))"}}>{[["Free","$0"],["Pro","$29"],["Investor","$99"]].map(([name,price])=><div className="card" key={name}><h2>{name}</h2><div className="value">{price}<span className="muted" style={{fontSize:13}}>/month</span></div><p className="muted">Proposed plan, not available for purchase.</p><button className="btn" disabled>{name==="Free"?"Preview plan":"Coming soon"}</button></div>)}</div>}
{section==="settings"&&<div className="card" style={{maxWidth:650}}><h2>Workspace preferences</h2>{label("Preferred language")}<select className="field" value={lang} onChange={e=>setLang(e.target.value)}><option>English</option><option>简体中文</option></select><p className="muted">Language selection is a UI placeholder; translations will arrive in a later release.</p><p className="muted">Your portfolio and watchlist in this preview are saved in browser localStorage, not a secure account.</p></div>}
<div className="demo">{DEMO_NOTICE}</div></>;
}
function Valuation({onAdd}:{onAdd:(name:string)=>void}){
const [name,setName]=useState("");const [result,setResult]=useState("");const [error,setError]=useState("");
const analyze=()=>{const n=normalizeDomain(name);if(!isDomain(n)){setError("Please enter a valid domain (such as example.ai).");setResult("");return;}setError("");setResult(n)};
return <><div className="card"><h2>Domain analysis</h2><p className="muted">No fabricated valuations or confidence scores.</p><div className="row"><input className="field" style={{flex:1,minWidth:190}} placeholder="example.ai" value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")analyze()}}/><button className="btn primary" onClick={analyze}>Analyze →</button></div>{error&&<p role="alert" style={{color:"#f5aaa0"}}>{error}</p>}</div>{result&&<div className="card" style={{marginTop:18}}><div className="section-head"><h2>{result}</h2><span className="tag">Syntax check only</span></div><p className="muted">Label: {result.split(".").slice(0,-1).join(".")}</p><p className="muted">Extension: .{result.split(".").at(-1)}</p><p className="muted">Length: {result.split(".")[0].length} characters</p><hr style={{borderColor:"#303036",margin:"20px 0"}}/>{["Commercial demand","Linguistic quality","Brandability","Comparable sales","Trademark risk","Investment valuation"].map(field=><div key={field} className="row" style={{justifyContent:"space-between",padding:"11px 0",borderBottom:"1px solid #2b2b31"}}><span>{field}</span><span className="muted">Pending live data</span></div>)}<button className="btn primary" style={{marginTop:20}} onClick={()=>onAdd(result)}>Add to portfolio</button></div>}</>;
}

const pending=new Map(); let tail=Promise.resolve();
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(m.type!=='description'||!/^\d+$/.test(m.id)||!/^https:\/\/([\w-]+\.)?booth\.pm\//.test(s.url||''))return;
 if(!pending.has(m.id)){
 const job=tail.then(async()=>{
 await new Promise(r=>setTimeout(r,450));const res=await fetch('https://booth.pm/ja/items/'+m.id,{credentials:'omit',signal:AbortSignal.timeout(15000)});if(!res.ok)throw Error('HTTP '+res.status);return await res.text();});
 tail=job.catch(()=>{});pending.set(m.id,job);job.finally(()=>pending.delete(m.id)).catch(()=>{});
 }
 pending.get(m.id).then(html=>reply({html}),()=>reply({error:true}));return true;
});

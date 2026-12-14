'use strict';
(() => {
  const fixtures = [
    {id:'demo-101',title:'Sales Representative',type:'sales',company:'Sample Company A',country:'PH',shift:'day',min:82000,authorized:true},
    {id:'demo-102',title:'Customer Care Rep',type:'care',company:'Sample Company B',country:'PH',shift:'day',min:null,authorized:true},
    {id:'demo-103',title:'Customer Care Rep',type:'care',company:'Sample Company C',country:'PH',shift:'night',min:76000,authorized:true,uncertain:true},
    {id:'demo-104',title:'Sales Representative',type:'sales',company:'Sample Company D',country:'PH',shift:'day',min:92000,authorized:false},
    {id:'demo-105',title:'Customer Care Rep',type:'care',company:'Sample Company E',country:'PH',shift:'day',min:78000,authorized:true}
  ];
  function run(p) {
    let sent=0;
    const notices=[], items=[];
    for (const j of fixtures) {
      const add=(status,reason,receipt=null)=>items.push({...j,status,reason,receipt});
      if (!p.enabled) { add('Paused','Auto-Apply is off. JP sends nothing.'); continue; }
      if ((p.role!=='all' && j.type!==p.role) || j.country!==p.country ||
          (p.shift!=='any' && p.shift!==j.shift) || (j.min!==null && j.min<p.floor)) {
        add('Skipped','Known mismatch: role, location, shift, or guaranteed pay.'); continue;
      }
      if (j.min===null) {
        add('Needs review','The posting does not state guaranteed base pay.');
        notices.push({id:j.id,message:'Needs review: confirm the guaranteed base before JP sends.'}); continue;
      }
      if (!j.authorized) { add('Manual only','This source lets JP read the listing, but does not accept automatic submissions.'); continue; }
      if (!p.docs) {
        add('Needs review','The sample profile is missing a résumé.');
        notices.push({id:j.id,message:'Needs review: attach a sample résumé.'}); continue;
      }
      if (sent>=p.cap) { add('Queued','Daily limit reached. Recheck at the next scheduled run.'); continue; }
      sent++;
      if (j.uncertain) {
        add('Unconfirmed','Simulated timeout. Verify the result before trying again.');
        notices.push({id:j.id,message:'JP couldn’t confirm this test application. It won’t resend automatically.'}); continue;
      }
      add('Applied','The fictional employer returned a test receipt.','DEMO-'+j.id.split('-').at(-1));
      notices.push({id:j.id,message:'Hey '+(p.name||'Romeo')+'! JP applied for a job for you.',receipt:'DEMO-'+j.id.split('-').at(-1)});
    }
    return {sent,items,notices};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports={run};
  if (typeof document === 'undefined') return;
  const app=document.getElementById('jp-sim');
  if (!app) return;
  const at=id=>document.getElementById('jp-'+id);
  const el=(tag,text,cl)=>{const node=document.createElement(tag);node.textContent=text||'';if(cl)node.className=cl;return node;};
  let docs=false,resume='No sample résumé attached';
  function setResume(label){resume=label;docs=true;at('file-state').textContent=label;}
  function loadSample() {
    at('name').value='Romeo';at('country').value='PH';at('role').value='all';at('shift').value='day';
    at('floor').value='70000';at('time').value='09:00';at('cap').value='1';at('enabled').checked=true;
    at('resume').value='';setResume('Fictional sample résumé attached.');
  }
  function draw(x,p) {
    at('empty').hidden=true;at('result').hidden=false;
    const n=x.items.filter(x=>x.status==='Applied').length;
    at('run-summary').textContent=p.time+' Manila · '+n+' confirmed · '+x.sent+' of '+p.cap+' test sends used';
    at('cards').replaceChildren();
    for (const j of x.items) {
      const card=el('article','','sim-job');
      const key=j.status.toLowerCase().replaceAll(' ','-');
      card.append(el('span',j.status,'sim-pill '+key),el('h4',j.title),el('p',j.company+' · '+j.shift+' shift'),el('p',j.reason));
      if (j.receipt) {
        const detail=el('details');detail.id='jp-receipt-'+j.id;detail.append(el('summary','View details'),
          el('p','Fictional employer receipt: '+j.receipt),
          el('p','Scheduled run: '+p.time+' Manila. Résumé: sample attached. No real submission.'));
        card.append(detail);
      }
      at('cards').append(card);
    }
    at('notices').replaceChildren();
    if (!x.notices.length) at('notices').append(el('p','No action alerts. Routine outcomes are listed above.'));
    for (const note of x.notices) {
      const card=el('div','','sim-alert');card.append(el('p',note.message));
      if (note.receipt) {
        const view=el('button','View details');view.type='button';
        view.addEventListener('click',()=>{const d=at('receipt-'+note.id);d.open=true;d.querySelector('summary').focus();});
        card.append(view);
      }
      at('notices').append(card);
    }
  }
  at('sample').addEventListener('click',loadSample);
  at('use-resume').addEventListener('click',()=>{at('resume').value='';setResume('Fictional sample résumé attached.');});
  at('resume').addEventListener('change',()=>{
    const f=at('resume').files[0];
    if (f) setResume('Dummy file selected locally. Its contents were not read or uploaded.');
    else {docs=false;resume='No sample résumé attached';at('file-state').textContent=resume;}
  });
  at('run').addEventListener('click',()=>{
    const fields=[at('name'),at('floor'),at('time')];
    for (const f of fields) if (!f.reportValidity()) return;
    const profile={name:at('name').value.trim()||'Romeo',country:at('country').value,role:at('role').value,
      shift:at('shift').value,floor:Number(at('floor').value),time:at('time').value,cap:Number(at('cap').value),
      enabled:at('enabled').checked,docs};
    draw(run(profile),profile);
  });
})();

const greeting='Hi, this is Vionario’s AI Receptionist. How can I help?';
const disclosure='I can take a message for a callback.';
const cases=['normal','unclear','offline','failed'];
const fresh=()=>({phase:'idle',rings:0,serial:0,current:null,leads:[]});
function step(s,{type,kind,id}){
  if(type==='reset')return fresh();
  if(type==='call'&&!['ringing','taking'].includes(s.phase)&&cases.includes(kind)){
    const serial=s.serial+1;
    return {...s,serial,rings:0,phase:'ringing',current:{id:'DEMO-'+serial,kind}};
  }
  if(type==='ring'&&s.phase==='ringing'){
    const rings=s.rings+1;
    return {...s,rings,phase:rings<6?'ringing':s.current.kind==='offline'?'fallback':'taking'};
  }
  if(type==='pickup'&&s.phase==='ringing')return {...s,phase:'owner'};
  if(type==='end'&&['ringing','taking'].includes(s.phase))return {...s,phase:'ended'};
  if(type==='finish'&&s.phase==='taking'){
    const c=s.current;
    if(c.kind==='failed')return {...s,phase:'failed'};
    const confirmed=c.kind!=='unclear';
    const lead={id:c.id,caller:'Customer',reason:'Website quote for a cleaning business',number:confirmed?'04XX XXX 123 (sample)':'',status:confirmed?'Ready for callback':'Needs review'};
    return {...s,phase:'saved',leads:[lead,...s.leads]};
  }
  if(type==='replay'&&s.current&&s.leads.some(l=>l.id===s.current.id))return {...s,phase:'duplicate'};
  if(type==='follow')return {...s,leads:s.leads.map(l=>l.id===id&&l.status==='Ready for callback'?{...l,status:'Followed up'}:l)};
  return s;
}
const phases={
  idle:['Ready','Select a scenario and place a fictional call.'],
  ringing:['Ringing Romeo','The business gets the first chance to answer.'],
  owner:['Romeo picked up','The owner handles the call. The AI Receptionist does not speak and no enquiry is created.'],
  ended:['Caller hung up','This demo stops without claiming a message was received.'],
  taking:['The AI Receptionist answers','The text below previews the conversation. Finish the sample conversation to try saving the enquiry.'],
  fallback:['The AI Receptionist is unavailable','In the demo, the unanswered call goes to simulated voicemail. No inbox entry is created.'],
  failed:['Message not saved','The AI Receptionist does not say a message was taken. The live pilot needs a tested backup for failures after answer.'],
  saved:['Enquiry saved','Romeo can see the enquiry and decide what to do next.'],
  duplicate:['Duplicate ignored','The same call ID was already saved. Romeo’s follow-up status stays as it was.']
};
if(typeof document!=='undefined'&&document.getElementById('demo')){
  const by=id=>document.getElementById(id);
  const make=(tag,t)=>{const el=document.createElement(tag);el.textContent=t;return el;};
  let state=fresh(),timer=null;
  function display(){
    const active=['ringing','taking'].includes(state.phase);
    by('scenario').disabled=active;by('call').disabled=active;
    by('pickup').disabled=state.phase!=='ringing';by('hangup').disabled=!active;
    by('finish').disabled=state.phase!=='taking';
    by('replay').disabled=!state.current||!state.leads.some(l=>l.id===state.current.id);
    by('ring-count').textContent=state.rings+' of 6 rings';
    by('status-line').textContent=phases[state.phase][0];
    by('status-detail').textContent=phases[state.phase][1];
    by('dialogue').hidden=state.phase!=='taking';
    const unclear=state.current?.kind==='unclear';
    by('script-lines').replaceChildren(
      make('li','AI Receptionist: '+greeting+' '+disclosure),
      make('li','Customer: I’m looking for a website quote for my cleaning business.'),
      make('li','AI Receptionist: Can I take your name and the best number to call you back?'),
      make('li',unclear?'Customer: I can’t confirm the number right now.':'Customer: My sample callback number is 04XX XXX 123.'),
      make('li',unclear?'AI Receptionist: I won’t guess the number. I’ll flag it for review if the save succeeds.':'The AI Receptionist repeats the sample number and the customer confirms it.')
    );
    by('inbox-count').textContent=state.leads.length+' '+(state.leads.length===1?'enquiry':'enquiries');
    const list=by('leads');list.replaceChildren();
    if(!state.leads.length)list.append(make('p','No enquiries yet.'));
    for(const l of state.leads){
      const row=make('article','');row.className='lead';
      row.append(make('strong',l.caller+' · '+l.status),make('p',l.reason),make('p',l.number||'No confirmed callback number.'),make('small',l.id));
      if(l.status==='Ready for callback'){
        const done=make('button','Mark followed up');done.type='button';
        done.addEventListener('click',()=>{dispatch({type:'follow',id:l.id});document.getElementById('lead-'+l.id)?.focus();});
        row.append(done);
      }
      row.id='lead-'+l.id;row.tabIndex=-1;list.append(row);
    }
  }
  function dispatch(action){
    state=step(state,action);display();
    if(state.phase!=='ringing'&&timer!==null){clearInterval(timer);timer=null;}
  }
  by('call').addEventListener('click',()=>{
    dispatch({type:'call',kind:by('scenario').value});
    if(state.phase==='ringing'){if(timer!==null)clearInterval(timer);timer=setInterval(()=>dispatch({type:'ring'}),750);}
  });
  for(const [id,type] of [['pickup','pickup'],['hangup','end'],['finish','finish'],['replay','replay'],['reset','reset']])by(id).addEventListener('click',()=>dispatch({type}));
  display();
}
if(typeof module!=='undefined')module.exports={fresh,step,greeting};

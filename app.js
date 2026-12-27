'use strict';
// Interface, ticket workflow, progress and sound effects.

const KEY='deskshift.orbit.v1',BEST='deskshift.record', soundKey='deskshift.sound';
let storageOK=true;
function loadItem(key){try{return localStorage.getItem(key)}catch{storageOK=false}}
function put(key,value){try{localStorage.setItem(key,value)}catch{storageOK=false}}
let S=startState(),best={Guided:0,Challenge:0};
try{
 const saved=JSON.parse(loadItem(KEY)||'null');
 if(saved?.version===1&&saved.cases.length===tickets.length&&tickets[saved.index])S=saved;
 Object.assign(best,JSON.parse(loadItem(BEST)||'{}'))
}catch{}
let isTitle=true,mode=S.mode,sel='',folder='Users',treeOpen={Users:true,Computers:false,root:true},query='',view='both',mobileView='desk',message='',mood='',tempReady=false,wizard=null,audioCtx,sound=loadItem(soundKey)!=='off',modalKind='';
const T=()=>tickets[S.index],Q=()=>S.cases[S.index],solved=()=>S.cases.filter(q=>q.closed).length;
const save=()=>put(KEY,JSON.stringify(S));
const started=()=>S.cases.some(q=>q.auth||q.errors||q.hints)||S.history.length>0;
const safe=v=>String(v??'').replace(/[<>&"']/g,ch=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[ch]));
function log(text){S.history.push({ticket:S.index,text});if(S.history.length>400)S.history.shift();save()}
function fx(event='tap'){
 if(!sound)return;
 try{
  audioCtx??=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  const osc=audioCtx.createOscillator(),g=audioCtx.createGain(),now=audioCtx.currentTime;
  const [f1,f2,d,v]=({tap:[590,250,.044,.022],pass:[500,1020,.1,.034],win:[550,1420,.24,.035],bad:[210,90,.14,.036]})[event];
  osc.type=event==='bad'?'triangle':'sine';osc.frequency.setValueAtTime(f1,now);osc.frequency.exponentialRampToValueAtTime(f2,now+d);
  g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(.0001,now+d);osc.connect(g);g.connect(audioCtx.destination);osc.start(now);osc.stop(now+d)
 }catch{}
}
const B=(action,html,cls='',attr='')=>`<button type="button" data-do="${action}" class="${cls}" ${attr}>${html}</button>`;
const tool=(action,ic,label,cls='')=>B(action,icon(ic,18),cls,`title="${label}" aria-label="${label}"`);
const soundButton=()=>tool('sound',sound?'sound':'mute',sound?'Mute sound effects':'Enable sound effects','sound');
function intro(){
 isTitle=true;mode=S.mode;$('alerts').textContent='';closeDialog();hidePopup();document.body.classList.add('title-screen');
 $('desktop').hidden=true;$('bar').hidden=true;
 if(!$('title'))document.body.insertAdjacentHTML('beforeend','<section id="title" aria-label="Desk Shift title screen"></section>');
 const ongoing=started()&&solved()<tickets.length;
 $('title').innerHTML=`<div class="introbar">${soundButton()}${B('guide',icon('book',20)+' How to play','clear')}</div>
 <div class="attract">
 <div class="art">${hero()}<i class="steam s1"></i><i class="steam s2"></i><i class="shine a"></i><i class="shine b"></i><i class="shine c"></i></div>
 <h1 class="wordmark"><span class="sr">Desk Shift</span>${logo()}</h1>
 <div class="subtitle">Active Directory Simulator</div>
 <div class="start-actions">
 ${B('play','<i class="play"></i>'+(ongoing?'Resume shift':solved()===tickets.length?'Shift report':'Start shift'),'go')}
 ${ongoing?B('restart',S.mode+' · '+solved()+'/8 closed &nbsp; / &nbsp; New shift','altstart'):solved()===tickets.length?B('restart','Start a new shift','altstart'):B('choose',`Mode · <strong id="modePick">${mode}</strong> ${icon('down',16)}`,'altstart')}
 </div></div>
 <footer class="credits"><div>Created by <strong>NotRob-gif</strong></div>${github()}</footer>`;
 scrollTo(0,0)
}
function play(){
 if(!started())S.mode=mode;
 isTitle=false;$('title')?.remove();document.body.classList.remove('title-screen');
 $('desktop').hidden=false;$('bar').hidden=false;view='both';mobileView='desk';render();save();scrollTo(0,0);
 if(solved()===tickets.length)report();else if(Q().closed)receipt(S.index)
}
function statusLine(s){
 const c=solved();
 return `<div class="prog"><span>Tickets <b>${c}/${tickets.length}</b></span><div class="meter" aria-hidden="true">${S.cases.map((q,i)=>`<i class="${q.closed?'filled':i===S.index?'now':''}"></i>`).join('')}</div></div>
 <div class="xp">${icon('star',26)} <span>${total(S)} XP</span></div>`
}
function hud(){
 $('hud').innerHTML=`<button type="button" data-do="home" class="brand" title="Title screen" aria-label="Desk Shift title screen">${icon('pc',58)}<span>${logo()}<span>Active Directory Simulator</span></span></button>
 <div class="hudright"><div class="stats">${statusLine()}</div>${B('guide',icon('book',24)+'<span>Handbook</span>','glass','aria-label="Handbook"')}</div>`;
 $('mobile').innerHTML=`${B('desk',icon('ticket',20)+' '+ticketID(S.index),mobileView==='desk'?'pressed':'')}${B('ad',icon('dir',20)+' Directory',mobileView==='ad'?'pressed':'')}`;
}
function frame(title,ic,right){return `<div class="caption">${icon(ic,23)}<h2>${title}</h2><div class="win-tools">${right}</div></div>`}
function ticket(){
 const t=T(),q=Q(),n=!!pendingSteps(S).length,partial=t.steps.length>1?` <small>(${q.done.length}/${t.steps.length})</small>`:'';
 const stages=[[t.auth,q.auth],[t.work+partial,!n],['Confirm the result',q.tested],['Document the ticket',q.closed]];
 const last=stages.findIndex(a=>!a[1]);
 let label=q.closed?'View summary':!q.auth?t.auth:n&&S.index===7?'Escalate case':q.tested?'Close ticket':t.test;
 let act=q.closed?'receipt':!q.auth?'auth':n&&S.index===7?'escalate':q.tested?'notes':'test';
 if(q.auth&&n&&S.index!==7&&window.matchMedia('(max-width: 940px)').matches){label='Open directory';act='ad'}
 $('desk').innerHTML=frame('Help Desk','ticket',B('queue',icon('list',16)+' Queue','mini','title="Ticket queue"'))+
 `<div class="brief"><div class="between metadata"><span>${ticketID(S.index)}</span><span class="priority ${t.priority}">${icon('flag',14)} ${t.priority} priority</span></div>
 <h3>${t.title}</h3><div class="person">${portrait(t.face,50)}<div><strong>${t.who}</strong><span>${t.dept} ${S.index!==3&&S.index!==4&&S.index!==6?' · '+t.target:''}</span></div></div>
 <p class="request">${t.msg}</p>
 <div class="step-list">${stages.map(([v,done],i)=>`<div class="step ${done?'complete':last===i?'current':''}"><span class="chk">${done?icon('check',14):''}</span><span>${v}</span></div>`).join('')}</div>
 <div class="do-row">${B(act,`${icon(!q.auth?'shield':q.tested?'note':'check',20)} ${label}`,'primary wide')}${q.auth?tool('details','props','View the verified request','std square'):''}</div></div>`;
}
function tree(){
 const row=(id,ic,level,children)=>`<div class="branch l${level}">${children?B('expand:'+(id===domain?'root':id),icon(treeOpen[id===domain?'root':id]?'minus':'plus',11),'exp',`aria-label="Toggle ${id}" aria-expanded="${!!treeOpen[id===domain?'root':id]}"`):'<span class="branch-line"></span>'}${B('folder:'+id,icon(ic,19)+safe(id),'branch-button '+(folder===id&&!query?'selected':''))}</div>`;
 return row(domain,'server',0,true)+(treeOpen.root?row('Users','folder',1,true)+(treeOpen.Users?units.map(id=>row(id,'folder',2,false)).join(''):'')+row('Groups','folder',1,false)+row('Computers','folder',1,true)+(treeOpen.Computers?shelves.map(id=>row(id,'folder',2,false)).join(''):''):'')
}
function directory(){
 const chrome=tool('min','min','Minimize directory','winbtn')+tool('max',view==='ad'?'restore':'max',view==='ad'?'Restore directory':'Maximize directory','winbtn')+B('dirguide','?','winbtn','aria-label="Directory help" title="Directory help"');
 $('ad').innerHTML=frame('Active Directory Users and Computers','dir',chrome)+`
 <div class="toolbar">${B('new',icon('addUser',17)+'New user','std')}${B('props',icon('props',16)+'Properties','std','id="propBtn"')}${B('actions','Actions '+icon('down',14),'std','id="actsBtn"')}<label class="find">${icon('search',18)}<input type="search" id="find" placeholder="Find objects…" aria-label="Search all directory objects" autocomplete="off" value="${safe(query)}"></label></div>
 <div class="browser"><div class="tree"><div class="colhead">Directory</div><div class="branches">${tree()}</div></div>
 <div class="objects"><label class="smalltree">View ${select('mobileFolder',[domain,'Users',...units,'Groups','Computers',...shelves],folder)}</label><div id="rows"></div></div></div>
 <div id="adStatus"></div>`;
 rows()
}
function select(id,items,active=''){return `<select id="${id}">${items.map(i=>`<option ${active===i?'selected':''} value="${safe(i)}">${safe(i)}</option>`).join('')}</select>`}
function visibleObjects(){
 const q=query.trim().toLowerCase();
 return listObjects(S).filter(o=>q?[o.id,o.name,o.ou,o.desc].join(' ').toLowerCase().includes(q):folder===domain||(folder==='Users'?o.type==='user':folder==='Computers'?o.type==='computer':o.ou===folder))
}
const objectIcon=(o,size=25)=>o.type==='user'?portrait(o.face,size,false):icon(o.type==='group'?'group':'pc',size-3);
function badge(o){
 if(o.type!=='user')return safe(o.type==='group'?o.kind:o.ou);
 return `<span class="status ${o.status}">${o.status==='Locked'?icon('lock',14):'<i></i>'}${o.status}</span>`
}
function rows(){
 const items=visibleObjects(),single=items.every(o=>o.type==='user'),oldY=$('rowScroll')?.scrollTop||0;
 if(!items.some(o=>o.id===sel))sel='';
 $('rows').innerHTML=`<div class="colhead gridrow"><span>Name</span><span>${single?'Logon':'Type'}</span><span>${single?'Status':'Details'}</span></div>
 <div id="rowScroll">${items.map(o=>`<button type="button" data-id="${o.id}" class="gridrow entry${o.id===sel?' active':''}" aria-pressed="${o.id===sel}" aria-label="${o.name}, ${o.id}, ${o.status||o.type}" title="Open ${o.name} properties"><span>${objectIcon(o,26)}${safe(o.name)}</span><span>${single?o.id:o.type}</span><span>${badge(o)}</span></button>`).join('')||`<div class="empty">${icon('search',26)}<strong>No matching objects</strong>${B('clear','Show all users','std')}</div>`}</div>`;
 $('rowScroll').scrollTop=oldY;
 $('adStatus').innerHTML=`<span>${items.length} object${items.length!==1?'s':''}</span><span>${sel?safe(sel)+' selected':query?'All folders':'Double-click to open properties'}</span>`;
 buttonsEnabled()
}
function buttonsEnabled(){for(const id of ['actsBtn','propBtn'])$(id).disabled=!sel}
function pick(id){
 sel=id;document.querySelectorAll('.entry').forEach(el=>{el.classList.toggle('active',el.dataset.id===sel);el.setAttribute('aria-pressed',el.dataset.id===sel)});
 buttonsEnabled();$('adStatus').lastElementChild.textContent=sel+' selected'
}
function browse(id){
 query='';sel='';folder=id;
 if(units.includes(id)||id==='Users')treeOpen.Users=true;
 if(shelves.includes(id)||id==='Computers')treeOpen.Computers=true;
 treeOpen.root=true;directory()
}
function coachText(){
 const t=T(),q=Q();
 if(q.closed)return 'Ticket closed. Pick another case from the queue or review your work.';
 if(q.tested)return 'The check passed. Choose a closing note that records what you verified, changed and tested.';
 if(!q.auth)return S.mode==='Guided'?(S.index===0?'Hi, I’m Byte! Start by verifying Maya’s identity before making any changes.':'Check who authorized this request before you change the directory.'):'Resolve the request using Orbit’s help desk policy.';
 if(!pendingSteps(S).length)return 'Your changes are in. Test the result from the Help Desk ticket.';
 if(S.mode==='Challenge')return 'Review the verified request for the permitted scope. Make only the changes it authorizes.';
 return pendingSteps(S)[0][1]
}
function coach(){
 let text=message||coachText();
 $('coach').innerHTML=`<div class="cat">${icon('cat',66)}</div><div class="speaking"><strong>${mood==='bad'?'Byte · Try again':mood==='good'?'Byte · Nice work':'Byte'}</strong><div>${safe(text)}</div></div>`+
 (S.mode==='Guided'?B('hint',icon('bulb',22)+' Hint','hint'):B('details',icon('note',21)+' Brief','hint'));
 $('alerts').textContent=text
}
function taskbar(){
 $('bar').innerHTML=`${B('menu',icon('pc',23)+' Shift','start-button','aria-label="Shift menu"')}<span class="divider"></span>
 ${B('desk',icon('ticket',21)+'<span>Help Desk</span>','task '+(view!=='ad'?'pressed':''),'aria-label="Help Desk"')}
 ${B('ad',icon('dir',21)+'<span>Active Directory</span>','task '+(view!=='desk'?'pressed':''),'aria-label="Active Directory"')}
 ${B('log',icon('note',20)+'<span>Activity log</span>','task','aria-label="Activity log"')}
 <div class="tray"><span class="mode"><i></i>${S.mode} mode</span>${soundButton()}<time id="clock"></time></div>`;clock()
}
function clock(){if($('clock'))$('clock').textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
function layout(){
 $('windows').className='v-'+view+' mobile-'+mobileView;
 taskbar();hud()
}
function render(){layout();ticket();directory();coach()}
function focusWindow(win){
 view=win==='ad'&&view==='ad'?'ad':'both';mobileView=win;layout();ticket();
 if(matchMedia('(max-width: 940px)').matches)scrollTo(0,0)
}
function tell(text='',tone=''){message=text;mood=tone;coach()}
const popup=$('popup'),dia=$('dialog');
function hidePopup(){popup.hidden=true;popup.innerHTML=''}
function menu(items,el,x,y){
 const b=el?.getBoundingClientRect();popup.innerHTML=items.map(([act,title,key])=>act?B(act,icon(key,18)+title,'menuoption'):'<hr>').join('');
 popup.hidden=false;popup.style.left=Math.max(6,Math.min(x??b.left,innerWidth-popup.offsetWidth-8))+'px';
 let h=popup.offsetHeight,top=y??b.bottom+3;if(top+h>innerHeight-4)top=(y??b.top)-h-4;
 popup.style.top=Math.max(4,top)+'px';popup.querySelector('button')?.focus()
}
function actions(x,y){
 const o=lookup(S,sel);if(!o)return;
 const opts=[['props','Properties','props']];
 if(o.type==='user')opts.push(['reset','Reset password…','lock'],['disable',o.status==='Disabled'?'Enable account':'Disable account','user']);
 if(o.type!=='group')opts.push(['move','Move…','folder']);
 menu(opts,$('actsBtn'),x,y)
}
function closeDialog(){if(dia.open)dia.close();modalKind='';hidePopup()}
function dialog(title,body,footer='',ic='dir',kind='',wide=false){
 hidePopup();modalKind=kind;dia.className='window modal'+(wide?' large':'');
 dia.innerHTML=`<div class="caption">${icon(ic,22)}<h2 id="dlgTitle">${title}</h2>${tool('close','close','Close dialog','winbtn')}</div><div class="inside">${body}<div id="warning" role="alert" hidden></div></div>${footer?'<div class="actions">'+footer+'</div>':''}`;
 if(!dia.open)dia.showModal();
 dia.querySelector('.inside').scrollTop=0;
 const el=dia.querySelector('[autofocus]')||dia.querySelector('button');el?.focus({preventScroll:true})
}
const cancel=()=>B('close','Cancel','std');
function notify(msg,penalty=false){
 const warn=$('warning');if(!warn)return;
 if(penalty&&!Q().closed){
  let before=points(S,Q());Q().errors++;log('Blocked · '+msg);
  let cost=before-points(S,Q());msg=(cost?`−${cost} XP. `:'')+msg
 }
 warn.hidden=false;warn.textContent=msg;warn.scrollIntoView({block:'nearest'});fx('bad')
}
function feedback(error){
 if(dia.open)notify(error,true);else{Q().errors++;log('Blocked · '+error);tell(error,'bad');fx('bad')}
}
function choice(action,choices){
 const shuffled=choices.map((text,i)=>({text,i}));
 for(let j=shuffled.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[shuffled[k],shuffled[j]]=[shuffled[j],shuffled[k]]}
 return `<div class="choices">${shuffled.map(({text,i})=>B(action+':'+i,safe(text),'answer')).join('')}</div>`
}
function authorize(){
 const t=T();dialog(t.auth,`<p class="eyebrow">${ticketID(S.index)} · ${t.who}</p><h3>${t.question}</h3>${choice('verify',t.options)}`,cancel(),'shield','verify')
}
function verified(k,el){
 if(k!=='0'){el.disabled=true;return feedback(T().reason)}
 Q().auth=true;log('Verification · '+T().yes);ticket();fx('pass');
 tell();dialog(S.index===7?'Identity mismatch':'Request verified',`<p class="callout">${T().yes}</p>${S.mode==='Guided'?`<p>${coachText()}</p>`:''}`,B(S.index===7?'workdesk':'work','Continue','primary'),S.index===7?'lock':'shield','verified')
}
function details(){const t=T();dialog('Ticket details',`<p class="eyebrow">${ticketID(S.index)} · ${t.who}</p><h3>${t.title}</h3><p>${t.msg}</p><div class="callout">${Q().auth?t.yes:'Authorization pending'}</div>${Q().tested?`<p>${t.result}</p>`:''}`,B('close','OK','primary'),'ticket')}
function hint(){
 const q=Q(),todo=pendingSteps(S);
 let tip=q.closed?'Open the queue for a new ticket.':!q.auth?T().options[0]:q.tested?'Record the authorization, the exact work completed and what the test proved.':todo.length?todo[0][2]:'Return to the ticket and run the test before closing it.';
 q.hints++;save();dialog('Byte’s hint',`<div class="person">${icon('cat',58)}<strong>${T().title}</strong></div><p class="callout">${tip}</p><p class="dim">Hints cost no XP in Guided mode.</p>`,B('close','Got it','primary'),'bulb')
}

function properties(tab='General'){
 const o=lookup(S,sel);if(!o)return;

 let tabs=o.type==='user'?['General','Account','Member Of']:o.type==='group'?['General','Members']:['General'];
 let content='',foot=B('close','OK','primary');
 const fields=rows=>`<dl>${rows.map(([label,val])=>`<dt>${label}</dt><dd>${val}</dd>`).join('')}</dl>`;
 if(tab==='General'){
  content=`<div class="person">${o.type==='user'?portrait(o.face,52):objectIcon(o,48)}<div><strong>${o.name}</strong><span>${o.type==='user'?o.id+'@'+domain:o.type==='group'?o.kind+' group':'Computer'}</span></div></div><hr>`+fields([['Domain',domain],[o.type==='group'?'Folder':'Organizational unit',o.ou],...(o.type==='user'?[['Account status',badge(o)],['Logon name',o.id]]:[['Description',o.desc]])]);
  if(o.type!=='group')content+=`<div class="inline">${B('move',icon('folder',18)+' Move…','std')}${o.type==='user'?B('reset','Reset password…','std'):''}</div>`
 }else if(tab==='Account'){
  content=fields([['User logon name',o.id+'@'+domain],['Account status',badge(o)],['Change at next logon',o.change?'Required':'No']]);
  content+=`<label class="checkline"><input id="unlock" type="checkbox" ${o.status==='Locked'?'':'disabled'}>Unlock account</label><div class="dim">${o.status==='Locked'?'This account is currently locked out.':'There is no lockout on this account.'}</div><hr><div class="inline">${B('reset','Reset password…','std')}${B('disable',o.status==='Disabled'?'Enable account':'Disable account','std')}</div>`;
  foot=cancel()+B('applyAccount','Apply','primary')
 }else if(tab==='Member Of'){
  content=`<h4>Group memberships</h4><ul class="members">${o.groups.map(g=>`<li>${icon('group',20)} <strong>${g}</strong>${g==='Domain Users'?'<small>Primary</small>':B('remove:'+g,'Remove','std sm')}</li>`).join('')}</ul>${B('add',icon('plus',16)+' Add group','std')}`
 }else{
  const users=S.users.filter(o=>o.groups.includes(sel));
  content=`<h4>Members</h4><ul class="members">${users.map(o=>`<li>${objectIcon(o)}${o.name} <small>${o.id}</small></li>`).join('')||'<li>No members</li>'}</ul>`
 }
 dialog(`${o.name} Properties`,`<div class="tabs">${tabs.map(t=>B('tab:'+t,t,t===tab?'on':'',`aria-pressed="${t===tab}"`)).join('')}</div><section class="page">${content}</section>`,foot,'dir','properties')
}
function confirmRemoval(group){
 dialog('Remove group membership',`<p>Remove <b>${lookup(S,sel).name}</b> from <b>${group}</b>?</p><p class="dim">Resources granted through this membership may become unavailable.</p>`,B('tab:Member Of','Cancel','std')+B('drop:'+group,'Remove','primary'),'group','remove')
}
function addGroup(){
 const o=lookup(S,sel);
 const avail=groups.filter(g=>!o.groups.includes(g.id));
 dialog('Select a group',`<p>Add <b>${o.name}</b> to a group in ${domain}.</p><div class="radio-list">${avail.map(g=>`<label><input type="radio" name="newgroup" value="${g.id}"><span><strong>${g.id}</strong><small>${g.kind} · ${g.desc}</small></span></label>`).join('')}</div>`,B('tab:Member Of','Cancel','std')+B('join','Add','primary'),'group','add')
}
function moveObject(){
 const o=lookup(S,sel),unitsAvailable=o.type==='user'?units:shelves;
 dialog('Move object',`<p>Move <strong>${o.name}</strong> from <b>${o.ou}</b> into another organizational unit.</p><label class="field">Destination OU${select('moveTo',['Choose a destination',...unitsAvailable.filter(u=>u!==o.ou)])}</label>`,cancel()+B('doMove','Move','primary'),'folder','move')
}
function power(){
 const o=lookup(S,sel),enable=o.status==='Disabled';
 dialog((enable?'Enable':'Disable')+' account',`<h3>${o.name} · ${o.id}</h3><p>${enable?'Allow this user to sign in again?':'Block new domain sign-ins and retain the account record? This action alone does not end every active session.'}</p>`,cancel()+B('power',enable?'Enable account':'Disable account','primary'),'lock','disable')
}
function passwordPane(creating){
 tempReady=false;
 const who=creating?wizard.name:lookup(S,sel).name;
 const html=`<p class="eyebrow">${creating?'Step 2 of 2 · New user':domain}</p><h3>${safe(who)}</h3>
 <div class="password">${B('generate','Generate temporary password','std','id="generate"')}<div class="dim" id="genLabel">Simulated only. No real password is needed.</div></div>
 <label class="checkline"><input id="changePw" type="checkbox">User must change password at next logon</label>
 ${creating?'<p class="dim">The approved onboarding service handles private delivery.</p>':`<label class="field">Delivery method<select id="delivery"><option value="">Choose delivery method</option><option value="chat">Public team chat</option><option value="desk">In person, after verification</option><option value="personal">Personal email from the caller</option></select></label>`}`;
 dialog(creating?'New object · User':'Reset password',html,(creating?B('backNew','Back','std'):cancel())+B(creating?'create':'setPw',creating?'Finish':'Reset password','primary'),'lock','password')
}
function newUser(back=false){
 if(!back)wizard={name:'',id:'',ou:units.includes(folder)?folder:''};
 dialog('New object · User',`<p class="eyebrow">Step 1 of 2 · ${domain}</p><p>${S.index===4&&Q().auth?T().yes:'Use only the fictional details on the ticket.'}</p>
 <label class="field">Full name<input id="fullName" maxlength="45" autocomplete="off" autofocus value="${safe(wizard.name)}"></label>
 <label class="field">User logon name<span class="inpRow"><input id="newId" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" value="${safe(wizard.id)}"><span>@${domain}</span></span></label>
 <label class="field">Organizational unit${select('unit',['Choose an OU',...units],wizard.ou)}</label>`,cancel()+B('nextNew','Next','primary'),'dir','create')
}
function nextNew(){
 const name=$('fullName').value.trim().replace(/\s+/g,' '),id=$('newId').value.trim().toLowerCase(),ou=$('unit').value;
 if(!name||!id||!units.includes(ou))return notify('Fill in the full name, user logon name and organizational unit.');
 if(!/^[a-z0-9._-]+$/.test(id))return notify('This lab uses letters, numbers, underscores, periods or hyphens for logon names.');
 if(lookup(S,id))return notify('This logon name is already in use. Check the HR request.');
 wizard={name,id,ou};passwordPane(true)
}
function perform(code,fields={},id=sel){
 const blocked=applyChange(S,id,code,fields);
 if(blocked)return feedback(blocked);
 const [op,item]=code.split(':');
 const msg=({unlock:`Unlocked ${id}. The password is unchanged.`,disable:`Disabled ${id}. The record was retained.`,move:`Moved ${id} to ${item}.`,create:`Created ${id} in Support.`,reset:`Issued a temporary password to ${id} in person.`,add:`Added ${id} to ${item}.`,remove:`Removed ${id} from ${item}.`,escalate:'Sent the case to Security without changing the account.'})[op];
 log(msg);closeDialog();fx('pass');
 if(op==='create'||op==='move'){folder=lookup(S,id).type==='computer'?'Computers':'Users';query='';sel=id}
 if(!pendingSteps(S).length){mobileView='desk';view='both'}
 message='';mood='good';render();tell(msg+' '+coachText(),'good');
 if(sel)document.querySelector('.entry.active')?.scrollIntoView({block:'nearest'})
}
function escalate(){
 dialog('Escalate case',`<h3>Where should the case go?</h3><p>${T().yes}</p>${choice('route',['Security team · report suspected impersonation and leave the account unchanged.','Billing team · request an exception for urgent access.','Request fulfillment · approve the personal email reset.'])}`,cancel(),'shield')
}
function test(){
 if(!testWork(S)){
  dialog('Check incomplete',`<p>One or more approved changes are still pending. No points lost.</p><p class="callout">${S.mode==='Guided'?coachText():T().yes}</p>`,B('close','Back to ticket','std')+B('work','Open directory','primary'),'ticket');return
 }
 log('Test · '+T().result);fx('pass');message='';mood='good';render();
 dialog('Check passed',`<p class="callout">${T().result}</p><p>Document the result before closing the ticket.</p>`,B('notes','Write resolution','primary'),'shield','tested')
}
function notes(){
 if(!Q().tested||Q().closed)return;
 dialog('Resolution notes',`<p class="eyebrow">${ticketID(S.index)} · ${T().title}</p><h3>Which note accurately records your work?</h3>${choice('note',[T().note,...T().distract])}`,cancel(),'note','notes')
}
function resolveNote(v,el){
 if(!Q().tested||Q().closed)return;
 if(v!=='0'){el.disabled=true;return feedback('That note does not match the approved changes and test. Choose an accurate record of what happened.')}
 const q=Q();q.closed=true;q.score=points(S,q);log('Closed · '+T().note);
 if(solved()===tickets.length){best[S.mode]=Math.max(best[S.mode]||0,total(S));put(BEST,JSON.stringify(best))}
 message='';mood='';render();fx('win');receipt(S.index)
}
function receipt(i){
 const t=tickets[i],q=S.cases[i],end=solved()===tickets.length;
 dialog(ticketID(i)+' · Closed',`<div class="reward">${icon('star',46)}<span>+${q.score} XP</span></div><h3>${t.title}</h3><p>${t.note}</p><div class="callout"><b>What you learned</b><p>${t.lesson}</p></div><p class="dim">${q.errors} ${q.errors===1?'mistake':'mistakes'} · ${q.hints} ${q.hints===1?'hint':'hints'} · ${solved()} of ${tickets.length} tickets closed</p>`,B('queue','Queue','std')+B(end?'report':'next',end?'Shift report':'Next ticket','primary'),'star','receipt')
}
function switchTicket(i){
 if(S.cases[i].closed)return receipt(i);
 S.index=i;save();closeDialog();message='';mood='';mobileView='desk';view='both';sel='';folder='Users';query='';treeOpen={root:true,Users:true,Computers:false};render();scrollTo(0,0)
}
function queue(){
 dialog('Ticket queue',`<p class="eyebrow">${solved()} / ${tickets.length} closed · ${S.mode} mode</p><div class="queue">${tickets.map((t,i)=>{
 const q=S.cases[i];return B('pick:'+i,`<span class="qid">${ticketID(i)}</span><strong>${t.title}</strong><small class="${q.closed?'positive':''}">${q.closed?q.score+' XP':i===S.index?'Active':q.auth?'Started':'Open'}</small>`,i===S.index?'thisone':'')
 }).join('')}</div><p class="dim">Open any ticket. ${storageOK?'Progress saves as you work.':'Storage unavailable. Export your notes before leaving.'}</p>`,B('log','Activity log','std')+B('close','Done','primary'),'ticket','queue',true)
}
function activity(){
 dialog('Activity log',`<p class="eyebrow">${S.mode} · ${solved()}/${tickets.length} closed · ${total(S)} XP</p>${S.history.length?`<ol class="activity">${S.history.slice().reverse().map(e=>`<li><small>${ticketID(e.ticket)}</small><span>${safe(e.text)}</span></li>`).join('')}</ol>`:'<p>Your verification, directory changes, tests and closing notes will appear here.</p>'}<p class="dim">${storageOK?'Progress stays in this browser.':'Browser storage is unavailable. Export your notes before leaving.'}</p>`,B('export','Export notes','std')+B('close','Done','primary'),'note','log',true)
}
function report(){
 const n=solved(),max=S.mode==='Guided'?800:1000;
 dialog('Shift report',`<div class="reward">${icon('star',44)} ${total(S)} / ${max} XP</div><h3>${n===8?total(S)===max?'Perfect shift!':'Shift complete!':'Shift in progress'}</h3><p>${S.mode} mode · ${n} of 8 closed · Best completed shift ${best[S.mode]||0} XP</p><div class="queue">${tickets.map((t,i)=>B('pick:'+i,`<span class="qid">${ticketID(i)}</span><strong>${t.title}</strong><small>${S.cases[i].closed?S.cases[i].score+' XP':'Open'}</small>`)).join('')}</div><p class="dim">Select a completed ticket to review its lesson. Export your activity log for interview practice.</p>`,B('export','Export notes','std')+B('home','Title screen','std')+B(n===8?'restart':'close',n===8?'New shift':'Continue','primary'),'star','report',true)
}
function exportLog(){
 let lines=['Desk Shift | Active Directory Simulator','Practice log for a fictional directory. No production systems were accessed.',`${S.mode} · ${solved()}/8 tickets closed · ${total(S)} XP`,''];
 tickets.forEach((t,i)=>{
  lines.push(`${ticketID(i)}  ${t.title}  ${S.cases[i].closed?S.cases[i].score+' XP':'Open'}`,...S.history.filter(e=>e.ticket===i).map(e=>'  '+e.text));
  if(S.cases[i].closed)lines.push('  Lesson — '+t.lesson);lines.push('')
 });
 lines.push('Created by NotRob-gif','https://github.com/NotRob-gif');
 const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Desk-Shift-Practice-Log.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function chooseMode(reset=false){
 dialog(reset?'Start a new shift':'Choose a mode',`<p>${reset?'Starting over clears this shift’s progress and log. Completed high scores are kept.':'Choose how much help you want. Both modes include eight tickets.'}</p><div class="choices">${['Guided','Challenge'].map((m,i)=>B((reset?'again':'mode')+':'+m,`<strong>${m}</strong><span>${i?'No hints. Earn up to 125 XP per ticket.':'Byte offers coaching and free hints. Earn up to 100 XP per ticket.'}</span>`,'answer')).join('')}</div>`,(reset?B('export','Export notes','std'):'')+cancel(),'pc','choose')
}
function guide(tab='play'){
 const content={
 play:`<h3>Welcome to Orbit’s help desk</h3><p>You have eight requests in the fictional <b>${domain}</b> domain. Choose any ticket from the queue. Every change happens inside this simulation.</p>
 <ol class="manual"><li><b>Verify.</b> Use the ticket button to check the person or approval before changing anything.</li>
 <li><b>Investigate.</b> Find the exact user, group or computer in Active Directory. Double-click a row, or select it and choose Properties.</li>
 <li><b>Make the change.</b> Use Account, Member Of or Actions. For a new hire, use New user. On smaller screens switch between the ticket and Directory tabs.</li>
 <li><b>Test and document.</b> Return to Help Desk, check the result and select an accurate closing note.</li></ol>
 <p class="callout">Each mistake costs 10 XP, down to a minimum of 25 per closed ticket. Guided hints are free. There is no timer.</p>
 <p>${storageOK?'This browser saves progress automatically when storage is available. The online and downloaded versions have separate saves.':'This browser is blocking saves. Keep the tab open and export notes before leaving.'}</p>
 <p class="dim">Keyboard controls include Tab, Enter, Escape and Ctrl+F in the directory. A single tap opens properties on touchscreens.</p>`,
 ad:`<h3>Active Directory Users and Computers</h3><p>Active Directory stores objects such as users, groups and computers. This training console simplifies the Windows interface.</p>
 <p><b>Account.</b> A lockout can follow failed sign-ins. If the user remembers the password, check Unlock account and apply. A disabled account requires separate authorization.</p>
 <p><b>Reset password.</b> Select a user and choose Actions. Generate a temporary password, require a change at next logon and use the approved delivery channel.</p>
 <p><b>Member Of.</b> Add and remove approved security groups. A distribution list is for email. Review each group in the Groups folder.</p>
 <p><b>Organizational units.</b> An OU organizes objects and can determine which Group Policy settings apply. Select an object and choose Actions, then Move. Changing the OU does not automatically replace security groups.</p>
 <p><b>New user.</b> Match the HR record, set the OU and use the first-logon password option. Check group membership separately.</p>`,
 policy:`<h3>Orbit help desk policy</h3><ul class="manual"><li>Verify callers using a registered callback or the approved in-person badge check. Never request the caller’s password.</li><li>For access changes, check the signed owner or HR record, target, date and exact scope. Grant only the approved rights.</li><li>Verify inventory and change records before moving computers. Simulated group and policy checks use a refreshed session.</li><li>Preserve departing employees’ records and block new sign-ins when authorized. Refer active sessions to Security.</li><li>If the real owner denies a request, keep the account unchanged and escalate to Security.</li><li>Record what you checked, changed and confirmed. Keep credentials out of notes.</li></ul>`,
 about:`<h3>Desk Shift</h3><p>A project by <strong>NotRob-gif</strong>. OpenAI Codex implemented the simulation and helped develop the scenarios, artwork, tests and documentation.</p>${github()}<p>This independent practice game uses invented tickets and simplified actions. It cannot connect to Windows, read your accounts or administer a real directory.</p><h4>Further reading on Microsoft Learn</h4>
 <ul class="manual sources">${[['Managing user accounts','manage-user-accounts-in-windows-server'],['Active Directory security groups','manage/understand-security-groups'],['How Group Policy works','manage/group-policy/group-policy-processing']].map(([title,path])=>`<li><a target="_blank" rel="noopener noreferrer" href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/${path}">${title}</a></li>`).join('')}</ul><p class="dim">External links require internet access. The game itself works offline.</p>`};
 dialog('Handbook',`<div class="tabs">${[['play','How to play'],['ad','Directory'],['policy','Policy'],['about','Credits']].map(([k,v])=>B('guide:'+k,v,k===tab?'on':'')).join('')}</div><div class="page manualbody">${content[tab]}</div>`,B('close','Got it','primary'),'book','guide',true)
}

function dispatch(el){
 const [a,b]=el.dataset.do.split(':');
 if(a!=='sound')fx();
 if(!['actions','menu'].includes(a))hidePopup();
 switch(a){
 case 'home':intro();break;
 case 'play':play();break;
 case 'choose':chooseMode();break;
 case 'mode':mode=b;$('modePick').textContent=mode;closeDialog();break;
 case 'restart':chooseMode(true);break;
 case 'again':S=startState(b);mode=b;save();message='';mood='';folder='Users';sel=query='';closeDialog();treeOpen={root:true,Users:true,Computers:false};play();break;
 case 'sound':sound=!sound;put(soundKey,sound?'on':'off');el.outerHTML=soundButton();fx('pass');break;
 case 'min':view='desk';mobileView='desk';layout();break;
 case 'max':view=view==='ad'?'both':'ad';layout();break;
 case 'menu':if(!popup.hidden)hidePopup();else menu([['home','Title screen','pc'],['queue','Ticket queue','ticket'],['guide','Handbook','book'],['log','Activity log','note'],['report','Shift report','star'],[],['restart','New shift','plus']],el);break;
 case 'close':closeDialog();break;
 case 'guide':guide(b);break;
 case 'dirguide':guide('ad');break;
 case 'work':closeDialog();focusWindow('ad');break;
 case 'workdesk':closeDialog();focusWindow('desk');break;
 case 'desk':case 'ad':focusWindow(a);break;
 case 'queue':queue();break;
 case 'log':activity();break;
 case 'pick':switchTicket(+b);break;
 case 'auth':authorize();break;
 case 'verify':verified(b,el);break;
 case 'details':details();break;
 case 'hint':hint();break;
 case 'test':test();break;
 case 'notes':notes();break;
 case 'note':resolveNote(b,el);break;
 case 'receipt':receipt(S.index);break;
 case 'next':{
  const next=[...tickets.keys()].map(i=>(S.index+i+1)%tickets.length).find(i=>!S.cases[i].closed);
  if(next==null)report();else switchTicket(next);break
 }
 case 'report':report();break;
 case 'export':exportLog();break;
 case 'expand':treeOpen[b]=!treeOpen[b];directory();break;
 case 'folder':browse(b);break;
 case 'clear':browse('Users');break;
 case 'actions':if(!popup.hidden)hidePopup();else actions();break;
 case 'props':properties();break;
 case 'tab':properties(b);break;
 case 'applyAccount':if($('unlock').checked)perform('unlock');else notify('Nothing selected. To clear a lockout, check Unlock account first.');break;
 case 'reset':passwordPane(false);break;
 case 'generate':tempReady=true;$('generate').textContent='Temporary password ready';$('generate').disabled=true;$('genLabel').textContent='The lab generated a simulated password. No credentials are stored.';break;
 case 'setPw':perform('reset',{generated:tempReady,change:$('changePw').checked,delivery:$('delivery').value});break;
 case 'disable':power();break;
 case 'power':perform(lookup(S,sel).status==='Disabled'?'enable':'disable');break;
 case 'new':newUser();break;
 case 'backNew':newUser(true);break;
 case 'nextNew':nextNew();break;
 case 'create':perform('create',{...wizard,generated:tempReady,change:$('changePw').checked},wizard.id);break;
 case 'move':moveObject();break;
 case 'doMove':if($('moveTo').selectedIndex===0)notify('Select a destination OU.');else perform('move:'+$('moveTo').value);break;
 case 'add':addGroup();break;
 case 'join':{const g=dia.querySelector('input[name=newgroup]:checked');if(g)perform('add:'+g.value);else notify('Select a group.');break}
 case 'remove':confirmRemoval(b);break;
 case 'drop':perform('remove:'+b);break;
 case 'escalate':escalate();break;
 case 'route':if(b==='0')perform('escalate',{team:'security'},T().target);else{el.disabled=true;feedback('The account owner denied making the request. This needs a security review.')}break
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]'),row=e.target.closest('[data-id]');
 if(el){if(!el.disabled)dispatch(el);return}
 hidePopup();
 if(row){
  const was=sel===row.dataset.id;pick(row.dataset.id);
  if(was||e.detail===0||e.pointerType==='touch'||matchMedia('(max-width:940px)').matches)properties()
 }
});
document.addEventListener('contextmenu',e=>{const el=e.target.closest('[data-id]');if(el){e.preventDefault();pick(el.dataset.id);actions(e.clientX,e.clientY)}});
document.addEventListener('input',e=>{if(e.target.id==='find'){query=e.target.value;rows();$('rowScroll').scrollTop=0;document.querySelectorAll('.branch-button').forEach(el=>el.classList.toggle('selected',!query&&el.dataset.do==='folder:'+folder))}});
document.addEventListener('change',e=>{if(e.target.id==='mobileFolder')browse(e.target.value)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!popup.hidden){hidePopup();return}
 if(dia.open)return;
 if(isTitle){if(e.key==='Enter'&&e.target===document.body)play();return}
 if(e.ctrlKey&&e.key.toLowerCase()==='f'){e.preventDefault();focusWindow('ad');$('find').focus();$('find').select()}
 if(e.key==='Enter'&&e.target.id==='find'){let items=visibleObjects();if(items.length===1){pick(items[0].id);properties()}else document.querySelector('.entry')?.focus()}
 if(e.key==='Escape'&&query)browse(folder)
});
dia.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
window.addEventListener('resize',()=>{hidePopup();if(!isTitle)ticket()});
setInterval(clock,15000);intro();

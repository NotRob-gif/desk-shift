'use strict';
// Byte's training desk. Practice never writes to the scored shift or record.
const trainingKey='deskshift.orbit.training.v1';
let heldShift=null, practiceSave=null;
const inTraining=()=>isPractice(S);
const casesNow=()=>caseSet(S);
const numberFor=i=>ticketID(i,inTraining());
function readTraining(){
 try{
  const data=JSON.parse(loadItem(trainingKey)||'null');
  if(data?.version===1&&isPractice(data)&&lessons[data.index]&&data.cases.length===lessons.length&&data.users&&data.history)practiceSave=data
 }catch{}
}
const passed=s=>s?.cases.every(q=>q.recalled);
function clearWorkspace(){
 closeDialog();sel=query=message=mood='';treeOpen={root:true,Users:true,Computers:false};folder='Users';view='both';mobileView='desk';tempReady=false
}
function enterTraining(fresh=false){
 if(inTraining())return courseMap();
 if(!fresh&&passed(practiceSave))return welcome(true);
 heldShift=S;
 S=practiceSave=(!fresh&&practiceSave)||startState('Training');
 clearWorkspace();document.body.classList.add('training');
 play();
 if(!S.oriented)orientation(S.tour||0)
}
function leaveTraining(){
 if(!inTraining())return;
 save();S=heldShift;heldShift=null;mode=S.mode;clearWorkspace();document.body.classList.remove('training')
}
function welcome(replay=false){
 dialog('Your first day',`<div class="mentor">${icon('cat',74)}<div><p class="eyebrow">Orbit IT · Trainer</p><h3>Hi, I’m Byte.</h3></div></div>
 <p><b>Active Directory (AD)</b> is a company’s directory of people, computers and groups. When someone signs in, the company can use AD to check their account and decide what they can access.</p>
 <p>You’re on the help desk. I’ll show you the tools, then we’ll work three practice tickets together. I’ll point out less each time.</p>
 <div class="pathway">${lessons.map((t,i)=>`<div>${portrait(t.face,33)}<span><b>${i+1}. ${t.title}</b><small>${['Follow the highlights','Try a reset with my help','Decide how much access to grant'][i]}</small></span></div>`).join('')}</div>
 <p class="dim">${replay?'Replaying replaces the completed practice log. ':''}Your regular shift is saved separately. Practice is unscored.</p>`,
 B('close','Back','std')+B('begin',replay?'Replay training':'Meet the tools','primary'),'cat','welcome')
}
function trainingEntry(){
 if(practiceSave&&!passed(practiceSave))enterTraining();
 else welcome(!!practiceSave)
}
const tourSteps=[
 ['User','Nina Park can’t sign in. Which record represents her account?','user','A user represents a person’s account. The logon name identifies which account to check.'],
 ['Computer','You need to check the lobby kiosk itself. Which record is the device?','computer','Look for a computer object. Its name should match the device ID on the ticket.'],
 ['Group','A manager approved access to build reports. Which record can give several people the same access?','group','A security group collects members so an administrator can grant them access together.'],
 ['Organizational unit','New hires belong in the Support department’s folder. Which record is the right place to put a new account?','ou','An organizational unit (OU) is like a folder for records. It can affect policies. A group can grant file access.']
];
const tourObjects=[
 ['user','Nina Park','User · npark','A user account represents a person who can sign in.'],
 ['ou','Support','Organizational unit (OU)','An OU organizes records and can affect which policies apply.'],
 ['computer','ORB-K14','Computer · Lobby kiosk','This is the company’s record for a device.'],
 ['group','Build-Read','Security group','This group gives its members access to read build reports.']
];
function orientation(n){
 S.tour=n;save();
 if(n===0)return dialog('Open the Windows console',`<div class="mentor">${icon('pc',56)}<h3>Two tools, two jobs</h3></div>
 <p><b>Help Desk</b> is where you read and document a request, called a ticket. <b>Active Directory Users and Computers (ADUC)</b> is the Windows tool for working with the records.</p>
 <p>On an authorized Windows PC with the AD tools installed, you can press <kbd>Win</kbd> + <kbd>R</kbd> and run <b>dsa.msc</b>. Try it in this simulated Run box.</p>
 <div class="runbox"><label class="field">Open<input id="runBox" autofocus maxlength="20" placeholder="dsa.msc" autocomplete="off" autocapitalize="none" spellcheck="false"></label>${B('launch','OK','std')}</div>
 <p class="dim">Nothing runs on your computer. Only the game opens. You can also choose the tool by name below.</p>`,
 B('launchAD',icon('dir',21)+' Active Directory Users and Computers','primary wide'),'dir','orientation')
 if(n<=tourSteps.length){
  const prompt=tourSteps[n-1][1];
  return dialog('Explore the directory',`<p class="eyebrow">orbit.test · ${n} of ${tourSteps.length}</p><h3>${prompt}</h3>
  <p class="dim">${n===1?'A domain is a set of accounts and devices managed together. Our fictional domain is orbit.test. Each entry below is called an object.':n===2?'A person can use many devices. Each device has its own record.':n===3?'Groups can give several people the same permissions at once.':'The company uses organizational units (OUs) to arrange records by department.'}</p>
  <div class="tourlist">${tourObjects.map(([id,title,kind])=>B('identify:'+id,`${id==='user'?portrait(6,32):icon(id==='ou'?'folder':id==='computer'?'pc':'group',29)}<span><b>${title}</b><small>${kind}</small></span>`,'std')).join('')}</div><div id="tourReply" role="status"></div>`,
  B('tourBack','Back','std')+B('tourNext',n===tourSteps.length?'First ticket':'Next','primary','disabled id="tourNext"'),'dir','orientation')
 }
 S.oriented=true;save();closeDialog();syncTrainer()
}
function identifyObject(id,el){
 const right=tourSteps[S.tour-1][2]===id;
 if(!right){el.disabled=true;return notify(tourObjects.find(row=>row[0]===id)[3]+' Try another object.')}
 $('warning').hidden=true;$('tourReply').textContent=tourSteps[S.tour-1][3];
 dia.querySelectorAll('.tourlist button').forEach(b=>b.disabled=true);
 el.classList.add('picked');$('tourNext').disabled=false;$('tourNext').focus()
}
function recall(i){
 const t=lessons[i],q=S.cases[i],end=passed(S);
 const prompt=q.recalled?`<p>${t.lesson}</p><div class="callout"><b>In Windows ADUC</b><p>${t.windows}</p></div>
 <p>${end?'You finished all three cases. Next, take eight new tickets without highlights. Use the Handbook if you need a reminder.':'Your work is saved. The next ticket needs a different decision.'}</p>`:
 `<p class="callout">${t.note}</p><h3>${t.quiz}</h3>${choice('recall',t.answers)}`;
 const next=end?B('graduate','Finish training','primary'):B('next','Next case','primary');
 dialog(q.recalled?(end?'Ready for your shift':'Case complete'):'One last check',`<div class="mentor">${icon(q.recalled?'star':'cat',47)}<div><p class="eyebrow">Practice ${i+1} / 3</p><h3>${t.title}</h3></div></div>${prompt}`,q.recalled?(i===S.index?next:B('queue','Back to training','primary')):'','cat','recap')
}
function answerRecall(v,el){
 if(!Q().closed||Q().recalled)return;
 if(v!=='0'){el.disabled=true;return notify(T().explain)}
 Q().recalled=true;log('Review · '+T().explain);fx('pass');render();recall(S.index)
}
function courseMap(){
 dialog('Training with Byte',`<p class="eyebrow">Practice · No XP at stake</p><h3>Training plan</h3>
 <div class="queue">${B('tourAgain',icon('book',19)+'<strong>Review the tools</strong>','')}${lessons.map((t,i)=>B('pick:'+i,`<span class="qid">${numberFor(i)}</span><strong>${t.title}</strong><small>${S.cases[i].recalled?'Passed':i===S.index?Q().closed?'Review':'Active':'Later'}</small>`,i===S.index?'thisone':'',i>S.index?'disabled':'')).join('')}</div>
 <p class="dim">Practice saves separately when browser storage is available. Return to the title screen to pause or skip training.</p>`,
 B('home','Title screen','std')+(passed(S)?B('graduate','Finish training','primary'):B('close','Continue','primary')),'cat','course')
}
function graduation(){
 const prior=heldShift.cases.some(q=>q.auth||q.errors||q.hints)||heldShift.history.length;
 const closed=heldShift.cases.filter(q=>q.closed).length;
 dialog('Training complete',`<div class="mentor">${icon('cat',70)}<div><p class="eyebrow">3 / 3 passed</p><h3>You have the desk.</h3></div></div>
 <p>New people, new tickets. Decide what’s authorized, find the right record, change only what’s needed, then test and document.</p>
 <p><b>Solo shift</b> uses Challenge mode. The highlights and hints are gone. The Handbook still has Windows steps for every task.</p>
 <p class="dim">${prior?'Your saved '+heldShift.mode+' shift has '+closed+' of 8 tickets closed. You can return to it or choose a new shift.':'Prefer more help? Start Guided mode for on-demand coaching.'}</p>`,
 prior?B('switchShift','New shift…','std')+B('savedShift',closed===8?'Shift report':'Resume shift','primary'):
 B('start:Guided','Guided shift','std')+B('start:Challenge','Start solo shift','primary'),'star','graduation')
}

// Hints follow the current screen and the actual saved ticket state. No click counters.
function deskCue(){
 const q=Q(),t=T(),i=S.index,small=matchMedia('(max-width:940px)').matches;
 const showDesk=small?mobileView==='desk':view!=='ad',showAD=small?mobileView==='ad':view!=='desk';
 const help=(step,text,selector)=>[step,text,selector];
 const desk=(step,text,cmd)=>showDesk?help(step,text,`#desk [data-do="${cmd}"]`):
  help(step,'Switch back to the Help Desk ticket to continue.',small?'#mobile [data-do="desk"]':'#bar [data-do="desk"]');
 if(!popup.hidden){
  if(popup.querySelector('[data-do="home"]'))return help('Shift menu','Choose Training to see your progress, or Title screen to pause.');
  if(!q.auth||q.done.length||sel!==t.target)return help('Check the request','Close this menu and check the ticket and logon first.');
  const resetting=i===1;
  return help('Choose an action',resetting?'Choose Reset password for the verified user.':'Choose Properties to inspect this record.',`#popup [data-do="${resetting?'reset':'props'}"]`)
 }
 if(q.closed)return desk('Review',q.recalled?'Open the summary to continue.':'Open the summary for a quick question about what you just did.','receipt');
 if(q.tested)return desk('4 · Document','Record the check, change and outcome. Never include a password.','notes');
 if(q.done.length)return desk('3 · Test',['The lockout is cleared. Use Test sign-in to have Nina try her own password.','The reset is complete. Ask Theo to sign in and change the temporary password.','Test both sides of the approval. Reading should work and editing should fail.'][i],'test');
 if(!q.auth)return desk('1 · Verify',['Read Nina’s ticket. Select Verify identity before you touch the account. A name alone is not proof.','Theo forgot his password. Before you reset it, how will you confirm who he is?','Your turn. Who can approve access to those reports? Check the request.'][i],'auth');
 if(!showAD)return help('2 · Find the user','Open Directory to find the verified user record.',small?'#mobile [data-do="ad"]':'#bar [data-do="ad"]');
 if(sel!==t.target){
  const found=visibleObjects().some(o=>o.id===t.target),seek=!found||(!query&&i===0);
  const search=!found?`Clear the search and enter ${t.target}. Find objects searches every folder.`:
   sel?`That’s a different record. Match both ${t.who} and ${t.target}.`:
   seek?'Type npark in Find objects. This is Nina’s logon name. Notice how similar the two Nina records look.':
   i===0?'Compare the logon to the ticket. Select Nina Park, npark.':`Find ${t.who} (${t.target}). Select the matching record.`;
  return help('2 · Find the user',search,seek&&!sel||!found?'#ad .find':i===2&&!query?'#ad .find':`#rows [data-id="${t.target}"]`)
 }
 if(i===1)return help('2 · Change','Theo’s account is enabled. Choose Actions → Reset password, or right-click his row.','#actsBtn');
 return help('2 · Inspect',i===0?'Select Properties. This is where you inspect the account before changing it.':'Open Properties to inspect the user’s group memberships.','#propBtn')
}
function dialogCue(){
 const i=S.index,q=Q(),t=T();
 const close=['Close this window and return to the highlighted step.','[data-do="close"]'];
 if(modalKind==='verify')return [[
  'Use a number already on file. A caller can invent a name or a phone number.',
  'A badge on its own can be borrowed. Match it to the person and the staff record.',
  'The owner of the resource decides who can use it. Look for approval for this exact account.'][i],i===0?'[data-do="verify:0"]':''];
 if(modalKind==='verified')return [[
  'Compare the logon on the verified request with the directory. Only change the matching record.',
  'An unlock cannot replace a forgotten password. Look for the reset action.',
  'Read-only means Zoe may view the reports but cannot change them. Look for a group that fits.'][i],'[data-do="work"]'];
 if(modalKind==='tested')return ['On a real desk, ask the user to confirm the result. The game simulated that check. Now write the note.','[data-do="notes"]'];
 if(modalKind==='notes')return ['A useful note tells the next technician what you verified, changed and tested. Choose the matching note.',''];
 if(!['disable','move','create','properties','add','password','remove'].includes(modalKind))return;
 if(!q.auth)return ['Verify the person or approval on the ticket first. Close this window.','[data-do="close"]'];
 if(sel!==t.target)return [`This isn’t ${t.who} (${t.target}). Close this window and find the matching logon.`,'[data-do="close"]'];
 if(q.done.length)return ['You’ve made the requested change. Return to the ticket to check the result.','[data-do="close"]'];
 if(modalKind==='properties'){
  if(i===0){
   if(!$('unlock'))return ['The user is locked. Choose Account to see sign-in settings.','[data-do="tab:Account"]'];
   return $('unlock').checked?['Choose Apply to clear the lockout and keep the current password.','[data-do="applyAccount"]']:
    ['Check Unlock account. Nina remembers her password, so leave Reset password alone.','#unlock']
  }
  if(i===1)return dia.querySelector('[data-do="reset"]')?['Choose Reset password. On Windows, you can also right-click a user to find this action.','[data-do="reset"]']:['Go back to General to reset Theo’s password.','[data-do="tab:General"]'];
  if(stagedGroup)return ['Read the proposed change. If it matches ENG-23, press OK to save it. Cancel discards it.','[data-do="commitGroup"]'];
  return dia.querySelector('[data-do="add"]')?['Domain Users is the baseline group. Use Add group to find access to build reports.','[data-do="add"]']:
  ['Which tab lists the groups this user belongs to?','[data-do="tab:Member Of"]']
 }
 if(modalKind==='password'){
  if(i!==1)return ['This request doesn’t call for a password reset. Close this window.','[data-do="close"]'];
  if(!tempReady)return ['Generate a simulated temporary password. Never enter a real password here.','#generate'];
  if(!$('changePw').checked)return ['Require a change so Theo chooses a private password when he signs in.','#changePw'];
  if($('delivery').value!=='desk')return ['Where is Theo right now? Choose the verified private handoff.','#delivery'];
  return ['Check the account name, then reset the password. Delivery is simulated.','[data-do="setPw"]']
 }
 if(modalKind==='add'&&i===2){
  if(checkedGroup)return ['Check Names found a record. Read its purpose. Does it give only the approved access?','[data-do="join"]'];
  return $('groupName').value?['Check Names resolves the name to a group in this domain.','[data-do="checkNames"]']:
  ['Zoe needs to read build reports only. Choose a group below or enter its name. Compare the descriptions.','#groupName']
 }
 return close
}
function syncTrainer(){
 if(!inTraining()||isTitle)return;
 document.querySelectorAll('.lead').forEach(el=>el.classList.remove('lead'));
 let target;
 if(dia.open){
  const cue=dialogCue(),box=$('lessonTip');
  if(!cue||!box)return;
  box.hidden=false;
  const line=box.querySelector('span');
  if(line&&line.textContent!==cue[0])line.textContent=cue[0];
  if(cue[1])target=dia.querySelector(cue[1])
 }else{
  const [step,line,path]=deskCue(),body=$('coach').querySelector('.speaking div');
  if(body&&body.textContent!==line){
   $('coach').querySelector('strong').textContent=`Byte · ${S.index+1}/3 · ${step}`;
   body.textContent=line;$('alerts').textContent=line
  }
  if(path)target=document.querySelector(path)
 }
 target?.classList.add('lead')
}
function listenForTraining(){
 for(const ev of ['click','contextmenu','input','change','keydown'])document.addEventListener(ev,syncTrainer);
 dia.addEventListener('cancel',syncTrainer);window.addEventListener('resize',syncTrainer)
}

// Optional reference during a shift. Each walkthrough separates the lab from Windows.
function windowsGuide(){
 const tools=[
  ['Open ADUC and find an object','Use an authorized, domain-connected workstation with the Active Directory tools in Remote Server Administration Tools (RSAT). Your account needs permission for the specific task. Press Win + R, enter dsa.msc and select OK.','Expand the domain and browse to the right OU, or right-click the domain and choose Find. Choose the object type, check the search location, enter the name and select Find Now. Open Properties and compare the logon or device ID with the verified ticket.','The game combines several Windows search options into Find objects.'],
  ['Unlock an account',lessons[0].windows,'Have the verified user try signing in. If it locks again, document when it happens and follow the support process for repeated lockouts.','The game puts the lockout status in the list so you can spot it.'],
  ['Reset a forgotten password',lessons[1].windows,'Use the approved private handoff. Have the user sign in and set their own password. Check for a separate lockout if needed.','The game never needs a real password.'],
  ['Add or remove group membership',lessons[2].windows,'To remove access, select the approved group on Member Of → Remove → OK. Have the user start a fresh session and check both required and restricted actions.','A security group can carry permissions. A distribution group is for mail. A group’s name alone does not prove what it grants.'],
  ['Move a user or computer','Confirm the object ID and approved destination. Right-click the object → Move. Select the destination OU and confirm.','Check the object in its new location. Group Policy is a set of settings for computers and users. Moving an object can affect which settings apply. Check with the policy owner.','The game simulates the policy refresh. Real changes may take time.'],
  ['Set up a new hire','Confirm the HR record and approved access. Right-click the destination OU → New → User. Enter the names and logon, set the initial password options according to policy and finish.','Verify the name, logon and OU. Add only approved groups and follow the organization’s first sign-in procedure.','New user combines several wizard fields. Creating an account does not by itself grant all job access.'],
  ['Transfer or offboard a user','For a transfer, compare old and new access. Remove obsolete permissions, move the object if requested, grant approved access and test both roles.','For a departure, check the effective time and authorization. Right-click the user → Disable Account. Confirm the account is disabled and handle group removals as directed.','Disabling keeps the record. Existing sessions need separate review. Follow the organization’s handoff process.'],
  ['Stop and escalate','If identity or approval fails, stop. Use a trusted contact from an existing record, document the mismatch and alert the appropriate team.','If ADUC reports insufficient permissions, check the scope with an administrator. Do not borrow someone else’s credentials.','Verify, Test, Escalate and Close ticket belong to the simulated help desk. These are separate from ADUC.']
 ];
 return `<h3>From the game to Windows</h3><p>Use a practice domain or an approved work environment. These are common ADUC paths. Policies, permissions and screen layouts vary.</p><div class="reference">${tools.map(([heading,...parts],i)=>`<details ${i===0?'open':''}><summary>${heading}</summary>${parts.map(p=>`<p>${p}</p>`).join('')}</details>`).join('')}</div>
 <p class="callout"><b>Try it in a Windows lab</b><br>On a training domain, use Find to locate a test user. Show the logon, OU and groups to your trainer. Then ask them to stage a lockout. Resolve it and explain why you left the password alone.</p>`
}

// A practical handoff. The checklist is a study aid, not proof of Windows experience.
const fieldTasks=[
 ['Find the right record','Open ADUC without the game. Find two similar test users. Identify the exact logon name, domain, OU and group memberships of the one your trainer requested.'],
 ['Handle a sign-in issue','Ask your trainer to stage a lockout in the lab. Verify the request and show which setting clears it. Explain when you would need a password reset instead.'],
 ['Grant only approved access','Have your trainer supply a read-only group and a test resource. Check the name, confirm the group, and add the test user. With a fresh sign-in, verify that reading works and editing fails.'],
 ['Set up and retire a test account','With permission, create a disposable test user in the assigned OU. Add the approved membership. Follow the lab’s offboarding instructions to remove it and disable the account.'],
 ['Check the result and write a note','Ask your trainer to verify the final state. Record the approval, target, change and result without passwords. Restore the lab to its starting state with your trainer.']
];
function fieldLab(){
 const review=S.cases.map((q,i)=>q.errors||q.hints?tickets[i].title:null).filter(Boolean);
 dialog('Try it in Windows',`<div class="mentor">${icon('pc',53)}<h3>Can you repeat it without prompts?</h3></div>
 <p>Use an isolated training domain, an authorized account and test records. A trainer can stage these tasks. Nothing on this page connects to Windows.</p>
 ${review.length?`<p class="callout"><b>Revisit these tickets first</b><br>${review.join(' · ')}</p>`:''}
 <ol class="manual">${fieldTasks.map(([title,text])=>`<li><b>${title}.</b> ${text}</li>`).join('')}</ol>
 <p class="dim">Export notes to take this checklist with you. Your game score measures simulated practice only.</p>`,
 B('report','Shift report','std')+B('export','Export notes','primary'),'dir','lab',true)
}

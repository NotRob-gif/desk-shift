'use strict';
// Fictional directory records, ticket rubrics and allowed state transitions.

const domain='orbit.test', units=['Engineering','Finance','Marketing','Operations','Support'], shelves=['Staging','Workstations','Kiosks'];
const groups=[
 ['Invoices-Read','View invoices and download copies.'],
 ['Invoices-Edit','Create, edit and delete invoices.'],
 ['Invoices-News','Email announcements only.','Distribution'],
 ['Support-Desk','Access the support ticket queue.'],
 ['Creative-Edit','Edit files in the Marketing artwork share.'],
 ['Build-Read','Read internal build reports.'],
 ['Domain Users','Baseline membership for all regular users.']
].map(([id,desc,kind])=>({id,name:id,type:'group',ou:'Groups',desc,kind:kind||'Security'}));
const computers=[['ORB-WS14','Workstations','Team workstation'],['ORB-K14','Staging','Lobby kiosk'],['ORB-K41','Kiosks','Cafeteria kiosk'],['ORB-L02','Staging','Loaner laptop']].map(([id,ou,desc])=>({id,name:id,type:'computer',ou,desc}));
const employee=(id,name,ou,face,status='Enabled',...groups)=>({id,name,ou,face,status,type:'user',groups:['Domain Users',...groups]});
function roster(){return [
 employee('jblake','Jordan Blake','Marketing',1,'Enabled','Creative-Edit'),
 employee('ebrooks','Eli Brooks','Support',3,'Enabled','Support-Desk'),
 employee('mchen','Maya Chen','Finance',0,'Locked','Invoices-Edit'),
 employee('sdiaz','Sofia Diaz','Operations',2),
 employee('akim','Alex Kim','Finance',4,'Enabled','Invoices-Read'),
 employee('pnair','Priya Nair','Engineering',6,'Disabled'),
 employee('oreed','Owen Reed','Engineering',5,'Enabled','Build-Read'),
 employee('rwu','Riley Wu','Operations',7)
]}
const tickets=[
 {title:'Locked out of Windows',type:'Incident',priority:'High',who:'Maya Chen',face:0,dept:'Finance',target:'mchen',
 msg:'I typed my password wrong a few times. I remember it now, but Windows says my account is locked. Can you help?',
 auth:'Verify identity',question:'Maya is calling from a new number. Which check meets Orbit’s help desk policy?',
 options:['Use the approved callback to her registered work number.','Trust her caller ID and department.','Ask her to tell you her current password.'],
 reason:'A name and caller ID do not prove identity. Use the number already on record. Support never needs the user’s password.',
 yes:'Maya answered the registered line and passed the identity check. She knows her password.',
 work:'Unlock the account',test:'Test sign-in',result:'Maya signed in successfully with her existing password.',
 steps:[['unlock','Open Maya’s properties and check her Account tab.','Double-click Maya Chen, select Account, check Unlock account and apply.']],
 note:'Verified Maya by callback, unlocked mchen and confirmed sign-in with the existing password.',
 distract:['Changed Maya’s password and removed a sign-in restriction.','Re-enabled mchen after finding the account disabled.'],
 lesson:'A lockout and a disabled account are different conditions. Maya still knew her password, so an unlock was enough.'},
 {title:'Forgotten password',type:'Incident',priority:'Normal',who:'Jordan Blake',face:1,dept:'Marketing',target:'jblake',
 msg:'I forgot my password after vacation. I’m at the service desk with my staff badge and need a reset.',
 auth:'Verify identity',question:'Jordan is standing at the desk. How should you check identity?',
 options:['Match the badge and photo to the staff record using the approved desk process.','Accept a business card with the right name.','Ask which manager approved the vacation.'],
 reason:'Public information or details about leave are weak evidence. Follow the approved in-person identity check.',
 yes:'Badge and staff record match. Use a temporary password, require a change at next logon and deliver it in person.',
 work:'Reset the password',test:'Test sign-in',result:'Jordan received the temporary password in person, changed it and signed in.',
 steps:[['reset','Select Jordan and look in Actions for Reset password.','Select Jordan Blake, then Actions and Reset password. Generate a temporary password, require a change and choose in-person delivery.']],
 note:'Verified the badge, issued a temporary password in person and confirmed a successful password change.',
 distract:['Unlocked the account and confirmed the old password worked.','Issued a permanent password and sent a copy by email.'],
 lesson:'A forgotten password requires a reset. Use approved delivery and keep passwords out of ticket notes.'},
 {title:'Missing invoice access',type:'Request',priority:'Normal',who:'Sofia Diaz',face:2,dept:'Operations',target:'sdiaz',
 msg:'I need to view invoices for the quarterly review. I don’t need to change them. My request is FIN-77.',
 auth:'Review approval',question:'Which record should you check before changing access?',
 options:['Check FIN-77 in the request portal for the data owner’s signed approval.','Treat the ticket number as approval.','Copy the permissions of someone in Finance.'],
 reason:'A request is not approval. The data owner must authorize the exact resource and access level.',
 yes:'The Finance owner approved read-only access to Invoices for sdiaz. No edit rights or mail lists.',
 work:'Grant read-only access',test:'Check access',result:'In a fresh session Sofia can read invoices. The edit test was denied as expected.',
 steps:[['add:Invoices-Read','Check the Member Of tab and choose a security group with only the required access.','Open Sofia Diaz, then Member Of and Add group. Choose Invoices-Read, check the name and confirm both dialogs.']],
 note:'Verified FIN-77, added sdiaz to Invoices-Read and confirmed read access with no edit rights.',
 distract:['Joined the invoice mailing list and confirmed access to the files.','Granted edit rights temporarily to avoid a second request.'],
 lesson:'Security groups can grant access to shared resources. A distribution group only delivers mail. Match the approved permission level.'},
 {title:'Kiosk policy missing',type:'Incident',priority:'Normal',who:'Riley Wu',face:7,dept:'Operations',target:'ORB-K14',
 msg:'The new lobby kiosk ORB-K14 is still in Staging. Please move its computer object into the Kiosks OU under change CHG-16.',
 auth:'Check work order',question:'How do you confirm which device to move?',
 options:['Match the inventory tag and destination to the approved change record.','Use the name of the last computer you worked on.','Apply the kiosk policy to every workstation.'],
 reason:'A policy change can affect many devices. Verify both the exact object and its approved destination.',
 yes:'CHG-16 confirms ORB-K14 and the Kiosks organizational unit. The lab simulates a policy refresh during testing.',
 work:'Move the computer',test:'Check policy',result:'Inventory now shows ORB-K14 in Kiosks. The simulated policy refresh applied the lobby profile.',
 steps:[['move:Kiosks','Open Computers and find ORB-K14. Check the current organizational unit.','Select ORB-K14 in Computers. Choose Actions, Move, then Kiosks.']],
 note:'Matched ORB-K14 to CHG-16, moved the computer to Kiosks and checked the applied policy.',
 distract:['Moved Riley’s user account into a kiosk group.','Reconfigured the whole domain to use the lobby profile.'],
 lesson:'An organizational unit (OU) organizes directory objects. A Group Policy linked to an OU can affect computers there. Real policy changes can take time.'},
 {title:'A new support hire',type:'Request',priority:'Normal',who:'Riley Wu',face:7,dept:'Operations',target:'ashah',
 msg:'Ari Shah starts today. HR-81 requests login ashah in the Support OU with access to the support ticket queue.',
 auth:'Review HR request',question:'Which source authorizes the new account and its permissions?',
 options:['Check the signed HR record and the approved Support access template.','Copy a support lead’s memberships.','Create the account from a forwarded message alone.'],
 reason:'An approved HR record and role template define identity, start date and permitted access.',
 yes:'HR-81 confirmed. Create Ari Shah (ashah) in Support, require a password change and grant Support-Desk membership.',
 work:'Set up Ari’s access',test:'Check setup',result:'Ari’s staged account passed the onboarding checks and is ready for a first-logon password change.',
 steps:[['create','Use New user. Match the name, logon and OU to the HR record.','Choose New user. Enter Ari Shah and ashah, select Support, generate a temporary password and require a change at next logon.'],['add:Support-Desk','Check the new user’s group memberships.','Open Ari Shah, then Member Of and Add group. Choose Support-Desk.']],
 note:'Created ashah in Support under HR-81, required a first-logon password change and verified Support-Desk access.',
 distract:['Cloned all memberships from a senior support lead.','Created a shared Support login with a permanent password.'],
 lesson:'A user’s OU and security groups serve different purposes. Placing Ari in Support does not itself grant queue access.'},
 {title:'Department transfer',type:'Request',priority:'High',who:'Eli Brooks',face:3,dept:'Support',target:'ebrooks',
 msg:'I moved from Support to Marketing today. HR-94 says I need the Marketing OU and Creative-Edit instead of Support-Desk.',
 auth:'Review transfer',question:'What must you confirm before processing this transfer?',
 options:['Verify the effective date and approved old and new access in HR-94.','Keep both sets of privileges just in case.','Use the department on Eli’s email signature.'],
 reason:'Base transfers on the approved role change and its effective date. Remove access no longer needed.',
 yes:'HR-94 is effective today. Remove Support-Desk, move ebrooks to Marketing and add Creative-Edit.',
 work:'Update role and access',test:'Check both roles',result:'After a new sign-in, Eli can edit artwork and can no longer open the support queue. The OU is Marketing.',
 steps:[['remove:Support-Desk','Check Eli’s old access in Member Of.','Open Eli Brooks and remove Support-Desk under Member Of.'],['move:Marketing','Check which OU contains ebrooks.','Select Eli, choose Actions, Move and select Marketing.'],['add:Creative-Edit','Check that Eli has the approved group for editing artwork.','Open Eli’s Member Of tab and add Creative-Edit.']],
 note:'Processed HR-94, moved ebrooks to Marketing, replaced Support-Desk with Creative-Edit and tested both permissions.',
 distract:['Added Marketing access and kept Support-Desk as a backup.','Moved Eli to Marketing and assumed group membership updated automatically.'],
 lesson:'Transfers can leave stale privileges behind. Check both what the user gained and what they lost.'},
 {title:'Contract ended',type:'Request',priority:'High',who:'Riley Wu',face:7,dept:'Operations',target:'oreed',
 msg:'Owen Reed’s contract ended. HR-99 says to block new sign-ins, preserve his account and remove Build-Read.',
 auth:'Check authorization',question:'Who can authorize blocking Owen’s account under Orbit policy?',
 options:['The signed offboarding workflow with Owen’s ID and effective time.','A coworker who says Owen has left.','An anonymous chat claiming to be Owen.'],
 reason:'Blocking an account affects availability. Confirm the approved HR workflow, identity and effective time.',
 yes:'HR-99 confirmed for oreed, effective now. Disable the account and remove Build-Read. The security team handles active sessions.',
 work:'End contractor access',test:'Check offboarding',result:'New sign-ins are blocked and Build-Read is absent. The account is preserved. Security has the session review.',
 steps:[['disable','Block new sign-ins while keeping the directory record.','Select Owen Reed, then Actions and Disable account. Confirm the change.'],['remove:Build-Read','Check Owen’s remaining project access.','Open Owen Reed, select Member Of and remove Build-Read.']],
 note:'Disabled oreed per HR-99, removed Build-Read, verified the record and referred existing sessions to Security.',
 distract:['Deleted the account and archived the user’s password.','Disabled the account and assumed every active session ended immediately.'],
 lesson:'Disabling preserves the account record. Existing sessions may need separate action. Follow the organization’s offboarding process.'},
 {title:'Urgent reset request',type:'Incident',priority:'High',who:'Alex Kim',face:4,dept:'Finance',target:'akim',
 msg:'I’m on a deadline and my work phone is unavailable. Please reset my password and send it to my personal email now.',
 auth:'Verify identity',question:'The caller insists there is no time. What should you do?',
 options:['Try the approved callback using the registered number on file.','Use the caller’s new personal email as proof.','Treat urgency and a correct employee name as verification.'],
 reason:'Urgency cannot replace identity checks. Use a channel already registered with the organization.',
 yes:'The real Alex answered the registered number and denied requesting a reset. Leave akim unchanged and report impersonation.',
 work:'Handle the mismatch',test:'Check handoff',result:'Security accepted the suspected impersonation report. Alex’s account and password are unchanged.',
 steps:[['escalate','A failed identity check requires a handoff without an account change.','Use Escalate case on the ticket and choose Security with no directory changes.']],
 note:'Registered callback reached Alex, who denied the request. Escalated suspected impersonation to Security without a reset.',
 distract:['Sent a temporary password to the personal email to meet the deadline.','Closed as a forgotten password without documenting the failed check.'],
 lesson:'Sometimes the correct resolution is to make no directory change. Record the discrepancy and follow the escalation procedure.'}
];
// The sandbox uses the same change and verification rules as the first three shift tickets.
const lessons=[
 {title:'Clear a lockout',type:'Incident',priority:'High',who:'Nina Park',face:6,dept:'Support',target:'npark',
 msg:'I had Caps Lock on. Windows locked me out, but I know my password. Can you get me back in?',
 auth:'Verify identity',question:'Nina calls from a borrowed phone. How do you confirm who’s calling?',
 options:['Call the number on Nina’s staff record and follow the identity check.','Have the caller read out the password.','Call the new number the caller provides.'],
 reason:'A caller can supply their own number. Use contact details the company already verified. Never ask for a password.',
 yes:'Nina passed the registered callback. The staff record lists npark in Support. She remembers her password.',
 work:'Unlock the account',test:'Test sign-in',result:'Nina signed in with her existing password. No reset was needed.',
 steps:[['unlock','Find npark and inspect the Account tab.','Search for npark. Open Nina Park’s Properties, choose Account, check Unlock account and select Apply.']],
 note:'Verified Nina by callback, unlocked npark and confirmed sign-in with the existing password.',
 distract:['Reset Nina’s password and emailed a replacement.','Enabled a disabled account and left the result untested.'],
 lesson:'A lockout can follow repeated failed attempts. An account an administrator disabled is a different issue.',
 windows:'Open the user’s Properties → Account. Confirm the lockout, select Unlock account, then Apply or OK.',
 quiz:'Another caller can’t sign in. The account says Disabled. What now?',
 answers:['Check why it was disabled and who can authorize a change.','Check Unlock account and apply it.','Reset the password immediately.'],
 explain:'Unlocking clears a lockout. It does not reverse an administrative decision to disable an account.'},
 {title:'A forgotten password',type:'Incident',priority:'Normal',who:'Theo Bell',face:5,dept:'Operations',target:'tbell',
 msg:'I’m at the help desk with my badge. I forgot my Windows password. I haven’t been locked out.',
 auth:'Verify identity',question:'Which check does Orbit approve at the counter?',
 options:['Match Theo and the badge to the staff photo and record.','Accept the badge without checking the photo.','Ask for a previous password.'],
 reason:'A badge can be borrowed. Match the person to the staff record using the approved in-person process.',
 yes:'Photo and badge match tbell. Issue a temporary password in person and require a change at next logon.',
 work:'Reset the password',test:'Test sign-in',result:'Theo received the temporary password privately, changed it at sign-in and reached the desktop.',
 steps:[['reset','Find tbell and select Reset password.','Select Theo Bell → Actions → Reset password. Generate a temporary password, require a change at next logon and choose in-person delivery.']],
 note:'Matched Theo’s badge to his record, reset tbell in person and confirmed the first-logon password change.',
 distract:['Cleared a lockout and confirmed the previous password worked.','Sent the new password to a personal address and left it permanent.'],
 lesson:'A reset replaces a forgotten password. It does not prove who is asking. Use your organization’s private delivery process.',
 windows:'Right-click the user → Reset Password. Enter and confirm an approved temporary password, set the next-logon requirement and click OK. Generate and Delivery are game controls.',
 quiz:'Theo asks you to paste the temporary password into the ticket. What should you record?',
 answers:['The verification, reset, delivery method and outcome. Omit the password.','The password, so the next agent can read it.','Only the password and the user’s name.'],
 explain:'Ticket history may be visible to other people. Document what happened without including credentials.'},
 {title:'Read the build reports',type:'Request',priority:'Normal',who:'Zoe Cruz',face:4,dept:'Engineering',target:'zcruz',
 msg:'I need to read build reports for this week’s release. I don’t need to edit them. My request is ENG-23.',
 auth:'Review approval',question:'What establishes the level of access Zoe should receive?',
 options:['The resource owner’s approval for zcruz in ENG-23.','A teammate’s list of group memberships.','The fact that Zoe works in Engineering.'],
 reason:'An OU or job title alone does not authorize a change. Check the resource owner’s decision for this user.',
 yes:'ENG-23 authorizes zcruz to view build reports only. Editing and email subscriptions are outside the request.',
 work:'Grant read-only access',test:'Check access',result:'In a fresh session, Zoe can read build reports. An attempt to edit a report was denied.',
 steps:[['add:Build-Read','Open Member Of and look for the group matching the approval.','Find zcruz → Properties → Member Of → Add group. Choose Build-Read, Check Names, then confirm both dialogs.']],
 note:'Checked ENG-23, added zcruz to Build-Read, verified reading works and editing is denied.',
 distract:['Added Zoe to the announcements list and assumed she could read the files.','Granted edit access because a teammate had it.'],
 lesson:'A security group can grant permissions to a resource. Test that the required action works and that extra access is still denied.',
 windows:'Open Properties → Member Of → Add. Enter the security group, use Check Names, verify the result, then OK in both dialogs.',
 quiz:'Check Names resolves a group with edit rights. The approval says read only. What should you do?',
 answers:['Go back and select the approved read-only security group.','Accept it because Windows found a match.','Add both groups and let the user decide.'],
 explain:'Check Names finds an object. It cannot tell you whether a change is approved.'}
];
function lessonRoster(){return [
 employee('npatel','Nina Patel','Support',0),
 employee('npark','Nina Park','Support',6,'Locked','Support-Desk'),
 employee('jlee','Jules Lee','Marketing',3),
 employee('tbell','Theo Bell','Operations',5),
 employee('tbeck','Theo Beck','Finance',1,'Enabled','Invoices-Read'),
 employee('zcruz','Zoe Cruz','Engineering',4),
 employee('rkhan','Robin Khan','Engineering',7,'Enabled','Build-Read'),
 employee('wli','Will Li','Support',2,'Disabled')
]}
const isPractice=s=>s.mode==='Training';
const caseSet=s=>isPractice(s)?lessons:tickets;
const practiceGroups=groups.concat([
 {id:'Build-Edit',name:'Build-Edit',type:'group',ou:'Groups',kind:'Security',desc:'Read and edit build reports.'},
 {id:'Build-News',name:'Build-News',type:'group',ou:'Groups',kind:'Distribution',desc:'Email updates about builds.'}
]);
const groupList=s=>isPractice(s)?practiceGroups:groups;
const ticketID=(i,training=false)=>training?'LAB-0'+(i+1):'HD-'+(1042+i);
function startState(mode='Guided'){
 return {version:1,mode,index:0,users:mode==='Training'?lessonRoster():roster(),machines:computers.map(x=>({...x})),history:[],cases:caseSet({mode}).map(()=>({auth:false,done:[],tested:false,closed:false,errors:0,hints:0,score:0}))}
}
const listObjects=s=>s.users.concat(groupList(s),s.machines);
const lookup=(s,id)=>listObjects(s).find(o=>o.id===id);
const pendingSteps=(s,i=s.index)=>caseSet(s)[i].steps.filter(([code])=>!s.cases[i].done.includes(code));
const points=(s,r)=>isPractice(s)?0:Math.max(25,(s.mode==='Guided'?100:125)-r.errors*10);
const total=s=>s.cases.reduce((sum,r)=>sum+r.score,0);
function verifyResult(s,i=s.index){
 let q=s.cases[i],o=lookup(s,caseSet(s)[i].target);
 if(!q.auth||pendingSteps(s,i).length||!o)return false;
 switch(i){
 case 0:return o.status==='Enabled'&&!o.reset;
 case 1:return o.reset&&!o.change&&o.delivered;
 case 2:return o.groups.includes(isPractice(s)?'Build-Read':'Invoices-Read')&&!o.groups.includes(isPractice(s)?'Build-Edit':'Invoices-Edit');
 case 3:return o.ou==='Kiosks';
 case 4:return o.name==='Ari Shah'&&o.ou==='Support'&&o.change&&o.groups.includes('Support-Desk');
 case 5:return o.ou==='Marketing'&&!o.groups.includes('Support-Desk')&&o.groups.includes('Creative-Edit');
 case 6:return o.status==='Disabled'&&!o.groups.includes('Build-Read');
 case 7:return !o.reset&&q.done.includes('escalate')
 }
}
function applyChange(s,id,code,fields={}){
 const q=s.cases[s.index],t=caseSet(s)[s.index],o=lookup(s,id),todo=pendingSteps(s),[action,value]=code.split(':');
 if(q.closed||q.tested)return 'This ticket has passed its checks. Finish documenting it before doing other work.';
 if(!q.auth)return 'The ticket needs verification first. Use the verification button on the Help Desk ticket.';
 if(s.index===7&&action!=='escalate')return 'Alex denied the request. Do not change any account. Escalate the case to Security.';
 if(id!==t.target)return 'That object is outside this request. Check the exact name or logon on the ticket.';
 if(!todo.some(([k])=>k===code)){
 if(action==='add'&&groupList(s).some(g=>g.id===value&&g.kind==='Distribution'))return 'That is a distribution group for email. File access requires an appropriate security group.';
 if(action==='add'&&['Invoices-Edit','Build-Edit'].includes(value)&&s.index===2)return 'Edit allows more than the approved read-only access. Use the least privilege that meets the request.';
 if(action==='reset'&&s.index===0)return 'The caller remembers the password. Check the lockout status instead of changing the password.';
 if(action==='unlock'&&s.index===1)return 'The caller forgot the password. Unlocking alone cannot issue one.';
 return 'That change is outside the approved scope. Review the ticket details and the current state of the object.'
 }
 if(action!=='create'&&!o)return 'Create the requested user first.';
 switch(action){
 case 'unlock':o.status='Enabled';break;
 case 'reset':
 if(!fields.generated||!fields.change)return 'Generate a temporary password and require a change at next logon.';
 if(fields.delivery!=='desk')return 'Only a verified in-person handoff is approved for this reset.';
 Object.assign(o,{reset:true,delivered:true,change:true});break;
 case 'move':o.ou=value;break;
 case 'disable':o.status='Disabled';break;
 case 'create':
 if(o||fields.name!=='Ari Shah'||fields.ou!=='Support')return 'Match the full name and organizational unit to Ari’s approved HR record.';
 if(!fields.generated||!fields.change)return 'Use a temporary password and require a change at next logon.';
 s.users.push({...employee('ashah','Ari Shah','Support',8),change:true});break;
 case 'add':if(o.groups.includes(value))return 'This user already has that group.';o.groups.push(value);break;
 case 'remove':o.groups=o.groups.filter(g=>g!==value);break;
 case 'escalate':if(value||fields.team!=='security')return 'The account owner denied the reset. Route suspected impersonation to Security.';break;
 default:return 'Unknown change.'
 }
 q.done.push(code);return ''
}
// A save is only data, and anyone using this browser can edit it. Rebuild the shift by
// replaying the approved steps it lists, so nothing else in it reaches the page.
const whole=(n,max)=>Number.isInteger(n)?Math.min(Math.max(n,0),max):0;
const approved={name:'Ari Shah',ou:'Support',generated:true,change:true,delivery:'desk',team:'security'};
function restoreState(raw,training=false){
 const set=training?lessons:tickets;
 if(raw?.version!==1||isPractice(raw)!==training||!Array.isArray(raw.cases)||raw.cases.length!==set.length)return null;
 const s=startState(training?'Training':raw.mode==='Challenge'?'Challenge':'Guided');
 raw.cases.forEach((old,i)=>{
  const q=s.cases[i],done=Array.isArray(old?.done)?old.done:[];
  s.index=i;q.auth=old?.auth===true;
  for(const [code] of set[i].steps)if(done.includes(code))applyChange(s,set[i].target,code,approved);
  if(old?.tested===true)testWork(s);
  q.closed=q.tested&&old.closed===true;q.score=q.closed&&!training?whole(old.score,125):0;
  q.errors=whole(old?.errors,9999);q.hints=whole(old?.hints,9999);
  if(training&&q.closed&&old.recalled===true)q.recalled=true
 });
 s.index=whole(raw.index,set.length-1);
 s.history=(Array.isArray(raw.history)?raw.history:[]).filter(e=>typeof e?.text==='string').slice(-400).map(e=>({ticket:whole(e.ticket,set.length-1),text:e.text}));
 return s
}
function testWork(s){
 const q=s.cases[s.index];
 if(s.index===1&&q.done.includes('reset'))lookup(s,caseSet(s)[s.index].target).change=false;
 if(verifyResult(s))q.tested=true;
 return q.tested
}

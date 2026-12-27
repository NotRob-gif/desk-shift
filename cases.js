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
 steps:[['add:Invoices-Read','Check the Member Of tab and choose a security group with only the required access.','Open Sofia Diaz, then Member Of and Add group. Choose Invoices-Read.']],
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
const ticketID=i=>'HD-'+(1042+i);
function startState(mode='Guided'){
 return {version:1,mode,index:0,users:roster(),machines:computers.map(x=>({...x})),history:[],cases:tickets.map(()=>({auth:false,done:[],tested:false,closed:false,errors:0,hints:0,score:0}))}
}
const listObjects=s=>s.users.concat(groups,s.machines);
const lookup=(s,id)=>listObjects(s).find(o=>o.id===id);
const pendingSteps=(s,i=s.index)=>tickets[i].steps.filter(([code])=>!s.cases[i].done.includes(code));
const points=(s,r)=>Math.max(25,(s.mode==='Guided'?100:125)-r.errors*10);
const total=s=>s.cases.reduce((sum,r)=>sum+r.score,0);
function verifyResult(s,i=s.index){
 let q=s.cases[i],o=lookup(s,tickets[i].target);
 if(!q.auth||pendingSteps(s,i).length||!o)return false;
 switch(i){
 case 0:return o.status==='Enabled'&&!o.reset;
 case 1:return o.reset&&!o.change&&o.delivered;
 case 2:return o.groups.includes('Invoices-Read')&&!o.groups.includes('Invoices-Edit');
 case 3:return o.ou==='Kiosks';
 case 4:return o.name==='Ari Shah'&&o.ou==='Support'&&o.change&&o.groups.includes('Support-Desk');
 case 5:return o.ou==='Marketing'&&!o.groups.includes('Support-Desk')&&o.groups.includes('Creative-Edit');
 case 6:return o.status==='Disabled'&&!o.groups.includes('Build-Read');
 case 7:return !o.reset&&q.done.includes('escalate')
 }
}
function applyChange(s,id,code,fields={}){
 const q=s.cases[s.index],t=tickets[s.index],o=lookup(s,id),todo=pendingSteps(s),[action,value]=code.split(':');
 if(q.closed||q.tested)return 'This ticket has passed its checks. Finish documenting it before doing other work.';
 if(!q.auth)return 'The ticket needs verification first. Use the verification button on the Help Desk ticket.';
 if(s.index===7&&action!=='escalate')return 'Alex denied the request. Do not change any account. Escalate the case to Security.';
 if(id!==t.target)return 'That object is outside this request. Check the exact name or logon on the ticket.';
 if(!todo.some(([k])=>k===code)){
 if(action==='add'&&value==='Invoices-News')return 'That is a distribution group for email. File access requires an appropriate security group.';
 if(action==='add'&&value==='Invoices-Edit'&&s.index===2)return 'Edit allows more than the approved read-only access. Use the least privilege that meets the request.';
 if(action==='reset'&&s.index===0)return 'Maya remembers her password. Check the lockout status instead of changing her password.';
 if(action==='unlock'&&s.index===1)return 'Jordan forgot the password. Unlocking alone cannot issue one.';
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
function testWork(s){
 const q=s.cases[s.index];
 if(s.index===1&&q.done.includes('reset'))lookup(s,'jblake').change=false;
 if(verifyResult(s))q.tested=true;
 return q.tested
}

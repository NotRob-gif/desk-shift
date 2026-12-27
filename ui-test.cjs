// Offline UI smoke test using a minimal set of DOM stubs. No external packages.

const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Desk-Shift-V1-Offline.html','utf8'),body=html.split('<script>')[1].split('</script>')[0];
const run=()=>{
const widgets=new Map(),memory=new Map();
function node(id){
 if(!widgets.has(id))widgets.set(id,{
   id,innerHTML:'',className:'',style:{},classList:{add(){},remove(){},toggle(){}},dataset:{},scrollTop:0,
   focus(){},insertAdjacentHTML(){},remove(){},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelector(sel){return sel.includes('checked')?{value:pendingSteps(S)[0][0].split(':')[1]}:node(sel)},querySelectorAll(){return []},scrollIntoView(){},getBoundingClientRect(){return{top:74,left:100,bottom:77}},getContext(){const grad={addColorStop(){}};return {createLinearGradient:()=>grad,createRadialGradient:()=>grad,fillRect(){}}},lastElementChild:{}
 });
 return widgets.get(id)
}
const document={getElementById:node,body:node('body'),head:node('head'),addEventListener(){},querySelectorAll(){return []},querySelector(){return null}},window={addEventListener(){},matchMedia(){return {matches:innerWidth<=940}}},matchMedia=window.matchMedia,scrollTo=()=>{},setInterval=()=>{},innerHeight=800,localStorage={getItem(k){return memory.get(k)},setItem(k,v){memory.set(k,v)}};
};
const test=()=>{
const check=(elem,match)=>{assert($(elem).innerHTML.includes(match),elem+' must contain '+match)};
const action=(k,id)=>{if(id)check(id,`data-do="${k}"`);dispatch({dataset:{do:k}})};
check('title','Created by <strong>NotRob-gif');check('title','href="https://github.com/NotRob-gif"');action('sound');action('guide','title');action('guide:about','dialog');action('close');action('play','title');check('desk','Maya Chen');check('rows','Locked');action('queue','desk');check('dialog','HD-1049');action('pick:0','dialog');
const modal=(k)=>action(k,'dialog'),props=(k)=>{action('props','ad');modal('tab:'+k)},act=k=>{action('actions','ad');action(k,'popup')};
for(let i=0;i<8;i++){
 assert.equal(S.index,i);action('auth','desk');modal('verify:0');modal(i===7?'workdesk':'work');
 if(i!==4&&i!==7){check('rows',T().target);pick(T().target)}
 if(i===0){action('hint','coach');action('close');props('Account');$('unlock').checked=true;modal('applyAccount')}
 if(i===1){act('reset');modal('generate');$('changePw').checked=true;$('delivery').value='desk';modal('setPw')}
 if(i===2||i===4||i===5){
  if(i===4){action('new','ad');$('fullName').value='Ari Shah';$('unit').value='Support';$('newId').value='ashah';modal('nextNew');modal('generate');$('changePw').checked=true;modal('create')}
  if(i===5){props('Member Of');modal('remove:Support-Desk');modal('drop:Support-Desk');act('move');$('moveTo').value='Marketing';modal('doMove')}
  props('Member Of');modal('add');modal('suggest:'+pendingSteps(S)[0][0].split(':')[1]);modal('checkNames');modal('join');modal('commitGroup')
 }
 if(i===3){act('move');$('moveTo').value='Kiosks';modal('doMove')}
 if(i===6){act('disable');modal('power');props('Member Of');modal('remove:Build-Read');modal('drop:Build-Read')}
 if(i===7){action('escalate','desk');modal('route:0')}
 assert.equal(pendingSteps(S).length,0);action('test','desk');modal('notes');modal('note:0');assert(Q().closed);if(i===0)check('dialog','0 mistakes · 1 hint ·');
 if(i!==7){modal('next');if(i===2)action('folder:Computers')}else{modal('report');check('dialog','Perfect shift!');modal('lab');check('dialog','Find the right record');modal('report');modal('home');check('title','Shift report')}
}
const prev=memory.get(KEY),record=memory.get(BEST);
action('train','title');modal('begin');assert(inTraining());check('dialog','dsa.msc');
$('runBox').value='unrecognized';modal('launch');assert.equal(S.tour,0);
$('runBox').value='DSA.MSC';modal('launch');
for(const kind of ['user','computer','group','ou']){
 const n=S.tour;
 modal(kind==='user'?'identify:computer':'identify:user');assert.equal(S.tour,n);
 dispatch({dataset:{do:'identify:'+kind},classList:{add(){}}});
 assert.equal($('tourNext').disabled,false);modal('tourNext')
}
assert(S.oriented);check('desk','Nina Park');check('desk','LAB-01');
action('guide');modal('guide:windows');check('dialog','Remote Server Administration Tools');modal('close');
for(let i=0;i<3;i++){
 assert.equal(S.index,i);assert.equal(numberFor(i),'LAB-0'+(i+1));
 action('auth','desk');modal('verify:1');assert(!Q().auth);
 modal('verify:0');modal('work');
 if(i===0){
  pick('npatel');props('Account');$('unlock').checked=true;modal('applyAccount');assert(!Q().done.length);modal('close');
  action('home');assert.equal(memory.get(KEY),prev);practiceSave=null;readTraining();check('title','Resume training');action('train');assert(Q().auth);
  pick('npark');props('Account');$('unlock').checked=true;modal('applyAccount');assert.equal(lookup(S,'npark').status,'Enabled')
 }else if(i===1){
  pick('tbell');act('reset');modal('generate');$('changePw').checked=true;$('delivery').value='chat';modal('setPw');assert(!lookup(S,'tbell').reset);
  $('delivery').value='desk';modal('setPw');assert(lookup(S,'tbell').change)
 }else{
  pick('zcruz');props('Member Of');modal('add');$('groupName').value='missing';modal('checkNames');assert($('groupOK').disabled);
  modal('suggest:Build-Edit');modal('checkNames');modal('join');modal('commitGroup');assert(!lookup(S,'zcruz').groups.includes('Build-Edit'));
  modal('add');$('groupName').value=' build-read ';modal('checkNames');assert.equal(checkedGroup,'Build-Read');
  modal('join');assert(!lookup(S,'zcruz').groups.includes('Build-Read'));modal('commitGroup');assert(lookup(S,'zcruz').groups.includes('Build-Read'))
 }
 action('test','desk');assert(Q().tested);modal('notes');modal('note:0');assert(Q().closed);
 modal('recall:2');assert(!Q().recalled);modal('recall:0');assert(Q().recalled);check('dialog','In Windows ADUC');
 assert.equal(total(S),0);assert.equal(memory.get(KEY),prev);assert.equal(memory.get(BEST),record);
 if(i<2)modal('next')
}
modal('graduate');modal('savedShift');assert(!inTraining());check('dialog','Perfect shift!');assert.equal(memory.get(KEY),prev);
action('home');action('train','title');modal('begin');assert(!Q().closed);modal('launchAD');assert.equal(S.tour,1);
action('close');assert(isTitle);assert(!inTraining());
S=startState();save();intro();action('train');assert(inTraining());graduation();modal('start:Challenge');
assert.equal(S.mode,'Challenge');assert.equal(S.cases.length,8);assert.equal(total(S),0);check('desk','Maya Chen');check('coach','Brief');
assert(!lookup(S,'npark'));assert.equal(lookup(S,'mchen').status,'Locked');
console.log('Tour, three practice cases, retries, name checks, separate saves, graduation and Challenge start OK.');
console.log('UI logic, all 8 tickets, summary and opening credit markup OK, viewport branch',innerWidth);
}
const unpack=fn=>fn.toString().slice(fn.toString().indexOf('{')+1,-1);
for(const w of [390,1366])new Function('assert','innerWidth',unpack(run)+'\n'+body+'\n'+unpack(test))(assert,w)

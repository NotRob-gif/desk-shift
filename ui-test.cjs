// Offline UI smoke test using a minimal set of DOM stubs. No external packages.

const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/Desk-Shift-V1-Offline.html','utf8'),body=html.split('<script>')[1].split('</script>')[0];
const run=()=>{
const widgets=new Map();
function node(id){
 if(!widgets.has(id))widgets.set(id,{
   id,innerHTML:'',className:'',style:{},classList:{add(){},remove(){},toggle(){}},dataset:{},scrollTop:0,
   focus(){},insertAdjacentHTML(){},remove(){},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelector(sel){return sel.includes('checked')?{value:pendingSteps(S)[0][0].split(':')[1]}:node(sel)},querySelectorAll(){return []},scrollIntoView(){},getBoundingClientRect(){return{top:74,left:100,bottom:77}},getContext(){const grad={addColorStop(){}};return {createLinearGradient:()=>grad,createRadialGradient:()=>grad,fillRect(){}}},lastElementChild:{}
 });
 return widgets.get(id)
}
const document={getElementById:node,body:node('body'),head:node('head'),addEventListener(){},querySelectorAll(){return []},querySelector(){return null}},window={addEventListener(){},matchMedia(){return {matches:innerWidth<=940}}},matchMedia=window.matchMedia,scrollTo=()=>{},setInterval=()=>{},innerHeight=800,localStorage={getItem(){return null},setItem(){}};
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
  props('Member Of');modal('add');modal('join')
 }
 if(i===3){act('move');$('moveTo').value='Kiosks';modal('doMove')}
 if(i===6){act('disable');modal('power');props('Member Of');modal('remove:Build-Read');modal('drop:Build-Read')}
 if(i===7){action('escalate','desk');modal('route:0')}
 assert.equal(pendingSteps(S).length,0);action('test','desk');modal('notes');modal('note:0');assert(Q().closed);if(i===0)check('dialog','0 mistakes · 1 hint ·');
 if(i!==7){modal('next');if(i===2)action('folder:Computers')}else{modal('report');check('dialog','Perfect shift!');modal('home');check('title','Shift report')}
}
console.log('UI logic, all 8 tickets, summary and opening credit markup OK, viewport branch',innerWidth);
}
const unpack=fn=>fn.toString().slice(fn.toString().indexOf('{')+1,-1);
for(const w of [390,1366])new Function('assert','innerWidth',unpack(run)+'\n'+body+'\n'+unpack(test))(assert,w)

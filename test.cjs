const fs=require('node:fs'),assert=require('node:assert/strict'),read=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const tests=()=>{
 for(const mode of ['Guided','Challenge']){
  const s=startState(mode);
  for(let i of [4,2,3,7,0,6,1,5]){
    s.index=i;
    const t=tickets[i],q=s.cases[i],id=t.target;
    assert(!testWork(s));
    assert(applyChange(s,id,t.steps[0][0]));
    q.auth=true;
    assert(applyChange(s,'pnair',t.steps[0][0]));
    assert(applyChange(s,id,'enable'));
    if(i===0)assert(applyChange(s,id,'reset'));
    if(i===1)assert(applyChange(s,id,'reset',{generated:true,change:false,delivery:'desk'}));
    if(i===2)assert(applyChange(s,id,'add:Invoices-Edit'));
    if(i===3)assert(applyChange(s,id,'move:Workstations'));
    if(i===4)assert(applyChange(s,id,'create',{name:'Ari Shah',ou:'Finance'}));
    if(i===7)assert(applyChange(s,id,'reset'));
    for(let [k] of t.steps){
      assert(!testWork(s));assert.equal(applyChange(s,id,k,{name:'Ari Shah',ou:'Support',generated:true,change:true,delivery:'desk',team:'security'}),'');
      assert(applyChange(s,id,k));
    }
    assert.equal(testWork(s),true);assert.equal(verifyResult(JSON.parse(JSON.stringify(s))),true);q.closed=true;q.score=points(s,q);
  }
  assert.equal(lookup(s,'pnair').status,'Disabled');
  assert.equal(lookup(s,'akim').status,'Enabled');
  assert.equal(lookup(s,'ORB-K41').ou,'Kiosks');
  assert.equal(lookup(s,'oreed').groups.length,1);
  assert.equal(lookup(s,'ebrooks').groups.includes('Support-Desk'),false);
  assert.equal(total(s),mode==='Guided'?800:1000);assert(s.cases.every((q,i)=>verifyResult(s,i)));
  console.log(mode,'8/8 correct, wrong-target checks passed and state round-trip succeeded.')
 }
};
new Function('assert',read('cases.js')+'\n('+tests.toString()+')()')(assert)

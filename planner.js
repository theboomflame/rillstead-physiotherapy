(()=>{
const out=document.getElementById('steps');if(!out)return;
const choices=[...document.querySelectorAll('.choice')],heading=document.getElementById('context-title'), status=document.getElementById('status');
const content={
 first:['First visit',['Confirm the entrance and check-in point with your clinic.','Ask how the team sends appointment details and updates.','Ask for the information format you prefer.']],
 returning:['Returning visit',['Check the time and check-in details in your latest appointment confirmation.','Ask if the entrance or waiting area has changed.','Check how to contact reception if you need to reschedule.']],
 supporting:['Planning for someone else',['Check with the person how they want you to help and what information they want to share.','Ask the clinic how it handles an accompanying person.','Confirm arrival and access arrangements with the clinic before travelling.']]
};
const initial=new URLSearchParams(location.search).get('context');let active=Object.hasOwn(content,initial)?initial:'first';
function render(k,change){
 active=k;const [name,list]=content[k];heading.textContent=name;out.replaceChildren(...list.map(x=>{const li=document.createElement('li');li.textContent=x;return li;}));
 for(const b of choices)b.setAttribute('aria-pressed',String(b.dataset.context===k));
 if(change){const u=new URL(location.href);u.searchParams.set('context',k);history.replaceState(null,'',u.pathname+u.search+u.hash);status.textContent='Preparation notes updated: '+name+'.';}
}
for(const b of choices)b.addEventListener('click',()=>render(b.dataset.context,true));
document.getElementById('print').addEventListener('click',()=>window.print());
document.getElementById('download').addEventListener('click',()=>{
 const [name,list]=content[active];const blob=new Blob(['Rillstead / Illustrative preparation notes\n'+name+'\n\n'+list.map(x=>'- '+x).join('\n')+'\n\nFictional clinic design. No medical advice, actual appointment or patient record.\n'],{type:'text/plain;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rillstead-preparation-'+active+'.txt';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);status.textContent='Preparation notes downloaded.';
});
render(active,false);
})();


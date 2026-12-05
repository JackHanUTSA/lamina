import {buildFitmentBrief} from './fitment-brief.mjs';
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('main-nav');
menu.hidden=false;nav.classList.add('is-enhanced');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
const form=document.getElementById('fitment-form'),result=document.getElementById('brief-result'),output=document.getElementById('brief-output'),status=document.getElementById('brief-status');
let brief=null;
document.getElementById('create-brief').disabled=false;
form.addEventListener('submit',event=>{
 event.preventDefault();if(!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form));
 for(const key of Object.keys(data))data[key]=data[key].trim();
 if(!data.motorcycle){form.elements.motorcycle.setCustomValidity('Enter the motorcycle make and model.');form.elements.motorcycle.reportValidity();return;}
 brief=buildFitmentBrief(data);output.textContent=brief.text;result.hidden=false;status.textContent='Ready to copy or download. Not submitted.';output.focus();result.scrollIntoView({block:'start',behavior:'instant'});
});
form.elements.motorcycle.addEventListener('input',()=>form.elements.motorcycle.setCustomValidity(''));
document.getElementById('copy-brief').addEventListener('click',async()=>{
 if(!brief)return;
 try{await navigator.clipboard.writeText(brief.text);status.textContent='Copied. Nothing was sent from this page.';}
 catch{status.textContent='Clipboard access is unavailable. Use Download text, or select the brief and copy it manually.';output.focus();}
});
document.getElementById('download-brief').addEventListener('click',()=>{
 if(!brief)return;
 const url=URL.createObjectURL(new Blob([brief.text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=brief.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent='Text download prepared. Nothing was submitted.';
});

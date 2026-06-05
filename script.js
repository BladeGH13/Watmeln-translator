
function autoReadable(word){return word.replace(/e/g,'a').replace(/ph/g,'f');}

function autoFull(word){
 const v='aeiou';
 for(let i=0;i<word.length;i++){
  if(v.includes(word[i].toLowerCase()))
   return word.slice(0,i+1)+'t'+word.slice(i+1);
 }
 return word;
}

function doTranslate(mode){
 let words=document.getElementById('input').value.toLowerCase().split(/\s+/);
 let out=words.map(w=>{
   if(dictionary[w]) return dictionary[w][mode];
   return mode==='readable'?autoReadable(w):autoFull(w);
 });
 document.getElementById('output').value=out.join(' ');
}

function translateReadable(){doTranslate('readable');}
function translateFull(){doTranslate('full');}

function translateReverse(){
 let text=document.getElementById('input').value.toLowerCase();
 let reverse={};
 for(const k in dictionary){
   reverse[dictionary[k].readable]=k;
   reverse[dictionary[k].full]=k;
 }
 let out=text.split(/\s+/).map(w=>reverse[w]||w).join(' ');
 document.getElementById('output').value=out;
}

function copyOutput(){
 navigator.clipboard.writeText(document.getElementById('output').value);
}

function saveWord(){
 const e=document.getElementById('eng').value.toLowerCase();
 const r=document.getElementById('readable').value;
 const f=document.getElementById('full').value;
 if(!e)return;
 dictionary[e]={readable:r,full:f};
 localStorage.setItem('watmelnDictionary',JSON.stringify(dictionary));
 alert('Saved');
}

window.onload=()=>{
 const saved=localStorage.getItem('watmelnDictionary');
 if(saved) dictionary=JSON.parse(saved);

 document.getElementById('jsonFile').addEventListener('change',e=>{
   const file=e.target.files[0];
   if(!file) return;
   const reader=new FileReader();
   reader.onload=()=>{
      dictionary=JSON.parse(reader.result);
      localStorage.setItem('watmelnDictionary',JSON.stringify(dictionary));
      alert('Dictionary imported');
   };
   reader.readAsText(file);
 });
};

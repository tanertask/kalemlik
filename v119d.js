// ===== 1.19: şerit onarımları =====
(function(){
// Onay kutusu: seçili metni silmesin, satırın başına eklensin
document.addEventListener('click',ev=>{
 const b=ev.target.closest&&ev.target.closest('#ribbon button[title="Onay kutusu"],#ribbon button[aria-label="Onay kutusu"]');if(!b)return;
 const ed=document.querySelector('#editor');if(!ed||ed.offsetParent===null)return;
 ev.preventDefault();ev.stopImmediatePropagation();
 try{if(typeof restore==='function')restore()}catch(e){}
 const s=getSelection();if(!s.rangeCount||!ed.contains(s.anchorNode)){ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);s.removeAllRanges();s.addRange(r)}
 const r=s.getRangeAt(0);let n=r.startContainer;n=n.nodeType===1?n:n.parentElement;
 const blk=n.closest('p,div,li,h1,h2,h3,h4,blockquote')||ed;
 if(blk!==ed&&!blk.querySelector(':scope > input[type=checkbox]:first-child')){
  const cb=document.createElement('input');cb.type='checkbox';blk.insertBefore(document.createTextNode('\u00a0'),blk.firstChild);blk.insertBefore(cb,blk.firstChild);
  const rr=document.createRange();rr.setStart(blk.lastChild.nodeType===3?blk.lastChild:blk,blk.lastChild.nodeType===3?blk.lastChild.length:blk.childNodes.length);rr.collapse(true);s.removeAllRanges();s.addRange(rr);
 }else if(blk===ed){document.execCommand('insertHTML',false,'<input type="checkbox">&nbsp;')}
 ed.dispatchEvent(new Event('input',{bubbles:true}));
},true);
})();

'use strict';
for (const fig of document.querySelectorAll('figure[data-no]')) {
  const el = s=>fig.querySelector(s);
  const pick = el('select');
  if (pick) {
    pick.addEventListener('change',()=>{
      const d=pick.selectedOptions[0].dataset;
      el('.split p').textContent=d.lab;
      el('.split p:last-child').textContent=d.other;
    });
  }
  const slider = el('input');
  if (!slider) continue;
  const display = el('output');
  const result=el('.result');
  result.setAttribute('aria-live','polite');
  result.setAttribute('aria-atomic','true');
  const amount=el('.result b'), detail=el('.result span');
  const money=n=>'$'+Math.round(n).toLocaleString('en-US');
  function update() {
    const v=Number(slider.value);
    if(fig.dataset.no==='2'){
      display.value=(8+Math.floor(v/60))+':'+String(v%60).padStart(2,'0')+' am';
      const start=Math.max(60,v), b=Math.max(120-start,0);
      fig.querySelectorAll('.timed i').forEach((x,i)=>x.style.width=[start,240-start-b,b][i]/2.4+'%');
      amount.textContent=money(b);
      detail.textContent=b+' minutes billed';
    }else if(fig.dataset.no==='3'){
      display.value=v+' of 10';
      fig.querySelectorAll('.blocks i').forEach((x,i)=>x.classList.toggle('orange',i<v));
      amount.textContent=(50-4*v)+' min';
    }else{
      display.value=v+' of 60';
      const cost=(40+v)*16*40/60+180;
      el('.total').textContent=money(cost);
      el('.totalbar i').style.width=cost/12.5+'%';
      amount.textContent=money(Math.abs(800-cost));
      detail.textContent=(cost>800?'extra':'saved')+' per 100 issues';
    }
    slider.setAttribute('aria-valuetext',display.value);
  }
  slider.addEventListener('input',update);
  el('.reset').addEventListener('click',()=>{slider.value=slider.defaultValue;update()});
  update();
}
const progress=document.querySelector('.progress');
if(progress){
 const paint=()=>{progress.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight)))+')'};
 addEventListener('scroll',paint,{passive:true});
 addEventListener('resize',paint);
 addEventListener('pageshow',paint);
 document.fonts.ready.then(paint);
 paint();
}

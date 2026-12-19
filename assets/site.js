// SPDX-License-Identifier: MIT
(() => {
'use strict';
const {layers,tracks,chapters,stamps,packs}=window.MINGHUI;
const $=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0');
const time=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
function el(tag,text,cls){
  const e=document.createElement(tag);
  if(text!==undefined)e.textContent=text;
  if(cls)e.className=cls;
  return e;
}
function press(id,i){
  [...$(id).children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
}
function choice(parent,action,...nodes){
  const b=el('button');
  b.type='button'; b.append(...nodes); b.onclick=action; $(parent).append(b);
  return b;
}
const toggle=on=>{$('menu').setAttribute('aria-expanded',String(on));$('links').classList.toggle('open',on)};
$('menu').onclick=()=>toggle(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==$('menu'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const backdrops=[['不周山','layers/Crown-camera'],['白玉京','art/concept-2'],['第三夜','art/concept-5']];
let hero=0;
function horizon(step){
  hero=(hero+step+3)%3;
  const [title,s]=backdrops[hero];
  $('scape').src='assets/'+s+'.jpg';$('scape').alt=title;
  $('land').textContent=title;$('plate').textContent=pad(hero+1);
}
$('heroPrev').onclick=()=>horizon(-1);
$('heroNext').onclick=()=>horizon(1);

let scene=3,isDepth=false;
const layer=(r,pass)=>'assets/layers/'+r.key+'-'+pass+'.jpg';
function showScene(i){
  const r=layers[scene=i];
  $('clay').src=layer(r,isDepth?'z':'model');
  $('clay').alt=r.title+(isDepth?'深度图':'白模');
  $('render').src=$('full').href=layer(r,'camera');
  $('render').alt=r.title+' 原始渲染';
  $('full').textContent='渲染大图 ↗';
  $('framename').textContent=r.title;
  $('framenote').textContent=r.desc;
  $('lens').textContent=r.slate+'　/　F'+r.f+'　/　'+r.lens+' mm　/　ƒ '+r.stop;
  $('depth').textContent=isDepth?'切回白模':'切换深度图';
  $('depth').setAttribute('aria-pressed',String(isDepth));
  document.querySelector('.pass.left').textContent=isDepth?'深度':'白模';
  $('wipe').setAttribute('aria-label',isDepth?'深度图占比':'白模占比');
  press('reel',i);
}
layers.forEach((r,i)=>{
  const im=new Image();
  im.alt='';im.loading='lazy';im.src=layer(r,'camera');
  choice('reel',()=>showScene(i),im,el('small',r.slate),r.title);
});
$('wipe').oninput=()=>{$('stage').style.setProperty('--divider',$('wipe').value+'%')};
$('depth').onclick=()=>{isDepth=!isDepth;showScene(scene)};
showScene(scene);
function die(i){
  const [file,title,label,desc]=stamps[i];
  $('dieimg').src='创作资料/刻字/设备字模/'+file+'.png';
  $('dieimg').alt=title+' · '+label;$('diename').textContent=title+'　/　'+label;
  $('diedesc').textContent=desc;press('signs',i);
}
stamps.forEach((r,i)=>choice('signs',()=>die(i),r[1]));
die(0);

let index=1;
function showCuts(i,term=''){
  index=i;
  const c=chapters[i], arr=term?chapters.flatMap(x=>x.shots.filter(r=>[r[1],r[2],r[6],x.name].some(q=>q.toLowerCase().includes(term)))):c.shots;
  $('chaptername').textContent=term?'检索结果':c.name;
  $('range').textContent=term?'全片共找到 '+arr.length+' 段':c.tc+'　—　'+(chapters[i+1]?.tc||'00:10:35:08')+'　/　'+arr.length+' 个入点'+(c.carry.length?'　·　承接 '+c.carry[0]:'');
  $('shots').replaceChildren(...arr.map(r=>{
    const tr=el('tr');
    for(const j of [1,6,2,3,5])tr.append(el('td',r[j]));
    return tr;
  }));
  if(!arr.length){const td=el('td','未找到对应镜头。试试「栈桥」或「03B.01」。');td.colSpan=5;const tr=el('tr');tr.append(td);$('shots').append(tr)}
  $('shots').closest('.scroll').scrollTop=0;
  press('chapters',term?-1:i);press('ruler',term?-1:i);
}
chapters.forEach((c,i)=>{
  const go=()=>{
    $('filter').value='';showCuts(i);
    const strip=$('chapters'),b=strip.children[i];
    if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft+=b.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-b.offsetWidth)/2;
  };
  const r=choice('ruler',go,(c.end-c.f)>750?' '+pad(i+1):'');
  r.title=c.name+' · '+c.tc;r.setAttribute('aria-label',r.title);r.style.flex=(c.end-c.f)+' 0 0';
  choice('chapters',go,el('span',pad(i+1)),c.name);
});
$('filter').oninput=e=>showCuts(index,e.target.value.trim().toLowerCase());
showCuts(index);
const audio=$('audio');
let song=2;
function playing(){
  const active=!audio.paused;
  $('listen').classList.toggle('active',active);
  $('listen').lastElementChild.textContent=(active?'暂停':'试听')+'《'+tracks[song].title+'》';
  $('play').classList.toggle('active',active);
  $('play').setAttribute('aria-label',active?'暂停':'播放');
  [...$('tracks').children].forEach((b,j)=>b.firstChild.textContent=active&&song===j?'Ⅱ':pad(j+1));
}
function progress(){
  const len=audio.duration||tracks[song].duration;
  const f=Math.min(1,(audio.currentTime||0)/len);
  $('elapsed').textContent=time(audio.currentTime);
  $('seek').value=Math.round(f*1000);
  $('seek').setAttribute('aria-valuetext',time(audio.currentTime)+' / '+time(len));
  [...$('wave').children].forEach((bar,i)=>bar.classList.toggle('done',i<144*f));
}
function play(){
  const current=audio.src;
  audio.play().catch(e=>{if(e.name!=='AbortError'&&current===audio.src){$('story').textContent='此浏览器未能播放。可从唱片说明打开单曲。';playing()}});
}
function choose(i,run=true){
  song=(i+tracks.length)%tracks.length;
  const t=tracks[song];
  audio.src='assets/ost/'+t.id+'.mp3';
  $('trackTitle').textContent=t.title;$('trackID').textContent=t.id+'　/　'+t.at;
  $('story').textContent=t.desc;$('length').textContent=time(Math.round(t.duration));
  $('wave').replaceChildren(...t.wave.map(n=>{const b=el('span');b.style.height=n+'%';return b}));
  press('tracks',song);progress();playing();if(run)play();
}
const playPause=()=>audio.paused?play():audio.pause();
tracks.forEach((t,i)=>{
  const b=choice('tracks',()=>i===song?playPause():choose(i),el('span',pad(i+1),'playnum'),el('strong',t.title),el('span',t.id),el('span',time(Math.round(t.duration))));
  b.setAttribute('aria-label','播放或暂停《'+t.title+'》');
});
$('play').onclick=$('listen').onclick=playPause;
$('next').onclick=()=>choose(song+1);$('prev').onclick=()=>choose(song-1);
$('seek').oninput=e=>{audio.currentTime=(audio.duration||tracks[song].duration)*e.target.value/1000;progress()};
audio.onplay=audio.onpause=playing;audio.ontimeupdate=progress;
audio.onended=()=>{if(song<tracks.length-1)choose(song+1);else playing()};
choose(song,false);

const owner=location.hostname.match(/^([\w-]+)\.github\.io$/i)?.[1];
const name=location.pathname.split('/').filter(Boolean)[0];
const releases=owner&&name&&/^[\w.-]+$/.test(name)&&!name.endsWith('.html')?'https://github.com/'+owner+'/'+name+'/releases':null;
packs.forEach((p,i)=>{
  const item=el('div',undefined,'package');
  const label=el('span',p.file);
  item.append(el('div',pad(i)+'　'+p.title+' · '+p.count),label,el('span',p.size));
  $('packages').append(item);
});
$('filesnote').append('三维包独立提供。离线版按文件名与同批附件配套使用。');
if(releases){
  const a=el('a','前往 Releases ↗','dest');a.href=releases;$('filesnote').append(a);
}
const hashes=el('a','　校验文件 ↓','dest');hashes.href='models/SHA256SUMS';hashes.download='SHA256SUMS';$('filesnote').append(hashes);
})();

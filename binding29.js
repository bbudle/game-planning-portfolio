(()=>{
const root=document.getElementById('app');
const projects=window.PORTFOLIO_DATA.projects;
function mark(a,type,label){if(a){a.dataset.portfolioResource=type;a.dataset.resourceLabel=label}}
function bindCard(c,id,cover){
 c.id=id;c.classList.add('project-card');cover.classList.add('project-card__cover');
 const p=projects.find(x=>x.id===id);
 for(const a of c.querySelectorAll('a[href]')){
 const h=decodeURI(a.getAttribute('href'));
 if(h.includes('.pdf'))mark(a,'pdf',h.includes('AI ')?p.workflow.label:p.pdfs.find(x=>x.href===h)?.cardLabel||p.pdfs[0].cardLabel);
 else if(a.dataset.movie)mark(a,'video',id==='arcana'||id==='jjaekjjaek'?'소개 영상':'대표 영상');
 else if(h.includes('games/'))mark(a,'game_play','게임 플레이');
 else if(h.includes('reviews.html'))mark(a,'review','전투 분석');
 else mark(a,'data_table','데이터 테이블');
 }
}
if(!root){
 document.querySelectorAll('#catalog .card').forEach((c,i)=>bindCard(c,['jjaekjjaek','arcana','azur-promilia','endfield','combat-prototype','colosseum','system-prototype'][i],c.querySelector('.art4')));
 document.querySelectorAll('.deck11>article').forEach((c,i)=>bindCard(c,['fantasy-chess','smash-legacy','stellar-observatory','incursion','whirlwind'][i],c.querySelector('h3')));
 const rc=document.querySelector('#game-reviews');rc.classList.add('project-card');rc.querySelector('.review21').classList.add('project-card__cover');mark(rc.querySelector('a'),'review_list','게임 플레이 리뷰');
 mark(document.querySelector('#out11>a'),'pdf','AI 기획·개발 프로세스');
 document.querySelector('#out11>a').dataset.ownerId='ax';
 for(const a of document.links){
 if(a.href.includes('game_collection'))mark(a,'game_record','게임 기록지 보기');
 if(a.href.includes('playbook-atlas'))mark(a,'research_review','게임 기획 연구 리뷰');
 if(decodeURI(a.href).includes('경력기술서'))mark(a,'career_pdf','경력기술서 PDF');
 }
}else{
 const update=()=>{for(const a of root.querySelectorAll('a.card'))mark(a,'review',a.querySelector('.gamename')?.textContent||'게임 리뷰');
 for(const a of root.querySelectorAll('a.edition-tab'))mark(a,'review_edition',[root.querySelector('.article-game')?.textContent,a.querySelector('b')?.textContent||'업데이트 기록'].join(' · '));
 const id=location.hash.slice(1).split('/')[0],edition=root.querySelector('.edition-tab.selected')?.hash?.split('/')[1]||'initial';
 const v=root.querySelector('.article-game')&&['silver','azur','cookie','openfront','onimusha'].includes(id)?id+'/'+edition:'explore';if(root.dataset.reviewScreen!==v){root.dataset.reviewScreen=v;root.dispatchEvent(new Event('review-screen-change'))}};
 update();new MutationObserver(update).observe(root,{childList:true});
}
for(const name of ['dragstart','contextmenu'])document.addEventListener(name,e=>{if(e.target.closest('img,video,.art4,.cover,.thumb21,.evidence-shot'))e.preventDefault()});
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'){e.target.setAttribute('controlslist','nodownload');e.target.disablePictureInPicture=true}},true);
})();
;(()=>{
const sheet=document.createElement('style');
sheet.textContent=`
dialog .story15{display:block;padding:0;margin:19px 0 26px}
dialog .story15 .caseRow{display:grid;grid-template-columns:94px minmax(0,1fr);gap:16px;padding:16px 0;align-items:baseline}
dialog .story15 .caseRow+.caseRow{border-top:1px dashed #506d8b40}
dialog .story15 .caseRow p{line-height:1.75;word-break:keep-all;overflow-wrap:anywhere}
#home .selection button.class[data-go] p{font-size:clamp(16px,1.19cqw,18px);line-height:1.76;letter-spacing:-.022em;max-width:min(100%,470px);text-wrap:balance;word-break:keep-all}
#home .selection button.class[data-go] p .thought{display:block;text-wrap:balance;margin-top:.82em}
#home .selection button.class[data-go] p b{font-weight:750}
@media(min-width:1100px){#home .selection button.class[data-go] p{min-height:7.9em}#home .selection button.class[data-go] p .experience{display:block}}
@media(max-width:740px){dialog .story15 .caseRow{grid-template-columns:1fr;gap:5px;padding:12px 0}dialog .story15 .caseRow p{margin:0;font-size:15px}
#home .selection button.class[data-go] p{font-size:15px;line-height:1.62;margin:4px 0 17px}
#home .selection button.class[data-go] p .thought{margin-top:.58em}}
`;
document.head.append(sheet);
const lead=document.querySelector('#home [data-go="plan"] p');
if(lead){
 lead.innerHTML=lead.innerHTML.replace('콘텐츠 개선','<b>콘텐츠 개선</b>').replace('<b>전투','<span class="experience"><b>전투').replace('이를 바탕으로','</span><span class="thought">이를 바탕으로')+'</span>';
 const box=document.querySelector('dialog div');
 new MutationObserver(()=>{
 const story=box.querySelector('.story15');
 if(!story||story.querySelector('.caseRow'))return;
 box.querySelector('.source18').after(story);
 for(const h of [...story.querySelectorAll('h3')]){const row=document.createElement('section');row.className='caseRow';row.append(h,h.nextElementSibling);story.append(row)}
 }).observe(box,{childList:true});
}
const covers=()=>{
 for(const pic of document.querySelectorAll('.sheet24:last-child img,img[data-game="silver"]')){
 if(pic.getAttribute('src')==='assets/silver30.jpg')continue;
 pic.onerror=null;pic.hidden=false;pic.src='assets/silver30.jpg';
 }
};
covers();const app=document.getElementById('app');if(app)new MutationObserver(covers).observe(app,{childList:true,subtree:true});
})();
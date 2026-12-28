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
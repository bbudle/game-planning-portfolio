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
 document.querySelectorAll('#azur-promilia .files a[href*="AI "], #out11 > a[href*="AI "]').forEach(a=>a.remove());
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
#curtain8.plan8 .traveler{height:min(26vw,24dvh,162px)}
#curtain8.plan8 .traveler img{width:82%;height:82%;left:9%;top:9%;bottom:auto}
#out11>.deck11{margin-top:24px}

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
;(()=>{
 const tree=document.getElementById('tree');
 if(!tree)return;
 const principles={
 '인간':['기획자가 먼저 질문과 판단 기준을 정합니다','유저에게 어떤 경험을 주려는지, 무엇을 보면 그 의도를 확인할 수 있는지 정합니다. AI에 맡길 일과 <b>기획자가 직접 판단할 일</b>을 나누는 기준입니다.'],
 '활용성':['다음 기획에 다시 쓸 수 있는 결과를 만듭니다','분석을 시작할 때부터 <b>누가 어떤 결정을 내리는 데 쓸지</b> 생각합니다. 그에 맞춰 수집할 자료의 범위와 결과를 정리할 형식을 정합니다.'],
 '전처리':['선택 전후의 맥락이 남도록 로우 데이터를 관리합니다','석사 과정과 데이터 분석 실무를 거치며 수집과 전처리가 분석의 정확도를 좌우한다는 점을 배웠습니다. 게임을 분석할 때는 <b>선택 직전의 조건과 가능한 행동, 선택 후 달라진 결과</b>가 함께 드러나도록 자료를 수집하고 정리합니다.'],
 '결과 구조화':['사람이 읽고 다시 분석할 수 있게 정리합니다','작업에 처음 참여한 사람도 판단 과정을 따라갈 수 있도록 <b>관찰한 사실과 해석을 구분하고 근거를 연결합니다.</b> 흐름은 도식으로, 비교할 값은 표로 정리해 팀원과 공유하고, 필요할 때 조건을 바꿔 다시 분석합니다.'],
 '유연성':['도구가 바뀌어도 작업을 이어갈 수 있게 합니다','프로젝트에서 쌓은 지식과 작업 방법을 <b>특정 AI의 대화나 기억에 의존하지 않도록</b> 관리합니다.'],
 '지식 통합':['기획과 개발의 기준을 한곳에서 관리합니다','특정 AI 도구에 종속되지 않는 <b>공용 작업 공간</b>에 기획서와 데이터, 작업 기록을 모읍니다. 작업 전에는 최신 기획서를 확인하고, 작업 중에는 결정 사항을 기록합니다. 구현 결과와 피드백도 같은 곳에 남겨 다음 기획에 반영합니다.'],
 '일관성 확보':['모델이나 에이전트가 바뀌어도 같은 기준을 적용합니다','반복 작업에 쓰는 <b>작업 지침과 핵심 프롬프트, 결과를 판단하는 기준</b>을 문서로 남겨 공유합니다. 다른 AI가 작업을 맡아도 같은 절차를 따르고, 기준을 충족했는지 확인할 수 있게 합니다.'],
 '신뢰성':['기획 의도와 실제 동작이 일치하는지 확인합니다','구현 전에 <b>어떤 조건에서 어떤 결과가 나와야 하는지</b> 정합니다. 실제 결과와 차이가 나면 원인을 찾고, 수정한 뒤 같은 조건에서 다시 확인합니다.'],
 '검증 설계':['기획자가 직접 조건을 바꿔 가며 검증합니다','기획자가 수치를 직접 조정할 수 있도록 <b>데이터 테이블을 구현 로직과 분리합니다.</b> 필요한 실험 환경을 요청하거나 AI와 함께 테스트 도구를 만듭니다. 조건별로 예상한 결과와 실제 동작을 비교해 의도대로 구현됐는지 확인합니다.'],
 '변경 추적':['수정 이력을 남기고 이슈를 끝까지 관리합니다','작업마다 <b>변경 이유와 수정 내용, 실행 로그와 검증 결과</b>를 남깁니다. 문제가 생기면 작업 이력과 실제 데이터를 대조해 발생 조건을 좁히고, 조치 내용과 재검증 결과를 이슈별로 관리합니다.']
 };
 for(const row of tree.querySelectorAll('.stage')){
   const copy=principles[row.querySelector('.skill b')?.textContent.trim()];
   if(!copy)continue;
   row.querySelector('.note h2').textContent=copy[0];
   row.querySelector('.note p').innerHTML=copy[1];
 }
 if(typeof wire==='function')requestAnimationFrame(wire);
})();
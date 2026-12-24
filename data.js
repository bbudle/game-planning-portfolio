/*
  포트폴리오 콘텐츠 수정 파일
  - 내 전용 editor.html에서 손쉽게 수정하거나, 이 파일을 직접 수정할 수 있습니다.
  - 변경 사항을 GitHub에 업로드하면 공개 페이지에 반영됩니다.
  - image: 이미지 파일의 상대 경로. 이미지가 없다면 null 유지하세요.
  - hoverImage: 선택 사항. 마우스를 올렸을 때만 전환할 이미지의 상대 경로.
  - category: work / personal / sketch / lab. 낙서장에서 발전한 작업은 personal로 이동할 수 있습니다.
  - stage: 개인 프로젝트/낙서장 0=기획, 1=프로토타이핑, 2=테스트 빌드, 3=출시. 실무 0=빌드 테스트, 1=소프트 런칭, 2=라이브 서비스.
  - 분석 및 응용 stage: 0=기획, 1=프로토타이핑, 2=플레이 검증(추가 유저 검증).
  - play: 독립 웹 게임 경로. 지정 시 플레이 버튼 표시 (PDF와 함께 사용 가능).
  - stageProgress: 현재 단계 내 진행 비율(0~1). 생략하면 현재 단계가 전부 채워집니다.
  - stage가 아직 검증되지 않았다면 null로 두면 "진행 단계 확인 중"으로 표시됩니다.
  - pdfs: 여러 건 가능. URL이 없으면 href: null, PDF는 열리지 않고 '준비 중'으로 표시됩니다.
  - buttonLabel: 화면용 PDF 버튼 문구. 기존 cardLabel은 GA4 자료 이름과 content_id 유지를 위해 그대로 둡니다.
  - video: 같은 방식으로 URL이 없으면 null.
  - 타인의 참고 PDF 자료는 이 프로젝트에 포함하지 않았습니다.
*/
window.PORTFOLIO_DATA = {
  profile: {
    name: '김재웅',
    role: '게임 기획자',
    slogan: '선택이 전략이 되도록.',
    intro: '유저가 어떤 재미를 느끼고, 어떤 행동을 통해 그 재미를 경험할지 설계합니다.',
    career: { company: '(주)페이즈포 · 게임 기획', period: '2025.08 – 2025.12' },
    gameRecordUrl: 'https://bbudle.github.io/game_collection.html',
    careerPdfUrl: 'docs/경력기술서.pdf' // 업로드한 경력기술서 원본 파일
  },
  projects: [
    {
      id: 'jjaekjjaek', category: 'work', order: 1,
      stage: 2, // 라이브 서비스까지 경험
      title: '짹짹 휴게소 : 귀여운 타이쿤', genre: '모바일 캐주얼 타이쿤 · 라이브 서비스',
      description: '상품을 팔아 번 돈으로 휴게소를 키우는 경영 게임입니다.',
      role: '팀과 함께 미션별 완료율 추이를 살펴 초반 이탈 구간을 파악했습니다. 해당 구간의 미션을 재설계하고 성장 기능의 이용 조건 및 노출 방식 개선안을 제안했으며, 골드 보상형 콘텐츠를 기획했습니다.',
      image: 'assets/jjaekjjaek-gameplay.png',
      pdfs: [{label: '라이브 서비스', cardLabel: '라이브 서비스 기획', buttonLabel: '미션·업그레이드·광고 보상 개선 사례', href: 'docs/라이브 서비스_짹짹 휴게소.pdf'}]
    },
    {
      id: 'arcana', category: 'work', order: 2,
      stage: 1, // 소프트 런칭까지 경험
      title: '아르카나 프로젝트', genre: '룰렛 기반 전투 · 전략 RPG',
      description: '회전판에 칼을 던져 몬스터를 물리치는 게임입니다.',
      role: '룰렛 회전 패턴과 몬스터 전투 콘텐츠, 캐릭터 편성·관리 시스템을 기획했습니다. 프로토타입 검증을 통해 팀의 전투 규칙 구체화에 참여했습니다.',
      image: 'assets/arcana-gameplay.png',
      pdfs: [
        {label: '전투 기획', cardLabel: '전투 기획', buttonLabel: '룰렛·몬스터 전투 기획', href: 'docs/전투 기획_아르카나.pdf'},
        {label: '시스템 기획', cardLabel: '시스템 기획', buttonLabel: '캐릭터 편성·관리 시스템', href: 'docs/시스템 기획_아르카나.pdf'}
      ]
    },
    {
      id: 'fantasy-chess',
      workflow: {label: 'AI 기획·개발 프로세스', buttonLabel: '개인 프로젝트 · AI 기획·개발 과정', href: 'docs/AI 기획 개발 프로세스_개인 프로젝트.pdf'}, category: 'personal', order: 3,
      title: '판타지 체스', genre: '전략 오토배틀러 · Unreal Engine',
      description: '메카벨룸의 깊은 전술에 TFT의 운·직관적 성장을 결합한 전략 오토배틀러',
      image: null,
      stage: 1, stageProgress: 2/3, // 프로토타이핑 진행 중 (표시용)
      pdfs: [
        {label: '전투 전략·경제·밸런스 기획', cardLabel: '전투 기획', href: 'docs/전투 프로토타입_전략 전투.pdf'}
      ],
      video: {label: '플레이 영상', href: null}
    },
    {
      id: 'smash-legacy',
      workflow: {label: 'AI 기획·개발 프로세스', buttonLabel: '개인 프로젝트 · AI 기획·개발 과정', href: 'docs/AI 기획 개발 프로세스_개인 프로젝트.pdf'}, category: 'personal', order: 4,
      title: 'Smash & Legacy', genre: '3D 액션 로그라이트 · Unity',
      description: '전투와 성장의 반복을 통해 선택을 쌓아가는 게임',
      image: null,
      stage: 1, stageProgress: 2/3, // 프로토타이핑 진행 중 (표시용)
      pdfs: [
        {label: '세대 계승·아웃게임 성장 기획', cardLabel: '성장 시스템 기획', href: 'docs/시스템 프로토타입_성장 요소.pdf'}
      ],
      video: {label: '플레이 영상', href: null}
    },
    {
      id: 'stellar-observatory', category: 'sketch', order: 2,
      title: 'Stellar Observatory', genre: '천체 관측 · 힐링 / 코즈믹 호러',
      description: '낮의 일상과 밤의 관측이 교차하는 서사형 게임',
      image: 'assets/observatory-card.webp', // 사용자 제공 원본 이미지 사용
      hoverImage: 'assets/observatory-card-hover.webp',
      displayImage: 'assets/observatory-card-display.webp',
      displayHoverImage: 'assets/observatory-card-hover-display.webp',
      stage: 0, // 기획
      pdfs: [{label: '시스템·콘텐츠 기획', cardLabel: '콘셉트 기획', href: null}],
      video: {label: '플레이 영상', href: null}
    },
    {
      id: 'game-reviews', category: 'sketch', order: 1,
      title: '게임 플레이 리뷰', genre: '게임 리뷰 · 기획 인사이트',
      description: '직접 플레이하며 발견한 시스템의 기획 의도와 재미 구조 분석',
      image: null, showProgress: false, reviewPage: 'reviews.html'
    },
    {
      id: 'azur-promilia',
      workflow: {label: 'AI 분석 프로세스', buttonLabel: '개인 분석 · AI 역기획 과정', href: 'docs/AI 분석 프로세스_아주르 프로밀리아.pdf'}, category: 'lab', order: 0,
      title: '아주르 프로밀리아 역기획서', genre: '이벤트 역기획 · 신규 캐릭터 출시',
      description: '신규 캐릭터 출시 이벤트의 기획 의도와 참여 구조 및 보상 설계 분석',
      image: 'assets/azur-promilia-cover.webp',
      showProgress: false,
      pdfs: [{label: '신규 캐릭터 출시 이벤트 역기획', cardLabel: '이벤트 역기획', href: 'docs/이벤트 역기획_아주르 프로밀리아.pdf'}],
      table: {label: '데이터 테이블', href: 'docs/데이터 테이블_아주르 프로밀리아.xlsx'}
    },
    {
      id: 'endfield', category: 'lab', order: 2,
      title: '명일방주: 엔드필드 역기획서', genre: '시스템 역기획 · 경제 시스템',
      description: '물자 관리 콘텐츠의 기획 의도, 세부 규칙, UI 및 데이터 테이블 역기획',
      image: 'assets/endfield-cover.png',
      showProgress: false,
      pdfs: [{label: '물자 관리 시스템 역기획', cardLabel: '시스템 역기획', href: 'docs/시스템 역기획_명일방주 엔드필드.pdf'}],
      table: {label: '데이터 테이블', href: 'https://docs.google.com/spreadsheets/d/10mVkDkY-xmfEynpcqGYGuCQFxY5cE5H-fmg47E5EzuQ/edit'}
    },
    {
      id: 'combat-prototype', category: 'lab', order: 1,
      stage: 1, // 프로토타이핑 단계까지 완료. 출시 단계로 과장하지 않음
      title: '귀무자 전투 프로토타입', genre: '2D 액션 전투 · Unreal Engine',
      description: '같은 공격에도 여러 대응을 선택할 이유가 생기는지 확인하는 전투 실험',
      image: 'assets/combat-prototype-cover.webp',
      pdfs: [{label: '전투 기획·구현·검증 사례', cardLabel: '전투 기획', href: 'docs/전투 프로토타입_액션 전투.pdf'}],
      analysis: {label: '전투 분석', reviewId: 'onimusha'},
      video: {label: '대표 영상', href: 'media/combat-prototype.mp4'}
    },
    {
      id: 'system-prototype', category: 'lab', order: 4,
      stage: 1, // 프로토타이핑 단계까지 완료. 출시 단계로 과장하지 않음
      title: '성장·영토 확장 프로토타입', genre: '방치형·전략 시스템 · Unreal Engine',
      description: '사냥의 성과를 점령·배치·에너지 공급과 연결해 다음 성장 목표를 만드는 구조 실험',
      image: 'assets/system-prototype-cover.webp',
      pdfs: [{label: '성장·시스템 기획·검증 사례', cardLabel: '시스템 기획', href: 'docs/시스템 프로토타입_디펜스 방치형.pdf'}],
      video: {label: '대표 영상', href: 'media/system-prototype.mp4'}
    }    ,{
      id: 'colosseum', category: 'lab', order: 3,
      title: '콜로세움 정복기', genre: '성장 시스템 기획 · 웹 프로토타입',
      description: '자동 사냥과 도전, 은퇴·계승을 통한 새로운 육성 목표와 반복 성장 구조 실험',
      image: 'assets/colosseum-gameplay.webp',
      stage: 1,
      pdfs: [{label: '환생 및 계승 시스템 기획', cardLabel: '성장 시스템 기획', href: 'docs/시스템 프로토타입_환생 및 계승.pdf'}],
      play: 'games/colosseum/index.html'
    }
  ]
};

// Mobile sidebar toggle
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.blog-sidebar');

if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });
}

// Subscribe form
document.getElementById('subscribe-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  alert(`감사합니다! ${input.value}로 유럽 여행 소식을 보내드리겠습니다.`);
  input.value = '';
});

// Attraction detail modal
const attractions = {
  'eiffel-tower': {
    title: '에펠탑',
    country: '프랑스 · 파리',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80',
    description: '1889년 파리 만국박람회를 위해 지어진 에펠탑은 높이 330m의 철탑으로, 파리와 프랑스를 상징하는 랜드마크입니다. 낮에는 센 강변에서 전경을, 밤에는 5분마다 반짝이는 조명 쇼를 감상할 수 있습니다. 정상 전망대에서는 파리 시내가 한눈에 펼쳐집니다.'
  },
  'louvre': {
    title: '루브르 박물관',
    country: '프랑스 · 파리',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&q=80',
    description: '세계 최대 규모의 미술관으로, 모나리자, 비너스의 미로, 승리의 여신 등 수십만 점의 예술품을 소장하고 있습니다. 루브르 피라미드가 있는 중정에서 시작해 고대 이집트부터 19세기 회화까지 시대를 넘나드는 예술 여행을 할 수 있습니다.'
  },
  'colosseum': {
    title: '콜로세움',
    country: '이탈리아 · 로마',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd3114b?w=900&q=80',
    description: '로마 제국 시대에 지어진 원형 경기장으로, 최대 5만 명까지 수용할 수 있었습니다. 검투사 경기와 공연 장소로 사용되었으며, 현재는 UNESCO 세계문화유산으로 지정되어 있습니다. 지하층과 2층 전망대 투어를 통해 고대 로마의 역사를 생생히 느낄 수 있습니다.'
  },
  'venice': {
    title: '베네치아',
    country: '이탈리아 · 베네치아',
    image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=900&q=80',
    description: '아드리아해에 떠 있는 수상 도시로, 운하와 400여 개의 다리, 곤돌라가 어우러진 세계에서 가장 로맨틱한 도시입니다. 산 마르코 광장, 리알토 다리, 두오모 등 중세 건축물이 잘 보존되어 있으며, 매년 카니발이 열립니다.'
  },
  'sagrada-familia': {
    title: '사그라다 파밀리아',
    country: '스페인 · 바르셀로나',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a84efce3?w=900&q=80',
    description: '안토니오 가우디가 설계한 가톨릭 대성당으로, 1882년부터 건설이 이어지고 있는 미완성의 걸작입니다. 자연에서 영감을 받은 유기적 형태와 화려한 스테인드글라스가 특징이며, 2026년 완공을 목표로 하고 있습니다. UNESCO 세계문화유산으로 등재되어 있습니다.'
  },
  'alhambra': {
    title: '알함브라 궁전',
    country: '스페인 · 그라나다',
    image: 'https://images.unsplash.com/photo-1562883676-8c7feb6839f1?w=900&q=80',
    description: '13~15세기 나스르 왕조 시대의 이슬람 궁전·요새 단지입니다. 정교한 기하학 문양, 대리석 기둥, 물이 흐르는 정원(헤네랄리페)이 유명합니다. 사전 예약이 필수이며, 황혼 무렵 붉은 성벽이 빛나는 풍경이 장관입니다.'
  },
  'santorini': {
    title: '산토리니',
    country: '그리스 · 키클라데스',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900&q=80',
    description: '화산섬으로 형성된 에게해의 낭만적인 섬입니다. 하얀 건물과 푸른 돔 지붕, 절벽 위에 걸린 이미로비길리 마을이 유명합니다. 세계에서 가장 아름다운 일몰 명소 중 하나로 꼽히며, 와이너리와 흑모래 해변도 매력적입니다.'
  },
  'parthenon': {
    title: '파르테논 신전',
    country: '그리스 · 아테네',
    image: 'https://images.unsplash.com/photo-1548231634-7609a7748b30?w=900&q=80',
    description: '기원전 5세기에 건립된 고대 그리스 도리스식 신전으로, 아테네 아크로폴리스 언덕 위에 자리합니다. 아테나 여신을 모시던 신전으로, 서양 건축사의 정수로 평가받습니다. 아크로폴리스 박물관과 함께 방문하면 더욱 깊이 있는 이해가 가능합니다.'
  },
  'matterhorn': {
    title: '마터호른',
    country: '스위스 · 체르마트',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=900&q=80',
    description: '해발 4,478m의 피라미드형 알프스 명산으로, 스위스와 이탈리아 국경에 위치합니다. 체르마트에서 곤돌라를 타고 전망대에 오르면 장엄한 설경을 감상할 수 있습니다. Toblerone 초콜릿 로고의 모델이기도 합니다.'
  },
  'interlaken': {
    title: '인터라켄',
    country: '스위스 · 베른',
    image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=900&q=80',
    description: '브리엔츠 호수와 툰 호수 사이에 위치한 알프스 관문 도시입니다. 융프라우, 아이거, Mönch 산맥을 배경으로 패러글라이딩, 스카이다이빙, 하이킹 등 다양한 액티비티를 즐길 수 있습니다. 기차 여행의 거점으로도 인기 있습니다.'
  },
  'neuschwanstein': {
    title: '노이슈반슈타인 성',
    country: '독일 · 바이에른',
    image: 'https://images.unsplash.com/photo-1467269209834-ffa791267daa?w=900&q=80',
    description: '19세기 바이에른 왕 루트비히 2세가 지은 로맨티시즘 성으로, 디즈니 잠자는 숲속의 공주 성의 모델이 되었습니다. 알프스 풍경 속에 자리한 동화 같은 외관과 내부 장식이 유명하며, 마리엔교에서 바라보는 전경이 가장 아름답습니다.'
  },
  'brandenburg-gate': {
    title: '브란덴부르크 문',
    country: '독일 · 베를린',
    image: 'https://images.unsplash.com/photo-1560969184-10fe6639e444?w=900&q=80',
    description: '1788년에 완공된 신고전주의 양식의 개선문으로, 베를린과 독일 통일의 상징입니다. 동·서독 분단 시대에 접경 지역에 있었으며, 1989년 베를린 장벽 붕괴 이후 자유와 통일의 상징으로 자리 잡았습니다. 주변 파리 광장과 함께 산책하기 좋습니다.'
  },
  'big-ben': {
    title: '빅벤 & 웨스트민스터',
    country: '영국 · 런던',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900&q=80',
    description: '런던의 상징적인 시계탑(엘리자베스 타워)과 웨스트민스터 궁전, 대성당이 모인 지역입니다. 영국 의회가 소재하며, 빅벤의 종소리는 BBC 뉴스 시작음으로도 유명합니다. 템스 강변에서 바라보는 야경이 아름답습니다.'
  },
  'stonehenge': {
    title: '스톤헨지',
    country: '영국 · 윌트셔',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e247eb4?w=900&q=80',
    description: '기원전 3000~2000년경에 세워진 거대한 돌 기둥 유적으로, 선사시대의 신비로운 유적입니다. 천문학적·종교적 목적으로 지어졌을 것으로 추정되며, UNESCO 세계문화유산입니다. 하지와 동지 일출이 특별한 풍경을 연출합니다.'
  },
  'amsterdam-canals': {
    title: '암스테르담 운하',
    country: '네덜란드 · 암스테르담',
    image: 'https://images.unsplash.com/photo-1534351590666-13e3e96fdad3?w=900&q=80',
    description: '17세기 황금시대에 조성된 100km 이상의 운하망과 1,500여 개의 다리가 어우러진 UNESCO 세계문화유산입니다. 운하 크루즈, 자전거로 운하변을 달리기, 좁은 연립주택(Grachtenpand) 풍경이 매력적입니다.'
  },
  'keukenhof': {
    title: '쿠켄호프 튤립 공원',
    country: '네덜란드 · 리세',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=900&q=80',
    description: '세계 최대 규모의 튤립 공원으로, 매년 3~5월에만 개장합니다. 700만 송 이상의 꽃구근과 800여 종의 튤립이 만개하며, 네덜란드 봄의 상징입니다. 리세 근처에 위치해 암스테르담에서 당일치기로 방문하기 좋습니다.'
  },
  'schonbrunn': {
    title: '쇤브룬 궁전',
    country: '오스트리아 · 빈',
    image: 'https://images.unsplash.com/photo-1609856879429-31c3c1d2a1f6?w=900&q=80',
    description: '하프스부르크 황실의 여름 궁전으로, 1,441개의 방을 가진 바로크 건축의 걸작입니다. 궁전 뒤편의 넓은 정원, 미로, 글로리에트 전망대가 유명합니다. 모차르트가 어린 시절 연주했던 Mirror Room도 방문 포인트입니다.'
  },
  'hallstatt': {
    title: '할슈타트',
    country: '오스트리아 · 잘츠카머구트',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80',
    description: '알프스 호수 기슭에 자리한 소박한 마을로, 유네스코 세계문화유산이자 「세계에서 가장 아름다운 마을」로 자주 소개됩니다. 호수 반사, 목조 주택, 소금 광산 투어가 인기이며, 가을 단풍 시즌이 특히 아름답습니다.'
  },
  'prague-castle': {
    title: '프라하 성',
    country: '체코 · 프라하',
    image: 'https://images.unsplash.com/photo-1541849547844-5319be3a099b?w=900&q=80',
    description: '기네스 기록에 등재된 세계 최대 고대 성 단지로, 천년 이상의 역사를 품고 있습니다. 성 비투스 대성당, 황금 골목, 왕궁 등이 포함되며, 성에서 내려다보는 프라하 구시가지 전경이 장관입니다.'
  },
  'charles-bridge': {
    title: '카를교',
    country: '체코 · 프라하',
    image: 'https://images.unsplash.com/photo-1555881405-5d8c3520d865?w=900&q=80',
    description: '1357년에 완공된 14세기 석조 다리로, 30여 기의 바로크 조각상이 양쪽에 세워져 있습니다. 프라하 성과 구시가지를 연결하며, 새벽이나 야경 시간에 방문하면 붐비지 않고 아름다운 풍경을 즐길 수 있습니다.'
  },
  'belem-tower': {
    title: '베렘 탑',
    country: '포르투갈 · 리스본',
    image: 'https://images.unsplash.com/photo-1555881405-0d32c7c2f4a0?w=900&q=80',
    description: '16세기 마누엘리누스 양식의 방어탑으로, 대항해 시대 포르투갈의 해상력을 상징합니다. 테주 강 입구에 자리하며, UNESCO 세계문화유산입니다. 인근 제로니무스 수도원과 함께 베렘 지구를 둘러보기 좋습니다.'
  },
  'porto': {
    title: '포르투',
    country: '포르투갈 · 포르투',
    image: 'https://images.unsplash.com/photo-1555881405-0d32c7c2f4a0?w=900&q=80',
    description: '듀오로 강변의 언덕 도시로, 포트 와인의 고향입니다. 리베이라 지구의 컬러풀한 건물, Dom Luís I 다리, 포트 와인 셀러 투어가 인기입니다. UNESCO 세계문화유산이며, 리스본보다 더 전통적인 분위기를 느낄 수 있습니다.'
  },
  'dubrovnik': {
    title: '두브로브니크 구시가',
    country: '크로아티아 · 두브로브니크',
    image: 'https://images.unsplash.com/photo-1555990793-8c0f12265a55?w=900&q=80',
    description: '「아드리아해의 진주」로 불리는 중세 성벽 도시입니다. 2km에 달하는 성벽을 따라 걸으며 붉은 기와 지붕과 에메랄드빛 바다를 내려다볼 수 있습니다. 게임 오브 스론의 킹스랜딩 촬영지로도 유명합니다.'
  },
  'plitvice': {
    title: '플리트비체 국립공원',
    country: '크로아티아 · 플리트비체',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80',
    description: '16개의 계단식 호수와 수많은 폭포, 숲이 어우러진 크로아티아 최대 국립공원입니다. UNESCO 세계자연유산으로, 목재 산책로와 보트를 통해 에메랄드빛 호수를 탐방할 수 있습니다. 봄~가을이 방문 최적기입니다.'
  }
};

const modal = document.getElementById('attraction-modal');
const modalImg = document.getElementById('modal-img');
const modalCountry = document.getElementById('modal-country');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

function openModal(id) {
  const data = attractions[id];
  if (!data) return;

  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalCountry.textContent = data.country;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('.attraction-item').forEach(item => {
  item.addEventListener('click', () => openModal(item.dataset.id));
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(item.dataset.id);
    }
  });
});

document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

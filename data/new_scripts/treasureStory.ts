import type { ScriptData } from '../scriptLoader';

// 애장품 스토리: 순서는 게임 정적 데이터 FavoriteItemTable의 order(출시 순)
export const treasureStoryScripts: ScriptData[] = [
    // 디젤
    { id: 'treasurestory_diesel_00', categoryKey: 'treasure_story', title: '디젤', subTitle: '추억의 상자 속에서', mainChapterFile: 'diesel.txt' },
    { id: 'treasurestory_diesel_01', categoryKey: 'treasure_story', title: '디젤', subTitle: '추억의 기차는', mainChapterFile: 'diesel.txt' },
    { id: 'treasurestory_diesel_02', categoryKey: 'treasure_story', title: '디젤', subTitle: '딸기맛 사탕을 싣고', mainChapterFile: 'diesel.txt' },
    { id: 'treasurestory_diesel_03', categoryKey: 'treasure_story', title: '디젤', subTitle: '잃어버린 바퀴를 채우고', mainChapterFile: 'diesel.txt' },
    { id: 'treasurestory_diesel_04', categoryKey: 'treasure_story', title: '디젤', subTitle: '추억의 레일 위를 달려', mainChapterFile: 'diesel.txt' },
    { id: 'treasurestory_diesel_05', categoryKey: 'treasure_story', title: '디젤', subTitle: '마침내 종점에 다다른다', mainChapterFile: 'diesel.txt' },

    // 엑시아
    { id: 'treasurestory_exia_00', categoryKey: 'treasure_story', title: '엑시아', subTitle: '히든보스, 등장?', mainChapterFile: 'exia.txt' },
    { id: 'treasurestory_exia_01', categoryKey: 'treasure_story', title: '엑시아', subTitle: '게임 키드 에볼루션, 내구도 0%', mainChapterFile: 'exia.txt' },
    { id: 'treasurestory_exia_02', categoryKey: 'treasure_story', title: '엑시아', subTitle: '게임기를 수리하시겠습니까?', mainChapterFile: 'exia.txt' },
    { id: 'treasurestory_exia_03', categoryKey: 'treasure_story', title: '엑시아', subTitle: '게임기를 강화하시겠습니까?', mainChapterFile: 'exia.txt' },
    { id: 'treasurestory_exia_04', categoryKey: 'treasure_story', title: '엑시아', subTitle: '그 시절, 그 작은 게임기 속엔.', mainChapterFile: 'exia.txt' },
    { id: 'treasurestory_exia_05', categoryKey: 'treasure_story', title: '엑시아', subTitle: '그날, 그 작은 게임기 밖엔.', mainChapterFile: 'exia.txt' },

    // 프림
    { id: 'treasurestory_frima_00', categoryKey: 'treasure_story', title: '프림', subTitle: '불면. 베개. 이상!', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_01', categoryKey: 'treasure_story', title: '프림', subTitle: '해결사. 헬프.', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_02', categoryKey: 'treasure_story', title: '프림', subTitle: '소다. 폭신.', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_03', categoryKey: 'treasure_story', title: '프림', subTitle: '폴리. 폭신.', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_04', categoryKey: 'treasure_story', title: '프림', subTitle: '상인. 공짜. 없음.', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_05', categoryKey: 'treasure_story', title: '프림', subTitle: '준비. 없는. 삶.', mainChapterFile: 'frima.txt' },
    { id: 'treasurestory_frima_06', categoryKey: 'treasure_story', title: '프림', subTitle: '잠. 해결사. 굿.', mainChapterFile: 'frima.txt' },

    // 라플라스
    { id: 'treasurestory_laplace_00', categoryKey: 'treasure_story', title: '라플라스', subTitle: '히어로 대 위기다!', mainChapterFile: 'laplace.txt' },
    { id: 'treasurestory_laplace_01', categoryKey: 'treasure_story', title: '라플라스', subTitle: '버드 보이에게 방문이다!', mainChapterFile: 'laplace.txt' },
    { id: 'treasurestory_laplace_02', categoryKey: 'treasure_story', title: '라플라스', subTitle: '히어로 동료에게 방문이다!', mainChapterFile: 'laplace.txt' },
    { id: 'treasurestory_laplace_03', categoryKey: 'treasure_story', title: '라플라스', subTitle: '히어로 출전이다!', mainChapterFile: 'laplace.txt' },
    { id: 'treasurestory_laplace_04', categoryKey: 'treasure_story', title: '라플라스', subTitle: '히어로의 추억이다!', mainChapterFile: 'laplace.txt' },
    { id: 'treasurestory_laplace_05', categoryKey: 'treasure_story', title: '라플라스', subTitle: '슈퍼 그레이트 히어로!', mainChapterFile: 'laplace.txt' },

    // 바이퍼
    { id: 'treasurestory_viper_00', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '쓸데없는 것', mainChapterFile: 'viper.txt' },
    { id: 'treasurestory_viper_01', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '추억도 없으면서', mainChapterFile: 'viper.txt' },
    { id: 'treasurestory_viper_02', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '불쌍해라', mainChapterFile: 'viper.txt' },
    { id: 'treasurestory_viper_03', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '잘 망가지고 약했던', mainChapterFile: 'viper.txt' },
    { id: 'treasurestory_viper_04', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '늘 똑같은 역할', mainChapterFile: 'viper.txt' },
    { id: 'treasurestory_viper_05', categoryKey: 'treasure_story', title: '바이퍼', subTitle: '그 시궁쥐는 빛을 찾았다', mainChapterFile: 'viper.txt' },

    // 미란다
    { id: 'treasurestory_miranda_00', categoryKey: 'treasure_story', title: '미란다', subTitle: '사건 발생인 거에영!', mainChapterFile: 'miranda.txt' },
    { id: 'treasurestory_miranda_01', categoryKey: 'treasure_story', title: '미란다', subTitle: '이게 뭐지··· 아! 증거 발견이예요!', mainChapterFile: 'miranda.txt' },
    { id: 'treasurestory_miranda_02', categoryKey: 'treasure_story', title: '미란다', subTitle: '증인 확보인 것입니다!', mainChapterFile: 'miranda.txt' },
    { id: 'treasurestory_miranda_03', categoryKey: 'treasure_story', title: '미란다', subTitle: '수수께끼는 전부 풀렸습니다!', mainChapterFile: 'miranda.txt' },
    { id: 'treasurestory_miranda_04', categoryKey: 'treasure_story', title: '미란다', subTitle: '마땅한 대가', mainChapterFile: 'miranda.txt' },

    // 헬름
    { id: 'treasurestory_helm_00', categoryKey: 'treasure_story', title: '헬름', subTitle: '용기를 내 봤던 아침', mainChapterFile: 'helm.txt' },
    { id: 'treasurestory_helm_01', categoryKey: 'treasure_story', title: '헬름', subTitle: '아직 서툴렀던 저녁', mainChapterFile: 'helm.txt' },
    { id: 'treasurestory_helm_02', categoryKey: 'treasure_story', title: '헬름', subTitle: '친구들과의 휴일', mainChapterFile: 'helm.txt' },
    { id: 'treasurestory_helm_03', categoryKey: 'treasure_story', title: '헬름', subTitle: '마음이 흔들리던 낮', mainChapterFile: 'helm.txt' },
    { id: 'treasurestory_helm_04', categoryKey: 'treasure_story', title: '헬름', subTitle: '별이 빛나던 밤', mainChapterFile: 'helm.txt' },
    { id: 'treasurestory_helm_05', categoryKey: 'treasure_story', title: '헬름', subTitle: '달콤한 향기의 새벽', mainChapterFile: 'helm.txt' },

    // 드레이크
    { id: 'treasurestory_drake_00', categoryKey: 'treasure_story', title: '드레이크', subTitle: '빌런의 추억', mainChapterFile: 'drake.txt' },
    { id: 'treasurestory_drake_01', categoryKey: 'treasure_story', title: '드레이크', subTitle: '빌런 연합의 새 멤버', mainChapterFile: 'drake.txt' },
    { id: 'treasurestory_drake_02', categoryKey: 'treasure_story', title: '드레이크', subTitle: '첫 번째 빌런 활동', mainChapterFile: 'drake.txt' },
    { id: 'treasurestory_drake_03', categoryKey: 'treasure_story', title: '드레이크', subTitle: '두 번째 빌런 활동', mainChapterFile: 'drake.txt' },
    { id: 'treasurestory_drake_04', categoryKey: 'treasure_story', title: '드레이크', subTitle: '빌런일까? 히어로일까?', mainChapterFile: 'drake.txt' },
    { id: 'treasurestory_drake_05', categoryKey: 'treasure_story', title: '드레이크', subTitle: '드레이크는 어쩔 수 없는 히어로', mainChapterFile: 'drake.txt' },

    // 밀크
    { id: 'treasurestory_milk_00', categoryKey: 'treasure_story', title: '밀크', subTitle: '익숙함이라는 건', mainChapterFile: 'milk.txt' },
    { id: 'treasurestory_milk_01', categoryKey: 'treasure_story', title: '밀크', subTitle: '권태기?!', mainChapterFile: 'milk.txt' },
    { id: 'treasurestory_milk_02', categoryKey: 'treasure_story', title: '밀크', subTitle: '나머지 0.01%', mainChapterFile: 'milk.txt' },
    { id: 'treasurestory_milk_03', categoryKey: 'treasure_story', title: '밀크', subTitle: '강함의 이유', mainChapterFile: 'milk.txt' },
    { id: 'treasurestory_milk_04', categoryKey: 'treasure_story', title: '밀크', subTitle: '겁쟁이를 위한 한 마디', mainChapterFile: 'milk.txt' },
    { id: 'treasurestory_milk_05', categoryKey: 'treasure_story', title: '밀크', subTitle: '따뜻한 밀크 커피 처럼', mainChapterFile: 'milk.txt' },

    // 폴리
    { id: 'treasurestory_poli_00', categoryKey: 'treasure_story', title: '폴리', subTitle: '낡은 수첩', mainChapterFile: 'poli.txt' },
    { id: 'treasurestory_poli_01', categoryKey: 'treasure_story', title: '폴리', subTitle: '폴리, 파업?!', mainChapterFile: 'poli.txt' },
    { id: 'treasurestory_poli_02', categoryKey: 'treasure_story', title: '폴리', subTitle: '초보 경찰 폴리의 힐링', mainChapterFile: 'poli.txt' },
    { id: 'treasurestory_poli_03', categoryKey: 'treasure_story', title: '폴리', subTitle: '달콤한 칭찬', mainChapterFile: 'poli.txt' },
    { id: 'treasurestory_poli_04', categoryKey: 'treasure_story', title: '폴리', subTitle: '터프한 칭찬', mainChapterFile: 'poli.txt' },
    { id: 'treasurestory_poli_05', categoryKey: 'treasure_story', title: '폴리', subTitle: '베테랑 경찰 폴리의 힐링', mainChapterFile: 'poli.txt' },

    // 토브
    { id: 'treasurestory_tove_00', categoryKey: 'treasure_story', title: '토브', subTitle: '비상 도구, 비상!', mainChapterFile: 'tove.txt' },
    { id: 'treasurestory_tove_01', categoryKey: 'treasure_story', title: '토브', subTitle: '훌륭한 생존가들', mainChapterFile: 'tove.txt' },
    { id: 'treasurestory_tove_02', categoryKey: 'treasure_story', title: '토브', subTitle: '부족한 자원 공급원', mainChapterFile: 'tove.txt' },
    { id: 'treasurestory_tove_03', categoryKey: 'treasure_story', title: '토브', subTitle: '하지만 돈이 없죠', mainChapterFile: 'tove.txt' },
    { id: 'treasurestory_tove_04', categoryKey: 'treasure_story', title: '토브', subTitle: '생존의 법칙', mainChapterFile: 'tove.txt' },
    { id: 'treasurestory_tove_05', categoryKey: 'treasure_story', title: '토브', subTitle: '따뜻한 온기', mainChapterFile: 'tove.txt' },

    // 율리아
    { id: 'treasurestory_julia_00', categoryKey: 'treasure_story', title: '율리아', subTitle: '황야의 음악가', mainChapterFile: 'julia.txt' },
    { id: 'treasurestory_julia_01', categoryKey: 'treasure_story', title: '율리아', subTitle: '돌아온 음악가', mainChapterFile: 'julia.txt' },
    { id: 'treasurestory_julia_02', categoryKey: 'treasure_story', title: '율리아', subTitle: '선율을 인도하는 자', mainChapterFile: 'julia.txt' },
    { id: 'treasurestory_julia_03', categoryKey: 'treasure_story', title: '율리아', subTitle: '메이드 카페의 불청··· 객?', mainChapterFile: 'julia.txt' },
    { id: 'treasurestory_julia_04', categoryKey: 'treasure_story', title: '율리아', subTitle: '마에스트로에게 감사를', mainChapterFile: 'julia.txt' },
    { id: 'treasurestory_julia_05', categoryKey: 'treasure_story', title: '율리아', subTitle: '첫 번째 관객을 위한 곡', mainChapterFile: 'julia.txt' },

    // 베이
    { id: 'treasurestory_bay_00', categoryKey: 'treasure_story', title: '베이', subTitle: '넘어지다', mainChapterFile: 'bay.txt' },
    { id: 'treasurestory_bay_01', categoryKey: 'treasure_story', title: '베이', subTitle: '씻어내리다', mainChapterFile: 'bay.txt' },
    { id: 'treasurestory_bay_02', categoryKey: 'treasure_story', title: '베이', subTitle: '바라보다', mainChapterFile: 'bay.txt' },
    { id: 'treasurestory_bay_03', categoryKey: 'treasure_story', title: '베이', subTitle: '질투하다', mainChapterFile: 'bay.txt' },
    { id: 'treasurestory_bay_04', categoryKey: 'treasure_story', title: '베이', subTitle: '시선의 끝', mainChapterFile: 'bay.txt' },

    // 프리바티
    { id: 'treasurestory_privaty_00', categoryKey: 'treasure_story', title: '프리바티', subTitle: '녹슨 훈장', mainChapterFile: 'privaty.txt' },
    { id: 'treasurestory_privaty_01', categoryKey: 'treasure_story', title: '프리바티', subTitle: '지워지지 않는', mainChapterFile: 'privaty.txt' },
    { id: 'treasurestory_privaty_02', categoryKey: 'treasure_story', title: '프리바티', subTitle: '새것처럼 만드는 방법', mainChapterFile: 'privaty.txt' },
    { id: 'treasurestory_privaty_03', categoryKey: 'treasure_story', title: '프리바티', subTitle: '구연산을 구하는 방법', mainChapterFile: 'privaty.txt' },
    { id: 'treasurestory_privaty_04', categoryKey: 'treasure_story', title: '프리바티', subTitle: '훈장의 의미', mainChapterFile: 'privaty.txt' },
    { id: 'treasurestory_privaty_05', categoryKey: 'treasure_story', title: '프리바티', subTitle: '노력의 보상', mainChapterFile: 'privaty.txt' },

    // 츠바이
    { id: 'treasurestory_zwei_00', categoryKey: 'treasure_story', title: '츠바이', subTitle: '잃어버린 행운', mainChapterFile: 'zwei.txt' },
    { id: 'treasurestory_zwei_01', categoryKey: 'treasure_story', title: '츠바이', subTitle: '행운을 찾아서', mainChapterFile: 'zwei.txt' },
    { id: 'treasurestory_zwei_02', categoryKey: 'treasure_story', title: '츠바이', subTitle: '행운이 지나간 곳', mainChapterFile: 'zwei.txt' },
    { id: 'treasurestory_zwei_03', categoryKey: 'treasure_story', title: '츠바이', subTitle: '행운이 지나갈 곳 : A', mainChapterFile: 'zwei.txt' },
    { id: 'treasurestory_zwei_04', categoryKey: 'treasure_story', title: '츠바이', subTitle: '행운이 지나갈 곳 : B', mainChapterFile: 'zwei.txt' },
    { id: 'treasurestory_zwei_05', categoryKey: 'treasure_story', title: '츠바이', subTitle: '최고의 행운', mainChapterFile: 'zwei.txt' },

    // 센티
    { id: 'treasurestory_centi_00', categoryKey: 'treasure_story', title: '센티', subTitle: '기억나지 않는 꿈', mainChapterFile: 'centi.txt' },
    { id: 'treasurestory_centi_01', categoryKey: 'treasure_story', title: '센티', subTitle: '가슴이 이상해', mainChapterFile: 'centi.txt' },
    { id: 'treasurestory_centi_02', categoryKey: 'treasure_story', title: '센티', subTitle: '고장난 마음', mainChapterFile: 'centi.txt' },
    { id: 'treasurestory_centi_03', categoryKey: 'treasure_story', title: '센티', subTitle: '자각', mainChapterFile: 'centi.txt' },
    { id: 'treasurestory_centi_04', categoryKey: 'treasure_story', title: '센티', subTitle: '첫 데이트', mainChapterFile: 'centi.txt' },
    { id: 'treasurestory_centi_05', categoryKey: 'treasure_story', title: '센티', subTitle: '마음의 표현', mainChapterFile: 'centi.txt' },

    // 목단
    { id: 'treasurestory_moran_00', categoryKey: 'treasure_story', title: '목단', subTitle: '처음이라 서툰 설렘', mainChapterFile: 'moran.txt' },
    { id: 'treasurestory_moran_01', categoryKey: 'treasure_story', title: '목단', subTitle: '숨겨둔 마음', mainChapterFile: 'moran.txt' },
    { id: 'treasurestory_moran_02', categoryKey: 'treasure_story', title: '목단', subTitle: '드러난 진심', mainChapterFile: 'moran.txt' },
    { id: 'treasurestory_moran_03', categoryKey: 'treasure_story', title: '목단', subTitle: '닿을 듯 말 듯', mainChapterFile: 'moran.txt' },
    { id: 'treasurestory_moran_04', categoryKey: 'treasure_story', title: '목단', subTitle: '손끝에서 완성된 약속', mainChapterFile: 'moran.txt' },

    // 팬텀
    { id: 'treasurestory_phantom_00', categoryKey: 'treasure_story', title: '팬텀', subTitle: '도둑질당한 괴도의 추억', mainChapterFile: 'phantom.txt' },
    { id: 'treasurestory_phantom_01', categoryKey: 'treasure_story', title: '팬텀', subTitle: '정의 괴도단, 의심', mainChapterFile: 'phantom.txt' },
    { id: 'treasurestory_phantom_02', categoryKey: 'treasure_story', title: '팬텀', subTitle: '스카우팅의 괴도 델타', mainChapterFile: 'phantom.txt' },
    { id: 'treasurestory_phantom_03', categoryKey: 'treasure_story', title: '팬텀', subTitle: 'A.C.P.U.의 괴도 미란다', mainChapterFile: 'phantom.txt' },
    { id: 'treasurestory_phantom_04', categoryKey: 'treasure_story', title: '팬텀', subTitle: '리얼 카인드니스의 괴도 퀀시', mainChapterFile: 'phantom.txt' },
    { id: 'treasurestory_phantom_05', categoryKey: 'treasure_story', title: '팬텀', subTitle: '베스트셀러의 괴도 팬텀', mainChapterFile: 'phantom.txt' },

    // 플로라
    { id: 'treasurestory_flora_00', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 키운 꽃', mainChapterFile: 'flora.txt' },
    { id: 'treasurestory_flora_01', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 만드는 법', mainChapterFile: 'flora.txt' },
    { id: 'treasurestory_flora_02', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 고른 색', mainChapterFile: 'flora.txt' },
    { id: 'treasurestory_flora_03', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 빚는 화분', mainChapterFile: 'flora.txt' },
    { id: 'treasurestory_flora_04', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 그린 그림', mainChapterFile: 'flora.txt' },
    { id: 'treasurestory_flora_05', categoryKey: 'treasure_story', title: '플로라', subTitle: '함께 만든 자리', mainChapterFile: 'flora.txt' },

    // 로산나
    { id: 'treasurestory_rosanna_00', categoryKey: 'treasure_story', title: '로산나', subTitle: '상징', mainChapterFile: 'rosanna.txt' },
    { id: 'treasurestory_rosanna_01', categoryKey: 'treasure_story', title: '로산나', subTitle: '로산나의 초대', mainChapterFile: 'rosanna.txt' },
    { id: 'treasurestory_rosanna_02', categoryKey: 'treasure_story', title: '로산나', subTitle: '정보 수집', mainChapterFile: 'rosanna.txt' },
    { id: 'treasurestory_rosanna_03', categoryKey: 'treasure_story', title: '로산나', subTitle: '미끼 제작', mainChapterFile: 'rosanna.txt' },
    { id: 'treasurestory_rosanna_04', categoryKey: 'treasure_story', title: '로산나', subTitle: '대관식', mainChapterFile: 'rosanna.txt' },
    { id: 'treasurestory_rosanna_05', categoryKey: 'treasure_story', title: '로산나', subTitle: '맹세', mainChapterFile: 'rosanna.txt' },

    // 슈가
    { id: 'treasurestory_sugar_00', categoryKey: 'treasure_story', title: '슈가', subTitle: '클래식', mainChapterFile: 'sugar.txt' },
    { id: 'treasurestory_sugar_01', categoryKey: 'treasure_story', title: '슈가', subTitle: '두 해결사', mainChapterFile: 'sugar.txt' },
    { id: 'treasurestory_sugar_02', categoryKey: 'treasure_story', title: '슈가', subTitle: '슈가의 위기', mainChapterFile: 'sugar.txt' },
    { id: 'treasurestory_sugar_03', categoryKey: 'treasure_story', title: '슈가', subTitle: '불안한 도움', mainChapterFile: 'sugar.txt' },
    { id: 'treasurestory_sugar_04', categoryKey: 'treasure_story', title: '슈가', subTitle: '구출 작전', mainChapterFile: 'sugar.txt' },
    { id: 'treasurestory_sugar_05', categoryKey: 'treasure_story', title: '슈가', subTitle: '파트너', mainChapterFile: 'sugar.txt' },
];

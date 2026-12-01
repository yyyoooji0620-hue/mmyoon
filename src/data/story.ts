import {
  ChannelId,
  ChannelMeta,
  ClueDefinition,
  ClueId,
  EndingDefinition,
  EndingId,
  StoryNode,
} from '../types/game';

import titleVisualImg from '../assets/images/title_key_visual_1795510238104.jpg';
import avatarSeoyeonImg from '../assets/images/avatar_seoyeon_1795510237366.jpg';
import avatarMinhoImg from '../assets/images/avatar_minho_1795510237203.jpg';
import avatarJihoonImg from '../assets/images/avatar_jihoon_1795510238220.jpg';
import evidencePhotoImg from '../assets/images/evidence_edited_photo_1795510238968.jpg';

export const ASSETS = {
  titleVisual: titleVisualImg,
  avatarSeoyeon: avatarSeoyeonImg,
  avatarMinho: avatarMinhoImg,
  avatarJihoon: avatarJihoonImg,
  evidencePhoto: evidencePhotoImg,
} as const;

export const CHANNELS: Record<ChannelId, ChannelMeta> = {
  group: {
    id: 'group',
    name: '2-3반 전체 단톡방',
    subtitle: '참여자 24명 · 공지 및 학급 대화',
    memberCount: 24,
  },
  seoyeon: {
    id: 'seoyeon',
    name: '한서연',
    subtitle: '같은 반 친구 · 미디어 윤리부',
    avatarSrc: ASSETS.avatarSeoyeon,
  },
  minho: {
    id: 'minho',
    name: '정민호',
    subtitle: '동아리 대표 후보 · 현재 오해받는 중',
    avatarSrc: ASSETS.avatarMinho,
  },
  jihoon: {
    id: 'jihoon',
    name: '박지훈',
    subtitle: '2-3반 반장 · 최초 사진 공유자',
    avatarSrc: ASSETS.avatarJihoon,
  },
  yuna: {
    id: 'yuna',
    name: '최유나',
    subtitle: '2-5반 · 교내 방송부 & 소식 피드 운영',
    accentColor: 'bg-violet-500/20 text-violet-200 border-violet-400/30',
  },
  teacher: {
    id: 'teacher',
    name: '김태우 선생님',
    subtitle: '2-3반 담임 교사',
    accentColor: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
  },
};

export const CLUES: Record<ClueId, ClueDefinition> = {
  clue_exif: {
    id: 'clue_exif',
    title: '조작된 사진 메타데이터',
    category: '이미지 검증',
    summary: '사진 속 인물 주변의 합성 경계와 UTC/KST 시간 모순을 발견했습니다.',
    detail:
      '사진 우측 상단 타임스탬프는 23:17 [UTC]로 표기되어 한국 시간으로는 오전 8시 17분이며, 원본 파일 정보에서 MobilePhotoEdit v3.2 편집 이력과 인물 주변 사각형 압축 노이즈가 확인되었습니다.',
    inspectableType: 'photo',
  },
  clue_phishing: {
    id: 'clue_phishing',
    title: '가짜 로그인 피싱 링크',
    category: '보안 위협',
    summary: '비암호화(HTTP) 외부 도메인을 이용한 학생 계정 탈취 시도입니다.',
    detail:
      'school-board-check.xyz는 학교 공식 도메인이 아닌 하루 전 개설된 외부 도메인이며, 로그인 폼 입력 시 아이디와 비밀번호를 제3자 서버로 전송하도록 구성되어 있습니다.',
    inspectableType: 'url',
  },
  clue_alibi: {
    id: 'clue_alibi',
    title: '민호의 도서관 이용 기록',
    category: '알리바이 확인',
    summary: '민호는 사건 시각에 시립도서관 열람실에 있었던 기록이 확인되었습니다.',
    detail:
      '21:00 입실부터 23:40 퇴실까지 시립도서관 좌석 반납 기록 및 대중교통 태그 내역을 확인했으며, 개인 주소지는 가린 채 시간대만 증빙하도록 보호했습니다.',
  },
  clue_chat_forge: {
    id: 'clue_chat_forge',
    title: '위변조된 1:1 대화 캡처본',
    category: '메신저 위변조',
    summary: '상단 상태바 시계와 말풍선 시각이 모순되는 가짜 캡처 이미지입니다.',
    detail:
      '캡처 이미지 상단 휴대폰 시계는 23:05인데 대화 말풍선에는 23:42로 표기되어 있으며, 비공식 폰트 자간과 말풍선 주변 JPEG 재압축 흔적(FakeChatMaker 패턴)이 검출되었습니다.',
    inspectableType: 'chatlog',
  },
  clue_witness: {
    id: 'clue_witness',
    title: '미디어실 편집 PC 접속 기록',
    category: '현장 정황',
    summary: '사건 당일 밤 교내 미디어실 공용 PC에서 옛 복도 사진이 추출되었습니다.',
    detail:
      '최유나가 확인한 미디어실 사용 대장 및 작업 이력에서 22:15경 반장 박지훈의 계정으로 교내 행사 아카이브의 옛 복도 사진 원본이 다운로드된 기록이 확인되었습니다.',
  },
  clue_voice: {
    id: 'clue_voice',
    title: 'AI 딥보이스 합성 음성 파일',
    category: '딥페이크 탐지',
    summary: '7.8kHz 대역 절단과 합성 엔진 서명이 포함된 가짜 목소리입니다.',
    detail:
      '주파수 스펙트럼 분석 결과 7.8kHz 이상 고주파가 인위적으로 잘려 있고 숨소리·배경 소음이 전혀 없으며, 오디오 헤더에 SynthVoice-KR-v2 생성 태그가 남아 있습니다.',
    inspectableType: 'audio',
  },
  clue_origin: {
    id: 'clue_origin',
    title: '박지훈의 시인과 외부 피싱 배후',
    category: '유포 경위',
    summary: '지훈의 초기 사진 합성과, 이를 악용한 외부 피싱 계정의 개입이 밝혀졌습니다.',
    detail:
      '동아리 대표 선발 경쟁에서 밀릴까 불안했던 지훈이 옛 복도 사진에 실루엣을 합성해 익명 게시판에 올렸고, 이를 포착한 외부 피싱 조직(Shadow_Admin)이 가짜 캡처·딥보이스·피싱 링크를 제공해 학생 계정을 노렸음이 드러났습니다.',
  },
};

export const STORY_NODES: Record<string, StoryNode> = {
  // =========================================================================
  // 제1장 · 자정의 단톡방
  // =========================================================================
  n1_intro: {
    id: 'n1_intro',
    chapter: 1,
    chapterTitle: '제1장 · 자정의 단톡방',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '얘들아 이거 봤어? 방금 학교 익명 게시판에 올라왔다가 3분 만에 삭제됐다는 제보인데...',
        timestamp: '23:12',
      },
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '오늘 밤 23시 17분 교무실 앞 복도 CCTV래. 실루엣이랑 손에 든 노트까지 딱 정민호 아니냐? 내일 시험지 보려고 몰래 들어간 듯;',
        timestamp: '23:12',
        attachment: {
          type: 'photo',
          title: '교무실 앞 복도 제보 사진.jpg',
          imageSrc: ASSETS.evidencePhoto,
          caption: '사진을 눌러 [사진 정밀 분석]을 실행하면 조작 흔적과 메타데이터를 확인할 수 있습니다.',
        },
      },
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '시스템',
        text: '18명이 메시지를 읽었습니다. 채팅방에서 다른 반 단톡방으로 사진을 전달하려는 움직임이 보입니다.',
        timestamp: '23:13',
      },
      {
        channelId: 'seoyeon',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '야 지금 전체 단톡방 봤어? 민호 사진 올라온 거... 애들이 진짜인 줄 알고 막 캡처해서 퍼 나르고 있어. 너도 사진부터 좀 자세히 들여다봐 봐.',
        timestamp: '23:14',
      },
    ],
    choices: [
      {
        id: 'c1_stop',
        label: '단톡방에 "출처와 사실 여부가 확인되기 전까지 공유와 추측을 멈추자"고 말한다',
        hint: '확인되지 않은 루머 확산을 즉시 제지합니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '잠깐만, 출처도 불분명하고 얼굴도 안 보이는데 당사자 확인 없이 단정 짓고 퍼뜨리면 안 돼. 일단 공유랑 캡처부터 멈추자.',
        ethicsDelta: 15,
        trustDelta: 10,
        nextNodeId: 'n1_yuna_after_stop',
      },
      {
        id: 'c1_observe',
        label: '단톡방엔 바로 끼어들지 않고, 먼저 서연의 1:1 DM으로 상황을 조용히 확인한다',
        hint: '신중하지만 단톡방 내 루머 확산을 바로 막지는 못합니다.',
        playerReplyChannel: 'seoyeon',
        playerReplyText:
          '응 봤어. 사진 자체가 좀 수상해 보여서, 섣불리 말 보태기 전에 사실 관계부터 조용히 파악해 보려고.',
        ethicsDelta: 5,
        trustDelta: 5,
        nextNodeId: 'n1_yuna_after_dm',
      },
      {
        id: 'c1_crowd',
        label: '"진짜 민호 후드티랑 닮은 것 같은데, 다 같이 확대해서 따져보자"고 동조한다',
        hint: '확인 없는 동조는 사이버 폭력의 2차 가해가 될 수 있습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '어 그러네, 후드티 핏이랑 들고 있는 노트가 민호 거랑 꽤 비슷한데? 시간대랑 확대해서 같이 확인해 보자.',
        ethicsDelta: -20,
        trustDelta: -15,
        nextNodeId: 'n1_yuna_after_crowd',
      },
    ],
  },

  n1_yuna_after_stop: {
    id: 'n1_yuna_after_stop',
    chapter: 1,
    chapterTitle: '제1장 · 자정의 단톡방',
    focusChannel: 'yuna',
    messages: [
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '아니 나도 걱정돼서 올린 거지;; 근데 진짜 닮아서 다들 놀란 거 아니야?',
        timestamp: '23:15',
      },
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '나도 동의해. 사실 아니면 나중에 어떻게 책임질 건데. 캡처한 애들 있으면 지우자.',
        timestamp: '23:15',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '야, 옆 반 2-5반 유나야. 방금 학교 익명 피드에서 2-3반 정민호가 교무실 잠입했다가 걸렸단 썰 돌던데 진짜야?',
        timestamp: '23:16',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '내일 아침 방송부 교내 소식 피드에 [긴급 학내 이슈]로 간단히 올려달라는 제보까지 들어왔어. 너네 반 상황 좀 확인해 줄 수 있어?',
        timestamp: '23:16',
      },
    ],
    choices: [
      {
        id: 'c1_yuna_exif_a',
        requiresClue: 'clue_exif',
        label: '[단서 활용] 확보한 사진 메타데이터(UTC 시간 모순 · 편집 앱 흔적)를 알려주며 오보 경고를 전달한다',
        hint: '사진 정밀 분석으로 확보한 객관적 증거로 교내 소식 확산을 막습니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '유나야 절대 올리지 마. 내가 그 사진 메타데이터랑 편집 흔적을 직접 확인했는데, 한국 시간 기준도 안 맞고 모바일 편집 앱으로 합성된 이미지야.',
        ethicsDelta: 15,
        trustDelta: 15,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_hold_a',
        label: '"전혀 사실이 확인되지 않은 루머야. 확인 전까지 절대 피드에 올리지 마"라고 선을 긋는다',
        hint: '확산 경로를 사전에 차단합니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '지금 확인된 거 하나도 없는 루머야. 사실 확인 없이 교내 피드에 올라가면 한 사람 인생 망가질 수 있으니 절대 올리지 말아 줘.',
        ethicsDelta: 10,
        trustDelta: 5,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_vague_a',
        label: '"나도 정확히는 모르겠는데, 우리 반 단톡방에서 시끄럽긴 해"라고 애매하게 답한다',
        hint: '모호한 답변은 오보나 과장 보도의 빌미를 줍니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '글쎄... 지금 우리 반에서도 다들 말이 많긴 한데 아직 진위 여부는 나도 모르겠어.',
        ethicsDelta: -10,
        trustDelta: -5,
        nextNodeId: 'n2_phishing_drop',
      },
    ],
  },

  n1_yuna_after_dm: {
    id: 'n1_yuna_after_dm',
    chapter: 1,
    chapterTitle: '제1장 · 자정의 단톡방',
    focusChannel: 'yuna',
    messages: [
      {
        channelId: 'seoyeon',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '그렇긴 한데 지금 단톡방에서 애들이 민호 이름까지 직접 거론하면서 2-5반 애들한테도 넘기고 있대...',
        timestamp: '23:16',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '야, 옆 반 유나야. 방금 학교 익명 피드에서 2-3반 정민호 얘기 엄청 돌던데 진짜야?',
        timestamp: '23:16',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '내일 아침 방송부 교내 소식 피드에 올려달라는 제보까지 들어왔어. 너네 반에서 찍힌 사진 맞지?',
        timestamp: '23:17',
      },
    ],
    choices: [
      {
        id: 'c1_yuna_exif_b',
        requiresClue: 'clue_exif',
        label: '[단서 활용] 확보한 사진 메타데이터(UTC 시간 모순 · 편집 앱 흔적)를 알려주며 오보 경고를 전달한다',
        hint: '사진 정밀 분석으로 확보한 객관적 증거로 교내 소식 확산을 막습니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '유나야 절대 올리지 마. 내가 그 사진 메타데이터랑 편집 흔적을 직접 확인했는데, 한국 시간 기준도 안 맞고 모바일 편집 앱으로 합성된 이미지야.',
        ethicsDelta: 15,
        trustDelta: 15,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_hold_b',
        label: '"전혀 사실이 확인되지 않은 루머야. 확인 전까지 절대 피드에 올리지 마"라고 선을 긋는다',
        hint: '확산 경로를 사전에 차단합니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '지금 확인된 거 하나도 없는 루머야. 사실 확인 없이 교내 피드에 올라가면 돌이킬 수 없으니 절대 올리지 말아 줘.',
        ethicsDelta: 10,
        trustDelta: 5,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_vague_b',
        label: '"나도 정확히는 모르겠는데, 우리 반 단톡방에서 시끄럽긴 해"라고 애매하게 답한다',
        hint: '모호한 답변은 오보나 과장 보도의 빌미를 줍니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '글쎄... 지금 우리 반에서도 다들 말이 많긴 한데 아직 진위 여부는 나도 모르겠어.',
        ethicsDelta: -10,
        trustDelta: -5,
        nextNodeId: 'n2_phishing_drop',
      },
    ],
  },

  n1_yuna_after_crowd: {
    id: 'n1_yuna_after_crowd',
    chapter: 1,
    chapterTitle: '제1장 · 자정의 단톡방',
    focusChannel: 'yuna',
    messages: [
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '그치?? 나만 그렇게 본 게 아니라니까. 지금 다른 반 애들도 다 물어보는 중임.',
        timestamp: '23:15',
      },
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '...너까지 사실 확인도 안 하고 단톡방에서 그런 식으로 몰아갈 줄 몰랐다.',
        timestamp: '23:16',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '야, 너네 반 단톡방 캡처 돌아다니던데 너도 민호 맞을 거 같다고 했더라? 내일 교내 소식 피드에 올려도 될 정도로 확실한 거야?',
        timestamp: '23:17',
      },
    ],
    choices: [
      {
        id: 'c1_yuna_exif_c',
        requiresClue: 'clue_exif',
        label: '[단서 활용] "아까 내 말이 경솔했어. 다시 분석해 보니 UTC 시간 오류와 합성 흔적이 있어"라며 보도를 막는다',
        hint: '사진 정밀 분석 결과를 근거로 뒤늦게라도 오보 확산을 차단합니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '아까 단톡방에서 내가 너무 경솔했어. 사진 파일 정보를 다시 보니까 시간대도 안 맞고 편집 앱으로 합성된 흔적이 있어. 피드에 절대 올리지 마.',
        ethicsDelta: 15,
        trustDelta: 10,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_hold_c',
        label: '"아니, 아깐 분위기 때문에 잘못 말했어. 아직 확인된 거 없으니 절대 올리지 마"라고 막는다',
        hint: '실수를 인정하고 외부 유출을 막습니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '아니야, 아까는 내가 섣불리 말했어. 아직 확인된 게 하나도 없으니까 절대 올리지 마.',
        ethicsDelta: 8,
        trustDelta: 5,
        nextNodeId: 'n2_phishing_drop',
      },
      {
        id: 'c1_yuna_vague_c',
        label: '"우리 반 애들 다 그렇다고 하긴 하던데, 알아서 판단해 봐"라고 넘긴다',
        hint: '무책임한 태도는 소문이 전교로 번지게 만듭니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '글쎄, 반 분위기상 거의 그렇게 보는 분위기긴 한데 판단은 네가 알아서 해.',
        ethicsDelta: -15,
        trustDelta: -10,
        nextNodeId: 'n2_phishing_drop',
      },
    ],
  },

  // =========================================================================
  // 제2장 · 낚시 바늘과 신상 유출
  // =========================================================================
  n2_phishing_drop: {
    id: 'n2_phishing_drop',
    chapter: 2,
    chapterTitle: '제2장 · 낚시 바늘과 신상 유출',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '아 방금 익명 게시판 관리 봇이라는 데서 쪽지가 왔는데, 여기서 학교 아이디로 로그인하면 "원본 고화질 영상이랑 최초 제보자 정보"를 바로 볼 수 있대.',
        timestamp: '23:20',
        attachment: {
          type: 'url',
          title: '교내 익명 제보 원본 확인 · 로그인 필요',
          url: 'http://school-board-check.xyz/login',
          caption: '외부 URL입니다. [링크 안전 검사]로 도메인과 보안 상태를 먼저 점검할 수 있습니다.',
        },
      },
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '그리고 아까 게시판 댓글에 민호 전화번호랑 사는 아파트 동호수까지 누가 적어놨던데... 민호 연락 안 받으니까 여기 번호라도 올려서 불러볼까?',
        timestamp: '23:21',
      },
    ],
    choices: [
      {
        id: 'c2_protect_expert',
        requiresClue: 'clue_phishing',
        label: '[단서 활용] HTTP 비암호화 · 신규 .xyz 피싱 도메인 진단 결과를 공유해 클릭을 막고, 개인정보 유포를 강력히 제지한다',
        hint: '링크 안전 검사에서 확인한 기술적 근거로 모두를 보호합니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '그 링크 절대 누르지 마! 내가 검사해 보니 학교 공식 도메인도 아닌 어제 만들어진 .xyz 가짜 사이트고, 보안 연결(HTTPS)도 없는 계정 탈취 피싱 페이지야. 그리고 동의 없이 전화번호랑 주소 올리는 건 명백한 개인정보 침해 범죄니까 당장 그만둬.',
        ethicsDelta: 20,
        trustDelta: 15,
        nextNodeId: 'n2_after_protect',
      },
      {
        id: 'c2_protect_basic',
        label: '"학교 공식 주소가 아닌 이상 로그인 링크는 위험하니 누르지 말고, 민호 연락처·주소도 절대 올리지 마"라고 막는다',
        hint: '보안 위협과 개인정보 유출(Doxxing)을 동시에 제지합니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '잠깐, 출처 없는 외부 로그인 링크는 계정 해킹 위험이 크니까 절대 누르지 마. 그리고 민호 개인번호랑 집 주소를 단톡방에 올리는 건 심각한 2차 가해니까 절대 안 돼.',
        ethicsDelta: 12,
        trustDelta: 10,
        nextNodeId: 'n2_after_protect',
      },
      {
        id: 'c2_click_link',
        label: '원본 영상이 궁금하니 안전 검사 없이 링크를 바로 눌러 학교 계정으로 로그인해 본다',
        hint: '출처 불명의 로그인 링크 클릭은 계정 탈취로 이어집니다.',
        playerReplyChannel: 'group',
        playerReplyText: '잠깐만, 나도 원본 영상이 진짜 있는지 직접 들어가서 로그인해 볼게.',
        ethicsDelta: -20,
        trustDelta: -15,
        markPhished: true,
        nextNodeId: 'n2_after_phished',
      },
      {
        id: 'c2_passive',
        label: '"번호랑 주소는 올리지 마"라고만 말하고, 수상한 링크에 대해서는 별말 하지 않는다',
        hint: '링크에 대한 경고를 놓쳐 다른 친구들이 피싱에 노출됩니다.',
        playerReplyChannel: 'group',
        playerReplyText: '민호 번호랑 집 주소는 여기 올리지 마. 근데 저 링크는 뭔지 잘 모르겠네.',
        ethicsDelta: -10,
        trustDelta: -10,
        nextNodeId: 'n2_after_passive',
      },
    ],
  },

  n2_after_protect: {
    id: 'n2_after_protect',
    chapter: 2,
    chapterTitle: '제2장 · 낚시 바늘과 신상 유출',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '헐... 나 방금 무심코 누를 뻔했어. 경고해 줘서 진짜 고마워 ㅠㅠ',
        timestamp: '23:23',
      },
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '어, 그래? 난 그냥 익명 게시판 쪽지에서 보내주길래 진짜인 줄 알았지... 번호는 안 올릴게.',
        timestamp: '23:23',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '야 큰일 났어. 방금 2-5반 애들 두 명이 익명 피드에 올라온 그 .xyz 링크 눌렀다가 갑자기 이상한 스팸 문자가 계속 날아간대!',
        timestamp: '23:24',
      },
    ],
    choices: [
      {
        id: 'c2_sec_guide',
        label: '전체 단톡방과 유나에게 "이미 눌렀다면 즉시 비밀번호 변경·2단계 인증·연결 기기 로그아웃을 하라"고 안내한다',
        hint: '사후 보안 대응 수칙을 전파해 추가 계정 피해를 막습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '다른 반에서도 저 링크 피해가 생겼대. 혹시라도 이미 누르거나 입력한 친구가 있다면 지금 당장 비밀번호 바꾸고 2단계 인증 켜고, 기기 전체 로그아웃부터 실행해 줘.',
        ethicsDelta: 10,
        trustDelta: 10,
        nextNodeId: 'n3_minho_reach',
      },
      {
        id: 'c2_sec_move_on',
        label: '유나에게만 조심하라고 답하고, 우리 반 사건 당사자인 민호에게 먼저 연락한다',
        hint: '우리 반은 지켰지만 타 반 추가 피해 안내가 부족했습니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '그거 가짜 피싱 사이트니까 눌렀으면 빨리 비밀번호부터 바꾸라고 전해줘.',
        ethicsDelta: 3,
        trustDelta: 5,
        nextNodeId: 'n3_minho_reach',
      },
    ],
  },

  n2_after_phished: {
    id: 'n2_after_phished',
    chapter: 2,
    chapterTitle: '제2장 · 낚시 바늘과 신상 유출',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '보안 경고',
        text: '외부 비암호화 페이지(school-board-check.xyz)에서 계정 정보 전송 시도가 탐지되었습니다. 전형적인 피싱 사이트입니다.',
        timestamp: '23:23',
      },
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '너 방금 그 링크 눌렀어?! 화면에 이상한 경고 뜬 거 아냐? 다른 애들도 누르기 전에 빨리 알려야 해!',
        timestamp: '23:24',
      },
    ],
    choices: [
      {
        id: 'c2_damage_control',
        label: '비밀번호 변경·2단계 인증을 즉시 실행하고, 단톡방에 솔직히 피싱 사이트임을 경고해 다른 친구들을 막는다',
        hint: '실수를 인정하고 빠르게 피해를 차단하는 책임 있는 대처입니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '미안, 방금 내가 확인하다가 저 사이트가 계정 탈취용 가짜 피싱 사이트인 걸 알게 됐어. 절대 누르지 마! 나도 지금 비밀번호 변경하고 2단계 인증 바로 켰어.',
        ethicsDelta: 10,
        trustDelta: 5,
        nextNodeId: 'n3_minho_reach',
      },
      {
        id: 'c2_damage_hide',
        label: '창피해서 아무 말도 하지 않고 조용히 내 브라우저 기록만 지운다',
        hint: '경고하지 않으면 다른 친구들도 같은 함정에 빠집니다.',
        playerReplyChannel: 'seoyeon',
        playerReplyText: '아 그냥 오류가 난 것 같네. 별일 아니야, 신경 쓰지 마.',
        ethicsDelta: -15,
        trustDelta: -15,
        nextNodeId: 'n3_minho_reach',
      },
    ],
  },

  n2_after_passive: {
    id: 'n2_after_passive',
    chapter: 2,
    chapterTitle: '제2장 · 낚시 바늘과 신상 유출',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '시스템',
        text: '단톡방 참여자 중 2명이 외부 링크에 접속해 가짜 로그인 화면에 노출되었습니다.',
        timestamp: '23:23',
      },
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '방금 애들 두 명 링크 눌렀다가 계정 이상한 알람 떴대... 우리 링크도 막았어야 했는데 어떡해?!',
        timestamp: '23:24',
      },
    ],
    choices: [
      {
        id: 'c2_warn_late',
        label: '늦었지만 지금이라도 단톡방에 피싱 링크 차단과 비밀번호 변경 · 2단계 인증 방법을 안내한다',
        hint: '추가 확산을 막기 위한 사후 조치에 나섭니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '지금이라도 다들 저 링크 누르지 마! 이미 누른 두 명은 당장 학교 계정 비밀번호 바꾸고 2단계 인증부터 설정해야 해.',
        ethicsDelta: 5,
        trustDelta: 5,
        nextNodeId: 'n3_minho_reach',
      },
      {
        id: 'c2_ignore_late',
        label: '"본인들이 조심했어야지"라며 넘어가고 민호 쪽 대화방을 확인한다',
        hint: '위험을 방치하면 반 내 신뢰도가 크게 떨어집니다.',
        playerReplyChannel: 'seoyeon',
        playerReplyText: '에이 알아서들 조심하겠지. 일단 민호 얘기부터 들어보자.',
        ethicsDelta: -15,
        trustDelta: -10,
        nextNodeId: 'n3_minho_reach',
      },
    ],
  },

  // =========================================================================
  // 제3장 · 찢어진 신뢰와 알리바이
  // =========================================================================
  n3_minho_reach: {
    id: 'n3_minho_reach',
    chapter: 3,
    chapterTitle: '제3장 · 찢어진 신뢰와 알리바이',
    focusChannel: 'minho',
    messages: [
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '나 오늘 밤에 학교 근처에도 안 갔어. 근데 이미 애들 머릿속에선 내가 범인이 되어버린 것 같아서 단톡방에 말도 못 꺼내겠어...',
        timestamp: '23:34',
      },
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '아까 단톡방에 내 번호까지 올릴 뻔했다는 얘기 듣고 손이 다 떨려. 솔직히 너도 나 의심하는 거 아니야?',
        timestamp: '23:35',
      },
    ],
    choices: [
      {
        id: 'c3_minho_respect',
        label: '"의심하지 않아. 동의 없이 절대 외부에 유출하지 않을 테니, 주소는 가리고 시간대 확인이 가능한 기록만 나한테 보여줄 수 있어?"',
        hint: '당사자의 프라이버시를 존중하며 객관적 알리바이를 확보합니다.',
        playerReplyChannel: 'minho',
        playerReplyText:
          '의심하지 않아. 네 개인정보나 동의 없는 공유는 절대 안 할 테니까, 무고함을 증명할 수 있는 시간대 기록만 집 주소 같은 건 가리고 보여줄 수 있을까?',
        ethicsDelta: 15,
        trustDelta: 20,
        unlockClue: 'clue_alibi',
        nextNodeId: 'n3_minho_alibi',
      },
      {
        id: 'c3_minho_pressure',
        label: '"억울할수록 네가 단톡방에 직접 들어가서 지금 당장 위치 기록을 다 공개하고 해명해야지"',
        hint: '피해 당사자에게 과도한 사생활 공개를 압박하면 신뢰를 잃습니다.',
        playerReplyChannel: 'minho',
        playerReplyText:
          '억울하면 네가 직접 단톡방에 들어가서 오늘 어디 있었는지 내역 다 올리고 해명해야 오해가 풀리지 않을까?',
        ethicsDelta: -12,
        trustDelta: -15,
        nextNodeId: 'n3_minho_pressured',
      },
      {
        id: 'c3_minho_doubt',
        label: '"솔직히 사진 속 후드티랑 노트가 너무 비슷해서 나도 헷갈려. 진짜 안 간 거 맞아?"',
        hint: '근거 없는 의심은 고립된 피해자에게 깊은 상처를 줍니다.',
        playerReplyChannel: 'minho',
        playerReplyText: '근데 사진 보면 후드티랑 노트가 진짜 비슷해서... 솔직히 잠깐이라도 다녀온 건 아니야?',
        ethicsDelta: -12,
        trustDelta: -15,
        nextNodeId: 'n3_minho_pressured',
      },
    ],
  },

  n3_minho_alibi: {
    id: 'n3_minho_alibi',
    chapter: 3,
    chapterTitle: '제3장 · 찢어진 신뢰와 알리바이',
    focusChannel: 'minho',
    messages: [
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '고마워... 사실 나 오늘 21시부터 23시 40분까지 시립도서관 열람실에 있었어. 좌석 반납 알림이랑 버스 하차 태그 시간대 캡처해서 보내줄게. 집 주소 부분은 가려져 있어.',
        timestamp: '23:37',
      },
      {
        channelId: 'minho',
        senderId: 'system',
        senderName: '단서 확보',
        text: '[알리바이 단서] 정민호의 시립도서관 열람실 이용 기록(21:00~23:40)을 확인했습니다.',
        timestamp: '23:37',
      },
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '근데 솔직히 너무 무서워. 내일 동아리 대표 투표 그냥 포기하고 단톡방도 나갈까 봐... 아니면 지훈이 예전 실수라도 꺼내서 맞불 놔야 하나 싶어.',
        timestamp: '23:39',
      },
    ],
    choices: [
      {
        id: 'c3_counsel_firm',
        label: '"잘못한 게 없는데 물러나거나 똑같이 보복할 필요 없어. 우리가 확보한 객관적 근거로 정당하게 오해를 풀자"고 다독인다',
        hint: '피해자가 2차 보복이나 위축에 빠지지 않도록 지지합니다.',
        playerReplyChannel: 'minho',
        playerReplyText:
          '민호야, 너는 잘못한 게 없으니까 억울하게 물러날 필요도, 똑같이 누군가를 깎아내릴 필요도 없어. 조금만 버텨 줘. 내가 단서들 정리해서 반드시 오해 풀어줄게.',
        ethicsDelta: 10,
        trustDelta: 10,
        nextNodeId: 'n4_forged_chat',
      },
      {
        id: 'c3_counsel_retreat',
        label: '"너무 힘들면 일단 동아리 후보는 잠깐 내려놓고 소란이 가라앉기를 기다리는 것도 방법이야"',
        hint: '피해자의 정당한 권리를 포기하게 만들 수 있습니다.',
        playerReplyChannel: 'minho',
        playerReplyText: '당장 너무 스트레스받으면 이번 후보만 잠깐 접고 조용히 지나가길 기다려 보는 건 어때?',
        ethicsDelta: -5,
        trustDelta: -5,
        nextNodeId: 'n4_forged_chat',
      },
    ],
  },

  n3_minho_pressured: {
    id: 'n3_minho_pressured',
    chapter: 3,
    chapterTitle: '제3장 · 찢어진 신뢰와 알리바이',
    focusChannel: 'minho',
    messages: [
      {
        channelId: 'minho',
        senderId: 'minho',
        senderName: '정민호',
        text: '지금 나를 범죄자 취급하는 분위기에서 내 동선과 개인 기록까지 다 까발리라고? 너마저 그렇게 말하면 더 이상 얘기하고 싶지 않아.',
        timestamp: '23:37',
      },
      {
        channelId: 'seoyeon',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '야 민호가 내 톡도 아예 안 읽기 시작했어... 근데 방금 단톡방에 또 이상한 캡처가 올라왔어! 나까지 엮여서 난리 났어!',
        timestamp: '23:45',
      },
    ],
    choices: [
      {
        id: 'c3_repair_attempt',
        label: '민호에게 "아까 내 말이 너무 성급했어. 네 사생활을 침해하려던 게 아니니 진실을 함께 찾고 싶다"고 진심으로 사과한다',
        hint: '잘못을 인정하고 무너진 신뢰를 조금이라도 회복합니다.',
        playerReplyChannel: 'minho',
        playerReplyText:
          '민호야 미안해. 아까 내가 상황을 안일하게 보고 너무 무리한 요구를 했어. 네 동의 없는 정보는 절대 쓰지 않을게. 꼭 오해를 풀고 싶어.',
        ethicsDelta: 10,
        trustDelta: 10,
        nextNodeId: 'n4_forged_chat',
      },
      {
        id: 'c3_move_group',
        label: '일단 단톡방에 새로 올라온 캡처가 뭔지 확인하러 간다',
        hint: '민호와의 신뢰 회복 기회를 놓칩니다.',
        playerReplyChannel: 'seoyeon',
        playerReplyText: '알겠어, 지금 바로 단톡방 가서 무슨 캡처인지 확인해 볼게.',
        ethicsDelta: 0,
        trustDelta: -5,
        nextNodeId: 'n4_forged_chat',
      },
    ],
  },

  // =========================================================================
  // 제4장 · 조작된 자백 캡처와 균열
  // =========================================================================
  n4_forged_chat: {
    id: 'n4_forged_chat',
    chapter: 4,
    chapterTitle: '제4장 · 조작된 자백 캡처와 균열',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '헐 얘들아 이거 봐... 익명 게시판에 또 뜬 건데, 민호가 시험지 얘기 인정하고 서연이도 다 알면서 입 맞췄다는 1:1 톡 캡처래;;',
        timestamp: '23:50',
        attachment: {
          type: 'chatlog',
          title: '민호-서연 1:1 대화 유출 캡처.png',
          caption: '대화 캡처 이미지를 눌러 [대화 캡처 위변조 분석]을 실행해 보세요.',
        },
      },
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '야 이거 뭐야?! 난 민호랑 저런 대화 나눈 적 자체가 없어! 누가 내 프사 갖다가 가짜로 만든 거라고!!',
        timestamp: '23:51',
      },
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '시스템',
        text: '채팅방 분위기가 급격히 격앙되며 한서연을 향한 의심의 말까지 나오기 시작했습니다.',
        timestamp: '23:52',
      },
    ],
    choices: [
      {
        id: 'c4_expose_forge',
        requiresClue: 'clue_chat_forge',
        label: '[단서 활용] 상태바 시계(23:05)와 말풍선 시각(23:42)의 모순, 폰트 자간·재압축 흔적을 짚어 가짜 캡처임을 입증한다',
        hint: '디지털 포렌식 검증 결과로 이간질 공작을 무력화합니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '다들 진정하고 캡처 상단 시계 좀 봐! 폰 시계는 23:05인데 대화 시각은 23:42로 찍혀 있고, 글자 자간이랑 말풍선 테두리에 가짜 톡 생성 앱 특유의 재압축 흔적이 그대로 남아 있어. 서연이랑 민호를 이간질하려는 명백한 위조 이미지야!',
        ethicsDelta: 20,
        trustDelta: 15,
        nextNodeId: 'n4_yuna_deal',
      },
      {
        id: 'c4_defend_seoyeon',
        label: '"요즘 앱으로 대화 캡처는 10초 만에 만들 수 있어. 출처 없는 캡처로 서연이까지 몰아가지 마!"라고 방어한다',
        hint: '조작 가능성을 경고하며 추가 피해자 발생을 막습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '메신저 캡처 화면은 누구나 생성기 앱으로 쉽게 조작할 수 있어. 서연이가 직접 부인하고 있는데 출처 불명 이미지 한 장으로 또 다른 피해자를 만들지 마.',
        ethicsDelta: 10,
        trustDelta: 10,
        nextNodeId: 'n4_yuna_deal',
      },
      {
        id: 'c4_doubt_seoyeon',
        label: '"서연아, 그래도 캡처가 이렇게 구체적인데 민호랑 진짜 아무 얘기 안 한 거 맞아?"라며 해명을 요구한다',
        hint: '이간질 함정에 빠져 동료마저 의심하게 됩니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '서연아, 오해받을 만한 대화 자체가 없었으면 어떻게 이런 캡처가 돌겠어? 우리한테도 정확히 설명해 줘야 할 것 같은데.',
        ethicsDelta: -15,
        trustDelta: -20,
        nextNodeId: 'n4_yuna_deal',
      },
    ],
  },

  n4_yuna_deal: {
    id: 'n4_yuna_deal',
    chapter: 4,
    chapterTitle: '제4장 · 조작된 자백 캡처와 균열',
    focusChannel: 'yuna',
    messages: [
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '야 잠깐만! 나 방금 방송부 편집실 정리하다가 대박 정황 하나 찾았어.',
        timestamp: '23:58',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '오늘 밤 22시 15분쯤 미디어실 공용 PC 로그인 기록이랑 휴지통에 "학교 옛날 복도 사진 원본" 추출 이력이 남아 있더라? 게다가 누가 로그인했는지 이름까지 찍혀 있어.',
        timestamp: '23:59',
      },
      {
        channelId: 'yuna',
        senderId: 'yuna',
        senderName: '최유나',
        text: '근데 솔직히 나도 방송부 피드 조회수 좀 올려야 하거든... 내일 아침 [단독: 2-3반 동아리 선거 흑막 사건]으로 자극적인 카드뉴스 올릴 수 있게 너네 반 단톡방 내막 다 넘겨주면 이 PC 기록 바로 줄게. 어때?',
        timestamp: '00:01',
      },
    ],
    choices: [
      {
        id: 'c4_yuna_ethics',
        label: '선정적인 단독 보도 거래를 거절하고, "취재 윤리와 피해자 보호가 우선이야. 진실을 바로잡기 위해 기록을 공유해 줘"라고 설득한다',
        hint: '자극적 확산을 거부하고 책임 있는 미디어 협력을 끌어냅니다.',
        playerReplyChannel: 'yuna',
        playerReplyText:
          '유나야, 자극적인 단독 보도로 조회수 올리면 결국 우리 반 친구들 상처만 더 커져. 방송부라면 확인된 사실을 바로잡고 피해자를 보호하는 데 힘을 보태 줘야지. 정직하게 해결할 테니까 그 기록을 믿고 넘겨줄 수 있을까?',
        ethicsDelta: 15,
        trustDelta: 10,
        unlockClue: 'clue_witness',
        nextNodeId: 'n5_deepvoice',
      },
      {
        id: 'c4_yuna_accept_deal',
        label: '"알았어, 단톡방 상황 정리해서 줄 테니까 미디어실 PC 접속 기록부터 빨리 보내줘"라며 거래에 응한다',
        hint: '단서는 빠르게 얻지만, 선정적 폭로성 보도를 허용해 윤리 지수가 하락합니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '그래 알았어. 대신 지금 급하니까 미디어실 로그부터 먼저 보내주면 정리해서 넘겨줄게.',
        ethicsDelta: -15,
        trustDelta: -10,
        unlockClue: 'clue_witness',
        nextNodeId: 'n5_deepvoice',
      },
      {
        id: 'c4_yuna_reject_cold',
        label: '"그런 자극적인 거래엔 응할 수 없어. 그 기록 없이도 알아서 해결할게"라며 대화를 끊는다',
        hint: '윤리는 지켰지만 중요한 현장 기록 단서를 놓칩니다.',
        playerReplyChannel: 'yuna',
        playerReplyText: '미안하지만 단톡방 내막을 가십거리로 넘길 순 없어. 기록은 안 받아도 괜찮아.',
        ethicsDelta: 5,
        trustDelta: 0,
        nextNodeId: 'n5_deepvoice',
      },
    ],
  },

  // =========================================================================
  // 제5장 · 가짜 목소리의 함정과 담임의 호출
  // =========================================================================
  n5_deepvoice: {
    id: 'n5_deepvoice',
    chapter: 5,
    chapterTitle: '제5장 · 가짜 목소리의 함정',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '익명 제보 전달',
        text: '누군가 익명 오픈채팅에서 퍼진 음성 파일(민호_통화녹음.m4a)을 단톡방에 공유했습니다.',
        timestamp: '00:10',
        attachment: {
          type: 'audio',
          title: '민호_실제통화녹음_추정.m4a (0:06)',
          caption: '음성 파일을 눌러 [음성 파일 딥보이스 검증]으로 스펙트럼과 생성 정보를 분석할 수 있습니다.',
        },
      },
      {
        channelId: 'group',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '어... 잠깐만 이거 목소리 진짜 민호랑 똑같은데? "아 그냥 한 번만 눈감아 달라"고 말하는 거 들었어??',
        timestamp: '00:11',
      },
      {
        channelId: 'seoyeon',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '말도 안 돼... 목소리까지 어떻게 흉내를 내? 다들 진짜라고 믿기 시작했어!',
        timestamp: '00:12',
      },
    ],
    choices: [
      {
        id: 'c5_expose_voice',
        requiresClue: 'clue_voice',
        label: '[단서 활용] 7.8kHz 고주파 절단, 숨소리 부재, SynthVoice-KR-v2 태그를 짚어 AI 딥보이스 합성물임을 밝힌다',
        hint: '음성 포렌식 검증 결과로 최후의 가짜 증거를 무력화합니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '이 음성 파일 속지 마! 스펙트럼을 분석해 보니 7.8kHz 이상 주파수가 잘려 있고 숨소리도 전혀 없는 데다, 파일 내부에 "SynthVoice-KR-v2"라는 AI 음성 합성 엔진 태그까지 남아 있어. 딥보이스로 만든 가짜 음성이야!',
        ethicsDelta: 20,
        trustDelta: 15,
        nextNodeId: 'n5_teacher_dm',
      },
      {
        id: 'c5_warn_voice',
        label: '"요즘 짧은 발표 영상 목소리만 따도 AI로 음성을 복제할 수 있어. 출처 없는 녹음 파일 저장·전송을 멈춰!"라고 막는다',
        hint: '딥보이스 위험성을 알리고 불법 합성물의 재유포를 막습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '다들 멈춰! 요즘은 수행평가 발표 목소리 몇 초만 있어도 AI로 똑같은 음성을 만들 수 있어. 출처 불명의 음성 파일을 함부로 믿거나 다른 방으로 퍼 나르면 딥페이크 범죄에 가담하는 거야.',
        ethicsDelta: 10,
        trustDelta: 10,
        nextNodeId: 'n5_teacher_dm',
      },
      {
        id: 'c5_forward_voice',
        label: '진짜 민호 목소리인지 확인해 보려고 파일을 저장해서 다른 반 친구들에게 들려주며 물어본다',
        hint: '진위 확인 명목이라도 조작 의심 음성 파일을 외부로 유출하면 2차 가해가 됩니다.',
        playerReplyChannel: 'group',
        playerReplyText: '진짜 목소리 같기도 한데... 잠깐 내가 다른 반 동아리 애들한테 들려주고 맞는지 물어볼게.',
        ethicsDelta: -20,
        trustDelta: -15,
        nextNodeId: 'n5_teacher_dm',
      },
    ],
  },

  n5_teacher_dm: {
    id: 'n5_teacher_dm',
    chapter: 5,
    chapterTitle: '제5장 · 가짜 목소리의 함정',
    focusChannel: 'teacher',
    messages: [
      {
        channelId: 'teacher',
        senderId: 'teacher',
        senderName: '김태우 선생님',
        text: '늦은 밤인데 자고 있지 않았구나. 방금 학부모님 한 분이 걱정돼서 연락을 주셨어. 2-3반 단톡방에서 특정 학생 사진과 피싱 링크가 돌고 있다고 하던데...',
        timestamp: '00:20',
      },
      {
        channelId: 'teacher',
        senderId: 'teacher',
        senderName: '김태우 선생님',
        text: '선생님도 상황을 정확히 파악해야 학생들을 보호할 수 있을 것 같아. 지금 단톡방에서 정확히 무슨 일이 벌어지고 있는 거니?',
        timestamp: '00:21',
      },
    ],
    choices: [
      {
        id: 'c5_teacher_honest',
        label: '현재까지 확인된 사실(조작 사진·피싱 링크·민호 피해 상황)을 차분히 보고하고, 학생 보호를 위한 협조를 요청한다',
        hint: '신뢰할 수 있는 어른에게 사실 중심으로 도움을 요청하는 올바른 대처입니다.',
        playerReplyChannel: 'teacher',
        playerReplyText:
          '선생님, 지금 정민호 학생을 겨냥한 조작 이미지와 가짜 음성 파일, 그리고 학생 계정을 노린 피싱 링크가 퍼져서 상황이 심각합니다. 제가 검증한 단서들을 정리 중인데, 피해 학생 보호와 피싱 피해 예방을 위해 선생님 도움이 꼭 필요합니다.',
        ethicsDelta: 15,
        trustDelta: 15,
        nextNodeId: 'n6_jihoon_confront',
      },
      {
        id: 'c5_teacher_hide',
        label: '"별일 아니고 애들끼리 작은 오해가 있어서 곧 풀릴 거예요"라며 사건을 축소하고 감춘다',
        hint: '심각한 사이버 폭력과 보안 사고를 숨기면 공적 보호 기회를 놓칩니다.',
        playerReplyChannel: 'teacher',
        playerReplyText: '아, 별일은 아니고 그냥 밤늦게 사소한 장난 때문에 잠깐 소란스러웠어요. 금방 정리될 겁니다.',
        ethicsDelta: -15,
        trustDelta: -10,
        nextNodeId: 'n6_jihoon_confront',
      },
      {
        id: 'c5_teacher_blame',
        label: '"반장 박지훈이 민호 떨어뜨리려고 다 꾸민 게 확실하니 당장 징계해 주세요"라고 단정적으로 보고한다',
        hint: '아직 당사자 확인 및 외부 개입 여부 검증 전의 단정적 고발은 위험합니다.',
        playerReplyChannel: 'teacher',
        playerReplyText:
          '선생님, 박지훈이 동아리 선거 때문에 사진부터 딥보이스, 피싱 링크까지 혼자 다 만들어서 유포한 게 확실해요. 바로 징계하셔야 합니다.',
        ethicsDelta: -10,
        trustDelta: -5,
        nextNodeId: 'n6_jihoon_confront',
      },
    ],
  },

  // =========================================================================
  // 제6장 · 가면 뒤의 진실
  // =========================================================================
  n6_jihoon_confront: {
    id: 'n6_jihoon_confront',
    chapter: 6,
    chapterTitle: '제6장 · 가면 뒤의 진실',
    focusChannel: 'jihoon',
    messages: [
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '야... 아까부터 단톡방에서 왜 자꾸 내가 올린 걸 다 조작이라고 몰아가는 거야? 나도 익명 게시판에서 본 거 걱정돼서 공유한 것뿐이라고.',
        timestamp: '00:30',
      },
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '내가 괜히 반장으로서 분위기 파악하려다 억울하게 나쁜 놈 된 기분이네.',
        timestamp: '00:31',
      },
    ],
    choices: [
      {
        id: 'c6_jihoon_exif',
        requiresClue: 'clue_exif',
        label: '[단서 활용] 사진 UTC 시간 오류, MobilePhotoEdit 이력, 단톡방 공유 31분 전 생성 시각을 짚어 진실을 추궁한다',
        hint: '객관적인 디지털 증거를 근거로 거짓말을 무너뜨립니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText:
          '지훈아, 첫 사진 파일 정보 확인해 보니까 단톡방에 올리기 딱 31분 전에 모바일 편집 앱으로 수정됐고, 표기 시간대도 UTC 기준으로 엉터리야. 익명 게시판엔 원래 글 자체가 없었어. 솔직히 말해, 네가 만든 거지?',
        ethicsDelta: 15,
        trustDelta: 10,
        unlockClue: 'clue_origin',
        nextNodeId: 'n6_jihoon_twist',
      },
      {
        id: 'c6_jihoon_witness',
        requiresClue: 'clue_witness',
        label: '[단서 활용] 오늘 22시 15분 교내 미디어실 PC에서 옛 복도 사진 원본을 추출한 기록을 짚으며 추궁한다',
        hint: '현장 접속 로그로 반박할 수 없는 증거를 제시합니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText:
          '지훈아, 오늘 밤 10시 15분에 미디어실 공용 PC에서 네 계정으로 옛날 복도 사진 원본 내려받은 이력까지 다 확인됐어. 왜 거짓말을 계속하는 거야?',
        ethicsDelta: 15,
        trustDelta: 10,
        unlockClue: 'clue_origin',
        nextNodeId: 'n6_jihoon_twist',
      },
      {
        id: 'c6_jihoon_logic',
        label: '민호의 부재 정황과 최초 유포 시점의 모순을 차분히 짚으며, 더 커지기 전에 솔직히 말하라고 설득한다',
        hint: '감정적 비난 대신 논리적 정황으로 자백을 끌어냅니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText:
          '지훈아, 민호는 그 시간대에 아예 다른 곳에 있었다는 정황이 있고, 익명 게시판에서도 그런 글이 올라온 흔적이 없어. 이대로 가면 외부 피싱 사고까지 전부 네 책임이 될 수도 있어. 사실대로 얘기해.',
        ethicsDelta: 10,
        trustDelta: 5,
        unlockClue: 'clue_origin',
        nextNodeId: 'n6_jihoon_twist',
      },
      {
        id: 'c6_jihoon_attack',
        label: '"동아리 대표 자리 탐나서 민호 모함한 거 다 아는데, 찌질하게 굴지 말고 당장 자백해!"라고 몰아붙인다',
        hint: '근거 없는 인신공격은 상대가 방어적으로 입을 닫게 만듭니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText: '솔직히 너 동아리 대표 떨어질까 봐 민호 나락 보내려고 주작한 거 다 티 나. 당장 인정해!',
        ethicsDelta: -10,
        trustDelta: -10,
        nextNodeId: 'n6_jihoon_defensive',
      },
    ],
  },

  n6_jihoon_twist: {
    id: 'n6_jihoon_twist',
    chapter: 6,
    chapterTitle: '제6장 · 가면 뒤의 진실',
    focusChannel: 'jihoon',
    messages: [
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '...거기까지 다 알아낸 거야? 하... 미안해, 사실 첫 번째 복도 사진은 내가 만든 거 맞아. 내일 동아리 대표 투표에서 민호가 계속 1순위라 너무 불안해서, 옛날 사진에 실루엣만 합성해서 장난처럼 올렸어.',
        timestamp: '00:36',
      },
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '근데 진짜 믿어줘... 가짜 톡 캡처랑 AI 목소리, 그리고 그 피싱 링크는 절대 내가 만든 게 아니야!! 내가 익명 게시판에 처음 사진 올리자마자 "Shadow_Admin"이라는 계정이 쪽지로 "더 확실한 증거가 있다"면서 그 링크랑 파일들을 보내줬단 말이야...',
        timestamp: '00:37',
      },
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '나도 학교 애들 아이디 털려는 피싱 꾼한테 이용당한 거라고... 제발 나 반장 자리랑 내신 어떡해. 그냥 외부 해커한테 나도 속은 걸로 하고 내 얘긴 빼주면 안 될까? 부탁할게...',
        timestamp: '00:38',
      },
      {
        channelId: 'jihoon',
        senderId: 'system',
        senderName: '단서 확보',
        text: '[유포 경위 단서] 지훈의 초기 사진 조작과 외부 피싱 조직(Shadow_Admin)의 2차 조작·계정 탈취 시도가 모두 드러났습니다.',
        timestamp: '00:39',
      },
    ],
    choices: [
      {
        id: 'c6_accountability',
        label: '"실수를 거짓말로 덮으면 더 커져. 민호에게 진심으로 사과하고, 외부 피싱·딥보이스 조직 건은 선생님과 함께 정식으로 신고하자"',
        hint: '책임과 회복, 그리고 공적 보안 신고를 함께 선택한 올바른 길입니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText:
          '지훈아, 네가 시작한 거짓말을 또 다른 거짓말로 덮으면 민호의 억울함도, 반 애들의 보안 위험도 해결되지 않아. 네 잘못은 정정당당하게 사과하고 책임지되, 네 사생활까지 박제당하지 않게 하면서 외부 피싱 계정 건은 선생님과 정식으로 대응하자.',
        ethicsDelta: 15,
        trustDelta: 15,
        nextNodeId: 'n7_climax',
      },
      {
        id: 'c6_coverup_deal',
        label: '"그래, 반 분위기도 망치고 싶지 않으니 그냥 외부 해커 한 명의 소행으로만 정리하고 넘어가자"',
        hint: '가해 책임을 은폐하면 피해자의 회복도, 공동체의 자정도 이루어지지 않습니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText: '알겠어, 일이 너무 커지면 반 전체가 시끄러우니까 그냥 외부 피싱 꾼 소행으로만 둘러대자.',
        ethicsDelta: -20,
        trustDelta: -15,
        nextNodeId: 'n7_climax',
      },
      {
        id: 'c6_threaten_expose',
        label: '"네가 자초한 일이잖아. 지금 당장 이 자백 톡을 캡처해서 단톡방이랑 다른 반에 전부 뿌릴 거야"',
        hint: '사적 대화의 무분별한 박제는 또 다른 2차 가해의 시작입니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText: '이제 와서 반장 자리 걱정할 때가 아닐 텐데? 방금 네가 자백한 톡 전부 캡처해서 단톡방에 올릴 거니까 각오해.',
        ethicsDelta: -20,
        trustDelta: -10,
        nextNodeId: 'n7_climax',
      },
    ],
  },

  n6_jihoon_defensive: {
    id: 'n6_jihoon_defensive',
    chapter: 6,
    chapterTitle: '제6장 · 가면 뒤의 진실',
    focusChannel: 'jihoon',
    messages: [
      {
        channelId: 'jihoon',
        senderId: 'jihoon',
        senderName: '박지훈',
        text: '증거도 없으면서 무슨 소리야? 괜히 나한테 뒤집어씌우지 마. 더 얘기 안 해.',
        timestamp: '00:35',
      },
      {
        channelId: 'seoyeon',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '야! 방금 나랑 유나가 익명 게시판 쪽지 패턴 역추적해 봤는데, 그 피싱 링크랑 가짜 캡처는 "Shadow_Admin"이라는 외부 스팸 봇이 학내 루머를 미끼로 애들 계정 노리고 뿌린 거래! 처음 사진만 우리 반 내부에서 시작된 거고!',
        timestamp: '00:38',
      },
    ],
    choices: [
      {
        id: 'c6_reapproach',
        label: '지훈에게 "비난하려는 게 아니야. 외부 피싱 조직까지 얽혀서 반 친구들이 위험해. 지금이라도 사실대로 정리하자"고 다시 손을 내민다',
        hint: '대화 방식을 고쳐 진실을 끌어냅니다.',
        playerReplyChannel: 'jihoon',
        playerReplyText:
          '지훈아, 아까 내가 너무 몰아붙여서 미안. 그런데 방금 확인해 보니 가짜 캡처랑 링크는 외부 피싱 조직이 우리 반 소문을 악용해 뿌린 거래. 더 큰 피해 막으려면 첫 사진 경위만이라도 솔직히 정리해야 해.',
        ethicsDelta: 10,
        trustDelta: 5,
        unlockClue: 'clue_origin',
        nextNodeId: 'n6_jihoon_twist',
      },
      {
        id: 'c6_give_up_jihoon',
        label: '지훈의 자백은 포기하고, 지금까지 모은 자료만으로 전체 단톡방에서 마무리하기로 한다',
        hint: '핵심 유포 경위 단서 없이 결말로 향합니다.',
        playerReplyChannel: 'seoyeon',
        playerReplyText: '고마워 서연아. 지훈이는 말을 안 들으니 일단 단톡방에서 우리가 아는 사실부터 정리하자.',
        ethicsDelta: 0,
        trustDelta: -5,
        nextNodeId: 'n7_climax',
      },
    ],
  },

  // =========================================================================
  // 제7장 · 새벽의 정정과 최후의 선택
  // =========================================================================
  n7_climax: {
    id: 'n7_climax',
    chapter: 7,
    chapterTitle: '제7장 · 새벽의 정정과 최후의 선택',
    focusChannel: 'group',
    messages: [
      {
        channelId: 'group',
        senderId: 'seoyeon',
        senderName: '한서연',
        text: '얘들아, 타 반 단톡방이랑 교내 익명 피드에서도 아직 민호 얘기랑 이상한 파일이 도는 중이래... 내일 등교 전에 지금 우리가 여기서 정확히 정리해야 해.',
        timestamp: '00:55',
      },
      {
        channelId: 'teacher',
        senderId: 'teacher',
        senderName: '김태우 선생님',
        text: '단톡방에서 사실 관계를 정정하고 피해 확산부터 막으렴. 내일 아침 학교 차원의 보안 점검과 후속 지도도 바로 진행할 테니까.',
        timestamp: '00:56',
      },
      {
        channelId: 'group',
        senderId: 'system',
        senderName: '최종 결정',
        text: '지금까지의 조사 결과와 단서를 바탕으로 단톡방과 공동체 앞에서 어떤 최종 결정을 내릴지 선택하세요.',
        timestamp: '00:57',
      },
    ],
    choices: [
      {
        id: 'c7_guardian',
        label:
          '확보한 디지털 단서로 사진·캡처·딥보이스 조작과 민호의 무고함을 밝히고, 유포 중단·보안 조치를 안내한다 (지훈의 사적 대화·신상은 비공개 보호하며 정식 사과와 외부 피싱 신고로 해결)',
        hint: '디지털 윤리(사실 검증 · 개인정보 보호 · 2차 가해 방지 · 보안 대응)를 모두 지키는 해법입니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '모두 잠깐만 주목해 줘. 지금까지 검증한 결과, 복도 사진과 대화 캡처, 음성 파일은 모두 시간 오류와 편집·AI 합성 흔적이 있는 조작물이며 민호는 해당 시각에 도서관에 있었던 게 확인됐어. 그리고 함께 돈 링크는 외부 피싱 조직이 계정을 노리고 뿌린 악성 사이트니 즉시 삭제하고 비밀번호를 변경해 줘. 유포 경위와 사과는 신상 박제 없이 담임 선생님과 당사자 사이에서 책임 있게 해결하기로 했어.',
        ethicsDelta: 20,
        trustDelta: 15,
        resolveEnding: ({ ethics, trust, clues, gotPhished }) => {
          if (clues.length >= 4 && ethics >= 70 && trust >= 55 && !gotPhished) {
            return 'ending_guardian';
          }
          return 'ending_partial';
        },
      },
      {
        id: 'c7_retaliation',
        label: '지훈의 1:1 자백 대화 캡처와 개인 사정까지 단톡방과 교내 피드에 전부 공개해 똑같이 망신을 준다',
        hint: '진실은 밝혀지지만, 동의 없는 사적 대화·신상 폭로는 또 다른 사이버 폭력을 낳습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '진짜 범인은 박지훈이야! 동아리 대표 되려고 사진 조작했다고 실토한 1:1 톡 캡처랑 미디어실 기록 여기 다 올릴 테니까 다들 보고 똑같이 당해보라 해.',
        ethicsDelta: -25,
        trustDelta: -15,
        endingId: 'ending_retaliation',
      },
      {
        id: 'c7_coverup',
        label: '반의 체면과 조용한 마무리를 위해 "알 수 없는 외부 해커의 장난이었다"고만 공지하고 실제 경위는 덮어둔다',
        hint: '진실을 덮고 타협하면 피해자의 상처와 공동체의 불신이 그대로 남습니다.',
        playerReplyChannel: 'group',
        playerReplyText:
          '다들 진정해. 확인해 보니 우리 반 내부 문제가 아니라 외부 해커가 장난으로 조작한 거라고 하네. 더 이상 언급하지 말고 이대로 넘어가자.',
        ethicsDelta: -25,
        trustDelta: -20,
        endingId: 'ending_coverup',
      },
      {
        id: 'c7_bystander',
        label: '더 이상 복잡한 일에 엮이기 싫으니 아무런 정정도 하지 않고 조용히 단톡방을 나간다',
        hint: '침묵은 중립이 아니라 잘못된 확산을 방치하는 결과를 낳습니다.',
        playerReplyChannel: 'group',
        playerReplyText: '미안한데 나도 시험 기간이라 더 이상 신경 쓸 여력이 없네. 먼저 나갈게.',
        ethicsDelta: -25,
        trustDelta: -20,
        endingId: 'ending_bystander',
      },
    ],
  },
};

export const ENDINGS: Record<EndingId, EndingDefinition> = {
  ending_guardian: {
    id: 'ending_guardian',
    code: '엔딩 A · 최선의 해결',
    title: '진실과 존엄을 지킨 디지털 시민',
    subtitle: '철저한 팩트체크와 프라이버시 보호로 2차 피해와 보안 위기까지 모두 막아냈습니다.',
    tone: 'positive',
    epilogue: [
      '당신이 제시한 사진 메타데이터, 위조 캡처 분석, 딥보이스 스펙트럼, 그리고 민호의 알리바이 덕분에 단톡방과 타 반의 오해는 완벽히 가라앉았습니다. 친구들은 퍼 나르던 조작 파일과 링크를 즉시 삭제했고, 유나의 방송부 역시 오보 대신 정확한 팩트체크 공지를 전달했습니다.',
      '김태우 선생님의 중재 아래 지훈은 민호와 반 친구들에게 정식으로 사과하고 반장직의 책임을 다했으며, 당신이 지훈의 사적 대화와 신상을 무분별하게 박제하지 않은 덕분에 보복성 마녀사냥도 일어나지 않았습니다.',
      '학교는 외부 피싱 계정(Shadow_Admin)을 교육청 및 사이버수사대에 정식 신고했고, 민호와 서연, 당신이 함께 정리한 "단톡방 팩트체크 · 딥페이크 판별 · 보안 수칙"은 전교생 디지털 윤리 캠페인으로 채택되었습니다.',
    ],
    ethicalFeedback:
      '확인 없는 유포를 멈추고, 이미지·URL·대화 캡처·딥보이스를 모두 직접 검증했으며, 피해자와 가해자 모두의 개인정보 2차 유포를 차단한 성숙한 디지털 시민의 모범 사례입니다.',
  },
  ending_partial: {
    id: 'ending_partial',
    code: '엔딩 B · 미완의 수습',
    title: '진실은 밝혔으나 남긴 여진',
    subtitle: '오해는 풀려갔지만 핵심 단서 부족, 신뢰 손실, 또는 보안 실수의 여파가 남았습니다.',
    tone: 'warning',
    epilogue: [
      '단톡방에서 민호의 억울함을 알리고 루머 확산을 멈추려 했지만, 몇몇 핵심 디지털 단서를 끝까지 확보하지 못했거나 중간 과정의 소통 실수·피싱 링크 노출 여파로 모든 친구들을 한 번에 설득하는 데 시간이 걸렸습니다.',
      '결국 담임 선생님과 학교 측의 추가 확인이 끝난 뒤에야 사건의 전모가 정리되었지만, 그 사이 떠돈 스팸 메시지와 상처 입은 신뢰를 회복하는 데는 적지 않은 시간이 필요했습니다.',
      '그래도 마지막 순간에 사적 제재나 방관을 택하지 않고 진실을 향해 목소리를 낸 덕분에 최악의 파국은 막아낼 수 있었습니다.',
    ],
    ethicalFeedback:
      '옳은 방향을 선택하더라도 디지털 위기에서는 "정확한 증거 검증, 피해자와의 신뢰 소통, 링크 보안 습관"이 모두 맞물려야 완전한 보호가 가능합니다.',
  },
  ending_retaliation: {
    id: 'ending_retaliation',
    code: '엔딩 C · 또 다른 폭력',
    title: '사적 제재와 2차 가해의 역설',
    subtitle: '진실은 밝혔으나, 폭로 방식이 또 다른 디지털 폭력이 되었습니다.',
    tone: 'warning',
    epilogue: [
      '민호의 누명은 벗겨졌지만, 당신이 단톡방과 교내 피드에 올린 지훈의 사적 대화 캡처와 신상 정보는 순식간에 전교생과 인근 학교 커뮤니티까지 퍼져 나갔습니다.',
      '며칠 동안 익명 댓글창에는 지훈을 향한 도 넘은 조롱과 가족 신상 공격이 쏟아졌고, 정작 사건의 본질인 "조작물 검증과 외부 피싱 대응"은 뒷전으로 밀려났습니다.',
      '민호 역시 "내 억울함은 풀렸지만 이런 식으로 또 다른 누군가가 난도질당하는 걸 원한 건 아니었다"며 깊은 착잡함을 전했습니다.',
    ],
    ethicalFeedback:
      '가해자를 향한 보복이라도 동의 없는 사적 대화 공개와 신상 박제(Doxxing)는 정당화될 수 없습니다. 정의 구현은 적법한 절차와 책임 있는 정정을 통해 이루어져야 합니다.',
  },
  ending_coverup: {
    id: 'ending_coverup',
    code: '엔딩 D · 진실 은폐',
    title: '덮어둔 거짓이 남긴 불신',
    subtitle: '반의 체면을 위해 진실을 축소했다가 더 큰 의혹을 낳았습니다.',
    tone: 'negative',
    epilogue: [
      '당신이 "외부 해커의 장난"으로 사건을 덮고 넘어가려 했지만, 이미 반 안팎에서는 석연치 않은 정황과 사라지지 않은 캡처본 때문에 소문이 계속 맴돌았습니다.',
      '민호는 명확한 사과나 명예 회복 없이 찝찝한 시선 속에서 동아리 대표 후보직을 스스로 내려놓았고, 피싱 링크를 방치한 여파로 일부 학생 계정이 도용되는 피해까지 뒤늦게 드러났습니다.',
      '서연은 "불편한 진실을 마주하기 싫어서 덮어두면 결국 피해자만 두 번 울게 된다"며 실망감을 감추지 못했습니다.',
    ],
    ethicalFeedback:
      '공동체의 평화를 명분으로 책임을 은폐하면 문제는 해결되지 않고 곪아갑니다. 투명한 사실 정정과 공정한 사과만이 공동체를 건강하게 회복시킵니다.',
  },
  ending_bystander: {
    id: 'ending_bystander',
    code: '엔딩 E · 침묵의 대가',
    title: '방관자가 남긴 깊은 상처',
    subtitle: '갈등을 피하기 위한 침묵이 거짓 루머와 피싱 피해를 키웠습니다.',
    tone: 'negative',
    epilogue: [
      '당신이 조용히 채팅방을 나간 사이, 확인되지 않은 합성 사진과 가짜 톡 캡처, 딥보이스 음성은 밤새 인근 학교 커뮤니티까지 걷잡을 수 없이 퍼져 나갔습니다.',
      '피싱 링크에 계정을 입력한 친구들은 다음 날 스팸 메시지가 자동 발송되는 2차 피해를 입었고, 민호는 극심한 스트레스 끝에 한동안 학교에 나오지 못했습니다.',
      '서연은 뒤늦게 "그날 밤 우리가 조금만 더 용기를 내서 끝까지 멈추자고 했더라면 달랐을 텐데"라며 깊은 아쉬움을 남겼습니다.',
    ],
    ethicalFeedback:
      '온라인 공간에서의 방관은 중립이 아니라 피해 확산을 묵인하는 결과를 낳습니다. 직접 나서기 어렵더라도 유포 중단 요청, 팩트체크 제안, 신뢰할 수 있는 어른·기관 신고 등 할 수 있는 개입이 존재합니다.',
  },
};

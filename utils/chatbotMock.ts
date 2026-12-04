// 데모(EXPO_PUBLIC_DEMO=true) 전용 챗봇 목업 응답
// 실제 /api/qa/ask 응답(answer, references[manualId, content, categoryName, similarityScore])과 같은 형태

type MockReference = {
  manualId: number;
  content: string;
  categoryName: string;
  similarityScore: number;
};

type MockResponse = { answer: string; references: MockReference[] };

const MOCK_DELAY_MS = 1000;

const RULES: { keywords: string[]; response: MockResponse }[] = [
  {
    keywords: ['마감'],
    response: {
      answer:
        '마감 절차는 다음과 같아요.\n\n1. 포스에서 당일 매출 마감 처리\n2. 현금 시재 확인 및 금고 보관\n3. 머신 세척 및 스팀완드 청소\n4. 쓰레기 분리배출, 출입문 및 전등 소등 확인\n\n마지막으로 관리자에게 마감 완료를 보고해 주세요.',
      references: [
        {
          manualId: 101,
          categoryName: '마감',
          content: '포스 매출 마감 후 현금 시재를 확인하고 금고에 보관합니다. 마감 완료 후 관리자에게 카톡으로 보고합니다.',
          similarityScore: 0.92,
        },
        {
          manualId: 102,
          categoryName: '마감',
          content: '에스프레소 머신 그룹헤드 백플러시, 스팀완드 세척, 드립트레이 비우기를 진행합니다.',
          similarityScore: 0.85,
        },
      ],
    },
  },
  {
    keywords: ['청소', '위생'],
    response: {
      answer:
        '청소 매뉴얼 기준으로 아래 구역을 확인해 주세요.\n\n• 매장 바닥 및 테이블, 의자\n• 계산대 및 포스 주변\n• 화장실 (2시간마다 점검)\n• 음료 제조대와 냉장 쇼케이스 내부',
      references: [
        {
          manualId: 201,
          categoryName: '청소',
          content: '매장 바닥은 오픈/마감 시 1회, 테이블은 손님이 떠난 직후 소독 티슈로 닦습니다.',
          similarityScore: 0.9,
        },
        {
          manualId: 202,
          categoryName: '청소',
          content: '화장실은 2시간 간격으로 점검하고 점검표에 서명합니다.',
          similarityScore: 0.78,
        },
      ],
    },
  },
  {
    keywords: ['오픈', '개점'],
    response: {
      answer:
        '오픈 준비는 이렇게 진행해 주세요.\n\n1. 출입문 개방 후 조명·에어컨 켜기\n2. 포스 전원 및 시재 확인\n3. 에스프레소 머신 예열 (약 20분) 후 샷 테스트\n4. 우유·시럽·디저트 재고 및 유통기한 확인',
      references: [
        {
          manualId: 301,
          categoryName: '오픈',
          content: '오픈 30분 전 도착하여 머신을 예열하고 첫 샷을 추출해 맛을 확인합니다.',
          similarityScore: 0.91,
        },
      ],
    },
  },
  {
    keywords: ['재고', '발주'],
    response: {
      answer:
        '재고는 오픈과 마감 시 두 번 확인해요. 우유, 원두, 컵·뚜껑이 기준 수량 아래면 재고 노트에 적고 관리자에게 알려 주세요. 발주는 관리자가 매주 월·목요일에 진행합니다.',
      references: [
        {
          manualId: 401,
          categoryName: '재고',
          content: '우유 3팩, 원두 1봉, 컵 한 줄 미만이면 부족 재고로 기록하고 관리자에게 공유합니다.',
          similarityScore: 0.88,
        },
      ],
    },
  },
  {
    keywords: ['대타', '교대', '근무', '출근', '스케줄'],
    response: {
      answer:
        '대타는 앱의 대타 신청 메뉴에서 요청할 수 있어요.\n\n1. 대타가 필요한 날짜와 시간을 선택\n2. 사유를 입력하고 신청\n3. 동료가 수락하면 사장님 승인 후 근무표에 반영\n\n근무 시작 24시간 전까지 신청해 주세요.',
      references: [
        {
          manualId: 501,
          categoryName: '근무',
          content: '대타 요청은 근무 24시간 전까지 앱에서 신청하며, 관리자 승인 후 확정됩니다.',
          similarityScore: 0.89,
        },
      ],
    },
  },
];

const FALLBACK: MockResponse = {
  answer:
    '죄송해요, 현재 체험 버전에서는 이 질문에 대한 답변을 지원하지 않아요. 마감, 청소, 오픈, 재고, 대타·근무 같은 주제로 물어봐 주세요!',
  references: [],
};

export async function getMockChatResponse(question: string): Promise<MockResponse> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  const matched = RULES.find((rule) => rule.keywords.some((keyword) => question.includes(keyword)));
  return matched ? matched.response : FALLBACK;
}

// 사이트 기본 정보. 이름, 소개, 연락처를 여기서 바꾸면 전체에 반영됩니다.
export const site = {
  name: '홍길동',
  nameEn: 'Gildong Hong',
  description: '작업과 글을 모아두는 아카이브 — An archive of works and writing.',
  email: 'hello@example.com',
  links: [
    { label: 'Instagram', href: 'https://instagram.com/' },
  ],
};

// 분류 이름을 영어로 함께 보여줄 때 쓰는 사전입니다. 새 분류를 쓰면 여기에 추가하세요.
export const categoryEn: Record<string, string> = {
  전시: 'Exhibition',
  프로젝트: 'Project',
  출판: 'Publication',
  협업: 'Collaboration',
  에세이: 'Essay',
  노트: 'Note',
  인터뷰: 'Interview',
  리뷰: 'Review',
};

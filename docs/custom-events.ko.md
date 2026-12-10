---
title: 맞춤 이벤트
description: a7s()로 회원가입, 다운로드 같은 행동을 집계합니다.
---

페이지뷰는 자동으로 집계됩니다. 그 밖에 집계하고 싶은 것은 이름을 붙여 직접 보내세요.

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

이벤트는 행동이 성공한 지점에서 보내세요. 버튼을 눌렀을 때가 아니라 회원가입이 받아들여진 뒤에 보내야 합니다. 스크립트가 로드되기 전에 호출하려면 [스크립트 태그](/ko/docs/script)의 스텁이 필요합니다.

## 이름과 속성

- 이름은 최대 64자이며, 더 길면 잘립니다. 같은 행동에는 어디서나 같은 이름을 쓰고, 이름을 바꾸지 마세요. 이름을 바꾼 이벤트는 처음부터 다시 집계됩니다.
- `pageview`와 `revenue`는 이미 쓰이는 이름입니다. 결제는 [매출](/ko/docs/revenue)에 설명된 방법으로 보내세요.
- 이벤트 하나에는 속성을 16개까지 붙일 수 있습니다. 값은 문자열, 숫자, 불리언일 수 있으며, 최대 256자의 텍스트로 전송됩니다. 그 밖의 값은 빠집니다.
- 이름이나 속성에 개인정보를 넣지 마세요. 이름, 이메일 주소, 전화번호, 계정 ID는 안 됩니다. A7s에는 필요 없는 정보이며, [이용약관](/ko/terms)에서도 허용하지 않습니다.

이벤트는 이름별로, 사람과 AI를 나눠 집계되며, 모든 보고서를 이벤트로 필터링할 수 있습니다.

## 예시

React의 버튼:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

서버가 받아들인 뒤에만 성공을 보고하는 폼:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## 요금

맞춤 이벤트는 요금제 사용량에 포함되지 않습니다. 워크스페이스는 달력상 한 달(UTC 기준)마다 월 페이지뷰 한도의 10배까지 맞춤 이벤트를 기록할 수 있습니다. 이를 넘으면 다음 달이 시작되거나 더 큰 요금제로 한도가 늘어날 때까지 A7s는 맞춤 이벤트를 더 이상 저장하지 않으며, 페이지뷰와 결제는 계속 기록됩니다. [요금제와 한도](/ko/docs/plans-and-limits)를 참고하세요.

### 재귀함수의 대표적인 예시 하노이탑 시각화 사이트

하노이탑의 재귀호출이 이해가 되지 않은 경우가 있죠?

물론, 머리가 좋으신 분은 바로바로 이해가 되겠지만,
저는 그렇게 좋은 편이 아니어서, 도무지 머릿 속으로 안그려지더라구요.

그림으로 하나하나 그리기에는 양이 너무 많고,

AI한테 물어봐도 이게 뭔가... 설명이 부족한 느낌이 들었습니다.

그래서 개발하게 되었습니다.

### 하노이 탑 코드

```
def hanoi_tower(n, fr, tmp, to):

    if(n==1):
        print(f"원판 1: {fr} --> {to}")
    else:
        hanoi_tower(n-1, fr, to, tmp)
        print(f"원판 {n}: {fr} --> {to}")
        hanoi_tower(n-1, tmp, fr, to)
```

코드는 파이썬 코드로 진행했었습니다.

핵심은 원판 위에 `n-1`개를 처리하는 것이라는데..🥲

사이트를 통해 확인하세요! 감사합니다.

▼ 사이트 접속
https://hanoi-tower-nm6k059nl-hotaes-projects.vercel.app/

▼ 미리보기 사진
![alt text](src/assets/image.png)

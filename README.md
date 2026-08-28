# 바로팜 — 로컬푸드 직매장 플랫폼 (Frontend)

농가(판매자)가 직접 상품을 등록해 판매하고 소비자가 구매하는 로컬푸드 직거래 플랫폼의 프론트엔드입니다.

> 팀 프로젝트로 진행했습니다 (2025.04–12, 총 5명 참여). PL(프로젝트 리더)을 맡아 프로젝트를 총괄했고, 그중 관리자 화면 프론트엔드 개발을 직접 담당했습니다.

## 담당 역할

- PL(프로젝트 리더)로 프로젝트 전체 진행 총괄
- 프론트엔드 관리자 화면(admin) 다수 구현
- 라우트 접근 권한 가드(guard) 컴포넌트 구현

## 시스템 구성도

```mermaid
flowchart LR
    FE["React Frontend<br/>(이 저장소)"] -- REST API --> BE["Spring Boot Backend"]
    BE --> DB[("PostgreSQL")]
    BE --> S3[("AWS S3<br/>리뷰 이미지")]
    BE --> Toss["Toss Payments API"]
```

> Backend 저장소: [barofarm-backend](https://github.com/JOOON9286/barofarm-backend)

## 기술 스택

- React, React Router, Axios

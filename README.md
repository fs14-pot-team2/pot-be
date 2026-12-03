<div align="center">

<img src="https://raw.githubusercontent.com/fs14-pot-team2/.github/main/profile/assets/logo.svg" width="180" alt="POT Logo" />

# POT — Backend

**반려식물 보호자와 방문형 플랜트시터 매칭 서비스**

Node.js · Express · TypeScript · PostgreSQL

[서비스 바로가기](https://pot-fe.vercel.app/) ·
[프로젝트 소개](https://github.com/fs14-pot-team2) ·
[Frontend](https://github.com/fs14-pot-team2/pot-fe)

</div>

<br />

## 1. 프로젝트 소개

POT(Plant On Trust)는 반려식물 돌봄이 필요한 팟오너와
방문형 돌봄을 제공하는 팟트너를 연결하는 서비스입니다.

이 저장소는 REST API, 인증 및 접근 제어,
비즈니스 로직, 데이터베이스 관리,
실시간 이벤트 전달 및 예약 작업을 담당합니다.

| 항목              | 내용                    |
| ----------------- | ----------------------- |
| 개발 기간         | 2026.10.20 ~ 2026.12.03 |
| Backend 개발 인원 | 2명                     |
| 인프라 및 배포    | 총괄 팀장 별도 담당     |
| Framework         | Express                 |
| Language          | TypeScript              |
| Database          | PostgreSQL              |
| Deployment        | AWS Elastic Beanstalk   |

서비스의 전체 기능 및 주요 화면은
[프로젝트 대표 README](https://github.com/fs14-pot-team2)에서 확인할 수 있습니다.

<br />

## 2. 기술 스택

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

| 기술                | 버전    | 활용 목적                        |
| ------------------- | ------- | -------------------------------- |
| Node.js             | 24.16.0 | 서버 실행 환경                   |
| Express             | 5.1     | REST API 및 SSE 서버             |
| TypeScript          | 5.9     | 서버 로직 및 타입 관리           |
| Prisma              | 7.10.1  | ORM 및 데이터베이스 마이그레이션 |
| PostgreSQL          | 17      | 관계형 데이터 관리               |
| pg                  | 8.23.1  | PostgreSQL 드라이버              |
| JWT                 | 9.0.3   | 사용자 인증 및 재인증            |
| Argon2              | 0.45.1  | 비밀번호 해싱                    |
| AWS SDK             | v3      | S3 Presigned URL 발급            |
| Docker Compose      | -       | 로컬 PostgreSQL 환경             |
| Node.js Test Runner | -       | 단위 테스트 및 통합 테스트       |

<br />

## 3. Backend 아키텍처

### 레이어드 아키텍처

HTTP 요청 처리, 입력값 검증, 비즈니스 로직,
데이터베이스 접근의 책임을 구분하여 관리합니다.

```mermaid
flowchart TD
    A["HTTP Request"]
    B["Routes"]
    C["Middlewares / Validators"]
    D["Controllers"]
    E["Services"]
    F["Repositories"]
    G["Prisma Client / PrismaPg"]
    H[("PostgreSQL")]
    I["Error Middleware"]
    J["HTTP Response"]

    A --> B --> C --> D --> E --> F --> G --> H
    D --> J

    C -.-> I
    D -.-> I
    E -.-> I
    F -.-> I

    I --> J

    classDef application fill:#E9F4EB,stroke:#6B9975,color:#294A32
    classDef database fill:#EAF0F8,stroke:#7797BF,color:#304B6C
    classDef error fill:#FFF3DF,stroke:#D1A254,color:#65491B

    class B,C,D,E,F application
    class G,H database
    class I error
```

| 계층         | 역할                              |
| ------------ | --------------------------------- |
| Routes       | 엔드포인트 및 요청 처리 흐름 연결 |
| Middlewares  | 인증, 접근 제어, 공통 요청 처리   |
| Validators   | 요청 데이터 및 입력값 검증        |
| Controllers  | HTTP 요청과 응답 처리             |
| Services     | 비즈니스 정책 및 트랜잭션 처리    |
| Repositories | Prisma 기반 데이터베이스 접근     |
| Errors       | 공통 에러 정의 및 응답 처리       |

### 디렉토리 구조

```text
pot-be/
├── .github/workflows/     # CI/CD 자동화
├── .platform/             # Elastic Beanstalk 배포 설정
├── .ebextensions/         # Elastic Beanstalk 환경 설정
├── .husky/                # Git Hook
├── prisma/
│   ├── migrations/        # DB 마이그레이션 이력
│   ├── data/              # 개발용 시딩 데이터
│   ├── schema.prisma      # 데이터 모델
│   └── seed.ts            # 시딩 로직
├── scripts/               # 배포 및 패키징 스크립트
├── src/
│   ├── config/            # 환경변수 및 Prisma 설정
│   ├── routes/            # 도메인별 라우터
│   ├── controllers/       # HTTP 요청 및 응답
│   ├── services/          # 비즈니스 로직
│   ├── repositories/      # 데이터베이스 접근
│   ├── middlewares/       # 인증 및 공통 요청 처리
│   ├── validators/        # 입력값 검증
│   ├── errors/            # 공통 에러 관리
│   ├── lambda/            # 예약 작업 실행
│   ├── types/             # 공통 타입
│   ├── utils/             # 공통 유틸리티
│   ├── app.ts             # Express 애플리케이션
│   └── index.ts           # 서버 실행
├── tests/                 # 단위 및 통합 테스트
├── compose.yml            # 로컬 PostgreSQL 환경
├── .env.example
├── .nvmrc
└── package.json
```

<br />

## 4. 데이터 모델

Prisma와 PostgreSQL을 활용하여 사용자, 돌봄 요청,
견적, 리뷰, 쪽지 및 알림 데이터를 관계형 모델로 관리합니다.

### 주요 도메인 관계

```mermaid
erDiagram
    User ||--o| OwnerProfile : has
    User ||--o| SitterProfile : has
    User ||--o{ SocialAccount : links

    SitterProfile ||--o{ SitterService : provides
    SitterProfile ||--o{ SitterServiceRegion : serves

    User ||--o{ CareRequest : creates
    CareRequest ||--o{ Quote : receives
    CareRequest ||--o{ DesignatedRequest : contains
    CareRequest ||--o{ IgnoredRequest : contains

    DesignatedRequest ||--o| RejectedRequest : rejected

    User ||--o{ Quote : submits
    CareRequest ||--o| Review : receives

    Conversation ||--o{ Message : contains

    User ||--o{ Notification : receives
    CareRequest ||--o{ Notification : relates
```

> 주요 도메인 관계를 이해하기 위한 요약 ERD입니다.
> 전체 필드 및 세부 관계는 Prisma Schema를 참고해 주세요.

### 데이터 관리 정책

| 구분      | 적용 방식                                            |
| --------- | ---------------------------------------------------- |
| 사용자    | 이메일 및 닉네임의 역할별 유일성 관리                |
| 돌봄 요청 | 팟오너당 OPEN 상태의 요청 최대 1건                   |
| 일반 견적 | 요청당 최대 5건                                      |
| 지정 요청 | 요청당 최대 3명의 팟트너                             |
| 견적      | 동일 요청에 동일 팟트너의 견적 1건                   |
| 견적 확정 | CareRequest의 confirmedQuoteId를 통한 확정 견적 관리 |
| 리뷰      | 돌봄 요청당 1건, Soft Delete                         |
| 대화방    | 팟오너·팟트너 조합당 1개                             |
| 알림      | 유형 및 발생 대상을 기준으로 중복 생성 방지          |

### 돌봄 요청 상태

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> MATCHED : 견적 확정
    OPEN --> CANCELED : 요청 취소
    OPEN --> EXPIRED : 시작일 경과
```

돌봄 요청의 상태를 기준으로 견적 제출 및 수정,
확정, 취소, 만료 등의 가능 여부를 검증합니다.

**관련 코드**

- [Prisma Schema](./prisma/schema.prisma)
- [Prisma Migrations](./prisma/migrations)
- [Prisma Client 설정](./src/config/prisma.ts)

<br />

## 5. 주요 API

| 도메인           | 주요 기능                                                  |
| ---------------- | ---------------------------------------------------------- |
| Auth             | 회원가입, 로그인, 로그아웃, 토큰 재발급, 재인증, 소셜 인증 |
| Profiles / Users | 역할별 프로필 등록·조회·수정 및 기본정보 관리              |
| Sitters          | 팟트너 목록·상세 조회, 검색, 필터, 정렬                    |
| Care Requests    | 일반·지정 요청 생성, 수정, 취소 및 조회                    |
| Quotes           | 견적 등록·수정·조회 및 확정                                |
| Reviews          | 리뷰 작성·수정·삭제 및 평점 통계                           |
| Messages         | 대화방 및 메시지 조회, 전송, 읽음 처리                     |
| Notifications    | 알림 조회, 미확인 상태 및 읽음 처리                        |
| Profile Images   | S3 Presigned URL 발급                                      |
| Events           | 인증된 사용자 SSE 연결                                     |
| Internal SSE     | Lambda에서 생성한 알림의 SSE 이벤트 전파                   |
| Health           | 애플리케이션 응답 상태 확인                                |

### 공통 API 응답 정책

- 데이터베이스의 BigInt ID를 API에서는 문자열로 반환
- 일시 데이터는 UTC 기준 저장 및 ISO 8601 형식 반환
- 돌봄 시작일과 종료일은 YYYY-MM-DD 날짜 전용 값으로 관리
- 날짜에 따른 비즈니스 정책은 KST 기준으로 판단
- 공통 에러 코드 및 메시지 형식 사용

에러 응답 예시:

```json
{
  "code": "TOKEN_EXPIRED",
  "message": "액세스 토큰이 만료되었습니다."
}
```

상세 API 계약은 팀의 API 명세 문서를 통해 관리합니다.

<br />

## 6. 주요 기술적 구현

### 6-1. 인증 및 접근 제어

JWT 기반 인증을 구현하고,
Access Token과 Refresh Token의 역할을 구분했습니다.

| 항목          | 적용 방식                                  |
| ------------- | ------------------------------------------ |
| Access Token  | JWT, 유효시간 30분                         |
| Refresh Token | JWT, 유효시간 7일, HttpOnly Cookie         |
| 쿠키 정책     | SameSite=Lax, 환경에 따른 Secure 적용      |
| 비밀번호      | Argon2id 기반 해싱                         |
| 재인증        | 개인정보 변경을 위한 별도 재인증 토큰      |
| 소셜 인증     | 카카오·구글 OAuth                          |
| 접근 제어     | 사용자 인증, 역할 및 리소스 접근 권한 검증 |

Next.js Rewrites를 통한 Same-Origin 통신을 활용하여
서로 다른 FE·BE 배포 도메인 사이의
쿠키 전달 문제에 대응했습니다.

Refresh Token Rotation과 서버 측 토큰 저장 방식은
도입하지 않았으며, 로그아웃 시 인증 관련 쿠키를 제거합니다.

따라서 이미 발급된 Access Token을 즉시 무효화하는 구조는 아닙니다.

#### 개인정보 보호

견적 상세 조회 시 사용자의 역할과 요청 상태를 검증하며,
돌봄 장소의 전체 주소는 공개 권한을 가진 사용자에게만 제공합니다.

<br />

### 6-2. 동시성 제어 및 데이터 무결성

#### 활성 돌봄 요청 중복 생성 방지

팟오너당 OPEN 상태의 돌봄 요청은
최대 1건만 유지할 수 있습니다.

동시 요청 상황에서도 해당 정책을 보호하기 위해
PostgreSQL Partial Unique Index를 적용했습니다.

```sql
CREATE UNIQUE INDEX "CareRequest_one_open_per_owner_idx"
ON "CareRequest" ("ownerId")
WHERE "status" = 'OPEN';
```

서버의 비즈니스 조건 검증과 별개로
데이터베이스에서도 중복 생성을 제한합니다.

해당 제약 조건 충돌은
`ACTIVE_CARE_REQUEST_ALREADY_EXISTS` 에러로 변환하여
프론트엔드에서 적절하게 처리할 수 있도록 구성했습니다.

#### 트랜잭션 및 행 잠금

견적 생성, 요청 숨기기, 활동 지역 변경 등
서로 영향을 주는 기능에는 필요한 행 잠금을 적용했습니다.

트랜잭션에서 잠금을 획득한 이후
최신 데이터와 비즈니스 조건을 다시 검증하여
동시 실행에 따른 정책 위반을 방지하도록 구현했습니다.

| 검증 대상      | 적용 방식                        |
| -------------- | -------------------------------- |
| 견적 생성      | 요청 상태 및 견적 수 제한 검증   |
| 활동 지역 변경 | 팟트너 프로필 관련 행 잠금       |
| 견적 확정      | 요청 상태 및 확정 견적 관계 검증 |
| 리뷰           | UNIQUE 제약 및 Soft Delete       |
| 예약 알림      | 트랜잭션 및 중복 방지 제약 조건  |

**관련 코드 및 검증**

- [Partial Unique Index Migration](./prisma/migrations/20261028220000_add_open_care_request_unique/migration.sql)
- [Care Request Service](./src/services/care-request-service.ts)
- [Quote Service](./src/services/quote-service.ts)
- [동시성 테스트 개선 PR #172](https://github.com/fs14-pot-team2/pot-be/pull/172)

<br />

### 6-3. SSE 기반 실시간 이벤트 전달

알림 조회와 메시지 전송은 기존 HTTP API를 유지하고,
새로운 데이터의 발생 사실을 전달하기 위해 SSE를 도입했습니다.

```mermaid
sequenceDiagram
    participant API as Express API
    participant DB as PostgreSQL
    participant SSE as SSE Server
    participant P as Next.js Proxy
    participant FE as Frontend

    FE->>P: GET /api/events
    P->>SSE: GET /events
    Note over SSE,FE: 인증된 SSE 연결 유지

    API->>DB: 알림 또는 메시지 저장
    DB-->>API: 저장 완료
    API->>SSE: 사용자별 이벤트 발행

    SSE-->>P: SSE Event
    P-->>FE: 이벤트 수신

    FE->>P: 기존 API 재조회
    P->>API: 조회 요청
    API->>DB: 최신 데이터 조회
    DB-->>API: 조회 결과
    API-->>P: API 응답
    P-->>FE: 최신 데이터 반영
```

| 이벤트               | 전달 데이터                         |
| -------------------- | ----------------------------------- |
| notification.created | notificationId                      |
| message.created      | conversationId, messageId, senderId |

#### SSE 연결 관리

- JWT 인증을 통한 사용자별 연결 관리
- 사용자 ID별 연결 목록을 Map과 Set으로 관리
- 여러 브라우저 탭의 SSE 연결 지원
- 25초 간격의 Heartbeat
- Access Token 만료 시 기존 연결 종료
- 종료되거나 손상된 연결 정리
- DB 저장이 완료된 이후 이벤트 발행

현재 SSE 연결은 단일 Elastic Beanstalk 인스턴스의
Express 프로세스 메모리에서 관리합니다.

별도의 분산 이벤트 브로커나 영속적인 재전송 저장소는
사용하지 않습니다.

이벤트 전달 실패가 이미 완료된 데이터 저장이나
기존 API 응답에 영향을 주지 않도록 구성했습니다.

**관련 코드**

- [SSE Controller](./src/controllers/sse-controller.ts)
- [SSE Service](./src/services/sse-service.ts)

<br />

### 6-4. Lambda 예약 작업 및 알림 자동화

사용자가 직접 API를 호출하지 않아도
시간에 따라 발생하는 요청 만료 및 알림을 처리하기 위해
EventBridge Scheduler와 AWS Lambda를 활용했습니다.

```mermaid
flowchart TD
    A["EventBridge Scheduler"]
    B["AWS Lambda"]
    C[("RDS PostgreSQL")]
    D["Elastic Beanstalk<br/>Internal SSE API"]
    E["SSE Server"]
    F["Next.js Proxy"]
    G["Frontend"]
    H["CloudWatch"]

    A -->|"정기 실행"| B
    B -->|"상태 변경 및 알림 저장"| C
    B -->|"저장 결과 기반 HTTPS 요청"| D
    D -->|"인증 및 입력값 검증"| E
    E --> F --> G

    B -.->|"실행 결과 기록"| H
    D -.->|"요청 처리 로그"| H

    classDef aws fill:#FFF3DF,stroke:#D1A254,color:#65491B
    classDef database fill:#EAF0F8,stroke:#7797BF,color:#304B6C
    classDef frontend fill:#E9F4EB,stroke:#6B9975,color:#294A32

    class A,B,D,E,H aws
    class C database
    class F,G frontend
```

### 주요 예약 작업

| 작업                | 처리 기준                                   |
| ------------------- | ------------------------------------------- |
| 돌봄 요청 만료      | 시작일이 경과한 OPEN 상태 요청              |
| 요청 만료 임박 알림 | 활성 요청의 만료 예정일 1일 전              |
| 돌봄 시작 알림      | 확정된 돌봄의 시작 당일                     |
| 돌봄 종료 임박 알림 | 돌봄 기간이 3일 이상인 경우 종료일 1일 전   |
| 리뷰 작성 가능 알림 | 돌봄 종료일 익일부터 작성 가능 조건 충족 시 |

기존 API 호출 시점의 만료 상태 재평가 로직도 유지하여
스케줄러 실행 전후의 데이터 정합성을 관리합니다.

#### Lambda와 EB의 책임 분리

Lambda에서 알림을 저장한 이후 확보한
notificationId와 recipientId를
Elastic Beanstalk 내부 API에 전달합니다.

내부 API는 공유 비밀키와 입력값을 검증한 뒤
기존 SSE 발행 함수를 호출합니다.

Lambda가 DB 저장 결과를 전달하므로
EB에서는 동일 알림을 다시 조회하지 않도록 구성했습니다.

#### 중복 생성 및 전달 실패 대응

- KST 기준 일정 계산
- 트랜잭션 내부 조건 재검증
- UNIQUE 제약을 활용한 중복 알림 생성 방지
- 신규 생성 알림의 SSE 전달 시 최대 3회 시도
- 재시도 시 알림의 유효 조건 확인
- 최종 SSE 전달 실패 시 로그 기록 및 저장된 알림 유지

SSE 전달 실패를 이유로 이미 완료된 알림 저장을 취소하지 않으며,
사용자는 기존 조회 API를 통해 저장된 알림을 확인할 수 있습니다.

**관련 코드**

- [Scheduled Tasks Handler](./src/lambda/scheduled-tasks-handler.ts)
- [Scheduled Tasks Service](./src/services/scheduled-tasks-service.ts)
- [Internal SSE HTTP Service](./src/services/internal-sse-http-service.ts)
- [Internal SSE Router](./src/routes/internal-sse-routes.ts)
- [알림 전달 및 재시도](./src/services/care-request-notification-delivery-service.ts)

<br />

### 6-5. 프로필 이미지 업로드

AWS SDK를 활용하여 인증된 사용자의
프로필 이미지 업로드용 Presigned URL을 발급합니다.

```mermaid
sequenceDiagram
    participant FE as Frontend
    participant API as Backend API
    participant S3 as Amazon S3
    participant CDN as CloudFront

    FE->>API: Presigned URL 발급 요청
    Note over API: 인증 및 입력값 검증
    API-->>FE: 업로드 URL 및 이미지 URL
    FE->>S3: 이미지 직접 업로드
    FE->>API: 프로필 이미지 정보 반영
    FE->>CDN: 이미지 조회
    CDN-->>FE: 이미지 제공
```

- AWS SDK를 활용한 Presigned URL 생성
- 브라우저의 S3 직접 업로드
- 비공개 S3 버킷 및 CloudFront 활용
- 사용자 역할과 ID에 따른 이미지 경로 검증

애플리케이션 서버에서 이미지 파일을 직접 중계하지 않고,
프로필 정보와 실제 이미지 저장의 책임을 분리했습니다.

**관련 코드**

- [Image Service](./src/services/image-service.ts)
- [프로필 이미지 업로드 API PR #156](https://github.com/fs14-pot-team2/pot-be/pull/156)

<br />

## 7. AWS 인프라 및 CI/CD

### 인프라 구성

| AWS 서비스            | 활용 목적                            |
| --------------------- | ------------------------------------ |
| Elastic Beanstalk     | Express API 및 SSE 서버              |
| Amazon RDS            | PostgreSQL 데이터베이스              |
| Amazon S3             | 이미지 및 마이그레이션 아티팩트 저장 |
| CloudFront            | 프로필 이미지 제공                   |
| Lambda                | 예약 작업 및 알림 생성               |
| EventBridge Scheduler | 정기 작업 실행                       |
| CodeBuild             | 개발 DB 마이그레이션                 |
| IAM / OIDC            | 접근 권한 및 임시 AWS 인증           |
| Systems Manager       | 서버 접근 및 운영 DB 마이그레이션    |
| CloudWatch            | 서버 및 예약 작업 로그               |
| VPC                   | AWS 리소스 네트워크 구성             |

### HTTPS 및 데이터베이스 연결

- Elastic Beanstalk의 nginx를 통한 HTTPS 처리
- DuckDNS 도메인 및 Let's Encrypt 인증서 활용
- 배포 및 정기 갱신을 통한 도메인·인증서 관리
- RDS CA 인증서 자동 설치 배포 설정
- RDS TLS 연결 시 인증서 및 호스트 이름 검증
- 개발 DB `pot_dev`와 운영 DB `pot`을 구분하여 관리
- 운영 환경은 Elastic IP와 DuckDNS 도메인을 연결

<br />

### CI/CD 및 마이그레이션

코드 품질과 통합 테스트를 검증한 후 환경별 마이그레이션과 배포를 진행합니다.
아래는 개발 환경에 구성된 경로이며, 현재 자동 배포는 중단된 상태입니다.

```mermaid
flowchart TD
    A["Pull Request / Push"]
    B["Code Quality / Unit Test"]
    C["PostgreSQL Integration Test"]
    D{"검증 통과"}
    E["develop Push"]
    F["Migration Package 생성"]
    G["Amazon S3 업로드"]
    H["AWS CodeBuild"]
    I["Prisma migrate deploy"]
    J{"Migration 성공"}
    K["Elastic Beanstalk 배포"]
    L["실패 원인 확인 및 수정"]

    A --> B
    A --> C
    B --> D
    C --> D

    D -->|"develop Push"| E
    D -->|"No"| L

    E --> F --> G --> H --> I --> J
    J -->|"Yes"| K
    J -->|"No"| L

    classDef success fill:#E9F4EB,stroke:#6B9975,color:#294A32
    classDef failure fill:#FAE8E8,stroke:#C47B7B,color:#713D3D

    class K success
    class L failure
```

#### 주요 자동화 내용

- GitHub Actions 기반 코드 품질 및 테스트 검증
- 별도의 PostgreSQL 환경에서 통합 테스트 실행
- 마이그레이션 패키지 생성 및 S3 저장
- Git SHA 기반 마이그레이션 아티팩트 관리
- CodeBuild를 통한 개발 DB 마이그레이션
- 마이그레이션 및 배포 대상 최신 커밋 확인
- 마이그레이션 실패 시 후속 배포 중단
- GitHub Actions OIDC 기반 AWS 인증

운영 환경은 `main`에서 별도 설정을 활성화한 경우 S3 아티팩트를 사용해
Systems Manager로 마이그레이션을 실행하고 성공 후 Elastic Beanstalk에 배포합니다.
개발 환경은 CodeBuild를 사용하며, 실행 여부는 GitHub Actions 변수로 제어합니다.

**관련 코드**

- [GitHub Actions CI/CD](./.github/workflows/ci.yml)
- [Migration Package Script](./scripts/package-migration.mjs)
- [Lambda Package Script](./scripts/package-lambda.mjs)

<br />

## 8. 테스트 및 품질 관리

### 자동화 테스트

Node.js Test Runner와 TypeScript 실행 환경을 활용하여
단위 테스트와 PostgreSQL 통합 테스트를 분리했습니다.

| 테스트 종류           | 주요 검증 내용                                     |
| --------------------- | -------------------------------------------------- |
| Unit Test             | 비즈니스 로직, 입력값 검증, 오류 처리              |
| Integration Test      | 실제 DB 접근, 트랜잭션, 동시성 및 데이터 무결성    |
| Authentication        | 토큰 검증, 사용자 역할 및 접근 권한                |
| Scheduled Tasks       | 요청 만료, 날짜 경계, 알림 중복 생성 방지          |
| SSE                   | 사용자별 이벤트 전달, 인증, 연결 종료 및 내부 요청 |
| Notification Delivery | 내부 SSE 전달 실패, 재시도 및 저장 데이터 유지     |

CI 통합 테스트에서는 임시 PostgreSQL 데이터베이스를 생성하고,
Prisma 마이그레이션을 적용한 후 테스트를 실행합니다.

기존 개발 DB 시딩 데이터에 의존하지 않고
테스트에 필요한 데이터를 독립적으로 생성합니다.

### 코드 품질 검사

```bash
npm run lint
npm run format:check
npm run prisma:validate
npm run typecheck
npm run build
npm run test:unit
```

DB 통합 테스트:

```bash
npm run test:integration
```

통합 테스트 실행 전에는 테스트 전용 데이터베이스를 준비하고,
DATABASE_URL이 개발 RDS 또는 운영 DB를 가리키지 않는지 확인합니다.

### CI 검증 항목

- npm 의존성 설치 및 운영 의존성 보안 검사
- ESLint 및 Prettier
- Prisma Schema 검증 및 Client 생성
- TypeScript Type Check
- Build
- Unit Test
- PostgreSQL Integration Test
- PR 커밋 메시지 검사

<br />

## 9. 로컬 개발 환경

### 요구 사항

- Node.js 24.16.0
- npm 11.x
- Docker 및 Docker Compose
- Git

### 설치 및 환경변수 설정

```bash
git clone https://github.com/fs14-pot-team2/pot-be.git

cd pot-be

nvm use
```

기존 환경변수 파일이 없는 경우
.env.example 파일을 참고하여 .env 파일을 생성합니다.

```bash
cp .env.example .env
```

| 환경변수                     | 용도                             |
| ---------------------------- | -------------------------------- |
| PORT                         | 서버 실행 포트                   |
| CORS_ORIGINS                 | 허용된 프론트엔드 Origin         |
| COOKIE_SECURE                | HTTPS 환경의 Secure Cookie 설정  |
| POSTGRES_PASSWORD            | 로컬 PostgreSQL 비밀번호         |
| DATABASE_URL                 | 데이터베이스 연결 정보           |
| JWT_ACCESS_SECRET            | Access Token 서명용 비밀값       |
| JWT_REFRESH_SECRET           | Refresh Token 서명용 비밀값      |
| JWT_REAUTH_SECRET            | 재인증 토큰 서명용 비밀값        |
| JWT_SOCIAL_SIGNUP_SECRET     | 소셜 회원가입 토큰 서명용 비밀값 |
| KAKAO_REST_API_KEY           | 카카오 OAuth Client ID           |
| KAKAO_CLIENT_SECRET          | 카카오 OAuth Client Secret       |
| GOOGLE_CLIENT_ID             | 구글 OAuth Client ID             |
| GOOGLE_CLIENT_SECRET         | 구글 OAuth Client Secret         |
| AWS_REGION                   | AWS 리전                         |
| PROFILE_IMAGE_S3_BUCKET      | 프로필 이미지 저장 버킷          |
| PROFILE_IMAGE_CLOUDFRONT_URL | 프로필 이미지 제공 주소          |

예약 알림의 내부 SSE 전달에 사용하는 환경변수는
AWS 실행 환경에 별도로 설정합니다.

| 환경변수                   | 용도                        |
| -------------------------- | --------------------------- |
| INTERNAL_SSE_SECRET        | Lambda와 EB 간 공유 비밀키  |
| INTERNAL_SSE_EB_PRIVATE_IP | Lambda의 내부 SSE 전달 대상 |

공유 비밀키는 Elastic Beanstalk와 Lambda에 동일하게 설정합니다.
일반적인 로컬 개발 환경에서는 설정하지 않아도 됩니다.
실제 비밀값과 운영 데이터베이스 연결 정보는
Git에 커밋하지 않습니다.

### 로컬 DB 및 서버 실행

.env 파일의 POSTGRES_PASSWORD와 DATABASE_URL을
로컬 PostgreSQL 환경에 맞게 설정합니다.

```bash
npm ci

docker compose up -d
```

Docker Compose는 PostgreSQL 17 컨테이너를 실행하며,
로컬 컴퓨터의 127.0.0.1:5432에 연결합니다.

DATABASE_URL이 로컬 DB를 가리키는 것을 확인한 뒤
마이그레이션을 적용합니다.

```bash
npx prisma migrate deploy

npm run prisma:generate

npm run dev
```

서버 실행 확인:

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok"
}
```

/health는 애플리케이션의 응답 상태를 확인하는 엔드포인트이며,
데이터베이스 연결 상태까지 검증하는 것은 아닙니다.

### 개발용 데이터 시딩

로컬 개발 및 시연을 위한 합성 데이터와 시딩 코드를 제공합니다.

```bash
npx prisma db seed
```

시딩은 로컬 개발 DB에서 실행하며,
공유 개발 RDS에 대한 시딩은 별도의 승인 및 안전장치를 따릅니다.

운영 DB에는 개발용 시딩 명령을 실행하지 않습니다.

자세한 실행 방법은
[개발용 데이터 시딩 가이드](./prisma/README.md)를 참고해 주세요.

<br />

## 10. 협업 방식 및 담당 업무

### Git 브랜치 전략

| 브랜치  | 용도                   |
| ------- | ---------------------- |
| main    | 릴리즈 및 운영 배포    |
| develop | 기능 통합 및 QA        |
| feat/*  | 기능 개발              |
| fix/*   | 오류 수정              |
| chore/* | 환경 설정 및 기타 작업 |

Pull Request를 통해 변경사항과 검증 결과를 공유하고,
Squash Merge를 활용하여 작업 단위로 이력을 관리합니다.

커밋 메시지는 영문 소문자 타입과 한글 설명을 사용합니다.

```text
feat: 돌봄 요청 API 구현
fix: 견적 확정 오류 수정
refactor: 공통 에러 처리 개선
test: 동시 요청 통합 테스트 추가
chore: 개발 DB 자동 마이그레이션 설정
style: 코드 포맷 정리
```

### Backend 및 Infrastructure 담당

| 이름   | 역할                            | 주요 담당 업무                                                                                                        |
| ------ | ------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 한유진 | Backend 팀장                    | 인증 및 소셜 계정, 프로필, 팟트너 검색·필터, 리뷰 및 통계, 쪽지 API, 인증 미들웨어                                    |
| 이상경 | Backend / 스크럼 마스터         | 돌봄 요청 및 견적 API, 매칭 및 동시성 처리, 알림·SSE, Lambda 예약 작업 로직, 공통 오류 처리                           |
| 양준원 | 총괄 팀장 / FE / Infrastructure | AWS 인프라 구축, Elastic Beanstalk 및 RDS 설정, CI/CD, DB 자동 마이그레이션, 예약 작업 인프라 연동, 배포 및 환경 관리 |

서비스 정책, 데이터 모델 및 FE·BE API 계약은
팀원 모두가 협의하여 관리했습니다.

<br />

## 11. 관련 저장소 및 문서

| 문서                                                                 | 설명                              |
| -------------------------------------------------------------------- | --------------------------------- |
| [POT Organization](https://github.com/fs14-pot-team2)                | 프로젝트 소개 및 전체 서비스 화면 |
| [Frontend Repository](https://github.com/fs14-pot-team2/pot-fe)      | Next.js 기반 사용자 인터페이스    |
| [POT-Docs](https://github.com/fs14-pot-team2/POT-Docs)               | 팀 개발 문서                      |
| [GitHub Projects](https://github.com/orgs/fs14-pot-team2/projects/1) | 프로젝트 작업 관리                |
| [Prisma Schema](./prisma/schema.prisma)                              | 전체 데이터 모델                  |
| [Seeding Guide](./prisma/README.md)                                  | 개발용 데이터 시딩 가이드         |

<br />

---

<div align="center">

**POT — Plant On Trust**

Codeit Full Stack Bootcamp · Advanced Project · Team 2

</div>

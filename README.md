# SevenPlus

SevenPlus는 TRPG 도메인을 활용한 AI 게임 마스터 서비스입니다. 첫 번째 목표는 Dungeon World 기반의 실시간 솔로 플레이 MVP를 만들고, 이후 멀티플레이로 확장 가능한 구조를 갖추는 것입니다.

## 목표

- Roll20에 가까운 실시간 TRPG 플레이룸 경험
- AI GM이 장면 진행, 판정, 내레이션을 담당하는 구조
- Spring Boot 백엔드, FastAPI AI 서버, React 프론트엔드로 구성된 멀티 서비스 아키텍처
- PostgreSQL과 `pgvector`를 활용한 월드 RAG
- 실제 운영과 사용자 피드백을 염두에 둔 포트폴리오 프로젝트

## 프로젝트 구조

```text
sevenplus/
├── apps/
│   ├── web/      # React 프론트엔드
│   ├── api/      # Spring Boot 백엔드
│   └── ai/       # FastAPI + LangGraph AI 서버
├── data/
│   └── world/    # AI GM이 참조할 월드 원본 자료
├── docs/         # 기획 및 설계 문서
├── infra/        # Docker, PostgreSQL, 배포 관련 설정
└── scripts/      # 개발 및 운영 보조 스크립트
```

## 현재 단계

초기 기획과 저장소 구조를 잡는 단계입니다. 자세한 기획은 [docs/product-plan.md](docs/product-plan.md)를 참고합니다.

## 로컬 인프라

로컬 개발 DB는 PostgreSQL 16과 `pgvector` 확장을 사용합니다.

```bash
cp .env.example .env
docker compose --env-file .env -f infra/docker-compose.yml up -d
```

DB 초기화 시 `infra/postgres/init` 아래 SQL이 실행되며, 현재는 `vector` 확장을 활성화합니다.

```bash
docker compose --env-file .env -f infra/docker-compose.yml down
```

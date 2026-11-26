# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## 프로젝트 개요

칸반 보드 웹 애플리케이션. 프론트엔드(Vue 3)와 백엔드(Spring Boot)가 분리된 모노레포 구조이며, 현재는 초기 스캐폴딩 단계다 (프론트–백엔드 연동 테스트용 `/api/hello` 엔드포인트만 존재).

```
kanban/
├── frontend/   # Vue 3 + TypeScript + Vite SPA
└── backend/    # Spring Boot 4 (Java 21, Gradle) REST API
```

루트의 `package-lock.json`은 빈 파일이며 의미 없음. npm 명령은 반드시 `frontend/`에서 실행한다.

## 명령어

### Frontend (`frontend/` 디렉터리에서)
- `npm install` — 의존성 설치 (Node `^22.18.0 || >=24.12.0`)
- `npm run dev` — Vite 개발 서버 (기본 http://localhost:5173)
- `npm run build` — 타입 체크(`vue-tsc`) + 프로덕션 빌드 병렬 실행
- `npm run type-check` — 타입 체크만
- `npm run lint` — oxlint → eslint 순서로 실행 (`--fix` 포함, 파일을 수정함)
- `npm run format` — Prettier로 `src/` 포맷
- 테스트 러너는 아직 설정되어 있지 않음

### Backend (`backend/` 디렉터리에서, Windows는 `gradlew.bat`)
- `./gradlew bootRun` — 서버 실행 (http://localhost:8080)
- `./gradlew build` — 빌드 + 테스트
- `./gradlew test` — 전체 테스트 (JUnit 5)
- `./gradlew test --tests "com.kanban.backend.BackendApplicationTests"` — 단일 테스트

## 아키텍처

### 프론트–백엔드 연동
- 개발 시 Vite dev server가 `/api/*` 요청을 `http://localhost:8080`으로 프록시한다 (`frontend/vite.config.ts`). 따라서 프론트 코드에서는 `fetch('/api/...')`처럼 **상대 경로**를 쓰고, CORS 설정은 필요 없다.
- 모든 백엔드 REST 엔드포인트는 `/api` 접두사를 사용해야 프록시를 탄다.
- 두 서버를 동시에 띄워야 연동이 동작한다 (backend `bootRun` + frontend `dev`).

### Frontend (`frontend/src`)
- `main.ts` — 앱 생성, Pinia·Router 등록
- `router/index.ts` — 라우트 정의 (`createWebHistory`). 홈 외 페이지는 `() => import(...)` 지연 로딩
- `views/` — 라우트 단위 페이지 컴포넌트 (`TestView.vue`가 `/api/hello` 호출 예시)
- `components/` — 재사용 컴포넌트 (현재 create-vue 템플릿 기본 컴포넌트)
- `stores/` — Pinia 스토어 (Setup Store 문법: `defineStore('id', () => {...})`)
- `@` 별칭 = `frontend/src`
- 컴포넌트는 `<script setup lang="ts">` + Composition API 사용

### Backend (`backend/src/main/java/com/kanban/backend`)
- `BackendApplication.java` — Spring Boot 진입점
- `controller/` — `@RestController` (현재 `TestController`의 `GET /api/hello`)
- 의존성은 `spring-boot-starter-webmvc`뿐 (DB/JPA/Security 미도입). 설정은 `src/main/resources/application.yaml`
- 기능 추가 시 `controller/`, `service/`, `repository/`, `entity/` 등 계층별 패키지를 `com.kanban.backend` 아래에 둔다.

## 코드 스타일
- Frontend: Prettier — 세미콜론 없음, 작은따옴표, printWidth 100. `.editorconfig` 기준 2칸 들여쓰기
- Backend: 기존 파일은 탭 들여쓰기(Spring Initializr 기본)
- 코드 주석/커밋 메시지 언어는 기존 코드에 맞춘다

## 주의사항
- `backend/hs_err_pid*.log`, `replay_pid*.log`는 JVM 크래시 덤프로, 커밋 대상이 아니다 (`.gitignore`에 추가 권장).
- 현재 브랜치는 `master`, 메인 브랜치는 `main`.

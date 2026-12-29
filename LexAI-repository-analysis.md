# LexAI Repository Analysis

## 1. Overview

- LexAI currently has a public marketing site and account registration/login screens for citizens and lawyers. ([App.jsx](client/src/App.jsx), [Register.jsx](client/src/pages/auth/Register.jsx), [Login.jsx](client/src/pages/auth/Login.jsx))
- Authentication and citizen data access use Supabase; the separate Express server currently exposes only a health check. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [server/index.js](server/index.js))
- The implemented portal is citizen-focused: a dashboard, bilingual rights browser, scripted chat, complaint drafting, saved drafts, chat history, profile, and language settings. ([CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- Chat responses are produced by local keyword matching and fixed text—not by an LLM or a legal retrieval system. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- Chat threads, messages, profiles, and citizen complaint drafts are read from or written to Supabase tables by the frontend. ([CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [AuthContext.jsx](client/src/context/AuthContext.jsx))
- Lawyer workflows such as transcription, OCR, research, summaries, and case management are advertised in UI copy or menus, but their application pages and processing logic are not implemented. ([Features.jsx](client/src/components/landing/Features.jsx), [menus.js](client/src/config/menus.js))

## 2. Tech stack

- **Frontend:** React 19.3.1, React DOM 19.3.1, React Router 7.18.7, Vite 8.4.3, Tailwind CSS 4.3.5, `@tailwindcss/vite` 4.3.5, Lucide React 1.91.0. ([client/package.json](client/package.json), [client/package-lock.json](client/package-lock.json))
- **Backend:** Node.js ES modules with Express 5.3.0, CORS 2.8.6, dotenv 18.0.10, and Supabase JS 2.121.0. The server only implements a health route. ([server/package.json](server/package.json), [server/index.js](server/index.js))
- **Database/auth provider:** Supabase JS 2.121.0 is used for Supabase Auth and direct database access. No database schema or migration files are present in the repository. ([client/src/lib/supabase.js](client/src/lib/supabase.js), [server/supabase.js](server/supabase.js))
- **AI/ML:** No AI/ML libraries, model names, inference services, training scripts, or model-related environment variables are present. The “AI” chat is implemented with static content and keyword rules. ([client/src/data/citizenKnowledge.js](client/src/data/citizenKnowledge.js), [client/package.json](client/package.json), [server/package.json](server/package.json))
- **Third-party APIs:** Supabase Auth/PostgREST and its Auth health endpoint are the only integrations visible in code. No external LLM, speech, OCR, legal database, or court API integration is implemented. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [server/index.js](server/index.js))
- `axios` 1.22.0 is declared in the client dependencies but is not used by the application code. ([client/package.json](client/package.json))

## 3. Folder structure

```text
Lex-AI/
├── client/                 React/Vite application, package manifest and env example
│   ├── public/             Favicon and icons
│   └── src/
│       ├── components/     Landing, citizen, layout and reusable UI components
│       ├── config/         Role-specific menu definitions
│       ├── context/        Supabase-backed authentication and language state
│       ├── data/           Static citizen rights, keyword routing and complaint templates
│       ├── lib/            Supabase browser client
│       └── pages/          Landing, auth, and citizen dashboard screens
└── server/                 Small Express server, Supabase client, package/env files
```

The frontend entry and route configuration are in [main.jsx](client/src/main.jsx) and [App.jsx](client/src/App.jsx). The backend entry is [server/index.js](server/index.js).

## 4. Features

| Feature | Status | Files | Notes |
|---|---|---|---|
| User registration | partial | [Register.jsx](client/src/pages/auth/Register.jsx), [AuthContext.jsx](client/src/context/AuthContext.jsx) | Supabase email/password signup for citizen or lawyer profiles; lawyer credentials are collected. Profile creation is described as database-triggered, but that trigger/schema is not in the repo. |
| Login, JWT, roles | partial | [Login.jsx](client/src/pages/auth/Login.jsx), [AuthContext.jsx](client/src/context/AuthContext.jsx), [ProtectedRoute.jsx](client/src/components/ProtectedRoute.jsx) | Uses Supabase password auth and loads role from `profiles`; there is no custom JWT implementation. Citizen routes are guarded. The login Lawyer/Citizen selector does not enforce those selected roles; only the Admin choice checks for an admin role. |
| Chat with user | partial | [CitizenChatbot.jsx](client/src/components/citizen/CitizenChatbot.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [citizenKnowledge.js](client/src/data/citizenKnowledge.js) | The UI and Supabase persistence exist; replies are scripted, not generated by a live model. |
| Legal advice / RAG | stub | [citizenKnowledge.js](client/src/data/citizenKnowledge.js), [DisclaimerNote.jsx](client/src/components/ui/DisclaimerNote.jsx) | Static rights summaries and canned follow-up prompts only. RAG, legal document retrieval, and LLM advice are not implemented. |
| Lawyer recommendation | not started | [menus.js](client/src/config/menus.js) | No recommendation screen, matching logic, scoring formula, or lawyer search is implemented. |
| Speech-to-text | not started | [FileDropzone.jsx](client/src/components/ui/FileDropzone.jsx), [Features.jsx](client/src/components/landing/Features.jsx) | FileDropzone can select files but has no transcription workflow or speech service. |
| Speaker diarization | not started | [Features.jsx](client/src/components/landing/Features.jsx) | Advertised in the marketing site; no diarization code found. |
| OCR | not started | [FileDropzone.jsx](client/src/components/ui/FileDropzone.jsx), [menus.js](client/src/config/menus.js) | A generic file picker and menu label exist, but no OCR screen or processing code is implemented. |
| Case summarization | not started | [Features.jsx](client/src/components/landing/Features.jsx), [menus.js](client/src/config/menus.js) | Marketing/menu references only; no summarization implementation. |
| Document drafting | partial | [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [citizenKnowledge.js](client/src/data/citizenKnowledge.js) | Citizen complaint letters are assembled from fixed templates. Lawyer document drafting is not implemented. |
| Complaint generation | working | [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [citizenKnowledge.js](client/src/data/citizenKnowledge.js) | Generates a static English or Malayalam complaint from form values; supports copy, text download, and saving to Supabase when configured. It does not verify legal sufficiency. |
| Multilingual support | partial | [AuthContext.jsx](client/src/context/AuthContext.jsx), [CitizenChatbot.jsx](client/src/components/citizen/CitizenChatbot.jsx), [citizenKnowledge.js](client/src/data/citizenKnowledge.js) | English/Malayalam strings and static content exist; it is not general-purpose translation or model-based multilingual processing. |
| Case management | not started | [menus.js](client/src/config/menus.js) | Lawyer menu lists cases, but no lawyer pages or case-management data handling are present. |
| Encryption | not started in app code | [Footer.jsx](client/src/components/Footer.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx) | UI claims encrypted records/RLS, but no application-level encryption or encryption configuration is included. |
| Admin | partial | [Login.jsx](client/src/pages/auth/Login.jsx), [AuthContext.jsx](client/src/context/AuthContext.jsx), [menus.js](client/src/config/menus.js) | Admin login mode and menu definitions exist, but there are no admin routes or screens. |

## 5. AI pipeline details

- **Chat classification:** The code lowercases the message and counts matching substrings from each rights category’s keyword list. The category with the highest count wins; ties retain the first category encountered because replacement occurs only for a strictly higher score. Complaint intent is detected if the current service is complaints or if the message contains any configured complaint trigger. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- **Response construction:** A match returns fixed bilingual rights points, static source labels, and action buttons. No category match returns a fixed prompt asking for more detail. There is no prompt template sent to a model, vector store, embedding, chunking, or retrieval step. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- **Knowledge sources:** The data consists of six hardcoded rights categories with short summaries, keyword lists, and named legal sources. These are static strings, not a bundled corpus of statutes or cases. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- **Guardrails/disclaimers:** Chat and dashboard UI text says outputs are informational and not a substitute for qualified legal advice. This is a UI notice, not an automated safety or legal validation system. ([CitizenChatbot.jsx](client/src/components/citizen/CitizenChatbot.jsx), [DisclaimerNote.jsx](client/src/components/ui/DisclaimerNote.jsx), [DashboardLayout.jsx](client/src/components/layout/DashboardLayout.jsx))
- **Lawyer recommendation:** Not implemented; there is no scoring formula or recommendation dataset. ([menus.js](client/src/config/menus.js))
- **Training/fine-tuning:** No model, dataset, training script, or model evaluation metrics are present. ([client/package.json](client/package.json), [server/package.json](server/package.json))

## 6. Backend API

The Express server implements one LexAI endpoint:

| Method | Path | Purpose | Request | Response |
|---|---|---|---|---|
| GET | `/api/health` | Reports server status and Supabase connectivity/configuration status. | No request body or query fields are read. | JSON with `status`, `message`, and `supabase`; the latter reports `configured`, `missing-env`, `connected`, an HTTP error status, or `unreachable`. |

Source: [server/index.js](server/index.js).

There are no LexAI API routes for chat, complaint generation, lawyer search, transcription, OCR, or case operations. The browser calls Supabase Auth and tables directly through the Supabase JS client instead. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))

## 7. Database

No schema, migration, SQL seed, or RLS policy files are present. The following are tables and columns the client expects to exist in Supabase; this is inferred from queries and is not a verified database schema. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))

| Table | Fields used by the client | Relationships implied by usage |
|---|---|---|
| `profiles` | `id`, `role`, `full_name`, `email`, `phone`, `preferred_language`, `city_state`, `avatar_url`, `is_verified`, `created_at` | `id` is queried using the authenticated Supabase user ID. |
| `lawyer_profiles` | `user_id`, `bar_enrollment_number`, `state_bar_council`, `practice_areas`, `years_of_experience`, `verification_status`, `verification_notes`, `verified_at` | Queried by `user_id` for lawyer accounts. |
| `citizen_chats` | `id`, `user_id`, `title`, `active_service`, `category`, `language`, `created_at`, `updated_at` | A user owns chats; messages/documents may refer to a chat. |
| `citizen_messages` | `id`, `chat_id`, `user_id`, `sender`, `content`, `mapped_service`, `mapped_category`, `sources`, `actions`, `created_at` | Messages are loaded by `chat_id`; inserts include `user_id`. |
| `citizen_documents` | `id`, `user_id`, `chat_id`, `title`, `doc_type`, `category`, `content`, `language`, `status`, `created_at` | Documents are owned by a user and optionally linked to a chat. |

The code also uses Supabase Auth signup, password login, session retrieval, auth-state changes, and logout. ([AuthContext.jsx](client/src/context/AuthContext.jsx))

## 8. Frontend

- **Public screens:** Landing page, login, and registration. The landing page is composed from marketing sections, including feature claims and a contact form. ([App.jsx](client/src/App.jsx), [Landing.jsx](client/src/pages/Landing.jsx), [Contact.jsx](client/src/components/landing/Contact.jsx))
- **Citizen screens:** Dashboard/chat, assistant chat, rights browser, complaint form, saved documents, chat history, profile, and settings. These are all views inside `CitizenDashboard`, selected by route/default tab. ([App.jsx](client/src/App.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))
- **Chat and rights components:** `CitizenChatbot` displays messages/actions and delegates send handling to the dashboard; `RightsExplorer` uses the local rights data and opens chat or the complaint form. ([CitizenChatbot.jsx](client/src/components/citizen/CitizenChatbot.jsx), [RightsExplorer.jsx](client/src/components/citizen/RightsExplorer.jsx))
- **API/data calls:** Login/register/profile/language use Supabase Auth or `profiles`; citizen dashboard/history/documents/chat use `citizen_chats`, `citizen_messages`, and `citizen_documents`. There is no call to the Express health route in the shown frontend code. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))
- **Contact form:** Validates fields in the browser, logs form data to the console, and displays a success state; it does not send the inquiry to a backend. ([Contact.jsx](client/src/components/landing/Contact.jsx))

## 9. Data

- The repository includes static English/Malayalam rights summaries, keyword lists, legal-source labels, chat prompts, and complaint templates in `citizenKnowledge.js`. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- Complaint examples are generated from user-entered details and fixed text with placeholders; there is no separate sample complaint dataset. ([citizenKnowledge.js](client/src/data/citizenKnowledge.js))
- No court judgments, statute corpus, training data, database seed files, or synthetic user records are present.
- The shared dashboard component includes three hardcoded mock notification entries. ([DashboardLayout.jsx](client/src/components/layout/DashboardLayout.jsx))

## 10. Security and privacy

- Auth is delegated to Supabase; app role/profile data is loaded from `profiles`. Registration limits selectable roles to citizen/lawyer in the client code; the comment about a database trigger preventing admin self-assignment cannot be verified because that trigger is absent. ([AuthContext.jsx](client/src/context/AuthContext.jsx), [Register.jsx](client/src/pages/auth/Register.jsx))
- `ProtectedRoute` enforces access in the frontend only. No server authentication middleware or server-side role checks are implemented. ([ProtectedRoute.jsx](client/src/components/ProtectedRoute.jsx), [server/index.js](server/index.js))
- The dashboard says Supabase Row Level Security protects citizen data, but no RLS policies or database config are included to confirm that claim. ([CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))
- No application-level encryption code is present. Claims about encrypted transcripts and documents appear in interface/marketing copy; the repository does not show encryption setup or confirm Supabase project encryption settings. ([Footer.jsx](client/src/components/Footer.jsx), [Login.jsx](client/src/pages/auth/Login.jsx))
- Audio upload, transcription, and transcript storage are not implemented; therefore the code does not establish any audio-retention behavior. ([FileDropzone.jsx](client/src/components/ui/FileDropzone.jsx), [Features.jsx](client/src/components/landing/Features.jsx))
- Registration/login and contact forms have client-side validation. Complaint/chat inputs have little validation beyond trimming chat text; the Express server has JSON parsing and permissive CORS but no input-validation layer. ([Register.jsx](client/src/pages/auth/Register.jsx), [Login.jsx](client/src/pages/auth/Login.jsx), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx), [server/index.js](server/index.js))

## 11. How to run

Environment variable **names** used by the code are `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and `PORT`. Example files contain placeholder values, not usable project credentials. ([client/.env.example](client/.env.example), [server/.env.example](server/.env.example), [client/src/lib/supabase.js](client/src/lib/supabase.js), [server/index.js](server/index.js))

1. In `client`, install dependencies, create `.env` from `.env.example`, and set the two `VITE_` variables to a configured Supabase project. Run `npm run dev`; available scripts also include `npm run build`, `npm run lint`, and `npm run preview`. ([client/package.json](client/package.json))
2. In `server`, install dependencies, create `.env` from `.env.example`, and set `PORT`, `SUPABASE_URL`, and `SUPABASE_PUBLISHABLE_KEY`. Run `npm run dev` or `npm start`. ([server/package.json](server/package.json))

**Validation in this environment:** `client/node_modules` and `server/node_modules` were absent. Both `npm --prefix client run lint` and `npm --prefix client run build` therefore failed because `eslint` and `vite` executables were unavailable; these runs do not establish whether the source builds or lints after dependency installation.

## 12. Gaps and issues

- Lawyer and admin routes/screens are missing, though registration can send a lawyer to `/lawyer/dashboard`, menu definitions list lawyer/admin pages, and login supports an admin mode. The router’s wildcard redirects unknown paths to the landing page. ([App.jsx](client/src/App.jsx), [Register.jsx](client/src/pages/auth/Register.jsx), [menus.js](client/src/config/menus.js))
- The login role toggle for Lawyer/Citizen is not passed into the login call as a role constraint; only Admin mode sets `expectedRole`. ([Login.jsx](client/src/pages/auth/Login.jsx), [AuthContext.jsx](client/src/context/AuthContext.jsx))
- “Forgot password?” only opens guidance text; it does not call password recovery. ([Login.jsx](client/src/pages/auth/Login.jsx))
- No schema/migrations, RLS policies, setup documentation for Supabase tables/triggers, or backend endpoints for advertised AI features are included. ([server/index.js](server/index.js), [CitizenDashboard.jsx](client/src/pages/citizen/CitizenDashboard.jsx))
- Contact submissions are not sent anywhere; dashboard notifications are mock data. ([Contact.jsx](client/src/components/landing/Contact.jsx), [DashboardLayout.jsx](client/src/components/layout/DashboardLayout.jsx))
- No `TODO`/`FIXME` markers or automated test files were found. Multiple marketing sections describe capabilities that are not present as working features. ([Features.jsx](client/src/components/landing/Features.jsx), [menus.js](client/src/config/menus.js))

## 13. Tests

No test files or test script are present in the client or server package manifests. The client defines lint/build scripts, but the lint/build commands could not execute in this environment because dependencies were not installed. ([client/package.json](client/package.json), [server/package.json](server/package.json))

## Done vs. remains — 10 lines

1. Built: React/Vite public site and citizen portal screens.
2. Built: Supabase Auth signup/login integration, conditional on project setup.
3. Built: Supabase-backed citizen chat history and complaint-draft storage.
4. Built: Static English/Malayalam rights reference and keyword-based chat routing.
5. Built: Template-based complaint generation, copy, download, and save.
6. Remains: Real LLM chat, RAG retrieval, verified legal citations, and model guardrails.
7. Remains: Lawyer recommendation, lawyer portal, case management, and admin portal.
8. Remains: Speech transcription, diarization, OCR, case summarization, and lawyer drafting.
9. Remains: Repository-provided database schema/RLS setup and demonstrated encryption behavior.
10. Remains: Automated tests and successful lint/build verification after installing dependencies.

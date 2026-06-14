# AppForge — Website to Android APK SaaS Platform

Convert any website into a native Android app instantly. No coding required.

## Live Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, pricing, FAQ |
| `/builder` | App builder wizard (analyze → customize → build → download) |
| `/dashboard` | User dashboard with app management |
| `/pricing` | Pricing page |
| `/auth/login` | Sign in (email + Google OAuth) |
| `/auth/register` | Registration with password strength indicator |
| `/admin` | Admin panel (users, builds, storage, security) |
| `/api/analyze` | POST — website analysis endpoint |
| `/api/build` | POST/GET — queue build & poll status |
| `/api/apps` | GET/DELETE — app management |

## Tech Stack

- **Framework**: Next.js 14 App Router + TypeScript
- **Styling**: Tailwind CSS v3 + custom design system
- **Auth**: NextAuth v4 (Email + Google OAuth)
- **Database**: PostgreSQL via Prisma ORM
- **Storage**: S3-compatible (AWS/Cloudflare R2)
- **Build Queue**: Redis + Bull
- **Icons**: Lucide React

## APK Generation Architecture

```
User submits URL + config
        ↓
API validates & rate-limits
        ↓
Build job queued in Redis (Bull)
        ↓
Docker worker picks up job
        ↓
  ┌─────────────────────────────┐
  │  Android Build Container    │
  │  ├── Copy WebView template  │
  │  ├── Inject config/assets   │
  │  ├── Run Gradle assembleRelease │
  │  └── Sign with keystore     │
  └─────────────────────────────┘
        ↓
Upload signed APK to S3
        ↓
Update DB status → COMPLETED
        ↓
User downloads APK
```

## Development Setup

```bash
cp .env.example .env.local
# Fill in all required values

npx prisma migrate dev
npm run dev
```

## Roadmap

### Phase 1 (MVP — Complete)
- [x] Landing page, builder wizard, dashboard, auth, admin, API skeleton

### Phase 2 (Core Product)
- [ ] Docker-based Android Gradle builder
- [ ] APK signing pipeline + S3 upload
- [ ] Real-time build status (SSE/WebSocket)

### Phase 3 (Monetization)
- [ ] Stripe subscriptions + usage enforcement

### Phase 4 (Pro Features)
- [ ] Firebase FCM push notifications
- [ ] White-label APK signing
- [ ] Play Store upload helper
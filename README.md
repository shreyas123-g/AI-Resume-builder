# AI Resume Builder — Build Track (Project 3)

## Overview

This is Project 3 in the KodNest Premium Build System - "AI Resume Builder — Build Track". It implements a step-by-step build system with artifact tracking and a gating mechanism to prevent users from skipping steps.

## Routes

The project includes 9 routes:

| Route | Title | Step |
|-------|-------|------|
| `/` | Home (redirects to step 01) | - |
| `/rb/01-problem` | Problem Statement | 1 |
| `/rb/02-market` | Market Research | 2 |
| `/rb/03-architecture` | System Architecture | 3 |
| `/rb/04-hld` | High Level Design | 4 |
| `/rb/05-lld` | Low Level Design | 5 |
| `/rb/06-build` | Build & Development | 6 |
| `/rb/07-test` | Testing & QA | 7 |
| `/rb/08-ship` | Ship & Deploy | 8 |
| `/rb/proof` | Proof of Completion | - |

## Premium Layout System

Each step page uses a premium layout with these components:

### 1. **Top Bar**
- Left: Project name ("AI Resume Builder")
- Center: Step counter ("Project 3 — Step X of 8")
- Right: Status badge (Pending, Submitted, Completed)

### 2. **Context Header**
- Displays step number, title, and route
- Shows current progress

### 3. **Main Content Area**
- **Left Side (70%)**: Main workspace with step instructions and guidance
- **Right Side (30%)**: Build panel with artifact management

### 4. **Build Panel**
Features:
- Textarea for Lovable code input
- Copy button (copies to clipboard)
- "Build in Lovable" button (external link)
- Status buttons: "It Worked", "Error", "Add Screenshot"
- Status indicator showing step progress

### 5. **Proof Footer**
- Progress bar showing completion status
- Step counter (X / 8)
- Completion message when all steps are done

## Gating System

The routing system prevents users from skipping steps:

- Users must complete step N before accessing step N+1
- Completion requires uploading an artifact through the build panel
- Artifacts are stored in localStorage
- The `/rb/proof` page shows all step statuses

## Data Management

### Storage Keys (localStorage)
- `rb_artifacts`: Stores all build artifacts
- `rb_completed_steps`: Tracks which steps have been completed
- `rb_proof`: Stores final submission links

### Artifact Structure
```typescript
interface BuildArtifact {
  step: string;           // Step name (e.g., "problem")
  lovableCode: string;    // User's Lovable code
  status: 'pending' | 'submitted' | 'completed';
  screenshot?: string;    // Optional screenshot
  timestamp?: string;     // When artifact was saved
}
```

## Proof of Completion Page

The `/rb/proof` page displays:

1. **Step Status Grid**: Shows all 8 steps with completion status
2. **Progress Bar**: Visual indicator of overall progress
3. **Final Submission Form**:
   - Lovable Project Link
   - GitHub Repository Link
   - Deployed Application Link
4. **Copy Final Submission Button**: Copies all links to clipboard (enabled only when all steps are completed)

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── rb/
│   │   ├── 01-problem/
│   │   ├── 02-market/
│   │   ├── 03-architecture/
│   │   ├── 04-hld/
│   │   ├── 05-lld/
│   │   ├── 06-build/
│   │   ├── 07-test/
│   │   ├── 08-ship/
│   │   ├── proof/
│   │   └── layout.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── TopBar.tsx
│   ├── ContextHeader.tsx
│   ├── MainWorkspace.tsx
│   ├── BuildPanel.tsx
│   ├── ProofFooter.tsx
│   └── PremiumLayout.tsx
├── hooks/
│   └── useBuildProgress.ts
└── lib/
    └── buildContext.ts
```

## Technologies Used

- **Next.js 16** with App Router
- **React 19** for UI components
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **localStorage** for data persistence

## Notes

- No resume features are implemented yet - only the route rail and gating system
- All data is stored in browser's localStorage
- The system prevents navigation to locked steps by redirecting to `/rb/proof`
- Each step requires artifact submission before progression

## Future Enhancements

- Integration with AI services for resume generation
- Backend API for data persistence
- User authentication
- Resume template previews
- Real Lovable integration
- GitHub API integration for repository validation

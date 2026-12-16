# VoiceBoard - Speech-to-Whiteboard Application

Real-time whiteboard controlled by voice commands.

**🚀 Live Demo:** [voiceboard.halvorteigen.no](https://voiceboard.halvorteigen.no)

![Demo](docs/screen-recording-db-server-client-diagram-short.gif)

See the full screen recording [here](docs/screen-recording-db-server-client-diagram.mov)

## Current Status: Stage 4 Complete ✅

### Stage 1: The Skeleton ✅
- ✅ Monorepo structure (client/server)
- ✅ Supabase Auth (Email/Password, Magic Link, Phone, Google)
- ✅ Ktor WebSocket server with JWT verification
- ✅ Deepgram live streaming integration
- ✅ Basic tldraw canvas
- ✅ Push-to-Talk button
- ✅ Live transcript toast

### Stage 2: Semantic Engine ✅
- ✅ Groq integration (Llama 3.3 70B)
- ✅ Sketch Protocol system prompt
- ✅ Graph state management
- ✅ Real-time command streaming
- ✅ Conversation history tracking (last 5 commands for context)

### Stage 3: Visualizer ✅
- ✅ ELK.js graph layout
- ✅ Custom diagram nodes with icons
- ✅ Automatic arrow routing
- ✅ Bidirectional edge support
- ✅ Voice-controlled diagram manipulation
- ✅ 16 semantic node types with color-coding

### Stage 3.5: Advanced Shape Types ✅
- ✅ **Frames/Grouping:** Colored frames with parent-child relationships & hierarchical layout
- ✅ **Semantic Colors:** Node types auto-colored (database=green, server=blue, etc.)
- ✅ **Text Boxes:** Headers, body text, captions with rich formatting (bold, italic, lists)
- ✅ **Sticky Notes:** Annotation support with voice commands
- ✅ **Smart Positioning:** Relative placement (above/below/left/right of nodes or entire drawing)
- ✅ **Manual Edit Persistence:** Position/size changes preserved across voice commands
- ✅ **Efficient Rendering:** Updates existing shapes instead of full re-render
- ✅ **Inline Editing:** Double-click nodes to edit text, icons, and colors directly

### Stage 4: Persistence ✅
- ✅ **Database Schema:** PostgreSQL whiteboards table with RLS policies
- ✅ **Auto-Save:** 3-second debounced save after canvas changes
- ✅ **Manual Save:** Cmd/Ctrl+S keyboard shortcut
- ✅ **Auto-Load:** Canvas restoration on WebSocket connect
- ✅ **Save Status:** Visual indicator (Saved/Saving/Unsaved/Error)
- ✅ **Error Handling:** User feedback with auto-retry logic
- ✅ **Connection Pooling:** HikariCP for efficient database access

## Prerequisites

- Node.js 22.22.2+ (Vitest 5 requires 22.12+; the locked frontend tree requires 22.22.2)
- Java 21
- Gradle 9.9.0 (via the included wrapper)
- Supabase account (for auth + PostgreSQL database)
- Deepgram API account (for speech-to-text)
- Groq API account (for Llama 3.3 70B command interpretation)

## Quick Start (Local Development)

```bash
make install        # Install dependencies
make setup-local    # Start local Supabase + create .env files
# Add Deepgram and Groq API keys to server/.env
make dev-server     # Terminal 1
make dev-client     # Terminal 2
```

Go to http://localhost:5173 and sign up!

See [LOCAL_DEVELOPMENT.md](docs/LOCAL_DEVELOPMENT.md) for detailed guide.

---

## Setup

### 1. Supabase Setup

1. Create project at https://supabase.com
2. Enable authentication providers:
   - Email/Password
   - Magic Link
   - Phone (optional)
   - Google OAuth (optional)
3. Get credentials (Settings → API):
   - Project URL (e.g., `https://xxxxx.supabase.co`)
   - Publishable key (public API key for client-side use)

### 2. Deepgram Setup

1. Create account at https://deepgram.com
2. Get API key from console

### 3. Groq Setup

1. Create account at https://groq.com
2. Get API key from console

### 4. Environment Variables

**Client** (`client/.env`):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
VITE_WS_URL=ws://localhost:8080/ws
```

**Server** (`server/.env`):
```env
SUPABASE_URL=https://your-project.supabase.co
DATABASE_URL=jdbc:postgresql://your-db-host:5432/postgres?user=postgres&password=your-db-password
DEEPGRAM_API_KEY=your-deepgram-api-key
GROQ_API_KEY=your-groq-api-key
PORT=8080
```

### 5. Install Dependencies

**Using Makefile (recommended):**
```bash
make install        # Installs both client and server deps
make setup-env      # Creates .env files from examples
```

**Or manually:**
```bash
cd client && npm install
cd server && ./gradlew build
```

## Running the Application

### Quick Start (using Makefile)
```bash
# Terminal 1 - Backend
make dev-server

# Terminal 2 - Frontend
make dev-client
```

### Or Manually

**Start Backend:**
```bash
cd server
source .env  # or export variables manually
./gradlew run
```

**Start Frontend:**
```bash
cd client
npm run dev
```

Open http://localhost:5173

### Other Useful Commands
```bash
make help          # Show all available commands
make build         # Build both client and server
make clean         # Clean build artifacts
make check-env     # Verify environment setup
```

## Running with Docker Compose

Copy `.env.docker.example` to `.env.docker` and fill in the Supabase URL,
database JDBC URL, Deepgram and Groq keys, and public frontend settings.
Use a database and Supabase API that are reachable from the server container;
`localhost` inside the container is not your host machine.

```bash
cp .env.docker.example .env.docker
# Edit .env.docker before starting
docker compose --env-file .env.docker up --build
```

Open http://localhost:3000. The backend runs on port 8080.
Frontend `VITE_*` settings are embedded when building the image, so rebuild
when they change. For a public HTTPS deployment, set `VITE_WS_URL` to your
public `wss://` endpoint and provide your tldraw license as appropriate.

## Usage

1. **Login** - Choose auth method and sign in
2. **Connect** - WebSocket connects automatically with JWT
3. **Draw** - Hold Push-to-Talk and speak diagram commands:
   - **Nodes:** "Create a web server box" / "Add a database called PostgreSQL"
   - **Arrows:** "Draw arrow from web server to database" / "Make that bidirectional"
   - **Frames:** "Group the server and database in a backend frame"
   - **Text:** "Add a title that says 'System Architecture'"
   - **Notes:** "Add a sticky note saying 'needs optimization'"
   - **Positioning:** "Add a note above the database" / "Put text below the entire diagram"
   - **Deletion:** "Remove the database box"
4. **Edit** - Double-click any node to edit text, change icons, or adjust colors
5. **Save** - Canvas auto-saves every 3 seconds (or use Cmd/Ctrl+S for manual save)
6. **View** - Watch diagrams appear automatically with auto-layout & semantic colors

## Tech Stack

### Frontend
- React + Vite + TypeScript
- tldraw (whiteboard with custom shapes)
- ELK.js (graph auto-layout)
- Supabase JS (auth)
- Tailwind CSS

### Backend
- Kotlin + Ktor
- Netty (server)
- WebSockets
- JWT verification
- Deepgram (STT)
- Groq (Llama 3.3 70B for command interpretation)
- HikariCP (connection pooling)
- PostgreSQL (via Supabase)

## Architecture

```
Voice Input → Deepgram → Transcript → Groq (Llama 3) → Sketch Commands
                                                              ↓
Browser ← WebSocket ← Ktor WebSocket Server ← JSON Actions ←┘
   ↓
ELK.js Layout → tldraw Rendering
```

## Next Stages

- **Stage 5:** The Architect (Claude 3.5 Sonnet for diagram review & analysis)
- **Stage 6:** Multi-Language Support (Deepgram language config for STT)

## Project Structure

```
.
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # PushToTalk, TranscriptToast, SaveStatusIndicator
│   │   ├── contexts/        # AuthContext
│   │   ├── hooks/           # useWebSocket
│   │   ├── lib/             # Supabase client, graph layout, tldraw shapes
│   │   └── pages/           # Login, Whiteboard
│   └── package.json
│
├── server/                  # Kotlin backend
│   ├── src/main/kotlin/com/voiceboard/
│   │   ├── features/
│   │   │   ├── auth/        # JwtVerifier
│   │   │   ├── transcription/ # DeepgramClient
│   │   │   ├── ai/          # GroqClient (Llama 3.3 70B)
│   │   │   └── persistence/ # WhiteboardRepository, DatabaseConfig
│   │   └── Application.kt
│   └── build.gradle.kts
│
└── supabase/
    └── migrations/          # Database schema (whiteboards table)
```

## Troubleshooting

**WebSocket won't connect:**
- Check JWT token is being sent in Authorization header
- Verify SUPABASE_URL is correct (should match your frontend URL)
- Backend uses JWKS to verify tokens (fetches public keys from Supabase)
- Check backend logs for JWT verification errors

**No transcript appearing:**
- Verify DEEPGRAM_API_KEY is valid
- Check browser microphone permissions
- Check backend logs for Deepgram errors

**Build errors:**
- Ensure Java 21 is installed: `java -version`
- Clear Gradle cache: `./gradlew clean build`
- Clear npm cache: `rm -rf node_modules && npm install`

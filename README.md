# Wrapper Studio - AI App Builder Prototype

A clickable prototype for building AI-powered applications without code. Built for VC demo purposes.

## Tech Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **TailwindCSS** for styling
- **shadcn/ui** for UI components
- **Zustand** for state management (with localStorage persistence)
- **TanStack Query** for data fetching (mocked)
- **dnd-kit** for drag-and-drop functionality
- **@assistant-ui/react** for chat UI (with mock adapter)
- **Zod** for validation
- **react-hook-form** for forms
- **next-themes** for dark mode
- **framer-motion** for animations
- **lucide-react** for icons

## Getting Started

### Install Dependencies

```bash
pnpm install
```

### Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Seed Demo Data (Optional)

Visit `http://localhost:3000?dev=1` to see a "Seed Data" button in the top-right corner. Click it to pre-populate the app with 2 demo apps.

## Key Features

### 1. Top Chat Strip (ChatGPT-like)
- Sticky header with chat interface using custom mock adapter
- Type in Russian or English to generate apps:
  - **"Хочу приложение для подсчета калорий"** → Generates Calorie Counter app
  - **"Сделай ИИ-тьютора по английскому"** → Generates AI English Tutor app

### 2. Template Gallery
- 8 pre-built templates
- Click any template to instantly create an app

### 3. Generated Apps Grid
- View all created apps as cards
- Click to open app detail
- Menu options: Open, Customize, Cross-Insights, Delete

### 4. App Detail Pages (`/app/[id]`)
- **Calorie Counter**: Mock camera scan, macro tracking, progress bars
- **AI English Tutor**: Flashcards (flip to reveal), discussions, topics
- **Custom Apps**: Placeholder with "Customize" prompt
- Toolbar with: LLM Picker, Logo Upload, Customize, Cross-Insights

### 5. Drag-and-Drop Builder (`/customize/[id]`)
- **Left Palette**: 11 draggable block types (Card, Chart, Stat, List, Form, Button, Tabs, Avatar, Image, Markdown, Chat)
- **Center Canvas**: Drop zone with reordering, delete, duplicate
- **Right Inspector**: Edit block properties with react-hook-form + Zod validation
- Save layout to Zustand store
- Export layout as JSON

### 6. Cross-Insights
- Select two apps to generate mock correlations
- Displays fake analytics with charts and suggestions
- All data is deterministic for repeatable demos

### 7. LLM Picker
- Switch between OpenAI, Anthropic, Mistral, Local
- Changes chat response style (length, tone)
- Purely cosmetic - no real API calls

### 8. Dark Mode
- Toggle with sun/moon button
- Uses next-themes for system preference support

### 9. Persistence
- All state persisted to localStorage via Zustand
- Survives page refreshes

## Demo Flow (Acceptance Criteria)

1. **Home Page**: Top chat strip appears, type RU prompt about калорий → Calorie Counter app appears in grid ✅
2. **Generate AI Tutor**: Type RU prompt about тьютор → AI English Tutor app appears ✅
3. **Open Apps**: Click any app card → opens `/app/[id]` with toolbar ✅
4. **Customize**: Click Customize → opens drag-and-drop builder, add/reorder blocks, export JSON ✅
5. **Cross-Insights**: Click Insights → sheet opens, select second app → shows mock correlation data ✅
6. **LLM Picker**: Change LLM in toolbar → next chat message uses different style ✅
7. **Logo Upload**: Upload logo → appears in nav and cards ✅
8. **Dark Mode**: Toggle theme → all components adapt ✅
9. **Offline**: Everything works without network ✅
10. **Persistence**: Refresh page → state is restored ✅

## Important Notes

### This is a PROTOTYPE
- No real backend
- No real LLM calls (MockChatAdapter provides scripted responses)
- No real file uploads (Base64 stored in state)
- TanStack Query returns mocked data with fake delays
- Cross-insights are pre-scripted and deterministic

### Mocked Behaviors
- **Vision API**: Click "Scan Meal" → fake image analysis returns random meal data
- **Flashcards**: Pre-seeded with 4 cards
- **Chat responses**: Keyword-based (калори/calorie → Calorie Counter, тьютор/tutor → AI Tutor)
- **Cross-Insights**: Fake correlations with believable copy

### Performance
- Optimistic UI updates
- 300-800ms fake latencies for "network feel"
- Framer Motion for smooth transitions

## Project Structure

```
/app
  /app/[id]/page.tsx       # App detail pages
  /customize/[id]/page.tsx # Drag-and-drop builder
  /layout.tsx              # Root layout with providers
  /page.tsx                # Home page
  /globals.css             # Tailwind + theme variables

/components
  /app                     # App-related components (AppCard, AppToolbar, Previews, CrossInsights)
  /chat                    # Chat components (TopChat)
  /customize               # Builder components (Palette, Canvas, Inspector, SortableBlock)
  /home                    # Home-specific (TemplateCard)
  /ui                      # shadcn/ui primitives (button, card, dialog, etc.)
  theme-provider.tsx       # next-themes wrapper

/lib
  /assistant               # MockChatAdapter
  /data                    # Templates and fake data generators
  /query                   # TanStack Query client and hooks
  /schemas                 # Zod schemas
  /state                   # Zustand store
  utils.ts                 # cn() helper

/hooks
  use-toast.ts             # Toast notifications
```

## Customization

### Add New Template
Edit `/lib/data/templates.ts` and add to the `templates` array.

### Add New Block Type
1. Add to `/lib/schemas/app.ts` → `layoutBlockSchema`
2. Add to `/components/customize/Palette.tsx` → `blockTypes`
3. Add props handling in `/components/customize/Inspector.tsx`

### Change Chat Responses
Edit `/lib/assistant/mockAdapter.ts` → update `getCalorieResponse()`, `getTutorResponse()`, or `getGenericResponse()`.

### Modify Fake Data
Edit `/lib/data/fakes.ts` → update generators for calorie scans, flashcards, or cross-insights.

## Troubleshooting

### "App not found" error
- Ensure you've created an app first (chat or template)
- Check localStorage: `localStorage.getItem('app-store')`

### Drag-and-drop not working
- Verify dnd-kit packages are installed
- Check console for errors

### State not persisting
- Clear localStorage: `localStorage.clear()`
- Refresh page

### Build errors
```bash
pnpm install
rm -rf .next
pnpm build
```

## Future Enhancements (Not Included)

- Real LLM integration
- Server-side rendering
- Database persistence
- Multi-user support
- Real file uploads
- Export to production code

## License

Proprietary - For demo purposes only.



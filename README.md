# Samuel Notes

Bilingual field notes by Samuel on complex systems, AI delivery, data
governance, and project operations.

一份中英文双语的个人方法笔记网站，关注复杂系统、AI 交付、数据治理与项目运营。

## Highlights

- English and Chinese homepages, indexes, profiles, and six complete articles
- Page-to-page language switching with matching URLs
- Editorial magazine layout with responsive typography and subtle motion
- Practical checks and an exercise at the end of each note
- Content stored locally in typed data files for straightforward maintenance
- Bilingual interactive method diagrams, including an evidence-check scenario for RAG

## Local development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The Chinese edition is
available at [http://localhost:3000/zh](http://localhost:3000/zh).

## Content maintenance

- English notes: `lib/notes.ts`
- Chinese notes: `lib/notes-zh.ts`
- Shared bilingual page structures: `components/`
- Routes and page metadata: `app/`

### Method diagrams

The homepage method lab introduces AI evidence, system readiness, and data
governance. All six notes include a matching diagram before the detailed sections.
Diagrams are illustrative workflows, not live telemetry or measured results.

- Edit `lib/method-diagrams.ts` to maintain bilingual labels, explanations, and
  the evidence required at each step. Match `slug` to the corresponding note and
  `section` to its lowercase section number (for example, `iii`).
- `components/method-diagram.tsx` provides the shared player. Each node opens its
  explanation and links to the relevant article section. The RAG example lets
  readers switch between supported evidence and a human-review path.
- `components/method-lab.tsx` presents the first three diagrams on the homepage.
  `app/method-diagrams.css` keeps diagram styling separate from the journal layout.
- Playback runs once when a diagram is in view, pauses while offscreen or in a
  hidden tab, and stops when a reader chooses a step. Replay is explicit. The
  system reduced-motion preference disables automatic playback; readers can
  still use the step buttons. No new animation dependency is required.

### Writing a note

Start with a decision the reader recognizes. Follow one illustrative case through
the checks and show what evidence would change the decision. Close with one
exercise a reader can try. Keep the same question, example, and section numbers
in both languages. The homepage, directory, and article preview share the note’s
summary, so edit it in the note data.

## Deployment

The project uses Vinext and is designed for a server-capable runtime. This
repository contains the source code; GitHub Pages is not enabled.

import { ArrowUpRight } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { notes } from '@/lib/notes';
import { notesZh, noteStatusZh } from '@/lib/notes-zh';

type NotesLocale = 'en' | 'zh';

const content = {
  en: {
    edition: 'Notes index',
    kicker: 'NOTES',
    volume: 'VOL. 01',
    overline: 'Systems, AI and delivery',
    title: ['Notes for', 'your next review.'],
    guideLabel: 'Where to start',
    guides: [
      {
        slug: 'enterprise-rag-readiness',
        label: 'Can I trust this AI answer?',
      },
      {
        slug: 'vendor-system-ownership',
        label: 'Can we run the system after handover?',
      },
    ],
    featured: 'Featured note',
    readingSuffix: 'read',
    noteLabel: 'Note',
    collection: 'The collection',
    collectionTitle: 'More field notes',
    collectionCopy:
      'Choose the note closest to a decision on your desk. In the diagram, select a step to see what to check and jump to the matching section.',
    readNote: 'Read note',
  },
  zh: {
    edition: '笔记目录',
    kicker: '笔记',
    volume: '第 01 卷',
    overline: '系统、AI 与交付',
    title: ['下一次评审，', '该问什么？'],
    guideLabel: '从手头的问题读起',
    guides: [
      { slug: 'enterprise-rag-readiness', label: 'AI 给的答案能信吗？' },
      {
        slug: 'vendor-system-ownership',
        label: '供应商交接后，我们能独立运行系统吗？',
      },
    ],
    featured: '精选笔记',
    readingSuffix: '',
    noteLabel: '笔记',
    collection: '继续阅读',
    collectionTitle: '更多工作笔记',
    collectionCopy:
      '选一篇和眼下决策相关的笔记。在图解里点选一个步骤，先看要核对什么，再顺着链接读对应的章节。',
    readNote: '阅读笔记',
  },
} as const;

export function NotesIndexPage({ locale }: { locale: NotesLocale }) {
  const copy = content[locale];
  const isChinese = locale === 'zh';
  const noteList = isChinese ? notesZh : notes;
  const [featured, ...remaining] = noteList;
  const notesPath = isChinese ? '/zh/notes' : '/notes';

  return (
    <main
      id="top"
      className={`subpage-shell${isChinese ? ' locale-zh' : ''}`}
      lang={isChinese ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        edition={copy.edition}
        context={
          isChinese
            ? `${noteList.length} 篇工作笔记`
            : `${noteList.length} field notes`
        }
        locale={locale}
        showLanguageSwitch
        languagePaths={{ en: '/notes', zh: '/zh/notes' }}
      />

      <section className="notes-hero" aria-labelledby="notes-title">
        <div className="page-kicker">
          <span>{copy.kicker}</span>
          <span>{copy.volume}</span>
        </div>
        <div className="notes-hero-copy">
          <p className="overline">{copy.overline}</p>
          <h1 id="notes-title">
            {copy.title[0]} <br />
            <em>{copy.title[1]}</em>
          </h1>
        </div>
        <aside
          className="publication-rule"
          aria-labelledby="reading-guide-label"
        >
          <p id="reading-guide-label" className="micro-heading">
            {copy.guideLabel}
          </p>
          <ul className="my-0 grid list-none gap-3 p-0">
            {copy.guides.map((guide) => (
              <li key={guide.slug}>
                <a
                  className="inline-block py-1 underline decoration-1 underline-offset-4"
                  href={`${notesPath}/${guide.slug}`}
                >
                  {guide.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="featured-note" aria-labelledby="featured-note-title">
        <div className="section-bar">
          <span>{copy.featured}</span>
          <span>
            {featured.readingTime} {copy.readingSuffix}
          </span>
        </div>
        <a
          href={`${notesPath}/${featured.slug}`}
          className="featured-note-link"
        >
          <span className="featured-note-number">
            {copy.noteLabel} {featured.number}
          </span>
          <div>
            <p className="overline">{featured.area}</p>
            <h2 id="featured-note-title">{featured.title}</h2>
            <p>{featured.summary}</p>
          </div>
          <span className="circle-link" aria-hidden="true">
            <ArrowUpRight size={23} />
          </span>
        </a>
      </section>

      <section className="notes-directory" aria-labelledby="all-notes-title">
        <header className="directory-heading">
          <p className="micro-heading">{copy.collection}</p>
          <h2 id="all-notes-title">{copy.collectionTitle}</h2>
          <p>{copy.collectionCopy}</p>
        </header>

        <div className="notes-card-grid">
          {remaining.map((note) => (
            <a
              className="note-card"
              href={`${notesPath}/${note.slug}`}
              key={note.slug}
            >
              <div className="note-card-meta">
                <span>
                  {copy.noteLabel} {note.number}
                </span>
                {note.status !== 'Note' && (
                  <span>
                    {isChinese ? noteStatusZh[note.status] : note.status}
                  </span>
                )}
              </div>
              <p className="overline">{note.area}</p>
              <h3>{note.title}</h3>
              <p>{note.summary}</p>
              <span className="note-card-read">
                {copy.readNote} <ArrowUpRight aria-hidden="true" size={15} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter locale={locale} />
    </main>
  );
}

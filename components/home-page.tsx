import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { MethodLab } from '@/components/method-lab';
import { notes } from '@/lib/notes';
import { notesZh, noteStatusZh } from '@/lib/notes-zh';

export type HomeLocale = 'en' | 'zh';

const content = {
  en: {
    edition: 'Issue No. 01',
    context: 'Systems · AI · Delivery',
    rail: 'FIELD NOTES',
    volume: 'VOL. 01',
    overline: 'Field notes on AI and complex systems',
    title: ['Making complexity', 'legible.'],
    coverSummary:
      'When should an AI assistant hand a question to a person? Who can call off a launch? I write about decisions like these and the evidence that helps a team make them.',
    readIssue: 'Read the lead story',
    exploreMethods: 'Explore the diagrams',
    avatarAlt: 'Editorial illustrated portrait of Samuel',
    avatarCaption: 'Author of these notes',
    issueLabel: 'In this issue',
    issueTopics: [
      'Complex systems',
      'AI delivery',
      'Data governance',
      'Project operations',
    ],
    leadLabel: 'The lead story',
    readingTime: 'Reading time',
    noteLabel: 'Note',
    indexLabel: 'The index',
    indexTitle: 'What are you working on?',
    indexDescription:
      'Planning a launch? Start with Note 01. Reviewing an AI assistant? Try Note 03. Each note ends with something you can try with your team.',
    collectionEyebrow: 'Reading guide',
    collectionTitle: 'Find a note for your next review',
    approachLabel: 'A working principle',
    quote:
      '“Before a launch, ask the person on call to walk you through the first thing they would do if it failed.”',
    principleLabel: 'Principle',
    principles: [
      {
        number: '01',
        title: 'Give the decision an owner',
        copy: 'Before a review, write down the choice the team needs to make and who can make it.',
      },
      {
        number: '02',
        title: 'Check both ends of a handoff',
        copy: 'Ask the receiving team to show how it knows a delivery arrived intact.',
      },
      {
        number: '03',
        title: 'Rehearse recovery',
        copy: 'Give the on-call team a failed case to work through with the tools and permissions it will actually have.',
      },
    ],
    aboutLabel: 'About this journal',
    aboutTitle: 'Why I keep these notes',
    aboutCopy:
      'A missing citation and a missed handoff have something in common. Someone has to decide whether to keep going. I collect questions that help the person making that call.',
    aboutLink: 'About Samuel',
  },
  zh: {
    edition: '第 01 期',
    context: '系统 · AI · 交付',
    rail: '工作笔记',
    volume: '第 01 卷',
    overline: 'AI 与复杂系统的实践笔记',
    title: ['把复杂的事', '讲清楚。'],
    coverSummary:
      'AI 助手遇到什么问题该请人复核？几个系统一起上线，谁有权喊停？这些笔记写给要做决定的人，也讲清楚做决定前可以查什么。',
    readIssue: '读本期头条',
    exploreMethods: '查看方法图解',
    avatarAlt: 'Samuel 的编辑风格插画头像',
    avatarCaption: '笔记作者',
    issueLabel: '本期内容',
    issueTopics: ['复杂系统', 'AI 交付', '数据治理', '项目运营'],
    leadLabel: '本期头条',
    readingTime: '阅读时间',
    noteLabel: '笔记',
    indexLabel: '内容目录',
    indexTitle: '你正在解决什么问题？',
    indexDescription:
      '准备上线，可以从笔记 01 开始。正在评估 AI 助手，可以先看笔记 03。每篇结尾都有一件可以和团队一起试的小事。',
    collectionEyebrow: '阅读指南',
    collectionTitle: '为下一次评审选一篇笔记',
    approachLabel: '一项工作原则',
    quote: '“上线前，问问值班同事，万一切换失败，你第一步会做什么？”',
    principleLabel: '原则',
    principles: [
      {
        number: '01',
        title: '先说清谁来决定',
        copy: '评审前写下这次要定哪件事，谁有权拍板。',
      },
      {
        number: '02',
        title: '交接要看接收端',
        copy: '请接收方演示一下，他们怎么知道交付的东西收到了，而且是完整的。',
      },
      {
        number: '03',
        title: '恢复要亲手演练',
        copy: '让值班同事用上线后实际拥有的工具和权限，走一遍故障处理流程。',
      },
    ],
    aboutLabel: '关于这份笔记',
    aboutTitle: '我为什么写这些笔记',
    aboutCopy:
      'AI 回答找不到出处，交接时等不到对方确认，看起来是两件事，却都需要有人决定还要不要往下走。我想把有助于做判断的问题记下来，留给下一次遇到它的人。',
    aboutLink: '关于 Samuel',
  },
} as const;

export function HomePage({ locale }: { locale: HomeLocale }) {
  const copy = content[locale];
  const localizedNotes = (locale === 'zh' ? notesZh : notes).map((note) => ({
    ...note,
    showStatus: note.status !== 'Note',
    statusLabel: locale === 'zh' ? noteStatusZh[note.status] : note.status,
  }));
  const leadNote = localizedNotes[0];
  const notesPath = locale === 'zh' ? '/zh/notes' : '/notes';
  const aboutPath = locale === 'zh' ? '/zh/about' : '/about';

  return (
    <main
      id="top"
      className={locale === 'zh' ? 'locale-zh' : undefined}
      lang={locale === 'zh' ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        locale={locale}
        showLanguageSwitch
        languagePaths={{ en: '/', zh: '/zh' }}
        edition={copy.edition}
        context={copy.context}
      />

      <section className="cover" aria-labelledby="cover-title">
        <aside className="cover-rail" aria-label={copy.edition}>
          <span>{copy.rail}</span>
          <span>{copy.volume}</span>
        </aside>

        <div className="cover-story">
          <p className="overline">{copy.overline}</p>
          <h1 id="cover-title">
            {copy.title[0]} <br />
            <em>{copy.title[1]}</em>
          </h1>
          <div className="cover-summary">
            <p>{copy.coverSummary}</p>
            <div className="cover-reading-links">
              <a className="text-link" href="#index">
                {copy.readIssue} <ArrowDown aria-hidden="true" size={16} />
              </a>
              <a className="cover-method-link" href="#framework">
                {copy.exploreMethods} <ArrowDown aria-hidden="true" size={14} />
              </a>
            </div>
          </div>
        </div>

        <aside className="cover-index" aria-label={copy.issueLabel}>
          <figure className="avatar-card">
            <div className="avatar-frame">
              <Image
                src="/samuel-avatar-v2.jpg"
                alt={copy.avatarAlt}
                width={640}
                height={640}
                priority
              />
            </div>
            <figcaption>
              <strong>Samuel</strong>
              <span>{copy.avatarCaption}</span>
            </figcaption>
          </figure>

          <p className="micro-heading">{copy.issueLabel}</p>
          <ol>
            {copy.issueTopics.map((topic, index) => (
              <li key={topic}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{topic}</strong>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="lead-section" id="index">
        <div className="section-bar">
          <span>{copy.leadLabel}</span>
          <span>
            {copy.readingTime} · {leadNote.readingTime}
          </span>
        </div>

        <div className="lead-layout">
          <a className="lead-story" href={`${notesPath}/${leadNote.slug}`}>
            <span className="lead-number">
              {copy.noteLabel} {leadNote.number}
            </span>
            <div className="lead-copy">
              <p className="overline">{leadNote.area}</p>
              <h2>{leadNote.title}</h2>
              <p>{leadNote.summary}</p>
            </div>
            <span className="circle-link" aria-hidden="true">
              <ArrowUpRight size={23} />
            </span>
          </a>

          <div className="side-columns">
            {localizedNotes.slice(1, 3).map((note) => (
              <a
                className="side-note"
                href={`${notesPath}/${note.slug}`}
                key={note.number}
              >
                <div className="note-topline">
                  <span>
                    {copy.noteLabel} {note.number}
                  </span>
                  <span>{note.area}</span>
                </div>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <MethodLab locale={locale} />

      <section className="journal-index" aria-labelledby="journal-title">
        <div className="index-heading">
          <p className="micro-heading">{copy.indexLabel}</p>
          <h2 id="journal-title">{copy.indexTitle}</h2>
          <p>{copy.indexDescription}</p>
        </div>

        <div className="index-list">
          {localizedNotes.map((note) => (
            <a
              className="index-row"
              href={`${notesPath}/${note.slug}`}
              key={note.number}
            >
              <span className="index-number">
                {copy.noteLabel} {note.number}
              </span>
              <span className="index-area">{note.area}</span>
              <h3>{note.title}</h3>
              <p>{note.summary}</p>
              {note.showStatus && (
                <span className="index-status">{note.statusLabel}</span>
              )}
            </a>
          ))}
        </div>

        <a className="index-collection-link" href={notesPath}>
          <span>{copy.collectionEyebrow}</span>
          <strong>{copy.collectionTitle}</strong>
          <ArrowUpRight aria-hidden="true" size={24} />
        </a>
      </section>

      <section className="approach-section" id="approach">
        <div className="quote-block">
          <p className="micro-heading">{copy.approachLabel}</p>
          <blockquote>{copy.quote}</blockquote>
        </div>

        <div className="principles-list">
          {copy.principles.map((principle) => (
            <article key={principle.number}>
              <span>
                {copy.principleLabel} {principle.number}
              </span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="micro-heading">{copy.aboutLabel}</p>
        <div>
          <h2>{copy.aboutTitle}</h2>
          <p>{copy.aboutCopy}</p>
          <a className="text-link" href={aboutPath}>
            {copy.aboutLink} <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </section>

      <SiteFooter locale={locale} />
    </main>
  );
}

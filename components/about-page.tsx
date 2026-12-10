import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

type AboutLocale = 'en' | 'zh';

const content = {
  en: {
    edition: 'About',
    context: 'A note from Samuel',
    avatarAlt: 'Illustrated portrait of Samuel',
    avatarCaption: 'Author',
    overline: 'ABOUT THIS JOURNAL',
    title: ['Who makes', 'the call?'],
    introduction:
      'I’m Samuel. An AI assistant can quote a policy word for word and still give the wrong advice if the policy has changed. What catches that mistake, and who can correct it? I write about questions like these in AI, software launches, data and team handoffs.',
    areasLabel: 'Inside the notes',
    areasTitle: 'Questions I come back to',
    areasCopy:
      'Each question leads to a note you can use in a review with your team.',
    areaLabel: 'Topic',
    areas: [
      {
        number: '01',
        title: 'AI answers',
        slug: 'enterprise-rag-readiness',
        copy: 'When two sources disagree, what should the assistant tell the reader?',
      },
      {
        number: '02',
        title: 'System launches',
        slug: 'multi-system-go-live',
        copy: 'If a handoff fails halfway through a launch, who can pause it and how will the team recover?',
      },
      {
        number: '03',
        title: 'Data definitions',
        slug: 'data-governance-operating-model',
        copy: 'When two teams count an order differently, who decides which definition a report should use?',
      },
      {
        number: '04',
        title: 'Team handoffs',
        slug: 'cross-team-delivery',
        copy: 'Before one team marks its work complete, how does the next team check that it can take over?',
      },
    ],
    continueLabel: 'The collection',
    continueTitle: 'Browse all field notes',
  },
  zh: {
    edition: '关于',
    context: '作者自述',
    avatarAlt: 'Samuel 的插画头像',
    avatarCaption: '作者',
    overline: '关于这份笔记',
    title: ['这件事，', '谁来决定？'],
    introduction:
      '我是 Samuel。AI 助手可以一字不差地引用一条规定，但如果规定已经过期，它仍会给出错误的建议。这样的错怎么发现，又由谁纠正？我写 AI 应用、系统上线、数据治理和团队交接，关心的都是这类具体问题。',
    areasLabel: '笔记选读',
    areasTitle: '我常问的几个问题',
    areasCopy: '每个问题都对应一篇笔记。挑一篇，带到下一次团队评审里试试。',
    areaLabel: '话题',
    areas: [
      {
        number: '01',
        title: 'AI 回答',
        slug: 'enterprise-rag-readiness',
        copy: '两份资料的说法不一致时，AI 助手该怎样回答提问的人？',
      },
      {
        number: '02',
        title: '系统上线',
        slug: 'multi-system-go-live',
        copy: '系统切换到一半，交接失败了。谁有权叫停，团队怎样恢复服务？',
      },
      {
        number: '03',
        title: '数据口径',
        slug: 'data-governance-operating-model',
        copy: '两个团队统计订单的方法不同，谁能决定一份报表该用哪种口径？',
      },
      {
        number: '04',
        title: '团队交接',
        slug: 'cross-team-delivery',
        copy: '交付方准备结项时，接手的团队怎么确认自己已经能继续往下做？',
      },
    ],
    continueLabel: '笔记目录',
    continueTitle: '浏览全部笔记',
  },
} as const;

export function AboutPage({ locale }: { locale: AboutLocale }) {
  const copy = content[locale];
  const isChinese = locale === 'zh';
  const notesPath = isChinese ? '/zh/notes' : '/notes';

  return (
    <main
      id="top"
      className={`subpage-shell${isChinese ? ' locale-zh' : ''}`}
      lang={isChinese ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        edition={copy.edition}
        context={copy.context}
        locale={locale}
        showLanguageSwitch
        languagePaths={{ en: '/about', zh: '/zh/about' }}
      />

      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-portrait">
          <Image
            src="/samuel-avatar-v2.jpg"
            alt={copy.avatarAlt}
            width={640}
            height={640}
            priority
          />
          <div>
            <strong>Samuel</strong>
            <span>{copy.avatarCaption}</span>
          </div>
        </div>

        <div className="about-hero-copy">
          <p className="overline">{copy.overline}</p>
          <h1 id="about-title">
            {copy.title[0]} <br />
            <em>{copy.title[1]}</em>
          </h1>
          <p>{copy.introduction}</p>
        </div>
      </section>

      <section
        className="working-areas mt-12"
        aria-labelledby="working-areas-title"
      >
        <header className="directory-heading">
          <p className="micro-heading">{copy.areasLabel}</p>
          <h2 id="working-areas-title">{copy.areasTitle}</h2>
          <p>{copy.areasCopy}</p>
        </header>
        <div className="working-area-list">
          {copy.areas.map((area) => (
            <article key={area.number}>
              <span>
                {copy.areaLabel} {area.number}
              </span>
              <h3>
                <a
                  className="hover:underline underline-offset-4"
                  href={`${notesPath}/${area.slug}`}
                >
                  {area.title}{' '}
                  <ArrowUpRight
                    className="inline-block"
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              </h3>
              <p>{area.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <a className="about-notes-link" href={notesPath}>
        <span>{copy.continueLabel}</span>
        <strong>{copy.continueTitle}</strong>
        <ArrowUpRight aria-hidden="true" size={24} />
      </a>

      <SiteFooter locale={locale} />
    </main>
  );
}

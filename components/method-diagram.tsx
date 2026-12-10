'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CornerDownLeft,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  ragReviewStep,
  type DiagramLocale,
  type MethodDiagram,
} from '@/lib/method-diagrams';

const labels = {
  en: {
    figure: 'Method in motion',
    example: 'Illustrative workflow',
    select: 'Explore a step',
    play: 'Play walkthrough',
    pause: 'Pause walkthrough',
    replay: 'Replay walkthrough',
    next: 'Next step',
    previous: 'Previous step',
    evidence: 'Evidence to look for',
    source: 'Read this section',
    step: 'Step',
    ready: 'Evidence available',
    missing: 'Evidence insufficient',
    scenario: 'Try an evidence condition',
    answer: 'Cited answer',
    review: 'Human review',
    outcome: 'Response path',
    blocked: 'Answer withheld',
    finish: 'Review sequence complete',
    progress: 'Walkthrough in progress',
    manual: 'Paused · explore any step',
    reduce: 'Reduced motion · explore at your own pace',
    caption:
      'A walkthrough of the article’s method. These states illustrate a process, not measured results.',
    noScript:
      'Read the numbered sequence above, then continue with the article below. Interactive playback requires JavaScript.',
  },
  zh: {
    figure: '方法动态图解',
    example: '流程示意',
    select: '选择一个环节',
    play: '播放演示',
    pause: '暂停演示',
    replay: '重新播放',
    next: '下一步',
    previous: '上一步',
    evidence: '需要确认的证据',
    source: '阅读对应章节',
    step: '步骤',
    ready: '证据充分',
    missing: '证据不足',
    scenario: '切换证据条件',
    answer: '带引用的答案',
    review: '转人工复核',
    outcome: '响应路径',
    blocked: '暂停自动回答',
    finish: '检查顺序演示完毕',
    progress: '正在演示流程',
    manual: '已暂停 · 可选择任意环节',
    reduce: '已减少动态效果 · 按自己的节奏阅读',
    caption: '对文章方法的流程演示。图中状态用于解释过程，不代表实际测量结果。',
    noScript:
      '可阅读上方的步骤顺序，再继续查看下方文章。交互播放需要启用 JavaScript。',
  },
} as const;

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

function reducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribeVisibility(listener: () => void) {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
}

function visibleSnapshot() {
  return document.visibilityState === 'visible';
}

const subscribeHydration = () => () => {};
const yes = () => true;
const no = () => false;

export function MethodDiagramPlayer({
  diagram,
  locale,
  linkToArticle = false,
}: {
  diagram: MethodDiagram;
  locale: DiagramLocale;
  linkToArticle?: boolean;
}) {
  const copy = labels[locale];
  const id = useId();
  const figure = useRef<HTMLElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    reducedMotionSnapshot,
    yes,
  );
  const visible = useSyncExternalStore(
    subscribeVisibility,
    visibleSnapshot,
    no,
  );
  const hydrated = useSyncExternalStore(subscribeHydration, yes, no);
  const [inView, setInView] = useState(false);
  const [state, setState] = useState({
    step: 0,
    playing: true,
    insufficient: false,
  });
  const lastStep = diagram.steps.length - 1;
  const playing = state.playing && !reducedMotion && visible && inView;
  const needsReview = diagram.evidenceBranch && state.insufficient;
  const currentStep =
    needsReview && state.step === lastStep
      ? ragReviewStep
      : diagram.steps[state.step];
  const notePath = `${locale === 'zh' ? '/zh' : ''}/notes/${diagram.slug}`;
  const sectionHref = `${linkToArticle ? notePath : ''}#section-${currentStep.section}`;

  useEffect(() => {
    if (!figure.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      setState((previous) => ({
        ...previous,
        step: Math.min(previous.step + 1, lastStep),
        playing: previous.step + 1 < lastStep,
      }));
    }, 4400);
    return () => window.clearTimeout(timeout);
  }, [playing, state.step, state.insufficient, lastStep]);

  function selectStep(step: number) {
    setState((previous) => ({ ...previous, step, playing: false }));
  }

  function togglePlayback() {
    setState((previous) => ({
      ...previous,
      step: previous.step === lastStep ? 0 : previous.step,
      playing: previous.step === lastStep || !previous.playing,
    }));
  }

  return (
    <figure
      ref={figure}
      id={`method-${diagram.slug}`}
      className="method-diagram"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-caption`}
      data-playing={playing}
      data-review={needsReview || undefined}
    >
      <header className="method-heading">
        <div className="method-eyebrow">
          <span>{copy.figure}</span>
          <span>{copy.example}</span>
        </div>
        <h3 id={`${id}-title`}>{diagram.title[locale]}</h3>
        <p>{diagram.description[locale]}</p>
      </header>

      {diagram.evidenceBranch && (
        <fieldset className="method-scenario" aria-label={copy.scenario}>
          <span>{copy.scenario}</span>
          {[false, true].map((insufficient) => (
            <button
              type="button"
              key={String(insufficient)}
              aria-pressed={state.insufficient === insufficient}
              disabled={!hydrated}
              onClick={() =>
                setState({ step: 3, playing: false, insufficient })
              }
            >
              {insufficient ? copy.missing : copy.ready}
            </button>
          ))}
        </fieldset>
      )}

      <div className="method-workspace">
        <div className="method-map">
          <ol className="method-nodes" aria-label={copy.select}>
            {diagram.steps.map((step, index) => {
              const active = state.step === index;
              const passed = state.step > index;
              return (
                <li
                  key={step.section + index}
                  data-active={active}
                  data-passed={passed}
                >
                  <button
                    type="button"
                    className="method-node"
                    aria-pressed={active}
                    aria-controls={`${id}-detail`}
                    disabled={!hydrated}
                    onClick={() => selectStep(index)}
                  >
                    <span className="method-node-mark" aria-hidden="true">
                      {passed ? (
                        <Check size={20} />
                      ) : (
                        String(index + 1).padStart(2, '0')
                      )}
                    </span>
                    <span className="method-node-label">
                      {needsReview && index === lastStep
                        ? ragReviewStep.label[locale]
                        : step.label[locale]}
                    </span>
                  </button>
                  {index < lastStep && (
                    <span className="method-connector" aria-hidden="true">
                      <ArrowRight size={12} />
                      <i />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          {diagram.evidenceBranch && (
            <div className="method-branch" aria-label={copy.outcome}>
              <span className="method-branch-label">{copy.outcome}</span>
              <span data-selected={!needsReview}>
                <span aria-hidden="true">{needsReview ? '—' : '↳'}</span>{' '}
                {copy.answer}
              </span>
              <span data-selected={!!needsReview}>
                <span aria-hidden="true">{needsReview ? '↳' : '—'}</span>{' '}
                {copy.review}
              </span>
              {needsReview && <strong>{copy.blocked}</strong>}
            </div>
          )}

          {diagram.feedback && (
            <div className="method-feedback">
              <CornerDownLeft size={17} aria-hidden="true" />
              <span>{diagram.feedback[locale]}</span>
            </div>
          )}
        </div>

        <div
          className="method-detail"
          id={`${id}-detail`}
          aria-live={playing ? 'off' : 'polite'}
          aria-atomic="true"
        >
          <div
            className="method-detail-copy"
            key={`${state.step}-${state.insufficient}`}
          >
            <span className="method-detail-step">
              {copy.step} {String(state.step + 1).padStart(2, '0')} /{' '}
              {String(diagram.steps.length).padStart(2, '0')}
            </span>
            <h4>{currentStep.title[locale]}</h4>
            <p>{currentStep.detail[locale]}</p>
            <div className="method-evidence">
              <span>{copy.evidence}</span>
              <p>{currentStep.evidence[locale]}</p>
            </div>
            <a href={sectionHref}>
              {copy.source} <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="method-controls">
        <span className="method-playback-state">
          <i aria-hidden="true" />
          {reducedMotion
            ? copy.reduce
            : playing
              ? copy.progress
              : state.step === lastStep
                ? copy.finish
                : copy.manual}
        </span>
        <div className="method-control-buttons">
          <button
            type="button"
            disabled={!hydrated || state.step === 0}
            onClick={() => selectStep(state.step - 1)}
            aria-label={copy.previous}
          >
            <ArrowRight
              className="method-previous"
              size={15}
              aria-hidden="true"
            />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={togglePlayback}
              disabled={!hydrated}
              className="method-play"
            >
              {state.step === lastStep ? (
                <RotateCcw size={14} aria-hidden="true" />
              ) : state.playing ? (
                <Pause size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
              {state.step === lastStep
                ? copy.replay
                : state.playing
                  ? copy.pause
                  : copy.play}
            </button>
          )}
          <button
            type="button"
            disabled={!hydrated || state.step === lastStep}
            onClick={() => selectStep(state.step + 1)}
            aria-label={copy.next}
          >
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <figcaption id={`${id}-caption`}>{copy.caption}</figcaption>
      <noscript>
        <p>{copy.noScript}</p>
      </noscript>
    </figure>
  );
}

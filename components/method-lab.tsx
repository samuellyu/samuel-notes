'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { MethodDiagramPlayer } from '@/components/method-diagram';
import { methodDiagrams, type DiagramLocale } from '@/lib/method-diagrams';

export function MethodLab({ locale }: { locale: DiagramLocale }) {
  const [selected, setSelected] = useState(0);
  const diagram = methodDiagrams[selected];
  const zh = locale === 'zh';

  return (
    <section
      className="method-lab"
      id="framework"
      aria-labelledby="method-lab-title"
    >
      <div className="method-lab-inner">
        <header className="method-lab-header">
          <div>
            <p className="micro-heading">
              {zh ? '方法实验室' : 'The method lab'}
            </p>
            <h2 id="method-lab-title">
              {zh ? '跟着图解做一次判断' : 'Work through a decision'}
            </h2>
          </div>
          <p>
            {zh
              ? '选一个步骤，看看需要查什么。在「AI 与证据」里，试着切换到「证据不足」，看看问题接下来会交给谁。'
              : 'Pick a step to see what to check. In “AI & evidence”, switch to “Evidence insufficient” to see who takes the question next.'}
          </p>
        </header>
        <fieldset
          className="method-topics"
          aria-label={zh ? '选择图解主题' : 'Choose a diagram topic'}
        >
          {methodDiagrams.slice(0, 3).map((item, index) => (
            <button
              type="button"
              key={item.slug}
              aria-pressed={selected === index}
              aria-controls="method-lab-canvas"
              onClick={() => setSelected(index)}
            >
              <span aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.topic[locale]}
            </button>
          ))}
        </fieldset>
        <div id="method-lab-canvas">
          <MethodDiagramPlayer
            key={diagram.slug}
            diagram={diagram}
            locale={locale}
            linkToArticle
          />
        </div>
        <a
          className="method-lab-link"
          href={`${zh ? '/zh' : ''}/notes/${diagram.slug}`}
        >
          <span>
            {zh ? '继续阅读这篇方法笔记' : 'Read the full field note'}
          </span>
          <strong>{diagram.topic[locale]}</strong>
          <ArrowUpRight size={21} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

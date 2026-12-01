import React from 'react';

const Founder = ({ founder }) => (
  <article className="pt-10 border-t border-white/5">
    <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-6">
      <div className="w-28 h-28 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden border border-white/10 shadow-2xl bg-surface-container">
        <img
          src={founder.photo}
          alt={`Ar. ${founder.name}`}
          width="128"
          height="128"
          loading="lazy"
          className="w-full h-full object-cover md:grayscale md:opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        />
      </div>
      <div>
        <h3 className="font-display-lg text-3xl md:text-4xl text-on-surface tracking-wide font-light mb-2">
          {founder.name}
        </h3>
        <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary block font-semibold">
          {founder.role}
        </span>
      </div>
    </div>
    <p className="font-body-md text-base text-on-surface-variant font-light leading-relaxed mb-6">{founder.bio}</p>
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {founder.facts.map((fact) => (
        <div key={fact.label}>
          <dt className="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary/80 mb-2">{fact.label}</dt>
          <dd className="text-sm text-on-surface-variant font-light leading-relaxed">{fact.text}</dd>
        </div>
      ))}
    </dl>
    {founder.tools && (
      <div className="mt-6">
        <span className="font-label-sm text-xs uppercase tracking-[0.25em] text-secondary/70 block mb-3">
          {founder.toolsLabel}
        </span>
        <ul className="flex flex-wrap gap-2">
          {founder.tools.map((tool) => (
            <li
              key={tool}
              className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-sm bg-surface-container border border-white/5 text-on-surface-variant/80 font-mono"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    )}
  </article>
);

/** The text side of one story step. */
const Chapter = ({ step, number, onAction }) => (
  <div className="story-step-body w-full max-w-xl mx-auto lg:mx-0">
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-secondary/80 mb-8">
      <span>{String(number).padStart(2, '0')}</span>
      <span className="w-8 h-px bg-secondary/40" aria-hidden="true" />
      <span>
        {step.stage} — {step.theme}
      </span>
    </p>

    {step.eyebrow && (
      <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary block mb-5">{step.eyebrow}</span>
    )}

    <h2
      id={`${step.id}-title`}
      className={`font-headline-lg text-3xl md:text-4xl xl:text-5xl leading-[1.2] md:leading-[1.2] xl:leading-[1.15] text-on-surface font-light mb-8 ${
        step.titleItalic ? 'italic' : ''
      }`}
    >
      {step.title}
    </h2>

    {step.quoteBy && (
      <p className="text-xs uppercase tracking-[0.3em] text-secondary font-semibold mb-10">{step.quoteBy}</p>
    )}

    {step.paragraphs?.map((paragraph) => (
      <p key={paragraph} className="font-body-lg text-base md:text-lg text-on-surface-variant leading-relaxed font-light mb-8">
        {paragraph}
      </p>
    ))}

    {step.features && (
      <div className="space-y-8 mb-10">
        {step.features.map((feature) => (
          <div key={feature.title} className="pl-6 border-l border-secondary/30">
            <h3 className="text-xl md:text-2xl text-on-surface font-light mb-3">{feature.title}</h3>
            <p className="text-sm text-on-surface-variant font-light leading-relaxed">{feature.text}</p>
          </div>
        ))}
      </div>
    )}

    {step.services && (
      <ol className="mb-10">
        {step.services.map((service, index) => (
          <li key={service.title} className="flex gap-6 py-6 border-t border-white/5">
            <span className="font-mono text-xs text-secondary/70 pt-1.5">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-xl font-medium text-on-surface mb-2">{service.title}</h3>
              <p className="text-sm text-on-surface-variant font-light leading-relaxed">{service.text}</p>
            </div>
          </li>
        ))}
      </ol>
    )}

    {step.image && (
      <div className="group overflow-hidden rounded-sm border border-white/5 bg-surface-container mb-10">
        <img
          src={step.image.src}
          alt={step.image.alt}
          loading="lazy"
          className="w-full h-64 md:h-96 object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-[10000ms] ease-linear group-hover:scale-110"
        />
      </div>
    )}

    {step.founders && (
      <div className="space-y-10">
        {step.founders.map((founder) => (
          <Founder key={founder.name} founder={founder} />
        ))}
      </div>
    )}

    {step.action && (
      <button
        type="button"
        onClick={onAction}
        className="px-8 py-3.5 border border-secondary/50 text-xs uppercase tracking-widest text-secondary hover:bg-secondary hover:text-surface transition-colors rounded-sm"
      >
        {step.action}
      </button>
    )}
  </div>
);

export default Chapter;

import { useState, type FormEvent } from 'react';
import { formEndpoint, links, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Icon } from './Icons';
import { Section } from './Section';
import { SocialLinks } from './SocialLinks';

type Status = 'idle' | 'sending' | 'ok' | 'fail';

/**
 * The form only appears when a message can actually reach Mohanad:
 * a form service (`formEndpoint`) or, as a fallback, an email address for mailto.
 */
export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const canSend = Boolean(formEndpoint || links.email);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto button still works */
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No form service yet: open the visitor's email app, addressed to Mohanad.
    if (!formEndpoint) {
      const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`;
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent('Portfolio message')}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('ok');
    } catch {
      setStatus('fail');
    }
  }

  const field =
    'mt-1 block w-full min-h-12 rounded-lg border border-line bg-surface px-4 py-3 text-base focus:border-accent';
  const btn = 'inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition hover:-translate-y-0.5';

  return (
    <Section id="contact" index="05" title={t(ui.contactTitle)}>
      <div className={`grid gap-12 ${canSend ? 'md:grid-cols-2' : ''}`}>
        <div>
          <p className="text-xl">{t(ui.contactLine)}</p>

          {links.email && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${links.email}`} className={`${btn} bg-accent text-on-accent`}>
                <Icon name="email" /> {t(ui.sendEmail)}
              </a>
              <button type="button" onClick={copyEmail} className={`${btn} border border-line hover:border-accent`}>
                <Icon name="copy" /> {copied ? t(ui.copied) : t(ui.copyEmail)}
              </button>
              <span role="status" className="sr-only">
                {copied ? t(ui.copied) : ''}
              </span>
            </div>
          )}

          {!canSend && links.linkedin && (
            <div className="mt-6">
              <p className="text-muted">{t(ui.noFormLine)}</p>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} mt-4 bg-accent text-on-accent`}
              >
                <Icon name="linkedin" /> {t(ui.messageLinkedIn)}
              </a>
            </div>
          )}

          <SocialLinks className="mt-8" />
        </div>

        {canSend && (
          <form onSubmit={onSubmit} className="space-y-5">
            <label className="block font-medium">
              {t(ui.form.name)}
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block font-medium">
              {t(ui.form.email)}
              <input name="email" type="email" required autoComplete="email" dir="ltr" className={field} />
            </label>
            <label className="block font-medium">
              {t(ui.form.message)}
              <textarea name="message" required rows={5} className={field} />
            </label>
            {/* Spam trap for Formspree: humans never see or fill it */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex min-h-12 items-center rounded-full bg-fg px-7 font-semibold text-bg transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === 'sending' ? t(ui.form.sending) : t(ui.form.send)}
            </button>
            <p role="status" className={status === 'fail' ? 'text-accent' : 'text-muted'}>
              {status === 'ok' && t(ui.form.ok)}
              {status === 'fail' && t(ui.form.fail)}
            </p>
          </form>
        )}
      </div>
    </Section>
  );
}

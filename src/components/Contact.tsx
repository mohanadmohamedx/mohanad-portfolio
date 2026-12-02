import { useState, type FormEvent } from 'react';
import { formEndpoint, links, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Icon } from './Icons';
import { Section } from './Section';
import { SocialLinks } from './SocialLinks';

type Status = 'idle' | 'sending' | 'ok' | 'fail';

export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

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

    // No form service configured yet: fall back to the visitor's email app.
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
    'mt-1 block w-full rounded-lg border border-line bg-surface px-4 py-3 text-base outline-offset-2 focus:border-accent';

  return (
    <Section id="contact" title={t(ui.contactTitle)}>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-xl">{t(ui.contactLine)}</p>
          {links.email && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${links.email}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-on-accent"
              >
                <Icon name="email" /> {t(ui.sendEmail)}
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 font-semibold hover:border-accent"
              >
                <Icon name="copy" /> {copied ? t(ui.copied) : t(ui.copyEmail)}
              </button>
              <span role="status" className="sr-only">
                {copied ? t(ui.copied) : ''}
              </span>
            </div>
          )}
          <SocialLinks className="mt-8" />
        </div>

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
          <button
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
      </div>
    </Section>
  );
}

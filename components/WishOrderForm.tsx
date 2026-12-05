import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../types';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface WishOrderFormProps {
  language: Language;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '285426d2-ae06-4ea9-b660-5c830bb84e98';

export const WishOrderForm: React.FC<WishOrderFormProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedbackText, setFeedbackText] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (botcheck) {
      return;
    }

    const trimmed = message.trim();
    if (trimmed.length < 2) {
      setStatus('error');
      setFeedbackText(t.wishFormValidation);
      return;
    }

    setStatus('submitting');
    setFeedbackText('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'ScenToU - طلب عطر جديد',
          from_name: 'ScenToU',
          message: trimmed,
          botcheck: false,
        }),
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean } | null;

      if (!response.ok || !data?.success) {
        setStatus('error');
        setFeedbackText(t.wishFormError);
        return;
      }

      setStatus('success');
      setFeedbackText(t.wishFormSuccess);
      setMessage('');
    } catch {
      setStatus('error');
      setFeedbackText(t.wishFormError);
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <div className="w-full max-w-3xl mx-auto p-8 md:p-10 bg-white dark:bg-deep-800 border border-gray-200 dark:border-gray-800 shadow-lg">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="space-y-4">
          <label
            htmlFor="wish-order-message"
            className="block text-center space-y-2 cursor-pointer"
          >
            <span className="block font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
              {t.wishFormLabel}
            </span>
            <span className="block text-sm md:text-base font-medium text-gold-700 dark:text-gold-300 leading-relaxed">
              {t.wishFormLabelNote}
            </span>
          </label>
          <div className="w-20 h-0.5 bg-gold-500 mx-auto" />
        </div>

        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <textarea
          id="wish-order-message"
          name="message"
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== 'idle' && status !== 'submitting') {
              setStatus('idle');
              setFeedbackText('');
            }
          }}
          placeholder={t.wishFormPlaceholder}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          disabled={isSubmitting}
          required
          className="w-full p-4 bg-gray-50 dark:bg-deep-900 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:border-transparent resize-y min-h-[120px] transition-colors"
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div aria-live="polite" role="status" className="min-h-[24px] flex items-center">
            {status === 'success' && (
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 size={18} className="shrink-0" />
                <span>{feedbackText}</span>
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-sm font-medium text-rose-700 dark:text-rose-400">
                <AlertCircle size={18} className="shrink-0" />
                <span>{feedbackText}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !message.trim()}
            className="w-full sm:w-auto px-8 py-3 bg-gold-500 hover:bg-gold-700 text-deep-900 hover:text-white font-bold uppercase tracking-widest transition-colors duration-200 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-deep-800"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>{t.wishFormSending}</span>
              </>
            ) : (
              <>
                <span>{t.wishFormSubmit}</span>
                <Send size={18} className={language === 'ar' ? 'rotate-180' : ''} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

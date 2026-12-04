import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FormField from '../components/FormField';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/takar@sga.pucminas.br';

export default function Contato() {
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name =
        lang === 'pt'
          ? 'Informe seu nome (pelo menos 2 caracteres).'
          : 'Please enter your name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      nextErrors.email =
        lang === 'pt' ? 'Digite um endereço de e-mail válido.' : 'Please enter a valid email address.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        lang === 'pt'
          ? 'Escreva uma mensagem um pouco mais detalhada (mínimo de 10 caracteres).'
          : 'Please write a slightly more detailed message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {lang === 'pt' ? 'Contato' : 'Contact'}
        </h1>
        <p className="text-gray-400 max-w-2xl">
          {lang === 'pt'
            ? 'Quer trocar ideia sobre desenvolvimento web, projetos acadêmicos, oportunidades ou colaborações criativas? Envie uma mensagem por aqui.'
            : 'Want to chat about web development, academic projects, opportunities, or creative collaborations? Send a message here.'}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-stage-surface border border-stage-border space-y-3">
          <h2 className="text-lg font-bold text-white mb-4">
            {lang === 'pt' ? 'Canais Diretos' : 'Direct Channels'}
          </h2>

          <a
            href="mailto:takar@sga.pucminas.br"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stage-bg border border-stage-border text-sm font-medium text-gray-200 hover:text-pride-mint hover:border-pride-mint/60 transition-all"
          >
            <Mail className="w-4 h-4 text-pride-mint shrink-0" />
            <span className="truncate">takar@sga.pucminas.br</span>
          </a>

          <a
            href="https://github.com/TulioFurst"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stage-bg border border-stage-border text-sm font-medium text-gray-200 hover:text-pride-mint hover:border-pride-mint/60 transition-all"
          >
            <svg
              className="w-4 h-4 text-pride-mint fill-current shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stage-bg border border-stage-border text-sm font-medium text-gray-200 hover:text-pride-mint hover:border-pride-mint/60 transition-all"
          >
            <svg
              className="w-4 h-4 text-pride-mint fill-current shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.67H5.67V18.33H8.34V10.67ZM7 6.5A1.58 1.58 0 1 0 7 9.66A1.58 1.58 0 0 0 7 6.5ZM18.33 13.85C18.33 11.58 16.92 10.42 15.16 10.42C13.78 10.42 13.04 11.18 12.69 11.74V10.67H10.12C10.15 11.39 10.12 18.33 10.12 18.33H12.69V14.05C12.69 13.82 12.71 13.59 12.78 13.43C12.96 12.98 13.38 12.52 14.09 12.52C15.01 12.52 15.66 13.22 15.66 14.25V18.33H18.33V13.85Z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 rounded-2xl bg-stage-surface border border-stage-border space-y-5"
        >
          <FormField
            label={lang === 'pt' ? 'Seu nome' : 'Your name'}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={lang === 'pt' ? 'Como posso te chamar?' : 'How should I call you?'}
            error={errors.name}
          />

          <FormField
  label={lang === 'pt' ? 'Seu e-mail' : 'Your email'}
  name="email"
  type="email"
  value={formData.email}
  onChange={handleChange}
  placeholder={lang === 'pt' ? 'voce@exemplo.com' : 'you@example.com'}
  error={errors.email}
/>

          <FormField
            label={lang === 'pt' ? 'Mensagem' : 'Message'}
            name="message"
            as="textarea"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder={
              lang === 'pt' ? 'Escreva sua mensagem aqui...' : 'Write your message here...'
            }
            error={errors.message}
          />

          {status === 'success' && (
            <div className="flex items-center gap-2 p-3.5 rounded-xl bg-pride-emerald/15 border border-pride-mint/40 text-sm text-pride-ice">
              <CheckCircle2 className="w-4 h-4 text-pride-mint shrink-0" />
              <span>
                {lang === 'pt'
                  ? 'Mensagem enviada com sucesso! Obrigado pelo contato.'
                  : 'Message sent successfully! Thanks for reaching out.'}
              </span>
            </div>
          )}

          {status === 'error' && (
            <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-sm text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>
                {lang === 'pt'
                  ? 'Não foi possível enviar agora. Tente novamente em instantes.'
                  : 'Could not send right now. Please try again in a moment.'}
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-pride-emerald to-pride-mint hover:opacity-90 disabled:opacity-60 text-stage-bg font-bold transition-all"
          >
            <Send className="w-4 h-4" />
            <span>
              {status === 'submitting'
                ? lang === 'pt'
                  ? 'Enviando...'
                  : 'Sending...'
                : lang === 'pt'
                  ? 'Enviar Mensagem'
                  : 'Send Message'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
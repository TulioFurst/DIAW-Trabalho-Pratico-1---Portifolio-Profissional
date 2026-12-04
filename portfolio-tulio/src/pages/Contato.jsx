import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FormField from '../components/FormField';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/takar@sga.pucminas.br';

export default function Contato() {
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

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
        lang === 'pt' ? 'Informe seu nome (pelo menos 2 caracteres).' : 'Please enter your name (at least 2 characters).';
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
        <div className="lg:col-span-5 p-6 rounded-2xl bg-stage-surface border border-stage-border space-y-5">
          <h2 className="text-lg font-bold text-white">
            {lang === 'pt' ? 'Canais Diretos' : 'Direct Channels'}
          </h2>

          <a
            href="mailto:takar@sga.pucminas.br"
            className="flex items-center gap-3 text-sm text-gray-300 hover:text-pride-mint transition-colors"
          >
            <Mail className="w-4 h-4 text-pride-mint" />
            <span>takar@sga.pucminas.br</span>
          </a>

          <div className="flex items-center gap-4 pt-2 border-t border-stage-border">
            <a
              href="https://github.com/TulioFurst"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-pride-mint transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-pride-mint transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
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
            placeholder="voce@exemplo.com"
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
'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { contactSchema } from '@/lib/validations';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { FormAlert } from './ui/FormAlert';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('contact');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    setErrors({});

    const parsed = contactSchema.safeParse({ name, email, subject, message });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [key, val] of Object.entries(
        parsed.error.flatten().fieldErrors
      )) {
        if (val?.[0]) fieldErrors[key] = val[0];
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Could not send message.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message || 'Query sent successfully!',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status && <FormAlert type={status.type} message={status.message} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="contact-name"
          label={t('name')}
          placeholder={t('name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          required
        />
        <Input
          id="contact-email"
          label={t('email')}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
      </div>

      <Input
        id="contact-subject"
        label={t('subject')}
        placeholder={t('subject')}
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        error={errors.subject}
        required
      />

      <Textarea
        id="contact-message"
        label={t('message')}
        rows={5}
        placeholder={t('messagePlaceholder')}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        error={errors.message}
        required
      />

      <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
        {t('submit')}
      </Button>
    </form>
  );
}

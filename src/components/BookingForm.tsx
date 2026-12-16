'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { bookingSchema } from '@/lib/validations';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { FormAlert } from './ui/FormAlert';

export function BookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [minDateTime, setMinDateTime] = useState('');
  const [people, setPeople] = useState('2');
  const [specialRequest, setSpecialRequest] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('booking');

  useEffect(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    queueMicrotask(() => setMinDateTime(now.toISOString().slice(0, 16)));
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    setErrors({});

    const parsed = bookingSchema.safeParse({
      name,
      phone,
      email,
      dateTime,
      people: Number(people),
      specialRequest,
    });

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
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Could not complete booking.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message || 'Table booking confirmed!',
      });
      setName('');
      setPhone('');
      setEmail('');
      setDateTime('');
      setPeople('2');
      setSpecialRequest('');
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
          id="booking-name"
          label={t('name')}
          placeholder={t('name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          required
        />
        <Input
          id="booking-phone"
          label={t('phone')}
          type="tel"
          placeholder="+81 6-6484-0480"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="booking-email"
          label={t('email')}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
        <Input
          id="booking-datetime"
          label={t('dateTime')}
          type="datetime-local"
          min={minDateTime}
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          error={errors.dateTime}
          required
        />
      </div>

      <Select
        id="booking-people"
        label={t('people')}
        value={people}
        onChange={(e) => setPeople(e.target.value)}
        error={errors.people}
      >
        {Array.from({ length: 10 }, (_, idx) => idx + 1).map((num) => (
          <option key={num} value={num}>
            {num} {num === 1 ? t('person') : t('peoplePlural')}
          </option>
        ))}
      </Select>

      <div>
        <Textarea
          id="booking-request"
          label={t('specialRequest')}
          rows={3}
          maxLength={300}
          placeholder={t('specialPlaceholder')}
          value={specialRequest}
          onChange={(e) => setSpecialRequest(e.target.value)}
          error={errors.specialRequest}
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {specialRequest.length}/300
        </p>
      </div>

      <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
        {t('submit')}
      </Button>
    </form>
  );
}

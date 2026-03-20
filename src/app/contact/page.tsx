'use client';

import { useState } from 'react';

import { useTranslations } from '@/components/providers/locale-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  const { t, tList } = useTranslations();
  const topics = tList('contact.topics');
  const budgets = tList('contact.budgets');

  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>('');

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((x) => x !== topic)
        : [...prev, topic],
    );
  };

  const selectBudget = (budget: string) => {
    setSelectedBudget(budget);
  };

  return (
    <section className="hero-padding container grid max-w-full gap-12 px-4 sm:px-6 md:grid-cols-2">
      <h1 className="text-4xl">{t('contact.title')}</h1>

      <div className="space-y-10">
        <div className="flex flex-col gap-4">
          <Label className="text-base">{t('contact.helpLabel')}</Label>
          <div className="flex flex-wrap gap-3">
            {topics.map((topic) => (
              <Button
                key={topic}
                variant="outline"
                type="button"
                onClick={() => toggleTopic(topic)}
                className={cn(
                  'rounded-full transition-colors',
                  selectedTopics.includes(topic)
                    ? 'border-foreground'
                    : 'border-border hover:border-foreground/50',
                )}
              >
                {topic}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Label className="text-base">{t('contact.budgetLabel')}</Label>
          <div className="flex flex-wrap gap-3">
            {budgets.map((budget) => (
              <Button
                key={budget}
                variant="outline"
                type="button"
                onClick={() => selectBudget(budget)}
                className={cn(
                  'rounded-full transition-colors',
                  selectedBudget === budget
                    ? 'border-foreground'
                    : 'border-border hover:border-foreground/50',
                )}
              >
                {budget}
              </Button>
            ))}
          </div>
        </div>

        <form className="space-y-4">
          <Input type="text" placeholder={t('contact.namePh')} />

          <Input type="email" placeholder={t('contact.emailPh')} />

          <Input type="text" placeholder={t('contact.companyPh')} />

          <Textarea
            placeholder={t('contact.messagePh')}
            className="resize-none"
          />

          <Button type="submit" size="lg" className="mt-6">
            {t('contact.submit')}
          </Button>
        </form>
      </div>
    </section>
  );
}

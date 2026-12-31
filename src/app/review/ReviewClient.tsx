'use client'

import { useState } from 'react'
import PageHeader from '@/components/layouts/PageHeader'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { text } from '@/lib/content/helpers'
import type { PatientReview, ReviewContent } from '@/lib/types'

function Stars({ rating }: { rating: number }) {
  return <span role="img" aria-label={`${rating}/5`} style={{ color: 'var(--link)' }}>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
}

export default function ReviewClient() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const review = content?.review as ReviewContent | null | undefined
  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  if (!review?.isVisible) return <><PageHeader title={t.nav.reviews} /><div className="wrap page-body"><p>{t.common.unavailable}</p></div></>

  const approved = (Array.isArray(review.reviews) ? review.reviews as PatientReview[] : []).filter(item => item.status === 'approved')
  const email = content?.site.contact?.email

  function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email) { setSubmitted(true); return }
    const form = new FormData(event.currentTarget)
    const message = [
      `Name: ${form.get('name') || 'Anonymous'}`,
      `Rating: ${rating}/5`,
      `Service: ${form.get('service') || 'Not specified'}`,
      `Contact: ${form.get('contact') || 'Not provided'}`,
      '',
      String(form.get('message') || ''),
    ].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Patient review submission')}&body=${encodeURIComponent(message)}`
  }

  return <>
    <PageHeader title={text(review, 'heading')} intro={text(review, 'intro')} />
    <div className="wrap page-body two-col">
      <section aria-labelledby="reviews-title">
        <h2 id="reviews-title">{approved.length ? text(review, 'reviewsLabel') : text(review, 'emptyHeading')}</h2>
        {approved.length ? approved.map(item => <article key={`${item.name}-${item.date}`} className="border-b py-5" style={{ borderColor: 'var(--line)' }}>
          <Stars rating={item.rating} />
          <p className="my-2">{item.review}</p>
          <p className="subtle"><strong>{item.name}</strong>, {item.date}{item.service && `, ${item.service}`}</p>
        </article>) : <p className="mt-3">{text(review, 'emptyText')}</p>}
      </section>
      <section aria-labelledby="form-title">
        <h2 id="form-title">{text(review, 'formHeading')}</h2>
        <p className="mt-3">{text(review, 'moderationNote')}</p>
        {submitted ? <p className="mt-5" role="status">{text(review, 'fallbackSubmissionNote')}</p> : <form onSubmit={submitReview} className="mt-5 grid gap-5">
          <fieldset><legend className="field">{text(review, 'ratingLabel')}</legend><div className="flex">
            {[1, 2, 3, 4, 5].map(value => <button key={value} type="button" aria-label={`${value}/5`} aria-pressed={value === rating} onClick={() => setRating(value)}
              className="h-11 w-11 text-3xl leading-none" style={{ color: 'var(--link)' }}>{value <= rating ? '★' : '☆'}</button>)}
          </div></fieldset>
          <label className="field">{text(review, 'nameLabel')}<input name="name" placeholder={text(review, 'namePlaceholder')} /></label>
          <label className="field">{text(review, 'serviceLabel')}<select name="service"><option value="">{text(review, 'serviceOptional')}</option>
            {content?.servicesList.map(service => <option key={service.id}>{service.title}</option>)}</select></label>
          <label className="field">{text(review, 'contactLabel')}<input name="contact" /></label>
          <label className="field">{text(review, 'messageLabel')}<textarea name="message" required rows={5} /></label>
          <div><button type="submit" disabled={rating === 0} className="btn">{text(review, 'submitLabel')}</button>
            <p className="subtle mt-3 text-base">{text(review, 'privacyNote')}</p></div>
        </form>}
      </section>
    </div>
  </>
}

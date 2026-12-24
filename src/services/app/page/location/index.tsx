'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'
import { PageTitle, Photo, bigButton, container } from '@/services/app/_components'
import { useFirm } from '@/services/app/state/firm'

export default function Location() {
  const firm = useFirm((state) => ({ info: state.info.suspend() }))
  if (!firm.info.data) return null
  const { location, contact } = firm.info.data
  return (
    <>
      <PageTitle title="오시는 길">
        <p className="mt-4 text-title-md font-normal text-soft-foreground">{location.address}</p>
      </PageTitle>
      <section className={cn(container, 'pb-24')}>
        <Photo image={location.map} alt="사무소까지 오는 약도" sizes="(min-width: 1360px) 1280px, 100vw" eager className="aspect-[11/10] w-full object-right sm:aspect-[8/5]" />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className={bigButton}><a href={`tel:${contact.phone}`}>{contact.phone}</a></Button>
          {location.mapUrl ? (
            <Button asChild variant="outline" className={cn(bigButton, 'bg-card')}>
              <Link href={location.mapUrl} target="_blank" rel="noreferrer">지도 앱에서 열기</Link>
            </Button>
          ) : null}
        </div>
        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <dl>
            {[...(contact.hours ? [{ title: '여는 시간', text: contact.hours }] : []), ...location.guides].map((guide, index) => (
              <div key={index} className="grid gap-x-6 gap-y-1 border-t border-border py-5 first:border-foreground sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                <dt className="font-serif text-title-md font-medium text-primary">{guide.title}</dt>
                <dd className="text-body leading-relaxed text-pretty text-soft-foreground">{guide.text}</dd>
              </div>
            ))}
          </dl>
          <Photo image={location.image} alt="사무소가 있는 건물" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] w-full self-start" />
        </div>
      </section>
    </>
  )
}

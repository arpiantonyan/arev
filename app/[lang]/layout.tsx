import { Footer } from '@/components/Footer'
import { SiteHeader } from '@/components/SiteHeader'
import { isLang } from '@/lib/i18n'
import { notFound } from 'next/navigation'

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: string }
}) {
  if (!isLang(params.lang)) notFound()
  return (
    <>
      <SiteHeader lang={params.lang} />
      {children}
      <Footer lang={params.lang} />
    </>
  )
}

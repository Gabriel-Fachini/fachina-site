import { StrictMode, type ComponentProps } from 'react'
import { createRoot } from 'react-dom/client'
import { LegalPage } from './LegalPage'

export function mountLegalPage(props: ComponentProps<typeof LegalPage>) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <LegalPage {...props} />
    </StrictMode>,
  )
}

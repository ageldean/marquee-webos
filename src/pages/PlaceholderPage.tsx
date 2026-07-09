import { useNavigate } from 'react-router-dom'
import { FocusableButton } from '../components/FocusableButton'
import { FocusContainer } from '../components/FocusContainer'

interface PlaceholderPageProps {
  description: string
  title: string
}

export function PlaceholderPage({
  description,
  title,
}: PlaceholderPageProps) {
  const navigate = useNavigate()

  return (
    <section className="placeholder-page">
      <p className="placeholder-page__eyebrow">Marquee</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <FocusContainer className="placeholder-page__actions">
        <FocusableButton onClick={() => navigate('/')}>
          Back to home
        </FocusableButton>
      </FocusContainer>
    </section>
  )
}

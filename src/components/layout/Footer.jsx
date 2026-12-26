import { ArrowUp } from 'lucide-react'
import { usePreferences } from '../../contexts/Preferences'
import { profile } from '../../data/profile'
import Monogram from '../../assets/icons/Monogram'

export default function Footer() {
  const { t } = usePreferences()
  return (
    <footer className="shell flex items-center">
      <Monogram />
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a className="ml-auto flex items-center gap-2" href="#inicio">
        {t.back}
        <ArrowUp size={16} />
      </a>
    </footer>
  )
}

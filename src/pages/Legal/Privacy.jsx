import LegalPage from './LegalPage'
import { legal } from '../../data/company'

export default function Privacy() {
  return <LegalPage document={legal.privacy} />
}

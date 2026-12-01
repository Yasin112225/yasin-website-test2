import LegalPage from './LegalPage'
import { legal } from '../../data/company'

export default function Terms() {
  return <LegalPage document={legal.terms} />
}

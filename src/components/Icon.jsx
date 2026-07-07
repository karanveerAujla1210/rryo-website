import * as Icons from 'lucide-react';
import { HelpCircle } from 'lucide-react';

export default function Icon({ name, ...rest }) {
  const Cmp = Icons[name] || HelpCircle;
  return <Cmp {...rest} />;
}

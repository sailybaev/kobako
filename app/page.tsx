import Shop from '@/components/Shop';
import { StoreProvider } from '@/lib/store';

export default function Page() {
  return <StoreProvider><Shop /></StoreProvider>;
}

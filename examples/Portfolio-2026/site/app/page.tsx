'use client';
import dynamic from 'next/dynamic';

const System = dynamic(() => import('@/components/System'), {
  ssr: false,
  loading: () => <div style={{ position: 'fixed', inset: 0, background: '#f0ebe1' }} />,
});

export default function Page() {
  return <System />;
}

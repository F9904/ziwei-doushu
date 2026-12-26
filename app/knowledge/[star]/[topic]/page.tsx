import Link from 'next/link';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ star: 'ziwei', topic: 'overview' }];
}

export default function KnowledgePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px', background: 'var(--bg-page)', color: 'var(--tx-2)' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>该知识库详情未包含在开源版本中</h1>
        <Link href="/knowledge" style={{ color: 'var(--ac)' }}>返回知识库</Link>
      </div>
    </main>
  );
}

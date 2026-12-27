'use client';

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <main
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <h1>خطای برنامه</h1>
          <p>این صفحه قابل نمایش نشد. لطفاً دوباره تلاش کنید.</p>
          <button type="button" onClick={retry}>
            تلاش مجدد
          </button>
          {process.env.NODE_ENV === 'development' ? (
            <pre style={{ maxWidth: '100%', overflow: 'auto' }}>{error.message}</pre>
          ) : null}
        </main>
      </body>
    </html>
  );
}

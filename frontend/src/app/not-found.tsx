import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-[100dvh] flex flex-col items-center justify-center px-4 font-sans"
      style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}
    >
      <div
        className="w-full max-w-md rounded-[14px] border p-8 space-y-5 text-center"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <span
          className="inline-block font-mono-tech text-xs font-semibold px-3 py-1 rounded-[6px]"
          style={{
            color: 'var(--accent-ink)',
            backgroundColor: 'var(--accent-tint)',
          }}
        >
          HTTP 404
        </span>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
          Trang không tồn tại
        </h1>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="precision-press inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[8px] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Course } from '@/lib/courses';

/** Vídeo vertical do curso, com player nativo. Só baixa quando a pessoa dá play. */
export default function VideoCurso({ video, onCta }: { video: NonNullable<Course['video']>; onCta: () => void }) {
  return (
    <section id="video" style={{ padding: '72px 20px', background: 'var(--bg-alt)' }}>
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
          gap: 40,
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
          <h2 style={{ margin: 0, font: "800 clamp(30px,3.8vw,42px)/1.1 'Barlow Condensed',sans-serif", textTransform: 'uppercase' }}>
            <span style={{ display: 'block', font: "700 13px 'Barlow',sans-serif", letterSpacing: '2.5px', color: 'var(--kicker)', marginBottom: 10 }}>
              Assista ao vídeo
            </span>
            {video.titulo}
          </h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: 'var(--text-body)' }}>{video.texto}</p>
          <button
            type="button"
            onClick={onCta}
            className="btn-yellow video-cta"
            style={{ background: '#FFB800', color: '#16181D', border: 'none', borderRadius: 10, padding: '16px 28px', font: "700 17px 'Barlow',sans-serif", cursor: 'pointer', minHeight: 48 }}
          >
            Quero me inscrever
          </button>
        </div>
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          src={video.src}
          aria-label={video.titulo}
          style={{ display: 'block', justifySelf: 'center', width: '100%', maxWidth: 340, aspectRatio: '480 / 848', background: '#000', borderRadius: 16, boxShadow: '0 20px 50px rgba(22,24,29,.25)' }}
        />
      </div>
    </section>
  );
}

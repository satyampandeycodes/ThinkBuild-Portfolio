import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { journeyChapters } from '../data/portfolioData';
import { supportsWebGL } from '../lib/globeAssets';

const GlobeScene = lazy(() => import('./GlobeScene'));
const DESKTOP_QUERY = '(min-width: 1024px)';
const MOBILE_QUERY = '(max-width: 767px)';

export default function Journey() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(
    () => window.matchMedia(DESKTOP_QUERY).matches
  );
  const [mobile, setMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [globeMounted, setGlobeMounted] = useState(false);
  const [webgl] = useState(supportsWebGL);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const phone = window.matchMedia(MOBILE_QUERY);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMedia = () => setDesktop(media.matches);
    const onPhone = () => setMobile(phone.matches);
    const onMotion = () => setReduced(motion.matches);
    media.addEventListener('change', onMedia);
    phone.addEventListener('change', onPhone);
    motion.addEventListener('change', onMotion);
    return () => {
      media.removeEventListener('change', onMedia);
      phone.removeEventListener('change', onPhone);
      motion.removeEventListener('change', onMotion);
    };
  }, []);

  // Mount the 3D scene only when the section is approaching the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !webgl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGlobeMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: mobile ? '900px 0px' : '500px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [webgl, mobile]);

  // Map native page scroll to chapters on desktop and phones. No hijacking.
  useEffect(() => {
    if (!desktop && !mobile) return undefined;

    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(0.9999, Math.max(0, -rect.top / scrollable));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      const next = Math.min(
        journeyChapters.length - 1,
        Math.floor(progress * journeyChapters.length)
      );
      setActive((previous) => (previous === next ? previous : next));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [desktop, mobile]);

  const select = (index) => {
    setActive(index);
    if (!desktop && !mobile) return;

    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const step = scrollable / journeyChapters.length;
    const target =
      window.scrollY + section.getBoundingClientRect().top + step * index + step * 0.5;
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  };

  const chapter = journeyChapters[active];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="journey section-dark"
      aria-labelledby="journey-title"
      style={{ '--chapters': journeyChapters.length }}
    >
      <div className="journey-stage">
        <div className="wrap journey-wrap">
          <header className="journey-head">
            <div>
              <p className="section-label mono">
                <span className="section-label-index">02</span>
                <span>Journey</span>
              </p>
              <h2 id="journey-title" className="journey-title">
                One city, <em>so far.</em>
              </h2>
            </div>
          </header>

          <div className="journey-body">
            <div className="journey-visual">
              <div className="globe-shell">
                <img
                  className="globe-poster"
                  src="/globe/globe-poster.webp"
                  alt=""
                  width="800"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
                {webgl && globeMounted ? (
                  <Suspense fallback={null}>
                    <GlobeScene activeStep={active} reducedMotion={reduced} />
                  </Suspense>
                ) : null}
                {webgl ? (
                  <p className="globe-hint mono">
                    {desktop ? (
                      <>
                        <span className="globe-hint-key">Drag</span> to rotate ·{' '}
                        <span className="globe-hint-key">Select</span> a chapter
                      </>
                    ) : mobile ? (
                      <>
                        <span className="globe-hint-key">Drag</span> to rotate ·{' '}
                        <span className="globe-hint-key">Scroll</span> for next chapter
                      </>
                    ) : (
                      <>
                        <span className="globe-hint-key">Tap</span> a chapter to move the atlas
                      </>
                    )}
                  </p>
                ) : null}
                {!webgl ? (
                  <p className="globe-note mono">
                    The interactive globe needs WebGL — the chapters still tell the story.
                  </p>
                ) : null}
              </div>
            </div>

            <article className="atlas-card" key={chapter.id}>
              <div className="atlas-card-top mono">
                <span>{chapter.kicker}</span>
                <span>
                  {chapter.index} / {String(journeyChapters.length).padStart(2, '0')}
                </span>
              </div>

              <p className="atlas-period mono">{chapter.period}</p>
              <h3 className="atlas-title">{chapter.title}</h3>
              <p className="atlas-sub">{chapter.subtitle}</p>

              <p className="atlas-place mono">
                <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
                {chapter.place}
              </p>

              <p className="atlas-desc">{chapter.description}</p>

              <ul className="atlas-highlights">
                {chapter.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="atlas-coords mono">
                {chapter.placed === false
                  ? 'Coordinates · not set'
                  : `${chapter.coordinates[0].toFixed(4)}° N · ${chapter.coordinates[1].toFixed(4)}° E`}
              </p>
            </article>

            <nav className="journey-rail" aria-label="Journey chapters">
              <div className="journey-progress" aria-hidden="true">
                <span ref={progressRef} />
              </div>
              <ol>
                {journeyChapters.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="journey-step"
                      aria-current={index === active ? 'step' : undefined}
                      onClick={() => select(index)}
                    >
                      <span className="journey-step-index mono">{item.index}</span>
                      <span className="journey-step-title">{item.title}</span>
                      {index === active ? (
                        <ArrowDown
                          className="journey-step-mark"
                          size={12}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

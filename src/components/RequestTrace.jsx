const layers = [
  { name: 'Client', tech: 'React · fetch', status: 'JSON' },
  { name: 'Controller', tech: '@RestController', status: 'DTO' },
  { name: 'Service', tech: '@Service · @Transactional', status: 'RULES' },
  { name: 'Repository', tech: 'JpaRepository · JPQL', status: 'SQL' },
  { name: 'Database', tech: 'MySQL · InnoDB', status: 'COMMIT' },
];

/**
 * Decorative request-lifecycle diagram — a visual metaphor for the backend
 * path, not live telemetry. Hidden from assistive technology.
 */
export default function RequestTrace() {
  return (
    <aside className="trace" aria-hidden="true">
      <div className="trace-head mono">
        <span>
          Request lifecycle <strong>· 01</strong>
        </span>
        <span>5 layers</span>
      </div>

      <div className="trace-body">
        {layers.map((layer, index) => (
          <div className="trace-row" key={layer.name}>
            <span className="trace-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="trace-name">{layer.name}</span>
            <span className="trace-tech">{layer.tech}</span>
          </div>
        ))}
      </div>

      <div className="trace-foot mono">
        <span className="trace-status">
          <span className="dot" />
          Spring Boot
        </span>
        <span>MySQL · JPA</span>
      </div>
    </aside>
  );
}

/**
 * Loader Component
 *
 * A reusable loading indicator that can be rendered inline or as a full-page overlay.
 *
 * Props:
 *  - fullPage {boolean}  — centers the loader in the full viewport
 *  - size     {string}   — 'sm' | 'md' | 'lg'
 *  - message  {string}   — optional text displayed below the spinner
 */
function Loader({ fullPage = false, size = 'md', message = '' }) {
  const sizeMap = {
    sm: { outer: 24, border: 3 },
    md: { outer: 40, border: 4 },
    lg: { outer: 56, border: 5 },
  };

  const { outer, border } = sizeMap[size] || sizeMap.md;

  const spinnerStyle = {
    width: outer,
    height: outer,
    borderWidth: border,
    borderStyle: 'solid',
    borderColor: 'var(--color-border)',
    borderTopColor: 'var(--color-primary)',
    borderRadius: '50%',
    animation: 'loader-spin 0.75s linear infinite',
    flexShrink: 0,
  };

  const wrapperStyle = fullPage
    ? {
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-4)',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-8)',
      };

  return (
    <>
      <style>{`
        @keyframes loader-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={wrapperStyle} role="status" aria-live="polite" aria-label={message || 'Loading'}>
        <div style={spinnerStyle} />
        {message && (
          <p
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-muted)',
              fontWeight: 'var(--font-weight-medium)',
              letterSpacing: '0.03em',
            }}
          >
            {message}
          </p>
        )}
      </div>
    </>
  );
}

export default Loader;

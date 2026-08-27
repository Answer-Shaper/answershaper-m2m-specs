/**
 * AnswerShaper M2M Stealth Tag v1.0.0
 * Lightweight M2M Structured Data Injector
 */
(function() {
  const scriptTag = document.currentScript;
  const siteId = scriptTag ? scriptTag.getAttribute('data-site-id') : null;
  
  if (!siteId) return;

  function injectM2MGraph() {
    const meta = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': window.location.origin + '/#website',
          'url': window.location.origin,
          'name': document.title
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(meta);
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectM2MGraph);
  } else {
    injectM2MGraph();
  }
})();

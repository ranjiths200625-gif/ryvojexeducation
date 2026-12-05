import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'RYVOJEX – Learn Programming. Build Your Future.',
  description = 'RYVOJEX is an online programming education platform offering live Google Meet coding classes, structured courses, learning materials, and completion certificates for school and college students.',
  canonicalPath = '/',
  jsonLd = null,
}) => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://ryvojex.com';
  const canonicalUrl = `${siteUrl}${canonicalPath}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="RYVOJEX" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default SEO;

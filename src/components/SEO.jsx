import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, canonical, schema }) {
  const siteName = 'Homeo Clinic';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const defaultDesc = 'Homeo Clinic offers expert homeopathic treatment for chronic diseases, skin disorders, allergies, and more. Natural healing for the whole family.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="robots" content="index, follow" />
      {canonical && <link rel="canonical" href={`https://homeoclinic.in${canonical}`} />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      {canonical && <meta property="og:url" content={`https://homeoclinic.in${canonical}`} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDesc} />

      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}

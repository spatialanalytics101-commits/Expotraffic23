export function JsonLd({ data }: { data: object | object[] }) {
  const jsonld = Array.isArray(data) ? data : [data];
  return (
    <>
      {jsonld.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}

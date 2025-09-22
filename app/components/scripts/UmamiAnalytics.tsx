import Script from "next/script";

const UmamiAnalytics = () => {
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiDomain = process.env.NEXT_PUBLIC_UMAMI_DOMAIN;

  if (!umamiWebsiteId || !umamiDomain) {
    return <></>;
  }

  return (
    <Script
      defer
      src={`https://${umamiDomain}/script.js`}
      data-website-id={umamiWebsiteId}
    ></Script>
  );
};

export default UmamiAnalytics;

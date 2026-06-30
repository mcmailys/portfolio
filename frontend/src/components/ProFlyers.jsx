import React from "react";

const proFlyers = [
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/29k6j9n2_Capture%20d%27%C3%A9cran%202026-06-30%20170400.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/2k8tnc8r_Capture%20d%27%C3%A9cran%202026-06-30%20170413.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/24921wt0_Capture%20d%27%C3%A9cran%202026-06-30%20170426.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/k1n26677_Capture%20d%27%C3%A9cran%202026-06-30%20170441.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/a15csdyf_Capture%20d%27%C3%A9cran%202026-06-30%20170238.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/tbrmsjkz_Capture%20d%27%C3%A9cran%202026-06-30%20171903.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/wwm03cgl_Capture%20d%27%C3%A9cran%202026-06-30%20171953.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/4jpn2mwl_Capture%20d%27%C3%A9cran%202026-06-30%20172118.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/l18ztiqd_Capture%20d%27%C3%A9cran%202026-06-30%20172200.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/sohnfpti_Capture%20d%27%C3%A9cran%202026-06-30%20172330.png"
];

export const ProFlyers = () => {
  const loop = [...proFlyers, ...proFlyers];
  return (
    <div className="proflyers-marquee" data-testid="proflyers-marquee">
      <div className="proflyers-track">
        {loop.map((src, i) => (
          <div className="proflyers-card" key={i} data-testid={`proflyer-${i}`}>
            <img src={src} alt={`Flyer professionnel ${(i % proFlyers.length) + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
};

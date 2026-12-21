import React, { Suspense } from "react";

// GitHub Pages has no WakaTime backend. Leave its client out of the archive.
const FusionTimeChart =
  process.env.REACT_APP_ARCHIVE === "true"
    ? null
    : React.lazy(() =>
        import(/* webpackChunkName: "chart" */ "./Fusion/FusionTimeChart")
      );

export default function Graph() {
  if (!FusionTimeChart) return null;
  return (
    <section className="coding-activity">
      <h2 className="section-title coding-activity-title">
        Recent Coding Activity
      </h2>
      <p>(Powered by wakatime.com)</p>
      <div className="container">
        <Suspense fallback={<div></div>}>
          <FusionTimeChart />
        </Suspense>
      </div>
    </section>
  );
}

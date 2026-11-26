import { Link } from "react-router-dom";
import { SearchForm } from "../components/SearchForm";
import { HERO } from "../content/home";
import { LivingParcel } from "./LivingParcel";

/**
 * The first screen: the headline and a working search on the left, and on the
 * right the demo parcel on a quiet ground sheet, with its record pinned to it.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title">
            {HERO.headline.map((line) => (
              <span key={line} className="hero-line">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="hero-lede">{HERO.subhead}</p>
          <div className="hero-receipts">
            <Link className="btn" to="/proof#held">{HERO.refundLink}</Link>
            <Link className="btn" to="/proof#released">{HERO.payoutLink}</Link>
          </div>
          <SearchForm showSampleLink={false} launchEmpty ariaLabel={HERO.searchLabel} />
        </div>
        <LivingParcel variant="hero" />
      </div>
    </section>
  );
}

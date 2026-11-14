// Dr. Jan Duffy's own local market post, published November 14, 2026.
// Numbers checked against the sources listed at the bottom of the post.
export default function LocalMarketPost() {
  return (
    <article className="mx-auto max-w-3xl text-left">
      <h2 className="mb-2 text-2xl font-bold md:text-3xl">{"Henderson Home Prices, November 2026: What Buyers Should Know"}</h2>
      <p className="mb-6 text-sm opacity-70">November 14, 2026 · Dr. Jan Duffy</p>
      <p className="mb-4 leading-relaxed">{"Henderson's median sale price was $498,653 for the three months ending October 2026. That's up 3.3% from a year ago."}</p>
      <p className="mb-4 leading-relaxed">{"Homes are taking longer to sell. The typical home took 66 days to sell, up from 59 a year ago."}</p>
      <p className="mb-4 leading-relaxed">{"Buyers have more to choose from. Henderson had about 3,214 active listings this fall, up 12.4% from last year. Sellers still got close to their price, about 98% of list on average."}</p>
      <p className="mb-4 leading-relaxed">{"One recent example: 2006 Poppywood Ave in 89012 closed November 10 at $575,000, right at its list price."}</p>
      <p className="mb-4 leading-relaxed">{"Rates add pressure. The 30-year fixed averaged 7.11% the week of November 12."}</p>
      <p className="mb-4 leading-relaxed">
        <strong>What it means for you:</strong> {"With more homes for sale and longer selling times, buyers have room to ask for repairs or help with closing costs. Want to know what a specific Henderson home is worth? Call or text Dr. Jan at "}
        <a href="tel:7025001955" className="underline">(702) 500-1955</a>.
      </p>
      <p className="text-sm italic opacity-70">{"Sources: Redfin Henderson market data (3 months ending October 2026, all home types); Realtor.com Henderson market summary; Freddie Mac weekly rate survey (November 12, 2026)."}</p>
    </article>
  );
}

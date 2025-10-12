import TradingView from "@/components/TradingView";
import {
  MARKET_OVERVIEW_WIDGET_CONFIG,
  TOP_STORIES_WIDGET_CONFIG,
} from "@/lib/constant";

const Page = () => {
  const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;
  return (
    <div className="flex min-h-screen home-wrapper">

      <section className="grid home-section gap-8 w-full">
        <div className="md:col-span-1 xl:col-span-1 w-full">
          <TradingView
            config={MARKET_OVERVIEW_WIDGET_CONFIG}
            title="Market Overview"
            scriptUrl={`${scriptUrl}market-overview.js`}
            height={600}
            className="custom-chart"

          />
        </div>

        <div className="md:col-span-1 xl:col-span-2 w-full">
          <TradingView
            config={MARKET_OVERVIEW_WIDGET_CONFIG}
            title="Stock Heat Map "
            scriptUrl={`${scriptUrl}stock-heatmap.js`}
            height={600}
          />
        </div>
      </section>

      <section className="grid home-section gap-8 w-full">
        <div className="md:col-span-1 xl:col-span-1 w-full">
          <TradingView
            config={TOP_STORIES_WIDGET_CONFIG}
            scriptUrl={`${scriptUrl}timeline.js`}
            height={600}
            className="custom-chart"
          />
        </div>

        <div className="md:col-span-1 xl:col-span-2 w-full">
          <TradingView
            config={MARKET_OVERVIEW_WIDGET_CONFIG}
            scriptUrl={`${scriptUrl}market-quotes.js`}
            height={600}
          />
        </div>
      </section>
    </div>
  );
};
export default Page;

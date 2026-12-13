import { AtlasMap } from "@/components/atlas-map";
import { CropAtlas } from "@/components/crop-atlas";
import { PowerAtlas } from "@/components/power-atlas";
import { Container, PageIntro, TextLink } from "@/components/editorial";
import { pageMetadata } from "@/lib/content/seo";

export const metadata = pageMetadata({
  title: "Atlas",
  description:
    "Three layers: FAOSTAT crops, European electricity shares for 2025, and a schematic of Persian Gulf oil places. No live traffic and no capacities.",
  path: "/atlas",
});

export default function AtlasPage() {
  return (
    <Container className="py-12">
      <PageIntro
        kicker="Atlas"
        title="Three layers. None of them is live."
        deck="Crop tonnes, then European generation shares, then the Gulf oil places. Crop shares are of reported countries. The power layer is Ember’s 2025 mix. The Gulf drawing has no capacities, flows, or ship tracks."
      />
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <li><a className="underline underline-offset-4" href="#crops">Crop map</a></li>
        <li><a className="underline underline-offset-4" href="#power">European power mix</a></li>
        <li><a className="underline underline-offset-4" href="#gulf">Gulf oil places</a></li>
      </ul>
      <section id="crops" className="mt-12 scroll-mt-24 border-t border-[#d9d3c6] pt-8">
        <h2 className="font-display text-4xl font-semibold">Where the crops are reported</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-[#3f4651]">
          Wheat, maize, sunflower seed, and crude sunflower oil. Production is not export quantity, and seed is not oil. The world frame is an overview: use a regional frame or the country list when you need a precise country. <TextLink href="/topics/food-agriculture/where-wheat-comes-from">The wheat question</TextLink> compares 2021 and 2024 exports.
        </p>
        <CropAtlas />
      </section>
      <section id="power" className="mt-16 scroll-mt-24 border-t border-[#d9d3c6] pt-8">
        <h2 className="font-display text-4xl font-semibold">Where European generation came from in 2025</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-[#3f4651]">
          Wind and solar, gas, nuclear, or coal, as a share of each country’s generation. The Netherlands starts selected. Ember’s EU wind-and-solar share is 30.2%, which is not a country and not the CBS gross figure. <TextLink href="/topics/energy/dunkelflaute">The dunkelflaute essay</TextLink> is about the week wind and sun dropped, not this annual map.
        </p>
        <PowerAtlas />
      </section>
      <section id="gulf" className="mt-16 scroll-mt-24 border-t border-[#d9d3c6] pt-8">
        <h2 className="font-display text-4xl font-semibold">What is on the Gulf map</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-[#3f4651]">
          Terminals, pipeline endpoints, and the Hormuz passage. Pan, zoom, filter, and select. Reset restores the view, the filters, and clears the selected place. Capacities and flows are not stated.
        </p>
        <div className="mt-6">
          <AtlasMap />
        </div>
      </section>
    </Container>
  );
}

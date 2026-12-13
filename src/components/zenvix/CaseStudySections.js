import Icon from "./Icon";
import CountUp from "./motion/CountUp";
import { Reveal, RevealItem } from "./motion/Reveal";
import SplitText from "./motion/SplitText";

/**
 * Extended case-study body for projects that define `caseStudy` in their data
 * (see caseStudies/mandmCollections.js). Server component: only the small
 * motion primitives hydrate. Sits between the shared hero and the shared
 * "live experience" + "next project" blocks of the project detail page.
 *
 * Accent colours below are the client's own brand (maroon / gold), used only
 * where the case study presents the M&M product itself.
 */

const pad = (n) => String(n).padStart(2, "0");

function SectionLabel({ index, children, dark = false }) {
  return (
    <p className={`label ${dark ? "text-muted-dark" : "text-muted"}`}>
      ({pad(index)}) — {children}
    </p>
  );
}

function SectionHead({ index, label, title, intro, dark = false, id }) {
  return (
    <div className="mb-12 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end" id={id}>
      <div className="md:col-span-8">
        <SectionLabel dark={dark} index={index}>
          {label}
        </SectionLabel>
        <SplitText as="h2" className="mt-4 font-display text-big font-bold" text={title} />
      </div>
      {intro ? (
        <Reveal
          as="p"
          className={`leading-relaxed md:col-span-4 md:justify-self-end ${dark ? "text-muted-dark" : "text-muted"}`}
        >
          {intro}
        </Reveal>
      ) : null}
    </div>
  );
}

function IconBadge({ name, tone = "dark" }) {
  const tones = {
    dark: "border-line text-violet",
    paper: "border-[#7a1626]/15 bg-[#7a1626]/[0.06] text-[#7a1626]",
    brand: "border-[#c9a24a]/30 bg-[#c9a24a]/10 text-[#e2c47e]",
  };
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xl ${tones[tone]}`}>
      <Icon name={name} />
    </span>
  );
}

function CheckList({ items, tone = "dark" }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li className="flex gap-3 text-sm leading-relaxed" key={item}>
          <Icon
            className={`mt-[0.3em] text-[0.85rem] ${tone === "paper" ? "text-[#7a1626]" : "text-violet"}`}
            name="check"
            strokeWidth={2.2}
          />
          <span className={tone === "paper" ? "text-ink/80" : "text-silver"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered horizontal flow on desktop, vertical timeline on phones. */
function Steps({ steps, cols = 4, tone = "dark" }) {
  const grid = cols === 5 ? "md:grid-cols-5" : "md:grid-cols-4";
  const line = tone === "brand" ? "bg-[#c9a24a]/25" : "bg-line";
  const dot =
    tone === "brand"
      ? "border-[#c9a24a]/50 bg-[#2a0b12] text-[#e2c47e]"
      : "border-violet/40 bg-ink text-violet";
  const body = tone === "brand" ? "text-[#f6efe3]/70" : "text-muted";

  return (
    <Reveal as="ol" className={`relative grid gap-8 md:gap-6 ${grid}`} amount={0.05} stagger>
      {steps.map((step, index) => (
        <RevealItem as="li" className="relative pl-14 md:pl-0 md:pt-14" key={step.title}>
          {/* connector: vertical on phones, horizontal on desktop */}
          {index < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className={`absolute left-[1.25rem] top-11 h-[calc(100%-1.25rem)] w-px md:left-11 md:top-[1.25rem] md:h-px md:w-[calc(100%-1.25rem)] ${line}`}
            />
          ) : null}
          <span
            className={`label absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border text-[0.7rem] ${dot}`}
          >
            {pad(index + 1)}
          </span>
          <h4 className="font-display text-lg font-bold tracking-[-0.02em]">{step.title}</h4>
          <p className={`mt-2 text-sm leading-relaxed ${body}`}>{step.body}</p>
        </RevealItem>
      ))}
    </Reveal>
  );
}

const layerAccents = ["bg-violet", "bg-[#7b6bff]", "bg-blue", "bg-[#c9a24a]", "bg-silver"];

export default function CaseStudySections({ project }) {
  const cs = project.caseStudy;

  return (
    <>
      {/* 01 — Overview */}
      <section className="shell grid scroll-mt-24 gap-10 py-16 md:grid-cols-12 md:py-24" id="overview">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionLabel index={1}>Project Overview</SectionLabel>
          </div>
        </div>
        <div className="md:col-span-8">
          <Reveal
            as="p"
            className="font-display text-[clamp(1.35rem,2.4vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.02em] max-md:text-[1.2rem] max-md:leading-[1.45]"
          >
            {project.summary}
          </Reveal>
          <Reveal as="dl" className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2" stagger>
            {cs.market.map((item) => (
              <RevealItem className="bg-ink p-5 sm:p-6" key={item.label}>
                <dt className="label text-muted">{item.label}</dt>
                <dd className="mt-2 font-display text-lg font-bold">{item.value}</dd>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 02 — Metrics */}
      <section aria-labelledby="metrics-title" className="shell py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <div>
            <SectionLabel index={2}>Project Scale</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl" id="metrics-title">
              Built at production scale
            </h2>
          </div>
        </div>
        <Reveal as="dl" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5" stagger>
          {cs.metrics.map((metric, index) => (
            <RevealItem
              className={`group relative flex flex-col-reverse justify-end overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-soft p-5 transition-colors duration-500 hover:border-violet/40 md:p-7 ${
                index === cs.metrics.length - 1 ? "max-sm:col-span-2" : ""
              }`}
              key={metric.label}
            >
              <dt className="mt-3">
                <span className="block text-sm font-semibold text-fg">{metric.label}</span>
                <span className="mt-1 block text-xs text-muted">{metric.note}</span>
              </dt>
              <dd className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-none tracking-[-0.04em]">
                <CountUp prefix={metric.prefix} suffix={metric.suffix} value={metric.value} />
              </dd>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-blue transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* 03 — Technology stack */}
      <section className="shell py-16 md:py-24">
        <SectionHead
          index={3}
          intro="TypeScript end to end, from React components through Route Handlers and services down to Mongoose models."
          label="Technology Stack"
          title="Engineered layer by layer"
        />
        <Reveal as="div" className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3" amount={0.05} stagger>
          {cs.techStack.map((group) => (
            <RevealItem className="bg-ink p-6 md:p-8" key={group.layer}>
              <div className="flex items-center gap-4">
                <IconBadge name={group.icon} />
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{group.layer}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-silver">
                {group.items.map((item) => (
                  <li className="flex items-center gap-2" key={item}>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-violet/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* 04 — Storefront (paper band, client's brand accents) */}
      <section className="my-16 rounded-[var(--radius-section)] bg-paper py-20 text-ink md:my-24 md:py-32">
        <div className="shell">
          <SectionHead
            dark
            index={4}
            intro="Everything a shopper needs — from discovery to after-sales — for members and guests alike."
            label="Customer Storefront"
            title="A storefront shoppers enjoy"
          />
          <Reveal as="div" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" amount={0.05} stagger>
            {cs.storefront.map((group, index) => (
              <RevealItem
                className={`rounded-[var(--radius-card)] border border-line-dark bg-white/60 p-6 shadow-[0_20px_40px_-34px_rgba(11,11,14,0.5)] transition-colors duration-500 hover:bg-white md:p-8 ${
                  index === 0 || index === 5 ? "lg:col-span-2" : ""
                }`}
                key={group.title}
              >
                <div className="flex items-center gap-4">
                  <IconBadge name={group.icon} tone="paper" />
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{group.title}</h3>
                </div>
                <div className={`mt-6 ${index === 0 || index === 5 ? "lg:columns-2 lg:gap-8" : ""}`}>
                  <CheckList items={group.items} tone="paper" />
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 05 — Admin dashboard */}
      <section className="shell py-16 md:py-24">
        <SectionHead
          index={5}
          intro="A custom-built back office that runs the entire store — catalogue, stock, orders, money, marketing and people."
          label="Admin Dashboard"
          title="Powerful Admin Dashboard"
        />
        <Reveal as="div" className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" amount={0.05} stagger>
          {cs.admin.map((group, index) => (
            <RevealItem
              className={`group bg-ink p-6 transition-colors duration-500 hover:bg-ink-soft md:p-8 ${
                index === cs.admin.length - 1 ? "sm:col-span-2" : ""
              }`}
              key={group.title}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <IconBadge name={group.icon} />
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{group.title}</h3>
                </div>
                <span className="label text-[0.65rem] text-muted">{String.fromCharCode(65 + index)}</span>
              </div>
              <div className="mt-5">
                <CheckList items={group.items} />
              </div>
            </RevealItem>
          ))}
        </Reveal>

      </section>

      {/* 06 — Backend architecture */}
      <section className="shell py-16 md:py-24">
        <SectionHead
          index={6}
          intro="REST Route Handlers delegate to a service layer; Zod validates every input before it reaches MongoDB."
          label="Backend Architecture"
          title="How the system fits together"
        />
        <Reveal as="ol" aria-label="System architecture, from customer to background jobs" className="relative" amount={0.05} stagger>
          {cs.architecture.map((layer, index) => (
            <RevealItem as="li" key={layer.layer}>
              <div className="grid gap-5 rounded-[var(--radius-card)] border border-line bg-ink-soft p-5 md:grid-cols-12 md:items-center md:gap-8 md:p-7">
                <div className="flex items-center gap-4 md:col-span-4">
                  <span aria-hidden="true" className={`h-10 w-1 shrink-0 rounded-full ${layerAccents[index]}`} />
                  <IconBadge name={layer.icon} />
                  <div>
                    <span className="label text-[0.65rem] text-muted">Layer {pad(index + 1)}</span>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{layer.layer}</h3>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-8">
                  {layer.items.map((item) => (
                    <li className="rounded-lg border border-line bg-ink px-3 py-2 font-mono text-xs text-silver" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {index < cs.architecture.length - 1 ? (
                <div aria-hidden="true" className="flex h-10 items-center justify-center text-muted md:h-12">
                  <span className="flex flex-col items-center">
                    <span className="h-4 w-px bg-line md:h-5" />
                    <Icon className="text-sm" name="arrow_down" />
                  </span>
                </div>
              ) : null}
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* 07 — Security & reliability (blueprint panel) */}
      <section className="shell py-16 md:py-24">
        <div
          className="rounded-[var(--radius-section)] border border-line bg-ink-soft p-6 sm:p-10 md:p-14"
          style={{
            backgroundImage:
              "linear-gradient(rgba(157,92,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(157,92,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          <SectionHead
            index={7}
            intro="Money and stock are the two things an online store cannot get wrong. These safeguards protect both."
            label="Security & Reliability"
            title="Built for Security, Reliability & Scalability"
          />
          <Reveal as="div" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" amount={0.05} stagger>
            {cs.security.map((item) => (
              <RevealItem
                className="flex flex-col rounded-[var(--radius-card)] border border-line bg-ink/90 p-6 transition-colors duration-500 hover:border-violet/40"
                key={item.key}
              >
                <div className="flex items-center justify-between gap-3">
                  <IconBadge name={item.icon} />
                  <span className="truncate font-mono text-[0.7rem] text-muted">{`// ${item.key}`}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 break-words text-sm leading-relaxed text-muted">{item.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 08 — Payment integration (client's brand panel) */}
      <section className="shell py-16 md:py-24">
        <div className="overflow-hidden rounded-[var(--radius-section)] bg-[#2a0b12] p-6 text-[#f6efe3] sm:p-10 md:p-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label text-[#e2c47e]">(08) — Payment Integration</p>
              <SplitText as="h2" className="mt-4 font-display text-big font-bold" text="Razorpay, verified end to end" />
              <p className="mt-6 max-w-md leading-relaxed text-[#f6efe3]/75">
                Customers pay in rupees with the methods they already use. Every payment is checked on the server
                before an order is confirmed, and retries are supported when a payment fails.
              </p>
              <Reveal as="ul" aria-label="Supported payment methods" className="mt-8 flex flex-wrap gap-3" stagger>
                {cs.payment.methods.map((method) => (
                  <RevealItem
                    as="li"
                    className="flex items-center gap-3 rounded-full border border-[#c9a24a]/30 py-1.5 pl-1.5 pr-5 text-sm font-semibold"
                    key={method.label}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9a24a]/15 text-lg text-[#e2c47e]">
                      <Icon name={method.icon} />
                    </span>
                    {method.label}
                  </RevealItem>
                ))}
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <h3 className="label mb-8 text-[#f6efe3]/60">Payment flow</h3>
              <ol className="space-y-0">
                {cs.payment.flow.map((step, index) => (
                  <li className="grid grid-cols-[2rem_1fr] gap-4 border-t border-[#c9a24a]/20 py-5 last:border-b" key={step.title}>
                    <span className="label pt-1 text-[#e2c47e]">{pad(index + 1)}</span>
                    <div>
                      <h4 className="font-display text-lg font-bold tracking-[-0.02em]">{step.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#f6efe3]/70">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 09 — Inventory & order management */}
      <section className="shell py-16 md:py-24">
        <SectionHead
          index={9}
          intro="Stock is held while a customer pays, and every order can move cleanly through cancellation, return and refund."
          label="Inventory & Orders"
          title="Stock that stays accurate"
        />
        <div className="space-y-16 md:space-y-20">
          <div>
            <h3 className="mb-10 flex items-center gap-3 font-display text-2xl font-bold tracking-[-0.02em]">
              <IconBadge name="clock" />
              Checkout inventory reservation
            </h3>
            <Steps steps={cs.inventory.reservation} />
          </div>
          <div>
            <h3 className="mb-10 flex items-center gap-3 font-display text-2xl font-bold tracking-[-0.02em]">
              <IconBadge name="refresh" />
              After-sales workflow
            </h3>
            <Steps steps={cs.inventory.afterSales} />
          </div>
        </div>
      </section>

      {/* 10 — SEO */}
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index={10}>SEO Implementation</SectionLabel>
            <SplitText as="h2" className="mt-4 font-display text-big font-bold" text="Readable by people and search engines" />
            <Reveal as="p" className="mt-6 max-w-md leading-relaxed text-muted">
              Search engines rely on clear signals to understand what a store sells and how its pages relate. Sitemaps
              and robots rules help crawlers find category and product pages, metadata and share images describe each
              page, and structured data tells crawlers this is an online store with a defined page hierarchy and
              contact point — with local targeting for Alappuzha, Kerala and India.
            </Reveal>
            <Reveal className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink-soft">
              <p className="border-b border-line px-5 py-3 font-mono text-[0.7rem] text-muted">JSON-LD schema types</p>
              <ul className="space-y-1.5 px-5 py-4 font-mono text-xs sm:text-sm">
                {cs.seo.schemas.map((schema) => (
                  <li key={schema}>
                    <span className="text-muted">&quot;@type&quot;: </span>
                    <span className="text-violet">&quot;{schema}&quot;</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal as="ol" className="border-t border-line lg:col-span-6 lg:col-start-7" amount={0.05} stagger>
            {cs.seo.items.map((item, index) => (
              <RevealItem as="li" className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-5" key={item.title}>
                <span className="label pt-1 text-violet">{pad(index + 1)}</span>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 11 — Challenges & solutions */}
      <section className="shell py-16 md:py-24">
        <SectionHead index={11} label="Engineering Decisions" title="Challenges & solutions" />
        <Reveal as="ol" className="border-t border-line" amount={0.05} stagger>
          {cs.challenges.map((item, index) => (
            <RevealItem as="li" className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8" key={item.challenge}>
              <span className="label pt-1 text-violet md:col-span-1">{pad(index + 1)}</span>
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] md:col-span-4">{item.challenge}</h3>
              <p className="flex gap-3 leading-relaxed text-silver md:col-span-7">
                <Icon className="mt-[0.35em] shrink-0 text-violet" name="arrow_right" />
                <span>{item.solution}</span>
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </>
  );
}

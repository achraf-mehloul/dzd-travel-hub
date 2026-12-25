import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, FileCheck2 } from "lucide-react";
import cover from "@/assets/istanbul.jpg.asset.json";
import { PageHero, control, field, head, pickSearch } from "@/components/site/PageHero";
import { formatPrice } from "@/lib/format";
import { serviceFee, visaTotal, visas } from "@/lib/visa";

const keys = ["country"] as const;
type VisaSearch = { country?: string };

export const Route = createFileRoute("/visa")({
  validateSearch: (search: Record<string, unknown>): VisaSearch => pickSearch(search, keys),
  head: () => head("Visa | Template", "Apply for your travel visa with clear requirements, processing times and fees in DZD."),
  component: VisaPage,
});

const steps = ["Choose your destination", "Send your documents", "We submit your file", "Receive your visa"];

function VisaPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [travelers, setTravelers] = useState(1);
  const [sentFor, setSentFor] = useState<string | null>(null);

  const visa = visas.find((v) => v.id === search.country) ?? visas[0];
  if (!visa) return null;

  const choose = (id: string) => {
    setSentFor(null);
    void navigate({ to: ".", resetScroll: false, search: { country: id } });
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSentFor(visa.id);
  };

  return (
    <main>
      <PageHero
        image={cover.url}
        alt="Historic city skyline at golden hour"
        eyebrow="VISA SERVICES"
        title={
          <>
            Your Visa,
            <br />
            Handled
          </>
        }
        text="Pick a destination, check what you need, and send your request in minutes."
      >
        <ol className="glass-panel mt-10 grid gap-4 rounded-3xl p-5 shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold">Choose a destination</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visas.map((v) => {
              const on = v.id === visa.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(v.id)}
                  className={`rounded-2xl border bg-card p-5 text-start transition-colors hover:border-primary ${on ? "border-primary" : "border-border"}`}
                >
                  <span className="block font-display text-lg font-bold">{v.country}</span>
                  <span className="block text-sm text-muted-foreground">{v.type}</span>
                  <span className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="size-3.5 shrink-0" /> {v.processing}
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold text-primary">{formatPrice(v.fee)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">
              {visa.country}: {visa.type}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Processing: {visa.processing} · Validity: {visa.validity}
            </p>
            <h3 className="mt-5 text-sm font-bold">Required documents</h3>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {visa.documents.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <FileCheck2 className="mt-0.5 size-4 shrink-0 text-primary" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-6">
          <h2 className="font-display text-xl font-bold">Visa Request</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {visa.country} · {visa.type}
          </p>
          {sentFor === visa.id ? (
            <div role="status" className="mt-5 rounded-xl border border-primary p-5 text-center">
              <CheckCircle2 className="mx-auto size-9 text-primary" />
              <p className="mt-2 font-bold">Request received</p>
              <p className="mt-1 text-sm text-muted-foreground">Our team will contact you to collect your documents.</p>
              <button type="button" onClick={() => setSentFor(null)} className="mt-4 text-sm underline underline-offset-4">
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-5 space-y-3">
              <label className={field}>
                <span className="text-xs text-muted-foreground">Full name</span>
                <input required name="name" autoComplete="name" className={control} />
              </label>
              <label className={field}>
                <span className="text-xs text-muted-foreground">Passport number</span>
                <input required name="passport" className={control} />
              </label>
              <label className={field}>
                <span className="text-xs text-muted-foreground">Phone</span>
                <input required name="phone" type="tel" autoComplete="tel" className={control} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className={field}>
                  <span className="text-xs text-muted-foreground">Travel date</span>
                  <input type="date" defaultValue="2027-02-01" className={control} />
                </label>
                <label className={field}>
                  <span className="text-xs text-muted-foreground">Travelers</span>
                  <select value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className={control}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <dl className="space-y-2 border-y border-border py-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Visa fee</dt>
                  <dd>{formatPrice(visa.fee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Service fee</dt>
                  <dd>{formatPrice(serviceFee)}</dd>
                </div>
              </dl>
              <div className="flex items-end justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span data-testid="visa-total" className="font-display text-2xl font-bold text-primary">
                  {formatPrice(visaTotal(visa.fee, travelers))}
                </span>
              </div>
              <button type="submit" className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground">
                Send visa request
              </button>
            </form>
          )}
        </aside>
      </section>
    </main>
  );
}

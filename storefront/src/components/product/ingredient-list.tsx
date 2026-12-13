import { ingredientGroups, ingredients } from "@/lib/ingredients";

/** The 18 ingredients, grouped, as a ruled specification list. */
export function IngredientList() {
  return (
    <div className="space-y-16 lg:space-y-20">
      {ingredientGroups.map((group) => {
        const items = ingredients.filter((i) => i.group === group);
        return (
          <section key={group} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <h2 className="display-3">{group}</h2>
              <p className="mt-1 text-[0.875rem] text-muted">
                {items.length} ingredients
              </p>
            </div>
            <ul className="border-t border-ink lg:col-span-9">
              {items.map((ingredient) => {
                const index = ingredients.indexOf(ingredient) + 1;
                return (
                  <li
                    key={ingredient.name}
                    className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[2.5rem_14rem_1fr]"
                  >
                    <span className="hidden pt-1 text-[0.8125rem] tabular-nums text-muted sm:block">
                      {String(index).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.25rem] text-ink">
                        {ingredient.name}
                      </h3>
                      <p className="mt-0.5 text-[0.8125rem] text-muted">
                        {ingredient.detail}
                        {ingredient.origin && (
                          <span className="text-brand-700">
                            {" "}
                            / {ingredient.origin}
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="max-w-[58ch] text-[0.9375rem] leading-relaxed text-body">
                      {ingredient.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

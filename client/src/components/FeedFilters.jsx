import { useTranslation } from "react-i18next";

import Button from "./ui/Button";
import Card from "./ui/Card";
import Input from "./ui/Input";
import Select from "./ui/Select";

const sortOptions = (t) => [
  { value: "latest", label: t("filters.sortLatest") },
  { value: "oldest", label: t("filters.sortOldest") },
  { value: "updated", label: t("filters.sortUpdated") }
];

const statusOptions = (t) => [
  { value: "published", label: t("filters.statusPublished") },
  { value: "draft", label: t("filters.statusDraft") },
  { value: "all", label: t("filters.statusAll") }
];

export default function FeedFilters({
  value,
  tags,
  onChange,
  onSearchSubmit,
  canViewAllStatuses
}) {
  const { t } = useTranslation();
  const nextStatusOptions = canViewAllStatuses
    ? statusOptions(t)
    : statusOptions(t).filter((option) => option.value === "published");

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit(value);
          }}
        >
          <Input
            label={t("filters.searchContent")}
            value={value.q || ""}
            onChange={(event) => onChange({ ...value, q: event.target.value })}
            placeholder={t("filters.searchContentPlaceholder")}
          />
          <Input
            label={t("filters.searchAuthor")}
            value={value.authorQuery || ""}
            onChange={(event) =>
              onChange({ ...value, authorQuery: event.target.value })
            }
            placeholder={t("filters.searchAuthorPlaceholder")}
          />
          <Button type="submit" className="w-full">
            {t("filters.searchButton")}
          </Button>
        </form>

        <div className="grid gap-4">
          <Select
            label={t("filters.sort")}
            value={value.sortBy}
            onChange={(event) => onChange({ ...value, sortBy: event.target.value })}
            options={sortOptions(t)}
          />
          <Select
            label={t("filters.status")}
            value={value.status}
            onChange={(event) => onChange({ ...value, status: event.target.value })}
            options={nextStatusOptions}
          />
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[var(--muted)]">
              {t("filters.tags")}
            </span>
            {value.tag ? (
              <button
                type="button"
                onClick={() => onSearchSubmit({ ...value, tag: "" })}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]"
              >
                {t("filters.clear")}
              </button>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.length ? (
              tags.map((tag) => {
                const active = value.tag === tag.slug;
                return (
                  <button
                    key={tag._id}
                    type="button"
                    onClick={() =>
                      onSearchSubmit({ ...value, tag: active ? "" : tag.slug })
                    }
                    className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[var(--surface-strong)] text-[var(--muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    #{tag.name} ({tag.postsCount})
                  </button>
                );
              })
            ) : (
              <span className="text-sm text-[var(--muted)]">No tags yet</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

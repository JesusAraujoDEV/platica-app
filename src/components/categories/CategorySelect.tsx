import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Select } from "@/components/ui/Select";
import type { Category, CategoryType } from "@/services/categories";
import { QuickCategoryDialog } from "./QuickCategoryDialog";

interface CategorySelectProps {
  categories: Category[];
  value: string | null;
  onChange: (id: string) => void;
  /** Restricts options and presets the type of an inline-created category. Omit to list both types. */
  type?: CategoryType;
  /** Lets the parent track a category created inline (e.g. to resolve its type on save). */
  onCreated?: (category: Category) => void;
  label?: string;
  placeholder?: string;
  error?: string | null;
}

/** Category picker with a trailing "+ New category" row that creates one inline and selects it. */
export function CategorySelect({ categories, value, onChange, type, onCreated, label, placeholder, error }: CategorySelectProps) {
  const { t } = useTranslation();
  const [creating, setCreating] = useState(false);
  // Created here until the parent refetches; deduped by id once it does.
  const [created, setCreated] = useState<Category[]>([]);
  const all = [...categories, ...created.filter((c) => !categories.some((p) => p.id === c.id))];
  const options = all
    .filter((c) => (!type || c.type === type) && (!c.isSystem || c.id === value))
    .map((c) => ({ label: c.name, value: c.id }));

  function handleCreated(category: Category) {
    setCreated((prev) => [...prev, category]);
    setCreating(false);
    onCreated?.(category);
    onChange(category.id);
  }

  return (
    <>
      <Select
        label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        error={error}
        options={options}
        footer={{ label: t("categories.quickAdd"), onPress: () => setCreating(true) }}
      />
      <QuickCategoryDialog visible={creating} type={type} onClose={() => setCreating(false)} onCreated={handleCreated} />
    </>
  );
}

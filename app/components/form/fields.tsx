import { type ReactNode, useId, useState } from "react";

/** At least 16px text, so phones don't zoom in on focus. */
const inputStyles =
  "h-12 w-full min-w-0 border-2 border-[#18181b] bg-white px-3 text-base text-[#18181b] outline-offset-0 outline-brand placeholder:text-[#71717a] focus-visible:outline-3 aria-invalid:border-brand aria-invalid:bg-[#fdecec]";

type FieldProps = {
  label: string;
  /** Hides the label on big screens, for rows below column titles. */
  isInTable?: boolean;
  className?: string;
};

type LayoutProps = FieldProps & {
  id: string;
  error?: string;
  children: ReactNode;
};

function Field({ id, label, isInTable, error, className, children }: LayoutProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={`mb-1 block font-mono text-lg leading-tight ${isInTable ? "lg:sr-only" : ""}`}
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = FieldProps & {
  value: string;
  onChange: (value: string) => void;
};

export function TextField({ value, onChange, ...field }: TextFieldProps) {
  const id = useId();
  return (
    <Field id={id} {...field}>
      <input
        id={id}
        type="text"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputStyles}
      />
    </Field>
  );
}

type NumberFieldProps = FieldProps & {
  value: number | null;
  onChange: (value: number | null) => void;
  placeholder?: string;
  error?: string;
};

/** Empty is null, which is different from 0. */
export function NumberField({
  value,
  onChange,
  placeholder,
  error,
  ...field
}: NumberFieldProps) {
  const id = useId();
  // What is being typed, like "1." on the way to "1.5".
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <Field id={id} error={error} {...field}>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder={placeholder}
        value={draft ?? value ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => {
          // Some phone keyboards only have a comma.
          const text = event.target.value.replace(",", ".");
          if (!/^-?\d*\.?\d*$/.test(text)) return;
          setDraft(text);
          const number = parseFloat(text);
          onChange(Number.isNaN(number) ? null : number);
        }}
        onBlur={() => setDraft(null)}
        className={inputStyles}
      />
    </Field>
  );
}

type SelectFieldProps = FieldProps & {
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
};

export function SelectField({
  value,
  onChange,
  options,
  ...field
}: SelectFieldProps) {
  const id = useId();
  return (
    <Field id={id} {...field}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputStyles} cursor-pointer`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

type CheckFieldProps = {
  label: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
  className?: string;
};

export function CheckField({
  label,
  isChecked,
  onChange,
  className = "",
}: CheckFieldProps) {
  return (
    <label
      className={`flex min-h-12 cursor-pointer items-center gap-2 ${className}`}
    >
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(event) => onChange(event.target.checked)}
        className="grid size-6 shrink-0 cursor-pointer appearance-none place-items-center border-2 border-[#18181b] bg-white outline-brand before:size-3 before:bg-brand before:opacity-0 checked:before:opacity-100"
      />
      {label}
    </label>
  );
}

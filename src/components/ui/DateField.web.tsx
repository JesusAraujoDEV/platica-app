import type { DateFieldProps } from "./DateField";
import { TextField } from "./TextField";

// ponytail: the native picker lib has no web implementation; the web build keeps the typed field.
export function DateField({ label, value, onChange, error }: DateFieldProps) {
  return <TextField label={label} value={value} onChangeText={onChange} error={error} placeholder="AAAA-MM-DD" autoCapitalize="none" />;
}

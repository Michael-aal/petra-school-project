export function getFieldAccessibility(name, errors, required = false) {
  const id = `petra-field-${name}`;
  const errorId = `${id}-error`;
  const hasError = Boolean(errors?.[name]);

  return {
    id,
    required,
    "aria-invalid": hasError,
    "aria-describedby": hasError ? errorId : undefined,
  };
}

export function getFieldErrorAccessibility(name) {
  return {
    id: `petra-field-${name}-error`,
    role: "alert",
  };
}

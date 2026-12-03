export function hasDefinedValues(values: Record<string, unknown>) {
    return Object.values(values).some((value) => value !== undefined);
}

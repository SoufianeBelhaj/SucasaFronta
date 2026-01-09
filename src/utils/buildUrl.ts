export function buildUrl(
    base: string,
    params: Record<string, string | number | undefined>
) {
    const search = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
            search.set(key, String(value));
        }
    });

    const query = search.toString();
    return query ? `${base}?${query}` : base;
};
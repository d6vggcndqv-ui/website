// scopes.js — [NATIONAL/REGIONAL] admin-only aggregate views, shared by all portal pages.
// Airport keys must match the collection naming used on each page (flights_<key>).

export const REGIONS = {
    northeast: { name: 'Northeast', airports: ['owd', 'pou'] },
    southeast: { name: 'Southeast', airports: ['pns'] },
};

// National = every airport in any region (no need to maintain a separate list)
const ALL_AIRPORTS = [...new Set(Object.values(REGIONS).flatMap(r => r.airports))];

export const SCOPES = {
    national: { name: 'National', airports: ALL_AIRPORTS },
    ...REGIONS,
};

// Returns the airport keys for a selection: several for a scope, one for a single airport
export function airportsFor(code) {
    return SCOPES[code] ? SCOPES[code].airports : [code];
}
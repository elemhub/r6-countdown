/**
 * Dated events of the current season, shown on the home page (next dates + barricade).
 * Dates are UTC days. Texts live in messages/<locale>.json -> SiegeHome.events.<id>.
 * Past events disappear on their own; the battle pass end comes from seasons.ts.
 */
export interface SiegeEvent {
    id: string;
    date: string;
    /** Last day, for events that span several days. */
    end?: string;
}

export const EVENTS: SiegeEvent[] = [
    { id: 'winter-rewards', date: '2027-01-15' },
    { id: 'six-invitational', date: '2027-02-01', end: '2027-02-14' },
];

/** Announced but without a date yet. */
export const UNDATED_EVENTS: string[] = ['mid-season'];

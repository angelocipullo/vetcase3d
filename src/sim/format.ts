/**
 * Numeri come si scrivono in italiano: virgola decimale (7,47 · 39,6 °C · 0,18 mEq/kg/h).
 * `d` = cifre decimali fisse; senza `d` si mostrano quelle che servono.
 */
export function num(n: number, d?: number): string {
  return d === undefined
    ? n.toLocaleString('it-IT', { maximumFractionDigits: 3, useGrouping: false })
    : n.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false });
}

/** Paziente femmina? (dal sesso scritto in cartella, es. "Femmina intera"). */
export function isFemale(p: { sex: string }): boolean {
  return /^femmina/i.test(p.sex);
}

/** Specie da mostrare: "gatta" per le femmine, altrimenti il nome della specie. */
export function speciesLabel(p: { species: string; sex: string }): string {
  return p.species === 'gatto' && isFemale(p) ? 'gatta' : p.species;
}

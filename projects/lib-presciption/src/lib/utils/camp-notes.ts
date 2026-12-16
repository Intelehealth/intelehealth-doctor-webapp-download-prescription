import { EncounterModel } from '../model/model';

export type CampEligibility = 'Camp Eligible' | 'Camp Not Eligible' | null;

const FLAGS = ['Camp Eligible', 'Camp Not Eligible'];
const NCD_SCREENING_OUTCOME = 'b986dd07-699c-4672-a77e-92320f797d35';

/** From the NCD Screening Outcome: eligible when it lists Diabetes or Hypertension; null without an outcome. */
export function getCampEligibility(encounters: EncounterModel[] = []): CampEligibility {
  const obs = encounters.flatMap(e => e.obs || []).find(o => o.concept?.uuid === NCD_SCREENING_OUTCOME);
  try {
    const conditions: string[] = JSON.parse(obs?.value)?.conditions || [];
    return conditions.some(c => /diabet|hypertens/i.test(c)) ? 'Camp Eligible' : 'Camp Not Eligible';
  } catch {
    return null;
  }
}

/** A flag note starts its group: notes before any flag always show, a group only for the matching patient. */
export function filterCampNotes(notes: string[], eligibility: CampEligibility): string[] {
  let group: string | null = null;
  return notes.filter(note => {
    if (FLAGS.includes(note.trim())) { group = note.trim(); }
    return !group || group === eligibility;
  });
}

import { EncounterModel } from '../model/model';
export declare type CampEligibility = 'Camp Eligible' | 'Camp Not Eligible' | null;
/** From the NCD Screening Outcome: eligible when it lists Diabetes or Hypertension; null without an outcome. */
export declare function getCampEligibility(encounters?: EncounterModel[]): CampEligibility;
/** A flag note starts its group: notes before any flag always show, a group only for the matching patient. */
export declare function filterCampNotes(notes: string[], eligibility: CampEligibility): string[];

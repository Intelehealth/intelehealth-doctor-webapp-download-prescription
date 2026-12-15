/** Systolic / Diastolic BP concepts (Vitals encounter). */
export declare const BP_SYSTOLIC_CONCEPT = "5085AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
export declare const BP_DIASTOLIC_CONCEPT = "5086AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
export interface BpReading {
    label: string;
    value: string;
}
/**
 * NCD: BP Reading 1..3 + Final Reading, the same as the Visit Summary V2 "Blood Pressure" block.
 * The SBP/DBP obs on the Vitals encounter carry the reading number in their comment ("1", "2",
 * "3"); the highest number is the final reading. Empty for a normal single-reading visit (no comment).
 * @param {any[]} vitalObs - Obs of the Vitals encounter
 * @return {BpReading[]}
 */
export declare function buildBpReadings(vitalObs?: any[]): BpReading[];
/** Whether the vital is the single SBP / DBP field, which the BP readings replace. */
export declare function isBpVital(uuid: string): boolean;

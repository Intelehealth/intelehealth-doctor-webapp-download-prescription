import { TestModel } from '../model/model';
/** Testing facilities of the doctor's Test section, in display order (Test obs value "<Facility>:<Test>"). */
export declare const TESTING_FACILITIES: string[];
export interface TestRow {
    facility: string;
    tests: string[];
}
/**
 * Split a Test obs value "<Testing Facility>:<Test>". A listed facility is matched first; otherwise
 * the text before the first ":" is a facility the doctor typed in. No "<facility>:" prefix: facility
 * is undefined and name is the whole value.
 */
export declare function splitTestValue(value: any): {
    facility?: string;
    name: string;
};
/** Test obs → one row per testing facility, in facility-list order ("Other" for tests without one). */
export declare function toTestRows(tests?: TestModel[]): TestRow[];

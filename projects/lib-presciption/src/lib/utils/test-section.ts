import { TestModel } from '../model/model';

/** Testing facilities of the doctor's Test section, in display order (Test obs value "<Facility>:<Test>"). */
export const TESTING_FACILITIES = [
  'Mobilab Device',
  'Primary Health Centre (PHC)',
  'Community Health Centre (CHC)',
  'District Hospital',
  'Government Laboratory'
];

/** Row for tests saved without a facility (before the Test section had facilities). */
const OTHER_FACILITY = 'Other';

export interface TestRow {
  facility: string;
  tests: string[];
}

/**
 * Split a Test obs value "<Testing Facility>:<Test>". A listed facility is matched first; otherwise
 * the text before the first ":" is a facility the doctor typed in. No "<facility>:" prefix: facility
 * is undefined and name is the whole value.
 */
export function splitTestValue(value: any): { facility?: string; name: string } {
  const val = `${value ?? ''}`;
  const facility = TESTING_FACILITIES.find(f => val.startsWith(`${f}:`));
  if (facility) { return { facility, name: val.slice(facility.length + 1).trim() }; }
  const i = val.indexOf(':');
  if (i > 0) {
    const custom = val.slice(0, i).trim();
    const name = val.slice(i + 1).trim();
    if (custom && name) { return { facility: custom, name }; }
  }
  return { name: val.trim() };
}

/** Test obs → one row per testing facility, in facility-list order ("Other" for tests without one). */
export function toTestRows(tests: TestModel[] = []): TestRow[] {
  const rows: TestRow[] = [];
  tests.forEach(t => {
    const { facility, name } = splitTestValue(t?.value);
    if (!name) { return; }
    const rowFacility = facility || OTHER_FACILITY;
    let row = rows.find(r => r.facility === rowFacility);
    if (!row) { row = { facility: rowFacility, tests: [] }; rows.push(row); }
    row.tests.push(name);
  });
  const order = (f: string) => { const i = TESTING_FACILITIES.indexOf(f); return i < 0 ? TESTING_FACILITIES.length : i; };
  return rows.sort((a, b) => order(a.facility) - order(b.facility));
}

import { EncounterModel, ProviderAttributeModel } from "../model/model";
export declare function getCacheData(parse: boolean, key: string): any;
export declare function setCacheData(key: string, value: string): void;
export declare function deleteCacheData(key: string): void;
export declare function isJsonString(str: any): boolean;
export declare function getEncounterProviderUUID(): any;
export declare function getEncounterUUID(): any;
/**
  * Check how old the date is from now
  * @param {string} data - Date in string format
  * @return {string} - Returns how old the date is from now
  */
export declare function checkIfDateOldThanOneDay(data: string): string;
/**
  * Compare data for sorting
  * @param {number|string} a
  * @param {number|string} b
  * @param {boolean} isAsc
  * @return {number} - Returns order as 1 or -1
  */
export declare function compare(a: number | string, b: number | string, isAsc: boolean): number;
/**
* Get speciality
* @param {ProviderAttributeModel[]} attr - Array of provider attributes
* @return {string} - Speciality
*/
export declare function getSpecialization(attr?: ProviderAttributeModel[]): string;
/**
 * Checks whether the provider is a NAMCO doctor using the provider name
 * heuristic and their specialization attribute's "Namco" prefix.
 * @param {{ person?: { display?: string }, attributes?: ProviderAttributeModel[] }} provider - Provider profile
 * @return {boolean}
*/
export declare function isNamcoDoctor(provider?: {
    person?: {
        display?: string;
    };
    attributes?: ProviderAttributeModel[];
}): boolean;
/**
 * Resolve which encounter's prescription the currently logged-in doctor should see in View
 * Prescription — their own, and only their own: a normal doctor sees their "Visit Note"
 * encounter, a NAMCO doctor sees their own "Specialist Visit Note" encounter. Deliberately
 * login-dependent so the two doctors' contributions are never shown blended together.
 * @param {{ encounters?: EncounterModel[] }} visit - The current visit
 * @return {string[]} - Encounter uuids this visit's prescription should be read from
*/
export declare function getPrescriptionSourceEncounterUuids(visit?: {
    encounters?: EncounterModel[];
}): string[];
/**
* Retrieve the appropriate language value from an element.
* @param {any} element - An object containing `lang` and `name`.
* @return {string} - The value in the selected language or the first available one.
* Defaults to `element.name` if no language value is found.
*/
interface ElementLang {
    [key: string]: string;
}
interface Element {
    lang: ElementLang;
    name: string;
}
export declare function getFieldValueByLanguage(element: Element | null | undefined): string;
export declare function calculateBMI(vitals: any, vitalObs: any, _locale?: string): string;
/**
 * Convert Celsius to Fahrenheit
 * @param {number} celsius - Temperature in Celsius
 * @param {string} _locale - Locale for number formatting (default: 'en')
 * @return {string|null} - Temperature in Fahrenheit formatted to 1 decimal place
 */
export declare function convertCelsiusToFahrenheit(celsius: number, _locale?: string): string | null;
export declare function getAge(birthdate: string, translateService?: {
    instant: (key: string) => string;
}, short?: boolean): string;
export declare function getCallDuration(given_seconds: number): string;
export declare function autoGrowTextZone(e: any): void;
export declare function autoGrowAllTextAreaZone(e: HTMLTextAreaElement[]): void;
export declare function obsStringify(obs: any): string;
export declare function obsParse(obs: string, uuid?: string): object;
export {};

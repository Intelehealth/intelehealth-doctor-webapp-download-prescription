export declare const VISIT_SECTIONS: {
    additional_documents: {
        logo: string;
        key: string;
    };
    additional_notes: {
        logo: string;
        key: string;
    };
    check_up_reason: {
        logo: string;
        key: string;
    };
    consultation_details: {
        logo: string;
        key: string;
    };
    medical_history: {
        logo: string;
        key: string;
    };
    physical_examination: {
        logo: string;
        key: string;
    };
    refer_to_specialist: {
        logo: string;
        key: string;
    };
    vitals: {
        logo: string;
        key: string;
    };
    diagnostics: {
        logo: string;
        key: string;
    };
};
/** Move the section with `key` to just after the section with `afterKey` (no change if either is missing). */
export declare const placeAfter: <T extends {
    key: string;
}>(sections: T[], key: string, afterKey: string) => T[];
export declare const checkIsEnabled: (key: string, is_enabled?: boolean, otherFields?: any) => {
    is_enabled: boolean;
    expanded: boolean;
};

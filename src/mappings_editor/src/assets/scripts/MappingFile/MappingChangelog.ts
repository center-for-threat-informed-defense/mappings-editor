export type MappingChange = {
    field: "technique_description" | "technique_mitigations" | "mitigation_description";
    object_id: string;
    before: string;
    after: string;
};

export type MappingChangelog = string | MappingChange[];

import type { MappingChangelog } from "../../MappingFile/MappingChangelog";
import type { Mitigation } from "../../MappingFile/Mitigation";

export type MappingObjectExport = {

    /**
     * The mapping object's source id.
     */
    source_id: string | null,

    /**
     * The mapping object's source text.
     */
    source_text: string | null,

    /**
     * The object's source framework version.
     */
    source_version: string,

    /**
     * The object's source framework.
     */
    source_framework: string,

    /**
     * The mapping object's target id.
     */
    target_id: string | null,

    /**
     * The mapping object's target text.
     */
    target_text: string | null,

    /**
     * The object's target framework version.
     */
    target_version: string,

    /**
     * The object's target framework.
     */
    target_framework: string,

    /**
     * The mapping object's author.
     */
    author: string | null;

    /**
     * The author's e-mail address.
     */
    author_contact: string | null;

    /**
     * The author's organization.
     */
    author_organization: string | null;

    /**
     * The mapping object's references.
     */
    references: string[],

    /**
     * The mapping object's comments.
     */
    comments: string | null;

    /**
     * The mapping object's mitigations.
     */
    mitigations?: Mitigation[];

    /**
     * The mapping object's rationale.
     */
    rationale?: string | null;

    /**
     * The mapping object's evidence capability.
     */
    evidence_capability?: string | null;

    /**
     * The mapping object's confidence level.
     */
    confidence_level?: string | null;

    /**
     * The mapping object's changelog.
     */
    changelog?: MappingChangelog | null;


    /**
     * The object's capability group.
     */
    capability_group: string | null;

    /**
     * The object's mapping type.
     */
    mapping_type: string | null;

    /**
     * The object's mapping status.
     */
    mapping_status: string | null;

    /**
     * The mapping object's score category.
     */
    score_category: string | null;

    /**
     * The mapping object's score value.
     */
    score_value: string | null;

}

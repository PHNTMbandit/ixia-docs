import configuration from "../../content-collections.ts";
import { GetTypeByName } from "@content-collections/core";

export type ComponentPage = GetTypeByName<typeof configuration, "componentPages">;
export declare const allComponentPages: Array<ComponentPage>;

export type ComponentPagesJa = GetTypeByName<typeof configuration, "componentPagesJa">;
export declare const allComponentPagesJas: Array<ComponentPagesJa>;

export type StylingPage = GetTypeByName<typeof configuration, "stylingPages">;
export declare const allStylingPages: Array<StylingPage>;

export type StylingPagesJa = GetTypeByName<typeof configuration, "stylingPagesJa">;
export declare const allStylingPagesJas: Array<StylingPagesJa>;

export type OverviewPage = GetTypeByName<typeof configuration, "overviewPages">;
export declare const allOverviewPages: Array<OverviewPage>;

export type OverviewPagesJa = GetTypeByName<typeof configuration, "overviewPagesJa">;
export declare const allOverviewPagesJas: Array<OverviewPagesJa>;

export {};

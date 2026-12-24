// ============================================================================
// sw-bootstrap-bundle.js — Path D vanilla-JS bootstrap for ScienceWorks tracking
// ============================================================================
// Ported from the 7 Velo source files under
// phase3-artifacts/velo-source-backup-2026-04-23/ after the Velo code-commit
// pipeline failed at the Wix platform level (see PHASE3-HANDOFF-PATH-D).
//
// Installation:
//   Wix dashboard -> Custom Code -> Add New Code
//   Scope:     Main domain only (NOT dashboard, NOT editor)
//   Placement: HEAD (load order: BEFORE the GTM snippet)
//   Tag type:  Essential
//
// This file must load before the GTM snippet so that sw_page_context reaches
// window.dataLayer before GTM evaluates its first trigger.
//
// Exports (on window):
//   window.sw_push(eventName, params)   — canonical dataLayer push
//   window.__sw_context                 — current page/session envelope
//   window.__sw_bootstrap_loaded        — true once the IIFE has executed
//
// SPA nav: patches history.pushState + listens for popstate so sw_page_context
// re-fires on Wix in-site nav without a full page reload.
// ============================================================================

(function () {
    'use strict';

    // Double-load guard — if the script is embedded twice (e.g., HEAD + BODY
    // by accident), second pass bails cleanly.
    if (window.__sw_bootstrap_loaded) return;
    window.__sw_bootstrap_loaded = true;

    // Ensure dataLayer exists before ANY code in this bundle touches it.
    // GTM's snippet does the same check, so order-independence is preserved.
    window.dataLayer = window.dataLayer || [];


    // ====== sw-page-registry ======
// ============================================================================
// sw-page-registry.js - LCI-W1: the ONE hand-edited source of page knowledge
// ============================================================================
// Every page category, the service / clinician / screener attributes, the section
// template, and the do-not-record flag live HERE and only here. Everything else is
// GENERATED from this file: SERVICE_BY_PATH / CLINICIAN_BY_PATH / ASSESSMENT_BY_PATH
// (sw-taxonomies.js), the section-map lists (sw-sections-map.js), the GTM lookup-table
// import, and the Microsoft Clarity exclusion pattern. Guards (harness/test_registry.js)
// fail when a live page is missing here, when a derived copy disagrees with it, or when
// the pages sitemap lists a path recorded below as a redirect.
//
// Unlisted paths resolve to 'unclassified' (never silently 'other').
// Created 2026-10-26 by tools/gen_registry_v1.py from the live rev-27 tables, with the
// Review rulings of 2026-10-26 applied (rows 5-16, 30, 34). From now on edit this file.
//
// Entry fields: c = category; tpl = section template (null/absent = no template);
// auto:false = no heading fallback either; svc / clin / asmt = attribute rows copied
// verbatim to the GA4 dimensions; dnr = do-not-record reason (Clarity); why = reason an
// allowlisted utility page exists. Labels stay neutral: they describe the page, never
// the person.
// ============================================================================

var SW_PAGE_REGISTRY_VERSION = '2026-12-21.1';

var SW_PAGE_CATEGORIES = ["homepage", "blog_post", "info_landing", "contact", "careers", "service", "clinician", "assessment_tool", "tool", "team_directory", "content_hub", "professional", "logistics", "utility"];

// Funnel-depth rank per category (read by sw-journey.js for deepest_page_type).
var SW_PAGE_DEPTH_RANK = {"homepage": 0, "careers": 0, "utility": 0, "unclassified": 0, "other": 0, "blog_post": 1, "info_landing": 1, "content_hub": 1, "tool": 1, "professional": 1, "assessment_tool": 2, "service": 2, "logistics": 2, "clinician": 3, "team_directory": 3, "contact": 4};

var SW_PAGE_REGISTRY = {
    "/": {"c": "homepage", "tpl": "home"},
    "/contact": {"c": "contact", "tpl": "contact", "dnr": "contact form (Clarity v3)"},
    "/assessment-consultation": {"c": "contact", "tpl": "contact", "dnr": "consult form (GRO-W7 2026-12-08)"},
    "/therapy-consultation": {"c": "contact", "tpl": "contact", "dnr": "consult form (GRO-W7 2026-12-08)"},
    "/coaching-consultation": {"c": "contact", "tpl": "contact", "dnr": "consult form (GRO-W7 2026-12-08)"},
    "/careers": {"c": "careers"},
    "/psychological-assessments": {"c": "service", "tpl": "service", "ovr": [["\\bcost of not knowing\\b", "services"]], "svc": {"service_name": "psychological_assessments", "service_category": "assessment", "rolls_up_to": "assessment_clinical_diagnostics", "service_variant": "comprehensive_diagnostic", "service_modality": "unassigned"}},
    "/specialized-therapy": {"c": "service", "tpl": "service", "svc": {"service_name": "specialized_therapy", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "multispecialty_individual", "service_modality": "unassigned"}},
    "/executive-function-coaching": {"c": "service", "tpl": "service", "svc": {"service_name": "executive_function_coaching", "service_category": "coaching", "rolls_up_to": "coaching_neurodivergent_adults", "service_variant": "coaching_neurodivergent", "service_modality": "unassigned"}},
    "/mental-health-screening": {"c": "service", "tpl": "service", "svc": {"service_name": "mental_health_screening", "service_category": "screening", "rolls_up_to": "assessment_tools_only", "service_variant": "screener_tools_only", "service_modality": "unassigned"}, "dnr": "screener hub (Clarity v3)"},
    "/ocd": {"c": "service", "tpl": "service", "svc": {"service_name": "service_ocd_condition_hub", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "condition_hub_ocd", "service_modality": "unassigned"}},
    "/trauma": {"c": "service", "tpl": "service", "svc": {"service_name": "service_trauma_condition_hub", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "condition_hub_trauma", "service_modality": "unassigned"}},
    "/insomnia": {"c": "service", "tpl": "service", "svc": {"service_name": "service_insomnia_condition_hub", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "condition_hub_insomnia", "service_modality": "unassigned"}},
    "/medication-management": {"c": "service", "tpl": "service", "svc": {"service_name": "service_medication_management", "service_category": "referral", "rolls_up_to": "unassigned", "service_variant": "psychiatric_medication", "service_modality": "unassigned"}},
    "/cbt-i-cbt-n": {"c": "service", "tpl": "service", "svc": {"service_name": "service_cbti_cbtn", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "modality_page_sleep", "service_modality": "unassigned"}},
    "/integrated-care": {"c": "service", "tpl": "service", "svc": {"service_name": "service_integrated_care", "service_category": "therapy", "rolls_up_to": "integrated_care_multiple_services", "service_variant": "integrated_care", "service_modality": "unassigned"}},
    "/neuroaffirmingassessments-therapy": {"c": "service", "tpl": "service", "svc": {"service_name": "service_neuroaffirming_care", "service_category": "assessment", "rolls_up_to": "integrated_care_multiple_services", "service_variant": "assessment_and_therapy", "service_modality": "unassigned"}},
    "/enhancingchronicillnessoutcomes": {"c": "service", "tpl": "service", "svc": {"service_name": "service_chronic_illness_therapy", "service_category": "therapy", "rolls_up_to": "therapy_individual_adults", "service_variant": "health_psychology", "service_modality": "unassigned"}},
    "/pre-surgical-assessment": {"c": "service", "tpl": "service", "svc": {"service_name": "pre_surgical_assessment", "service_category": "assessment", "rolls_up_to": "assessment_clinical_diagnostics", "service_variant": "pre_surgical", "service_modality": "unassigned"}, "dnr": "Clarity v4 (BWT-W3 interim; live embed bc757345 rev 3, read 2026-10-26)"},
    "/kiesakelly": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "kiesa_kelly", "clinician_role": "psychologist", "clinician_specialty_primary": "clinical_diagnostics", "clinician_primary_service": "assessments", "clinician_specialties": ["ocd", "trauma_ptsd", "audhd", "adhd", "autism", "clinical_diagnostics"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/laura-travers-heinig": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "laura_travers_heinig", "clinician_role": "psychologist", "clinician_specialty_primary": "womens_health", "clinician_primary_service": "therapy", "clinician_specialties": ["health_psychology", "insomnia_sleep", "perimenopause_neurodivergence", "trauma_ptsd"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/brittany-lippert": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "brittany_lippert", "clinician_role": "psychologist", "clinician_specialty_primary": "ocd", "clinician_primary_service": "therapy", "clinician_specialties": ["ocd", "anxiety", "trauma_ptsd", "adhd", "autism", "audhd", "couples_relationship_issues", "family_parenting_dynamics", "executive_function", "personality_disorders", "bipolar_psychosis", "lgbtqia_affirming"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/ryan-robertson": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "ryan_robertson", "clinician_role": "therapist", "clinician_specialty_primary": "couples_family_therapy", "clinician_primary_service": "therapy", "clinician_specialties": ["couples_relationship_issues", "family_parenting_dynamics", "ocd", "adhd", "autism", "audhd", "insomnia_sleep"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/shane-thrapp": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "shane_thrapp", "clinician_role": "coach", "clinician_specialty_primary": "executive_function", "clinician_primary_service": "coaching", "clinician_specialties": ["adhd", "autism", "audhd", "executive_function"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/hannah-pollok": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "hannah_pollok", "clinician_role": "therapist", "clinician_specialty_primary": "couples_family_therapy", "clinician_primary_service": "therapy", "clinician_specialties": ["couples_relationship_issues", "family_parenting_dynamics", "adhd", "autism", "audhd", "executive_function", "perimenopause_neurodivergence", "health_psychology", "anxiety", "trauma_ptsd", "chronic_illness"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/bailey-basham": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "bailey_basham", "clinician_role": "therapist", "clinician_specialty_primary": "trauma", "clinician_primary_service": "therapy", "clinician_specialties": ["trauma_ptsd", "couples_relationship_issues", "family_parenting_dynamics", "anxiety", "adhd", "autism", "executive_function"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/abigail-jones": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "abigail_jones", "clinician_role": "therapist", "clinician_specialty_primary": "trauma", "clinician_primary_service": "therapy", "clinician_specialties": ["ocd", "trauma_ptsd", "anxiety", "adhd", "autism", "audhd", "insomnia_sleep", "chronic_illness", "executive_function"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/julie-miller": {"c": "clinician", "tpl": "clinician", "clin": {"clinician_name": "julie_miller", "clinician_role": "therapist", "clinician_specialty_primary": "ocd", "clinician_primary_service": "therapy", "clinician_specialties": ["ocd", "anxiety", "adhd", "autism", "audhd", "chronic_illness", "trauma_ptsd"], "clinician_takes_insurance": false, "clinician_accepting_new": true}},
    "/docs": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "docs", "assessment_category": "ocd", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/asrs": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "asrs", "assessment_category": "adhd", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/aq-10": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "aq_10", "assessment_category": "autism", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/esq-r": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "esq_r", "assessment_category": "executive_function", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/phq-9": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "phq_9", "assessment_category": "depression", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/gad-7": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "gad_7", "assessment_category": "anxiety", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/promis-29": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "promis_29", "assessment_category": "general_health", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/raads-14": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "raads_14", "assessment_category": "autism", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/abo": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "abo", "assessment_category": "autism", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/cat-q": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "cat_q", "assessment_category": "autism", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/pcl-5": {"c": "assessment_tool", "tpl": "screener", "asmt": {"assessment_name": "pcl_5", "assessment_category": "trauma_ptsd", "assessment_age_range": "adult", "assessment_self_scoring": true}, "dnr": "screener page (Clarity v3)"},
    "/emdr-bilateral-stimulation": {"c": "tool", "tpl": "tool"},
    "/meet-us-1": {"c": "team_directory", "tpl": "team_directory"},
    "/news-and-research": {"c": "content_hub", "tpl": "feed"},
    "/in-depth-research": {"c": "content_hub", "tpl": "feed"},
    "/resources": {"c": "content_hub", "tpl": "feed"},
    "/patient-referrals": {"c": "professional", "tpl": "professional"},
    "/practice-facts": {"c": "logistics", "tpl": "logistics"},
    "/client-portal": {"c": "logistics", "dnr": "client portal (Clarity v3)", "auto": false},
    "/emergency-resources-1": {"c": "logistics", "auto": false},
    "/assessments": {"c": "logistics", "auto": false, "dnr": "Clarity v4 (BWT-W3 interim; live embed bc757345 rev 3, read 2026-10-26)"},
    "/privacy-policy": {"c": "utility", "auto": false, "why": "policy page"},
    "/confirmation": {"c": "utility", "dnr": "form-submit landing (Clarity v3)", "auto": false, "why": "form-submit landing; LCI capture path, load-bearing"},
    "/thank-you-page": {"c": "utility", "auto": false, "why": "Wix stock page, noindex"},
    "/cart-page": {"c": "utility", "auto": false, "why": "Wix stock page, noindex"},
    "/preliminary-screening": {"c": "utility", "auto": false, "why": "Wix stock page, noindex; purpose not established (LCI-W1 inventory section 9)", "dnr": "Clarity v4 (BWT-W3 interim; live embed bc757345 rev 3, read 2026-10-26)"}
};

// Families: matched by path prefix after the exact registry misses.
var SW_PAGE_FAMILIES = [
    {"prefix": "/post/", "c": "blog_post", "tpl": "blog"},
    {"prefix": "/info/", "c": "info_landing", "tpl": "info"},
    {"prefix": "/news-and-research/categories/", "c": "content_hub", "tpl": "feed"},
    {"prefix": "/service-page/", "c": "logistics", "auto": false, "dnr": "Wix Bookings service page (Clarity v3)"},
    {"prefix": "/booking-calendar", "c": "logistics", "auto": false, "dnr": "booking flow (Clarity v3)"},
    {"prefix": "/booking-form", "c": "logistics", "auto": false, "dnr": "booking flow (Clarity v3)"},
    {"prefix": "/bookings-checkout", "c": "logistics", "auto": false, "dnr": "booking flow (Clarity v3)"},
    {"prefix": "/account", "c": "utility", "auto": false, "dnr": "members area (Clarity v3)"},
    {"prefix": "/members-area", "c": "utility", "auto": false, "dnr": "members area (Clarity v3)"},
    {"prefix": "/mentalhealthscreening", "c": "utility", "auto": false, "dnr": "legacy screener path, 404 today; kept to mirror Clarity v3, BWT owns removal"}
];

// Paths that 301 (Wix redirect table, read 2026-10-24; /groups measured 2026-12-21, moved here from the registry). The page-list guard fails if the
// pages sitemap lists any of them (Review row 30). Not used at runtime for tracking.
var SW_PAGE_REDIRECTS = {"/25162427": "/", "/25162427a": "/", "/adhd-autism-assessments": "/psychological-assessments", "/adhd-autism-assessments-25162427": "/psychological-assessments", "/adhd-autism-assessments-25162427a": "/psychological-assessments", "/book-online": "/contact", "/catherinecavin": "/abigail-jones", "/chronic-illness-disability": "/info/chronic-illness-and-medical-trauma-therapy-tennessee", "/copy-of-specialized-therapy": "/specialized-therapy", "/dr-kiesa-kelly": "/kiesakelly", "/draft-elements": "/", "/groups": "/info/neurodivergent-affirming-therapy-in-tennessee", "/kathryn-wood": "/bailey-basham", "/kiesakelly1-1": "/kiesakelly", "/michele-bechor-phd": "/meet-us-1", "/scheduling": "/contact", "/services": "/specialized-therapy", "/trauma-ptsd-emdr": "/trauma", "/y-bocs": "/docs", "/service-page/shane-thrapp-adhd-ccsp": "/shane-thrapp"};
var SW_PAGE_REDIRECT_DNR = {"/book-online": "booking flow (Clarity v3)", "/scheduling": "booking flow (Clarity v3)"};

function swNormPath(p) {
    if (!p || typeof p !== 'string') return '/';
    p = p.split('?')[0].split('#')[0].trim().toLowerCase();
    if (p.length > 1) p = p.replace(/\/+$/, '');
    return p || '/';
}

// Resolve a path to its registry entry. Returns { path, c, e } where e is the entry
// (exact page or family); unknown paths return c:'unclassified' with e = null.
function swResolvePage(path) {
    var p = swNormPath(path);
    if (SW_PAGE_REGISTRY.hasOwnProperty(p)) return { path: p, c: SW_PAGE_REGISTRY[p].c, e: SW_PAGE_REGISTRY[p] };
    for (var i = 0; i < SW_PAGE_FAMILIES.length; i++) {
        var f = SW_PAGE_FAMILIES[i];
        var pre = f.prefix;
        if (pre.charAt(pre.length - 1) === '/') {
            if (p.indexOf(pre) === 0) return { path: p, c: f.c, e: f };
        } else if (p === pre || p.indexOf(pre + '/') === 0) {
            return { path: p, c: f.c, e: f };
        }
    }
    return { path: p, c: 'unclassified', e: null };
}

// Derive a path -> attribute-row table (attr = 'svc' | 'clin' | 'asmt'). Rows are the
// registry's own objects (read-only by convention), so a derived copy can never drift.
function swDeriveByPath(attr) {
    var out = {};
    for (var p in SW_PAGE_REGISTRY) {
        if (SW_PAGE_REGISTRY.hasOwnProperty(p) && SW_PAGE_REGISTRY[p][attr]) out[p] = SW_PAGE_REGISTRY[p][attr];
    }
    return out;
}

// Paths whose entry uses a given section template (used by sw-sections-map.js).
function swPathsWithTemplate(tpl) {
    var out = [];
    for (var p in SW_PAGE_REGISTRY) {
        if (SW_PAGE_REGISTRY.hasOwnProperty(p) && SW_PAGE_REGISTRY[p].tpl === tpl) out.push(p);
    }
    return out;
}

// Top-level path segments a session-replay tool (Microsoft Clarity) must never record.
// Sorted, de-duplicated. The cross-copy guard compares this set with the live embed.
function swDoNotRecordSegments() {
    var seen = {}, out = [];
    function add(path) {
        var seg = swNormPath(path).split('/')[1] || '';
        if (seg && !seen[seg]) { seen[seg] = true; out.push(seg); }
    }
    for (var p in SW_PAGE_REGISTRY) if (SW_PAGE_REGISTRY.hasOwnProperty(p) && SW_PAGE_REGISTRY[p].dnr) add(p);
    for (var i = 0; i < SW_PAGE_FAMILIES.length; i++) if (SW_PAGE_FAMILIES[i].dnr) add(SW_PAGE_FAMILIES[i].prefix);
    for (var r in SW_PAGE_REDIRECT_DNR) if (SW_PAGE_REDIRECT_DNR.hasOwnProperty(r)) add(r);
    out.sort();
    return out;
}

    // ====== sw-taxonomies ======
// ============================================================================
// sw-taxonomies.js — Lookup tables for service/clinician/assessment dimensions
// ============================================================================
// These are the site-canonical mappings from URL path → dimension values.
// Updating these here (and republishing Velo) is a one-place change that
// propagates to every event tag via dataLayer.
//
// LCI-W1 (2026-10-26): SERVICE_BY_PATH / CLINICIAN_BY_PATH / ASSESSMENT_BY_PATH are
// GENERATED from sw-page-registry.js. Add or change a page THERE, never here. The GTM
// lookup tables are generated from the registry too (tools/gen_gtm_import.py).
// ============================================================================

// --------------------------------------------------------------------------
// Service / clinician / screener tables: GENERATED from sw-page-registry.js (LCI-W1).
// The derived objects ARE the registry's rows, so these tables cannot drift from it.
// Row-level history comments (e.g. the 2026-08-08 Brittany Lippert notes) are kept in the
// PRE backup: Backups/Lead Conversion Intelligence/2026-10-26 lci-w1-v1 (PRE)/.
// --------------------------------------------------------------------------
// URL path (lowercased, no trailing slash) -> attribute row.
const SERVICE_BY_PATH = swDeriveByPath('svc');
const CLINICIAN_BY_PATH = swDeriveByPath('clin');
const ASSESSMENT_BY_PATH = swDeriveByPath('asmt');

// --------------------------------------------------------------------------
// Form name catalog — canonical names used across generate_lead + form_start
// + form_abandonment events
// --------------------------------------------------------------------------
// Keys are the lowercase UUID portion of the Wix form container element ID
// (i.e., element id `form-<UUID>` resolves via FORM_NAME_BY_ID[<UUID>]).
// Values are the canonical form_name used across generate_lead, form_start,
// and form_abandonment events. Populated 2026-04-28 (Phase 4.4-A) from a
// live crawl of scienceworkshealth.com — 16 unique form UUIDs across 25 pages.
//
// Note on multi-page UUIDs: Wix reuses form instances across pages (same UUID
// rendered on multiple URLs). Lookup is keyed by UUID alone, so a UUID maps
// to a single canonical form_name regardless of submission page. Page-level
// intent is captured separately via `service_context` on the bundle's push.
const FORM_NAME_BY_ID = {
    // Universal "Schedule a free consultation" — primary contact form,
    // placed on /contact, /specialized-therapy, /ocd, /trauma, /pre-surgical-assessment
    '34f61b44-208c-45bd-a3f3-d60372ff9578': 'contact_main',

    // Detailed 9-field assessment inquiry — "Get in Touch with Dr. Kelly for
    // Your Assessment" — on /contact + /psychological-assessments
    '08c9228f-3c88-403e-be5f-f337849d2494': 'assessment_inquiry',

    // Coaching inquiry — "Get in Touch with Shane for Coaching" —
    // on /executive-function-coaching + /shane-thrapp
    'dfe4f28d-84a1-450e-a128-7a6edbf08bf6': 'coaching_inquiry',

    // Service-specific 4-field inquiry forms (Name/Email/Phone/"How can we help?")
    'f763b0f8-7a7a-41d7-9b53-20e255b7fb54': 'ocd_inquiry',      // /ocd
    '05ac8c0a-a579-4fe0-b510-9011052bcfb7': 'trauma_inquiry',   // /trauma
    'a16374e8-f697-4621-83f9-a0f5e9397adf': 'research_inquiry', // /in-depth-research
    '36f23520-c3fe-461a-bd0c-9d5b82365265': 'insomnia_inquiry', // /insomnia (r36 2026-12-21: was missing, so it sent no form_start / form_abandonment)

    // "Do you have questions?" forms — different UUIDs across page contexts
    '2195f02f-e8b3-44d9-a063-9a741cba6261': 'quick_questions',  // /contact, /emdr-bilateral-stimulation, /medication-management, /resources
    'eaac169f-1e15-4f73-992a-5c0bbfaa6f11': 'groups_questions', // /groups

    // /groups dedicated signup ("Select a group below to get started")
    'cf278b73-b8a3-4a13-a9c2-84c2d951076f': 'groups_signup',

    // Newsletter — single-field email subscribe on /in-depth-research
    '7a0e6755-6f6c-47f0-b060-5721e78237b4': 'research_subscribe',

    // Careers application
    '8b77cff6-da02-4f58-8ac4-dfaf47625958': 'careers',

    // Clinician profile forms — one per clinician page
    '3cf5fa46-d0f2-4764-b4b1-eaa2bf274482': 'clinician_kiesa_kelly',          // /psychological-assessments + /kiesakelly
    'e522454a-a18f-40e6-a532-aebe5daed5ea': 'clinician_laura_travers_heinig', // /laura-travers-heinig
    // 2026-08-08: Brittany's form is UNIQUE to her page - not shared, not reassigned.
    // Verified via Googlebot-UA SSR fetch of /brittany-lippert (single form-<uuid> node).
    '35c9fb32-48f7-4a15-bd61-43ce44125a19': 'clinician_brittany_lippert',     // /brittany-lippert
    // 2026-07-07: this shared Wix form instance is reassigned Catherine -> Abigail
    // (Abigail is replacing Catherine, who is departing soon). /catherinecavin AND
    // /abigail-jones render this SAME form UUID. Lead clinician attribution is
    // page-path based (CLINICIAN_BY_PATH -> clinicianAtSubmit), so both pages
    // attribute correctly; only form_name follows the UUID to Abigail in transition.
    'd0a38253-f880-402f-8487-ee52282b757d': 'clinician_abigail_jones',       // /abigail-jones (+ /catherinecavin, shared instance)
    // 2026-07-03: this shared Wix form instance is reassigned Kathryn -> Bailey
    // (Bailey is replacing Kathryn). /kathryn-wood AND /bailey-basham render this
    // SAME form UUID. Lead clinician attribution is page-path based
    // (CLINICIAN_BY_PATH -> clinicianAtSubmit), so both pages attribute correctly;
    // only form_name follows the UUID to Bailey during the transition.
    'e9ea2c38-cdb6-4fe9-a3c3-6cc8d7c1d39b': 'clinician_bailey_basham',       // /bailey-basham (+ /kathryn-wood, shared instance)
    '585c11e1-70a3-43f9-9ad2-094ad71c6793': 'clinician_ryan_robertson',      // /ryan-robertson
    // Hannah Pollok — unique profile-contact-form UUID (captured live 2026-07-03)
    'd3de6b0d-8789-450a-bdff-fc8de409b525': 'clinician_hannah_pollok',       // /hannah-pollok
    // 2026-12-12: Julie Miller - UNIQUE form 'Question: Julie' (created 2026-12-10, clone of Question: Abigail).
    '6ac44d9e-0b5d-4868-a2d9-5440f1dbe8d3': 'clinician_julie_miller'           // /julie-miller
};

// Canonical form_name values, with form_type classification.
// form_type: consult | inquiry | careers | clinician_contact | newsletter | other
// Updated 2026-04-28 (Phase 4.4-A): removed unused therapy_inquiry +
// screening_inquiry; added 7 new keys (ocd/trauma/research_inquiry,
// quick_questions, groups_questions, groups_signup, research_subscribe).
const FORM_META = {
    // Main inquiry forms (universal consultation / detailed intake)
    contact_main:                  { form_type: 'inquiry',           lead_value_estimate: 250 },
    assessment_inquiry:            { form_type: 'inquiry',           lead_value_estimate: 250 },
    coaching_inquiry:              { form_type: 'inquiry',           lead_value_estimate: 250 },

    // Service-specific 4-field inquiry forms
    ocd_inquiry:                   { form_type: 'inquiry',           lead_value_estimate: 250 },
    trauma_inquiry:                { form_type: 'inquiry',           lead_value_estimate: 250 },
    research_inquiry:              { form_type: 'inquiry',           lead_value_estimate: 250 },
    insomnia_inquiry:              { form_type: 'inquiry',           lead_value_estimate: 250 },

    // "Do you have questions?" generic Q&A forms
    quick_questions:               { form_type: 'inquiry',           lead_value_estimate: 250 },
    groups_questions:              { form_type: 'inquiry',           lead_value_estimate: 250 },

    // Group enrollment
    groups_signup:                 { form_type: 'inquiry',           lead_value_estimate: 250 },

    // Newsletter / subscription
    research_subscribe:            { form_type: 'newsletter',        lead_value_estimate: 0   },

    // Careers
    careers:                       { form_type: 'careers',           lead_value_estimate: 0   },

    // Clinician profile forms
    clinician_kiesa_kelly:         { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_laura_travers_heinig:{ form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_catherine_cavin:     { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_kathryn_wood:        { form_type: 'clinician_contact', lead_value_estimate: 250 }, // historical: shared UUID reassigned to Bailey 2026-07-03 (retained for prior leads)
    clinician_ryan_robertson:      { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_hannah_pollok:       { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_bailey_basham:       { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_abigail_jones:       { form_type: 'clinician_contact', lead_value_estimate: 250 },
    clinician_brittany_lippert:    { form_type: 'clinician_contact', lead_value_estimate: 250 }, // 2026-08-08 net-add; unique form instance
    clinician_julie_miller:        { form_type: 'clinician_contact', lead_value_estimate: 250 }  // 2026-12-12 net-add; unique form instance
};

// --------------------------------------------------------------------------
// Phone number registry — maps raw tel: numbers to phone_type values
// --------------------------------------------------------------------------
// As of 2026-04 site crawl: only the main number exists. Additions go here.
const PHONE_TYPE_BY_RAW = {
    '+19312231095': 'main',
    '9312231095':   'main',
    '931-223-1095': 'main',
    '(931) 223-1095': 'main'
};

const PHONE_TYPE_DEFAULT = 'other';

// --------------------------------------------------------------------------
// Email classifier — maps email addresses (lowercased) to email_type values
// --------------------------------------------------------------------------
// email_type: general_inbox | clinical_inbox | billing | careers | ryan_personal | other
// Extend as additional inboxes are surfaced.
const EMAIL_TYPE_BY_ADDRESS = {
    // 'info@scienceworkshealth.com': 'general_inbox',
    // 'contact@scienceworkshealth.com': 'general_inbox',
    // 'kiesa@scienceworkshealth.com': 'clinical_inbox',
    // 'careers@scienceworkshealth.com': 'careers',
    // 'billing@scienceworkshealth.com': 'billing'
};

const EMAIL_TYPE_DEFAULT = 'other';

// --------------------------------------------------------------------------
// Canonical lists — for validation, scoring winner calculations, and
// surfacing "unassigned" when nothing matches
// --------------------------------------------------------------------------
const TOPIC_CLUSTERS = [
    'adhd', 'autism', 'audhd', 'ocd', 'anxiety', 'depression',
    'trauma_ptsd', 'insomnia_sleep', 'chronic_illness', 'substance_use',
    'couples_relationship_issues', 'family_parenting_dynamics',
    'executive_function', 'health_psychology',
    'perimenopause_neurodivergence', 'screener_interpretation',
    'professional_audience', 'clinical_diagnostics', 'unassigned'
];

const SERVICE_INTERESTS = [
    'therapy_individual_adults', 'therapy_individual_teens',
    'therapy_couples', 'therapy_family', 'therapy_parent_management_training',
    'assessment_adhd', 'assessment_autism', 'assessment_clinical_diagnostics',
    'coaching_neurodivergent_adults', 'coaching_neurodivergent_couples', 'coaching_neurodivergent_parents',
    'integrated_care_multiple_services', 'assessment_tools_only', 'clinician_browsing',
    'unassigned'
];

const MODALITIES = [
    'erp', 'icbt',
    'cbt', 'dbt', 'act', 'neurocounseling',
    'emdr', 'cpt',
    'cbt_i', 'cbt_cp',
    'motivational_interviewing',
    'gottman_method', 'family_systems_therapy', 'parent_management_training',
    'ifs', 'somatic_therapy', 'emotion_focused_therapy',
    'multiple_modalities', 'unassigned'
];


// Layer A: derive a coarse service line from an /info slug (keyword rule).
function getInfoService(slug) {
    const s = (slug || '').toLowerCase();
    if (s.indexOf('testing') > -1 || s.indexOf('assessment') > -1 || s.indexOf('evaluation') > -1 || s.indexOf('diagnos') > -1) return 'assessment';
    if (s.indexOf('coaching') > -1 || s.indexOf('coach') > -1) return 'coaching';
    if (s.indexOf('therapy') > -1 || s.indexOf('cbt') > -1 || s.indexOf('erp') > -1 || s.indexOf('trauma') > -1 || s.indexOf('ocd') > -1 || s.indexOf('insomnia') > -1 || s.indexOf('emdr') > -1 || s.indexOf('anxiety') > -1 || s.indexOf('affirming') > -1 || s.indexOf('support') > -1) return 'therapy';
    return 'other';
}

    // ====== sw-tracking ======
// ============================================================================
// sw-tracking.js — Core primitives for ScienceWorks event tracking
// ============================================================================
// Every other sw-*.js module and every page's Velo code uses helpers from
// here. If this file's API changes, downstream pages must be updated.
//
// Contract:
//   - sw_push(eventName, params) is the only sanctioned way to push to
//     window.dataLayer. Don't call dataLayer.push() directly from page code.
//   - sw_push always adds a page/session/user context envelope so every
//     event ships the full context without per-event repetition.
//   - Pure helpers (getPageType, getUtmParams, etc.) don't touch dataLayer —
//     they're called by masterPage.js during bootstrap.
// ============================================================================

// ----- Page-type classifier ------------------------------------------------
// LCI-W1 (2026-10-26): the category comes from sw-page-registry.js, the one source.
// Returns a SW_PAGE_CATEGORIES value; a path nobody classified returns 'unclassified'
// (it used to fall silently into 'other', which is how 20 pages drifted).
function getPageType(pathname) {
    return swResolvePage(pathname).c;
}

// ----- URL parameter helpers ----------------------------------------------
function getUtmParams(search) {
    const qs = search || (typeof window !== 'undefined' ? window.location.search : '');
    if (!qs) return {};
    const params = new URLSearchParams(qs);
    const out = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(k => {
        const v = params.get(k);
        if (v) out[k] = v;
    });
    return out;
}

// ----- Device classification ----------------------------------------------
// desktop | tablet | mobile
// User-agent sniffing is brittle but matches GA4's own client classification.
// This echoes GA4's device_category so reports line up.
function getDeviceClass(userAgent) {
    const ua = (userAgent || (typeof navigator !== 'undefined' ? navigator.userAgent : '') || '').toLowerCase();
    if (/ipad|tablet|android(?!.*mobile)|kindle|silk/i.test(ua)) return 'tablet';
    if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) return 'mobile';
    return 'desktop';
}

// ----- Traffic-source classifier ------------------------------------------
// Derives a simplified first-touch channel from referrer + UTM params.
// Returns: organic | paid_search | paid_social | organic_social | email |
//          ai_referral | referral | direct | other
//
// v2 (2026-09-30): matches on the PARSED HOSTNAME, anchored at a label boundary.
// v1 ran unanchored substring regexes over the full referrer URL, so `t\.co`
// (Twitter's shortener) matched inside "chatgp[t.co]m" and "medicatconnec[t.co]m"
// and filed both as organic_social; `google\.` filed mail.google.com as organic
// search. v2 adds the ai_referral bucket (AI assistants, by referrer host OR by
// utm_source - ChatGPT tags outbound links utm_source=chatgpt.com), checks email
// and AI hosts BEFORE the generic google/yahoo search rules, and counts Brave /
// Startpage / Kagi as search. Bump TRAFFIC_CLASSIFIER_VERSION on any rule change:
// sw-first-touch.js re-derives a returning device's stored first touch when the
// version it was classified under differs.
// v3 (2026-12-17, AIC-W11): adds the first-touch-only 'untracked_link' label
// (getFirstTouchSource below). getTrafficSource itself is unchanged.
const TRAFFIC_CLASSIFIER_VERSION = '3';

const _AI_HOSTS = ['chatgpt.com', 'chat.openai.com', 'openai.com', 'perplexity.ai',
    'gemini.google.com', 'bard.google.com', 'copilot.microsoft.com', 'copilot.com',
    'copilot.cloud.microsoft',
    'claude.ai', 'meta.ai', 'you.com', 'phind.com', 'poe.com', 'deepseek.com',
    'chat.mistral.ai', 'grok.com'];
const _AI_UTM_SOURCES = ['chatgpt.com', 'chatgpt', 'openai', 'openai.com', 'perplexity',
    'perplexity.ai', 'gemini', 'copilot', 'copilot.com', 'claude', 'claude.ai', 'meta.ai', 'grok'];
const _EMAIL_HOSTS = ['mail.google.com', 'com.google.android.gm', 'outlook.live.com',
    'outlook.office.com', 'outlook.office365.com', 'mail.yahoo.com', 'mail.proton.me',
    'protonmail.com', 'mail.aol.com'];
const _SEARCH_HOSTS = ['bing.com', 'duckduckgo.com', 'ecosia.org', 'qwant.com',
    'search.brave.com', 'startpage.com', 'kagi.com', 'yandex.com', 'baidu.com',
    'com.google.android.googlequicksearchbox'];
const _SOCIAL_HOSTS = ['facebook.com', 'fb.com', 'instagram.com', 'linkedin.com',
    'lnkd.in', 'twitter.com', 'x.com', 't.co', 'tiktok.com', 'pinterest.com',
    'reddit.com'];

// host === domain, or host is a subdomain of it. Never a bare substring.
function _hostIs(host, domain) {
    return host === domain || host.slice(-(domain.length + 1)) === '.' + domain;
}
function _hostIn(host, list) {
    for (let i = 0; i < list.length; i++) { if (_hostIs(host, list[i])) return true; }
    return false;
}
// Accepts a full referrer URL ("https://chatgpt.com/") OR a bare hostname
// ("chatgpt.com", as stored in sw_ft_referrer_domain). '' when unparseable.
function _refHost(referrer) {
    const r = String(referrer || '').trim().toLowerCase();
    if (!r) return '';
    if (/^[a-z0-9.-]+$/.test(r)) return r;
    try { return new URL(r).hostname.toLowerCase(); } catch (e) { return ''; }
}

function getTrafficSource(referrer, utm) {
    const r = String(referrer || '').trim();
    const host = _refHost(r);
    const src = (utm && utm.utm_source || '').toLowerCase();
    const med = (utm && utm.utm_medium || '').toLowerCase();

    // UTM-driven classifications (explicit beats inferred)
    if (med === 'cpc' || med === 'paid' || med === 'ppc' || med === 'paid_search') return 'paid_search';
    if (med === 'paid_social' || med === 'social_paid' || med === 'social-paid') return 'paid_social';
    if (med === 'email') return 'email';
    if (src && _AI_UTM_SOURCES.indexOf(src) !== -1) return 'ai_referral';
    if (med === 'organic') return 'organic';
    if (med === 'referral') return 'referral';
    if (med === 'social' || med === 'organic_social') return 'organic_social';

    // Referrer-driven classifications (hostname, label-anchored; order matters:
    // AI + email hosts live under google/yahoo/microsoft and must win first)
    if (!r) return 'direct';
    if (host) {
        if (_hostIn(host, _AI_HOSTS)) return 'ai_referral';
        if (_hostIn(host, _EMAIL_HOSTS)) return 'email';
        if (/(^|\.)google\.[a-z.]+$/.test(host) || /(^|\.)yahoo\.[a-z.]+$/.test(host)) return 'organic';
        if (_hostIn(host, _SEARCH_HOSTS)) return 'organic';
        if (_hostIn(host, _SOCIAL_HOSTS)) return 'organic_social';
        // Self-referral (same-domain) collapses to direct
        const pageHost = (typeof window !== 'undefined' && window.location && window.location.hostname || '').toLowerCase();
        if (pageHost && _hostIs(host, pageHost.replace(/^www\./, ''))) return 'direct';
    }
    return 'referral';
}

// ----- First-touch classifier (v3, 2026-12-17, AIC-W11, Ryan D25) ----------
// A FIRST visit with no referrer and no UTM at all, landing on a deep page, is
// labelled 'untracked_link' instead of 'direct'. Most AI-assistant clicks (Claude,
// Copilot, ChatGPT business, the desktop and phone apps) arrive exactly like this,
// but so do links from email apps, texts and Slack: the bucket is an UPPER BOUND on
// hidden AI traffic, never an AI count, and it never returns 'ai_referral'.
// Deep = the page registry's category (sw-page-registry.js), so the set follows the
// registry: blog posts, /info pages, tools and screeners, clinician bios, service
// pages and the professional page (Ryan, 2026-12-17). Home, contact and consult
// pages, careers, the team directory, content hubs, logistics, utility pages and
// every unregistered path stay 'direct'. Any referrer (self-referral included) or
// any UTM tag keeps the v2 answer. Used ONLY for the first-touch label
// (sw-first-touch.js); the per-page traffic_source and the session entry_method
// still come from getTrafficSource.
const _DEEP_LINK_CATEGORIES = ['blog_post', 'info_landing', 'tool', 'assessment_tool',
    'clinician', 'service', 'professional'];
function isDeepLinkPath(pathname) {
    try { return _DEEP_LINK_CATEGORIES.indexOf(swResolvePage(pathname || '/').c) !== -1; }
    catch (e) { return false; }
}
function getFirstTouchSource(referrer, utm, landingPath) {
    const base = getTrafficSource(referrer, utm);
    if (base !== 'direct') return base;
    if (String(referrer || '').trim()) return base;
    const u = utm || {};
    if (u.utm_source || u.utm_medium || u.utm_campaign) return base;
    return isDeepLinkPath(landingPath) ? 'untracked_link' : base;
}

// ----- Referrer-domain extractor ------------------------------------------
function getReferrerDomain(referrer) {
    if (!referrer) return '';
    try { return new URL(referrer).hostname.toLowerCase(); }
    catch (e) { return ''; }
}

// ----- Entry method classifier (used for view_service / _blog_post / etc.) -
// direct | organic_search | paid_social | internal_navigation | email | ai_referral | referral | other
function getEntryMethod(referrer, utm) {
    // If we're inside a session (pushed from session state, not first hit)
    // the caller passes a prior-page flag — see sw-session.js
    const src = getTrafficSource(referrer, utm);
    if (src === 'organic') return 'organic_search';
    if (src === 'paid_search') return 'paid_search';
    if (src === 'paid_social') return 'paid_social';
    if (src === 'email') return 'email';
    if (src === 'ai_referral') return 'ai_referral';
    if (src === 'referral') return 'referral';
    if (src === 'direct') return 'direct';
    return 'other';
}

// ----- dataLayer push wrapper ---------------------------------------------
// The ONLY sanctioned path for ScienceWorks code to push into dataLayer.
// Adds the standard context envelope to every push so GTM's triggers and
// the Google Tag's user-property reads always see the same shape.
//
// The envelope is populated by masterPage.js on page load and held in
// window.__sw_context. sw_push reads from it on every call so late pushes
// (e.g., form submit 5 minutes after page load) still carry fresh context.
function sw_push(eventName, params) {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];

    const ctx = window.__sw_context || {};
    const payload = Object.assign(
        { event: eventName, _sw_schema_version: 1 },
        ctx,
        params || {}
    );

    // Stamp a sequence number + epoch so late-arriving events can be ordered
    // in BigQuery export if needed.
    window.__sw_seq = (window.__sw_seq || 0) + 1;
    payload._sw_event_seq = window.__sw_seq;
    payload._sw_event_ts_ms = Date.now();

    window.dataLayer.push(payload);
}

// ----- Safe localStorage / sessionStorage shims ---------------------------
// Both reads and writes can throw in private-browsing modes and cross-origin
// iframe contexts. These helpers swallow errors and return sensible
// fallbacks so the tracking code never crashes the page.
function safeGetLocal(key, fallback) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return fallback;
        const v = window.localStorage.getItem(key);
        return v == null ? fallback : v;
    } catch (e) { return fallback; }
}

function safeSetLocal(key, value) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return false;
        window.localStorage.setItem(key, value);
        return true;
    } catch (e) { return false; }
}

function safeGetSession(key, fallback) {
    try {
        if (typeof window === 'undefined' || !window.sessionStorage) return fallback;
        const v = window.sessionStorage.getItem(key);
        return v == null ? fallback : v;
    } catch (e) { return fallback; }
}

function safeSetSession(key, value) {
    try {
        if (typeof window === 'undefined' || !window.sessionStorage) return false;
        window.sessionStorage.setItem(key, value);
        return true;
    } catch (e) { return false; }
}

// ----- JSON-safe storage shims --------------------------------------------
function readJSON(store, key, fallback) {
    const raw = store === 'local' ? safeGetLocal(key, null) : safeGetSession(key, null);
    if (raw == null) return fallback;
    try { return JSON.parse(raw); }
    catch (e) { return fallback; }
}

function writeJSON(store, key, value) {
    const raw = JSON.stringify(value);
    return store === 'local' ? safeSetLocal(key, raw) : safeSetSession(key, raw);
}

// ============================================================================
// Click context tracker — installs a single document-level click listener
// (capture phase) that decorates dataLayer with click-context dimensions BEFORE
// GTM's auto-listener fires its native click trigger. The decoration powers
// the GTM-side click tags (cta_click, outbound_click, image_click,
// file_download, content_share) by populating their referenced DLVs:
// dlv_scroll_at_click, dlv_time_on_page_seconds, dlv_cta_label, dlv_cta_location,
// dlv_cta_variant, dlv_cta_position_percent, dlv_cta_viewport_time_seconds,
// dlv_prior_cta_clicks_in_session.
//
// CTA classification is hybrid:
//   1. data-cta-label / data-cta-location / data-cta-variant attrs on the
//      element (or up to 3 ancestors) — explicit override.
//   2. Regex: text matches /book now|schedule|.../, OR href matches
//      /(contact|booking|book|schedule)/, AND element is button-like.
//   3. Otherwise: not a CTA — generic click context still pushed so non-CTA
//      click tags (outbound/image/file/share) still get scroll_at_click
//      and time_on_page_seconds populated.
//
// Pushes a `sw_click_context` event with generic + cta-specific keys, AND
// a `cta_click` event when classified — covering both possible GTM trigger
// shapes for the cta_click tag (native click trigger reading DLVs vs custom
// event trigger on `cta_click`).
// ============================================================================

let __sw_page_ready_ts = 0;
let __sw_cta_view_starts = null;
let __sw_cta_view_accums = null;
let __sw_cta_intersection_observer = null;
let __sw_cta_observed = null;   // GTM-W2: elements already handed to the observer
let __sw_cta_observed_list = [];   // VLOG r35 (2026-12-20): observed CTA elements in order (cap 60), read by getCtaViewTotals

const CTA_TEXT_PATTERN = /\b(book\s*now|book\s*online|schedule|get\s*started|contact\s*us|book\s*(an\s*)?appointment|sign\s*up|join\s*(now|us)|start\s*here)\b/i;
const CTA_HREF_PATTERN = /\/(contact|booking|book|schedule|signup|apply|appointment)(\b|\/|$)/i;
const CTA_BUTTON_CLASSES = /\b(wixui-button|button|btn|cta)\b/i;
// SFC-W9 (2026-10-12): booking DEEP LINKS a consult button may target instead of /contact.
// ONE list, read by both CTA emitters (__sw_classifyCta below and the /info listener in the
// bootstrap). Exact site path + hash only: a bare /psychological-assessments hub link is NOT a
// booking CTA, and no other host ever matches. Guard: harness/test_booking_deeplink.js.
const SW_BOOKING_DEEPLINKS = ['/psychological-assessments#schedule'];
function __sw_isBookingDeepLink(href) {
    try {
        const m = String(href || '').toLowerCase().match(/^(?:https?:\/\/(?:www\.)?scienceworkshealth\.com)?(\/[^?#]*)(?:\?[^#]*)?(#[^?]*)?$/);
        if (!m) return false;
        const key = (m[1].replace(/\/+$/, '') || '/') + (m[2] || '');
        return SW_BOOKING_DEEPLINKS.indexOf(key) > -1;
    } catch (e) { return false; }
}
// GRO-W7 (2026-12-08): a CONSULT page is any registry page of category 'contact' (/contact and the
// standalone consult pages). Both CTA emitters ask the registry, so a new consult page counts the
// moment it is registered. Same-site paths only; query and hash ignored. Guard: harness/test_consult_link.js.
function __sw_isConsultLink(href) {
    try {
        const m = String(href || '').toLowerCase().match(/^(?:https?:\/\/(?:www\.)?scienceworkshealth\.com)?(\/[^?#]*)(?:\?[^#]*)?(?:#[^?]*)?$/);
        if (!m) return false;
        return swResolvePage(m[1]).c === 'contact';
    } catch (e) { return false; }
}

function initClickContext() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    if (window.__sw_click_context_installed) return;
    window.__sw_click_context_installed = true;

    __sw_page_ready_ts = Date.now();
    if (typeof WeakMap !== 'undefined') {
        __sw_cta_view_starts = new WeakMap();
        __sw_cta_view_accums = new WeakMap();
    }
    if (typeof WeakSet !== 'undefined') __sw_cta_observed = new WeakSet();

    if (typeof IntersectionObserver !== 'undefined' && __sw_cta_view_starts) {
        __sw_cta_intersection_observer = new IntersectionObserver(function (entries) {
            const now = Date.now();
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    if (!__sw_cta_view_starts.has(entry.target)) {
                        __sw_cta_view_starts.set(entry.target, now);
                    }
                } else {
                    const start = __sw_cta_view_starts.get(entry.target);
                    if (start) {
                        const accum = __sw_cta_view_accums.get(entry.target) || 0;
                        __sw_cta_view_accums.set(entry.target, accum + (now - start));
                        __sw_cta_view_starts.delete(entry.target);
                    }
                }
            });
        }, { threshold: 0.5 });
        __sw_observeCtaCandidates();
        // Re-scan for late-hydrated Wix CTAs. GTM-W2: was every 2 s for the first 10 s only;
        // now on a widening schedule out to 120 s. Each pass skips elements already observed.
        CTA_RESCAN_SCHEDULE_MS.forEach(function (ms) {
            setTimeout(__sw_observeCtaCandidates, ms);
        });
    }

    document.addEventListener('click', __sw_handleClickEvent, true);
}

// GTM-W2 (2026-10-27): observe what the CLASSIFIER accepts, never a separate selector.
// The old selector 'a.wixui-button, a[class*="button"], button, [data-cta-label]' could not
// match an in-article Ricos prose link (no button class), so every in-article CTA was never
// observed and cta_viewport_time_seconds read 0 for exactly the CTAs the program measures.
// Candidates are the same 'a, button' set the click handler resolves via closest(); the
// predicate is __sw_classifyCta itself, so observation and classification cannot drift apart.
const CTA_OBSERVE_SELECTOR = 'a, button';
const CTA_RESCAN_SCHEDULE_MS = [2000, 4000, 6000, 8000, 10000, 15000, 20000, 30000, 45000, 60000, 90000, 120000];

function __sw_observeCtaCandidates() {
    if (!__sw_cta_intersection_observer || typeof document === 'undefined') return;
    const candidates = document.querySelectorAll(CTA_OBSERVE_SELECTOR);
    candidates.forEach(function (el) {
        if (__sw_cta_observed && __sw_cta_observed.has(el)) return;
        let cta = null;
        try { cta = __sw_classifyCta(el); } catch (e) { cta = null; }
        if (!cta) return;
        try {
            __sw_cta_intersection_observer.observe(el);
            if (__sw_cta_observed) __sw_cta_observed.add(el);
            if (__sw_cta_observed_list.length < 60) __sw_cta_observed_list.push(el);   // VLOG r35
        } catch (e) { /* never crash the page */ }
    });
}

// BCI-W3 (2026-09-02): /post lane helpers.
// __sw_isPostPath gates the href-only relaxation in __sw_classifyCta to blog
// posts only. __sw_isInArticle implements Ryan's 2026-09-01 chrome-CTA ruling:
// site header/footer CTAs are KEPT and FLAGGED rather than excluded, and the
// filter is enforced in the lake reader (post_cta_events, in_article_only=True).
// The article-container test was MEASURED 2026-09-01 across 4 posts / 22 links
// with zero errors. __sw_detectLocation is NOT usable for this - Wix emits no
// semantic <header>/<footer>, so it returns 'body' for 3 of the 4 chrome CTAs.
function __sw_isPostPath() {
    try {
        const p = ((window.location && window.location.pathname) || '').toLowerCase();
        return p.indexOf('/post/') === 0;
    } catch (e) { return false; }
}

function __sw_isInArticle(el) {
    try {
        if (!el || typeof document === 'undefined') return false;
        const container = document.querySelector('main, [data-hook="post-content"], article');
        return !!(container && container.contains(el));
    } catch (e) { return false; }
}

function __sw_classifyCta(el) {
    // 1) Explicit data-cta-* attrs (search element + 3 ancestors)
    let cur = el;
    for (let i = 0; i < 4 && cur; i++) {
        if (cur.dataset && cur.dataset.ctaLabel) {
            return {
                source: 'explicit',
                label: cur.dataset.ctaLabel,
                location: cur.dataset.ctaLocation || '',
                variant: cur.dataset.ctaVariant || ''
            };
        }
        cur = cur.parentElement;
    }
    // 2) Regex auto-classifier
    const text = (el.textContent || el.getAttribute('aria-label') || '').trim();
    const href = el.getAttribute('href') || '';
    const cls = (typeof el.className === 'string') ? el.className : '';
    const isButtonish = CTA_BUTTON_CLASSES.test(cls) || el.tagName === 'BUTTON';
    // BCI-W3 (2026-09-02): on /post ONLY, an href match alone classifies.
    // In-article blog CTAs are Ricos prose links carrying no button class, so
    // the unconditional `if (!isButtonish) return null` here made every blog CTA
    // invisible to the classifier - /post cta_click was 0 rows all-time.
    // The TEXT branch keeps its button-like requirement on EVERY lane:
    // CTA_TEXT_PATTERN matches ordinary prose ("schedule an evaluation") and
    // would otherwise promote every phrase link in an article to a CTA.
    const hrefHit = CTA_HREF_PATTERN.test(href) || __sw_isBookingDeepLink(href)  // SFC-W9: booking deep links
        || __sw_isConsultLink(href);  // GRO-W7: registry consult pages
    if (!isButtonish && !(__sw_isPostPath() && hrefHit)) return null;
    if (CTA_TEXT_PATTERN.test(text) || hrefHit) {
        return {
            source: 'regex',
            label: __sw_slugify(text || el.id || 'cta'),
            location: __sw_detectLocation(el),
            variant: __sw_detectVariant(el)
        };
    }
    return null;
}

function __sw_slugify(s) {
    return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60);
}

function __sw_detectLocation(el) {
    let cur = el;
    for (let i = 0; i < 8 && cur; i++) {
        const tag = (cur.tagName || '').toLowerCase();
        const id = (cur.id || '').toLowerCase();
        if (tag === 'header' || /header|nav/.test(id)) return 'header';
        if (tag === 'footer' || /footer/.test(id)) return 'footer';
        if (tag === 'aside' || /sidebar|aside/.test(id)) return 'sidebar';
        cur = cur.parentElement;
    }
    return 'body';
}

function __sw_detectVariant(el) {
    const cls = ((typeof el.className === 'string') ? el.className : '').toLowerCase();
    if (/primary|cta-primary/.test(cls)) return 'primary';
    if (/secondary|cta-secondary/.test(cls)) return 'secondary';
    if (/wixui-button/.test(cls)) return 'primary';
    return 'default';
}

function __sw_getScrollAtClickPercent() {
    try {
        const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight;
        if (docHeight <= 0) return 0;
        return Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
    } catch (e) { return 0; }
}

// WS-B Phase 3 (T-4): shared exported helper so sw-scroll.js (and others) can
// reuse the click-time scroll-% math. No behavior change to the private caller.
function getScrollAtClickPercent() { return __sw_getScrollAtClickPercent(); }

// VLOG r35 (2026-12-20): read-only CTA on-screen totals for the visit log (sw-visit-log.js). For each CTA the observer
// watches (in the order first observed, at most 30, skipping ones no longer in the page): its label, location,
// whether it sits in the article, and ms = total time it has been at least half visible since first observed,
// including a stretch still running. Reads the observer's own maps; changes nothing the click tags read.
function getCtaViewTotals(now) {
    const out = [];
    try {
        if (!__sw_cta_view_accums || !__sw_cta_view_starts) return out;
        const t = (typeof now === 'number') ? now : Date.now();
        for (let i = 0; i < __sw_cta_observed_list.length && out.length < 30; i++) {
            const el = __sw_cta_observed_list[i];
            if (!el || el.isConnected === false) continue;
            let cta = null;
            try { cta = __sw_classifyCta(el); } catch (e) { cta = null; }
            if (!cta) continue;
            const start = __sw_cta_view_starts.get(el);
            const ms = (__sw_cta_view_accums.get(el) || 0) + (start ? Math.max(0, t - start) : 0);
            out.push({ el: el, label: cta.label || '', location: cta.location || '', in_article: __sw_isInArticle(el), ms: ms });
        }
    } catch (e) { /* never crash the page */ }
    return out;
}

// r36 (2026-12-21): where a link sits, for the visit log's internal_link_click. position_percent and in_article use
// the CTA click's own functions. in_text is set on blog posts only: true inside the post body, false elsewhere
// (on a post, in_article is also true for the blog category menu above the article and the related posts below it).
function getLinkPlace(el) {
    const out = { position_percent: __sw_getCtaPositionPercent(el), in_article: __sw_isInArticle(el) };
    if (__sw_isPostPath()) out.in_text = !!(el.closest && el.closest('[data-hook="post-description"]'));
    return out;
}

function __sw_getTimeOnPageSeconds() {
    if (!__sw_page_ready_ts) return 0;
    return Math.floor((Date.now() - __sw_page_ready_ts) / 1000);
}

function __sw_getCtaViewportTimeSeconds(el) {
    if (!__sw_cta_view_accums) return 0;
    let accum = __sw_cta_view_accums.get(el) || 0;
    const start = __sw_cta_view_starts.get(el);
    if (start) accum += (Date.now() - start);
    return Math.floor(accum / 1000);
}

function __sw_getPriorCtaClicksInSession() {
    try {
        const v = parseInt(window.sessionStorage.getItem('__sw_cta_clicks') || '0', 10);
        return isFinite(v) ? v : 0;
    } catch (e) { return 0; }
}

function __sw_incrementCtaClicksInSession() {
    try {
        window.sessionStorage.setItem('__sw_cta_clicks', String(__sw_getPriorCtaClicksInSession() + 1));
    } catch (e) { /* ignore */ }
}

function __sw_getCtaPositionPercent(el) {
    try {
        const rect = el.getBoundingClientRect();
        const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        if (docHeight <= 0) return 0;
        const absTop = rect.top + window.scrollY;
        return Math.min(100, Math.max(0, Math.round((absTop / docHeight) * 100)));
    } catch (e) { return 0; }
}

function __sw_handleClickEvent(ev) {
    try {
        const el = ev.target && ev.target.closest && ev.target.closest('a, button');
        const cta = el ? __sw_classifyCta(el) : null;
        // GTM-W2: read the PRIOR count before this click increments it. The old order
        // (increment, then push) made prior_cta_clicks_in_session count the current click.
        const prior = __sw_getPriorCtaClicksInSession();
        __sw_pushClickContext(el, cta);
        if (cta) {
            __sw_incrementCtaClicksInSession();
            __sw_pushCtaClick(el, cta, prior);
        }
    } catch (e) { /* never crash the page */ }
}

function __sw_pushClickContext(el, cta) {
    if (typeof window === 'undefined' || !window.dataLayer) return;
    const payload = {
        event: 'sw_click_context',
        scroll_at_click: __sw_getScrollAtClickPercent(),
        time_on_page_seconds: __sw_getTimeOnPageSeconds()
    };
    if (cta && el) {
        payload.cta_label = cta.label || '';
        payload.cta_location = cta.location || '';
        payload.cta_variant = cta.variant || '';
        payload.cta_position_percent = __sw_getCtaPositionPercent(el);
        payload.cta_viewport_time_seconds = __sw_getCtaViewportTimeSeconds(el);
        payload.prior_cta_clicks_in_session = __sw_getPriorCtaClicksInSession();
        payload._sw_cta_classifier = cta.source;
    }
    window.dataLayer.push(payload);
}

function __sw_pushCtaClick(el, cta, prior) {
    if (typeof window === 'undefined') return;
    sw_push('cta_click', {
        cta_label: cta.label || '',
        cta_location: cta.location || '',
        cta_variant: cta.variant || '',
        cta_position_percent: __sw_getCtaPositionPercent(el),
        cta_viewport_time_seconds: __sw_getCtaViewportTimeSeconds(el),
        prior_cta_clicks_in_session: prior,
        scroll_at_click: __sw_getScrollAtClickPercent(),
        time_on_page_seconds: __sw_getTimeOnPageSeconds(),
        // BCI-W3 (2026-09-02): chrome CTAs are kept and flagged, never dropped
        // at the classifier - a footer "Schedule Online!" click after reading a
        // post IS a blog-driven conversion. Consumers must filter via the lake
        // reader, not by convention.
        cta_in_article: __sw_isInArticle(el),
        _sw_cta_classifier: cta.source
    });
}

    // ====== sw-first-touch ======
// ============================================================================
// sw-first-touch.js — First-touch attribution (frozen on first visit)
// ============================================================================
// Captures the 11 "first_*" user-scoped attributes on the very first session,
// then freezes them forever (absent localStorage wipe or device change). These
// are the dimensions that answer "how did this user originally find us" in
// GA4 attribution reports.
//
// All write-once: once a value is in localStorage under its first_* key,
// subsequent calls to maybeSet are no-ops. getAll reads what's there.
//
// Lightweight note: three of these (first_blog_post_viewed, first_service_viewed,
// first_clinician_viewed) get written by page-specific view events in later
// phases, not by masterPage bootstrap — they need to know what page the user
// actually landed on, which we only know once that page's code runs.
// ============================================================================

// Records which traffic-classifier version produced sw_ft_traffic_source, so a
// rule change can re-derive a returning device's stored first touch (below).
const LS_FT_CLASSIFIER_V = 'sw_ft_classifier_v';

const LS_KEYS = {
    first_traffic_source:    'sw_ft_traffic_source',
    first_utm_source:        'sw_ft_utm_source',
    first_utm_medium:        'sw_ft_utm_medium',
    first_utm_campaign:      'sw_ft_utm_campaign',
    first_landing_page:      'sw_ft_landing_page',
    first_referrer_domain:   'sw_ft_referrer_domain',
    first_device_class:      'sw_ft_device_class',
    first_blog_post_viewed:  'sw_ft_blog_post_viewed',
    first_service_viewed:    'sw_ft_service_viewed',
    first_clinician_viewed:  'sw_ft_clinician_viewed'
};

// ----- Called once by masterPage.js on the very first session --------------
// Sets the first 7 attributes. The three page-specific ones get set later by
// their respective view events (see maybeSetFirstBlogPost, etc.).
function maybeSetFirstTouchBootstrap(pathname, referrer, utm, userAgent) {
    // If any first_* key already exists, the user has been here before and we
    // don't overwrite their first-touch TRAIL. The one exception is the channel
    // LABEL: if it was classified under an older classifier version, re-derive
    // it from the stored first-touch referrer domain + UTMs + landing page (the
    // original inputs, not today's visit). Nothing else is rewritten. v3 added the
    // landing page: without it a stored 'direct' could never become 'untracked_link'.
    if (safeGetLocal(LS_KEYS.first_traffic_source, null) != null) {
        try {
            if (safeGetLocal(LS_FT_CLASSIFIER_V, '') !== TRAFFIC_CLASSIFIER_VERSION) {
                const healed = getFirstTouchSource(
                    safeGetLocal(LS_KEYS.first_referrer_domain, ''),
                    { utm_source:   safeGetLocal(LS_KEYS.first_utm_source, ''),
                      utm_medium:   safeGetLocal(LS_KEYS.first_utm_medium, ''),
                      utm_campaign: safeGetLocal(LS_KEYS.first_utm_campaign, '') },
                    safeGetLocal(LS_KEYS.first_landing_page, ''));
                if (healed) safeSetLocal(LS_KEYS.first_traffic_source, healed);
                safeSetLocal(LS_FT_CLASSIFIER_V, TRAFFIC_CLASSIFIER_VERSION);
            }
        } catch (e) { /* non-fatal: keep the stored label */ }
        return;
    }

    const utmObj = utm || {};
    const trafficSource = getFirstTouchSource(referrer, utmObj, pathname || '/');
    const referrerDomain = getReferrerDomain(referrer);
    const deviceClass = getDeviceClass(userAgent);
    safeSetLocal(LS_FT_CLASSIFIER_V, TRAFFIC_CLASSIFIER_VERSION);

    safeSetLocal(LS_KEYS.first_traffic_source,  trafficSource);
    safeSetLocal(LS_KEYS.first_utm_source,      utmObj.utm_source   || '');
    safeSetLocal(LS_KEYS.first_utm_medium,      utmObj.utm_medium   || '');
    safeSetLocal(LS_KEYS.first_utm_campaign,    utmObj.utm_campaign || '');
    safeSetLocal(LS_KEYS.first_landing_page,    pathname || '/');
    safeSetLocal(LS_KEYS.first_referrer_domain, referrerDomain || '');
    safeSetLocal(LS_KEYS.first_device_class,    deviceClass);
}

// ----- Page-specific first-touch setters (idempotent) ----------------------
function maybeSetFirstBlogPost(postTitle) {
    if (!postTitle) return;
    if (safeGetLocal(LS_KEYS.first_blog_post_viewed, null) != null) return;
    safeSetLocal(LS_KEYS.first_blog_post_viewed, String(postTitle));
}

function maybeSetFirstService(serviceName) {
    if (!serviceName) return;
    if (safeGetLocal(LS_KEYS.first_service_viewed, null) != null) return;
    safeSetLocal(LS_KEYS.first_service_viewed, String(serviceName));
}

function maybeSetFirstClinician(clinicianName) {
    if (!clinicianName) return;
    if (safeGetLocal(LS_KEYS.first_clinician_viewed, null) != null) return;
    safeSetLocal(LS_KEYS.first_clinician_viewed, String(clinicianName));
}

// ----- Read-all for dataLayer push ----------------------------------------
function getAllFirstTouchAttrs() {
    return {
        first_traffic_source:    safeGetLocal(LS_KEYS.first_traffic_source, ''),
        first_utm_source:        safeGetLocal(LS_KEYS.first_utm_source, ''),
        first_utm_medium:        safeGetLocal(LS_KEYS.first_utm_medium, ''),
        first_utm_campaign:      safeGetLocal(LS_KEYS.first_utm_campaign, ''),
        first_landing_page:      safeGetLocal(LS_KEYS.first_landing_page, ''),
        first_referrer_domain:   safeGetLocal(LS_KEYS.first_referrer_domain, ''),
        first_device_class:      safeGetLocal(LS_KEYS.first_device_class, ''),
        first_blog_post_viewed:  safeGetLocal(LS_KEYS.first_blog_post_viewed, ''),
        first_service_viewed:    safeGetLocal(LS_KEYS.first_service_viewed, ''),
        first_clinician_viewed:  safeGetLocal(LS_KEYS.first_clinician_viewed, '')
    };
}

    // ====== sw-session ======
// ============================================================================
// sw-session.js — Session state management
// ============================================================================
// Tracks session_number, is_new_user, entry_method, session_start_ts, and
// page sequence within a session. Uses sessionStorage (tab-scoped) + a small
// localStorage key to bridge across sessions for visit counting.
//
// GA4 uses a 30-minute inactivity timeout to define a session boundary;
// this module does the same so our numbers line up with GA4's internal model.
//
// This module does NOT push to dataLayer. It provides pure getters; the
// bootstrap in masterPage.js reads and pushes.
// ============================================================================

const SESSION_TIMEOUT_MS = 30 * 60 * 1000;       // 30 min GA4 convention
const LS_KEY_VISIT_COUNT = 'sw_visit_count';      // number of distinct sessions ever
const LS_KEY_LAST_VISIT_MS = 'sw_last_visit_ms';  // timestamp of last activity

const SS_KEY_SESSION_ID = 'sw_session_id';
const SS_KEY_SESSION_NUMBER = 'sw_session_number';
const SS_KEY_SESSION_START_MS = 'sw_session_start_ms';
const SS_KEY_SESSION_ENTRY_METHOD = 'sw_session_entry_method';
const SS_KEY_SESSION_ENTRY_PAGE = 'sw_session_entry_page';
const SS_KEY_SESSION_PAGE_COUNT = 'sw_session_page_count';
const SS_KEY_IS_NEW_USER = 'sw_is_new_user';

// ----- Build / fetch the session context on every page load ---------------
// Called once by masterPage.js on page ready. Returns a plain object.
function initSessionContext(pathname, referrer, utm) {
    const now = Date.now();
    const lastVisitMs = parseInt(safeGetLocal(LS_KEY_LAST_VISIT_MS, '0'), 10) || 0;
    const existingSessionId = safeGetSession(SS_KEY_SESSION_ID, null);

    let isNewSession = false;
    let isNewUser = false;

    // A session is "new" if:
    //   (a) no session_id in sessionStorage (tab just opened), OR
    //   (b) 30+ minutes have elapsed since last activity (GA4 convention),
    //       even if the tab stayed open.
    if (!existingSessionId) isNewSession = true;
    if (lastVisitMs > 0 && (now - lastVisitMs) > SESSION_TIMEOUT_MS) isNewSession = true;

    if (isNewSession) {
        // Increment visit count (the session_number in our taxonomy)
        const prevVisitCount = parseInt(safeGetLocal(LS_KEY_VISIT_COUNT, '0'), 10) || 0;
        const newVisitCount = prevVisitCount + 1;
        isNewUser = prevVisitCount === 0;   // zero prior sessions = truly first-time user

        const newSessionId = `s_${now}_${Math.random().toString(36).slice(2, 10)}`;
        const entryMethod = getEntryMethod(referrer, utm);

        safeSetLocal(LS_KEY_VISIT_COUNT, String(newVisitCount));
        safeSetSession(SS_KEY_SESSION_ID, newSessionId);
        safeSetSession(SS_KEY_SESSION_NUMBER, String(newVisitCount));
        safeSetSession(SS_KEY_SESSION_START_MS, String(now));
        safeSetSession(SS_KEY_SESSION_ENTRY_METHOD, entryMethod);
        safeSetSession(SS_KEY_SESSION_ENTRY_PAGE, pathname || '/');
        safeSetSession(SS_KEY_SESSION_PAGE_COUNT, '1');
        safeSetSession(SS_KEY_IS_NEW_USER, isNewUser ? 'true' : 'false');
    } else {
        // Continuing a session — increment page count
        const pageCount = (parseInt(safeGetSession(SS_KEY_SESSION_PAGE_COUNT, '0'), 10) || 0) + 1;
        safeSetSession(SS_KEY_SESSION_PAGE_COUNT, String(pageCount));
        isNewUser = safeGetSession(SS_KEY_IS_NEW_USER, 'false') === 'true';
    }

    // Touch the last-visit timestamp regardless — used for timeout detection
    safeSetLocal(LS_KEY_LAST_VISIT_MS, String(now));

    return {
        session_id: safeGetSession(SS_KEY_SESSION_ID, ''),
        session_number: parseInt(safeGetSession(SS_KEY_SESSION_NUMBER, '1'), 10) || 1,
        is_new_user: isNewUser,
        is_new_session: isNewSession,
        session_start_ts_ms: parseInt(safeGetSession(SS_KEY_SESSION_START_MS, String(now)), 10) || now,
        entry_method: safeGetSession(SS_KEY_SESSION_ENTRY_METHOD, 'direct'),
        entry_page: safeGetSession(SS_KEY_SESSION_ENTRY_PAGE, pathname || '/'),
        session_page_count: parseInt(safeGetSession(SS_KEY_SESSION_PAGE_COUNT, '1'), 10) || 1
    };
}

// ----- Light helpers exposed for later-phase pushes ------------------------
function getCurrentSessionContext() {
    const now = Date.now();
    return {
        session_id: safeGetSession(SS_KEY_SESSION_ID, ''),
        session_number: parseInt(safeGetSession(SS_KEY_SESSION_NUMBER, '1'), 10) || 1,
        is_new_user: safeGetSession(SS_KEY_IS_NEW_USER, 'false') === 'true',
        session_start_ts_ms: parseInt(safeGetSession(SS_KEY_SESSION_START_MS, String(now)), 10) || now,
        entry_method: safeGetSession(SS_KEY_SESSION_ENTRY_METHOD, 'direct'),
        entry_page: safeGetSession(SS_KEY_SESSION_ENTRY_PAGE, '/'),
        session_page_count: parseInt(safeGetSession(SS_KEY_SESSION_PAGE_COUNT, '1'), 10) || 1
    };
}

// Running counters used by later phases (cta_click will read prior_cta_clicks_in_session, etc.)
// Each counter is stored under its own sessionStorage key with namespace sw_cnt_*.
function incrementSessionCounter(name) {
    const key = `sw_cnt_${name}`;
    const next = (parseInt(safeGetSession(key, '0'), 10) || 0) + 1;
    safeSetSession(key, String(next));
    return next;
}

function getSessionCounter(name) {
    const key = `sw_cnt_${name}`;
    return parseInt(safeGetSession(key, '0'), 10) || 0;
}
    // ====== sw-journey ======
// ============================================================================
// sw-journey.js — Ordered cross-session journey breadcrumb (WS-B Phase 2)
// ============================================================================
// Replaces the lossy `sw_session_page_count` scalar with an in-order, bounded,
// cross-session-stitched log of the pages a prospect visited. Read at submit by
// the lead assembler (via the deps bridge) to populate `journeyBreadcrumb` +
// the five journey rollups on the Store-B Lead Profile.
//
// Storage-first + PII-FREE BY CONSTRUCTION: paths, page types, taxonomy labels,
// and timings only — never name/email/message (identity attaches at submit in
// the assembler, never here). Two-store rule: this module NEVER pushes to GA4.
//
// Mirrors proven in-bundle patterns:
//   - sw-first-touch.js       : localStorage cross-session persistence
//   - sw-session.js           : sessionStorage tab state + getCurrentSessionContext()
//   - sw-forms.js abandonment : visibilitychange→hidden + pagehide + sw:navigate exit flush
//   - safe*/readJSON/writeJSON: already swallow QuotaExceededError (return false)
//
// Lifecycle (wired in the masterPage bootstrap FOOTER):
//   initEntry({path,pageType,taxCtx})  on each bootstrapTracking()
//                                      (full load AND sw:navigate re-bootstrap)
//   finalizeEntry()                    on visibilitychange→hidden (PRIMARY),
//                                      pagehide (bfcache backstop), sw:navigate
//                                      (SPA-exit); idempotent re-finalize on a
//                                      hidden→visible→hidden cycle. Never 'unload'.
//   SPA safety: initEntry() self-finalizes any still-open prior entry before it
//               appends the new one, so ordering is correct regardless of nav mode.
//   (Spike T-1 confirmed live: top-level Wix nav is full-load; the pushState
//    patch/sw:navigate path is covered too.)
//
// Bounding (spike T-2: worst-case entry ~411 B × cap 50 ≈ ~20.6 KB, ~0.4% of the
// shared ~5 MB origin budget): cross-session ring cap 50, drop-oldest but PROTECT
// the first-touch/origin entry (index 0) + all current-session entries.
//
// Capture kill-switch (WS-B T-8): set `window.__SW_JOURNEY_ENABLED = false` to
// no-op ALL capture + reads without redeploying the main bundle. Defaults ON
// (GATE-0 approved the breadcrumb; Ryan owns the PP disclosure, confirmed in place).
// ============================================================================

// ---- keys + bounds --------------------------------------------------------
const LS_LOG_KEY   = 'sw_journey_log';       // cross-session ring (localStorage)
const SS_SESS_KEY  = 'sw_journey_session';   // within-tab sequence (sessionStorage)
const LS_TOTAL_KEY = 'sw_journey_pv_total';  // persistent lifetime pageview counter
const RING_CAP     = 50;   // confirmed by spike T-2
const SESSION_CAP  = 50;   // pathological-loop guard for the within-tab array

// ---- in-memory live-entry pointer (survives SPA nav within one IIFE) ------
let _jLiveSeq = null;   // seq of the currently-open (unfinalized) entry, or null

// ---- kill-switch (WS-B T-8) ----------------------------------------------
function _jEnabled() {
    try { return (typeof window === 'undefined') ? false : (window.__SW_JOURNEY_ENABLED !== false); }
    catch (e) { return false; }
}

// ---- funnel-depth ranking for deepest_page_type ---------------------------
// LCI-W1: ranks per category live in sw-page-registry.js (SW_PAGE_DEPTH_RANK).
const _J_DEPTH_RANK = SW_PAGE_DEPTH_RANK;
function _jDepthRank(pt) { return (pt in _J_DEPTH_RANK) ? _J_DEPTH_RANK[pt] : 0; }

// ---- store read helpers ---------------------------------------------------
function _jReadLog()  { const a = readJSON('local', LS_LOG_KEY, []);    return Array.isArray(a) ? a : []; }
function _jReadSess() { const a = readJSON('session', SS_SESS_KEY, []); return Array.isArray(a) ? a : []; }

function _jCurrentSessionId() {
    try { return (getCurrentSessionContext() || {}).session_id || ''; } catch (e) { return ''; }
}

// Drop-oldest but PROTECT index 0 (first-touch/origin) + current-session entries.
// Removes at most ONE entry per call; returns the (possibly) mutated array.
function _jEvictOldest(arr, curSessionId) {
    for (let i = 1; i < arr.length; i++) {         // start at 1: never evict the origin
        if (arr[i] && arr[i].session_id !== curSessionId) { arr.splice(i, 1); return arr; }
    }
    // everything is protected → drop index 1 to bound pathological overflow
    if (arr.length > 1) arr.splice(1, 1);
    return arr;
}

// Persist the ring with QuotaExceeded degradation: writeJSON returns false when
// it swallowed a QuotaExceededError → drop the oldest evictable entry and retry
// ONCE, then give up silently (never throw).
function _jPersistLog(arr) {
    if (writeJSON('local', LS_LOG_KEY, arr)) return true;
    const trimmed = _jEvictOldest(arr.slice(), _jCurrentSessionId());
    if (trimmed.length < arr.length && writeJSON('local', LS_LOG_KEY, trimmed)) return true;
    return false;  // silent give-up
}
function _jPersistSess(arr) { return writeJSON('session', SS_SESS_KEY, arr); }

function _jBumpTotal() {
    let n = readJSON('local', LS_TOTAL_KEY, 0);
    n = (typeof n === 'number' && n >= 0) ? n + 1 : 1;
    try { writeJSON('local', LS_TOTAL_KEY, n); } catch (e) {}
    return n;
}

function _jIsHighIntent(path, pageType) {
    if (pageType === 'contact' || pageType === 'service' || pageType === 'clinician') return true;
    return /(?:pricing|insurance|book|booking|cost|fees?|schedule|consult)/.test(path || '');
}
function _jRevisitIndex(log, path) {
    let n = 0;
    for (let i = 0; i < log.length; i++) if (log[i] && log[i].path === path) n++;
    return n;   // 0 = first time this path appears in the log
}
function _jLastExitTs(log) {
    if (!log.length) return null;
    const last = log[log.length - 1];
    if (last.exited_ts_ms != null) return last.exited_ts_ms;
    return (last.entered_ts_ms != null) ? last.entered_ts_ms : null;
}
function _jFindIdxBySeq(arr, seq) {
    for (let i = arr.length - 1; i >= 0; i--) if (arr[i] && arr[i].seq === seq) return i;
    return -1;
}
function _jSwUid() {
    try { return safeGetLocal('sw_uid', null); } catch (e) { return null; }
}
function _jNormPath(p) {
    const raw = (p != null) ? String(p)
              : ((typeof window !== 'undefined' && window.location) ? window.location.pathname : '/');
    return (raw || '/').toLowerCase().replace(/\/$/, '') || '/';
}

// ---------------------------------------------------------------------------
// initEntry — append a stub entry on page ENTRY. Called by masterPage bootstrap
// (full load AND sw:navigate). `opts` carries the already-computed page signals
// so this module doesn't re-derive them: { path, pageType, taxCtx }.
// ---------------------------------------------------------------------------
function initEntry(opts) {
    if (!_jEnabled()) return;
    opts = opts || {};
    try {
        // Close any still-open prior entry first (SPA nav had no exit flush).
        if (_jLiveSeq != null) { try { finalizeEntry(); } catch (e) {} }

        const now  = Date.now();
        const sess = getCurrentSessionContext() || {};
        const log  = _jReadLog();
        const sarr = _jReadSess();

        const path     = _jNormPath(opts.path);
        const pageType = String(opts.pageType || 'other');
        const taxCtx   = (opts.taxCtx == null) ? '' : String(opts.taxCtx);
        const seq      = log.length ? ((log[log.length - 1].seq | 0) + 1) : 0;
        const prevExit = _jLastExitTs(log);

        const entry = {
            seq:              seq,
            session_id:       sess.session_id || '',
            session_number:   (sess.session_number | 0) || 1,
            path:             path,
            page_type:        pageType,
            tax_ctx:          taxCtx,
            entered_ts_ms:    now,
            exited_ts_ms:     null,
            elapsed_ms:       null,
            gap_from_prev_ms: (prevExit != null) ? (now - prevExit) : null,
            revisit_index:    _jRevisitIndex(log, path),
            is_high_intent:   _jIsHighIntent(path, pageType),
            // Phase-3 enrichment slots (declared now for schema stability)
            engaged_dwell_ms: null,
            scroll:           null,
            sections:         null
        };

        // cross-session ring (evict past cap, protecting origin + current session)
        log.push(entry);
        while (log.length > RING_CAP) {
            const before = log.length;
            _jEvictOldest(log, entry.session_id);
            if (log.length >= before) break;   // all protected — stop (bounded overflow)
        }
        _jPersistLog(log);

        // within-tab sequence (pathological-loop cap)
        sarr.push(entry);
        while (sarr.length > SESSION_CAP) sarr.shift();
        _jPersistSess(sarr);

        _jBumpTotal();
        _jLiveSeq = seq;
    } catch (e) { /* tracking must never throw into bootstrap */ }
}

// ---------------------------------------------------------------------------
// finalizeEntry — close the live entry on page EXIT. Idempotent: a
// hidden→visible→hidden cycle updates exited/elapsed in place, never appends.
// ---------------------------------------------------------------------------
function finalizeEntry() {
    if (!_jEnabled()) return;
    if (_jLiveSeq == null) return;
    try {
        const now = Date.now();

        // WS-B Phase 3: snapshot per-page enrichment ONCE at exit (null-safe,
        // typeof-guarded so sw-journey stays standalone-safe when Phase 3 absent).
        var _swDwell  = (typeof getDwellMs === 'function')      ? (function () { try { return getDwellMs(now); } catch (e) { return null; } })() : null;
        var _swScroll = (typeof getScrollResult === 'function') ? (function () { try { return getScrollResult();  } catch (e) { return null; } })() : null;
        var _swSections = (typeof getAttentionResult === 'function') ? (function () { try { return getAttentionResult(now); } catch (e) { return null; } })() : null;
        // LCI-W1: unattributed remainder, open tabs and in-page jumps for this page.
        var _swSecMeta = (typeof getAttentionMeta === 'function') ? (function () { try { return getAttentionMeta(now); } catch (e) { return null; } })() : null;   // WS-B Phase 3b

        const log = _jReadLog();
        const li = _jFindIdxBySeq(log, _jLiveSeq);
        if (li >= 0) {
            const entered = log[li].entered_ts_ms;
            log[li].exited_ts_ms = now;
            log[li].elapsed_ms   = (entered != null) ? (now - entered) : null;
            if (_swDwell != null) log[li].engaged_dwell_ms = _swDwell;
            if (_swScroll) log[li].scroll = _swScroll;
            if (_swSections) log[li].sections = _swSections;
            if (_swSecMeta) log[li].section_meta = _swSecMeta;
            // LCI-W1 (row 17): credit each read treatment card ONCE per page visit, the
            // first time its reading crosses the floor (this runs on every hide).
            if (_swSections && typeof applyTreatmentCredits === 'function') {
                var _swDone = Array.isArray(log[li].treat_credited) ? log[li].treat_credited : [];
                try {
                    var _swTc = applyTreatmentCredits(_swSections, null, null, null, _swDone);
                    if (_swTc && _swTc.credited && _swTc.credited.length) log[li].treat_credited = _swDone.concat(_swTc.credited);
                } catch (e) {}
            }
            _jPersistLog(log);
        }

        const sarr = _jReadSess();
        const si = _jFindIdxBySeq(sarr, _jLiveSeq);
        if (si >= 0) {
            const entered = sarr[si].entered_ts_ms;
            sarr[si].exited_ts_ms = now;
            sarr[si].elapsed_ms   = (entered != null) ? (now - entered) : null;
            if (_swDwell != null) sarr[si].engaged_dwell_ms = _swDwell;
            if (_swScroll) sarr[si].scroll = _swScroll;
            if (_swSections) sarr[si].sections = _swSections;
            if (_swSecMeta) sarr[si].section_meta = _swSecMeta;
            _jPersistSess(sarr);
        }
        // Keep _jLiveSeq so a later hidden re-finalizes in place; initEntry()
        // clears it by opening the next entry.
    } catch (e) { /* never throw */ }
}

// ---------------------------------------------------------------------------
// getJourneyForBridge — normalized, bounded, PII-FREE read for the assembler.
// (§3.6) Returns rollups + the ordered journey array. Consumed via the deps
// bridge in sw-lead-assembler.js.
// ---------------------------------------------------------------------------
function getJourneyForBridge() {
    try {
        const sess = getCurrentSessionContext() || {};
        if (!_jEnabled()) return _jEmptyBridge(sess);

        const log = _jReadLog();
        if (!log.length) return _jEmptyBridge(sess);

        const now = Date.now();
        const distinct = {};
        let deepest = ''; let deepestRank = -1;
        for (let i = 0; i < log.length; i++) {
            const e = log[i]; if (!e) continue;
            distinct[e.path] = 1;
            const r = _jDepthRank(e.page_type);
            if (r > deepestRank) { deepestRank = r; deepest = e.page_type; }
        }
        const totalPv = readJSON('local', LS_TOTAL_KEY, log.length);
        const firstEntered = log[0].entered_ts_ms;

        return {
            sw_uid:                   _jSwUid(),
            journey:                  log,                              // bounded (≤RING_CAP), PII-free
            page_count_total:         (typeof totalPv === 'number' && totalPv >= log.length) ? totalPv : log.length,
            session_count:            (sess.session_number | 0) || 1,
            distinct_paths:           Object.keys(distinct).length,
            total_time_to_convert_ms: (firstEntered != null) ? (now - firstEntered) : null,
            deepest_page_type:        deepest || (log[log.length - 1] ? log[log.length - 1].page_type : ''),
            entry_page:               sess.entry_page || (log[0] ? log[0].path : ''),
            entry_session_method:     sess.entry_method || ''
        };
    } catch (e) { return _jEmptyBridge(); }
}

function _jEmptyBridge(sess) {
    sess = sess || {};
    return {
        sw_uid:                   _jSwUid(),
        journey:                  [],
        page_count_total:         0,
        session_count:            (sess.session_number | 0) || 1,
        distinct_paths:           0,
        total_time_to_convert_ms: null,
        deepest_page_type:        '',
        entry_page:               sess.entry_page || '',
        entry_session_method:     sess.entry_method || ''
    };
}

    // ====== sw-dwell ======
// ============================================================================
// sw-dwell.js - WS-B Phase 3: focus/idle-aware engaged-dwell accumulator
// ============================================================================
// Active dwell = wall-clock accrued ONLY while the page is visible AND the user
// is not idle. Idle = no scroll/mousemove/keydown/touchstart/click for IDLE_MS
// (default 30s; SPEC 4.1 / Q3 calibration spike deferred). Engaged time is
// credited up to (lastActivity + IDLE_MS), so short reading pauses (<30s) still
// count but an untouched page is capped at one idle window.
//
// createDwellCore() is a DOM-FREE, deterministic state machine driven by
// explicit timestamps -> unit-testable in node. initDwell()/getDwellMs() are the
// thin browser shell: bind listeners ONCE, reset the accumulator per page.
// getDwellMs() is a NON-MUTATING snapshot read, so sw-journey.finalizeEntry()
// can pull it at page exit regardless of listener firing order.
//
// PII-free (timings only; never name/email/message). Storage-first: this module
// never pushes to GA4. Gated behind the SAME capture-enable flag as the R1
// journey breadcrumb (window.__SW_JOURNEY_ENABLED); no-ops when capture is off.
// ============================================================================

var SW_DWELL_IDLE_MS = 30000;   // SPEC 4.1 default idle threshold

// ---- pure, DOM-free core (unit-testable) ----------------------------------
function createDwellCore(idleMs) {
    idleMs = (typeof idleMs === 'number' && idleMs > 0) ? idleMs : SW_DWELL_IDLE_MS;
    var accum = 0;            // total engaged ms banked
    var activeStart = null;   // ts current engaged run began, or null if paused
    var lastActivity = 0;     // ts of last activity / becoming-visible
    var visible = true;

    function cap(ts) { return Math.min(ts, lastActivity + idleMs); }   // idle ceiling
    function closeRun(atTs) {
        if (activeStart != null) {
            var end = cap(atTs);
            if (end > activeStart) accum += (end - activeStart);
            activeStart = null;
        }
    }
    return {
        onVisible:  function (ts) { visible = true; lastActivity = ts; if (activeStart == null) activeStart = ts; },
        onHidden:   function (ts) { closeRun(ts); visible = false; },
        onActivity: function (ts) { lastActivity = ts; if (visible && activeStart == null) activeStart = ts; },
        onIdle:     function ()   { closeRun(lastActivity + idleMs); },   // idle fires idleMs after lastActivity
        value: function (now) {
            var live = 0;
            if (activeStart != null) { var end = cap(now); if (end > activeStart) live = end - activeStart; }
            return Math.round(accum + live);
        },
        _state: function () { return { accum: accum, activeStart: activeStart, lastActivity: lastActivity, visible: visible, idleMs: idleMs }; }
    };
}

// ---- browser shell --------------------------------------------------------
var _swDwellCore = null;
var _swDwellIdleTimer = null;
var _swDwellWired = false;

function _swDwellEnabled() {
    try { return (typeof window === 'undefined') ? false : (window.__SW_JOURNEY_ENABLED !== false); }
    catch (e) { return false; }
}
function _swDwellActivity() {
    if (!_swDwellCore) return;
    _swDwellCore.onActivity(Date.now());
    if (_swDwellIdleTimer) { clearTimeout(_swDwellIdleTimer); }
    _swDwellIdleTimer = setTimeout(function () { if (_swDwellCore) _swDwellCore.onIdle(); }, SW_DWELL_IDLE_MS);
}

function initDwell() {
    if (!_swDwellEnabled()) return;
    try {
        _swDwellCore = createDwellCore(SW_DWELL_IDLE_MS);   // fresh accumulator per page
        var now = Date.now();
        var vis = (typeof document !== 'undefined' && document.visibilityState)
                  ? (document.visibilityState === 'visible') : true;
        if (vis) _swDwellCore.onVisible(now); else _swDwellCore.onHidden(now);

        if (!_swDwellWired) {   // bind listeners ONCE; they act on the current _swDwellCore
            _swDwellWired = true;
            if (typeof document !== 'undefined') {
                document.addEventListener('visibilitychange', function () {
                    if (!_swDwellCore) return;
                    if (document.visibilityState === 'hidden') _swDwellCore.onHidden(Date.now());
                    else _swDwellCore.onVisible(Date.now());
                });
            }
            if (typeof window !== 'undefined') {
                window.addEventListener('blur',  function () { if (_swDwellCore) _swDwellCore.onHidden(Date.now()); });
                window.addEventListener('focus', function () { if (_swDwellCore) _swDwellCore.onVisible(Date.now()); });
                var ev = ['scroll', 'mousemove', 'keydown', 'touchstart', 'click'];
                for (var i = 0; i < ev.length; i++) {
                    try { window.addEventListener(ev[i], _swDwellActivity, { passive: true }); }
                    catch (e2) { window.addEventListener(ev[i], _swDwellActivity, false); }
                }
            }
        }
        _swDwellActivity();   // arm the idle timer for this page
    } catch (e) { _swDwellCore = null; }
}

// Non-mutating snapshot read (safe to call repeatedly; pulled by finalizeEntry).
function getDwellMs(now) {
    try { return _swDwellCore ? _swDwellCore.value(typeof now === 'number' ? now : Date.now()) : null; }
    catch (e) { return null; }
}

    // ====== sw-scroll ======
// ============================================================================
// sw-scroll.js - WS-B Phase 3: scroll-depth + milestone tracker
// ============================================================================
// Signals per page (SPEC 4.2): max_pct (high-water mark), milestone first-cross
// timestamps m25/m50/m75/m100_ts (ms-since-entry), resting_pct (position at
// exit). Single passive, rAF-coalesced scroll listener. docHeight is RECOMPUTED
// on every sample so Wix lazy-hydration growth (Q7 / scrollHeight instability)
// can't lock in a stale percentage.
//
// createScrollCore()/scrollPercent() are DOM-FREE -> unit-testable. initScroll()/
// getScrollResult() are the browser shell: bind ONCE, reset per page.
// getScrollResult() samples the current position then returns the result, so the
// resting_pct reflects the exit position when finalizeEntry() pulls it.
//
// PII-free; storage-first (never GA4). Gated behind the same capture-enable flag
// as the R1 journey breadcrumb (window.__SW_JOURNEY_ENABLED).
// ============================================================================

// ---- pure, DOM-free helpers (unit-testable) -------------------------------
function scrollPercent(scrollY, viewportH, docHeightFull) {
    var scrollable = (docHeightFull || 0) - (viewportH || 0);
    if (scrollable <= 0) return 100;   // page fits within viewport -> fully seen
    var pct = Math.round((scrollY / scrollable) * 100);
    return Math.min(100, Math.max(0, pct));
}

function createScrollCore(enteredTsMs) {
    var entered = (typeof enteredTsMs === 'number') ? enteredTsMs : 0;
    var maxPct = 0;
    var m = { m25_ts: null, m50_ts: null, m75_ts: null, m100_ts: null };
    var restingPct = 0;
    function mark(pct, now) {
        var ms = Math.max(0, now - entered);
        if (pct >= 25  && m.m25_ts  == null) m.m25_ts  = ms;
        if (pct >= 50  && m.m50_ts  == null) m.m50_ts  = ms;
        if (pct >= 75  && m.m75_ts  == null) m.m75_ts  = ms;
        if (pct >= 100 && m.m100_ts == null) m.m100_ts = ms;
    }
    return {
        sample: function (scrollY, viewportH, docHeightFull, now) {
            var pct = scrollPercent(scrollY, viewportH, docHeightFull);
            if (pct > maxPct) maxPct = pct;
            restingPct = pct;
            mark(pct, now);
            return pct;
        },
        result: function () {
            return { max_pct: maxPct, m25_ts: m.m25_ts, m50_ts: m.m50_ts,
                     m75_ts: m.m75_ts, m100_ts: m.m100_ts, resting_pct: restingPct };
        }
    };
}

// ---- browser shell --------------------------------------------------------
var _swScrollCore = null;
var _swScrollThrottle = false;
var _swScrollWired = false;

function _swScrollEnabled() {
    try { return (typeof window === 'undefined') ? false : (window.__SW_JOURNEY_ENABLED !== false); }
    catch (e) { return false; }
}
function _swDocHeight() {
    try {
        var b = (typeof document !== 'undefined' && document.body) ? document.body.scrollHeight : 0;
        var d = (typeof document !== 'undefined' && document.documentElement) ? document.documentElement.scrollHeight : 0;
        return Math.max(b, d);
    } catch (e) { return 0; }
}
function _swScrollSampleNow() {
    if (!_swScrollCore || typeof window === 'undefined') return;
    try {
        var y = (typeof window.scrollY === 'number') ? window.scrollY
              : (typeof window.pageYOffset === 'number') ? window.pageYOffset : 0;
        _swScrollCore.sample(y, window.innerHeight || 0, _swDocHeight(), Date.now());
    } catch (e) {}
}

function initScroll() {
    if (!_swScrollEnabled()) return;
    try {
        _swScrollCore = createScrollCore(Date.now());   // fresh tracker per page
        _swScrollSampleNow();                           // capture entry position
        if (!_swScrollWired && typeof window !== 'undefined') {
            _swScrollWired = true;
            var handler = function () {
                if (_swScrollThrottle) return;
                _swScrollThrottle = true;
                var raf = (typeof window.requestAnimationFrame === 'function')
                          ? window.requestAnimationFrame
                          : function (cb) { return setTimeout(cb, 250); };
                raf(function () { _swScrollSampleNow(); _swScrollThrottle = false; });
            };
            try { window.addEventListener('scroll', handler, { passive: true }); }
            catch (e2) { window.addEventListener('scroll', handler, false); }
        }
    } catch (e) { _swScrollCore = null; }
}

// Non-mutating-intent snapshot: sample the current (exit) position then report.
function getScrollResult() {
    try { if (!_swScrollCore) return null; _swScrollSampleNow(); return _swScrollCore.result(); }
    catch (e) { return null; }
}

    // ====== sw-sections-map ======
// ============================================================================
// sw-sections-map.js - section definitions for sw-attention.js (WS-B Phase 3b; LCI-W1 v2)
// ============================================================================
// Pure, DOM-free data and functions, so every rule here is unit-testable in node.
// sw-attention.js owns the browser wiring.
//
// A "section" is a NEUTRAL region of a page: a label that describes the page
// region (pricing / faq / a treatment card), never the person. Labels are never a
// diagnosis and never PII.
//
// LCI-W1 v2 (2026-10-26, Review rows 18-24, 35):
//  - Which template a page uses comes from sw-page-registry.js (one source).
//  - Every heading becomes its own section; nothing is dropped. Repeats keep the
//    plain base `label` (the lead server sums by it) and get a numbered `key`.
//  - Keywords match whole words (plural s/es allowed; a trailing * marks an open
//    prefix). Substring matching put 'pricing' on "Feeling...", "feels", "feedback".
//  - Treatment cards are recognised from SW_TREATMENTS (Kiesa-gated vocabulary).
//  - Blog cards in a feed are feed items, never page sections.
//  - Section time is split by the share of the SCREEN each region fills
//    (computeShares), so equal cards share time and the rest stays unattributed.
// ============================================================================
var SW_SECTIONS_MAP_VERSION = '2';

// Centralized NEUTRAL label taxonomy: label -> heading keywords.
var SW_LABEL_RULES = {
    pricing:     ['cost', 'price', 'pricing', 'fee', 'how much', 'payment', 'out-of-pocket', 'out of pocket', 'self-pay', 'self pay', 'rate', 'affordab*'],
    insurance:   ['insurance', 'coverage', 'in-network', 'in network', 'out-of-network', 'out of network', 'superbill', 'reimburs*', 'insurance benefits'],
    symptoms:    ['symptom', 'signs', 'what is', 'do i have', 'criteria', 'traits', 'presentation'],
    stats:       ['by the numbers', 'statistics', 'facts and figures'],
    process:     ['what to expect', 'process', 'how it works', 'how does', 'steps', 'timeline', 'what happens', 'appointment', 'booking', 'schedule', 'getting started', 'first visit'],
    services:    ['services', 'what we offer', 'assessment', 'evaluation', 'therapy', 'coaching', 'testing', 'diagnos*', 'treatment', 'our approach'],
    credentials: ['about', 'our team', 'meet', 'clinician', 'qualif*', 'license', 'credential', 'background', 'who we are'],
    faq:         ['faq', 'frequently asked', 'common questions', 'questions'],
    results:     ['results', 'your score', 'scoring', 'what your', 'interpret*', 'next steps'],
    geo:         ['tennessee', 'nashville', 'near you', 'near me', 'location', 'in-person', 'telehealth', 'area', 'serving'],
    cta:         ['free consultation', 'get started', 'contact', 'book', 'reach out', 'ready', 'schedule a', 'request', 'call us'],
    about:       ['about', 'what is'],
    how_to:      ['how to use', 'how to', 'instructions', 'directions'],
    references:  ['references', 'sources', 'citations']
};

// Per-template label PRECEDENCE (first label whose keywords match wins). A heading
// matching none of its template's labels becomes a generic section (`section` for
// h2/h3, `card` for h4) with its heading text kept, so nothing is lost or merged.
var SW_SECTION_TEMPLATES = {
    home:           ['pricing', 'insurance', 'faq', 'credentials', 'process', 'services', 'cta'],
    contact:        ['pricing', 'insurance', 'process', 'cta'],
    service:        ['pricing', 'insurance', 'faq', 'stats', 'symptoms', 'credentials', 'cta', 'process', 'services'],
    blog:           ['pricing', 'insurance', 'faq', 'symptoms', 'process', 'services', 'cta'],
    info:           ['pricing', 'insurance', 'faq', 'geo', 'symptoms', 'process', 'services', 'cta'],
    clinician:      ['credentials', 'services', 'process', 'cta'],
    screener:       ['results', 'symptoms', 'services', 'cta'],
    tool:           ['about', 'how_to', 'references', 'cta'],
    team_directory: ['credentials', 'cta'],
    feed:           [],
    professional:   ['process', 'faq', 'cta'],
    logistics:      ['pricing', 'geo', 'faq'],
    generic:        ['pricing', 'insurance', 'faq', 'symptoms', 'process', 'services', 'credentials', 'results', 'geo', 'cta']
};

// Treatment-card vocabulary (Review rows 17 and 25: KIESA SIGNS THIS LIST before it
// ships). Ordered most-specific first. `key` uses the MODALITIES vocabulary in
// sw-taxonomies.js where one exists, so a read card can credit the modality ledger.
var SW_TREATMENTS = [
    { key: 'icbt',                        re: /\binference[- ]based cbt\b|\bi-cbt\b/ },
    { key: 'cbt_i',                       re: /\bcbt[- ]i\b|\bcbt for insomnia\b|\bcognitive behavioral therapy for insomnia\b/ },
    { key: 'cbt_cp',                      re: /\bcbt[- ]cp\b|\bcbt for chronic pain\b/ },
    { key: 'erp',                         re: /\bexposure[- ](and )?response prevention\b|\berp\b/ },
    { key: 'emdr',                        re: /\beye movement desensitization\b|\bemdr\b/ },
    { key: 'cpt',                         re: /\bcognitive processing therapy\b|\bcpt\b/ },
    { key: 'dbt',                         re: /\bdialectical behavior therapy\b|\bdbt\b/ },
    { key: 'act',                         re: /\bacceptance and commitment\b|\(act\)/ },
    { key: 'neurocounseling',             re: /\bneurocounseling\b/ },
    { key: 'motivational_interviewing',   re: /\bmotivational interviewing\b/ },
    { key: 'gottman_method',              re: /\bgottman\b/ },
    { key: 'parent_management_training',  re: /\bparent management training\b/ },
    { key: 'family_systems_therapy',      re: /^family therapy$|\bfamily systems\b/ },
    { key: 'executive_function_coaching', re: /\bexecutive function coaching\b/ },
    { key: 'cbt',                         re: /\bcognitive behavioral therapy\b|\bcbt\b/ }
];
// r37 (SHF-W1, Ryan 2026-12-22 16:08 CT "Tag conditions in the site script too"): the conditions a heading NAMES in its
// own words, on EVERY heading whatever its label. It adds the field `cond` and changes nothing else: label, key, n,
// group, treat, clin and heading stay as they were, so lead reports and treatment credit do not move. It describes the
// text on the page, never the person. It is SENT to our own visit log only (UBA-HQ's rule): never the dataLayer, GA4, GTM,
// an ad platform, or the lead payload (sw-lead-assembler drops it). Keys are TOPIC_CLUSTERS names (sw-taxonomies.js), so sections and posts join.
//  - only words that name a condition count: no therapy names (treat has those), no screener names (GAD-7 is one), no "worry" or "mood";
//  - a heading that names none says 'none', so it never looks like a section recorded before r37 (not known);
//  - a heading that names two conditions carries both, in this list's order, joined by '+'; AuDHD counts as ADHD and autism.
// The lake applies the same list to stored headings from before r37 (seo-lake scripts/section_conditions.py). Change both
// together: seo-lake tests/test_v246_section_conditions.py compares them.
var SW_CONDITIONS = [
    { key: 'adhd',              re: /\b(adhd|audhd|attention[- ]deficit)\b/ },
    { key: 'autism',            re: /\b(autis[a-z]*|audhd|asd|asperger[a-z]*)\b/ },
    { key: 'ocd',               re: /\b([a-z]?ocd|obsessi[a-z]*|compulsions?|compulsive|pure[- ]o)\b/ },
    { key: 'anxiety',           re: /\b(anxi[a-z]*|panic|(?!(homo|trans|bi|xeno|fat)phobi)[a-z]*phobi[a-z]*|gad(?!.?7))\b/ },
    { key: 'depression',        re: /\b(depress[a-z]*|dysthymi[a-z]*|low mood|anhedoni[a-z]*)\b/ },
    { key: 'trauma_ptsd',       re: /\b((?!traumatic brain)trauma[a-z]*|c?ptsd)\b/ },
    { key: 'insomnia_sleep',    re: /\b(insomnia[a-z]*|a?sleep[a-z]*|nightmares?)\b/ },
    { key: 'chronic_illness',   re: /\b(chronic(ally)? (illness[a-z]*|ill|pain|disease|fatigue|conditions?)|invisible illness[a-z]*|fibromyalgia|long[- ]covid|pots|dysautonomia)\b/ },
    { key: 'substance_use',     re: /\b(substance (use|abuse|misuse)|addict[a-z]*|alcohol[a-z]*|cannabis|opioids?)\b/ },
    { key: 'health_psychology', re: /\b((peri|post)?menopaus[a-z]*|pmdd|premenstrual|menstrual|postpartum|pregnan[a-z]*|hormon[a-z]*|pcos)\b/ }
];

var SW_CARD_MAX_CHARS = 60;   // a longer "heading" is a styled paragraph, not a card title

// LCI-W1: generated from sw-page-registry.js (entries whose section template is
// 'service' / 'screener'); kept exported for existing consumers.
var SW_SERVICE_PATHS = swPathsWithTemplate('service');
var SW_SCREENER_PATHS = swPathsWithTemplate('screener');

function normSectionPath(p) {
    if (!p || typeof p !== 'string') return '/';
    p = p.split('?')[0].split('#')[0].trim().toLowerCase();
    if (p.length > 1) p = p.replace(/\/+$/, '');
    return p || '/';
}

// Resolve a page's section template. Returns { template, labels } or null for a page
// with no template (the generic template then applies unless the registry says
// auto:false). `clinicianPaths` is accepted for backward compatibility.
function resolveSectionsForPath(path, clinicianPaths) {
    var p = normSectionPath(path);
    var tmpl = null;
    if (typeof swResolvePage === 'function') {
        var r = swResolvePage(p);
        if (r && r.e && r.e.tpl) tmpl = r.e.tpl;
    }
    if (!tmpl && clinicianPaths && _isClinician(p, clinicianPaths)) tmpl = 'clinician';
    if (!tmpl || !SW_SECTION_TEMPLATES[tmpl]) return null;
    return { template: tmpl, labels: SW_SECTION_TEMPLATES[tmpl].slice() };
}
function _isClinician(p, clinicianPaths) {
    try {
        if (typeof clinicianPaths.indexOf === 'function') return clinicianPaths.indexOf(p) >= 0;
        if (clinicianPaths[p] !== undefined) return true;
    } catch (e) {}
    return false;
}

// ---- whole-word keyword matching ---------------------------------------------
var _kwCache = {};
function _escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function keywordRegex(kw) {
    if (_kwCache[kw]) return _kwCache[kw];
    var open = kw.charAt(kw.length - 1) === '*';
    var body = _escapeRe(open ? kw.slice(0, -1) : kw).replace(/ /g, '\\s+');
    var re = new RegExp('(^|[^a-z0-9])' + body + (open ? '' : '(s|es)?(?![a-z0-9])'), 'i');
    _kwCache[kw] = re;
    return re;
}
function normHeading(t) { return String(t || '').replace(/[\u200B-\u200D\uFEFF]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); }

// Given a label and a heading text, does the heading trigger this label? (pure)
function labelMatchesHeading(label, headingText) {
    var kws = SW_LABEL_RULES[label];
    if (!kws || !headingText) return false;
    var t = normHeading(headingText);
    for (var i = 0; i < kws.length; i++) if (keywordRegex(kws[i]).test(t)) return true;
    return false;
}

// A heading written as a question is an FAQ item, never a treatment card (Kiesa label
// sign-off #4, approved 2026-10-26): "How is I-CBT different from ERP?" stays a section.
function treatmentOf(headingText) {
    var t = normHeading(headingText);
    if (!t || t.length > SW_CARD_MAX_CHARS) return null;
    if (t.charAt(t.length - 1) === '?') return null;
    for (var i = 0; i < SW_TREATMENTS.length; i++) if (SW_TREATMENTS[i].re.test(t)) return SW_TREATMENTS[i].key;
    return null;
}

// The conditions a heading names, joined by '+' in SW_CONDITIONS order, or null (pure). Reads the whole heading.
function conditionsOf(headingText) {
    var t = normHeading(headingText), out = [];
    if (!t) return null;
    for (var i = 0; i < SW_CONDITIONS.length; i++) if (SW_CONDITIONS[i].re.test(t)) out.push(SW_CONDITIONS[i].key);
    return out.length ? out.join('+') : null;
}

// Clinician name tokens from CLINICIAN_BY_PATH-style rows: [{key, tokens}].
function clinicianTokens(clinicianRows) {
    var out = [];
    for (var p in (clinicianRows || {})) {
        if (!clinicianRows.hasOwnProperty(p) || !clinicianRows[p] || !clinicianRows[p].clinician_name) continue;
        out.push({ key: clinicianRows[p].clinician_name, tokens: clinicianRows[p].clinician_name.split('_') });
    }
    return out;
}
function _clinicianOf(t, clins) {
    for (var i = 0; i < (clins || []).length; i++) {
        var ok = true;
        for (var j = 0; j < clins[i].tokens.length; j++) {
            if (!keywordRegex(clins[i].tokens[j]).test(t)) { ok = false; break; }
        }
        if (ok) return clins[i].key;
    }
    return null;
}

var FEED_HEADER_RE = /\bstay up to date\b|\bnews and research\b|\blatest (posts|articles)\b/;
var HEADING_TEXT_MAX = 60;

// Classify an ordered list of headings into sections (pure).
//   heads: [{ text, level (1-4), inPostLink, inHashLink }]
//   ctx:   { template, overrides: [[regexSource, label]], clinicians: [{key, tokens}],
//            startCounts: {base: n} }   (startCounts lets a re-scan continue numbering)
// Returns one record per usable heading:
//   { i, label, key, n, group, treat?, clin?, heading?, cond }
// `label` stays a plain base label (the lead server sums by it); `key` is unique.
function classifyHeadings(heads, ctx) {
    ctx = ctx || {};
    var tpl = SW_SECTION_TEMPLATES[ctx.template] || SW_SECTION_TEMPLATES.generic;
    var counts = {};
    var sc = ctx.startCounts || {};
    for (var s in sc) if (sc.hasOwnProperty(s)) counts[s] = sc[s];
    var ovr = [];
    for (var o = 0; o < (ctx.overrides || []).length; o++) ovr.push([new RegExp(ctx.overrides[o][0], 'i'), ctx.overrides[o][1]]);
    var out = [];
    for (var i = 0; i < (heads || []).length; i++) {
        var h = heads[i];
        var t = normHeading(h && h.text);
        if (!t || t.length < 2) continue;
        var lvl = h.level || 2;
        var rec = { i: i, label: null, group: 'section' };
        if (h.inPostLink) { rec.label = 'feed_item'; rec.group = 'feed'; }
        else if (FEED_HEADER_RE.test(t)) { rec.label = 'feed'; rec.group = 'feed'; }
        else if (h.inHashLink) { rec.label = 'jump_link'; rec.group = 'nav'; }
        else if (lvl === 1) { rec.label = 'hero'; rec.group = 'hero'; }
        if (!rec.label) {
            for (var k = 0; k < ovr.length; k++) if (ovr[k][0].test(t)) { rec.label = ovr[k][1]; break; }
        }
        if (!rec.label) {
            var clin = _clinicianOf(t, ctx.clinicians);
            if (clin) { rec.label = 'clinician_card'; rec.group = 'card'; rec.clin = clin; }
        }
        if (!rec.label && lvl >= 3) {
            var tr = treatmentOf(t);
            if (tr) { rec.label = 'treatment_card'; rec.group = 'card'; rec.treat = tr; }
        }
        if (!rec.label) {
            for (var L = 0; L < tpl.length; L++) if (labelMatchesHeading(tpl[L], t)) { rec.label = tpl[L]; break; }
        }
        if (!rec.label) {
            rec.label = (lvl >= 4) ? 'card' : 'section';
            rec.group = (lvl >= 4) ? 'card' : 'section';
        }
        var base = rec.treat ? ('card_' + rec.treat) : (rec.clin ? ('clinician_' + rec.clin) : rec.label);
        counts[base] = (counts[base] || 0) + 1;
        rec.n = counts[base];
        rec.key = base + '_' + rec.n;
        if (rec.label === 'card' || rec.label === 'section' || rec.label === 'feed_item') {
            rec.heading = String(h.text).replace(/\s+/g, ' ').trim().slice(0, HEADING_TEXT_MAX);
        }
        rec.cond = conditionsOf(h.text) || 'none';   // 'none' = looked and found none; no field at all = recorded before r37
        out.push(rec);
    }
    out.counts = counts;
    return out;
}

// Path-B fallback kept for backward compatibility (pure): one record per heading,
// labelled by the generic template, never dropped.
function autoSectionsFromHeadings(headingTexts) {
    var heads = [];
    for (var i = 0; i < (headingTexts || []).length; i++) heads.push({ text: headingTexts[i], level: 2 });
    var recs = classifyHeadings(heads, { template: 'generic' });
    var out = [];
    for (var j = 0; j < recs.length; j++) out.push({ label: recs[j].label, key: recs[j].key, headingText: headingTexts[recs[j].i] });
    return out;
}

// Viewport-share attribution (pure). regions: [{ key, x, y, w, h }] in viewport
// coordinates; vp: { w, h }. Returns { key: { share, ratio } } where share = the
// fraction of the SCREEN this region covers (overlap between two regions split
// evenly, total capped at 1) and ratio = the fraction of the REGION that is visible.
function computeShares(regions, vp) {
    var out = {};
    if (!vp || !(vp.w > 0) || !(vp.h > 0)) return out;
    var vis = [];
    for (var i = 0; i < (regions || []).length; i++) {
        var r = regions[i];
        if (!r || !(r.w > 0) || !(r.h > 0)) { if (r && r.key) out[r.key] = { share: 0, ratio: 0 }; continue; }
        var x1 = Math.max(0, r.x), y1 = Math.max(0, r.y);
        var x2 = Math.min(vp.w, r.x + r.w), y2 = Math.min(vp.h, r.y + r.h);
        var a = (x2 > x1 && y2 > y1) ? (x2 - x1) * (y2 - y1) : 0;
        out[r.key] = { share: 0, ratio: a / (r.w * r.h) };
        if (a > 0) vis.push({ key: r.key, x1: x1, y1: y1, x2: x2, y2: y2, a: a });
    }
    var eff = {};
    for (var p = 0; p < vis.length; p++) eff[vis[p].key] = (eff[vis[p].key] || 0) + vis[p].a;
    for (var m = 0; m < vis.length; m++) {
        for (var n = m + 1; n < vis.length; n++) {
            var A = vis[m], B = vis[n];
            var ox = Math.min(A.x2, B.x2) - Math.max(A.x1, B.x1), oy = Math.min(A.y2, B.y2) - Math.max(A.y1, B.y1);
            if (ox > 0 && oy > 0) { var ov = ox * oy; eff[A.key] -= ov / 2; eff[B.key] -= ov / 2; }
        }
    }
    var screen = vp.w * vp.h, tot = 0;
    for (var e in eff) if (eff.hasOwnProperty(e)) { eff[e] = Math.max(0, eff[e]) / screen; tot += eff[e]; }
    var scale = tot > 1 ? 1 / tot : 1;
    for (var f in eff) if (eff.hasOwnProperty(f)) out[f].share = eff[f] * scale;
    return out;
}

// Reading share by screen HEIGHT (r38, pure). regions and vp as in computeShares; returns { key: share }.
// The screen is cut into horizontal bands at every region edge. Each band's height goes to the regions in it,
// split by their width; a band with no region goes to nobody. So page margins take no time, and one column of
// text earns the same on a desktop as on a phone. The shares never add up to more than 1.
function computeReadShares(regions, vp) {
    var out = {}, vis = [], ys = [];
    if (!vp || !(vp.w > 0) || !(vp.h > 0)) return out;
    for (var i = 0; i < (regions || []).length; i++) {
        var r = regions[i];
        if (!r || !r.key || !(r.w > 0) || !(r.h > 0)) continue;
        var w = Math.min(vp.w, r.x + r.w) - Math.max(0, r.x), y1 = Math.max(0, r.y), y2 = Math.min(vp.h, r.y + r.h);
        if (w > 0 && y2 > y1) { vis.push({ key: r.key, w: w, y1: y1, y2: y2 }); ys.push(y1, y2); }
    }
    ys.sort(function (a, b) { return a - b; });
    for (var b = 1; b < ys.length; b++) {
        var h = ys[b] - ys[b - 1], sum = 0, inBand = [];
        if (!(h > 0)) continue;
        for (var v = 0; v < vis.length; v++) if (vis[v].y1 <= ys[b - 1] && vis[v].y2 >= ys[b]) { inBand.push(vis[v]); sum += vis[v].w; }
        for (var q = 0; q < inBand.length; q++) out[inBand[q].key] = (out[inBand[q].key] || 0) + (h / vp.h) * (inBand[q].w / sum);
    }
    return out;
}

    // ====== sw-attention ======
// ============================================================================
// sw-attention.js - per-section engaged attention (WS-B Phase 3b; LCI-W1 v2)
// ============================================================================
// Fills the breadcrumb's `sections` slot: how much ENGAGED reading time landed on
// each NEUTRAL region of a page. Capture is labels, keys and timings only, plus the
// page's own heading text for generic cards. Never PII, never a diagnosis.
//
// LCI-W1 v2 (2026-10-26, Review rows 18-24):
//  - ONE CLOCK. Section time is the existing reading-time counter (sw-dwell
//    getDwellMs) split across regions by the share of the SCREEN each one fills.
//    So sum(sections) <= engaged dwell by construction, and the rest is reported
//    honestly as unattributed. (v1 kept its own clock and over-counted by ~8%.)
//  - No winner-take-all: equal cards share time; a tall region is measured fairly.
//  - Every heading is its own region (sw-sections-map classifyHeadings); repeats
//    keep their base label and get a numbered key.
//  - Real tabs (role=tab) record which tab was open while time accrued; in-page
//    jump links record where the reader jumped.
//  - The page is re-scanned once after Wix finishes drawing late headings.
//
// r38 (2026-12-22, UBA-HQ): a SECOND time per section, read_ms. In a blog post the headings and the paragraphs sit
// side by side in one box, so the region above is the heading line alone. For read_ms such a section also takes what
// follows it, down to the next heading, and time is split by screen HEIGHT (computeReadShares), so margins take none.
// engaged_dwell_ms, max_visible_pct, entered_count and first_seen_ts keep the old region: lead scoring and the lead
// server read them. The new numbers never enter the journey log, which leads are made from and which an older version of this
// script may read (an open tab, a rollback): getAttentionReading hands them to sw-visit-log alone. On posts the text before the first heading has its own row, key `intro`. A heading that
// stays pinned while the page scrolls (the phone site header is an h1 in a sticky box) gets no read_ms and cuts no section.
//
// createAttentionCore() is DOM-free and deterministic (unit-tested in node).
// initAttention() / getAttentionResult() / getAttentionMeta() are the thin browser
// shell; the getters are NON-MUTATING snapshots that sw-journey pulls at exit.
// Gated behind window.__SW_JOURNEY_ENABLED; zero GA4 / dataLayer.
// ============================================================================

var SW_ATTN_ENTER_PCT = 25;      // % of a region visible that counts as "entered"
var SW_ATTN_MAX_SECTIONS = 20;   // per page, kept by reading time (lead payload budget, see sw-lead-assembler)
var SW_ATTN_MAX_LOGGED = 60;     // per page in the visit log: those 20, then the longest read_ms (r38)
var SW_ATTN_ALONE_WORDS = 3;     // a region with at most this many words beside its heading is a heading alone (r38)
var SW_ATTN_RESCAN_MS = 2500;    // one re-scan after Wix hydration
var SW_ATTN_TICK_MS = 1000;      // heartbeat sample while the page is visible
var SW_ATTN_MAX_JUMPS = 20;

// ---- pure, DOM-free core (unit-testable) ----------------------------------
function createAttentionCore(enterPct) {
    enterPct = (typeof enterPct === 'number' && enterPct >= 0) ? enterPct : SW_ATTN_ENTER_PCT;
    var secs = {};            // key -> record
    var order = 0;
    var shares = {};          // key -> screen share in effect since the last sample
    var lastDwell = null;     // dwell-clock reading at the last sample
    var reads = {}, hasRead = false;   // key -> share of the screen height in effect (r38)

    function ensure(meta) {
        if (!meta || !meta.key) return null;
        if (!secs[meta.key]) {
            secs[meta.key] = { meta: meta, engaged: 0, maxPct: 0, firstSeen: null, entered: 0, curPct: 0, read: 0, order: order++ };
        }
        return secs[meta.key];
    }
    function credit(dwellMs) {
        if (typeof dwellMs !== 'number' || dwellMs < 0) return;
        if (lastDwell != null && dwellMs > lastDwell) {
            var d = dwellMs - lastDwell;
            for (var k in shares) if (shares.hasOwnProperty(k) && secs[k]) secs[k].engaged += d * shares[k];
            for (var rk in reads) if (reads.hasOwnProperty(rk) && secs[rk]) secs[rk].read += d * reads[rk];
        }
        if (lastDwell == null || dwellMs > lastDwell) lastDwell = dwellMs;
    }
    return {
        register: function (meta) { ensure(meta); },
        // obs: { key: { share, ratio } } from computeShares; dwellMs: the ONE clock.
        // readObs (r38): { key: share } from computeReadShares; leave it out and no read_ms is reported.
        sample: function (dwellMs, obs, ts, readObs) {
            credit(dwellMs);
            reads = {};
            if (readObs) {
                hasRead = true;
                var rt = 0;
                for (var r0 in readObs) if (readObs.hasOwnProperty(r0) && secs[r0] && readObs[r0] > 0) { reads[r0] = readObs[r0]; rt += readObs[r0]; }
                if (rt > 1) for (var r1 in reads) if (reads.hasOwnProperty(r1)) reads[r1] = reads[r1] / rt;
            }
            var next = {};
            for (var k in (obs || {})) {
                if (!obs.hasOwnProperty(k) || !secs[k]) continue;
                var s = secs[k], o = obs[k] || {};
                var pct = Math.round(Math.min(1, Math.max(0, o.ratio || 0)) * 100);
                if (pct >= enterPct && s.curPct < enterPct) { s.entered += 1; if (s.firstSeen == null) s.firstSeen = ts; }
                if (pct > s.maxPct) s.maxPct = pct;
                s.curPct = pct;
                if (o.share > 0) next[k] = o.share;
            }
            // Defence in depth: shares can never cover more than the whole screen, so
            // sum(sections) <= reading time holds whatever the caller passes.
            var tot = 0;
            for (var q in next) if (next.hasOwnProperty(q)) tot += next[q];
            if (tot > 1) for (var z in next) if (next.hasOwnProperty(z)) next[z] = next[z] / tot;
            shares = next;
        },
        // Non-mutating snapshot at dwell reading dwellNow.
        value: function (dwellNow) {
            var live = (typeof dwellNow === 'number' && lastDwell != null && dwellNow > lastDwell) ? (dwellNow - lastDwell) : 0;
            var arr = [], total = 0, only = [], readTotal = 0;
            for (var k in secs) {
                if (!secs.hasOwnProperty(k)) continue;
                var s = secs[k];
                var eng = Math.floor(s.engaged + (shares[k] ? live * shares[k] : 0));
                var rd = Math.floor(s.read + (reads[k] ? live * reads[k] : 0));
                readTotal += rd;
                if (eng <= 0 && s.entered === 0 && rd <= 0) continue;
                total += eng;
                // Stored record kept small (lead payload cap): `n` and `group` are derivable from key.
                var r = { label: s.meta.label, key: k, engaged_dwell_ms: eng,
                          max_visible_pct: s.maxPct, first_seen_ts: s.firstSeen, entered_count: s.entered, _order: s.order };
                if (s.meta.treat) r.treat = s.meta.treat;
                if (s.meta.clin) r.clin = s.meta.clin;
                if (s.meta.heading) r.heading = s.meta.heading;
                if (s.meta.cond) r.cond = s.meta.cond;
                if (hasRead && !s.meta.pinned) r.read_ms = rd;
                if (s.meta.pos != null) { r.pos = s.meta.pos; r.lvl = s.meta.lvl; }
                if (eng <= 0 && s.entered === 0) { delete r._order; only.push(r); } else arr.push(r);   // `sections` holds what it always held
            }
            arr.sort(function (a, b) { return (b.engaged_dwell_ms - a.engaged_dwell_ms) || (a._order - b._order); });
            var top = null, topKey = null, deep = null, deepTs = -1;
            for (var i = 0; i < arr.length; i++) {
                if (i === 0 && arr[i].engaged_dwell_ms > 0) { top = arr[i].label; topKey = arr[i].key; }
                if (arr[i].first_seen_ts != null && arr[i].first_seen_ts > deepTs) { deepTs = arr[i].first_seen_ts; deep = arr[i].label; }
                delete arr[i]._order;
            }
            var seen = arr.length + only.length;
            if (arr.length > SW_ATTN_MAX_SECTIONS) { only = only.concat(arr.slice(SW_ATTN_MAX_SECTIONS)); arr = arr.slice(0, SW_ATTN_MAX_SECTIONS); }
            only.sort(function (a, b) { return ((b.read_ms || 0) - (a.read_ms || 0)) || ((a.pos || 0) - (b.pos || 0)); });
            only = only.slice(0, SW_ATTN_MAX_LOGGED - arr.length);
            var dwell = (typeof dwellNow === 'number') ? dwellNow : lastDwell;
            return { sections: arr, topSection: top, topKey: topKey, deepestSection: deep,
                     more: only, seen: seen, read_ms: hasRead ? readTotal : null,
                     dwell_ms: dwell, attributed_ms: total,
                     unattributed_ms: (typeof dwell === 'number') ? Math.max(0, dwell - total) : null };
        },
        _state: function () { return { secs: secs, shares: shares, lastDwell: lastDwell }; }
    };
}

// Tab-time core (pure): which tab was open while reading time accrued.
function createTabCore() {
    var tabs = {}, open = {}, lastDwell = null;
    return {
        sample: function (dwellMs, openTabs) {   // openTabs: [{ key, group, idx, text }] for tablists on screen
            if (typeof dwellMs === 'number' && lastDwell != null && dwellMs > lastDwell) {
                var d = dwellMs - lastDwell;
                for (var k in open) if (open.hasOwnProperty(k) && tabs[k]) tabs[k].engaged += d;
            }
            if (typeof dwellMs === 'number' && (lastDwell == null || dwellMs > lastDwell)) lastDwell = dwellMs;
            open = {};
            for (var i = 0; i < (openTabs || []).length; i++) {
                var t = openTabs[i];
                if (!tabs[t.key]) tabs[t.key] = { key: t.key, group: t.group, idx: t.idx, text: t.text, engaged: 0 };
                open[t.key] = true;
            }
        },
        value: function (dwellNow) {
            var live = (typeof dwellNow === 'number' && lastDwell != null && dwellNow > lastDwell) ? dwellNow - lastDwell : 0;
            var out = [];
            for (var k in tabs) {
                if (!tabs.hasOwnProperty(k)) continue;
                var e = Math.floor(tabs[k].engaged + (open[k] ? live : 0));
                if (e > 0) out.push({ key: k, group: tabs[k].group, idx: tabs[k].idx, tab: tabs[k].text, engaged_dwell_ms: e });
            }
            return out;
        }
    };
}

// ---- browser shell --------------------------------------------------------
var _swAttnCore = null, _swTabCore = null;
var _swAttnRegions = [];          // [{ key, el, h, meta }]
var _swAttnRead = [];             // [{ key, box, f, pinned }]: box = the old region, f = what follows it when it is a heading alone (r38)
var _swAttnHeads = 0;             // headings with text on the page (r38)
var _swAttnSeen = [];             // heading elements already registered
var _swAttnCounts = {};
var _swAttnJumps = [];
var _swAttnWired = false, _swAttnTimer = null, _swAttnTick = null, _swAttnRescanDone = false;

function _swAttnEnabled() {
    try { return (typeof window === 'undefined') ? false : (window.__SW_JOURNEY_ENABLED !== false); }
    catch (e) { return false; }
}
function _swAttnDwell(now) {
    try { return (typeof getDwellMs === 'function') ? getDwellMs(now) : null; } catch (e) { return null; }
}
function _swAttnPageCtx() {
    var path = (typeof window !== 'undefined' && window.location) ? window.location.pathname : '/';
    var r = (typeof swResolvePage === 'function') ? swResolvePage(path) : null;
    var e = (r && r.e) ? r.e : null;
    return {
        off: !!(e && e.auto === false && !e.tpl),
        template: (e && e.tpl) ? e.tpl : 'generic',
        overrides: (e && e.ovr) ? e.ovr : [],
        clinicians: (typeof clinicianTokens === 'function' && typeof CLINICIAN_BY_PATH !== 'undefined') ? clinicianTokens(CLINICIAN_BY_PATH) : []
    };
}
function _swAttnHeadings() {
    var out = [];
    try {
        var nodes = document.querySelectorAll('h1, h2, h3, h4');
        for (var i = 0; i < nodes.length; i++) {
            var t = (nodes[i].textContent || '').replace(/\s+/g, ' ').trim();
            if (!t) continue;
            var a = nodes[i].closest ? nodes[i].closest('a') : null;
            var href = a ? (a.getAttribute('href') || '') : '';
            out.push({ el: nodes[i], text: t, level: parseInt(nodes[i].tagName.charAt(1), 10) || 2,
                       inPostLink: /\/post\//.test(href), inHashLink: _swAttnIsSamePageHash(href) });
        }
    } catch (e) {}
    return out;
}
function _swAttnIsSamePageHash(href) {
    if (!href || href.indexOf('#') < 0) return false;
    try {
        var u = new URL(href, window.location.href);
        return u.origin === window.location.origin && u.pathname === window.location.pathname && !!u.hash;
    } catch (e) { return false; }
}
// A heading's region: the widest ancestor that holds no OTHER heading (so regions are
// disjoint by construction), falling back to the last ancestor with real area (feed
// cards sit in zero-height wrappers; measured on /ocd 2026-10-26).
function _swAttnRegionOf(el, all) { return _swAttnBoxOf(el, all).last; }
function _swAttnBoxOf(el, all) {
    var cur = el, lastNZ = el, hops = 0;
    try {
        while (cur && cur.parentElement && hops < 12) {
            var par = cur.parentElement, tag = (par.tagName || '').toLowerCase();
            if (tag === 'body' || tag === 'main' || tag === 'html') break;
            var other = false;
            for (var i = 0; i < all.length; i++) if (all[i] !== el && par.contains(all[i])) { other = true; break; }
            if (other) break;
            cur = par; hops++;
            var b = cur.getBoundingClientRect();
            if (b.width * b.height > 0) lastNZ = cur;
        }
    } catch (e) {}
    return { cur: cur, last: lastNZ };
}
function _swAttnWords(el) {
    var t = (el && el.textContent || '').replace(/\s+/g, ' ').trim();
    return t ? t.split(' ').length : 0;
}
function _swAttnHasHeading(n, all) {
    for (var i = 0; i < all.length; i++) if (n === all[i] || n.contains(all[i])) return true;
    return false;
}
function _swAttnPinned(el) {
    try {
        for (var n = el; n && n !== document.body; n = n.parentElement) {
            var p = window.getComputedStyle(n).position;
            if (p === 'fixed' || p === 'sticky') return true;
        }
    } catch (e) {}
    return false;
}
// r38: where each section's TEXT is. Worked out for every heading again at the re-scan: a late heading ends the one above it.
function _swAttnReadLayout(els) {
    _swAttnRead = []; _swAttnHeads = els.length;
    try {
        var bodies = [], i, j, n;
        for (i = 0; i < _swAttnRegions.length; i++) {
            var g = _swAttnRegions[i], b = _swAttnBoxOf(g.h, els), f = [];
            j = els.indexOf(g.h);
            g.meta.pos = j < 0 ? null : j + 1;      // no longer on the page: no place (0 is the introduction's)
            g.meta.pinned = _swAttnPinned(g.h);
            if (g.meta.pinned) continue;
            if (_swAttnWords(b.cur) - _swAttnWords(g.h) <= SW_ATTN_ALONE_WORDS) {
                for (n = b.cur.nextElementSibling; n && !_swAttnHasHeading(n, els); n = n.nextElementSibling) f.push(n);
                for (j = 0; j < bodies.length && bodies[j].par !== b.cur.parentElement; j++) {}
                if (j === bodies.length) bodies.push({ par: b.cur.parentElement, n: 0 });
                bodies[j].n++;
            }
            _swAttnRead.push({ key: g.key, box: b.last, f: f });
        }
        // A post's introduction: what stands before the first heading in the box that holds most of the headings.
        if (!/^\/post\//.test(window.location.pathname)) return;
        var top = null, intro = [];
        for (i = 0; i < bodies.length; i++) if (!top || bodies[i].n > top.n) top = bodies[i];
        if (!top || top.n < 2 || !top.par) return;
        for (n = top.par.firstElementChild; n && !_swAttnHasHeading(n, els); n = n.nextElementSibling) intro.push(n);
        if (!n || !intro.length) return;
        _swAttnCore.register({ key: 'intro', label: 'intro', n: 1, group: 'section', pos: 0, lvl: 0 });
        _swAttnRead.push({ key: 'intro', box: null, f: intro });
    } catch (e) {}
}
function _swAttnRect(el) {
    var b = el.getBoundingClientRect();
    return (b.width * b.height > 0) ? { x: b.left, y: b.top, r: b.right, b: b.bottom } : null;
}
// Section rectangles for read_ms: the old region; for a heading alone, also what follows it, cut where the next
// region below starts in the same column.
function _swAttnReadRects() {
    var own = [], out = [], i, j;
    for (i = 0; i < _swAttnRead.length; i++) own.push(_swAttnRead[i].box ? _swAttnRect(_swAttnRead[i].box) : null);
    for (i = 0; i < _swAttnRead.length; i++) {
        var o = own[i], f = _swAttnRead[i].f, c = o, lim = Infinity;
        if (!o && _swAttnRead[i].box) continue;
        if (o && f.length) for (j = 0; j < own.length; j++) {
            var q = own[j];
            if (j !== i && q && q.y >= o.b - 2 && q.y < lim && Math.min(q.r, o.r) > Math.max(q.x, o.x)) lim = q.y;
        }
        for (j = 0; j < f.length; j++) {
            var p = _swAttnRect(f[j]);
            if (!p || (o && p.y < o.y - 2) || p.y >= lim - 1) continue;
            c = c ? { x: Math.min(c.x, p.x), y: Math.min(c.y, p.y), r: Math.max(c.r, p.r), b: Math.max(c.b, Math.min(p.b, lim)) }
                  : { x: p.x, y: p.y, r: p.r, b: Math.min(p.b, lim) };
        }
        if (c) out.push({ key: _swAttnRead[i].key, x: c.x, y: o ? o.y : c.y, w: c.r - c.x, h: c.b - (o ? o.y : c.y) });
    }
    return out;
}
function _swAttnScan() {
    var ctx = _swAttnPageCtx();
    if (ctx.off) return;
    var heads = _swAttnHeadings(), fresh = [], els = [];
    for (var i = 0; i < heads.length; i++) {
        els.push(heads[i].el);
        if (_swAttnSeen.indexOf(heads[i].el) < 0) fresh.push(heads[i]);
    }
    if (!fresh.length || typeof classifyHeadings !== 'function') { _swAttnReadLayout(els); return; }
    var recs = classifyHeadings(fresh, { template: ctx.template, overrides: ctx.overrides, clinicians: ctx.clinicians, startCounts: _swAttnCounts });
    _swAttnCounts = recs.counts || _swAttnCounts;
    for (var j = 0; j < recs.length; j++) {
        var h = fresh[recs[j].i];
        _swAttnSeen.push(h.el);
        var meta = { key: recs[j].key, label: recs[j].label, n: recs[j].n, group: recs[j].group };
        if (recs[j].treat) meta.treat = recs[j].treat;
        if (recs[j].clin) meta.clin = recs[j].clin;
        if (recs[j].heading) meta.heading = recs[j].heading;
        if (recs[j].cond) meta.cond = recs[j].cond;
        meta.lvl = h.level;
        _swAttnCore.register(meta);
        _swAttnRegions.push({ key: meta.key, el: _swAttnRegionOf(h.el, els), h: h.el, meta: meta });
    }
    _swAttnReadLayout(els);
}
function _swAttnOpenTabs() {
    var out = [];
    try {
        var lists = document.querySelectorAll('[role=tablist]');
        var vh = window.innerHeight || 0;
        for (var g = 0; g < lists.length; g++) {
            var b = lists[g].getBoundingClientRect();
            var panelBottom = b.bottom;
            var tabs = lists[g].querySelectorAll('[role=tab]');
            for (var t = 0; t < tabs.length; t++) {
                if (tabs[t].getAttribute('aria-selected') !== 'true') continue;
                var pid = tabs[t].getAttribute('aria-controls');
                var panel = pid ? document.getElementById(pid) : null;
                if (panel) panelBottom = Math.max(panelBottom, panel.getBoundingClientRect().bottom);
                if (b.top < vh && panelBottom > 0) {
                    out.push({ key: 'tab_' + (g + 1) + '_' + (t + 1), group: g + 1, idx: t + 1,
                               text: (tabs[t].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) });
                }
            }
        }
    } catch (e) {}
    return out;
}
function _swAttnSample() {
    if (!_swAttnCore) return;
    try {
        var now = Date.now(), dwell = _swAttnDwell(now);
        var vp = { w: window.innerWidth || 0, h: window.innerHeight || 0 };
        var rects = [];
        for (var i = 0; i < _swAttnRegions.length; i++) {
            var b = _swAttnRegions[i].el.getBoundingClientRect();
            rects.push({ key: _swAttnRegions[i].key, x: b.left, y: b.top, w: b.width, h: b.height });
        }
        var obs = (typeof computeShares === 'function') ? computeShares(rects, vp) : {};
        var readObs = null;
        try { if (typeof computeReadShares === 'function') readObs = computeReadShares(_swAttnReadRects(), vp); } catch (e2) {}
        _swAttnCore.sample(dwell, obs, now, readObs);
        if (_swTabCore) _swTabCore.sample(dwell, _swAttnOpenTabs());
    } catch (e) {}
}
function _swAttnSchedule() {
    if (_swAttnTimer) return;
    _swAttnTimer = setTimeout(function () { _swAttnTimer = null; _swAttnSample(); }, 200);
}
function _swAttnOnClick(e) {
    try {
        var a = e.target && e.target.closest ? e.target.closest('a') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (!_swAttnIsSamePageHash(href)) return;
        _swAttnSample();
        if (_swAttnJumps.length < SW_ATTN_MAX_JUMPS) {
            _swAttnJumps.push({ to: new URL(href, window.location.href).hash.slice(0, 40), ts: Date.now() });
        }
        setTimeout(_swAttnSample, 600);   // after the jump lands
    } catch (e2) {}
}

function initAttention() {
    if (!_swAttnEnabled()) return;
    try {
        if (typeof document === 'undefined') return;
        _swAttnCore = createAttentionCore(SW_ATTN_ENTER_PCT);
        _swTabCore = createTabCore();
        _swAttnRegions = []; _swAttnRead = []; _swAttnReading = null; _swAttnHeads = 0; _swAttnSeen = []; _swAttnCounts = {}; _swAttnJumps = []; _swAttnRescanDone = false;
        _swAttnScan();
        _swAttnSample();
        setTimeout(function () {
            if (_swAttnRescanDone) return;
            _swAttnRescanDone = true;
            _swAttnSample(); _swAttnScan(); _swAttnSample();
        }, SW_ATTN_RESCAN_MS);
        if (_swAttnTick) clearInterval(_swAttnTick);
        _swAttnTick = setInterval(function () {
            if (document.visibilityState === 'hidden') return;
            _swAttnSample();
        }, SW_ATTN_TICK_MS);
        if (!_swAttnWired) {
            _swAttnWired = true;
            window.addEventListener('scroll', _swAttnSchedule, { passive: true });
            window.addEventListener('resize', _swAttnSchedule, { passive: true });
            document.addEventListener('visibilitychange', _swAttnSample);
            document.addEventListener('click', _swAttnOnClick, true);
        }
    } catch (e) { _swAttnCore = null; }
}

// r38, pure: one snapshot of the core in two parts. sections = what the journey log has always held; reading = the new numbers:
// rows { key: [read_ms, pos, lvl] } for those sections, more = the rows the journey log does not hold.
function splitReading(r, heads) {
    var rows = {};
    var secs = r.sections.map(function (s) {
        var y = {};
        for (var k in s) if (s.hasOwnProperty(k) && k !== 'read_ms' && k !== 'pos' && k !== 'lvl') y[k] = s[k];
        if (s.read_ms != null || s.pos != null) rows[s.key] = [s.read_ms == null ? null : s.read_ms, s.pos == null ? null : s.pos, s.pos == null ? null : s.lvl];
        return y;
    });
    return { sections: secs, reading: { read_ms: r.read_ms, seen: r.seen, heads: heads, rows: rows, more: r.more } };
}
var _swAttnReading = null;        // reading part of the last finalize of this page (r38)

// For sw-visit-log only (r38): the reading part that belongs to the sections finalizeEntry just stored, or null.
function getAttentionReading() { return _swAttnReading; }

// Non-mutating snapshot -> the ordered per-section array (pulled by finalizeEntry).
function getAttentionResult(now) {
    try {
        if (!_swAttnCore) return null;
        _swAttnSample();
        var t = (typeof now === 'number') ? now : Date.now();
        var r = splitReading(_swAttnCore.value(_swAttnDwell(t)), _swAttnHeads);
        _swAttnReading = r.reading;
        return r.sections.length ? r.sections : null;
    } catch (e) { return null; }
}

// Rich snapshot incl. rollups and the honest unattributed remainder.
function getAttentionRich(now) {
    try {
        if (!_swAttnCore) return null;
        var t = (typeof now === 'number') ? now : Date.now();
        return _swAttnCore.value(_swAttnDwell(t));
    } catch (e) { return null; }
}

// Page-level attention metadata for the breadcrumb entry (pulled by finalizeEntry).
function getAttentionMeta(now) {
    try {
        if (!_swAttnCore) return null;
        var t = (typeof now === 'number') ? now : Date.now();
        var d = _swAttnDwell(t);
        var r = _swAttnCore.value(d);
        var tabs = _swTabCore ? _swTabCore.value(d) : [];
        return { v: (typeof SW_SECTIONS_MAP_VERSION !== 'undefined') ? SW_SECTIONS_MAP_VERSION : null,
                 attributed_ms: r.attributed_ms, unattributed_ms: r.unattributed_ms,
                 tabs: tabs.length ? tabs : null, jumps: _swAttnJumps.length ? _swAttnJumps.slice() : null };
    } catch (e) { return null; }
}

    // ====== sw-visit-log ======
// ============================================================================
// sw-visit-log.js — per-visitor page history sender (VLOG; v1 2026-12-19, v2 2026-12-20 rev 35)
// ============================================================================
// WHY: per-visitor page histories existed only for form submitters. sw-journey.js
// already keeps every visitor's ordered page log in localStorage
// (`sw_journey_log`, ring cap 50); this module sends each finished page entry to
// the `lci-visit-log` Cloud Function, which stores one Firestore doc per
// (sw_uid, seq) in `visitPages`. Ryan chose this route (Option 3) on 2026-12-19.
//
// v2 (Ryan, 2026-12-20, plan Step 1 "capture what the browser already measures"):
// every beacon also carries
//   - session: how THIS session started (entry method, entry page, referrer
//     domain, campaign tags), the browser's first touch, device class, time zone;
//   - per page: time per section, open tabs, in-page jumps (sw-attention, already
//     on the journey entry), CTA on-screen time (sw-tracking), and the page's
//     interactions: CTA clicks, /info CTA clicks, form start / abandonment / lead,
//     screener and embedded-tool use (copied from the GA4-bound dataLayer AFTER the
//     GA4 valve cleaned them), phone / email / outbound / file clicks (own click
//     listener: link kind and domain only), Calendly booking steps (message
//     listener: event name only).
//
// PII-FREE BY CONSTRUCTION. Only allowlisted fields are copied, every string is
// clamped and dropped if it looks like an email address or a phone number, and
// form values, typed text, link query strings, Calendly invitee data and screener
// answers are never read. It never pushes to GA4 (two-store rule).
//
// r36 (2026-12-21, UBA-HQ order action 15; Ryan approved plan and build 12-21 16:17 CT):
//   - form_abandonment also carries the last field touched (label, position, field uuid, entered or not),
//     form_start and form_abandonment say whether the first event was a real browser event. sw-forms.js hands
//     these to this module directly (pushWithVisitExtra / recordVisitOnly): they never enter the dataLayer.
//   - internal_link_click: a click on a link to another page of our own site: target path (no query, no
//     hash), position on the page, in_article (same test as the CTA click) and, on posts, in_text (inside the
//     post body). A click already recorded as a CTA click is not recorded again.
//   - the Claude app's built-in browser (user agent contains "Claude/") is not recorded.
//   - two tabs, or the back button: interactions, CTA time and the re-send belong to THIS page's own journey entry
//     (sw-journey's live seq), not to whichever page was opened last in any tab. This page's interactions are also kept
//     in memory, so another tab clearing the shared store cannot make a later send overwrite the row with fewer of them.
//
// r37 (2026-12-22, Ryan 16:08 CT): each section also carries `cond`, the conditions its heading names in its own words.
//
// r38 (2026-12-22): each section also carries read_ms (time its text was on screen, sw-attention r38), pos (its place among
// the page's headings, 0 = a post's introduction) and lvl (heading level). Up to 60 sections: the 20 of before first, then
// the longest read. Per page: read_ms, seen (sections before the cut) and heads (headings on the page). They come straight
// from sw-attention and wait in a key of their own (sw_vlog_read), never in the journey log. Open tabs now
// carry their time and text: r35 to r37 read two field names that sw-attention never wrote, so those rows are empty.
//
// r38 (2026-12-22, UBA-HQ): the Claude app's built-in browser is recorded again. The lci-visit-log function (v6) marks those
// pages from the request's user agent and the readers keep them as a group of their own; nothing to do here.
//
// WHEN IT SENDS: right after sw-journey's finalizeEntry() on each page exit
// (visibilitychange->hidden, pagehide, sw:navigate; wired in the bootstrap
// footer). One navigator.sendBeacon per exit, text/plain so the browser sends
// no CORS preflight. Fire-and-forget: a lost beacon loses that update only.
//   - backlog: every CLOSED entry with seq > the high-water mark (sw_vlog_hwm),
//     oldest first, at most 10 per beacon (v1: 25; v2 records are larger);
//   - this page's own entry is always re-sent, so a hidden->visible->hidden cycle
//     updates its dwell and events (the server overwrites the same doc id);
//   - BYTE BUDGET: a body over 56,000 bytes drops backlog entries from the top
//     (they go on the next exit) and then trims this page's own detail, so a
//     beacon never meets the browser's 64 KB limit; the high-water mark only
//     covers what was actually queued;
//   - an entry already queued from this page is sent again only if its exit
//     time moved by >= 1 s; at most 20 beacons per page.
//
// WHEN IT DOES NOT SEND OR RECORD (checked on every flush and every record):
//   window.__SW_VLOG_ENABLED === false      (kill switch, no redeploy needed)
//   window.__SW_JOURNEY_ENABLED === false   (journey capture is off)
//   navigator.globalPrivacyControl === true (GPC opt-out signal)
//   navigator.webdriver === true            (automated browsers)
//   Wix consent policy says analytics === false
//   host is not www.scienceworkshealth.com / scienceworkshealth.com
//   no valid sw_uid, or no sendBeacon support.
// ============================================================================

const VLOG_URL           = 'https://us-central1-scienceworks-mcp.cloudfunctions.net/lci-visit-log';
const VLOG_SCHEMA        = 2;
const VLOG_LS_HWM        = 'sw_vlog_hwm';     // highest backlog seq already queued
const VLOG_LS_LOG        = 'sw_journey_log';  // owned by sw-journey.js (read-only here)
const VLOG_LS_EV         = 'sw_vlog_ev';      // { "<seq>": [event, ...] } for pages not yet fully sent
const VLOG_LS_READ       = 'sw_vlog_read';    // { "<seq>": reading times of a page not yet fully sent } (r38)
const VLOG_READ_KEEP     = 12;                // pages kept there: a full batch and the page being left
const VLOG_SS_SRC        = 'sw_vlog_src';     // { sid, ref_domain, utm_* } captured on a session's first page
const VLOG_BATCH_CAP     = 10;
const VLOG_PAGE_CAP      = 20;                // beacons per page load
const VLOG_RESEND_MS     = 1000;              // re-send an entry only if its exit time moved this much
const VLOG_BUDGET_BYTES  = 56000;             // under sendBeacon's 64 KB queue limit, with headroom
const VLOG_EV_PER_PAGE   = 40;
const VLOG_MAX_SECTIONS  = 60;
const VLOG_MAX_TABS      = 10;
const VLOG_MAX_JUMPS     = 20;
const VLOG_MAX_CTA_VIEWS = 20;
const VLOG_STR_MAX       = 80;
const VLOG_HOSTS         = { 'www.scienceworkshealth.com': 1, 'scienceworkshealth.com': 1 };
const VLOG_UID_RE        = /^u_[0-9a-zA-Z-]{8,64}$/;
const VLOG_TZ_RE         = /^[A-Za-z_]{1,32}(\/[A-Za-z0-9_+\-]{1,32}){0,2}$/;
const VLOG_EMAILISH_RE   = /@/;
const VLOG_PHONEISH_RE   = /(?:[\s()\-._+\/]*\d){7,}/;   // '_' too: CTA labels are slugified ("call_615_555_1234")
const VLOG_FILE_RE       = /\.(pdf|docx?|xlsx?|pptx?|csv|zip|txt|rtf)$/i;
// IDs and paths get an exact format check, NOT the free-text filter: real session ids carry a 13-digit timestamp
// (s_1766259423111_xxxx) and dated slugs carry digit runs, both of which the phone-shape test would blank.
// Measured in the rev 35 real-page e2e, 2026-12-20: every session id was blanked before this.
const VLOG_ID_RE         = /^[A-Za-z0-9_.:\-]{1,64}$/;
const VLOG_PATH_RE       = /^\/[a-z0-9\-._~%\/]{0,199}$/;   // same alphabet as the server's PATH_RE; no query, no '@'

const VLOG_FIELD_ID_RE   = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;   // a Wix form field uuid (r36)

// Interactions copied from the GA4-bound dataLayer (after the valve) and the fields kept for each.
// Anything not listed here is ignored. Values are clamped by vlSafeVal.
const VLOG_EVENT_FIELDS = {
    cta_click:                    ['cta_label', 'cta_location', 'cta_variant', 'cta_in_article', 'cta_position_percent',
                                   'cta_viewport_time_seconds', 'prior_cta_clicks_in_session', 'scroll_at_click'],
    info_cta_click:               ['cta_label', 'cta_location', 'cta_destination_type'],
    form_start:                   ['form_name', 'form_type'],
    form_abandonment:             ['form_name', 'form_type', 'fields_interacted_count', 'time_in_form_ms', 'abandonment_reason'],
    generate_lead:                ['form_name', 'form_type'],
    assessment_score_interaction: ['assessment_name', 'assessment_category', 'items_completed', 'time_to_complete_seconds'],
    embed_click:                  ['embed_id', 'track_label'],
    embed_link_click:             ['embed_id', 'track_label'],
    embed_form_field_focus:       ['embed_id', 'field_type'],
    embed_form_submit:            ['embed_id']
};
// r36: keys sw-forms.js hands over directly, beside the dataLayer copy. Never read from the dataLayer payload.
const VLOG_EXTRA_FIELDS = {
    form_start:                   ['first_input_trusted'],
    form_abandonment:             ['last_field_label', 'last_field_index', 'field_count', 'last_field_id', 'last_field_had_input',
                                   'first_input_trusted', 'abandon_seq']
};
const VLOG_CALENDLY_EVENTS = { 'calendly.date_and_time_selected': 'calendly_time_selected',
                               'calendly.event_scheduled':        'calendly_scheduled' };

let _vlSentExit = {};   // seq -> exited_ts_ms already queued from this page load
let _vlSent     = 0;
let _vlOwnEv    = null; // r36: { seq, list } interactions of this page
let _vlOwnRead  = null; // r38: reading times of this page
let _vlExtra    = null; // r36: { e, p } while pushWithVisitExtra() runs its push
let _vlCtaSeen  = false; // r36: a CTA event was recorded for the click being handled
let _vlCtaBase  = null; // WeakMap el -> on-screen ms at this page's start (header CTAs persist across SPA pages)

function _vlAllowed() {
    try {
        if (typeof window === 'undefined') return false;
        if (window.__SW_VLOG_ENABLED === false) return false;
        if (window.__SW_JOURNEY_ENABLED === false) return false;
        const loc = window.location || {};
        if (!VLOG_HOSTS[String(loc.hostname || '').toLowerCase()]) return false;
        const nav = window.navigator || {};
        if (nav.globalPrivacyControl === true) return false;
        if (nav.webdriver === true) return false;
        if (typeof nav.sendBeacon !== 'function') return false;
        const cpm = window.consentPolicyManager;
        if (cpm && typeof cpm.getCurrentConsentPolicy === 'function') {
            const cp = cpm.getCurrentConsentPolicy();
            if (cp && cp.policy && cp.policy.analytics === false) return false;
        }
        return true;
    } catch (e) { return false; }
}

function _vlNum(v) { return (typeof v === 'number' && isFinite(v)) ? v : null; }
function _vlInt(v, lo, hi) {
    if (typeof v !== 'number' || !isFinite(v)) return null;
    const r = Math.round(v);
    return (r >= lo && r <= hi) ? r : null;
}

// A string we are willing to send: clamped, and dropped (null) if it looks like an email address or a phone number.
function vlSafeStr(v, max) {
    if (typeof v !== 'string') return null;
    const s = v.replace(/\s+/g, ' ').trim().slice(0, max || VLOG_STR_MAX);
    if (!s) return null;
    if (VLOG_EMAILISH_RE.test(s) || VLOG_PHONEISH_RE.test(s)) return null;
    return s;
}
function _vlId(v) { return (typeof v === 'string' && VLOG_ID_RE.test(v)) ? v : null; }
function _vlPath(v) {
    if (typeof v !== 'string') return null;
    const p = v.toLowerCase();
    return VLOG_PATH_RE.test(p) ? p : null;
}
// Exact-format keys: a uuid or a path often holds a digit run the phone-shape test would blank.
function _vlKeyVal(k, v) {
    if (k === 'last_field_id') return (typeof v === 'string' && VLOG_FIELD_ID_RE.test(v)) ? v : null;
    if (k === 'target_path') return _vlPath(v);
    return vlSafeVal(v);
}
function vlSafeVal(v) {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return isFinite(v) ? Math.round(v * 100) / 100 : null;
    return vlSafeStr(v, VLOG_STR_MAX);
}

function _vlBytes(s) {
    try { if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s).length; } catch (e) {}
    try { return unescape(encodeURIComponent(s)).length; } catch (e2) { return s.length * 3; }
}

// r36: this page's own journey entry (sw-journey's _jLiveSeq, same scope in the bundle). The newest entry in the log can
// belong to another tab, or to the page the visitor just came back from. null when the entry is no longer in the log;
// the newest entry only when there is no live seq at all.
function _vlOwnEntry(log) {
    if (!Array.isArray(log) || !log.length) return null;
    const own = (typeof _jLiveSeq === 'number') ? _jLiveSeq : null;
    if (own === null) { const last = log[log.length - 1]; return (last && typeof last.seq === 'number') ? last : null; }
    for (let i = log.length - 1; i >= 0; i--) if (log[i] && log[i].seq === own) return log[i];
    return null;
}

// r38: file this page's reading times beside its journey entry, for this beacon and, if it is not sent now, a later one.
// `at` ties them to that entry: a seq starts again at 0 when the browser's storage was cleared.
function _vlKeepReading(own) {
    try {
        if (!own || typeof _jLiveSeq !== 'number' || own.seq !== _jLiveSeq || typeof getAttentionReading !== 'function') return;
        const r = getAttentionReading();
        if (!r) return;
        _vlOwnRead = Object.assign({ seq: own.seq, at: own.entered_ts_ms }, r);
        const store = readJSON('local', VLOG_LS_READ, {}) || {};
        store[String(own.seq)] = _vlOwnRead;
        const ks = Object.keys(store).sort(function (a, b) { return (store[a].at || 0) - (store[b].at || 0); });
        while (ks.length > VLOG_READ_KEEP) delete store[ks.shift()];
        writeJSON('local', VLOG_LS_READ, store);
    } catch (e) {}
}
function _vlReadingOf(e, store) {
    const r = (_vlOwnRead && _vlOwnRead.seq === e.seq) ? _vlOwnRead : store[String(e.seq)];
    return (r && typeof r === 'object' && r.at === e.entered_ts_ms) ? r : null;
}

// Append one interaction to this page's event list. Never throws.
function _vlPushEvent(name, params) {
    try {
        if (!_vlAllowed()) return false;
        const live = _vlOwnEntry(readJSON('local', VLOG_LS_LOG, []));
        if (!live) return false;
        const store = readJSON('local', VLOG_LS_EV, {}) || {};
        const k = String(live.seq);
        if (!_vlOwnEv || _vlOwnEv.seq !== live.seq) _vlOwnEv = { seq: live.seq, list: Array.isArray(store[k]) ? store[k] : [] };
        const list = _vlOwnEv.list;
        if (list.length >= VLOG_EV_PER_PAGE) return false;
        const entered = _vlNum(live.entered_ts_ms);
        const ev = { e: name, t: (entered != null) ? Math.max(0, Date.now() - entered) : null };
        if (params && typeof params === 'object') {
            const p = {};
            let any = false;
            for (const f in params) {
                if (!params.hasOwnProperty(f)) continue;
                const v = _vlKeyVal(f, params[f]);
                if (v !== null) { p[f] = v; any = true; }
            }
            if (any) ev.p = p;
        }
        list.push(ev);
        store[k] = list;
        writeJSON('local', VLOG_LS_EV, store);
        return true;
    } catch (e) { return false; }
}

// Called from the GA4 valve wrapper (bootstrap footer) with the CLEANED payload of every dataLayer push.
function recordVisitEvent(payload) {
    try {
        if (!payload || typeof payload !== 'object') return false;
        const fields = VLOG_EVENT_FIELDS[payload.event];
        if (!fields) return false;
        if (payload.event === 'cta_click' || payload.event === 'info_cta_click') _vlCtaSeen = true;
        const p = {};
        for (let i = 0; i < fields.length; i++) if (payload[fields[i]] !== undefined) p[fields[i]] = payload[fields[i]];
        if (_vlExtra && _vlExtra.e === payload.event) _vlCopyExtra(p, payload.event, _vlExtra.p);
        return _vlPushEvent(payload.event, p);
    } catch (e) { return false; }
}

function _vlCopyExtra(p, name, extra) {
    const keys = VLOG_EXTRA_FIELDS[name] || [];
    if (!extra) return;
    for (let i = 0; i < keys.length; i++) if (extra[keys[i]] !== undefined) p[keys[i]] = extra[keys[i]];
}

// r36: run a dataLayer push whose visit-log copy also carries `extra` (allowlisted keys only). `extra` itself never
// reaches the dataLayer. The push always runs, whatever happens here.
function pushWithVisitExtra(name, extra, pushFn) {
    _vlExtra = { e: name, p: extra };
    try { pushFn(); } finally { _vlExtra = null; }
}

// r36: record an interaction in the visit log and nowhere else.
function recordVisitOnly(name, params, extra) {
    try {
        const fields = VLOG_EVENT_FIELDS[name];
        if (!fields) return false;
        const p = {};
        for (let i = 0; i < fields.length; i++) if (params && params[fields[i]] !== undefined) p[fields[i]] = params[fields[i]];
        _vlCopyExtra(p, name, extra);
        return _vlPushEvent(name, p);
    } catch (e) { return false; }
}

// Link kind for the visit log's own click listener. Pure; exported for the harness.
//   tel: -> phone_click {}            mailto: -> email_click {}
//   another host -> outbound_click { domain }    a file -> file_click { ext }    anything else -> null
function vlClassifyLink(href, ownHost) {
    try {
        const h = String(href || '').trim();
        if (!h) return null;
        const low = h.toLowerCase();
        if (low.indexOf('tel:') === 0) return { e: 'phone_click', p: null };
        if (low.indexOf('mailto:') === 0) return { e: 'email_click', p: null };
        if (low.indexOf('javascript:') === 0 || low.charAt(0) === '#') return null;
        const u = new URL(h, 'https://' + (ownHost || 'www.scienceworkshealth.com') + '/');
        const host = u.hostname.toLowerCase();
        if (!VLOG_HOSTS[host] && (u.protocol === 'https:' || u.protocol === 'http:')) {
            const d = vlSafeStr(host, 80);
            return d ? { e: 'outbound_click', p: { domain: d } } : null;
        }
        const m = u.pathname.match(VLOG_FILE_RE);
        if (m) return { e: 'file_click', p: { ext: m[1].toLowerCase() } };
        return null;
    } catch (e) { return null; }
}

// r36: the path of a link to ANOTHER page of our own site, else null (another host, a file, tel / mailto, a hash or
// query change on the page itself, or a path our path format does not accept). Pure; exported for the harness.
function vlOwnLinkPath(href, pageUrl) {
    try {
        const h = String(href || '').trim();
        if (!h || h.charAt(0) === '#') return null;
        const base = new URL(pageUrl || 'https://www.scienceworkshealth.com/');
        const u = new URL(h, base);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
        if (!VLOG_HOSTS[u.hostname.toLowerCase()] || VLOG_FILE_RE.test(u.pathname)) return null;
        const norm = function (p) { return p.toLowerCase().replace(/\/+$/, '') || '/'; };
        const to = norm(u.pathname);
        return (to === norm(base.pathname)) ? null : _vlPath(to);
    } catch (e) { return null; }
}

// r36: registered LAST among the document click listeners (initVisitLinkClicks), so _vlCtaSeen already says whether
// this same click was recorded as a CTA click.
function _vlOnOwnLink(ev) {
    try {
        if (_vlCtaSeen) return;
        const a = ev && ev.target && ev.target.closest ? ev.target.closest('a') : null;
        if (!a) return;
        const to = vlOwnLinkPath(a.getAttribute('href'), (window.location && window.location.href) || '');
        if (!to) return;
        const place = (typeof getLinkPlace === 'function') ? (getLinkPlace(a) || {}) : {};
        _vlPushEvent('internal_link_click', { target_path: to, position_percent: place.position_percent,
                                              in_article: place.in_article, in_text: place.in_text });
    } catch (e) { /* never crash the page */ }
}

// Called at the END of every bootstrap run; wires once.
function initVisitLinkClicks() {
    try {
        if (typeof document === 'undefined' || !document.addEventListener || window.__sw_vlog_links) return;
        window.__sw_vlog_links = true;
        document.addEventListener('click', _vlOnOwnLink, true);
    } catch (e) { /* never throw into bootstrap */ }
}

function _vlOnClick(ev) {
    _vlCtaSeen = false;   // first document click listener: a new click starts here
    try {
        const a = ev && ev.target && ev.target.closest ? ev.target.closest('a') : null;
        if (!a) return;
        const k = vlClassifyLink(a.getAttribute('href'), (window.location && window.location.hostname) || '');
        if (k) _vlPushEvent(k.e, k.p);
    } catch (e) { /* never crash the page */ }
}

// Calendly's embed posts { event: 'calendly.<name>', payload: {...} } to the page. Only the name is used.
function _vlOnMessage(ev) {
    try {
        if (!ev || typeof ev.origin !== 'string') return;
        if (!/^https:\/\/([a-z0-9-]+\.)*calendly\.com$/i.test(ev.origin)) return;
        const d = ev.data;
        const name = (d && typeof d === 'object') ? VLOG_CALENDLY_EVENTS[d.event] : null;
        if (name) _vlPushEvent(name, null);
    } catch (e) { /* never crash the page */ }
}

// Called from the bootstrap on every page (initial load and each SPA navigation), after initEntry().
//   - on a session's FIRST page, keeps how the session started (referrer domain, campaign tags);
//   - snapshots CTA on-screen totals so this page reports only its own time;
//   - wires the click and Calendly listeners once per page load.
function initVisitLog(referrer, utm) {
    try {
        if (typeof window === 'undefined') return;
        const sess = (typeof getCurrentSessionContext === 'function') ? (getCurrentSessionContext() || {}) : {};
        if (sess.session_id && sess.session_page_count === 1) {
            const prev = readJSON('session', VLOG_SS_SRC, null);
            if (!prev || prev.sid !== sess.session_id) {
                const u = (utm && typeof utm === 'object') ? utm : {};
                writeJSON('session', VLOG_SS_SRC, {
                    sid: sess.session_id,
                    ref_domain: vlSafeStr((typeof getReferrerDomain === 'function') ? getReferrerDomain(referrer || '') : '', 80),
                    utm_source: vlSafeStr(u.utm_source, 80), utm_medium: vlSafeStr(u.utm_medium, 80),
                    utm_campaign: vlSafeStr(u.utm_campaign, 80)
                });
            }
        }
        if (typeof WeakMap !== 'undefined' && typeof getCtaViewTotals === 'function') {
            _vlCtaBase = new WeakMap();
            const tot = getCtaViewTotals(Date.now()) || [];
            for (let i = 0; i < tot.length; i++) if (tot[i] && tot[i].el) _vlCtaBase.set(tot[i].el, tot[i].ms || 0);
        }
        if (!window.__sw_vlog_listeners) {
            window.__sw_vlog_listeners = true;
            if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', _vlOnClick, true);
            if (window.addEventListener) window.addEventListener('message', _vlOnMessage);
        }
    } catch (e) { /* never throw into bootstrap */ }
}

// This page's CTA on-screen time, minus what each CTA had already accrued when the page started.
function _vlCtaViews() {
    const out = [];
    try {
        if (typeof getCtaViewTotals !== 'function') return out;
        const tot = getCtaViewTotals(Date.now()) || [];
        for (let i = 0; i < tot.length && out.length < VLOG_MAX_CTA_VIEWS; i++) {
            const c = tot[i];
            if (!c) continue;
            const base = (_vlCtaBase && c.el && _vlCtaBase.has(c.el)) ? _vlCtaBase.get(c.el) : 0;
            const ms = Math.round((c.ms || 0) - base);
            if (!(ms > 0)) continue;
            out.push({ label: vlSafeStr(c.label, 60), location: vlSafeStr(c.location, 20),
                       in_article: c.in_article === true, ms: ms });
        }
    } catch (e) {}
    return out;
}

function _vlSections(e, reading) {
    const more = (reading && Array.isArray(reading.more)) ? reading.more : [];
    const rows = (reading && reading.rows) || {};
    const arr = (Array.isArray(e.sections) ? e.sections : []).concat(more);   // the old rows first: their order is their rank
    if (!arr.length) return null;
    const entered = _vlNum(e.entered_ts_ms);
    const out = [];
    for (let i = 0; i < arr.length && out.length < VLOG_MAX_SECTIONS; i++) {
        const s = arr[i];
        if (!s || typeof s !== 'object') continue;
        const key = vlSafeStr(s.key, 80);
        if (!key) continue;
        const r = { key: key, label: vlSafeStr(s.label, 80),
                    engaged_ms: _vlInt(s.engaged_dwell_ms, 0, 86400000),
                    max_pct: _vlInt(s.max_visible_pct, 0, 100),
                    entered: _vlInt(s.entered_count, 0, 10000),
                    first_seen_ms: (entered != null && _vlNum(s.first_seen_ts) != null) ? _vlInt(s.first_seen_ts - entered, 0, 86400000) : null };
        if (s.heading) r.heading = vlSafeStr(s.heading, 80);
        if (s.treat) r.treat = vlSafeStr(s.treat, 40);
        if (s.clin) r.clin = vlSafeStr(s.clin, 40);
        if (s.cond) r.cond = vlSafeStr(s.cond, 120);   // r37: conditions the heading names (sw-sections-map)
        const own = rows.hasOwnProperty(s.key) ? rows[s.key] : [s.read_ms, s.pos, s.lvl];
        const rd = _vlInt(own[0], 0, 86400000), pos = _vlInt(own[1], 0, 1000), lvl = _vlInt(own[2], 0, 6);
        if (rd !== null) r.read_ms = rd;
        if (pos !== null) { r.pos = pos; r.lvl = lvl; }
        out.push(r);
    }
    return out.length ? out : null;
}

function _vlSectionMeta(e, reading) {
    const m = e.section_meta, rd = reading || {};
    if (!m || typeof m !== 'object') return null;
    const entered = _vlNum(e.entered_ts_ms);
    const tabs = [], jumps = [];
    if (Array.isArray(m.tabs)) {
        for (let i = 0; i < m.tabs.length && tabs.length < VLOG_MAX_TABS; i++) {
            const t = m.tabs[i];
            if (!t || typeof t !== 'object') continue;
            tabs.push({ key: vlSafeStr(t.key, 80), group: vlSafeStr(String(t.group), 40), idx: _vlInt(t.idx, 0, 100),
                        text: vlSafeStr(t.tab, 40), engaged_ms: _vlInt(t.engaged_dwell_ms, 0, 86400000) });
        }
    }
    if (Array.isArray(m.jumps)) {
        for (let i = 0; i < m.jumps.length && jumps.length < VLOG_MAX_JUMPS; i++) {
            const j = m.jumps[i];
            if (!j || typeof j !== 'object') continue;
            jumps.push({ to: vlSafeStr(j.to, 40),
                         t: (entered != null && _vlNum(j.ts) != null) ? _vlInt(j.ts - entered, 0, 86400000) : null });
        }
    }
    return { attributed_ms: _vlInt(m.attributed_ms, 0, 86400000), unattributed_ms: _vlInt(m.unattributed_ms, 0, 86400000),
             read_ms: _vlInt(rd.read_ms, 0, 86400000), seen: _vlInt(rd.seen, 0, 1000), heads: _vlInt(rd.heads, 0, 1000),
             tabs: tabs.length ? tabs : null, jumps: jumps.length ? jumps : null };
}

function _vlSlim(e, events, ctaViews, reading) {
    const sc = e.scroll;
    const r = {
        seq:              e.seq,
        session_id:       (typeof e.session_id === 'string') ? e.session_id : '',
        session_number:   _vlNum(e.session_number),
        path:             (typeof e.path === 'string') ? e.path : '',
        page_type:        (typeof e.page_type === 'string') ? e.page_type : '',
        tax_ctx:          (typeof e.tax_ctx === 'string') ? e.tax_ctx : '',
        entered_ts_ms:    _vlNum(e.entered_ts_ms),
        exited_ts_ms:     _vlNum(e.exited_ts_ms),
        elapsed_ms:       _vlNum(e.elapsed_ms),
        engaged_dwell_ms: _vlNum(e.engaged_dwell_ms),
        scroll_max_pct:   (sc && typeof sc === 'object') ? _vlNum(sc.max_pct) : null,
        revisit_index:    _vlNum(e.revisit_index),
        is_high_intent:   e.is_high_intent === true
    };
    const secs = _vlSections(e, reading);
    if (secs) r.sections = secs;
    const meta = _vlSectionMeta(e, reading);
    if (meta) r.section_meta = meta;
    if (events && events.length) r.events = events;
    if (ctaViews && ctaViews.length) r.cta_views = ctaViews;
    return r;
}

// The current session, from storage only. null fields mean "not known" (for example a session that began before v2).
function _vlSession() {
    try {
        const s = (typeof getCurrentSessionContext === 'function') ? (getCurrentSessionContext() || {}) : {};
        if (!s.session_id) return null;
        const src = readJSON('session', VLOG_SS_SRC, null);
        const own = (src && src.sid === s.session_id) ? src : null;
        const ft = (typeof getAllFirstTouchAttrs === 'function') ? (getAllFirstTouchAttrs() || {}) : {};
        let tz = null;
        try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
        return {
            session_id:     _vlId(s.session_id),
            session_number: _vlInt(s.session_number, 1, 100000),
            started_ts_ms:  _vlNum(s.session_start_ts_ms),
            entry_method:   vlSafeStr(s.entry_method, 40),
            entry_page:     _vlPath(s.entry_page),
            is_new_user:    s.is_new_user === true,
            ref_domain:     own ? own.ref_domain : null,
            utm_source:     own ? own.utm_source : null,
            utm_medium:     own ? own.utm_medium : null,
            utm_campaign:   own ? own.utm_campaign : null,
            src_known:      !!own,
            tz:             (typeof tz === 'string' && VLOG_TZ_RE.test(tz)) ? tz : null,
            device_class:   vlSafeStr(ft.first_device_class, 20),
            ft: {
                traffic_source:   vlSafeStr(ft.first_traffic_source, 40),
                utm_source:       vlSafeStr(ft.first_utm_source, 80),
                utm_medium:       vlSafeStr(ft.first_utm_medium, 80),
                utm_campaign:     vlSafeStr(ft.first_utm_campaign, 80),
                landing_page:     _vlPath(ft.first_landing_page),
                referrer_domain:  vlSafeStr(ft.first_referrer_domain, 80),
                blog_post_viewed: vlSafeStr(ft.first_blog_post_viewed, 120),
                service_viewed:   vlSafeStr(ft.first_service_viewed, 80),
                clinician_viewed: vlSafeStr(ft.first_clinician_viewed, 80)
            }
        };
    } catch (e) { return null; }
}

// Pure: choose what to send. Exported for the harness. own: this page's entry in the log (default: the newest one).
//   returns { entries: [...original entries], hwm: newHighWaterMark } or null
function pickVisitLogBatch(log, hwm, own) {
    if (!Array.isArray(log) || !log.length) return null;
    let maxSeq = -1;
    for (let i = 0; i < log.length; i++) {
        const e = log[i];
        if (e && typeof e.seq === 'number' && e.seq > maxSeq) maxSeq = e.seq;
    }
    if (typeof hwm !== 'number' || !isFinite(hwm) || hwm > maxSeq) hwm = -1;  // ring was reset
    const backlog = [];
    for (let i = 0; i < log.length; i++) {
        const e = log[i];
        if (!e || typeof e.seq !== 'number' || e.exited_ts_ms == null) continue;
        if (e.seq > hwm) backlog.push(e);
    }
    backlog.sort(function (a, b) { return a.seq - b.seq; });
    const batch = backlog.slice(0, VLOG_BATCH_CAP);
    let newHwm = hwm;
    for (let i = 0; i < batch.length; i++) if (batch[i].seq > newHwm) newHwm = batch[i].seq;
    const mine = (own === undefined) ? log[log.length - 1] : own;
    if (mine && typeof mine.seq === 'number' && mine.exited_ts_ms != null && batch.indexOf(mine) === -1) {
        batch.push(mine);   // re-send the page just left (updated dwell); hwm not advanced past the backlog
    }
    if (!batch.length) return null;
    return { entries: batch, hwm: newHwm };
}

// Pure: fit slimmed entries into the byte budget. Exported for the harness.
//   slims: slimmed entries in send order; ownSeq: the page being left (never dropped); hwm / oldHwm: from the pick.
//   Drops backlog entries from the highest seq down (they go on a later exit), then trims that page's
//   detail (events, CTA views, tabs and jumps, then sections). The high-water mark is lowered so it never covers
//   an entry that was dropped. Returns { body, entries, hwm, dropped, trimmed } or null if even a bare entry
//   cannot fit.
function vlFitBatch(head, slims, ownSeq, hwm, oldHwm, budget) {
    budget = budget || VLOG_BUDGET_BYTES;
    const keep = slims.slice();
    const dropped = [];
    let trimmed = 0;
    function body() { return JSON.stringify(Object.assign({}, head, { entries: keep })); }
    let b = body();
    while (_vlBytes(b) > budget) {
        let idx = -1;
        for (let i = keep.length - 1; i >= 0; i--) if (keep[i].seq !== ownSeq) { idx = i; break; }
        if (idx >= 0) { dropped.push(keep[idx].seq); keep.splice(idx, 1); b = body(); continue; }
        const L = keep.length ? keep[keep.length - 1] : null;
        if (!L) return null;
        if (L.events)               { delete L.events; }
        else if (L.cta_views)       { delete L.cta_views; }
        else if (L.section_meta)    { delete L.section_meta; }
        else if (L.sections)        { delete L.sections; }
        else return null;
        trimmed++;
        b = body();
    }
    if (!keep.length) return null;
    let newHwm = hwm;
    if (dropped.length) {
        let minDropped = Infinity;
        for (let i = 0; i < dropped.length; i++) if (dropped[i] < minDropped) minDropped = dropped[i];
        newHwm = Math.max(oldHwm, Math.min(hwm, minDropped - 1));
    }
    return { body: b, entries: keep, hwm: newHwm, dropped: dropped.length, trimmed: trimmed };
}

// Drop stored events (or reading times) of pages that will never be sent again (seq <= hwm, other than this page and the newest one).
function _vlPrune(key, hwm, ownSeq, latestSeq) {
    try {
        const store = readJSON('local', key, null);
        if (!store || typeof store !== 'object') return;
        let changed = false;
        for (const k in store) {
            if (!store.hasOwnProperty(k)) continue;
            const s = parseInt(k, 10);
            if (!(s > hwm) && s !== ownSeq && s !== latestSeq) { delete store[k]; changed = true; }
        }
        if (changed) writeJSON('local', key, store);
    } catch (e) {}
}

// Called from the bootstrap footer right after finalizeEntry(). Never throws.
function flushVisitLog() {
    try {
        if (!_vlAllowed()) return false;
        if (_vlSent >= VLOG_PAGE_CAP) return false;
        const uid = safeGetLocal('sw_uid', null);
        if (!uid || !VLOG_UID_RE.test(uid)) return false;
        const log = readJSON('local', VLOG_LS_LOG, []);
        let hwm = readJSON('local', VLOG_LS_HWM, -1);
        const own = _vlOwnEntry(log);
        _vlKeepReading(own);
        const pick = pickVisitLogBatch(log, hwm, own);
        if (!pick) return false;
        if (typeof hwm !== 'number' || !isFinite(hwm)) hwm = -1;
        // Skip entries already sent from this page unless their exit time moved by >= 1 s:
        // pagehide fires a few ms after visibilitychange->hidden and re-finalizes the entry.
        const fresh = [];
        for (let i = 0; i < pick.entries.length; i++) {
            const e = pick.entries[i];
            const prev = _vlSentExit[e.seq];
            if (prev == null || Math.abs(e.exited_ts_ms - prev) >= VLOG_RESEND_MS) fresh.push(e);
        }
        if (!fresh.length) return false;
        const ownSeq = own ? own.seq : null;
        const evStore = readJSON('local', VLOG_LS_EV, {}) || {};
        const rdStore = readJSON('local', VLOG_LS_READ, {}) || {};
        const views = _vlCtaViews();
        const slims = fresh.map(function (e) {
            const evs = (_vlOwnEv && _vlOwnEv.seq === e.seq) ? _vlOwnEv.list
                      : Array.isArray(evStore[String(e.seq)]) ? evStore[String(e.seq)] : null;
            return _vlSlim(e, evs, (e.seq === ownSeq) ? views : null, _vlReadingOf(e, rdStore));
        });
        const head = { v: VLOG_SCHEMA, sw_uid: uid, sent_ts_ms: Date.now() };
        const sess = _vlSession();
        if (sess) head.session = sess;
        const fit = vlFitBatch(head, slims, ownSeq, pick.hwm, (hwm > pick.hwm ? -1 : hwm), VLOG_BUDGET_BYTES);
        if (!fit) return false;
        const blob = new Blob([fit.body], { type: 'text/plain;charset=UTF-8' });
        const queued = window.navigator.sendBeacon(VLOG_URL, blob);
        if (!queued) return false;          // browser refused (queue full): retry on the next exit
        for (let i = 0; i < fit.entries.length; i++) _vlSentExit[fit.entries[i].seq] = fit.entries[i].exited_ts_ms;
        _vlSent++;
        writeJSON('local', VLOG_LS_HWM, fit.hwm);
        const newest = log[log.length - 1];
        _vlPrune(VLOG_LS_EV, fit.hwm, ownSeq, newest && newest.seq);
        _vlPrune(VLOG_LS_READ, fit.hwm, ownSeq, newest && newest.seq);
        return true;
    } catch (e) { return false; }
}

    // ====== sw-post-tagging ======
// ============================================================================
// sw-post-tagging.js — Heuristic blog-post classifier
// ============================================================================
// Maps a blog-post URL slug (and optional title) to its primary_topic_cluster
// value. Rules are evaluated top-to-bottom; first match wins. Designed to be
// cheap to extend — add a new rule to the table rather than restructuring
// the function.
//
// Invoked by view_blog_post events to score topic clusters in the scoring
// engine, and by the form_submit enrichment to tag generate_lead events
// with the originating blog post's cluster.
//
// Unmatched posts default to 'unassigned'. A monthly review of unassigned
// posts lets us add rules as content expands.
// ============================================================================

// Rules: array of { pattern: RegExp, cluster: string, requires?: RegExp }
// - `pattern` matches against (slug + ' ' + title).toLowerCase()
// - `requires`, if present, must also match (used for compound conditions)
// - First rule to match wins
const RULES = [
    // OCD-specific (ERP, ROCD, etc.) — match before generic OCD
    { pattern: /\b(erp|i-?cbt|ocd-treatment|exposure-response|r-?ocd|relationship-?ocd)\b/i, cluster: 'ocd' },

    // Perimenopause + neurodivergence overlap — more specific than either alone
    { pattern: /\b(perimenopause|menopause)\b/i, requires: /\b(adhd|autism|autistic|neurodivergen|asd)\b/i, cluster: 'perimenopause_neurodivergence' },
    { pattern: /\b(peri-?\w*-?adhd|hormones-?neurodivergent)\b/i, cluster: 'perimenopause_neurodivergence' },

    // Health psychology — women's health umbrella (no neurodivergence overlap)
    { pattern: /\b(menopause|perimenopause|pregnancy|postpartum|hormones|reproductive|womens-?health|pcos|menstrual|pmdd|premenstrual)\b/i, cluster: 'health_psychology' },

    // Twice-exceptional (2e) — high ability co-occurring with a neurodivergent or
    // learning profile. MUST precede the ND rules below: 2e content names a
    // co-occurring condition by definition, so behind them a 2e post is swallowed by
    // whichever condition it happens to mention. /post/twice-exceptional-adults
    // classified to 'adhd' on exactly that path before this rule existed.
    { pattern: /\b(twice-?exceptional|2e|gifted)\b/i, cluster: 'twice_exceptional' },

    // AuDHD — co-occurring ADHD + autism
    { pattern: /\b(audhd|adhd-?(and-?)?autism|co-?occurring-?adhd)\b/i, cluster: 'audhd' },

    // ADHD-only
    { pattern: /\badhd\b/i, cluster: 'adhd' },

    // Autism-only
    { pattern: /\b(autism|autistic|asd|aspergers?)\b/i, cluster: 'autism' },

    // OCD (general)
    { pattern: /\bocd\b/i, cluster: 'ocd' },

    // Anxiety
    { pattern: /\b(anxiety|gad|panic|phobia)\b/i, cluster: 'anxiety' },

    // Depression
    { pattern: /\b(depression|mood|dysthymia)\b/i, cluster: 'depression' },

    // Trauma / PTSD
    { pattern: /\b(trauma|ptsd|emdr|cpt)\b/i, cluster: 'trauma_ptsd' },

    // Insomnia / sleep
    { pattern: /\b(insomnia|sleep|cbt-?i)\b/i, cluster: 'insomnia_sleep' },

    // Chronic illness / pain
    { pattern: /\b(chronic-?(illness|pain)|fibromyalgia|long-?covid|cbt-?cp)\b/i, cluster: 'chronic_illness' },

    // Substance use
    { pattern: /\b(substance-?use|addiction|motivational-?interviewing)\b/i, cluster: 'substance_use' },

    // Couples / relationships (no ROCD overlap — that hit earlier)
    { pattern: /\b(couples?|relationship|gottman)\b/i, cluster: 'couples_relationship_issues' },

    // Family / parenting
    { pattern: /\b(parenting|family-?therapy|pmt|parent-?management)\b/i, cluster: 'family_parenting_dynamics' },

    // Executive function
    { pattern: /\b(executive-?function|ef-?coaching|time-?management|working-?memory)\b/i, cluster: 'executive_function' },

    // Screener interpretation
    { pattern: /\b(screener|asrs|aq-?10|docs|abo|gad-?7|phq-?9|esq-?r)\b/i, cluster: 'screener_interpretation' }
];

// ----- Main classifier ----------------------------------------------------
// Returns one of the 19 cluster values (including 'unassigned' fallback).
// OQ-W5 2026-08-21: +twice_exceptional; pmdd/premenstrual -> health_psychology;
// y-bocs -> docs (blog v6.9 screener rename, previously library-side only).
// Mirror of scienceworks-blog references/cluster-cta-library.md CLASSIFIER RULES.
// If you change either, change both, then run scripts/check_classifier_sync.py.
function classifyPost(slug, title) {
    const haystack = ((slug || '') + ' ' + (title || '')).toLowerCase();
    if (!haystack.trim()) return 'unassigned';

    for (const rule of RULES) {
        if (rule.pattern.test(haystack)) {
            if (rule.requires && !rule.requires.test(haystack)) continue;
            return rule.cluster;
        }
    }
    return 'unassigned';
}

// ----- Funnel-stage classifier --------------------------------------------
// Rough heuristic for post_funnel_stage based on title/slug markers.
// Returns: awareness | consideration | decision
function classifyFunnelStage(slug, title) {
    const haystack = ((slug || '') + ' ' + (title || '')).toLowerCase();

    // Decision-stage markers: cost, how-to-book, what-to-expect
    if (/\b(cost|price|insurance|how-?to-?book|what-?to-?expect|first-?appointment|how-?long|intake)\b/i.test(haystack)) {
        return 'decision';
    }
    // Consideration-stage markers: comparisons, "types of," treatment guides
    if (/\b(vs\b|comparison|types-?of|treatment-?(guide|options)|choosing|best-?\w+-?for)\b/i.test(haystack)) {
        return 'consideration';
    }
    // Everything else is awareness
    return 'awareness';
}

// ----- Post category classifier (loose — mirrors Wix blog categories) ----
// Returns a short string label, used for post_category dimension when Wix
// metadata isn't available. Real category comes from the Wix blog API on
// /post/ pages; this is a fallback.
function classifyPostCategory(slug, title) {
    const cluster = classifyPost(slug, title);
    // Cluster → category mapping (categories are broader buckets)
    const map = {
        ocd: 'ocd',
        adhd: 'adhd',
        autism: 'autism',
        audhd: 'adhd_autism',
        twice_exceptional: 'twice_exceptional',
        anxiety: 'anxiety_depression',
        depression: 'anxiety_depression',
        trauma_ptsd: 'trauma',
        insomnia_sleep: 'sleep',
        chronic_illness: 'chronic_illness',
        substance_use: 'addiction',
        couples_relationship_issues: 'relationships',
        family_parenting_dynamics: 'parenting',
        executive_function: 'executive_function',
        health_psychology: 'womens_health',
        perimenopause_neurodivergence: 'womens_neurodivergence',
        screener_interpretation: 'assessments',
        professional_audience: 'for_clinicians',
        unassigned: 'general'
    };
    return map[cluster] || 'general';
}

// ============================================================================
// extractBlogContext — DOM-scrape the current blog post for view_blog_post
// dimensions. Called by masterPage.js on /post/<slug> pages, the result is
// merged into __sw_context BEFORE the sw_page_context push so view_blog_post
// (and any later cta_click / outbound_click on the same post) read populated
// values via DLVs.
//
// What's reliable (always present in static HTML, server-rendered by Wix):
//   - og:title / article:author / article:published_time / article:modified_time
//   - schema.org BlogPosting JSON-LD (headline / author.name / datePublished / dateModified)
//   - data-hook="time-to-read" element text ("X min read")
//   - data-hook="post-title" text
//
// What's NOT reliable on DOMContentLoaded (Wix loads via React after hydration):
//   - post category — fall back to classifyPostCategory(slug, title)
//   - post tags — try meta article:tag; otherwise leave blank
//   - exact word count — derive from reading_time × 200 (Wix's own divisor)
//   - reviewed_by — scan body text for "Reviewed by: <name>" pattern; fall back
//     to "Dr. Kiesa Kelly" (canonical ScienceWorks reviewer)
//
// Returns a flat object suitable for Object.assign-merge into __sw_context.
// Never throws — every read is wrapped to fail soft to '' or 0.
// ============================================================================
function extractBlogContext(pathname) {
    if (typeof document === 'undefined' || typeof window === 'undefined') return {};

    const out = {
        post_slug:                   '',
        post_title:                  '',
        post_category:               '',
        post_author:                 '',
        post_tags:                   '',
        post_word_count:             0,
        post_reading_time_minutes:   0,
        post_publish_date:           '',
        post_days_since_publish:     0,
        post_update_date:            '',
        post_reviewed_by:            '',
        post_topic_cluster:          'unassigned',
        post_funnel_stage:           'awareness'
    };

    // ----- post_slug — last path segment of /post/<slug> ---------------------
    try {
        const path = (pathname || (window.location && window.location.pathname) || '').toLowerCase().replace(/\/$/, '');
        const m = path.match(/^\/post\/([^\/?#]+)/);
        if (m) out.post_slug = m[1];
    } catch (e) { /* leave blank */ }

    // ----- post_title — og:title meta first, then h1, then document.title ---
    try {
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && ogTitle.content) out.post_title = ogTitle.content.trim();
        if (!out.post_title) {
            const h1 = document.querySelector('h1, [data-hook="post-title"]');
            if (h1 && h1.textContent) out.post_title = h1.textContent.trim();
        }
        if (!out.post_title && document.title) {
            out.post_title = document.title.replace(/\s*[|\-–]\s*ScienceWorks.*$/i, '').trim();
        }
    } catch (e) { /* leave blank */ }

    // ----- post_author — article:author meta, then JSON-LD author.name ------
    try {
        const aMeta = document.querySelector('meta[property="article:author"], meta[name="author"]');
        if (aMeta && aMeta.content) out.post_author = aMeta.content.trim();
        if (!out.post_author) {
            const ldBlocks = document.querySelectorAll('script[type="application/ld+json"]');
            for (let i = 0; i < ldBlocks.length; i++) {
                try {
                    const data = JSON.parse(ldBlocks[i].textContent || '{}');
                    const blog = (Array.isArray(data) ? data : [data]).find(function (d) { return d && (d['@type'] === 'BlogPosting' || d['@type'] === 'Article'); });
                    if (blog && blog.author) {
                        out.post_author = (typeof blog.author === 'string') ? blog.author : (blog.author.name || '');
                        if (out.post_author) break;
                    }
                } catch (err) { /* skip malformed block */ }
            }
        }
    } catch (e) { /* leave blank */ }

    // ----- post_publish_date / post_update_date — meta tags (ISO 8601) ------
    try {
        const pubMeta = document.querySelector('meta[property="article:published_time"]');
        if (pubMeta && pubMeta.content) out.post_publish_date = pubMeta.content;
        const modMeta = document.querySelector('meta[property="article:modified_time"]');
        if (modMeta && modMeta.content) out.post_update_date = modMeta.content;
    } catch (e) { /* leave blank */ }

    // ----- post_days_since_publish — derive from post_publish_date ----------
    try {
        if (out.post_publish_date) {
            const ms = Date.now() - new Date(out.post_publish_date).getTime();
            if (isFinite(ms) && ms >= 0) out.post_days_since_publish = Math.floor(ms / 86400000);
        }
    } catch (e) { /* leave 0 */ }

    // ----- post_reading_time_minutes — data-hook="time-to-read" "X min read" -
    try {
        const ttr = document.querySelector('[data-hook="time-to-read"]');
        if (ttr && ttr.textContent) {
            const m = ttr.textContent.match(/(\d+)\s*min/i);
            if (m) out.post_reading_time_minutes = parseInt(m[1], 10) || 0;
        }
    } catch (e) { /* leave 0 */ }

    // ----- post_word_count — derive from reading_time × 200 (Wix's divisor) -
    if (out.post_reading_time_minutes > 0) {
        out.post_word_count = out.post_reading_time_minutes * 200;
    }

    // ----- post_tags — meta[property="article:tag"] (multiple) --------------
    try {
        const tagMetas = document.querySelectorAll('meta[property="article:tag"]');
        const tags = [];
        for (let i = 0; i < tagMetas.length; i++) {
            const v = (tagMetas[i].content || '').trim();
            if (v) tags.push(v.toLowerCase().replace(/\s+/g, '_'));
        }
        out.post_tags = tags.join(',');
    } catch (e) { /* leave blank */ }

    // ----- post_reviewed_by — scan body for "Reviewed by: <name>" -----------
    // Standard ScienceWorks blog template puts "Reviewed by: Dr. Kiesa Kelly"
    // (or other reviewer) in a header line near the top of every post.
    // Tightened pattern (Phase 2c.x rev 11): the prior `{2,60}` greedy capture
    // ran past the end of the name into the next paragraph because Wix's
    // textContent has no newline between header and body. Match a name shape
    // (Dr.? + 1-3 capitalized words) and stop before the next sentence-start
    // pattern (whitespace then a capital-followed-by-lowercase that's not
    // part of the name).
    try {
        const body = document.body && document.body.textContent || '';
        const m = body.match(/Reviewed by:\s*((?:Dr\.\s)?[A-Z][a-z]+(?:[\s-][A-Z][a-z]+){0,2}(?:,\s[A-Z][a-zA-Z]+)?)/);
        if (m) {
            out.post_reviewed_by = m[1].trim();
        } else if (out.post_author) {
            // Fallback: ScienceWorks posts are always reviewed by Dr. Kelly.
            out.post_reviewed_by = 'Dr. Kiesa Kelly';
        }
    } catch (e) { /* leave blank */ }

    // ----- post_topic_cluster + post_funnel_stage — existing classifiers ----
    try {
        out.post_topic_cluster = classifyPost(out.post_slug, out.post_title);
        out.post_funnel_stage  = classifyFunnelStage(out.post_slug, out.post_title);
    } catch (e) { /* keep defaults */ }

    // ----- post_category — classifier fallback (Wix loads real category async) -
    try {
        out.post_category = classifyPostCategory(out.post_slug, out.post_title);
    } catch (e) { /* leave blank */ }

    return out;
}

    // ====== sw-scoring ======
// ============================================================================
// sw-scoring.js — 60-day exponential-decay scoring engine
// ============================================================================
// Maintains three user-scoped "score ledgers" that let us infer a user's
// primary interest from behavior without asking them. Each ledger holds a
// map of { cluster_name: { score: number, last_ts_ms: number } }.
//
//   topic_scores      — keyed by primary_topic_cluster (18 clusters)
//   service_scores    — keyed by service_interest (15 interests)
//   modality_scores   — keyed by modality (19 modalities)
//
// Every time a user engages with a blog post, service page, clinician page,
// assessment, etc., the relevant cluster's score ticks up. Scores decay
// exponentially with a 60-day half-life, so recent behavior dominates.
//
// At read time, `getWinner(ledgerKey)` returns the top-scoring cluster
// (or 'unassigned') along with a normalized confidence (0-1) and an
// event-count gate. The GA4 user-properties populated from this engine are:
//
//   primary_topic_cluster      + topic_confidence      (threshold 0.40, ≥3 events)
//   primary_service_interest   + service_confidence    (threshold 0.40, ≥3 events)
//   primary_modality           + modality_confidence   (threshold 0.40, ≥3 events)
//
// Until those thresholds are met, the user-property is 'unassigned'.
// ============================================================================

// ----- Decay parameters ---------------------------------------------------
const HALF_LIFE_MS = 60 * 24 * 60 * 60 * 1000;  // 60 days in ms
const DECAY_LAMBDA = Math.LN2 / HALF_LIFE_MS;   // ln(2) / half_life
const SCORE_CAP    = 1000;                      // per-cluster ceiling
const SCORE_FLOOR  = 0.5;                       // below this, cluster is dropped
const CONFIDENCE_THRESHOLD = 0.40;              // winner must exceed this
const MIN_EVENT_COUNT      = 3;                 // winner needs at least this many events in ledger

// ----- Storage keys (localStorage — persist across sessions) --------------
const LS_LEDGER_KEYS = {
    topic:    'sw_scores_topic',
    service:  'sw_scores_service',
    modality: 'sw_scores_modality'
};

// Per-ledger event counters (for the ≥3 gate). Incremented on every
// updateScore call regardless of decay.
const LS_EVENT_COUNT_KEYS = {
    topic:    'sw_evcount_topic',
    service:  'sw_evcount_service',
    modality: 'sw_evcount_modality'
};

// ----- Score mutation -----------------------------------------------------
// Adds `points` to cluster `clusterName` in ledger `ledgerKey` ('topic'|
// 'service'|'modality'). Applies decay to the existing score first so the
// addition reflects time-aware weight. Writes back immediately.
function updateScore(ledgerKey, clusterName, points) {
    if (!clusterName || !LS_LEDGER_KEYS[ledgerKey]) return;
    const pts = Number(points) || 0;
    if (pts === 0) return;

    const now = Date.now();
    const ledger = readJSON('local', LS_LEDGER_KEYS[ledgerKey], {}) || {};

    // Decay the target cluster's existing score (if any)
    const existing = ledger[clusterName];
    let nextScore;
    if (existing && typeof existing.score === 'number' && typeof existing.last_ts_ms === 'number') {
        const elapsed = Math.max(0, now - existing.last_ts_ms);
        const decayed = existing.score * Math.exp(-DECAY_LAMBDA * elapsed);
        nextScore = Math.min(SCORE_CAP, decayed + pts);
    } else {
        nextScore = Math.min(SCORE_CAP, pts);
    }

    ledger[clusterName] = { score: nextScore, last_ts_ms: now };

    writeJSON('local', LS_LEDGER_KEYS[ledgerKey], ledger);

    // Bump the event counter (used by the ≥3 gate in getWinner)
    const countKey = LS_EVENT_COUNT_KEYS[ledgerKey];
    const prevCount = parseInt(safeGetLocal(countKey, '0'), 10) || 0;
    safeSetLocal(countKey, String(prevCount + 1));
}

// ----- Decay-on-read helpers ----------------------------------------------
// Returns a fresh ledger with every cluster's score decayed to `now`. Does
// NOT write back — this is a snapshot for the getWinner calculation. Callers
// who want to persist decayed state should write the returned value back.
function decayLedger(ledger, now) {
    const out = {};
    for (const k in ledger) {
        if (!Object.prototype.hasOwnProperty.call(ledger, k)) continue;
        const entry = ledger[k];
        if (!entry || typeof entry.score !== 'number') continue;
        const last = typeof entry.last_ts_ms === 'number' ? entry.last_ts_ms : now;
        const elapsed = Math.max(0, now - last);
        const decayed = entry.score * Math.exp(-DECAY_LAMBDA * elapsed);
        if (decayed >= SCORE_FLOOR) {
            out[k] = { score: decayed, last_ts_ms: last };
        }
        // else: dropped — below floor after decay
    }
    return out;
}

// ----- Winner calculation -------------------------------------------------
// Returns { winner, confidence, total_events, eligible } where:
//   winner       : top-scoring cluster name, or 'unassigned' if gate fails
//   confidence   : winner_score / sum_of_all_scores (0..1), or 0 if no scores
//   total_events : cumulative events ever pushed to this ledger
//   eligible     : true iff confidence >= 0.40 AND total_events >= 3
//
// If !eligible, winner is forced to 'unassigned' so we don't broadcast a
// premature classification.
function getWinner(ledgerKey) {
    const fallback = { winner: 'unassigned', confidence: 0, total_events: 0, eligible: false };
    if (!LS_LEDGER_KEYS[ledgerKey]) return fallback;

    const now = Date.now();
    const raw = readJSON('local', LS_LEDGER_KEYS[ledgerKey], {}) || {};
    const decayed = decayLedger(raw, now);
    const totalEvents = parseInt(safeGetLocal(LS_EVENT_COUNT_KEYS[ledgerKey], '0'), 10) || 0;

    let topName = null;
    let topScore = 0;
    let sumScore = 0;
    for (const k in decayed) {
        if (!Object.prototype.hasOwnProperty.call(decayed, k)) continue;
        const s = decayed[k].score;
        sumScore += s;
        if (s > topScore) { topScore = s; topName = k; }
    }

    if (!topName || sumScore <= 0) return Object.assign({}, fallback, { total_events: totalEvents });

    const confidence = topScore / sumScore;
    const eligible = (confidence >= CONFIDENCE_THRESHOLD) && (totalEvents >= MIN_EVENT_COUNT);

    return {
        winner: eligible ? topName : 'unassigned',
        confidence: Math.round(confidence * 1000) / 1000,  // 3-decimal precision
        total_events: totalEvents,
        eligible
    };
}

// ----- Bulk snapshot for dataLayer push -----------------------------------
// Returns the 6 user-properties derived from all three ledgers. Called by
// masterPage.js on every page load when assembling the __sw_context envelope.
function getAllUserProperties() {
    const topic    = getWinner('topic');
    const service  = getWinner('service');
    const modality = getWinner('modality');

    return {
        primary_topic_cluster:    topic.winner,
        topic_confidence:         topic.confidence,
        primary_service_interest: service.winner,
        service_confidence:       service.confidence,
        primary_modality:         modality.winner,
        modality_confidence:      modality.confidence
    };
}

// ----- Counting helpers (assessments_count, modalities_count) -------------
// Tally helpers for user-scoped counts that aren't derived from the scoring
// ledgers directly (assessments completed, distinct modalities seen, etc.).
// Stored under their own keys so scoring decay doesn't touch them.

const LS_COUNT_KEYS = {
    assessments_count: 'sw_count_assessments',
    modalities_count:  'sw_count_modalities_distinct',
    services_count:    'sw_count_services_viewed_distinct',
    blog_posts_count:  'sw_count_blog_posts_viewed_distinct'
};

// Generic increment — use for assessments_count (just a total)
function incrementCount(key) {
    const ls = LS_COUNT_KEYS[key];
    if (!ls) return 0;
    const prev = parseInt(safeGetLocal(ls, '0'), 10) || 0;
    const next = prev + 1;
    safeSetLocal(ls, String(next));
    return next;
}

// Distinct-value set — use for modalities_count / services_count / blog_posts_count
// Stored as JSON array of seen values; count = array length.
function addDistinct(key, value) {
    if (!value) return 0;
    const ls = LS_COUNT_KEYS[key];
    if (!ls) return 0;
    const seen = readJSON('local', ls, []) || [];
    if (!Array.isArray(seen)) return 0;
    if (seen.indexOf(value) === -1) {
        seen.push(value);
        writeJSON('local', ls, seen);
    }
    return seen.length;
}

function getCount(key) {
    const ls = LS_COUNT_KEYS[key];
    if (!ls) return 0;
    // Distinct-value sets store an array; totals store a number-as-string.
    // Try JSON first — if it parses to an array, return length.
    const raw = safeGetLocal(ls, null);
    if (raw == null) return 0;
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.length;
    } catch (e) { /* not JSON — fall through */ }
    return parseInt(raw, 10) || 0;
}

// ----- Getter for masterPage.js context envelope --------------------------
function getAllCounts() {
    return {
        assessments_count: getCount('assessments_count'),
        modalities_count:  getCount('modalities_count'),
        services_count:    getCount('services_count'),
        blog_posts_count:  getCount('blog_posts_count')
    };
}

    // ====== sw-uid ======
// ============================================================================
// sw-uid.js — Stable first-party visitor identifier (sw_uid)
// ============================================================================
// STATUS: Build Wave 1 implementation (BW1-D / WS-D D5). Fleshes out the W0-6
//         scaffold stub. OFFLINE build — wired into the bundle at Gate B1.
//
// PURPOSE
// -------
// sw_uid is the durable, write-once, first-party identifier that joins a
// returning visitor's anonymous tracking activity to a LeadProfile after the
// identity bridge ("capture-and-POST") fires on /confirmation. It is the join
// key carried in the GA4 stream (PII-free) AND POSTed alongside the captured
// profile to the first-party ingest endpoint.
//
// INVARIANTS (held by this implementation):
//   1. WRITE-ONCE. Once `sw_uid` exists in localStorage it is NEVER
//      overwritten — even across sessions, tabs, or bundle re-pins. A new
//      uid is minted ONLY when the key is absent. (See getOrCreateSwUid.)
//   2. NAMESPACED VALUE. Value shape is `u_` + a UUID, e.g.
//      `u_3f9a1c2e-7b40-4d11-9e2a-8c6f0b1d4e55`. The `u_` prefix marks it as
//      a user (visitor) id, distinct from session ids (`s_...`).
//   3. CRYPTO PRIMARY, FALLBACK SECONDARY. crypto.randomUUID() when
//      available; otherwise an RFC-4122-v4-shaped Math.random() fallback
//      (NOT cryptographically strong, but collision-safe enough for a
//      visitor id; mirrors the entropy posture sw-session.js already uses).
//   4. STORAGE-SAFE. localStorage access can throw (private mode, quota,
//      disabled). All reads/writes go through try/catch and degrade to an
//      in-memory uid for the page's lifetime rather than throwing.
//   5. RACE-SAFE BEFORE THE FIRST FORM. getOrCreateSwUid() is synchronous,
//      idempotent, and memoised in-page, so any module (sw-forms, the
//      breadcrumb writer, the GA4 push) can call it in any init order and
//      get the SAME value. The first call on a first-ever pageview mints +
//      persists; every later call returns the cached value. (See §RACE below.)
//
// §RACE — cross-tab first-load reconciliation
//   localStorage has no atomic compare-and-set, so two tabs opened
//   simultaneously on a first-ever visit can each read `null` and mint a
//   different uid. To minimise fragmentation we (a) RE-CHECK storage is still
//   empty immediately before writing, and (b) after writing, RE-READ and
//   ADOPT whatever value actually landed in storage. Callers therefore
//   converge on a single stored value within the function. Residual: a tab
//   that finished getOrCreateSwUid() and cached its value in-memory BEFORE a
//   second tab overwrote storage keeps its in-memory value for that page's
//   life (next pageview self-heals from storage). This is a documented,
//   bounded limitation — the only true fix is a server-issued id (adds a
//   cookie/consent surface, deferred to WS-F). Same boundary WS-D §2.2.4 names.
//
// PRIVACY / COMPLIANCE
//   sw_uid is an OPAQUE RANDOM TOKEN. It contains no PII, is not derived from
//   any identifier, and is not linkable to a person without Store B access
//   (WS-F Checkpoint 4 / WS-D §2.2.3). It is `ga4_allowed:true` — it rides GA4
//   as a pseudonymous user-scoped dimension (see D6). This module MUST NOT
//   read, capture, or store any PII. PII capture lives in sw-forms.js.
//
// STORAGE HELPERS — DELIBERATE SELF-CONTAINMENT (flag for HQ integration)
//   sw-tracking.js exports safeGetLocal/safeSetLocal (L144-158). This module
//   defines its OWN byte-identical internal guards instead of importing them.
//   Rationale (a deliberate deviation from "reuse the shared helper", surfaced
//   per CLAUDE.md rule 5): sw_uid is the lowest-level identity primitive and
//   must be resolvable with NO cross-module init-order dependency — invariant
//   5 (race-safe before the first form) is stronger if this module cannot be
//   broken by sw-tracking.js loading later. At bundle-compile time HQ may wire
//   _lsGet/_lsSet to the shared helpers if init order is guaranteed; the
//   behaviour is identical. Documented, not hidden.
// ============================================================================

const SW_UID_LS_KEY = 'sw_uid';
const SW_UID_PREFIX  = 'u_';

// In-memory fallback / memo. Lives for the page's lifetime only. Serves both
// INVARIANT 4 (degrade when storage throws) and INVARIANT 5 (memoise so
// repeated calls across modules return the same value in-page). See §RACE.
let __sw_uid_memory = null;

// ----- Internal storage guards (mirror sw-tracking.js L144-158) -----------
// Self-contained on purpose — see header "STORAGE HELPERS".

function _lsGet(key, fallback) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return fallback;
        const v = window.localStorage.getItem(key);
        return v == null ? fallback : v;
    } catch (e) { return fallback; }
}

function _lsSet(key, value) {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return false;
        window.localStorage.setItem(key, value);
        return true;
    } catch (e) { return false; }
}

// ----- Internal helpers ---------------------------------------------------

// _uuidv4Fallback() -> string  (RFC-4122 v4 shape, Math.random()-based)
// NOT cryptographically strong. Collision space is still 122 random bits, so
// negligible collision risk for a visitor id. Mirrors sw-session.js's posture
// of using Math.random() entropy when crypto is unavailable.
function _uuidv4Fallback() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : ((r & 0x3) | 0x8);
        return v.toString(16);
    });
}

// _newUuid() -> string  (UUID, no prefix)
// crypto.randomUUID() primary; Math.random() v4-shaped fallback.
function _newUuid() {
    try {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
            return crypto.randomUUID();
        }
    } catch (e) { /* fall through to the Math.random fallback */ }
    return _uuidv4Fallback();
}

// _isValidUid(v) -> boolean
// Shape guard: `u_` prefix + a non-empty remainder. Used to reject a
// corrupt/empty stored value (treat as "absent" -> re-mint).
function _isValidUid(v) {
    return typeof v === 'string'
        && v.length > SW_UID_PREFIX.length
        && v.slice(0, SW_UID_PREFIX.length) === SW_UID_PREFIX;
}

// ----- Public API ---------------------------------------------------------

// getOrCreateSwUid() -> string
// Returns the existing write-once sw_uid from localStorage, or mints + persists
// a new one on first call. Idempotent within and across sessions. Never throws.
function getOrCreateSwUid() {
    // 0. In-page memo (INVARIANT 5). Same value to every caller this page,
    //    even if localStorage is unavailable (INVARIANT 4).
    if (__sw_uid_memory) return __sw_uid_memory;

    // 1. WRITE-ONCE read. A valid stored value is returned UNCHANGED.
    const existing = _lsGet(SW_UID_LS_KEY, null);
    if (_isValidUid(existing)) {
        __sw_uid_memory = existing;
        return existing;
    }

    // 2. Mint a candidate.
    let uid = SW_UID_PREFIX + _newUuid();

    // 3. RACE re-check (see §RACE): another tab may have written between our
    //    read (step 1) and now. If so, adopt theirs — do not overwrite.
    const recheck = _lsGet(SW_UID_LS_KEY, null);
    if (_isValidUid(recheck)) {
        __sw_uid_memory = recheck;
        return recheck;
    }

    // 4. Persist (guarded). On failure we keep the in-memory uid (INVARIANT 4).
    _lsSet(SW_UID_LS_KEY, uid);

    // 5. Adopt-what-landed: re-read and take whatever is actually in storage,
    //    so a concurrent writer that beat us by microseconds wins for everyone.
    const landed = _lsGet(SW_UID_LS_KEY, null);
    if (_isValidUid(landed)) uid = landed;

    // 6. Memoise + return.
    __sw_uid_memory = uid;
    return uid;
}

// peekSwUid() -> string|null
// Non-minting read. Returns the current sw_uid if one exists (in-memory memo
// or storage), else null. Use where you must NOT create an id as a side effect
// (e.g. a pure analytics read that should not mint on a bot/first hit).
function peekSwUid() {
    if (__sw_uid_memory) return __sw_uid_memory;
    const v = _lsGet(SW_UID_LS_KEY, null);
    return _isValidUid(v) ? v : null;
}

// __resetSwUidMemoForTest() — test-only. Clears the in-page memo so a test can
// simulate a fresh page load against a mocked localStorage. NOT used in prod.
function __resetSwUidMemoForTest() {
    __sw_uid_memory = null;
}

    // ====== sw-propensity ======
// ============================================================================
// sw-propensity.js — Glass-box lead-propensity scorer  (BW1-C / WS-C C5)
// ============================================================================
// Build Wave 1 implementation. Replaces the W0-6 stub.
//
// PURPOSE
// -------
// Given an assembled lead profile (the v1.0 §11 object the bridge POSTs),
// compute a transparent propensity score in [0,100] + the top contributing
// signals. "Glass-box" = every point traces to one named feature rule; the
// returned `top_signals` IS the explanation (no hidden layer). Auditable, as a
// YMYL behavioral-health practice requires.
//
// CONTRACT (G5 / FROZEN schema §10.3, §11.3/§11.4) — return shape:
//   {
//     score:       Number,   // 0-100 integer
//     band:        String,   // 'low' | 'medium' | 'high'  (NOT cold/warm/hot)
//     top_signals: [ { signal:String, points:Number, label:String }, ... ],
//     method:      'heuristic',
//     version:     String
//   }
//
// PURITY: no DOM, no storage, no network, NO dataLayer/sw_push (WS-C C7 — every
//   WS-C output is ga4_allowed:false; this module RETURNS an object the at-submit
//   assembler reads, it never pushes). Deterministic for a given (profile,config).
//
// PII: name/email/raw message are NEVER read. Only non-identifying derived
//   features (confidences, counts, categoricals, timestamps) feed the score, and
//   top_signals carries human-readable labels only — never PII values.
//
// FEATURE SET F1-F8 — the shared WS-C <-> WS-G contract (see FEATURE-CONTRACT.md
//   and config/propensity-weights.json). DEFAULT_CONFIG below mirrors that JSON
//   verbatim so the module runs standalone in Velo (no JSON import); the test
//   harness asserts parity between this constant and the JSON file.
// ============================================================================

const SW_PROPENSITY_VERSION = '1.0.0';

// ----- DEFAULT_CONFIG — mirrors config/propensity-weights.json (keep in sync;
//       parity asserted in tests/test_bw1c.mjs). STARTER weights: judgment
//       calls, NOT fit to outcomes (no leakage). -----------------------------
const DEFAULT_CONFIG = {
    weights: {
        F1_topic_confidence:    0.18,
        F2_service_confidence:  0.12,
        F3_modality_confidence: 0.08,
        F4_engagement_breadth:  0.12,
        F5_journey_length:      0.12,
        F6_high_intent_views:   0.20,
        F7_urgency_compression: 0.08,
        F8_submit_context:      0.10
    },
    norm: {
        F4_breadth_cap: 8,
        F5_session_cap: 4,
        F5_page_cap: 8,
        F6_high_intent_cap: 4,
        F7_urgency_window_hours: 72,
        F8_attribution_quality: {
            submit_click_attribution: 1.0,
            submit_click_stale: 0.6,
            confirmation_page_fallback: 0.3,
            _default: 0.3
        },
        F8_form_type_factor: {
            inquiry: 1.0, clinician_contact: 1.0, consult: 1.0,
            newsletter: 0.2, careers: 0.1, other: 0.5, _default: 0.5
        }
    },
    bands: { low_max_exclusive: 34, medium_max_exclusive: 67 },
    top_signals: { min: 3, max: 5 }
};

// Human-readable labels for each feature (for top_signals.label).
const FEATURE_LABELS = {
    F1_topic_confidence:    'Clear topic of interest',
    F2_service_confidence:  'Clear service interest',
    F3_modality_confidence: 'Clear treatment-approach interest',
    F4_engagement_breadth:  'Explored multiple pages/services',
    F5_journey_length:      'Returning, multi-page visitor',
    F6_high_intent_views:   'Decision-stage behavior (contact / clinician / screener)',
    F7_urgency_compression: 'Moved quickly from first visit to inquiry',
    F8_submit_context:      'Strong, well-attributed inquiry'
};

// ----- numeric helpers ----------------------------------------------------
function clamp01(x) { const n = Number(x); if (!isFinite(n)) return 0; return n < 0 ? 0 : (n > 1 ? 1 : n); }
function num(x) { const n = Number(x); return isFinite(n) ? n : 0; }
function nonEmpty(s) { return typeof s === 'string' && s.trim().length > 0; }

// Confidence fields carry 'unassigned' winners with confidence 0; treat any
// non-finite / unassigned as 0.
function confOf(profile, winnerKey, confKey) {
    const w = profile[winnerKey];
    if (!w || w === 'unassigned') return 0;
    return clamp01(profile[confKey]);
}

// ----- F1..F8 feature extractors (each returns a normalized [0,1]) ---------
// All read the FROZEN §11 storage names off the assembled profile object.

function f1(profile)        { return confOf(profile, 'primaryTopicCluster', 'topicConfidence'); }
function f2(profile)        { return confOf(profile, 'primaryServiceInterest', 'serviceConfidence'); }
function f3(profile)        { return confOf(profile, 'primaryModality', 'modalityConfidence'); }

function f4(profile, cfg) {
    const breadth = num(profile.distinctServicesCount) + num(profile.distinctBlogsCount)
                  + num(profile.distinctModalitiesCount) + num(profile.assessmentsCount);
    return clamp01(breadth / cfg.norm.F4_breadth_cap);
}

function f5(profile, cfg) {
    const sessTerm = clamp01((num(profile.sessionNumber) - 1) / Math.max(1, (cfg.norm.F5_session_cap - 1)));
    const pageTerm = clamp01(num(profile.sessionPageCount) / cfg.norm.F5_page_cap);
    return clamp01(0.5 * sessTerm + 0.5 * pageTerm);
}

function f6(profile, cfg) {
    const inquiryTypes = { inquiry: 1, clinician_contact: 1, consult: 1 };
    let count = 0;
    if (inquiryTypes[profile.formType] || profile.pageAtSubmit === '/contact') count += 1; // viewed_contact
    if (nonEmpty(profile.serviceAtSubmit))   count += 1; // service_context
    if (nonEmpty(profile.clinicianAtSubmit)) count += 1; // clinician_context
    if (num(profile.assessmentsCount) > 0)   count += 1; // assessment_engaged
    if (nonEmpty(profile.leadSourceInfoTopic)) count += 1; // info_lead
    return clamp01(count / cfg.norm.F6_high_intent_cap);
}

function f7(profile, cfg) {
    const ms = num(profile.timeToConvertMs);
    if (ms <= 0) return 0; // neutral when unknown (Phase-1 crude proxy)
    const hours = ms / 3600000;
    return clamp01(1 - (hours / cfg.norm.F7_urgency_window_hours));
}

function f8(profile, cfg) {
    const aq = cfg.norm.F8_attribution_quality;
    const ff = cfg.norm.F8_form_type_factor;
    const attr = (profile.attributionSourceQuality in aq) ? aq[profile.attributionSourceQuality] : aq._default;
    const form = (profile.formType in ff) ? ff[profile.formType] : ff._default;
    return clamp01(attr * form);
}

// ----- band derivation ----------------------------------------------------
function bandFor(score, cfg) {
    if (score < cfg.bands.low_max_exclusive) return 'low';
    if (score < cfg.bands.medium_max_exclusive) return 'medium';
    return 'high';
}

// ----- Public API ---------------------------------------------------------
// extractFeatures(profile, config) -> { F1..F8 } normalized [0,1].
// Exposed so WS-G's at-submit feature_snapshot captures the SAME vector the
// score was computed from (G3/G4 — no drift, no re-derivation).
function extractFeatures(profile, config) {
    const cfg = config || DEFAULT_CONFIG;
    const p = profile || {};
    return {
        F1_topic_confidence:    f1(p),
        F2_service_confidence:  f2(p),
        F3_modality_confidence: f3(p),
        F4_engagement_breadth:  f4(p, cfg),
        F5_journey_length:      f5(p, cfg),
        F6_high_intent_views:   f6(p, cfg),
        F7_urgency_compression: f7(p, cfg),
        F8_submit_context:      f8(p, cfg)
    };
}

// computePropensity(profile, config) -> G5 output object.
// Pure: no DOM/storage/network/dataLayer. Deterministic.
function computePropensity(profile, config) {
    const cfg = config || DEFAULT_CONFIG;
    const feats = extractFeatures(profile, cfg);

    // points contribution per feature = 100 * norm * weight (Σweights == 1).
    const contributions = [];
    let scoreFloat = 0;
    for (const key in cfg.weights) {
        if (!Object.prototype.hasOwnProperty.call(cfg.weights, key)) continue;
        const w = cfg.weights[key];
        const norm = clamp01(feats[key]);
        const pts = 100 * norm * w;
        scoreFloat += pts;
        contributions.push({
            signal: key,
            points: Math.round(pts),
            label: FEATURE_LABELS[key] || key
        });
    }

    const score = Math.max(0, Math.min(100, Math.round(scoreFloat)));
    const band = bandFor(score, cfg);

    // top_signals: highest points first, drop zero-point features, cap at max.
    const top_signals = contributions
        .filter(function (c) { return c.points > 0; })
        .sort(function (a, b) { return b.points - a.points; })
        .slice(0, cfg.top_signals.max);

    return {
        score: score,
        band: band,
        top_signals: top_signals,
        method: 'heuristic',
        version: SW_PROPENSITY_VERSION
    };
}

    // ====== feature-snapshot ======
// ============================================================================
// feature-snapshot.js — at-submit immutable feature snapshot  (BW1-C / WS-G G3)
// ============================================================================
// The training-row CLOSER. Heuristic features live in localStorage and keep
// changing as the person browses; for training we need the feature values AS
// THEY WERE at the moment of submit, frozen. The identity bridge (BW1-A) calls
// buildFeatureSnapshot(profile) at submit and writes the result to the FLAT,
// immutable `featureSnapshot` field on the LeadProfiles item (FROZEN schema
// §11.3). Later it joins to the outcome label (by submissionId) to form one
// (features, label) training row. WITHOUT this snapshot, the score is computed
// but never recoverable as training data — a silent, permanent loss (WS-G §3.A).
//
// CONTRACT (FROZEN schema §10.4 / §11.3 `featureSnapshot`):
//   object (immutable) = F1..Fn + score + version + ts.
//
// LEAKAGE (WS-G L1/L2/L4):
//   - L1: only at-submit-known features are captured; nothing post-submit.
//   - L2: `features` holds the RAW normalized vector; the Phase-5 model trains
//         on `features`, NOT on `propensity.score` (kept for benchmarking only).
//   - L4: this is written at submit, BEFORE any outcome field can mutate it;
//         the snapshot is Object.freeze'd here and stored on an immutable item.
//
// PII (WS-C C7): the snapshot contains ONLY non-identifying derived features —
//   confidences, counts, categoricals, a numeric urgency proxy. NEVER a name,
//   email, phone, or message. (computePropensity already enforces this; this
//   builder adds no PII.)  No dataLayer/sw_push — returns an object the bridge
//   assembler reads.
// ============================================================================

const FEATURE_SNAPSHOT_VERSION = '1.0.0';

// buildFeatureSnapshot(profile, config) -> frozen snapshot object.
// Pure: no DOM/storage/network. `nowMs` injectable for deterministic tests.
function buildFeatureSnapshot(profile, config, nowMs) {
    var cfg = config || DEFAULT_CONFIG;
    var features = extractFeatures(profile, cfg);   // normalized [0,1] vector — the training inputs (L2)
    var propensity = computePropensity(profile, cfg); // composite score/band/top_signals — benchmark only

    var ts = (typeof nowMs === 'number') ? nowMs : Date.now();

    var snapshot = {
        snapshot_version: FEATURE_SNAPSHOT_VERSION,
        propensity_version: propensity.version || SW_PROPENSITY_VERSION,
        method: propensity.method,         // 'heuristic'
        ts: ts,                            // submit-time ms (immutability anchor)
        features: features,                // F1..F8 normalized — model trains on THIS (L2)
        score: propensity.score,           // benchmark only, NOT a model input
        band: propensity.band
    };

    // Freeze so an accidental post-submit mutation throws in strict mode /
    // is silently ignored otherwise — mechanical L4 guard.
    if (Object.freeze) {
        Object.freeze(snapshot.features);
        Object.freeze(snapshot);
    }
    return snapshot;
}

// listSnapshotFeatureNames() -> ['F1_topic_confidence', ...]
// Exposed for WS-G's export-merge so the training-row column order is stable.
function listSnapshotFeatureNames() {
    return Object.keys(extractFeatures({}, DEFAULT_CONFIG));
}

    // ====== sw-scoring-feed ======
// ============================================================================
// sw-scoring-feed.js — C2-parent: wire the DORMANT scoring write-path
// ============================================================================
// BW1-C / WS-C C2-parent.  Build Wave 1.
//
// THE PROBLEM (W0-1 confirmed DORMANT): sw-scoring.js DEFINES updateScore /
// incrementCount / addDistinct but NOTHING in the deployed bundle ever calls
// them, so sw_scores_topic/service/modality + sw_evcount_* + the distinct-count
// keys are fed by nothing -> getWinner() returns 'unassigned' for everyone and
// primaryTopicCluster/primaryServiceInterest/primaryModality (+ confidences)
// are null for every lead. This module adds the CALL-SITES that feed the
// ledgers at the page-classification point.
//
// RULE 5 (clone, do NOT re-derive): this module does NOT re-implement decay,
// caps, the >=3-event gate, or any scoring math. It IMPORTS and CALLS the REAL
// primitives from sw-scoring.js verbatim. The decay-then-add semantics already
// give the "recent behavior dominates" property — no change needed. The only
// new logic here is the mapping (classification -> which ledger/key/points) +
// a once-per-device guard for the assessments TOTAL counter.
//
// PII: ledgers store classification SLUGS only (topic/service/modality tokens,
// assessment names, blog slugs). NEVER a name/email/message. (WS-C C7.)
//
// IDEMPOTENCE: fires ONCE per page bootstrap (masterPage $w.onReady /
// bundle bootstrapTracking runs once per page load). The score feeds are
// decay-then-add (repeat genuine engagement SHOULD accumulate — that is the
// engine's intent, gated by MIN_EVENT_COUNT + the confidence ratio). The only
// counter that must not double-fire on revisits is the assessments TOTAL, which
// is guarded to fire once per distinct assessment per device.
// ============================================================================

const SW_SCORING_FEED_VERSION = '1.0.0';

// ----- DEFAULT_FEED_CONFIG — mirrors config/scoring-feed-weights.json (keep in
//       sync; parity asserted in tests/test_bw1c.mjs). STARTER points: judgment
//       calls. The 60-day half-life + caps + gates live in sw-scoring.js. ------
const DEFAULT_FEED_CONFIG = {
    topic_points:   { assessment_page: 12, condition_hub: 10, blog_post: 6 },
    service_points: { service_page: 10 },
    modality_points:{ service_page: 8 },
    condition_hub_topic_map: {
        condition_hub_ocd:      'ocd',
        condition_hub_trauma:   'trauma_ptsd',
        condition_hub_insomnia: 'insomnia_sleep'
    }
};

// localStorage guard key for the once-per-distinct assessments TOTAL.
const LS_SEEN_ASSESSMENTS = 'sw_seen_assessments';

// membership helpers — never feed a ledger a key outside its canonical vocab,
// and never feed the 'unassigned'/empty sentinel.
function inVocab(value, vocab) {
    return typeof value === 'string' && value && value !== 'unassigned' && vocab.indexOf(value) !== -1;
}

// ----- PURE core: classification -> ledger-feed instructions ----------------
// `sig` = the raw classification available at the call-site:
//   { pageType, serviceAttrs, assessmentAttrs, blogAttrs }
//   (serviceAttrs/assessmentAttrs/blogAttrs are the matched taxonomy rows, or {}).
// Returns an array of instruction objects. PURE — no storage, deterministic,
// directly unit-testable. `vocab`/`cfg` are injectable (default to the imported
// canonical lists / DEFAULT_FEED_CONFIG) so the mapping can be tested in
// isolation.
function buildLedgerFeeds(sig, cfg, vocab) {
    const c = cfg || DEFAULT_FEED_CONFIG;
    const V = vocab || { TOPIC_CLUSTERS: TOPIC_CLUSTERS, SERVICE_INTERESTS: SERVICE_INTERESTS, MODALITIES: MODALITIES };
    const s = (sig && sig.serviceAttrs)    || {};
    const a = (sig && sig.assessmentAttrs) || {};
    const b = (sig && sig.blogAttrs)       || {};
    const out = [];

    // -- TOPIC ledger ------------------------------------------------------
    // Assessment page (screener engagement = strongest topic tell).
    if (inVocab(a.assessment_category, V.TOPIC_CLUSTERS)) {
        out.push({ op: 'updateScore', ledger: 'topic', key: a.assessment_category,
                   points: c.topic_points.assessment_page, source: 'assessment_page' });
    }
    // Condition-hub service page (explicit, minimal crosswalk).
    var hubTopic = c.condition_hub_topic_map[s.service_variant];
    if (inVocab(hubTopic, V.TOPIC_CLUSTERS)) {
        out.push({ op: 'updateScore', ledger: 'topic', key: hubTopic,
                   points: c.topic_points.condition_hub, source: 'condition_hub' });
    }
    // Blog post.
    if (inVocab(b.post_topic_cluster, V.TOPIC_CLUSTERS)) {
        out.push({ op: 'updateScore', ledger: 'topic', key: b.post_topic_cluster,
                   points: c.topic_points.blog_post, source: 'blog_post' });
    }

    // -- SERVICE ledger (service pages, via rolls_up_to) -------------------
    if (inVocab(s.rolls_up_to, V.SERVICE_INTERESTS)) {
        out.push({ op: 'updateScore', ledger: 'service', key: s.rolls_up_to,
                   points: c.service_points.service_page, source: 'service_page' });
    }

    // -- MODALITY ledger (service pages, via service_modality) -------------
    if (inVocab(s.service_modality, V.MODALITIES)) {
        out.push({ op: 'updateScore', ledger: 'modality', key: s.service_modality,
                   points: c.modality_points.service_page, source: 'service_page' });
    }

    // -- DISTINCT counts (naturally idempotent via addDistinct dedup) ------
    if (s.service_name) {
        out.push({ op: 'addDistinct', countKey: 'services_count', value: s.service_name });
    }
    if (typeof s.service_modality === 'string' && s.service_modality && s.service_modality !== 'unassigned') {
        out.push({ op: 'addDistinct', countKey: 'modalities_count', value: s.service_modality });
    }
    if (b.post_slug) {
        out.push({ op: 'addDistinct', countKey: 'blog_posts_count', value: b.post_slug });
    }

    // -- ASSESSMENTS total (incrementCount, guarded once-per-distinct) -----
    // The engine treats assessments_count as a running total via incrementCount.
    // A bare page view of /y-bocs would inflate it on every revisit, so we only
    // increment the first time each distinct assessment is seen on this device.
    if (a.assessment_name) {
        out.push({ op: 'incrementCountOnce', countKey: 'assessments_count',
                   guardKey: LS_SEEN_ASSESSMENTS, value: a.assessment_name });
    }

    return out;
}

// ----- once-per-distinct guard (uses the REAL readJSON/writeJSON) ----------
// Returns true the first time `value` is seen under `guardKey`, false after.
// Injectable storage for tests.
function markSeenOnce(guardKey, value, storage) {
    var rj = (storage && storage.readJSON) || readJSON;
    var wj = (storage && storage.writeJSON) || writeJSON;
    var seen = rj('local', guardKey, []) || [];
    if (!Array.isArray(seen)) seen = [];
    if (seen.indexOf(value) !== -1) return false;
    seen.push(value);
    wj('local', guardKey, seen);
    return true;
}

// ----- APPLY: dispatch instructions to the REAL primitives -----------------
// Call this ONCE per page bootstrap, at the page-classification point, BEFORE
// getAllUserProperties()/getAllCounts() are read (so the current page is
// reflected in this page's envelope). `prims`/`storage` are injectable for
// tests; in production they default to the real imported primitives.
function applyLedgerFeeds(sig, cfg, prims, storage) {
    var P = prims || { updateScore: updateScore, incrementCount: incrementCount, addDistinct: addDistinct };
    var feeds = buildLedgerFeeds(sig, cfg);
    var applied = 0;
    for (var i = 0; i < feeds.length; i++) {
        var f = feeds[i];
        try {
            if (f.op === 'updateScore') {
                P.updateScore(f.ledger, f.key, f.points); applied++;
            } else if (f.op === 'addDistinct') {
                P.addDistinct(f.countKey, f.value); applied++;
            } else if (f.op === 'incrementCountOnce') {
                if (markSeenOnce(f.guardKey, f.value, storage)) { P.incrementCount(f.countKey); applied++; }
            }
        } catch (e) {
            // Tracking must never crash the page (mirrors masterPage's try/catch).
            // eslint-disable-next-line no-console
            if (typeof console !== 'undefined') console.warn('[sw] ledger feed failed:', f && f.op, e);
        }
    }
    return applied;
}

// ----- LCI-W1 (Review row 17): credit a treatment only when its card was READ ---
// A service page used to credit ONE fixed modality per visit (/ocd -> erp) although
// it presents seven or more. Now each treatment card that received at least the
// floor of reading time credits its own modality, once per page visit (sw-journey
// marks the entry). Card keys come from SW_TREATMENTS in sw-sections-map.js
// (Kiesa-gated vocabulary). Keys outside MODALITIES (e.g. executive_function_coaching)
// are recorded on the page but credit no ledger.
// SW_TREATMENT_CREDIT_FLOOR_MS is an UNCALIBRATED starting value for Ryan and Kiesa.
const SW_TREATMENT_CREDIT_FLOOR_MS = 5000;

function buildTreatmentCredits(sections, cfg, vocab, floorMs) {
    const c = cfg || DEFAULT_FEED_CONFIG;
    const V = vocab || { MODALITIES: MODALITIES };
    const floor = (typeof floorMs === 'number' && floorMs >= 0) ? floorMs : SW_TREATMENT_CREDIT_FLOOR_MS;
    const read = {};
    for (let i = 0; i < (sections || []).length; i++) {
        const s = sections[i];
        if (!s || !s.treat) continue;
        read[s.treat] = (read[s.treat] || 0) + (Number(s.engaged_dwell_ms) || 0);
    }
    const out = [];
    Object.keys(read).sort().forEach(function (t) {
        if (read[t] < floor || !inVocab(t, V.MODALITIES)) return;
        out.push({ op: 'updateScore', ledger: 'modality', key: t, points: c.modality_points.service_page, source: 'treatment_card_read' });
        out.push({ op: 'addDistinct', countKey: 'modalities_count', value: t });
    });
    return out;
}

// `already` = treatment keys this page visit has already credited. finalizeEntry runs
// on EVERY hide, so a key is credited the first time its reading crosses the floor and
// never again in the same visit (a 2 s tab-away no longer forfeits the later reading).
// Returns { applied, credited } where credited lists the keys newly credited.
function applyTreatmentCredits(sections, cfg, prims, floorMs, already) {
    var P = prims || { updateScore: updateScore, addDistinct: addDistinct };
    var skip = Array.isArray(already) ? already : [];
    var feeds = buildTreatmentCredits(sections, cfg, null, floorMs).filter(function (f) {
        return skip.indexOf(f.op === 'updateScore' ? f.key : f.value) < 0;
    });
    var applied = 0, credited = [];
    for (var i = 0; i < feeds.length; i++) {
        try {
            if (feeds[i].op === 'updateScore') { P.updateScore(feeds[i].ledger, feeds[i].key, feeds[i].points); applied++; credited.push(feeds[i].key); }
            else if (feeds[i].op === 'addDistinct') { P.addDistinct(feeds[i].countKey, feeds[i].value); applied++; }
        } catch (e) {
            if (typeof console !== 'undefined') console.warn('[sw] treatment credit failed:', feeds[i] && feeds[i].op, e);
        }
    }
    return { applied: applied, credited: credited };
}

    // ====== sw-lead-fields ======
// ============================================================================
// sw-lead-fields.js  —  WS-A / A3  Per-form DOM field-selector map  (BW1-A)
// ============================================================================
// STATUS: Build Wave 1 — OFFLINE build + dry-run only. No live deploy.
//
// ROLE
// ----
// At submit-click, read the name / email / phone / message VALUES the visitor
// just typed out of the Wix Forms DOM, per form. Wix Forms is a React widget:
// the submit button is type="button" (no submit event), fields render as
// <input>/<textarea>/<select> inside the `#form-{UUID}` container, and the DOM
// is re-hydrated/re-hashed across renders. So selectors must be RESILIENT:
// type-based primary resolution + label/aria/placeholder/name heuristics +
// per-form overrides + a graceful "field not found" fallback.
//
// SOURCE OF TRUTH: the 18 registered forms in the live bundle's FORM_NAME_BY_ID
// (verified against sw-bootstrap-bundle.js, commit 223c5136, 2026-06-24). The
// W0-2 spike enumerated ~24 Wix Forms submission collections; the 18 below are
// the ones the bundle instruments (registered-UUIDs-only, per resolveFormName).
// Unregistered/auxiliary forms fall through to the heuristic resolver.
//
// LIVE-CONFIRM (build task A1): the exact per-field selectors here are derived
// from the known form *structure* (field counts + labels from FORM_NAME_BY_ID
// comments + the W0-2 form taxonomy), NOT from a live DOM dump of every form.
// A1 must dump each form's DOM (`document.querySelector('#form-{UUID}')`) and
// tighten any `override` whose heuristic guess is ambiguous. The heuristic
// resolver is designed to be correct without overrides for the standard
// Name/Email/Phone/Message shape; overrides exist for the non-standard forms.
//
// PII rule: this module returns typed VALUES (the PII). They go ONLY into the
// transient sw_lead_pending sessionStorage (A4) and then the Store-B POST.
// Never logged; never pushed to GA4.
// ============================================================================

(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.SWLeadFields = factory();
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    // ---- Per-form expectations + override hints ---------------------------
    // `expects` tells the fallback which fields SHOULD exist (so a missing
    // expected field is a real warning, while a missing un-expected field is
    // silent — e.g. a newsletter form has no message/phone).
    // `override` (optional) pins a CSS selector for a field when the heuristic
    // is ambiguous; null/absent = use the heuristic. Fill from A1 live dumps.
    var FORM_FIELD_MAP = {
        // ---- main inquiry forms ----
        // "Schedule a free consultation" — Name / Email / Phone / Message
        contact_main:        { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },
        // 9-field detailed assessment intake — "Get in Touch with Dr. Kelly"
        // (has name/email/phone + a longer "tell us" textarea + extra fields).
        assessment_inquiry:  { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },
        // coaching inquiry — "Get in Touch with Shane for Coaching"
        coaching_inquiry:    { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },

        // ---- service-specific 4-field forms (Name/Email/Phone/"How can we help?") ----
        ocd_inquiry:         { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },
        insomnia_inquiry:    { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },   // r36
        trauma_inquiry:      { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },
        research_inquiry:    { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },

        // ---- "Do you have questions?" Q&A forms ----
        quick_questions:     { expects: { name: true,  email: true,  phone: false, message: true  }, override: {} },
        groups_questions:    { expects: { name: true,  email: true,  phone: false, message: true  }, override: {} },

        // ---- group enrollment ("Select a group below to get started") ----
        groups_signup:       { expects: { name: true,  email: true,  phone: false, message: false }, override: {} },

        // ---- newsletter — single-field email subscribe ----
        research_subscribe:  { expects: { name: false, email: true,  phone: false, message: false }, override: {} },

        // ---- careers application (name/email/phone + cover note; resume upload not captured) ----
        careers:             { expects: { name: true,  email: true,  phone: true,  message: true  }, override: {} },

        // ---- clinician profile forms (one per clinician page; Name/Email/Phone/Message) ----
        clinician_kiesa_kelly:          { expects: { name: true, email: true, phone: true, message: true }, override: {} },
        clinician_laura_travers_heinig: { expects: { name: true, email: true, phone: true, message: true }, override: {} },
        clinician_catherine_cavin:      { expects: { name: true, email: true, phone: true, message: true }, override: {} },
        clinician_kathryn_wood:         { expects: { name: true, email: true, phone: true, message: true }, override: {} },
        clinician_ryan_robertson:       { expects: { name: true, email: true, phone: true, message: true }, override: {} },

        // ---- unknown / unregistered forms — capture whatever resolves ----
        unknown_form:        { expects: { name: false, email: true,  phone: false, message: false }, override: {} }
    };

    // ---- label/aria/placeholder/name matchers -----------------------------
    var RE_EMAIL   = /e-?mail/i;
    var RE_PHONE   = /phone|tel(ephone)?|mobile|cell/i;
    var RE_MESSAGE = /message|how can we help|tell us|comment|question|details|note|inquir/i;
    var RE_NAME    = /\bname\b|full name|your name/i;
    var RE_FIRST   = /first ?name|given/i;
    var RE_LAST    = /last ?name|surname|family/i;

    // Pull the best label-ish text for an input: aria-label, the associated
    // <label for=id>, an ancestor label, placeholder, name, id — in that order.
    function _labelText(el, container) {
        if (!el) return '';
        var bits = [];
        try { bits.push(el.getAttribute && el.getAttribute('aria-label')); } catch (x) {}
        try {
            var id = el.id;
            if (id && container && container.querySelector) {
                var lbl = container.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
                if (lbl) bits.push(lbl.textContent);
            }
        } catch (x) {}
        try {
            var anc = el.closest && el.closest('label');
            if (anc) bits.push(anc.textContent);
        } catch (x) {}
        try { bits.push(el.placeholder); } catch (x) {}
        try { bits.push(el.getAttribute && el.getAttribute('name')); } catch (x) {}
        try { bits.push(el.id); } catch (x) {}
        return bits.filter(Boolean).join(' ').trim();
    }

    function _val(el) {
        if (!el) return null;
        try {
            var v = el.value;
            if (v == null) return null;
            v = String(v).trim();
            return v.length ? v : null;
        } catch (x) { return null; }
    }

    function _all(container, sel) {
        try { return Array.prototype.slice.call(container.querySelectorAll(sel)); }
        catch (x) { return []; }
    }

    // ---- the resolver -----------------------------------------------------
    // resolveLeadFields(container, formName) ->
    //   { name, email, phone, message, _warnings:[...], _resolved:{...} }
    // Pure read of DOM values. Never throws (storage/DOM access guarded).
    function resolveLeadFields(container, formName) {
        var out = { name: null, email: null, phone: null, message: null, _warnings: [], _resolved: {} };
        if (!container || !container.querySelector) {
            out._warnings.push('no_container');
            return out;
        }
        var cfg = FORM_FIELD_MAP[formName] || FORM_FIELD_MAP.unknown_form;
        var ov = (cfg && cfg.override) || {};

        var inputs = _all(container, 'input, textarea, select').filter(function (el) {
            // skip hidden / submit / button / file inputs — never PII text
            var t = (el.type || '').toLowerCase();
            if (t === 'hidden' || t === 'submit' || t === 'button' || t === 'reset' || t === 'file' || t === 'checkbox' || t === 'radio') return false;
            try { if (el.offsetParent === null && el.type !== 'textarea') { /* possibly hidden — still allow, Wix nests */ } } catch (x) {}
            return true;
        });

        // ---- EMAIL: type=email primary; override; label heuristic ----
        var emailEl = _pick(container, ov.email)
                   || inputs.filter(function (el) { return (el.type || '').toLowerCase() === 'email'; })[0]
                   || inputs.filter(function (el) { return RE_EMAIL.test(_labelText(el, container)); })[0]
                   || null;

        // ---- PHONE: type=tel primary; override; label heuristic ----
        var phoneEl = _pick(container, ov.phone)
                   || inputs.filter(function (el) { return (el.type || '').toLowerCase() === 'tel'; })[0]
                   || inputs.filter(function (el) { return RE_PHONE.test(_labelText(el, container)); })[0]
                   || null;

        // ---- MESSAGE: <textarea> primary; override; label heuristic ----
        var msgEl = _pick(container, ov.message)
                 || inputs.filter(function (el) { return (el.tagName || '').toLowerCase() === 'textarea'; })[0]
                 || inputs.filter(function (el) { return RE_MESSAGE.test(_labelText(el, container)); })[0]
                 || null;

        // ---- NAME: label heuristic over remaining text inputs ----
        // Handle split first/last name -> join. Exclude already-claimed els.
        var claimed = [emailEl, phoneEl, msgEl].filter(Boolean);
        function _free(el) { return el && claimed.indexOf(el) === -1; }
        var textish = inputs.filter(function (el) {
            var tag = (el.tagName || '').toLowerCase();
            var t = (el.type || '').toLowerCase();
            return _free(el) && (tag === 'input') && (t === 'text' || t === '' || t === 'search');
        });

        var nameEl = _pick(container, ov.name);
        var firstEl = null, lastEl = null, fullEl = null;
        if (!nameEl) {
            for (var i = 0; i < textish.length; i++) {
                var lt = _labelText(textish[i], container);
                if (!firstEl && RE_FIRST.test(lt)) { firstEl = textish[i]; continue; }
                if (!lastEl  && RE_LAST.test(lt))  { lastEl  = textish[i]; continue; }
                if (!fullEl  && RE_NAME.test(lt))  { fullEl  = textish[i]; }
            }
            if (firstEl || lastEl) {
                var fn = _val(firstEl), ln = _val(lastEl);
                out.name = [fn, ln].filter(Boolean).join(' ') || null;
                out._resolved.name = { mode: 'split', first: !!firstEl, last: !!lastEl };
            } else if (fullEl) {
                nameEl = fullEl;
            } else if (textish.length) {
                // last-resort: the first free text input is most often the name
                nameEl = textish[0];
                out._resolved.name = { mode: 'firstFreeTextFallback' };
            }
        }
        if (nameEl && out.name == null) { out.name = _val(nameEl); out._resolved.name = out._resolved.name || { mode: 'single' }; }

        out.email   = _val(emailEl);
        out.phone   = _val(phoneEl);
        out.message = _val(msgEl);
        out._resolved.email   = emailEl ? _resolvedHow(emailEl, ov.email) : null;
        out._resolved.phone   = phoneEl ? _resolvedHow(phoneEl, ov.phone) : null;
        out._resolved.message = msgEl   ? _resolvedHow(msgEl, ov.message) : null;

        // ---- field-not-found warnings (only for EXPECTED fields) ----
        // Graceful fallback (resolution of SPEC §8 Q3): NEVER block the POST.
        // A missing field => null value + a warning. A4 still POSTs the
        // behavioral profile keyed by sw_uid; profileCompleteness.identity
        // reflects the gap; reconciliation (A7) is best-effort on email.
        var exp = cfg.expects || {};
        if (exp.name    && out.name    == null) out._warnings.push('name_not_found');
        if (exp.email   && out.email   == null) out._warnings.push('email_not_found');
        if (exp.phone   && out.phone   == null) out._warnings.push('phone_not_found');
        if (exp.message && out.message == null) out._warnings.push('message_not_found');

        return out;
    }

    function _pick(container, sel) {
        if (!sel) return null;
        try { return container.querySelector(sel) || null; } catch (x) { return null; }
    }
    function _resolvedHow(el, override) {
        if (override) return { mode: 'override' };
        var tag = (el.tagName || '').toLowerCase();
        var t = (el.type || '').toLowerCase();
        if (t === 'email' || t === 'tel' || tag === 'textarea') return { mode: 'type' };
        return { mode: 'label' };
    }

    return {
        resolveLeadFields: resolveLeadFields,
        FORM_FIELD_MAP: FORM_FIELD_MAP,
        _internal: { labelText: _labelText, RE_EMAIL: RE_EMAIL, RE_PHONE: RE_PHONE, RE_MESSAGE: RE_MESSAGE, RE_NAME: RE_NAME }
    };
});

    // ====== sw-lead-assembler ======
// ============================================================================
// sw-lead-assembler.js  —  WS-A / A5  Profile-assembler  (BW1-A)
// ============================================================================
// STATUS: Build Wave 1 — OFFLINE build + dry-run only. No live deploy, no live
//         data write, no bundle re-pin. Integrates at Gate B1 (HQ).
//
// ROLE
// ----
// Pure-ish function that reads the pseudonymous profile already sitting in
// local/sessionStorage (assembled by the live sw-* bundle) + the transient
// PII captured at submit-click, and emits the canonical Lead Profile object in
// the FROZEN v1.0 storage shape (lead-profile-schema.md §11): camelCase Wix
// storage names at the top level + a single `profileJson` blob for the nested
// long-tail. Ungated fields are emitted as `null` (never omitted) so consumers
// can tell "not yet known" from "absent" (§0 null discipline).
//
// This object is exactly what sw-forms.js (A4) POSTs to the ingest endpoint
// (A2) on /confirmation. The endpoint maps `submissionId` -> dataItem.id and
// writes `data` into the LeadProfiles collection (Store B).
//
// CONTRACT BOUNDARIES (consumed; owned by other streams — integrate at gate):
//   - getOrCreateSwUid()        OWNED BY BW1-D (sw-uid.js). Injected via deps.
//   - computePropensity(profile) OWNED BY BW1-C (sw-propensity.js). Injected.
//   - buildFeatureSnapshot(p)   OWNED BY BW1-C (feature_snapshot, WS-G G3).
//                               Injected. Immutable at-submit vector; the
//                               training-row closer. MUST ride this bridge.
//   Until integration, the dry-run harness injects deterministic stubs.
//
// GA4 / two-store rule (§10.1): this module assembles the FULL Store-B record
// (PII + health inference included). It NEVER pushes to dataLayer/GA4. The
// PII-free GA4 `generate_lead` push stays entirely in sw-forms.js and is
// untouched here. Keeping assembly and the GA4 push in separate code paths is
// the structural half of the two-store split.
//
// PII rule: name/email/phone/message are carried verbatim into the Store-B
// object ONLY. They are never logged, never derived into GA4-eligible fields,
// never placed in a ga4_allowed:true slot.
// ============================================================================

(function (root, factory) {
    // UMD: usable as a browser global (window.SWLeadAssembler) AND require()'d
    // in Node for the offline dry-run harness.
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.SWLeadAssembler = factory();
    }
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    var SCHEMA_VERSION = '1.0';
    var CAPTURE_MECHANISM = 'ingest_endpoint';   // §11.3 captureMechanism
    var INGEST_SOURCE = 'client_direct';         // §10.4 ingestSource — browser-originated capture-and-POST

    // ---- storage adapters (testable) --------------------------------------
    // env may inject {localStorage, sessionStorage, context, now, randomUUID}.
    // Defaults bind to browser globals. Every access is guarded — storage can
    // throw (private mode / quota / disabled) and must degrade, never throw.
    function makeEnv(env) {
        env = env || {};
        var ls = env.localStorage   || (typeof localStorage   !== 'undefined' ? localStorage   : null);
        var ss = env.sessionStorage || (typeof sessionStorage !== 'undefined' ? sessionStorage : null);
        var ctx = env.context !== undefined ? env.context
                 : (typeof window !== 'undefined' && window.__sw_context) ? window.__sw_context : {};
        var now = env.now || function () { return Date.now(); };
        var uuid = env.randomUUID || _defaultUuid;
        return { ls: ls, ss: ss, ctx: ctx || {}, now: now, uuid: uuid };
    }

    function _getLocal(e, key) {
        try { var v = e.ls && e.ls.getItem(key); return v == null ? null : v; } catch (x) { return null; }
    }
    function _getSession(e, key) {
        try { var v = e.ss && e.ss.getItem(key); return v == null ? null : v; } catch (x) { return null; }
    }
    function _getJSONLocal(e, key, dflt) {
        var raw = _getLocal(e, key);
        if (raw == null) return dflt;
        try { var p = JSON.parse(raw); return p == null ? dflt : p; } catch (x) { return dflt; }
    }
    function _num(v, dflt) {
        if (v == null || v === '') return dflt;
        var n = parseInt(v, 10);
        return isNaN(n) ? dflt : n;
    }
    function _str(v) { return v == null ? null : String(v); }

    // crypto.randomUUID primary; sw-session-style Math.random fallback.
    function _defaultUuid() {
        try {
            if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
        } catch (x) {}
        // RFC-4122-shaped v4 fallback (NOT cryptographically strong; collision-
        // safe enough for a submission id). Mirrors sw-session.js entropy.
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = (Math.random() * 16) | 0;
            var v = c === 'x' ? r : ((r & 0x3) | 0x8);
            return v.toString(16);
        });
    }

    // ---- localStorage / sessionStorage key map (verified against source) ---
    // sw-first-touch.js, sw-session.js, sw-scoring.js, sw-forms.js (2026-06-24)
    var K = {
        // first-touch (sw-first-touch.js LS_KEYS)
        ftTrafficSource:  'sw_ft_traffic_source',
        ftUtmSource:      'sw_ft_utm_source',
        ftUtmMedium:      'sw_ft_utm_medium',
        ftUtmCampaign:    'sw_ft_utm_campaign',
        ftLandingPage:    'sw_ft_landing_page',
        ftReferrerDomain: 'sw_ft_referrer_domain',
        ftDeviceClass:    'sw_ft_device_class',
        // session (sw-session.js)
        ssSessionNumber:  'sw_session_number',
        ssEntryMethod:    'sw_session_entry_method',
        ssEntryPage:      'sw_session_entry_page',
        ssIsNewUser:      'sw_is_new_user',
        // distinct counters (sw-scoring.js LS_COUNT_KEYS) — gated on C2-parent (W0-1)
        cntAssessments:   'sw_count_assessments',
        cntModalities:    'sw_count_modalities_distinct',
        cntServices:      'sw_count_services_viewed_distinct',
        cntBlogPosts:     'sw_count_blog_posts_viewed_distinct',
        // info-page attribution (sw-forms.js maybeFireGenerateLead, 30-min window)
        ssLastInfoTopic:  'sw_last_info_topic'
    };

    function _distinctCount(e, key) {
        // distinct-value sets store a JSON array; total counters store a number.
        var raw = _getLocal(e, key);
        if (raw == null) return 0;
        try { var p = JSON.parse(raw); if (Array.isArray(p)) return p.length; } catch (x) {}
        return _num(raw, 0);
    }

    function _readInfoTopic(e) {
        var raw = _getSession(e, K.ssLastInfoTopic);
        if (!raw) return { topic: null, service: null };
        try {
            var o = JSON.parse(raw);
            if (o && o.topic && (e.now() - (o.ts || 0)) <= 1800000) {  // 30-min window
                return { topic: _str(o.topic), service: _str(o.service || '') };
            }
        } catch (x) {}
        return { topic: null, service: null };
    }

    // ---- the assembler ----------------------------------------------------
    // captured = { pii: {name,email,phone,message}, captureWarnings: [],
    //              pending: <sw_form_pending_submit object>, swUid?, submissionId? }
    // deps     = { getOrCreateSwUid, computePropensity, buildFeatureSnapshot }
    // env      = { localStorage, sessionStorage, context, now, randomUUID }
    function assembleLeadProfile(captured, deps, env) {
        captured = captured || {};
        deps = deps || {};
        var e = makeEnv(env);

        var pii      = captured.pii || {};
        var pending  = captured.pending || {};
        var svc      = pending.service_context || {};
        var ctx      = e.ctx || {};
        var nowMs    = e.now();
        var nowIso   = new Date(nowMs).toISOString();

        // submissionId: idempotent-insert key (§11.2). Generated once here; A4
        // reuses it as dataItem.id. Prefer a caller-supplied value (lets A4
        // pin it before retrying) else mint.
        var submissionId = captured.submissionId || ('sub_' + e.uuid());

        // sw_uid: BW1-D owns generation; consumed here. Prefer the value A4
        // already stashed at submit-click; else call the injected provider;
        // else null (A2 G5 will reject a profile with no swUid).
        var swUid = captured.swUid
                 || (typeof deps.getOrCreateSwUid === 'function' ? deps.getOrCreateSwUid() : null)
                 || null;

        // capture-latency telemetry: submit-click -> assembly (client-measured;
        // A2 may refine server-side). Bounded; never negative.
        var clickTs = _num(pending.click_ts_ms, 0);
        var captureLatencyMs = clickTs > 0 ? Math.max(0, nowMs - clickTs) : null;

        // attribution quality — mirrors sw-forms.js maybeFireGenerateLead.
        var SUBMIT_WINDOW_MS = 10000;
        var attributionSourceQuality;
        if (!clickTs) attributionSourceQuality = 'confirmation_page_fallback';
        else attributionSourceQuality = (nowMs - clickTs) > SUBMIT_WINDOW_MS
            ? 'submit_click_stale' : 'submit_click_attribution';

        var info = _readInfoTopic(e);

        // ---- derived inputs the scorer reads that aren't yet in storage -----
        // attributionSourceQuality is computed above; sessionPageCount /
        // timeToConvertMs are Phase-2 (WS-B) and null today. Bundled so the
        // camelCase scorer-input carries the SAME §11-shaped values the
        // assembled profile will carry (FINDING 1: scorer reads camelCase).
        var scorerDerived = {
            attributionSourceQuality: attributionSourceQuality,
            sessionPageCount: null,   // Phase 2 (WS-B)
            timeToConvertMs: null     // Phase 2 (WS-B)
        };

        // ---- inference verdict (read from the live page-context envelope) ---
        // window.__sw_context already carries getAllUserProperties() output.
        // Until C2-parent wires the ledgers (W0-1: DORMANT), these read
        // 'unassigned' / 0 for everyone — carried faithfully, never invented.
        var primaryTopicCluster    = ctx.primary_topic_cluster    != null ? _str(ctx.primary_topic_cluster)    : 'unassigned';
        var topicConfidence        = typeof ctx.topic_confidence    === 'number' ? ctx.topic_confidence    : 0;
        var primaryServiceInterest = ctx.primary_service_interest != null ? _str(ctx.primary_service_interest) : 'unassigned';
        var serviceConfidence      = typeof ctx.service_confidence  === 'number' ? ctx.service_confidence  : 0;
        var primaryModality        = ctx.primary_modality        != null ? _str(ctx.primary_modality)        : 'unassigned';
        var modalityConfidence     = typeof ctx.modality_confidence === 'number' ? ctx.modality_confidence : 0;

        // ---- propensity (BW1-C). Consume the frozen object shape (§10.3):
        //   { score, band, top_signals:[{signal,points,label}], method, version }
        var prop = null;
        if (typeof deps.computePropensity === 'function') {
            try { prop = deps.computePropensity(_propensityInput(captured, ctx, e, scorerDerived)); } catch (x) { prop = null; }
        }
        var propensityScore   = prop && typeof prop.score === 'number' ? prop.score : null;
        var propensityBand    = prop && prop.band   ? _str(prop.band)   : null;
        var propensityMethod  = prop && prop.method ? _str(prop.method) : null;
        var propensityVersion = prop && prop.version ? _str(prop.version) : null;
        var propensityTopSignals = prop && Array.isArray(prop.top_signals) ? prop.top_signals : null;

        // ---- feature_snapshot (BW1-C / WS-G G3): immutable at-submit vector.
        // Flat OBJECT (§11 rule 11.1.4). Never mutated after insert.
        var featureSnapshot = null;
        if (typeof deps.buildFeatureSnapshot === 'function') {
            try { featureSnapshot = deps.buildFeatureSnapshot(_propensityInput(captured, ctx, e, scorerDerived)); } catch (x) { featureSnapshot = null; }
        }

        // ---- journey breadcrumb (WS-B Phase 2): read via the injected bridge.
        // PII-free rollups + ordered array; fail-open to null (never throws).
        var journey = null;
        if (typeof deps.getJourneyForBridge === 'function') {
            try { journey = deps.getJourneyForBridge(); } catch (x) { journey = null; }
        }
        var journeyArr = (journey && Array.isArray(journey.journey)) ? journey.journey : null;

        // ---- perPageTelemetry summary (WS-B Phase 3b): fold the breadcrumb's
        // per-page dwell/scroll/section signal into one PII-free summary + overall
        // section rollups, so the report reads richest signal without decoding the
        // journey array. Neutral section labels only; never text/PII. Fail-open.
        var perPageTelemetry = null;
        try {
            if (journeyArr && journeyArr.length) {
                var _ppPages = [], _ovSecs = {}, _deep = null, _deepTs = -1;
                for (var _pi = 0; _pi < journeyArr.length; _pi++) {
                    var _en = journeyArr[_pi];
                    if (!_en) continue;
                    var _hasT = (_en.engaged_dwell_ms != null || _en.scroll != null || (_en.sections && _en.sections.length));
                    if (!_hasT) continue;
                    var _pt = {
                        path: _en.path, page_type: _en.page_type,
                        engaged_dwell_ms: (_en.engaged_dwell_ms != null) ? _en.engaged_dwell_ms : null,
                        scroll_max_pct: (_en.scroll && _en.scroll.max_pct != null) ? _en.scroll.max_pct : null,
                        topSection: (_en.sections && _en.sections.length) ? _en.sections[0].label : null,
                        sections: (_en.sections && _en.sections.length) ? _en.sections : null
                    };
                    _ppPages.push(_pt);
                    if (_en.sections) {
                        for (var _si = 0; _si < _en.sections.length; _si++) {
                            var _s = _en.sections[_si];
                            _ovSecs[_s.label] = (_ovSecs[_s.label] || 0) + (_s.engaged_dwell_ms || 0);
                            if (_s.first_seen_ts != null && _s.first_seen_ts > _deepTs) { _deepTs = _s.first_seen_ts; _deep = _s.label; }
                        }
                    }
                }
                if (_ppPages.length) {
                    var _topS = null, _topE = -1;
                    for (var _l in _ovSecs) { if (_ovSecs.hasOwnProperty(_l) && _ovSecs[_l] > _topE) { _topE = _ovSecs[_l]; _topS = _l; } }
                    perPageTelemetry = { pages: _ppPages, topSection: _topS, deepestSection: _deep,
                                         sectionCount: (function () { var n = 0; for (var _k in _ovSecs) if (_ovSecs.hasOwnProperty(_k)) n++; return n; })() };
                }
            }
        } catch (_e) { perPageTelemetry = null; }

        // ---- profileCompleteness: per-layer coverage flags for WS-E ---------
        var profileCompleteness = {
            acquisition: _getLocal(e, K.ftTrafficSource) != null,
            inference:   primaryTopicCluster !== 'unassigned'
                         || primaryServiceInterest !== 'unassigned'
                         || primaryModality !== 'unassigned',
            propensity:  propensityScore != null,
            breadcrumb:  !!(journeyArr && journeyArr.length),   // WS-B Phase 2
            telemetry:   !!(journeyArr && journeyArr.some(function (en) {   // WS-B Phase 3
                             return en && (en.engaged_dwell_ms != null || en.scroll != null);
                         })),
            sectionAttention: !!(journeyArr && journeyArr.some(function (en) {   // WS-B Phase 3b
                             return en && en.sections && en.sections.length;
                         })),
            identity:    !!(pii.email || pii.name)
        };

        // ---- consent_flags (WS-F owns final shape). Minimal placeholder so
        // the field is never absent; WS-F overrides at integration. ----------
        var consentFlags = {
            trackingDisclosed: true,      // enhanced-disclosure posture (WS-F §2.2)
            disclosedAt: nowIso,
            policyVersion: null           // WS-F sets when PP version is pinned (P0-3)
        };

        // ---- derive time-of-day / day-of-week from capturedAt --------------
        var d = new Date(nowMs);
        var blobTimeOfDay = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
        var blobDayOfWeek = d.getDay();   // 0=Sun

        // ===== ASSEMBLE — FROZEN v1.0 §11 STORAGE SHAPE =====================
        var profile = {
            // ---- envelope (§11.3) ----
            submissionId: submissionId,
            swUid: swUid,
            schemaVersion: SCHEMA_VERSION,
            capturedAt: nowIso,
            // submittedAt: SET SERVER-SIDE by A2 at insert (§11.3 source=server).
            captureMechanism: CAPTURE_MECHANISM,
            captureLatencyMs: captureLatencyMs,
            ingestSource: INGEST_SOURCE,
            attributionSourceQuality: attributionSourceQuality,
            retentionClass: null,   // value WS-F
            ttlExpiresAt: null,     // sweep sets
            piiRedactedAt: null,    // sweep sets
            profileCompleteness: profileCompleteness,

            // ---- identity & lead (PII — ga4_allowed:false) ----
            leadName:    _str(pii.name)    || null,
            leadEmail:   _normEmail(pii.email),
            leadPhone:   _str(pii.phone)   || null,
            leadMessage: _str(pii.message) || null,
            consentFlags: consentFlags,
            wixSubmissionId: null,   // A7 resolves async
            wixContactId: null,      // A7 resolves async

            // ---- submit context (have-it; ga4_allowed:false) ----
            formName: _str(pending.form_name) || null,
            formType: _str(pending.form_type) || null,
            leadValueEstimate: _num(pending.lead_value_estimate, null),
            pageAtSubmit: _str(svc.page_path_at_form) || null,
            serviceAtSubmit: _str(svc.service_name) || null,
            clinicianAtSubmit: _str(svc.clinician_name) || null,
            leadSourceInfoTopic: info.topic,
            leadSourceInfoService: info.service,

            // ---- acquisition (have-it; ga4_allowed:true) ----
            firstTrafficSource:  _str(_getLocal(e, K.ftTrafficSource)),
            firstLandingPage:    _str(_getLocal(e, K.ftLandingPage)),
            firstReferrerDomain: _str(_getLocal(e, K.ftReferrerDomain)),
            firstDeviceClass:    _str(_getLocal(e, K.ftDeviceClass)),
            lastTouchSource: null,   // Phase 2 (WS-B)

            // ---- journey rollups (ga4_allowed:true) ----
            sessionNumber: _num(_getLocal(e, K.ssSessionNumber)
                                || _getSession(e, K.ssSessionNumber), null),
            entryMethod: _str(_getSession(e, K.ssEntryMethod)) ,
            entryPage:   _str(_getSession(e, K.ssEntryPage)),
            isNewUser:   (_getSession(e, K.ssIsNewUser) === 'true'),
            distinctServicesCount:   _distinctCount(e, K.cntServices),
            distinctBlogsCount:      _distinctCount(e, K.cntBlogPosts),
            distinctModalitiesCount: _distinctCount(e, K.cntModalities),
            assessmentsCount:        _distinctCount(e, K.cntAssessments),
            journeyPageCountTotal: (journey && journey.page_count_total != null) ? journey.page_count_total : null,  // WS-B Phase 2
            journeySessionCount:   (journey && journey.session_count != null) ? journey.session_count : null,        // WS-B Phase 2
            journeyDistinctPaths:  (journey && journey.distinct_paths != null) ? journey.distinct_paths : null,      // WS-B Phase 2
            deepestPageType:       (journey && journey.deepest_page_type) ? journey.deepest_page_type : null,        // WS-B Phase 2
            timeToConvertMs:       (journey && journey.total_time_to_convert_ms != null) ? journey.total_time_to_convert_ms : null,  // WS-B Phase 2

            // ---- inference verdict (WS-C; ga4_allowed:false) ----
            primaryTopicCluster: primaryTopicCluster,
            topicConfidence: topicConfidence,
            primaryServiceInterest: primaryServiceInterest,
            serviceConfidence: serviceConfidence,
            primaryModality: primaryModality,
            modalityConfidence: modalityConfidence,
            audienceType: null,            // Phase 2 (WS-C)
            propensityScore: propensityScore,
            propensityBand: propensityBand,
            propensityMethod: propensityMethod,
            propensityVersion: propensityVersion,
            bestFitClinician: null,        // Phase 2 (WS-C)
            bestFitConfidence: null,       // Phase 2 (WS-C)
            clinicianInterestTop: null,    // Phase 2 (WS-C)
            clinicianInterestConfidence: null, // Phase 2 (WS-C)
            urgencySignal: null,           // Phase 4 (WS-C)
            likelyObjection: null,         // Phase 4 (WS-C)

            // ---- at-submit immutable feature vector (WS-G G3) ----
            featureSnapshot: featureSnapshot,

            // ---- phase-4 enrichment ----
            probableQueriesComputedAt: null,

            // ===== profileJson blob (§11.4) =====
            profileJson: {
                utm: {
                    source:   _str(_getLocal(e, K.ftUtmSource)),
                    medium:   _str(_getLocal(e, K.ftUtmMedium)),
                    campaign: _str(_getLocal(e, K.ftUtmCampaign)),
                    content:  null,   // WS-B buildout
                    term:     null    // WS-B buildout
                },
                timeOfDay: blobTimeOfDay,
                dayOfWeek: blobDayOfWeek,
                approxGeo: null,                 // Phase 3 (WS-F: coarse only)
                likelyOrganicQuery: null,        // Phase 4 (WS-D)
                journeyBreadcrumb: journeyArr,   // WS-B Phase 2
                timeGapsBetweenPages: null,      // Phase 2 (WS-B)
                revisits: null,                  // Phase 2 (WS-C)
                crossSession: null,              // Phase 2 (WS-B)
                funnelPosition: null,            // Phase 2 (WS-B)
                perPageTelemetry: perPageTelemetry,   // WS-B Phase 3b (section attention)
                clinicianInterestRanked: null,   // Phase 2 (WS-C)
                bestFitRationale: null,          // Phase 2 (WS-C)
                bestFitAlternates: null,         // Phase 2 (WS-C)
                propensityTopSignals: propensityTopSignals,
                objectionConfidence: null,       // Phase 4 (WS-C)
                urgencyEvidence: null,           // Phase 4 (WS-C)
                probableQueries: null            // Phase 4 (WS-D)
            }
        };

        // carry capture warnings (A3 field-not-found fallback) out-of-band for
        // A4 -> A2 diagnostics. NOT a Store-B field; A2 strips it (G5 allowlist).
        if (captured.captureWarnings && captured.captureWarnings.length) {
            profile._captureWarnings = captured.captureWarnings.slice();
        }

        // LCI-W1: never POST a body the ingest server or fetch keepalive would refuse.
        profile = fitPayloadBudget(profile, SW_LEAD_MAX_BYTES).profile;

        return profile;
    }

    // Build the non-PII feature input handed to BW1-C's scorer/snapshot.
    //
    // CONTRACT (FINDING 1 fix, 2026-06-25): computePropensity() and
    // buildFeatureSnapshot() (BW1-C) read the FROZEN §11 camelCase storage
    // names DIRECTLY off this object (FEATURE-CONTRACT.md F1-F8 source fields:
    // primaryTopicCluster/topicConfidence, primaryServiceInterest/
    // serviceConfidence, primaryModality/modalityConfidence,
    // distinctServicesCount/distinctBlogsCount/distinctModalitiesCount/
    // assessmentsCount, sessionNumber/sessionPageCount, formType/pageAtSubmit/
    // serviceAtSubmit/clinicianAtSubmit/leadSourceInfoTopic, timeToConvertMs,
    // attributionSourceQuality). Emitting snake_case here made the scorer read
    // 0/unassigned for every feature. The keys below mirror the §11 names the
    // assembled profile uses, sourced from the same storage as the profile.
    //
    // PII rule: the scorer must NOT see raw PII text. name/email are excluded
    // entirely; message contributes LENGTH + a presence flag ONLY, never the
    // text (sw-propensity.js PII rule / WRITE-CONTRACT §5). The v1 F-set
    // (FEATURE-CONTRACT.md) excludes message-derived data, so these are carried
    // for forward-compat only and never feed a scored feature today.
    function _propensityInput(captured, ctx, e, derived) {
        derived = derived || {};
        var pii = captured.pii || {};
        var pending = captured.pending || {};
        var svc = pending.service_context || {};
        var msg = pii.message == null ? '' : String(pii.message);
        var sessNum = _num(_getLocal(e, K.ssSessionNumber)
                           || _getSession(e, K.ssSessionNumber), null);
        var info = _readInfoTopic(e);
        return {
            // ---- inference verdict (F1/F2/F3) — §11 camelCase names ----
            primaryTopicCluster:    ctx.primary_topic_cluster    != null ? _str(ctx.primary_topic_cluster)    : 'unassigned',
            topicConfidence:        typeof ctx.topic_confidence    === 'number' ? ctx.topic_confidence    : 0,
            primaryServiceInterest: ctx.primary_service_interest != null ? _str(ctx.primary_service_interest) : 'unassigned',
            serviceConfidence:      typeof ctx.service_confidence  === 'number' ? ctx.service_confidence  : 0,
            primaryModality:        ctx.primary_modality        != null ? _str(ctx.primary_modality)        : 'unassigned',
            modalityConfidence:     typeof ctx.modality_confidence === 'number' ? ctx.modality_confidence : 0,
            // ---- engagement breadth (F4) — distinct counters ----
            distinctServicesCount:   _distinctCount(e, K.cntServices),
            distinctBlogsCount:      _distinctCount(e, K.cntBlogPosts),
            distinctModalitiesCount: _distinctCount(e, K.cntModalities),
            assessmentsCount:        _distinctCount(e, K.cntAssessments),
            // ---- journey length (F5) ----
            sessionNumber:   sessNum,
            sessionPageCount: derived.sessionPageCount != null ? derived.sessionPageCount : null,  // Phase 2 (WS-B); null today
            // ---- high-intent / submit context (F6/F8) — §11 camelCase ----
            formType:           _str(pending.form_type) || null,
            pageAtSubmit:       _str(svc.page_path_at_form) || null,
            serviceAtSubmit:    _str(svc.service_name) || null,
            clinicianAtSubmit:  _str(svc.clinician_name) || null,
            leadSourceInfoTopic: info.topic,
            attributionSourceQuality: derived.attributionSourceQuality || null,
            // ---- urgency compression (F7) ----
            timeToConvertMs: derived.timeToConvertMs != null ? derived.timeToConvertMs : null,  // Phase 2 (WS-B); null today
            // ---- message SUBSTANCE — length + flag ONLY, never the text
            //      (NOT a scored v1 feature; forward-compat carry) ----
            messageLength:  msg.length,
            messageHasText: msg.trim().length > 0
        };
    }

    function _normEmail(v) {
        if (v == null) return null;
        var s = String(v).trim().toLowerCase();
        if (!s) return null;
        // cap length defensively; no validation here (A2 G5 owns rejection)
        return s.length > 254 ? s.slice(0, 254) : s;
    }

    // ---- LCI-W1 (2026-10-26): lead-payload size guard ----------------------
    // The ingest server rejects a body over 64 KB with 413 and browsers cap fetch
    // keepalive bodies at 64 KB, so an oversized profile loses the WHOLE lead. Trim in
    // order of least value, and record what was trimmed in profileJson.payloadTrim:
    //   1. heading text on generic sections (descriptive only)
    //   2. breadcrumb copies of sections, oldest page first (the lead server reads the
    //      perPageTelemetry copy, so the objection signal is kept)
    //   3. perPageTelemetry sections under 1 s, then the oldest pages' section lists
    //      (page rollups, incl. topSection, are kept)
    //   4. last resort: breadcrumb entries from the SECOND-oldest on. The first entry is
    //      the visitor's true entry (the SFC pilot scoreboard reads it for returning
    //      leads) and the newest is the converting page: both are always kept.
    //   5. then perPageTelemetry page rollups the same way (first and newest kept)
    // The trim record itself is counted: every size check runs against the budget minus
    // SW_LEAD_TRIM_RESERVE, so adding payloadTrim can never push the body over maxBytes.
    var SW_LEAD_MAX_BYTES = 56 * 1024;
    var SW_LEAD_TRIM_RESERVE = 320;
    function _payloadBytes(o) {
        try {
            var s = JSON.stringify(o);
            if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s).length;
            return unescape(encodeURIComponent(s)).length;
        } catch (x) { return Infinity; }
    }
    // The condition tags (r37) belong to the visit log only. The reading time, place and level of a section (r38) never enter
    // the journey log; should they, they stop here.
    // A lead body is byte for byte what it was before r37.
    function dropSectionCond(profile) {
        var pj = profile && profile.profileJson;
        if (!pj) return;
        var pp = pj.perPageTelemetry && pj.perPageTelemetry.pages;
        [pj.journeyBreadcrumb, pp].forEach(function (list) {
            if (Array.isArray(list)) list.forEach(function (x) {
                if (x && Array.isArray(x.sections)) x.sections.forEach(function (s) {
                    if (s) { delete s.cond; delete s.read_ms; delete s.pos; delete s.lvl; }
                });
                var m = x && x.section_meta;
                if (m) { delete m.more; delete m.read_ms; delete m.seen; delete m.heads; }
            });
        });
    }
    function fitPayloadBudget(profile, maxBytes) {
        dropSectionCond(profile);
        maxBytes = (typeof maxBytes === 'number' && maxBytes > 0) ? maxBytes : SW_LEAD_MAX_BYTES;
        var before = _payloadBytes(profile);
        if (before <= maxBytes || !profile || !profile.profileJson) {
            return { profile: profile, trimmed: false, before: before, after: before };
        }
        var pj = profile.profileJson;
        var bc = Array.isArray(pj.journeyBreadcrumb) ? pj.journeyBreadcrumb : [];
        var pages = (pj.perPageTelemetry && Array.isArray(pj.perPageTelemetry.pages)) ? pj.perPageTelemetry.pages : [];
        var steps = [];
        var room = Math.max(0, maxBytes - SW_LEAD_TRIM_RESERVE);
        function fits() { return _payloadBytes(profile) <= room; }
        function eachSection(fn) {
            for (var i = 0; i < bc.length; i++) if (bc[i] && Array.isArray(bc[i].sections)) bc[i].sections.forEach(fn);
            for (var j = 0; j < pages.length; j++) if (pages[j] && Array.isArray(pages[j].sections)) pages[j].sections.forEach(fn);
        }
        var nh = 0;
        eachSection(function (s) { if (s && s.heading != null) { delete s.heading; nh++; } });
        if (nh) steps.push('headings:' + nh);
        if (!fits()) {
            var nb = 0;
            for (var i = 0; i < bc.length && !fits(); i++) if (bc[i] && bc[i].sections) { delete bc[i].sections; nb++; }
            if (nb) steps.push('breadcrumb_sections:' + nb);
        }
        if (!fits()) {
            var ns = 0;
            for (var j = 0; j < pages.length; j++) {
                if (!pages[j] || !Array.isArray(pages[j].sections)) continue;
                var kept = pages[j].sections.filter(function (s) { return s && (s.engaged_dwell_ms || 0) >= 1000; });
                ns += pages[j].sections.length - kept.length;
                pages[j].sections = kept.length ? kept : null;
            }
            if (ns) steps.push('short_sections:' + ns);
        }
        if (!fits()) {
            var np = 0;
            for (var k = 0; k < pages.length && !fits(); k++) if (pages[k] && pages[k].sections) { pages[k].sections = null; np++; }
            if (np) steps.push('page_sections:' + np);
        }
        if (!fits()) {
            var ne = 0;
            while (!fits() && bc.length > 2) { bc.splice(1, 1); ne++; }
            if (ne) steps.push('breadcrumb_entries:' + ne);
        }
        if (!fits()) {
            var nr = 0;
            while (!fits() && pages.length > 2) { pages.splice(1, 1); nr++; }
            if (nr) steps.push('page_rollups:' + nr);
        }
        // after is part of the body it measures: settle it (digit count changes at most twice)
        pj.payloadTrim = { before: before, max: maxBytes, steps: steps, after: 0 };
        var after = _payloadBytes(profile);
        for (var g = 0; g < 3 && pj.payloadTrim.after !== after; g++) {
            pj.payloadTrim.after = after;
            after = _payloadBytes(profile);
        }
        return { profile: profile, trimmed: true, before: before, after: after, steps: steps };
    }

    return {
        assembleLeadProfile: assembleLeadProfile,
        SCHEMA_VERSION: SCHEMA_VERSION,
        fitPayloadBudget: fitPayloadBudget,
        SW_LEAD_MAX_BYTES: SW_LEAD_MAX_BYTES,
        _internal: { makeEnv: makeEnv, K: K, defaultUuid: _defaultUuid, normEmail: _normEmail }
    };
});

    // ====== sw-forms-lci ======
// ============================================================================
// sw-forms-lci.js  —  WS-A / A4  Identity-bridge extension to sw-forms.js  (BW1-A)
// ============================================================================
// STATUS: Build Wave 1 — OFFLINE build + dry-run only. No live deploy, no live
//         data write, no bundle re-pin. Integrates at Gate B1 (HQ).
//
// SINGLE-WRITER NOTE: this is a SEPARATE module, NOT an edit of the shared
// dev-scaffold sw-forms.js. HQ wires the two one-line call-sites (below) into
// the live sw-forms.js at integration. This keeps BW1-A's work isolated.
//
// WHAT THIS ADDS (the identity bridge, capture-and-POST PRIMARY path):
//   1. captureLeadPiiOnSubmitClick(container, formName, deps)
//        Called immediately AFTER the existing handleFormSubmitClick writes
//        sw_form_pending_submit. Reads the typed name/email/message/phone from
//        the form DOM (A3 resolver) + the write-once sw_uid (BW1-D), and
//        stashes them in a TRANSIENT sessionStorage key `sw_lead_pending`.
//        (The form DOM is gone after Wix's hard-nav to /confirmation, so the
//        PII must be read at submit-click and carried forward. The transient
//        PII-in-sessionStorage hop is same-origin, tab-scoped, and cleared
//        immediately after the POST — a WS-F flag, not a blocker. SPEC §3.2.)
//
//   2. assembleAndPostLeadProfile(currentPath, deps, config)
//        Called from maybeFireGenerateLead WHEN currentPath === '/confirmation'
//        (proof of a SUCCESSFUL submit — we never write Store-B rows for leads
//        that failed validation). Assembles the full v1.0 profile (A5) from
//        sw_lead_pending + sw_form_pending_submit + storage, POSTs it to the
//        first-party ingest endpoint (A2), then clears sw_lead_pending.
//
// TWO-STORE INVARIANT (load-bearing): the existing GA4 `generate_lead` push in
// maybeFireGenerateLead STAYS PII-FREE and UNCHANGED. This module's POST is a
// SEPARATE code path to the first-party endpoint. The integrator MUST NOT add
// name/email/phone/message to the generate_lead dataLayer push. PII travels
// browser -> ingest endpoint -> Store B ONLY; never browser -> GA4.
//
// CAPTURE-ENABLE FLAG (WS-F §2.2): all capture is gated behind config.enabled
// so a future consent gate can switch it off without a code change.
// ============================================================================

(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.SWFormsLci = factory();
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    var SW_LEAD_PENDING_KEY        = 'sw_lead_pending';          // transient PII carry
    var SW_FORM_PENDING_SUBMIT_KEY = 'sw_form_pending_submit';   // existing (sw-forms.js)

    // ---- config (deploy-time) ---------------------------------------------
    // INGEST_URL is a PLACEHOLDER until Ryan picks the endpoint vendor (he owns
    // the vendor/BAA decision — A2 README). Set at build/deploy. `enabled` is
    // the capture-enable flag (WS-F consent posture).
    var DEFAULT_CONFIG = {
        INGEST_URL: 'https://us-central1-scienceworks-mcp.cloudfunctions.net/lci-lead-ingest',   // e.g. https://lead-ingest.scienceworkshealth.workers.dev/
        enabled: true,
        postTimeoutMs: 4000
    };

    // ---- guarded sessionStorage (browser default; injectable for tests) ----
    function _ss(deps) {
        return (deps && deps.sessionStorage)
            || (typeof sessionStorage !== 'undefined' ? sessionStorage : null);
    }
    function _readJSON(store, key, dflt) {
        try { var v = store && store.getItem(key); if (v == null) return dflt; var p = JSON.parse(v); return p == null ? dflt : p; }
        catch (x) { return dflt; }
    }
    function _writeJSON(store, key, obj) {
        try { store && store.setItem(key, JSON.stringify(obj)); return true; } catch (x) { return false; }
    }
    function _remove(store, key) {
        try { store && store.removeItem(key); } catch (x) {}
    }

    // ========================================================================
    // 1) SUBMIT-CLICK CAPTURE
    // ========================================================================
    // deps: { resolveLeadFields (A3), getOrCreateSwUid (BW1-D),
    //         sessionStorage?, now? }
    // INTEGRATION (HQ, at gate): add ONE line to the end of the existing
    //   sw-forms.js handleFormSubmitClick(containerEl):
    //       SWFormsLci.captureLeadPiiOnSubmitClick(containerEl, formName, deps);
    function captureLeadPiiOnSubmitClick(container, formName, deps) {
        deps = deps || {};
        var store = _ss(deps);
        var now = (deps.now || function () { return Date.now(); })();

        // resolve typed PII from the form DOM (A3). Never throws.
        var fields = { name: null, email: null, phone: null, message: null, _warnings: ['resolver_missing'] };
        if (typeof deps.resolveLeadFields === 'function') {
            try { fields = deps.resolveLeadFields(container, formName); } catch (x) { fields = { name: null, email: null, phone: null, message: null, _warnings: ['resolver_threw'] }; }
        }

        // write-once sw_uid (BW1-D). Ensure it exists at submit (SPEC OQ-6).
        var swUid = null;
        if (typeof deps.getOrCreateSwUid === 'function') {
            try { swUid = deps.getOrCreateSwUid(); } catch (x) { swUid = null; }
        }

        var pending = {
            pii: {
                name:    fields.name    || null,
                email:   fields.email   || null,
                phone:   fields.phone   || null,
                message: fields.message || null
            },
            captureWarnings: (fields._warnings || []).slice(),
            resolved: fields._resolved || {},
            swUid: swUid,
            form_id: (container && container.id) || null,
            form_name: formName || null,
            click_ts_ms: now
        };

        _writeJSON(store, SW_LEAD_PENDING_KEY, pending);
        return pending;   // returned for the dry-run harness; ignored in prod
    }

    // ========================================================================
    // 2) /confirmation ASSEMBLE + POST + CLEAR
    // ========================================================================
    // deps: { assembleLeadProfile (A5), getOrCreateSwUid (BW1-D),
    //         computePropensity (BW1-C), buildFeatureSnapshot (BW1-C),
    //         fetch?, sessionStorage?, env? (for the assembler) }
    // config: { INGEST_URL, enabled, postTimeoutMs }
    // INTEGRATION (HQ, at gate): add ONE line inside the existing
    //   maybeFireGenerateLead(currentPath), AFTER the existing PII-free
    //   generate_lead push (do NOT merge PII into that push):
    //       SWFormsLci.assembleAndPostLeadProfile(currentPath, deps, config);
    // Returns a Promise<{posted, status, id?, skipped?}> for the harness;
    // best-effort in prod (never blocks the user's /confirmation).
    function assembleAndPostLeadProfile(currentPath, deps, config) {
        deps = deps || {};
        config = Object.assign({}, DEFAULT_CONFIG, config || {});
        var store = _ss(deps);

        if (currentPath !== '/confirmation') {
            return _resolved({ posted: false, skipped: 'not_confirmation' });
        }
        if (!config.enabled) {
            // capture-enable flag off (consent gate) — clear any pending PII.
            _remove(store, SW_LEAD_PENDING_KEY);
            return _resolved({ posted: false, skipped: 'capture_disabled' });
        }

        var leadPending = _readJSON(store, SW_LEAD_PENDING_KEY, null);
        var formPending = _readJSON(store, SW_FORM_PENDING_SUBMIT_KEY, null);

        // No tracked submit-click capture: this was a deep-link / refresh /
        // un-instrumented form. GA4 still gets its fallback generate_lead (in
        // the existing code path); we do NOT fabricate a Store-B PII row with
        // no captured identity. Skip cleanly.
        if (!leadPending) {
            return _resolved({ posted: false, skipped: 'no_lead_pending' });
        }

        // assemble the FROZEN v1.0 profile (A5)
        var captured = {
            pii: leadPending.pii || {},
            captureWarnings: leadPending.captureWarnings || [],
            swUid: leadPending.swUid || null,
            pending: formPending || {
                form_id: leadPending.form_id,
                form_name: leadPending.form_name,
                click_ts_ms: leadPending.click_ts_ms
            }
        };

        var profile;
        try {
            profile = deps.assembleLeadProfile(captured, {
                getOrCreateSwUid: deps.getOrCreateSwUid,
                computePropensity: deps.computePropensity,
                buildFeatureSnapshot: deps.buildFeatureSnapshot,
                getJourneyForBridge: deps.getJourneyForBridge
            }, deps.env);
        } catch (x) {
            // assembly failed — clear PII, do not POST a malformed row.
            _remove(store, SW_LEAD_PENDING_KEY);
            return _resolved({ posted: false, skipped: 'assemble_failed' });
        }

        var f = deps.fetch || (typeof fetch !== 'undefined' ? fetch : null);
        if (!f || !config.INGEST_URL || config.INGEST_URL === '__LCI_INGEST_URL__') {
            // no transport / unconfigured endpoint — clear PII, skip. (Until
            // Ryan sets the vendor + URL this is the expected dev state.)
            _remove(store, SW_LEAD_PENDING_KEY);
            return _resolved({ posted: false, skipped: 'no_endpoint', profile: profile });
        }

        // POST — best-effort, keepalive so it survives the /confirmation nav.
        return f(config.INGEST_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profile),
            keepalive: true,
            credentials: 'omit',
            mode: 'cors'
        }).then(function (resp) {
            // clear the transient PII regardless of outcome (one-shot capture)
            _remove(store, SW_LEAD_PENDING_KEY);
            var ok = resp && resp.ok;
            var status = resp ? resp.status : 0;
            if (!ok) return { posted: false, status: status, profile: profile };
            return (resp.json ? resp.json().catch(function () { return {}; }) : Promise.resolve({}))
                .then(function (body) { return { posted: true, status: status, id: body && body.id, profile: profile }; });
        }).catch(function () {
            _remove(store, SW_LEAD_PENDING_KEY);
            return { posted: false, status: 0, skipped: 'post_threw', profile: profile };
        });
    }

    function _resolved(v) {
        return (typeof Promise !== 'undefined') ? Promise.resolve(v) : v;
    }

    return {
        captureLeadPiiOnSubmitClick: captureLeadPiiOnSubmitClick,
        assembleAndPostLeadProfile: assembleAndPostLeadProfile,
        DEFAULT_CONFIG: DEFAULT_CONFIG,
        SW_LEAD_PENDING_KEY: SW_LEAD_PENDING_KEY
    };
});

    // ====== sw-ga4-valve ======
// ============================================================================
// sw-ga4-valve.js — the one-way GA4 valve (BW1-D / WS-D D8, WS-F Checkpoints 1-5)
// ============================================================================
// LOAD-BEARING COMPLIANCE MECHANISM. This is the coded gate that keeps PII and
// named-person health inference OUT of GA4 / dataLayer / BigQuery forever. It
// is mechanical, not textual: every push bound for GA4 passes through
// assertGa4Safe() and a forbidden field is STRUCTURALLY excluded, not trusted
// to be omitted.
//
// Clones the proven privacy-filter pattern from sw-embeds.js (§5 "Privacy
// strip" — defensively whitelist every field; never accept a value the wrapper
// shouldn't send). Here the same posture is applied to the GA4-bound dataLayer
// push: a hard denylist of keys + a value-shape PII scan + a per-LeadProfile-
// field allowlist derived from the FROZEN v1.0 schema §11 `ga4_allowed` tags.
//
// THE TWO-STORE RULE (vision §2, WS-F §2.1, WS-D §2.3) — non-negotiable:
//   • PII (name/email/phone/message) NEVER enters GA4.
//   • Named-person health inference NEVER enters GA4.
//   • sw_uid rides GA4 PSEUDONYMOUSLY only (it is on the allowlist).
//   • No re-identification pipeline is ever built (Checkpoint 4 — architectural;
//     this module enforces the data side: the reverse {sw_uid -> name} join is
//     never possible from GA4 because the name never arrives there).
//
// DEFECT RULE (WS-D §2.3): if any push would carry a forbidden field, that is a
// DEFECT. In 'strict' mode (dev / dry-run / CI) assertGa4Safe THROWS so the
// build halts and surfaces. In 'enforce' mode (production) it STRIPS the field,
// records a violation, console.errors, and bumps a counter — fail-safe, never
// fail-open. There is no mode in which a forbidden field reaches dataLayer.
//
// INTEGRATION (HQ, at Gate B1): route the GA4-bound push path through this
// gate. The bundle's sw_push (sw-tracking.js) is the single sanctioned
// dataLayer entry point; wrap it so the payload is run through assertGa4Safe()
// before window.dataLayer.push(). See installGa4Valve() and the integration
// note at the foot of this file. This module performs NO push itself.
// ============================================================================

// ----- §A. The forbidden-field list (D8 deliverable; also handed to WS-F for
//       the GTM container audit, Checkpoint 2). Keys are matched in BOTH the
//       camelCase storage form (schema §11) AND the snake_case logical form
//       (the bundle/dataLayer convention, e.g. `primary_topic_cluster`,
//       `lead_name`) because either could appear in a payload. ------------------

// A.1 — PII. ga4_allowed:false, sensitivity:pii. NEVER GA4. (schema §6 / §11.3)
const GA4_FORBIDDEN_PII = [
    'leadName', 'lead_name',
    'leadEmail', 'lead_email',
    'leadPhone', 'lead_phone',
    'leadMessage', 'lead_message',
    'wixContactId', 'wix_contact_id',     // Wix CRM contact id = pii (§11.3)
    'consentFlags', 'consent_flags',      // consent/disclosure state — B-only
];

// A.2 — Named-person health inference. ga4_allowed:false, sensitivity:
//       health-inference. The dual-standard (WS-D §2.3.5): an inference may
//       exist in GA4 ONLY as an anonymous aggregate event-param, NEVER attached
//       to a named person. Because PII is structurally excluded above, the
//       SAFE default for these is still DENY for the NEW build (WS-F: any field
//       defaults to ga4_allowed:false unless WS-F explicitly approves).
//       `primaryTopicCluster` is the deferred Ryan decision — see §C posture.
const GA4_FORBIDDEN_HEALTH_INFERENCE = [
    'primaryTopicCluster', 'primary_topic_cluster',
    'topicConfidence', 'topic_confidence',
    'primaryServiceInterest', 'primary_service_interest',
    'serviceConfidence', 'service_confidence',
    'primaryModality', 'primary_modality',
    'modalityConfidence', 'modality_confidence',
    'audienceType', 'audience_type',
    'bestFitClinician', 'best_fit_clinician',
    'bestFitConfidence', 'best_fit_confidence',
    'bestFitRationale', 'best_fit_rationale',
    'bestFitAlternates', 'best_fit_alternates',
    'clinicianInterestTop', 'clinician_interest_top',
    'clinicianInterestConfidence', 'clinician_interest_confidence',
    'clinicianInterestRanked', 'clinician_interest_ranked',
    'urgencySignal', 'urgency_signal', 'urgencyEvidence', 'urgency_evidence',
    'likelyObjection', 'likely_objection', 'objectionConfidence', 'objection_confidence',
    'revisits',
    // submit-context health-adjacent fields (§11.3 ga4_allowed:false):
    'serviceAtSubmit', 'service_at_submit', 'service_name',
    'clinicianAtSubmit', 'clinician_at_submit', 'clinician_name',
    'leadSourceInfoTopic', 'lead_source_info_topic',
    'leadSourceInfoService', 'lead_source_info_service',
];

// A.3 — Propensity (behavioral but B-only; never GA4). (§11.3 / §11.4)
const GA4_FORBIDDEN_PROPENSITY = [
    'propensityScore', 'propensity_score',
    'propensityBand', 'propensity_band',
    'propensityMethod', 'propensity_method',
    'propensityVersion', 'propensity_version',
    'propensityTopSignals', 'propensity_top_signals', 'top_signals',
    'featureSnapshot', 'feature_snapshot',
];

// A.4 — Identity/ops join keys that must not ride GA4 (a submissionId in GA4
//       would be a re-identification vector once joined to Store B). (§11.3)
const GA4_FORBIDDEN_OPS = [
    'submissionId', 'submission_id',
    'wixSubmissionId', 'wix_submission_id',
    'ingestSource', 'ingest_source',
    'retentionClass', 'retention_class',
    'ttlExpiresAt', 'ttl_expires_at',
    'piiRedactedAt', 'pii_redacted_at',
];

// The full hard denylist (lower-cased at match time for case-insensitivity).
const GA4_FORBIDDEN_KEYS = new Set(
    [].concat(
        GA4_FORBIDDEN_PII,
        GA4_FORBIDDEN_HEALTH_INFERENCE,
        GA4_FORBIDDEN_PROPENSITY,
        GA4_FORBIDDEN_OPS
    ).map(function (k) { return k.toLowerCase(); })
);

// ----- §B. Value-shape PII scan (defense-in-depth). Catches PII smuggled
//       under an innocuous key name (e.g. someone stuffs an email into a
//       `label` field). Mirrors sw-embeds dropping payload.value outright. -----
const PII_VALUE_PATTERNS = [
    { name: 'email',  re: /[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}/i },
    // Phone: a run of 10+ digits, each optionally preceded by phone separators
    // ( space ( ) - . + ), so grouped formats like "+1 (615) 555-0100" match
    // even though separators precede a digit group. Only STRING values are
    // scanned (numbers are exempt — see E.2), so numeric epochs/ids don't trip
    // it; a string id with 10+ digits being stripped is acceptable fail-safe.
    { name: 'phone',  re: /(?:[\s()\-.+]*\d){10,}/ },
];

// Keys whose VALUES are expected to be free-form/number and should be exempt
// from the value scan to avoid false positives (none ride GA4 with user text
// today; kept minimal and explicit). Stored lower-cased; matched against
// key.toLowerCase() at scan time (E.2).
//
// session_id / sw_session_id (FINDING 2 fix, 2026-06-25): the bundle's
// session id is `s_<13-digit Date.now()>_<rand>` — a benign PSEUDONYMOUS id
// that the live bundle already sends to GA4 today, NOT PII. Its 13 consecutive
// digits false-positive the phone value-shape pattern (§B), so the valve would
// strip it — a regression. Exempting it from the VALUE scan ONLY restores the
// existing non-PII behavior. The hard PII denylist (§A: leadName/leadEmail/
// leadPhone/leadMessage) is UNTOUCHED — a key named lead_* is still blocked by
// E.1 regardless of this exemption; only the §B value-shape scan is skipped for
// these explicitly-pseudonymous keys.
//
// sw_uid (r36, 2026-12-21; found by the rev 36 review): our own random id `u_<uuid>`. In about 9 of 100 random uuids the
// digits run long enough, hyphens skipped, to look like a phone number, so every GA4 event of those visitors went out
// without its join key, for good. Same reason as session_id; the exemption is by exact value shape.
const VALUE_SCAN_EXEMPT_KEYS = new Set([
    'session_id',
    'sw_session_id',
]);
// The value is still checked: only the exact shape of our own id skips the scan, so nothing else can ride under this key.
const SW_UID_VALUE_RE = /^u_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ----- §C. Inference GA4 posture (the DEFERRED Ryan decision lands here) ------
// W0-1 confirmed the scoring ledger is DORMANT, so `primary_topic_cluster` is
// pushed to GA4 as `unassigned` today (inert). Wiring C2-parent (BW1-C) makes
// it carry REAL clinical-area values — at which point a health-adjacent
// inference begins entering GA4. Ryan deferred the keep/coarsen/pull call to
// THIS build (per MASTER-PLAN §0 + the Gate-B0 decision). The valve implements
// all three so HQ/Ryan can SET the posture without a code change; the DEFAULT
// is the safest (deny), matching the strict new-build rule. DO NOT treat the
// default as the decision — see SURFACE-TO-HQ-ga4-posture.md.
//
//   'deny'    — strip it from every GA4 push (safest; strict new-build rule).
//   'coarsen' — replace the specific cluster with a generic boolean signal
//               `has_topic_interest:true` (presence-only; no clinical area).
//   'allow'   — pass the cluster value as an anonymous aggregate event-param
//               (the pre-existing behaviour; §0 "accepted residual" — but note
//               §0 was decided when the value was always 'unassigned').
//
// NOTE: posture NEVER overrides the PII exclusion. Even under 'allow', the
// cluster rides GA4 only as an anonymous aggregate — PII is still stripped, so
// it can never be attached to a named person via this path (the dual-standard).
const GA4_INFERENCE_POSTURE = {
    primaryTopicCluster:    'deny',   // <-- Decision C set 'allow' at deploy.
    primaryServiceInterest: 'deny',   // <-- Decision C set 'allow' at deploy.
    primaryModality:        'deny',   // <-- Decision C set 'allow' at deploy.
    topicConfidence:        'deny',   // <-- Decision C set 'allow' at deploy.
    serviceConfidence:      'deny',   // <-- Decision C set 'allow' at deploy.
    modalityConfidence:     'deny',   // <-- Decision C set 'allow' at deploy.
    // every other inference field stays hard-denied (in §A.2); only
    // primaryTopicCluster has a configurable knob because only it is pushed by
    // the pre-existing bundle path.
};

// Map every accepted spelling (camelCase storage form + snake_case dataLayer
// form) of a posture-governed key to its canonical posture key. A forbidden key
// present here is governed by GA4_INFERENCE_POSTURE rather than hard-denied; any
// forbidden key NOT present here (all PII, propensity, join keys, the other
// inferences) is unconditionally stripped.
const POSTURE_GOVERNED_KEYS = {
    'primarytopiccluster':      'primaryTopicCluster',
    'primary_topic_cluster':    'primaryTopicCluster',
    'primaryserviceinterest':   'primaryServiceInterest',
    'primary_service_interest': 'primaryServiceInterest',
    'primarymodality':          'primaryModality',
    'primary_modality':         'primaryModality',
    'topicconfidence':          'topicConfidence',
    'topic_confidence':         'topicConfidence',
    'serviceconfidence':        'serviceConfidence',
    'service_confidence':       'serviceConfidence',
    'modalityconfidence':       'modalityConfidence',
    'modality_confidence':      'modalityConfidence',
};

// When posture is 'coarsen', the cluster key is replaced by this presence flag.
const COARSEN_FLAG_KEY = 'has_topic_interest';

// ----- §D. Default config + modes -----------------------------------------
const GA4_VALVE_DEFAULTS = {
    mode: 'enforce',               // 'enforce' (prod: strip+log) | 'strict' (dev/CI: throw)
    valueScan: true,               // run the value-shape PII scan (§B)
    inferencePosture: GA4_INFERENCE_POSTURE,
};

// Observability globals (mirror sw-embeds' __sw_embed_* counters).
function _bumpBlocked(n) {
    if (typeof globalThis !== 'undefined') {
        globalThis.__sw_ga4_valve_blocked = (globalThis.__sw_ga4_valve_blocked || 0) + (n || 1);
    }
}

// ----- §E. The gate -------------------------------------------------------
// assertGa4Safe(eventName, payload, opts) -> { ok, violations:[{key,reason,via}], cleaned }
//   - Never mutates the input payload (returns a new `cleaned` object).
//   - In 'strict' mode, throws on the FIRST violation (halt-and-surface).
//   - In 'enforce' mode, strips every violating key and returns ok:false with
//     the violation list (caller pushes `cleaned`, fail-safe).
function assertGa4Safe(eventName, payload, opts) {
    const cfg = Object.assign({}, GA4_VALVE_DEFAULTS, opts || {});
    const posture = Object.assign({}, GA4_INFERENCE_POSTURE, cfg.inferencePosture || {});
    const violations = [];
    const cleaned = {};

    if (!payload || typeof payload !== 'object') {
        return { ok: true, violations: [], cleaned: {} };
    }

    const keys = Object.keys(payload);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const lower = key.toLowerCase();
        const val = payload[key];

        // E.1 — hard denylist (exact key match, case-insensitive).
        if (GA4_FORBIDDEN_KEYS.has(lower)) {
            // §C posture exception for the 6 posture-governed inference keys (Decision C).
            const postureKey = POSTURE_GOVERNED_KEYS[lower];
            if (postureKey) {
                const p = posture[postureKey] || 'deny';
                if (p === 'allow') {
                    cleaned[key] = val;                       // anonymous aggregate
                    continue;
                }
                if (p === 'coarsen') {
                    const present = val != null && val !== '' && val !== 'unassigned';
                    cleaned[COARSEN_FLAG_KEY] = !!present;    // presence-only flag
                    continue;
                }
                // p === 'deny' -> fall through to violation.
            }
            violations.push({ key: key, reason: 'forbidden_field', via: 'denylist' });
            _failOrStrip(cfg, eventName, key, 'forbidden_field');
            continue;
        }

        // E.2 — value-shape PII scan (defense-in-depth).
        if (cfg.valueScan && typeof val === 'string' && !VALUE_SCAN_EXEMPT_KEYS.has(lower)
            && !(lower === 'sw_uid' && SW_UID_VALUE_RE.test(val))) {
            const hit = _piiValueHit(val);
            if (hit) {
                violations.push({ key: key, reason: 'pii_value_' + hit, via: 'value_scan' });
                _failOrStrip(cfg, eventName, key, 'pii_value_' + hit);
                continue;
            }
        }

        // E.3 — passes the gate.
        cleaned[key] = val;
    }

    if (violations.length) _bumpBlocked(violations.length);
    return { ok: violations.length === 0, violations: violations, cleaned: cleaned };
}

function _failOrStrip(cfg, eventName, key, reason) {
    if (cfg.mode === 'strict') {
        throw new Error(
            '[sw-ga4-valve] DEFECT: forbidden field "' + key + '" (' + reason +
            ') on GA4-bound event "' + (eventName || '?') +
            '". Two-store rule violation — halting. (strict mode)'
        );
    }
    // enforce mode: strip + log, never fail-open.
    if (typeof console !== 'undefined' && console.error) {
        console.error('[sw-ga4-valve] blocked "' + key + '" (' + reason +
            ') from GA4 event "' + (eventName || '?') + '" — stripped (enforce mode).');
    }
}

function _piiValueHit(str) {
    for (let i = 0; i < PII_VALUE_PATTERNS.length; i++) {
        if (PII_VALUE_PATTERNS[i].re.test(str)) return PII_VALUE_PATTERNS[i].name;
    }
    return null;
}

// isForbiddenForGa4(key) -> boolean   (helper for code-review tooling, F4)
function isForbiddenForGa4(key) {
    return GA4_FORBIDDEN_KEYS.has(String(key).toLowerCase());
}

// getForbiddenList() -> string[]   (the canonical list handed to WS-F, F4/GTM
// audit Checkpoint 2). Returns the sorted unique denylist.
function getForbiddenList() {
    return Array.from(GA4_FORBIDDEN_KEYS).sort();
}

// ----- §F. Integration hook (HQ wires at Gate B1; this module pushes nothing)
// installGa4Valve(swPush, opts) -> wrapped push function.
// Returns a function with the SAME signature as sw_push(eventName, params) that
// runs params through assertGa4Safe() before delegating to the real sw_push.
// HQ decides whether to wrap sw_push globally or to gate only the GA4-bound
// pushes; the recommended posture is to gate the single sanctioned entry point
// (sw_push) so every dataLayer push is filtered by construction.
function installGa4Valve(swPush, opts) {
    if (typeof swPush !== 'function') {
        throw new Error('[sw-ga4-valve] installGa4Valve requires the real sw_push function');
    }
    return function gatedPush(eventName, params) {
        const res = assertGa4Safe(eventName, params, opts);
        // In enforce mode, push the cleaned payload (forbidden keys stripped).
        return swPush(eventName, res.cleaned);
    };
}

// ----- §G. Test-only reset of the blocked counter -------------------------
function __resetValveCountersForTest() {
    if (typeof globalThis !== 'undefined') globalThis.__sw_ga4_valve_blocked = 0;
}

// ============================================================================
// THE 5 ENFORCEMENT CHECKPOINTS (WS-D §2.3 / WS-F §2.1) — where each lives:
//   1. Bundle-level field allowlist (PRIMARY) ......... THIS MODULE (assertGa4Safe).
//   2. GTM container audit ............................ getForbiddenList() feeds WS-F's
//                                                       audit checklist (F4). No GA4
//                                                       tag/variable may reference a
//                                                       key on the denylist.
//   3. Bridge direction is one-way by construction .... the ingest bridge (BW1-A)
//                                                       POSTs the profile+PII to Store B
//                                                       and NEVER calls sw_push with PII;
//                                                       lint: no GA4_FORBIDDEN_* key may
//                                                       appear in a dataLayer push from
//                                                       sw-forms.js (code-review gate F4).
//   4. No re-identification pipeline .................. architectural (WS-F Checkpoint 4):
//                                                       no job maps GA4 sw_uid -> Store B
//                                                       name. The data side is enforced
//                                                       here — the name never reaches GA4,
//                                                       so the reverse join has no source.
//   5. Inference dual-standard ........................ §C posture: an inference may ride
//                                                       GA4 only as an anonymous aggregate
//                                                       (never attached to PII, which is
//                                                       structurally excluded). Decision C
//                                                       (Ryan 2026-06-25): the 6-key set is
//                                                       allowed as user-properties at
//                                                       deploy; module default stays deny.
// ============================================================================

    // ====== sw-forms ======
// ============================================================================
// sw-forms.js — Form interaction listeners (form_start, generate_lead, form_abandonment)
// ============================================================================
// Wix Forms widget renders containers with DOM id `form-{UUID}` and an
// `aria-label` attribute equal to the form's configured name. The submit
// button on Wix forms is `type="button"` (not `type="submit"`), so the
// standard `submit` event cannot be observed. On successful submit, Wix
// performs a hard page navigation to `/confirmation` — verified via live
// site crawl on Apr 24 2026. This module exploits both facts:
//
//   1. form_start       — first user interaction with a form container
//                         (focusin / input / change). One-shot per form_id
//                         per page load. Writes attribution to sessionStorage.
//
//   2. generate_lead    — fired by bootstrap when page_path === '/confirmation'.
//                         Reads sessionStorage for a recent submit-click that
//                         occurred inside a form container, and attributes
//                         the lead to form_name / form_type / service_context.
//                         If no pending submit is present, fires a fallback
//                         generate_lead with form_name = 'unknown_form' so
//                         GA4 conversion counts stay complete.
//
//   3. form_abandonment — fired on beforeunload / visibilitychange (hidden) /
//                         SPA nav-away-from-/contact-style-page when a
//                         form_start was recorded without a following submit.
//                         Suppressed when a pending-submit record exists
//                         (avoids false positives on the submit-nav path).
//
// sessionStorage keys:
//   sw_form_active          — { form_id, form_name, form_type,
//                               lead_value_estimate, service_context,
//                               ts_ms, fields_interacted, _abandoned_fired }
//   sw_form_pending_submit  — { form_id, form_name, form_type,
//                               lead_value_estimate, service_context,
//                               click_ts_ms }
//
// r36 (2026-12-21, UBA-HQ order action 15): form_abandonment also says WHICH field the visitor was in
// (configured label, position, Wix field uuid, whether anything was entered), never what was typed. These
// keys go to the visit log only, not to the dataLayer / GA4 (pushWithVisitExtra in sw-visit-log.js).
//   - the label is read from Wix's own label element, NEVER from the input, its value or its placeholder;
//   - for a dropdown, the date picker or a file field, "entered" means opened or clicked: what was picked is not read;
//   - abandon_seq numbers the abandonments of this tab session (1, 2, ...);
//   - a visitor who switches tabs, comes back and types again gets a second visit-log row with a higher
//     abandon_seq (visit log only; GA4 keeps one event per form start, as before);
//   - a record copied into a new tab (browsers clone sessionStorage) no longer fires from that tab;
//   - a record left by an earlier page load never fires, not even after a submit that did not go through;
//   - a click on a button inside a field (State and Subject dropdowns, the phone field's country code, the calendar) is
//     no longer taken for the submit button, which used to hide an abandonment in the 10 s after it;
//   - a submit is credited to the form whose button was clicked, on a page with two forms too;
//   - an in-site page change fires while the form's page is still current, so the row sits on that page.
//
// The `_sw_attribution_source` debug dimension on generate_lead lets us
// separate well-attributed leads from confirmation-page fallbacks in GA4.
// ============================================================================

const SW_FORM_ACTIVE_KEY         = 'sw_form_active';
const SW_FORM_PENDING_SUBMIT_KEY = 'sw_form_pending_submit';
const SW_FORM_SUBMIT_WINDOW_MS   = 10000;   // submit-click -> /confirmation nav budget
const SW_FORM_SUBMIT_SETTLE_MS   = 3000;    // r36: a click inside a field this soon after a submit is not a new attempt
const SW_FORM_ABANDON_MIN_AGE_MS = 1500;    // ignore abandonments under 1.5s (page churn)
const SW_FORM_ABANDON_N_KEY      = 'sw_form_abandon_n';   // r36: abandonments so far in this tab session
const SW_FORM_FIELD_SEL          = '[data-field-type]';
const SW_FORM_SUBMIT_TYPE        = 'SUBMIT_BUTTON';
const SW_FORM_FIELD_UUID_RE      = /^form-field-(?:input|label)-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
const SW_FORM_LABEL_MAX          = 40;

// r36, in memory on purpose (a cloned tab gets the sessionStorage record but not these):
let _swFormOwned  = 0;       // ts_ms of the active record this page load wrote; 0 = none (a record with another ts_ms is not ours)
let _swFormPaused = null;    // the record as it stood when an abandonment fired; reopened if typing resumes

// ----- Helpers -----------------------------------------------------------

// Map a Wix form container to a canonical form_name. STRICT: the container
// id must match /^form-{UUID}$/ exactly (excludes Wix field wrappers like
// form-field-input-*, form-field-label-*, form-field-error-*) AND the UUID
// must be registered in FORM_NAME_BY_ID. Returns null for anything that
// doesn't qualify — callers should bail early on null.
//
// Why strict: the [id^="form-"] DOM selector used by initFormListeners is
// deliberately broad to survive Wix's async hydration. resolveFormName is
// the gate that prevents field wrappers and unregistered forms from
// generating form_start / form_abandonment / generate_lead noise.
function resolveFormName(containerEl) {
    if (!containerEl) return null;
    const id = containerEl.id || '';
    const m = id.match(/^form-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i);
    if (!m) return null;
    const uuid = m[1].toLowerCase();
    return FORM_NAME_BY_ID[uuid] || null;
}

function resolveFormMeta(formName) {
    return FORM_META[formName] || FORM_META.unknown_form || { form_type: 'other', lead_value_estimate: 0 };
}

// Snapshot the current page_context for form attribution. Travels with the
// form across page nav via sessionStorage so generate_lead knows which
// service/clinician/assessment the user was viewing when they converted.
function buildFormServiceContext() {
    const ctx = window.__sw_context || {};
    return {
        service_name:        ctx.service_name        || '',
        service_category:    ctx.service_category    || '',
        clinician_name:      ctx.clinician_name      || '',
        clinician_role:      ctx.clinician_role      || '',
        assessment_name:     ctx.assessment_name     || '',
        page_type_at_form:   ctx.page_type           || '',
        page_path_at_form:   ctx.page_path           || ''
    };
}

// ----- r36: which field --------------------------------------------------
function _swFormPath() {
    return ((window.location && window.location.pathname) || '').toLowerCase().replace(/\/$/, '') || '/';
}

// Wix wraps every field, and the submit button, in one element with data-field-type (all 18 live forms, 2026-12-21).
// The field an element belongs to, or null: the submit button, the form's own padding, or markup without wrappers. No
// guessing from other attributes: a dropdown has no form-field-input id, so counting ids gave wrong positions.
function _swFieldOf(containerEl, target) {
    let el = (target && target.closest) ? target.closest(SW_FORM_FIELD_SEL) : null;
    if (!el || !containerEl.contains(el)) return null;
    for (let up = el.parentElement && el.parentElement.closest(SW_FORM_FIELD_SEL); up && containerEl.contains(up);
         up = up.parentElement && up.parentElement.closest(SW_FORM_FIELD_SEL)) el = up;
    return (el.getAttribute('data-field-type') === SW_FORM_SUBMIT_TYPE) ? null : el;
}

// The Wix field uuid: from the input's id, or (dropdowns) from the label the control points at.
function _swFieldUuid(fieldEl) {
    const inp = fieldEl.querySelector('[id^="form-field-input-"]');
    const lab = inp ? null : fieldEl.querySelector('[aria-labelledby^="form-field-label-"]');
    const m = (inp ? inp.id : lab ? lab.getAttribute('aria-labelledby') : '').match(SW_FORM_FIELD_UUID_RE);
    return m ? m[1].toLowerCase() : '';
}

// The configured label of one field: the element Wix gives the id form-field-label-<field uuid>..., never the input, its
// value, its placeholder or a dropdown's chosen option. The required-field asterisk (aria-hidden) is left out.
// 'unlabeled' when there is none; '' when the text looks like an email address or a phone number.
function _swFieldLabel(containerEl, fieldEl, uuid) {
    const lab = uuid ? containerEl.querySelector('[id^="form-field-label-' + uuid + '"]') : null;
    if (!lab || lab.contains(fieldEl) || lab.querySelector('input, textarea, select, button')) return 'unlabeled';
    let txt = '';
    for (let n = lab.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 1 && n.getAttribute('aria-hidden') === 'true') continue;
        txt += n.textContent || '';
    }
    txt = txt.replace(/\s+/g, ' ').trim().toLowerCase();
    if (!txt) return 'unlabeled';
    const safe = (typeof vlSafeStr === 'function') ? vlSafeStr(txt, 400) : null;
    return safe ? safe.slice(0, SW_FORM_LABEL_MAX).trim() : '';
}

// Which field an event happened in: id, label, position and how many fields the form shows. null when not in a field.
function _swFieldInfo(containerEl, target) {
    try {
        const el = _swFieldOf(containerEl, target);
        if (!el) return null;
        const all = containerEl.querySelectorAll(SW_FORM_FIELD_SEL);
        let index = 0, count = 0;
        for (let i = 0; i < all.length; i++) {
            if (_swFieldOf(containerEl, all[i]) !== all[i]) continue;
            count++;
            if (all[i] === el) index = count;
        }
        const uuid = _swFieldUuid(el);
        return { id: uuid, label: _swFieldLabel(containerEl, el, uuid), index: index, count: count };
    } catch (e) { /* never crash the page */ }
    return null;
}

// Remember the field on the active record. isInput: something was entered (an input / change event), or a button inside
// the field was clicked (dropdowns, the date and time picker, file upload).
function noteFormField(containerEl, ev, isInput) {
    try {
        const active = readJSON('session', SW_FORM_ACTIVE_KEY, null);
        if (!active || active.ts_ms !== _swFormOwned || active.form_id !== containerEl.id) return;
        const f = _swFieldInfo(containerEl, ev && ev.target);
        if (f) {
            active.last_field = f;
            if (isInput) {
                const done = active.fields_entered || [];
                const k = f.id || String(f.index);
                if (done.indexOf(k) === -1) done.push(k);
                active.fields_entered = done;
            }
        }
        if (isInput && active.first_input_trusted === undefined && ev && typeof ev.isTrusted === 'boolean') {
            active.first_input_trusted = ev.isTrusted;
        }
        if (f || isInput) writeJSON('session', SW_FORM_ACTIVE_KEY, active);
    } catch (e) { /* never crash the page */ }
}

// Push to the dataLayer as before, and hand `extra` to the visit log's copy of the same event only.
function _swPushForm(name, params, extra) {
    if (typeof pushWithVisitExtra === 'function') pushWithVisitExtra(name, extra, function () { sw_push(name, params); });
    else sw_push(name, params);
}

// ----- form_start --------------------------------------------------------
// In-memory per-page-load dedupe — form_start fires at most once per
// form_id. A fresh page load clears this flag by nature.
function handleFormStart(containerEl, ev) {
    if (!containerEl) return;
    if (containerEl.__sw_form_started) { _swReopenForm(containerEl, ev); return; }
    const formName = resolveFormName(containerEl);
    if (!formName) return;  // registered-UUIDs only
    containerEl.__sw_form_started = true;

    const formId   = containerEl.id || '';
    const meta     = resolveFormMeta(formName);
    const svcCtx   = buildFormServiceContext();

    _swPushForm('form_start', Object.assign(
        { form_name: formName, form_id: formId, form_type: meta.form_type },
        svcCtx
    ), (ev && typeof ev.isTrusted === 'boolean') ? { first_input_trusted: ev.isTrusted } : null);
    _swFormOwned = Date.now();
    _swFormPaused = null;

    writeJSON('session', SW_FORM_ACTIVE_KEY, {
        form_id:               formId,
        form_name:             formName,
        form_type:             meta.form_type,
        lead_value_estimate:   meta.lead_value_estimate,
        service_context:       svcCtx,
        ts_ms:                 _swFormOwned,
        fields_interacted:     1,
        _abandoned_fired:      false
    });
}

// r36: the visitor's abandonment already fired (they switched tabs, or came back to the page) and they are typing
// in the same form again. Reopen the record, so the visit log also learns the field they finally left from.
function _swReopenForm(containerEl, ev) {
    if (!_swFormPaused || _swFormPaused.form_id !== containerEl.id) return;
    // Coming back is not typing. Focus never reopens, and neither does 'change': it fires late, when the visitor leaves a
    // field they had typed in BEFORE the abandonment (found by the r36 browser test).
    if (!ev || ev.type !== 'input') return;
    if (readJSON('session', SW_FORM_ACTIVE_KEY, null)) return;
    const rec = _swFormPaused;
    _swFormPaused = null;
    rec._abandoned_fired = false;
    rec.reopened = true;
    writeJSON('session', SW_FORM_ACTIVE_KEY, rec);
    _swFormOwned = rec.ts_ms;
}

function handleFormFieldInteraction() {
    const active = readJSON('session', SW_FORM_ACTIVE_KEY, null);
    if (!active) return;
    active.fields_interacted = (active.fields_interacted || 0) + 1;
    writeJSON('session', SW_FORM_ACTIVE_KEY, active);
}

// ----- submit-click capture ---------------------------------------------
// Wix submit buttons are type="button", so we listen for button clicks
// inside the form container. Heuristic ignores cancel/close/reset buttons.
function handleFormSubmitClick(containerEl) {
    let active = readJSON('session', SW_FORM_ACTIVE_KEY, null);
    if (active && active.form_id !== containerEl.id) active = null;   // r36: another form's record must not name this submit
    const formName = (active && active.form_name) || resolveFormName(containerEl);
    if (!formName) return;  // registered-UUIDs only
    const meta     = resolveFormMeta(formName);
    const svcCtx   = (active && active.service_context) || buildFormServiceContext();

    writeJSON('session', SW_FORM_PENDING_SUBMIT_KEY, {
        form_id:              containerEl.id || (active && active.form_id) || '',
        form_name:            formName,
        form_type:            meta.form_type,
        lead_value_estimate:  meta.lead_value_estimate,
        service_context:      svcCtx,
        click_ts_ms:          Date.now()
    });

    // -- LCI (BW1-A A4): capture typed PII at submit-click into the transient
    //    sw_lead_pending sessionStorage hop, keyed to the write-once sw_uid.
    //    The form DOM is gone after Wix's hard-nav to /confirmation, so PII must
    //    be read here. SEPARATE code path from GA4 — NO PII enters dataLayer.
    //    Fail-safe: never let lead-capture crash the existing submit handler.
    try {
        if (typeof SWFormsLci !== 'undefined' && SWFormsLci.captureLeadPiiOnSubmitClick) {
            SWFormsLci.captureLeadPiiOnSubmitClick(
                containerEl, formName,
                (window.__sw_lci_deps || {})
            );
        }
    } catch (e) { /* non-fatal */ }
}

// ----- generate_lead (called from bootstrap on /confirmation) ----------
function maybeFireGenerateLead(currentPath) {
    if (currentPath !== '/confirmation') return;

    // Layer C: attribute the lead to the /info page that drove it (if recent).
    let leadInfo = {};
    try {
        const __r = window.sessionStorage.getItem('sw_last_info_topic');
        if (__r) {
            const __o = JSON.parse(__r);
            if (__o && __o.topic && (Date.now() - (__o.ts || 0)) <= 1800000) {
                leadInfo = { lead_source_info_topic: __o.topic, lead_source_info_service: __o.service || '' };
            }
        }
    } catch (e) {}

    const pending = readJSON('session', SW_FORM_PENDING_SUBMIT_KEY, null);

    if (!pending) {
        // Confirmation-page fallback: user landed here without a tracked
        // submit (deep link, refresh, or a submit we failed to instrument).
        // Still fire generate_lead so GA4 conversion counts stay complete.
        sw_push('generate_lead', Object.assign({
            form_name:               'unknown_form',
            form_type:               'other',
            lead_value_estimate:     0,
            currency:                'USD',
            value:                   0,
            _sw_attribution_source:  'confirmation_page_fallback'
        }, leadInfo));

        // -- LCI (BW1-A A4): assemble + POST the Store-B lead profile. On the
        //    no-pending fallback this self-skips (skipped:'no_lead_pending') —
        //    we never fabricate a PII row without a captured identity. NO PII is
        //    added to the GA4 push above. Best-effort; never blocks the user.
        try {
            if (typeof SWFormsLci !== 'undefined' && SWFormsLci.assembleAndPostLeadProfile) {
                SWFormsLci.assembleAndPostLeadProfile(
                    currentPath,
                    (window.__sw_lci_deps || {}),
                    (window.__sw_lci_config || {})
                );
            }
        } catch (e) { /* non-fatal */ }
        return;
    }

    const age = Date.now() - (pending.click_ts_ms || 0);
    const stale = age > SW_FORM_SUBMIT_WINDOW_MS;

    sw_push('generate_lead', Object.assign({
        form_name:               pending.form_name,
        form_id:                 pending.form_id,
        form_type:               pending.form_type,
        lead_value_estimate:     pending.lead_value_estimate,
        currency:                'USD',
        value:                   pending.lead_value_estimate || 0,
        _sw_attribution_source:  stale ? 'submit_click_stale' : 'submit_click_attribution'
    }, leadInfo, pending.service_context || {}));

    // -- LCI (BW1-A A4): assemble + POST the Store-B lead profile from the
    //    captured sw_lead_pending PII + this pending submit. SEPARATE path from
    //    the GA4 push above — NO PII enters dataLayer. Best-effort; never blocks.
    //    NOTE: this runs BEFORE the SW_FORM_PENDING_SUBMIT_KEY clear below so the
    //    assembler still sees the pending submit context.
    try {
        if (typeof SWFormsLci !== 'undefined' && SWFormsLci.assembleAndPostLeadProfile) {
            SWFormsLci.assembleAndPostLeadProfile(
                currentPath,
                (window.__sw_lci_deps || {}),
                (window.__sw_lci_config || {})
            );
        }
    } catch (e) { /* non-fatal */ }

    // Clear both keys — the journey is complete.
    try { window.sessionStorage.removeItem(SW_FORM_PENDING_SUBMIT_KEY); } catch (e) {}
    try { window.sessionStorage.removeItem(SW_FORM_ACTIVE_KEY);         } catch (e) {}
}

// ----- form_abandonment -------------------------------------------------
// Called from beforeunload, visibilitychange (hidden), and SPA nav-away. r36: the bootstrap's page-exit hooks call
// it first, right before the visit log is sent, so the row leaves with the page it belongs to.
// Suppressed when a pending-submit record exists so the submit-nav path
// doesn't double-fire abandonment + generate_lead.
function maybeFireFormAbandonment(reason) {
    const active = readJSON('session', SW_FORM_ACTIVE_KEY, null);
    if (!active) return;
    if (active._abandoned_fired) return;

    const pending = readJSON('session', SW_FORM_PENDING_SUBMIT_KEY, null);
    // r36: a record this page load did not write is a copy (a link opened in a new tab clones sessionStorage) and
    // must not fire again here.
    if (active.ts_ms !== _swFormOwned) return;
    if (reason === 'spa_navigate') {
        // r36: an address change that stays on the form's page (query, hash) is not leaving; /confirmation is success.
        const here = _swFormPath();
        if (here === '/confirmation') return;
        if (active.service_context && active.service_context.page_path_at_form === here) return;
    }
    if (pending && !pending.in_field) {   // r36: a click inside a field is not a submit
        const age = Date.now() - (pending.click_ts_ms || 0);
        if (age <= SW_FORM_SUBMIT_WINDOW_MS) return;  // submit in flight — wait for /confirmation
    }

    const timeInForm = Date.now() - (active.ts_ms || Date.now());
    if (timeInForm < SW_FORM_ABANDON_MIN_AGE_MS) {   // too quick — probably page-churn noise
        if (reason === 'spa_navigate') _swFormOwned = 0;   // r36: that page is gone; the next one must not fire it
        return;
    }

    active._abandoned_fired = true;
    writeJSON('session', SW_FORM_ACTIVE_KEY, active);

    const params = Object.assign({
        form_name:                active.form_name,
        form_id:                  active.form_id,
        form_type:                active.form_type,
        fields_interacted_count:  active.fields_interacted || 0,
        time_in_form_ms:          timeInForm,
        abandonment_reason:       reason
    }, active.service_context || {});

    const n = (parseInt(safeGetSession(SW_FORM_ABANDON_N_KEY, '0'), 10) || 0) + 1;
    safeSetSession(SW_FORM_ABANDON_N_KEY, String(n));
    const extra = { abandon_seq: n };
    if (typeof active.first_input_trusted === 'boolean') extra.first_input_trusted = active.first_input_trusted;
    const lf = active.last_field;
    if (lf) {
        extra.last_field_label = lf.label;
        extra.last_field_index = lf.index;
        extra.field_count = lf.count;
        if (lf.id) extra.last_field_id = lf.id;
        extra.last_field_had_input = (active.fields_entered || []).indexOf(lf.id || String(lf.index)) > -1;
    }

    if (active.reopened) {
        // GA4 already has this form start's one abandonment; only the visit log gets the later one.
        if (typeof recordVisitOnly === 'function') recordVisitOnly('form_abandonment', params, extra);
    } else {
        _swPushForm('form_abandonment', params, extra);
    }

    try { window.sessionStorage.removeItem(SW_FORM_ACTIVE_KEY); } catch (e) {}
    _swFormOwned = 0;
    _swFormPaused = (reason === 'spa_navigate') ? null : active;
}

// ----- Listener wiring --------------------------------------------------
function wireFormContainer(c) {
    if (!c || c.__sw_forms_wired) return;
    // registered-UUIDs-only: bail on Wix field wrappers and unregistered forms
    if (!resolveFormName(c)) return;
    c.__sw_forms_wired = true;

    // First interaction -> form_start. Capture phase so we see focus events
    // inside Wix's nested inputs.
    c.addEventListener('focusin', function (ev) { handleFormStart(c, ev); noteFormField(c, ev, false); }, true);
    c.addEventListener('input',   function (ev) { handleFormStart(c, ev); handleFormFieldInteraction(); noteFormField(c, ev, true); }, true);
    c.addEventListener('change',  function (ev) { handleFormStart(c, ev); handleFormFieldInteraction(); noteFormField(c, ev, true); }, true);

    // Submit-click capture. Wix uses type="button" buttons, so we key off
    // any button click within the container and reject obvious non-submit
    // controls by text content.
    c.addEventListener('click', function (ev) {
        const t = ev.target;
        if (!t) return;
        const btn = (t.closest && (t.closest('button') || t.closest('[role="button"]'))) || null;
        if (!btn) return;
        const inField = !!_swFieldOf(c, btn);   // r36: a dropdown, country code, calendar or upload button, not the submit button
        if (inField) noteFormField(c, ev, true);
        const txt = (btn.textContent || '').trim().toLowerCase();
        if (/^(cancel|close|reset|back|x)$/.test(txt)) return;
        if (inField) {   // a real submit made a moment ago is still on its way to /confirmation: leave its record alone
            const cur = readJSON('session', SW_FORM_PENDING_SUBMIT_KEY, null);
            if (cur && !cur.in_field && Date.now() - (cur.click_ts_ms || 0) < SW_FORM_SUBMIT_SETTLE_MS) return;
        }
        handleFormSubmitClick(c);
        if (inField) {
            const pend = readJSON('session', SW_FORM_PENDING_SUBMIT_KEY, null);
            if (pend) { pend.in_field = true; writeJSON('session', SW_FORM_PENDING_SUBMIT_KEY, pend); }
        }
    }, true);
}

function initFormListeners() {
    try {
        const containers = document.querySelectorAll('[id^="form-"]');
        for (let i = 0; i < containers.length; i++) wireFormContainer(containers[i]);
    } catch (e) { /* non-fatal */ }
}

// Deferred init — DOM isn't parsed yet when the HEAD script runs, AND Wix
// hydrates its Forms widget ASYNCHRONOUSLY after that. A single scan at
// DOMContentLoaded misses most forms. Empirically, on /contact a single
// post-DCL scan found 0 of 40 form containers (they were rendered later).
//
// Strategy:
//   1. Scan at DOMContentLoaded (or immediately if already past).
//   2. Scan again on window.load and on a short timer ladder
//      (500 / 1500 / 3500 ms) to cover slow Wix hydration.
//   3. MutationObserver on document.body so any form node added at any
//      later time (modal open, SPA nav, lazy load) gets wired on insertion.
//      Debounced with rAF to keep CPU cost trivial.
//
// wireFormContainer is doubly idempotent (the __sw_forms_wired property
// guard AND the resolveFormName registered-UUIDs filter), so re-scans are
// effectively free.
function initFormListenersWhenReady() {
    if (typeof document === 'undefined') return;

    // 1. Immediate / DOMContentLoaded scan
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFormListeners, { once: true });
    } else {
        initFormListeners();
    }

    // 2. window.load + timer ladder — belt-and-suspenders for Wix hydration
    if (window.addEventListener) {
        window.addEventListener('load', initFormListeners);
    }
    try { setTimeout(initFormListeners,  500); } catch (e) {}
    try { setTimeout(initFormListeners, 1500); } catch (e) {}
    try { setTimeout(initFormListeners, 3500); } catch (e) {}

    // 3. MutationObserver on document.body — catches late-added nodes.
    //    Runs for the life of the page so SPA nav / modal open / lazy load
    //    all flow through here. Debounced via rAF.
    function setupObserver() {
        if (!document.body || typeof MutationObserver !== 'function') return;
        if (window.__sw_forms_observer_installed) return;
        window.__sw_forms_observer_installed = true;
        let pending = false;
        const rAF = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
        const obs = new MutationObserver(function () {
            if (pending) return;
            pending = true;
            rAF(function () {
                pending = false;
                try { initFormListeners(); } catch (e) { /* non-fatal */ }
            });
        });
        try {
            obs.observe(document.body, { childList: true, subtree: true });
        } catch (e) { /* non-fatal */ }
    }
    if (document.body) {
        setupObserver();
    } else {
        document.addEventListener('DOMContentLoaded', setupObserver, { once: true });
    }
}

function initFormAbandonmentListeners() {
    if (window.__sw_form_abandonment_wired) return;
    window.__sw_form_abandonment_wired = true;

    window.addEventListener('beforeunload', function () {
        maybeFireFormAbandonment('beforeunload');
    });

    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
            maybeFireFormAbandonment('visibility_hidden');
        }
    });

    window.addEventListener('sw:navigate', function () {
        // SPA nav: if user moves off the form page without submitting,
        // that's abandonment. Slight delay so the new page_path is settled.
        setTimeout(function () {
            const p = (window.location && window.location.pathname || '').toLowerCase().replace(/\/$/, '') || '/';
            if (p === '/confirmation') return;  // success path, not abandonment
            maybeFireFormAbandonment('spa_navigate');
            // After nav, re-scan for form containers on the new page.
            initFormListeners();
        }, 50);
    });
}


    // ====== sw-screeners ======
// ============================================================================
// sw-screeners.js — Phase 3.4 (Option-2 privacy posture, 2026-04-25)
// Listener for assessment_score_interaction events from screener iframes
// ============================================================================
// The screener tools at /y-bocs, /asrs, /aq-10, /esq-r, /phq-9, /gad-7 are
// each rendered as a Wix HTML embed widget -- a cross-origin iframe whose
// `src` points at https://www-scienceworkshealth-com.filesusr.com/html/<hash>.html.
// The parent bundle CANNOT read into those iframes (browser cross-origin
// boundary, not a Wix limitation). The only viable path to fire
// assessment_score_interaction is for each screener's HTML embed source to
// call `parent.postMessage(...)` on score submission, and for the bundle to
// listen on the parent.
//
// PRIVACY POSTURE (Option 2, locked 2026-04-25):
//   This listener does NOT accept, log, or forward any of:
//     - score_value  (the user's raw screener result)
//     - score_band   (the categorical interpretation of the score)
//   Even if a screener emitter sends those fields, this listener strips them.
//   GA4, GTM, dataLayer -- nothing downstream of this listener ever sees a
//   user's screener result. The event is a "completed-a-screener" funnel
//   signal, not an outcome record.
//
// Emitter contract (paste at the bottom of each screener's "Calculate Score"
// handler -- see phase3-artifacts/screener-emitter-snippet.md for the
// universal snippet, identical across all 6 screeners):
//
//   parent.postMessage({
//       sw_event: 'assessment_score_interaction',
//       items_completed: <number>,           // optional, total items answered
//       time_to_complete_seconds: <number>   // optional, duration
//   }, 'https://www.scienceworkshealth.com');
//
// Emitters do NOT send assessment_name / assessment_category /
// assessment_age_range -- those are looked up on the parent side from
// ASSESSMENT_BY_PATH using the parent page's pathname. This keeps each
// screener's emitter snippet identical regardless of which screener it's in.
//
// Defenses:
//   1. Origin allowlist -- only messages from
//      https://www-scienceworkshealth-com.filesusr.com pass. All other
//      origins (and the special string "null" for sandboxed iframes) are
//      silently dropped.
//   2. Schema gate -- data must be an object with sw_event ===
//      'assessment_score_interaction'.
//   3. Path gate -- the parent must currently be on a known screener path
//      (one of the keys in ASSESSMENT_BY_PATH). A message arriving on, say,
//      /home is dropped (defensive: a stray message from any iframe, even
//      non-screener, is ignored unless we can confidently decorate it).
//   4. Score-strip -- if an emitter mistakenly sends `score_value` or
//      `score_band`, those fields are NEVER read into the payload. A
//      console.warn is emitted as a debuggability signal so the misconfigured
//      emitter can be fixed -- the score values themselves are never logged.
//   5. Numeric clamps -- items_completed 0..1000, time_to_complete_seconds
//      0..7200. Defends against bad emitter math.
//   6. Dedupe -- identical payload signature within 1500ms is dropped
//      (defends against double-fire if an emitter accidentally invokes
//      postMessage twice).
//
// Observability (window globals, useful for the smoke-test one-liner in
// REFERENCE.md):
//   window.__sw_screeners_listener_installed -- true once the message
//                                               listener is attached
//   window.__sw_screener_msgs_seen           -- counter of recognized
//                                               sw_event messages (passes
//                                               origin + schema gates)
//   window.__sw_screener_last_event          -- last accepted payload
//                                               { ts, path, payload }
// ============================================================================

const SW_SCREENER_ORIGIN     = 'https://www-scienceworkshealth-com.filesusr.com';
const SW_SCREENER_DEDUPE_MS  = 1500;
var __sw_screener_last_sig   = '';
var __sw_screener_last_ts    = 0;

function handleScreenerMessage(e) {
    // 1) Origin gate -- only Wix HTML embed iframe origin
    if (!e || e.origin !== SW_SCREENER_ORIGIN) return;

    // 2) Schema gate
    const data = e.data;
    if (!data || typeof data !== 'object') return;
    if (data.sw_event !== 'assessment_score_interaction') return;

    // Recognized -- count it (observability), even if downstream gates fail
    window.__sw_screener_msgs_seen = (window.__sw_screener_msgs_seen || 0) + 1;

    // 3) Score-strip defensive check.  If an emitter sent score data despite
    // the contract, log a console warning (without leaking the values) and
    // proceed -- the payload-build step below ignores those fields anyway.
    if (('score_value' in data) || ('score_band' in data)) {
        if (typeof console !== 'undefined') {
            console.warn('[sw] screener emitter sent score data — fields ignored per privacy policy. Update the emitter to drop score_value and score_band.');
        }
    }

    // 4) Path gate + decoration
    const path = (window.location && window.location.pathname || '').toLowerCase().replace(/\/$/, '') || '/';
    const meta = ASSESSMENT_BY_PATH[path];
    if (!meta) return;

    // 5) Numeric clamps for the only two emitter-provided fields we accept
    function clamp(n, lo, hi) { return Math.min(Math.max(n, lo), hi); }
    const itemsRaw = Number(data.items_completed);
    const items    = Number.isFinite(itemsRaw) ? clamp(itemsRaw, 0, 1000) : null;
    const timeRaw  = Number(data.time_to_complete_seconds);
    const seconds  = Number.isFinite(timeRaw) ? clamp(timeRaw, 0, 7200) : null;

    // 6) Dedupe (same exact payload within 1.5s = drop)
    const sig = path + '|' + items + '|' + seconds;
    const now = Date.now();
    if (sig === __sw_screener_last_sig && (now - __sw_screener_last_ts) < SW_SCREENER_DEDUPE_MS) {
        return;
    }
    __sw_screener_last_sig = sig;
    __sw_screener_last_ts  = now;

    // 7) Build payload + push.  Score data is never read.
    const payload = {
        assessment_name:      meta.assessment_name,
        assessment_category:  meta.assessment_category,
        assessment_age_range: meta.assessment_age_range
    };
    if (items   !== null) payload.items_completed = items;
    if (seconds !== null) payload.time_to_complete_seconds = seconds;

    try {
        sw_push('assessment_score_interaction', payload);
        window.__sw_screener_last_event = { ts: now, path: path, payload: payload };
    } catch (err) {
        if (typeof console !== 'undefined') {
            console.warn('[sw] screener push failed:', err);
        }
    }
}

function initScreenerListener() {
    if (window.__sw_screeners_listener_installed) return;
    window.__sw_screeners_listener_installed = true;
    window.addEventListener('message', handleScreenerMessage);
}

    // ====== sw-embeds ======
// ============================================================================
// sw-embeds.js — Phase 5 (Embed Tracking, 2026-04-29)
// Listener for embed_* events from Wix HTML embed iframes (cross-origin
// filesusr.com).
// ============================================================================
// Wix HTML embeds render inside cross-origin iframes hosted at
// https://www-scienceworkshealth-com.filesusr.com. The parent bundle's
// document-level click/form listeners can't see DOM events inside those
// iframes — that's a hard browser security boundary. Phase 5 closes the
// "dark zone" by having each embed paste a small wrapper snippet that
// auto-emits parent.postMessage on click/focus/submit; this listener catches
// those messages on the parent side, applies origin + schema + privacy
// filters, and forwards as embed_* events through sw_push (which merges the
// __sw_context envelope automatically).
//
// EVENT FAMILY (v1):
//   embed_click             — <button> or [data-sw-track] click
//   embed_link_click        — <a> click (split off because anchors carry href
//                             metadata; mirrors the cta_click vs outbound_click
//                             distinction the bundle already makes for parent
//                             clicks)
//   embed_form_field_focus  — <input>/<textarea>/<select> focus inside an
//                             embed-internal <form>
//   embed_form_submit       — embed-internal <form> submit
//
// PRIVACY POSTURE (locked 2026-04-29 per Phase 5 spec § 5):
//   - text fields are trimmed and clamped to 100 chars
//   - href is clamped to 500 chars (query string stripped if length exceeds)
//   - track_label clamped to 50 chars
//   - form_id and field_name clamped to 80 chars
//   - field_type must be in an allowlist; anything else collapses to 'other'
//   - FORM FIELD VALUES are never read by the wrapper and never accepted by
//     this listener — if a malformed wrapper sends payload.value, the field
//     is silently dropped and a console.warn fires as a debugging breadcrumb
//   - clipboard contents are never tracked
//   - email/phone literals inside button labels are NOT auto-redacted
//     (the 100-char cap is the only protection); marketing should not put
//     literal contact strings in a CTA label — see OPERATIONS.md
//
// Emitter contract (paste at top of any HTML embed body — see
// phase5-artifacts/embed-tracking-wrapper.html for the canonical snippet,
// identical across all retrofitted embeds):
//
//   <script>
//   var EMBED_ID = 'home-cta-bar-mid';   // ← change this per embed
//   // ... wrapper auto-installs capture-phase listeners on click/focusin/submit
//   //     and emits parent.postMessage with the universal envelope:
//   //     { sw_event, embed_id, embed_path, timestamp_ms, payload }
//   </script>
//
// COEXISTENCE WITH sw-screeners:
//   sw-screeners listens for sw_event === 'assessment_score_interaction';
//   sw-embeds listens for sw_event matching /^embed_[a-z_]+$/. Both attach
//   their own message handler to window — each silently drops messages not
//   in its event family. No overlap, independent dedupe windows.
//
// DEFENSES (parent-side, applied in order):
//   1. Origin allowlist — only filesusr.com passes; all other origins
//      (and the special "null" string for sandboxed iframes) drop silently.
//   2. Schema gate — data must be an object with sw_event matching
//      /^embed_[a-z_]+$/, embed_id a non-empty string, embed_path a string,
//      timestamp_ms a finite positive number, payload an object.
//   3. embed_id sanitization — non-matching chars replaced with _, sliced
//      to 80 chars.
//   4. Dedupe — signature sw_event|embed_id|JSON.stringify(payload).
//      Identical signature within 200ms drops. Window shorter than the
//      screener's 1500ms because clicks are higher-frequency than screener
//      submits.
//   5. Privacy strip — see § 5 of the spec; applied to every payload field
//      regardless of what the wrapper sent.
//   6. Push — sw_push(data.sw_event, finalPayload) with embed_id and
//      parent_path decoration. sw_push merges __sw_context downstream.
//
// OBSERVABILITY (window globals; smoke-test one-liner in REFERENCE.md):
//   window.__sw_embeds_listener_installed  — true once handler attached
//   window.__sw_embed_msgs_seen            — counter of accepted msgs (passed
//                                            origin + schema gates AND
//                                            survived dedupe + privacy strip)
//   window.__sw_embed_last_event           — { ts, embed_id, sw_event,
//                                              payload } of last accepted msg
//   window.__sw_embed_msgs_dropped         — counter of dropped msgs (origin,
//                                            schema, dedupe, or privacy fail);
//                                            useful for debugging stuck embeds
// ============================================================================

const SW_EMBED_ORIGIN     = 'https://www-scienceworkshealth-com.filesusr.com';
// SFC-W17 (2026-10-11): a Wix BLOG-POST HTML block renders from the site-id domains,
// not the site-HTML-element domain above (measured on the post preview:
// https://1ba77993-7be6-4bf6-b095-a368ce613415.usrfiles.com; the editor used the
// .filesusr.com twin). EXACT strings only -- never a suffix or wildcard match, so a
// page on any other Wix site can never feed this listener.
const SW_EMBED_ORIGINS = {
    'https://www-scienceworkshealth-com.filesusr.com': 1,
    'https://1ba77993-7be6-4bf6-b095-a368ce613415.usrfiles.com': 1,
    'https://1ba77993-7be6-4bf6-b095-a368ce613415.filesusr.com': 1
};
const SW_EMBED_DEDUPE_MS  = 200;
const SW_EMBED_ID_RE      = /^embed_[a-z_]+$/;
const SW_EMBED_ID_CHAR_RE = /[^a-z0-9_-]/g;
const SW_EMBED_FIELD_TYPES = {
    text: 1, email: 1, tel: 1, number: 1, password: 1,
    textarea: 1, select: 1, checkbox: 1, radio: 1,
    date: 1, time: 1, url: 1, search: 1, other: 1
};
var __sw_embed_last_sig   = '';
var __sw_embed_last_ts    = 0;

function sanitizeEmbedId(raw) {
    if (typeof raw !== 'string') return '';
    return raw.toLowerCase().replace(SW_EMBED_ID_CHAR_RE, '_').slice(0, 80);
}

function clampString(raw, max) {
    if (typeof raw !== 'string') return '';
    return raw.slice(0, max);
}

function trimAndClamp(raw, max) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/\s+/g, ' ').trim().slice(0, max);
}

function sanitizeHref(raw) {
    if (typeof raw !== 'string') return '';
    if (raw.length <= 500) return raw;
    // If overlong, prefer to keep the path and drop the query. If the path
    // alone is still > 500, hard slice.
    const qIdx = raw.indexOf('?');
    if (qIdx > 0 && qIdx <= 500) return raw.slice(0, qIdx);
    return raw.slice(0, 500);
}

function sanitizeFieldType(raw) {
    if (typeof raw !== 'string') return 'other';
    const lower = raw.toLowerCase();
    return SW_EMBED_FIELD_TYPES[lower] ? lower : 'other';
}

function bumpEmbedDropped() {
    window.__sw_embed_msgs_dropped = (window.__sw_embed_msgs_dropped || 0) + 1;
}

function handleEmbedMessage(e) {
    // 1) Origin gate -- only this site's Wix HTML embed iframe origins (exact match)
    if (!e || !Object.prototype.hasOwnProperty.call(SW_EMBED_ORIGINS, e.origin)) return;

    const data = e.data;

    // 2) Schema gate
    if (!data || typeof data !== 'object') return;
    if (typeof data.sw_event !== 'string' || !SW_EMBED_ID_RE.test(data.sw_event)) return;
    if (typeof data.embed_id !== 'string' || data.embed_id.length === 0) {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') console.warn('[sw] embed message rejected: missing embed_id');
        return;
    }
    if (typeof data.embed_path !== 'string') {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') console.warn('[sw] embed message rejected: missing embed_path');
        return;
    }
    const tsRaw = Number(data.timestamp_ms);
    if (!Number.isFinite(tsRaw) || tsRaw <= 0) {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') console.warn('[sw] embed message rejected: bad timestamp_ms');
        return;
    }
    if (!data.payload || typeof data.payload !== 'object') {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') console.warn('[sw] embed message rejected: missing payload');
        return;
    }

    // 3) embed_id sanitization
    const embedId = sanitizeEmbedId(data.embed_id);
    if (!embedId) {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') console.warn('[sw] embed message rejected: embed_id empty after sanitize');
        return;
    }

    const swEvent  = data.sw_event;
    const embedPath = clampString(data.embed_path, 200);

    // 4) Dedupe (same exact event+id+payload within 200ms = drop)
    const sig = swEvent + '|' + embedId + '|' + (function () {
        try { return JSON.stringify(data.payload); }
        catch (err) { return '[unstringifiable]'; }
    })();
    const now = Date.now();
    if (sig === __sw_embed_last_sig && (now - __sw_embed_last_ts) < SW_EMBED_DEDUPE_MS) {
        bumpEmbedDropped();
        return;
    }
    __sw_embed_last_sig = sig;
    __sw_embed_last_ts  = now;

    // 5) Privacy strip — defensively whitelist every field, regardless of
    // what the wrapper sent. Form field VALUES are never accepted; if the
    // wrapper attempted to send a `value` field, drop it loudly.
    const rawPayload = data.payload;
    const cleanPayload = {};

    if ('value' in rawPayload) {
        if (typeof console !== 'undefined') {
            console.warn('[sw] embed wrapper sent payload.value — dropped. Form values must never leave the iframe. Update the emitter.');
        }
        // Don't return — strip the field but accept the rest.
    }

    if (typeof rawPayload.tag === 'string') {
        cleanPayload.tag = clampString(rawPayload.tag.toUpperCase(), 16);
    }
    if (typeof rawPayload.text === 'string') {
        cleanPayload.text = trimAndClamp(rawPayload.text, 100);
    }
    if (typeof rawPayload.href === 'string') {
        cleanPayload.href = sanitizeHref(rawPayload.href);
    }
    if (typeof rawPayload.track_label === 'string') {
        cleanPayload.track_label = clampString(rawPayload.track_label, 50);
    }
    if (typeof rawPayload.is_external === 'boolean') {
        cleanPayload.is_external = rawPayload.is_external;
    }
    if (typeof rawPayload.opens_new_tab === 'boolean') {
        cleanPayload.opens_new_tab = rawPayload.opens_new_tab;
    }
    if (typeof rawPayload.link_rel === 'string') {
        cleanPayload.link_rel = clampString(rawPayload.link_rel, 80);
    }
    if (typeof rawPayload.form_id === 'string') {
        cleanPayload.form_id = clampString(rawPayload.form_id, 80);
    }
    if (typeof rawPayload.field_name === 'string') {
        cleanPayload.field_name = clampString(rawPayload.field_name, 80);
    }
    if ('field_type' in rawPayload) {
        cleanPayload.field_type = sanitizeFieldType(rawPayload.field_type);
    }

    // 6) Build final payload + push. Add embed_id, embed_path, parent_path
    // decoration here. parent_path is the parent window's pathname, distinct
    // from embed_path (which is the iframe's own pathname, almost always
    // /html/<hash>.html — kept for forensic value, low analytics signal).
    const parentPath = (window.location && window.location.pathname || '').toLowerCase().replace(/\/$/, '') || '/';

    const finalPayload = {
        embed_id:    embedId,
        embed_path:  embedPath,
        parent_path: parentPath
    };
    // Merge cleaned payload keys (after the envelope keys so a malformed
    // wrapper can't overwrite embed_id or parent_path).
    for (const k in cleanPayload) {
        if (Object.prototype.hasOwnProperty.call(cleanPayload, k)) {
            if (k === 'embed_id' || k === 'embed_path' || k === 'parent_path') continue;
            finalPayload[k] = cleanPayload[k];
        }
    }

    try {
        sw_push(swEvent, finalPayload);
        window.__sw_embed_msgs_seen = (window.__sw_embed_msgs_seen || 0) + 1;
        window.__sw_embed_last_event = {
            ts: now,
            embed_id: embedId,
            sw_event: swEvent,
            payload: finalPayload
        };
    } catch (err) {
        bumpEmbedDropped();
        if (typeof console !== 'undefined') {
            console.warn('[sw] embed push failed:', err);
        }
    }
}

function initEmbedListener() {
    if (window.__sw_embeds_listener_installed) return;
    window.__sw_embeds_listener_installed = true;
    window.addEventListener('message', handleEmbedMessage);
}

    // ========================================================================
    // Bootstrap — adapted from masterPage.js
    // ========================================================================
    // Computes session/page/user context envelope, stamps it on window.__sw_context,
    // and fires sw_page_context. On a brand-new user, also fires sw_first_visit.
    // On a brand-new session, also fires sw_session_start.
    //
    // Path D changes from the Velo original:
    //   - wixLocation.path/url  -> window.location.pathname
    //   - $w.onReady            -> DOMContentLoaded / immediate-ready
    //   - SPA nav hook          -> history.pushState patch + popstate listener
    //   - Removed unused imports (wix-window was never referenced in body)
    // ========================================================================
    function bootstrapTracking() {
        if (typeof window === 'undefined') return;   // SSR guard (defensive)
        window.dataLayer = window.dataLayer || [];

        // -- LCI sw_uid (BW1-D): mint/resolve the write-once first-party id
        //    BEFORE the first form scan, so every later module (sw-forms capture,
        //    the GA4 stream, the Store-B POST) sees the SAME value. Idempotent +
        //    memoised; never throws.
        try { getOrCreateSwUid(); } catch (e) { /* non-fatal */ }

        // -- LCI deps/config (BW1-A bridge): assemble ONCE per page so the two
        //    sw-forms.js call-sites can read them. `deps` wires the BW1-D id
        //    provider, the BW1-C scorer + snapshot, the BW1-A A5 assembler, and
        //    the A3 field resolver. `config.INGEST_URL` is a DEPLOY-TIME
        //    placeholder (Ryan picks the vendor/endpoint; HQ sets it at re-pin).
        if (typeof window.__sw_lci_deps === 'undefined') {
            window.__sw_lci_deps = {
                getOrCreateSwUid:     (typeof getOrCreateSwUid === 'function') ? getOrCreateSwUid : null,
                computePropensity:    (typeof computePropensity === 'function') ? computePropensity : null,
                buildFeatureSnapshot: (typeof buildFeatureSnapshot === 'function') ? buildFeatureSnapshot : null,
                assembleLeadProfile:  (window.SWLeadAssembler && window.SWLeadAssembler.assembleLeadProfile)
                                        ? window.SWLeadAssembler.assembleLeadProfile : null,
                resolveLeadFields:    (window.SWLeadFields && window.SWLeadFields.resolveLeadFields)
                                        ? window.SWLeadFields.resolveLeadFields : null,
                getJourneyForBridge:  (typeof getJourneyForBridge === 'function') ? getJourneyForBridge : null
            };
            window.__sw_lci_config = {
                INGEST_URL: 'https://us-central1-scienceworks-mcp.cloudfunctions.net/lci-lead-ingest',   // <-- HQ sets the real endpoint at deploy
                enabled: true,
                postTimeoutMs: 4000
            };
        }
        // (the sw-forms.js call-sites read window.__sw_lci_deps / .__sw_lci_config.)

        // -- Gather raw page signals --
        // Path D: pathname comes straight from window.location, lowercased and
        // trailing-slash-trimmed to normalize against the taxonomy tables.
        const rawPath = (window.location && window.location.pathname) || '/';
        const normalizedPath = rawPath.toLowerCase().replace(/\/$/, '') || '/';
        const search = (window.location && window.location.search) || '';
        const referrer = (typeof document !== 'undefined' && document.referrer) || '';
        const userAgent = (typeof navigator !== 'undefined' && navigator.userAgent) || '';

        const utm = getUtmParams(search);
        const pageType = getPageType(normalizedPath);
        const deviceClass = getDeviceClass(userAgent);
        const trafficSource = getTrafficSource(referrer, utm);
        const referrerDomain = getReferrerDomain(referrer);

        // -- First-touch bootstrap (idempotent; no-op on returning visitors) --
        // Path D fix: capture whether first-touch was already persisted BEFORE
        // we call maybeSetFirstTouchBootstrap. This lets sw_first_visit fire
        // exactly once per device (the localStorage scope) instead of once per
        // page of a new user's first session. Matches the masterPage.js comment
        // "Fires exactly once per device (controlled by first_traffic_source
        // being set)." Gate below reads this flag instead of session.is_new_user.
        const firstTouchWasAlreadySet = safeGetLocal('sw_ft_traffic_source', null) != null;

        maybeSetFirstTouchBootstrap(normalizedPath, referrer, utm, userAgent);

        // -- Session context --
        const session = initSessionContext(normalizedPath, referrer, utm);

        // -- Path taxonomy lookups --
        let serviceAttrs = {};
        let clinicianAttrs = {};
        let assessmentAttrs = {};
        if (SERVICE_BY_PATH[normalizedPath])    serviceAttrs    = SERVICE_BY_PATH[normalizedPath];
        if (CLINICIAN_BY_PATH[normalizedPath])  clinicianAttrs  = CLINICIAN_BY_PATH[normalizedPath];
        if (ASSESSMENT_BY_PATH[normalizedPath]) assessmentAttrs = ASSESSMENT_BY_PATH[normalizedPath];
        // -- first_service_viewed (Build-1): write-once first-touch service on a service page,
        //    set BEFORE getAllFirstTouchAttrs() so it lands in this same-page envelope. Setter is
        //    write-once + typeof-guarded; never throws.
        try { if (pageType === 'service' && serviceAttrs.service_name && typeof maybeSetFirstService === 'function') maybeSetFirstService(serviceAttrs.service_name); } catch (e) { /* non-fatal */ }

        // -- /info dynamic landing context (Layer A) --
        let infoAttrs = {};
        if (pageType === 'info_landing') {
            const infoSlug = normalizedPath.slice(6);
            infoAttrs = { info_topic: infoSlug, info_service: getInfoService(infoSlug) };
        }

        // -- Phase 2c.x: Blog post context (DOM scrape on /post/<slug>) ---
        let blogAttrs = {};
        if (pageType === 'blog_post') {
            try { blogAttrs = extractBlogContext(normalizedPath); } catch (e) { /* leave blank */ }
        }

        // -- WS-B Phase 2: journey breadcrumb — append a stub entry on page entry.
        // taxCtx = the taxonomy label for the current page, else ''. initEntry
        // self-finalizes any open prior entry (SPA safety) and never throws.
        var _swTaxCtx = (pageType === 'service' && serviceAttrs.service_name) ? serviceAttrs.service_name
                      : (pageType === 'clinician' && clinicianAttrs.clinician_name) ? clinicianAttrs.clinician_name
                      : (pageType === 'assessment_tool' && assessmentAttrs.assessment_name) ? assessmentAttrs.assessment_name
                      : (pageType === 'info_landing' && infoAttrs.info_topic) ? infoAttrs.info_topic
                      : '';
        try { initEntry({ path: normalizedPath, pageType: pageType, taxCtx: _swTaxCtx }); } catch (e) { /* non-fatal */ }

        // -- WS-B Phase 3: start per-page engaged-dwell + scroll accumulators.
        // Gated behind the same capture-enable flag as the breadcrumb; reset per
        // page, listeners bound once. finalizeEntry() reads them at exit. typeof-
        // guarded so a Phase-2-only bundle stays safe if these modules are absent.
        try { if (typeof initDwell === 'function') initDwell(); } catch (e) { /* non-fatal */ }
        try { if (typeof initScroll === 'function') initScroll(); } catch (e) { /* non-fatal */ }
        try { if (typeof initAttention === 'function') initAttention(); } catch (e) { /* non-fatal */ }  // WS-B Phase 3b
        // VLOG r35 (2026-12-20): session source on a session's first page, CTA view baseline, click + Calendly listeners.
        try { if (typeof initVisitLog === 'function') initVisitLog(referrer, utm); } catch (e) { /* non-fatal */ }

        // -- WS-B Phase 2: wire journey exit-flush ONCE per page load (mirrors the
        // sw-forms abandonment triple hook). visibilitychange->hidden = primary
        // (mobile/bfcache), pagehide = backstop, sw:navigate = SPA-exit. Idempotent.
        if (!window.__sw_journey_flush_wired) {
            window.__sw_journey_flush_wired = true;
            try {
                // r36 (2026-12-21): a form left unfinished is recorded BEFORE the page is closed and sent, so the row
                // leaves with the page it belongs to (it used to be written after the send, or on the next page).
                var swFormExit = function (reason) { try { if (typeof maybeFireFormAbandonment === 'function') maybeFireFormAbandonment(reason); } catch (e) {} };
                // VLOG (2026-12-19): flushVisitLog() sends the entry just finalized (sw-visit-log.js).
                document.addEventListener('visibilitychange', function () {
                    if (document.visibilityState === 'hidden') { swFormExit('visibility_hidden'); try { finalizeEntry(); } catch (e) {} try { if (typeof flushVisitLog === 'function') flushVisitLog(); } catch (e) {} }
                });
                window.addEventListener('pagehide',   function () { swFormExit('pagehide'); try { finalizeEntry(); } catch (e) {} try { if (typeof flushVisitLog === 'function') flushVisitLog(); } catch (e) {} });
                window.addEventListener('sw:navigate', function () { swFormExit('spa_navigate'); try { finalizeEntry(); } catch (e) {} try { if (typeof flushVisitLog === 'function') flushVisitLog(); } catch (e) {} });
            } catch (e) { /* non-fatal */ }
        }

        // -- LCI C2-parent (BW1-C): wire the scoring write-path (W0-1 DORMANT) -
        // Feed the topic/service/modality ledgers + distinct counts from the
        // page we just classified, BEFORE reading the winners below. Calls the
        // REAL sw-scoring primitives (updateScore/incrementCount/addDistinct,
        // already in scope). Slugs only, never PII. Fires once per page bootstrap.
        try {
            applyLedgerFeeds({ pageType: pageType, serviceAttrs: serviceAttrs,
                               assessmentAttrs: assessmentAttrs, blogAttrs: blogAttrs });
        } catch (err) { if (typeof console !== 'undefined') console.warn('[sw] scoring-feed failed:', err); }

        // -- Derived user properties from the scoring engine --
        const userProps = getAllUserProperties();
        const counts = getAllCounts();
        const firstTouch = getAllFirstTouchAttrs();

        // -- Build the context envelope --
        const context = {
            // Page-scope
            page_type:            pageType,
            page_path:            normalizedPath,
            info_topic:           infoAttrs.info_topic   || '',
            info_service:         infoAttrs.info_service || '',
            page_location:        (window.location && window.location.href) || '',

            // LCI sw_uid (BW1-D) — pseudonymous first-party id. ga4_allowed:true
            // (it is on the valve allowlist; it is NOT user_id, NOT PII). Rides
            // every GA4 push as the join key (D6).
            sw_uid:               (function(){ try { return getOrCreateSwUid(); } catch (e) { return ''; } })(),

            // Session-scope
            session_id:           session.session_id,
            session_number:       session.session_number,
            is_new_user:          session.is_new_user,
            is_new_session:       session.is_new_session,
            session_start_ts_ms:  session.session_start_ts_ms,
            entry_method:         session.entry_method,
            entry_page:           session.entry_page,
            session_page_count:   session.session_page_count,

            // Device / traffic
            device_class:         deviceClass,
            traffic_source:       trafficSource,
            referrer_domain:      referrerDomain,
            utm_source:           utm.utm_source   || '',
            utm_medium:           utm.utm_medium   || '',
            utm_campaign:         utm.utm_campaign || '',
            utm_content:          utm.utm_content  || '',
            utm_term:             utm.utm_term     || '',

            // Service / clinician / assessment (populated only on matching paths)
            service_name:              serviceAttrs.service_name              || '',
            service_category:          serviceAttrs.service_category          || '',
            service_variant:           serviceAttrs.service_variant           || '',
            service_modality:          serviceAttrs.service_modality          || '',
            clinician_name:            clinicianAttrs.clinician_name          || '',
            clinician_role:            clinicianAttrs.clinician_role          || '',
            clinician_specialty_primary: clinicianAttrs.clinician_specialty_primary || '',
            clinician_primary_service: clinicianAttrs.clinician_primary_service || '',
            clinician_specialties:     Array.isArray(clinicianAttrs.clinician_specialties)
                                        ? clinicianAttrs.clinician_specialties.join(',')
                                        : (clinicianAttrs.clinician_specialties || ''),
            clinician_takes_insurance: typeof clinicianAttrs.clinician_takes_insurance === 'boolean'
                                        ? clinicianAttrs.clinician_takes_insurance : '',
            clinician_accepting_new:   typeof clinicianAttrs.clinician_accepting_new === 'boolean'
                                        ? clinicianAttrs.clinician_accepting_new : '',
            assessment_name:           assessmentAttrs.assessment_name        || '',
            assessment_category:       assessmentAttrs.assessment_category    || '',
            assessment_age_range:      assessmentAttrs.assessment_age_range   || '',
            assessment_self_scoring:   typeof assessmentAttrs.assessment_self_scoring === 'boolean'
                                        ? assessmentAttrs.assessment_self_scoring : '',

            // Phase 2c.x: Blog post (populated only on /post/<slug> pages)
            post_slug:                 blogAttrs.post_slug                || '',
            post_title:                blogAttrs.post_title               || '',
            post_category:             blogAttrs.post_category            || '',
            post_author:               blogAttrs.post_author              || '',
            post_tags:                 blogAttrs.post_tags                || '',
            post_word_count:           blogAttrs.post_word_count          || 0,
            post_reading_time_minutes: blogAttrs.post_reading_time_minutes || 0,
            post_publish_date:         blogAttrs.post_publish_date        || '',
            post_days_since_publish:   blogAttrs.post_days_since_publish  || 0,
            post_update_date:          blogAttrs.post_update_date         || '',
            post_reviewed_by:          blogAttrs.post_reviewed_by         || '',
            post_topic_cluster:        blogAttrs.post_topic_cluster       || '',
            post_funnel_stage:         blogAttrs.post_funnel_stage        || '',

            // Derived user properties
            primary_topic_cluster:     userProps.primary_topic_cluster,
            topic_confidence:          userProps.topic_confidence,
            primary_service_interest:  userProps.primary_service_interest,
            service_confidence:        userProps.service_confidence,
            primary_modality:          userProps.primary_modality,
            modality_confidence:       userProps.modality_confidence,

            // Cumulative counts
            assessments_count:         counts.assessments_count,
            modalities_count:          counts.modalities_count,
            services_count:            counts.services_count,
            blog_posts_count:          counts.blog_posts_count,

            // First-touch (all 10 attributes — blanks until set)
            first_traffic_source:      firstTouch.first_traffic_source,
            first_utm_source:          firstTouch.first_utm_source,
            first_utm_medium:          firstTouch.first_utm_medium,
            first_utm_campaign:        firstTouch.first_utm_campaign,
            first_landing_page:        firstTouch.first_landing_page,
            first_referrer_domain:     firstTouch.first_referrer_domain,
            first_device_class:        firstTouch.first_device_class,
            first_blog_post_viewed:    firstTouch.first_blog_post_viewed,
            first_service_viewed:      firstTouch.first_service_viewed,
            first_clinician_viewed:    firstTouch.first_clinician_viewed
        };

        // Park the envelope on window so sw_push can merge it into every event.
        window.__sw_context = context;

        // -- Layer C: persist last /info topic for cross-page lead attribution --
        if (pageType === 'info_landing' && infoAttrs.info_topic) {
            try {
                window.sessionStorage.setItem('sw_last_info_topic', JSON.stringify({
                    topic: infoAttrs.info_topic, service: infoAttrs.info_service, ts: Date.now()
                }));
            } catch (e) {}
        }

        // -- Layer B: /info CTA click tracking (native Wix buttons; no embeds) --
        function swNearestSectionLabel(el) {
            try {
                let e = el;
                for (let i = 0; i < 14 && e; i++) {
                    const h = e.querySelector && e.querySelector('h1,h2');
                    if (h && (h.innerText || '').trim()) {
                        return (h.innerText || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
                    }
                    e = e.parentElement;
                }
            } catch (e) {}
            return '';
        }
        function initInfoCtaListener() {
            if (window.__sw_info_cta_wired) return;
            window.__sw_info_cta_wired = true;
            document.addEventListener('click', function (ev) {
                try {
                    const path = ((window.location && window.location.pathname) || '').toLowerCase();
                    if (path.indexOf('/info/') !== 0) return;
                    const a = ev.target && ev.target.closest && ev.target.closest('a[href], [class*="wixui-button"]');
                    if (!a) return;
                    let href = a.getAttribute('href') || '';
                    if (!href && a.querySelector) { const inner = a.querySelector('a[href]'); if (inner) href = inner.getAttribute('href') || ''; }
                    href = String(href);
                    const text = ((a.innerText || a.textContent || '') + '').trim().slice(0, 60);
                    let label = '';
                    if (href.toLowerCase().indexOf('tel:') === 0) label = 'call';
                    else if (href.indexOf('/contact') > -1) label = (text.toLowerCase().indexOf('start today') > -1) ? 'start_today' : 'book_consult';
                    else if (__sw_isConsultLink(href)) label = (text.toLowerCase().indexOf('start today') > -1) ? 'start_today' : 'book_consult';  // GRO-W7
                    else if (__sw_isBookingDeepLink(href)) label = (text.toLowerCase().indexOf('start today') > -1) ? 'start_today' : 'book_consult';  // SFC-W9
                    else if (href.indexOf('/meet-us') > -1 || href.indexOf('/team') > -1 || href.indexOf('/meet') > -1) label = 'meet_team';
                    if (!label) return;
                    var destType = href.toLowerCase().indexOf('tel:') === 0 ? 'phone'
                                 : ((href.indexOf('/contact') > -1 || __sw_isConsultLink(href)) ? 'contact_form'  // GRO-W7
                                 : (__sw_isBookingDeepLink(href) ? 'assessment_scheduler'  // SFC-W9
                                 : ((href.indexOf('/meet-us') > -1 || href.indexOf('/team') > -1 || href.indexOf('/meet') > -1) ? 'team_page' : '')));
                    sw_push('info_cta_click', {
                        cta_label: label,
                        cta_location: swNearestSectionLabel(a),
                        cta_destination_type: destType,
                        cta_text: text,
                        link_url: href.split('?')[0].slice(0, 80)
                    });
                } catch (e) {}
            }, true);
        }
        try { initInfoCtaListener(); } catch (e) {}

        // -- Initial dataLayer push --
        sw_push('sw_page_context', { page_view_trigger: true });

        // -- Session-start one-shot --
        if (session.is_new_session) {
            sw_push('sw_session_start', {});
        }

        // -- First-visit one-shot --
        // Path D fix: gate on !firstTouchWasAlreadySet (captured before
        // maybeSetFirstTouchBootstrap ran). This fires sw_first_visit exactly
        // once per device — on the single page-load that flipped first-touch
        // from "not set" to "set". Prior Velo behavior used session.is_new_user
        // which fired on every page of a new user's first session (3-10x
        // over-count). Aligned with masterPage.js intent comment.
        if (!firstTouchWasAlreadySet) {
            sw_push('sw_first_visit', {});
        }

        // -- Phase 3.3: Forms ---------------------------------------------
        // generate_lead fires on /confirmation (the single success URL for
        // every Wix form on the site), keyed off sessionStorage attribution
        // written when the user clicked submit. Abandonment + form_start
        // listeners get wired once per page load; SPA-nav re-bootstrap
        // re-wires for new-page forms.
        try { maybeFireGenerateLead(normalizedPath); } catch (e) { /* non-fatal */ }
        try { initFormListenersWhenReady();         } catch (e) { /* non-fatal */ }
        try { initFormAbandonmentListeners();       } catch (e) { /* non-fatal */ }

        // -- Phase 3.4: Screeners ---------------------------------------
        // The screener tools at /asrs, /y-bocs, /aq-10, /esq-r, /phq-9,
        // /gad-7 run inside Wix HTML embed iframes hosted on
        // *.filesusr.com -- cross-origin to the parent page. The bundle
        // cannot reach into those iframes, so each screener's HTML embed
        // is responsible for posting a message to the parent on submit;
        // this listener catches it and forwards as
        // assessment_score_interaction. Idempotent -- safe to call on
        // every SPA-nav re-bootstrap.
        try { initScreenerListener();              } catch (e) { /* non-fatal */ }

        // -- Phase 5: Embed tracking ------------------------------------
        // Same cross-origin pattern as Phase 3.4, generalized: any Wix
        // HTML embed (filesusr.com iframe) on the site can paste the
        // canonical wrapper snippet (phase5-artifacts/embed-tracking-
        // wrapper.html) at the top of its body and instantly opt into
        // tracking. Wrapper auto-emits parent.postMessage on click,
        // focusin, and submit; this listener applies origin + schema +
        // privacy filters and forwards as embed_click,
        // embed_link_click, embed_form_field_focus, or embed_form_submit
        // through sw_push. Idempotent -- safe to call on every SPA-nav
        // re-bootstrap. Coexists with initScreenerListener -- each owns
        // its own message-event family with no overlap.
        try { initEmbedListener();                 } catch (e) { /* non-fatal */ }

        // -- Phase 2c.x: Click context handler ---------------------------
        try { initClickContext();                  } catch (e) { /* non-fatal */ }

        // -- r36 (2026-12-21): clicks on links to our own pages (visit log only). Must stay the LAST click listener
        // wired here: it skips a click the listeners above already recorded as a CTA click.
        try { if (typeof initVisitLinkClicks === 'function') initVisitLinkClicks(); } catch (e) { /* non-fatal */ }
    }

    // ------------------------------------------------------------------------
    // Trigger: fire bootstrap as soon as the DOM is far enough along for
    // document.referrer and window.location to be authoritative. In HEAD
    // context this is typically immediate (DOM is parsing, but location +
    // referrer are already settled). If readyState is 'loading', defer to
    // DOMContentLoaded for a belt-and-suspenders guarantee.
    // ------------------------------------------------------------------------
    function initBootstrap() {
        try { bootstrapTracking(); }
        catch (err) {
            // Tracking must never crash the page. Log and bail.
            if (typeof console !== 'undefined') {
                console.warn('[sw] bootstrap failed:', err);
            }
        }
    }

    // ------------------------------------------------------------------------
    // LCI GA4 ONE-WAY VALVE (BW1-D D8) — install BEFORE the first push.
    // ------------------------------------------------------------------------
    // The load-bearing compliance gate. sw_push() merges window.__sw_context
    // into EVERY payload, so the health-adjacent `primary_topic_cluster`
    // user-property rides in via the context merge, NOT via params — therefore
    // the valve MUST gate the FINAL merged payload at the true GA4 boundary:
    // window.dataLayer.push. We wrap it so assertGa4Safe() runs on the merged
    // object before it reaches the dataLayer (and thus GTM/GA4). PII + every
    // named-person inference is stripped/blocked by construction; sw_uid rides
    // pseudonymously.
    //
    // POSTURE (Ryan's Gate-B1 ruling, surfaced by BW1-D SURFACE-TO-HQ): ALLOW /
    // user-property form for primary_topic_cluster — it passes through the valve
    // as an anonymous aggregate. (`form: 'user_property'` is the GTM-side shape:
    // GTM reads primary_topic_cluster off the dataLayer as a GA4 user-property,
    // unchanged from the pre-existing push. The bundle's only job is to let the
    // value ride the dataLayer, which `allow` does.) The PII strip stays
    // enforced regardless of posture (dual-standard; valve test 5b).
    var __SW_GA4_VALVE_OPTS = {
        mode: 'enforce',
        valueScan: true,
        inferencePosture: { primaryTopicCluster: 'allow', primaryServiceInterest: 'allow',
                            primaryModality: 'allow', topicConfidence: 'allow',
                            serviceConfidence: 'allow', modalityConfidence: 'allow' },
        form: 'user_property'   // DECISION C: all 6 inferences ride as GA4 user-properties (GTM-side shape; documentary)
    };
    try {
        if (typeof assertGa4Safe === 'function') {
            window.dataLayer = window.dataLayer || [];
            if (!window.__sw_ga4_valve_installed) {
                window.__sw_ga4_valve_installed = true;
                var __sw_real_dl_push = window.dataLayer.push.bind(window.dataLayer);
                window.dataLayer.push = function (payload) {
                    try {
                        if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
                            var __res = assertGa4Safe(payload.event, payload, __SW_GA4_VALVE_OPTS);
                            // VLOG r35 (2026-12-20): the visit log copies allowlisted interactions AFTER the valve cleaned them.
                            try { if (typeof recordVisitEvent === 'function') recordVisitEvent(__res.cleaned); } catch (e) {}
                            return __sw_real_dl_push(__res.cleaned);
                        }
                    } catch (e) {
                        // strict-mode throw or any valve error must NOT crash the
                        // page; fall through to a raw push only in that defensive
                        // case (enforce mode never throws, so this is dev-only).
                        if (typeof console !== 'undefined') console.warn('[sw] ga4 valve error:', e);
                    }
                    return __sw_real_dl_push(payload);
                };
            }
        }
    } catch (e) { if (typeof console !== 'undefined') console.warn('[sw] ga4 valve install failed:', e); }

    // Run bootstrap SYNCHRONOUSLY. As a HEAD custom embed this executes during
    // head parsing, before GTM's async gtm.js fetches — which means our dataLayer
    // pushes (sw_page_context, sw_session_start, sw_first_visit) are queued
    // before GTM reads the queue. The IIFE-level __sw_bootstrap_loaded guard at
    // the top of this file prevents re-entry if the embed is injected twice.
    initBootstrap();

    // ------------------------------------------------------------------------
    // SPA nav hook — Wix uses client-side nav for in-site links. We patch
    // history.pushState and listen for popstate, dispatching a custom
    // sw:navigate event that re-runs bootstrap. This causes session_page_count
    // to increment and sw_page_context to re-fire with the new page_path.
    //
    // sw_first_visit and sw_session_start are gated by session-state flags,
    // so they don't re-fire on SPA nav — only the page-context event does.
    // ------------------------------------------------------------------------
    (function patchHistory() {
        try {
            const origPushState = history.pushState;
            const origReplaceState = history.replaceState;

            history.pushState = function () {
                const result = origPushState.apply(this, arguments);
                window.dispatchEvent(new Event('sw:navigate'));
                return result;
            };

            history.replaceState = function () {
                const result = origReplaceState.apply(this, arguments);
                window.dispatchEvent(new Event('sw:navigate'));
                return result;
            };

            window.addEventListener('popstate', function () {
                window.dispatchEvent(new Event('sw:navigate'));
            });

            window.addEventListener('sw:navigate', function () {
                // Re-run bootstrap. initSessionContext handles continuing-session
                // increments; first-touch is idempotent; session/first-visit
                // one-shots are gated by stored flags.
                initBootstrap();
            });
        } catch (err) {
            if (typeof console !== 'undefined') {
                console.warn('[sw] SPA nav patch failed:', err);
            }
        }
    })();

    // ------------------------------------------------------------------------
    // Expose the canonical dataLayer-push helper for later-phase DOM listeners
    // (forms, screeners, etc.) to call. Everything else stays private to the
    // IIFE — callers should never reach into session/scoring/taxonomy state
    // directly; they go through sw_push.
    // ------------------------------------------------------------------------
    window.sw_push = sw_push;

})();

export const PROJECT_FINDER_EVENT = "prosy:project-finder";

export type ProjectFinderResult = {
  category: string;
  timeline: string;
  summary: string;
};

export function dispatchProjectFinderResult(result: ProjectFinderResult) {
  window.dispatchEvent(
    new CustomEvent<ProjectFinderResult>(PROJECT_FINDER_EVENT, {
      detail: result,
    })
  );
}

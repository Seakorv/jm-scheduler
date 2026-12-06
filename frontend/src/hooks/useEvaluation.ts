import { useDebounce } from "use-debounce";
import { useProjectStore } from "../store/projectStore";
import { keepPreviousData, skipToken, useQuery } from "@tanstack/react-query";
import { evaluate } from "../api";

export function useEvaluation() {
  const project = useProjectStore((s) => s.project);
  const [debouncedProject] = useDebounce(project, 150);

  return useQuery({
    queryKey: ["evaluation", debouncedProject],
    queryFn: debouncedProject
      ? ({ signal }) => evaluate(debouncedProject, signal)
      : skipToken,
    placeholderData: keepPreviousData,
  });
}

import type {
  ErrorBody,
  Evaluation,
  NewProjectRequest,
  Project,
} from "./model/generated";

export class ApiError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

async function post<T>(
  url: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    const error = (await res.json()) as ErrorBody;
    throw new ApiError(error.code, error.message);
  }
  return (await res.json()) as T;
}

export function newProject(request: NewProjectRequest): Promise<Project> {
  return post<Project>("/api/project/new", request);
}

export function evaluate(
  project: Project,
  signal?: AbortSignal,
): Promise<Evaluation> {
  return post<Evaluation>("/api/evaluate", project, signal);
}

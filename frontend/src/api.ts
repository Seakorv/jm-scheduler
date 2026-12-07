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

async function postText<T>(
  url: string,
  body: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    signal,
  });
  if (!res.ok) {
    const error = (await res.json()) as ErrorBody;
    throw new ApiError(error.code, error.message);
  }
  return (await res.json()) as T;
}

async function post<T>(
  url: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<T> {
  return postText<T>(url, JSON.stringify(body), signal);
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

export function validateProject(text: string): Promise<Project> {
  return postText<Project>("/api/project/validate", text);
}

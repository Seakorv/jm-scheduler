import type { ErrorBody, NewProjectRequest, Project } from "./model/generated";

export class ApiError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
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

import type { Project } from "../../model/generated";

type EventSettingsFormProps = { project: Project };

export function EventSettingsForm({ project }: EventSettingsFormProps) {
  return (
    <div>
      <h3>{project.name}</h3>
    </div>
  );
}

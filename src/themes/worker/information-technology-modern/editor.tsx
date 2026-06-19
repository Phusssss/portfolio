"use client";

import { ITModernData, defaultData } from "./types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { EditorProps } from "@/types";

export function Editor({ data, onChange }: EditorProps) {
  const themeData: ITModernData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    projects: data?.projects ?? defaultData.projects,
  };

  function updateProfile(field: keyof ITModernData["profile"], value: string) {
    onChange({
      ...themeData,
      profile: { ...themeData.profile, [field]: value },
    });
  }

  function updateSocial(field: keyof ITModernData["social"], value: string) {
    onChange({
      ...themeData,
      social: { ...themeData.social, [field]: value },
    });
  }

  function updateSkills(skills: string[]) {
    onChange({ ...themeData, skills });
  }

  function addSkill(skill: string) {
    if (skill && !themeData.skills.includes(skill)) {
      updateSkills([...themeData.skills, skill]);
    }
  }

  function removeSkill(skill: string) {
    updateSkills(themeData.skills.filter((s) => s !== skill));
  }

  function addExperience() {
    onChange({
      ...themeData,
      experience: [
        ...themeData.experience,
        { company: "", position: "", duration: "", description: "" },
      ],
    });
  }

  function updateExperience(index: number, field: string, value: string) {
    const updated = [...themeData.experience];
    (updated[index] as any)[field] = value;
    onChange({ ...themeData, experience: updated });
  }

  function removeExperience(index: number) {
    onChange({
      ...themeData,
      experience: themeData.experience.filter((_, i) => i !== index),
    });
  }

  function addProject() {
    onChange({
      ...themeData,
      projects: [
        ...themeData.projects,
        {
          name: "",
          description: "",
          technologies: [],
          link: "",
          image: "",
          client: "",
          role: "",
          duration: "",
          detailChallenge: "",
          detailStrategy: "",
          detailResults: "",
        },
      ],
    });
  }

  function updateProject(index: number, field: string, value: any) {
    const updated = [...themeData.projects];
    (updated[index] as any)[field] = value;
    onChange({ ...themeData, projects: updated });
  }

  function removeProject(index: number) {
    onChange({
      ...themeData,
      projects: themeData.projects.filter((_, i) => i !== index),
    });
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-3">Profile</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input
              value={themeData.profile.name}
              onChange={(e) => updateProfile("name", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Title</label>
            <Input
              value={themeData.profile.title}
              onChange={(e) => updateProfile("title", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Bio</label>
            <Textarea
              value={themeData.profile.bio}
              onChange={(e) => updateProfile("bio", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input
              value={themeData.profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Location</label>
            <Input
              value={themeData.profile.location}
              onChange={(e) => updateProfile("location", e.target.value)}
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Social Links</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">GitHub</label>
            <Input
              value={themeData.social.github}
              onChange={(e) => updateSocial("github", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">LinkedIn</label>
            <Input
              value={themeData.social.linkedin}
              onChange={(e) => updateSocial("linkedin", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Twitter</label>
            <Input
              value={themeData.social.twitter}
              onChange={(e) => updateSocial("twitter", e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Website</label>
            <Input
              value={themeData.social.website}
              onChange={(e) => updateSocial("website", e.target.value)}
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Skills</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {themeData.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-md text-sm"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add a skill"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addSkill((e.target as HTMLInputElement).value);
                (e.target as HTMLInputElement).value = "";
              }
            }}
          />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Experience</h3>
          <Button variant="outline" size="sm" onClick={addExperience}>
            Add
          </Button>
        </div>
        <div className="space-y-4">
          {themeData.experience.map((exp, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-3">
                  <Input
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, "company", e.target.value)}
                  />
                  <Input
                    placeholder="Position"
                    value={exp.position}
                    onChange={(e) => updateExperience(index, "position", e.target.value)}
                  />
                  <Input
                    placeholder="Duration (e.g., 2020 - Present)"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, "duration", e.target.value)}
                  />
                  <Textarea
                    placeholder="Description"
                    value={exp.description}
                    onChange={(e) => updateExperience(index, "description", e.target.value)}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperience(index)}
                >
                  ×
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Projects</h3>
          <Button variant="outline" size="sm" onClick={addProject}>
            Add
          </Button>
        </div>
        <div className="space-y-4">
          {themeData.projects.map((project, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-3">
                  <Input
                    placeholder="Project Name"
                    value={project.name}
                    onChange={(e) => updateProject(index, "name", e.target.value)}
                  />
                  <Textarea
                    placeholder="Description"
                    value={project.description}
                    onChange={(e) => updateProject(index, "description", e.target.value)}
                  />
                  <Input
                    placeholder="Technologies (comma separated)"
                    value={(project.technologies || []).join(", ")}
                    onChange={(e) =>
                      updateProject(
                        index,
                        "technologies",
                        e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                      )
                    }
                  />
                  <Input
                    placeholder="Link"
                    value={project.link}
                    onChange={(e) => updateProject(index, "link", e.target.value)}
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <Input
                      placeholder="Client"
                      value={project.client || ""}
                      onChange={(e) => updateProject(index, "client", e.target.value)}
                    />
                    <Input
                      placeholder="Role"
                      value={project.role || ""}
                      onChange={(e) => updateProject(index, "role", e.target.value)}
                    />
                    <Input
                      placeholder="Duration"
                      value={project.duration || ""}
                      onChange={(e) => updateProject(index, "duration", e.target.value)}
                    />
                  </div>
                  <Textarea
                    placeholder="Detail: Challenge & Problem"
                    value={project.detailChallenge || ""}
                    onChange={(e) => updateProject(index, "detailChallenge", e.target.value)}
                  />
                  <Textarea
                    placeholder="Detail: Technical Strategy"
                    value={project.detailStrategy || ""}
                    onChange={(e) => updateProject(index, "detailStrategy", e.target.value)}
                  />
                  <Textarea
                    placeholder="Detail: Results & Impact"
                    value={project.detailResults || ""}
                    onChange={(e) => updateProject(index, "detailResults", e.target.value)}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(index)}
                >
                  ×
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

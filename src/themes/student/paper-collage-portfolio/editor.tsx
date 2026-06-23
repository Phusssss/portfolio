"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EditorProps } from "@/types";
import { uploadToCloudinary } from "@/lib/upload";
import { PaperCollageData, defaultData } from "./types";

function ChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CollapsibleSection({
  id,
  title,
  openSections,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  openSections: Set<string>;
  onToggle: (id: string) => void;
  children: React.ReactNode;
}) {
  const isOpen = openSections.has(id);

  return (
    <div className="border rounded-lg overflow-hidden bg-card">
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-accent/50 transition-colors"
      >
        <h3 className="text-sm font-semibold">{title}</h3>
        <span
          className="shrink-0 text-muted-foreground transition-transform duration-200"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <ChevronDown />
        </span>
      </button>
      <div
        className="transition-all duration-200 overflow-hidden"
        style={{
          maxHeight: isOpen ? "2000px" : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="p-4 border-t space-y-4">{children}</div>
      </div>
    </div>
  );
}

export function Editor({ data, onChange }: EditorProps) {
  const d: PaperCollageData = {
    ...defaultData,
    ...(data || {}),
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    heroImages: { ...defaultData.heroImages, ...(data?.heroImages || {}) },
    whoAmI: { ...defaultData.whoAmI, ...(data?.whoAmI || {}) },
    projects: data?.projects ?? defaultData.projects,
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
  };

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const heroInputRefs = {
    left: useRef<HTMLInputElement>(null),
    center: useRef<HTMLInputElement>(null),
    right: useRef<HTMLInputElement>(null),
  };
  const [uploading, setUploading] = useState(false);
  const [uploadingPhoto1, setUploadingPhoto1] = useState(false);
  const [uploadingPhoto2, setUploadingPhoto2] = useState(false);
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["profile"]));

  function toggleSection(id: string) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function updateProfile(field: keyof PaperCollageData["profile"], value: string) {
    onChange({ ...d, profile: { ...d.profile, [field]: value } });
  }

  function updateSocial(field: keyof PaperCollageData["social"], value: string) {
    onChange({ ...d, social: { ...d.social, [field]: value } });
  }

  function updateHeroImage(field: keyof PaperCollageData["heroImages"], value: string) {
    onChange({ ...d, heroImages: { ...d.heroImages, [field]: value } });
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      updateProfile("avatar", url);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (avatarInputRef.current) avatarInputRef.current.value = "";
    }
  }

  async function handleHeroImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof PaperCollageData["heroImages"]
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      updateHeroImage(field, url);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      const inputRef = heroInputRefs[field];
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function addSkill(skill: string) {
    if (skill && !d.skills.includes(skill)) {
      onChange({ ...d, skills: [...d.skills, skill] });
    }
  }

  function removeSkill(skill: string) {
    onChange({ ...d, skills: d.skills.filter((s) => s !== skill) });
  }

  function addResearch() {
    onChange({
      ...d,
      research: [...d.research, { title: "", description: "", image: "", date: "", tags: [] }],
    });
  }

  function updateResearch(index: number, field: string, value: any) {
    const updated = [...d.research];
    (updated[index] as any)[field] = value;
    onChange({ ...d, research: updated });
  }

  function removeResearch(index: number) {
    onChange({ ...d, research: d.research.filter((_, i) => i !== index) });
  }

  function addActivity() {
    onChange({
      ...d,
      activities: [...d.activities, { title: "", description: "", image: "", date: "", role: "" }],
    });
  }

  function updateActivity(index: number, field: string, value: any) {
    const updated = [...d.activities];
    (updated[index] as any)[field] = value;
    onChange({ ...d, activities: updated });
  }

  function removeActivity(index: number) {
    onChange({ ...d, activities: d.activities.filter((_, i) => i !== index) });
  }

  function addExperience() {
    onChange({
      ...d,
      experience: [...d.experience, { company: "", position: "", duration: "", description: "" }],
    });
  }

  function updateExperience(index: number, field: string, value: string) {
    const updated = [...d.experience];
    (updated[index] as any)[field] = value;
    onChange({ ...d, experience: updated });
  }

  function removeExperience(index: number) {
    onChange({ ...d, experience: d.experience.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-3">
      <CollapsibleSection
        id="hero"
        title="🎨 Hero Collage"
        openSections={openSections}
        onToggle={toggleSection}
      >
        {([
          { key: "left" as const, label: "Ảnh trái", hint: "Polaroid góc trên trái" },
          { key: "center" as const, label: "Ảnh giữa", hint: "Ảnh cutout không viền" },
          { key: "right" as const, label: "Ảnh phải", hint: "Polaroid góc phải" },
        ] as const).map(({ key, label, hint }) => (
          <div key={key} className="space-y-2 rounded-lg border p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{label}</div>
                <div className="text-xs text-muted-foreground">{hint}</div>
              </div>
              {d.heroImages[key] && (
                <Button type="button" variant="ghost" size="sm" onClick={() => updateHeroImage(key, "")}>
                  Xóa
                </Button>
              )}
            </div>
            {d.heroImages[key] && (
              <img src={d.heroImages[key]} alt={label} className="w-full max-h-40 object-cover rounded-md border" />
            )}
            <input
              ref={heroInputRefs[key]}
              type="file"
              accept="image/*"
              className="text-sm"
              onChange={(e) => handleHeroImageUpload(e, key)}
            />
          </div>
        ))}
      </CollapsibleSection>

      <CollapsibleSection
        id="profile"
        title="👤 Thông tin cá nhân"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div>
          <label className="text-sm font-medium">Ảnh đại diện</label>
          <div className="flex items-center gap-3 mt-1">
            {d.profile.avatar && (
              <img src={d.profile.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border" />
            )}
            <div className="flex gap-2">
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
              />
              <Button variant="outline" size="sm" disabled={uploading} onClick={() => avatarInputRef.current?.click()}>
                {uploading ? "Đang tải..." : d.profile.avatar ? "Thay đổi" : "Tải ảnh lên"}
              </Button>
              {d.profile.avatar && (
                <Button variant="ghost" size="sm" onClick={() => updateProfile("avatar", "")}>
                  Xóa
                </Button>
              )}
            </div>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Họ và tên</label>
          <Input value={d.profile.name} onChange={(e) => updateProfile("name", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Năm học / Chức danh</label>
          <Input value={d.profile.title} onChange={(e) => updateProfile("title", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Ngành học</label>
          <Input value={d.profile.major} onChange={(e) => updateProfile("major", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">MSSV</label>
          <Input value={d.profile.studentId} onChange={(e) => updateProfile("studentId", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Khóa</label>
          <Input value={d.profile.course} onChange={(e) => updateProfile("course", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Giới thiệu</label>
          <Textarea value={d.profile.bio} onChange={(e) => updateProfile("bio", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input value={d.profile.email} onChange={(e) => updateProfile("email", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Điện thoại</label>
          <Input value={d.profile.phone} onChange={(e) => updateProfile("phone", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Địa chỉ</label>
          <Input value={d.profile.location} onChange={(e) => updateProfile("location", e.target.value)} />
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        id="whoami"
        title="📝 Who I Am"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div>
          <label className="text-sm font-medium">Tiêu đề</label>
          <Input
            value={d.whoAmI.title}
            onChange={(e) => onChange({ ...d, whoAmI: { ...d.whoAmI, title: e.target.value } })}
          />
        </div>
        <div>
          <label className="text-sm font-medium">Nội dung</label>
          <Textarea
            value={d.whoAmI.text}
            onChange={(e) => onChange({ ...d, whoAmI: { ...d.whoAmI, text: e.target.value } })}
          />
        </div>
        <div>
          <label className="text-sm font-medium">Ảnh 1</label>
          <div className="relative w-full h-32 rounded border overflow-hidden mb-2 bg-muted">
            {d.whoAmI.photo1 && (
              <img src={d.whoAmI.photo1} alt="" className="w-full h-full object-cover" />
            )}
            {uploadingPhoto1 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="w-8 h-8 border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            className="text-sm"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploadingPhoto1(true);
              try {
                const url = await uploadToCloudinary(file);
                onChange({ ...d, whoAmI: { ...d.whoAmI, photo1: url } });
              } catch (error) {
                alert(error instanceof Error ? error.message : "Upload failed.");
              } finally {
                setUploadingPhoto1(false);
                e.target.value = "";
              }
            }}
          />
        </div>
        <div>
          <label className="text-sm font-medium">Ảnh 2</label>
          <div className="relative w-full h-32 rounded border overflow-hidden mb-2 bg-muted">
            {d.whoAmI.photo2 && (
              <img src={d.whoAmI.photo2} alt="" className="w-full h-full object-cover" />
            )}
            {uploadingPhoto2 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="w-8 h-8 border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            className="text-sm"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploadingPhoto2(true);
              try {
                const url = await uploadToCloudinary(file);
                onChange({ ...d, whoAmI: { ...d.whoAmI, photo2: url } });
              } catch (error) {
                alert(error instanceof Error ? error.message : "Upload failed.");
              } finally {
                setUploadingPhoto2(false);
                e.target.value = "";
              }
            }}
          />
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        id="projects"
        title="🖼️ Projects"
        openSections={openSections}
        onToggle={toggleSection}
      >
        {d.projects.map((project, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-3 mb-4 bg-muted/50">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Project {index + 1}</label>
              {d.projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const updated = d.projects.filter((_, i) => i !== index);
                    onChange({ ...d, projects: updated });
                  }}
                  className="text-xs text-destructive hover:underline"
                >
                  Xóa
                </button>
              )}
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Layout</label>
              <select
                value={project.layout}
                onChange={(e) => {
                  const updated = [...d.projects];
                  updated[index] = { ...updated[index], layout: e.target.value as "first" | "second" };
                  onChange({ ...d, projects: updated });
                }}
                className="w-full border rounded px-3 py-2 text-sm"
              >
                <option value="first">Layout 1 (White Card)</option>
                <option value="second">Layout 2 (Blue Mesh)</option>
                <option value="third">Layout 3 (Lined Paper)</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Subtitle</label>
              <Input
                value={project.subtitle}
                onChange={(e) => {
                  const updated = [...d.projects];
                  updated[index] = { ...updated[index], subtitle: e.target.value };
                  onChange({ ...d, projects: updated });
                }}
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Title</label>
              <Input
                value={project.title}
                onChange={(e) => {
                  const updated = [...d.projects];
                  updated[index] = { ...updated[index], title: e.target.value };
                  onChange({ ...d, projects: updated });
                }}
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Description</label>
              <Textarea
                value={project.description}
                onChange={(e) => {
                  const updated = [...d.projects];
                  updated[index] = { ...updated[index], description: e.target.value };
                  onChange({ ...d, projects: updated });
                }}
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Ảnh chính</label>
              <div className="relative">
                {project.image && (
                  <img src={project.image} alt="" className="w-full h-32 object-cover rounded border mb-2" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="text-sm"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const url = await uploadToCloudinary(file);
                    const updated = [...d.projects];
                    updated[index] = { ...updated[index], image: url };
                    onChange({ ...d, projects: updated });
                  } catch (error) {
                    alert(error instanceof Error ? error.message : "Upload failed.");
                  } finally {
                    e.target.value = "";
                  }
                }}
              />
            </div>
            {project.layout === "second" && (
              <>
                <div>
                  <label className="text-xs text-muted-foreground">Ảnh 2 (polaroid)</label>
                  <div className="relative">
                    {project.image2 && (
                      <img src={project.image2} alt="" className="w-full h-32 object-cover rounded border mb-2" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="text-sm"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const url = await uploadToCloudinary(file);
                        const updated = [...d.projects];
                        updated[index] = { ...updated[index], image2: url };
                        onChange({ ...d, projects: updated });
                      } catch (error) {
                        alert(error instanceof Error ? error.message : "Upload failed.");
                      } finally {
                        e.target.value = "";
                      }
                    }}
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Ảnh cutout (người)</label>
                  <div className="relative">
                    {project.cutoutImage && (
                      <img src={project.cutoutImage} alt="" className="w-full h-32 object-cover rounded border mb-2" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="text-sm"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const url = await uploadToCloudinary(file);
                        const updated = [...d.projects];
                        updated[index] = { ...updated[index], cutoutImage: url };
                        onChange({ ...d, projects: updated });
                      } catch (error) {
                        alert(error instanceof Error ? error.message : "Upload failed.");
                      } finally {
                        e.target.value = "";
                      }
                    }}
                  />
                </div>
              </>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => {
            onChange({
              ...d,
              projects: [
                ...d.projects,
                { layout: "first" as const, title: "Project", subtitle: "New", description: "", image: "", image2: "", cutoutImage: "" },
              ],
            });
          }}
          className="w-full py-2 border border-dashed rounded-lg text-sm text-muted-foreground hover:bg-accent/50 transition-colors"
        >
          + Thêm project
        </button>
      </CollapsibleSection>

      <CollapsibleSection
        id="social"
        title="🔗 Liên kết mạng xã hội"
        openSections={openSections}
        onToggle={toggleSection}
      >
        {(["instagram", "tiktok", "youtube", "linkedin", "twitter"] as const).map((platform) => (
          <div key={platform}>
            <label className="text-sm font-medium capitalize">{platform}</label>
            <Input value={d.social[platform]} onChange={(e) => updateSocial(platform, e.target.value)} />
          </div>
        ))}
      </CollapsibleSection>

      <CollapsibleSection
        id="skills"
        title="⚡ Kỹ năng"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div className="flex flex-wrap gap-2">
          {d.skills.map((skill) => (
            <span key={skill} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-md text-sm">
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-muted-foreground hover:text-foreground">
                ×
              </button>
            </span>
          ))}
        </div>
        <Input
          placeholder="Thêm kỹ năng (nhấn Enter)"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addSkill((e.target as HTMLInputElement).value);
              (e.target as HTMLInputElement).value = "";
            }
          }}
        />
      </CollapsibleSection>

      <CollapsibleSection
        id="research"
        title="🔬 Nghiên cứu khoa học"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{d.research.length} đề tài</span>
          <Button variant="outline" size="sm" onClick={addResearch}>
            + Thêm
          </Button>
        </div>
        {d.research.map((r, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1 space-y-3">
                {r.image && <img src={r.image} alt={r.title} className="w-full h-40 object-cover rounded" />}
                <input
                  type="file"
                  accept="image/*"
                  className="text-sm"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setUploading(true);
                    uploadToCloudinary(file)
                      .then((url) => updateResearch(i, "image", url))
                      .catch((error) => alert(error instanceof Error ? error.message : "Upload failed."))
                      .finally(() => {
                        setUploading(false);
                        e.target.value = "";
                      });
                  }}
                />
                <Input placeholder="Tên đề tài" value={r.title} onChange={(e) => updateResearch(i, "title", e.target.value)} />
                <Textarea placeholder="Mô tả" value={r.description} onChange={(e) => updateResearch(i, "description", e.target.value)} />
                <Input placeholder="Năm thực hiện" value={r.date} onChange={(e) => updateResearch(i, "date", e.target.value)} />
                <Input
                  placeholder="Tags (phân cách bằng dấu phẩy)"
                  value={r.tags.join(", ")}
                  onChange={(e) => updateResearch(i, "tags", e.target.value.split(",").map((t) => t.trim()))}
                />
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeResearch(i)}>
                ×
              </Button>
            </div>
          </div>
        ))}
      </CollapsibleSection>

      <CollapsibleSection
        id="activities"
        title="🎯 Hoạt động nổi bật"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{d.activities.length} hoạt động</span>
          <Button variant="outline" size="sm" onClick={addActivity}>
            + Thêm
          </Button>
        </div>
        {d.activities.map((a, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1 space-y-3">
                {a.image && <img src={a.image} alt={a.title} className="w-full h-40 object-cover rounded" />}
                <input
                  type="file"
                  accept="image/*"
                  className="text-sm"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setUploading(true);
                    uploadToCloudinary(file)
                      .then((url) => updateActivity(i, "image", url))
                      .catch((error) => alert(error instanceof Error ? error.message : "Upload failed."))
                      .finally(() => {
                        setUploading(false);
                        e.target.value = "";
                      });
                  }}
                />
                <Input placeholder="Tên hoạt động" value={a.title} onChange={(e) => updateActivity(i, "title", e.target.value)} />
                <Input placeholder="Vai trò" value={a.role} onChange={(e) => updateActivity(i, "role", e.target.value)} />
                <Textarea placeholder="Mô tả" value={a.description} onChange={(e) => updateActivity(i, "description", e.target.value)} />
                <Input placeholder="Thời gian" value={a.date} onChange={(e) => updateActivity(i, "date", e.target.value)} />
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeActivity(i)}>
                ×
              </Button>
            </div>
          </div>
        ))}
      </CollapsibleSection>

      <CollapsibleSection
        id="experience"
        title="💼 Kinh nghiệm"
        openSections={openSections}
        onToggle={toggleSection}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{d.experience.length} kinh nghiệm</span>
          <Button variant="outline" size="sm" onClick={addExperience}>
            + Thêm
          </Button>
        </div>
        {d.experience.map((exp, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1 space-y-3">
                <Input placeholder="Đơn vị" value={exp.company} onChange={(e) => updateExperience(i, "company", e.target.value)} />
                <Input placeholder="Vị trí" value={exp.position} onChange={(e) => updateExperience(i, "position", e.target.value)} />
                <Input placeholder="Thời gian" value={exp.duration} onChange={(e) => updateExperience(i, "duration", e.target.value)} />
                <Textarea placeholder="Mô tả" value={exp.description} onChange={(e) => updateExperience(i, "description", e.target.value)} />
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeExperience(i)}>
                ×
              </Button>
            </div>
          </div>
        ))}
      </CollapsibleSection>
    </div>
  );
}

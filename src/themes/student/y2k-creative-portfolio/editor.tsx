"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EditorProps } from "@/types";
import { uploadToCloudinary } from "@/lib/upload";
import { Y2kCreativeData, defaultData } from "./types";

function ChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CollapsibleSection({
  id, title, openSections, onToggle, children,
}: {
  id: string; title: string; openSections: Set<string>; onToggle: (id: string) => void; children: React.ReactNode;
}) {
  const isOpen = openSections.has(id);
  return (
    <div className="border rounded-lg overflow-hidden bg-card">
      <button type="button" onClick={() => onToggle(id)} className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-accent/50 transition-colors">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="shrink-0 text-muted-foreground transition-transform duration-200" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
          <ChevronDown />
        </span>
      </button>
      <div className="transition-all duration-200 overflow-hidden" style={{ maxHeight: isOpen ? "2000px" : "0px", opacity: isOpen ? 1 : 0 }}>
        <div className="p-4 border-t space-y-4">{children}</div>
      </div>
    </div>
  );
}

export function Editor({ data, onChange }: EditorProps) {
  const d: Y2kCreativeData = {
    ...defaultData,
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    heroImages: { ...defaultData.heroImages, ...(data?.heroImages || {}) },
    aboutMe: { ...defaultData.aboutMe, ...(data?.aboutMe || {}) },
    introduction: { ...defaultData.introduction, ...(data?.introduction || {}) },
    educationData: { ...defaultData.educationData, ...(data?.educationData || {}) },
    workExperience: { ...defaultData.workExperience, ...(data?.workExperience || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
  };

  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["profile"]));

  function toggleSection(id: string) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function updateProfile(field: keyof Y2kCreativeData["profile"], value: string) {
    onChange({ ...d, profile: { ...d.profile, [field]: value } });
  }

  function updateSocial(field: keyof Y2kCreativeData["social"], value: string) {
    onChange({ ...d, social: { ...d.social, [field]: value } });
  }

  async function handleImageUpload(
    section: "heroImages" | "aboutMe" | "introduction" | "educationData",
    field: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadToCloudinary(file);
      if (section === "educationData") {
        onChange({ ...d, educationData: { ...d.educationData, [field]: url } });
      } else {
        onChange({ ...d, [section]: { ...(d[section] as Record<string, string>), [field]: url } });
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      e.target.value = "";
    }
  }

  function updateEducationItem(index: number, field: keyof Y2kCreativeData["educationData"]["items"][0], value: string) {
    const items = [...d.educationData.items];
    items[index] = { ...items[index], [field]: value };
    onChange({ ...d, educationData: { ...d.educationData, items } });
  }

  function addEducationItem() {
    onChange({
      ...d,
      educationData: {
        ...d.educationData,
        items: [...d.educationData.items, { year: "", school: "", description: "" }],
      },
    });
  }

  function removeEducationItem(index: number) {
    onChange({
      ...d,
      educationData: {
        ...d.educationData,
        items: d.educationData.items.filter((_, i) => i !== index),
      },
    });
  }

  return (
    <div className="space-y-4 p-4 max-w-2xl mx-auto">
      <h2 className="text-lg font-bold">Y2K Creative Portfolio Editor</h2>

      <CollapsibleSection id="profile" title="👤 Profile" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Name</label>
          <Input value={d.profile.name} onChange={(e) => updateProfile("name", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Title</label>
          <Input value={d.profile.title} onChange={(e) => updateProfile("title", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Bio</label>
          <Textarea value={d.profile.bio} onChange={(e) => updateProfile("bio", e.target.value)} />
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="hero" title="🎯 Hero Images" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Cutout Image</label>
          {d.heroImages.center && <img src={d.heroImages.center} alt="" className="w-full h-32 object-cover rounded border mb-2" />}
          <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload("heroImages", "center", e)} />
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="about-me" title="📝 About Me" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Title</label>
          <Input value={d.aboutMe.title} onChange={(e) => onChange({ ...d, aboutMe: { ...d.aboutMe, title: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">Year</label>
          <Input value={d.aboutMe.year} onChange={(e) => onChange({ ...d, aboutMe: { ...d.aboutMe, year: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">School</label>
          <Input value={d.aboutMe.school} onChange={(e) => onChange({ ...d, aboutMe: { ...d.aboutMe, school: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">Description</label>
          <Textarea value={d.aboutMe.description} onChange={(e) => onChange({ ...d, aboutMe: { ...d.aboutMe, description: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">Photo 1 (Square)</label>
          {d.aboutMe.photo && <img src={d.aboutMe.photo} alt="" className="w-full h-32 object-cover rounded border mb-2" />}
          <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload("aboutMe", "photo", e)} />
        </div>
        <div>
          <label className="text-sm font-medium">Photo 2 (Tall)</label>
          {d.aboutMe.photo2 && <img src={d.aboutMe.photo2} alt="" className="w-full h-32 object-cover rounded border mb-2" />}
          <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload("aboutMe", "photo2", e)} />
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="introduction" title="📖 Introduction" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Title</label>
          <Input value={d.introduction.title} onChange={(e) => onChange({ ...d, introduction: { ...d.introduction, title: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">Description</label>
          <Textarea value={d.introduction.description} onChange={(e) => onChange({ ...d, introduction: { ...d.introduction, description: e.target.value } })} />
        </div>
        {(["photo1", "photo2"] as const).map((field) => (
          <div key={field}>
            <label className="text-sm font-medium">{field === "photo1" ? "Photo 1 (Left)" : "Photo 2 (Right)"}</label>
            {d.introduction[field] && <img src={d.introduction[field]} alt="" className="w-full h-32 object-cover rounded border mb-2" />}
            <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload("introduction", field, e)} />
          </div>
        ))}
      </CollapsibleSection>

      <CollapsibleSection id="education" title="🎓 Education" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Section Title</label>
          <Input value={d.educationData.title} onChange={(e) => onChange({ ...d, educationData: { ...d.educationData, title: e.target.value } })} />
        </div>
        <div>
          <label className="text-sm font-medium">Photo</label>
          {d.educationData.photo && <img src={d.educationData.photo} alt="" className="w-full h-32 object-cover rounded border mb-2" />}
          <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload("educationData", "photo", e)} />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium">Education Items</label>
          {d.educationData.items.map((item, index) => (
            <div key={index} className="border rounded p-3 space-y-2 bg-muted/50">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Item {index + 1}</span>
                <button type="button" onClick={() => removeEducationItem(index)} className="text-xs text-destructive hover:underline">Xóa</button>
              </div>
              <Input placeholder="Year" value={item.year} onChange={(e) => updateEducationItem(index, "year", e.target.value)} />
              <Input placeholder="School" value={item.school} onChange={(e) => updateEducationItem(index, "school", e.target.value)} />
              <Textarea placeholder="Description" value={item.description} onChange={(e) => updateEducationItem(index, "description", e.target.value)} />
            </div>
          ))}
          <button type="button" onClick={addEducationItem} className="w-full py-2 border border-dashed rounded-lg text-sm text-muted-foreground hover:bg-accent/50 transition-colors">
            + Thêm education
          </button>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="work" title="💼 Work Experience" openSections={openSections} onToggle={toggleSection}>
        <div>
          <label className="text-sm font-medium">Section Title</label>
          <Input value={d.workExperience.title} onChange={(e) => onChange({ ...d, workExperience: { ...d.workExperience, title: e.target.value } })} />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium">Work Items</label>
          {d.workExperience.items.map((item, index) => (
            <div key={index} className="border rounded p-3 space-y-2 bg-muted/50">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Item {index + 1}</span>
                <button type="button" onClick={() => {
                  const items = d.workExperience.items.filter((_, i) => i !== index);
                  onChange({ ...d, workExperience: { ...d.workExperience, items } });
                }} className="text-xs text-destructive hover:underline">Xóa</button>
              </div>
              <Input placeholder="Year" value={item.year} onChange={(e) => {
                const items = [...d.workExperience.items];
                items[index] = { ...items[index], year: e.target.value };
                onChange({ ...d, workExperience: { ...d.workExperience, items } });
              }} />
              <Input placeholder="Company" value={item.company} onChange={(e) => {
                const items = [...d.workExperience.items];
                items[index] = { ...items[index], company: e.target.value };
                onChange({ ...d, workExperience: { ...d.workExperience, items } });
              }} />
              <Textarea placeholder="Description" value={item.description} onChange={(e) => {
                const items = [...d.workExperience.items];
                items[index] = { ...items[index], description: e.target.value };
                onChange({ ...d, workExperience: { ...d.workExperience, items } });
              }} />
              <div>
                <label className="text-xs text-muted-foreground">Photo</label>
                {item.photo && <img src={item.photo} alt="" className="w-full h-24 object-cover rounded border mb-1" />}
                <input type="file" accept="image/*" className="text-sm" onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const url = await uploadToCloudinary(file);
                    const items = [...d.workExperience.items];
                    items[index] = { ...items[index], photo: url };
                    onChange({ ...d, workExperience: { ...d.workExperience, items } });
                  } catch (error) {
                    alert(error instanceof Error ? error.message : "Upload failed.");
                  } finally {
                    e.target.value = "";
                  }
                }} />
              </div>
            </div>
          ))}
          <button type="button" onClick={() => {
            onChange({
              ...d,
              workExperience: {
                ...d.workExperience,
                items: [...d.workExperience.items, { year: "", company: "", description: "", photo: "" }],
              },
            });
          }} className="w-full py-2 border border-dashed rounded-lg text-sm text-muted-foreground hover:bg-accent/50 transition-colors">
            + Thêm work experience
          </button>
        </div>
      </CollapsibleSection>

      <CollapsibleSection id="social" title="🔗 Social Links" openSections={openSections} onToggle={toggleSection}>
        {(["instagram", "tiktok", "youtube", "linkedin", "twitter"] as const).map((platform) => (
          <div key={platform}>
            <label className="text-sm font-medium capitalize">{platform}</label>
            <Input value={d.social[platform]} onChange={(e) => updateSocial(platform, e.target.value)} />
          </div>
        ))}
      </CollapsibleSection>
    </div>
  );
}

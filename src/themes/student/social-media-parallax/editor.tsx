"use client";

import { useRef, useState } from "react";
import { SocialMediaData, defaultData } from "./types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { EditorProps } from "@/types";
import { uploadToCloudinary } from "@/lib/upload";

export function Editor({ data, onChange }: EditorProps) {
  const d: SocialMediaData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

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
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    section: "research" | "activities",
    index: number
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      const items = [...d[section]];
      items[index] = { ...items[index], image: url };
      onChange({ ...d, [section]: items });
    } catch (error) {
      alert(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function updateProfile(field: keyof SocialMediaData["profile"], value: string) {
    onChange({ ...d, profile: { ...d.profile, [field]: value } });
  }

  function updateSocial(field: keyof SocialMediaData["social"], value: string) {
    onChange({ ...d, social: { ...d.social, [field]: value } });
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
      research: [
        ...d.research,
        { title: "", description: "", image: "", date: "", tags: [] },
      ],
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
      activities: [
        ...d.activities,
        { title: "", description: "", image: "", date: "", role: "" },
      ],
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
      experience: [
        ...d.experience,
        { company: "", position: "", duration: "", description: "" },
      ],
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
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-3">Thông tin cá nhân</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Ảnh đại diện</label>
            <div className="flex items-center gap-3 mt-1">
              {d.profile.avatar && (
                <img src={d.profile.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border" />
              )}
              <div className="flex gap-2">
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                <Button variant="outline" size="sm" disabled={uploading} onClick={() => fileInputRef.current?.click()}>
                  {uploading ? "Đang tải..." : d.profile.avatar ? "Thay đổi" : "Tải ảnh lên"}
                </Button>
                {d.profile.avatar && (
                  <Button variant="ghost" size="sm" onClick={() => updateProfile("avatar", "")}>Xóa</Button>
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
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Liên kết mạng xã hội</h3>
        <div className="space-y-3">
          {(["instagram", "tiktok", "youtube", "linkedin", "twitter"] as const).map((platform) => (
            <div key={platform}>
              <label className="text-sm font-medium capitalize">{platform}</label>
              <Input value={d.social[platform]} onChange={(e) => updateSocial(platform, e.target.value)} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3">Kỹ năng</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {d.skills.map((skill) => (
            <span key={skill} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-md text-sm">
              {skill}
              <button onClick={() => removeSkill(skill)} className="text-muted-foreground hover:text-foreground">×</button>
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
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Nghiên cứu khoa học</h3>
          <Button variant="outline" size="sm" onClick={addResearch}>+ Thêm</Button>
        </div>
        <div className="space-y-4">
          {d.research.map((r, i) => (
            <div key={i} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-3">
                  {r.image && <img src={r.image} alt={r.title} className="w-full h-40 object-cover rounded" />}
                  <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload(e, "research", i)} />
                  <Input placeholder="Tên đề tài" value={r.title} onChange={(e) => updateResearch(i, "title", e.target.value)} />
                  <Textarea placeholder="Mô tả" value={r.description} onChange={(e) => updateResearch(i, "description", e.target.value)} />
                  <Input placeholder="Năm thực hiện" value={r.date} onChange={(e) => updateResearch(i, "date", e.target.value)} />
                  <Input placeholder="Tags (phân cách bằng dấu phẩy)" value={r.tags.join(", ")} onChange={(e) => updateResearch(i, "tags", e.target.value.split(",").map((t) => t.trim()))} />
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeResearch(i)}>×</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Hoạt động nổi bật</h3>
          <Button variant="outline" size="sm" onClick={addActivity}>+ Thêm</Button>
        </div>
        <div className="space-y-4">
          {d.activities.map((a, i) => (
            <div key={i} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-3">
                  {a.image && <img src={a.image} alt={a.title} className="w-full h-40 object-cover rounded" />}
                  <input type="file" accept="image/*" className="text-sm" onChange={(e) => handleImageUpload(e, "activities", i)} />
                  <Input placeholder="Tên hoạt động" value={a.title} onChange={(e) => updateActivity(i, "title", e.target.value)} />
                  <Input placeholder="Vai trò" value={a.role} onChange={(e) => updateActivity(i, "role", e.target.value)} />
                  <Textarea placeholder="Mô tả" value={a.description} onChange={(e) => updateActivity(i, "description", e.target.value)} />
                  <Input placeholder="Thời gian" value={a.date} onChange={(e) => updateActivity(i, "date", e.target.value)} />
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeActivity(i)}>×</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Kinh nghiệm</h3>
          <Button variant="outline" size="sm" onClick={addExperience}>+ Thêm</Button>
        </div>
        <div className="space-y-4">
          {d.experience.map((exp, i) => (
            <div key={i} className="p-4 border rounded-lg space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex-1 space-y-3">
                  <Input placeholder="Đơn vị" value={exp.company} onChange={(e) => updateExperience(i, "company", e.target.value)} />
                  <Input placeholder="Vị trí" value={exp.position} onChange={(e) => updateExperience(i, "position", e.target.value)} />
                  <Input placeholder="Thời gian" value={exp.duration} onChange={(e) => updateExperience(i, "duration", e.target.value)} />
                  <Textarea placeholder="Mô tả" value={exp.description} onChange={(e) => updateExperience(i, "description", e.target.value)} />
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeExperience(i)}>×</Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

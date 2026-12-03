import AdminSectionShell from "@/components/AdminSectionShell";

export default function HelloLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminSectionShell
      moduleKey="helloModule"
      title="你好模組（模板）"
      description="功能模組起始模板：管理頁、API 守門與主題 token。"
      deniedMessage="「你好模組」未被指派給此帳號，請洽管理員在功能模組管理頁指派。"
    >
      {children}
    </AdminSectionShell>
  );
}

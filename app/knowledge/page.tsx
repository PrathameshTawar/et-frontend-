import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';

export default function KnowledgePage() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Sidebar active="/knowledge" />
      <div className="ml-64">
        <TopNav />
        <main className="mx-auto max-w-7xl px-6 py-6 space-y-6">
          <div className="glass-card p-6">
            <h1 className="text-2xl font-bold">Knowledge Base</h1>
            <p className="text-slate-300">Upload enterprise docs and use RAG for more precise output.</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Upload Documents</h2>
              <button className="rounded-lg bg-cyan-500/25 px-4 py-2 text-sm text-cyan-100">Upload PDF/TXT</button>
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-white/20 p-6 text-center text-slate-400">Drag and drop documents here</div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold">Index status</h2>
            <table className="mt-3 w-full text-left text-sm text-slate-300">
              <thead>
                <tr className="text-slate-400">
                  <th className="py-2">Name</th>
                  <th>Company</th>
                  <th>Department</th>
                  <th>Chunks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <td className="py-2">Q2_marketing_playbook.pdf</td>
                  <td>EngageTech</td>
                  <td>Growth</td>
                  <td>880</td>
                  <td><button className="rounded-md bg-white/10 px-3 py-1 text-xs">Delete</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

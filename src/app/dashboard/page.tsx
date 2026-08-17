export default function Dashboard() {
    return (
      <main className="min-h-screen bg-zinc-950 text-white">
        <div className="flex min-h-screen">
  
          <aside className="w-64 border-r border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-bold">TeamMind AI</h2>
  
            <nav className="mt-10 flex flex-col gap-2">
              <button className="rounded-lg bg-zinc-800 px-4 py-3 text-left">
                Dashboard
              </button>
  
              <button className="rounded-lg px-4 py-3 text-left text-zinc-400 hover:bg-zinc-800 hover:text-white">
                AI Chat
              </button>
  
              <button className="rounded-lg px-4 py-3 text-left text-zinc-400 hover:bg-zinc-800 hover:text-white">
                Knowledge Base
              </button>
  
              <button className="rounded-lg px-4 py-3 text-left text-zinc-400 hover:bg-zinc-800 hover:text-white">
                Escalations
              </button>
            </nav>
          </aside>
  
          <section className="flex-1 p-10">
            <div className="mx-auto max-w-6xl">
              <h1 className="text-4xl font-bold">Dashboard</h1>
  
              <p className="mt-2 text-zinc-400">
                Welcome back to TeamMind AI
              </p>
  
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                  <p className="text-sm text-zinc-400">Questions today</p>
                  <p className="mt-2 text-3xl font-bold">24</p>
                </div>
  
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                  <p className="text-sm text-zinc-400">Solved by AI</p>
                  <p className="mt-2 text-3xl font-bold">19</p>
                </div>
  
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                  <p className="text-sm text-zinc-400">Escalations</p>
                  <p className="mt-2 text-3xl font-bold">5</p>
                </div>
              </div>
            </div>
          </section>
  
        </div>
      </main>
    );
  }
  
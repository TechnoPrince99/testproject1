import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const recentActivity = [
  { label: "Groceries", value: "$84.20", meta: "Food", tone: "bg-emerald-100 text-emerald-800" },
  { label: "Train pass", value: "$52.00", meta: "Transport", tone: "bg-sky-100 text-sky-800" },
  { label: "Coffee", value: "$5.80", meta: "Dining", tone: "bg-amber-100 text-amber-800" },
];

const actions = [
  { title: "Add daily expense", text: "Capture a purchase in under a minute.", action: "Add expense" },
  { title: "Upload bank CSV", text: "Import statement rows and review before saving.", action: "Upload CSV" },
  { title: "Upload screenshot", text: "Keep receipts and app screenshots in one place.", action: "Upload image" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-zinc-950">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-700">Personal Financial Assistant</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950 sm:text-4xl">
              Your money, organized for the month.
            </h1>
          </div>
          <Button className="h-11 px-5">Add expense</Button>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <p className="text-sm text-zinc-500">Monthly spending</p>
            <p className="mt-3 text-3xl font-semibold">$1,842</p>
            <p className="mt-2 text-sm text-emerald-700">12% lower than last month</p>
          </Card>
          <Card>
            <p className="text-sm text-zinc-500">Estimated saved</p>
            <p className="mt-3 text-3xl font-semibold">$658</p>
            <p className="mt-2 text-sm text-zinc-500">Based on income settings</p>
          </Card>
          <Card>
            <p className="text-sm text-zinc-500">Top category</p>
            <p className="mt-3 text-3xl font-semibold">Food</p>
            <p className="mt-2 text-sm text-amber-700">Review dining subscriptions</p>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Spending vs saving</h2>
                <p className="text-sm text-zinc-500">A simple monthly comparison view.</p>
              </div>
              <span className="rounded-md bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                On track
              </span>
            </div>
            <div className="mt-8 grid h-64 items-end gap-4 sm:grid-cols-4">
              {["Week 1", "Week 2", "Week 3", "Week 4"].map((week, index) => (
                <div key={week} className="flex h-full flex-col justify-end gap-3">
                  <div className="flex items-end gap-2">
                    <div
                      className="w-full rounded-t-md bg-zinc-900"
                      style={{ height: `${48 + index * 12}%` }}
                    />
                    <div
                      className="w-full rounded-t-md bg-emerald-500"
                      style={{ height: `${64 - index * 8}%` }}
                    />
                  </div>
                  <p className="text-center text-xs font-medium text-zinc-500">{week}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Recent activity</h2>
            <div className="mt-5 space-y-3">
              {recentActivity.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 rounded-md border border-zinc-100 p-3">
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <span className={`mt-2 inline-flex rounded-md px-2 py-1 text-xs font-medium ${item.tone}`}>
                      {item.meta}
                    </span>
                  </div>
                  <p className="font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {actions.map((item) => (
            <Card key={item.title}>
              <h2 className="text-base font-semibold">{item.title}</h2>
              <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-500">{item.text}</p>
              <Button className="mt-5" variant="secondary">
                {item.action}
              </Button>
            </Card>
          ))}
        </section>

        <Card>
          <h2 className="text-lg font-semibold">Assistant insight</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600">
            You are spending less on transport this month, but dining is trending higher.
            Start by setting a weekly dining target and moving the difference into an
            emergency fund before considering beginner-friendly investment education.
          </p>
        </Card>
      </section>
    </main>
  );
}

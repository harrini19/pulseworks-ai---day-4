import { useEffect, useState } from 'react'
import { Activity, CheckCircle2, Clock3, RefreshCw } from 'lucide-react'

import { fetchExternalTodoStats } from '../services/externalTodos'
import type { ExternalTodoStats } from '../services/externalTodos'
import type { Task } from '../types/task'

interface AnalyticsProps {
  tasks: Task[]
}

type ExternalDataState =
  | { status: 'loading' }
  | { status: 'success'; data: ExternalTodoStats }
  | { status: 'error'; message: string }

function Analytics({ tasks }: AnalyticsProps) {
  const [externalData, setExternalData] = useState<ExternalDataState>({
    status: 'loading',
  })
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchExternalTodoStats(controller.signal)
      .then((data) => setExternalData({ status: 'success', data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setExternalData({
          status: 'error',
          message:
            error instanceof Error
              ? error.message
              : 'Unable to load external analytics.',
        })
      })

    return () => controller.abort()
  }, [refreshKey])

  const refreshExternalData = () => {
    setExternalData({ status: 'loading' })
    setRefreshKey((key) => key + 1)
  }

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length
  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length
  const todoTasks = tasks.filter((task) => task.status === 'Todo').length

  return (
    <div className="space-y-7">
      <header>
        <p className="text-sm text-slate-500">Workspace insights</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="mt-2 text-sm text-slate-500">
          A live summary of your local tasks and a separate external sample.
        </p>
      </header>

      <section aria-labelledby="workspace-task-analytics">
        <div className="mb-4 flex items-center gap-2">
          <Activity size={18} className="text-indigo-600" />
          <h2
            id="workspace-task-analytics"
            className="text-lg font-bold text-slate-900"
          >
            Workspace tasks
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'To do', value: todoTasks, icon: Clock3, color: 'text-amber-600' },
            { label: 'In progress', value: inProgressTasks, icon: Activity, color: 'text-indigo-600' },
            { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-emerald-600' },
          ].map(({ label, value, icon: Icon, color }) => (
            <article
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <Icon size={20} className={color} />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="external-analytics"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              External sample · DummyJSON
            </p>
            <h2
              id="external-analytics"
              className="mt-1 text-lg font-bold text-slate-900"
            >
              Public task data
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Aggregate counts only; these records are separate from your tasks.
            </p>
          </div>
          <button
            type="button"
            onClick={refreshExternalData}
            disabled={externalData.status === 'loading'}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={externalData.status === 'loading' ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </div>

        {externalData.status === 'loading' && (
          <p role="status" className="mt-6 text-sm text-slate-500">
            Loading external sample…
          </p>
        )}

        {externalData.status === 'error' && (
          <div role="alert" className="mt-6 rounded-xl bg-rose-50 p-4">
            <p className="text-sm font-medium text-rose-800">
              Could not load external analytics.
            </p>
            <p className="mt-1 text-sm text-rose-700">
              {externalData.message}
            </p>
            <button
              type="button"
              onClick={refreshExternalData}
              className="mt-3 text-sm font-semibold text-rose-800 underline"
            >
              Try again
            </button>
          </div>
        )}

        {externalData.status === 'success' && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Records in sample</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {externalData.data.sampleSize}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="text-sm text-emerald-700">Completed</p>
                <p className="mt-2 text-2xl font-bold text-emerald-900">
                  {externalData.data.completed}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4">
                <p className="text-sm text-amber-700">Pending</p>
                <p className="mt-2 text-2xl font-bold text-amber-900">
                  {externalData.data.pending}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              DummyJSON reports {externalData.data.totalAvailable} public
              records in total. Only the first 20 are requested.
            </p>
          </>
        )}
      </section>
    </div>
  )
}

export default Analytics

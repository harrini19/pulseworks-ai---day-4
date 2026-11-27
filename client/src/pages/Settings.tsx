import { Bell, ShieldCheck } from 'lucide-react'

export interface SettingsPreferences {
  emailNotifications: boolean
  taskReminders: boolean
}

interface SettingsPageProps {
  preferences: SettingsPreferences
  onPreferenceChange: (key: keyof SettingsPreferences, enabled: boolean) => void
}

function SettingsPage({
  preferences,
  onPreferenceChange,
}: SettingsPageProps) {
  const notificationSettings: {
    id: string
    key: keyof SettingsPreferences
    label: string
    description: string
    checked: boolean
  }[] = [
    {
      id: 'email-notifications',
      key: 'emailNotifications',
      label: 'Email notifications',
      description: 'Receive important workspace updates by email.',
      checked: preferences.emailNotifications,
    },
    {
      id: 'task-reminders',
      key: 'taskReminders',
      label: 'Task reminders',
      description: 'Get reminders for tasks approaching their due date.',
      checked: preferences.taskReminders,
    },
  ]

  return (
    <div className="space-y-7">
      <header>
        <p className="text-sm text-slate-500">Workspace preferences</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage how you receive updates from PulseWorks AI.
        </p>
      </header>

      <section
        aria-labelledby="notification-settings"
        className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
            <Bell size={20} />
          </div>
          <div>
            <h2
              id="notification-settings"
              className="font-bold text-slate-900"
            >
              Notifications
            </h2>
            <p className="text-sm text-slate-500">
              Choose which workspace updates you want to receive.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {notificationSettings.map((setting) => (
            <label
              key={setting.id}
              htmlFor={setting.id}
              className="flex cursor-pointer items-center justify-between gap-4 py-4"
            >
              <span>
                <span className="block text-sm font-medium text-slate-800">
                  {setting.label}
                </span>
                <span className="mt-1 block text-sm text-slate-500">
                  {setting.description}
                </span>
              </span>
              <input
                id={setting.id}
                type="checkbox"
                checked={setting.checked}
                onChange={(event) =>
                  onPreferenceChange(setting.key, event.target.checked)
                }
                className="h-4 w-4 shrink-0 accent-indigo-600"
              />
            </label>
          ))}
        </div>
      </section>

      <aside className="flex max-w-3xl items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
        <ShieldCheck size={19} className="mt-0.5 shrink-0" />
        <p>
          These preferences apply while this app is open and are not sent to an
          external service.
        </p>
      </aside>
    </div>
  )
}

export default SettingsPage

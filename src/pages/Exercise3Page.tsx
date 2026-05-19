import { SettingsPanel } from '../exercises/exercise3/components/SettingsPanel'

export default function Exercise3Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col bg-zinc-50 px-4 py-8 sm:px-6 lg:px-8 dark:bg-zinc-950">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
          Account settings
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          Manage your profile, notifications, privacy, and how the app looks.
        </p>
      </header>
      <SettingsPanel />
    </main>
  )
}

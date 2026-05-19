import { MultiStepRegistrationForm } from '../exercises/exercise6/components/MultiStepRegistrationForm'

/** Tailwind dark mode (class on <html>) + no explicit text color made body copy nearly invisible on this route. */
const mainSurface =
  'mx-auto my-8 min-h-[calc(100svh-4rem)] max-w-[420px] px-4 text-slate-900 bg-white ' +
  'dark:bg-slate-950 dark:text-slate-100 ' +
  '[&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:font-semibold ' +
  '[&_label]:block [&_label]:text-sm [&_label]:font-medium [&_label]:text-slate-800 dark:[&_label]:text-slate-200 ' +
  '[&_input:not([type=checkbox])]:mt-1 [&_input:not([type=checkbox])]:block [&_input:not([type=checkbox])]:w-full ' +
  '[&_input:not([type=checkbox])]:rounded-md [&_input:not([type=checkbox])]:border [&_input:not([type=checkbox])]:border-slate-300 ' +
  '[&_input:not([type=checkbox])]:bg-white [&_input:not([type=checkbox])]:px-3 [&_input:not([type=checkbox])]:py-2 ' +
  '[&_input:not([type=checkbox])]:text-slate-900 dark:[&_input:not([type=checkbox])]:border-slate-600 ' +
  'dark:[&_input:not([type=checkbox])]:bg-slate-900 dark:[&_input:not([type=checkbox])]:text-slate-100 ' +
  '[&_fieldset]:mt-2 [&_legend]:mb-2 [&_legend]:font-semibold [&_ol]:text-slate-700 dark:[&_ol]:text-slate-300 ' +
  '[&_button]:mr-2 [&_button]:mt-2 [&_button]:rounded-md [&_button]:border [&_button]:border-slate-300 [&_button]:bg-slate-50 ' +
  '[&_button]:px-3 [&_button]:py-2 [&_button]:text-sm [&_button]:font-medium dark:[&_button]:border-slate-600 ' +
  'dark:[&_button]:bg-slate-800 dark:[&_button]:text-slate-100'

export default function Exercise6Page() {
  return (
    <main className={mainSurface}>
      <h1>Create account</h1>
      <MultiStepRegistrationForm />
    </main>
  )
}

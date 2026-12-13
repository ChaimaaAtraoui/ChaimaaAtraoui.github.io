'use client'

export default function ExpandAll() {
  const setAll = (open: boolean) =>
    document.querySelectorAll<HTMLDetailsElement>('.prose details').forEach((d) => (d.open = open))

  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-teal-500/30 bg-teal-500/5 px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
      <span>
        💡 Tip: the sections marked <b>▸</b> open when you click them.
      </span>
      <span className="ml-auto flex gap-3">
        <button
          type="button"
          onClick={() => setAll(true)}
          className="font-medium text-teal-600 hover:underline dark:text-teal-400"
        >
          Expand all
        </button>
        <button
          type="button"
          onClick={() => setAll(false)}
          className="font-medium text-teal-600 hover:underline dark:text-teal-400"
        >
          Collapse all
        </button>
      </span>
    </div>
  )
}

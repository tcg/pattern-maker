import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Icon attribution — Pattern-maker",
  description: "Attribution and license information for the Lucide icons used in Pattern-maker.",
}

const featherIcons = [
  "airplay", "alert-circle", "alert-octagon", "alert-triangle", "aperture", "arrow-down-circle", "arrow-down-left", "arrow-down-right", "arrow-down", "arrow-left-circle", "arrow-left", "arrow-right-circle", "arrow-right", "arrow-up-circle", "arrow-up-left", "arrow-up-right", "arrow-up", "at-sign", "calendar", "cast", "check", "chevron-down", "chevron-left", "chevron-right", "chevron-up", "chevrons-down", "chevrons-left", "chevrons-right", "chevrons-up", "circle", "clipboard", "clock", "code", "columns", "command", "compass", "corner-down-left", "corner-down-right", "corner-left-down", "corner-left-up", "corner-right-down", "corner-right-up", "corner-up-left", "corner-up-right", "crosshair", "database", "divide-circle", "divide-square", "dollar-sign", "download", "external-link", "feather", "frown", "hash", "headphones", "help-circle", "info", "italic", "key", "layout", "life-buoy", "link-2", "link", "loader", "lock", "log-in", "log-out", "maximize", "meh", "minimize", "minimize-2", "minus-circle", "minus-square", "minus", "monitor", "moon", "more-horizontal", "more-vertical", "move", "music", "navigation-2", "navigation", "octagon", "pause-circle", "percent", "plus-circle", "plus-square", "plus", "power", "radio", "rss", "search", "server", "share", "shopping-bag", "sidebar", "smartphone", "smile", "square", "table-2", "tablet", "target", "terminal", "trash-2", "trash", "triangle", "tv", "type", "upload", "x-circle", "x-octagon", "x-square", "x", "zoom-in", "zoom-out",
]

export default function AttributionPage() {
  return (
    <main className="min-h-screen bg-[#F5EEE1] text-[#2F3A2F] font-[family-name:var(--font-nunito)]">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm font-semibold text-[#6B6451] hover:text-[#2F3A2F]">
          ← Back to Pattern-maker
        </Link>

        <h1 className="mt-6 font-[family-name:var(--font-fraunces)] text-4xl font-bold tracking-tight">
          Icon attribution
        </h1>

        <section className="mt-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold">Lucide icons</h2>
          <p className="mt-3 leading-relaxed">
            The icons used in this app are from{" "}
            <a href="https://lucide.dev/" className="font-semibold text-[#4F7A5A] underline">
              Lucide
            </a>
            .
          </p>
          <p className="mt-3 leading-relaxed">
            It is my understanding that these are free to use as you wish, but you should consult the{" "}
            <a href="https://lucide.dev/license" className="font-semibold text-[#4F7A5A] underline">
              Lucide License
            </a>{" "}
            before use in any commercial setting.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold">ISC License</h2>
          <p className="mt-2 text-sm text-[#6B6451]">
            Applies to Lucide. Source: <a href="https://lucide.dev/license" className="underline">https://lucide.dev/license</a>
          </p>
          <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-[#E9DDC6] bg-[#FFFCF6] p-5 text-sm leading-relaxed">
{`ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`}
          </pre>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold">Feather-derived icons</h2>
          <p className="mt-3 leading-relaxed">
            The following Lucide icons are derived from the Feather project:
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#6B6451]">{featherIcons.join(", ")}</p>

          <h3 className="mt-6 font-[family-name:var(--font-fraunces)] text-xl font-bold">
            The MIT License (MIT) (for the icons listed above)
          </h3>
          <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-[#E9DDC6] bg-[#FFFCF6] p-5 text-sm leading-relaxed">
{`MIT License

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`}
          </pre>
        </section>
      </div>
    </main>
  )
}
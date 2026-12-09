import React, { useState } from 'react';
import type { ReVerbPlugin, ReVerbPluginAPI } from '@reverb/plugin-sdk';

const VIEW_ID = 'spider-man';

function SpiderManView() {
  const [glass, setGlass] = useState(true);
  const [pitchBlack, setPitchBlack] = useState(true);

  const bgClass = pitchBlack
    ? 'bg-black'
    : 'bg-[radial-gradient(ellipse_at_top,_#7f1d1d_0%,_#1a0505_55%,_#000000_100%)]';

  const panelClass = glass
    ? 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(220,38,38,0.25)]'
    : 'bg-[#0b0b0b] border border-red-900/60 shadow-lg';

  const accentText = 'text-red-500';
  const headlineText = 'text-white';

  return (
    <div className={`min-h-full w-full p-6 ${bgClass}`}>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className={`${panelClass} rounded-2xl p-6 md:p-8`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p className={`text-xs font-semibold tracking-[0.35em] uppercase ${accentText}`}>
                ReVerb x Spider-Man
              </p>
              <h1 className={`text-3xl font-black tracking-tight md:text-5xl ${headlineText}`}>
                With great music comes great responsibility
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 md:text-base">
                A fan-made themed dashboard panel inspired by Spider-Man colors: bold red, deep black, and web-slinger energy.
                Toggle glass UI and pitch black mode below.
              </p>
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-red-600 bg-gradient-to-br from-red-600 to-red-900 shadow-[0_0_30px_rgba(239,68,68,0.45)]">
              <span className="text-3xl font-black text-white">SM</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setGlass((g) => !g)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                glass
                  ? 'bg-red-600 text-white hover:bg-red-500'
                  : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
              }`}
            >
              Glass UI: {glass ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setPitchBlack((p) => !p)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                pitchBlack
                  ? 'bg-red-600 text-white hover:bg-red-500'
                  : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
              }`}
            >
              Pitch black: {pitchBlack ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'Web Slinger', body: 'Swing through your library with fast searches and queues.' },
            { title: 'Friendly Neighborhood', body: 'Keep playlists ready for every block party.' },
            { title: 'Daily Bugle Mode', body: 'Pitch black canvas for late-night listening sessions.' },
          ].map((card) => (
            <div
              key={card.title}
              className={`${panelClass} rounded-xl p-5`}
            >
              <h2 className={`text-lg font-bold ${accentText}`}>{card.title}</h2>
              <p className="mt-2 text-sm text-zinc-300">{card.body}</p>
            </div>
          ))}
        </div>

        <div className={`${panelClass} rounded-xl p-5`}>
          <h2 className={`text-lg font-bold ${headlineText}`}>Style notes</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
            <li>Glass UI uses translucent panels with backdrop blur.</li>
            <li>Pitch black replaces the red gradient background with pure black.</li>
            <li>Colors stay in Spider-Man territory: red, black, white, and zinc.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const plugin: ReVerbPlugin = {
  onLoad(_api: ReVerbPluginAPI) {
    // no-op
  },
  onEnable(api: ReVerbPluginAPI) {
    api.Views.register({
      id: VIEW_ID,
      title: 'Spider-Man',
      icon: 'Spider',
      routes: [{ path: '/' }],
    });
  },
  onDisable(api: ReVerbPluginAPI) {
    api.Views.unregister(VIEW_ID);
  },
  onUnload() {
    // no-op
  },
};

export default plugin;

"use client";

import { useState } from "react";

import { FILM, clock } from "@/lib/film";

/** The play button is gone once the film starts, so the player takes its focus. */
function takeFocus(player: HTMLIFrameElement | null) {
  player?.focus({ preventScroll: true });
}

/* A still until the reader presses play. Nothing is asked of YouTube before that. */
export function Film() {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="film" id="film">
      <div className="panel-text">
        <h3>{FILM.title}</h3>
        <p>{FILM.description}</p>
      </div>
      {playing ? (
        <iframe
          ref={takeFocus}
          className="film-frame"
          src={`https://www.youtube-nocookie.com/embed/${FILM.id}?autoplay=1&rel=0&playsinline=1`}
          title={FILM.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="film-frame" onClick={() => setPlaying(true)}>
          {/* Plain img: the export is unoptimized, and the frame already has its size. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FILM.still} alt="" width={1504} height={846} loading="lazy" decoding="async" />
          <span className="film-play">Play film, {clock(FILM.seconds)}</span>
        </button>
      )}
    </article>
  );
}

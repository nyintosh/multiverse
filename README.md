<h1 align="center">Multiverse</h1>

<p align="center">
  Track your way through the Marvel Cinematic Universe.<br>
  Every film, series, special and One-Shot, with recaps, easter eggs and the whole story so far, in English and Myanmar.
</p>

<p align="center">
  <img src="docs/images/watch.jpg" width="900" alt="The Watch tab's first screen: the six phases as planets around a sun, under the title and your progress">
</p>

<p align="center">
  <img src="docs/images/timeline.jpg" width="270" alt="The Timeline tab on a phone, with titles by the year they are set in">
  <img src="docs/images/detail.jpg" width="270" alt="Iron Man's page on a phone, over its backdrop, with its facts">
  <img src="docs/images/myanmar.jpg" width="270" alt="The Watch tab on a phone in Myanmar, one poster at a time">
</p>

This is an unofficial fan project. It is not affiliated with or endorsed by Marvel or Disney.

## Use it

Download or clone the repository and open `index.html` in a browser. There is nothing to install or build. Posters load from TMDB, so they need an internet connection; everything else works offline.

What you've watched and your language are saved in your browser only.

## What's in it

- **Watch:** 83 titles in release order, by phase, as a flight through space: scroll to fly past them. With reduced motion on, it's a grid of posters instead.
- **Timeline:** the same titles in story order, by the year they are set in.
- **Story:** the saga told in chapters, from *Iron Man* to *Avengers: Doomsday* and what comes next.
- **Recaps and easter eggs** for every title. They stay hidden until you mark the title as watched or choose to reveal them.
- **English and Myanmar:** the interface, recaps, easter eggs and story are in both. Titles stay in English.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html`, `app.css`, `app.js` | The page |
| `data/titles.js` | Titles, dates, phases and story order |
| `data/prewatch.js`, `data/recaps-*.js`, `data/eastereggs-*.js`, `data/story.js` | The English text |
| `data/my/` | The same text in Myanmar |
| `data/images.js` | TMDB image paths, made by `scripts/posters.mjs` |
| `favicon.ico`, `assets/icons/`, `site.webmanifest` | The site icon in every size |
| `assets/social-preview.jpg` | The picture shown when the link is shared |
| `assets/fonts/` | The typefaces: Unbounded for display, Sora for text, Noto Sans Myanmar for Myanmar |
| `docs/glossary-my.md` | The Myanmar spelling of every name |

Title ids are fixed, because recaps, easter eggs and story chapters refer to them.

After adding a title, fetch its images with a [TMDB API key](https://developer.themoviedb.org/docs/getting-started):

```sh
TMDB_API_KEY=... node scripts/posters.mjs
```

## Corrections

Found a wrong fact or an odd translation? Open an issue with the title and, for a fact, a source. Every fact here should have two.

## Credits

<a href="https://www.themoviedb.org"><img src="assets/tmdb-logo.svg" width="160" alt="The Movie Database (TMDB)"></a>

This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.

## License

[MIT](LICENSE) for the code and the text written for this project. The fonts in `assets/fonts/` are under the SIL Open Font License, with a copy in each font's folder. Posters, backdrops, the TMDB logo, and Marvel names and characters belong to their owners and are not covered by it.

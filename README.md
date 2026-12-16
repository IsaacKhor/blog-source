# Website Source

A [Hugo](https://gohugo.io/) site with a local theme modelled on [qiaochloe.com](https://www.qiaochloe.com/). Tested with Hugo 0.172.3 (standard edition). No npm or external theme required.

```sh
hugo server --bind 127.0.0.1 --port 44127 --renderToMemory
```

Open <http://localhost:44127/>. This is a local preview; `deploy.sh` commits and pushes, so **do not use it to preview**.

- Edit the bio and background in `content/_index.md`.
- Update `data/papers.yaml` and `data/projects.yaml` in display order. Keep each `id` stable for links. The homepage, section pages and search all read those lists.
- Writings live under `content/blog/`. Existing `/blog/` URLs and `/blog/index.xml` are preserved.

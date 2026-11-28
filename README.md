<div align="center">

<img src="icon-512.png" alt="NCERT Buddy logo" width="96" height="96" />

# 📚 NCERT Buddy

### Your AI study buddy for NCERT chapters.

**Pick a chapter, ask a question, and get it explained, as an exam answer, a deep dive, a quick revision, a quiz or a guided study.**
Works with a local chapter database and AI help.

<br />

[![Use It Now](https://img.shields.io/badge/🚀_USE_IT_NOW-ncert.thunderstudy.online-573AFC?style=for-the-badge)](https://ncert.thunderstudy.online/)
[![Free](https://img.shields.io/badge/100%25-FREE-2ea44f?style=for-the-badge)](https://ncert.thunderstudy.online/)
[![PWA](https://img.shields.io/badge/INSTALLABLE-AS_AN_APP-0A84FF?style=for-the-badge)](#-features)

[![Website](https://img.shields.io/badge/🌐_WONDERMAYANK.IN-1f2937?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/✉️_CONTACT-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![GitHub](https://img.shields.io/badge/GITHUB-wondermayank-181717?style=for-the-badge&logo=github)](https://github.com/wondermayank)

<br />

[![Tech](https://skillicons.dev/icons?i=html,css,js,cloudflare)](#-deploy-on-cloudflare-pages)

<br />

⭐ **If this helps you, please star the repo!** ⭐

</div>

---

## ✨ Features

| | Feature | Details |
| :-: | --- | --- |
| 📖 | **Chapter list** | Choose the chapter you want to study |
| 💬 | **Ask anything** | Type a question about the chapter and get an answer |
| 🧠 | **6 study modes** | See the table below |
| 🗄️ | **Local database** | Chapter data is kept in the `data/` folder of this project |
| 🤖 | **AI help** | AI explains and answers using that chapter data |
| 📱 | **Installable** | Works as an app on your phone (PWA) |

### 🎯 Study modes

| Mode | What you get |
| --- | --- |
| **Explain** | The idea explained in simple words |
| **Exam answer** | An answer written the way exams expect |
| **Deep dive** | A longer, detailed explanation |
| **Quick revision** | Short points for last-minute revision |
| **Quiz me** | Questions to test yourself |
| **Guide me** | Step-by-step help through the chapter |

## 🗂️ Project files

| File | What it is |
| --- | --- |
| `index.html` | The app page |
| `study.js` | Study logic (modes, chapters, questions) |
| `_worker.js` | Cloudflare Pages worker that handles the AI requests on the server |
| `data/` | The local chapter database |
| `sw.js`, `manifest.webmanifest` | Service worker and install support (PWA) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons |
| `LICENSE-MIT`, `LICENSE-APACHE`, `NOTICE` | License files |

## 🖥️ Run it locally

```bash
git clone https://github.com/wondermayank/ncert.git
cd ncert
npx wrangler pages dev .
```

Then open the address Wrangler shows (usually `http://localhost:8788`).

To try the AI part locally, put your key in a file named `.dev.vars` (never commit it):

```text
YOUR_KEY_NAME=your-secret-key
```

> 🔑 Check `_worker.js` for the exact variable name it reads.

## 🚀 Deploy on Cloudflare Pages

1. Fork this repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick your fork.
3. Framework preset: **None**. Build command: *(empty)*. Build output directory: `/`.
4. Open **Settings → Variables and Secrets** and add your AI key as an **encrypted secret**. Use the variable name that `_worker.js` reads.
5. Deploy, then add your own domain under **Custom domains**.

> 🔐 **Never put an API key in the code or in this repo.** Always use an encrypted secret on your host.

## 📜 License and credit

The **code** is dual-licensed. You can use it under either of:

- [MIT License](LICENSE-MIT)
- [Apache License 2.0](LICENSE-APACHE)

at your option. Both let you use, modify and share the code, but you **must keep the copyright notice and license** in every copy. If you pick Apache-2.0, you must also keep the [NOTICE](NOTICE) file.

If you use or fork this project, please give credit:

> Based on [NCERT Buddy](https://github.com/wondermayank/ncert) by [Wondermayank](https://wondermayank.in/)

### 📘 About NCERT content

The licenses above cover the **source code only**. NCERT textbook text and other study material belong to **NCERT** or their respective owners and are **not** covered by these licenses. Check NCERT's terms before you reuse or share that content.

NCERT Buddy is an independent project. It is **not affiliated with or endorsed by NCERT**. AI answers can be wrong, so always check important facts in your textbook.

## 📬 Contact

[![Website](https://img.shields.io/badge/WEBSITE-wondermayank.in-573AFC?style=for-the-badge)](https://wondermayank.in/)
[![Contact](https://img.shields.io/badge/CONTACT-wondermayank.in/contact-1f2937?style=for-the-badge)](https://wondermayank.in/contact)
[![Instagram](https://img.shields.io/badge/INSTAGRAM-wondermayank-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/wondermayank)
[![YouTube](https://img.shields.io/badge/YOUTUBE-@wondermayank-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@wondermayank)
[![Telegram](https://img.shields.io/badge/TELEGRAM-wondermayank-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/wondermayank)

<div align="center">

Made with ❤️ in India by **[Wondermayank](https://wondermayank.in/)**

</div>

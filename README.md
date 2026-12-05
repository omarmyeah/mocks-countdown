# 📊 Mocks countdown

A very simple countdown website I made for my schoolmates that shows the amount of time left in days, hours, minutes and seconds until the first mock examination as well as a variety of subjects' mocks' papers in a certain mock exam season in the school. 

The website is currently live at <a href="https://mocks-countdown.vercel.app" target="_blank">mocks-countdown.vercel.app</a>

## 👾 Stack

I used React + Vite to build this website.

### ⚛ Why react?
- A frontend framework I'm fairly comfortable working with
- Allows smooth page navigation with `react router` if needed.
- Contains state (`useState()`) which was used in this project (update the countdown every second.)

### ❓ Why no backend or meta-framework, like Next.js?
A backend wasn't needed here, all operations can be client side for this app, nor was SSR needed because this project doesn't require strong SEO; it's mainly for the ~70 people in my grade level at my school.

Also, no backend allowed fast development velocity.

## ⬇️ Installation


1. Clone the repository:
```zsh
git clone https://github.com/omarmyeah/mocks-countdown.git
```

2. Install dependencies using [pnpm](https://pnpm.io/).
```zsh
pnpm install
pnpm dev
```

3. Start the dev server
```zsh
pnpm dev
```

## 💻 Usage

The website displays the countdown till the first (earliest) mock exam by default. You can select a subject from the navbar by clicking on it which opens a dropdown then clicking on the paper you want to view the time left until.

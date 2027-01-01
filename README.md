### Developer Circles Lagos WIT code lab 

2019-03-23

### What this Project is about:

- This project demonstrates the use of react hooks to consume APIs

### Hooks used

- useState
- useEffect

### Files concerned

- src/RobotCard.jsx

### APIs consumed

- https://jsonplaceholder.typicode.com/users
- https://robohash.org/

## Getting started

Use Node.js 22.22.2 or later within version 22, Node.js 24.15.0 or later within version 24, or Node.js 26 and later. With nvm, run `nvm use` to select the version in `.nvmrc`.

```sh
git clone https://github.com/Princesso/DevC-WIT-Codelab.git
cd DevC-WIT-Codelab
npm ci
npm start
```

Open http://localhost:3000 in your browser. The app loads users from JSONPlaceholder and displays an avatar for each user from Robohash, so it needs an internet connection.

## Available commands

| Command | Description |
| --- | --- |
| `npm start` or `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `build/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the component tests once |
| `npm run lint` | Check the code with ESLint |

## Deployment

Run `npm run build` and upload the contents of `build/` to a static web host. The default build expects to be served from the root of the host.

GitHub Actions runs linting, tests and the production build on Node.js 22 and 24 for pushes to `master` and for pull requests targeting `master`.

### Author

Oluebube Princess Egbuna https://github.com/Princesso

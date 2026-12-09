# Full Stack Open

My solutions to the exercises of the [Full Stack Open](https://fullstackopen.com/en/) course.

## Online application

The phonebook backend (Part 3) is deployed on Render:

- App: https://fullstackopen-9u69.onrender.com/api/persons
- Info page: https://fullstackopen-9u69.onrender.com/info

It runs on the free plan, so the first request after a period of inactivity can take up to a minute.

## Structure

| Folder                     | Contents                                             |
| -------------------------- | ---------------------------------------------------- |
| `part1/unicafe/`           | Part 1: Unicafe feedback app (React)                 |
| `part2/courseinfo/`        | Part 2: Course information (React)                   |
| `part2/phonebook/`         | Part 2: Phonebook frontend (React)                   |
| `part3/phonebook-backend/` | Part 3: Phonebook backend (Node.js, Express, morgan) |

## Running locally

The React apps share one `package.json` at the repository root:

```bash
npm install
npm run dev
```

Then open an app by its path, for example `http://localhost:5173/part2/phonebook/`.

The backend has its own `package.json`:

```bash
cd part3/phonebook-backend
npm install
npm run dev    # restarts on changes
npm start      # plain start
```

It listens on port 3001, or on the port given in the `PORT` environment variable.

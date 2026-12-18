# Tidewater Transit fares

Tidewater Transit is a fictional regional public-transport company. This
repository calculates its fares and builds the fares page.

| File            | What it does                       |
| --------------- | ---------------------------------- |
| `fares.js`      | Calculates fares, in euro cents    |
| `fares.test.js` | The tests for the fares            |
| `build.js`      | Builds the fares page into `dist/` |

## Run it

You need Node.js 22 or later.

```sh
npm test
npm run build
```

There is no pipeline yet. You build it.

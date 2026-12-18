# Tarieven van Tidewater Transit

Tidewater Transit is een verzonnen regionaal openbaarvervoerbedrijf. Deze
repository berekent de tarieven en bouwt de tarievenpagina.

| Bestand         | Wat het doet                        |
| --------------- | ----------------------------------- |
| `fares.js`      | Berekent de tarieven, in eurocenten |
| `fares.test.js` | De tests voor de tarieven           |
| `build.js`      | Bouwt de tarievenpagina in `dist/`  |

## Draaien

Je hebt Node.js 22 of nieuwer nodig.

```sh
npm test
npm run build
```

Er is nog geen pipeline. Die bouw je zelf.

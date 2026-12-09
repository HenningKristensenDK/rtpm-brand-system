# RTPM visual examples

Finished, on-brand visuals to start from. Claude starts from an example, not a blank page, and has room to make it better.

## The test every visual must pass
A project controls lead scrolls past on a phone. In two to three seconds the picture alone, before the caption, must answer: what is happening here, and why should I care? If it needs the caption to make sense, cut words before you shrink type.

What makes ours stop the scroll:
- **One point, said once.** Five to seven words in the headline. One highlight span that reads on its own.
- **A scene from their day, not a concept.** A drawing on a bench, a register that says "closed", a turbine above and below the waterline. Readers stop when they recognise their own work.
- **Restraint reads as premium.** Navy or paper, big type, lots of space, one highlight. A board paper, not an advert.
- **Saveable beats likeable.** A four-step check people forward is worth more than a clever line.

## Which example for which job
| Job | Start from | Why it works |
|---|---|---|
| Stop the scroll with one line | `E1 Face and hook` | A face buys the first second; seven words do the rest. One gold span you can read alone. |
| One message in one picture | `E2 Single image` | Two familiar records, one difference, one gold ring on the problem. The picture lands before the caption. |
| A scene with a hidden layer | `E7 Single image scene` (SVG, 4:5 and 16:9) | A turbine in real proportions. Above water the record, below water the three questions nobody asked. |
| Tell the offer as a story | `E3 Carousel` (4 slides) | Dark opens, light explains, dark closes on an approved result. No pitch. |
| A method people save | `E4 Vertical stack` | Four steps, plain verbs, the payoff last and in gold. |
| Show the shift | `E5 Before after` | The "today" half is flat on purpose. One gold rule, no arrow. |
| Win a comment thread | `E6 Comment image` (3:2) | Reads at 160 px: four words and two lines. |
| Watch it happen | `templates/T8 Motion` (18 s, 4:5) | One item, one owner, a draft, a person approves. Timing and rhythm already solved. |

`X1 DONT - old blue style` shows what we left behind: bright blue, many boxes, several highlights, clip-art. If a draft starts to look like it, strip it back.

All examples tell one illustrative story ("issued is not the same as used") and say "Illustrative scenario" where they show one. Copy and figures are samples, not approved claims.

## How to brief Claude
Name the point, the reader and the example. Leave colours, fonts and margins to the system.

> Point: [one sentence]. Reader: [role]. Start from E2. Give me five headlines of five to seven words with the highlight span marked, then build the best one. Keep the brand colours, fonts and placed logo and photo files. Change layout, sizes or the drawing if it reads better, and tell me in one line what you changed and why.

For motion: "As T8, [length] seconds, end on the approval." The HTML plays in a browser; `templates/render-motion.js` renders it to MP4 if Node, Playwright and ffmpeg are installed (`node render-motion.js "<template>.html" "<out>.mp4" 18 30`).

## Rules for this folder
- Fixed and free follow `docs/marketing-rules.md` 0.5: brand, proof and placed files are fixed; everything else is a default you may break with a one-line reason.
- An example joins only when Henning has approved it or it passed the five-second test (marketing-rules 8). A better one replaces the old one; keep the set at five to eight.
- The HTML files load the fonts from Google Fonts. The PNG beside each file is the approved render.

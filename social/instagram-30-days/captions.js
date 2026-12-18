// Writes captions.md (caption, CTA and hashtags for every post) from posts.js.
const fs = require("fs");
const posts = require("./posts");
const TAGS = "#freedomfounders #freedomflywheel #businessgrowth #clientattraction #professionalservices #financialadvisers #mortgagebrokers #accountants #consultants #australianbusiness";
const day = d => new Date(d + "T00:00:00").toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const plain = s => s.replace(/\*/g, "");
let md = `# Freedom Founders: 30 days of Instagram carousels\n\n@freedomfoundrs · 19 December 2026 to 17 January 2027\n\nEvery post: slides 1–2 hook, then the stack, then the payoff, then the CTA (comment FLYWHEEL or follow). Slides are in the matching \`day-XX_date\` folder.\n\n`;
posts.forEach((p, i) => {
  const n = p.stack.length + 4;
  md += `---\n\n## Day ${i + 1} · ${day(p.date)}\n\n**Theme:** ${p.theme} · **Slides:** ${n}\n\n`;
  md += `**Slide 1:** ${plain(p.hook.filter(Boolean).join(" "))}  \n**Slide 2:** ${plain(p.hook2.join(" "))}  \n`;
  p.stack.forEach(([t, b], k) => (md += `**Slide ${k + 3}:** ${t}: ${b}  \n`));
  md += `**Slide ${n - 1} (payoff):** ${plain(p.payoff.join(" "))}  \n**Slide ${n} (CTA):** ${p.cta} Comment FLYWHEEL. Follow @freedomfoundrs.\n\n`;
  md += `**Caption:**\n\n${p.caption}\n\nComment FLYWHEEL and we'll send you the Freedom Flywheel. Follow @freedomfoundrs for more.\n\n${TAGS}\n\n`;
});
fs.writeFileSync(process.argv[2] || "captions.md", md);
console.log("captions written");

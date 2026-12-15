(function () {
class DCLogic { constructor(props) { this.props = props || {}; this.state = {}; } setState(p) { Object.assign(this.state, p); if (typeof render === "function" && typeof document !== "undefined") render(); } }
const THREADS = [{"area": "Moral formation & learning tech", "years": "2026 \u2013 present", "title": "Virtue in technology-rich learning spaces", "desc": "How do virtues such as honesty, responsibility and practical wisdom show up when children, families and teachers learn with educational technologies, including AI tools? I build observation tools and caregiver surveys and study what people actually do.", "who": "Boston College \u00b7 DevTech Research Group", "related": [{"t": "Grateful with Bots", "m": "Family Day \u00b7 Museum of Science, Boston \u00b7 2026", "l": "About the day \u2197", "h": "[GRATEFUL WITH BOTS LINK]"}, {"t": "Research summary", "m": "Doctoral inquiry \u00b7 in progress", "l": "Coming soon", "h": "[RESEARCH SUMMARY LINK]"}]}, {"area": "Students in computer science", "years": "2023 \u2013 2025", "title": "Students\u2019 experiences in high school CS", "desc": "A survey framework on engagement, belonging and learning, based on the CAPE framework, used with Massachusetts districts to improve their CS programs.", "who": "MIT Teaching Systems Lab \u00b7 with Josh Sheldon, Daniel Boisvert & Justin Reich", "related": [{"t": "Evaluating students\u2019 experience in high school CS education: A CAPE framework-based approach", "m": "Nnamani, Sheldon, Boisvert & Reich \u00b7 SIGCSE 2025", "l": "Read paper \u2197", "h": "[SIGCSE 2025 PAPER LINK]"}, {"t": "Talks", "m": "SIGCSE 2024 \u00b7 SIGCSE 2025 \u00b7 CSTA 2025", "l": "", "h": ""}]}, {"area": "Teachers & AI", "years": "2023 \u2013 2025", "title": "Teacher perspectives on AI in schools", "desc": "What teachers need to make sound decisions about AI. I studied outcomes of a teacher AI workshop, helped shape the Everyday AI curriculum, and co-authored a guide for schools.", "who": "MIT STEP Lab & Teaching Systems Lab", "related": [{"t": "A Guide to AI in Schools: Perspectives for the Perplexed", "m": "Smith, Dukes, Sheldon, Nnamani, Esteves & Reich \u00b7 MIT TSL \u00b7 2025", "l": "Read the guide \u2197", "h": "[GUIDE TO AI IN SCHOOLS LINK]"}, {"t": "Everyday AI", "m": "Teacher AI literacy curriculum \u00b7 MIT STEP Lab \u00b7 2023", "l": "Visit \u2197", "h": "[EVERYDAY AI LINK]"}]}, {"area": "Leaders & practical wisdom", "years": "2022 \u2013 2026", "title": "Practical wisdom in school leadership", "desc": "Can school leaders learn practical wisdom? I helped design and test a program for school leaders, wrote its impact report, and studied how leaders used it.", "who": "Abigail Adams Institute \u00b7 Practical Wisdom Project", "related": [{"t": "From concept to capacity: Evidence of school leaders activating the four functions of phronesis", "m": "Nnamani, Hershey, Anthony, Pacheco & Bohlin \u00b7 Journal of Moral Education \u00b7 2025", "l": "Read article \u2197", "h": "[JME 2025 LINK]"}, {"t": "Jubilee Centre for Character and Virtues Conference", "m": "Talk \u00b7 2024", "l": "", "h": ""}]}];
const VIRTUES = [{"name": "Honesty", "quote": "\u201cCan I hand this in as mine?\u201d", "text": "A student used an AI draft. Saying so, or not, is a choice about honesty, made on an ordinary afternoon."}, {"name": "Responsibility", "quote": "\u201cIt looks right. Do I check it?\u201d", "text": "A tool can sound sure of itself. Someone still owns the result, and students and teachers decide who."}, {"name": "Practical wisdom", "quote": "\u201cWhich of these fits my class today?\u201d", "text": "A teacher weighs the tool\u2019s suggestions against what she knows about her students. That judgment is the point."}];
const DO = [{"t": "Research methods \u00b7 qual \u00b7 mixed", "b": "Qualitative and mixed-methods research, classroom and family observation, survey and rubric design, program evaluation and research synthesis. Tools: R, Tableau, NVivo, Dedoose and Atlas.ti."}, {"t": "Design & build", "b": "Learning design and educational product design, from requirements and user feedback to working prototypes: HTML, CSS, JavaScript, Python, the OpenAI API, GitHub, Vercel and Supabase, plus Figma, Webflow and Articulate. Earlier, I managed software projects and led application integration at Interswitch."}, {"t": "Teaching & school leadership", "b": "Eight years as Vice Principal of a K\u201312 school of about 1,000 students, where I also taught ethics and digital citizenship. I design educator workshops, and I teach Latin, Greek, Hebrew and the cardinal virtues online."}];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { thread: 0, virtue: 2, open: 0 }; }
  renderVals() {
    const acc = '#5FC4B4';
    const s = this.state;
    const threads = THREADS.map((t, i) => {
      const on = i === s.thread;
      return {
        area: t.area, years: t.years, title: t.title, desc: t.desc, who: t.who,
        pressed: on ? 'true' : 'false',
        pick: () => this.setState({ thread: i }),
        dot: { width: '14px', height: '14px', marginTop: '6px', borderRadius: '50%', border: '2px solid ' + acc, background: on ? acc : 'transparent', boxSizing: 'border-box' },
        btn: { flex: '1 1 auto', minWidth: 0, textAlign: 'left', background: 'transparent', border: 0, padding: '0 0 32px', cursor: 'pointer', font: 'inherit', opacity: on ? 1 : 0.62 }
      };
    });
    const related = THREADS[s.thread].related.map((r) => ({ t: r.t, m: r.m, l: r.l, h: r.h, has: !!r.h }));
    const virtues = VIRTUES.map((v, i) => {
      const on = i === s.virtue;
      return { name: v.name, pressed: on ? 'true' : 'false', pick: () => this.setState({ virtue: i }),
        style: { minHeight: '44px', padding: '0 16px', borderRadius: '999px', cursor: 'pointer', fontFamily: 'IBM Plex Mono, monospace', fontSize: '13px', background: on ? acc : 'transparent', color: on ? '#141716' : '#EDE6DD', border: '1px solid ' + (on ? acc : '#2A2F2E') } };
    });
    const doItems = DO.map((d, i) => ({ t: d.t, b: d.b, num: '0' + (i + 1), open: s.open === i, expanded: s.open === i ? 'true' : 'false', sym: s.open === i ? '−' : '+', toggle: () => this.setState({ open: s.open === i ? -1 : i }) }));
    const v = VIRTUES[s.virtue];
    return { threads, related, virtues, vQuote: v.quote, vText: v.text, doItems };
  }
}
const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const css = (o) => Object.entries(o || {}).map(([k, v]) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) + ": " + v).join("; ");
let handlers = [];
const reg = (fn) => { handlers.push(fn); return handlers.length - 1; };
const REGIONS = {
  virtues: { list: "virtues", tpl: (o) => `<button type="button" data-h="${reg(o.pick)}" aria-pressed="${esc(o.pressed)}" style="${css(o.style)}">${esc(o.name)}</button>` },
  threads: { list: "threads", tpl: (o) => `
<li style="display: flex; gap: 18px">
<div aria-hidden="true" style="flex: 0 0 16px; display: flex; flex-direction: column; align-items: center"><span style="${css(o.dot)}"></span><span style="flex: 1 1 auto; width: 1px; background: #2A2F2E"></span></div>
<button type="button" data-h="${reg(o.pick)}" aria-pressed="${esc(o.pressed)}" style="${css(o.btn)}">
<span style="display: flex; flex-wrap: wrap; gap: 4px 14px; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase"><span style="color: #5FC4B4">${esc(o.area)}</span><span style="color: #9A9187">${esc(o.years)}</span></span>
<span style="display: block; margin-top: 6px; font-family: Fraunces, Georgia, serif; font-size: 26px; line-height: 1.2; color: #EDE6DD">${esc(o.title)}</span>
<span style="display: block; margin-top: 8px; font-size: 17px; line-height: 1.55; color: #B8AFA5">${esc(o.desc)}</span>
<span style="display: block; margin-top: 10px; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 12px; color: #9A9187">${esc(o.who)}</span>
</button>
</li>
` },
  related: { list: "related", tpl: (o) => `
<li style="padding: 16px 0; border-top: 1px solid #2A2F2E">
<p style="margin: 0; font-family: Fraunces, Georgia, serif; font-size: 20px; line-height: 1.3">${esc(o.t)}</p>
<p style="margin: 6px 0 0; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 12px; color: #9A9187">${esc(o.m)}</p>
${o.has ? `<a href="${esc(o.h)}" style="display: inline-flex; margin-top: 10px; padding: 4px 12px; border: 1px solid #5FC4B4; border-radius: 999px; font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 12px; text-decoration: none">${esc(o.l)}</a>` : ''}
</li>
` },
  doitems: { list: "doItems", tpl: (o) => `
<div style="border-top: 1px solid #2A2F2E">
<button type="button" data-h="${reg(o.toggle)}" aria-expanded="${esc(o.expanded)}" style="width: 100%; min-height: 56px; display: flex; align-items: center; gap: 16px; background: transparent; border: 0; padding: 12px 0; cursor: pointer; text-align: left; color: #EDE6DD; font-family: Fraunces, Georgia, serif; font-size: 21px"><span style="font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 12px; color: #5FC4B4">${esc(o.num)}</span><span style="flex: 1 1 auto">${esc(o.t)}</span><span aria-hidden="true" style="font-family: 'IBM Plex Mono', ui-monospace, monospace; color: #5FC4B4">${esc(o.sym)}</span></button>
${o.open ? `<p style="margin: 0 0 18px 36px; color: #B8AFA5; font-size: 17px">${esc(o.b)}</p>` : ''}
</div>
` }
};
const comp = new Component({});
function html() {
  handlers = [];
  const v = comp.renderVals();
  const out = {};
  for (const id in REGIONS) out[id] = v[REGIONS[id].list].map(REGIONS[id].tpl).join("");
  out.vquote = esc(v.vQuote); out.vtext = esc(v.vText);
  return out;
}
function render() {
  const out = html();
  for (const id in out) { const el = document.getElementById(id); if (el) el.innerHTML = out[id]; }
}
if (typeof module !== "undefined") { module.exports = { html }; }
else {
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (b) handlers[+b.dataset.h] && handlers[+b.dataset.h](); });
  render();
}
})();

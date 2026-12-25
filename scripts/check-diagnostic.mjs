import { readFileSync } from "node:fs";

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

const html = read("../index.html");
const stagesHtml = read("../stages.html");
const engine = read("../assets/sace-diag.js");
const match = html.match(/window\.SACE_DIAG\s*=\s*(\{[\s\S]*?\});/);

if (!match) {
  errors.push("index.html: window.SACE_DIAG configuration not found");
} else {
  let config;
  try {
    config = JSON.parse(match[1]);
  } catch {
    errors.push("index.html: diagnostic configuration is not valid JSON");
  }

  if (config) {
    assert(Boolean(stagesMatch), "stages.html: diagnostic configuration not found");\n    if (stagesMatch) {\n      try {\n        const stagesConfig = JSON.parse(stagesMatch[1]);\n        assert(JSON.stringify(config) === JSON.stringify(stagesConfig), "index.html and stages.html diagnostic configurations must match");\n      } catch {\n        errors.push("stages.html: diagnostic configuration is not valid JSON");\n      }\n    }\n    assert(typeof config.title === "string" && config.title.trim(), "diagnostic title is required");
    assert(typeof config.intro === "string" && config.intro.trim(), "diagnostic introduction is required");
    assert(Array.isArray(config.stages) && config.stages.length === 10, "expected ten orientation stages");

    const stageNumbers = config.stages.map(stage => stage.num);
    assert(new Set(stageNumbers).size === stageNumbers.length, "stage numbers must be unique");

    let questionCount = 0;
    for (const [stageIndex, stage] of config.stages.entries()) {
      const prefix = "stage " + (stageIndex + 1);
      assert(typeof stage.num === "string" && stage.num.trim(), prefix + ": number is required");
      assert(typeof stage.title === "string" && stage.title.trim(), prefix + ": title is required");
      assert(Array.isArray(stage.qs) && stage.qs.length > 0, prefix + ": at least one question is required");

      for (const [questionIndex, question] of (stage.qs || []).entries()) {
        questionCount += 1;
        const qPrefix = prefix + ", question " + (questionIndex + 1);
        assert(typeof question.q === "string" && question.q.trim(), qPrefix + ": prompt is required");
        assert(Array.isArray(question.opts) && question.opts.length >= 2, qPrefix + ": at least two options are required");
        assert(new Set(question.opts).size === question.opts.length, qPrefix + ": options must be unique");
        assert(Number.isInteger(question.a) && question.a >= 0 && question.a < question.opts.length,
          qPrefix + ": answer index is outside the options range");
        assert(typeof question.concept === "string" && question.concept.trim(), qPrefix + ": concept is required");
      }
    }
    assert(questionCount === 13, "expected 13 diagnostic questions; update this invariant with a reviewed curriculum change");

    assert(Array.isArray(config.nextLinks) && config.nextLinks.length > 0, "diagnostic nextLinks are required");
    for (const link of config.nextLinks || []) {
      assert(typeof link.t === "string" && link.t.trim(), "next link title is required");
      assert(typeof link.d === "string" && link.d.trim(), "next link description is required");
      try {
        const url = new URL(link.href);
        assert(url.protocol === "https:", "next link must use HTTPS: " + link.href);
      } catch {
        errors.push("invalid next link URL: " + link.href);
      }
    }
  }
}

assert(html.includes('id="sace-diag" aria-live="polite"'), "index diagnostic root must announce updates");
assert(!engine.includes("innerHTML"), "diagnostic engine must not interpolate content into innerHTML");
assert(engine.includes("textContent") && engine.includes("safeHref"), "diagnostic engine must use safe text and link rendering");
assert(!engine.includes("مسلط") && !engine.includes("mastered"), "diagnostic result must not claim mastery");
assert(engine.includes("نقطه شروع پیشنهادی"), "diagnostic result must be described as a starting-point suggestion");
assert(!engine.includes("حفره‌های پیش‌نیاز"), "future missed stages must not be mislabeled as prerequisite gaps");
assert(html.includes("بدون API پولی") || html.includes("compute ابری اختیاری"), "landing page must distinguish local learning from optional cloud compute");\nassert(!html.includes("جایت را دقیق می‌گوید") && !html.includes("دقیقا می‌گوید"), "landing page must not promise exact placement");\nassert(!stagesHtml.includes("جایت را دقیق می‌گوید") && !stagesHtml.includes("دقیقا می‌گوید"), "stages page must not promise exact placement");

if (errors.length) {
  console.error("Diagnostic validation failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Diagnostic configuration valid: 10 stages, 13 questions, safe rendering and HTTPS next links.");
  console.log("The self-check is an orientation aid, not a standardized proficiency assessment.");
}

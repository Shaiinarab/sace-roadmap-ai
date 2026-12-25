# AI & Machine Learning in 2026 — مسیر کم‌هزینه و بدون GPU برای دانشجوی ایرانی

**Task:** deep-research-2026  
**Checked:** 2026-12-25  
**مخاطب:** دانشجوی ایرانی با بودجه محدود، بدون کارت بین‌المللی و بدون KYC

## خلاصه اجرایی

در ۲۰۲۶ لازم نیست یادگیری AI را با خرید GPU یا API پولی شروع کرد. مسیر منطقی:

**Python و داده → مبانی ML و ارزیابی → مدل کوچک روی CPU → deep learning با منابع آموزشی رایگان → RAG/agent با ابزار محدود → امنیت و استقرار قابل بازتولید.**

سه تمایز را در کل مسیر حفظ کن:

1. **آموزش رایگان ≠ compute رایگان تضمین‌شده.** Colab و Kaggle سهمیه و availability متغیر دارند.
2. **نرم‌افزار متن‌باز ≠ وزن مدل با مجوز آزاد.** مجوز runtime، وزن و داده آموزش جداگانه بررسی می‌شوند.
3. **اجرای مدل محلی ≠ آموزش مدل بزرگ محلی.** CPU و quantization برای inference و آزمایش کوچک مناسب‌اند؛ آموزش مدل بزرگ همچنان به compute جدی نیاز دارد.

**دسترسی ایران:** منابع عمومی در ۲۰۲۶-۱۲-۲۵ بررسی شدند؛ دسترسی از شبکه داخل ایران، ساخت حساب و محدودیت‌های منطقه‌ای به‌صورت میدانی تست نشده‌اند. همه سرویس‌های میزبانی‌شده در جدول OPEN هستند. ابزار محلی پس از دریافت می‌تواند بدون cloud API اجرا شود؛ دانلود اولیه مدل/بسته ممکن است محدود باشد.

## الف) ده منبع ارزشمند و رایگان/کم‌هزینه

| منبع | کاربرد | هزینه و حساب | ایران | بررسی |
|---|---|---|---|---|
| [Microsoft AI for Beginners](https://github.com/microsoft/AI-For-Beginners) | برنامه ۱۲ هفته‌ای و ۲۴ درس؛ AI، ML، شبکه عصبی، بینایی و NLP؛ Persian translation؛ مسیر بدون GPU و مسیر local/hosted | رایگان و عمومی؛ برای مطالعه حساب لازم نیست؛ مسیر local به Azure/API نیاز ندارد | OPEN؛ مسیر محلی را مبنا قرار بده | 2026-12-25 |
| [fast.ai — Practical Deep Learning](https://course.fast.ai/) | یادگیری عملی deep learning با پروژه‌های بینایی، NLP، tabular و deployment | دوره و کتاب رایگان؛ برای دیدن درس حساب لازم نیست؛ GPU/Colab اختیاری و سهمیه‌اش متغیر است | OPEN | 2026-12-25 |
| [Hugging Face Learn](https://huggingface.co/learn) | LLM، Transformers، Agents، Context Engineering، آموزش مدل، Audio و Robotics | درس‌ها رایگان؛ بعضی تمرین‌ها، Hub یا دوره agent به حساب رایگان نیاز دارند؛ کارت لازم نیست | OPEN؛ مدل‌های gated را پیش‌نیاز نکن | 2026-12-25 |
| [PyTorch Tutorials](https://docs.pytorch.org/tutorials/) | Tensor، autograd، dataset، آموزش مدل، optimization و ذخیره مدل | مستندات و کتابخانه متن‌باز رایگان؛ بدون حساب؛ CPU ممکن است اما کندتر است | OPEN | 2026-12-25 |
| [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html) | ML کلاسیک، preprocessing، validation، metrics، pipelines و model selection | رایگان و BSD؛ نصب محلی؛ بدون حساب و GPU | OPEN | 2026-12-25 |
| [Kaggle Learn](https://www.kaggle.com/learn) | درس‌های کوتاه Python، ML، Pandas، visualization و model evaluation | دوره‌ها رایگان؛ حساب برای پیشرفت/Notebook لازم؛ پرداخت برای مطالعه درس‌ها لازم نیست | OPEN؛ cloud quota و منطقه را پیش‌نیاز نکن | 2026-12-25 |
| [Google Colab FAQ](https://research.google.com/colaboratory/faq.html) | اجرای notebook بدون نصب محلی و آزمایش کوتاه | free tier دارد؛ Google account لازم؛ GPU، VM lifetime و quota تضمین‌شده نیستند؛ پلن‌های پولی جدا هستند | OPEN؛ برای مسیر اصلی روی آن حساب نکن | 2026-12-25 |
| [Ollama Documentation](https://docs.ollama.com/quickstart) | اجرای مدل‌های محلی و API روی دستگاه | runtime محلی رایگان؛ local server بدون API key یا sign-in؛ cloud models نیازمند حساب/کلید و احتمالاً پرداخت‌اند | OPEN برای دانلود؛ اجرای محلی پس از دریافت ممکن است | 2026-12-25 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | inference محلی روی CPU/GPU، GGUF و quantization | متن‌باز MIT؛ بدون حساب برای build/اجرا؛ مجوز وزن مدل جداست | OPEN برای دانلود؛ پس از دریافت محلی | 2026-12-25 |
| [Stanford CS329Z — Engineering AI Agents](https://cs329z.stanford.edu/) | درس پاییز ۲۰۲۶ درباره RAG، tool use، agent loops، evaluation و compound AI systems | محتوای عمومی درس قابل مطالعه؛ فعالیت‌های کلاسی/تقویم ممکن است حساب بخواهند؛ بدون هزینه برای مطالعه منابع | OPEN | 2026-12-25 |

### منابع مکمل امنیت و پروتکل

- [OWASP GenAI LLM Top 10 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) — راهنمای عمومی رایگان، منتشرشده در ۳ اوت ۲۰۲۶؛ برای prompt injection، excessive agency، data/model poisoning و افشای داده.
- [Model Context Protocol specification 2026-07-28](https://modelcontextprotocol.org/specification/2026-07-28/basic) — استاندارد عمومی اتصال ابزار و منابع به مدل‌ها؛ مستندات رایگان، ولی اجرای MCP server باید با حداقل مجوز باشد.

## ب) تغییرات مهم ۲۰۲۴ تا پایان ۲۰۲۶

### ۱. مسیر بدون GPU صریح‌تر شده است

مخزن Microsoft AI for Beginners اکنون مسیرهای محلی و hosted را جدا می‌کند و راهنمای انتخاب مسیر «no GPU» دارد. درس‌ها به Azure subscription، API key یا مدل hosted وابسته نیستند. این الگو برای دانشجوی ایرانی مناسب است: مدل ابری فقط یک افزونه اختیاری باشد، نه پیش‌نیاز.

### ۲. مدل‌های محلی برای inference عملی‌تر شده‌اند

Ollama نصب و اجرای مدل محلی را ساده کرده و llama.cpp inference کم‌وابسته و quantized را روی سخت‌افزارهای متنوع ممکن می‌کند. این برای آزمایش prompt، RAG کوچک و ابزارهای محلی مفید است؛ اما RAM/VRAM، سرعت CPU، حجم مدل و license وزن‌ها همچنان محدودیت واقعی‌اند.

### ۳. آموزش از مدل منفرد به سیستم‌های ترکیبی و agent حرکت کرده است

Hugging Face Learn مسیرهای Agents، Context و Training Agents دارد. Stanford CS329Z در پاییز ۲۰۲۶ روی RAG، tool use، agent loops، evaluation و trade-offهای سیستم‌های چندجزئی تمرکز می‌کند. ساخت agent دیگر صرفاً اتصال یک prompt به چند API نیست؛ state، مجوز، خطا، evaluation و توقف امن مهم‌اند.

### ۴. استاندارد اتصال ابزارها و امنیت به‌روز شده‌اند

- MCP مشخصات نسخه ۲۰۲۶-۰۷-۲۸ را برای base protocol، version negotiation، authorization و tools/resources/prompts منتشر کرده است.
- OWASP GenAI LLM Top 10 2026 در ۳ اوت ۲۰۲۶ منتشر شده و ریسک‌های برنامه‌های LLM و agentic را به‌روز می‌کند.
- این اسناد باید در مرحله امنیت/استقرار باشند، نه صرفاً لینک اختیاری انتهای README.

### ۵. Cloud notebook رایگان، منبع تضمین‌شده compute نیست

FAQ رسمی Colab می‌گوید GPU و منابع رایگان تضمین‌شده یا نامحدود نیستند؛ quota، زمان idle، عمر VM و نوع GPU متغیرند. بنابراین هر پروژه باید CPU/local fallback داشته باشد و با قطع Colab از کار نیفتد.

## پ) بررسی سایت، لینک‌ها و سرفصل‌ها

### وضعیت زنده

https://shaiinarab.github.io/sace-roadmap-ai/ در ابزار مرور این بررسی قابل دریافت نبود. آخرین اجرای GitHub Actions برای main باید به‌عنوان شاهد build/deploy بررسی شود، اما success در Actions معادل دسترسی HTTP از همه شبکه‌ها نیست. وضعیت زنده و دسترسی ایران OPEN است.

### لینک‌های ادامه مسیر

چهار مقصد معرفی‌شده در diagnostic config به مخزن‌های GitHub موجود اشاره می‌کنند:

- sace-roadmap-special-ops
- sace-roadmap-cloud
- sace-roadmap-bioinformatics
- sace-roadmap-everyday-ai

وجود مخزن تأیید شد؛ دسترسی زنده GitHub Pages هر مقصد از شبکه ایران آزمایش نشده است.

### وضعیت ساختار آموزشی

- آزمون ۱۰ مرحله دارد: ۰۰ تا ۰۸ و CAP.
- مجموعاً ۱۳ سوال دارد؛ بیشتر مراحل فقط یک سوال دارند.
- یک سوال در یک مرحله برای برچسب «mastered» یا تعیین دقیق سطح کافی نیست. نتیجه باید صرفاً پیشنهاد نقطه شروع باشد.
- مسیر کلی از مبانی AI، Python، ریاضی، ML، ارزیابی، شبکه عصبی، Transformer، RAG/agent تا deployment/safety منسجم است.
- README می‌گوید GPU پیش‌نیاز نیست؛ این ادعا باید در هر مرحله با یک مسیر CPU/local واقعی پشتیبانی شود، نه با لینک Colab به‌عنوان تنها مسیر اجرا.

### مشکلات مستند در فایل‌های مخزن

1. **AGENTS.md:** به فایل‌های workspace-relative مانند ../../AGENTS.md و ../../.agents/skills/sace-roadmap/SKILL.md ارجاع می‌دهد؛ این‌ها در clone تازه موجود نیستند. دستورالعمل‌های لازم باید داخل همین مخزن باشند.
2. **SIDEWAYS.md:** از مسیرهای نسبی مانند ../special-ops-roadmap/ و ../zand-researcher/ استفاده می‌کند؛ از clone مستقل قابل resolve نیستند. باید به URLهای canonical GitHub تبدیل شوند.
3. **llms.txt:** SACE را «Zand CE association» معرفی می‌کند و مالکیت/نمایندگی رسمی موسسه را القا می‌کند. SACE باید به‌عنوان ابتکار مستقل دانشجویی معرفی شود.
4. **index.html و assets/sace-diag.js:** متن آزمون وعده می‌دهد نتیجه «دقیقاً» محل کاربر را مشخص می‌کند و از «mastered» استفاده می‌کند؛ این ادعا با ۱۳ سوال و یک سوال در بیشتر مراحل سازگار نیست.
5. **assets/sace-diag.js:** خروجی را با innerHTML می‌سازد و hrefهای nextLinks را بدون اعتبارسنجی وارد DOM می‌کند. config فعلاً در HTML نگه‌داری می‌شود، اما shared engine باید safe text rendering و HTTPS-only links داشته باشد.
6. **assets/sace-diag.js:** gaps.slice(1) را «حفره‌های پیش‌نیاز» معرفی می‌کند؛ این فهرست شامل مراحل آینده‌ای است که هنوز به آن‌ها نرسیده‌ای، نه لزوماً پیش‌نیازهای جاافتاده. عنوان و منطق باید تفکیک شوند.
7. **Accessibility:** container تشخیصی باید aria-live داشته باشد و focus پس از پاسخ/نتیجه قابل پیش‌بینی باشد.
8. **Compute claims:** هر استفاده از Colab/Kaggle باید به‌عنوان optional، account-dependent و quota-limited برچسب بخورد. «free» را به معنی GPU تضمینی ننویس.

## ت) حداقل پورتفولیوی قابل دفاع

| پروژه | خروجی | معیار پذیرش |
|---|---|---|
| ۱. Tabular ML baseline | dataset عمومی، preprocessing، train/test split و baseline model | جلوگیری از data leakage، ثبت seed، metric و limitations |
| ۲. Model evaluation | مقایسه دو مدل روی test set ثابت، confusion matrix و error analysis | معیار انتخاب مدل پیش از دیدن نتیجه تعریف شده باشد |
| ۳. CPU local inference | اجرای مدل کوچک quantized با Ollama یا llama.cpp | مدل، quantization، RAM، latency و کیفیت خروجی ثبت شده باشد |
| ۴. RAG کوچک | مجموعه ۲۰–۵۰ سند عمومی، retrieval و پاسخ دارای citation | retrieval test، پاسخ بی‌منبع، hallucination و محدودیت ثبت شود |
| ۵. Agent محدود | دو ابزار با schema مشخص، approval انسانی و stop condition | test cases، tool permissions، logs و failure handling مستند باشد |
| ۶. Reproducible ML pipeline | data validation، training script، config، model card و README | اجرای دوباره، نسخه ابزار و منبع داده قابل بازتولید باشد |

سه پروژه کامل با README، test set و error analysis از ده notebook کپی‌شده ارزشمندتر است.

## ث) پنج روش استفاده از AI برای یادگیری بدون واگذاری فکر

1. **Socratic tutor:** مدل فقط یک سوال در هر نوبت بپرسد؛ قبل از راهنمایی، پاسخ و فرض خودت را ثبت کن.
2. **Code reviewer:** از مدل بخواه edge case و تست پیشنهاد کند، نه اینکه کل پروژه را بنویسد؛ تست‌ها را خودت اجرا کن.
3. **Dataset adversary:** ورودی‌های خراب، missing values، class imbalance و leakage بساز و ببین pipeline چه واکنشی دارد.
4. **Evaluation red-team:** برای RAG/agent prompt injection، tool misuse، پاسخ بی‌منبع و failure mode طراحی کن.
5. **AI-free viva:** بعد از هر ماژول، بدون AI معماری، معیار، داده، خطا و محدودیت پروژه را توضیح بده.

هیچ API key، داده خصوصی یا اطلاعات دانشگاهی محرمانه را در سرویس عمومی وارد نکن.

## پیشنهادهای مشخص برای این مخزن

1. **AGENTS.md:** تمام دستورالعمل‌های لازم را داخل مخزن قرار بده و ارجاع‌های workspace-relative را حذف کن.
2. **SIDEWAYS.md:** مسیرهای نسبی را به URLهای canonical مخزن‌های SACE تبدیل کن.
3. **llms.txt:** هویت مستقل SACE را جایگزین «Zand CE association» کن.
4. **assets/sace-diag.js:** رندر DOM را با textContent/createElement امن کن؛ href فقط HTTPS باشد؛ rel مناسب برای لینک خارجی ثبت شود.
5. **assets/sace-diag.js:** «mastered» را به «پیشنهاد نقطه شروع» تبدیل کن؛ first unmastered stage را از future gaps جدا کن.
6. **index.html:** متن آزمون را از «دقیقاً می‌گوید کجایی» به «پیشنهاد شروع بر اساس خودارزیابی کوتاه» تغییر بده و aria-live اضافه کن.
7. **stages.html و README.md:** برای هر مرحله CPU/local path، حافظه تقریبی، داده لازم و optional بودن cloud compute را روشن کن.
8. **wants/:** shared-diagnostic-engine و link-audit را جدا نگه دار؛ گزارش پژوهشی آن‌ها را انجام‌شده علامت نمی‌زند.
9. **TypeScript 7:** اگر shared engine پیچیده‌تر شد، TypeScript 7.1.2 برای type-checking و مدل داده ارزش دارد. برای سایت استاتیک Go و htmx نیاز واقعی ندارند؛ backend اضافه نکن فقط برای یکسان‌سازی stack.

## منابع اولیه و تاریخ بررسی

- Microsoft AI for Beginners — https://github.com/microsoft/AI-For-Beginners
- Microsoft AI for Beginners study guide — https://github.com/microsoft/AI-For-Beginners/blob/main/study_guide.md
- fast.ai Practical Deep Learning — https://course.fast.ai/
- Hugging Face Learn — https://huggingface.co/learn
- Hugging Face Agents Course — https://huggingface.co/learn/agents-course
- PyTorch Tutorials — https://docs.pytorch.org/tutorials/
- scikit-learn User Guide — https://scikit-learn.org/stable/user_guide.html
- Kaggle Learn — https://www.kaggle.com/learn
- Google Colab FAQ — https://research.google.com/colaboratory/faq.html
- Ollama Quickstart — https://docs.ollama.com/quickstart
- llama.cpp — https://github.com/ggml-org/llama.cpp
- Stanford CS329Z Fall 2026 — https://cs329z.stanford.edu/
- OWASP GenAI LLM Top 10 2026 — https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- MCP specification 2026-07-28 — https://modelcontextprotocol.org/specification/2026-07-28/basic

تمام منابع در ۲۰۲۶-۱۲-۲۵ بررسی شدند؛ وضعیت دسترسی از ایران برای سرویس‌های میزبانی‌شده OPEN است.

**وضعیت:** گزارش پژوهشی تکمیل است. اصلاح shared diagnostic engine، self-contained کردن AGENTS/SIDEWAYS/llms، CPU-path audit و بررسی HTTP لینک‌ها کارهای پیاده‌سازی جداگانه‌اند.


## Implementation follow-up (2026-12-25)

- Replaced the shared diagnostic renderer's innerHTML interpolation with createElement/textContent and HTTPS/same-origin URL validation.
- Rephrased the result as a suggested starting point and separated other missed stages from prerequisite gaps.
- Added aria-live to the diagnostic root and clarified CPU/local versus optional cloud compute in the landing copy.
- Added TypeScript 7.1.2 strict JSDoc checking, a typed diagnostic contract, a structural validator and PR CI.
- Rewrote AGENTS.md as repository-local instructions; corrected SIDEWAYS.md canonical links and llms.txt project identity.

The new type-check and validator are pending GitHub Actions on the PR branch. Live Pages HTTP and downstream synchronization of copied diagnostic assets remain OPEN.

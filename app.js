(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = 'vacademy.ai-course.v2';
  const LEGACY_STORAGE_KEY = 'vacademy.ai-course.v1';
  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // Lesson content is imported verbatim from VA-Academy-Website-v2/lessons.js.
  let lessons = [
  {
    "title": "هوش مصنوعی چیست؟",
    "duration": "۵ دقیقه",
    "kicker": "01 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "هوش مصنوعی یا AI شاخه‌ای از علوم کامپیوتر است که تلاش می‌کند سیستم‌هایی بسازد که کارهایی شبیه توانایی‌های هوشمند انسان انجام دهند؛ مثل فهم زبان، تشخیص تصویر و پیشنهاد دادن."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "مثال ساده: وقتی یک برنامه عکس گربه را از سگ تشخیص می‌دهد، از روشی مبتنی بر هوش مصنوعی استفاده می‌کند."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "AI قرار نیست حتماً مثل انسان فکر کند؛ کافی است بتواند یک کار مشخص را با عملکرد هوشمندانه انجام دهد."
      }
    ]
  },
  {
    "title": "هوش مصنوعی در زندگی روزمره",
    "duration": "۵ دقیقه",
    "kicker": "02 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "احتمالاً هر روز با هوش مصنوعی روبه‌رو می‌شوی؛ حتی اگر متوجه نباشی. پیشنهاد فیلم، مسیریابی، فیلتر هرزنامه و دستیارهای صوتی نمونه‌هایی از آن هستند."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "سامانه پیشنهاد موسیقی، از سلیقه و رفتار قبلی تو الگو می‌گیرد و آهنگ‌های مشابه پیشنهاد می‌کند."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "هرجا نرم‌افزار از داده‌ها برای پیش‌بینی، دسته‌بندی یا پیشنهاد استفاده کند، ممکن است پای AI در میان باشد."
      }
    ]
  },
  {
    "title": "داده؛ سوخت هوش مصنوعی",
    "duration": "۵ دقیقه",
    "kicker": "03 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "داده اطلاعاتی است که یک مدل از آن یاد می‌گیرد. داده می‌تواند متن، تصویر، صدا، عدد یا ویدئو باشد. کیفیت و تنوع داده روی نتیجه اثر می‌گذارد."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "برای آموزش تشخیص میوه، مجموعه‌ای از عکس‌های سیب، موز و پرتقال همراه با برچسب درست لازم است."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "اگر داده‌ها ناقص یا یک‌طرفه باشند، خروجی مدل هم می‌تواند اشتباه یا ناعادلانه شود."
      }
    ]
  },
  {
    "title": "یادگیری ماشین چیست؟",
    "duration": "۵ دقیقه",
    "kicker": "04 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "یادگیری ماشین یا Machine Learning یکی از روش‌های مهم هوش مصنوعی است. به‌جای اینکه همه قانون‌ها را دستی بنویسیم، نمونه‌هایی به سیستم می‌دهیم تا الگوها را پیدا کند."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "با دیدن نمونه‌های زیادی از پیام‌های عادی و هرزنامه، مدل یاد می‌گیرد پیام جدید را دسته‌بندی کند."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "مدل از مثال‌ها الگو می‌گیرد؛ اما این به معنی فهم انسانی یا بی‌خطا بودن آن نیست."
      }
    ]
  },
  {
    "title": "مدل و آموزش آن",
    "duration": "۵ دقیقه",
    "kicker": "05 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "مدل، برنامه‌ای است که الگوهای آموخته‌شده را برای تولید پیش‌بینی یا پاسخ به کار می‌برد. آموزش یعنی تنظیم مدل با استفاده از داده و بازخورد."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "در یک مدل پیش‌بینی قیمت خانه، ویژگی‌هایی مثل متراژ و موقعیت به مدل داده می‌شود تا رابطه آن‌ها با قیمت را یاد بگیرد."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "آموزش خوب به داده مناسب، هدف روشن و ارزیابی دقیق نیاز دارد."
      }
    ]
  },
  {
    "title": "هوش مصنوعی مولد",
    "duration": "۵ دقیقه",
    "kicker": "06 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "هوش مصنوعی مولد یا Generative AI می‌تواند محتوای تازه مانند متن، تصویر، صدا یا کد تولید کند. چت‌بات‌های متنی یکی از نمونه‌های شناخته‌شده آن هستند."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "می‌توانی از یک ابزار مولد بخواهی یک موضوع علمی را در سطح مبتدی توضیح دهد یا برای مطالعه برنامه پیشنهاد کند."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "محتوای تولیدشده ممکن است نادرست باشد؛ پاسخ‌های مهم را با منبع معتبر بررسی کن."
      }
    ]
  },
  {
    "title": "پرامپت‌نویسی؛ هنر درخواست خوب",
    "duration": "۵ دقیقه",
    "kicker": "07 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "پرامپت دستور یا پرسشی است که به ابزار هوش مصنوعی می‌دهی. هرچه هدف، زمینه و قالب خروجی روشن‌تر باشد، معمولاً پاسخ مفیدتری می‌گیری."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "به‌جای «درباره AI بگو»، بنویس: «هوش مصنوعی را در ۵ جمله و با مثال مناسب دانش‌آموز مبتدی توضیح بده»."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "درخواست خوب معمولاً شامل نقش یا زمینه، هدف، محدودیت‌ها و شکل پاسخ است."
      }
    ]
  },
  {
    "title": "محدودیت‌ها و خطاهای AI",
    "duration": "۵ دقیقه",
    "kicker": "08 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "هوش مصنوعی ممکن است اطلاعات اشتباه بسازد، سوگیری داده‌ها را تکرار کند یا در موقعیت تازه عملکرد ضعیفی داشته باشد. خروجی روان لزوماً خروجی درست نیست."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "اگر چت‌بات منبعی را با عنوان و نویسنده‌ای ساختگی معرفی کرد، نباید آن را بدون بررسی پذیرفت."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "برای تصمیم‌های مهم، از چند منبع معتبر کمک بگیر و اطلاعات حساس را وارد ابزارهای ناشناس نکن."
      }
    ]
  },
  {
    "title": "اخلاق و استفاده مسئولانه",
    "duration": "۵ دقیقه",
    "kicker": "09 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "استفاده مسئولانه یعنی به حریم خصوصی، حق مؤلف، عدالت و اثر تصمیم‌های خودکار بر انسان‌ها توجه کنیم."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "برای پروژه مدرسه، از ابزار AI برای ایده‌پردازی کمک بگیر؛ اما متن نهایی را بفهم، بررسی و با بیان خودت تکمیل کن."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "هوش مصنوعی ابزار کمکی است؛ مسئولیت استفاده از آن با انسان است."
      }
    ]
  },
  {
    "title": "اولین پروژه کوچک تو",
    "duration": "۵ دقیقه",
    "kicker": "10 / V ACADEMY",
    "blocks": [
      {
        "type": "lead",
        "text": "حالا یک پروژه ساده طراحی کن: یک دستیار مطالعه که موضوع را دریافت کند، سطح کاربر را بپرسد و یک توضیح کوتاه همراه با سه سؤال تمرینی بسازد."
      },
      {
        "type": "heading",
        "text": "مثال کاربردی"
      },
      {
        "type": "p",
        "text": "پرامپت پیشنهادی: «تو یک مربی مهربان هستی. موضوع [نام موضوع] را برای فرد مبتدی توضیح بده، سپس سه سؤال کوتاه با پاسخ ارائه کن»."
      },
      {
        "type": "callout",
        "title": "نکتهٔ کلیدی",
        "text": "تبریک! تو با مفاهیم پایه AI، داده، یادگیری ماشین، مدل، هوش مصنوعی مولد و پرامپت‌نویسی آشنا شدی. مسیر یادگیری از تمرین ادامه پیدا می‌کند."
      }
    ]
  }
];

  // Local-first persistence. Firebase can later replace this adapter without changing the lesson UI.
  const blankState = () => ({schemaVersion:2,currentIndex:0,completed:[],answers:{},attempts:{},reflections:{},updatedAt:null});
  function loadState(){
    try {
      let raw=localStorage.getItem(STORAGE_KEY);
      // Upgrade the earlier local-only schema without discarding learners' existing progress.
      if(!raw){raw=localStorage.getItem(LEGACY_STORAGE_KEY); if(raw){localStorage.setItem(STORAGE_KEY,raw);}}
      if(!raw) return blankState();
      const parsed=JSON.parse(raw);
      if(!parsed || typeof parsed!=='object') return blankState();
      const safeCompleted=Array.isArray(parsed.completed)?[...new Set(parsed.completed.filter(n=>Number.isInteger(n)&&n>=0&&n<lessons.length))].sort((a,b)=>a-b):[];
      let unlockedIndex=0; while(unlockedIndex<lessons.length-1 && safeCompleted.includes(unlockedIndex)) unlockedIndex++;
      const safeIndex=Number.isInteger(parsed.currentIndex)?Math.max(0,Math.min(unlockedIndex,parsed.currentIndex)):0;
      return {schemaVersion:2,currentIndex:safeIndex,completed:safeCompleted,answers:parsed.answers&&typeof parsed.answers==='object'?parsed.answers:{},attempts:parsed.attempts&&typeof parsed.attempts==='object'?parsed.attempts:{},reflections:parsed.reflections&&typeof parsed.reflections==='object'?parsed.reflections:{},updatedAt:typeof parsed.updatedAt==='string'?parsed.updatedAt:null};
    } catch { return blankState(); }
  }
  let state=loadState();
  window.addEventListener("va-cloud-progress-loaded",event=>{const cloud=event.detail;if(!cloud||typeof cloud!=="object")return;const local=loadState();const merged={...cloud,...local,completed:[...new Set([...(local.completed||[]),...(cloud.completed||[])])].sort((a,b)=>a-b),answers:{...(cloud.answers||{}),...(local.answers||{})},attempts:{...(cloud.attempts||{}),...(local.attempts||{})},reflections:{...(cloud.reflections||{}),...(local.reflections||{})},currentIndex:Math.max(Number(local.currentIndex)||0,Number(cloud.currentIndex)||0)};state=merged;saveState();if(state.currentIndex>=0&&state.currentIndex<lessons.length){buildModuleList();updateProgress();} });
  function saveState(){
    state.schemaVersion=2; state.updatedAt=new Date().toISOString();
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); $('#saveStatus').textContent='پیشرفت ذخیره شد (محلی و در صورت اتصال Firebase، ابری).'; }
    catch { $('#saveStatus').textContent='مرورگر اجازهٔ ذخیره‌سازی محلی نداد؛ اطلاعات فقط تا زمان بازبودن صفحه در دسترس است.'; }
    updateProgress();
    if(window.VACloud?.saveProgress) window.VACloud.saveProgress(state).catch(()=>{ $('#saveStatus').textContent='ذخیره محلی انجام شد؛ همگام‌سازی ابری فعلاً در دسترس نیست.'; });
  }

  const moduleList=$('#moduleList');
  const titleEl=$('#lessonTitle');
  const durationEl=$('#lessonDuration');
  const counterEl=$('#lessonCounter');
  const progressLine=$('#lessonProgressLine');
  const typedLesson=$('#typedLesson');
  const typingState=$('#typingState');
  const typingToggle=$('#typingToggle');
  const typingSkip=$('#typingSkip');
  const activitySection=$('#lessonActivity');
  const activityTitle=$('#activityTitle');
  const activityPrompt=$('#activityPrompt');
  const activityControl=$('#activityControl');
  const activityFeedback=$('#activityFeedback');
  const nextButton=$('#lessonNext');
  const prevButton=$('#lessonPrev');
  const hintEl=$('#lessonHint');
  const reflectionPanel=$('#reflectionPanel');
  let currentIndex=-1;
  let queue=[];
  let queueItem=0;
  let charIndex=0;
  let typingTimer=null;
  let typingPaused=false;
  let typingFinished=false;
  let typingDelay=18;
  let activityDone=false;

  function updateProgress(){
    const done=state.completed.length;
    const pct=Math.round(done/lessons.length*100);
    $('#coursePercent').textContent=`${pct.toLocaleString('fa-IR')}٪`;
    $('#courseProgressBar').style.width=`${pct}%`;
    const progressText=$('#courseProgressText'); if(progressText) progressText.textContent=`${done.toLocaleString('fa-IR')} از ${lessons.length.toLocaleString('fa-IR')} مرحله تکمیل شده`; 
    // Only the next sequential module is unlocked; progress cannot unlock later modules by browsing.
    let unlocked=0;
    while(unlocked<lessons.length-1 && state.completed.includes(unlocked)) unlocked++;
    $$('.module-button',moduleList).forEach((button,i)=>{
      button.classList.toggle('is-done',state.completed.includes(i));
      button.classList.toggle('is-current',i===currentIndex);
      button.disabled=i>unlocked;
      button.setAttribute('aria-current',i===currentIndex?'step':'false');
      const status=$('.module-state',button); if(status) status.textContent=state.completed.includes(i)?'✓':String(i+1).padStart(2,'0');
    });
  }
  function buildModuleList(){
    moduleList.innerHTML='';
    lessons.forEach((lesson,i)=>{
      const button=document.createElement('button'); button.type='button'; button.className='module-button';
      const number=document.createElement('span'); number.className='module-state'; number.textContent=String(i+1).padStart(2,'0');
      const text=document.createElement('span'); text.className='module-name'; text.textContent=lesson.title;
      button.append(number,text); button.addEventListener('click',()=>{if(!button.disabled) showLesson(i);}); moduleList.append(button);
    });
  }
  function stopTyping(){if(typingTimer){clearInterval(typingTimer);typingTimer=null;}}
  function finishTyping(){
    stopTyping();
    queue.slice(queueItem).forEach(item=>{item.node.textContent=item.text;});
    queueItem=queue.length; typingFinished=true; typingPaused=false; typedLesson.classList.remove('is-typing');
    typingState.textContent='متن مرحله کامل شد'; typingToggle.textContent='پخش دوباره';
    activitySection.hidden=true; activityDone=true; if(!state.completed.includes(currentIndex)){state.completed.push(currentIndex);state.completed.sort((a,b)=>a-b);state.currentIndex=currentIndex===lessons.length-1?currentIndex:currentIndex+1;saveState();} nextButton.disabled=false;
    hintEl.textContent='مطالعهٔ این جلسه تمام شد؛ می‌توانی جلسهٔ بعد را باز کنی.';
  }
  function startTyping(){
    if(typingFinished){
      const all=$$('.typed-block',typedLesson); all.forEach(el=>el.classList.add('typing-replay'));
      typingState.textContent='متن کامل است'; return;
    }
    typingPaused=false; typedLesson.classList.add('is-typing'); typingState.textContent='در حال نمایش تایپی…'; typingToggle.textContent='توقف تایپ';
    if(typingTimer) return;
    typingTimer=setInterval(()=>{
      const item=queue[queueItem];
      if(!item){finishTyping();return;}
      if(charIndex<item.text.length){item.node.textContent+=item.text.charAt(charIndex++);}
      else {queueItem++;charIndex=0;}
    },typingDelay);
  }
  function pauseTyping(){if(!typingTimer)return;stopTyping();typingPaused=true;typingState.textContent='تایپ متوقف شد';typingToggle.textContent='ادامهٔ تایپ';}
  function buildTypedBlocks(blocks){
    typedLesson.innerHTML=''; typedLesson.classList.remove('is-typing'); queue=[]; queueItem=0; charIndex=0; typingFinished=false; typingPaused=false;
    blocks.forEach(block=>{
      let wrap,node;
      if(block.type==='callout'){
        wrap=document.createElement('aside');wrap.className='typed-callout';
        const label=document.createElement('b');wrap.append(label);queue.push({node:label,text:block.title});
        node=document.createElement('p');wrap.append(node);
      } else if(block.type==='heading') {wrap=document.createElement('h4');wrap.className='typed-heading';node=wrap;}
      else if(block.type==='lead'){wrap=document.createElement('p');wrap.className='typed-lead';node=wrap;}
      else {wrap=document.createElement('p');wrap.className='typed-paragraph';node=wrap;}
      typedLesson.append(wrap); queue.push({node,text:block.text});
    });
  }
  function recordAttempt(correct){
    const key=String(currentIndex);
    state.attempts[key]=(state.attempts[key]||0)+1;
    state.answers[key]={...(state.answers[key]||{}),lastAttemptCorrect:!!correct,attempts:state.attempts[key]};
  }
  function completeActivity(){
    activityDone=true; nextButton.disabled=false;
    if(!state.completed.includes(currentIndex)) state.completed.push(currentIndex);
    state.completed.sort((a,b)=>a-b);
    state.currentIndex=currentIndex===lessons.length-1?currentIndex:currentIndex+1;
    saveState();
    hintEl.textContent='عالی! این مرحله ثبت شد. برای ادامه، مرحلهٔ بعد را بزن.';
  }
  function renderMcq(activity){
    activity.options.forEach(([value,label])=>{
      const button=document.createElement('button');button.type='button';button.className='activity-option';button.textContent=label;
      button.addEventListener('click',()=>{
        if(activityDone)return;
        $$('.activity-option',activityControl).forEach(b=>b.disabled=true);
        if(value===activity.correct){button.classList.add('is-correct');activityFeedback.textContent=activity.feedback;activityFeedback.className='activity-feedback success';state.answers[currentIndex]={answer:value,correct:true};recordAttempt(true);completeActivity();}
        else {button.classList.add('is-wrong');activityFeedback.textContent='این گزینه دقیق نیست. دوباره به توضیح مرحله برگرد و یک بار دیگر امتحان کن.';activityFeedback.className='activity-feedback retry';state.answers[currentIndex]={answer:value,correct:false};recordAttempt(false);saveState();setTimeout(()=>{$$('.activity-option',activityControl).forEach(b=>{b.disabled=false;b.classList.remove('is-wrong');});},650);}
      });activityControl.append(button);
    });
  }
  function renderActivity(activity){
    activityTitle.textContent=activity.title;activityPrompt.textContent=activity.prompt;activityControl.innerHTML='';activityFeedback.textContent='';activityFeedback.className='activity-feedback';
    if(activity.type==='mcq'){renderMcq(activity);return;}
    if(activity.type==='threshold'){
      activityControl.innerHTML='<div class="sim-card"><div class="sim-readout"><span>امتیاز مدل</span><b>۰٫۶۸</b></div><label class="sim-label" for="thresholdRange">آستانهٔ تصمیم: <output id="thresholdOutput">۰٫۵۰</output></label><input id="thresholdRange" type="range" min="0" max="100" value="50"><div class="sim-scale"><span>۰</span><span>۱</span></div><button type="button" class="activity-submit" id="runThreshold">تحلیل تصمیم</button><p class="sim-result" id="thresholdResult">آستانه را تغییر بده و تحلیل را اجرا کن.</p></div>';
      const range=$('#thresholdRange');range.addEventListener('input',()=>$('#thresholdOutput').textContent=(range.value/100).toFixed(2).replace('.', '٫'));
      $('#runThreshold').addEventListener('click',()=>{const t=Number(range.value)/100;const positive=.68>=t;$('#thresholdResult').textContent=positive?'با این آستانه، نمونه مثبت پیش‌بینی می‌شود. آستانهٔ پایین‌تر معمولاً مثبت‌های بیشتری عبور می‌دهد.':'با این آستانه، نمونه منفی پیش‌بینی می‌شود؛ چون امتیاز ۰٫۶۸ از آستانه کمتر است.';activityFeedback.textContent='نکته: برای انتخاب آستانه باید هزینهٔ مثبت کاذب و منفی کاذب را با توجه به کاربرد بررسی کنی.';activityFeedback.className='activity-feedback success';state.answers[currentIndex]={threshold:t,prediction:positive?'positive':'negative'};recordAttempt(true);completeActivity();});
      return;
    }
    if(activity.type==='metrics'){
      activityControl.innerHTML='<div class="metric-inputs"><label>TP <input id="metricTP" type="number" min="0" value="40"></label><label>FP <input id="metricFP" type="number" min="0" value="10"></label><label>FN <input id="metricFN" type="number" min="0" value="5"></label><label>TN <input id="metricTN" type="number" min="0" value="45"></label></div><button type="button" class="activity-submit" id="calcMetrics">محاسبهٔ معیارها</button><div class="metric-results" id="metricResults">Precision و Recall هنوز محاسبه نشده‌اند.</div>';
      $('#calcMetrics').addEventListener('click',()=>{const tp=Number($('#metricTP').value),fp=Number($('#metricFP').value),fn=Number($('#metricFN').value),tn=Number($('#metricTN').value);if([tp,fp,fn,tn].some(v=>!Number.isFinite(v)||v<0)){activityFeedback.textContent='همهٔ مقادیر باید عدد نامنفی باشند.';return;}const precision=tp+fp?tp/(tp+fp):0,recall=tp+fn?tp/(tp+fn):0,f1=precision+recall?2*precision*recall/(precision+recall):0,accuracy=(tp+tn)/(tp+fp+fn+tn||1);$('#metricResults').textContent=`Precision: ${(precision*100).toFixed(1)}٪   |   Recall: ${(recall*100).toFixed(1)}٪   |   F1: ${(f1*100).toFixed(1)}٪   |   Accuracy: ${(accuracy*100).toFixed(1)}٪`;activityFeedback.textContent='خوب است. حالا به کاربرد فکر کن: کدام نوع خطا هزینهٔ بیشتری دارد؟';activityFeedback.className='activity-feedback success';state.answers[currentIndex]={tp,fp,fn,tn,precision,recall,f1,accuracy};recordAttempt(true);completeActivity();});
      return;
    }
    if(activity.type==='neuron'){
      activityControl.innerHTML='<div class="sim-card"><label class="sim-label" for="neuronRange">مجموع ورودی وزن‌دارِ فرضی: <output id="neuronOutput">۵۰</output></label><input id="neuronRange" type="range" min="0" max="100" value="50"><div class="neuron-meter"><span id="neuronMeter"></span></div><p class="sim-result" id="neuronResult">خروجی فرضی واحد: ۵۰٪</p><button type="button" class="activity-submit" id="confirmNeuron">ثبت مشاهده</button></div>';
      $('#neuronRange').addEventListener('input',()=>{const n=Number($('#neuronRange').value);$('#neuronOutput').textContent=n.toLocaleString('fa-IR');$('#neuronMeter').style.width=`${n}%`;$('#neuronResult').textContent=`خروجی فرضی واحد: ${n.toLocaleString('fa-IR')}٪`;});
      $('#confirmNeuron').addEventListener('click',()=>{state.answers[currentIndex]={input:Number($('#neuronRange').value)};recordAttempt(true);activityFeedback.textContent='این آزمایش فقط رابطهٔ ورودی و خروجی را به‌شکل ساده نشان می‌دهد؛ یادگیری واقعی شبکه با محاسبهٔ زیان و به‌روزرسانی وزن‌ها انجام می‌شود.';activityFeedback.className='activity-feedback success';completeActivity();});
    }
  }
  function showLesson(index){
    if(index<0||index>=lessons.length)return;
    currentIndex=index;state.currentIndex=index;saveState();stopTyping();reflectionPanel.hidden=true;
    const lesson=lessons[index];titleEl.textContent=lesson.title;durationEl.textContent=`حدود ${lesson.duration}`;counterEl.textContent=`مرحله ${String(index+1).padStart(2,'0')} / ${String(lessons.length).padStart(2,'0')}`;
    progressLine.style.width=`${(index+1)/lessons.length*100}%`;
    activityDone=state.completed.includes(index);activitySection.hidden=true;activityControl.innerHTML='';activityFeedback.textContent='';
    prevButton.disabled=index===0;nextButton.disabled=true;nextButton.textContent=index===lessons.length-1?'پایان دوره':'مرحلهٔ بعد ←';
    hintEl.textContent='متن با افکت تایپی نمایش داده می‌شود؛ می‌توانی مکث کنی یا نمایش کامل را انتخاب کنی.';
    buildTypedBlocks(lesson.blocks);activitySection.hidden=true;
    typingToggle.textContent='توقف تایپ';typingSkip.disabled=false;typingState.textContent='در حال آماده‌سازی درس…';
    updateProgress();
    $('#aiCourseShell').scrollIntoView({behavior:document.documentElement.classList.contains('reduce-motion')?'auto':'smooth',block:'start'});
    startTyping();
  }
  function showReflection(){
    stopTyping();$('#aiCourseShell').hidden=true;reflectionPanel.hidden=false;
    const fields=$$('#reflectionForm textarea');fields.forEach(field=>{field.value=state.reflections[field.name]||'';});
    $('#reflectionPanel').scrollIntoView({behavior:'smooth',block:'start'});
    $('#saveStatus').textContent='دورهٔ ده‌مرحله‌ای کامل شد. پاسخ‌های پایانی را بنویس و ذخیره کن.';
  }
  $('#startAiCourse').addEventListener('click',()=>{
    $('#sample-lesson').scrollIntoView({behavior:'smooth',block:'start'});
    const resume=Math.min(Math.max(Number(state.currentIndex)||0,0,0),lessons.length-1);
    showLesson(resume);
  });
  nextButton.addEventListener('click',()=>{
    if(currentIndex<0){showLesson(0);return;}
    if(!activityDone)return;
    if(currentIndex===lessons.length-1){showReflection();return;}
    showLesson(currentIndex+1);
  });
  prevButton.addEventListener('click',()=>{if(currentIndex>0)showLesson(currentIndex-1);});
  typingToggle.addEventListener('click',()=>{
    if(typingFinished){showLesson(currentIndex);return;}
    if(typingTimer)pauseTyping();else startTyping();
  });
  typingSkip.addEventListener('click',finishTyping);
  const typingSpeed=$('#typingSpeed');
  if(typingSpeed){typingSpeed.addEventListener('change',()=>{typingDelay=Math.max(5,Math.min(60,Number(typingSpeed.value)||18));if(typingTimer){pauseTyping();startTyping();typingState.textContent='سرعت تغییر کرد؛ تایپ ادامه دارد';}});}
  $('#reflectionForm').addEventListener('submit',event=>{
    event.preventDefault();const form=new FormData(event.currentTarget);
    state.reflections={insight:String(form.get('insight')||'').slice(0,5000),project:String(form.get('project')||'').slice(0,5000),responsibility:String(form.get('responsibility')||'').slice(0,5000)};
    saveState();$('#saveStatus').textContent='پاسخ‌های پایانی با موفقیت روی همین دستگاه ذخیره شدند.';showToast('یادداشت‌های یادگیری ذخیره شدند.');
  });
  $('#clearProgress').addEventListener('click',()=>{
    if(!confirm('تمام پیشرفت، پاسخ‌ها و یادداشت‌های ذخیره‌شده روی همین دستگاه پاک شوند؟'))return;
    try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem(LEGACY_STORAGE_KEY);}catch{}
    state=blankState();currentIndex=-1;$('#aiCourseShell').hidden=false;reflectionPanel.hidden=true;buildModuleList();updateProgress();
    titleEl.textContent='آماده‌ای با AI دقیق‌تر فکر کنی؟';durationEl.textContent='حدود ۶ دقیقه';counterEl.textContent=`مرحله ۰۱ / ${String(lessons.length).padStart(2,'0')}`;typedLesson.innerHTML='<p class="typed-placeholder">برای شروع دوره، دکمهٔ آغاز را انتخاب کن.</p>';activitySection.hidden=true;nextButton.disabled=false;nextButton.textContent='آغاز دوره ←';prevButton.disabled=true;$('#saveStatus').textContent='پیشرفت این دستگاه پاک شد.';$('#startAiCourse').textContent='شروع دوره ←';$('#lessonProgressLine').style.width='0%';showToast('اطلاعات محلی پاک شد.');
  });

  // Search remains useful for the course catalogue, but all inactive paths are visibly Coming Soon.
  const search=$('#courseSearch');
  if(search){search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase('fa');let count=0;$$('.course-card').forEach(card=>{const match=(card.innerText+' '+(card.dataset.search||'')).toLocaleLowerCase('fa').includes(q);card.hidden=!match;if(match)count++;});$('#emptyState').hidden=count>0;});}
  $$('.hero-hotspots a').forEach(link=>{link.addEventListener('focus',()=>link.classList.add('keyboard-focus'));link.addEventListener('blur',()=>link.classList.remove('keyboard-focus'));});
  $('#year').textContent=String(new Date().getFullYear());
  window.addEventListener('va-cloud-lessons-loaded',event=>{const incoming=Array.isArray(event.detail)?event.detail:[];const cloud=incoming.filter(x=>x&&x.id&&x.title&&Array.isArray(x.blocks)).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));const ids=new Set(lessons.map(l=>l.cloudId).filter(Boolean));cloud.forEach(item=>{const existing=lessons.findIndex(l=>l.cloudId===item.id);if(existing>=0){lessons[existing]={...lessons[existing],...item,cloudId:item.id};}else{lessons.push({...item,cloudId:item.id});ids.add(item.id);}});if(cloud.length){buildModuleList();updateProgress();if(currentIndex>=0&&currentIndex<lessons.length){counterEl.textContent=`مرحله ${String(currentIndex+1).padStart(2,'0')} / ${String(lessons.length).padStart(2,'0')}`;progressLine.style.width=`${(currentIndex+1)/lessons.length*100}%`;}}});
  buildModuleList();updateProgress();
  // Catch cloud lessons even if Firebase's module event completed before this listener was attached.
  if(window.VACloud?.enabled)window.VACloud.getLessons().then(list=>window.dispatchEvent(new CustomEvent('va-cloud-lessons-loaded',{detail:list}))).catch(()=>{});
  if(state.currentIndex>0 || state.completed.length>0) $('#startAiCourse').textContent='ادامهٔ دوره ←';
  if(state.completed.length===lessons.length){nextButton.textContent='پایان و مشاهدهٔ جمع‌بندی';}
})();

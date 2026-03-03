const TOPICS = [
  // id, advanced, es6badge
  { id:'t1',  adv:false, es6:false },
  { id:'t2',  adv:false, es6:false },
  { id:'t3',  adv:false, es6:false },
  { id:'t4',  adv:false, es6:false },
  { id:'t5',  adv:false, es6:false },
  { id:'t6',  adv:false, es6:false },
  { id:'t7',  adv:false, es6:false },
  { id:'t8',  adv:false, es6:false },
  { id:'t9',  adv:false, es6:false },
  { id:'t10', adv:false, es6:false },
  { id:'t11', adv:false, es6:false },
  { id:'t12', adv:false, es6:false },
  { id:'t13', adv:false, es6:false },
  { id:'t14', adv:false, es6:false },
  { id:'t15', adv:false, es6:false },
  { id:'t16', adv:false, es6:false },
  { id:'t17', adv:false, es6:false },
  { id:'t18', adv:false, es6:false },
  { id:'t19', adv:false, es6:false },
  { id:'t20', adv:false, es6:false },
  { id:'t21', adv:true,  es6:true  },
  { id:'t22', adv:true,  es6:true  },
  { id:'t23', adv:true,  es6:true  },
  { id:'t24', adv:true,  es6:true  },
  { id:'t25', adv:true,  es6:true  },
  { id:'t26', adv:true,  es6:true  },
  { id:'t27', adv:true,  es6:true  },
  { id:'t28', adv:true,  es6:true  },
  { id:'t29', adv:true,  es6:false },
  { id:'t30', adv:true,  es6:false },
  { id:'t31', adv:true,  es6:false },
  { id:'t32', adv:true,  es6:false },
  { id:'t33', adv:true,  es6:false },
  { id:'t34', adv:true,  es6:true  },
];

const DATA = {
bn: {
  title: "⚡ JavaScript নোটস — বাংলায়",
  subtitle: "তত্ত্ব + উদাহরণ সহ — ES6 Advanced টপিক সহ সম্পূর্ণ গাইড",
  sidebarSections: ["📘 মূল বিষয়","⚡ Async & ES6","🚀 ES6 Advanced"],
  divider: "🚀 ES6 Advanced Topics",
  theoryLabel: "📖 তত্ত্ব",
  tipLabel: "💡 টিপস: ",
  warnLabel: "⚠️ সতর্কতা: ",
  outputLabel: "▶ আউটপুট: ",
  topics: [
    {
      title:"JavaScript পরিচিতি",
      theory:`JavaScript (JS) একটি <strong>উচ্চ-স্তরের, ডায়নামিক, ইন্টারপ্রেটেড প্রোগ্রামিং ভাষা</strong>। ১৯৯৫ সালে <strong>Brendan Eich</strong> মাত্র ১০ দিনে তৈরি করেন। HTML ও CSS-এর পাশাপাশি JS ওয়েবের তৃতীয় স্তম্ভ।<br><br>JS একটি <strong>Single-threaded, Non-blocking, Event-driven</strong> ভাষা। <strong>ECMAScript (ES)</strong> স্ট্যান্ডার্ড অনুসরণ করে। ES6 (2015) থেকে আধুনিক ফিচার যোগ হয়েছে।`,
      code:`<span class="cmt">// প্রথম JavaScript প্রোগ্রাম</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"হ্যালো, বাংলাদেশ!"</span>);\n<span class="fn">console</span>.<span class="fn">warn</span>(<span class="str">"সতর্কতা"</span>);\n<span class="fn">console</span>.<span class="fn">error</span>(<span class="str">"ত্রুটি"</span>);\n<span class="tag">&lt;script src="app.js"&gt;&lt;/script&gt;</span>`,
      output:"হ্যালো, বাংলাদেশ!",
      tip:"script ট্যাগ সবসময় &lt;body&gt; এর শেষে রাখুন।"
    },
    {
      title:"ভেরিয়েবল (Variable)",
      theory:`ভেরিয়েবল হলো মেমোরিতে <strong>নামযুক্ত ধারক</strong>। তিনটি কীওয়ার্ড: <span class="def-term">var</span> (Function-scoped, hoisted), <span class="def-term">let</span> (Block-scoped, পরিবর্তনযোগ্য), <span class="def-term">const</span> (Block-scoped, অপরিবর্তনীয়)।<br><br><strong>Hoisting:</strong> var ডিক্লেয়ারেশন কোডের শুরুতে উঠে যায়। <strong>Scope:</strong> ভেরিয়েবল কোথায় অ্যাক্সেসযোগ্য তা নির্ধারণ করে।`,
      code:`<span class="kw">var</span> নাম = <span class="str">"রাহিম"</span>;\n<span class="kw">let</span> বয়স = <span class="num">25</span>;\n<span class="kw">const</span> দেশ = <span class="str">"বাংলাদেশ"</span>;\nবয়স = <span class="num">26</span>; <span class="cmt">// ✅</span>\n<span class="cmt">// দেশ = "ভারত"; ❌ TypeError</span>\n<span class="fn">console</span>.<span class="fn">log</span>(x); <span class="cmt">// undefined (hoisting)</span>\n<span class="kw">var</span> x = <span class="num">5</span>;`,
      output:"রাহিম 26 বাংলাদেশ",
      tip:"সর্বদা const ব্যবহার করুন। পরিবর্তন দরকার হলে let। var এড়িয়ে চলুন।"
    },
    {
      title:"ডেটা টাইপ (Data Types)",
      theory:`JS <strong>Dynamically Typed</strong> — রানটাইমে টাইপ নির্ধারিত হয়। দুই ভাগ: <strong>Primitive</strong> (Number, String, Boolean, Null, Undefined, Symbol, BigInt) এবং <strong>Non-Primitive</strong> (Object, Array, Function)।<br><br><strong>Type Coercion:</strong> স্বয়ংক্রিয় টাইপ রূপান্তর। <code style="color:#f7df1e">typeof null === "object"</code> — এটি JS-এর ঐতিহাসিক বাগ।`,
      code:`<span class="kw">let</span> সংখ্যা = <span class="num">42</span>;  <span class="kw">let</span> নাম = <span class="str">"করিম"</span>;\n<span class="kw">let</span> সত্য = <span class="kw">true</span>;  <span class="kw">let</span> খালি = <span class="kw">null</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"5"</span> + <span class="num">3</span>);    <span class="cmt">// "53" (coercion)</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"5"</span> - <span class="num">3</span>);    <span class="cmt">// 2</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="kw">typeof</span> <span class="kw">null</span>);  <span class="cmt">// "object" (বাগ)</span>`,
      output:'"53" | 2 | "object"',
      tip:""
    },
    {
      title:"অপারেটর (Operators)",
      theory:`অপারেটর একটি বা একাধিক operand নিয়ে কাজ করে। প্রকার: <strong>Arithmetic</strong> (+,-,*,/,%,**), <strong>Assignment</strong> (=,+=,-=), <strong>Comparison</strong> (==,===,!=), <strong>Logical</strong> (&&,||,!)।<br><br><strong>Short-circuit:</strong> && এ প্রথম false হলে দ্বিতীয় দেখে না। || এ প্রথম true হলে দ্বিতীয় দেখে না।`,
      code:`<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">2</span> ** <span class="num">10</span>);          <span class="cmt">// 1024</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">5</span> === <span class="str">"5"</span>);         <span class="cmt">// false</span>\n<span class="kw">let</span> নাম = <span class="kw">null</span> || <span class="str">"অজ্ঞাত"</span>;  <span class="cmt">// "অজ্ঞাত"</span>`,
      output:"1024 | false | অজ্ঞাত",
      tip:"সবসময় === ব্যবহার করুন == এর বদলে।"
    },
    {
      title:"কন্ডিশন (Conditions)",
      theory:`কন্ডিশন প্রোগ্রামকে <strong>সিদ্ধান্ত নেওয়ার ক্ষমতা</strong> দেয়। <strong>Falsy মান:</strong> false, 0, "", null, undefined, NaN — বাকি সব truthy।<br><br>switch-এ প্রতিটি case-এ <strong>break</strong> না দিলে fall-through হয়।`,
      code:`<span class="kw">let</span> নম্বর = <span class="num">75</span>;\n<span class="kw">if</span> (নম্বর >= <span class="num">80</span>) <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"A+"</span>);\n<span class="kw">else if</span> (নম্বর >= <span class="num">70</span>) <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"A"</span>);\n<span class="kw">else</span> <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"ফেল"</span>);\n<span class="kw">let</span> ফলাফল = নম্বর >= <span class="num">50</span> ? <span class="str">"পাস"</span> : <span class="str">"ফেল"</span>;`,
      output:"A | পাস",tip:""
    },
    {
      title:"লুপ (Loops)",
      theory:`লুপ একই কোড বারবার চালায়। <span class="def-term">for</span> (counter জানা থাকলে), <span class="def-term">while</span> (শর্ত অজানা হলে), <span class="def-term">for...of</span> (Array/iterable-এ), <span class="def-term">for...in</span> (Object key-এ)।<br><br><strong>break</strong> লুপ থেকে বের হয়, <strong>continue</strong> পরের iteration-এ যায়।`,
      code:`<span class="kw">for</span> (<span class="kw">let</span> i=<span class="num">1</span>; i<=<span class="num">5</span>; i++) <span class="fn">console</span>.<span class="fn">log</span>(i);\n<span class="kw">let</span> ফল=[<span class="str">"আম"</span>,<span class="str">"কলা"</span>,<span class="str">"লিচু"</span>];\n<span class="kw">for</span> (<span class="kw">let</span> f <span class="kw">of</span> ফল) <span class="fn">console</span>.<span class="fn">log</span>(f);\n<span class="kw">let</span> obj={ক:<span class="num">1</span>,খ:<span class="num">2</span>};\n<span class="kw">for</span> (<span class="kw">let</span> k <span class="kw">in</span> obj) <span class="fn">console</span>.<span class="fn">log</span>(k, obj[k]);`,
      output:"1-5 | আম কলা লিচু | ক:1 খ:2",tip:""
    },
    {
      title:"ফাংশন (Function)",
      theory:`ফাংশন হলো <strong>পুনর্ব্যবহারযোগ্য কোড ব্লক</strong>। JS-এ ফাংশন <strong>First-class citizen</strong> — ভেরিয়েবলে রাখা, argument হিসেবে পাঠানো ও return করা যায়।<br><br><strong>Function Declaration</strong> hoisted হয়। <strong>Function Expression</strong> হয় না। <strong>Pure Function</strong> — একই ইনপুটে একই আউটপুট, কোনো side effect নেই।`,
      code:`<span class="kw">function</span> <span class="fn">যোগ</span>(ক, খ) { <span class="kw">return</span> ক + খ; }\n<span class="kw">function</span> <span class="fn">শুভেচ্ছা</span>(নাম = <span class="str">"বন্ধু"</span>) {\n  <span class="kw">return</span> <span class="str">\`হ্যালো, \${নাম}!\`</span>;\n}\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">যোগ</span>(<span class="num">5</span>,<span class="num">3</span>));         <span class="cmt">// 8</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">শুভেচ্ছা</span>());       <span class="cmt">// হ্যালো, বন্ধু!</span>`,
      output:"8 | হ্যালো, বন্ধু!",tip:""
    },
    {
      title:"অ্যারে (Array)",
      theory:`অ্যারে হলো <strong>ordered collection</strong>। Dynamic ও mixed। Index 0 থেকে শুরু।<br><br><strong>Reference type</strong> — দুই ভেরিয়েবলে assign করলে একই মেমোরি পয়েন্ট হয়। কপির জন্য spread বা slice ব্যবহার করুন।`,
      code:`<span class="kw">let</span> শহর=[<span class="str">"ঢাকা"</span>,<span class="str">"চট্টগ্রাম"</span>,<span class="str">"সিলেট"</span>];\nশহর.<span class="fn">push</span>(<span class="str">"রাজশাহী"</span>); শহর.<span class="fn">pop</span>();\n<span class="kw">let</span> কপি=[...শহর]; <span class="cmt">// আলাদা কপি</span>\n<span class="fn">console</span>.<span class="fn">log</span>(শহর.<span class="fn">includes</span>(<span class="str">"ঢাকা"</span>)); <span class="cmt">// true</span>`,
      output:"true",tip:""
    },
    {
      title:"অবজেক্ট (Object)",
      theory:`Object হলো <strong>key-value pair</strong> সংগ্রহ। Key-কে <strong>property</strong>, ফাংশন হলে <strong>method</strong> বলে। <strong>this</strong> — method-এ বর্তমান object নির্দেশ করে।<br><br>Object-ও Reference type। Object.keys/values/entries দিয়ে তথ্য পাওয়া যায়।`,
      code:`<span class="kw">const</span> ছাত্র = {\n  নাম: <span class="str">"সুমাইয়া"</span>, বয়স: <span class="num">22</span>,\n  শুভেচ্ছা() { <span class="kw">return</span> <span class="str">\`আমি \${this.নাম}\`</span>; }\n};\n<span class="kw">const</span> { নাম, বয়স } = ছাত্র;\n<span class="fn">console</span>.<span class="fn">log</span>(Object.<span class="fn">keys</span>(ছাত্র));\n<span class="kw">const</span> আপডেট = { ...ছাত্র, CGPA: <span class="num">3.8</span> };`,
      output:'["নাম","বয়স","শুভেচ্ছা"]',tip:""
    },
    {
      title:"স্ট্রিং মেথড (String Methods)",
      theory:`String হলো <strong>অক্ষরের ক্রম</strong>। <strong>Immutable</strong> — পরিবর্তন করলে নতুন string তৈরি হয়।<br><br>Template Literal (<code style="color:#f7df1e">\`\${}\`</code>) দিয়ে dynamic string সহজে লেখা যায়। + এর চেয়ে Template Literal বেশি পরিষ্কার।`,
      code:`<span class="kw">let</span> s = <span class="str">"  হ্যালো JavaScript  "</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(s.<span class="fn">trim</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(s.<span class="fn">includes</span>(<span class="str">"Java"</span>));    <span class="cmt">// true</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"JS"</span>.<span class="fn">repeat</span>(<span class="num">3</span>));          <span class="cmt">// JSJSJS</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"abc"</span>.<span class="fn">slice</span>(<span class="num">1</span>));         <span class="cmt">// "bc"</span>`,
      output:"হ্যালো JavaScript | true | JSJSJS",tip:""
    },
    {
      title:"অ্যারে মেথড (Array Methods)",
      theory:`<strong>Mutating</strong> (push,pop,splice,sort) — মূল অ্যারে পরিবর্তন করে।<br><strong>Non-Mutating</strong> (map,filter,reduce,find,slice) — নতুন মান return করে।<br><br>Functional programming-এ Non-Mutating মেথড পছন্দনীয়।`,
      code:`<span class="kw">let</span> n=[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>];\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">map</span>(x=>x*<span class="num">2</span>));        <span class="cmt">// [2,4,6,8,10]</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">filter</span>(x=>x%<span class="num">2</span>===<span class="num">0</span>));  <span class="cmt">// [2,4]</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">reduce</span>((a,b)=>a+b,<span class="num">0</span>)); <span class="cmt">// 15</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">some</span>(x=>x><span class="num">4</span>));          <span class="cmt">// true</span>`,
      output:"[2,4,6,8,10] | [2,4] | 15 | true",tip:""
    },
    {
      title:"DOM Manipulation",
      theory:`<strong>DOM</strong> হলো HTML-এর Tree Structure। JS এই tree-এ যেকোনো node পড়তে, পরিবর্তন, যোগ বা মুছতে পারে।<br><br><strong>textContent</strong> নিরাপদ, <strong>innerHTML</strong> HTML parse করে কিন্তু XSS ঝুঁকি আছে।`,
      code:`<span class="kw">const</span> el=document.<span class="fn">querySelector</span>(<span class="str">"#title"</span>);\nel.textContent=<span class="str">"নতুন শিরোনাম"</span>;\nel.style.color=<span class="str">"#f7df1e"</span>;\nel.classList.<span class="fn">toggle</span>(<span class="str">"active"</span>);\n<span class="kw">const</span> p=document.<span class="fn">createElement</span>(<span class="str">"p"</span>);\np.textContent=<span class="str">"নতুন অনুচ্ছেদ"</span>;\ndocument.body.<span class="fn">appendChild</span>(p);`,
      output:"",tip:"User input innerHTML-এ সরাসরি দেবেন না — XSS হতে পারে।"
    },
    {
      title:"ইভেন্ট (Events)",
      theory:`ইভেন্ট হলো ব্রাউজারে ঘটা কোনো ঘটনা।<br><strong>Event Bubbling:</strong> child থেকে parent-এ উঠে।<br><strong>Event Delegation:</strong> parent-এ একটি listener দিয়ে সব child-এর event ধরা।`,
      code:`btn.<span class="fn">addEventListener</span>(<span class="str">"click"</span>, (e) => {\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"ক্লিক!"</span>, e.target);\n});\nform.<span class="fn">addEventListener</span>(<span class="str">"submit"</span>, (e) => {\n  e.<span class="fn">preventDefault</span>();\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"সাবমিট"</span>);\n});`,
      output:"",tip:"Event Delegation ব্যবহার করুন — parent-এ একটি listener দিন।"
    },
    {
      title:"Arrow Function",
      theory:`Arrow Function ES6-এ আসা সংক্ষিপ্ত syntax। <strong>নিজস্ব this নেই</strong> — lexical this ব্যবহার করে।<br><br>Constructor হিসেবে ব্যবহার করা যায় না। Object method-এ সতর্কতার সাথে ব্যবহার করুন।`,
      code:`<span class="kw">const</span> যোগ=(ক,খ)=>ক+খ;\n<span class="kw">const</span> বর্গ=x=>x*x;\n<span class="kw">const</span> ব্যক্তি=নাম=>({ নাম, টাইপ:<span class="str">"মানুষ"</span> });\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">যোগ</span>(<span class="num">3</span>,<span class="num">4</span>), <span class="fn">বর্গ</span>(<span class="num">5</span>));\n[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>].<span class="fn">filter</span>(n=>n><span class="num">1</span>).<span class="fn">map</span>(n=>n*<span class="num">10</span>);`,
      output:"7 | 25 | [20, 30]",tip:""
    },
    {
      title:"Callback Function",
      theory:`Callback হলো ফাংশনের argument হিসেবে পাঠানো ফাংশন। <strong>Synchronous</strong> (forEach,sort) ও <strong>Asynchronous</strong> (setTimeout,fetch) দুই ধরনের।<br><br><strong>Callback Hell</strong> — nested callback-এ কোড অপাঠযোগ্য হয়।`,
      code:`<span class="fn">setTimeout</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"২ সেকেন্ড পর"</span>),<span class="num">2000</span>);\n<span class="kw">function</span> <span class="fn">কাজ</span>(cb) { <span class="fn">cb</span>(); }\n<span class="fn">কাজ</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"কাজ শেষ!"</span>));`,
      output:"",tip:"Callback Hell এড়াতে Promise বা Async/Await ব্যবহার করুন।"
    },
    {
      title:"Promise",
      theory:`Promise হলো async কাজের <strong>প্রতিশ্রুতি</strong>। তিনটি অবস্থা: <span class="def-term">Pending</span>, <span class="def-term">Fulfilled</span>, <span class="def-term">Rejected</span>।<br><br><strong>Promise.all</strong> — সব শেষে ফলাফল। <strong>Promise.race</strong> — যে আগে শেষ।`,
      code:`<span class="kw">const</span> p=<span class="kw">new</span> <span class="fn">Promise</span>((resolve,reject)=>{\n  <span class="fn">resolve</span>({ নাম:<span class="str">"রাহিম"</span> });\n});\np.<span class="fn">then</span>(d=><span class="fn">console</span>.<span class="fn">log</span>(d.নাম))\n .<span class="fn">catch</span>(e=><span class="fn">console</span>.<span class="fn">log</span>(e))\n .<span class="fn">finally</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"সম্পন্ন"</span>));`,
      output:"রাহিম | সম্পন্ন",tip:""
    },
    {
      title:"Async / Await",
      theory:`Promise-এর <strong>Syntactic Sugar</strong>। <span class="def-term">async</span> ফাংশন সবসময় Promise return করে। <span class="def-term">await</span> — শুধু async-এর ভেতরে, Promise শেষ হওয়া পর্যন্ত অপেক্ষা করে।`,
      code:`<span class="kw">async function</span> <span class="fn">ডেটা_আনা</span>() {\n  <span class="kw">try</span> {\n    <span class="kw">const</span> res=<span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">".../users/1"</span>);\n    <span class="kw">const</span> data=<span class="kw">await</span> res.<span class="fn">json</span>();\n    <span class="fn">console</span>.<span class="fn">log</span>(data.name);\n  } <span class="kw">catch</span>(e) { <span class="fn">console</span>.<span class="fn">log</span>(e); }\n}`,
      output:"",tip:"সবসময় try-catch দিয়ে ঘিরুন। Parallel request-এ Promise.all() ব্যবহার করুন।"
    },
    {
      title:"ES6 বেসিক ফিচার",
      theory:`<span class="def-term">Spread (...)</span> array/object ছড়ায়। <span class="def-term">Rest (...)</span> args সংগ্রহ করে। <span class="def-term">Destructuring</span> সহজে মান বের করে।<br><br><span class="def-term">?.</span> — Optional Chaining (null-safe access)। <span class="def-term">??</span> — শুধু null/undefined-এ default দেয়।`,
      code:`<span class="kw">const</span> [প্রথম,,তৃতীয়]=[<span class="str">"আম"</span>,<span class="str">"কলা"</span>,<span class="str">"লিচু"</span>];\n<span class="kw">const</span> { নাম, বয়স=<span class="num">18</span> }={ নাম:<span class="str">"মিম"</span> };\n<span class="kw">const</span> যোগ=(...n)=>n.<span class="fn">reduce</span>((a,b)=>a+b,<span class="num">0</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">0</span>??<span class="str">"ডিফল্ট"</span>); <span class="cmt">// 0</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">0</span>||<span class="str">"ডিফল্ট"</span>); <span class="cmt">// "ডিফল্ট"</span>`,
      output:"আম লিচু | মিম 18 | 0",tip:""
    },
    {
      title:"Error Handling",
      theory:`Error Handle না করলে প্রোগ্রাম বন্ধ হয়। প্রকার: <span class="def-term">SyntaxError</span>, <span class="def-term">ReferenceError</span>, <span class="def-term">TypeError</span>, <span class="def-term">RangeError</span>।<br><br><strong>try</strong> — সম্ভাব্য error কোড। <strong>catch</strong> — error ধরে। <strong>finally</strong> — সর্বদা চলে।`,
      code:`<span class="kw">try</span> {\n  <span class="kw">if</span> (খ===<span class="num">0</span>) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">"শূন্য দিয়ে ভাগ নয়"</span>);\n} <span class="kw">catch</span> (e) {\n  <span class="fn">console</span>.<span class="fn">log</span>(e.name, e.message);\n} <span class="kw">finally</span> {\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"সবসময় চলে"</span>);\n}`,
      output:"Error: শূন্য দিয়ে ভাগ নয় | সবসময় চলে",tip:""
    },
    {
      title:"localStorage & sessionStorage",
      theory:`<span class="def-term">localStorage</span> — স্থায়ী (ব্রাউজার বন্ধেও থাকে)। <span class="def-term">sessionStorage</span> — সাময়িক (ট্যাব বন্ধে মুছে)।<br><br>শুধু String সংরক্ষণ করে — Object-এ JSON.stringify/parse ব্যবহার করুন।`,
      code:`localStorage.<span class="fn">setItem</span>(<span class="str">"সেটিং"</span>,<span class="fn">JSON</span>.<span class="fn">stringify</span>({থিম:<span class="str">"dark"</span>}));\n<span class="kw">const</span> s=<span class="fn">JSON</span>.<span class="fn">parse</span>(localStorage.<span class="fn">getItem</span>(<span class="str">"সেটিং"</span>));\n<span class="fn">console</span>.<span class="fn">log</span>(s.থিম); <span class="cmt">// dark</span>`,
      output:"dark",tip:"Password বা Token localStorage-এ রাখবেন না — XSS Attack-এ চুরি হতে পারে।"
    },
    // Advanced
    {
      title:"Class",
      theory:`Class হলো <strong>Object তৈরির Blueprint</strong>। ES6-এর আগে Constructor Function দিয়ে OOP করা হতো। Class আসলে <strong>Syntactic Sugar</strong> — ভেতরে Prototype ব্যবহার হয়।<br><br><span class="def-term">constructor()</span> — object তৈরিতে চলে। <span class="def-term">static</span> — instance ছাড়া call করা যায়। <span class="def-term">#field</span> — Private (ES2022)।`,
      code:`<span class="kw">class</span> <span class="fn">ব্যাংক</span> {\n  #ব্যালেন্স=<span class="num">0</span>;\n  <span class="fn">constructor</span>(মালিক,প্রাথমিক=<span class="num">0</span>) {\n    <span class="kw">this</span>.মালিক=মালিক;\n    <span class="kw">this</span>.#ব্যালেন্স=প্রাথমিক;\n  }\n  <span class="kw">get</span> <span class="fn">ব্যালেন্স</span>() { <span class="kw">return</span> <span class="kw">this</span>.#ব্যালেন্স; }\n  জমা(n) { <span class="kw">this</span>.#ব্যালেন্স+=n; <span class="kw">return</span> <span class="kw">this</span>; }\n  <span class="kw">static</span> <span class="fn">নতুন</span>(m) { <span class="kw">return new</span> <span class="fn">ব্যাংক</span>(m,<span class="num">500</span>); }\n}\n<span class="kw">const</span> a=<span class="fn">ব্যাংক</span>.<span class="fn">নতুন</span>(<span class="str">"রাহিম"</span>);\na.<span class="fn">জমা</span>(<span class="num">1000</span>).<span class="fn">জমা</span>(<span class="num">500</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(a.ব্যালেন্স); <span class="cmt">// 2000</span>`,
      output:"2000",tip:"Private field (#) ব্যবহার করুন sensitive data-র জন্য।"
    },
    {
      title:"Inheritance (উত্তরাধিকার)",
      theory:`Inheritance মানে একটি class অন্য class-এর <strong>property ও method পায়</strong>। <span class="def-term">extends</span> কীওয়ার্ড দিয়ে parent class থেকে inherit করা হয়।<br><br><span class="def-term">super()</span> — parent constructor call করে। <strong>Method Overriding</strong> — child নিজের মতো method লেখে।`,
      code:`<span class="kw">class</span> <span class="fn">প্রাণী</span> {\n  <span class="fn">constructor</span>(নাম) { <span class="kw">this</span>.নাম=নাম; }\n  <span class="fn">শব্দ</span>() { <span class="kw">return</span> <span class="str">"..."</span>; }\n}\n<span class="kw">class</span> <span class="fn">কুকুর</span> <span class="kw">extends</span> <span class="fn">প্রাণী</span> {\n  <span class="fn">শব্দ</span>() { <span class="kw">return</span> <span class="str">"ঘেউ ঘেউ!"</span>; }\n}\n<span class="kw">const</span> ভুলু=<span class="kw">new</span> <span class="fn">কুকুর</span>(<span class="str">"ভুলু"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(ভুলু.<span class="fn">শব্দ</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(ভুলু <span class="kw">instanceof</span> <span class="fn">প্রাণী</span>);`,
      output:"ঘেউ ঘেউ! | true",tip:""
    },
    {
      title:"Symbol",
      theory:`Symbol হলো ES6-এর নতুন <strong>Primitive data type</strong>। প্রতিটি Symbol <strong>সম্পূর্ণ unique</strong>। Object-এর hidden/unique key হিসেবে ব্যবহার হয়।<br><br><span class="def-term">Symbol.for()</span> — global registry-তে একই key-এ একই Symbol। JSON.stringify-এ Symbol key বাদ পড়ে।`,
      code:`<span class="kw">const</span> id1=<span class="fn">Symbol</span>(<span class="str">"id"</span>);\n<span class="kw">const</span> id2=<span class="fn">Symbol</span>(<span class="str">"id"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(id1===id2); <span class="cmt">// false!</span>\n<span class="kw">const</span> KEY=<span class="fn">Symbol</span>(<span class="str">"secret"</span>);\n<span class="kw">const</span> obj={ নাম:<span class="str">"রাহিম"</span>, [KEY]:<span class="str">"গোপন"</span> };\n<span class="fn">console</span>.<span class="fn">log</span>(obj[KEY]);          <span class="cmt">// গোপন</span>\n<span class="fn">console</span>.<span class="fn">log</span>(Object.<span class="fn">keys</span>(obj));  <span class="cmt">// ["নাম"]</span>`,
      output:'false | গোপন | ["নাম"]',tip:""
    },
    {
      title:"Iterator & Generator",
      theory:`<strong>Iterator</strong> হলো এমন object যার <code style="color:#f7df1e">next()</code> method আছে এবং <code style="color:#f7df1e">{ value, done }</code> return করে।<br><br><strong>Generator</strong> (<code style="color:#f7df1e">function*</code>) হলো বিশেষ ফাংশন যা <strong>pause ও resume</strong> করা যায়। <span class="def-term">yield</span> দিয়ে মান বের করে pause হয়।`,
      code:`<span class="kw">function</span>* <span class="fn">ফিবোনাচি</span>() {\n  <span class="kw">let</span> [a,b]=[<span class="num">0</span>,<span class="num">1</span>];\n  <span class="kw">while</span> (<span class="kw">true</span>) {\n    <span class="kw">yield</span> a;\n    [a,b]=[b,a+b];\n  }\n}\n<span class="kw">const</span> fib=<span class="fn">ফিবোনাচি</span>();\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 0</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 1</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 1</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 2</span>`,
      output:"0 | 1 | 1 | 2",tip:"Generator দিয়ে বড় dataset lazy load করুন।"
    },
    {
      title:"Map & Set",
      theory:`<strong>Map</strong> হলো key-value collection যেখানে key যেকোনো টাইপের হতে পারে। insertion order বজায় থাকে।<br><br><strong>Set</strong> হলো <strong>unique values</strong>-এর collection — duplicate স্বয়ংক্রিয়ভাবে বাদ পড়ে।`,
      code:`<span class="kw">const</span> স্কোর=<span class="kw">new</span> <span class="fn">Map</span>();\nস্কোর.<span class="fn">set</span>(<span class="str">"রাহিম"</span>,<span class="num">95</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(স্কোর.<span class="fn">get</span>(<span class="str">"রাহিম"</span>)); <span class="cmt">// 95</span>\n<span class="kw">const</span> nums=<span class="kw">new</span> <span class="fn">Set</span>([<span class="num">1</span>,<span class="num">2</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">3</span>]);\n<span class="fn">console</span>.<span class="fn">log</span>([...nums]); <span class="cmt">// [1,2,3]</span>\n<span class="kw">const</span> arr=[<span class="str">"ক"</span>,<span class="str">"খ"</span>,<span class="str">"ক"</span>];\n<span class="fn">console</span>.<span class="fn">log</span>([...<span class="kw">new</span> <span class="fn">Set</span>(arr)]); <span class="cmt">// ["ক","খ"]</span>`,
      output:'95 | [1,2,3] | ["ক","খ"]',tip:'Array থেকে duplicate সরাতে: [...new Set(array)]'
    },
    {
      title:"WeakMap & WeakSet",
      theory:`<strong>Weak Reference</strong> রাখে — object-এর অন্য কোনো reference না থাকলে Garbage Collector স্বয়ংক্রিয়ভাবে মেমোরি খালি করে।<br><br>WeakMap-এ শুধুমাত্র Object key হতে পারে। size, iteration সম্ভব নয়। Private data pattern-এ আদর্শ।`,
      code:`<span class="kw">const</span> _data=<span class="kw">new</span> <span class="fn">WeakMap</span>();\n<span class="kw">class</span> <span class="fn">User</span> {\n  <span class="fn">constructor</span>(নাম,পাস) {\n    <span class="kw">this</span>.নাম=নাম;\n    _data.<span class="fn">set</span>(<span class="kw">this</span>,{পাস});\n  }\n  <span class="fn">যাচাই</span>(input) {\n    <span class="kw">return</span> _data.<span class="fn">get</span>(<span class="kw">this</span>).পাস===input;\n  }\n}\n<span class="kw">const</span> u=<span class="kw">new</span> <span class="fn">User</span>(<span class="str">"রাহিম"</span>,<span class="str">"1234"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(u.<span class="fn">যাচাই</span>(<span class="str">"1234"</span>));  <span class="cmt">// true</span>`,
      output:"true",warn:"WeakMap/WeakSet iterate করা যায় না এবং size জানা যায় না।"
    },
    {
      title:"Proxy & Reflect",
      theory:`<strong>Proxy</strong> হলো object-এর সামনে একটি <strong>মধ্যস্থতাকারী</strong>। Object-এর read, write, delete আটকে custom logic চালানো যায়। Vue.js ও MobX-এর reactivity-র ভিত্তি।<br><br><strong>Reflect</strong> হলো Proxy trap-এর ভেতরে default behavior চালানোর জন্য।`,
      code:`<span class="kw">const</span> handler={\n  <span class="fn">set</span>(t,p,v) {\n    <span class="kw">if</span>(p===<span class="str">"বয়স"</span>&&<span class="kw">typeof</span> v!==<span class="str">"number"</span>)\n      <span class="kw">throw new</span> <span class="fn">TypeError</span>(<span class="str">"সংখ্যা দিন"</span>);\n    <span class="kw">return</span> Reflect.<span class="fn">set</span>(t,p,v);\n  }\n};\n<span class="kw">const</span> obj=<span class="kw">new</span> <span class="fn">Proxy</span>({},handler);\nobj.নাম=<span class="str">"রাহিম"</span>; obj.বয়স=<span class="num">25</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(obj.নাম, obj.বয়স);`,
      output:"রাহিম 25",tip:"Proxy ব্যবহার করুন validation, logging, caching বা reactive data তৈরিতে।"
    },
    {
      title:"Modules (import / export)",
      theory:`Module হলো কোডকে <strong>ছোট পুনর্ব্যবহারযোগ্য ফাইলে ভাগ করার পদ্ধতি</strong>।<br><br><strong>Named Export</strong> — একাধিক, নাম দিয়ে import করতে হয়। <strong>Default Export</strong> — একটি ফাইলে একটি, যেকোনো নামে import যায়। <strong>Dynamic Import</strong> — runtime-এ lazy load।`,
      code:`<span class="cmt">// math.js</span>\n<span class="kw">export const</span> PI=<span class="num">3.14159</span>;\n<span class="kw">export function</span> <span class="fn">বর্গ</span>(x) { <span class="kw">return</span> x**<span class="num">2</span>; }\n<span class="kw">export default function</span> <span class="fn">যোগ</span>(a,b) { <span class="kw">return</span> a+b; }\n\n<span class="cmt">// app.js</span>\n<span class="kw">import</span> যোগ <span class="kw">from</span> <span class="str">"./math.js"</span>;\n<span class="kw">import</span> { PI, বর্গ } <span class="kw">from</span> <span class="str">"./math.js"</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">যোগ</span>(<span class="num">5</span>,<span class="num">3</span>), PI, <span class="fn">বর্গ</span>(<span class="num">4</span>));`,
      output:"8 | 3.14159 | 16",tip:"Dynamic import() ব্যবহার করুন বড় library lazy load করতে।"
    },
    {
      title:"Closures",
      theory:`Closure হলো ফাংশনের বাইরের scope-এর variable মনে রাখার ক্ষমতা। একটি inner function বাইরের ফাংশনের variable <strong>execution শেষ হলেও</strong> access করতে পারে।<br><br>Private variable তৈরি, Factory function, counter, memoization-এ ব্যাপক ব্যবহার।`,
      code:`<span class="kw">function</span> <span class="fn">কাউন্টার</span>() {\n  <span class="kw">let</span> count=<span class="num">0</span>;\n  <span class="kw">return</span> {\n    বাড়াও:()=>++count,\n    কমাও:()=>--count,\n    মান:()=>count\n  };\n}\n<span class="kw">const</span> c=<span class="fn">কাউন্টার</span>();\nc.<span class="fn">বাড়াও</span>(); c.<span class="fn">বাড়াও</span>(); c.<span class="fn">কমাও</span>();\n<span class="fn">console</span>.<span class="fn">log</span>(c.<span class="fn">মান</span>()); <span class="cmt">// 1</span>`,
      output:"1",tip:"Closure-এ loop variable capture-এ সতর্ক থাকুন — var-এর বদলে let ব্যবহার করুন।"
    },
    {
      title:"Prototype Chain",
      theory:`JavaScript-এর Inheritance <strong>Prototype-ভিত্তিক</strong>। প্রতিটি object-এর একটি hidden <code style="color:#f7df1e">[[Prototype]]</code> link আছে। কোনো property না পেলে এই chain ধরে উপরে খোঁজা হয়।<br><br>Class syntax ভেতরে Prototype ব্যবহার করে। <span class="def-term">hasOwnProperty()</span> — নিজের property কিনা পরীক্ষা করে।`,
      code:`<span class="kw">function</span> <span class="fn">প্রাণী</span>(নাম) { <span class="kw">this</span>.নাম=নাম; }\nপ্রাণী.prototype.<span class="fn">পরিচয়</span>=<span class="kw">function</span>(){\n  <span class="kw">return</span> <span class="str">\`আমি \${this.নাম}\`</span>;\n};\n<span class="kw">const</span> বিড়াল=<span class="kw">new</span> <span class="fn">প্রাণী</span>(<span class="str">"মিনু"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(বিড়াল.<span class="fn">পরিচয়</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(বিড়াল.<span class="fn">hasOwnProperty</span>(<span class="str">"নাম"</span>));`,
      output:"আমি মিনু | true",tip:""
    },
    {
      title:"Event Loop & Concurrency",
      theory:`JavaScript Single-threaded হলেও Async কাজ পরিচালনা করে <strong>Event Loop</strong>-এর মাধ্যমে।<br><br><span class="def-term">Call Stack</span> — চলমান functions। <span class="def-term">Microtask Queue</span> — Promise .then() (আগে চলে)। <span class="def-term">Macrotask Queue</span> — setTimeout (পরে চলে)।`,
      code:`<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"১ Sync"</span>);\n<span class="fn">setTimeout</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"৩ Macrotask"</span>),<span class="num">0</span>);\n<span class="fn">Promise</span>.<span class="fn">resolve</span>().<span class="fn">then</span>(()=>\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"২ Microtask"</span>)\n);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"১ Sync শেষ"</span>);`,
      output:"১ Sync → ১ Sync শেষ → ২ Microtask → ৩ Macrotask",tip:""
    },
    {
      title:"Currying & Partial Application",
      theory:`<strong>Currying</strong> হলো একটি ফাংশনকে রূপান্তর করা যাতে সে <strong>একটি একটি করে argument নেয়</strong> এবং প্রতিটিতে নতুন ফাংশন return করে।<br><br><strong>Partial Application</strong> হলো ফাংশনের কিছু argument আগে দিয়ে নতুন ফাংশন তৈরি।`,
      code:`<span class="kw">const</span> যোগ=a=>b=>c=>a+b+c;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">যোগ</span>(<span class="num">1</span>)(<span class="num">2</span>)(<span class="num">3</span>)); <span class="cmt">// 6</span>\n<span class="kw">const</span> গুণক=n=>x=>n*x;\n<span class="kw">const</span> দ্বিগুণ=<span class="fn">গুণক</span>(<span class="num">2</span>);\n<span class="kw">const</span> তিনগুণ=<span class="fn">গুণক</span>(<span class="num">3</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">দ্বিগুণ</span>(<span class="num">5</span>));  <span class="cmt">// 10</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">তিনগুণ</span>(<span class="num">4</span>)); <span class="cmt">// 12</span>`,
      output:"6 | 10 | 12",tip:""
    },
    {
      title:"Memoization & Performance",
      theory:`Memoization হলো <strong>expensive computation-এর ফলাফল cache করে</strong> রাখার technique। একই input-এ পুনরায় কল হলে cache থেকে সরাসরি return করে।<br><br>Pure Function-এ সবচেয়ে কার্যকর। React-এ useMemo, useCallback একই ধারণায় কাজ করে।`,
      code:`<span class="kw">const</span> memoize=fn=>{\n  <span class="kw">const</span> cache=<span class="kw">new</span> <span class="fn">Map</span>();\n  <span class="kw">return</span> (...args)=>{\n    <span class="kw">const</span> key=<span class="fn">JSON</span>.<span class="fn">stringify</span>(args);\n    <span class="kw">if</span>(cache.<span class="fn">has</span>(key)) <span class="kw">return</span> cache.<span class="fn">get</span>(key);\n    <span class="kw">const</span> r=<span class="fn">fn</span>(...args);\n    cache.<span class="fn">set</span>(key,r);\n    <span class="kw">return</span> r;\n  };\n};\n<span class="kw">const</span> fib=<span class="fn">memoize</span>(n=>n<=<span class="num">1</span>?n:<span class="fn">fib</span>(n-<span class="num">1</span>)+<span class="fn">fib</span>(n-<span class="num">2</span>));\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">fib</span>(<span class="num">10</span>)); <span class="cmt">// 55 (দ্রুত)</span>`,
      output:"55",tip:"Memoization শুধুমাত্র Pure Function-এ ব্যবহার করুন।"
    },
    {
      title:"Regular Expressions (Regex)",
      theory:`Regular Expression হলো <strong>pattern matching-এর জন্য বিশেষ syntax</strong>। String-এ pattern খোঁজা, যাচাই, প্রতিস্থাপনে ব্যবহার হয়।<br><br><span class="def-term">g</span> — global, <span class="def-term">i</span> — case-insensitive। <span class="def-term">\\d</span> — digit, <span class="def-term">\\w</span> — word, <span class="def-term">.</span> — যেকোনো। ES2018-এ Named Groups যোগ হয়েছে।`,
      code:`<span class="kw">const</span> mobile=<span class="tag">/^(\+880|0)?1[3-9]\d{8}$/</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(mobile.<span class="fn">test</span>(<span class="str">"01712345678"</span>)); <span class="cmt">// true</span>\n<span class="kw">const</span> date=<span class="tag">/(?&lt;y&gt;\d{4})-(?&lt;m&gt;\d{2})-(?&lt;d&gt;\d{2})/</span>;\n<span class="kw">const</span> m=<span class="str">"2025-03-15"</span>.<span class="fn">match</span>(date);\n<span class="fn">console</span>.<span class="fn">log</span>(m.groups); <span class="cmt">// {y:"2025",m:"03",d:"15"}</span>`,
      output:'true | {y:"2025",m:"03",d:"15"}',tip:"Regex পরীক্ষা করতে regex101.com ব্যবহার করুন।"
    }
  ]
},
en: {
  title: "⚡ JavaScript Notes — In English",
  subtitle: "Complete Guide with Theory + Examples — Including ES6 Advanced Topics",
  sidebarSections: ["📘 Core Topics","⚡ Async & ES6","🚀 ES6 Advanced"],
  divider: "🚀 ES6 Advanced Topics",
  theoryLabel: "📖 Theory",
  tipLabel: "💡 Tip: ",
  warnLabel: "⚠️ Warning: ",
  outputLabel: "▶ Output: ",
  topics: [
    {
      title:"Introduction to JavaScript",
      theory:`JavaScript (JS) is a <strong>high-level, dynamic, interpreted programming language</strong>. Created in 1995 by <strong>Brendan Eich</strong> in just 10 days. Alongside HTML and CSS, JS is the third pillar of the web.<br><br>JS is <strong>Single-threaded, Non-blocking, Event-driven</strong>. It follows the <strong>ECMAScript (ES)</strong> standard. ES6 (2015) introduced many modern features.`,
      code:`<span class="cmt">// First JavaScript Program</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Hello, World!"</span>);\n<span class="fn">console</span>.<span class="fn">warn</span>(<span class="str">"Warning"</span>);\n<span class="fn">console</span>.<span class="fn">error</span>(<span class="str">"Error"</span>);\n<span class="tag">&lt;script src="app.js"&gt;&lt;/script&gt;</span>`,
      output:"Hello, World!",
      tip:"Always place the script tag at the end of &lt;body&gt; so it runs after HTML loads."
    },
    {
      title:"Variables",
      theory:`A variable is a <strong>named container in memory</strong>. Three keywords: <span class="def-term">var</span> (Function-scoped, hoisted), <span class="def-term">let</span> (Block-scoped, mutable), <span class="def-term">const</span> (Block-scoped, immutable).<br><br><strong>Hoisting:</strong> var declarations are moved to the top. <strong>Scope:</strong> determines where a variable is accessible.`,
      code:`<span class="kw">var</span> name = <span class="str">"Rahim"</span>;\n<span class="kw">let</span> age = <span class="num">25</span>;\n<span class="kw">const</span> country = <span class="str">"Bangladesh"</span>;\nage = <span class="num">26</span>; <span class="cmt">// ✅</span>\n<span class="cmt">// country = "India"; ❌ TypeError</span>\n<span class="fn">console</span>.<span class="fn">log</span>(x); <span class="cmt">// undefined (hoisting)</span>\n<span class="kw">var</span> x = <span class="num">5</span>;`,
      output:"Rahim 26 Bangladesh",
      tip:"Always use const. Use let when reassignment is needed. Avoid var."
    },
    {
      title:"Data Types",
      theory:`JS is <strong>Dynamically Typed</strong> — types are determined at runtime. Two categories: <strong>Primitive</strong> (Number, String, Boolean, Null, Undefined, Symbol, BigInt) and <strong>Non-Primitive</strong> (Object, Array, Function).<br><br><strong>Type Coercion:</strong> automatic type conversion. <code style="color:#f7df1e">typeof null === "object"</code> — a famous JS bug.`,
      code:`<span class="kw">let</span> num = <span class="num">42</span>;  <span class="kw">let</span> name = <span class="str">"Karim"</span>;\n<span class="kw">let</span> bool = <span class="kw">true</span>;  <span class="kw">let</span> empty = <span class="kw">null</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"5"</span> + <span class="num">3</span>);    <span class="cmt">// "53" (coercion)</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"5"</span> - <span class="num">3</span>);    <span class="cmt">// 2</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="kw">typeof</span> <span class="kw">null</span>);  <span class="cmt">// "object" (bug)</span>`,
      output:'"53" | 2 | "object"',tip:""
    },
    {
      title:"Operators",
      theory:`Operators work on one or more operands. Types: <strong>Arithmetic</strong> (+,-,*,/,%,**), <strong>Assignment</strong> (=,+=,-=), <strong>Comparison</strong> (==,===,!=), <strong>Logical</strong> (&&,||,!).<br><br><strong>Short-circuit:</strong> && stops at first false. || stops at first true.`,
      code:`<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">2</span> ** <span class="num">10</span>);           <span class="cmt">// 1024</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">5</span> === <span class="str">"5"</span>);          <span class="cmt">// false</span>\n<span class="kw">let</span> name = <span class="kw">null</span> || <span class="str">"Unknown"</span>;  <span class="cmt">// "Unknown"</span>`,
      output:"1024 | false | Unknown",tip:"Always use === instead of == to also check type."
    },
    {
      title:"Conditions",
      theory:`Conditions give programs the ability to <strong>make decisions</strong>. <strong>Falsy values:</strong> false, 0, "", null, undefined, NaN — everything else is truthy.<br><br>In switch, missing <strong>break</strong> causes fall-through to the next case.`,
      code:`<span class="kw">let</span> score = <span class="num">75</span>;\n<span class="kw">if</span> (score >= <span class="num">80</span>) <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"A+"</span>);\n<span class="kw">else if</span> (score >= <span class="num">70</span>) <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"A"</span>);\n<span class="kw">else</span> <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Fail"</span>);\n<span class="kw">let</span> result = score >= <span class="num">50</span> ? <span class="str">"Pass"</span> : <span class="str">"Fail"</span>;`,
      output:"A | Pass",tip:""
    },
    {
      title:"Loops",
      theory:`Loops run the same code repeatedly. <span class="def-term">for</span> (when count is known), <span class="def-term">while</span> (when condition is unknown), <span class="def-term">for...of</span> (for arrays/iterables), <span class="def-term">for...in</span> (for object keys).<br><br><strong>break</strong> exits the loop. <strong>continue</strong> skips to the next iteration.`,
      code:`<span class="kw">for</span> (<span class="kw">let</span> i=<span class="num">1</span>; i<=<span class="num">5</span>; i++) <span class="fn">console</span>.<span class="fn">log</span>(i);\n<span class="kw">let</span> fruits=[<span class="str">"mango"</span>,<span class="str">"banana"</span>,<span class="str">"lychee"</span>];\n<span class="kw">for</span> (<span class="kw">let</span> f <span class="kw">of</span> fruits) <span class="fn">console</span>.<span class="fn">log</span>(f);\n<span class="kw">let</span> obj={a:<span class="num">1</span>,b:<span class="num">2</span>};\n<span class="kw">for</span> (<span class="kw">let</span> k <span class="kw">in</span> obj) <span class="fn">console</span>.<span class="fn">log</span>(k,obj[k]);`,
      output:"1-5 | mango banana lychee | a:1 b:2",tip:""
    },
    {
      title:"Functions",
      theory:`A function is a <strong>reusable block of code</strong>. In JS, functions are <strong>First-class citizens</strong> — they can be stored in variables, passed as arguments, and returned.<br><br><strong>Function Declaration</strong> is hoisted. <strong>Function Expression</strong> is not. A <strong>Pure Function</strong> always returns the same output for the same input with no side effects.`,
      code:`<span class="kw">function</span> <span class="fn">add</span>(a, b) { <span class="kw">return</span> a + b; }\n<span class="kw">function</span> <span class="fn">greet</span>(name = <span class="str">"friend"</span>) {\n  <span class="kw">return</span> <span class="str">\`Hello, \${name}!\`</span>;\n}\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">add</span>(<span class="num">5</span>,<span class="num">3</span>));        <span class="cmt">// 8</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">greet</span>());         <span class="cmt">// Hello, friend!</span>`,
      output:"8 | Hello, friend!",tip:""
    },
    {
      title:"Arrays",
      theory:`An array is an <strong>ordered collection</strong>. Dynamic and mixed type. Index starts at 0.<br><br><strong>Reference type</strong> — assigning to another variable points to the same memory. Use spread or slice to create a real copy.`,
      code:`<span class="kw">let</span> cities=[<span class="str">"Dhaka"</span>,<span class="str">"Chittagong"</span>,<span class="str">"Sylhet"</span>];\ncities.<span class="fn">push</span>(<span class="str">"Rajshahi"</span>); cities.<span class="fn">pop</span>();\n<span class="kw">let</span> copy=[...cities]; <span class="cmt">// separate copy</span>\n<span class="fn">console</span>.<span class="fn">log</span>(cities.<span class="fn">includes</span>(<span class="str">"Dhaka"</span>)); <span class="cmt">// true</span>`,
      output:"true",tip:""
    },
    {
      title:"Objects",
      theory:`An object is a collection of <strong>key-value pairs</strong>. Keys are called <strong>properties</strong>; functions inside are called <strong>methods</strong>. <strong>this</strong> refers to the current object inside a method.<br><br>Objects are also Reference types.`,
      code:`<span class="kw">const</span> student = {\n  name: <span class="str">"Sumaiya"</span>, age: <span class="num">22</span>,\n  greet() { <span class="kw">return</span> <span class="str">\`I am \${this.name}\`</span>; }\n};\n<span class="kw">const</span> { name, age } = student;\n<span class="fn">console</span>.<span class="fn">log</span>(Object.<span class="fn">keys</span>(student));\n<span class="kw">const</span> updated = { ...student, GPA: <span class="num">3.8</span> };`,
      output:'["name","age","greet"]',tip:""
    },
    {
      title:"String Methods",
      theory:`A string is a <strong>sequence of characters</strong>. <strong>Immutable</strong> — any change creates a new string.<br><br>Template Literals (<code style="color:#f7df1e">\`\${}\`</code>) make dynamic strings cleaner than concatenation with +.`,
      code:`<span class="kw">let</span> s = <span class="str">"  Hello JavaScript  "</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(s.<span class="fn">trim</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(s.<span class="fn">includes</span>(<span class="str">"Java"</span>));    <span class="cmt">// true</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"JS"</span>.<span class="fn">repeat</span>(<span class="num">3</span>));          <span class="cmt">// JSJSJS</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"abc"</span>.<span class="fn">slice</span>(<span class="num">1</span>));         <span class="cmt">// "bc"</span>`,
      output:"Hello JavaScript | true | JSJSJS",tip:""
    },
    {
      title:"Array Methods",
      theory:`<strong>Mutating</strong> (push,pop,splice,sort) — modifies the original array.<br><strong>Non-Mutating</strong> (map,filter,reduce,find,slice) — returns a new value, preferred in functional programming.`,
      code:`<span class="kw">let</span> n=[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>];\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">map</span>(x=>x*<span class="num">2</span>));        <span class="cmt">// [2,4,6,8,10]</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">filter</span>(x=>x%<span class="num">2</span>===<span class="num">0</span>));  <span class="cmt">// [2,4]</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">reduce</span>((a,b)=>a+b,<span class="num">0</span>)); <span class="cmt">// 15</span>\n<span class="fn">console</span>.<span class="fn">log</span>(n.<span class="fn">some</span>(x=>x><span class="num">4</span>));          <span class="cmt">// true</span>`,
      output:"[2,4,6,8,10] | [2,4] | 15 | true",tip:""
    },
    {
      title:"DOM Manipulation",
      theory:`<strong>DOM</strong> is a Tree Structure of HTML. JS can read, modify, add, or remove any node in this tree.<br><br><strong>textContent</strong> is safe. <strong>innerHTML</strong> parses HTML but carries XSS risk.`,
      code:`<span class="kw">const</span> el=document.<span class="fn">querySelector</span>(<span class="str">"#title"</span>);\nel.textContent=<span class="str">"New Heading"</span>;\nel.style.color=<span class="str">"#f7df1e"</span>;\nel.classList.<span class="fn">toggle</span>(<span class="str">"active"</span>);\n<span class="kw">const</span> p=document.<span class="fn">createElement</span>(<span class="str">"p"</span>);\np.textContent=<span class="str">"New paragraph"</span>;\ndocument.body.<span class="fn">appendChild</span>(p);`,
      output:"",tip:"Never set user input directly in innerHTML — it can lead to XSS attacks."
    },
    {
      title:"Events",
      theory:`An event is something that happens in the browser — click, keypress, form submit, etc.<br><strong>Event Bubbling:</strong> events bubble up from child to parent.<br><strong>Event Delegation:</strong> use one listener on the parent to handle all child events.`,
      code:`btn.<span class="fn">addEventListener</span>(<span class="str">"click"</span>, (e) => {\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Clicked!"</span>, e.target);\n});\nform.<span class="fn">addEventListener</span>(<span class="str">"submit"</span>, (e) => {\n  e.<span class="fn">preventDefault</span>();\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Submitted"</span>);\n});`,
      output:"",tip:"Use Event Delegation — one parent listener is more efficient."
    },
    {
      title:"Arrow Function",
      theory:`Arrow Functions are ES6's short syntax. <strong>No own this</strong> — they use the lexical this from the surrounding scope.<br><br>Cannot be used as constructors. Use with caution in object methods.`,
      code:`<span class="kw">const</span> add=(a,b)=>a+b;\n<span class="kw">const</span> square=x=>x*x;\n<span class="kw">const</span> person=name=>({ name, type:<span class="str">"human"</span> });\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">add</span>(<span class="num">3</span>,<span class="num">4</span>), <span class="fn">square</span>(<span class="num">5</span>));\n[<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>].<span class="fn">filter</span>(n=>n><span class="num">1</span>).<span class="fn">map</span>(n=>n*<span class="num">10</span>);`,
      output:"7 | 25 | [20, 30]",tip:""
    },
    {
      title:"Callback Function",
      theory:`A callback is a function passed as an argument to another function and called later. <strong>Synchronous</strong> (forEach, sort) and <strong>Asynchronous</strong> (setTimeout, fetch) types exist.<br><br><strong>Callback Hell</strong> — deeply nested callbacks become unreadable.`,
      code:`<span class="fn">setTimeout</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"After 2 seconds"</span>),<span class="num">2000</span>);\n<span class="kw">function</span> <span class="fn">doTask</span>(cb) { <span class="fn">cb</span>(); }\n<span class="fn">doTask</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Task done!"</span>));`,
      output:"",tip:"Use Promise or Async/Await to avoid Callback Hell."
    },
    {
      title:"Promise",
      theory:`A Promise is a <strong>pledge for the result</strong> of an async operation. Three states: <span class="def-term">Pending</span>, <span class="def-term">Fulfilled</span>, <span class="def-term">Rejected</span>.<br><br><strong>Promise.all</strong> — waits for all. <strong>Promise.race</strong> — returns the first to finish.`,
      code:`<span class="kw">const</span> p=<span class="kw">new</span> <span class="fn">Promise</span>((resolve,reject)=>{\n  <span class="fn">resolve</span>({ name:<span class="str">"Rahim"</span> });\n});\np.<span class="fn">then</span>(d=><span class="fn">console</span>.<span class="fn">log</span>(d.name))\n .<span class="fn">catch</span>(e=><span class="fn">console</span>.<span class="fn">log</span>(e))\n .<span class="fn">finally</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Done"</span>));`,
      output:"Rahim | Done",tip:""
    },
    {
      title:"Async / Await",
      theory:`<strong>Syntactic Sugar</strong> over Promises. <span class="def-term">async</span> functions always return a Promise. <span class="def-term">await</span> — only inside async, waits for a Promise to resolve.`,
      code:`<span class="kw">async function</span> <span class="fn">fetchData</span>() {\n  <span class="kw">try</span> {\n    <span class="kw">const</span> res=<span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">".../users/1"</span>);\n    <span class="kw">const</span> data=<span class="kw">await</span> res.<span class="fn">json</span>();\n    <span class="fn">console</span>.<span class="fn">log</span>(data.name);\n  } <span class="kw">catch</span>(e) { <span class="fn">console</span>.<span class="fn">log</span>(e); }\n}`,
      output:"",tip:"Always wrap await in try-catch. Use Promise.all() for parallel requests."
    },
    {
      title:"ES6 Basic Features",
      theory:`<span class="def-term">Spread (...)</span> spreads arrays/objects. <span class="def-term">Rest (...)</span> collects arguments. <span class="def-term">Destructuring</span> extracts values easily.<br><br><span class="def-term">?.</span> — Optional Chaining (null-safe access). <span class="def-term">??</span> — only falls back on null/undefined.`,
      code:`<span class="kw">const</span> [first,,third]=[<span class="str">"mango"</span>,<span class="str">"banana"</span>,<span class="str">"lychee"</span>];\n<span class="kw">const</span> { name, age=<span class="num">18</span> }={ name:<span class="str">"Mim"</span> };\n<span class="kw">const</span> sum=(...n)=>n.<span class="fn">reduce</span>((a,b)=>a+b,<span class="num">0</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">0</span>??<span class="str">"default"</span>); <span class="cmt">// 0</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="num">0</span>||<span class="str">"default"</span>); <span class="cmt">// "default"</span>`,
      output:"mango lychee | Mim 18 | 0",tip:""
    },
    {
      title:"Error Handling",
      theory:`Unhandled errors crash the program. Types: <span class="def-term">SyntaxError</span>, <span class="def-term">ReferenceError</span>, <span class="def-term">TypeError</span>, <span class="def-term">RangeError</span>.<br><br><strong>try</strong> — error-prone code. <strong>catch</strong> — handles the error. <strong>finally</strong> — always runs.`,
      code:`<span class="kw">try</span> {\n  <span class="kw">if</span> (b===<span class="num">0</span>) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">"Cannot divide by zero"</span>);\n} <span class="kw">catch</span> (e) {\n  <span class="fn">console</span>.<span class="fn">log</span>(e.name, e.message);\n} <span class="kw">finally</span> {\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Always runs"</span>);\n}`,
      output:"Error: Cannot divide by zero | Always runs",tip:""
    },
    {
      title:"localStorage & sessionStorage",
      theory:`<span class="def-term">localStorage</span> — persistent (survives browser close). <span class="def-term">sessionStorage</span> — temporary (cleared when tab closes).<br><br>Only stores strings — use JSON.stringify/parse for objects.`,
      code:`localStorage.<span class="fn">setItem</span>(<span class="str">"settings"</span>,<span class="fn">JSON</span>.<span class="fn">stringify</span>({theme:<span class="str">"dark"</span>}));\n<span class="kw">const</span> s=<span class="fn">JSON</span>.<span class="fn">parse</span>(localStorage.<span class="fn">getItem</span>(<span class="str">"settings"</span>));\n<span class="fn">console</span>.<span class="fn">log</span>(s.theme); <span class="cmt">// dark</span>`,
      output:"dark",tip:"Never store passwords or tokens in localStorage — they can be stolen via XSS."
    },
    // Advanced
    {
      title:"Class",
      theory:`A class is a <strong>Blueprint for creating objects</strong>. Before ES6, Constructor Functions were used for OOP. Classes are <strong>Syntactic Sugar</strong> — Prototype is used under the hood.<br><br><span class="def-term">constructor()</span> — runs on object creation. <span class="def-term">static</span> — called on the class itself. <span class="def-term">#field</span> — Private (ES2022).`,
      code:`<span class="kw">class</span> <span class="fn">BankAccount</span> {\n  #balance=<span class="num">0</span>;\n  <span class="fn">constructor</span>(owner,initial=<span class="num">0</span>) {\n    <span class="kw">this</span>.owner=owner;\n    <span class="kw">this</span>.#balance=initial;\n  }\n  <span class="kw">get</span> <span class="fn">balance</span>() { <span class="kw">return</span> <span class="kw">this</span>.#balance; }\n  deposit(n) { <span class="kw">this</span>.#balance+=n; <span class="kw">return</span> <span class="kw">this</span>; }\n  <span class="kw">static</span> <span class="fn">create</span>(o) { <span class="kw">return new</span> <span class="fn">BankAccount</span>(o,<span class="num">500</span>); }\n}\n<span class="kw">const</span> a=<span class="fn">BankAccount</span>.<span class="fn">create</span>(<span class="str">"Rahim"</span>);\na.<span class="fn">deposit</span>(<span class="num">1000</span>).<span class="fn">deposit</span>(<span class="num">500</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(a.balance); <span class="cmt">// 2000</span>`,
      output:"2000",tip:"Use private fields (#) for sensitive data."
    },
    {
      title:"Inheritance",
      theory:`Inheritance means one class <strong>receives the properties and methods</strong> of another. The <span class="def-term">extends</span> keyword inherits from a parent class.<br><br><span class="def-term">super()</span> — calls the parent constructor. <strong>Method Overriding</strong> — child rewrites a parent method.`,
      code:`<span class="kw">class</span> <span class="fn">Animal</span> {\n  <span class="fn">constructor</span>(name) { <span class="kw">this</span>.name=name; }\n  <span class="fn">sound</span>() { <span class="kw">return</span> <span class="str">"..."</span>; }\n}\n<span class="kw">class</span> <span class="fn">Dog</span> <span class="kw">extends</span> <span class="fn">Animal</span> {\n  <span class="fn">sound</span>() { <span class="kw">return</span> <span class="str">"Woof!"</span>; }\n}\n<span class="kw">const</span> d=<span class="kw">new</span> <span class="fn">Dog</span>(<span class="str">"Buddy"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(d.<span class="fn">sound</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(d <span class="kw">instanceof</span> <span class="fn">Animal</span>);`,
      output:"Woof! | true",tip:""
    },
    {
      title:"Symbol",
      theory:`Symbol is a new ES6 <strong>Primitive data type</strong>. Every Symbol is <strong>completely unique</strong>. Used as hidden/unique keys on objects.<br><br><span class="def-term">Symbol.for()</span> — returns the same Symbol from the global registry. Symbol keys are skipped by JSON.stringify.`,
      code:`<span class="kw">const</span> id1=<span class="fn">Symbol</span>(<span class="str">"id"</span>);\n<span class="kw">const</span> id2=<span class="fn">Symbol</span>(<span class="str">"id"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(id1===id2); <span class="cmt">// false!</span>\n<span class="kw">const</span> KEY=<span class="fn">Symbol</span>(<span class="str">"secret"</span>);\n<span class="kw">const</span> obj={ name:<span class="str">"Rahim"</span>, [KEY]:<span class="str">"hidden"</span> };\n<span class="fn">console</span>.<span class="fn">log</span>(obj[KEY]);          <span class="cmt">// hidden</span>\n<span class="fn">console</span>.<span class="fn">log</span>(Object.<span class="fn">keys</span>(obj));  <span class="cmt">// ["name"]</span>`,
      output:'false | hidden | ["name"]',tip:""
    },
    {
      title:"Iterator & Generator",
      theory:`An <strong>Iterator</strong> is an object with a <code style="color:#f7df1e">next()</code> method returning <code style="color:#f7df1e">{ value, done }</code>.<br><br>A <strong>Generator</strong> (<code style="color:#f7df1e">function*</code>) is a special function that can be <strong>paused and resumed</strong>. <span class="def-term">yield</span> emits a value and pauses execution.`,
      code:`<span class="kw">function</span>* <span class="fn">fibonacci</span>() {\n  <span class="kw">let</span> [a,b]=[<span class="num">0</span>,<span class="num">1</span>];\n  <span class="kw">while</span> (<span class="kw">true</span>) {\n    <span class="kw">yield</span> a;\n    [a,b]=[b,a+b];\n  }\n}\n<span class="kw">const</span> fib=<span class="fn">fibonacci</span>();\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 0</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 1</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 1</span>\n<span class="fn">console</span>.<span class="fn">log</span>(fib.<span class="fn">next</span>().value); <span class="cmt">// 2</span>`,
      output:"0 | 1 | 1 | 2",tip:"Use Generators to lazy-load large datasets."
    },
    {
      title:"Map & Set",
      theory:`<strong>Map</strong> is a key-value collection where keys can be any type. Insertion order is preserved.<br><br><strong>Set</strong> is a collection of <strong>unique values</strong> — duplicates are automatically removed.`,
      code:`<span class="kw">const</span> scores=<span class="kw">new</span> <span class="fn">Map</span>();\nscores.<span class="fn">set</span>(<span class="str">"Rahim"</span>,<span class="num">95</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(scores.<span class="fn">get</span>(<span class="str">"Rahim"</span>)); <span class="cmt">// 95</span>\n<span class="kw">const</span> nums=<span class="kw">new</span> <span class="fn">Set</span>([<span class="num">1</span>,<span class="num">2</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">3</span>]);\n<span class="fn">console</span>.<span class="fn">log</span>([...nums]); <span class="cmt">// [1,2,3]</span>\n<span class="kw">const</span> arr=[<span class="str">"a"</span>,<span class="str">"b"</span>,<span class="str">"a"</span>];\n<span class="fn">console</span>.<span class="fn">log</span>([...<span class="kw">new</span> <span class="fn">Set</span>(arr)]); <span class="cmt">// ["a","b"]</span>`,
      output:'95 | [1,2,3] | ["a","b"]',tip:'Remove duplicates from an array: [...new Set(array)]'
    },
    {
      title:"WeakMap & WeakSet",
      theory:`Holds <strong>Weak References</strong> — if an object has no other references, the Garbage Collector automatically frees the memory.<br><br>WeakMap keys must be Objects. size and iteration are not supported. Ideal for private data patterns.`,
      code:`<span class="kw">const</span> _data=<span class="kw">new</span> <span class="fn">WeakMap</span>();\n<span class="kw">class</span> <span class="fn">User</span> {\n  <span class="fn">constructor</span>(name,pass) {\n    <span class="kw">this</span>.name=name;\n    _data.<span class="fn">set</span>(<span class="kw">this</span>,{pass});\n  }\n  <span class="fn">verify</span>(input) {\n    <span class="kw">return</span> _data.<span class="fn">get</span>(<span class="kw">this</span>).pass===input;\n  }\n}\n<span class="kw">const</span> u=<span class="kw">new</span> <span class="fn">User</span>(<span class="str">"Rahim"</span>,<span class="str">"1234"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(u.<span class="fn">verify</span>(<span class="str">"1234"</span>));  <span class="cmt">// true</span>`,
      output:"true",warn:"WeakMap/WeakSet cannot be iterated and their size cannot be determined."
    },
    {
      title:"Proxy & Reflect",
      theory:`<strong>Proxy</strong> is an <strong>interceptor</strong> placed in front of an object. You can intercept reads, writes, and deletes to run custom logic. It is the foundation of Vue.js and MobX reactivity.<br><br><strong>Reflect</strong> is used to run the default behavior inside Proxy traps.`,
      code:`<span class="kw">const</span> handler={\n  <span class="fn">set</span>(t,p,v) {\n    <span class="kw">if</span>(p===<span class="str">"age"</span>&&<span class="kw">typeof</span> v!==<span class="str">"number"</span>)\n      <span class="kw">throw new</span> <span class="fn">TypeError</span>(<span class="str">"Must be a number"</span>);\n    <span class="kw">return</span> Reflect.<span class="fn">set</span>(t,p,v);\n  }\n};\n<span class="kw">const</span> obj=<span class="kw">new</span> <span class="fn">Proxy</span>({},handler);\nobj.name=<span class="str">"Rahim"</span>; obj.age=<span class="num">25</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(obj.name, obj.age);`,
      output:"Rahim 25",tip:"Use Proxy for validation, logging, caching, or reactive data."
    },
    {
      title:"Modules (import / export)",
      theory:`Modules are a way to <strong>split code into small reusable files</strong>.<br><br><strong>Named Export</strong> — multiple per file, must import by name. <strong>Default Export</strong> — one per file, can be imported with any name. <strong>Dynamic Import</strong> — lazy load at runtime.`,
      code:`<span class="cmt">// math.js</span>\n<span class="kw">export const</span> PI=<span class="num">3.14159</span>;\n<span class="kw">export function</span> <span class="fn">square</span>(x) { <span class="kw">return</span> x**<span class="num">2</span>; }\n<span class="kw">export default function</span> <span class="fn">add</span>(a,b) { <span class="kw">return</span> a+b; }\n\n<span class="cmt">// app.js</span>\n<span class="kw">import</span> add <span class="kw">from</span> <span class="str">"./math.js"</span>;\n<span class="kw">import</span> { PI, square } <span class="kw">from</span> <span class="str">"./math.js"</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">add</span>(<span class="num">5</span>,<span class="num">3</span>), PI, <span class="fn">square</span>(<span class="num">4</span>));`,
      output:"8 | 3.14159 | 16",tip:"Use dynamic import() to lazy-load large libraries."
    },
    {
      title:"Closures",
      theory:`A closure is a function's ability to remember variables from its outer scope. An inner function can access outer variables <strong>even after the outer function has finished executing</strong>.<br><br>Used for private variables, factory functions, counters, and memoization.`,
      code:`<span class="kw">function</span> <span class="fn">counter</span>() {\n  <span class="kw">let</span> count=<span class="num">0</span>;\n  <span class="kw">return</span> {\n    increment:()=>++count,\n    decrement:()=>--count,\n    value:()=>count\n  };\n}\n<span class="kw">const</span> c=<span class="fn">counter</span>();\nc.<span class="fn">increment</span>(); c.<span class="fn">increment</span>(); c.<span class="fn">decrement</span>();\n<span class="fn">console</span>.<span class="fn">log</span>(c.<span class="fn">value</span>()); <span class="cmt">// 1</span>`,
      output:"1",tip:"In closures with loops, use let instead of var to avoid capture bugs."
    },
    {
      title:"Prototype Chain",
      theory:`JavaScript's inheritance is <strong>Prototype-based</strong>. Every object has a hidden <code style="color:#f7df1e">[[Prototype]]</code> link. If a property is not found, it is looked up through this chain.<br><br>Class syntax uses Prototype under the hood. <span class="def-term">hasOwnProperty()</span> checks if a property belongs to the object itself.`,
      code:`<span class="kw">function</span> <span class="fn">Animal</span>(name) { <span class="kw">this</span>.name=name; }\nAnimal.prototype.<span class="fn">greet</span>=<span class="kw">function</span>(){\n  <span class="kw">return</span> <span class="str">\`I am \${this.name}\`</span>;\n};\n<span class="kw">const</span> cat=<span class="kw">new</span> <span class="fn">Animal</span>(<span class="str">"Minu"</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(cat.<span class="fn">greet</span>());\n<span class="fn">console</span>.<span class="fn">log</span>(cat.<span class="fn">hasOwnProperty</span>(<span class="str">"name"</span>));`,
      output:"I am Minu | true",tip:""
    },
    {
      title:"Event Loop & Concurrency",
      theory:`Although JavaScript is Single-threaded, it handles async tasks via the <strong>Event Loop</strong>.<br><br><span class="def-term">Call Stack</span> — currently executing functions. <span class="def-term">Microtask Queue</span> — Promise .then() (runs first). <span class="def-term">Macrotask Queue</span> — setTimeout (runs after).`,
      code:`<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"1 Sync"</span>);\n<span class="fn">setTimeout</span>(()=><span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"3 Macrotask"</span>),<span class="num">0</span>);\n<span class="fn">Promise</span>.<span class="fn">resolve</span>().<span class="fn">then</span>(()=>\n  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"2 Microtask"</span>)\n);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"1 Sync end"</span>);`,
      output:"1 Sync → 1 Sync end → 2 Microtask → 3 Macrotask",tip:""
    },
    {
      title:"Currying & Partial Application",
      theory:`<strong>Currying</strong> transforms a function so that it <strong>takes arguments one at a time</strong>, returning a new function for each.<br><br><strong>Partial Application</strong> pre-fills some arguments to create a new specialized function.`,
      code:`<span class="kw">const</span> add=a=>b=>c=>a+b+c;\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">add</span>(<span class="num">1</span>)(<span class="num">2</span>)(<span class="num">3</span>)); <span class="cmt">// 6</span>\n<span class="kw">const</span> multiply=n=>x=>n*x;\n<span class="kw">const</span> double=<span class="fn">multiply</span>(<span class="num">2</span>);\n<span class="kw">const</span> triple=<span class="fn">multiply</span>(<span class="num">3</span>);\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">double</span>(<span class="num">5</span>));  <span class="cmt">// 10</span>\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">triple</span>(<span class="num">4</span>)); <span class="cmt">// 12</span>`,
      output:"6 | 10 | 12",tip:""
    },
    {
      title:"Memoization & Performance",
      theory:`Memoization <strong>caches the result of expensive computations</strong>. On repeated calls with the same input, the cached result is returned instead of recalculating.<br><br>Most effective on Pure Functions. React's useMemo and useCallback use the same idea.`,
      code:`<span class="kw">const</span> memoize=fn=>{\n  <span class="kw">const</span> cache=<span class="kw">new</span> <span class="fn">Map</span>();\n  <span class="kw">return</span> (...args)=>{\n    <span class="kw">const</span> key=<span class="fn">JSON</span>.<span class="fn">stringify</span>(args);\n    <span class="kw">if</span>(cache.<span class="fn">has</span>(key)) <span class="kw">return</span> cache.<span class="fn">get</span>(key);\n    <span class="kw">const</span> r=<span class="fn">fn</span>(...args);\n    cache.<span class="fn">set</span>(key,r);\n    <span class="kw">return</span> r;\n  };\n};\n<span class="kw">const</span> fib=<span class="fn">memoize</span>(n=>n<=<span class="num">1</span>?n:<span class="fn">fib</span>(n-<span class="num">1</span>)+<span class="fn">fib</span>(n-<span class="num">2</span>));\n<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">fib</span>(<span class="num">10</span>)); <span class="cmt">// 55 (fast!)</span>`,
      output:"55",tip:"Only use memoization on Pure Functions to avoid incorrect cached results."
    },
    {
      title:"Regular Expressions (Regex)",
      theory:`A Regular Expression is a <strong>special syntax for pattern matching</strong>. Used to search, validate, and replace patterns in strings.<br><br><span class="def-term">g</span> — global, <span class="def-term">i</span> — case-insensitive. <span class="def-term">\\d</span> — digit, <span class="def-term">\\w</span> — word char. Named Groups added in ES2018.`,
      code:`<span class="kw">const</span> phone=<span class="tag">/^(\+880|0)?1[3-9]\d{8}$/</span>;\n<span class="fn">console</span>.<span class="fn">log</span>(phone.<span class="fn">test</span>(<span class="str">"01712345678"</span>)); <span class="cmt">// true</span>\n<span class="kw">const</span> date=<span class="tag">/(?&lt;y&gt;\d{4})-(?&lt;m&gt;\d{2})-(?&lt;d&gt;\d{2})/</span>;\n<span class="kw">const</span> m=<span class="str">"2025-03-15"</span>.<span class="fn">match</span>(date);\n<span class="fn">console</span>.<span class="fn">log</span>(m.groups); <span class="cmt">// {y:"2025",m:"03",d:"15"}</span>`,
      output:'true | {y:"2025",m:"03",d:"15"}',tip:"Use regex101.com to test and debug your regex patterns."
    }
  ]
}
};

// ═══════════════════════════════════════════════
// RENDER ENGINE
// ═══════════════════════════════════════════════
let currentLang = 'bn';

function setLang(l) {
  currentLang = l;
  document.getElementById('btnBn').classList.toggle('active', l==='bn');
  document.getElementById('btnEn').classList.toggle('active', l==='en');
  render();
}

function render() {
  const d = DATA[currentLang];
  document.getElementById('siteTitle').textContent = d.title;
  document.getElementById('siteSubtitle').textContent = d.subtitle;
  renderSidebar(d);
  renderMain(d);
  bindScroll();
}

function renderSidebar(d) {
  const sb = document.getElementById('sidebar');
  const sectionRanges = [[0,12],[12,19],[19,34]];
  sb.innerHTML = '';
  sectionRanges.forEach(([from,to], si) => {
    const sec = document.createElement('div');
    sec.className = 'sidebar-section';
    const title = document.createElement('div');
    title.className = 'sidebar-section-title';
    title.textContent = d.sidebarSections[si];
    sec.appendChild(title);
    TOPICS.slice(from,to).forEach((t,i) => {
      const idx = from+i;
      const a = document.createElement('a');
      a.href = '#'+t.id;
      a.innerHTML = `${idx+1}. ${d.topics[idx].title}${t.es6?' <span class="es6-tag">ES6</span>':''}`;
      a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.getElementById(t.id);
        if (!target) return;
        const hh = document.querySelector('header').offsetHeight;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - hh - 12, behavior:'smooth' });
      });
      sec.appendChild(a);
    });
    sb.appendChild(sec);
  });
}

function renderMain(d) {
  const main = document.getElementById('mainContent');
  // Save open state
  const openState = {};
  main.querySelectorAll('.topic').forEach(t => {
    const body = t.querySelector('.topic-body');
    openState[t.id] = body && !body.classList.contains('hidden');
  });

  main.innerHTML = '';
  TOPICS.forEach((t, i) => {
    if (i === 20) {
      const div = document.createElement('div');
      div.className = 'section-divider';
      div.innerHTML = `<hr><span>${d.divider}</span><hr>`;
      main.appendChild(div);
    }
    const topic = d.topics[i];
    const el = document.createElement('div');
    el.className = 'topic' + (t.adv?' advanced':'');
    el.id = t.id;

    const wasOpen = openState[t.id] !== false; // default open

    el.innerHTML = `
      <div class="topic-header${wasOpen?'':' collapsed'}" onclick="toggleTopic(this)">
        <div class="num">${i+1}</div>
        <h2>${topic.title}${t.es6?' <span class="badge-new">ES6</span>':''}</h2>
        <span class="arrow">▼</span>
      </div>
      <div class="topic-body${wasOpen?'':' hidden'}">
        <div class="theory-box">
          <h3>${d.theoryLabel}</h3>
          <p>${topic.theory}</p>
        </div>
        <div class="code-block">
          <button class="copy-btn" onclick="copyCode(this)">Copy</button>
          <pre>${topic.code}</pre>
        </div>
        ${topic.output ? `<div class="output-box" data-label="${d.outputLabel}">${topic.output}</div>` : ''}
        ${topic.tip ? `<div class="tip-box" data-label="${d.tipLabel}">${topic.tip}</div>` : ''}
        ${topic.warn ? `<div class="warn-box" data-label="${d.warnLabel}">${topic.warn}</div>` : ''}
      </div>`;
    main.appendChild(el);
  });
}

function toggleTopic(header) {
  const body = header.nextElementSibling;
  const hidden = body.classList.toggle('hidden');
  header.classList.toggle('collapsed', hidden);
}

function copyCode(btn) {
  navigator.clipboard.writeText(btn.nextElementSibling.textContent).then(() => {
    btn.textContent = '✓ Copied';
    setTimeout(() => btn.textContent = 'Copy', 2000);
  });
}

function bindScroll() {
  window.onscroll = () => {
    const hh = document.querySelector('header').offsetHeight;
    let cur = '';
    document.querySelectorAll('.topic').forEach(t => {
      if (window.scrollY >= t.offsetTop - hh - 20) cur = t.id;
    });
    document.querySelectorAll('.sidebar a').forEach(l =>
      l.classList.toggle('active', l.getAttribute('href') === '#'+cur)
    );
  };
}

// Init
render();
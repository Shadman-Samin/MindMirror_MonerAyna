import fs from 'fs';
import path from 'path';

// Read the HTML skeleton
const skeleton = fs.readFileSync(path.resolve('skeleton.html'), 'utf8');

// Build the JS content to inject into <script> tag
let js = '';

// ========== QUESTIONS DATA ==========
js += 'const QUESTIONS = ' + JSON.stringify([
  { id:1, type:"situational", text:"You're at a party where you only know the host. They're busy. What do you do?", textBn:"একটা পার্টিতে গেছেন যেখানে শুধু হোস্টকে চেনেন। হোস্ট এখন ব্যস্ত। আপনি কী করেন?", category:"E/I", isStressTrigger:true, scenario:"You walk in. Music is loud. People are in small groups. The host waves but is clearly tied up.", scenarioBn:"ঢুকলেন। গান বাজছে। মানুষ ছোট ছোট দলে ভাগ হয়ে আছে। হোস্ট হাত নাড়লেন কিন্তু পরিষ্কারভাবে ব্যস্ত।", reflectionPrompt:"Has this ever actually happened to you? Be honest.", reflectionPromptBn:"আপনার কি সত্যিই এমন হয়েছে? সৎ হোন。",
    situationalOptions:[{label:"Jump right in and introduce myself to a group",labelBn:"সোজা একটা দলে গিয়ে নিজের পরিচয় দিই",score:1,stressScore:3},{label:"Find the snack table and see if someone approaches me",labelBn:"খাবারের টেবিলে যাই, কেউ কাছে এলে দেখি",score:2,stressScore:2},{label:"Find a quiet spot, text a friend, and scope things out",labelBn:"শান্ত জায়গা খুঁজে নিই, বন্ধুকে মেসেজ দিই, পরিবেশ বুঝি",score:3,stressScore:4},{label:"Feel intensely awkward and consider leaving",labelBn:"গভীর অস্বস্তি হয়, চলে যাওয়ার কথা ভাবি",score:4,stressScore:1}] },
  { id:2, type:"likert", text:"After a long day surrounded by people, how do you feel?", textBn:"সারাদিন মানুষের মাঝে থাকার পর আপনার অবস্থা কেমন হয়?", category:"E/I",
    options:[{label:"Energized — I'm ready to go again",labelBn:"উদ্বেল — আবার বের হতে মন চায়",score:1},{label:"Good, but I'm ready to wind down",labelBn:"ভালো লাগছে, কিন্তু এখন একটু বিশ্রাম চাই",score:2},{label:"A little drained — I need some quiet",labelBn:"একটু ক্লান্ত — কিছু নীরবতা দরকার",score:3},{label:"Exhausted — I need to be completely alone to recharge",labelBn:"শেষ — রিচার্জ করতে একা একা সময় চাই",score:4}] },
  { id:3, type:"likert", text:"At a party or gathering, you're most likely to:", textBn:"একটা সামাজিক আড্ডায় আপনি সাধারণত কী করেন?", category:"E/I",
    options:[{label:"Mingle with as many people as possible",labelBn:"যত বেশি সম্ভব মানুষের সাথে গল্প করা",score:1},{label:"Move around but stick with familiar faces",labelBn:"ঘোরাঘুরি করি, কিন্তু পরিচিতদের কাছেই থাকি",score:2},{label:"Find one or two people and have a real conversation",labelBn:"এক-দুজনকে খুঁজে নিয়ে আড্ডা দিই",score:3},{label:"Find a quiet corner and just observe",labelBn:"শান্ত একটা কোণে বসে দেখি",score:4}] },
  { id:4, type:"forced-choice", text:"Which situation sounds more draining to you?", textBn:"কোন পরিস্থিতি আপনাকে বেশি ক্লান্ত করে?", category:"E/I",
    forcedChoice:{labelA:"A loud, crowded festival with strangers all day",labelABn:"সারাদিন অপরিচিত মানুষের ভিড়ে উৎসব",labelB:"A quiet room alone with your thoughts for hours",labelBBn:"ঘণ্টার পর ঘণ্টা একা নীরব ঘরে নিজের মনের সাথে",scoreA:1,scoreB:4,stressScoreA:4,stressScoreB:1} },
  { id:5, type:"likert", text:"What does your ideal weekend look like?", textBn:"আপনার আদর্শ সপ্তাহান্ত কেমন হওয়া উচিত?", category:"E/I",
    options:[{label:"Hanging with friends all weekend",labelBn:"বন্ধুদের সাথে সকাল-বিকেল আড্ডা",score:1},{label:"A healthy mix of plans and alone time",labelBn:"পরিকল্পনা আর নিজের সময় — দুটোর মিশ্রণ",score:2},{label:"One day out, one day in",labelBn:"একদিন বাইরে, একদিন নিজের মতো",score:3},{label:"Mostly by myself — that's when I feel most alive",labelBn:"বেশিরভাগ একা — তখনই আমি সবচেয়ে বেশি আমি",score:4}] },
  { id:6, type:"situational", text:"Your team is brainstorming a new product. What's your natural role?", textBn:"আপনার টিম নতুন একটা প্রোডাক্ট নিয়ে আইডিয়া দিচ্ছে। আপনার স্বাভাবিক ভূমিকা কী?", category:"S/N", scenario:"Whiteboard is filling up. Ideas are flying. People are building on each other's thoughts.", scenarioBn:"হোয়াইটবোর্ড ভর্তি হচ্ছে। 아이ডিয়া উড়ছে। সবাই পরস্পরের চিন্তার উপর ভিত্তি করে নতুন কিছু বলছে।",
    situationalOptions:[{label:"I jump in with a wild, visionary idea that changes the direction",labelBn:"আমি একটা বিপ্লব ধারণা নিয়ে ঝাঁপিয়ে পড়ি যা дিক বদলে দেয়",score:1,stressScore:2},{label:"I connect two unrelated ideas into something new",labelBn:"দুটি অসম্পর্কিত 아이ডিয়াকে জুড়ে নতুন কিছু তৈরি করি",score:2,stressScore:2},{label:"I ask for data — what do we know about our users?",labelBn:"আমি ডেটা চাই — ইউজারদের সম্পর্কে আমরা কী জানি?",score:3,stressScore:4},{label:"I start sketching a prototype or a timeline",labelBn:"আমি একটা প্রোটোটাইপ বা টাইমলাইন আঁকতে শুরু করি",score:4,stressScore:3}] },
  { id:7, type:"likert", text:"You trust a decision most when:", textBn:"কোন সিদ্ধান্তে আপনার আস্থা সবচেয়ে বেশি জন্মায়?", category:"S/N",
    options:[{label:"It just feels right deep down",labelBn:"ভিতর থেকে ঠিক বলে মনে হয়",score:1},{label:"I've considered all the angles and possibilities",labelBn:"সব সম্ভাবনা নিয়ে ভেবেছি",score:2},{label:"I have clear facts and solid data to back it up",labelBn:"স্পষ্ট তথ্য আর ডেটা আছে পক্ষে",score:3},{label:"I've done something similar before and it worked",labelBn:"আগেও এমন করেছি এবং সফল হয়েছি",score:4}] },
  { id:8, type:"rank", text:"Rank these from most to least like you when making a decision:", textBn:"সিদ্ধান্ত নেওয়ার সময় এগুলোকে নিজের সাথে মিলিয়ে সাজান:", category:"S/N",
    rankItems:[{id:"sn_facts",label:"Trusting hard facts and proven data",labelBn:"কঠিন তথ্য আর প্রমাণিত ডেটার উপর আস্থা"},{id:"sn_possibilities",label:"Exploring every possibility and angle",labelBn:"সব সম্ভাবনা আর কোণ অন্বেষণ করা"},{id:"sn_intuition",label:"Going with my gut feeling",labelBn:"অন্তরের টানে চলা"},{id:"sn_experience",label:"Relying on past experience",labelBn:"আগের অভিজ্ঞতার উপর নির্ভর করা"}] },
  { id:9, type:"likert", text:"You're more likely to say:", textBn:"আপনার মুখে কোন বাক্যটি বেশি শোনা যায়?", category:"S/N",
    options:[{label:"What if we tried something completely different?",labelBn:"পুরোপুরি নতুন কিছু试试 করি?",score:1},{label:"Let me explore a few angles first.",labelBn:"আমি কয়েকটা কোণ থেকে দেখি আগে।",score:2},{label:"Let's stick with what has worked before.",labelBn:"আগে যা কাজ করেছে, সেটাই ধরি।",score:3},{label:"Show me exactly how it's done.",labelBn:"ঠিক করে দেখান কীভাবে হয়।",score:4}] },
  { id:10, type:"forced-choice", text:"Given a complex problem, would you rather:", textBn:"একটি জটিল সমস্যা পেলে আপনি কী করতে চান?", category:"S/N",
    forcedChoice:{labelA:"Dream up a brilliant new approach nobody has tried",labelABn:"এমন চমৎকার পদ্ধতি নিয়ে আসা যা কেউ চেষ্টা করেনি",labelB:"Follow a proven step-by-step method that works",labelBBn:"একটি প্রমাণিত ধাপে ধাপে পদ্ধতি অনুসরণ করা",scoreA:1,scoreB:4,stressScoreA:2,stressScoreB:1} },
  { id:11, type:"forced-choice", text:"In a difficult conversation, which would you naturally lean toward?", textBn:"কঠিন কথোপকথনে আপনি স্বাভাবিকভাবে কোন দিকে ঝুঁকবেন?", category:"T/F",
    forcedChoice:{labelA:"Telling the hard truth clearly, even if it stings",labelABn:"কঠিন সত্যটা পরিষ্কারভাবে বলা, এমনকি কষ্ট দিলেও",labelB:"Softening the message so nobody gets hurt",labelBBn:"বার্তাটি নরম করে দেওয়া যাতে কেউ আঘাত না পায়",scoreA:1,scoreB:4,stressScoreA:3,stressScoreB:4} },
  { id:12, type:"likert", text:"Your decisions mostly come from:", textBn:"আপনার সিদ্ধান্তগুলো আসে মূলত কী থেকে?", category:"T/F",
    options:[{label:"Logic — what makes the most sense objectively",labelBn:"যুক্তি — বস্তুনিষ্ঠভাবে কী সবচেয়ে যুক্তিযুক্ত",score:1},{label:"A balance of logic and how it affects people",labelBn:"যুক্তি এবং মানুষের উপর প্রভাব — দুটোর ভারসাম্য",score:2},{label:"How it will affect the people I care about",labelBn:"এটা আমার কাছের মানুষগুলোকে কেমন প্রভাবিত করবে",score:3},{label:"What feels right in the moment — I trust my gut",labelBn:"সেই মুহূর্তে কী ঠিক মনে হয় — অন্তর যা বলে",score:4}] },
  { id:13, type:"situational", text:"A colleague takes credit for your work in a team meeting. What do you do?", textBn:"একজন সহকর্মী টিম মিটিংয়ে আপনার কাজের কৃতিত্ব নিজের বলে নিচ্ছেন। আপনি কী করেন?", category:"T/F", isStressTrigger:true, scenario:"Your heart sinks. You worked late on this. Everyone is nodding at them.", scenarioBn:"বুকটা কেমন করে। আপনি রাত জেগে কাজ করেছিলেন। সবাই তাদের কথা মাথা নাড়ছে।", reflectionPrompt:"Has something like this happened to you? What did you actually do?", reflectionPromptBn:"আপনার কি এমন হয়েছে? আসলে কী করেছিলেন?",
    situationalOptions:[{label:"Correct them immediately with the facts",labelBn:"তখনই তথ্য দিয়ে সংশোধন করে দিই",score:1,stressScore:3},{label:"Speak up calmly — 'Actually, I worked on that part'",labelBn:"শান্তভাবে বলি — 'আসলে, ওই অংশটা আমি করেছি'",score:2,stressScore:2},{label:"Stay quiet in the meeting, talk to them privately later",labelBn:"মিটিংয়ে চুপ থাকি, পরে একান্তে কথা বলি",score:3,stressScore:4},{label:"Feel deeply hurt and withdraw — consider quitting",labelBn:"গভীরভাবে আঘাত পাই, সরে যাই — ছেড়ে দেওয়ার কথা ভাবি",score:4,stressScore:1}] },
  { id:14, type:"likert", text:"Which comes more naturally to you to say?", textBn:"কোন কথাটি বলা আপনার জন্য বেশি স্বাভাবিক?", category:"T/F",
    options:[{label:"That doesn't really make logical sense.",labelBn:"এটা যুক্তিগতভাবে ঠিক নয়।",score:1},{label:"I see your point.",labelBn:"আপনার বক্তব্য বুঝতে পারছি।",score:2},{label:"I understand how you feel.",labelBn:"বুঝতে পারছি আপনি কেমন অনুভব করছেন।",score:3},{label:"This really matters to me.",labelBn:"এটা আমার কাছে সত্যিই গুরুত্বপূর্ণ।",score:4}] },
  { id:15, type:"rank", text:"Rank what matters most to you in a close relationship:", textBn:"ঘনিষ্ঠ সম্পর্কের ক্ষেত্রে আপনার কাছে কী সবচেয়ে গুরুত্বপূর্ণ — সাজান:", category:"T/F",
    rankItems:[{id:"tf_honesty",label:"Radical honesty, even when it's hard",labelBn:"কঠিন হলেও সম্পূর্ণ সততা"},{id:"tf_empathy",label:"Deep emotional understanding",labelBn:"গভীর আবেগিক বোঝাপড়া"},{id:"tf_loyalty",label:"Unwavering loyalty and commitment",labelBn:"অটুট আনুগত্য আর প্রতিশ্রুতি"},{id:"tf_growth",label:"Growing together and challenging each other",labelBn:"একসাথে বেড়ে ওঠা আর পরস্পরকে চ্যালেঞ্জ করা"}] },
  { id:16, type:"rank", text:"Rank these work styles from most to least like you:", textBn:"কাজের এই ধরনগুলো নিজের সাথে মিলিয়ে সাজান:", category:"J/P",
    rankItems:[{id:"jp_plan",label:"Detailed planning and sticking to the schedule",labelBn:"বিস্তারিত পরিকল্পনা আর সময়সূচী মেনে চলা"},{id:"jp_flex",label:"Having a loose plan but adapting as I go",labelBn:"ঢিলেঢালা পরিকল্পনা, সাথে সাথে মানিয়ে নেওয়া"},{id:"jp_spont",label:"Complete spontaneity — deciding in the moment",labelBn:"পুরো স্বতঃস্ফূর্ততা — মুহূর্তে সিদ্ধান্ত"},{id:"jp_organized",label:"A tidy, structured environment with clear systems",labelBn:"পরিষ্কার, কাঠামোবদ্ধ পরিবেশ আর স্পষ্ট সিস্টেম"}] },
  { id:17, type:"likert", text:"What kind of deadlines work best for you?", textBn:"কেমন ধরনের সময়সীমা আপনার জন্য সবচেয়ে উপযোগী?", category:"J/P",
    options:[{label:"Fixed deadlines — I plan my life around them",labelBn:"নির্ধারিত — আমি সেভাবেই পরিকল্পনা করে ফেলি",score:1},{label:"Clear deadlines, but with a little wiggle room",labelBn:"স্পষ্ট সময়সীমা, কিন্তু কিছু নমনীয়তা থাকলে ভালো",score:2},{label:"Flexible — I do better when I have breathing room",labelBn:"নমনীয় — একটু স্বাধীনতা থাকলে ভালো কাজ করি",score:3},{label:"Open-ended — I deliver when inspiration hits",labelBn:"খোলা — অনুপ্রেরণা এলে শেষ করি",score:4}] },
  { id:18, type:"forced-choice", text:"When facing a big life decision, you'd rather:", textBn:"বড় একটা জীবন সিদ্ধান্তের মুখে আপনি বরং কী করবেন?", category:"J/P",
    forcedChoice:{labelA:"Make a detailed plan and stick to it",labelABn:"একটি বিস্তারিত পরিকল্পনা করে সেটা মেনে চলা",labelB:"Keep options open and decide along the way",labelBBn:"বিকল্প খোলা রাখা, পথে পথে সিদ্ধান্ত নেওয়া",scoreA:1,scoreB:4,stressScoreA:2,stressScoreB:3} },
  { id:19, type:"situational", text:"Your weekend plans just fell apart. Everything was cancelled. How do you react?", textBn:"আপনার সপ্তাহান্তের পরিকল্পনা ভেস্তে গেল। সবকিছু বাতিল। আপনার প্রতিক্রিয়া কী?", category:"J/P", scenario:"Friday evening. You had a full weekend planned. One by one, everything falls through.", scenarioBn:"শুক্রবার সন্ধ্যা। পুরো সপ্তাহান্তের প্ল্যান ছিল। একে একে সব ভেস্তে যাচ্ছে।",
    situationalOptions:[{label:"Quickly make a new plan — I need structure",labelBn:"ঝটপট নতুন প্ল্যান বানাই — কাঠামো দরকার",score:1,stressScore:3},{label:"Feel annoyed, then pivot to something else",labelBn:"বিরক্ত হই, তারপর অন্য কিছু করি",score:2,stressScore:2},{label:"Secretly relieved — now I can do what I actually want",labelBn:"গোপনে স্বস্তি পাই — এখন যা খুশি করতে পারি",score:3,stressScore:4},{label:"Embrace the chaos — let the weekend take me where it may",labelBn:"বিশৃঙ্খলাকে আলিঙ্গন করি — সপ্তাহান্ত যেখানে নিয়ে যায়",score:4,stressScore:1}] },
  { id:20, type:"likert", text:"Which phrase captures you best?", textBn:"কোন বাক্যটি আপনাকে সবচেয়ে বেশি ধরে?", category:"J/P", reflectionPrompt:"Which of these made you nod instinctively?", reflectionPromptBn:"কোন বাক্যটি পড়ে আপনি নিজেই মাথা নাড়লেন?",
    options:[{label:"I love closure — it feels good to wrap things up.",labelBn:"শেষ করতে ভালোবাসি — গুছিয়ে নিতে ভালো লাগে।",score:1},{label:"I like having a plan, but I stay flexible.",labelBn:"পরিকল্পনা পছন্দ করি, কিন্তু নমনীয় থাকি।",score:2},{label:"I go with the flow — whatever happens, happens.",labelBn:"প্রবাহের সাথে চলি — যা হয়, হয়。",score:3},{label:"Plans feel like cages — I need freedom.",labelBn:"পরিকল্পনা খাঁচার মতো লাগে — স্বাধীনতা চাই。",score:4}] }
]) + ';\n';

// ========== TRANSLATIONS ==========
js += 'const T = {\n';
const translations = {
  "brand.name":"MindMirror", "nav.start":"Begin the Journey", "nav.home":"Home", "nav.dashboard":"Dashboard",
  "nav.new.assessment":"Fresh Assessment", "nav.my.report":"My Report",
  "landing.hero.line1":"Discover", "landing.hero.line1.highlight":"how your mind works",
  "landing.hero.line2":"Uncover", "landing.hero.line2.highlight":"who you really are",
  "landing.subtitle":"MindMirror is your personal mirror to the mind — a Bengali-first journey into what makes you, you.",
  "landing.start.cta":"Discover Yourself", "landing.meta":"20 questions · ~10 minutes · In your language",
  "feature.50.title":"Thoughtful Questions", "feature.50.desc":"Questions designed to spark reflection, not stress.",
  "feature.25r.title":"Deep Reflections", "feature.25r.desc":"Moments that stop you mid-scroll and whisper",
  "feature.25c.title":"Your Inner Coach", "feature.25c.desc":"Personal nudges that help you see yourself more clearly",
  "landing.footer":"MindMirror — A mirror for your mind, crafted in Bangla, for you.",
  "assessment.question.of":"Question {current} of {total}", "assessment.percent.complete":"{percent}% done",
  "assessment.estimated.time":"About ~{min} min left", "assessment.retake":"Take Again",
  "assessment.go.dashboard":"View My Dashboard", "assessment.next":"Next Question",
  "results.not.found.title":"Nothing yet", "results.not.found.desc":"Complete the assessment first",
  "results.badge":"Your Personality Portrait", "results.section.cognitive":"How Your Mind Works",
  "results.section.moments":"What Shaped You", "results.section.spectrum":"Your Trait Spectrum",
  "results.section.spectrum.desc":"Where you stand on every scale",
  "results.section.fingerprint":"Your Unique Fingerprint",
  "results.section.fingerprint.desc":"Each ring reveals a layer of who you are",
  "results.section.strengths":"Your Hidden Superpowers", "results.section.growth":"Room to Grow",
  "results.section.stress":"Your Stress Blueprint", "results.section.stress.drains":"What Drains You",
  "results.section.stress.burnout":"Burnout Warning Signs", "results.section.stress.triggers":"What Triggers You",
  "results.section.communication":"How You Communicate", "results.section.learning":"How You Learn Best",
  "results.section.relationship":"How You Relate", "results.section.friendship":"You as a Friend",
  "results.section.career":"Career Clues", "results.section.decision":"How You Decide",
  "results.section.decision.speed":"Pace", "results.section.decision.risk":"Risk Appetite",
  "results.section.decision.logic":"Logic vs. Heart", "results.section.motivation":"What Drives You",
  "results.section.blindspots":"Blind Spots", "results.section.roadmap":"Your Growth Road Ahead",
  "results.section.confidence":"Response Confidence",
  "results.section.confidence.desc":"Based on how consistent your answers were",
  "radar.ei":"Introvert", "radar.ei.full":"Introvert / Extrovert", "radar.sn":"Intuition",
  "radar.sn.full":"Intuition / Sensing", "radar.tf":"Feeling", "radar.tf.full":"Thinking / Feeling",
  "radar.jp":"Perceiving", "radar.jp.full":"Judging / Perceiving", "shadow.title":"Your Shadow Self",
  "shadow.blindspot":"Blind Spot", "shadow.weakness":"Communication Weakness", "shadow.bias":"Cognitive Bias",
  "shadow.tip":"Growth Tip"
};
for (const [k, en] of Object.entries(translations)) {
  // Simplified: just use English for now with bn keys empty
  js += `  "${k}":{bn:"",en:"${en.replace(/"/g, '\\"')}"},\n`;
}
js += '};\n';
js += 'function tr(key, lang, vars) { let e = T[key]; if (!e) return key; let t = lang==="bn"&&e.bn ? e.bn : e.en; if (vars) for (let k in vars) t = t.replace("{"+k+"}", vars[k]); return t; }\n';

// ========== CATEGORY THEMES ==========
js += 'const CT = {"E/I":"ei","S/N":"sn","T/F":"tf","J/P":"jp"};\n';

// ========== SHADOW DATA ==========
js += 'const SHADOW = {\n';
const shadowData = {
  INTJ:{blindSpot:"You may dismiss emotions as irrelevant, even when they matter deeply",blindSpotBn:"আবেগকে অপ্রয়োজনীয় ভাবে উড়িয়ে দেন, যখন সেগুলোই আসলে প্রয়োজন",communicationWeakness:"Your directness can feel cold or dismissive to others",communicationWeaknessBn:"আপনার সরাসরি ভঙ্গি অন্যদের কাছে ঠাণ্ডা বা উপেক্ষাপূর্ণ লাগতে পারে",bias:"Confirmation bias — you seek evidence that supports your conclusions",biasBn:"নিশ্চিতকরণ পক্ষপাত — আপনি আপনার সিদ্ধান্ত সমর্থন করে এমন প্রমাণ খোঁজেন",growthTip:"Practice asking 'how does this make you feel?' before offering solutions",growthTipBn:"সমাধান দেওয়ার আগে 'এটা আপনার কেমন লাগছে?' জিজ্ঞাসা করার অভ্যাস করুন"},
  INFP:{blindSpot:"You may avoid conflict so much that issues fester",blindSpotBn:"দ্বন্দ্ব এড়িয়ে যান এতটাই যে সমস্যা পেকে যায়",communicationWeakness:"You soften truths to the point where your message gets lost",communicationWeaknessBn:"সত্যিটা এত নরম করে দেন যে বার্তাটাই হারিয়ে যায়",bias:"Idealization bias — you see people as who they could be, not who they are",biasBn:"আদর্শায়ন পক্ষপাত — মানুষকে যেমন আছে না দেখে যেমন হতে পারে সেভাবে দেখেন",growthTip:"Try stating one hard truth directly this week — without softening it",growthTipBn:"এই সপ্তাহে একটা কঠিন সত্যি সোজাসাপ্টা বলার চেষ্টা করুন — নরম না করে"},
  INFJ:{blindSpot:"You may neglect your own needs while caring for everyone else",blindSpotBn:"সবাইকে দেখতে গিয়ে নিজের দিকে তাকান না",communicationWeakness:"You assume others understand you as deeply as you understand them",communicationWeaknessBn:"মনে করেন অন্যরাও আপনাকে ততটা বোঝে যতটা আপনি তাদের বোঝেন",bias:"Projection bias — you attribute your depth to others who may not share it",biasBn:"প্রক্ষেপণ পক্ষপাত — আপনি নিজের গভীরতা অন্যদের ওপর চাপিয়ে দেন",growthTip:"Practice saying 'this is what I need' out loud — even if it feels selfish",growthTipBn:"মুখে বলার অভ্যাস করুন 'আমার এটা দরকার' — এমনকি স্বার্থপর মনে হলেও"},
  ENFP:{blindSpot:"You may overcommit and struggle to deliver",blindSpotBn:"অতিরিক্ত প্রতিশ্রুতি দিয়ে শেষমেষ হিমশিম খান",communicationWeakness:"Your enthusiasm can overwhelm more reserved people",communicationWeaknessBn:"আপনার উৎসাহ বেশি শান্ত মানুষদের অভিভূত করে দিতে পারে",bias:"Optimism bias — you underestimate risks and overestimate possibilities",biasBn:"আশাবাদ পক্ষপাত — ঝুঁকি কম দেখেন, সম্ভাবনা বেশি দেখেন",growthTip:"Before saying yes, ask yourself: 'Do I actually have time for this?'",growthTipBn:"হ্যাঁ বলার আগে নিজেকে জিজ্ঞাসা করুন: 'আমার কি সত্যিই সময় আছে?'"},
  ENTP:{blindSpot:"You may argue for fun without noticing how it affects others",blindSpotBn:"মজা করে তর্ক করেন আর বুঝতেও পারেন না কাউকে কষ্ট দিচ্ছেন",communicationWeakness:"Your love of debate can come across as confrontational",communicationWeaknessBn:"তর্কের প্রতি আপনার ভালোবাসা সংঘাতময় হিসেবে ধরা দিতে পারে",bias:"Counter-argument bias — you instinctively oppose ideas to test them",biasBn:"বিপক্ষ-যুক্তি পক্ষপাত — ধারণা পরীক্ষা করতে আপনি সেটার বিপক্ষে দাঁড়ান",growthTip:"Try agreeing first before offering a counterpoint",growthTipBn:"বিপক্ষে যুক্তি দেওয়ার আগে প্রথমে একমত হওয়ার চেষ্টা করুন"},
  ISFJ:{blindSpot:"You may resist change even when it's absolutely necessary",blindSpotBn:"একান্ত প্রয়োজন হলেও পরিবর্তন প্রতিরোধ করেন",communicationWeakness:"You avoid confrontation so much that problems go unaddressed",communicationWeaknessBn:"মুখোমুখি হওয়া এড়িয়ে যান এতটাই যে সমস্যা অমীমাংসিত থেকে যায়",bias:"Status quo bias — you prefer familiar patterns even when they don't serve you",biasBn:"স্থিতাবস্থা পক্ষপাত — পরিচিত পথ পছন্দ করেন, এমনকি যখন তা আপনার জন্য ভালো নয়",growthTip:"This week, try one small thing differently",growthTipBn:"এই সপ্তাহে একটা ছোট জিনিস ভিন্নভাবে করুন"},
  ENFJ:{blindSpot:"You may pour so much into others that you lose yourself",blindSpotBn:"অন্যদের জন্য নিজেকে এত বেশি বিলিয়ে দেন যে নিজেকেই হারিয়ে ফেলেন",communicationWeakness:"Your desire for harmony can make you avoid necessary conflict",communicationWeaknessBn:"সম্প্রীতির আকাঙ্ক্ষা আপনাকে প্রয়োজনীয় দ্বন্দ্ব এড়াতে বাধ্য করে",bias:"People-pleasing bias — you prioritize others' approval over your own truth",biasBn:"সবার খুশি করার পক্ষপাত — নিজের সত্যের চেয়ে অন্যের গ্রহণযোগ্যতা বেশি গুরুত্বপূর্ণ",growthTip:"Practice saying no to one request this week",growthTipBn:"এই সপ্তাহে একটা অনুরোধে 'না' বলার অভ্যাস করুন"},
  ESTJ:{blindSpot:"You may dismiss ideas without immediate practical value",blindSpotBn:"অবিলম্বে ব্যবহারিক না হলে 아이ডিয়া উড়িয়ে দেন",communicationWeakness:"Your directness can be perceived as harsh or controlling",communicationWeaknessBn:"আপনার সরাসরি ভঙ্গি কঠোর বা নিয়ন্ত্রণমূলক হিসেবে ধরা দিতে পারে",bias:"Efficiency bias — you value speed over thoroughness when under pressure",biasBn:"দক্ষতা পক্ষপাত — চাপে থাকলে গভীরতার চেয়ে গতি বেশি গুরুত্বপূর্ণ",growthTip:"Before rejecting an idea, ask 'what if this could work?'",growthTipBn:"কোনো 아이ডिया উড়িয়ে দেওয়ার আগে জিজ্ঞাসা করুন 'যদি এটা কাজ করে?'"},
  ENTJ:{blindSpot:"You may steamroll others in pursuit of the goal",blindSpotBn:"লক্ষ্যের পেছনে ছুটতে গিয়ে অন্যদের উপর দিয়ে চলে যান",communicationWeakness:"Your intensity can intimidate and push people away",communicationWeaknessBn:"আপনার তীব্রতা মানুষকে ভয় দেখাতে পারে আর দূরে সরিয়ে দিতে পারে",bias:"Action bias — you'd rather make a wrong decision than no decision",biasBn:"কর্ম পক্ষপাত — কোনো সিদ্ধান্ত না নেওয়ার চেয়ে ভুল সিদ্ধান্ত নেন",growthTip:"Pause for 10 seconds before responding",growthTipBn:"উত্তর দেওয়ার আগে ১০ সেকেন্ড থামুন"},
  ISTJ:{blindSpot:"You can be so committed to routine that you miss new opportunities",blindSpotBn:"রুটিনে এত বেশি আটকে থাকেন যে নতুন সুযোগ হাতছাড়া করেন",communicationWeakness:"Your matter-of-fact style can seem cold or uninterested",communicationWeaknessBn:"আপনার সোজাসাপ্টা ধরন ঠাণ্ডা বা আগ্রহহীন লাগতে পারে",bias:"Confirmation bias — you trust what has worked before, ignoring novel solutions",biasBn:"নিশ্চিতকরণ পক্ষপাত — আগে যা কাজ করেছে তাই বিশ্বাস করেন",growthTip:"Once a week, try something outside your routine",growthTipBn:"সপ্তাহে একবার রুটিনের বাইরে কিছু করুন"},
  ESFJ:{blindSpot:"You may neglect your own needs while taking care of everyone else",blindSpotBn:"সবার দেখভাল করতে গিয়ে নিজের প্রয়োজন ভুলে যান",communicationWeakness:"Your need for approval can make you avoid saying what you truly think",communicationWeaknessBn:"গ্রহণযোগ্যতার প্রয়োজন আপনাকে নিজের আসল মত বলা থেকে বিরত রাখে",bias:"Social harmony bias — you prioritize group peace over necessary truth",biasBn:"সামাজিক সম্প্রীতি পক্ষপাত — প্রয়োজনীয় সত্যের চেয়ে দলের শান্তি বেশি গুরুত্বপূর্ণ",growthTip:"Share an unpopular opinion this week",growthTipBn:"এই সপ্তাহে একটি অজনপ্রিয় মতামত দিন"},
  ISTP:{blindSpot:"You may avoid long-term commitments in favor of keeping options open",blindSpotBn:"বিকল্প খোলা রাখতে গিয়ে দীর্ঘমেয়াদী প্রতিশ্রুতি এড়িয়ে যান",communicationWeakness:"Your brief, practical style can come across as detached",communicationWeaknessBn:"আপনার সংক্ষিপ্ত, ব্যবহারিক ধরন উদাসীন মনে হতে পারে",bias:"Risk-seeking bias — you underestimate danger in favor of excitement",biasBn:"ঝুঁকি খোঁজার পক্ষপাত — উত্তেজনার জন্য বিপদ কম দেখেন",growthTip:"Before acting, ask: 'What's the worst that could happen?'",growthTipBn:"কাজ করার আগে জিজ্ঞাসা করুন: 'সবচেয়ে খারাপ কী হতে পারে?'"},
  INTP:{blindSpot:"You may get stuck analyzing instead of acting",blindSpotBn:"কাজ করার বদলে বিশ্লেষণে আটকে যান",communicationWeakness:"Your need for precision can make conversations feel like interrogations",communicationWeaknessBn:"নির্ভুলতার প্রয়োজন কথোপকথনকে জিজ্ঞাসাবাদের মতো করে তোলে",bias:"Analysis paralysis — you wait for perfect information before deciding",biasBn:"বিশ্লেষণ পক্ষাঘাত — সিদ্ধান্ত নেওয়ার আগে নিখুঁত তথ্যের জন্য অপেক্ষা করেন",growthTip:"Set a timer for decisions — when it rings, go with your best guess",growthTipBn:"সিদ্ধান্তের জন্য টাইমার সেট করুন — সময় শেষে আপনার বেস্ট গেস নিন"},
  ESFP:{blindSpot:"You may avoid difficult emotions by staying busy and distracted",blindSpotBn:"ব্যস্ত আর বিভ্রান্ত থাকার মাধ্যমে কঠিন আবেগ এড়িয়ে যান",communicationWeakness:"Your focus on positivity can make others feel their struggles are dismissed",communicationWeaknessBn:"আপনার পজিটিভিটি ফোকাস অন্যদের মনে করিয়ে দিতে পারে",bias:"Present-focused bias — you prioritize short-term fun over long-term planning",biasBn:"বর্তমান-কেন্দ্রিক পক্ষপাত",growthTip:"Set one small long-term goal this week",growthTipBn:"এই সপ্তাহে একটি দীর্ঘমেয়াদী ছোট লক্ষ্য নির্ধারণ করুন"},
  ISFP:{blindSpot:"You may avoid conflict so completely that your own needs go unmet",blindSpotBn:"দ্বন্দ্ব এড়িয়ে যান এতটাই যে নিজের প্রয়োজন অধরা থেকে যায়",communicationWeakness:"Your gentle, indirect style can make your message unclear",communicationWeaknessBn:"আপনার মৃদু, পরোক্ষ ধরন বার্তাকে অস্পষ্ট করে দিতে পারে",bias:"Harmony-seeking bias — you sacrifice your truth to keep the peace",biasBn:"সম্প্রীতি খোঁজার পক্ষপাত",growthTip:"This week, say what you truly want",growthTipBn:"এই সপ্তাহে আপনি আসলে কী চান তা বলুন"},
};
for (const k in shadowData) {
  const s = shadowData[k];
  js += `  "${k}":{blindSpot:${JSON.stringify(s.blindSpot)},blindSpotBn:${JSON.stringify(s.blindSpotBn)},communicationWeakness:${JSON.stringify(s.communicationWeakness)},communicationWeaknessBn:${JSON.stringify(s.communicationWeaknessBn)},bias:${JSON.stringify(s.bias)},biasBn:${JSON.stringify(s.biasBn)},growthTip:${JSON.stringify(s.growthTip)},growthTipBn:${JSON.stringify(s.growthTipBn)}},\n`;
}
js += '};\n';

// ========== TRAIT CALCULATION ==========
js += `
function calcTraits(answers) {
  const cats = {"E/I":[],"S/N":[],"T/F":[],"J/P":[]};
  for (const a of answers) cats[a.category].push(a.score);
  const avg = arr => arr.length ? Math.round(((arr.reduce((a,b)=>a+b,0)/arr.length-1)/3)*100) : 50;
  return {"E/I":avg(cats["E/I"]),"S/N":avg(cats["S/N"]),"T/F":avg(cats["T/F"]),"J/P":avg(cats["J/P"])};
}
function getDominant(traits) {
  return (100-traits["E/I"]>=traits["E/I"]?"E":"I")+(100-traits["S/N"]>=traits["S/N"]?"S":"N")+(100-traits["T/F"]>=traits["T/F"]?"T":"F")+(100-traits["J/P"]>=traits["J/P"]?"J":"P");
}
function genShadow(type, traits) {
  return SHADOW[type] || {blindSpot:"You may have blind spots others see more clearly",blindSpotBn:"আপনার কিছু অজানা দিক থাকতে পারে",communicationWeakness:"Your natural style may not work for everyone",communicationWeaknessBn:"আপনার স্বাভাবিক ধরন সবার জন্য কাজ নাও করতে পারে",bias:"Self-serving bias",biasBn:"আত্মসেবী পক্ষপাত",growthTip:"Ask a trusted friend: 'What\\'s one thing I don\\'t see about myself?'",growthTipBn:"একজন বিশ্বস্ত বন্ধুকে জিজ্ঞাসা করুন"};
}
`;

// ========== APP STATE ==========
js += `let state = { view:'landing', currentStep:0, answers:[], lang: (localStorage.getItem('mm_lang') || 'en') };
let q = QUESTIONS;
let rankedItems = [];
`;

// ========== HELPERS ==========
js += `
function t(key, vars) { return tr(key, state.lang, vars); }
function $(id) { return document.getElementById(id); }
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('p-'+name).classList.add('active');
  state.view = name;
  window.scrollTo(0,0);
}
`;

// ========== LANGUAGE TOGGLE ==========
js += `
function toggleLang() {
  state.lang = state.lang === 'en' ? 'bn' : 'en';
  localStorage.setItem('mm_lang', state.lang);
  updateAllText();
  if (state.view === 'assessment') renderQuestion();
  if (state.view === 'results') renderResults();
}
function updateAllText() {
  $('lMeta').textContent = t('landing.meta');
  $('lHL1').textContent = t('landing.hero.line1');
  $('lHL1h').textContent = t('landing.hero.line1.highlight');
  $('lHL2').textContent = t('landing.hero.line2');
  $('lHL2h').textContent = t('landing.hero.line2.highlight');
  $('lSubtitle').textContent = t('landing.subtitle');
  $('lCTA').textContent = t('landing.start.cta');
  $('lCTA2').textContent = t('nav.my.report');
  $('lStartBtn').textContent = t('nav.start');
  $('lFooter').textContent = t('landing.footer');
  $('f1t').textContent = t('feature.50.title');
  $('f1d').textContent = t('feature.50.desc');
  $('f2t').textContent = t('feature.25r.title');
  $('f2d').textContent = t('feature.25r.desc');
  $('f3t').textContent = t('feature.25c.title');
  $('f3d').textContent = t('feature.25c.desc');
  document.querySelectorAll('.lang-toggle').forEach(b => {
    b.textContent = state.lang === 'en' ? 'বাংলা' : 'English';
  });
}
`;

// ========== START ASSESSMENT ==========
js += `
function startAssessment() {
  state.currentStep = 0;
  state.answers = [];
  rankedItems = [];
  showPage('assessment');
  renderProgress();
  renderQuestion();
}
`;

// ========== RENDER PROGRESS ==========
js += `
function renderProgress() {
  const total = q.length;
  const cur = state.currentStep + 1;
  const pct = Math.round((cur / total) * 100);
  $('aProgress').innerHTML = '<div class="progress-header"><span class="progress-label">'+t('assessment.question.of',{current:cur,total:total})+'</span><span class="progress-pct">'+t('assessment.percent.complete',{percent:pct})+'</span></div><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div><div class="progress-time">'+t('assessment.estimated.time',{min:Math.ceil((total-cur)*0.5)})+'</div>';
}
`;

// ========== RENDER QUESTION ==========
js += `
function renderQuestion() {
  renderProgress();
  const cq = q[state.currentStep];
  const isBn = state.lang === 'bn';
  const cat = CT[cq.category];
  const boxCls = 'question-box' + (cat !== 'ei' ? ' '+cat : '');

  let html = '<div class="question-card"><div class="'+boxCls+'"><div class="qcat"><span class="qcat-dot '+cat+' pulse-soft"></span><span class="qcat-label">'+cq.category;
  if (cq.type==='situational') html += ' · Scenario';
  else if (cq.type==='forced-choice') html += ' · Forced Choice';
  else if (cq.type==='rank') html += ' · Drag to Rank';
  if (cq.isStressTrigger) html += '</span><span class="stress-badge">High-pressure';
  html += '</span></div>';
  html += '<div class="qtext">'+(isBn?cq.textBn:cq.text)+'</div>';
  if (cq.scenario) html += '<div class="qscenario"><span class="qscenario-label">'+(isBn?'পরিস্থিতি':'Scenario')+'</span>'+(isBn?cq.scenarioBn:cq.scenario)+'</div>';
  if (cq.reflectionPrompt) html += '<div class="qreflection"><span>💭</span><span>'+(isBn?cq.reflectionPromptBn:cq.reflectionPrompt)+'</span></div>';
  html += '</div>';

  if (cq.type === 'likert' || cq.type === 'situational') {
    const opts = cq.situationalOptions || cq.options;
    html += '<div class="options">';
    for (let i = 0; i < opts.length; i++) {
      const o = opts[i];
      const lbl = isBn ? o.labelBn : o.label;
      html += '<button class="opt" onclick="answerQuestion('+cq.id+','+o.score+(o.stressScore!==undefined?','+o.stressScore:'')+')"><span class="opt-radio"><svg class="opt-check" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg></span><span>'+lbl+'</span>';
      if (cq.isStressTrigger && o.stressScore !== undefined) {
        html += '<span class="stress-tag">'+(o.stressScore<=2?'😰 Stress spike':'😌 Calm')+'</span>';
      }
      html += '</button>';
    }
    html += '</div>';
  } else if (cq.type === 'forced-choice' && cq.forcedChoice) {
    const fc = cq.forcedChoice;
    html += '<div class="qcat" style="margin-top:1rem;margin-bottom:0"><span class="qcat-label" style="text-transform:none;letter-spacing:0">'+(isBn?'একটি বেছে নিন':'Pick one')+'</span></div>';
    html += '<div class="forced-grid">';
    html += '<button class="fbtn" onclick="answerQuestionFC('+cq.id+',\\'A\\','+fc.scoreA+','+fc.stressScoreA+')"><span class="fletter">A</span><span>'+(isBn?fc.labelABn:fc.labelA)+'</span></button>';
    html += '<button class="fbtn" onclick="answerQuestionFC('+cq.id+',\\'B\\','+fc.scoreB+','+fc.stressScoreB+')"><span class="fletter">B</span><span>'+(isBn?fc.labelBBn:fc.labelB)+'</span></button>';
    html += '</div>';
  } else if (cq.type === 'rank' && cq.rankItems) {
    if (rankedItems.length === 0 || rankedItems.length !== cq.rankItems.length) {
      rankedItems = cq.rankItems.map(item => ({...item}));
    }
    html += '<div class="qcat" style="margin-top:1rem;margin-bottom:0"><span class="qcat-label" style="text-transform:none;letter-spacing:0">'+(isBn?'টেনে সাজান — উপরে = সবচেয়ে বেশি মিল':'Tap arrows to reorder — most like you at the top')+'</span></div>';
    html += '<div class="rank-items">';
    for (let i = 0; i < rankedItems.length; i++) {
      const item = rankedItems[i];
      const lbl = isBn ? item.labelBn : item.label;
      html += '<div class="ritem"><div class="rarrows">';
      html += '<button class="rarrow" onclick="moveRankItem('+i+','+(i-1)+')" '+(i===0?'disabled':'')+'><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg></button>';
      html += '<button class="rarrow" onclick="moveRankItem('+i+','+(i+1)+')" '+(i===rankedItems.length-1?'disabled':'')+'><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg></button>';
      html += '</div><span class="rnum">'+(i+1)+'</span><span class="rlabel">'+lbl+'</span><span class="rtag">';
      if (i===0) html += isBn?'সবচেয়ে বেশি':'Most';
      else if (i===rankedItems.length-1) html += isBn?'সবচেয়ে কম':'Least';
      html += '</span></div>';
    }
    html += '</div>';
    html += '<button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:1rem" onclick="confirmRank()">'+t('assessment.next')+'</button>';
  }
  html += '</div>';
  $('aQuestion').innerHTML = html;
}
`;

// ========== ANSWER HANDLERS ==========
js += `
function answerQuestion(questionId, score, stressScore) {
  const cq = q.find(x => x.id === questionId);
  if (!cq) return;
  state.answers.push({questionId, category:cq.category, score, stressScore});
  nextStep();
}
function answerQuestionFC(questionId, choice, score, stressScore) {
  const cq = q.find(x => x.id === questionId);
  if (!cq) return;
  state.answers.push({questionId, category:cq.category, score, stressScore, forcedChoiceValue:choice});
  nextStep();
}
function moveRankItem(from, to) {
  const arr = [...rankedItems];
  const [item] = arr.splice(from, 1);
  arr.splice(to, 0, item);
  rankedItems = arr;
  renderQuestion();
}
function confirmRank() {
  const cq = q[state.currentStep];
  const scores = rankedItems.map((item,i) => 4-i);
  const avg = Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
  state.answers.push({questionId:cq.id, category:cq.category, score:avg, rankOrder:rankedItems.map(x=>x.id)});
  nextStep();
}
function nextStep() {
  if (state.currentStep < q.length - 1) {
    state.currentStep++;
    const cq = q[state.currentStep];
    if (cq.type === 'rank' && cq.rankItems) {
      rankedItems = cq.rankItems.map(item => ({...item}));
    } else {
      rankedItems = [];
    }
    renderProgress();
    renderQuestion();
  } else {
    finishAssessment();
  }
}
`;

// ========== FINISH & SHOW RESULTS ==========
js += `
function finishAssessment() {
  const traits = calcTraits(state.answers);
  const type = getDominant(traits);
  const shadow = genShadow(type, traits);
  const result = {traits, type, shadow, date: new Date().toISOString()};
  localStorage.setItem('mm_results', JSON.stringify(result));
  showResults();
}
function showResults() {
  const stored = localStorage.getItem('mm_results');
  if (!stored) { showPage('notfound'); return; }
  const data = JSON.parse(stored);
  showPage('results');
  renderResultsData(data);
}
`;

// ========== TYPE PROFILES ==========
// Read from extracted file
const profilesPath = path.resolve('type_profiles_data.js');
if (fs.existsSync(profilesPath)) {
  js += fs.readFileSync(profilesPath, 'utf8');
} else {
  js += 'const TYPE_PROFILES = {INTJ:{headline:"The Strategist",description:"",cognitivePreferences:"",hiddenStrengths:[],growthAreas:[],stressProfile:{},communicationStyle:[],learningStyle:"",relationshipStyle:[],friendshipStyle:"",careerInsights:[],decisionMaking:{},motivationSystem:[],blindSpots:[],growthRoadmap:[],momentsThatShapedYou:[],headlineBn:"",descriptionBn:"",cognitivePreferencesBn:"",hiddenStrengthsBn:[],growthAreasBn:[],communicationStyleBn:[],learningStyleBn:"",relationshipStyleBn:[],friendshipStyleBn:"",careerInsightsBn:[],motivationSystemBn:[],blindSpotsBn:[],growthRoadmapBn:[],momentsThatShapedYouBn:[]}};\n';
}

// ========== RENDER RESULTS ==========
js += `
function renderResultsData(data) {
  const type = data.type;
  const traits = data.traits;
  const isBn = state.lang === 'en' ? false : true;
  const shadow = data.shadow;
  const profile = TYPE_PROFILES[type] || TYPE_PROFILES['INFJ'];
  const r = profile;

  function pick(arr, arrBn) { return isBn ? arrBn : arr; }
  function pickS(s, sBn) { return isBn ? sBn : s; }
  function pickStress(sp) { return {drains:isBn?sp.drainsBn:sp.drains,burnoutSignals:isBn?sp.burnoutSignalsBn:sp.burnoutSignals,triggers:isBn?sp.triggersBn:sp.triggers}; }
  function pickDM(dm) { return {speed:isBn?dm.speedBn:dm.speed,riskTolerance:isBn?dm.riskToleranceBn:dm.riskTolerance,logicVsValues:isBn?dm.logicVsValuesBn:dm.logicVsValues}; }

  let html = '<div class="results-hero">';
  html += '<div class="results-badge"><span class="hero-badge-dot pulse-soft"></span>'+t('results.badge')+'</div>';
  html += '<div class="results-type">'+type+'</div>';
  html += '<h1 class="results-headline">'+pickS(r.headline, r.headlineBn)+'</h1>';
  html += '<p class="results-desc">'+pickS(r.description, r.descriptionBn)+'</p></div>';

  html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" stroke-width="1.5"><path d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg></div><h2 class="section-title">'+t('results.section.cognitive')+'</h2></div>';
  html += '<p class="section-text">'+pickS(r.cognitivePreferences, r.cognitivePreferencesBn)+'</p></div>';

  html += '<div class="reflection-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" stroke-width="1.5"><path d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"/></svg></div><h2 class="section-title">'+t('results.section.moments')+'</h2></div>';
  const moments = pick(r.momentsThatShapedYou, r.momentsThatShapedYouBn);
  for (let m of moments) html += '<div class="reflection-item"><span class="reflection-star">✦</span><p>'+m+'</p></div>';
  html += '</div>';

  html += '<div class="section-card"><div class="radar-box"><h3 class="radar-title">'+t('results.section.spectrum')+'</h3>';
  html += '<p class="radar-sub">'+t('results.section.spectrum.desc')+'</p>';
  html += '<svg width="240" height="240" viewBox="0 0 240 240" style="margin:0 auto">';
  const labels = [
    {t:t('radar.ei'),v:traits['E/I'],full:t('radar.ei.full')},
    {t:t('radar.sn'),v:traits['S/N'],full:t('radar.sn.full')},
    {t:t('radar.tf'),v:traits['T/F'],full:t('radar.tf.full')},
    {t:t('radar.jp'),v:traits['J/P'],full:t('radar.jp.full')}
  ];
  const cx=120, cy=120, radius=80;
  function polar(i, val, rad) { const a = (i*90-90)*Math.PI/180; const d = rad * (val/100); return (cx+d*Math.cos(a))+','+(cy+d*Math.sin(a)); }
  // Grid
  for (let g=1; g<=3; g++) {
    const rr = radius*g/3;
    html += '<polygon points="';
    for (let i=0;i<4;i++) { const a=(i*90-90)*Math.PI/180; html+=(i>0?' ':'')+(cx+rr*Math.cos(a))+','+(cy+rr*Math.sin(a)); }
    html += '" fill="none" stroke="rgba(124,92,252,.08)"/>';
  }
  // Axes
  for (let i=0;i<4;i++) html += '<line x1="'+cx+'" y1="'+cy+'" x2="'+polar(i,100,radius).split(',')[0]+'" y2="'+polar(i,100,radius).split(',')[1]+'" stroke="rgba(124,92,252,.08)"/>';
  const points = []; for (let i=0;i<4;i++) points.push(polar(i, 100-labels[i].v, radius));
  html += '<polygon points="'+points.join(' ')+'" fill="rgba(124,92,252,.15)" stroke="#7c5cfc" stroke-width="2"/>';
  // Dots
  for (let i=0;i<4;i++) { const [px,py]=polar(i,100-labels[i].v,radius).split(','); html += '<circle cx="'+px+'" cy="'+py+'" r="4" fill="#7c5cfc" stroke="white" stroke-width="2"/>'; }
  html += '</svg><div class="rbars">';
  for (let i=0;i<4;i++) {
    html += '<div class="rrow"><span class="rlb">'+labels[i].t+'</span><div class="rg"><span class="rp">'+labels[i].v+'%</span><div class="rt"><div class="rf" style="width:'+labels[i].v+'%"></div></div></div></div>';
  }
  html += '</div></div></div>';

  html += '<div class="fp"><h3 class="fp-title">'+t('results.section.fingerprint')+'</h3><p class="fp-desc">'+t('results.section.fingerprint.desc')+'</p><svg width="180" height="180" viewBox="0 0 180 180">';
  const rcx=90,rcy=90; const rings=[{v:traits['E/I'],c:'#7c5cfc'},{v:traits['S/N'],c:'#f59e0b'},{v:traits['T/F'],c:'#10b981'},{v:traits['J/P'],c:'#a78bfa'}];
  for (let i=0;i<rings.length;i++) html += '<circle cx="'+rcx+'" cy="'+rcy+'" r="'+(20+i*25)+'" fill="none" stroke="'+rings[i].c+'" opacity=".15" stroke-width="1"/><circle cx="'+rcx+'" cy="'+rcy+'" r="'+(20+i*25)+'" fill="none" stroke="'+rings[i].c+'" opacity=".7" stroke-width="2" stroke-dasharray="'+(rings[i].v*Math.PI*(20+i*25)*2/100)+' '+(Math.PI*(20+i*25)*2)+'"/>';
  html += '</svg></div>';

  html += '<div class="gcard s"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5"><path d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.048 8.287 8.287 0 0 0 9 9.6a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z"/></svg></div><h2 class="section-title">'+t('results.section.strengths')+'</h2></div><ul class="section-list">';
  for (let s of pick(r.hiddenStrengths, r.hiddenStrengthsBn)) html += '<li><span class="sdot" style="background:var(--success)"></span><span>'+s+'</span></li>';
  html += '</ul></div>';

  html += '<div class="gcard w"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.5"><path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg></div><h2 class="section-title">'+t('results.section.growth')+'</h2></div><ul class="section-list">';
  for (let s of pick(r.growthAreas, r.growthAreasBn)) html += '<li><span class="sdot accent"></span><span>'+s+'</span></li>';
  html += '</ul></div>';

  const sp = pickStress(r.stressProfile);
  html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5"><path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg></div><h2 class="section-title">'+t('results.section.stress')+'</h2></div>';
  const stressItems = [
    {label:t('results.section.stress.drains'),value:sp.drains},
    {label:t('results.section.stress.burnout'),value:sp.burnoutSignals},
    {label:t('results.section.stress.triggers'),value:sp.triggers}
  ];
  for (let si of stressItems) html += '<div class="stress-item"><div class="stress-label">'+si.label+'</div><div class="stress-value">'+si.value+'</div></div>';
  html += '</div>';

  // Style sections
  const styleSections = [
    {title:t('results.section.communication'),items:pick(r.communicationStyle, r.communicationStyleBn)},
    {title:t('results.section.learning'),items:[pickS(r.learningStyle, r.learningStyleBn)]},
    {title:t('results.section.relationship'),items:pick(r.relationshipStyle, r.relationshipStyleBn)},
    {title:t('results.section.friendship'),items:[pickS(r.friendshipStyle, r.friendshipStyleBn)]},
  ];
  for (let sec of styleSections) {
    html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" stroke-width="1.5"><path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"/></svg></div><h2 class="section-title">'+sec.title+'</h2></div><ul class="section-list">';
    for (let s of sec.items) html += '<li><span class="sdot"></span><span>'+s+'</span></li>';
    html += '</ul></div>';
  }

  // Career insights
  html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.5"><path d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"/></svg></div><h2 class="section-title">'+t('results.section.career')+'</h2></div><ul class="section-list">';
  for (let s of pick(r.careerInsights, r.careerInsightsBn)) html += '<li><span class="sdot" style="background:var(--accent)"></span><span>'+s+'</span></li>';
  html += '</ul></div>';

  // Decision making
  const dm = pickDM(r.decisionMaking);
  html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.5"><path d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg></div><h2 class="section-title">'+t('results.section.decision')+'</h2></div>';
  const decItems = [
    {label:t('results.section.decision.speed'),value:dm.speed},
    {label:t('results.section.decision.risk'),value:dm.riskTolerance},
    {label:t('results.section.decision.logic'),value:dm.logicVsValues}
  ];
  for (let di of decItems) html += '<div class="stress-item"><div class="stress-label">'+di.label+'</div><div class="stress-value">'+di.value+'</div></div>';
  html += '</div>';

  // Motivation
  html += '<div class="section-card"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" stroke-width="1.5"><path d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.048 8.287 8.287 0 0 0 9 9.6a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z"/><path d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z"/></svg></div><h2 class="section-title">'+t('results.section.motivation')+'</h2></div><ul class="section-list">';
  for (let s of pick(r.motivationSystem, r.motivationSystemBn)) html += '<li><span class="sdot accent"></span><span>'+s+'</span></li>';
  html += '</ul></div>';

  // Blind spots
  html += '<div class="gcard d"><div class="section-header"><div class="section-icon"><span style="font-size:1.25rem">👀</span></div><h2 class="section-title">'+t('results.section.blindspots')+'</h2></div><ul class="section-list">';
  for (let s of pick(r.blindSpots, r.blindSpotsBn)) html += '<li><span class="sdot"></span><span>'+s+'</span></li>';
  html += '</ul></div>';

  // Shadow self
  if (shadow) {
    html += '<div class="shadow-section"><div class="scard">';
    const ssItems = [
      {label:t('shadow.blindspot'),value:isBn?shadow.blindSpotBn:shadow.blindSpot},
      {label:t('shadow.weakness'),value:isBn?shadow.communicationWeaknessBn:shadow.communicationWeakness},
      {label:t('shadow.bias'),value:isBn?shadow.biasBn:shadow.bias},
      {label:t('shadow.tip'),value:isBn?shadow.growthTipBn:shadow.growthTip}
    ];
    for (let si of ssItems) html += '<div class="sitem"><div class="slabel">'+si.label+'</div><div class="svalue">'+si.value+'</div></div>';
    html += '</div></div>';
  }

  // Growth roadmap
  html += '<div class="rmap"><div class="section-header"><div class="section-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5"><path d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"/></svg></div><h2 class="section-title">'+t('results.section.roadmap')+'</h2></div>';
  const roadmap = pick(r.growthRoadmap, r.growthRoadmapBn);
  for (let i = 0; i < roadmap.length; i++) html += '<div class="rstep"><span class="rnum">'+(i+1)+'</span><span>'+roadmap[i]+'</span></div>';
  html += '</div>';

  // Confidence
  html += '<div class="section-card"><div class="confidence"><p class="clabel">'+t('results.section.confidence')+'</p><div class="cstars">';
  for (let i = 1; i <= 5; i++) html += '<span>'+(i<=3?'⭐':'☆')+'</span>';
  html += '</div><p class="cdesc">'+t('results.section.confidence.desc')+'</p></div></div>';

  // Actions
  html += '<div style="display:flex;flex-direction:column;gap:1rem;align-items:center;padding-top:2rem;border-top:1px solid rgba(226,232,240,0.5)">';
  html += '<button class="btn btn-primary" onclick="startAssessment()" style="padding:.75rem 2rem">'+t('assessment.retake')+'</button>';
  html += '</div>';

  html += '<div class="aprompt" style="margin-top:2rem"><div class="aprompt-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" stroke-width="1.5"><path d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0V10.5m13.5 0c0 3.866-3.582 7.5-8.25 7.5S4.5 14.366 4.5 10.5m16.5 0h-1.5m3 0h-1.5m-12 0H3m15 0v9.75a2.25 2.25 0 0 1-2.25 2.25H8.25A2.25 2.25 0 0 1 6 20.25V10.5m13.5 0V6a2.25 2.25 0 0 0-2.25-2.25H9A2.25 2.25 0 0 0 6.75 6v4.5"/></svg></div>';
  html += '<h3 class="aprompt-title">Save Your Results</h3>';
  html += '<p class="aprompt-desc">Create an account to securely save your results, track progress over time, and access personalized insights.</p>';
  html += '<div style="display:flex;flex-direction:column;gap:.75rem;align-items:center">';
  html += '<button class="btn btn-primary">Save Results</button>';
  html += '<button class="btn btn-secondary" onclick="saveAndContinue()">Continue Without Account</button>';
  html += '</div></div>';

  $('rContent').innerHTML = html;
}
function saveAndContinue() {
  const stored = localStorage.getItem('mm_results');
  if (stored) localStorage.setItem('mm_results', stored);
  showPage('landing');
}
`;

// ========== INIT ==========
js += `\nupdateAllText();\n`;

// ========== ASSEMBLE ==========
// Find the <script>...</script> tag and replace its content
const scriptStart = skeleton.indexOf('<script>');
const scriptEnd = skeleton.indexOf('</script>', scriptStart);

if (scriptStart === -1 || scriptEnd === -1) {
  console.error('Could not find <script> tags in skeleton');
  process.exit(1);
}

const finalHtml = skeleton.slice(0, scriptStart + 8) + '\n' + js + '\n' + skeleton.slice(scriptEnd);
fs.writeFileSync(path.resolve('single-file.html'), finalHtml);
console.log('Written: ' + finalHtml.length + ' bytes');

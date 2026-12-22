import resume from "./resume.json";

// Local navigation and FAQs for the offline preview or a provider outage.
// Only public-facing material belongs here.
export function guideReply(question: string): string {
  const q = question.toLowerCase().replace(/é/g, "e");
  if (/resume|\bcv\b|download|pdf/.test(q))
    return "you can read her résumé here or grab the one-page PDF at the top :)\n[open:resume]";
  if (/open to|job search|opportunit|what roles|hiring/.test(q))
    return "she’s open to product growth, AI-native product management and technical PM roles. she also loves talking responsible AI and neuro-design!\n[open:contact]";
  if (/github/.test(q)) return "github.com/em-cee-ayy\n[open:contact]";
  if (/contact|reach her|email address|linkedin|tiktok|substack/.test(q))
    return "here’s where to find mariah :)\n[open:contact]";
  if (/happy trails|happytrails|hike|trail recommendation/.test(q))
    return "Happy Trails AI matches hikes to your headspace. try the mockups in the AI Engineer tab!\n[open:happytrails]";
  if (/brainmode|brain mode/.test(q)) return "BrainMode adjusts the starting point for your work based on how you’re feeling.\n[open:brainmode]";
  if (/abrc|anti brain rot/.test(q)) return "Anti Brain Rot Club! she connects design choices to research on attention.\n[open:abrc]";
  if (/phantom|character\.ai/.test(q)) return "The Phantom PRD explores how an AI companion could better support users.\n[open:phantomprd]";
  if (/governance/.test(q)) return "here’s her AI governance framework :)\n[open:governance]";
  if (/tested|usability|real users|tiles|dropdown|api call builder|a\/b/.test(q))
    return "at SOCi she tested a dropdown first, then clickable tiles. the team preferred tiles and about 13 teammates used that version. her store demo shows two proposed A/B tests.\n[open:soci]\n[open:growth]";
  if (/sage|adopt ai|soci\b|scanner|ai training|enablement/.test(q))
    return "at SOCi she built Sage for troubleshooting and onboarded 20 teammates in responsible AI use.\n[open:soci]";
  if (/abandoned|cart|lifecycle|coupon|conversion/.test(q))
    return "she checked when abandoned-cart reminders started and stopped, and traced a checkout issue to a missed card confirmation. here’s what she’d test next.\n[open:growth]";
  if (/demo|growth|checkout|onboarding|activation|setup|experiment|store|launchpad/.test(q))
    return "she built a searchable onboarding prototype. in her store demo you can try both client setup and customer checkout, with and without inline help :)\n[open:growth]";
  if (/openloop|current|today|day.to.day|integration|api\b|webhook|what does (mariah|she) do/.test(q))
    return "she’s a Senior Technical Account Manager at OpenLoop Health. she troubleshoots APIs and webhooks, walks clients through next steps and investigates where people get stuck in setup, intake and checkout.\n[open:resume]";
  if (/portfolio|projects|case stud|work.explorer/.test(q))
    return "here’s her portfolio! " + resume.portfolio + "\n[open:work]";
  if (/degree|education|college|certification/.test(q)) return resume.education.join("\n") + "\n[open:resume]";
  return "i’m the built-in portfolio guide :) try asking about OpenLoop, the store demo, SOCi, Happy Trails or her résumé.\n[open:work]\n[open:contact]";
}

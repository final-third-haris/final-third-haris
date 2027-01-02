/**
 * FINAL THIRD — Centralized Brand & Content Configuration
 * Official media hub for Final Third with Haris Nenmara.
 * Includes all public videos and playlists from the official YouTube channel.
 */

const FINAL_THIRD_CONFIG = {
  brand: {
    name: "FINAL THIRD",
    tagline: "THE GAME. BEYOND THE OBVIOUS.",
    descriptor: "Football & Cricket Stories, Analysis and Match Coverage",
    malayalamTagline: "കായിക ലോകം, മലയാളത്തിൽ. കഥകൾ സ്കോർബോർഡിനപ്പുറം.",
    description: "Welcome to Final Third, featuring Haris Nenmara. Explore football and cricket videos, match coverage, sports stories, and perspectives on the moments that matter.",
    hostName: "Haris Nenmara",
    accentColor: "#9EE20B", // Official Neon Lime
    colors: {
      neonLime: "#9EE20B",
      pitchBlack: "#080808",
      charcoal: "#151515",
      offWhite: "#F5F5F0",
      mutedGrey: "#A3A3A3"
    },
    logoLime: "assets/images/final-third-logo.png",
    logoWhite: "assets/images/final-third-logo-white.png",
    hostPortrait: "assets/images/haris-host.jpg"
  },

  channel: {
    name: "Final Third with Haris Nenmara",
    handle: "@FinalThird_HarisNenmara",
    url: "https://www.youtube.com/@FinalThird_HarisNenmara"
  },

  contact: {
    phone: "8129059309",
    phoneTel: "+918129059309",
    whatsApp: "8129059309",
    whatsAppLink: "https://wa.me/918129059309",
    email: "mailtofinalthird@gmail.com",
    emailMailto: "mailto:mailtofinalthird@gmail.com",
    googleFormUrl: "https://forms.gle/ysMKP3Njy3WVpz986",
    googleFormEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc1gbq415RN4CnJhd_cpUq9rCRtJwgYJmzS7xO4dqMc0XmrtA/viewform?embedded=true"
  },

  social: [
    {
      platform: "YouTube",
      handle: "@FinalThird_HarisNenmara",
      url: "https://www.youtube.com/@FinalThird_HarisNenmara",
      description: "Official channel for match reviews, player profiles & breaking coverage.",
      icon: "youtube"
    },
    {
      platform: "Instagram",
      handle: "@finalthird.official",
      url: "https://www.instagram.com/finalthird.official/",
      description: "Matchday reels, behind the scenes, and quick tactical takeaways.",
      icon: "instagram"
    },
    {
      platform: "Facebook",
      handle: "Final Third Official",
      url: "https://www.facebook.com/profile.php?id=61590005744291",
      description: "Malayalam sports community updates and discussion threads.",
      icon: "facebook"
    },
    {
      platform: "WhatsApp Channel",
      handle: "Final Third Updates",
      url: "https://whatsapp.com/channel/0029VbCMhqQ0G0XYaQLOMP2U",
      description: "Instant match alerts, video drops, and Malayalam football headlines.",
      icon: "whatsapp"
    }
  ],

  playlists: {
    football: [
      { id: "kbfc-isl", title: "Kerala Blasters & Indian Football", sport: "football" },
      { id: "PLGWXiMbN17ik", title: "Barcelona", sport: "football" },
      { id: "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS", title: "Real Madrid", sport: "football" },
      { id: "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7", title: "2026 WORLDCUP Stories", sport: "football" },
      { id: "PLRqJyYpkYUnGyLNbCEk8Vdl_Akfdc_h7q", title: "World Cup Previews", sport: "football" }
    ],
    cricket: [
      { id: "PLcWlSk4Ir_yg", title: "Cricket India", sport: "cricket" },
      { id: "PLY1FBwOFOWvQ", title: "India T20", sport: "cricket" },
      { id: "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm", title: "IPL Stories", sport: "cricket" }
    ]
  },

  featuredVideoId: "IMeK9MucRK0",

  // 300+ Authentic Videos from YouTube @FinalThird_HarisNenmara
  videos: [
    {
      "id": "IMeK9MucRK0",
      "title": "BCCI വീഡിയോയിൽ നിന്ന് വെട്ടിയാലും ആരാധകർ മറക്കില്ല.. തീർച്ച !  Sanju samson | T20 World Cup",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "5 hours ago",
      "views": "17K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'BCCI വീഡിയോയിൽ നിന്ന് വെട്ടിയാലും ആരാധകർ മറക്കില്ല.. തീർച്ച !  Sanju samson | T20 World Cup'. Watch the full breakdown on Final Third."
    },
    {
      "id": "7rKU4iQkBC0",
      "title": "ഗബ്രിയേലിനെ വച്ച് മൗറീന്യോക്ക് പ്ലാൻ വല്ലതുമുണ്ടോ ? JJ Gabriel | Real Madrid",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "21 hours ago",
      "views": "22K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഗബ്രിയേലിനെ വച്ച് മൗറീന്യോക്ക് പ്ലാൻ വല്ലതുമുണ്ടോ ? JJ Gabriel | Real Madrid'. Watch the full breakdown on Final Third."
    },
    {
      "id": "x_llErq2egQ",
      "title": "ജോസേ ആഴ്സണലിനെ പൊളിച്ച ആ രാത്രി ! ഇക്കൊല്ലം കംബാക്കുണ്ട് ... | Real Madrid | Uefa champions league",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "23 hours ago",
      "views": "31K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ജോസേ ആഴ്സണലിനെ പൊളിച്ച ആ രാത്രി ! ഇക്കൊല്ലം കംബാക്കുണ്ട് ... | Real Madrid | Uefa champions league'. Watch the full breakdown on Final Third."
    },
    {
      "id": "0kCVdgNHnYk",
      "title": "കംബാക്ക് സഞ്ജുവിന്‍റെ DNA യിലുള്ളതാണ്... തിരിച്ച് വരും ! Sanju samson | t20 world cup 2026",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 days ago",
      "views": "30K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കംബാക്ക് സഞ്ജുവിന്‍റെ DNA യിലുള്ളതാണ്... തിരിച്ച് വരും ! Sanju samson | t20 world cup 2026'. Watch the full breakdown on Final Third."
    },
    {
      "id": "MjzCdy8HlcM",
      "title": "ഇവിടെ ക്രിക്കറ്റ് മാത്രം മതി, മറുത്തൊന്നും ചോദിക്കാൻ നിക്കണ്ട! Indian football| Oci players",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "4 days ago",
      "views": "22K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഇവിടെ ക്രിക്കറ്റ് മാത്രം മതി, മറുത്തൊന്നും ചോദിക്കാൻ നിക്കണ്ട! Indian football| Oci players'. Watch the full breakdown on Final Third."
    },
    {
      "id": "wg905nKYbiw",
      "title": "യുദ്ധം  വേണ്ട, എംബാപ്പെയെ ചേര്‍ത്ത് പിടിച്ച റോണോ | Cristiano Ronaldo | Kylian mbappe",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "4 days ago",
      "views": "55K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'യുദ്ധം  വേണ്ട, എംബാപ്പെയെ ചേര്‍ത്ത് പിടിച്ച റോണോ | Cristiano Ronaldo | Kylian mbappe'. Watch the full breakdown on Final Third."
    },
    {
      "id": "BFmNkeVepug",
      "title": "വഴി തടഞ്ഞ് തോന്ന്യാസം; ലണ്ടനിലേക്ക് മാറിയത് എന്ത് കൊണ്ടാണെന്ന് മനസിലായോ? Virat Kohli",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "4 days ago",
      "views": "55K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'വഴി തടഞ്ഞ് തോന്ന്യാസം; ലണ്ടനിലേക്ക് മാറിയത് എന്ത് കൊണ്ടാണെന്ന് മനസിലായോ? Virat Kohli'. Watch the full breakdown on Final Third."
    },
    {
      "id": "-eLoJcwGtyc",
      "title": "ആദ്യ പന്ത് തന്നെ സ്റ്റേഡിയത്തിന് പുറത്ത്, വൈഭവിനെ വീഴ്ത്താന്‍ വഴിയില്ല ! | vaibhav sooryavanshi",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "5 days ago",
      "views": "60K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ആദ്യ പന്ത് തന്നെ സ്റ്റേഡിയത്തിന് പുറത്ത്, വൈഭവിനെ വീഴ്ത്താന്‍ വഴിയില്ല ! | vaibhav sooryavanshi'. Watch the full breakdown on Final Third."
    },
    {
      "id": "3r3UHpa_zmU",
      "title": "റയല്‍, ബാഴ്സ, ആഴ്സണല്‍, യുണൈറ്റഡ്; വമ്പന്മാരുടെ ട്രാന്‍സ്ഫര്‍ പ്ലാനുകള്‍ |  January Transfer",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "6 days ago",
      "views": "61K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'റയല്‍, ബാഴ്സ, ആഴ്സണല്‍, യുണൈറ്റഡ്; വമ്പന്മാരുടെ ട്രാന്‍സ്ഫര്‍ പ്ലാനുകള്‍ |  January Transfer'. Watch the full breakdown on Final Third."
    },
    {
      "id": "leKpMGkeoSE",
      "title": "PSL കോടിക്കിലുക്കത്തിന് പിന്നിൽ | PSL | IPL",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "34K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'PSL കോടിക്കിലുക്കത്തിന് പിന്നിൽ | PSL | IPL'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Rnxr6vcKRfM",
      "title": "PSL പ്രതിഫലം; പാക് താരങ്ങള്‍ക്ക് കടുത്ത അമർഷം ! ! l PSL | IPL",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "58K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'PSL പ്രതിഫലം; പാക് താരങ്ങള്‍ക്ക് കടുത്ത അമർഷം ! ! l PSL | IPL'. Watch the full breakdown on Final Third."
    },
    {
      "id": "TFgBBug732g",
      "title": "അയ്യർക്ക് ഡയലോഗടി മാത്രമേ ഉള്ളോ? | Ishan Kishan | India Vs Sri Lanka",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "29K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'അയ്യർക്ക് ഡയലോഗടി മാത്രമേ ഉള്ളോ? | Ishan Kishan | India Vs Sri Lanka'. Watch the full breakdown on Final Third."
    },
    {
      "id": "5joioo3_Ftc",
      "title": "ജനുവരിയില്‍ റയല്‍ വിനിയെ വിട്ട് കളയുമോ? Real Madrid | Arsenal | vinícius júnior",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "1 week ago",
      "views": "75K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ജനുവരിയില്‍ റയല്‍ വിനിയെ വിട്ട് കളയുമോ? Real Madrid | Arsenal | vinícius júnior'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Z2IdvQGaHKg",
      "title": "മറഡോണയെ രക്ഷിക്കാൻ കഴിയുമായിരുന്നു! ഡോക്ടർക്ക് കഠിന ശിക്ഷ | Maradona Death",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "29K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'മറഡോണയെ രക്ഷിക്കാൻ കഴിയുമായിരുന്നു! ഡോക്ടർക്ക് കഠിന ശിക്ഷ | Maradona Death'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Smf6Y-QAp0A",
      "title": "തിലകും അയ്യരും എന്താണ് ഈ കാണിക്കുന്നത് ! India vs Srilanka",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "44K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'തിലകും അയ്യരും എന്താണ് ഈ കാണിക്കുന്നത് ! India vs Srilanka'. Watch the full breakdown on Final Third."
    },
    {
      "id": "gr0EmlquhjM",
      "title": "സഞ്ജുവിനെ വാനോളം പുകഴ്ത്തി അയ്യർ ! Vaibhav Suryavanshi| Shreyas Iyer | Sanju samson",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "126K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സഞ്ജുവിനെ വാനോളം പുകഴ്ത്തി അയ്യർ ! Vaibhav Suryavanshi| Shreyas Iyer | Sanju samson'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Hy1hKipz9rc",
      "title": "ഒരു ത്രോ ഓസീസിൻ്റെ കഥ തീർത്തത് എങ്ങനെ ? Australia Vs Newzeland",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "32K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഒരു ത്രോ ഓസീസിൻ്റെ കഥ തീർത്തത് എങ്ങനെ ? Australia Vs Newzeland'. Watch the full breakdown on Final Third."
    },
    {
      "id": "jAJ6O-5obEI",
      "title": "പാക് താരങ്ങൾക്ക് പുല്ല് വില, വിദേശികൾക്ക് കോടികൾ, പരാതി പ്രളയം ! Travis Head | PSL",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "75K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'പാക് താരങ്ങൾക്ക് പുല്ല് വില, വിദേശികൾക്ക് കോടികൾ, പരാതി പ്രളയം ! Travis Head | PSL'. Watch the full breakdown on Final Third."
    },
    {
      "id": "PXs2zCO60KQ",
      "title": "കോഹ്ലി ഗംഭീർ കലഹം തീർന്നിട്ടില്ല, ഉറപ്പ് ! | Virat Kohli | Gautam Gambhir | Rohit Sharma",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "71K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കോഹ്ലി ഗംഭീർ കലഹം തീർന്നിട്ടില്ല, ഉറപ്പ് ! | Virat Kohli | Gautam Gambhir | Rohit Sharma'. Watch the full breakdown on Final Third."
    },
    {
      "id": "31UJ6iKujnY",
      "title": "മെഗാ ഓക്ഷൻ വന്നാൽ വൈഭവിന് എത്ര തുക കിട്ടും ? | Siddharth Joon | Vaibhav Suryavanshi",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "48K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'മെഗാ ഓക്ഷൻ വന്നാൽ വൈഭവിന് എത്ര തുക കിട്ടും ? | Siddharth Joon | Vaibhav Suryavanshi'. Watch the full breakdown on Final Third."
    },
    {
      "id": "dxFRlfPghjg",
      "title": "കോഹ്‌ലിക്ക് മുന്നിൽ വമ്പൻ ഓഫർ വച്ച് PSL ഫ്രാഞ്ചൈസി! Virat Kohli | PSL | Haris Nenmara",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "120K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കോഹ്‌ലിക്ക് മുന്നിൽ വമ്പൻ ഓഫർ വച്ച് PSL ഫ്രാഞ്ചൈസി! Virat Kohli | PSL | Haris Nenmara'. Watch the full breakdown on Final Third."
    },
    {
      "id": "cvOrAf1JzHE",
      "title": "BCCI യെ ആണ് നിങ്ങൾ നോവിച്ചത്! യാൻസണ് ആദ്യ പണി| Marco Jansen | Mitchel Marsh",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "85K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'BCCI യെ ആണ് നിങ്ങൾ നോവിച്ചത്! യാൻസണ് ആദ്യ പണി| Marco Jansen | Mitchel Marsh'. Watch the full breakdown on Final Third."
    },
    {
      "id": "bP5Cp4kKhg4",
      "title": "ലേലം തൂക്കിയത് SRH ! | IPL 2027 auction  | CSK | SRH | Mi",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "57K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ലേലം തൂക്കിയത് SRH ! | IPL 2027 auction  | CSK | SRH | Mi'. Watch the full breakdown on Final Third."
    },
    {
      "id": "kn1qtqWP4Gg",
      "title": "ഗംഭീർ ഇത് കാണുന്നുണ്ടോ?സിറാജും ഹിറ്റ്മാനും ഇവിടെയൊക്കെ തന്നെ കാണും! | Rohit Sharma | Muhammed Siraj",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "84K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഗംഭീർ ഇത് കാണുന്നുണ്ടോ?സിറാജും ഹിറ്റ്മാനും ഇവിടെയൊക്കെ തന്നെ കാണും! | Rohit Sharma | Muhammed Siraj'. Watch the full breakdown on Final Third."
    },
    {
      "id": "GwMubO27xjM",
      "title": "മുംബൈയും ചെന്നൈയും ഇതെന്ത് ഭാവിച്ചാണ്, പൊന്നും വില കൊയ്ത് ഞെട്ടിച്ചവർ! ipl mini auction 2027 |",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "58K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'മുംബൈയും ചെന്നൈയും ഇതെന്ത് ഭാവിച്ചാണ്, പൊന്നും വില കൊയ്ത് ഞെട്ടിച്ചവർ! ipl mini auction 2027 |'. Watch the full breakdown on Final Third."
    },
    {
      "id": "h4GhS316DSI",
      "title": "' ചതിച്ച് ' പോയവർക്കെതിരെ കടുത്ത നടപടികളിലേക്ക് BCCI | IPL | PSL",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "179K views",
      "summary": "Analysis and match debrief by Haris Nenmara on '' ചതിച്ച് ' പോയവർക്കെതിരെ കടുത്ത നടപടികളിലേക്ക് BCCI | IPL | PSL'. Watch the full breakdown on Final Third."
    },
    {
      "id": "rPG0aeVCHWk",
      "title": "CSK നോട്ടമിടുന്നത് ആരെയൊക്കെ ? IPL Mini Auction 2026 | CSK",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "60K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'CSK നോട്ടമിടുന്നത് ആരെയൊക്കെ ? IPL Mini Auction 2026 | CSK'. Watch the full breakdown on Final Third."
    },
    {
      "id": "x3g4c0G_n6Q",
      "title": "കോഹ്ലി ​ഗംഭീർ കലഹങ്ങൾക്ക് ഒരന്ത്യമില്ലേ ! virat kohli | gautam gambhir",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "119K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കോഹ്ലി ​ഗംഭീർ കലഹങ്ങൾക്ക് ഒരന്ത്യമില്ലേ ! virat kohli | gautam gambhir'. Watch the full breakdown on Final Third."
    },
    {
      "id": "8qp5ZM4QUmU",
      "title": "യമാൽ ഇല്ലെങ്കിൽ അഡയേമി ഉണ്ട് ! barcelona vs man city",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "1 week ago",
      "views": "56K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'യമാൽ ഇല്ലെങ്കിൽ അഡയേമി ഉണ്ട് ! barcelona vs man city'. Watch the full breakdown on Final Third."
    },
    {
      "id": "PJTOcTwgeD0",
      "title": "ഒറ്റ സീസൺ മതി.. എല്ലാം മാറി മറിയാൻ ! Sanju samson | Csk | IPL",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "46K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഒറ്റ സീസൺ മതി.. എല്ലാം മാറി മറിയാൻ ! Sanju samson | Csk | IPL'. Watch the full breakdown on Final Third."
    },
    {
      "id": "gm8fW6mnc3M",
      "title": "സനാന്‍റെ വേഗപ്പാച്ചിലുകള്‍, നിരാശ ബാക്കിയാക്കുന്ന ഗ്രീന്‍ | kerala blasters | Nebojša Kosović",
      "sport": "football",
      "playlistId": "kbfc-isl",
      "playlistTitle": "Kerala Blasters & Indian Football",
      "published": "2 weeks ago",
      "views": "77K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സനാന്‍റെ വേഗപ്പാച്ചിലുകള്‍, നിരാശ ബാക്കിയാക്കുന്ന ഗ്രീന്‍ | kerala blasters | Nebojša Kosović'. Watch the full breakdown on Final Third."
    },
    {
      "id": "ixyXIijk3Og",
      "title": "യമാൽ ഇല്ലെങ്കിൽ എന്താ, അഡയേമി ഉണ്ടല്ലോ ! Barcelona | Raphinha | Karim Adayemi",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "2 weeks ago",
      "views": "30K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'യമാൽ ഇല്ലെങ്കിൽ എന്താ, അഡയേമി ഉണ്ടല്ലോ ! Barcelona | Raphinha | Karim Adayemi'. Watch the full breakdown on Final Third."
    },
    {
      "id": "phN-nc4e_sY",
      "title": "വൈഭവിനെ ഇനി വെട്ടില്ല; സഞ്ജു ആ സ്ഥാനം മറന്നേക്കൂ ? | Sanju Samson",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "47K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'വൈഭവിനെ ഇനി വെട്ടില്ല; സഞ്ജു ആ സ്ഥാനം മറന്നേക്കൂ ? | Sanju Samson'. Watch the full breakdown on Final Third."
    },
    {
      "id": "rNEdJGokmqk",
      "title": "'കോഹ്ലിയുടെ കരിയര്‍ നശിപ്പിച്ചത് താനാണ്'; ഗംഭീറിനെതിരെ രൂക്ഷ വിമര്‍ശനം| Gautam Gambhir",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "87K views",
      "summary": "Analysis and match debrief by Haris Nenmara on ''കോഹ്ലിയുടെ കരിയര്‍ നശിപ്പിച്ചത് താനാണ്'; ഗംഭീറിനെതിരെ രൂക്ഷ വിമര്‍ശനം| Gautam Gambhir'. Watch the full breakdown on Final Third."
    },
    {
      "id": "6x7a7c2N8Ps",
      "title": "IPL ലേലത്തിന് 9 മലയാളി താരങ്ങൾ ; ഡിമാൻ്റ് ആർക്കൊക്കെ | IPL Mini Auction",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "61K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'IPL ലേലത്തിന് 9 മലയാളി താരങ്ങൾ ; ഡിമാൻ്റ് ആർക്കൊക്കെ | IPL Mini Auction'. Watch the full breakdown on Final Third."
    },
    {
      "id": "BOH4Erqh0J0",
      "title": "എൻട്രിക്ക് റയൽ വിടും ! കണ്ണു വച്ച് എസി മിലാൻ | January Transfer Window",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "2 weeks ago",
      "views": "59K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'എൻട്രിക്ക് റയൽ വിടും ! കണ്ണു വച്ച് എസി മിലാൻ | January Transfer Window'. Watch the full breakdown on Final Third."
    },
    {
      "id": "yDj-B5rEHhE",
      "title": "അത്‌ലറ്റിക്കോയെ പൊളിച്ചു.. യമാലിൻ്റെ പരിക്ക്  പണി തരുമോ | Barcelona | Lamine Yamal",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "2 weeks ago",
      "views": "36K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'അത്‌ലറ്റിക്കോയെ പൊളിച്ചു.. യമാലിൻ്റെ പരിക്ക്  പണി തരുമോ | Barcelona | Lamine Yamal'. Watch the full breakdown on Final Third."
    },
    {
      "id": "wz0AqOLazbc",
      "title": "അന്ന് ബാർസ വിടില്ലായിരുന്നു ! Neymar | Mbappe | Barcelona | PSG",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "2 weeks ago",
      "views": "58K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'അന്ന് ബാർസ വിടില്ലായിരുന്നു ! Neymar | Mbappe | Barcelona | PSG'. Watch the full breakdown on Final Third."
    },
    {
      "id": "FS7ljNCTwK0",
      "title": "യാന്‍സന്‍ IPL ഉപേക്ഷിച്ചതിന് പിന്നില്‍... പഞ്ചാബിന് എട്ടിന്‍റെ പണി ! Marco Jansen | punjab kings",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "26K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'യാന്‍സന്‍ IPL ഉപേക്ഷിച്ചതിന് പിന്നില്‍... പഞ്ചാബിന് എട്ടിന്‍റെ പണി ! Marco Jansen | punjab kings'. Watch the full breakdown on Final Third."
    },
    {
      "id": "oD5-eEGd-sE",
      "title": "സിറാജിനെ ഒഴിവാക്കിയ തീരുമാനം തന്നെയായിരുന്നു ശരിയെന്ന് ഗംഭീര്‍ ! Gautam Gambhir",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "74K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സിറാജിനെ ഒഴിവാക്കിയ തീരുമാനം തന്നെയായിരുന്നു ശരിയെന്ന് ഗംഭീര്‍ ! Gautam Gambhir'. Watch the full breakdown on Final Third."
    },
    {
      "id": "h8HwrvPWfc4",
      "title": "ഇനി ബാർസ വിട്ട് കൊടുക്കില്ല ,റയൽ കുറെ വിയർക്കും ! Barcelona | Real Madrid",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "2 weeks ago",
      "views": "45K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഇനി ബാർസ വിട്ട് കൊടുക്കില്ല ,റയൽ കുറെ വിയർക്കും ! Barcelona | Real Madrid'. Watch the full breakdown on Final Third."
    },
    {
      "id": "DrHcq0kgrsk",
      "title": "ആ ഹാന്‍റ് ബോള്‍ അത്ര നിഷ്കളങ്കമല്ല !  arsenal vs man city | var controversy",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "2 weeks ago",
      "views": "28K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ആ ഹാന്‍റ് ബോള്‍ അത്ര നിഷ്കളങ്കമല്ല !  arsenal vs man city | var controversy'. Watch the full breakdown on Final Third."
    },
    {
      "id": "OdSDspY2kxs",
      "title": "ഗംഭീറിൻ്റെ നാറിയ കളികൾ! Mohammed Siraj | Gautam Gambhir",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "12 days ago",
      "views": "52K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഗംഭീറിൻ്റെ നാറിയ കളികൾ! Mohammed Siraj | Gautam Gambhir'. Watch the full breakdown on Final Third."
    },
    {
      "id": "e7rWlADTKMY",
      "title": "ഹിറ്റ്മാൻ ബാക്ക്... മുംബൈ വരാർ !  | Rohit Sharma | IPL 2027 | Mumbai Indians",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "13 days ago",
      "views": "33K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഹിറ്റ്മാൻ ബാക്ക്... മുംബൈ വരാർ !  | Rohit Sharma | IPL 2027 | Mumbai Indians'. Watch the full breakdown on Final Third."
    },
    {
      "id": "QphyjeVUglk",
      "title": "സഞ്ജുവിനേ കഴിയൂ ! SMT യിൽ കേരളത്തിന്‍റെ പ്രതീക്ഷകള്‍ | Sanju Samson | Azharuddin",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "13 days ago",
      "views": "80K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സഞ്ജുവിനേ കഴിയൂ ! SMT യിൽ കേരളത്തിന്‍റെ പ്രതീക്ഷകള്‍ | Sanju Samson | Azharuddin'. Watch the full breakdown on Final Third."
    },
    {
      "id": "HFKwFhwE5Lw",
      "title": "സ്റ്റോക്സിനെ മുംബൈക്ക് വേണോ ? ഹോപ്പിൽ കണ്ണു വച്ച് വമ്പന്മാർ ? | IPL Mini Auction | Ben Stocks",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "99K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സ്റ്റോക്സിനെ മുംബൈക്ക് വേണോ ? ഹോപ്പിൽ കണ്ണു വച്ച് വമ്പന്മാർ ? | IPL Mini Auction | Ben Stocks'. Watch the full breakdown on Final Third."
    },
    {
      "id": "o2lmgFSzjow",
      "title": "മോറീന്യോ റയലിനെ ഒരു ടീമാക്കി മാറ്റി കഴിഞ്ഞിരിക്കുന്നു ! Real Madrid | Jude bellingham| Jose mourinho",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "2 weeks ago",
      "views": "68K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'മോറീന്യോ റയലിനെ ഒരു ടീമാക്കി മാറ്റി കഴിഞ്ഞിരിക്കുന്നു ! Real Madrid | Jude bellingham| Jose mourinho'. Watch the full breakdown on Final Third."
    },
    {
      "id": "A0XlQrEnDfQ",
      "title": "എതിരാളികളോട് സഹതാപം മാത്രം! | Vaibhav Sooryavanshi | INDIA Vs UAE",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "2 weeks ago",
      "views": "82K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'എതിരാളികളോട് സഹതാപം മാത്രം! | Vaibhav Sooryavanshi | INDIA Vs UAE'. Watch the full breakdown on Final Third."
    },
    {
      "id": "7Zst5OMHuV8",
      "title": "ഓവലിലെ സിറാജിനെ മറന്നോ ​ഗില്ലേ ! Mohammed siraj | shubman gill | india vs newzeland",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "Yesterday",
      "views": "20K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഓവലിലെ സിറാജിനെ മറന്നോ ​ഗില്ലേ ! Mohammed siraj | shubman gill | india vs newzeland'. Watch the full breakdown on Final Third."
    },
    {
      "id": "IkD84wql7mg",
      "title": "ഹർഷിത് ചോദിച്ച് വാങ്ങിയത് ! തിലകിന്റെ മെല്ലെപ്പോക്ക്; ഇന്ത്യ തോറ്റതെങ്ങനെ | india vs pakistan",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "Yesterday",
      "views": "15K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഹർഷിത് ചോദിച്ച് വാങ്ങിയത് ! തിലകിന്റെ മെല്ലെപ്പോക്ക്; ഇന്ത്യ തോറ്റതെങ്ങനെ | india vs pakistan'. Watch the full breakdown on Final Third."
    },
    {
      "id": "oMFCFPnjM3o",
      "title": "വീണ്ടും സെഞ്ച്വറി ! IPL ൽ  ഹെറ്റിയെ ആര് റാഞ്ചും ? | Shimron Hetmyer | IPL 2027 Auction",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "30K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'വീണ്ടും സെഞ്ച്വറി ! IPL ൽ  ഹെറ്റിയെ ആര് റാഞ്ചും ? | Shimron Hetmyer | IPL 2027 Auction'. Watch the full breakdown on Final Third."
    },
    {
      "id": "l7Nc7zQKfXI",
      "title": "കമ്മിൻസ് പ്രതി തന്നെ ! നാണം കെട്ട് ഓസ്ട്രേലിയൻ ക്രിക്കറ്റ് | sandpapergate | Pat Cummins",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "125K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കമ്മിൻസ് പ്രതി തന്നെ ! നാണം കെട്ട് ഓസ്ട്രേലിയൻ ക്രിക്കറ്റ് | sandpapergate | Pat Cummins'. Watch the full breakdown on Final Third."
    },
    {
      "id": "GGkuEa2MHLA",
      "title": "ടെസ്റ്റിലും സിറാജ് ഔട്ട് ! ഈ കണക്കുകള്‍ ഗംഭീറിനെ നോക്കി ചിരിക്കുന്നു | Mohammed Siraj | Gambhir",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "32K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ടെസ്റ്റിലും സിറാജ് ഔട്ട് ! ഈ കണക്കുകള്‍ ഗംഭീറിനെ നോക്കി ചിരിക്കുന്നു | Mohammed Siraj | Gambhir'. Watch the full breakdown on Final Third."
    },
    {
      "id": "uyWCdG03wAQ",
      "title": "ലേലത്തിൽ ഇനി വൻ നീക്കങ്ങൾ കാണാം ! | IPL 2027 auction| IPL released players | IPL retention list 2027",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "160K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ലേലത്തിൽ ഇനി വൻ നീക്കങ്ങൾ കാണാം ! | IPL 2027 auction| IPL released players | IPL retention list 2027'. Watch the full breakdown on Final Third."
    },
    {
      "id": "mitqLhKSzTs",
      "title": "ലേലത്തിൽ ഇനി വൻ നീക്കങ്ങൾ കാണാം ! | IPL 2027 auction| IPL released players | IPL retention list 2027",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "Just now",
      "views": "2.0K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ലേലത്തിൽ ഇനി വൻ നീക്കങ്ങൾ കാണാം ! | IPL 2027 auction| IPL released players | IPL retention list 2027'. Watch the full breakdown on Final Third."
    },
    {
      "id": "vyg3GqCRiZk",
      "title": "ധോണി ബാക്കിയാക്കുന്ന ഓർമകൾ  | MS Dhoni Retirement | Chennai Super Kings | Haris Nenmara",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "65K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ധോണി ബാക്കിയാക്കുന്ന ഓർമകൾ  | MS Dhoni Retirement | Chennai Super Kings | Haris Nenmara'. Watch the full breakdown on Final Third."
    },
    {
      "id": "hsuFCooQcdw",
      "title": "കുറച്ച് ഓവറായിരുന്നോ ? ഇന്ത്യന്‍ താരങ്ങള്‍ക്ക്  വിമര്‍ശനം | Under 19 asia cup",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "29K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കുറച്ച് ഓവറായിരുന്നോ ? ഇന്ത്യന്‍ താരങ്ങള്‍ക്ക്  വിമര്‍ശനം | Under 19 asia cup'. Watch the full breakdown on Final Third."
    },
    {
      "id": "XxYXQyeF1Wg",
      "title": "സിറാജും അര്‍ഷ്ദീപും ബാറ്റ് വീശി നേടിത്തന്ന പരമ്പര ! രോഹിതിന്‍റെ ഭാവിയെന്ത് ?| india vs new zealand",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "59K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സിറാജും അര്‍ഷ്ദീപും ബാറ്റ് വീശി നേടിത്തന്ന പരമ്പര ! രോഹിതിന്‍റെ ഭാവിയെന്ത് ?| india vs new zealand'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Ry_gUvUwHsI",
      "title": "ഇന്ത്യൻ ക്രിക്കറ്റിൽ പുതിയൊരു സെവാഗ് പിറവി കൊണ്ടിരിക്കുന്നു ! Aryavir sehwag",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "27K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഇന്ത്യൻ ക്രിക്കറ്റിൽ പുതിയൊരു സെവാഗ് പിറവി കൊണ്ടിരിക്കുന്നു ! Aryavir sehwag'. Watch the full breakdown on Final Third."
    },
    {
      "id": "OTuDlf5IaoE",
      "title": "പാകിസ്താന്‍റെ ഹുങ്കരിഞ്ഞ ഇന്ത്യന്‍ വീരഗാഥ ! India vs Pakistan | under 19 asia cup final",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "3 weeks ago",
      "views": "93K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'പാകിസ്താന്‍റെ ഹുങ്കരിഞ്ഞ ഇന്ത്യന്‍ വീരഗാഥ ! India vs Pakistan | under 19 asia cup final'. Watch the full breakdown on Final Third."
    },
    {
      "id": "x2hMKFxvVcs",
      "title": "യുണൈറ്റഡിന് നിക്കോയെ വേണം ! റയൽ തിരികെ കൊണ്ട് വരുമോ ? | Nico Paz | Manchester United | Real Madrid",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "3 weeks ago",
      "views": "48K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'യുണൈറ്റഡിന് നിക്കോയെ വേണം ! റയൽ തിരികെ കൊണ്ട് വരുമോ ? | Nico Paz | Manchester United | Real Madrid'. Watch the full breakdown on Final Third."
    },
    {
      "id": "CzWA_Hmr_iA",
      "title": "ലേലത്തിന് മുമ്പേ ചില വമ്പന്‍ കരുനീക്കങ്ങള്‍ ! ധോണിയുടെ ഭാവിയെന്താണ് ? ipl 2027 | IPL TRADE WINDOW",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "60K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ലേലത്തിന് മുമ്പേ ചില വമ്പന്‍ കരുനീക്കങ്ങള്‍ ! ധോണിയുടെ ഭാവിയെന്താണ് ? ipl 2027 | IPL TRADE WINDOW'. Watch the full breakdown on Final Third."
    },
    {
      "id": "mjrY335LDLs",
      "title": "സിറാജിനെ പിന്നെ എന്തിനാണ് ടീമിൽ എടുത്തത് ? | mohammed sira | IND vs NZ ODI",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "1 week ago",
      "views": "14K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സിറാജിനെ പിന്നെ എന്തിനാണ് ടീമിൽ എടുത്തത് ? | mohammed sira | IND vs NZ ODI'. Watch the full breakdown on Final Third."
    },
    {
      "id": "WruFQsNIFyQ",
      "title": "കോച്ചുമാരാണോ യുണൈറ്റഡിന്‍റെ പ്രശ്നം ?  Manchester United | Mauricio Pochettino | Michael Carrick",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "1 week ago",
      "views": "53K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'കോച്ചുമാരാണോ യുണൈറ്റഡിന്‍റെ പ്രശ്നം ?  Manchester United | Mauricio Pochettino | Michael Carrick'. Watch the full breakdown on Final Third."
    },
    {
      "id": "l_ceTk6Vg8Q",
      "title": "ഒരു സെന്‍റര്‍ ബാക്കിനെ വേണം; ബാഴ്സയുടെ വലിയ പ്ലാനുകള്‍ | FC Barcelona | january transfer window",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "1 week ago",
      "views": "58K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഒരു സെന്‍റര്‍ ബാക്കിനെ വേണം; ബാഴ്സയുടെ വലിയ പ്ലാനുകള്‍ | FC Barcelona | january transfer window'. Watch the full breakdown on Final Third."
    },
    {
      "id": "JDB6p8Uf1iI",
      "title": "ജനുവരിയിൽ റയൽ വിടുമോ എൻട്രിക്ക് ? | Endrick | Real Madrid | Arsenal | Roma",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "1 week ago",
      "views": "39K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ജനുവരിയിൽ റയൽ വിടുമോ എൻട്രിക്ക് ? | Endrick | Real Madrid | Arsenal | Roma'. Watch the full breakdown on Final Third."
    },
    {
      "id": "1IpbKk1HX4w",
      "title": "ബുംറ- അര്‍ഷ്ദീപ് ഡെഡ്‍ലി കോംബോ ! ഹര്‍ദികിന്‍റെ സ്വന്തം പഞ്ചാബ് | Hardik pandya |arshdeep singh",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "6 days ago",
      "views": "53K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ബുംറ- അര്‍ഷ്ദീപ് ഡെഡ്‍ലി കോംബോ ! ഹര്‍ദികിന്‍റെ സ്വന്തം പഞ്ചാബ് | Hardik pandya |arshdeep singh'. Watch the full breakdown on Final Third."
    },
    {
      "id": "gB1NKMyv5nc",
      "title": "17 ഫോർ ,  7 സിക്സ് ! ആര്യവീര്‍ സെവാഗിന്‍റെ മാസ് എന്‍ട്രി ! | Aryavir Sehwag",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "1 week ago",
      "views": "75K views",
      "summary": "Analysis and match debrief by Haris Nenmara on '17 ഫോർ ,  7 സിക്സ് ! ആര്യവീര്‍ സെവാഗിന്‍റെ മാസ് എന്‍ട്രി ! | Aryavir Sehwag'. Watch the full breakdown on Final Third."
    },
    {
      "id": "EF6mVc8-K08",
      "title": "ഗണ്ണേഴ്സിനോട് കണക്ക് തീര്‍ക്കുമോ റയല്‍? Real madrid | jose mourinho",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "6 days ago",
      "views": "77K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഗണ്ണേഴ്സിനോട് കണക്ക് തീര്‍ക്കുമോ റയല്‍? Real madrid | jose mourinho'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Yb8KSc7RVDE",
      "title": "ചെന്നൈയ്ക്കും മുംബൈക്കും വലിയ പ്ലാനുകൾ | IPL | IPL trade window | Hardik Pandya | IPL mini auction",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "6 days ago",
      "views": "112K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ചെന്നൈയ്ക്കും മുംബൈക്കും വലിയ പ്ലാനുകൾ | IPL | IPL trade window | Hardik Pandya | IPL mini auction'. Watch the full breakdown on Final Third."
    },
    {
      "id": "lNCeUwY0gC8",
      "title": "ഡിയോങ്ങിൻ്റെ വരവിൽ മാറിയ കളി; പെഡ്രി എന്ന എഞ്ചിന്‍! Barcelona vs Atletico madrid",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "5 days ago",
      "views": "49K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഡിയോങ്ങിൻ്റെ വരവിൽ മാറിയ കളി; പെഡ്രി എന്ന എഞ്ചിന്‍! Barcelona vs Atletico madrid'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Kv8iQzoqvlg",
      "title": "അയാളെ പ്രൊവോക്ക് ചെയ്യാൻ പോകരുതായിരുന്നു ! Cristiano Ronaldo | Haris Nenmara",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "7 days ago",
      "views": "46K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'അയാളെ പ്രൊവോക്ക് ചെയ്യാൻ പോകരുതായിരുന്നു ! Cristiano Ronaldo | Haris Nenmara'. Watch the full breakdown on Final Third."
    },
    {
      "id": "O4ba8xFoy_M",
      "title": "CR7... അതൊരു വികാരമായിരുന്നു ! | Cristiano Ronaldo Retirement | Cr7",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "8 days ago",
      "views": "75K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'CR7... അതൊരു വികാരമായിരുന്നു ! | Cristiano Ronaldo Retirement | Cr7'. Watch the full breakdown on Final Third."
    },
    {
      "id": "zxoU4rDUdOo",
      "title": "മാറ്റമൊന്നുമില്ലാതെ വിനി ! ഫെഡെയുടെ റോക്കറ്റുകള്‍, ജൂഡ് മാജിക് | Real Madrid | Federico Valverde",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "8 days ago",
      "views": "42K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'മാറ്റമൊന്നുമില്ലാതെ വിനി ! ഫെഡെയുടെ റോക്കറ്റുകള്‍, ജൂഡ് മാജിക് | Real Madrid | Federico Valverde'. Watch the full breakdown on Final Third."
    },
    {
      "id": "Yr2rpr2YPrA",
      "title": "ആ പറക്കും ക്യാച്ച് ! പിന്നെ വെടിക്കെട്ട്, കോഹ്‌ലി ഷോ തുടരുന്നു! | India vs New Zealand | Virat Kohli",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "9 days ago",
      "views": "44K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ആ പറക്കും ക്യാച്ച് ! പിന്നെ വെടിക്കെട്ട്, കോഹ്‌ലി ഷോ തുടരുന്നു! | India vs New Zealand | Virat Kohli'. Watch the full breakdown on Final Third."
    },
    {
      "id": "dMeN-hNlpXw",
      "title": "ഹർദിക് പോകും... അർഷ്ദീപ് or ജയ്സ്വാൾ, ആര് വരും ? Hardik Pandya | Mumbai Indians",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "9 days ago",
      "views": "49K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഹർദിക് പോകും... അർഷ്ദീപ് or ജയ്സ്വാൾ, ആര് വരും ? Hardik Pandya | Mumbai Indians'. Watch the full breakdown on Final Third."
    },
    {
      "id": "8-Ve7FQQFLY",
      "title": "ഫ്ലിക്കിന്‍റെ പിള്ളേര്‍ ഇവിടെയൊക്കെ തന്നെ കാണും ! Barcelona vs aston villa | Lamine yamal | Raphinha",
      "sport": "football",
      "playlistId": "PLGWXiMbN17ik",
      "playlistTitle": "Barcelona",
      "published": "9 days ago",
      "views": "31K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഫ്ലിക്കിന്‍റെ പിള്ളേര്‍ ഇവിടെയൊക്കെ തന്നെ കാണും ! Barcelona vs aston villa | Lamine yamal | Raphinha'. Watch the full breakdown on Final Third."
    },
    {
      "id": "yvK_AZ7oYs4",
      "title": "91 ന്  7 ;  ആ കുഴിമാടത്തിൽ നിന്ന് മാക്സ് വെൽ നടത്തിയ കംബാക്ക് ! |  Glenn Maxwell 201 vs Afghanistan",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "10 days ago",
      "views": "23K views",
      "summary": "Analysis and match debrief by Haris Nenmara on '91 ന്  7 ;  ആ കുഴിമാടത്തിൽ നിന്ന് മാക്സ് വെൽ നടത്തിയ കംബാക്ക് ! |  Glenn Maxwell 201 vs Afghanistan'. Watch the full breakdown on Final Third."
    },
    {
      "id": "CjgogCPPqzo",
      "title": "സീറോ ഷോട്ട് ഓൺ ടാർഗറ്റ് ! ആർട്ടേറ്റ ലിവർപൂളിനെ തീർത്തത് എങ്ങനെ ?| Arsenal vs Liverpool",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "11 days ago",
      "views": "23K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'സീറോ ഷോട്ട് ഓൺ ടാർഗറ്റ് ! ആർട്ടേറ്റ ലിവർപൂളിനെ തീർത്തത് എങ്ങനെ ?| Arsenal vs Liverpool'. Watch the full breakdown on Final Third."
    },
    {
      "id": "bv_PCaAJy-8",
      "title": "ഡിയോമന്‍റെയുടെ റോക്കറ്റുകള്‍ ! വിനി മടങ്ങി വന്നാല്‍ ഹോസേ എന്ത് ചെയ്യും ? Real Madrid | Yan Diomandé",
      "sport": "football",
      "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
      "playlistTitle": "Real Madrid",
      "published": "11 days ago",
      "views": "63K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഡിയോമന്‍റെയുടെ റോക്കറ്റുകള്‍ ! വിനി മടങ്ങി വന്നാല്‍ ഹോസേ എന്ത് ചെയ്യും ? Real Madrid | Yan Diomandé'. Watch the full breakdown on Final Third."
    },
    {
      "id": "In9vwjZ6sVQ",
      "title": "രോഹിത് വീണ്ടും മുംബൈ നായകനാവും ! Rohit Sharma | Mumbai Indians",
      "sport": "cricket",
      "playlistId": "indian-cricket",
      "playlistTitle": "Indian Cricket Team",
      "published": "12 days ago",
      "views": "30K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'രോഹിത് വീണ്ടും മുംബൈ നായകനാവും ! Rohit Sharma | Mumbai Indians'. Watch the full breakdown on Final Third."
    },
    {
      "id": "2SZTXVLPFow",
      "title": "ഡിക്റ്റേറ്റര്‍ എംബാപ്പെ; ഒടുക്കം കളി കാര്യമായി ! എന്താണ് ചൈനയുമായുള്ള പ്രശ്നം? kylian mbappé | China",
      "sport": "football",
      "playlistId": "european-football",
      "playlistTitle": "European & World Football",
      "published": "13 days ago",
      "views": "65K views",
      "summary": "Analysis and match debrief by Haris Nenmara on 'ഡിക്റ്റേറ്റര്‍ എംബാപ്പെ; ഒടുക്കം കളി കാര്യമായി ! എന്താണ് ചൈനയുമായുള്ള പ്രശ്നം? kylian mbappé | China'. Watch the full breakdown on Final Third."
    },
  {
    "id": "iFR_UmQZPlU",
    "title": "ഇഷാൻ കൂടെ വന്നാൽ സഞ്ജു എന്ത് ചെയ്യും ?  | Sanju Samson | Abhishek Sharma | Vaibhav Suryavanshi",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "2 weeks ago",
    "views": "40K views",
    "summary": "ഇഷാൻ കൂടെ വന്നാൽ സഞ്ജു എന്ത് ചെയ്യും ?  | Sanju Samson | Abhishek Sharma | Vaibhav Suryavanshi"
  },
  {
    "id": "l4FYlIW3rgA",
    "title": "ക്രിസ്റ്റ്യാനോ ലോക ഫുട്ബോളില്‍ അത്ഭുതങ്ങള്‍ കാണിച്ച വര്‍ഷം | Cristiano Ronaldo 2008 | ballon d or",
    "sport": "football",
    "playlistId": "european-football",
    "playlistTitle": "European & World Football",
    "published": "2 weeks ago",
    "views": "60K views",
    "summary": "ക്രിസ്റ്റ്യാനോ ലോക ഫുട്ബോളില്‍ അത്ഭുതങ്ങള്‍ കാണിച്ച വര്‍ഷം | Cristiano Ronaldo 2008 | ballon d or"
  },
  {
    "id": "qDn--g-xzQY",
    "title": "ബ്രൂട്ടൽ; അഭിഷേകും വൈഭവവും ചേർന്ന് കിവികളെ കുഴിച്ച് മൂടി | Abhishek Sharma | Vaibhav Suryavanshi",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "2 weeks ago",
    "views": "301K views",
    "summary": "ബ്രൂട്ടൽ; അഭിഷേകും വൈഭവവും ചേർന്ന് കിവികളെ കുഴിച്ച് മൂടി | Abhishek Sharma | Vaibhav Suryavanshi"
  },
  {
    "id": "FwEB_fqyE-0",
    "title": "യമാലിനിയും കാത്തിരിക്കണം... ഹാരികെയിന്‍ അര്‍ഹിച്ച പുരസ്കാരം | ballon d'or 2026 | harry kane",
    "sport": "football",
    "playlistId": "european-football",
    "playlistTitle": "European & World Football",
    "published": "2 weeks ago",
    "views": "42K views",
    "summary": "യമാലിനിയും കാത്തിരിക്കണം... ഹാരികെയിന്‍ അര്‍ഹിച്ച പുരസ്കാരം | ballon d'or 2026 | harry kane"
  },
  {
    "id": "MT7IaTzzwY4",
    "title": "ക്യാമ്പ് നൗവിന് തീയിട്ട് ഹോസേ... ദാ ഈ റയലിനെ ഇനി പേടിച്ചോ ! Real Madrid vs Barcelona | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 weeks ago",
    "views": "129K views",
    "summary": "ക്യാമ്പ് നൗവിന് തീയിട്ട് ഹോസേ... ദാ ഈ റയലിനെ ഇനി പേടിച്ചോ ! Real Madrid vs Barcelona | Haris Nenmara"
  },
  {
    "id": "F1X3eE_CBKU",
    "title": "ഇതൊക്കെയാണ് കം ബാക്ക് ! നമൻ ധീർ പ്രതീക്ഷയാണ് | Tilak Varma | NamanDhir",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "2 weeks ago",
    "views": "57K views",
    "summary": "ഇതൊക്കെയാണ് കം ബാക്ക് ! നമൻ ധീർ പ്രതീക്ഷയാണ് | Tilak Varma | NamanDhir"
  },
  {
    "id": "RDpM-6xLCao",
    "title": "ബാഴ്സയെ വീഴ്ത്താന്‍ കെല്‍പ്പുണ്ടോ റയലിന് ? Real madrid vs Barcelona | El clasico",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 weeks ago",
    "views": "56K views",
    "summary": "ബാഴ്സയെ വീഴ്ത്താന്‍ കെല്‍പ്പുണ്ടോ റയലിന് ? Real madrid vs Barcelona | El clasico"
  },
  {
    "id": "I-40yws8G-E",
    "title": "സഞ്ജുവിൻ്റെ മറുപടികൾ കൊള്ളുന്നത് ആർക്കാണ് ? Sanju Samson | Ind Vs Nz",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "3 weeks ago",
    "views": "85K views",
    "summary": "സഞ്ജുവിൻ്റെ മറുപടികൾ കൊള്ളുന്നത് ആർക്കാണ് ? Sanju Samson | Ind Vs Nz"
  },
  {
    "id": "KTyRzUt3700",
    "title": "400 ചേസ് ചെയ്ത ലങ്ക ! ഇംഗ്ലണ്ടിനെ കൊന്നു കൊലവിളിച്ചു ! | srilanka vs england",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "3 weeks ago",
    "views": "32K views",
    "summary": "400 ചേസ് ചെയ്ത ലങ്ക ! ഇംഗ്ലണ്ടിനെ കൊന്നു കൊലവിളിച്ചു ! | srilanka vs england"
  },
  {
    "id": "Xq1PtXOrVRc",
    "title": "സഞ്ജുവിൻ്റെ പ്രതികാര കഥ തുടരുന്നു ! Sanju Samson",
    "sport": "cricket",
    "playlistId": "cricket-insights",
    "playlistTitle": "Cricket Stories & Analysis",
    "published": "3 weeks ago",
    "views": "175K views",
    "summary": "സഞ്ജുവിൻ്റെ പ്രതികാര കഥ തുടരുന്നു ! Sanju Samson"
  },
  {
    "id": "XMR4quSxjHw",
    "title": "ബാഴ്സക്ക് അത്ര എളുപ്പമാകില്ല കാര്യങ്ങള്‍ ! Real Madrid vs RB Leipzig",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 weeks ago",
    "views": "42K views",
    "summary": "ബാഴ്സക്ക് അത്ര എളുപ്പമാകില്ല കാര്യങ്ങള്‍ ! Real Madrid vs RB Leipzig"
  },
  {
    "id": "Opttw3MUj68",
    "title": "ഭുവി വന്നു; ഷമി വരില്ലേ ? Mohammed Shami ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 weeks ago",
    "views": "14K views",
    "summary": "ഭുവി വന്നു; ഷമി വരില്ലേ ? Mohammed Shami "
  },
  {
    "id": "4LGjduzWzFg",
    "title": "PSG യെ വീഴ്ത്താൻ ആരുണ്ട് ഇവിടെ ? | Barcelona vs Psg | Lamine Yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 weeks ago",
    "views": "55K views",
    "summary": "PSG യെ വീഴ്ത്താൻ ആരുണ്ട് ഇവിടെ ? | Barcelona vs Psg | Lamine Yamal"
  },
  {
    "id": "ZoU-SU80SLM",
    "title": "ബാഴ്സയെ ആര് പിടിച്ച് കെട്ടും ? Barcelona | Lamine Yamal | Rodri | Hansi Flick",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 weeks ago",
    "views": "42K views",
    "summary": "ബാഴ്സയെ ആര് പിടിച്ച് കെട്ടും ? Barcelona | Lamine Yamal | Rodri | Hansi Flick"
  },
  {
    "id": "znjseVIMsE0",
    "title": "ഭുവിയും ബുംറയും ചേർന്നാൽ ! Bhuvneshwar Kumar | Jasprit Bumrah",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 weeks ago",
    "views": "21K views",
    "summary": "ഭുവിയും ബുംറയും ചേർന്നാൽ ! Bhuvneshwar Kumar | Jasprit Bumrah"
  },
  {
    "id": "3-k7z6FqTX0",
    "title": "ഭുവി വരുന്നു ! ബുംറ ഇല്ലെങ്കിൽ ഇന്ത്യ ഇല്ലേ ? Sanju Samson | Jasprit Bumrah |Ind Vs Wi ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 weeks ago",
    "views": "111K views",
    "summary": "ഭുവി വരുന്നു ! ബുംറ ഇല്ലെങ്കിൽ ഇന്ത്യ ഇല്ലേ ? Sanju Samson | Jasprit Bumrah |Ind Vs Wi "
  },
  {
    "id": "9q0iwA1bpkI",
    "title": "റോമയെ എരിച്ചു ! പഠിക്കാൻ ഇനിയുമേറെ | Real Madrid Vs Roma",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 weeks ago",
    "views": "58K views",
    "summary": "റോമയെ എരിച്ചു ! പഠിക്കാൻ ഇനിയുമേറെ | Real Madrid Vs Roma"
  },
  {
    "id": "RtpY-aKasEg",
    "title": "ആളറിഞ്ഞു കളിക്കടാ ! barcelona vs galatasaray | lamine yamal | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 weeks ago",
    "views": "73K views",
    "summary": "ആളറിഞ്ഞു കളിക്കടാ ! barcelona vs galatasaray | lamine yamal | Haris Nenmara"
  },
  {
    "id": "JXSoLLEfJ7w",
    "title": "ഇന്ന് വൈഭവ് ഇറങ്ങുമോ ? Sanju Samson | Vaibhav Suryavanshi",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "3 weeks ago",
    "views": "24K views",
    "summary": "ഇന്ന് വൈഭവ് ഇറങ്ങുമോ ? Sanju Samson | Vaibhav Suryavanshi"
  },
  {
    "id": "l1q1MQZSe_0",
    "title": "'സനാന് ഫിറ്റ്നസില്ല... മോമോയുടെ  മെന്‍റാലിറ്റി'; ആഷ്‍ലിയുടെ തുറന്ന് പറച്ചിലുകള്‍ | Kerala blasters",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "55K views",
    "summary": "'സനാന് ഫിറ്റ്നസില്ല... മോമോയുടെ  മെന്‍റാലിറ്റി'; ആഷ്‍ലിയുടെ തുറന്ന് പറച്ചിലുകള്‍ | Kerala blasters"
  },
  {
    "id": "jmz4qX0JtZw",
    "title": "ഡോക്കുവും ആന്‍റേഴ്സണും നിറയുന്നു; ചെര്‍ക്കിയുടെ കോള്‍ഡ് സെലിബ്രേഷന് ! |Liverpool vs Manchester City",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "26K views",
    "summary": "ഡോക്കുവും ആന്‍റേഴ്സണും നിറയുന്നു; ചെര്‍ക്കിയുടെ കോള്‍ഡ് സെലിബ്രേഷന് ! |Liverpool vs Manchester City"
  },
  {
    "id": "vyVoYVT1CL8",
    "title": "ഇമ്മാതിരി കണ്ടമൊരുക്കിയാല്‍ എങ്ങനെ കളിക്കും ? ഒരുങ്ങാന്‍ സമയം ഇനിയും വേണം | Kerala Blasters",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "45K views",
    "summary": "ഇമ്മാതിരി കണ്ടമൊരുക്കിയാല്‍ എങ്ങനെ കളിക്കും ? ഒരുങ്ങാന്‍ സമയം ഇനിയും വേണം | Kerala Blasters"
  },
  {
    "id": "ySpbZe77Jgs",
    "title": "ഫാലു ബാക്ക് ; ബ്ലാസ്റ്റേഴ്സ് ബാക്ക് ലൈൻ സുശക്തം | Fallou ndiaye| Kerala Blasters ",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "35K views",
    "summary": "ഫാലു ബാക്ക് ; ബ്ലാസ്റ്റേഴ്സ് ബാക്ക് ലൈൻ സുശക്തം | Fallou ndiaye| Kerala Blasters "
  },
  {
    "id": "YENti8vmUuw",
    "title": "സഞ്ജു ബാക്ക് ; ഗംഭീർ ഇപ്പോൾ പിച്ചിനെ പഴി പറയുന്നു | Gautam Gambhir | Sanju samson ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 weeks ago",
    "views": "71K views",
    "summary": "സഞ്ജു ബാക്ക് ; ഗംഭീർ ഇപ്പോൾ പിച്ചിനെ പഴി പറയുന്നു | Gautam Gambhir | Sanju samson "
  },
  {
    "id": "cOYjZ39qHAU",
    "title": "അറ്റാക്കിൽ യാൻസൺ ; കോട്ട കാക്കാൻ ബോൾട്ടൻ | Kerala Blasters | Momo yansane | James Bolton ",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "60K views",
    "summary": "അറ്റാക്കിൽ യാൻസൺ ; കോട്ട കാക്കാൻ ബോൾട്ടൻ | Kerala Blasters | Momo yansane | James Bolton "
  },
  {
    "id": "Ustsj3NHM4Y",
    "title": "ബ്ലാസ്റ്റേഴ്സ് മധ്യനിര ഇനി കൊസോവിച്ച് ഭരിക്കും | Kerala Blasters | Nebojša Kosović",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "87K views",
    "summary": "ബ്ലാസ്റ്റേഴ്സ് മധ്യനിര ഇനി കൊസോവിച്ച് ഭരിക്കും | Kerala Blasters | Nebojša Kosović"
  },
  {
    "id": "rNiXi4pW9nM",
    "title": "ഇങ്ങനെ ഒരിതിഹാസം ഇനി പിറക്കുമോ ? Lionel Messi | Haris Nenmara ",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 weeks ago",
    "views": "66K views",
    "summary": "ഇങ്ങനെ ഒരിതിഹാസം ഇനി പിറക്കുമോ ? Lionel Messi | Haris Nenmara "
  },
  {
    "id": "RUtA9Qe6XMk",
    "title": "സനാന്‍ പ്രതീക്ഷയാണ്...ഖാലിദ് ജമീല്‍ പഠിച്ച പാഠങ്ങള്‍ | indian football | Muhammed Sanan",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 weeks ago",
    "views": "41K views",
    "summary": "സനാന്‍ പ്രതീക്ഷയാണ്...ഖാലിദ് ജമീല്‍ പഠിച്ച പാഠങ്ങള്‍ | indian football | Muhammed Sanan"
  },
  {
    "id": "ZuU9k-lVTzE",
    "title": "ആസ്റ്റൺ വില്ലയിൽ നിന്ന് കളി പഠിച്ച ഗ്രീൻ;കൊമ്പന്മാരുടെ പുതിയ സൈനിംഗുകൾ| Kerala Blasters New signings",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "111k views",
    "summary": "ആസ്റ്റൺ വില്ലയിൽ നിന്ന് കളി പഠിച്ച ഗ്രീൻ;കൊമ്പന്മാരുടെ പുതിയ സൈനിംഗുകൾ| Kerala Blasters New signings"
  },
  {
    "id": "DkmNr3Smrbo",
    "title": "പാകിസ്താൻ്റെ ഷോയ്ക്ക് മാത്രം ഒരു കുറവുമില്ല; വൈഭവിനെ തൊട്ടിലാട്ടിയ സായിം | India vs Pakistan ",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "53k views",
    "summary": "പാകിസ്താൻ്റെ ഷോയ്ക്ക് മാത്രം ഒരു കുറവുമില്ല; വൈഭവിനെ തൊട്ടിലാട്ടിയ സായിം | India vs Pakistan "
  },
  {
    "id": "nkrOAcxX3p0",
    "title": "സഹലിൻ്റെ നട്മഗ് ; വില്യംസിൻ്റെ വേഗപ്പാച്ചിലുകൾ; ഇതാ മാറ്റത്തിൻ്റെ കൊടുങ്കാറ്റ് | | India vs Brazil |",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "133k views",
    "summary": "സഹലിൻ്റെ നട്മഗ് ; വില്യംസിൻ്റെ വേഗപ്പാച്ചിലുകൾ; ഇതാ മാറ്റത്തിൻ്റെ കൊടുങ്കാറ്റ് | | India vs Brazil |"
  },
  {
    "id": "D_ZzN7VbxMA",
    "title": "എന്താണീ നെഗ്രേറ കേസ്? റഫറിക്ക് പണം കൊടുത്തോ ബാർസ?  പുതിയ തെളിവുമായി റയല്‍| Barcelona | Negreira case",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 wk ago",
    "views": "19k views",
    "summary": "എന്താണീ നെഗ്രേറ കേസ്? റഫറിക്ക് പണം കൊടുത്തോ ബാർസ?  പുതിയ തെളിവുമായി റയല്‍| Barcelona | Negreira case"
  },
  {
    "id": "timQrwygA-U",
    "title": "ആരെയൊക്കെ വാങ്ങും ? പുതിയ ബ്ലാസ്റ്റേഴ്സ് നല്‍കുന്ന പ്രതീക്ഷകള്‍ | Kerala Blasters | Al fursan group",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "121k views",
    "summary": "ആരെയൊക്കെ വാങ്ങും ? പുതിയ ബ്ലാസ്റ്റേഴ്സ് നല്‍കുന്ന പ്രതീക്ഷകള്‍ | Kerala Blasters | Al fursan group"
  },
  {
    "id": "mVR_mRYU2YE",
    "title": "കോച്ചോ  റോണോയോ; ആരാണ് ശരി? | Cristiano Ronaldo | Ronaldo Walkout | CR7",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "2 wk ago",
    "views": "108k views",
    "summary": "കോച്ചോ  റോണോയോ; ആരാണ് ശരി? | Cristiano Ronaldo | Ronaldo Walkout | CR7"
  },
  {
    "id": "DiZdqTHFcSQ",
    "title": "ഈ കളി വിദേശ മണ്ണിലും കണ്ടാൽ മതി !| Shubman Gill |  Rohit Sharma IND VS WI |",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 wk ago",
    "views": "59k views",
    "summary": "ഈ കളി വിദേശ മണ്ണിലും കണ്ടാൽ മതി !| Shubman Gill |  Rohit Sharma IND VS WI |"
  },
  {
    "id": "yAwrNdTy_jI",
    "title": "കോഹ്‌ലി ഇവിടെയൊക്കെ തന്നെ കാണും | Virat  Kohli | ind vs Wi",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 wk ago",
    "views": "10K views",
    "summary": "കോഹ്‌ലി ഇവിടെയൊക്കെ തന്നെ കാണും | Virat  Kohli | ind vs Wi"
  },
  {
    "id": "7GVHR6QA-K4",
    "title": "സിറ്റിയുടെ കപ്പൊക്കെ പോകുമോ ? Man City | EPL ",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 wk ago",
    "views": "10K views",
    "summary": "സിറ്റിയുടെ കപ്പൊക്കെ പോകുമോ ? Man City | EPL "
  },
  {
    "id": "IZUaSMWn7qA",
    "title": "ആഷിഖ് കളം നിറഞ്ഞ പോര്; പനാമയെ വിറപ്പിച്ച ഇന്ത്യന്‍ വീരഗാഥ ! | india vs panama | Ryan Williams",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 wk ago",
    "views": "10K views",
    "summary": "ആഷിഖ് കളം നിറഞ്ഞ പോര്; പനാമയെ വിറപ്പിച്ച ഇന്ത്യന്‍ വീരഗാഥ ! | india vs panama | Ryan Williams"
  },
  {
    "id": "s0-YkM7wbYo",
    "title": "'സഞ്ജുവിനോട് ഞാനത് തുറന്ന് പറഞ്ഞു '; ഗംഭീറിൻ്റെ വെളിപ്പെടുത്തൽ | Sanju Samson | Gautam Gambhir ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 wk ago",
    "views": "10K views",
    "summary": "'സഞ്ജുവിനോട് ഞാനത് തുറന്ന് പറഞ്ഞു '; ഗംഭീറിൻ്റെ വെളിപ്പെടുത്തൽ | Sanju Samson | Gautam Gambhir "
  },
  {
    "id": "PtEA9Ya7fVE",
    "title": "മോറീന്യോയെ കൊണ്ട് കൂട്ടിയാൽ കൂടില്ലേ? Real Madrid | José Mourinho | kylian mbappé | Vini Jr",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "4 wk ago",
    "views": "10K views",
    "summary": "മോറീന്യോയെ കൊണ്ട് കൂട്ടിയാൽ കൂടില്ലേ? Real Madrid | José Mourinho | kylian mbappé | Vini Jr"
  },
  {
    "id": "td_-d4XGhM0",
    "title": "ക്രിക്കറ്റിലും സമുറായി വിപ്ലവം?  ഇന്ത്യയെ വിറപ്പിച്ചു, കയ്യടിച്ച് അയ്യര്‍ | India Vs Japan",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "4 wk ago",
    "views": "10K views",
    "summary": "ക്രിക്കറ്റിലും സമുറായി വിപ്ലവം?  ഇന്ത്യയെ വിറപ്പിച്ചു, കയ്യടിച്ച് അയ്യര്‍ | India Vs Japan"
  },
  {
    "id": "jPVjXRGkpVg",
    "title": "സഞ്ജുവിന്‍റെ സ്ഥിരം വിമര്‍ശകനായ സഹീര്‍ ! Zaheer khan | csk | MS Dhoni | sanju samson",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 wk ago",
    "views": "10K views",
    "summary": "സഞ്ജുവിന്‍റെ സ്ഥിരം വിമര്‍ശകനായ സഹീര്‍ ! Zaheer khan | csk | MS Dhoni | sanju samson"
  },
  {
    "id": "Fy_hu6RvvHc",
    "title": "മെസ്സിയുടെ ആ വലിയ റെക്കോർഡ് മറികടക്കുമോ റഫീന്യ ? | Raphinha |  Barcelona ",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മെസ്സിയുടെ ആ വലിയ റെക്കോർഡ് മറികടക്കുമോ റഫീന്യ ? | Raphinha |  Barcelona "
  },
  {
    "id": "9-r2mESOwwo",
    "title": "മിഡിലെ പ്രശ്നം പരിഹരിക്കാതെ റയല്‍ രക്ഷപ്പെടില്ല | real madrid vs atlético madrid",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മിഡിലെ പ്രശ്നം പരിഹരിക്കാതെ റയല്‍ രക്ഷപ്പെടില്ല | real madrid vs atlético madrid"
  },
  {
    "id": "Hz8sSv--5S8",
    "title": "വൈഭവ് കാത്തിരിക്കണം | Sanju Samson | Abhishek Sharma | IND vs AFG T20 |",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "വൈഭവ് കാത്തിരിക്കണം | Sanju Samson | Abhishek Sharma | IND vs AFG T20 |"
  },
  {
    "id": "QXb_Y1Vn1ts",
    "title": "സഞ്ജുവിനെ ഇനി വെട്ടില്ല; ഇത് ഗംഭീറിന്‍റെ ഉറപ്പ് | Sanju samson | Gautam Gambhir",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജുവിനെ ഇനി വെട്ടില്ല; ഇത് ഗംഭീറിന്‍റെ ഉറപ്പ് | Sanju samson | Gautam Gambhir"
  },
  {
    "id": "D49phhFYCi0",
    "title": "എൽ ക്ലാസിക്കോക്ക്  വേണ്ടി കാത്തിരിക്കുന്നു ! | Barcelona | Raphinha | karim adeyemi | Lamine yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "എൽ ക്ലാസിക്കോക്ക്  വേണ്ടി കാത്തിരിക്കുന്നു ! | Barcelona | Raphinha | karim adeyemi | Lamine yamal"
  },
  {
    "id": "p83exBjNMnc",
    "title": "വൈഭവിനോട് മത്സരമുണ്ടെന്ന് സഞ്ജു| Sanju Samson | Vaibhav Sooryavanshi",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "വൈഭവിനോട് മത്സരമുണ്ടെന്ന് സഞ്ജു| Sanju Samson | Vaibhav Sooryavanshi"
  },
  {
    "id": "GsedMQgKbaE",
    "title": "സഞ്ജുവിനെ വെട്ടാന്‍ കാത്തിരിക്കുന്നവരോട്.. | Sanju Samson | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജുവിനെ വെട്ടാന്‍ കാത്തിരിക്കുന്നവരോട്.. | Sanju Samson | Haris Nenmara"
  },
  {
    "id": "Ke68-mKP2Qk",
    "title": "സഞ്ജുവിന് കൈഫിൻ്റെ  വിമർശനം! Sanju Samson | Vaibhav Suryavanshi ",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജുവിന് കൈഫിൻ്റെ  വിമർശനം! Sanju Samson | Vaibhav Suryavanshi "
  },
  {
    "id": "eSMqm8qT_4w",
    "title": "പത്ത് പേരായ സിറ്റിയോട് യുണൈറ്റഡ് എങ്ങനെ തോറ്റു ? manchester united vs manchester city",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "പത്ത് പേരായ സിറ്റിയോട് യുണൈറ്റഡ് എങ്ങനെ തോറ്റു ? manchester united vs manchester city"
  },
  {
    "id": "SBZaql7Hsp4",
    "title": "സച്ചിനെ എന്ന് കടക്കും റൂട്ട് ? | Joe Root | Sachin Tendulkar  | England",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സച്ചിനെ എന്ന് കടക്കും റൂട്ട് ? | Joe Root | Sachin Tendulkar  | England"
  },
  {
    "id": "HBt7ZL_oYz0",
    "title": "ജയിച്ചു... പക്ഷേ മോറീന്യോ ഹാപ്പിയല്ല | Real Madrid | Arda Güler",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ജയിച്ചു... പക്ഷേ മോറീന്യോ ഹാപ്പിയല്ല | Real Madrid | Arda Güler"
  },
  {
    "id": "4_3qdMX3Bt4",
    "title": "സഞ്ജുവിനെ നിർബന്ധമായും കളിപ്പിക്കണം എന്ന് മുൻ ഇന്ത്യൻ താരങ്ങൾ | Sanju Samson | India vs Afghanistan",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജുവിനെ നിർബന്ധമായും കളിപ്പിക്കണം എന്ന് മുൻ ഇന്ത്യൻ താരങ്ങൾ | Sanju Samson | India vs Afghanistan"
  },
  {
    "id": "mQk4-hrx6Zo",
    "title": "ഉറങ്ങിക്കിടക്കുമ്പോള്‍ ടീമിലേക്ക് വിളി വന്നു; പിന്നെയൊക്കെ ചരിത്രം ! |  Razaullah",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ഉറങ്ങിക്കിടക്കുമ്പോള്‍ ടീമിലേക്ക് വിളി വന്നു; പിന്നെയൊക്കെ ചരിത്രം ! |  Razaullah"
  },
  {
    "id": "ZV7IZEOsxNo",
    "title": "അഗാർക്കറേ.... കണ്ണ് തുറക്ക് | Mohammed Shami | Duleep Trophy ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "അഗാർക്കറേ.... കണ്ണ് തുറക്ക് | Mohammed Shami | Duleep Trophy "
  },
  {
    "id": "cdNZvpx1vN4",
    "title": "റഫീന്യ രണ്ടും കല്‍പ്പിച്ചാണ്... ബാഴ്സയും | Raphinha | Barcelona | UCL",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "റഫീന്യ രണ്ടും കല്‍പ്പിച്ചാണ്... ബാഴ്സയും | Raphinha | Barcelona | UCL"
  },
  {
    "id": "c85MNXGqUxg",
    "title": "ആര് തൂക്കും ബാലൻദ്യോർ ?|  ballon d'or | Lamine Yamal | Harry kane | Lionel Messi | Rodri",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ആര് തൂക്കും ബാലൻദ്യോർ ?|  ballon d'or | Lamine Yamal | Harry kane | Lionel Messi | Rodri"
  },
  {
    "id": "uTTwCrRqVtY",
    "title": "ജയിച്ചിട്ടും കാണികൾ കൂവുന്ന റയൽ ; പഠിക്കാനുണ്ട് ഇനിയുമേറെ  | Real Madrid vs Inter Milan | Ucl |",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ജയിച്ചിട്ടും കാണികൾ കൂവുന്ന റയൽ ; പഠിക്കാനുണ്ട് ഇനിയുമേറെ  | Real Madrid vs Inter Milan | Ucl |"
  },
  {
    "id": "ZmW5I7nZSZc",
    "title": "റയലേ... ഒരുങ്ങിയിരുന്നോ, ബാഴ്സയുമായുള്ള അങ്കത്തിന് | Barcelona | Raphinha | Fermin Lopez | Yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "റയലേ... ഒരുങ്ങിയിരുന്നോ, ബാഴ്സയുമായുള്ള അങ്കത്തിന് | Barcelona | Raphinha | Fermin Lopez | Yamal"
  },
  {
    "id": "nj9a6S8bNu4",
    "title": "ഒഡഗാര്‍ഡ് നിറയുന്നു; ഒപ്പം ഹാവേട്ട്സും സോളിസും| Arsenal vs Chelsea | martin odegaard",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ഒഡഗാര്‍ഡ് നിറയുന്നു; ഒപ്പം ഹാവേട്ട്സും സോളിസും| Arsenal vs Chelsea | martin odegaard"
  },
  {
    "id": "aNFVC9dITg0",
    "title": "അമ്പോ ഇതെന്തൊരു സെഞ്ചുറി ! വൈഭവിനൊപ്പം കളം നിറയാൻ ലുവാൻ | Lhuan-dre Pretorius",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "അമ്പോ ഇതെന്തൊരു സെഞ്ചുറി ! വൈഭവിനൊപ്പം കളം നിറയാൻ ലുവാൻ | Lhuan-dre Pretorius"
  },
  {
    "id": "TvTDFoFYLhY",
    "title": "മോറീന്യോ ഉത്തരം കണ്ടെത്തേണ്ട ചോദ്യങ്ങൾ |  Real Madrid | Jose Mourinho ",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മോറീന്യോ ഉത്തരം കണ്ടെത്തേണ്ട ചോദ്യങ്ങൾ |  Real Madrid | Jose Mourinho "
  },
  {
    "id": "UDTM2RdwGtQ",
    "title": "റിവ്യൂ മീറ്റിംഗിൽ ചർച്ചയായത്  | Rohit Sharma | Virat Kohli |  2027 World Cup | ODI | BCCI",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "റിവ്യൂ മീറ്റിംഗിൽ ചർച്ചയായത്  | Rohit Sharma | Virat Kohli |  2027 World Cup | ODI | BCCI"
  },
  {
    "id": "tA_VV_BgHJI",
    "title": "ലിയോ ക്രിസ്റ്റ്യാനോക്ക് സമ്മാനിച്ച ഉണങ്ങാ മുറിവ് | Barcelona | Real Madrid | LionelMessi",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ലിയോ ക്രിസ്റ്റ്യാനോക്ക് സമ്മാനിച്ച ഉണങ്ങാ മുറിവ് | Barcelona | Real Madrid | LionelMessi"
  },
  {
    "id": "7zRWY5bg-ns",
    "title": "പരിക്കേറ്റവരെ കുത്തി നിറച്ചൊരു ടീം എന്തിനാണ് ? Sanju Samson | vaibhav sooryavanshi",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "പരിക്കേറ്റവരെ കുത്തി നിറച്ചൊരു ടീം എന്തിനാണ് ? Sanju Samson | vaibhav sooryavanshi"
  },
  {
    "id": "xxTItNSRkgI",
    "title": "യമാൽ ബാക്ക്; ഗോഡൻ നൽകുന്ന പ്രതീക്ഷകൾ | Anthony Gordon | Barcelona ",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "യമാൽ ബാക്ക്; ഗോഡൻ നൽകുന്ന പ്രതീക്ഷകൾ | Anthony Gordon | Barcelona "
  },
  {
    "id": "WM8nn7CtAO4",
    "title": "ഇമാമിൻ്റെ അഭിനയം , അടപടലം തോൽവികൾ , എന്തൊക്കെയാ ഈ നടക്കുന്നേ... | Pakistan Cricket",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ഇമാമിൻ്റെ അഭിനയം , അടപടലം തോൽവികൾ , എന്തൊക്കെയാ ഈ നടക്കുന്നേ... | Pakistan Cricket"
  },
  {
    "id": "2agTk0JVYnQ",
    "title": "അരങ്ങേറ്റത്തില്‍ റെഡ് കാര്‍ഡ് കണ്ട മെസി.. പിന്നെയൊക്കെ ചരിത്രം ! Lionel Messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "അരങ്ങേറ്റത്തില്‍ റെഡ് കാര്‍ഡ് കണ്ട മെസി.. പിന്നെയൊക്കെ ചരിത്രം ! Lionel Messi | Haris Nenmara"
  },
  {
    "id": "6f8J5SJ43J4",
    "title": "അവസാന മണിക്കൂറുകളിൽ പാചകം തുടരുന്ന ഡെക്കോ| Gabriel Jesus | Barcelona | Deco",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "അവസാന മണിക്കൂറുകളിൽ പാചകം തുടരുന്ന ഡെക്കോ| Gabriel Jesus | Barcelona | Deco"
  },
  {
    "id": "JxcAV33OSd0",
    "title": "മോറീന്യോ എല്ലാം തിരിച്ച് പിടിച്ച് തുടങ്ങുന്നു ! Jude Bellingham | Real madrid",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മോറീന്യോ എല്ലാം തിരിച്ച് പിടിച്ച് തുടങ്ങുന്നു ! Jude Bellingham | Real madrid"
  },
  {
    "id": "izQ2wqMHjrE",
    "title": "മോറീന്യോ ടിക്കി ടാക്കയെ ചോദ്യ മുനയിൽ നിർത്തിയ രാത്രി | Jose mourinho  | cristiano Ronaldo",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മോറീന്യോ ടിക്കി ടാക്കയെ ചോദ്യ മുനയിൽ നിർത്തിയ രാത്രി | Jose mourinho  | cristiano Ronaldo"
  },
  {
    "id": "6d-0gDVk1Mw",
    "title": "സഞ്ജു അന്ന് പറഞ്ഞത് , തന്നെ വെട്ടിയതിൽ സ്കൈയുടെ അമർഷം| Sanju Samson| Surya Kumar Yadav",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജു അന്ന് പറഞ്ഞത് , തന്നെ വെട്ടിയതിൽ സ്കൈയുടെ അമർഷം| Sanju Samson| Surya Kumar Yadav"
  },
  {
    "id": "cYdif52eHCU",
    "title": "ബാഴ്സ വിയർക്കും; ഗണ്ണേഴ്‌സിനോട് പകരം ചോദിക്കാൻ റയൽ | Barcelona| Real Madrid| UCL",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ബാഴ്സ വിയർക്കും; ഗണ്ണേഴ്‌സിനോട് പകരം ചോദിക്കാൻ റയൽ | Barcelona| Real Madrid| UCL"
  },
  {
    "id": "-kFphDKA8Fs",
    "title": "സിറാജ് തന്‍റേതെന്ന പോലെ ആഘോഷിച്ച സെഞ്ച്വറികള്‍ | Mohammed Siraj | Dhruv Jurel",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സിറാജ് തന്‍റേതെന്ന പോലെ ആഘോഷിച്ച സെഞ്ച്വറികള്‍ | Mohammed Siraj | Dhruv Jurel"
  },
  {
    "id": "QSS6VTsBQUg",
    "title": "ബാഴ്സക്ക് തരില്ല ! നിലപാടിൽ മാറ്റമില്ലാതെ അത്ലറ്റിക്കോ| Julian Alvarez | Atletico Madrid | Barcelona",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ബാഴ്സക്ക് തരില്ല ! നിലപാടിൽ മാറ്റമില്ലാതെ അത്ലറ്റിക്കോ| Julian Alvarez | Atletico Madrid | Barcelona"
  },
  {
    "id": "hsRQP30xBdA",
    "title": "ജയ്സ്വാളിന് ICC യുടെ എട്ടിന്‍റെ പണി വരുന്നുണ്ട് ?  Yashasvi Jaiswal | ICC",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ജയ്സ്വാളിന് ICC യുടെ എട്ടിന്‍റെ പണി വരുന്നുണ്ട് ?  Yashasvi Jaiswal | ICC"
  },
  {
    "id": "To36_SUc0zY",
    "title": "ജൂഡും ഗുളറും കളം നിറയുന്നു... റയൽ ഇനിയും പഠിക്കാനുണ്ട് ! Real Madrid | Carlos Espi ",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ജൂഡും ഗുളറും കളം നിറയുന്നു... റയൽ ഇനിയും പഠിക്കാനുണ്ട് ! Real Madrid | Carlos Espi "
  },
  {
    "id": "e4LY06WzjPo",
    "title": "22 പന്തിൽ സ്റ്റാർക്കിന്റെ  ബംഗ്ലാദേശ് വധം | Mitchell Starc | Bangladesh | AUS vs BAN 2nd Test",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "22 പന്തിൽ സ്റ്റാർക്കിന്റെ  ബംഗ്ലാദേശ് വധം | Mitchell Starc | Bangladesh | AUS vs BAN 2nd Test"
  },
  {
    "id": "Yd1Kt1LEYV0",
    "title": "പരെഡസിന് കിട്ടേണ്ടത് തന്നെ | Leandro Paredes | Argentina| Fifa | World Cup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "പരെഡസിന് കിട്ടേണ്ടത് തന്നെ | Leandro Paredes | Argentina| Fifa | World Cup"
  },
  {
    "id": "anbguWekVD0",
    "title": "ലോകകപ്പിന്  ഈ ടീം സെറ്റാണ് !  Sanju Samson | Vaibhav suryavanshi | Haris Nenmara ",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "2 mo ago",
    "views": "10K views",
    "summary": "ലോകകപ്പിന്  ഈ ടീം സെറ്റാണ് !  Sanju Samson | Vaibhav suryavanshi | Haris Nenmara "
  },
  {
    "id": "TuLduMsLUXw",
    "title": "അല്‍വാരസ് വരില്ല... ഹംസയെ അവതരിപ്പിക്കുമോ ഫ്ലിക്ക് ! Hamza Abdelkarim | Barcelona",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 mo ago",
    "views": "10K views",
    "summary": "അല്‍വാരസ് വരില്ല... ഹംസയെ അവതരിപ്പിക്കുമോ ഫ്ലിക്ക് ! Hamza Abdelkarim | Barcelona"
  },
  {
    "id": "l8oDE6NmkNM",
    "title": "പന്തിൻ്റെ കംബാക്ക് ; ടെസ്റ്റ് ചാംപ്യൻഷിപ്പ് പ്രതീക്ഷകൾ ! india vs Srilanka ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 mo ago",
    "views": "10K views",
    "summary": "പന്തിൻ്റെ കംബാക്ക് ; ടെസ്റ്റ് ചാംപ്യൻഷിപ്പ് പ്രതീക്ഷകൾ ! india vs Srilanka "
  },
  {
    "id": "hftMTk-0da4",
    "title": "ബലേബ വരും;  ഈ സ്ക്വാഡ് മതിയോ യുണൈറ്റഡിന് ? | Manchester United Season Preview",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "19K views",
    "summary": "ബലേബ വരും;  ഈ സ്ക്വാഡ് മതിയോ യുണൈറ്റഡിന് ? | Manchester United Season Preview"
  },
  {
    "id": "83gdN3Y9LOQ",
    "title": "ഇക്കുറി ചാമ്പ്യൻസ് ലീഗും തൂക്കും ! | Rodri  | Barcelona | Joao Cancelo | Transfers | La Liga | Ucl",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "36K views",
    "summary": "ഇക്കുറി ചാമ്പ്യൻസ് ലീഗും തൂക്കും ! | Rodri  | Barcelona | Joao Cancelo | Transfers | La Liga | Ucl"
  },
  {
    "id": "ajCEM-uJbD0",
    "title": "സായ് വരുന്നത് വരെയേ പടിക്കലിന് ആയുസ്സുള്ളൂ എന്നാണോ ? | Yashasvi Jaiswal | KL Rahul | IND vs SL",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "10K views",
    "summary": "സായ് വരുന്നത് വരെയേ പടിക്കലിന് ആയുസ്സുള്ളൂ എന്നാണോ ? | Yashasvi Jaiswal | KL Rahul | IND vs SL"
  },
  {
    "id": "3ifhhcQXYOo",
    "title": "ഓസീസിന്റെ  നെഞ്ചത്ത് കടുവകളുടെ നാഗിൻ ഡാൻസ് | Australia vs Bangladesh | Mehidy Hasan  Test Highlights",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "20K views",
    "summary": "ഓസീസിന്റെ  നെഞ്ചത്ത് കടുവകളുടെ നാഗിൻ ഡാൻസ് | Australia vs Bangladesh | Mehidy Hasan  Test Highlights"
  },
  {
    "id": "EFiPLaBLQbc",
    "title": " സ്റ്റാർക്കിന്റെ ഫ്രസ്ട്രേഷൻ മനസിലാകും ! | Australia vs Bangladesh | Haris Nenmara ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "51K views",
    "summary": " സ്റ്റാർക്കിന്റെ ഫ്രസ്ട്രേഷൻ മനസിലാകും ! | Australia vs Bangladesh | Haris Nenmara "
  },
  {
    "id": "NdacMNo-Rg0",
    "title": "ബാഴ്സയെ വെല്ലാനുള്ള സ്ക്വാഡുണ്ടോ റയലിന്?| Jose mourinho | Real Madrid | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "30K views",
    "summary": "ബാഴ്സയെ വെല്ലാനുള്ള സ്ക്വാഡുണ്ടോ റയലിന്?| Jose mourinho | Real Madrid | Haris Nenmara"
  },
  {
    "id": "dDvMTma4i38",
    "title": "ആ സെഞ്ചുറി വലിയൊരു സിഗ്നലാണ് | Rocky Flintoff Century | Andrew Flintoff | Haris Nenmara | England",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "5.5K views",
    "summary": "ആ സെഞ്ചുറി വലിയൊരു സിഗ്നലാണ് | Rocky Flintoff Century | Andrew Flintoff | Haris Nenmara | England"
  },
  {
    "id": "nq-bu8QAdKc",
    "title": "ലോക ടെസ്റ്റ് ചാമ്പ്യന്‍ഷിപ്പ് സിനാരിയോ; ഇന്ത്യന്‍ സാധ്യകള്‍ ഇങ്ങനെ India vs sri lanka",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "5K views",
    "summary": "ലോക ടെസ്റ്റ് ചാമ്പ്യന്‍ഷിപ്പ് സിനാരിയോ; ഇന്ത്യന്‍ സാധ്യകള്‍ ഇങ്ങനെ India vs sri lanka"
  },
  {
    "id": "3abRkue6iaw",
    "title": "എൻസോയെ റാഞ്ചാൻ സിറ്റി ! | Real madrid  | Rodri | Barcelona | Enzo Fernandez | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "16K views",
    "summary": "എൻസോയെ റാഞ്ചാൻ സിറ്റി ! | Real madrid  | Rodri | Barcelona | Enzo Fernandez | Haris Nenmara"
  },
  {
    "id": "RD19bIH3Ppc",
    "title": "നെയ്മറിനെ മയാമി തൂക്കുമോ? ഓര്‍മകളിലെ MSN ട്രയോ.. | MSN | Barcelona | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "20K views",
    "summary": "നെയ്മറിനെ മയാമി തൂക്കുമോ? ഓര്‍മകളിലെ MSN ട്രയോ.. | MSN | Barcelona | Haris Nenmara"
  },
  {
    "id": "JuqZ_w2a5iI",
    "title": "15 കിലോ കുറച്ചു ! സർഫറാസ് വരുന്നു , ഗംഭീർ വെട്ടുമോ?| sarfaraz khan | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "10K views",
    "summary": "15 കിലോ കുറച്ചു ! സർഫറാസ് വരുന്നു , ഗംഭീർ വെട്ടുമോ?| sarfaraz khan | Haris Nenmara"
  },
  {
    "id": "5cvHwkSjg8Q",
    "title": "രവി ശാസ്ത്രിയെ തിരികെ വിളിക്കണോ ഇന്ത്യയെ രക്ഷിക്കാന്‍ ? Gautam Gambhir | india vs sri lanka",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "14K views",
    "summary": "രവി ശാസ്ത്രിയെ തിരികെ വിളിക്കണോ ഇന്ത്യയെ രക്ഷിക്കാന്‍ ? Gautam Gambhir | india vs sri lanka"
  },
  {
    "id": "cIKm_bL48u8",
    "title": "അവസാന ഓവറിൽ ജയിക്കാൻ 3 സിക്സ്... പിന്നെ സംഭവിച്ചത് ! | Mohammed Siraj | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "87K views",
    "summary": "അവസാന ഓവറിൽ ജയിക്കാൻ 3 സിക്സ്... പിന്നെ സംഭവിച്ചത് ! | Mohammed Siraj | Haris Nenmara"
  },
  {
    "id": "xVdSGvvuoRY",
    "title": "ഷമി ഇനി ഇന്ത്യൻ ടീമിന്റെ  പടി ചവിട്ടില്ല ! | Mohammed Shami | Haris Nenmara ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "21K views",
    "summary": "ഷമി ഇനി ഇന്ത്യൻ ടീമിന്റെ  പടി ചവിട്ടില്ല ! | Mohammed Shami | Haris Nenmara "
  },
  {
    "id": "fXFJHFmC41Y",
    "title": "മിഡിലെ പ്രശ്നം പരിഹരിക്കാതെ റയല്‍ എന്ത് ചെയ്യാനാണ് ? | Rodri | Real Madrid | barcelona",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "38K views",
    "summary": "മിഡിലെ പ്രശ്നം പരിഹരിക്കാതെ റയല്‍ എന്ത് ചെയ്യാനാണ് ? | Rodri | Real Madrid | barcelona"
  },
  {
    "id": "DL0f5f8uZ-E",
    "title": "രോഹിതിനെ തൊട്ടു ; അഗാർക്കർ തെറിക്കും, ഇനിയാര് ?| Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "17K views",
    "summary": "രോഹിതിനെ തൊട്ടു ; അഗാർക്കർ തെറിക്കും, ഇനിയാര് ?| Haris Nenmara | Final Third"
  },
  {
    "id": "sAJl_MBsZ8I",
    "title": "ഗ്യുമറസ് വന്നു; അര്‍ട്ടേറ്റയുടെ കളികള്‍ കാണാന്‍ കിടക്കുന്നേയുള്ളൂ ! Bruno Guimarães | Arsenal",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "21K views",
    "summary": "ഗ്യുമറസ് വന്നു; അര്‍ട്ടേറ്റയുടെ കളികള്‍ കാണാന്‍ കിടക്കുന്നേയുള്ളൂ ! Bruno Guimarães | Arsenal"
  },
  {
    "id": "Clue7zhP4ao",
    "title": "അസോസിയേഷനുകൾക്ക് ഇന്‍ഫാന്‍റിനോയുടെ ഭീഷണി | Gianni Infantino | FIFA",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "12K views",
    "summary": "അസോസിയേഷനുകൾക്ക് ഇന്‍ഫാന്‍റിനോയുടെ ഭീഷണി | Gianni Infantino | FIFA"
  },
  {
    "id": "tOedmLq-ERw",
    "title": "ലോകകപ്പ് ടീമിലേക്ക് ഭുവിയെയും ഷമിയേയും തിരിച്ച് വിളിക്കണം | Bhuvneshwar Kumar | World Cup 2027 Squad",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "2 months ago",
    "views": "12K views",
    "summary": "ലോകകപ്പ് ടീമിലേക്ക് ഭുവിയെയും ഷമിയേയും തിരിച്ച് വിളിക്കണം | Bhuvneshwar Kumar | World Cup 2027 Squad"
  },
  {
    "id": "9gnKV0iaBDM",
    "title": "ബുവാധി മുതല്‍ മന്‍സാംബി വരെ; കുത്തനെ ഉയരുന്ന മാര്‍ക്കറ്റ് വാല്യു  !| Yan Diomandé | Ayyoub Bouaddi",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "12K views",
    "summary": "ബുവാധി മുതല്‍ മന്‍സാംബി വരെ; കുത്തനെ ഉയരുന്ന മാര്‍ക്കറ്റ് വാല്യു  !| Yan Diomandé | Ayyoub Bouaddi"
  },
  {
    "id": "AcqjWQk4hQM",
    "title": "സാബിയുടെ അഴിച്ചു പണികൾ ; എല്ലാം തൂക്കാനുറച്ച് ചെൽസി  | Chelsea | Xabi Alonso | Henderson | Rogers",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "25K views",
    "summary": "സാബിയുടെ അഴിച്ചു പണികൾ ; എല്ലാം തൂക്കാനുറച്ച് ചെൽസി  | Chelsea | Xabi Alonso | Henderson | Rogers"
  },
  {
    "id": "QMxQsdrSdDA",
    "title": "ഫെറാന്‍ പോകും ! ബാർസക്ക് മറ്റ് പ്ലാനുകൾ ഒന്നുമില്ലേ ?| FC Barcelona | Julián Alvarez",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "22K views",
    "summary": "ഫെറാന്‍ പോകും ! ബാർസക്ക് മറ്റ് പ്ലാനുകൾ ഒന്നുമില്ലേ ?| FC Barcelona | Julián Alvarez"
  },
  {
    "id": "fbL025DKU2A",
    "title": "അന്ന് ഗാബ പൊളിച്ചു; ഇന്ന് സ്വന്തം മണ്ണില്‍ ടെസ്റ്റ് ജയിക്കാന്‍ പാട് പെടുന്നു ! | Ajinkya Rahane",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "14K views",
    "summary": "അന്ന് ഗാബ പൊളിച്ചു; ഇന്ന് സ്വന്തം മണ്ണില്‍ ടെസ്റ്റ് ജയിക്കാന്‍ പാട് പെടുന്നു ! | Ajinkya Rahane"
  },
  {
    "id": "MQzMIzPHD14",
    "title": "കാര്‍ലോസ് എസ്പിയുമെത്തി.. പെരസ് രണ്ടും കല്‍പ്പിച്ചാണ് ! | Real madrid | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "38K views",
    "summary": "കാര്‍ലോസ് എസ്പിയുമെത്തി.. പെരസ് രണ്ടും കല്‍പ്പിച്ചാണ് ! | Real madrid | Haris Nenmara"
  },
  {
    "id": "6jJ1xVxLsSc",
    "title": "ഫിഫയുടെ കച്ചവടത്തിന് യുവേഫ കൂട്ട് നിൽക്കില്ല! | FIFA | UEFA | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "63K views",
    "summary": "ഫിഫയുടെ കച്ചവടത്തിന് യുവേഫ കൂട്ട് നിൽക്കില്ല! | FIFA | UEFA | Haris Nenmara"
  },
  {
    "id": "3-22YG1EeME",
    "title": "ആരെ കിട്ടിയാലും വിനിയെ കളയരുത് ! | Vinicius jr Transfer Rumors | Arsenal | Real madrid | Barcelona",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "31K views",
    "summary": "ആരെ കിട്ടിയാലും വിനിയെ കളയരുത് ! | Vinicius jr Transfer Rumors | Arsenal | Real madrid | Barcelona"
  },
  {
    "id": "K2KvzxnJr7Y",
    "title": "ക്രിസ്റ്റ്യാനോയുടെ ഫാന്‍ ബോയ്; ഡിയോമന്‍റെ ചില്ലറക്കാരനല്ല ! | yan diomande | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "25K views",
    "summary": "ക്രിസ്റ്റ്യാനോയുടെ ഫാന്‍ ബോയ്; ഡിയോമന്‍റെ ചില്ലറക്കാരനല്ല ! | yan diomande | Haris Nenmara"
  },
  {
    "id": "vwvGOw8Bcfc",
    "title": "സഞ്ജു ഇനി ഓപ്പണിങ് സ്ലോട്ട് മോഹിക്കണ്ട എന്നാണോ?  | vaibhav suryavanshi | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "2 months ago",
    "views": "9.9K views",
    "summary": "സഞ്ജു ഇനി ഓപ്പണിങ് സ്ലോട്ട് മോഹിക്കണ്ട എന്നാണോ?  | vaibhav suryavanshi | Haris Nenmara"
  },
  {
    "id": "TOabbHV3ymg",
    "title": "ഒടുക്കം സഞ്ജു തന്നെ പച്ചക്ക് പറഞ്ഞു; ഇത് അനീതി ! | sanju samson | abhishek sharma | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "24K views",
    "summary": "ഒടുക്കം സഞ്ജു തന്നെ പച്ചക്ക് പറഞ്ഞു; ഇത് അനീതി ! | sanju samson | abhishek sharma | Haris Nenmara"
  },
  {
    "id": "IsEwgyrBkEg",
    "title": "Rodri coming; will Vinícius leave? | Rodri to Real Madrid | Vinícius Júnior | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "31K views",
    "summary": "Rodri coming; will Vinícius leave? | Rodri to Real Madrid | Vinícius Júnior | Haris Nenmara"
  },
  {
    "id": "WlBhhZKMJTw",
    "title": "You can't just sideline Rohit that easily, Sir! | Rohit Sharma.. Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "19K views",
    "summary": "You can't just sideline Rohit that easily, Sir! | Rohit Sharma.. Haris Nenmara"
  },
  {
    "id": "cHblDM2Vu78",
    "title": "Vaibhav's First Fifty; What Will Happen to Sanju Now? | Vaibhav Suryavanshi | Haris Nenmara..",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "2 months ago",
    "views": "12K views",
    "summary": "Vaibhav's First Fifty; What Will Happen to Sanju Now? | Vaibhav Suryavanshi | Haris Nenmara.."
  },
  {
    "id": "o1inuMlsUTo",
    "title": "Barça goes after Alvarez; Olise decision made | Real Madrid | Barcelona",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "52K views",
    "summary": "Barça goes after Alvarez; Olise decision made | Real Madrid | Barcelona"
  },
  {
    "id": "WRNvXq2Vq8I",
    "title": "ലമീന്‍ യമാലിന്‍റെ കഥ !  | Lamine yamal | Barcelona | Spain | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "45K views",
    "summary": "ലമീന്‍ യമാലിന്‍റെ കഥ !  | Lamine yamal | Barcelona | Spain | Haris Nenmara"
  },
  {
    "id": "sBr6HtCrOGA",
    "title": "യമാൽ മുതൽ കുബാർസി വരെ ; ഡെലഫുവൻ്റെ സ്പെയിനിൽ സൃഷ്ടിച്ച വിപ്ലവം| luis dela fuente | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "40K views",
    "summary": "യമാൽ മുതൽ കുബാർസി വരെ ; ഡെലഫുവൻ്റെ സ്പെയിനിൽ സൃഷ്ടിച്ച വിപ്ലവം| luis dela fuente | Haris Nenmara"
  },
  {
    "id": "jKuph4xcmC0",
    "title": "Rodri and Cubarsí Said... 'We Won't Fall' | Haris Nenmara | Rodri Golden Ball | Cubarsi | Spain",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "43K views",
    "summary": "Rodri and Cubarsí Said... 'We Won't Fall' | Haris Nenmara | Rodri Golden Ball | Cubarsi | Spain"
  },
  {
    "id": "cKtqKM12kRw",
    "title": "പരെഡസിന്‍റെ ഫ്രസ്ട്രേഷന്‍ മനസിലാകും! Argentina vs spain | Haris Nenmara | Lionel Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "97K views",
    "summary": "പരെഡസിന്‍റെ ഫ്രസ്ട്രേഷന്‍ മനസിലാകും! Argentina vs spain | Haris Nenmara | Lionel Messi"
  },
  {
    "id": "Pm8VgWeQ6so",
    "title": "അത്ഭുതങ്ങള്‍ അവസാനിക്കാത്ത ആ മാന്ത്രിക പാദുകം | Lionel Messi |  Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "38K views",
    "summary": "അത്ഭുതങ്ങള്‍ അവസാനിക്കാത്ത ആ മാന്ത്രിക പാദുകം | Lionel Messi |  Haris Nenmara"
  },
  {
    "id": "09VpUVf55mA",
    "title": "മെസിയെ പൂട്ടാൻ റോഡ്രി വിയർക്കുമോ; യമാല്‍ വിതക്കുന്ന അപകടങ്ങള്‍ |  Argentina vs spain | Lionel Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "80K views",
    "summary": "മെസിയെ പൂട്ടാൻ റോഡ്രി വിയർക്കുമോ; യമാല്‍ വിതക്കുന്ന അപകടങ്ങള്‍ |  Argentina vs spain | Lionel Messi"
  },
  {
    "id": "fyq7favdVwU",
    "title": "ലിയോ... അടുത്തൊന്നും കളി നിര്‍ത്തരുതേ ! Lionel Messi | Argentina vs England | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "139K views",
    "summary": "ലിയോ... അടുത്തൊന്നും കളി നിര്‍ത്തരുതേ ! Lionel Messi | Argentina vs England | Haris Nenmara"
  },
  {
    "id": "-5Y0sskOKkI",
    "title": "റോഡ്രി, കുക്കു, കുബാർസി ; രാജൻ മോനെ തീർത്ത കഥ ! | Spain vs France | Mbappe | Yamal | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "83K views",
    "summary": "റോഡ്രി, കുക്കു, കുബാർസി ; രാജൻ മോനെ തീർത്ത കഥ ! | Spain vs France | Mbappe | Yamal | Haris Nenmara"
  },
  {
    "id": "LJopON_ElvA",
    "title": "മെസിയെ പൂട്ടാൻ ടുക്കേലിന്‍റെ  വലിയ പ്ലാൻ ! | Haris Nenmara |Argentina vs Englan | Messi | Bellingham",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "76K views",
    "summary": "മെസിയെ പൂട്ടാൻ ടുക്കേലിന്‍റെ  വലിയ പ്ലാൻ ! | Haris Nenmara |Argentina vs Englan | Messi | Bellingham"
  },
  {
    "id": "7vNGiVcgV00",
    "title": "വെല്ലുവിളികൾ... മറുപടികൾ.. ദാ ആ ക്ലാസിക് പോര്  | Spain vs France | Semi final | Mbappe vs Yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "49K views",
    "summary": "വെല്ലുവിളികൾ... മറുപടികൾ.. ദാ ആ ക്ലാസിക് പോര്  | Spain vs France | Semi final | Mbappe vs Yamal"
  },
  {
    "id": "bw8P536MYwc",
    "title": "The Three Lions are coming... to settle the score | England vs Norway | Bellingham | Haaland | Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "69K views",
    "summary": "The Three Lions are coming... to settle the score | England vs Norway | Bellingham | Haaland | Messi"
  },
  {
    "id": "M462GGLsZKs",
    "title": "ഇംഗ്ലണ്ടിനെ വീഴ്ത്താന്‍ ഈ കളി മതിയാകുമോ ?  argentina vs switzerland  | Lionel Messi | Scaloni",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "71K views",
    "summary": "ഇംഗ്ലണ്ടിനെ വീഴ്ത്താന്‍ ഈ കളി മതിയാകുമോ ?  argentina vs switzerland  | Lionel Messi | Scaloni"
  },
  {
    "id": "VFry94q7Qfk",
    "title": "Spain Dominated by Rodri | Haris Nenmara | France | Spain | Belgium | Yamal | semi",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "46K views",
    "summary": "Spain Dominated by Rodri | Haris Nenmara | France | Spain | Belgium | Yamal | semi"
  },
  {
    "id": "sGyQckmSAIY",
    "title": "മന്‍സാംബി കളിക്കില്ല; സ്വിസ് നിരയില്‍ ആരെ ഭയക്കണം? | Argentina vs Switzerland | Lionel Messi |",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "68K views",
    "summary": "മന്‍സാംബി കളിക്കില്ല; സ്വിസ് നിരയില്‍ ആരെ ഭയക്കണം? | Argentina vs Switzerland | Lionel Messi |"
  },
  {
    "id": "ZR3UKxE68h8",
    "title": "ഫ്രാന്‍സ് - അര്‍ജന്‍റീന ഫൈനല്‍ ആവര്‍ത്തിക്കുമോ ? | France | Kylian Mbappé | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "40K views",
    "summary": "ഫ്രാന്‍സ് - അര്‍ജന്‍റീന ഫൈനല്‍ ആവര്‍ത്തിക്കുമോ ? | France | Kylian Mbappé | Haris Nenmara"
  },
  {
    "id": "i4ADGULtLYk",
    "title": "സഞ്ജുവിനെ പുറത്തിരുത്തുമ്പോൾ കളി ജയിക്കുന്നുണ്ടല്ലോ അല്ലെ? | Sanju Samson | Gautam Gambhir ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 months ago",
    "views": "41K views",
    "summary": "സഞ്ജുവിനെ പുറത്തിരുത്തുമ്പോൾ കളി ജയിക്കുന്നുണ്ടല്ലോ അല്ലെ? | Sanju Samson | Gautam Gambhir "
  },
  {
    "id": "6OLF2DzVtcY",
    "title": "ഇത് സിനിമാ കഥകളെ വെല്ലുന്ന ത്രില്ലര്‍ ! | Argentina vs Egypt | Lionel messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "125K views",
    "summary": "ഇത് സിനിമാ കഥകളെ വെല്ലുന്ന ത്രില്ലര്‍ ! | Argentina vs Egypt | Lionel messi | Haris Nenmara"
  },
  {
    "id": "6Jt6j97WddI",
    "title": "യുഗങ്ങൾ എത്ര താണ്ടിയാലും റോണോ നിങ്ങൾ ഓർമ്മിക്കപ്പെടും | Cristiano | portugal |  Haris Nenmara |",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "28K views",
    "summary": "യുഗങ്ങൾ എത്ര താണ്ടിയാലും റോണോ നിങ്ങൾ ഓർമ്മിക്കപ്പെടും | Cristiano | portugal |  Haris Nenmara |"
  },
  {
    "id": "dOY5tpussHY",
    "title": "റോണോയുടെ കണ്ണീര്‍... യമാലിന്‍റെ പുഞ്ചിരി| spain vs portugal |  Haris Nenmara | CR7 | Lamine yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "44K views",
    "summary": "റോണോയുടെ കണ്ണീര്‍... യമാലിന്‍റെ പുഞ്ചിരി| spain vs portugal |  Haris Nenmara | CR7 | Lamine yamal"
  },
  {
    "id": "0t5aAdpoMPk",
    "title": "Salah in top form; what is Argentina's plan? | Haris Nenmara | Argentina vs Egypt | Messi | Salah",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "69K views",
    "summary": "Salah in top form; what is Argentina's plan? | Haris Nenmara | Argentina vs Egypt | Messi | Salah"
  },
  {
    "id": "HzaOkwGJKxs",
    "title": "An Era Ends for Brazilian Football | Neymar Jr | Brazil | Haris Nenmara | Norway",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "35K views",
    "summary": "An Era Ends for Brazilian Football | Neymar Jr | Brazil | Haris Nenmara | Norway"
  },
  {
    "id": "y8_1stdu_lU",
    "title": "ആ സുവര്‍ണാവസരങ്ങള്‍ ബ്രസീലിനെ വേട്ടയാടും ! brazil vs norway | Erling Haaland | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "80K views",
    "summary": "ആ സുവര്‍ണാവസരങ്ങള്‍ ബ്രസീലിനെ വേട്ടയാടും ! brazil vs norway | Erling Haaland | Haris Nenmara"
  },
  {
    "id": "KdCD5XFnpA4",
    "title": "സഞ്ജുവാണ്... ഇവിടെ ഇങ്ങനെയൊക്കെയാണ് സാര്‍ | Sanju samson | Vaibhav suryavanshi",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "3 months ago",
    "views": "39K views",
    "summary": "സഞ്ജുവാണ്... ഇവിടെ ഇങ്ങനെയൊക്കെയാണ് സാര്‍ | Sanju samson | Vaibhav suryavanshi"
  },
  {
    "id": "88FCXo1Xxh0",
    "title": "യമാല്‍ റോണോയെ കാത്തിരിക്കുന്നു ! | portugal vs spain | Lamine yamal | cristiano",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "68K views",
    "summary": "യമാല്‍ റോണോയെ കാത്തിരിക്കുന്നു ! | portugal vs spain | Lamine yamal | cristiano"
  },
  {
    "id": "O6K8BrmDWeE",
    "title": "ബ്രസീലിന് നോർവേ പണി കൊടുക്കുമോ ? | Brazil vs Norway | Haaland | Carlo Ancelotti | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "56K views",
    "summary": "ബ്രസീലിന് നോർവേ പണി കൊടുക്കുമോ ? | Brazil vs Norway | Haaland | Carlo Ancelotti | Haris Nenmara"
  },
  {
    "id": "v6j4Ma90mZk",
    "title": "മെസിയാണ് ഇപ്പോഴും ഈ ടീമിന്‍റെ ഹൃദയം | Argentina vs Cabo verde | Lionel Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "64K views",
    "summary": "മെസിയാണ് ഇപ്പോഴും ഈ ടീമിന്‍റെ ഹൃദയം | Argentina vs Cabo verde | Lionel Messi"
  },
  {
    "id": "0H0CIV_xkQY",
    "title": "പ്രീ ക്വാർട്ടറിൽ  സ്പെയിൻ  ആണ്.. ഓർമ വേണം | Haris Nenmara | Portugal vs Croatia | Cristiano | modric",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "46K views",
    "summary": "പ്രീ ക്വാർട്ടറിൽ  സ്പെയിൻ  ആണ്.. ഓർമ വേണം | Haris Nenmara | Portugal vs Croatia | Cristiano | modric"
  },
  {
    "id": "KEw5yOHwQyg",
    "title": "അർജന്റീന കേപ്പ് വെർഡെയെ ഭയക്കണോ ? | Haris Nenmara | Messi | Argentina vs cape verde | Worldcup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "68K views",
    "summary": "അർജന്റീന കേപ്പ് വെർഡെയെ ഭയക്കണോ ? | Haris Nenmara | Messi | Argentina vs cape verde | Worldcup 2026"
  },
  {
    "id": "3CjUqiz6ZXY",
    "title": "കോംഗോയുടെ പോരാട്ടങ്ങള്‍ മറക്കില്ല ഫുട്ബോള്‍ ലോകം | england vs congo | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "23K views",
    "summary": "കോംഗോയുടെ പോരാട്ടങ്ങള്‍ മറക്കില്ല ഫുട്ബോള്‍ ലോകം | england vs congo | Haris Nenmara"
  },
  {
    "id": "gHVVDSThNVk",
    "title": "ബ്രസീലോ അർജന്റീനയോ? ഫൈനലിൽ ഒരു ടീമേ കാണൂ ! | Haris Nenmara | brazil | portugal | road to semi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "62K views",
    "summary": "ബ്രസീലോ അർജന്റീനയോ? ഫൈനലിൽ ഒരു ടീമേ കാണൂ ! | Haris Nenmara | brazil | portugal | road to semi"
  },
  {
    "id": "fimKJa3UHUQ",
    "title": "ഒലിസെയെ റയല്‍ തൂക്കുമോ? | Michael Olise| Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "40K views",
    "summary": "ഒലിസെയെ റയല്‍ തൂക്കുമോ? | Michael Olise| Haris Nenmara"
  },
  {
    "id": "B457K36CbSo",
    "title": "ബ്രസീലാണ്, അറിയാലോ!  | brazil vs japan | Carlo Ancelotti | worldcup 2026 | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "109K views",
    "summary": "ബ്രസീലാണ്, അറിയാലോ!  | brazil vs japan | Carlo Ancelotti | worldcup 2026 | Haris Nenmara"
  },
  {
    "id": "EFIjk_2eqGw",
    "title": "ഓവര്‍ കോണ്‍ഫിഡന്‍സിനേറ്റ കരണത്തടി; മൈറ്റി ഇന്ത്യക്കെന്ത് പറ്റി | vaibhav suryavanshi | sanju samson",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "3 months ago",
    "views": "31K views",
    "summary": "ഓവര്‍ കോണ്‍ഫിഡന്‍സിനേറ്റ കരണത്തടി; മൈറ്റി ഇന്ത്യക്കെന്ത് പറ്റി | vaibhav suryavanshi | sanju samson"
  },
  {
    "id": "owNVqdR8JsM",
    "title": "Are there any records left to break? | Lionel Messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "67K views",
    "summary": "Are there any records left to break? | Lionel Messi | Haris Nenmara"
  },
  {
    "id": "0PE8Lk6c5FA",
    "title": "ബ്രസീലിനെ വീഴ്ത്തുമെന്ന് മോറിയാസു ! കാര്‍ലോ കരുതിയിരിക്കണം  | Haris Nenmara | Brazil vs Japan",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "106K views",
    "summary": "ബ്രസീലിനെ വീഴ്ത്തുമെന്ന് മോറിയാസു ! കാര്‍ലോ കരുതിയിരിക്കണം  | Haris Nenmara | Brazil vs Japan"
  },
  {
    "id": "cYmUAsjL6IY",
    "title": "ഇതിലും മികച്ചൊരു അറ്റാക്കിങ് യൂണിറ്റിനെ കാണിച്ച് തരാമോ ! Ousmane Dembele | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "29K views",
    "summary": "ഇതിലും മികച്ചൊരു അറ്റാക്കിങ് യൂണിറ്റിനെ കാണിച്ച് തരാമോ ! Ousmane Dembele | Haris Nenmara"
  },
  {
    "id": "Z-pvbHfLlKQ",
    "title": "റൗണ്ട് ഓഫ് 32 ; അര്‍ജന്‍റീനക്ക് എളുപ്പമാണ് കാര്യങ്ങള്‍ | Portugal | Brazil  Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "105K views",
    "summary": "റൗണ്ട് ഓഫ് 32 ; അര്‍ജന്‍റീനക്ക് എളുപ്പമാണ് കാര്യങ്ങള്‍ | Portugal | Brazil  Haris Nenmara"
  },
  {
    "id": "yHxTSBqOPHI",
    "title": "ഡോണ്‍ കാര്‍ലോ- വിനി; ഡെഡ്‍ലി കോംബോ ! Vinícius Júnior | Neymar | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "76K views",
    "summary": "ഡോണ്‍ കാര്‍ലോ- വിനി; ഡെഡ്‍ലി കോംബോ ! Vinícius Júnior | Neymar | Haris Nenmara"
  },
  {
    "id": "QgvGj-9yCPo",
    "title": "മെസിക്കിനി ഗോർഡൻ ബൂട്ട് കൂടെ നേടിയാൽ മതി | CR7 | Messi | Mbaape | Haaland  Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "19K views",
    "summary": "മെസിക്കിനി ഗോർഡൻ ബൂട്ട് കൂടെ നേടിയാൽ മതി | CR7 | Messi | Mbaape | Haaland  Haris Nenmara"
  },
  {
    "id": "N1qWbEGSzT4",
    "title": "ചാരത്തില്‍ നിന്നയാള്‍ ഉയിര്‍ക്കുന്നു... | cristiano ronaldo | Portugal | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "79K views",
    "summary": "ചാരത്തില്‍ നിന്നയാള്‍ ഉയിര്‍ക്കുന്നു... | cristiano ronaldo | Portugal | Haris Nenmara"
  },
  {
    "id": "_bw0oqFbLto",
    "title": "ലിയോ... കളി നിർത്തരുതേ !! | Messi | Argentina vs Austria | Penalty miss | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "62K views",
    "summary": "ലിയോ... കളി നിർത്തരുതേ !! | Messi | Argentina vs Austria | Penalty miss | Haris Nenmara"
  },
  {
    "id": "FIZlKXoPnNw",
    "title": "90 മിനിറ്റും കളിപ്പിക്കണം എന്ന്  വാശി പിടിക്കരുത്  | Portugal vs Uzbekistan |  Cristiano Ronaldo",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "48K views",
    "summary": "90 മിനിറ്റും കളിപ്പിക്കണം എന്ന്  വാശി പിടിക്കരുത്  | Portugal vs Uzbekistan |  Cristiano Ronaldo"
  },
  {
    "id": "NWvyi89ixQE",
    "title": "യമാല്‍ എവിടെ എന്ന് ചോദിച്ചവരോട്... ദാ ഇവിടെയുണ്ട് ! | lamine yamal | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "25K views",
    "summary": "യമാല്‍ എവിടെ എന്ന് ചോദിച്ചവരോട്... ദാ ഇവിടെയുണ്ട് ! | lamine yamal | Haris Nenmara"
  },
  {
    "id": "ZgD-wMbTJho",
    "title": "പ്രൊജക്ടഡ് സ്കോര്‍ 950 !!! കണ്ണു തള്ളി ആരാധകര്‍  | Haris Nenmara  | Vaibhav Sooryavanshi",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "89K views",
    "summary": "പ്രൊജക്ടഡ് സ്കോര്‍ 950 !!! കണ്ണു തള്ളി ആരാധകര്‍  | Haris Nenmara  | Vaibhav Sooryavanshi"
  },
  {
    "id": "x0ollchTBIY",
    "title": "ഗാക്പോ ബാക്ക് ; ഓറഞ്ച് വസന്തം വരുന്നു... | Netherlands | haris nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "17K views",
    "summary": "ഗാക്പോ ബാക്ക് ; ഓറഞ്ച് വസന്തം വരുന്നു... | Netherlands | haris nenmara"
  },
  {
    "id": "12PvQELzDHk",
    "title": "ഇനിയും പഠിക്കാനുണ്ട്...ഒപ്പം പ്രതീക്ഷകളും! Brazil | vinicius jr |Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "4 months ago",
    "views": "56K views",
    "summary": "ഇനിയും പഠിക്കാനുണ്ട്...ഒപ്പം പ്രതീക്ഷകളും! Brazil | vinicius jr |Haris Nenmara"
  },
  {
    "id": "J-2j706TFXk",
    "title": "ചർച്ചയൊടുങ്ങാതെ ആ ഫൗൾ, പരാതിയുമായി അല്‍ജീരിയ | lionel messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "20K views",
    "summary": "ചർച്ചയൊടുങ്ങാതെ ആ ഫൗൾ, പരാതിയുമായി അല്‍ജീരിയ | lionel messi"
  },
  {
    "id": "vLAWsAovd5s",
    "title": "The 'world-class' overhaul must start from the midfield | Cristiano Ronaldo | Portugal",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "73K views",
    "summary": "The 'world-class' overhaul must start from the midfield | Cristiano Ronaldo | Portugal"
  },
  {
    "id": "dSiiWUH4x50",
    "title": "Messi is at his peak even at 38! | Messi | Argentina vs Algeria | Lionel Messi 200th match | Hari...",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "78K views",
    "summary": "Messi is at his peak even at 38! | Messi | Argentina vs Algeria | Lionel Messi 200th match | Hari..."
  },
  {
    "id": "s_YQu2-Nwt4",
    "title": "കളം നിറഞ്ഞത് എംബാപ്പെ; മനം നിറച്ചത് ഒലിസെ | kylian mbappé | Michael Olise  | France |  Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "35K views",
    "summary": "കളം നിറഞ്ഞത് എംബാപ്പെ; മനം നിറച്ചത് ഒലിസെ | kylian mbappé | Michael Olise  | France |  Haris Nenmara"
  },
  {
    "id": "EMDYYSYPRFI",
    "title": "കളി കഴിഞ്ഞാൽ അപ്പൊ വണ്ടി കേറിക്കോ... US ഇറാനോട് ചെയ്യുന്നത് ശരിയാണോ ? | Iran vs New Zealand",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "13K views",
    "summary": "കളി കഴിഞ്ഞാൽ അപ്പൊ വണ്ടി കേറിക്കോ... US ഇറാനോട് ചെയ്യുന്നത് ശരിയാണോ ? | Iran vs New Zealand"
  },
  {
    "id": "wC_lgdhayJc",
    "title": "Vosinya... it's the name of resistance | spain vs cape verde | Haris Nenmara | Spain",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "63K views",
    "summary": "Vosinya... it's the name of resistance | spain vs cape verde | Haris Nenmara | Spain"
  },
  {
    "id": "B4j697Smbeg",
    "title": "സമുറായികളെ കരുതിയിരുന്നോ... | Japan vs Netherlands | Virgil van Dijk |  Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "28K views",
    "summary": "സമുറായികളെ കരുതിയിരുന്നോ... | Japan vs Netherlands | Virgil van Dijk |  Haris Nenmara | Final Third"
  },
  {
    "id": "-Qxw-uIHWko",
    "title": "ബുവാധിക്കായി റയൽ വല വിരിക്കുമോ ? | ayyoub bouaddi |brazil vs morocco| Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "20K views",
    "summary": "ബുവാധിക്കായി റയൽ വല വിരിക്കുമോ ? | ayyoub bouaddi |brazil vs morocco| Haris Nenmara"
  },
  {
    "id": "FjSYd44TeDA",
    "title": "ബെഞ്ചിൽ പ്രതിഭകൾ  ഏറെ, റോണോയെ എപ്പോൾ കയറ്റണം  | Haris Nenmara | Cristiano Ronaldo | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "77K views",
    "summary": "ബെഞ്ചിൽ പ്രതിഭകൾ  ഏറെ, റോണോയെ എപ്പോൾ കയറ്റണം  | Haris Nenmara | Cristiano Ronaldo | World Cup 2026"
  },
  {
    "id": "auQEbgc3Z8E",
    "title": "ബ്രസീലിന് എവിടെയാണ് പിഴച്ചത് ?  | Haris Nenmara | Brazil vs Morocco | worldcup 2026 | Saibari",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "98K views",
    "summary": "ബ്രസീലിന് എവിടെയാണ് പിഴച്ചത് ?  | Haris Nenmara | Brazil vs Morocco | worldcup 2026 | Saibari"
  },
  {
    "id": "knqmPmyatsQ",
    "title": "പോർച്ചുഗൽ vs അർജന്റീന പോര് ; 3 സാധ്യതകൾ ഇതാ | Haris Nenmara | Argentina vs Portugal | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "40K views",
    "summary": "പോർച്ചുഗൽ vs അർജന്റീന പോര് ; 3 സാധ്യതകൾ ഇതാ | Haris Nenmara | Argentina vs Portugal | World Cup 2026"
  },
  {
    "id": "OKYwObeqTas",
    "title": "മൊറോക്കോയെ അറിയാമല്ലോ അല്ലെ ! | brazil vs morocco | world cup 2026 | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "77K views",
    "summary": "മൊറോക്കോയെ അറിയാമല്ലോ അല്ലെ ! | brazil vs morocco | world cup 2026 | Haris Nenmara"
  },
  {
    "id": "b5tNdvq9q9w",
    "title": "മെസിയെ വീഴ്ത്തുമോ യമാല്‍ ? Lamine yamal | lionel messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "4 months ago",
    "views": "34K views",
    "summary": "മെസിയെ വീഴ്ത്തുമോ യമാല്‍ ? Lamine yamal | lionel messi | Haris Nenmara"
  },
  {
    "id": "qCJFgRXGIV8",
    "title": "Portugal / Spain / Argentina; Who has the best midfield? | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "42K views",
    "summary": "Portugal / Spain / Argentina; Who has the best midfield? | Haris Nenmara"
  },
  {
    "id": "X1vHKJMJfes",
    "title": "അർജന്റീന ; പ്രതിഭകൾ തീരാത്ത കലവറ !| Haris Nenmara | Valentín Barco  | Lionel Scaloni",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "55K views",
    "summary": "അർജന്റീന ; പ്രതിഭകൾ തീരാത്ത കലവറ !| Haris Nenmara | Valentín Barco  | Lionel Scaloni"
  },
  {
    "id": "Atfd54KM8zs",
    "title": "ഇനി പിറക്കുമോ ഇങ്ങനെ ഒരു കാലം ! | Haris Nenmara | Cristiano | Messi | Neymar  james rodriguez",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "23K views",
    "summary": "ഇനി പിറക്കുമോ ഇങ്ങനെ ഒരു കാലം ! | Haris Nenmara | Cristiano | Messi | Neymar  james rodriguez"
  },
  {
    "id": "GrI5vg_GUvE",
    "title": "എൻട്രിക്ക് ബ്രസീലിൻ്റെ എക്സ് ഫാക്ടർ ആകുമോ ? | Haris Nenmara | Endrick Brazil Malayalam | world cup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "34K views",
    "summary": "എൻട്രിക്ക് ബ്രസീലിൻ്റെ എക്സ് ഫാക്ടർ ആകുമോ ? | Haris Nenmara | Endrick Brazil Malayalam | world cup"
  },
  {
    "id": "peGIma19h_M",
    "title": "Spain, Argentina, Portugal; Who will take home the World Cup title? | Haris Nenmara | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "65K views",
    "summary": "Spain, Argentina, Portugal; Who will take home the World Cup title? | Haris Nenmara | World Cup 2026"
  },
  {
    "id": "5tfxBhmryeg",
    "title": "ബ്രസീലിന്റെ  ഗോർഡൻ ജനറേഷനെ ഒറ്റക്ക് തൂക്കിയ സിദാൻ ! | Haris Nenmara | zidane | Brazil | R9 | France",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "45K views",
    "summary": "ബ്രസീലിന്റെ  ഗോർഡൻ ജനറേഷനെ ഒറ്റക്ക് തൂക്കിയ സിദാൻ ! | Haris Nenmara | zidane | Brazil | R9 | France"
  },
  {
    "id": "Hw6mfroCCSg",
    "title": "Nico Paz: Isn't it his time now? | Haris Nenmara | Nico Paz | Argentina | World Cup 2026 | Fifa",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "59K views",
    "summary": "Nico Paz: Isn't it his time now? | Haris Nenmara | Nico Paz | Argentina | World Cup 2026 | Fifa"
  },
  {
    "id": "juxbZ193jqo",
    "title": "What a team France is! | Haris Nenmara | France Squad | Mbappe | Dembele | Olise | WorldCup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "4 months ago",
    "views": "60K views",
    "summary": "What a team France is! | Haris Nenmara | France Squad | Mbappe | Dembele | Olise | WorldCup"
  },
  {
    "id": "5kaMiryJuBA",
    "title": "സഞ്ജുവും വൈഭവും ഓപ്പൺ ചെയ്യുമോ? ഇനി ശ്രേയസ് യുഗം | Haris Nenmara | Vaibhav Suryavanshi| Shreyas Iyer",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "4 months ago",
    "views": "34K views",
    "summary": "സഞ്ജുവും വൈഭവും ഓപ്പൺ ചെയ്യുമോ? ഇനി ശ്രേയസ് യുഗം | Haris Nenmara | Vaibhav Suryavanshi| Shreyas Iyer"
  },
  {
    "id": "8jIEGQ4DKTA",
    "title": "The Messiah arrives... for the final dance | Haris Nenmara | Argentina | Messi | Scaloni | Worldc...",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "85K views",
    "summary": "The Messiah arrives... for the final dance | Haris Nenmara | Argentina | Messi | Scaloni | Worldc..."
  },
  {
    "id": "7RBps4X5kQs",
    "title": "ഫിഫയുടെ പുതിയ നിയമങ്ങൾ കളിക്കാര്‍ക്ക് പണിയാകുമോ ? | Haris Nenmara | Fifa New rules | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "16K views",
    "summary": "ഫിഫയുടെ പുതിയ നിയമങ്ങൾ കളിക്കാര്‍ക്ക് പണിയാകുമോ ? | Haris Nenmara | Fifa New rules | World Cup 2026"
  },
  {
    "id": "soQABPPeOq4",
    "title": "സഞ്ജുവോ അയ്യരോ ;  സൂര്യക്ക് ശേഷം ആര് ? | Haris Nenmara | suryakumar yadhav | sanju samson | T20",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "4 months ago",
    "views": "25K views",
    "summary": "സഞ്ജുവോ അയ്യരോ ;  സൂര്യക്ക് ശേഷം ആര് ? | Haris Nenmara | suryakumar yadhav | sanju samson | T20"
  },
  {
    "id": "jNrGJKLRnys",
    "title": "Riquelme's Big Promises! Will Perez Fall? | Haris Nenmara | Real Madrid | Haland | Rodri | Peres",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "4 months ago",
    "views": "23K views",
    "summary": "Riquelme's Big Promises! Will Perez Fall? | Haris Nenmara | Real Madrid | Haland | Rodri | Peres"
  },
  {
    "id": "HTespSL8j9U",
    "title": "Cristiano is coming... to settle all scores! | Haris Nenmara | Portugal | Cristiano Ronaldo",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "61K views",
    "summary": "Cristiano is coming... to settle all scores! | Haris Nenmara | Portugal | Cristiano Ronaldo"
  },
  {
    "id": "3YcV9y7HQ8w",
    "title": "R9 മൈതാനങ്ങൾക്ക് തീ പിടിപ്പിച്ചിരുന്ന കാലം !  | Haris Nenmara | Ronaldo Nazario | Brazil | Worldcup ",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "66K views",
    "summary": "R9 മൈതാനങ്ങൾക്ക് തീ പിടിപ്പിച്ചിരുന്ന കാലം !  | Haris Nenmara | Ronaldo Nazario | Brazil | Worldcup "
  },
  {
    "id": "TvaT277RICo",
    "title": "15 ആം വയസ്സിൽ കോടികൾ വാരുന്നു ; വൈഭവിന്  പിന്നാലെ വമ്പന്മാർ |Haris Nenmara |Vaibhav Sooryavanshi",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "23K views",
    "summary": "15 ആം വയസ്സിൽ കോടികൾ വാരുന്നു ; വൈഭവിന്  പിന്നാലെ വമ്പന്മാർ |Haris Nenmara |Vaibhav Sooryavanshi"
  },
  {
    "id": "j9Tv6zv0Fm4",
    "title": "Yamal is Coming... To Conquer the World! | Haris Nenmara | Spain | Lamine Yamal | Pedri | World C...",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "4 months ago",
    "views": "99K views",
    "summary": "Yamal is Coming... To Conquer the World! | Haris Nenmara | Spain | Lamine Yamal | Pedri | World C..."
  },
  {
    "id": "231MOap9G0k",
    "title": "With raised arms! Kohli's reign continues | Haris Nenmara | IPL Final | RCB | GT | VIRAT KOHLI",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "44K views",
    "summary": "With raised arms! Kohli's reign continues | Haris Nenmara | IPL Final | RCB | GT | VIRAT KOHLI"
  },
  {
    "id": "lNGQPpECao8",
    "title": "ആ പെനാൽറ്റി ഗബ്രിയേലിന്റെ എത്ര ഉറക്കങ്ങൾ കെടുത്തും  | Haris Nenmara | Arsenal | UCL | Psg",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "28K views",
    "summary": "ആ പെനാൽറ്റി ഗബ്രിയേലിന്റെ എത്ര ഉറക്കങ്ങൾ കെടുത്തും  | Haris Nenmara | Arsenal | UCL | Psg"
  },
  {
    "id": "8-YQO5i0GsQ",
    "title": "ഇംഗ്ലണ്ടിനെതിരെ  ഇന്ത്യൻ നിരയിൽ വൈഭവ് ഉണ്ടാവുമോ ? | Haris Nenmara | Final Third |",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "4 months ago",
    "views": "59K views",
    "summary": "ഇംഗ്ലണ്ടിനെതിരെ  ഇന്ത്യൻ നിരയിൽ വൈഭവ് ഉണ്ടാവുമോ ? | Haris Nenmara | Final Third |"
  },
  {
    "id": "UisRlhU-J6I",
    "title": "വൈഭവിന്റെ   ഒറ്റയാൾ പോരാട്ടങ്ങൾ...| Haris Nenmara | Final Third | Vaibhav Sooryavanshi | IPL | RR",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "39K views",
    "summary": "വൈഭവിന്റെ   ഒറ്റയാൾ പോരാട്ടങ്ങൾ...| Haris Nenmara | Final Third | Vaibhav Sooryavanshi | IPL | RR"
  },
  {
    "id": "4bcLakGx91k",
    "title": "നെയ്മർ... പ്രതീക്ഷയുടെ  ആ തുരുത്ത്..| Haris Nenmara | Neymar | wowrldcup 2022 | Brazil | Final Third",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "46K views",
    "summary": "നെയ്മർ... പ്രതീക്ഷയുടെ  ആ തുരുത്ത്..| Haris Nenmara | Neymar | wowrldcup 2022 | Brazil | Final Third"
  },
  {
    "id": "QihHLMxv09o",
    "title": "അൽവാരെസ് കൂടെ വന്നാൽ ബാഴ്‌സയെ പിടിച്ചാൽ കിട്ടില്ല  | Haris Nenmara | Final Third | Anthony Gordon",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "45K views",
    "summary": "അൽവാരെസ് കൂടെ വന്നാൽ ബാഴ്‌സയെ പിടിച്ചാൽ കിട്ടില്ല  | Haris Nenmara | Final Third | Anthony Gordon"
  },
  {
    "id": "eQZ6NO87XuQ",
    "title": "Does Carlo have the team to win the Cup? | Haris Nenmara | Final Third | Brazil | Neymar | WC",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "110K views",
    "summary": "Does Carlo have the team to win the Cup? | Haris Nenmara | Final Third | Brazil | Neymar | WC"
  },
  {
    "id": "5kmNPjsY62g",
    "title": "ഗെയിലിൻ്റെ റെക്കോർഡും തൂക്കി ! വൈഭവ് ഇതെന്ത് ഭാവിച്ച് | Haris Nenmara | IPL | Vaibhav Sooryavanshi",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "55K views",
    "summary": "ഗെയിലിൻ്റെ റെക്കോർഡും തൂക്കി ! വൈഭവ് ഇതെന്ത് ഭാവിച്ച് | Haris Nenmara | IPL | Vaibhav Sooryavanshi"
  },
  {
    "id": "cs5u676sJIg",
    "title": "RCB ക്ക് മുകളിൽ ഒരു ടീമിനെ വക്കടാ... ! | Haris Nenmara | Final Third | IPL | Virat Kohli | Playoff",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "23K views",
    "summary": "RCB ക്ക് മുകളിൽ ഒരു ടീമിനെ വക്കടാ... ! | Haris Nenmara | Final Third | IPL | Virat Kohli | Playoff"
  },
  {
    "id": "8OqBdc0q6UI",
    "title": "ഇന്നലെ കഴിഞ്ഞത് പോലെ ലുസൈലിലെ ആ രാത്രി... | Haris Nenmara | Lionel Messi | Final Third",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "70K views",
    "summary": "ഇന്നലെ കഴിഞ്ഞത് പോലെ ലുസൈലിലെ ആ രാത്രി... | Haris Nenmara | Lionel Messi | Final Third"
  },
  {
    "id": "UhcNGtYuCKk",
    "title": "Portugal must win this World Cup for CR7! | Final Third | Haris Nenmara | Cristiano Ronaldo",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "63K views",
    "summary": "Portugal must win this World Cup for CR7! | Final Third | Haris Nenmara | Cristiano Ronaldo"
  }
],

  shorts: [
    {
      "id": "CurjUQaUXLM",
      "title": "2026 ലെ ഏറ്റവും മികച്ച റയൽ മാഡ്രിഡ് മൊമെൻ്റ് | Real Madrid  | Kylian Mbappe",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "7 hours ago",
      "views": "837 views",
      "summary": "2026 ലെ ഏറ്റവും മികച്ച റയൽ മാഡ്രിഡ് മൊമെൻ്റ് | Real Madrid  | Kylian Mbappe"
    },
    {
      "id": "SZn1K-8ky_A",
      "title": "അവൻ വന്നൂ  | jj Gabriel",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "8 hours ago",
      "views": "1.1K views",
      "summary": "അവൻ വന്നൂ  | jj Gabriel"
    },
    {
      "id": "z54hDOw2quo",
      "title": "കംബാക്ക് സഞ്ജുവിന്‍റെ DNA യിലുള്ളതാണ്... തിരിച്ച് വരും ! Sanju samson | t20 world cup 2026",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "2 days ago",
      "views": "2.9K views",
      "summary": "കംബാക്ക് സഞ്ജുവിന്‍റെ DNA യിലുള്ളതാണ്... തിരിച്ച് വരും ! Sanju samson | t20 world cup 2026"
    },
    {
      "id": "wcojd8r9beY",
      "title": "ഇത് എന്തിൻ്റെ കുഞ്ഞാണാവോ ! Vaibhav Suryavanshi",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "4 days ago",
      "views": "22K views",
      "summary": "ഇത് എന്തിൻ്റെ കുഞ്ഞാണാവോ ! Vaibhav Suryavanshi"
    },
    {
      "id": "99F07HOMOfE",
      "title": "ആഴ്സണലിന് വിനിയെ വേണം?",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "8.8K views",
      "summary": "ആഴ്സണലിന് വിനിയെ വേണം?"
    },
    {
      "id": "N6OPBDyHpJA",
      "title": "വാട്ടർ ബോയ് ആയി തുടരുക !",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "2 weeks ago",
      "views": "27K views",
      "summary": "വാട്ടർ ബോയ് ആയി തുടരുക !"
    },
    {
      "id": "rJCJE0geA8c",
      "title": "അത്ര പെട്ടന്ന് പറിച്ചെറിയാനാവുന്ന ബന്ധമല്ലല്ലോ അത് | MS Dhoni Retirement | Chennai Super Kings",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "3.4K views",
      "summary": "അത്ര പെട്ടന്ന് പറിച്ചെറിയാനാവുന്ന ബന്ധമല്ലല്ലോ അത് | MS Dhoni Retirement | Chennai Super Kings"
    },
    {
      "id": "dm1OOkaThOA",
      "title": "ധോണി ബാക്കിയാക്കുന്ന ഓർമകൾ | MS Dhoni Retirement | Chennai Super Kings | Haris Nenmara",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "2.6K views",
      "summary": "ധോണി ബാക്കിയാക്കുന്ന ഓർമകൾ | MS Dhoni Retirement | Chennai Super Kings | Haris Nenmara"
    },
    {
      "id": "IiT1rwxikiM",
      "title": "ആഴ്സണലിന് എന്‍ട്രിക്കിനെ വേണം ?",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "6 days ago",
      "views": "1.7K views",
      "summary": "ആഴ്സണലിന് എന്‍ട്രിക്കിനെ വേണം ?"
    },
    {
      "id": "g0RC827MuGs",
      "title": "ഗണ്ണേഴ്സിനോട് കണക്ക് തീര്‍ക്കുമോ റയല്‍?",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "6 days ago",
      "views": "3.9K views",
      "summary": "ഗണ്ണേഴ്സിനോട് കണക്ക് തീര്‍ക്കുമോ റയല്‍?"
    },
    {
      "id": "8HmSU9CUQM4",
      "title": "ഞെട്ടിച് വീരുവിന്റെ മകൻ  ആര്യവീർ",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "14K views",
      "summary": "ഞെട്ടിച് വീരുവിന്റെ മകൻ  ആര്യവീർ"
    },
    {
      "id": "TtKNs-npJwg",
      "title": "സിമിയോണി ഒന്നും മറക്കില്ല | Cristiano Ronaldo",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "7.3K views",
      "summary": "സിമിയോണി ഒന്നും മറക്കില്ല | Cristiano Ronaldo"
    },
    {
      "id": "S8ZdCfcEGvI",
      "title": "റോണോയുടെ റിവഞ്ചുകൾ| Cristiano Ronaldo | CR7",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "1 week ago",
      "views": "2.7K views",
      "summary": "റോണോയുടെ റിവഞ്ചുകൾ| Cristiano Ronaldo | CR7"
    },
    {
      "id": "3Qm2nFvl1Do",
      "title": "മറക്കില്ല  റോണോ |  Cristiano ronaldo retires | Cr7 | Portugal |",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "3 days ago",
      "views": "8.3K views",
      "summary": "മറക്കില്ല  റോണോ |  Cristiano ronaldo retires | Cr7 | Portugal |"
    },
    {
      "id": "r3RzaPq1Bw4",
      "title": "റയല്‍.... റെമോന്‍ടാഡ... റിപ്പീറ്റ് ! Real Madrid",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "3 days ago",
      "views": "3.6K views",
      "summary": "റയല്‍.... റെമോന്‍ടാഡ... റിപ്പീറ്റ് ! Real Madrid"
    },
    {
      "id": "XsRVZuiOz7k",
      "title": "CR 7 ഫുട്ബോള്‍ ലോകത്തെ കാല്‍ക്കീഴിലാക്കിയ കാലം | Cristiano ronaldo | cr7",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "3 days ago",
      "views": "3.5K views",
      "summary": "CR 7 ഫുട്ബോള്‍ ലോകത്തെ കാല്‍ക്കീഴിലാക്കിയ കാലം | Cristiano ronaldo | cr7"
    },
    {
      "id": "iw2M1HMC9EM",
      "title": "നന്ദി റോണോ",
      "sport": "football",
      "playlistId": "latest",
      "playlistTitle": "Latest Release",
      "published": "4 days ago",
      "views": "25K views",
      "summary": "നന്ദി റോണോ"
    },
  {
    "id": "toNCSffME6s",
    "title": "October 18, 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 days ago",
    "views": "3.4K views",
    "summary": "October 18, 2026"
  },
  {
    "id": "A-WIE7hWUyc",
    "title": "October 18, 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 days ago",
    "views": "1.8K views",
    "summary": "October 18, 2026"
  },
  {
    "id": "m59AgxrQ14o",
    "title": "ബാഴ്സയെ ആര് പിടിച്ച് കെട്ടും ? Barcelona | Lamine Yamal | Rodri | Hansi Flick",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 days ago",
    "views": "18K views",
    "summary": "ബാഴ്സയെ ആര് പിടിച്ച് കെട്ടും ? Barcelona | Lamine Yamal | Rodri | Hansi Flick"
  },
  {
    "id": "64qoHPJnLiU",
    "title": "ഇത് റയലാണ്... ഇവിടെ ഇങ്ങനെ ഒക്കെയാണ്",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "6 days ago",
    "views": "1.1K views",
    "summary": "ഇത് റയലാണ്... ഇവിടെ ഇങ്ങനെ ഒക്കെയാണ്"
  },
  {
    "id": "VnSVz-2nFUo",
    "title": "യമാല്‍ ആരാണെന്ന് മനസിലായോ സാറേ? Lamine Yamal",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "7 days ago",
    "views": "8.1K views",
    "summary": "യമാല്‍ ആരാണെന്ന് മനസിലായോ സാറേ? Lamine Yamal"
  },
  {
    "id": "CriSu9B0l3o",
    "title": "സെനഗലിൽ നിന്നൊരു മാണിക്യം !",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "10 days ago",
    "views": "10K views",
    "summary": "സെനഗലിൽ നിന്നൊരു മാണിക്യം !"
  },
  {
    "id": "jcNlAX61XPk",
    "title": "യുഗാന്ത്യം | Messi | Last dance | Argentina | farewell match",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "യുഗാന്ത്യം | Messi | Last dance | Argentina | farewell match"
  },
  {
    "id": "7rU23mHRkVA",
    "title": "വന്നൂ അവർ വന്നൂ | KBFC | MANJAPPADA",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "വന്നൂ അവർ വന്നൂ | KBFC | MANJAPPADA"
  },
  {
    "id": "Pm_BM-2fG3w",
    "title": "വൈഭവിനെ പരിഹസിച്ച് സായിം... പ്രതികാരം ഇങ്ങനെ |  | India vs Pakistan",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "വൈഭവിനെ പരിഹസിച്ച് സായിം... പ്രതികാരം ഇങ്ങനെ |  | India vs Pakistan"
  },
  {
    "id": "Kw67lPjMtGg",
    "title": "സഹലിൻ്റെ നട്മഗ് ; വില്യംസിൻ്റെ വേഗപ്പാച്ചിലുകൾ; ഇതാ മാറ്റത്തിൻ്റെ കൊടുങ്കാറ്റ് | | India vs Brazil",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "സഹലിൻ്റെ നട്മഗ് ; വില്യംസിൻ്റെ വേഗപ്പാച്ചിലുകൾ; ഇതാ മാറ്റത്തിൻ്റെ കൊടുങ്കാറ്റ് | | India vs Brazil"
  },
  {
    "id": "dcA3nEqFmZU",
    "title": "400 ഒക്കെ എന്ത്.. അടിച്ച് തൂഫാനാക്കി !",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "400 ഒക്കെ എന്ത്.. അടിച്ച് തൂഫാനാക്കി !"
  },
  {
    "id": "_rccklf8LqU",
    "title": "റോണോ യുഗം അവസാനിക്കുന്നു !| | cr7 | portugal",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "2 wk ago",
    "views": "10K views",
    "summary": "റോണോ യുഗം അവസാനിക്കുന്നു !| | cr7 | portugal"
  },
  {
    "id": "SAninhJhkHw",
    "title": "സഞ്ജു ഇവിടെയൊക്കെ തന്നെ കാണും| sanju samson",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജു ഇവിടെയൊക്കെ തന്നെ കാണും| sanju samson"
  },
  {
    "id": "IDB-kIa-Q0w",
    "title": "സഞ്ജു ഇവിടെയൊക്കെ തന്നെ കാണും... | Sanju Samson",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സഞ്ജു ഇവിടെയൊക്കെ തന്നെ കാണും... | Sanju Samson"
  },
  {
    "id": "zpUJlZ5vIqQ",
    "title": "എല്ലാം കഴിഞ്ഞ് മാപ്പും കൊണ്ട് വന്നേക്കുന്നു !",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "എല്ലാം കഴിഞ്ഞ് മാപ്പും കൊണ്ട് വന്നേക്കുന്നു !"
  },
  {
    "id": "sHpGWQZ2TpI",
    "title": "റഫീന്യയില്ലാത്ത ബാലന്‍ദ്യോര്‍ ചുരുക്കപ്പട്ടിക | Raphinha",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "റഫീന്യയില്ലാത്ത ബാലന്‍ദ്യോര്‍ ചുരുക്കപ്പട്ടിക | Raphinha"
  },
  {
    "id": "M9LIu0SkvRs",
    "title": "ഒഡഗാര്‍ഡ് നിറയുന്നു; ഇത് ഗണ്ണേഴ്സിന്‍റെ റെമോന്‍ടാഡ | Arsenal vs Chelsea | martin odegaard",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ഒഡഗാര്‍ഡ് നിറയുന്നു; ഇത് ഗണ്ണേഴ്സിന്‍റെ റെമോന്‍ടാഡ | Arsenal vs Chelsea | martin odegaard"
  },
  {
    "id": "UsCSX9iGrS8",
    "title": "മെസി മോറീന്യോയെ ഉറക്കിയ രാത്രി | Lionel Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മെസി മോറീന്യോയെ ഉറക്കിയ രാത്രി | Lionel Messi"
  },
  {
    "id": "TCVU4HhLDfg",
    "title": "ഗോര്‍ഡന്‍ നിറയുന്ന ബാഴ്സ | Anthony Gordon",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ഗോര്‍ഡന്‍ നിറയുന്ന ബാഴ്സ | Anthony Gordon"
  },
  {
    "id": "Ba3xWB-ECSA",
    "title": "മെസി ഈ മൈതാനങ്ങളില്‍ ബാക്കിയാക്കുന്നത്...| Lionel Messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മെസി ഈ മൈതാനങ്ങളില്‍ ബാക്കിയാക്കുന്നത്...| Lionel Messi | Haris Nenmara"
  },
  {
    "id": "m_cPMk1VEhk",
    "title": "മൗറിഞ്ഞോ പെപ്പിനെ വീഴ്ത്തിയ രാത്രി  | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "മൗറിഞ്ഞോ പെപ്പിനെ വീഴ്ത്തിയ രാത്രി  | Haris Nenmara | Final Third"
  },
  {
    "id": "17Pa0lQIGx0",
    "title": "സിറാജ് എന്ന ടീം മാൻ.. Mohammed Siraj",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സിറാജ് എന്ന ടീം മാൻ.. Mohammed Siraj"
  },
  {
    "id": "O6u3djLzaJ0",
    "title": "പറഞ്ഞ് വിടടേ...| Julian Alvarez",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "പറഞ്ഞ് വിടടേ...| Julian Alvarez"
  },
  {
    "id": "AIAW1N_zlLo",
    "title": "അല്‍വാരസിനെ അത്ലറ്റിക്കോ ഇനിയും ഇങ്ങനെ പിടിച്ച് നിര്‍ത്തുന്നത് എന്തിനാണ് |  julian alvarez",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "അല്‍വാരസിനെ അത്ലറ്റിക്കോ ഇനിയും ഇങ്ങനെ പിടിച്ച് നിര്‍ത്തുന്നത് എന്തിനാണ് |  julian alvarez"
  },
  {
    "id": "O4ToLj6B35M",
    "title": "സിറാജാണോ സെഞ്ച്വറിയടിച്ചത് ! അയാള്‍ ഇങ്ങനെയൊക്കെയാണ് | Mohammed Siraj | Dhruv Jurel",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സിറാജാണോ സെഞ്ച്വറിയടിച്ചത് ! അയാള്‍ ഇങ്ങനെയൊക്കെയാണ് | Mohammed Siraj | Dhruv Jurel"
  },
  {
    "id": "jYaYoQotDyc",
    "title": "എസ്പിയെ വെറുതെ തൂക്കിയതല്ല ! | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "എസ്പിയെ വെറുതെ തൂക്കിയതല്ല ! | Haris Nenmara | Final Third"
  },
  {
    "id": "_rhxQ3hov10",
    "title": "സ്റ്റാർക്കിന്റെ പ്രതികാരം  |",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "സ്റ്റാർക്കിന്റെ പ്രതികാരം  |"
  },
  {
    "id": "LOzGOjUa8As",
    "title": "ലോകകപ്പിന് ഈ ടീം സെറ്റാണ് ! Sanju Samson | Vaibhav suryavanshi | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "1 mo ago",
    "views": "10K views",
    "summary": "ലോകകപ്പിന് ഈ ടീം സെറ്റാണ് ! Sanju Samson | Vaibhav suryavanshi | Haris Nenmara"
  },
  {
    "id": "LWaRbgu39CE",
    "title": "ബാഴ്‌സയെ ഇനി പിടിച്ചാൽ കിട്ടില്ല | Haris Nenmara | barcelona | rodri |",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "25K views",
    "summary": "ബാഴ്‌സയെ ഇനി പിടിച്ചാൽ കിട്ടില്ല | Haris Nenmara | barcelona | rodri |"
  },
  {
    "id": "LjW-5wR0oXk",
    "title": "മോറീന്യോയുടെ ഉള്ളില്‍ ഇപ്പോഴും ആ പഴയ വീറുണ്ടോ? jose mourinho",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "3.9K views",
    "summary": "മോറീന്യോയുടെ ഉള്ളില്‍ ഇപ്പോഴും ആ പഴയ വീറുണ്ടോ? jose mourinho"
  },
  {
    "id": "B1jFnZiQVk8",
    "title": "മോറീന്യോ റയലിനെ രക്ഷിക്കുമോ? | jose mourinho | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "1.1K views",
    "summary": "മോറീന്യോ റയലിനെ രക്ഷിക്കുമോ? | jose mourinho | Haris Nenmara"
  },
  {
    "id": "zAQU57tZYho",
    "title": "റോഡ്രിക്കായി പിടിവലി , Rodri | Barcelona | Real Madrid",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "7.3K views",
    "summary": "റോഡ്രിക്കായി പിടിവലി , Rodri | Barcelona | Real Madrid"
  },
  {
    "id": "mTZv0arxedA",
    "title": "ഫെറാന്‍ പോകും ! ബാർസക്ക് മറ്റ് പ്ലാനുകൾ ഒന്നുമില്ലേ ?| FC Barcelona | Julián Alvarez",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "4.4K views",
    "summary": "ഫെറാന്‍ പോകും ! ബാർസക്ക് മറ്റ് പ്ലാനുകൾ ഒന്നുമില്ലേ ?| FC Barcelona | Julián Alvarez"
  },
  {
    "id": "sp4yUzvd4Bw",
    "title": "സാബി രണ്ടും കൽപ്പിച്ചാണ്  | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "2 months ago",
    "views": "8K views",
    "summary": "സാബി രണ്ടും കൽപ്പിച്ചാണ്  | Haris Nenmara | Final Third"
  },
  {
    "id": "2L43uYMb2Pk",
    "title": "രഹാനെയുടെ ഗാബ ഇതിഹാസം | Haris Nenmara |  Rahane | Virat",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "17K views",
    "summary": "രഹാനെയുടെ ഗാബ ഇതിഹാസം | Haris Nenmara |  Rahane | Virat"
  },
  {
    "id": "a8E47Q3zpG4",
    "title": "റയൽ ഇതെന്ത് ഭാവിച്ചാണ് ! | Haris Nenmara | Real madrid | José Mourinho",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "11K views",
    "summary": "റയൽ ഇതെന്ത് ഭാവിച്ചാണ് ! | Haris Nenmara | Real madrid | José Mourinho"
  },
  {
    "id": "CcWXPvcP2w4",
    "title": "മൊറീഞ്ഞോക്കും വിനി റയലിൽ തുടരാനാണ് ആഗ്രഹം  | Vinicius jr Transfer Rumors | Arsenal",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "8.6K views",
    "summary": "മൊറീഞ്ഞോക്കും വിനി റയലിൽ തുടരാനാണ് ആഗ്രഹം  | Vinicius jr Transfer Rumors | Arsenal"
  },
  {
    "id": "qq5mTPe5Ik0",
    "title": "120 മില്യൺ ഉള്ള മുതലൊക്കെ ഉണ്ടോ എന്ന് ചോദിക്കുന്നവരോട് | Haris Nenmara | Real madrid |",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "27K views",
    "summary": "120 മില്യൺ ഉള്ള മുതലൊക്കെ ഉണ്ടോ എന്ന് ചോദിക്കുന്നവരോട് | Haris Nenmara | Real madrid |"
  },
  {
    "id": "DiYzcDBPfmc",
    "title": "സഞ്ജുവിനും അഭിഷേകിനും രണ്ട് നീതികൾ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "6.8K views",
    "summary": "സഞ്ജുവിനും അഭിഷേകിനും രണ്ട് നീതികൾ"
  },
  {
    "id": "YY4As-EsuO0",
    "title": "വിനി പോകുമോ ? | Haris Nenmara | vinicius jr | arsenal | realmadrid",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "2 months ago",
    "views": "18K views",
    "summary": "വിനി പോകുമോ ? | Haris Nenmara | vinicius jr | arsenal | realmadrid"
  },
  {
    "id": "XEUpXFlEXOM",
    "title": "സഞ്ജുവിനും അഭിഷേകിനും  രണ്ട് നീതികൾ !| Haris Nenmara | sanju samson",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "2 months ago",
    "views": "37K views",
    "summary": "സഞ്ജുവിനും അഭിഷേകിനും  രണ്ട് നീതികൾ !| Haris Nenmara | sanju samson"
  },
  {
    "id": "F-oQjTjdQxU",
    "title": "റയലിന് റോഡ്രിയെ  വേണ്ടേ ? | Real madrid | Rodri |  Barcelona | Julien Alvares | Haris Nenmara |",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "2 months ago",
    "views": "24K views",
    "summary": "റയലിന് റോഡ്രിയെ  വേണ്ടേ ? | Real madrid | Rodri |  Barcelona | Julien Alvares | Haris Nenmara |"
  },
  {
    "id": "kR2k_ZnnUPw",
    "title": "കൊല തൂക്ക്  | Haris Nenmara | Argentina vs spain | Leo messi | Yamal | Rodri",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "31K views",
    "summary": "കൊല തൂക്ക്  | Haris Nenmara | Argentina vs spain | Leo messi | Yamal | Rodri"
  },
  {
    "id": "NX9MBbn2qbI",
    "title": "Age is just a number here ..... #worldcup2026 #malayalamfootball #footballanalysis",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "61K views",
    "summary": "Age is just a number here ..... #worldcup2026 #malayalamfootball #footballanalysis"
  },
  {
    "id": "s5ru638Cd8w",
    "title": "മഹായുദ്ധം| Argentina vs england | Bellingam vs messi | tuchel vs scaloni| #worldcup2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "27K views",
    "summary": "മഹായുദ്ധം| Argentina vs england | Bellingam vs messi | tuchel vs scaloni| #worldcup2026"
  },
  {
    "id": "hckhlh6QqdM",
    "title": "He is like a fine wine that gets better with age Messi | Argentina vs Egypt |",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "29K views",
    "summary": "He is like a fine wine that gets better with age Messi | Argentina vs Egypt |"
  },
  {
    "id": "9YiZaU4yZrE",
    "title": "എംബാപ്പെ യമാലിനെ കാത്തിരിക്കുന്നു ! | Mbappe | Lamin yamal | Semi Fianal |  Haris Nenmara",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "3 months ago",
    "views": "43K views",
    "summary": "എംബാപ്പെ യമാലിനെ കാത്തിരിക്കുന്നു ! | Mbappe | Lamin yamal | Semi Fianal |  Haris Nenmara"
  },
  {
    "id": "TzQbWK2Q68k",
    "title": "ജൂഡ് ബില്ലിങ്ങാങ്ഹാം ഇംഗ്ലണ്ടിന്റെ സേവിയർ ആയ മത്സരം  England vs Norway | Bellingham | Haaland",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "10K views",
    "summary": "ജൂഡ് ബില്ലിങ്ങാങ്ഹാം ഇംഗ്ലണ്ടിന്റെ സേവിയർ ആയ മത്സരം  England vs Norway | Bellingham | Haaland"
  },
  {
    "id": "DcpnWmxVNMc",
    "title": "തല ഉയർത്തിപിടിച്ചാണ് മടക്കം  | Haris Nenmara | haaland | Norway | England",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "11K views",
    "summary": "തല ഉയർത്തിപിടിച്ചാണ് മടക്കം  | Haris Nenmara | haaland | Norway | England"
  },
  {
    "id": "_aDZv8aFDhs",
    "title": "അല്‍വാരസ് ബാക്ക്; ഈ കളി മതിയോ !| Haris Nenmara |  messi | argentina | alvares | scaloni",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "57K views",
    "summary": "അല്‍വാരസ് ബാക്ക്; ഈ കളി മതിയോ !| Haris Nenmara |  messi | argentina | alvares | scaloni"
  },
  {
    "id": "f9B8aDYb-Qk",
    "title": "ഫ്രാന്‍സ് - അര്‍ജന്‍റീന ഫൈനല്‍ ആവര്‍ത്തിക്കുമോ ? | France | Kylian Mbappé | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "20K views",
    "summary": "ഫ്രാന്‍സ് - അര്‍ജന്‍റീന ഫൈനല്‍ ആവര്‍ത്തിക്കുമോ ? | France | Kylian Mbappé | Haris Nenmara"
  },
  {
    "id": "UKJBBJ5gcCs",
    "title": "ലോങ്ങ് പ്ലാനുകളിൽ സഞ്ജു ഇല്ല  | Haris Nenmara | Final Third",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "3 months ago",
    "views": "43K views",
    "summary": "ലോങ്ങ് പ്ലാനുകളിൽ സഞ്ജു ഇല്ല  | Haris Nenmara | Final Third"
  },
  {
    "id": "_yDWfFbd4W0",
    "title": "തന്നെ പ്രണയിക്കുന്ന മനുഷ്യരോളം തന്നെ ഹേയ്റ്റേഴ്സിനെയും ഉണ്ടാക്കിയിട്ടുണ്ടായാൾ | Cristiano | Haters",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "8K views",
    "summary": "തന്നെ പ്രണയിക്കുന്ന മനുഷ്യരോളം തന്നെ ഹേയ്റ്റേഴ്സിനെയും ഉണ്ടാക്കിയിട്ടുണ്ടായാൾ | Cristiano | Haters"
  },
  {
    "id": "1aojiq27yIM",
    "title": "2018 ലോകകപ്പിലാണ് ഇതേ സ്പെയിനാണ് മുന്നിൽ  | Cristiano | portugal |  Haris Nenmara | Spain",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "8.3K views",
    "summary": "2018 ലോകകപ്പിലാണ് ഇതേ സ്പെയിനാണ് മുന്നിൽ  | Cristiano | portugal |  Haris Nenmara | Spain"
  },
  {
    "id": "BRMB_Ppk3RA",
    "title": "ഇത് സിനിമാ കഥകളെ വെല്ലുന്ന ത്രില്ലര്‍ ! | Argentina vs Egypt | Lionel messi | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "38K views",
    "summary": "ഇത് സിനിമാ കഥകളെ വെല്ലുന്ന ത്രില്ലര്‍ ! | Argentina vs Egypt | Lionel messi | Haris Nenmara"
  },
  {
    "id": "eBVBA3ZwWfQ",
    "title": "2016 യൂറോ കപ്പ് എനിക്ക് ലോകകപ്പിന് തുല്യമാണ് | | Cristiano | portugal |  Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "35K views",
    "summary": "2016 യൂറോ കപ്പ് എനിക്ക് ലോകകപ്പിന് തുല്യമാണ് | | Cristiano | portugal |  Haris Nenmara"
  },
  {
    "id": "U8epBaOwUlM",
    "title": "റോണോ ഒഴിച്ചിട്ട മൈതാനം  | cristiano | worldcup 2026 |  Haris Nenmara | Final Third | Last dance",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "8.8K views",
    "summary": "റോണോ ഒഴിച്ചിട്ട മൈതാനം  | cristiano | worldcup 2026 |  Haris Nenmara | Final Third | Last dance"
  },
  {
    "id": "FKGL6YJqilY",
    "title": "മറക്കില്ല നെയ്മർ | Neymar | Haris Nenmara | Final Third | Brazil | Neymar jr",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "14K views",
    "summary": "മറക്കില്ല നെയ്മർ | Neymar | Haris Nenmara | Final Third | Brazil | Neymar jr"
  },
  {
    "id": "h6ailyv5q-M",
    "title": "ഇക്കളി തീക്കളി ! | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "15K views",
    "summary": "ഇക്കളി തീക്കളി ! | Haris Nenmara | Final Third"
  },
  {
    "id": "YIsqKakoVm8",
    "title": "കാനറിപ്പടയുടെ ദൗർബല്യങ്ങളെ തിരിച്ചറിഞ്ഞാവും സോൾബെക്കൻറെ കരുനീക്കങ്ങൾ  | Brazil vs Norway | Ancelotti",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "26K views",
    "summary": "കാനറിപ്പടയുടെ ദൗർബല്യങ്ങളെ തിരിച്ചറിഞ്ഞാവും സോൾബെക്കൻറെ കരുനീക്കങ്ങൾ  | Brazil vs Norway | Ancelotti"
  },
  {
    "id": "vOWmeP_B72k",
    "title": "Don Carlo We are Coming for you | Brazil vs Norway | Ancelotti | haaland | Haris Nenmara | Neymar",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "26K views",
    "summary": "Don Carlo We are Coming for you | Brazil vs Norway | Ancelotti | haaland | Haris Nenmara | Neymar"
  },
  {
    "id": "AfvoOzVJbmc",
    "title": "കാബോ വെർദെ ഇത്തിരികുഞ്ഞൻ  ടീമാണെന്ന് പറഞ്ഞാൽ അത് കള്ളമായി പോവും  | Argentina | Cape verde | Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "10K views",
    "summary": "കാബോ വെർദെ ഇത്തിരികുഞ്ഞൻ  ടീമാണെന്ന് പറഞ്ഞാൽ അത് കള്ളമായി പോവും  | Argentina | Cape verde | Messi"
  },
  {
    "id": "IG6nBTMpaGg",
    "title": "കാബോ വേര്‍ഡേ; അടങ്ങാത്ത പോരാട്ട വീര്യത്തിന്‍റെ പേര് | Argentina vs Cabo verde | Lionel Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "7.5K views",
    "summary": "കാബോ വേര്‍ഡേ; അടങ്ങാത്ത പോരാട്ട വീര്യത്തിന്‍റെ പേര് | Argentina vs Cabo verde | Lionel Messi"
  },
  {
    "id": "dvlE6SlbpmM",
    "title": "Harry Kane is here.. | england vs congo | Haris Nenmara#england #worldcup2026 #harrykane",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "2.4K views",
    "summary": "Harry Kane is here.. | england vs congo | Haris Nenmara#england #worldcup2026 #harrykane"
  },
  {
    "id": "DabN_OqLjOM",
    "title": "The best Number 10 so far... | France |  Olise | Mbappe | worldcup 2026 | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "15K views",
    "summary": "The best Number 10 so far... | France |  Olise | Mbappe | worldcup 2026 | Haris Nenmara"
  },
  {
    "id": "uus_ABGon7M",
    "title": "ഒലിസെ... ദ മാസ്ട്രോ | Haris Nenmara | Final Third | France | Olise | real madrid",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "33K views",
    "summary": "ഒലിസെ... ദ മാസ്ട്രോ | Haris Nenmara | Final Third | France | Olise | real madrid"
  },
  {
    "id": "xed6Hdiqgwk",
    "title": "ഡഗൗട്ടിലിരുന്ന നെയ്മർ കാസിക്കരികിലേക്ക് ഓടിയെത്തി | | brazil vs japan | Carlo Ancelotti | worldcup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "35K views",
    "summary": "ഡഗൗട്ടിലിരുന്ന നെയ്മർ കാസിക്കരികിലേക്ക് ഓടിയെത്തി | | brazil vs japan | Carlo Ancelotti | worldcup"
  },
  {
    "id": "bgbhFCWfilA",
    "title": "ഒറ്റപ്പേര്  ഡോൺ കാർലോ | Brazil vs Japan | Haris Nenmara | Final Third | casemiro | anceloti",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "33K views",
    "summary": "ഒറ്റപ്പേര്  ഡോൺ കാർലോ | Brazil vs Japan | Haris Nenmara | Final Third | casemiro | anceloti"
  },
  {
    "id": "Dc6ubUfAu3A",
    "title": "കഥ ഇനിയാണ് ആരംഭിക്കുന്നത് ! | Vinicius | Neymar| Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnHsNkojNOoKGYrBITpb_ksS",
    "playlistTitle": "Real Madrid",
    "published": "3 months ago",
    "views": "15K views",
    "summary": "കഥ ഇനിയാണ് ആരംഭിക്കുന്നത് ! | Vinicius | Neymar| Haris Nenmara | Final Third"
  },
  {
    "id": "uPg57DVs-4I",
    "title": "ലിയോയെ കുറിച്ച് ഇനിയെന്ത് പറയാനാണ് ? | Messi | Argentina vs Austria | Penalty miss | Haris Nenmara",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "34K views",
    "summary": "ലിയോയെ കുറിച്ച് ഇനിയെന്ത് പറയാനാണ് ? | Messi | Argentina vs Austria | Penalty miss | Haris Nenmara"
  },
  {
    "id": "h4iLoaoGnQg",
    "title": "കന്നവാരോയുടെ കുട്ടികളെ പോർച്ചുഗൽ കുറച്ച് കാണില്ല | Portugal vs Uzbekistan | Cristiano Ronaldo",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "3 months ago",
    "views": "28K views",
    "summary": "കന്നവാരോയുടെ കുട്ടികളെ പോർച്ചുഗൽ കുറച്ച് കാണില്ല | Portugal vs Uzbekistan | Cristiano Ronaldo"
  },
  {
    "id": "c-Dq1IUGCQY",
    "title": "ചൊറിയാൻ വന്നവരെ മാന്തി വിട്ട് വൈഭവ്",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "3 months ago",
    "views": "117K views",
    "summary": "ചൊറിയാൻ വന്നവരെ മാന്തി വിട്ട് വൈഭവ്"
  },
  {
    "id": "gqV7f6PGOGg",
    "title": "റോബർട്ടോ മാർട്ടിനെസ് ഈ ടീമിൽ എന്ത് കെമിസ്ട്രി ആൺ ഫിൽ ചെയ്തിട്ടുള്ളത്  | cristiano ronaldo | Portugal",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "40K views",
    "summary": "റോബർട്ടോ മാർട്ടിനെസ് ഈ ടീമിൽ എന്ത് കെമിസ്ട്രി ആൺ ഫിൽ ചെയ്തിട്ടുള്ളത്  | cristiano ronaldo | Portugal"
  },
  {
    "id": "vEpugwXAsz8",
    "title": "38 ലും മെസി പീക്കിലാണ് ....  | Haris Nenmara | messi | argentina",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "29K views",
    "summary": "38 ലും മെസി പീക്കിലാണ് ....  | Haris Nenmara | messi | argentina"
  },
  {
    "id": "M0hSa8wWyWg",
    "title": "എംബാപ്പെ- ഒലിസെ; ഡെഡ്ലി  കോംബോ ! | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "27K views",
    "summary": "എംബാപ്പെ- ഒലിസെ; ഡെഡ്ലി  കോംബോ ! | Haris Nenmara | Final Third"
  },
  {
    "id": "LGTwVRQ0LV8",
    "title": "വൊസീന്യ... അതൊരു ചെറുത്തുനില്‍പ്പിന്‍റെ പേരാണ് | spain vs cape verde",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "3.4K views",
    "summary": "വൊസീന്യ... അതൊരു ചെറുത്തുനില്‍പ്പിന്‍റെ പേരാണ് | spain vs cape verde"
  },
  {
    "id": "8_IMvlBePM4",
    "title": "3 സാധ്യതകൾ ഇതാ | Haris Nenmara | Argentina vs Portugal | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "14K views",
    "summary": "3 സാധ്യതകൾ ഇതാ | Haris Nenmara | Argentina vs Portugal | World Cup 2026"
  },
  {
    "id": "MiFOTTcKcOo",
    "title": "ഫ്രഞ്ച് ലീഗിൽ ബുവാദിയുടെ കാളി കണ്ടവർക്കറിയാം അവന് എത്ര മാത്രം അനുഭവസമ്പത്ത് ഉണ്ടെന്ന്  | ayub buvadi",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "2.6K views",
    "summary": "ഫ്രഞ്ച് ലീഗിൽ ബുവാദിയുടെ കാളി കണ്ടവർക്കറിയാം അവന് എത്ര മാത്രം അനുഭവസമ്പത്ത് ഉണ്ടെന്ന്  | ayub buvadi"
  },
  {
    "id": "if4UE75pISk",
    "title": "അറ്റ്ലസ് ലയൺസ് 2022 ൽ ഖത്തറിൽ നിർത്തിയേടത്ത് നിന്ന് അവർ തുടങ്ങുകയാണ്",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "2.5K views",
    "summary": "അറ്റ്ലസ് ലയൺസ് 2022 ൽ ഖത്തറിൽ നിർത്തിയേടത്ത് നിന്ന് അവർ തുടങ്ങുകയാണ്"
  },
  {
    "id": "UsR5hlCwZO4",
    "title": "പോർച്ചുഗൽ vs അർജന്റീന പോര് | Haris Nenmara || Haris Nenmara | Argentina vs Portugal | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "1.8K views",
    "summary": "പോർച്ചുഗൽ vs അർജന്റീന പോര് | Haris Nenmara || Haris Nenmara | Argentina vs Portugal | World Cup 2026"
  },
  {
    "id": "cJf9YOQj4B4",
    "title": "Where is Mbape | Haris Nenmara | France Squad | Mbape | Dembele | Olise | worldcup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "9.4K views",
    "summary": "Where is Mbape | Haris Nenmara | France Squad | Mbape | Dembele | Olise | worldcup"
  },
  {
    "id": "eqXFFWiIaK8",
    "title": "ലയണൽ മെസ്സിയും cr7  നും അരങ്ങൊഴിഞ്ഞ മൈതാനം| Haris Nenmara | Messi | Cristiano | Last dance | wc2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "4.7K views",
    "summary": "ലയണൽ മെസ്സിയും cr7  നും അരങ്ങൊഴിഞ്ഞ മൈതാനം| Haris Nenmara | Messi | Cristiano | Last dance | wc2026"
  },
  {
    "id": "l0Rrr5YhVBY",
    "title": "മുന്നിൽ വന്ന കൊലകൊമ്പന്മാർ പലരെയും പോക്കറ്റിൽ ഇട്ട് നടക്കുന്ന മെൻഡസ് | Portugal | Bruno Fernandes",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "12K views",
    "summary": "മുന്നിൽ വന്ന കൊലകൊമ്പന്മാർ പലരെയും പോക്കറ്റിൽ ഇട്ട് നടക്കുന്ന മെൻഡസ് | Portugal | Bruno Fernandes"
  },
  {
    "id": "yaHXvVHng8E",
    "title": "സ്പാനിഷ് ഫുട്ബാളിൽ മുമ്പെങ്ങും കണ്ടിട്ടില്ലാത്ത ഒരു ആക്രമണോത്സുകത അന്ന് ജർമൻ മൈതാനങ്ങൾ കണ്ടു",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "5.4K views",
    "summary": "സ്പാനിഷ് ഫുട്ബാളിൽ മുമ്പെങ്ങും കണ്ടിട്ടില്ലാത്ത ഒരു ആക്രമണോത്സുകത അന്ന് ജർമൻ മൈതാനങ്ങൾ കണ്ടു"
  },
  {
    "id": "Oya4iN29wAY",
    "title": "മെസിക്ക് ശേഷം നിക്കോ...| Haris Nenmara | Nico Paz | Argentina | World Cup 2026 | Fifa",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "11K views",
    "summary": "മെസിക്ക് ശേഷം നിക്കോ...| Haris Nenmara | Nico Paz | Argentina | World Cup 2026 | Fifa"
  },
  {
    "id": "EZs0AR2LFAs",
    "title": "ക്രിസ്ത്യാനോയുടെ ലാസ്റ്റ് ഡാൻസ് | Haris Nenmara | Final Third | Cristiano Ronaldo | Last Dance | wc",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "20K views",
    "summary": "ക്രിസ്ത്യാനോയുടെ ലാസ്റ്റ് ഡാൻസ് | Haris Nenmara | Final Third | Cristiano Ronaldo | Last Dance | wc"
  },
  {
    "id": "bAdGjV7ucls",
    "title": "ലയണൽ സ്കെലോണിയും സംഘവും ഇതാ ഒരിക്കൽ കൂടി വിശ്വവേദിയിലേക്കെത്തുന്നു | Haris Nenmara |Argentina| Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "7.7K views",
    "summary": "ലയണൽ സ്കെലോണിയും സംഘവും ഇതാ ഒരിക്കൽ കൂടി വിശ്വവേദിയിലേക്കെത്തുന്നു | Haris Nenmara |Argentina| Messi"
  },
  {
    "id": "tsRyK4_nayo",
    "title": "ഫിഫയുടെ പുതിയ നിയമങ്ങൾ കളിക്കാര്‍ക്ക് പണിയാകുമോ ? | Haris Nenmara | Fifa New rules | World Cup 2026",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "16K views",
    "summary": "ഫിഫയുടെ പുതിയ നിയമങ്ങൾ കളിക്കാര്‍ക്ക് പണിയാകുമോ ? | Haris Nenmara | Fifa New rules | World Cup 2026"
  },
  {
    "id": "kpHr_cmNHPM",
    "title": "സഞ്ജുവിന്റെ പേര് കഴിഞ്ഞ കുറെ ആഴ്ചകളായി T20  ക്യാപ്റ്റിൻ സി റോളിലേക്ക്  ഉയർന്ന് കേട്ടിരുന്നു",
    "sport": "cricket",
    "playlistId": "PLY1FBwOFOWvQ",
    "playlistTitle": "India T20",
    "published": "4 months ago",
    "views": "17K views",
    "summary": "സഞ്ജുവിന്റെ പേര് കഴിഞ്ഞ കുറെ ആഴ്ചകളായി T20  ക്യാപ്റ്റിൻ സി റോളിലേക്ക്  ഉയർന്ന് കേട്ടിരുന്നു"
  },
  {
    "id": "AelcUoRsAPA",
    "title": "ഇന്ററിന്റെ കുപ്പായമാണിഞ്ഞു ഇറ്റാലിയൻ മണ്ണിൽ അയാൾ തീ പടർത്തുന്ന കാലമാണത്   | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "23K views",
    "summary": "ഇന്ററിന്റെ കുപ്പായമാണിഞ്ഞു ഇറ്റാലിയൻ മണ്ണിൽ അയാൾ തീ പടർത്തുന്ന കാലമാണത്   | Haris Nenmara"
  },
  {
    "id": "TJwFfvjCPLw",
    "title": "ബ്രസീലിന്റെ നമ്പർ 10 ജേഴ്‌സി അയാളെ സംബന്ധിച് വലിയൊരു  റെസ്പോണ്സിബിലിറ്റി  ആയിരുന്നു | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "8.1K views",
    "summary": "ബ്രസീലിന്റെ നമ്പർ 10 ജേഴ്‌സി അയാളെ സംബന്ധിച് വലിയൊരു  റെസ്പോണ്സിബിലിറ്റി  ആയിരുന്നു | Haris Nenmara"
  },
  {
    "id": "lwA5KcP_5-8",
    "title": "ഞാനാണ് ഈ ടീമിന്റെ മാനേജർ | Haris Nenmara | Spain | wordcup | real madrid | lamin yamal | real madrid",
    "sport": "football",
    "playlistId": "PLGWXiMbN17ik",
    "playlistTitle": "Barcelona",
    "published": "4 months ago",
    "views": "21K views",
    "summary": "ഞാനാണ് ഈ ടീമിന്റെ മാനേജർ | Haris Nenmara | Spain | wordcup | real madrid | lamin yamal | real madrid"
  },
  {
    "id": "V16Kuh4CMKs",
    "title": "ഒരു പന്ത് പതിനായിരക്കണക്കിന് മനുഷ്യരെ ഉന്മാദികളാക്കി മാറ്റിയിരിക്കുന്നു | Haris Nenmara | Leo Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "6.6K views",
    "summary": "ഒരു പന്ത് പതിനായിരക്കണക്കിന് മനുഷ്യരെ ഉന്മാദികളാക്കി മാറ്റിയിരിക്കുന്നു | Haris Nenmara | Leo Messi"
  },
  {
    "id": "8BWSeSvuUzw",
    "title": "ബോക്സിൽ അയാൾ അന്നും ഇന്നും അപകടകാരിയാണ് | | Final Third | Haris Nenmara |Cristiano Ronaldo | wordcup",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "4.4K views",
    "summary": "ബോക്സിൽ അയാൾ അന്നും ഇന്നും അപകടകാരിയാണ് | | Final Third | Haris Nenmara |Cristiano Ronaldo | wordcup"
  },
  {
    "id": "KapUDdEAtpY",
    "title": "പിന്നെ മനോഹരമായി ആ ചെയ്‌സിങ് പൂർത്തിയാക്കുന്നു | Haris Nenmara | IPL Final | RCB | GT | VIRAT KOHLi",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "7.9K views",
    "summary": "പിന്നെ മനോഹരമായി ആ ചെയ്‌സിങ് പൂർത്തിയാക്കുന്നു | Haris Nenmara | IPL Final | RCB | GT | VIRAT KOHLi"
  },
  {
    "id": "RXgiFlklS2g",
    "title": "ആ സമയം സ്കലറും പ്രതീക്ഷിച്ചത് ആഴ്സനൽ  യൂറോപ്പ് കൂടെ തോക്കുമെന്നാണ് | Haris Nenmara | Arsenal | UCL",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "6.9K views",
    "summary": "ആ സമയം സ്കലറും പ്രതീക്ഷിച്ചത് ആഴ്സനൽ  യൂറോപ്പ് കൂടെ തോക്കുമെന്നാണ് | Haris Nenmara | Arsenal | UCL"
  },
  {
    "id": "jFZIxNZwfKk",
    "title": "അവന് വേണ്ടി 10 കൊടി മാറ്റിവെച്ചേക്കൂ | Haris Nenmara | VaibhavSuryavansh | ipl | playoff",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "13K views",
    "summary": "അവന് വേണ്ടി 10 കൊടി മാറ്റിവെച്ചേക്കൂ | Haris Nenmara | VaibhavSuryavansh | ipl | playoff"
  },
  {
    "id": "08RE8sPOLiw",
    "title": "യൂറോപ്പിന്റെ കനകസിംഹാസനത്തിൽ അയാളിതാ രണ്ട് തവണ കയറി ഇരിക്കുന്നു   | Haris Nenmara | Arsenal | Psg",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "3.4K views",
    "summary": "യൂറോപ്പിന്റെ കനകസിംഹാസനത്തിൽ അയാളിതാ രണ്ട് തവണ കയറി ഇരിക്കുന്നു   | Haris Nenmara | Arsenal | Psg"
  },
  {
    "id": "8_a8ji25VfA",
    "title": "പ്ലാൻ 'z' മായി വരൂ | Haris Nenmara | Final Third|  VaibhavSuryavansh | ipl | playoff",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "17K views",
    "summary": "പ്ലാൻ 'z' മായി വരൂ | Haris Nenmara | Final Third|  VaibhavSuryavansh | ipl | playoff"
  },
  {
    "id": "_lBPAT512mI",
    "title": "നെയ്മർ ഒഴിച്ചിടുന്ന വിടവ് ആര് നികത്തും എന്ന ചോദ്യം പ്രസക്തമായി അവിടെ കിടപ്പുണ്ട്| Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "9K views",
    "summary": "നെയ്മർ ഒഴിച്ചിടുന്ന വിടവ് ആര് നികത്തും എന്ന ചോദ്യം പ്രസക്തമായി അവിടെ കിടപ്പുണ്ട്| Haris Nenmara"
  },
  {
    "id": "dNtzGEZsR0I",
    "title": "ഹാൻസി ഫ്ലിക്കിന്റെ വരവിനു ശേഷം ബാഴ്സ  നടത്തുന്ന ഏറ്റവും വലിയ സൈനിങ്‌ | Haris Nenmara | antony gordon",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "8.7K views",
    "summary": "ഹാൻസി ഫ്ലിക്കിന്റെ വരവിനു ശേഷം ബാഴ്സ  നടത്തുന്ന ഏറ്റവും വലിയ സൈനിങ്‌ | Haris Nenmara | antony gordon"
  },
  {
    "id": "nJO82d0Z8u0",
    "title": "ഡെക്കോ അണിയറയിൽ നടത്തിയ ഒരു സൈലന്റ് ഓപ്പറേഷൻ   Haris Nenmara | Final Third |  Anthony Gordon",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "10K views",
    "summary": "ഡെക്കോ അണിയറയിൽ നടത്തിയ ഒരു സൈലന്റ് ഓപ്പറേഷൻ   Haris Nenmara | Final Third |  Anthony Gordon"
  },
  {
    "id": "Zvoe7Zs9B0Q",
    "title": "ബ്രസീലിയൻ ഫുട്ബോളിൽ ഏറെക്കാലമായി പ്രതീക്ഷയുടെ ഒരു ഒറ്റത്തുരുത്താണ് ആ പേര്  | Haris Nenmara",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "4K views",
    "summary": "ബ്രസീലിയൻ ഫുട്ബോളിൽ ഏറെക്കാലമായി പ്രതീക്ഷയുടെ ഒരു ഒറ്റത്തുരുത്താണ് ആ പേര്  | Haris Nenmara"
  },
  {
    "id": "BHqmLcdXJWs",
    "title": "ഇക്കുറി ഒരല്പം കരുതലോടെ തുടങ്ങാമെന്ന് ഞാൻ മനസ്സിൽ കരുതി | Haris Nenmara | Final Third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "5.6K views",
    "summary": "ഇക്കുറി ഒരല്പം കരുതലോടെ തുടങ്ങാമെന്ന് ഞാൻ മനസ്സിൽ കരുതി | Haris Nenmara | Final Third"
  },
  {
    "id": "CNTzjd6HecM",
    "title": "ഒടുവിൽ ആ ടണൽ കടന്ന് മിശിഹായുടെ രംഗപ്രവേശം | Haris Nenmara | Finalthirdmalayalam  | leonel messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "3.1K views",
    "summary": "ഒടുവിൽ ആ ടണൽ കടന്ന് മിശിഹായുടെ രംഗപ്രവേശം | Haris Nenmara | Finalthirdmalayalam  | leonel messi"
  },
  {
    "id": "VRoVUdQFepc",
    "title": "Longest Walk in Football History എന്നാണ് ചിലർ അതിനു തലവാചകമെഴുതിയത് | Haris Nenmara | cristiano",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "3K views",
    "summary": "Longest Walk in Football History എന്നാണ് ചിലർ അതിനു തലവാചകമെഴുതിയത് | Haris Nenmara | cristiano"
  },
  {
    "id": "qepWPH6v8i8",
    "title": "RCB ക്കോ അയാൾക്കോ ഒരു മാറ്റത്തെക്കുറിച്ച് ഇതുവരെ ചിന്തിക്കേണ്ടി വന്നിട്ടില്ല | Haris Nenmara",
    "sport": "cricket",
    "playlistId": "PLRqJyYpkYUnGkQpCzw2M7QRZc-o5dYiGm",
    "playlistTitle": "IPL Stories",
    "published": "4 months ago",
    "views": "16K views",
    "summary": "RCB ക്കോ അയാൾക്കോ ഒരു മാറ്റത്തെക്കുറിച്ച് ഇതുവരെ ചിന്തിക്കേണ്ടി വന്നിട്ടില്ല | Haris Nenmara"
  },
  {
    "id": "8vTE7f929nI",
    "title": "ദൈവമേ ഈ കുഞ്ഞിനെ വീഴാതെ കാത്തോളണേ എന്ന് പ്രാർത്ഥിക്കുന്നുണ്ടാവും ഇപ്പോൾ ഇന്ത്യൻ  ആരാധകർ",
    "sport": "cricket",
    "playlistId": "PLcWlSk4Ir_yg",
    "playlistTitle": "Cricket India",
    "published": "4 months ago",
    "views": "64K views",
    "summary": "ദൈവമേ ഈ കുഞ്ഞിനെ വീഴാതെ കാത്തോളണേ എന്ന് പ്രാർത്ഥിക്കുന്നുണ്ടാവും ഇപ്പോൾ ഇന്ത്യൻ  ആരാധകർ"
  },
  {
    "id": "nkFEEzZKxYk",
    "title": "നൂറു വർഷത്തിലൊരിക്കൽ മാത്രം സംഭവിക്കുന്ന പ്രതിഭാസമാണ് അയാൾ | Haris Nenmara | Final Third  | Messi",
    "sport": "football",
    "playlistId": "PLRqJyYpkYUnExHY8MwKteSHdDYvAC5MT7",
    "playlistTitle": "2026 WORLDCUP Stories",
    "published": "4 months ago",
    "views": "3K views",
    "summary": "നൂറു വർഷത്തിലൊരിക്കൽ മാത്രം സംഭവിക്കുന്ന പ്രതിഭാസമാണ് അയാൾ | Haris Nenmara | Final Third  | Messi"
  },
  {
    "id": "4qUNLOaAuuI",
    "title": "യൂറോപ്യൻ ഫുട്ബാളിന്റെ  സിംഹാസനത്തിന്റെ അഞ്ചു തവണ കയറിയിരുന്നൊരാൾ | Haris Nenmara | Final third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "3.7K views",
    "summary": "യൂറോപ്യൻ ഫുട്ബാളിന്റെ  സിംഹാസനത്തിന്റെ അഞ്ചു തവണ കയറിയിരുന്നൊരാൾ | Haris Nenmara | Final third"
  },
  {
    "id": "UhYKufDcf-Q",
    "title": "ഫൈനൽ തേർഡ്  മിഴി തുറക്കുകയാണ്  | Haris Nenmara | Final third",
    "sport": "football",
    "playlistId": "kbfc-isl",
    "playlistTitle": "Kerala Blasters & Indian Football",
    "published": "4 months ago",
    "views": "19K views",
    "summary": "ഫൈനൽ തേർഡ്  മിഴി തുറക്കുകയാണ്  | Haris Nenmara | Final third"
  }
]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = FINAL_THIRD_CONFIG;
}

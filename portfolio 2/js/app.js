// Placeholder content only — replace titles, tags and images with real assets.
const CATS=["Branding","Product Design","Editorial","UI/UX"];
const BLANKS=["Case study","User research","AI integration"]; // blank cover pills: type a word into any of these to label it
const POSTER="assets/poster.jpg";
const IMGS={"project-2":["assets/img.jpg",POSTER,"assets/img-2.jpg"]};
const COVER={"project-2":"assets/project-2.jpg","project-1":"assets/project-1.jpg"};
const SDC_CASE=[
 {id:"overview",title:"Overview",subs:[
  {h:"",html:`<p class="lede">From Clinical to Cultural: Reimagining SmileDirectClub Through Brand Strategy</p>
  <p>This project explores a new direction for SmileDirectClub by moving beyond its clinical origins and into the world of beauty, fashion, and lifestyle. Today, beauty and wellness are a visible part of everyday routines and social media culture. Consumers are drawn to brands that have a recognizable personality, a strong visual identity, and a lifestyle they want to be part of.</p>`,img:"sdc_icons",w:"380px",alt:"SmileDirectClub smile icons in brand colors"},
  {h:"The opportunity",html:`<p>The goal is to reposition SmileDirectClub as an aspirational beauty and lifestyle brand rather than simply an affordable orthodontic provider. Through a focus on aesthetics, influencer partnerships, collaborations, and self-expression, the project explores how smile care can become a more personal and desirable part of everyday life.</p>
  <p>Brand promise: “Your smile is your best accessory. We make feeling confident in it effortless.”</p>`,noimg:true},
  {h:"Brand context",html:`<p>SmileDirectClub launched in 2014 with the promise of making teeth straightening more affordable and accessible. By offering clear aligners directly to consumers through a mail-order model, the company positioned itself as a convenient, lower-cost alternative to traditional braces and Invisalign. Its marketing focused on affordability, convenience, and the possibility of achieving a better smile from home. This approach helped the company grow rapidly, reaching more than $750 million in revenue by 2019 and an approximately $8.9 billion public-market valuation. However, after facing challenges, SmileDirectClub filed for bankruptcy in September 2023 and officially shut down that December.</p>
  <p>Following the shutdown, SmileSet purchased SmileDirectClub's technology and former customers' “smile files.” While the company continues to operate within the world of at-home orthodontics, it has been unsuccessful at removing itself from the stigma that SmileDirectClub has made for the model.</p>`,noimg:true}]},
 {id:"research",title:"Research",subs:[
  {h:"",html:`<p class="lede">Understanding the limits of the original promise—and the opportunity for a different kind of brand.</p>
  <p>SmileDirectClub's biggest selling point was affordability. It offered a way to straighten teeth for a fraction of the cost of traditional orthodontic treatment, without the need for regular visits to an orthodontist. This made the service appealing to people looking for a more convenient and accessible option.</p>
  <p>However, orthodontic treatment is still a complex medical process, and dental professionals raised concerns about the limitations of remote supervision, the lack of in-person evaluations, and the potential risks of moving teeth without consistent professional oversight. While SmileDirectClub marketed its service as an alternative to traditional orthodontics, it couldn't offer the same level of care for every patient or every treatment need.</p>
  <p>These concerns contributed to growing skepticism around the company. In September 2023, SmileDirectClub filed for bankruptcy with nearly $900 million in debt and officially shut down that December. Many customers were left with unfinished treatments, outstanding payments, and no way to access the company's promised lifetime smile guarantee.</p>`,img:"sdc_position",alt:"Cultural positioning and competitive positioning"},
  {h:"The cool girl on the go",html:`<p>The proposed audience archetype is appearance-conscious without wanting to look overly done. She discovers new products through TikTok and niche creators, and wants products that fit naturally into her day.</p>
  <p><strong>Her personality:</strong> She cares about her appearance but doesn't want to look overly done. She's always discovering new products through TikTok, follows niche creators, and has a personal style that feels like her own.</p>
  <p><strong>Her everyday routine:</strong> Her mornings are a mix of skincare, coffee, getting dressed, and putting in her aligners before heading out. She likes products that make getting ready easier and fit naturally into her day.</p>
  <p><strong>Her mindset:</strong> She values looking put together without making it her whole life. She wants to feel confident, independent, and effortlessly stylish, like she always has somewhere to be.</p>`,img:"sdc_girl",alt:"Who is the SDC girl? The cool girl on the go"}]},
 {id:"ideation",title:"Ideation",subs:[
  {h:"",html:`<p>Instead of competing with orthodontists on professional expertise or price, Smile Direct Club exists in a different cultural space: smile care as lifestyle and self-expression.</p>
  <p>Its unique cultural proposition is: <strong>Your smile is part of your style.</strong></p>
  <p>Traditional orthodontics treats a smile as a medical outcome. Smile Direct Club treats it as part of how you present yourself to the world. The brand makes improving your smile feel more like adding something to your routine than entering a treatment process.</p>`,img:"sdc_mood",alt:"SmileDirectClub brand identity mood board"},
  {h:"Four pillars for a new direction",html:`<p><strong>Elevated Everyday Beauty</strong> - Small changes can make a big difference. Smile care should feel like another part of your beauty routine, alongside skincare, makeup, and getting ready for the day. It is not about completely transforming yourself. It is about those little things that make you feel more confident.</p>
  <p><strong>Cool, Not Try-Hard</strong> - The brand should feel trendy, aesthetic, and connected to what people are interested in right now. It should fit into the same world as brands like Glossier and Baggu, without looking like it is trying too hard to be cool or copying every trend.</p>
  <p><strong>Life on the Go</strong> - The brand is for people who are busy and want things that fit into their lives. Getting the smile you want should not feel like something that takes over your schedule. SDC should feel easy to work into a morning routine, a nighttime routine, or life on the go.</p>
  <p><strong>Trust Without the Clinical Feel</strong> - One of the challenges with the original Smile Direct Club branding was that, even with its focus on affordability and professional experience, it could still come across as sketchy. The rebrand needs to feel more trustworthy while moving away from the traditional medical look. The marketing can be fun and casual, but information about the actual product should still be clear and honest.</p>`,img:"sdc_sketch",alt:"Early icon and packaging sketches"},
  {h:"Personality and brand behaviors",html:`<p>We are: a matcha, a claw clip, a tote bag, and “clean girl makeup.”<br>We are not: a black coffee, a blowout, a briefcase, or a “full beat.”</p>
  <p>Show aligners as part of normal beauty and nighttime routines.<br>Work with creators who already fit the brand instead of using influencers just because they have a large following.<br>Share everyday lifestyle content, like GRWMs, travel routines, and what's in my bag videos.<br>Focus on how the product fits into someone's life and how it makes them feel, rather than relying on before-and-after photos.<br>Be clear about how the product works and what customers should realistically expect.<br>Collaborate with brands that make sense for the same audience and lifestyle.</p>`,noimg:true},
  {h:"Casual, confident, a little playful",html:`<p>The brand can use short, simple statements that feel natural on social media, packaging, and its website.</p>
  <p>The language should be simple and approachable, while keeping product details and professional guidance clear and credible.</p>
  <p>On-brand language<br>Your smile is your best accessory<br>Upgrade your smile<br>Your smile, your style<br>Make it part of your routine</p>
  <p>Social example: “Skincare done. Outfit picked. Aligners in. Ready to go.”</p>`,noimg:true},
  {h:"Visual principles",html:`<p>Show the product in real life. Use everyday routines and environments instead of relying on clinical-looking product shots.<br>Make ordinary moments feel desirable. Getting ready, packing a bag, or doing skincare can become interesting visual moments.<br>Keep it elevated but not overly perfect. The content should feel natural rather than like a very formal advertisement.<br>Do not make the brand look like a dentist's office. Avoid making clinical imagery the main visual direction.<br>Do not make it feel cheap or gimmicky. Playful content is good, but it should still feel like a brand people trust.</p>`,noimg:true}]},
 {id:"design",title:"Design",subs:[
  {h:"",html:`<p class="lede">A recognizable visual system brought to life through everyday experiences.</p>
  <p>The identity pairs Marydale’s handwritten personality for titles and details with Source Sans 3 for clear, readable supporting information. Bright pastel colors, smile marks, and playful stickers move the brand away from a clinical visual language.</p>
  <p>The fun, colorful, and youthful icons bring the brand's playful personality to life.</p>`,img:"sdc_brandkit",alt:"SmileDirectClub logo, typefaces and color palette"},
  {h:"",html:"",img:"sdc_pattern",alt:"Playful icon pattern"},
  {h:"An impression kit worth opening",html:`<p>The packaging turns the impression kit into an experience that feels more like receiving a new beauty product than a dental service. Scattered icons cover the outside of the box, giving it a fun, colorful look that immediately introduces the brand's personality.</p>
  <p>Inside, the retainer case takes center stage, presented as an everyday accessory worth showing off. A collection of stickers gives customers the option to customize their case and make it their own, while the illustrated instructions bring the same playful design into each step of the process.</p>
  <p>Even the smallest details are an opportunity to make the experience feel more personal, exciting, and true to the brand.</p>`,img:"sdc_box",alt:"Impression kit box with open lid"},
  {h:"",html:"",img:"sdc_kit",alt:"Kit contents and sticker sheet"},
  {h:"",html:"",img:"sdc_cases",alt:"Six retainer case colors"},
  {h:"",html:"",img:"sdc_instr",alt:"Illustrated kit instructions"},
  {h:"Social Media Design",html:`<p>The Instagram strategy focuses on creating a feed that feels bright, playful, and full of personality. A mix of influencer reposts, creator collaborations, and lifestyle content makes the brand feel naturally connected to the world of beauty, fashion, and everyday routines.</p>
  <p>The content should feel current without trying too hard, using relatable videos and trends alongside more polished, aspirational imagery. The goal is to make SmileDirectClub feel like something people discover in content they already enjoy, with a personality that is both aspirational and approachable.</p>`,img:"sdc_phones",w:"520px",alt:"SmileDirectClub Instagram profile and post"},
  {h:"What’s in my bag?",html:`<p>This graphic brings the target audience's world into the brand's content. Inspired by the popular “What's in My Bag?” format, it highlights the everyday items, beauty favorites, and accessories that make up her routine. Including the retainer case among these essentials reinforces the idea that it belongs in the same category as her favorite personal accessories, not tucked away as a purely functional dental product.</p>`,img:"sdc_bag",w:"620px",alt:"What's in my bag graphic"},
  {h:"A Reason to Smile — video-series concept",html:`<p><strong>The Concept-</strong> A Reason to Smile is a short-form street interview series featuring relatable and unique NYC locals and their stories.</p>
  <p><strong>Each interview starts with one simple question:</strong> “What made you smile today?” or “Who is someone that makes you smile”- From funny encounters and unexpected friendships, to everyday little joys, each person has a different story to tell. The goal is to capture genuine moments and remind people that sometimes the smallest things are the best reasons to smile.</p>
  <p><strong>How It Works-</strong> A host approaches people around NYC and invites them to share a story or moment that has made them smile. The conversations are casual, candid, and unscripted, allowing each person's personality and story to shine. The interviews focus on authentic, feel-good stories that give viewers a glimpse into the lives of everyday New Yorkers.</p>
  <p><strong>Social Media Execution-</strong> The interviews are edited into short-form videos and shared as Instagram Reels and TikToks on SmileDirectClub's social media channels.</p>
  <p><strong>The Goal-</strong> A Reason to Smile gives SmileDirectClub a way to connect with its audience through real people and relatable experiences. Rather than focusing on selling a product, the series celebrates happiness, human connection, and the everyday moments that bring people together. It creates a more personal and approachable side of the brand while producing entertaining, relatable content that viewers will want to watch and share.</p>
  <p><strong>The Big Idea-</strong> Everyone has a story worth smiling about. A Reason to Smile celebrates the little moments that make life special, one New Yorker at a time.</p>`,img:"sdc_reason",w:"420px",alt:"A Reason to Smile series title card"},
  {h:"A beauty-inspired shopping experience",html:`<p>The website takes inspiration from beauty and fashion retailers, creating a shopping experience that goes beyond tracking aligner progress. Customers can explore a range of retainer cases, and limited-edition collaborations with influencers and other brands. With different colors, patterns, and creator collections to choose from, customers can find pieces that match their personal style or support creators they already follow and connect with.</p>
  <p>This shifts smile care from something purely functional into something people can have fun shopping for, collecting, and making their own. It also gives customers a reason to keep coming back to SmileDirectClub long after they've finished their aligner treatment, building a relationship with the brand that goes beyond the product itself.</p>`,img:"sdc_web",alt:"SmileDirectClub website home page concept"},
  {h:"Limited-edition collaboration concepts",html:`<p>Proposed collaborations connect the brand with audiences already following Jake Shane, Ashtin Earle, and Madhappy. Jake Shane’s humor and octopus theme inspire a collectible case; the other concepts connect smile care with beauty, fashion, and lifestyle.</p>
  <p>The limited-edition designs are intended to make cases something fans want to collect, share, and show off. These are proposed partnerships, not launched collaborations.</p>`,img:"sdc_jake",alt:"Jake Shane limited-edition case product page"}]},
 {id:"outcome",title:"Outcome",subs:[
  {h:"",html:`<p class="lede">A proposed brand ecosystem—not just an aligner product.</p>
  <p>SmileDirectClub's biggest opportunity is to move beyond being known as an affordable way to straighten teeth and become a brand people actually want to be part of. Rather than continuing to compete in the clinical space, this strategy brings smile care into the world of beauty, fashion, and everyday personal style.</p>
  <p>Every part of the strategy works toward that shift. The playful visual identity gives the brand a recognizable personality, the packaging makes the experience feel more like a beauty purchase, and customizable retainer cases turn an everyday necessity into a personal accessory. Social media, street interviews, and creator collaborations bring the brand into the culture and connect it with the people and trends its audience already follows.</p>
  <p>I imagine a world where retainer cases are accessories people are excited to pull out of their bags and show off. In three years, success means SmileDirectClub is no longer just an aligner company, but a lifestyle brand with a loyal following, exciting collaborations, and products people genuinely love. The goal is to create something people want to follow, shop, and be part of, not just a product they buy.</p>`,img:"sdc_icons",w:"380px",alt:"SmileDirectClub smile icons in brand colors"}]}
];
const AW_TILE="assets/aw_tile.png";
const AW_HTML=`<div class="aw" role="img" aria-label="Aeros Win! repeating pattern"><div class="awstage"><div class="awrow" data-d="l" style="top:-14.00cqw;--i:0"><div class="awstrip" style="animation-duration:22s;animation-delay:-0.0s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="r" style="top:-4.40cqw;--i:1"><div class="awstrip" style="animation-duration:29s;animation-delay:-3.7s;animation-direction:reverse"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="l" style="top:5.20cqw;--i:2"><div class="awstrip" style="animation-duration:25s;animation-delay:-7.4s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="r" style="top:14.80cqw;--i:3"><div class="awstrip" style="animation-duration:32s;animation-delay:-11.1s;animation-direction:reverse"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="l" style="top:24.40cqw;--i:4"><div class="awstrip" style="animation-duration:28s;animation-delay:-14.8s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="r" style="top:34.00cqw;--i:5"><div class="awstrip" style="animation-duration:24s;animation-delay:-18.5s;animation-direction:reverse"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="l" style="top:43.60cqw;--i:6"><div class="awstrip" style="animation-duration:31s;animation-delay:-22.2s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="r" style="top:53.20cqw;--i:7"><div class="awstrip" style="animation-duration:27s;animation-delay:-25.9s;animation-direction:reverse"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="l" style="top:62.80cqw;--i:8"><div class="awstrip" style="animation-duration:23s;animation-delay:-6.6s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="r" style="top:72.40cqw;--i:9"><div class="awstrip" style="animation-duration:30s;animation-delay:-3.3s;animation-direction:reverse"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div><div class="awrow" data-d="l" style="top:82.00cqw;--i:10"><div class="awstrip" style="animation-duration:26s;animation-delay:-11.0s;animation-direction:normal"><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""><img alt=""></div></div></div></div>`;
const AEROS_CASE=[
 {id:"overview",title:"Overview",subs:[
  {h:"",html:`<p class="lede">A Raleigh MLB Expansion Concept</p>
  <p>A proposed 38,000-seat MLB stadium district would transform Raleigh’s Southern Gateway into a year-round sports, entertainment, and civic destination.</p>
  <p>Backed by a major ownership group, local sports investor Tom Dundon, and a public-private civic coalition, the project draws from Carolina’s deep baseball heritage while looking toward the city’s future.</p>`,img:"ae_hero",alt:"Carolina Aeros logo lockup: Make history, take flight."},
  {h:"New history. New traditions. New fans.",html:`<p>Raleigh does not have generations of inherited MLB fandom.</p>
  <p>Instead, there is an opportunity to create something new.</p>
  <p>Fans get to shape the culture and traditions from the very beginning.</p>`,noimg:true}]},
 {id:"research",title:"Research",subs:[
  {h:"",html:`<p class="lede">A historical tradition of innovation and “firsts”</p>
  <p>North Carolina has a long history of challenging the expected, experimenting with new ideas, and creating opportunities to shape what comes next.</p>`,img:"ae_time",alt:"Timeline: 1792 Raleigh becomes the capital, 1903 first flight at Kitty Hawk, 1960s Shaw Uni and Civil Rights, 1970s NC State School of Design, today Research Triangle"},
  {h:"What do we want to portray?",html:`<p>The common thread isn’t one invention or one historical moment.<br>It’s an attitude.</p>`,img:"ae_vals",alt:"Brand values: NC history, Baseball pride, Cult following, Authenticity, Community, Connection, Innovation",w:"640px"}]},
 {id:"ideation",title:"Ideation",subs:[
  {h:"",html:`<p class="lede">Inspired by North Carolina’s First in Flight history, Aeros expands the idea of flight into movement, energy, atmosphere, and possibility.</p>
  <p>Inspired by North Carolina’s history of firsts and innovation, the Aeros concept focuses on creating a baseball identity that celebrates taking risks, pushing forward, and “being the first.”</p>`,img:"ae_flow",alt:"Carolina Flytraps and Carolina Aviators leading to Carolina Aeros"},
  {h:"More than Flight",html:`<p>Aeros comes from the Greek word aēr, meaning air, representing the invisible force that carries movement, energy, sound, atmosphere, and possibility.</p>
  <p>Aeros became a way to capture all of these ideas in one name: a connection to Carolina’s history, but with a focus on movement, possibility, and being first.</p>
  <p>“Be the First” becomes an invitation to players and fans alike: be the first to start a tradition, create a ritual, make a memory, and build something that lasts.</p>`,img:"ae_logos",alt:"Logo exploration: CA and AC monograms"}]},
 {id:"design",title:"Design",subs:[
  {h:"",html:`<p>Blue is the primary brand color. Yellow is used as an accent and for labels. Gray backgrounds are reserved for the primary mark. Black and white are structural.</p>
  <p>Apotek is sleek and modern, matching the style of our Carolina Aeros logo. Its geometric shapes create a sense of movement and innovation.</p>`,img:"ae_brand",alt:"Brand colors: Aero Blue #1C77FF, Acorn Gold #FFE15C, Steel Grey #757575, Jet Black #000000, and Apotek typography"},
  {h:"Aeros Win!",html:AW_HTML,noimg:true}]},
 {id:"outcome",title:"Outcome",subs:[
  {h:"",html:`<p class="lede">The Carolina Aeros are more than a new baseball team. They are an opportunity for Raleigh to come together, create something new, and be the first to make history.</p>
  <p>We pride ourselves on firsts, bringing together local community for new traditions, innovations, and connections.</p>`,noimg:true},
  {h:"Experience and Touchpoints",html:`<p>Using adaptive game displays, live game data, interactive digital features, dynamic graphics, and responsive wayfinding that change with the action and energy of the game.</p>`,noimg:true},
  {h:"Digital Interactive Scoreboard",html:``,img:"ae_score",alt:"Digital interactive scoreboard with the Aeros lineup"},
  {h:"Jersey Design",html:``,img:"ae_jersey",alt:"Carolina Aeros jersey, pants, cap and details"},
  {h:"MLB Collectible Cards",html:``,img:"ae_cards",alt:"Carolina Aeros collectible cards"},
  {h:"MLB Collectible Token",html:``,img:"ae_token",alt:"Red Hat Stadium collectible token"},
  {h:"Social Media",html:``,img:"ae_social",alt:"Carolina Aeros social media posts"},
  {h:"Stadium Concept",html:``,img:"ae_stad",alt:"Red Hat Stadium, home of the Carolina Aeros"},
  {h:"Mascot Concept",html:``,img:"ae_mascot",alt:"Carolina Aeros flying squirrel mascot"}]}
];
const VS_IMG={};
const US_CASE=[
 {id:"overview",title:"Overview",subs:[
  {h:"",noimg:true,html:`<p class="lede">An enterprise desktop application concept that translates complex analytics into an actionable, user-friendly interface.</p>
  <p>UserSense is a B2B analytics platform concept. It helps teams compile user behavioral data from different sources, visualize it, flag what matters, and share the findings with design and development teams.</p>`}]},
 {id:"research",title:"Research",subs:[
  {h:"SWOT Analysis: Salesforce",noimg:true,html:`<p>Cloud CRM platform with integrated, AI-powered tools for sales, marketing, and service.</p>
  <div class="swot"><div class="swc"><h4>Strengths</h4><ul class="blist"><li>Wide range of services</li><li>Scales to any business size</li></ul></div><div class="swc"><h4>Weaknesses</h4><ul class="blist"><li>High cost to customize</li><li>Complex for new users</li></ul></div><div class="swc"><h4>Opportunities</h4><ul class="blist"><li>AI-driven expansion</li><li>Industry-specific solutions, like healthcare</li></ul></div><div class="swc"><h4>Threats</h4><ul class="blist"><li>Fast-moving AI landscape demands constant evolution</li></ul></div></div>`},
  {h:"SWOT Analysis: Microsoft Power BI",noimg:true,html:`<p>Business intelligence platform that turns large data sets into interactive, actionable insights.</p>
  <div class="swot"><div class="swc"><h4>Strengths</h4><ul class="blist"><li>Scales to thousands of users</li><li>Integrates across Microsoft tools</li></ul></div><div class="swc"><h4>Weaknesses</h4><ul class="blist"><li>Tied to Microsoft systems</li><li>Steep learning curve, limited customization</li></ul></div><div class="swc"><h4>Opportunities</h4><ul class="blist"><li>More AI features</li><li>Rising demand for data-driven insights</li></ul></div><div class="swc"><h4>Threats</h4><ul class="blist"><li>Saturated market</li><li>Simpler AI analytics tools catching up</li></ul></div></div>`},
  {h:"SWOT Analysis: HotJar",noimg:true,html:`<p>Behavior analytics tool that uses heatmaps, session recordings, and feedback to show how people use a site.</p>
  <div class="swot"><div class="swc"><h4>Strengths</h4><ul class="blist"><li>Visual view of where users click or get lost</li><li>AI survey generator</li></ul></div><div class="swc"><h4>Weaknesses</h4><ul class="blist"><li>Data caps and high cost at scale</li><li>Privacy and data security concerns</li></ul></div><div class="swc"><h4>Opportunities</h4><ul class="blist"><li>AI pattern detection</li><li>Add survey analysis and prototype testing</li></ul></div><div class="swc"><h4>Threats</h4><ul class="blist"><li>Free and low-cost competitors with similar features</li></ul></div></div>`}]},
 {id:"define",title:"Define",subs:[
  {h:"User Story",noimg:true,html:`<p class="lede">As Olivia, Project Manager, I want to visualize user behavioral data, so that I can highlight circular navigational issues for design and development teams to address.</p>`}]},
 {id:"ideation",title:"Ideation",subs:[
  {h:"User Flow",img:"us_flow",html:`<ol class="nlist">
   <li><strong>Compile user behavioral data.</strong> Collect data from different sources and put it together. The data will be ready to filter.</li>
   <li><strong>Filter data.</strong> Filter data sources by date, user type, and task to get more specific data.</li>
   <li><strong>Visualize user data.</strong> Encode data and view it in a visual format. Now you can interpret the data.</li>
   <li><strong>Interpret and annotate.</strong> Identify patterns, pain points, and more, and flag them for teams. Prepare to share with design and dev teams.</li>
   <li><strong>Are you ready to share?</strong> If not, return to visualizing the data. If yes, share with design and dev teams.</li>
   <li><strong>Share with design and dev teams.</strong> Create a data report highlighting specific navigational issues. Using your insights, they can address the issues.</li>
  </ol>`},
  {h:"Sketches",img:"us_sketch",w:"440px",html:`<p>Early sketches explore the flow from compiling a stream of data and selecting it, to an initial dashboard with filters, an expanded data view with an AI overview, flagging for teams, and creating and sharing a report.</p>`}]},
 {id:"prototype",title:"Prototype",subs:[
  {h:"Mid-fidelity Screens",noimg:true,html:`<p>Mid-fidelity screens for Compile, Data Vis, the expanded graph with AI analysis, Flagged Items, and Report.</p><div class="midgrid" data-mid></div>`},
  {h:"Interactive Prototype",noimg:true,html:`<p>Click through the core flow: import logs, explore Data Vis, flag an insight, review flagged items, generate a report and share it with the team. Click the highlighted area on each screen to move forward.</p><div class="proto" data-proto></div>`},
  {h:"High-fidelity Screens",imgs:["us_s1", "us_s2", "us_s3", "us_s4", "us_s5", "us_s6", "us_s7"],alts:["Compile screen with an Import Logs table of user behavior data", "Data Vis dashboard with adopted feature users, clicks, task completion, user distribution and trends", "Expanded Adopted Feature Users view with AI analysis", "Flag for Teams dialog with design team, development team and other options", "Flagged Items table with design and dev toggles", "Generate Report dialog with report type and team selection", "Share File dialog with link access and member permissions"],html:`<p>The high-fidelity UserSense prototype: importing logs on Compile, Data Vis with an expanded AI analysis view, flagging an insight for the design or development team, Flagged Items, generating a report, and sharing a file with teammates.</p>`}]}
];
Object.assign(VS_IMG,{"us_flow": "assets/us_flow.jpg", "us_sketch": "assets/us_sketch.webp", "us_mid": "assets/us_mid.webp", "us_s1": "assets/us_s1.webp", "us_s2": "assets/us_s2.webp", "us_s3": "assets/us_s3.webp", "us_s4": "assets/us_s4.webp", "us_s5": "assets/us_s5.webp", "us_s6": "assets/us_s6.webp", "us_s7": "assets/us_s7.webp"});
Object.assign(VS_IMG,{"sdc_icons": "assets/sdc_icons.jpg", "sdc_position": "assets/sdc_position.jpg", "sdc_girl": "assets/sdc_girl.jpg", "sdc_mood": "assets/sdc_mood.jpg", "sdc_sketch": "assets/sdc_sketch.jpg", "sdc_brandkit": "assets/sdc_brandkit.jpg", "sdc_pattern": "assets/sdc_pattern.jpg", "sdc_box": "assets/sdc_box.jpg", "sdc_kit": "assets/sdc_kit.jpg", "sdc_cases": "assets/sdc_cases.jpg", "sdc_instr": "assets/sdc_instr.jpg", "sdc_phones": "assets/sdc_phones.jpg", "sdc_bag": "assets/sdc_bag.jpg", "sdc_reason": "assets/sdc_reason.jpg", "sdc_web": "assets/sdc_web.jpg", "sdc_jake": "assets/sdc_jake.jpg"});
Object.assign(VS_IMG,{"ae_hero": "assets/ae_hero.jpg", "ae_time": "assets/ae_time.jpg", "ae_vals": "assets/ae_vals.jpg", "ae_flow": "assets/ae_flow.jpg", "ae_logos": "assets/ae_logos.jpg", "ae_brand": "assets/ae_brand.jpg", "ae_win": "assets/ae_win.jpg", "ae_score": "assets/ae_score.jpg", "ae_jersey": "assets/ae_jersey.jpg", "ae_cards": "assets/ae_cards.jpg", "ae_token": "assets/ae_token.jpg", "ae_social": "assets/ae_social.jpg", "ae_stad": "assets/ae_stad.jpg", "ae_mascot": "assets/ae_mascot.jpg"});
COVER["project-3"]="assets/project-3.jpg";

COVER["project-7"]="assets/project-7.jpg";
VS_IMG["ed_cover"]="assets/ed_cover.jpg";
VS_IMG["ed_time"]="assets/ed_time.jpg";
const ED_WEB=["assets/img-3.jpg", "assets/img-4.jpg", "assets/img-5.jpg", "assets/img-6.jpg", "assets/img-7.jpg", "assets/img-8.jpg", "assets/img-9.jpg"];
const ED_CASE=[
 {id:"overview",title:"Overview",subs:[
  {h:"",html:`<p class="lede">An editorial design project exploring the visual storytelling of an article from AIGA Eye on Design.</p>
  <p>I developed a four-page magazine layout and a corresponding scrollable digital experience, using typography, imagery, hierarchy, and composition to bring the article’s content to life across both print and web formats.</p>`,noimg:true}]},
 {id:"print",title:"Print",subs:[
  {h:"",html:`<p class="lede">A four-page magazine layout.</p>`,img:"ed_cover",alt:"Magazine opening spread for “From Mad Magazine to B-Movies: An Oral History of Beastie Boys’ Artwork”"},
  {h:"",html:"",img:"ed_time",alt:"Magazine spread with a timeline of Beastie Boys album artwork from 1986 to 2007"}]},
 {id:"digital",title:"Digital",subs:[
  {h:"",html:`<p class="lede">A corresponding scrollable digital experience.</p><div class="webstrip">${ED_WEB.map((u,k)=>`<img src="${u}" alt="Scrollable web version of the article, part ${k+1} of ${ED_WEB.length}" loading="lazy">`).join('')}</div>`,noimg:true}]}
];
const PH_LINES=`<div class="ph-line" style="width:96%"></div><div class="ph-line" style="width:88%"></div><div class="ph-line" style="width:92%"></div><div class="ph-line" style="width:64%"></div>`;
const PH_CASE=['overview:Overview','research:Research','ideation:Ideation','design:Design','outcome:Outcome'].map(x=>{const [id,title]=x.split(':');return {id,title,subs:[{h:'',html:`<p class="lede" style="opacity:.35">Short project summary goes here.</p>${PH_LINES}`},{h:'Subheading',html:PH_LINES}]}});
COVER["project-5"]=VS_IMG.us_s2;
const PROJECTS=[
 {id:"project-1",sections:SDC_CASE,title:"SmileDirectClub",tags:["Branding","Case study","Product Design","User research"],sub:"A strategic repositioning using Brand Strategy",when:"2026 · Concept project",skills:["Brand positioning","Visual identity","Art direction"],swLabel:"Deliverables",software:["Packaging","Full brand strategy guidelines","Social content","Website concept"],body:"<p>Reimagining SmileDirectClub as an aspirational beauty and lifestyle brand through strategy, visual identity, packaging, and digital experiences.</p>",desc:"From Clinical to Cultural: a brand strategy that repositions SmileDirectClub as an aspirational beauty and lifestyle brand, through identity, packaging, social media and collaborations."},
 {id:"project-3",sections:AEROS_CASE,title:"Carolina Aeros",tags:["Branding","Case study","User research"],sub:"A Raleigh MLB expansion concept",when:"Fall 2026",roleLabel:"Course",role:"GD301 Track 1",team:"Samantha Strahley, Jessie, Lily, Meeya",skillsLabel:"Process",skills:["Research","Ideation","Logo design"],swLabel:"Deliverables",software:["Brand identity","Jersey design","Digital interactive scoreboard"],body:"<p>This project focused on developing a cohesive visual identity for a Raleigh MLB expansion team concept. The project began with research into sports branding, team identities, and visual elements that create a recognizable and memorable brand. From there, I helped establish the creative direction and developed the team's logo, typography, color palette, and supporting brand elements. My primary role focused on logo and branding design, translating the research into a visual system that could carry consistently across team merchandise, uniforms, promotional materials, and the overall fan experience.</p>",desc:"GD301 Track 1: a brand and fan-experience concept for a new Raleigh MLB team, built on North Carolina's history of firsts and innovation."},
 {id:"project-2",caps:{1:"Poster design: each statement of the manifesto becomes a ribbon of text, and the ribbons interlock into one continuous chain of colorful gradients on a black field.",2:"Wristband mockup: each band pairs two contrasting statements from the manifesto, set over a bold gradient and finished with a QR code."},title:"Design Interlinked",tags:["Editorial"],sub:"My design manifesto",software:["Photoshop"],fit:true,when:"September 2025",body:"<p>This manifesto seeks to explore the dualities at the heart of design, offering contrasting statements that seem paradoxical but are, in fact, complementary.</p><p>Good design exists within the intersections of these claims. It is here where creativity drives problem-solving, and where ideas are carefully refined into solutions.</p><p class=\"pairs\">Think big. Start small.<br>Respect the form. Rewrite the function.<br>Create for the future. Draw from the past.<br>Be fiercely original. Be inspired by everything.<br>Be ready to invest deeply. Be able to walk away completely.<br>Design is conviction. Design is negotiation.<br>Ask questions often. Question every answer.<br>Your work should reflect you. You are not your work.<br>Design for the majority. Think about the outliers.<br>Create what inspires you. Create what challenges you.<br>Seek clarity. Invite ambiguity.<br>Work hard every day. Know when to take a break.</p>"},
 {id:"project-5",sections:US_CASE,title:"UserSense",when:"2025",tags:["UI/UX","Case study","Product Design","User research"],software:["Figma"],sub:"BTB analytics platform",desc:"An enterprise desktop application concept that translates complex analytics into an actionable, user-friendly interface. The design is grounded in extensive research, including in-depth analysis of the leading analytics platforms."},
 {id:"project-7",sections:ED_CASE,title:"From Mad Magazine to B-Movies",when:"2025",tags:["Editorial"],sub:"A redesigned AIGA Eye on Design article, in print and on the web",software:["InDesign","Figma"],skillsLabel:"Deliverables",skills:["Four-page magazine layout","Scrollable web experience"],desc:"An editorial design project exploring the visual storytelling of an article from AIGA Eye on Design, across a four-page magazine layout and a scrollable digital experience."}
];
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const filter=new Set();

const tag=t=>`<span class="pill sm">${t}</span>`;
const card=(p,i)=>`<a class="card" href="#${p.id}" data-tags="${p.tags.join(',')}">
 <div class="thumb">${COVER[p.id]?`<img class="cov" src="${COVER[p.id]}" alt="">`:`<span>Image ${i+1}</span>`}</div>
 <div class="meta"><h3>${p.title}</h3><p>${p.sub||'Short project description.'}</p><div class="tags">${p.tags.map(tag).join('')}</div></div></a>`;

function renderGrids(){
 $$('[data-grid]').forEach(g=>g.innerHTML=PROJECTS.map(card).join(''));
 $$('[data-pills]').forEach(w=>{
  w.innerHTML=CATS.map(c=>`<button class="pill" aria-pressed="false">${c}</button>`).join('')+(w.classList.contains('float')?BLANKS.map(t=>`<span class="pill blank"${t?'':' aria-hidden="true"'} style="min-width:${Math.floor(3+Math.random()*3)}em">${t||'&#8203;'}</span>`).join(''):'');
  $$('button.pill',w).forEach(b=>b.onclick=()=>{if(w.classList.contains('float')&&isFloating()){drop();return}const t=b.textContent;filter.has(t)?filter.delete(t):filter.add(t);applyFilter();if(w.closest('#v-home')&&filter.size===1&&filter.has(t))$('#work').scrollIntoView()});
 });
}
function applyFilter(){
 $$('.pill[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(filter.has(b.textContent))));
 $$('.card').forEach(c=>c.classList.toggle('hide',filter.size>0&&!c.dataset.tags.split(',').some(t=>filter.has(t))));
}
function initAW(){const el=$('#v-project .aw');if(!el)return;el.querySelectorAll('img').forEach(i=>i.src=AW_TILE);if(!('IntersectionObserver' in window)){el.classList.add('in');return}
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){el.classList.add('in');io.disconnect()}})},{threshold:.35});io.observe(el)}
function initProto(){
 document.querySelectorAll('[data-mid]').forEach(el=>{const A=['Compile','Data Vis','Expanded graph with AI analysis','Flagged Items','Report'];
  el.innerHTML=A.map((a,k)=>'<div role="img" aria-label="Mid-fidelity '+a+' screen" style="background-image:url('+VS_IMG.us_mid+');background-position:0 '+(k*25.05)+'%"></div>').join('')});
 document.querySelectorAll('[data-proto]').forEach(el=>{
  const K=['us_s1','us_s2','us_s3','us_s4','us_s5','us_s6','us_s7'];
  const L=['Compile: Import Logs','Data Vis dashboard','Adopted Feature Users','Flag for Teams','Flagged Items','Generate Report','Share File'];
  const H=[[1497,980,270,47],[336,204,360,224],[1500,286,76,72],[1060,856,124,42],[1559,988,270,47],[1269,745,198,42],[1215,936,245,47]];
  const T=['View Data Vis','Adopted feature users','Flag icon','See Flagged','Generate Report','Send to Teams','Send Report'];
  let i=0;
  el.innerHTML='<div class="pframe"><img alt=""><button class="phot" type="button"></button></div><div class="pbar"><span class="pstep"></span><div class="pdots">'+K.map(()=>'<i></i>').join('')+'</div><div class="pbtns"><button type="button" data-b>Back</button><button type="button" data-r>Restart</button></div></div>';
  const im=el.querySelector('img'),hb=el.querySelector('.phot'),st=el.querySelector('.pstep'),dots=el.querySelectorAll('.pdots i'),bb=el.querySelector('[data-b]');
  function show(){
   im.src=VS_IMG[K[i]];im.alt=L[i]+' screen';
   const h=H[i];hb.style.cssText='left:'+h[0]/19.2+'%;top:'+h[1]/10.8+'%;width:'+h[2]/19.2+'%;height:'+h[3]/10.8+'%';
   hb.setAttribute('aria-label',i<6?'Click '+T[i]+' to continue':'Click '+T[i]+' to restart');
   st.textContent=(i+1)+' / '+K.length+'  '+L[i];
   dots.forEach((d,n)=>d.classList.toggle('on',n===i));bb.disabled=i===0;
  }
  hb.onclick=()=>{i=i<K.length-1?i+1:0;show()};
  bb.onclick=()=>{if(i>0){i--;show()}};
  el.querySelector('[data-r]').onclick=()=>{i=0;show()};
  show();
 });
}
function renderProject(id){
 const i=PROJECTS.findIndex(p=>p.id===id); if(i<0) return false;
 const p=PROJECTS[i], prev=PROJECTS[(i+PROJECTS.length-1)%PROJECTS.length], nx=PROJECTS[(i+1)%PROJECTS.length];
 const shot=(c,n)=>`<div class="shot ${c}"><span>Image ${n}</span></div>`;
 $('#v-project').innerHTML=`<div class="proj">
  <aside class="side" aria-label="Project details">
   <a class="back" href="#design">&larr; Back to Design</a>
   <h1>${p.title}</h1>
   <p class="when">${p.when||'Date range'}</p>
   <div class="tags">${p.tags.map(tag).join('')}</div>
   ${p.team?`<dl class="facts">
    <div><dt>${p.roleLabel||'Role'}</dt><dd>${p.role||'Role'}</dd></div>
    <div><dt>${p.teamLabel||'Team'}</dt><dd>${p.team}</dd></div>
   </dl>`:''}
   <h4>Overview</h4>
   ${p.body||`<p>${p.desc||'Short project description goes here: the problem, your role, and what you made.'}</p>`}
   ${p.desc||p.body?'':'<div class="ph-line" style="width:92%"></div><div class="ph-line" style="width:78%"></div><div class="ph-line" style="width:60%"></div>'}
   <div class="two">
    ${p.skills?`<div><h4>${p.skillsLabel||'Skills'}</h4><ul>${p.skills.map(s=>`<li>${s}</li>`).join('')}</ul></div>`:''}
    <div><h4>${p.swLabel||'Software'}</h4><ul>${(p.software||['Software','Software']).map(s=>`<li>${s}</li>`).join('')}</ul></div>
   </div>
   ${p.sections?`<nav class="snav" aria-label="Case study sections">${p.sections.map(x=>`<a href="#sec-${x.id}" data-sec="${x.id}">${x.title}</a>`).join('')}</nav>`:''}
  </aside>
  <div class="scroll${p.fit?' fit':''}">
   ${p.sections?`<div class="case">${p.sections.map((x,n)=>`<section id="sec-${x.id}"><p class="eyebrow">${String(n+1).padStart(2,'0')}</p><h2>${x.title}</h2>${x.subs.map(b=>(b.h?`<h3>${b.h}</h3>`:'')+b.html+(b.imgs?b.imgs.map((k,n)=>`<img class="case-photo" src="${VS_IMG[k]}" alt="${(b.alts&&b.alts[n])||b.h}" loading="lazy">`).join(''):b.img?`<img class="case-photo" src="${VS_IMG[b.img]}" alt="${b.alt||b.h}" loading="lazy"${b.w?` style="max-width:${b.w}"`:''}>`:b.wide?`<div class="hscroll"><img src="${VS_IMG[b.wide]}" alt="${b.h}" loading="lazy"></div>`:b.noimg?'':`<div class="shot a case-img"><span>Image</span></div>`)).join('')}</section>`).join('')}</div>`:IMGS[id]?IMGS[id].map((s,k)=>{const im=`<img src="${s}" alt="${p.title} presentation, section ${k+1}" loading="lazy">`;return p.caps&&p.caps[k]?`<figure class="cfig">${im}<figcaption>${p.caps[k]}</figcaption></figure>`:im}).join(''):`
   ${shot('a',1)}
   <p class="cap">Caption or short note about this image.</p>
   <div class="row2">${shot('b',2)}${shot('b',3)}</div>
   ${shot('a',4)}
   <p class="cap">Process, sketches, or a detail worth zooming in on.</p>
   <div class="row2">${shot('c',5)}${shot('c',6)}</div>
   ${shot('a',7)}`}
   
  </div></div>`;
 colorTags();
 initAW();
 initProto();
 if(p.sections){
  const links=$$('.snav a');
  links.forEach(a=>a.onclick=e=>{e.preventDefault();$('#sec-'+a.dataset.sec).scrollIntoView({behavior:'smooth'})});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.dataset.sec===e.target.id.slice(4)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-20% 0px -70% 0px'});
  $$('.case section').forEach(x=>io.observe(x));
  links[0]&&links[0].setAttribute('aria-current','true');
 }
 return true;
}
const PHOTOS=[{"w": 1360, "h": 924, "a": "Man sunbathing in a chair on a grassy riverbank, a rowing boat moored beside him", "u": "assets/u.jpg"}, {"w": 903, "h": 1360, "a": "Two stylish people in tailoring and sunglasses against a pale wall, one wearing a wide white hat", "u": "assets/u-2.jpg"}, {"w": 1360, "h": 903, "a": "Rower in a striped singlet sculling on the river", "u": "assets/u-3.jpg"}, {"w": 1360, "h": 903, "a": "Street artist painting beside his stall while a woman looks on", "u": "assets/u-4.jpg"}, {"w": 903, "h": 1360, "a": "Man in a red cap and denim shorts seated on a yellow bollard, holding a tote bag", "u": "assets/u-5.jpg"}, {"w": 1360, "h": 903, "a": "Hillside villas and cypress trees above the Tuscan valley", "u": "assets/u-6.jpg"}, {"w": 1360, "h": 903, "a": "Sunlit stone arcade with rounded arches", "u": "assets/u-7.jpg"}, {"w": 903, "h": 1360, "a": "Man in a blue pinstripe suit and straw boater hat leaning against a wooden wall", "u": "assets/u-8.jpg"}, {"w": 1360, "h": 903, "a": "Marble fountain in a palace courtyard", "u": "assets/u-9.jpg"}, {"w": 1360, "h": 903, "a": "Curved stone balustrade with a flower growing from it", "u": "assets/u-10.jpg"}, {"w": 903, "h": 1360, "a": "Man in a white jacket and checked trousers standing under a tree by a brick wall", "u": "assets/u-11.jpg"}, {"w": 1360, "h": 903, "a": "Pink water lily among green lily pads", "u": "assets/u-12.jpg"}, {"w": 1360, "h": 951, "a": "Hummingbird hawk-moth hovering at pink flowers", "u": "assets/u-13.jpg"}, {"w": 672, "h": 1170, "a": "Shoppers at a busy fruit market stall", "u": "assets/u-14.jpg"}, {"w": 1360, "h": 903, "a": "Butterfly in flight above yellow flowers and a blue sky", "u": "assets/u-15.jpg"}, {"w": 1360, "h": 903, "a": "Church bell tower seen through an ornate iron gate", "u": "assets/u-16.jpg"}, {"w": 1360, "h": 903, "a": "Lily pond with reflections of trees", "u": "assets/u-17.jpg"}, {"w": 1360, "h": 903, "a": "Orange and yellow coastal houses above the sea", "u": "assets/u-18.jpg"}, {"w": 886, "h": 886, "a": "Pastel buildings with green shutters beside the sea", "u": "assets/u-19.jpg"}, {"w": 1360, "h": 903, "a": "Man stretching with arms out on a dirt path beside the river", "u": "assets/u-20.jpg"}];
const STRIPS=[{"w": 760, "h": 4720, "a": "Black-and-white film strip, frames 14 to 19: Florence cathedral details and an art market stall", "s": 1, "u": "assets/u-21.jpg"}, {"w": 760, "h": 2365, "a": "Black-and-white film strip, frames 1 to 3: street portraits of people in tailored outfits and a long-haired man", "s": 1, "u": "assets/u-22.jpg"}, {"w": 760, "h": 4430, "a": "Black-and-white film strip, frames 7 to 12: a man in a hat on a brick street, a horse with tack, and friends in a doorway", "s": 1, "u": "assets/u-23.jpg"}];
[[2,2],[8,0],[15,1]].forEach(([at,k])=>PHOTOS.splice(at,0,STRIPS[k]));
const PAINTINGS=[{"w": 796, "h": 988, "t": "Gemstones", "m": "Self-portrait \u2022 Acrylic on canvas", "a": "Self-portrait painted with colorful faceted gemstones across the face, against a blue swirled background", "u": "assets/u-24.jpg"}, {"w": 768, "h": 1024, "t": "Through the Gemstone Lens", "m": "A study on light and reflection through a faceted gemstone \u2022 Acrylic on canvas", "a": "Round painting of a face refracted into faceted gemstone shards", "u": "assets/u-25.jpg"}, {"w": 974, "h": 806, "t": "Ticket Blaster", "m": "Acrylic and glitter on canvas", "a": "Painting of a laughing child in a red crown and safety goggles, surrounded by flying tickets and glitter", "u": "assets/u-26.jpg"}];
const SECS=[['painting','Painting'],['photography','Photography']];
function initLightbox(){
 const lb=$('#lightbox'),im=$('#lbimg');let cur=0;
 const show=i=>{cur=(i+PHOTOS.length)%PHOTOS.length;im.src=PHOTOS[cur].u;$('.lbstage').classList.toggle('tall',!!PHOTOS[cur].s);$('.lbstage').scrollTop=0;im.alt=PHOTOS[cur].a;$('#lbcount').textContent=(cur+1)+' / '+PHOTOS.length};
 const open=i=>{show(i);lb.classList.add('on');document.body.style.overflow='hidden';$('#lbclose').focus()};
 const close=()=>{lb.classList.remove('on');document.body.style.overflow=''};
 window._lbOpen=open;
 $('#lbclose').onclick=close;$('#lbprev').onclick=()=>show(cur-1);$('#lbnext').onclick=()=>show(cur+1);
 lb.onclick=e=>{if(e.target===lb||e.target.classList.contains('lbstage'))close()};
 if(!window._lbKeys){window._lbKeys=1;document.addEventListener('keydown',e=>{const l=$('#lightbox');if(!l||!l.classList.contains('on'))return;if(e.key==='Escape')$('#lbclose').click();if(e.key==='ArrowLeft')$('#lbprev').click();if(e.key==='ArrowRight')$('#lbnext').click()})}
}
function phBtn(p,i){return `<button type="button" class="ph${p.s?' strip':''}" data-i="${i}" aria-label="Enlarge ${p.s?'film strip':'photo'} ${i+1}: ${p.a}" style="aspect-ratio:${p.w}/${p.h}"><img src="${p.u}" alt="${p.a}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></button>`}
function phGallery(){return '<div class="mas"></div>'}
function layoutMas(){const el=$('.mas');if(!el)return;const n=innerWidth>900?3:2;if(el.dataset.n==n)return;el.dataset.n=n;
 const cols=Array.from({length:n},()=>({h:0,html:''}));
 PHOTOS.forEach((p,i)=>{const c=cols.reduce((a,b)=>b.h<a.h?b:a);c.html+=phBtn(p,i);c.h+=p.h/p.w});
 el.innerHTML=cols.map(c=>`<div class="mcol">${c.html}</div>`).join('');el.style.setProperty('--n',n);
 $$('.ph',el).forEach(b=>b.onclick=()=>window._lbOpen&&window._lbOpen(+b.dataset.i))}
addEventListener('resize',()=>{clearTimeout(window._mt);window._mt=setTimeout(layoutMas,150)});
function renderArt(){
 $('#art').innerHTML=SECS.map(([k,t])=>k==='painting'?`<section class="asec" id="art-${k}"><h2>${t}</h2><div class="prow">${PAINTINGS.map(p=>`<figure class="pt"><div class="pimg" style="aspect-ratio:${p.h>p.w?'4/5':p.w+'/'+p.h}"><img src="${p.u}" alt="${p.a}" width="${p.w}" height="${p.h}" style="object-position:50% 80%" loading="lazy" decoding="async"></div><figcaption><b>${p.t}</b><span>${p.m}</span></figcaption></figure>`).join('')}</div></section>`:k==='photography'?`<section class="asec" id="art-${k}"><h2>${t}</h2>${phGallery()}<p class="acap"><b>Italy, Summer 2026</b><br>Photographed in a photography and film class while studying abroad in Florence.</p></section>`:`<section class="asec" id="art-${k}"><h2>${t}</h2><div class="agrid"><div class="shot a1"><span>Image 1</span></div><div class="shot a2"><span>Image 2</span></div><div class="shot a3"><span>Image 3</span></div><div class="shot a4"><span>Image 4</span></div></div><p class="acap"><b>Artwork title, Year</b><br>Short description of the piece.</p></section>`).join('');
 $$('.gside button').forEach(b=>b.onclick=()=>$('#art-'+b.dataset.sec).scrollIntoView({behavior:'smooth'}));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.gside button').forEach(b=>b.dataset.sec===e.target.id.slice(4)?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}),{rootMargin:'-35% 0px -55% 0px'});
 $$('.asec').forEach(s=>io.observe(s));
 layoutMas();
 initLightbox();
}
function route(){
 const h=(location.hash||'#home').slice(1);
 let view='home';
 if(h==='about') view='about';
 if(h==='fun-art') view='fun-art';
 else if(h.startsWith('project-')&&renderProject(h)) view='project';
 $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+view));
 setNav(h==='design'||view==='project'?'design':view);
 window.scrollTo({top:0,behavior:'instant'});
 if(view==='home')measure();
 if(h==='design')$('#work').scrollIntoView({behavior:'instant'});
}
function setNav(k){$$('nav a').forEach(a=>a.dataset.nav===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
// Cover pills start scattered over the headline, then fall into a row on scroll.
function genSP(){const n=CATS.length+BLANKS.length,slots=[];for(let c=0;c<4;c++)for(let r=0;r<3;r++)slots.push([c,r]);slots.sort(()=>Math.random()-.5);
 return Array.from({length:n},(_,i)=>{const[c,r]=slots[i%slots.length];return[.03+.2*c+Math.random()*.12,.08+.2*r+Math.random()*.12,(Math.random()<.5?-1:1)*(4+Math.random()*8)]})}
let SP=genSP();let base=[];
// Pill colours from the reference; text is black or white, whichever gives the higher contrast (all pass WCAG AA 4.5:1).
const PAL=['#EEF519','#20C86A','#FF7B31','#7280F5','#FF90C8','#FF5E5B','#A8D4FF','#D95AC8','#2FD3A4','#4F8CFF'];
function lum(x){const c=[1,3,5].map(i=>{const v=parseInt(x.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
const CATCOL={};
function ink(c){return '#000'}
function colorTags(){$$('.tags .pill').forEach(t=>{const c=CATCOL[t.textContent];if(c){t.style.background=c;t.style.color=ink(c)}})}
function colorize(){const pal=PAL.slice().sort(()=>Math.random()-.5);$$('.float .pill').forEach((b,i)=>{const c=pal[i%pal.length];b.style.background=c;b.style.color=ink(c);if(b.textContent.replace(/\u200b/g,'').trim())CATCOL[b.textContent]=c});colorTags()}
let clickMs=0,dropping=false;
function bounce(x){const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375}
function drop(){if(dropping||clickMs>=900)return;dropping=true;const s=performance.now();(function f(now){clickMs=now-s;update();if(clickMs<900+70*12)requestAnimationFrame(f);else dropping=false})(s)}
document.addEventListener('click',e=>{if(!$('#v-home').classList.contains('on')||e.target.closest('a,button,.pill,header'))return;drop()});
$('.logo').addEventListener('click',()=>{clickMs=0;dropping=false;SP=genSP();colorize();scrollTo({top:0,behavior:'auto'});measure()});
document.querySelector('[data-nav="design"]').addEventListener('click',()=>{if(location.hash==='#design')$('#work').scrollIntoView({behavior:'smooth'})});
function isFloating(){if(!$('#v-home').classList.contains('on')||dropping||clickMs>=900||matchMedia('(prefers-reduced-motion:reduce)').matches)return false;return scrollY/Math.max(300,innerHeight*.5)<1}
const curLabel=document.createElement('div');curLabel.className='curlabel';curLabel.textContent='Click to drop';document.body.appendChild(curLabel);
const CASE_IDS=PROJECTS.filter(p=>p.sections).map(p=>'#'+p.id);
document.addEventListener('mousemove',e=>{const t=e.target.closest?e.target:null;let txt='';
 if(t&&t.closest('.float .pill')&&isFloating())txt='Click to drop';
 else if(t&&t.closest('.aphotos figure'))txt=t.closest('.aphotos figure').dataset.cap;
 else{const c=t&&t.closest('.card');if(c&&t.closest('.thumb,h3'))txt=CASE_IDS.includes(c.getAttribute('href'))?'View case study':'View project'}
 document.body.classList.toggle('rel',!!txt);if(txt){if(curLabel.textContent!==txt)curLabel.textContent=txt;curLabel.style.transform='translate('+(e.clientX+14)+'px,'+(e.clientY+14)+'px)'}});
document.addEventListener('mouseleave',()=>document.body.classList.remove('rel'));
let dirty=false;
function measure(){const hero=$('.hero');if(!hero||!hero.offsetWidth)return;if(scrollY>5){dirty=true;return}
 const hr=hero.getBoundingClientRect(),W=hr.width,H=hr.height;
 base=$$('#v-home .float .pill').map((b,i)=>{const s=SP[i]||[.5,.3,0];b.style.transform='none';const r=b.getBoundingClientRect();return{b,dx:s[0]*W-(r.left-hr.left),dy:s[1]*H-(r.top-hr.top),r:s[2]}});update()}
function update(){if(dirty&&scrollY<5){dirty=false;measure();return}
 let p=Math.min(1,Math.max(0,scrollY/Math.max(300,innerHeight*.5)));if(matchMedia('(prefers-reduced-motion:reduce)').matches)p=1;
 const es=1-Math.pow(1-p,3);base.forEach((o,i)=>{const e=Math.max(es,bounce(Math.min(1,Math.max(0,(clickMs-i*70)/900))));o.b.style.transform='translate('+o.dx*(1-e)+'px,'+o.dy*(1-e)+'px) rotate('+o.r*(1-e)+'deg)'});
 const fl=$('.float');if(fl)fl.classList.toggle('stuck',p>=1&&fl.getBoundingClientRect().top<=72)}
addEventListener('scroll',update,{passive:true});addEventListener('resize',measure);addEventListener('load',measure);if(document.fonts)document.fonts.ready.then(measure);
document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('.thumb');if(t){const r=t.getBoundingClientRect();t.style.setProperty('--x',(e.clientX-r.left)+'px');t.style.setProperty('--y',(e.clientY-r.top)+'px')}});
renderGrids(); colorize(); renderArt(); window.addEventListener('hashchange',route); route();

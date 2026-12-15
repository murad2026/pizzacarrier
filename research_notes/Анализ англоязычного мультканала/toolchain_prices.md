# AI-assisted 2D animated comedy toolchain and prices (as of mid-December 2026)

Method note (2026-12-15): WebFetch could not reach any vendor site in this session (runwayml.com, elevenlabs.io and others failed to resolve because they are outside the session's allowed network). Every figure below comes from web-search result summaries, which are mostly third-party pricing aggregators dated May–December 2026. Sources often disagree, and the conflicts are flagged where they appear. Check each vendor's live pricing page before buying. Figures not backed by a 2026 source are in the Gaps sections.

**Big changes to note:** OpenAI Sora was fully shut down in 2026. Google's video lineup moved to Gemini Omni Flash, with Veo 3.1 tiers being retired. Midjourney V8.x replaced Omni Reference with an Edit Model. Runway's Unlimited plan was retired. Suno added monthly download caps (Sept 2026). Udio is now a walled garden with no downloads.

## 1. Character consistency (images)

### Takeaway
For recurring 2D cartoon characters, the 2026 consensus is:
- **Nano Banana (Google Gemini image) family:** best for multi-character scenes and edit-by-reference.
- **Midjourney V8.x:** best for an art-directed look, but its reference workflow changed in 2026.
- **Trained Flux LoRA:** highest fidelity across many shots, at the cost of setup.

For a series, the most robust route is a Flux LoRA per character plus Nano Banana edits.

### Cited Findings
- **Nano Banana, multi-character scenes:** rated strongest for these. Nano Banana 2 supports up to 4 character references and Nano Banana Pro up to 5. One guide says Nano Banana 2.1 keeps up to 4 characters and 10 objects consistent at up to 4K. The model card warns consistency "is not always perfect." — [Ideogram blog](https://ideogram.ai/blog/best-ai-image-generators-consistent-characters/); [Higgsfield](https://higgsfield.ai/blog/tools-for-consistent-ai-characters); [Queststudio](https://queststudio.io/blog/best-ai-models-for-character-consistency)
- **Midjourney model change:** V8.2 reportedly became the default on July 24, 2026, and its Edit Model replaces Omni Reference (--oref) and Character Reference. Omni Reference reportedly works only when the version is set to V7. Sources conflict, and some older pages still call V7 the default. — [UD.hk, 2026-09](https://www.ud.hk/en/blogs/insight/article/ai-character-consistency-2026-09-02); [Toolscopia](https://www.toolscopia.com/blog/how-to-get-consistent-ai-characters-across-every-image/); [Pixverse MJ review, May 2026](https://pixverse.ai/en/blog/midjourney-ai-image-generator-review)
- **Midjourney prices (monthly / annual-equivalent):**
  - Basic: $10 / $8, about 3.3 fast GPU hours, no Relax mode, SD-only video.
  - Standard: $30 / $24, 15 fast hours.
  - Pro: $60 / $48, 30 fast hours.
  - Mega: $120 / $96, 60 fast hours.
  - Stealth mode (private generations) is on Pro and Mega only. Basic and Standard images are public.
  - Video: 5-second image-to-video clips, extendable to 21 s.

  Sources: [nocode.mba](https://www.nocode.mba/articles/midjourney-pricing); [felloai](https://felloai.com/midjourney-pricing/); [aipresso](https://aipresso.com/blog/midjourney-pricing)
- **Flux + LoRA:** a LoRA needs about 15–30 reference images and trains in roughly 30 minutes on a mid-range GPU. It holds well for long series and any pose, but needs 8–12 GB VRAM and setup. FLUX.2 also has a multi-reference feature that needs no training. — [Flick.art](https://flick.art/blog/img2img-consistent-character); [iimagined](https://iimagined.ai/blog/consistent-character-ai-complete-guide)
- **Google AI Pro ($19.99/mo):** includes 1,000 Flow credits, so the Nano Banana / Gemini image tools can be bundled with video credits. — [inferencehub](https://inferencehub.org/blog/google-flow-pricing-2026)

### Inferences
- **Recommended workflow:**
  1. Design the characters once (Midjourney or Nano Banana).
  2. Build a 20–30 image turnaround and expression sheet per character.
  3. Train a Flux LoRA per character on a hosted trainer (fal / Replicate / Civitai) so no local GPU is needed.
  4. Use Nano Banana for fast "put character X in scene Y" edits.
- **Midjourney privacy:** the creator needs Pro ($60) if unreleased characters should stay private (stealth). Standard makes generations public.
- **Line-art drift:** flat 2D styles with simple shapes and limited palettes hold consistency far better than detailed styles in every tool. This is a design choice that lowers both cost and rerolls.

### Gaps
- No 2026 sources found for:
  - LoRA training prices on fal, Replicate or Civitai (per-run cost).
  - Leonardo or Scenario plan prices.
  - GPT-image (OpenAI) editing prices.
- No head-to-head test specifically on 2D cartoon (rather than photoreal) consistency was found. The available rankings come from SEO-style blogs.

## 2. Storyboarding / previs

### Takeaway
LTX Studio is the main AI storyboard-to-animatic tool with priced 2026 plans. A commercial license starts at its Standard tier (about $35/mo). No 2026 data was found for Katalist or Boords.

### Cited Findings
- **LTX Studio plans:** three paid tiers from about $12 to $100/mo plus a free plan (Toolradar, checked Nov 2026). Another source puts the cheapest paid tier, Lite, at $15/mo with 8,000 credits (Scopeful, May 2026). — [Toolradar](https://toolradar.com/tools/ltx-studio/pricing); [Scopeful](https://www.scopeful.org/tools/ltx-studio)
- **LTX Studio commercial use:** requires the Standard tier, about $35/mo (checked Aug 2026). The Free plan is personal use only, and Standard, Pro and Enterprise include a commercial license. — [Omid Saffari blog](https://omidsaffari.com/ja/blog/ltx-studio-pricing-ja); [ltx.studio/pricing](https://ltx.studio/pricing)

### Inferences
- **Storyboards for a comedy series:** cheap stills from the same image tool (Midjourney / Nano Banana) laid out on an editing timeline as an animatic may be enough. LTX Studio is worth paying for only if its own storyboard-to-video pipeline replaces separate tools.
- **Storyboarder (Wonder Unit)** is historically free and open-source. No 2026 status was verified.

### Gaps
- No 2026 search results for Katalist, Boords or Storyboarder pricing or status.

## 3. Image-to-video generators

### Takeaway
**Status changes:**
- **Sora:** dead (app shut down 2026-04-26, API shut down 2026-09-24).
- **Google:** shifting from Veo 3.1 to Gemini Omni Flash.
- **Kling (3.x / "4.0"):** the best value per second and the default choice for volume.
- **Runway (Gen-4.5):** pricier, with strong editing and reference tools.

**Rough API cost:** about $0.04–0.07/s for Kling, $0.05–0.10/s for Veo Lite/Fast, and $0.12–0.25/s for Runway Gen-4.5.

### Cited Findings
- **Sora:** OpenAI announced on 2026-03-24 that it was discontinuing Sora. The app shut down 2026-04-26 and the API 2026-09-24, with no replacement model. — [Wikipedia](https://en.wikipedia.org/wiki/Sora_(text-to-video_model)); [videocreate.org](https://videocreate.org/guides/sora-shutdown); [invideo, Aug 2026](https://invideo.io/blog/sora-ai-video-generator/)
- **Per-second API prices (aggregators; vary by source and channel):**

  | Model | Price per second |
  |---|---|
  | Kling 2.6 | about $0.042 (silent 720p) |
  | Kling 3.0 | about $0.07 |
  | Veo 3.1 Lite | about $0.05 (1080p) |
  | Veo 3.1 Fast | about $0.10 (720p with audio) |
  | Veo 3.1 full | about $0.40, up to $0.75 |
  | Runway Gen-4.5 | $0.12–0.25 |
  | Runway Gen-4 Turbo (older) | about $0.05 |

  Sources: [fluxnote](https://fluxnote.io/guides/ai-video-model-pricing-comparison-2026); [toolindex](https://toolindex.net/blog/ai-video-generators-price-per-second-2026); [designerbox](https://designerbox.ai/blog/ai-video-generation-cost/); [CometAPI](https://www.cometapi.com/ai-video-api-pricing/)
- **Kling subscription:**
  - Credits per month: Standard 660, Pro 3,000, Premier 8,000 (larger tiers up to 38,000).
  - Renewal prices: about $8.80 (Standard), $32.56 (Pro), $80.96 (Premier).
  - First-month prices: $6.99 (Standard), $25.99 (Pro).
  - Conflicting list prices: $10 / $37 / $92, and Ultra+ at $619.

  Sources: [magichour](https://magichour.ai/blog/kling-ai-pricing); [virse.ai](https://www.virse.ai/blog/kling-3-0-pricing); [felloai](https://felloai.com/kling-ai-pricing/)
- **Kling credit burn:** a 10 s Kling 3.0 clip costs 60–120 credits at 720p/1080p, depending on audio, and native 4K costs 300 credits. Another source says 20 credits/s at 720p. Native audio costs extra. — [virse.ai](https://www.virse.ai/blog/kling-3-0-pricing); [promptsrush](https://promptsrush.com/blog/kling-ai-pricing)
- **Kling free tier and version naming:** Fliki lists "Kling 4.0" Standard at $10 list / $6.99 first month / $8.80 renewal, with 660 credits and commercial use. The free tier has no monthly credits and no commercial use. Version naming (3.0 vs 4.0) is inconsistent across sources. — [Fliki](https://fliki.ai/blog/best-ai-animation-generators)
- **Runway plans:**
  - Standard: $12/mo annual ($15 monthly), 625 credits.
  - Pro: $28 annual ($35 monthly), 2,250 credits.
  - Max: $76 annual ($95 monthly), 9,500 credits.
  - The Unlimited plan is retired; sources give the date as June 1 or Sept 1, 2026.
  - Gen-4.5 costs 25 credits/s by one source or 12 credits/s by another; one source says it dropped to 12 in June 2026.

  Sources: [gptprompts.ai](https://gptprompts.ai/runway-pricing); [stacksheriff](https://stacksheriff.com/ai-tools/runway-pricing/); [eesel](https://www.eesel.ai/blog/runway-ai-pricing)
- **Google Flow plans:**
  - AI Plus: $4.99, 200 credits.
  - AI Pro: $19.99/mo, 1,000 credits.
  - Ultra: $99.99 for 10,000 credits or $199.99 for 25,000 credits.
- **Veo 3.1 credit costs and status:**
  - Lite: 10 credits (5 on Ultra).
  - Fast: 20 credits (10 on Ultra).
  - Quality: 100 credits.
  - Credits don't roll over.
  - Several sources say Veo 3.1 Fast and Quality retire on 2026-12-05.

  Sources: [inferencehub](https://inferencehub.org/blog/google-flow-pricing-2026); [toyboxai](https://toyboxai.io/blog/veo-3-pricing/); [costgoat, Dec 2026](https://costgoat.com/pricing/google-veo)
- **Gemini Omni Flash:** launched 2026-05-19 (Google I/O) in the Gemini app, YouTube Shorts/Create and Flow. There is no Veo 4 announcement. Sources conflict on whether Veo 3.1 is retired from the Gemini API. — [Engadget](https://engadget.com/2176590/googles-gemini-omni-can-generate-anything-from-any-input-starting-with-video); [Artlist blog](https://artlist.io/blog/veo-3-1-vs-gemini-omni-flash-how-google-just-changed-the-way-you-edit-video/); [wavespeed](https://wavespeed.ai/blog/posts/what-is-veo-4/)

### Inferences
- **Monthly footage need:** about 16 min of finished episode footage (960 s) plus Shorts. With a typical 2–4x reroll ratio, that means about 2,500–4,000 s of generated video a month.
  - At Kling's 6–12 credits/s, that is about 15k–48k credits, which exceeds Kling Premier (8,000).
  - At API rates of about $0.05–0.07/s, it is about $150–280/mo.
  - Generating every shot with image-to-video is therefore costly and inconsistent for dialogue.
  - A hybrid is cheaper: AI video for action, establishing and gag shots, and puppet animation (Section 4) for talking heads.
- **Veo/Omni value:** audio is native, but the creator voices characters himself, so built-in dialogue audio is of limited value. Silent generation plus his own voice track is cheaper.
- **Hailuo/MiniMax, Pika, Luma:** no 2026 prices verified. Treat them as secondary.

### Gaps
- No 2026 prices or versions verified for Hailuo/MiniMax, Pika, Luma (Ray) or Seedance.
- No reliable 2D-cartoon-specific quality benchmark found.
- No official Kling, Runway or Google pricing pages could be fetched.

## 4. Lip sync and performance capture

### Takeaway
For a dialogue-heavy cartoon voiced by the creator, **puppet tools** give lip sync driven directly by his audio at near-zero marginal cost:
- Adobe Character Animator (webcam and audio).
- Reallusion Cartoon Animator 5: perpetual about $149, or the Cartoon Animator 365 subscription since Jan 2026.

**AI tools** charge per second and suit occasional close-ups:
- Sync.so: about $0.05–0.083/s.
- Hedra Character-3: plans about $15–100/mo, billed per second.
- Runway Act-Two: credit-based; Standard buys about 2 minutes a month.

### Cited Findings
- **Sync.so:** lipsync-2 about $0.05/s and lipsync-2-pro about $0.083/s. Plans: Hobbyist $5/mo (1-minute cap, watermark) and Creator $19/mo. Billed per output second. The page says "as of 10 Dec 2026," but its title says "2027," so treat the dating cautiously. — [Pixara](https://www.pixara.ai/blogs/best-ai-lip-sync-tools)
- **Hedra Character-3 (sources conflict):**
  - Plans at $20 / $50 / $75 / $100 per month.
  - Basic $15 (1,500 credits), Creator $30 (5,400), Professional $75 (14,400) (Aug 2026).
  - $20 entry tier with 2,000 credits and a $50 tier with 7,200 credits (Nov 2026).
  - Billed per second of output. Character-3 costs 6 credits/s per one guide, or 3 credits/s at 540p per Hedra's plans page.

  Sources: [activepieces](https://www.activepieces.com/blog/hedra-pricing-2026-plans-credits-and-cost-per-video.md); [hedra.com/plans](https://www.hedra.com/plans); [dailyaifixs](https://dailyaifixs.com/blog/hedra-pricing-2026-credits-burn-by-the-second)
- **Runway Act-Two:** the 625 monthly credits on Standard buy roughly 2 minutes of Act-Two. No Act-Two successor was found. — [Pixara](https://www.pixara.ai/blogs/best-ai-lip-sync-tools); [skillscouter](https://skillscouter.com/runway-review/)
- **Adobe Character Animator:** described as "the clearest answer for live, expressive 2D puppets driven by webcam face tracking, body triggers, and lip sync." — [characteranimationai.com](https://www.characteranimationai.com/blog/best-ai-character-animation-tools)
- **Cartoon Animator 5:** $149 perpetual, with a promo of $74.50 seen 2026-11-05. Reallusion added subscription plans (Cartoon Animator 365) from 2026-01-06, and the subscription needs a continuous internet connection. — [La Fabrique du Net](https://www.lafabriquedunet.fr/logiciels/alternatives/alternative-cartoon-animator); [Reallusion pricing](https://reallusion.com/plan-and-pricing/individual/perpetual); [Reallusion forum](https://discussions.reallusion.com/t/2026-reallusion-software-subscription-options-expanding-your-creative-freedom/16307)
- **Lipsyncx (cartoon pay-as-you-go):** top-ups from $2.99 and 20 free trial credits. — [lipsyncx](https://lipsyncx.com/ai-character-lip-sync)

### Inferences
- **Recommended for 8-minute dialogue episodes:**
  1. Build each recurring character as a rigged 2D puppet in Cartoon Animator 5 or Character Animator, using the consistent character art from Section 1.
  2. Drive the puppets with the creator's (voice-converted) audio. This gives perfect consistency, unlimited takes and no per-second fees.
  3. Use AI lip sync (Sync.so, Hedra) only for shots that started as AI-generated video.
- **Sync.so cost check:** an 8-minute episode entirely through Sync.so lipsync-2 would cost about 480 s × $0.05 = $24, which is affordable as a fallback. Hedra at about 3–6 credits/s is similar on mid tiers.

### Gaps
- Not verified in 2026:
  - Adobe Character Animator's current bundle and price (historically included in Creative Cloud).
  - Kling's lip-sync credit cost.
  - Runway Act-Two's exact credits per second.
- No independent test of AI lip sync on flat 2D cartoon mouths was found.

## 5. Voice (speech-to-speech and cloning)

### Takeaway
ElevenLabs remains the default:
- **Voice Changer** (speech-to-speech) converts the creator's performance into other character voices while keeping his timing and acting.
- **Commercial license** starts at Starter ($6).
- **Professional Voice Cloning** starts at Creator ($22).

The Creator plan is the practical minimum for this series.

### Cited Findings
- **ElevenLabs plans:** Free $0, Starter $6, Creator $22, Pro $99, Scale $299, Business $990, plus custom Enterprise. One older source lists Starter at $5 and Scale at $330. — [nocode.mba](https://www.nocode.mba/articles/elevenlabs-pricing); [bigvu](https://bigvu.tv/blog/elevenlabs-pricing-2026-plans-credits-commercial-rights-api-costs/)
- **Monthly credits:** Creator about 121,000 and Pro about 600,000 under the newer credit system. Older character counts were Starter 30k, Creator 100k, Pro 500k. — [ai.plainenglish](https://ai.plainenglish.io/elevenlabs-in-2026-the-shared-credit-pool-that-turns-121-000-credits-into-one-afternoon-0511c5c35081); [dev.to](https://dev.to/techsifted/elevenlabs-pricing-2026-plans-credits-and-api-costs-explained-1549)
- **Voice cloning:** Instant Voice Cloning from Starter; Professional Voice Cloning from Creator. — [nocode.mba](https://www.nocode.mba/articles/elevenlabs-pricing)
- **Voice Changer and Music cost:** about 1,000 credits/min for Voice Changer and about 900 credits/min for Eleven Music, per third-party guides. ElevenLabs' API pricing lists Voice Changer at $0.12/min and Music at $0.15/min. — [ElevenLabs help: voice changer cost](https://elevenlabs.io/docs/help-center/product/core-capabilities/voice-changer/how-much-does-voice-changer-cost); [ElevenLabs API pricing](https://elevenlabs.io/pricing/api); [nesyona, Aug 2026](https://nesyona.com/articles/elevenlabs-credits-explained-2026)
- **Overage (possibly outdated):** about $0.30 per 1k characters on Starter, $0.22 on Creator, $0.18 on Pro. — [smallest.ai](https://smallest.ai/blog/elevenlabs-pricing-plans-cost-what-you-get-in-2026)
- **Rights:** plan rights do not cover cloning other people's voices or using protected material. Free-tier output is not cleared for commercial use. — [bigvu](https://bigvu.tv/blog/elevenlabs-pricing-2026-plan-worth/)

### Inferences
- **Usage math:** two 8-minute episodes plus Shorts need roughly 20–30 minutes of converted dialogue a month. At about 1,000 credits/min that is 20k–30k credits, well inside Creator's roughly 121k, which leaves room for retakes and Eleven Music/SFX.
- **Recording tips:** keep each character's converted voice as a saved custom voice (designed or cloned) for consistency. Record each character's lines on a separate take or track to simplify conversion.

### Gaps
- Not verified in 2026:
  - Eleven v3 text-to-speech pricing.
  - Alternatives (Resemble, Altered, open-source RVC/Seed-VC) and their prices.

## 6. Music and SFX licensing

### Takeaway
**Status of the AI music platforms:**
- **Suno:** licensed with Warner (Nov 2025) but still in litigation with UMG and Sony. Commercial rights apply only to songs downloaded on an active paid plan. Since 2026-09-03 downloads are capped: Pro $10 = 20 per month, Premier $30 = 60 per month.
- **Udio:** settled with UMG (Oct 2025) and Warner, but is now a walled garden with no downloads, so it is unusable for YouTube soundtracks.

For a channel, a safelisted library (Epidemic or Artlist, from about $9.99/mo) or ElevenLabs Music/SFX carries less Content ID risk.

### Cited Findings
- **Label deals:**
  - Warner settled with both Suno and Udio in Nov 2025.
  - UMG settled with Udio in Oct 2025 but not with Suno; talks reportedly hit an impasse in April 2026.
  - Sony is litigating against both.
  - The terms of the Warner–Suno deal are undisclosed.

  Sources: [weraveyou, May 2026](https://weraveyou.com/2026/05/suno-udio-umg-copyright-lawsuit-musicians-2026/); [dynamoi timeline](https://dynamoi.com/learn/ai-music-distribution/ai-music-copyright-cases-timeline); [pract.is](https://pract.is/blog/suno-and-udio-now-have-licensing-deals-what-does-that-actually-mean-for-musicians). One source (frankx.ai) claims UMG also settled with Suno, which conflicts with the others.
- **Udio:** disabled public downloads after the UMG settlement and is moving to a walled-garden licensed platform in 2026. — [undetectr](https://undetectr.com/blog/suno-udio-licensing-deals-explained); [aivortex](https://www.aivortex.io/legal/ai-case-law/suno-udio-music-ai/)
- **Suno download caps (from 2026-09-03):**
  - Pro: 20 downloads per month.
  - Premier: 60 per month; downloads inside Suno Studio are uncapped.
  - Free: 7 lifetime downloads.
  - No rollover.
  - Commercial rights need an active paid plan at download time.
  - No price for extra downloads was listed (checked 2026-11-16).
  - A "Platinum" plan with 120 downloads, launched 2026-11-23, is unverified.

  Sources: [Suno blog](https://about.suno.com/blog/suno-updates-tos); [Music Business Worldwide](https://www.musicbusinessworldwide.com/suno-limits-pro-subscribers-to-20-song-downloads-per-month); [usagepricing](https://www.usagepricing.com/blueprint/activity/suno-2026-11-23-platinum-plan-launch)
- **Suno prices:** Pro $10/mo, Premier $30/mo, about 20% less billed annually. — [diyai](https://diyai.io/ai-tools/audio-generation/suno-pricing/)
- **Epidemic Sound vs Artlist:**
  - Both start at $9.99/mo on annual billing.
  - Epidemic safelists your connected YouTube channel. A claim usually means YouTube found the music but couldn't confirm a license, and disputing within 5 days preserves revenue.
  - Artlist uses its "Clearlist" registry by channel ID.

  Sources: [Epidemic blog](https://www.epidemicsound.com/blog/artlist-vs-epidemic-sound/); [Epidemic help](https://help.epidemicsound.com/hc/en-us/articles/26253712691730-Why-was-a-Content-ID-claim-received-from-Epidemic-Sound)
- **ElevenLabs Music:** commercial use from Starter, about $0.15/min via the API. — [ElevenLabs API pricing](https://elevenlabs.io/pricing/api)

### Inferences
- **A comedy series needs mostly** short stings, transitions and underscore loops, plus SFX. For that, Epidemic or Artlist covers both music and SFX with channel safelisting. ElevenLabs SFX/Music, already paid for under Creator, fills custom gaps.
- **Suno** is useful for a theme song or parody songs: one Pro month gives 20 downloads. Keep proof of the active-plan download date in case of a claim.

### Gaps
- No reliable source on how YouTube's Content ID treats Suno or AI tracks, or whether Suno outputs get registered by third parties.
- Exact current Epidemic and Artlist tier prices beyond the entry level were not verified.

## 7. Editing

### Takeaway
**Editor options:**
- **DaVinci Resolve (free):** the safest editor for a monetized channel.
- **Premiere:** an option if already in Adobe's ecosystem.
- **CapCut:** the 2026 terms (dated 2026-04-15) grant ByteDance / TikTok USDS a perpetual, irrevocable, sublicensable license to user content, which is a concern for original IP.

### Cited Findings
- **CapCut license:** the US terms (agreement with TikTok USDS Joint Venture; non-US with Bytedance Pte) grant a "nonexclusive, perpetual, irrevocable, royalty-free, worldwide, transferable, sublicensable license" to Your Content. The user keeps ownership. Commentary says the terms do not state that deleting content withdraws the license. — [CapCut ToS](https://www.capcut.com/clause/terms-of-service?lang=en&amp=&store_region=US); [jazz.security](https://jazz.security/dlp-explained/dlp-basics/is-capcut-safe-for-company-data/); [Isaboke Law, 2025](https://www.isabokelaw.com/blog/capcuts-new-terms-of-service-what-every-content-creator-needs-to-know)

### Inferences
- **Edit in DaVinci Resolve (free):** it covers 1080p/4K YouTube delivery, Fairlight audio for dialogue cleanup, and Fusion for compositing.
- **Avoid CapCut** for master files of the original characters. If it is used for Shorts captions at all, upload only finished exports.

### Gaps
- Not verified in 2026 (training-data figures from 2025 or earlier, not current):
  - DaVinci Resolve Studio price and version (historically a one-time $295).
  - Premiere Pro price (historically about $22.99/mo).
  - CapCut Pro price.

## 8. Budget tiers and hours per 8-minute episode

### Takeaway
Estimated monthly budgets, built from the cited prices above:
- **Lean:** about $90–130/mo, using the hybrid puppet-plus-AI workflow.
- **Comfortable:** about $280–400/mo, plus about $150–300 one-time for Cartoon Animator 5 and optionally Resolve Studio.

The hybrid approach, with puppet-driven dialogue and AI video for B-roll and gags, is what keeps two episodes a month affordable.

### Cited Findings
- All component prices are cited in Sections 1–7.

### Inferences
- **Lean stack (per month):**

  | Tool | Cost | Covers |
  |---|---|---|
  | Google AI Pro | $19.99 | Nano Banana images + 1,000 Flow credits |
  | Midjourney Basic | $10 (optional) | extra image generation |
  | Kling Pro | about $32.56 | 3,000 credits for action/establishing shots |
  | ElevenLabs Creator | $22 | Voice Changer, PVC, SFX/Music |
  | Epidemic or Artlist | $9.99 (annual) | music and SFX library |
  | DaVinci Resolve | free | editing |
  | **Total** | **about $85–95/mo** | |

  One-time: Cartoon Animator 5 at about $149 (or $74.50 on promo).
  Add Sync.so Creator at $19 for occasional AI lip sync, for about $105–115/mo.
- **Comfortable stack (per month):**

  | Tool | Cost | Covers |
  |---|---|---|
  | Midjourney Pro | $60 | stealth mode |
  | Kling Premier | about $81–92 | volume video |
  | Runway Pro | $35 | Gen-4.5, Act-Two, editing tools |
  | Hedra or Sync.so | about $20–50 | AI lip sync |
  | ElevenLabs Creator or Pro | $22–99 | voice |
  | Suno Pro | $10 | theme and songs |
  | Epidemic | about $10–20 | music library |
  | API pay-as-you-go for overflow | about $20–50 | Flux LoRA training, extra Kling/Veo seconds via fal or Replicate |
  | **Total** | **about $280–400/mo** | |

  Optional one-time: Resolve Studio.
- **Hours per 8-minute episode (rough estimate, no source found):**

  | Stage | Hours |
  |---|---|
  | Script and punch-up | 4–8 |
  | Voice recording and conversion | 2–4 |
  | Storyboard / animatic | 3–6 |
  | Asset and background generation | 4–8 |
  | Puppet dialogue animation | 8–15 |
  | AI shot generation and rerolls | 6–12 |
  | Edit, sound and music mix | 6–10 |
  | **Total** | **about 35–60 hours** |

  One-time character rigging and LoRA training adds about 10–20 hours per character up front. Two episodes a month therefore means about 70–120 hours, which works out to roughly 20–30 hours a week. Treat this as an estimate to validate with a pilot episode.

### Gaps
- No credible 2026 source with measured hours per episode for solo AI-animation creators was found. The hours above are reasoned estimates, not cited data.
- Real reroll ratios for 2D cartoon image-to-video are unknown and drive the video budget the most.

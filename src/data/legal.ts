export const LEGAL_VERSION = "2026.2";
export const LEGAL_EFFECTIVE_DATE = "December 30, 2026";

export type PrivacyRegionId =
  | "global"
  | "us-ca"
  | "eu-uk"
  | "ca"
  | "au"
  | "br";

export interface PrivacyRegionInfo {
  id: PrivacyRegionId;
  label: string;
  law: string;
  ageNote: string;
  summary: string;
  rights: string[];
}

export const PRIVACY_REGIONS: PrivacyRegionInfo[] = [
  {
    id: "global",
    label: "Global / General",
    law: "International data-minimization & local consumer standards",
    ageNote: "Intended for ages 13+ (or the minimum digital age in your country).",
    summary:
      "All profiles, readings, journal notes, streaks, and collections stay strictly in your device storage. No cloud profile or tracking identifier is collected by the app creator.",
    rights: [
      "Access & control: Everything saved by the app lives in your browser or Android app storage on your device.",
      "Erasure: Use Profile → Reset device data to wipe all local accounts, readings, cards, and consent preferences immediately.",
      "Optional AI: Live Gypsy AI readings are user-triggered only; the Offline guide runs 100% locally.",
    ],
  },
  {
    id: "us-ca",
    label: "United States (California)",
    law: "CCPA / CPRA & CalOPPA",
    ageNote: "Not directed to children under 13 (COPPA).",
    summary:
      "Under the CCPA/CPRA, Tarot Scars does not sell, share for cross-context behavioral advertising, or collect personal information into a central creator database.",
    rights: [
      "Right to know & access: All app records remain locally on your device.",
      "Right to delete: Erase all stored app data anytime via Profile → Reset device data.",
      "Do Not Track / Global Privacy Control: No ad trackers, analytics cookies, or cross-site identifiers are used.",
      "Notice of financial incentive: None. This non-profit app does not collect data in exchange for discounts or perks.",
    ],
  },
  {
    id: "eu-uk",
    label: "Europe / UK",
    law: "EU GDPR & UK GDPR",
    ageNote: "Intended for ages 16+ (or your member state's digital consent age, 13–16).",
    summary:
      "Storage of your local profile, cards, and preferences relies solely on your device (localStorage / Indexed-free storage) as strictly necessary functionality requested by you—no remote personal-data processing by the app creator occurs.",
    rights: [
      "Data minimization & privacy by design: Cloud database rules unconditionally deny all reads and writes.",
      "Right to erasure & portability: Clear all local data directly in Profile → Reset device data, or uninstall/clear site data.",
      "Right to withdraw consent: Re-open the OS permissions & legal prompt anytime from Legal & Privacy to adjust optional browser permissions.",
      "Automated decisions: Optional daily Gypsy AI readings are entertainment/reflection prompts only and carry no legal or significant effect.",
    ],
  },
  {
    id: "ca",
    label: "Canada",
    law: "PIPEDA (and provincial equivalents)",
    ageNote: "Intended for ages 13+ (with guardian guidance where required).",
    summary:
      "Consistent with PIPEDA principles, Tarot Scars limits collection to zero remote personal records and requests OS permissions only with explicit opt-in.",
    rights: [
      "Meaningful consent: Local storage and optional OS notifications are disclosed before use.",
      "Limiting collection: No real name, email, phone number, or location is collected by the creator.",
      "Safeguards: Optional offline account passwords are salted and hashed locally with PBKDF2-SHA256.",
    ],
  },
  {
    id: "au",
    label: "Australia",
    law: "Privacy Act 1988 & Australian Privacy Principles (APPs)",
    ageNote: "Intended for ages 13+.",
    summary:
      "Aligned with APP 2 (anonymity) and APP 3 (collection minimization): you can use every feature as a Guest without providing any real-world identity.",
    rights: [
      "Anonymity & pseudonymity: Local accounts accept any nickname and never transmit credentials to a server.",
      "Access & correction: Edit your display name or clear saved device data anytime in Profile.",
    ],
  },
  {
    id: "br",
    label: "Brazil",
    law: "LGPD (Lei nº 13.709/2018)",
    ageNote: "Intended for ages 13+ (with guardian consent where required by local law).",
    summary:
      "Tarot Scars operates locally on the user's device without harvesting sensitive personal data, profiling users, or storing user histories on creator-controlled servers.",
    rights: [
      "Transparency & control: Review all permission statuses and store privacy disclosures directly inside this center.",
      "Elimination of data: Wipe all device-stored data in one action via Profile → Reset device data.",
    ],
  },
];

export const GOOGLE_APPLE_INDEPENDENCE_NOTICE =
  "This application is independently created and published. It is not affiliated with, sponsored by, endorsed by, administered by, or operated by Google LLC or Apple Inc. Standalone web builds and sideloaded Android APK builds are not distributed through Google Play or the Apple App Store and are not presented as products subject to Google Play or Apple App Store curation, ownership, or brand rights. If this app is ever distributed through an official Google Play or Apple App Store channel in the future, the applicable store agreements, platform rules, and local laws of that jurisdiction will govern that distribution. This notice is informational and is not legal advice.";

export const LOTM_DISCLAIMER =
  "This app is not affiliated with the creators of THE LORD OF THE MYSTERIES franchise and is in no way making profit from this app. It is a fun build concept and is not remaking anyone's current or past projects. Made strictly with AI and edited from similar services (2025).";

export const COPYRIGHT_HEADER =
  "Copyright (c) 2026 Steven Thorpe. All rights reserved.";

export const PROPRIETARY_NOTICE = [
  'This application ("App") and all original source code, designs, graphics, text, and other materials created by Steven Thorpe are proprietary and protected by copyright law.',
  "No person or entity may copy, reproduce, modify, distribute, publish, sublicense, sell, or create derivative works from the App, in whole or in part, without the prior written permission of Steven Thorpe.",
];

export const THIRD_PARTY_INTRO =
  "This App includes third-party software licensed under the MIT, Apache-2.0, BSD-2-Clause, and ISC open-source licenses. Those third-party components remain the property of their respective copyright holders and are governed solely by their respective license terms reproduced below, not by the proprietary restrictions above.";

export const MIT_LICENSE_TEXT = `MIT License

Copyright (c) 2026 Tarot Scars Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export interface StorePrivacyRow {
  field: string;
  value: string;
  detail: string;
}

export const GOOGLE_PLAY_DATA_SAFETY: StorePrivacyRow[] = [
  {
    field: "Data collected",
    value: "No data collected",
    detail:
      "The cloud database is locked (allow read, write: if false) and cloud sync is disabled. No names, emails, photos, contacts, location, or usage analytics are collected.",
  },
  {
    field: "Data shared with third parties",
    value: "No data shared",
    detail: "No ad SDKs, data brokers, or cross-app tracking identifiers are included.",
  },
  {
    field: "Ephemeral processing (optional)",
    value: "Live Gypsy AI question",
    detail:
      "When a user explicitly requests the optional daily live Gypsy AI reading, the prompt is sent transiently over HTTPS with store: false and discarded immediately. Only a one-way SHA-256 daily-limit hash is kept in memory.",
  },
  {
    field: "Encryption in transit",
    value: "Yes (HTTPS / TLS)",
    detail:
      "Android packaging sets allowMixedContent: false so insecure plain-HTTP subresources are disallowed.",
  },
  {
    field: "Data deletion mechanism",
    value: "In-app one-tap reset",
    detail:
      "Users can delete all locally saved accounts, cards, readings, and settings in Profile → Reset device data (or by clearing app storage / uninstalling).",
  },
  {
    field: "Local credential security",
    value: "PBKDF2-SHA256 (salted)",
    detail:
      "Optional offline profile passwords are salted with 16 random bytes and hashed locally (120,000 iterations) and never transmitted.",
  },
];

export const APPLE_APP_PRIVACY: StorePrivacyRow[] = [
  {
    field: "Privacy Label summary",
    value: "Data Not Collected",
    detail:
      "Tarot Scars does not collect personal or diagnostic data tied to your identity or device.",
  },
  {
    field: "Data Used to Track You",
    value: "None",
    detail:
      "No IDFA, ATT tracking prompt needed, third-party advertising pixels, or cross-app analytics.",
  },
  {
    field: "Data Linked to You",
    value: "None",
    detail:
      "Google login is a non-functional placeholder; optional offline profiles stay strictly on the device.",
  },
  {
    field: "Data Not Linked to You",
    value: "None stored",
    detail:
      "Optional live Gypsy AI questions are processed transiently (store: false) with no stored reading history on creator servers.",
  },
  {
    field: "On-Device Storage",
    value: "Local browser / app storage",
    detail:
      "Card collections, journal readings, streaks, preferences, and legal consent status stay exclusively on your device.",
  },
];

export interface EulaSection {
  title: string;
  body: string;
}

export const EULA_SECTIONS: EulaSection[] = [
  {
    title: "1. Acceptance & License Grant",
    body: "By opening, installing, or using Tarot Scars (the \"App\"), you agree to these Terms of Use and End-User License Agreement (\"EULA\"). Subject to your compliance with these Terms, Steven Thorpe grants you a limited, non-exclusive, non-transferable, revocable license to use the App for personal, non-commercial reflection and entertainment.",
  },
  {
    title: "2. Ownership & Intellectual Property",
    body: "All original source code, designs, layouts, graphics, text, and materials created by Steven Thorpe remain proprietary and protected by copyright law (Copyright (c) 2026 Steven Thorpe. All rights reserved.). Public-domain 1909 Rider-Waite-Smith and historical Tarot de Marseille plates remain in the public domain, and third-party open-source packages remain governed by their own licenses.",
  },
  {
    title: "3. Entertainment & Reflection Only",
    body: "Tarot readings, Yes/No pulls, Pathway results, Offline guide notes, and optional Gypsy AI responses are provided strictly for creative reflection and entertainment. They do not constitute medical, mental-health, legal, financial, or professional advice. If you are experiencing distress or crisis, please contact a qualified professional or local helpline (such as 988 in the US and Canada).",
  },
  {
    title: "4. Local Accounts, Passwords & Backups",
    body: "Optional offline accounts are stored solely on your device using salted PBKDF2-SHA256 hashing. Because no account data is uploaded to the creator, forgotten passwords cannot be recovered remotely and clearing device storage or uninstalling the App permanently erases your local data.",
  },
  {
    title: "5. Optional Live AI Service",
    body: "The once-per-day live Gypsy AI feature requires an active connection to the server endpoint and transmits your question transiently to generate a response (store: false). The Offline guide works anytime without sending requests. Do not submit sensitive personal, medical, financial, or confidential third-party details into AI prompts.",
  },
  {
    title: "6. Acceptable Use",
    body: "You agree not to attempt to bypass the daily rate limit, reverse-engineer or redistribute proprietary portions of the App without prior written permission, or use the App in violation of applicable local laws.",
  },
  {
    title: "7. Platform Independence (Google & Apple)",
    body: GOOGLE_APPLE_INDEPENDENCE_NOTICE,
  },
  {
    title: "8. No Warranty (\"As Is\")",
    body: "To the fullest extent permitted by applicable local law, the App is provided \"as is\" and \"as available\" without warranties of any kind, whether express, implied, or statutory, including merchantability, fitness for a particular purpose, uninterrupted availability, or accuracy of interpretations.",
  },
  {
    title: "9. Limitation of Liability",
    body: "To the fullest extent permitted by applicable law, Steven Thorpe and Tarot Scars contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of local data, arising out of your use or inability to use the App. Nothing in these Terms excludes rights or liabilities that cannot be waived under your mandatory local consumer laws.",
  },
  {
    title: "10. Termination & Data Erasure",
    body: "You may terminate this license at any time by clearing saved data via Profile → Reset device data and removing or closing the App. Your license terminates automatically if you breach these Terms.",
  },
  {
    title: "11. Changes to These Terms",
    body: "We may update these Terms, the EULA, or the Privacy disclosures to reflect feature changes or applicable legal requirements. Material updates increment the legal version date and re-prompt for acknowledgment on your next visit.",
  },
  {
    title: "12. Severability & Entire Agreement",
    body: "If any provision of these Terms is held invalid, illegal, or unenforceable under applicable law, the remaining provisions continue in full force and effect. Together with the Privacy & Permissions disclosures, these Terms constitute the entire agreement between you and the App creator regarding your use of Tarot Scars.",
  },
  {
    title: "13. No Waiver & Governing Law",
    body: "Failure to enforce any provision of these Terms does not constitute a waiver of that right. Except where mandatory local consumer-protection laws in your jurisdiction apply, these Terms are governed by generally applicable copyright and contract principles without waiving your statutory local rights.",
  },
  {
    title: "14. Intellectual Property Takedown & Privacy Inquiries",
    body: "Rights holders who believe content in this App infringes their copyright or trademark may submit a good-faith notice (identifying the work, the material in question, and contact details) through the App's official repository or distribution listing for prompt review and removal. Because no personal user data is collected or stored on creator servers, privacy access and deletion requests are fulfilled directly on-device via Profile → Reset device data.",
  },
];

export const AI_CONTENT_DISCLOSURE =
  "Live Gypsy AI readings are generated by an AI language model (transient processing, store: false) combined with deterministic seeded state and domain rules. Outputs may contain inaccuracies, should never be relied upon as factual predictions or professional advice, and are labeled as AI-generated for creative reflection. As disclosed in the Legal Notice, this app concept was built with AI assistance in 2025.";

export const CRISIS_SUPPORT_NOTICE =
  "Tarot Scars is not a substitute for healthcare, therapy, or emergency services. If you are feeling overwhelmed, unsafe, or in distress, please reach out to someone you trust or contact a free, confidential helpline: call or text 988 in the US and Canada, call 111 or Samaritans at 116 123 in the UK, or find local support worldwide at findahelpline.com.";

export const COOKIE_AND_STORAGE_SUMMARY = [
  {
    key: "localStorage (arcana:* keys)",
    purpose:
      "Stores your local display name, optional salted PBKDF2-SHA256 offline profiles, card collection, reading journal, deck bonds, Pathway quiz result, local community posts, daily Gypsy AI reading cache, and legal consent version.",
    duration: "Until you clear device data or uninstall.",
  },
  {
    key: "sessionStorage (arcana:splash-seen)",
    purpose: "Remembers whether the welcome splash animation already played during the current tab session.",
    duration: "Cleared automatically when the tab/app closes.",
  },
  {
    key: "Advertising & analytics cookies",
    purpose: "None. Zero ad cookies, zero analytics beacons, zero fingerprinting, and zero cross-site trackers are used.",
    duration: "Not applicable (0 cookies set).",
  },
];

export const ARTWORK_AND_CONTENT_CREDITS = [
  {
    collection: "Rider-Waite-Smith (1909 Major Arcana)",
    attribution:
      "Public domain illustrations by Pamela Colman Smith under the direction of Arthur Edward Waite, first published in 1909 by William Rider & Son.",
  },
  {
    collection: "Tarot de Marseille (Historical Woodcuts)",
    attribution:
      "Public domain historical European woodcut illustrations.",
  },
  {
    collection: "Thoth-Inspired Edition Plates",
    attribution:
      "Color-tinted public-domain reference plates paired with original app commentary.",
  },
  {
    collection: "The Cards of Blasphemy (Fan-Inspired)",
    attribution:
      "Non-profit original Victorian-gothic fan concept inspired by tarot archetypes and pathway themes. Not affiliated with or endorsed by the creators of THE LORD OF THE MYSTERIES.",
  },
];

export const COMMUNITY_LOCAL_ONLY_NOTICE =
  "Posts created in the Community tab are stored strictly on your own device alongside built-in sample reflections. They are never uploaded, moderated centrally, or visible to other users, and you may delete any post at any time.";

export const ACCESSIBILITY_STATEMENT =
  "Tarot Scars aims to remain usable with keyboards, screen readers, and motion sensitivities. Navigation landmarks, modal dialogs, and interactive tabs expose semantic roles and Escape-key dismissal, animated splash and Pathways transitions honor prefers-reduced-motion, and color pairings are chosen for legible contrast on dark surfaces.";

export const CONTACT_AND_TAKEDOWN_NOTE =
  "No personal user email addresses or server accounts are collected by this app. To exercise local privacy rights (access, edit, or erase), use Profile directly on your device. For formal copyright, DMCA/takedown, or accessibility inquiries, please open an issue or contact the maintainer through the official repository or distribution page where you obtained this build.";

export const ADDITIONAL_OSS_LICENSES = [
  {
    name: "ISC License (applies to lucide-react)",
    text: `ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2023.

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`,
  },
  {
    name: "BSD 2-Clause License (applies to dotenv)",
    text: `BSD 2-Clause License

Copyright (c) 2015, Scott Motte
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.`,
  },
  {
    name: "Apache License, Version 2.0 (applies to @google/genai, firebase, typescript)",
    text: `Licensed under the Apache License, Version 2.0 (the "License"); you may not use these files except in compliance with the License. You may obtain a copy of the License at:

https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

Transitive dependencies inside node_modules retain their respective copyright holders and open-source licenses as distributed by npm.`,
  },
];

export interface OpenSourcePackageNotice {
  name: string;
  version: string;
  license: string;
  role: string;
}

export const OPEN_SOURCE_NOTICES: OpenSourcePackageNotice[] = [
  { name: "react", version: "19.3.1", license: "MIT", role: "UI rendering library" },
  { name: "react-dom", version: "19.3.1", license: "MIT", role: "Browser DOM renderer" },
  { name: "vite", version: "8.4.6", license: "MIT", role: "Build tool & bundler" },
  { name: "tailwindcss", version: "4.3.5", license: "MIT", role: "Utility CSS framework" },
  { name: "@tailwindcss/vite", version: "4.3.5", license: "MIT", role: "Tailwind Vite integration" },
  { name: "@vitejs/plugin-react", version: "6.4.0", license: "MIT", role: "React Vite plugin" },
  { name: "express", version: "4.22.3", license: "MIT", role: "Optional live AI proxy server" },
  { name: "lucide-react", version: "0.546.0", license: "ISC", role: "Iconography" },
  { name: "dotenv", version: "17.4.2", license: "BSD-2-Clause", role: "Server environment loader" },
  { name: "@google/genai", version: "2.32.0", license: "Apache-2.0", role: "Optional Gypsy AI SDK" },
  { name: "firebase", version: "13.5.1", license: "Apache-2.0", role: "Bundled SDK (cloud sync disabled)" },
  { name: "typescript", version: "7.1.2", license: "Apache-2.0", role: "Type checking" },
  { name: "esbuild", version: "0.25.12", license: "MIT", role: "Fast JS/TS compiler" },
  { name: "tsx", version: "4.23.18", license: "MIT", role: "TypeScript server runner" },
  { name: "autoprefixer", version: "10.7.1", license: "MIT", role: "CSS vendor prefixing" },
];

export interface UnusedPermissionItem {
  name: string;
  status: "Not requested / Not used";
  reason: string;
}

export const UNUSED_OS_PERMISSIONS: UnusedPermissionItem[] = [
  { name: "Camera", status: "Not requested / Not used", reason: "No photo or barcode capture features." },
  { name: "Microphone", status: "Not requested / Not used", reason: "No voice recording or speech input." },
  { name: "Precise / Coarse Location", status: "Not requested / Not used", reason: "No GPS, mapping, or geofencing." },
  { name: "Contacts / Address Book", status: "Not requested / Not used", reason: "No social graph or contact imports." },
  { name: "Photos / Media Library", status: "Not requested / Not used", reason: "All card artwork is bundled with the app." },
  { name: "Phone / SMS / Call Logs", status: "Not requested / Not used", reason: "No telephony or SMS verification." },
  { name: "Bluetooth / Nearby Devices", status: "Not requested / Not used", reason: "No hardware accessory pairing." },
];

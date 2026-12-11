/** Sources and rule points shared by the Texas state and city pages. */
export const TX = {
  RULES: "https://www.texasbar.com/AM/Template.cfm?Section=Home&ContentID=67638&Template=/CM/ContentDisplay.cfm",
  ADREVIEW: "https://www.texasbar.com/AM/Template.cfm?Section=Advertising_Review&Template=/CM/HTMLDisplay.cfm&ContentID=60143",
  COUNTY: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-crashes-injuries-county.pdf",
  CITIES: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-crashes-injuries-cities-towns.pdf",
  FACTS: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-texas-motor-vehicle-traffic-crash-facts.pdf",
  CMV: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-cmv-involved-crashes-injuries-county.pdf",
  DUI: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-dui-crashes-injuries-county.pdf",
  DISTRACTED: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/2025/2025-distracted-driver-crashes-injuries-county.pdf",
  COMPARES: "https://www.txdot.gov/content/dam/docs/division/trf/crash-records/final-compares-2003-2025.pdf",
  BAR: "https://www.texasbar.com/AM/Template.cfm?Section=Demographic_and_Economic_Trends&Template=/CM/ContentDisplay.cfm&ContentID=",
} as const;

export const txBar = (id: number) => `${TX.BAR}${id}`;

const R = TX.RULES;

/** Part VII of the Texas Disciplinary Rules of Professional Conduct, edition effective March 7, 2025. */
export const TX_RULE_POINTS = {
  misleading: { rule: "Rule 7.01(a): no false or misleading claims", text: "A lawyer may not make or sponsor a false or misleading communication, including one that leaves out a necessary fact or is likely to create unjustified expectations about results.", url: R },
  results: { rule: "Rule 7.01(g): past results", text: "If an advertised verdict was later reduced, reversed or settled for less, each ad must state what the client actually received, with equal or greater prominence. Lawyers may claim credit only for results they played a substantial role in.", url: R },
  disclosures: { rule: "Rule 7.02(a) and (c): required disclosures", text: "Every ad must name a lawyer responsible for its content and that lawyer's primary practice location. Ads offering contingent fees must say whether the client pays other expenses, such as litigation costs.", url: R },
  solicitation: { rule: "Rule 7.03(b) and (d): solicitation and the \"ADVERTISEMENT\" label", text: "No in-person or live, interactive phone or social media solicitation of non-clients, with narrow exceptions. Targeted solicitations must be marked \"ADVERTISEMENT\", as the first word of a text or social message or of an email subject line.", url: R },
  leads: { rule: "Rule 7.03(e), Comment 13: lead generators", text: "Lawyers may not pay non-lawyers for referrals but may pay reasonable advertising fees. Paying a lead generator is allowed only if it does not recommend the lawyer or imply a free referral or case analysis, and payment complies with Rule 5.04.", url: R },
  filing: { rule: "Rules 7.04 and 7.05: filing with the State Bar", text: "Non-exempt ads must be filed with the Advertising Review Committee within 10 days after first use, with a $100 fee. Website pages other than the homepage are exempt. The Bar may charge a $250 fine plus the review fee for an unfiled ad.", url: TX.ADREVIEW },
  employment: { rule: "Rule 7.06: tainted employment", text: "A lawyer may not accept or continue employment procured by conduct that violates Rules 7.01 to 7.03, whether by the lawyer or by someone the lawyer ordered, encouraged or knowingly permitted.", url: R },
};

export const TX_RULES_SOURCE = "State Bar of Texas, Texas Disciplinary Rules of Professional Conduct, Part VII";

export const TX_FAQ = {
  filing: { q: "Do Texas lawyer ads have to be filed with the State Bar?", a: "Usually, yes. Under Rule 7.04, non-exempt ads must be filed with the State Bar of Texas Advertising Review Committee within 10 days after first use, with a $100 fee. Firms can ask for optional pre-approval at least 30 days before the ad runs. Website pages other than the homepage are exempt." },
  content: { q: "What must a Texas personal injury ad include?", a: "Rule 7.02 requires every ad to name a lawyer responsible for its content and that lawyer's primary practice location. If an ad mentions contingent fees, it must say whether the client will pay other expenses, such as litigation costs. All content must be truthful and not misleading under Rule 7.01." },
  leads: { q: "Can Texas law firms pay for leads?", a: "Yes, within limits. Rule 7.03 bars paying non-lawyers for referrals but allows reasonable advertising fees. Comment 13 permits paying lead generators only if they do not recommend the lawyer or imply the referral is free or based on analyzing the case, and payment complies with Rule 5.04." },
  results: { q: "Can Texas firms advertise past verdicts and settlements?", a: "Yes, if the claims are truthful and not misleading. If an advertised verdict was later reduced, reversed or settled for less, Rule 7.01(g) requires each ad to state what the client actually received, with equal or greater prominence." },
};

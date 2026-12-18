# AayurHerb — Nature, Knowledge & Wellbeing

A polished, responsive front-end prototype for an educational Ayurvedic plant-knowledge and wellness guidance platform.

## Run locally

No build tools or API keys are required for this demo.

1. Download and extract the project.
2. Open `index.html` in a modern browser, or use VS Code **Live Server**.
3. Try the sample prompts in the health assistant.

## Deploy with GitHub Pages

1. Create a GitHub repository (for example, `aayurherb`).
2. Upload the contents of this folder to the repository root — `index.html`, `styles.css`, `app.js`, and `README.md`.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## What works in this prototype

- Responsive landing page with animated reveal effects.
- Chat-style educational assistant with a small, local rule-based demo knowledge set.
- Basic red-flag keyword checks that advise emergency care.
- Introductory plant cards for tulsi, ginger and turmeric.
- Safety messaging and an India emergency link (112).

## Important medical and product limitations

**This is not a real AI doctor, clinical decision-support system, diagnosis tool or prescribing service.** The chat is a simple browser-side demonstration, not an AI model and not a substitute for a doctor. Its keyword checks are incomplete and can miss emergencies or misunderstand a message. Never rely on it to decide that a symptom is safe.

The site intentionally does not generate prescriptions, medicine doses, or recipes for treating diseases. Traditional use does not prove that a remedy works or is safe. Herbs and supplements can cause side effects, contamination and interactions with medicines. Users should consult a qualified clinician or pharmacist, particularly for children, pregnancy, chronic illness or regular medication use.

## Before launching publicly

A real public health product needs substantially more work:

- Have all health content reviewed by qualified doctors, pharmacists and appropriately qualified Ayurveda practitioners.
- Replace the demo chat with a professionally designed, clinically reviewed service. Keep model/API secrets on a secure server; never place secret keys in `app.js` or any browser code.
- Add robust emergency escalation, validated clinical safety testing, monitoring, abuse handling and clear limitations. A keyword list is not adequate triage.
- Add privacy notice, consent, data minimisation, encryption, retention/deletion controls and security review before collecting health information.
- Provide accessible language support with human-reviewed translations. The language toggle is currently a placeholder.
- Check applicable Indian laws, professional-practice rules, advertising rules and data-protection requirements with qualified legal and healthcare professionals.
- Test with assistive technology, low-end phones, slow networks and real users before release.

## Project structure

```text
AayurHerb/
├── index.html
├── styles.css
├── app.js
└── README.md
```

Images and fonts are loaded from external providers, so an internet connection is needed for those visual assets. The core page and demo chat are local.

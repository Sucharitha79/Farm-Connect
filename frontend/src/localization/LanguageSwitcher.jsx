import i18n from "./i18n";

const languages = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
];

function LanguageSwitcher() {
  return (
    <label className="language-control">
      <span className="language-control-label">Language</span>
      <select
        aria-label="Language"
        className="language-select"
        defaultValue={i18n.resolvedLanguage || i18n.language}
        onChange={(event) => i18n.changeLanguage(event.target.value)}
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default LanguageSwitcher;

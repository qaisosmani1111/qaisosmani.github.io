const languageToggle = document.querySelector('.language-toggle');
const translatable = document.querySelectorAll('[data-en][data-fa]');
const pageTitle = document.querySelector('title');
const pageDescription = document.querySelector('meta[name="description"]');
const year = document.querySelector('#year');

if (year) year.textContent = String(new Date().getFullYear());

function setLanguage(language) {
  const isEnglish = language === 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';

  for (const element of translatable) {
    element.textContent = element.dataset[language];
  }

  if (pageTitle) pageTitle.textContent = pageTitle.dataset[language];
  if (pageDescription) {
    pageDescription.content = isEnglish
      ? 'Qais Osmani’s personal portfolio — projects, introduction, and ways to get in touch.'
      : 'وب‌سایت نمونه‌کار شخصی قیس عثمانی؛ پروژه‌ها، معرفی و راه‌های ارتباطی.';
  }

  languageToggle.textContent = isEnglish ? 'فارسی' : 'English';
  languageToggle.setAttribute('aria-label', isEnglish ? 'تغییر زبان به فارسی' : 'Switch to English');
  languageToggle.setAttribute('aria-pressed', String(isEnglish));
}

languageToggle.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'fa' ? 'en' : 'fa');
});

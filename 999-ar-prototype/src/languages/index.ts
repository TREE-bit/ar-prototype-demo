import { createI18n } from "vue-i18n";
import en from "./modules/en";
import zh from "./modules/zh";
const i18n = createI18n({
  legacy: false, // 如果要支持 compositionAPI，此项必须设置为 false
  locale: localStorage.getItem('language') || 'zh', // 设置语言类型
  fallbackLocale: "en",
  globalInjection: true, // 全局挂载
  warnHtmlMessage: false, // 停止警告报错
  messages: {
    en,
    zh,
  },
  silentTranslationWarn: true, // 禁止警告
  datetimeFormats: {},
});

export default i18n
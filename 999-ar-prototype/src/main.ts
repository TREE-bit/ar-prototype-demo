import { createApp } from 'vue'
import './style.scss'
import router from './router'
import App from './App.vue'
import { setupAntd } from "./plugins/libs/antdv"; // 组件管理
import timeRange from './components/timeRange.vue'
import I18n from '@/languages/index'
import directives from './directives'
import { createPinia } from 'pinia';
import { useClipboard } from '@vueuse/core'
import { CopyOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';


const {  copy } = useClipboard()
const copyId: any = (id: any) => {
  copy(id);
  message.success('copy success');
}
const pinia = createPinia()
const app = createApp(App);
app.directive('trim', {
  mounted(el) {
    el.addEventListener('input', (e) => {
      // 检查去除前后空格后的值是否改变，以避免无限循环
      const trimmedValue = e.target.value.trim();
      if (e.target.value !== trimmedValue) {
        e.target.value = trimmedValue;

        // 将新的值分发给 v-model 绑定
        const inputEvent = new Event('input', { bubbles: true });
        e.target.dispatchEvent(inputEvent);
      }
    });
  },
});
app.config.globalProperties.$copyId = copyId;
app.component('CopyOutlined', CopyOutlined);
app.component('timeRange', timeRange);

app.use(router).use(setupAntd).use(directives).use(I18n).use(pinia)
app.mount('#app')
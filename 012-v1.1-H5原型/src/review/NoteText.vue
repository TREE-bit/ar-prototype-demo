<!-- 一条交互说明：开头的小标题加粗；长流程（A → B → C）排成步骤；一句一行；文中的画面编号可以点，右侧直接切过去 -->
<template>
  <div class="rv-nt">
    <div v-if="v.lead || v.date" class="rv-nt-l"><span v-if="v.date">{{ v.date }}</span><b>{{ v.lead }}</b></div>
    <template v-for="(p, i) in v.parts" :key="i">
      <ol v-if="p.steps" class="rv-nt-f"><li v-for="(x, j) in p.steps" :key="j"><NoteInline :text="x" :codes="codes" @go="$emit('go', $event)" /></li></ol>
      <p v-else><strong v-if="p.lead">{{ p.lead }}：</strong><NoteInline :text="p.text" :codes="codes" @go="$emit('go', $event)" /></p>
    </template>
  </div>
</template>
<script setup lang="ts">
import { computed, defineComponent, h } from 'vue'
const props = defineProps<{ text: string; codes: Record<string, string> }>()
defineEmits(['go'])
// 只在括号和引号外面切，避免把「A → B」这种按钮文案切开
function split(s: string, sep: string) {
  const out: string[] = []; let d = 0, a = 0
  for (let i = 0; i < s.length; i++) {
    if ('（「(《'.includes(s[i])) d++
    else if ('）」)》'.includes(s[i])) d = Math.max(0, d - 1)
    else if (!d && s.startsWith(sep, i)) { out.push(s.slice(a, i)); a = i + sep.length; i += sep.length - 1 }
  }
  out.push(s.slice(a)); return out.map((x) => x.trim()).filter(Boolean)
}
// 开头的「小标题：」；太长或带标点的不算
const leadOf = (s: string): [string, string] => { const c = split(s, '：'); return c.length > 1 && c[0].length <= 26 && !/[。；，→]/.test(c[0]) ? [c[0], s.slice(s.indexOf('：', c[0].length) + 1).trim()] : ['', s] }
const v = computed(() => {
  let s = props.text, lead = '', date = ''
  const d = s.match(/^(\d{2}-\d{2})(?:\s+\d{2}:\d{2})?[^：「」]{0,14}：/)
  if (d) { date = d[1]; s = s.slice(d[0].length).trim() }
  ;[lead, s] = leadOf(s)
  const ss = split(s, '。')
  if (!lead && ss.length > 1 && ss[0].length <= 12) lead = ss.shift()!
  const parts = ss.map((x) => {
    const st = split(x, '→')
    return st.length >= 4 && st.every((y) => y.length <= 60) ? { steps: st, text: '', lead: '' } : { steps: null, lead: leadOf(x)[0], text: leadOf(x)[1] }
  })
  return { lead, date, parts }
})
const NoteInline = defineComponent({
  props: { text: { type: String, required: true }, codes: { type: Object, required: true } }, emits: ['go'],
  setup(p, { emit }) {
    return () => {
      const out: any[] = []; let last = 0
      for (const m of p.text.matchAll(/[①-⑳](?:[a-z]{1,2}(?:-(?:\d+[a-z]?|空))?|-(?:\d+[a-z]?|空))(?![a-z\d])/g)) {
        const key = p.codes[m[0]]; if (!key) continue
        out.push(p.text.slice(last, m.index)); last = m.index! + m[0].length
        out.push(h('button', { class: 'rv-code-a', title: '在右侧切到这个画面', onClick: () => emit('go', key) }, m[0]))
      }
      out.push(p.text.slice(last)); return out
    }
  },
})
</script>

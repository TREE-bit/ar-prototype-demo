<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { saveTemplate, templateById } from '../data'
import PreviewPhone from '../components/PreviewPhone.vue'
import { LANGS, clone } from '../lib'

const nav = inject('nav')
const source = templateById(nav.payload.templateId)
const form = reactive(source ? clone(source) : null)
if (form && !form.content.zh) form.content.zh = { title: '', body: '' }
if (form?.jump?.button && form.jump.button.zh == null) form.jump.button.zh = ''

const lang = ref('zh')
const previewOpen = ref(false)

const currentText = computed(() => form.content[lang.value])

function warn(text) {
  message.warning(text)
  return false
}

function validate() {
  const zh = form.content.zh || { title: '', body: '' }
  if (!zh.title.trim() || !zh.body.trim()) return warn('请填写中文标题和内容')
  if (!form.content.en.title.trim() || !form.content.en.body.trim()) return warn('请填写英文标题和内容')
  const hi = form.content.hi
  if ((hi.title || hi.body) && (!hi.title.trim() || !hi.body.trim())) return warn('印地语标题和内容需同时填写')
  return true
}

function persist(takeover) {
  const result = saveTemplate(form, { takeover })
  if (result.conflict) {
    Modal.confirm({
      title: '启用模板',
      content: `同一事件「${form.event}」已启用 ${result.conflict.name}（${result.conflict.id}）。确认后将停用原模板，并启用当前模板。`,
      okText: '确认启用',
      cancelText: '取消',
      onOk: () => persist(true),
    })
    return
  }
  message.success('已保存')
  nav.editTemplate(result.id)
}

function save() {
  if (!form?.id || !validate()) return
  persist(false)
}

function preview() {
  if (!currentText.value.title || !currentText.value.body) {
    message.warning('请先填写当前语言的标题和正文')
    return
  }
  previewOpen.value = true
}

</script>

<template>
  <div v-if="form">
    <a-form :label-col="{ style: { width: '120px' } }">
      <section class="form-block">
        <a-form-item label="状态">
          <a-radio-group v-model:value="form.enabled">
            <a-radio :value="true">启用</a-radio>
            <a-radio :value="false">停用</a-radio>
          </a-radio-group>
          <div class="form-tip">同一事件在站内信里只保留一个启用模板。</div>
        </a-form-item>
        <a-form-item label="语言版本">
          <a-radio-group v-model:value="lang">
            <a-radio-button v-for="item in LANGS" :key="item.key" :value="item.key">{{ item.label }}</a-radio-button>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="模板标题" required>
          <a-input v-model:value="form.content[lang].title" style="max-width: 520px" />
        </a-form-item>
        <a-form-item label="内容" required>
          <a-textarea v-model:value="form.content[lang].body" :rows="4" style="max-width: 520px" />
        </a-form-item>
      </section>
    </a-form>

    <div class="form-bar">
      <a-button type="primary" @click="save">保存</a-button>
      <a-button @click="preview">预览</a-button>
      <a-button @click="nav.openTemplateList()">返回</a-button>
    </div>

    <a-modal v-model:open="previewOpen" title="客户端预览" :footer="null" :width="420">
      <a-radio-group v-model:value="lang" style="margin-bottom: 8px">
        <a-radio-button v-for="item in LANGS" :key="item.key" :value="item.key">{{ item.label }}</a-radio-button>
      </a-radio-group>
      <PreviewPhone
        :category="form.category"
        :title="currentText.title"
        :body="currentText.body"
        :action="form.jump.target ? form.jump.button[lang] : ''"
      />
    </a-modal>

  </div>
</template>

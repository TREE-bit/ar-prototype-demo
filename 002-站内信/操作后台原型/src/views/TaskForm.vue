<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { commitSend, saveDraft, taskById } from '../data'
import ImportResult from '../components/ImportResult.vue'
import PreviewPhone from '../components/PreviewPhone.vue'
import {
  LANGS,
  MEMBER_TYPES,
  blankContent,
  blankJump,
  clone,
  formalMemberIds,
  membersOfTypes,
  parseDemoExcel,
  scopeText,
  validMemberIds,
} from '../lib'

const nav = inject('nav')
const existing = taskById(nav.payload.taskId)
const form = reactive(existing ? clone(existing) : {
  id: '',
  category: '运营',
  progress: '草稿',
  memberTypes: [],
  scope: 'type',
  fileName: '',
  importRows: [],
  recipients: [],
  content: blankContent(),
  jump: blankJump(),
  creator: '',
  createdAt: '',
  sentAt: '',
  logs: [],
})
if (!form.content.zh) form.content.zh = { title: '', body: '' }
if (!form.jump) form.jump = blankJump()
if (form.jump.path == null) form.jump.path = ''
if (!form.jump.button) form.jump.button = { zh: '', en: '', hi: '' }
if (form.jump.button.zh == null) form.jump.button.zh = ''

const lang = ref('zh')
const importOpen = ref(false)
const previewOpen = ref(false)
const sendBox = reactive({ open: false, stage: 1, before: 0, after: 0, changed: false })

const sent = computed(() => !!form.sentAt)
const estimate = computed(() => {
  if (sent.value) return form.recipients.length
  return form.scope === 'type' ? membersOfTypes(form.memberTypes).length : validMemberIds(form.importRows).length
})
const formalCount = computed(() => (form.scope === 'type' ? estimate.value : formalMemberIds(form.importRows).length))
const dropped = computed(() => (form.scope === 'list' ? validMemberIds(form.importRows).filter((id) => !formalMemberIds(form.importRows).includes(id)) : []))
const currentText = computed(() => form.content[lang.value])
const previewAction = computed(() => (form.jump.path.trim() ? form.jump.button[lang.value] : ''))
const shownCount = computed(() => (sendBox.changed && sendBox.stage === 1 ? sendBox.before : sendBox.after))
const okText = computed(() => (sendBox.changed && sendBox.stage === 2 ? '重新确认' : '确认发送'))

function onUpload(file) {
  form.fileName = file.name
  form.importRows = parseDemoExcel()
  message.success('已读取会员 ID')
  importOpen.value = true
  return false
}

function warn(text) {
  message.warning(text)
  return false
}

function validate(strict) {
  if (!strict) return true
  if (form.scope === 'type' && !form.memberTypes.length) return warn('请选择会员类型')
  if (form.scope === 'list' && !form.fileName) return warn('请上传会员名单')
  if (!formalCount.value) return warn('没有可发送的会员')
  const zh = form.content.zh || { title: '', body: '' }
  if (!zh.title.trim() || !zh.body.trim()) return warn('请填写中文标题和正文')
  if (!form.content.en.title.trim() || !form.content.en.body.trim()) return warn('请填写英文标题和正文')
  const hi = form.content.hi
  if ((hi.title || hi.body) && (!hi.title.trim() || !hi.body.trim())) return warn('印地语标题和正文需同时填写')
  if (form.jump.path.trim()) {
    if (!form.jump.button.zh?.trim()) return warn('请填写中文按钮文案')
    if (!form.jump.button.en.trim()) return warn('请填写英文按钮文案')
    if (hi.title && !form.jump.button.hi.trim()) return warn('请填写印地语按钮文案')
  }
  return true
}

function save() {
  if (!validate(false)) return
  const wasSent = sent.value
  form.id = saveDraft(form)
  message.success(wasSent ? '已保存，已投递内容仍按发送时版本留存' : '草稿已保存')
}

function preview() {
  if (!currentText.value.title || !currentText.value.body) {
    message.warning('请先填写当前语言的标题和正文')
    return
  }
  previewOpen.value = true
}

function requestSend() {
  if (!validate(true)) return
  sendBox.before = estimate.value
  sendBox.after = formalCount.value
  sendBox.changed = sendBox.before !== sendBox.after
  sendBox.stage = sendBox.changed ? 1 : 2
  sendBox.open = true
}

function confirmSend() {
  if (sendBox.changed && sendBox.stage === 1) {
    if (!sendBox.after) {
      message.error('正式校验后没有可发送的会员')
      sendBox.open = false
      return
    }
    sendBox.stage = 2
    return
  }
  const id = commitSend(form)
  sendBox.open = false
  message.success('已提交发送')
  nav.openTaskDetail(id)
}
</script>

<template>
  <div>
    <a-alert
      v-if="sent"
      type="info"
      show-icon
      message="该任务已正式发送。已投递文案和正式名单按发送时版本留存，可改范围待核定。"
      style="margin-bottom: 12px"
    />
    <a-form :label-col="{ style: { width: '120px' } }">
      <section class="form-block">
        <h3>基础信息</h3>
        <a-form-item label="客户端分类">
          <span>{{ form.category }}</span>
        </a-form-item>
      </section>

      <section class="form-block">
        <h3>接收范围</h3>
        <a-form-item label="接收范围" required>
          <a-radio-group v-model:value="form.scope" :disabled="sent">
            <a-radio value="type">指定类型</a-radio>
            <a-radio value="list">指定名单</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item v-if="form.scope === 'type'" label="会员类型" required>
          <a-checkbox-group v-model:value="form.memberTypes" :options="MEMBER_TYPES" :disabled="sent" />
          <div class="form-tip">可多选。同一会员命中多个类型时只计一人。</div>
        </a-form-item>
        <a-form-item v-else label="会员名单" required>
          <a-upload :before-upload="onUpload" :show-upload-list="false" accept=".xlsx,.xls" :disabled="sent">
            <a-button html-type="button" :disabled="sent">{{ form.fileName ? '重新上传' : '上传 Excel' }}</a-button>
          </a-upload>
          <a-button v-if="form.fileName" type="link" html-type="button" @click="importOpen = true">{{ form.fileName }}</a-button>
          <div class="form-tip">按文本读取钱包会员 ID。会员 ID 统一通过表格导入。</div>
        </a-form-item>
        <a-form-item label="预计人数">
          <span>{{ estimate }} 人</span>
          <a-button v-if="form.scope === 'list' && form.importRows.length" type="link" html-type="button" @click="importOpen = true">查看校验结果</a-button>
        </a-form-item>
      </section>

      <section class="form-block">
        <h3>消息内容</h3>
        <a-form-item label="语言版本">
          <a-radio-group v-model:value="lang">
            <a-radio-button v-for="item in LANGS" :key="item.key" :value="item.key">{{ item.label }}</a-radio-button>
          </a-radio-group>
          <div class="form-tip">发送时按会员消息语言选取，没有对应语言时使用英文。</div>
        </a-form-item>
        <a-form-item label="消息标题" required>
          <a-input v-model:value="form.content[lang].title" placeholder="客户端展示的标题" style="max-width: 520px" />
        </a-form-item>
        <a-form-item label="消息正文" required>
          <a-textarea v-model:value="form.content[lang].body" :rows="4" placeholder="客户端摘要取正文" style="max-width: 520px" />
        </a-form-item>
      </section>

      <section class="form-block">
        <h3>跳转</h3>
        <a-form-item label="站内跳转路径">
          <a-input v-model:value="form.jump.path" placeholder="请输入站内路径" style="max-width: 520px" />
          <div class="form-tip">路径为空时，客户端隐藏按钮。</div>
        </a-form-item>
        <a-form-item v-if="form.jump.path.trim()" label="按钮文案" required>
          <a-input v-model:value="form.jump.button[lang]" placeholder="当前语言的按钮文案" style="max-width: 320px" />
        </a-form-item>
      </section>
    </a-form>

    <div class="form-bar">
      <a-button type="primary" @click="save">保存草稿</a-button>
      <a-button @click="preview">预览</a-button>
      <a-button v-if="!sent" type="primary" @click="requestSend">立即发送</a-button>
      <a-button @click="nav.openTaskList()">返回</a-button>
    </div>

    <a-modal v-model:open="importOpen" title="导入结果" :footer="null" :width="640">
      <ImportResult :rows="form.importRows" :file-name="form.fileName" />
    </a-modal>

    <a-modal v-model:open="previewOpen" title="客户端预览" :footer="null" :width="420">
      <a-radio-group v-model:value="lang" style="margin-bottom: 8px">
        <a-radio-button v-for="item in LANGS" :key="item.key" :value="item.key">{{ item.label }}</a-radio-button>
      </a-radio-group>
      <PreviewPhone :category="form.category" :title="currentText.title" :body="currentText.body" :action="previewAction" />
    </a-modal>

    <a-modal v-model:open="sendBox.open" title="确认发送" :footer="null" :width="480">
      <div class="send-line"><span>消息标题</span><b>{{ form.content.zh.title || form.content.en.title }}</b></div>
      <div class="send-line"><span>接收范围</span><b>{{ scopeText(form) }}</b></div>
      <div class="send-line"><span>人数</span><b>{{ shownCount }}</b></div>
      <a-alert
        v-if="sendBox.changed && sendBox.stage === 2"
        type="warning"
        show-icon
        :message="`正式校验人数由 ${sendBox.before} 调整为 ${sendBox.after}`"
        :description="`${dropped.join('、')} 在正式校验时无权限，已从收件名单排除。请重新确认。`"
        style="margin-bottom: 12px"
      />
      <div style="text-align: right">
        <a-button @click="sendBox.open = false">取消</a-button>
        <a-button type="primary" style="margin-left: 8px" @click="confirmSend">{{ okText }}</a-button>
      </div>
    </a-modal>
  </div>
</template>

<!-- 007 实名认证（Figma 007，只支持 Aadhaar，第三方审核）。/main/verified?s=
     s1 ①-1 第 1 步空 / s1Err ①-2 号码格式错误 / upload ①-3 上传方式 / s2 ①-4 自拍空 / s2Done ①-4b
     12-11 #15 #16：s3 ①-4c 第 3 步录人脸视频 / s3Rec 录制中 / s3Done 已录好 / kycTomorrow ①-11 1098 明日再试 / confirm ①-5 提交确认
     （12-12 D07 去掉 review ①-6 审核中：跟线上，提交后直接出结果）fail 其他失败 Toast + 回自拍步（12-15，①-7 作废）/ failMany ①-8 接口 1017 下载 APP 页 / failAgain 当天再进不带原因 / success ①-9 认证成功（2/3）/ done ①-10 已实名 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('实名认证')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />

    <!-- 填写：第 1 步 证件 / 第 2 步 自拍 -->
    <template v-if="step === 1 || step === 2 || step === 3">
      <div class="content col" :class="{ one: step === 1 }">
        <div class="hd col">
          <span class="t20b cw">{{ step === 1 ? t('上传证件信息') : step === 2 ? t('上传本人自拍') : t('录人脸视频') }}</span>
          <!-- 12-11 二次确认 #15（K-Q18）：实名改 3 步，跟线上：证件 → 自拍 → 录人脸视频（Figma ①-4c 905:30949） -->
          <div class="row" style="gap:8px">
            <span class="sn" :class="step === 1 ? 'cur' : 'done'"><VIcon v-if="step > 1" name="check" :size="14" color="#1F262F" /><template v-else>1</template></span>
            <span class="t14 nowrap" :class="step === 1 ? 'cw fm' : 'cw'">{{ t('上传证件') }}</span>
            <span class="sl" :class="{ on: step >= 2 }" />
            <span class="sn" :class="step === 2 ? 'cur' : step > 2 ? 'done' : ''"><VIcon v-if="step > 2" name="check" :size="14" color="#1F262F" /><template v-else>2</template></span>
            <span class="t14 nowrap" :class="step === 2 ? 'cw fm' : 'cw'">{{ t('本人自拍') }}</span>
            <span class="sl" :class="{ on: step === 3 }" />
            <span class="sn" :class="step === 3 ? 'cur' : ''">3</span>
            <span class="t14 nowrap" :class="step === 3 ? 'cw fm' : 'cw'">{{ t('人脸视频') }}</span>
          </div>
        </div>

        <!-- 第 3 步：录人脸视频（圆框 + 微笑提示，约 3 秒） -->
        <div v-if="step === 3" class="card box col">
          <div class="row" style="gap:6px"><span class="t14m nowrap">{{ t('人脸视频') }}</span><span class="t12 c3">{{ t('把完整面部放进圆框，跟着提示微笑') }}</span></div>
          <div class="rec col">
            <span class="ring" :class="{ ok: video }"><VIcon v-if="video" name="check" :size="40" color="#FFC40B" /><img v-else :src="selfieImg" alt="" class="ring-img" /></span>
            <span class="t14m cgold">{{ video ? t('已录好人脸视频') : recording ? t('请微笑 · 正在录制 {n} 秒', recLeft) : t('点「开始录制」，约 {n} 秒', 3) }}</span>
            <span class="t12 ch2">{{ t('光线充足，不要戴帽子和墨镜') }}</span>
          </div>
        </div>
        <div v-if="step !== 3" class="card box col ph">
          <div class="row" style="gap:6px"><span class="t14m">{{ step === 1 ? t('Aadhaar 卡照片') : t('本人自拍') }}</span><span class="t12 c3">{{ step === 1 ? t('只需上传正面') : t('正对镜头，露出完整五官') }}</span></div>
          <button class="up col" :class="{ s: step === 1, no: step === 1 ? !card : !selfie }" @click="step === 1 ? (sheet = 'upload') : (selfie = true)">
            <template v-if="step === 1">
              <span v-if="!card" class="cam col"><span class="pic"><img :src="aadhaar" class="fade" alt="" style="width:192px;height:121px" /><i class="cam-ic"><VIcon name="camera" :size="22" /></i></span><span class="t12m cbt">{{ t('点击上传 Aadhaar 正面') }}</span></span>
              <span v-else class="pic"><img :src="aadhaar" alt="" style="width:240px;height:151px" />
                <template v-if="card"><span class="chip ok row"><VIcon name="check" :size="11" color="#fff" />{{ t('正面') }}</span><span class="chip re row" @click.stop="sheet = 'upload'"><VIcon name="refresh" :size="11" color="#fff" />{{ t('重拍') }}</span></template>
              </span>
            </template>
            <template v-else>
              <span v-if="!selfie" class="cam col"><span class="pic"><img :src="selfieImg" class="fade gray" alt="" style="width:132px;height:176px" /><i class="cam-ic sm"><VIcon name="camera" :size="18" /></i></span><span class="t12m cbt">{{ t('点击开始自拍') }}</span></span>
              <span v-else class="pic"><img :src="selfieImg" alt="" style="width:168px;height:224px" />
                <template v-if="selfie"><span class="chip ok row"><VIcon name="check" :size="11" color="#fff" />{{ t('自拍') }}</span><span class="chip re row" @click.stop="selfie = false"><VIcon name="refresh" :size="11" color="#fff" />{{ t('重拍') }}</span></template>
              </span>
            </template>
          </button>
          <!-- 12-17：第 1 步不放拍摄要求，只有自拍有 -->
          <template v-if="step !== 1">
          <div class="hr" />
          <span class="t12m c2">{{ t('拍摄要求') }}</span>
          <div class="row">
            <span v-for="r in REQ2" :key="r.k" class="rq col"><span class="rq-ic"><VIcon :name="r.icon" :size="18" /></span><span class="t12 c2">{{ t(r.k) }}</span></span>
          </div>
          </template>
        </div>

        <div v-if="step === 1" class="card box col">
          <span class="t14m">{{ t('身份信息') }}</span>
          <div class="fg"><span class="t12m c2">{{ t('真实姓名') }}</span>
          <input v-model="name" class="ipt t14" :placeholder="t('请输入证件上的姓名')" @input="name = name.toUpperCase()" />
          <span class="t12 cbt">{{ t('须与证件上的英文姓名一致，以后收款 UPI 也用这个姓名') }}</span></div>
          <div class="fg"><span class="t12m c2">{{ t('Aadhaar 号码') }}</span>
          <label class="ipt row" :class="{ err: numErr }"><input v-model="num" class="t14 grow" inputmode="numeric" :placeholder="t('请输入 {n} 位号码', 12)" @input="fmtNum" @blur="checkNum" /><VIcon v-if="numErr" name="alert" :size="18" color="#E5484D" /></label>
          <span v-if="numErr" class="t12 cdanger">{{ t('Aadhaar 号码应为 {n} 位数字，请检查', 12) }}</span></div>
        </div>
      </div>
      <div class="bottom col">
        <span class="t12 c3 center">{{ step === 1 ? (numErr ? t('请修改标红的信息') : t('上传正面并填写信息后继续')) : step === 2 ? (selfie ? t('下一步录人脸视频') : t('拍好自拍后继续')) : video ? t('提交前会再确认一次信息') : t('录完视频后，证件、自拍、视频一起提交') }}</span>
        <VButton v-if="step === 1" :variant="ok1 ? 'primary' : 'disabled'" block @click="ok1 && (step = 2)">{{ t('下一步') }}</VButton>
        <VButton v-else-if="step === 2" :variant="selfie ? 'primary' : 'disabled'" block @click="selfie && (step = 3)">{{ t('下一步') }}</VButton>
        <VButton v-else-if="!video" :variant="recording ? 'disabled' : 'primary'" block glow @click="!recording && record()">{{ t('开始录制') }}</VButton>
        <VButton v-else block glow @click="sheet = 'confirm'">{{ t('提交认证') }}</VButton>
      </div>
    </template>

    <!-- 结果：审核中 / 未通过 / 多次未通过 -->
    <template v-if="step === 'review' || step === 'fail' || step === 'failMany'">
      <div class="content col">
        <div class="res col">
          <span class="r-ic"><VIcon :name="step === 'review' ? 'hourglass' : 'x-circle'" :size="28" :color="step === 'review' ? '#FFC40B' : '#E5484D'" /></span>
          <span class="t20b cw">{{ t(step === 'review' ? '认证审核中' : '认证未通过') }}</span>
          <span class="t14 ch2 center">{{ t(step === 'review' ? '几分钟出结果，可先离开，结果会消息通知你' : step === 'fail' ? '请按下面的原因检查后重新提交' : appEnd ? '请按失败原因重新认证，或联系客服处理' : '请下载 AR Wallet APP 后重新提交认证') }}</span>
        </div>
        <div v-if="step === 'review'" class="card box col">
          <span class="t14m">{{ t('审核期间') }}</span>
          <div class="rv row"><VIcon name="check-circle" :size="18" color="#17A05A" /><span class="col grow" style="gap:2px"><span class="t14">{{ t('可以照常买入') }}</span><span class="t12 c3">{{ t('买入不需要实名') }}</span></span></div>
          <div class="rv row"><VIcon name="check-circle" :size="18" color="#17A05A" /><span class="col grow" style="gap:2px"><span class="t14">{{ t('添加收款账户、卖出') }}</span><span class="t12 c3">{{ t('不受影响，审核期间也能用') }}</span></span></div>
        </div>
        <!-- 12-15 同线上：接口返回 1017 进这页并带失败原因；当天再次进入（已提交过 / 次数用完）不带原因，原因卡不显示（failAgain） -->
        <div v-else-if="!(step === 'failMany' && s === 'failAgain')" class="why col">
          <span class="row t14m cdanger" style="gap:6px"><VIcon name="alert" :size="16" />{{ step === 'fail' ? t('未通过原因') : t('失败原因') }}</span>
          <span class="t14">{{ step === 'fail' ? t('证件照片模糊，无法识别证件号码，请在光线充足的地方重新拍摄。') : t('自拍与证件照片不是同一人，或人脸未完整在框内。') }}</span>
          <span v-if="step === 'fail'" class="t12 c3">{{ t('原因由审核方返回 · {n}-{n}-{n} {n}', 2026, 11, 29, '20:33') }}</span>
        </div>
        <div v-if="false" class="card box col">
          <span class="t14m">{{ t('为什么用 APP 认证') }}</span>
          <div v-for="w in WHY" :key="w.k" class="rv row"><span class="w-ic"><VIcon :name="w.icon" :size="18" color="#A87A00" /></span><span class="col grow" style="gap:2px"><span class="t14m">{{ t(w.k) }}</span><span class="t12 c2">{{ t(w.d) }}</span></span></div>
        </div>
        <button v-if="step === 'fail'" class="row t12m c2" style="justify-content:center;gap:2px" @click="toast(t('已打开 LiveChat'))">{{ t('需要帮助？联系客服') }}<VIcon name="chevron-right" :size="14" /></button>
      </div>
      <div class="bottom col" :class="{ lk2: step !== 'fail' }">
        <template v-if="step === 'review'">
          <VButton block glow @click="$router.push('/home/buy')">{{ t('去买入') }}</VButton>
          <button class="t14m c2" style="height:28px" @click="$router.push('/main')">{{ t('返回我的') }}</button>
        </template>
        <template v-else-if="step === 'fail'">
          <span class="t12 c3 center">{{ t('会带入上次填写的姓名和号码') }}</span>
          <VButton block glow @click="retry">{{ t('重新认证') }}</VButton>
        </template>
        <!-- 12-18 预评审 N32：在钱包 APP 里返回 1017 不再引导下载，显示原因 + 重新认证 + 联系客服 -->
        <template v-else-if="appEnd">
          <VButton block glow @click="retry">{{ t('重新认证') }}</VButton>
          <button class="t14m c2" style="height:28px" @click="toast(t('已打开 LiveChat'))">{{ t('需要帮助？联系客服') }}</button>
        </template>
        <template v-else>
          <VButton block glow @click="$router.push('/main/download')">{{ t('点击下载 APP') }}</VButton>
          <button class="t14m c2" style="height:28px" @click="toast(t('已打开 LiveChat'))">{{ t('需要帮助？联系客服') }}</button>
        </template>
      </div>
    </template>

    <!-- 认证成功（2/3）/ 已实名 -->
    <template v-if="step === 'success' || step === 'done'">
      <div class="content col">
        <div v-if="step === 'success'" class="okb row t14m"><VIcon name="check-circle" :size="18" />{{ t('实名认证成功') }}</div>
        <div class="vc col">
          <div class="row" style="gap:12px">
            <span class="v-ic"><VIcon name="g-shield" :size="22" color="#A9B0BA" /></span>
            <span class="col grow" style="gap:4px"><span class="row" style="gap:8px"><span class="t20b cw">{{ NAME }}</span><span class="vt t11m">{{ t('已实名') }}</span></span><span class="n12 ch2">UID 123456789</span></span>
          </div>
          <div class="hr2" />
          <div v-for="f in INFO" :key="f.k" class="row" style="gap:8px"><span class="t14 ch2 grow">{{ t(f.k) }}</span><span class="t14m cw">{{ /[一-龥]/.test(f.v) ? t(f.v) : f.v }}</span></div>
        </div>
        <!-- 12-17：和「我的」的账户安全卡同一套步骤 -->
        <SecProgress v-if="step === 'success'" />
        <div class="tip row t12"><VIcon name="info" :size="14" />{{ t('收款 UPI 的账户姓名必须与实名姓名一致；实名信息认证后不可更改。') }}</div>
        <button class="row t12m c2" style="justify-content:center;gap:2px" @click="toast(t('已打开 LiveChat'))">{{ t('需要帮助？联系客服') }}<VIcon name="chevron-right" :size="14" /></button>
      </div>
      <div v-if="step === 'success'" class="bottom col lk2">
        <!-- 12-22（H5-R2-10）：下一步 = 第一个没完成的；3 项都完成 → 「完成」回「我的」 -->
        <VButton block glow @click="$router.replace(secNext() ? SEC[secNext() - 1].to : '/main')">{{ secNext() === 1 ? t('去设置支付密码') : secNext() ? t('去绑定邮箱') : t('完成') }}</VButton>
        <button v-if="secNext()" class="t14m c2" style="height:28px" @click="$router.replace('/main')">{{ t('稍后再说') }}</button>
      </div>
    </template>

    <!-- ①-3 上传方式 -->
    <BottomSheet :show="sheet === 'upload'" handle :closable="false" pad="10px 20px 24px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:2px;align-items:center;flex:none"><span class="t16b">{{ t('上传 Aadhaar 卡正面') }}</span><span class="t12 c2">{{ t('请拍摄 Aadhaar 卡原件，四个角完整入框') }}</span></div>
      <button v-for="o in [{ k: '拍照', icon: 'camera' }, { k: '从相册选择', icon: 'image' }]" :key="o.k" class="uo row" @click="card = true; sheet = ''">
        <span class="uo-ic"><VIcon :name="o.icon" :size="20" /></span><span class="t14 grow" style="text-align:left">{{ t(o.k) }}</span>
      </button>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>

    <!-- ①-5 提交确认 -->
    <BottomSheet :show="sheet === 'confirm'" handle :closable="false" pad="10px 16px 24px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:4px;align-items:center;flex:none"><span class="t16b">{{ t('确认提交实名认证') }}</span><span class="t12 c2">{{ t('第三方审核，通常几分钟出结果') }}</span></div>
      <div class="row" style="gap:8px;flex:none">
        <span class="th col"><span class="th-b"><img :src="aadhaar" alt="" style="width:140px;height:88px;border-radius:8px;object-fit:cover" /></span><span class="t12 c2">{{ t('正面') }}</span></span>
        <span class="th col"><span class="th-b"><img :src="selfieImg" alt="" class="th-s" /></span><span class="t12 c2">{{ t('自拍') }}</span></span>
        <span class="th col"><span class="th-b"><img :src="selfieImg" alt="" class="th-s" /></span><span class="t12 c2">{{ t('人脸视频') }}</span></span>
      </div>
      <div class="kv col">
        <div class="row"><span class="t12 c2 grow">{{ t('真实姓名') }}</span><span class="t12m">{{ name || NAME }}</span></div>
        <div class="row"><span class="t12 c2 grow">{{ t('Aadhaar 号码') }}</span><span class="t12m">XXXX XXXX {{ (num.replace(/\D/g, '') || '123456789012').slice(-4) }}</span></div>
      </div>
      <div class="warn row t12"><VIcon name="alert" :size="14" />{{ t('提交后不可更改。以后添加的收款 UPI，账户姓名必须是「{name}」，否则无法收款。', name || NAME) }}</div>
      <VButton block glow @click="submit">{{ t('确认提交') }}</VButton>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('返回修改') }}</button>
    </BottomSheet>
    <!-- 12-11 二次确认 #16：提交返回 1098（当天失败次数已满）→ 统一拦截弹框（Figma ①-11 905:31010） -->
    <BlockHost v-model="blk" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import aadhaar from '@/assets/kyc-aadhaar.png'
import selfieImg from '@/assets/kyc-selfie.png'
import { t } from '@/proto/i18n'
import { proto, toast } from '@/proto/store'
import { SEC, sec, secNext, secSet, secStep } from '@/proto/security'
import SecProgress from '@/components/v11/SecProgress.vue'
import BlockHost from '@/components/v11/BlockHost.vue'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 's1'
const NAME = 'RAHUL KUMAR'
const REQ2 = [{ k: '光线明亮', icon: 'sun' }, { k: '无遮挡', icon: 'scanface' }, { k: '与证件一致', icon: 'idcard' }]
const WHY = [
  { k: '真人识别', d: '跟着提示转头、眨眼，实时判断人脸是否在框中', icon: 'scanface' },
  { k: '识别更准', d: '比网页拍照的通过率高很多', icon: 'check-circle' },
  { k: '同一个账户', d: '用同一手机号登录，认证结果网页端同步生效', icon: 'g-users' },
]
const INFO = [{ k: '证件', v: 'Aadhaar' }, { k: 'Aadhaar 号码', v: 'XXXX XXXX 9012' }, { k: '认证方式', v: '第三方审核' }, { k: '认证时间', v: '2026-11-29 20:33:05' }]

type Step = 1 | 2 | 3 | 'review' | 'fail' | 'failMany' | 'success' | 'done'
const appEnd = computed(() => proto.end === 'app' || s === 'failApp') // 12-18 N32
const STEP_OF: Record<string, Step> = { s1: 1, s1Err: 1, upload: 1, s2: 2, s2Done: 2, s3: 3, s3Rec: 3, s3Done: 3, confirm: 3, kycTomorrow: 3, fail: 2, failMany: 'failMany', failAgain: 'failMany', failApp: 'failMany', success: 'success', successFirst: 'success', successAll: 'success', done: 'done' }
const step = ref<Step>(STEP_OF[s] ?? 1)
const sheet = ref(s === 'upload' ? 'upload' : s === 'confirm' ? 'confirm' : '')
const card = ref(['s1Err', 's2', 's2Done', 's3', 's3Rec', 's3Done', 'confirm', 'kycTomorrow'].includes(s)); const selfie = ref(['s2Done', 's3', 's3Rec', 's3Done', 'confirm', 'kycTomorrow'].includes(s))
// 第 3 步人脸视频：录制约 3 秒
const video = ref(['s3Done', 'confirm', 'kycTomorrow'].includes(s)); const recording = ref(s === 's3Rec'); const recLeft = ref(3)
let recTimer = 0
const record = () => { recording.value = true; recLeft.value = 3; clearInterval(recTimer); recTimer = window.setInterval(() => { if (--recLeft.value <= 0) { clearInterval(recTimer); recording.value = false; video.value = true } }, 1000) }
if (s === 's3Rec') record()
const blk = ref(s === 'kycTomorrow' ? 'kycTomorrow' : '')
const name = ref(s === 's1Err' ? NAME : ''); const num = ref(s === 's1Err' ? '1234 5678 901' : ''); const numErr = ref(s === 's1Err')
if (['s2', 's2Done', 's3', 's3Rec', 's3Done', 'confirm', 'kycTomorrow'].includes(s)) { name.value = NAME; num.value = '1234 5678 9012' }
const fmtNum = () => { const d = num.value.replace(/\D/g, '').slice(0, 12); num.value = d.replace(/(\d{4})(?=\d)/g, '$1 '); if (d.length === 12) numErr.value = false }
const checkNum = () => { const d = num.value.replace(/\D/g, ''); numErr.value = d.length > 0 && d.length !== 12 }
const ok1 = computed(() => card.value && !!name.value.trim() && num.value.replace(/\D/g, '').length === 12)
// 12-12（K 复核 D07）：跟线上，提交后同步出结果，没有「审核中」（姓名填 FAIL 演示未通过）
let timer = 0
const submit = () => {
  sheet.value = ''
  if (name.value.trim() === 'LIMIT') { blk.value = 'kycTomorrow'; return } // 原型：姓名填 LIMIT 演示 1098 当天次数已满
  // 12-15 同线上：其他失败只 Toast 原因，退回自拍步重拍（姓名填 FAIL 演示）；接口返回 1017 → 下载 APP 页（姓名填 APP 演示）
  const nm = name.value.trim()
  if (nm === 'FAIL') { toast(t('自拍与证件照片不是同一人，或人脸未完整在框内。')); step.value = 2; selfie.value = false; video.value = false; return }
  step.value = nm === 'APP' ? 'failMany' : 'success'
  if (step.value === 'success') secStep(2)
}
if (s === 'success') secSet(2)
if (s === 'successFirst') { secSet(0); secStep(2) }
if (s === 'successAll') secSet(3)
if (s === 'fail') toast(t('自拍与证件照片不是同一人，或人脸未完整在框内。'))
onUnmounted(() => { clearTimeout(timer); clearInterval(recTimer) })
const retry = () => { step.value = 1; card.value = false; selfie.value = false; video.value = false; if (!name.value) name.value = NAME; if (!num.value) num.value = '1234 5678 9012'; router.replace('/main/verified?s=s1') }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.content.one { padding-bottom: 12px; gap: 12px; }
.one .hd { padding: 14px 20px; gap: 8px; }
.one .box { gap: 12px; } .one .ph { gap: 8px; }
.one .ph { flex: 1 0 auto; max-height: 244px; }
.up.s { height: auto; min-height: 120px; flex: 1; }
.hd { padding: 20px; gap: 16px; border-radius: 20px; background: var(--bg-hero); }
.sn { width: 24px; height: 24px; border-radius: 12px; box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, .7); color: #fff; font-family: var(--font-num); font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
.sn.cur { background: var(--brand); color: var(--text-primary); box-shadow: 0 0 0 4px rgba(255, 196, 11, .25); }
.sn.done { background: var(--brand); box-shadow: none; }
.sl { flex: 1; height: 2px; background: rgba(255, 255, 255, .3); }
.sl.on { background: var(--brand); }
.box { padding: 16px; gap: 12px; }
.up { height: 240px; border-radius: 12px; background: var(--bg-subtle); align-items: center; justify-content: center; }
.pic { position: relative; display: block; }
.pic img { display: block; border-radius: 12px; object-fit: cover; }
.pic img.fade { opacity: .35; }
.pic img.gray { filter: grayscale(1); }
.cam { align-items: center; justify-content: center; gap: 12px; }
.cam-ic { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 44px; height: 44px; border-radius: 22px; background: var(--brand); display: flex; align-items: center; justify-content: center; }
.cam-ic.sm { left: auto; top: auto; right: 8px; bottom: 8px; transform: none; width: 36px; height: 36px; border-radius: 18px; }
.up.no { background: var(--brand-tint); border: 1.5px dashed var(--brand); }
.chip { position: absolute; height: 20px; padding: 0 8px; gap: 3px; border-radius: 999px; font-size: 11px; font-weight: 500; color: #fff; }
.chip.ok { left: 8px; bottom: 8px; background: var(--success); }
.chip.re { right: 8px; top: 8px; background: rgba(31, 38, 47, .6); }
.hr { height: 1px; background: var(--border); }
.rq { flex: 1; gap: 6px; align-items: center; }
.rq-ic { width: 36px; height: 36px; border-radius: 18px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); gap: 8px; }
.ipt:focus, .ipt:focus-within { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.ipt.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
.bottom > button { align-self: center; }
.bottom.lk2 { gap: 12px; padding-bottom: 16px; }
.res { padding: 20px; gap: 8px; align-items: center; border-radius: 20px; background: var(--bg-hero); }
.r-ic { width: 52px; height: 52px; border-radius: 26px; background: var(--bg-hero-raised); display: flex; align-items: center; justify-content: center; }
.rv { gap: 10px; align-items: flex-start; }
.why { padding: 16px; gap: 6px; border-radius: 16px; background: var(--danger-tint); }
.w-ic { width: 32px; height: 32px; border-radius: 16px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; flex: none; }
.okb { height: 40px; padding: 0 12px; gap: 8px; border-radius: 12px; background: var(--success-tint); color: var(--success); }
.vc { padding: 20px; gap: 12px; border-radius: 20px; background: var(--bg-hero); }
.fm { font-weight: 500; }
.v-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--bg-hero-raised); display: flex; align-items: center; justify-content: center; flex: none; }
.vt { height: 20px; padding: 3px 8px; border-radius: 6px; background: var(--success-tint); color: var(--success); }
.hr2 { margin: 4px 0; height: 1px; background: rgba(255, 255, 255, .12); }
.pg { height: 20px; padding: 2px 6px; border-radius: 6px; background: var(--brand-tint-strong); color: var(--brand-text-strong); }
.seg { flex: 1; height: 6px; border-radius: 3px; background: var(--bg-subtle); }
.seg.on { background: var(--success); }
.tip { padding: 12px 14px; gap: 6px; border-radius: 12px; background: var(--brand-tint); color: var(--brand-text); align-items: flex-start; }
.uo + .uo { margin-top: -8px; }
.uo { height: 48px; padding: 0 16px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.uo-ic { width: 36px; height: 36px; border-radius: 18px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; }
.t16m { font-size: 16px; line-height: 24px; font-weight: 500; }
.th { flex: 1; gap: 4px; align-items: center; }
.th-b { width: 100%; height: 112px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.th-s { width: 88px; height: 88px; border-radius: 44px; object-fit: cover; object-position: center 20%; box-shadow: 0 0 0 3px var(--brand); }
.kv { padding: 18px 16px; gap: 16px; border-radius: 16px; background: var(--bg-subtle); flex: none; }
.warn { padding: 10px 12px; gap: 6px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); align-items: flex-start; flex: none; }
.rec { padding: 20px 0; gap: 12px; align-items: center; border-radius: 16px; background: #1A1A1C; }
.ring { width: 180px; height: 180px; border-radius: 50%; border: 3px dashed #FFC40B; overflow: hidden; display: flex; align-items: center; justify-content: center; background: #2B2B2E; }
.ring.ok { border-style: solid; }
.ring-img { width: 100%; height: 100%; object-fit: cover; opacity: .55; filter: grayscale(1); }
.th-b.vid { background: var(--brand-tint); }
.nowrap { white-space: nowrap; }
</style>

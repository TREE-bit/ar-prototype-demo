<script setup lang="ts">
import { UploadOutlined } from '@ant-design/icons-vue';
import {onBeforeUnmount, ref, watch} from 'vue';
import {useVModel} from '@vueuse/core'
import {getOssUrl, OssUpload, importManualDeliveryOrder} from "@/api/upload.api";
import { useI18n } from "vue-i18n";
import { MessageOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
const { t } = useI18n();
const props=defineProps({
  value:String,
  fileType:Array,//限制文件类型
  btnName:String,
})
//console.log(props.value)
const loading = ref(false);
const emit = defineEmits(['update:value','startUpload','finishUpload']);
const image = useVModel(props, 'value', emit)
function getBase64(file: File) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

const previewFile = ref('');
previewFile.value = props.value?props.value : '';
const fileList = ref<any[]>([
]);

const customRequest=async (request:any)=>{
  const file=request.file;
  let ext=file.name.split('.');
  let extName = ext[ext.length - 1];
  const objectName=file.uid+'.'+extName;
  const {data,code}=(await importManualDeliveryOrder({file:file}).finally(()=>{loading.value = false}));
  if (code == 1 ){
    message.success(t('userS1'));
  }
  // if (code!=1){
  //   return
  // };
  // const baseUrl = data.baseUrl;
  // const signedUrl=data.signedUrl;
  // await OssUpload({signedUrl,file});
  // // console.log(objectName,'objectName')
  // image.value=objectName;
  // previewFile.value = baseUrl+objectName;
  // emit('finishUpload',objectName);
  emit('finishUpload','finishUpload');
  loading.value = false;
}

// 限制文件类型为 xls 和 xlsx
const noUploat = ref(false);
const beforeUpload = (file: File) => {
  if(!props.fileType) return true
  loading.value = true;
  let ext=file.name.split('.');
  let extName = ext[ext.length - 1];
  if (!props.fileType.includes(extName)) {
    let fileStr = props.fileType.join('，');
    message.error(t('m122',
      {
        file: fileStr
      }
    ));
    previewFile.value = '';
    noUploat.value = true;
    loading.value = false;
    return false;
  }else{
    noUploat.value = false;
  }
  return true;
}

watch(fileList,async ()=>{
  if(noUploat) return;
  emit('startUpload','startUpload');
  loading.value = true;
  // console.log(fileList.value)
  if (!fileList.value.length)return;
  const file=fileList.value[0];
  if (!file.url && !file.preview) {
    file.preview = (await getBase64(file.originFileObj)) as string;
  }
  previewFile.value = file.url || file.preview;
})
onBeforeUnmount(()=>{
  fileList.value=[];
})
</script>

<template>
  <a-upload
      v-model:file-list="fileList"
      list-type="picture"
      :show-upload-list="false"
      :multiple="false"
      :custom-request="customRequest"
      :before-upload="beforeUpload"
      action="//jsonplaceholder.typicode.com/posts/"
  >
    <!-- <img v-if="previewFile" :src="previewFile" class="a-preview" alt=""> -->
    <!-- <div style="margin-top: 8px">
      <p><plus-outlined /></p>
      <p>Upload</p>
    </div> -->
    <!-- <span v-if="previewFile">{{ previewFile }}</span> -->
      <a-button :loading="loading"  type="primary">
        <!-- <upload-outlined></upload-outlined> -->
        {{ props.btnName ? props.btnName : 'Upload' }}
      </a-button>
  </a-upload>
  <!-- <div class = 'showLink' v-if="previewFile">{{ previewFile }}</div> -->
</template>

<style scoped lang="less">
.a-upload{
  .a-preview{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  :global(.ant-upload){
    position: relative;
  }
}
.showLink{
  width: 100%;
  margin-top: 10px;
  font-size: 12px;
  height: 30px;
  line-height: 30px;
  border: 1px solid #d9d9d9;
  padding: 0 5px;
  border-radius: 4px;
  color: #828282;
  white-space: normal;
  word-break: break-all;
  overflow: hidden;
}
</style>

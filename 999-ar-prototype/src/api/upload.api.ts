import http from "@/utils/http";
import axios from 'axios'


export function getOssUrl(data:any) {
  return http.post('/ar-merchant/oss/generatePresignedUrl',data)
}

export function OssUpload({signedUrl,file}:any) {
  let config = {
    headers: { //添加请求头
      'Content-Type': file.type
    }
  }
  return  axios.put(signedUrl,file,config)
}

export function importManualDeliveryOrder(data:any) {
  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  };
  return http.post('/ar-wallet/manual-delivery-order/importPersonManualDelivery',data,config)
}
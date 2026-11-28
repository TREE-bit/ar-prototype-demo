import http from '@/utils/http'

/**
 * 首页数据
 */
export function homeDataApi() {
    return http.post('/ar-merchant/merchantInfo/homePage')
}



import { ref } from "vue";

export function useReport() {
    const dateType = ref<any>('day');
    return { dateType}
}

<template>
    <div>
        1111
        <lable>选择商户:</lable>
        <a-select ref="select" placeholder="选择商户" v-model:value="orderData.merchant" style="width: 180px" >
            <a-select-option value="全部">全部1</a-select-option>
            <a-select-option value="商户1">商户1</a-select-option>
            <a-select-option value="商户2" disabled>商户2</a-select-option>
            <a-select-option value="商户3">商户3</a-select-option>
        </a-select>
</div>
</template>


<script lang="ts" setup>
import { useOrder } from '@/hooks/useOrder.hook';
const {  orderData } = useOrder();

</script>

<style lang="scss" scoped>


</style>
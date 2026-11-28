<template>
  <!-- <MailOutlined /> -->
  <Icon :type="item.icon" v-if="item.icon" />
  <span>{{ $t(item.label) }}</span>
</template>

<script lang="ts" setup>
import { MailOutlined } from '@ant-design/icons-vue'
import { PropType } from 'vue'
import Icon from './Icon.vue';

defineProps({
  item: {
    type: Object as PropType<any>,
    default: () => ({}),
  },
})
</script>

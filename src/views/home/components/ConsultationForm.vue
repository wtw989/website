<!-- 咨询表单弹框 -->
<template>
  <el-dialog
      @update:model-value="handleUpdateModelValue"
      title="咨询表单"
      width="700px"
      :close-on-click-modal="false"
      @close="handleClose"
  >
    <el-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-width="90px"
        label-position="left"
    >
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="企业名称" prop="companyName">
            <el-input
                v-model="formData.companyName"
                placeholder="请输入企业名称"
                clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系人" prop="contactName">
            <el-input
                v-model="formData.contactName"
                placeholder="请输入联系人姓名"
                clearable
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="联系电话" prop="contactPhone">
            <el-input
                v-model="formData.contactPhone"
                placeholder="请输入联系电话"
                clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="电子邮箱" prop="email">
            <el-input
                v-model="formData.email"
                placeholder="请输入电子邮箱"
                clearable
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="所属行业" prop="industry">
        <el-select
            v-model="formData.industry"
            placeholder="请选择行业"
            style="width: 100%"
            clearable
        >
          <el-option
              v-for="item in industryOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="咨询内容" prop="content">
        <el-input
            v-model="formData.content"
            type="textarea"
            :rows="4"
            placeholder="请简要描述您的需求或问题"
            clearable
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          提交咨询
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {ref, reactive} from "vue";
import {ElMessage, type FormInstance, type FormRules} from "element-plus";

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const formRef = ref<FormInstance>();
const submitting = ref(false);

const formData = reactive({
  companyName: '',
  contactName: '',
  contactPhone: '',
  email: '',
  industry: '',
  content: ''
});

const industryOptions = [
  { label: '制造业', value: 'manufacturing' },
  { label: '金融业', value: 'finance' },
  { label: '零售业', value: 'retail' },
  { label: '医疗健康', value: 'healthcare' },
  { label: '教育', value: 'education' },
  { label: '房地产', value: 'realestate' },
  { label: '互联网/IT', value: 'it' },
  { label: '其他', value: 'other' }
];

const rules: FormRules = {
  contactPhone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
};

const handleUpdateModelValue = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleClose = () => {
  emit('update:modelValue', false);
  formRef.value?.resetFields();
};

const handleSubmit = async () => {
  if (!formRef.value) return;

  await formRef.value.validate((valid) => {
    if (valid) {
      submitting.value = true;
      setTimeout(() => {
        submitting.value = false;
        ElMessage.success('提交成功，我们会尽快与您联系！');
        handleClose();
      }, 1000);
    }
  });
};

</script>

<style scoped>
:deep(.el-dialog) {
  border-radius: 12px;
}

:deep(.el-dialog__header) {
  padding: 20px 20px 15px;
  border-bottom: 1px solid #f0f0f0;
}

:deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

:deep(.el-dialog__body) {
  padding: 30px 20px 20px;
}

:deep(.el-form-item__label) {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  padding-right: 12px;
}

:deep(.el-input__wrapper) {
  border-radius: 6px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #c0c4cc inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #007aff inset;
}

:deep(.el-textarea__inner) {
  border-radius: 6px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}

:deep(.el-textarea__inner:hover) {
  box-shadow: 0 0 0 1px #c0c4cc inset;
}

:deep(.el-textarea__inner:focus) {
  box-shadow: 0 0 0 1px #007aff inset;
}

:deep(.el-select) {
  width: 100%;
}

:deep(.el-select .el-input__wrapper) {
  cursor: pointer;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-top: 10px;
}

:deep(.el-button) {
  padding: 12px 32px;
  border-radius: 6px;
  font-size: 14px;
}

:deep(.el-button--primary) {
  background-color: #007aff;
  border-color: #007aff;
}

:deep(.el-button--primary:hover) {
  background-color: #0056d6;
  border-color: #0056d6;
}

:deep(.el-button--default) {
  border-color: #dcdfe6;
  color: #606266;
}

:deep(.el-button--default:hover) {
  border-color: #c0c4cc;
  color: #606266;
  background-color: #f5f7fa;
}
</style>


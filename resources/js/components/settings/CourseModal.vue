<template>
    <div class="modal-overlay">
        <div class="modal-content">
            <h3>{{ course ? 'Edit Course' : 'Add New Course' }}</h3>
            <form @submit.prevent="handleSubmit">
                <div class="form-group">
                    <label>Course Name:</label>
                    <input v-model="formData.course_name" type="text" required>
                </div>
                <div class="form-group">
                    <label>Course Code:</label>
                    <input v-model="formData.course_code" type="text" required>
                </div>
                <div class="form-group">
                    <label>Duration:</label>
                    <input v-model="formData.duration" type="text" required>
                </div>
                <div class="form-group">
                    <label>Total Credits:</label>
                    <input v-model="formData.total_credits" type="number" required>
                </div>
                <div class="form-group">
                    <label>Department:</label>
                    <select v-model="formData.department_id" required>
                        <option value="">Select Department</option>
                        <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                            {{ dept.department_name }}
                        </option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status:</label>
                    <select v-model="formData.status" required>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
                <div class="modal-actions">
                    <button type="button" @click="$emit('close')" class="cancel-btn">Cancel</button>
                    <button type="submit" class="save-btn">Save</button>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
export default {
    props: ['course', 'departments'],
    data() {
        return {
            formData: {
                course_name: '',
                course_code: '',
                duration: '',
                total_credits: '',
                department_id: '',
                status: 'active'
            }
        };
    },
    mounted() {
        if (this.course) {
            this.formData = { ...this.course };
        }
    },
    methods: {
        handleSubmit() {
            this.$emit('save', this.formData);
        }
    }
};
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal-content {
    background: white;
    padding: 20px;
    border-radius: 8px;
    width: 400px;
    max-width: 90%;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
}

.form-group input,
.form-group select {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 20px;
}

.cancel-btn {
    background: #6c757d;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}

.save-btn {
    background: #007bff;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}
</style>
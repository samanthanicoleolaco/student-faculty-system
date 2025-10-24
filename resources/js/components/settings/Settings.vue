<template>
    <div class="settings-container">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
            <div class="logo">
                <h2>EduOne</h2>
                <p>Management System</p>
            </div>
            <div class="user-info">
                <div class="avatar"></div>
                <div class="details">
                    <h4>{{ user?.name || 'Administrator' }}</h4>
                    <p>{{ user?.role || 'Admin' }}</p>
                </div>
            </div>
            <nav class="menu">
                <a href="/dashboard" class="menu-item">Dashboard</a>
                <a href="/faculty" class="menu-item">Faculty</a>
                <a href="/student" class="menu-item">Student</a>
                <a href="/archive" class="menu-item">Archive</a>
                <a href="/reports" class="menu-item">Reports</a>
                <a href="/setting" class="menu-item active">Settings</a>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <div class="header">
                <h2>System Settings</h2>
                <div class="account">
                    <span>{{ user?.name || 'Administrator' }}</span>
                    <span class="role">{{ user?.role || 'Admin' }}</span>
                </div>
            </div>

            <!-- Tab Navigation -->
            <div class="tab-menu">
                <button 
                    @click="activeTab = 'courses'" 
                    :class="['tab', { active: activeTab === 'courses' }]">
                    Course Information
                </button>
                <button 
                    @click="activeTab = 'departments'" 
                    :class="['tab', { active: activeTab === 'departments' }]">
                    Department Information
                </button>
                <button 
                    @click="activeTab = 'academic'" 
                    :class="['tab', { active: activeTab === 'academic' }]">
                    Academic Year Information
                </button>
            </div>

            <!-- Course Tab -->
            <div v-if="activeTab === 'courses'" class="tab-content">
                <div class="section-header">
                    <h3>Course Management</h3>
                    <button @click="openAddCourseModal" class="add-btn">+ Add Course</button>
                </div>

                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Course Name</th>
                                <th>Code</th>
                                <th>Duration</th>
                                <th>Credits</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="course in courses" :key="course.id">
                                <td>{{ course.course_name }}</td>
                                <td>{{ course.course_code }}</td>
                                <td>{{ course.duration }}</td>
                                <td>{{ course.total_credits }}</td>
                                <td>
                                    <span :class="['status', course.status?.toLowerCase()]">
                                        {{ course.status }}
                                    </span>
                                </td>
                                <td>
                                    <button @click="editCourse(course)" class="edit-btn">✏️ Edit</button>
                                    <button @click="deleteCourse(course)" class="delete-btn">🗑️ Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Department Tab -->
            <div v-if="activeTab === 'departments'" class="tab-content">
                <div class="section-header">
                    <h3>Department Management</h3>
                    <button @click="openAddDepartmentModal" class="add-btn">+ Add Department</button>
                </div>

                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Department Name</th>
                                <th>Head</th>
                                <th>Faculty Count</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="dept in departments" :key="dept.id">
                                <td>{{ dept.department_name }}</td>
                                <td>{{ dept.department_head || 'N/A' }}</td>
                                <td>{{ dept.faculty_count || 0 }}</td>
                                <td>
                                    <span :class="['status', dept.status?.toLowerCase()]">
                                        {{ dept.status }}
                                    </span>
                                </td>
                                <td>
                                    <button @click="editDepartment(dept)" class="edit-btn">✏️ Edit</button>
                                    <button @click="deleteDepartment(dept)" class="delete-btn">🗑️ Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Academic Year Tab -->
            <div v-if="activeTab === 'academic'" class="tab-content">
                <div class="section-header">
                    <h3>Academic Year Management</h3>
                    <button @click="openAddAcademicModal" class="add-btn">+ Add Academic Year</button>
                </div>

                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="year in academicYears" :key="year.id">
                                <td>{{ formatDate(year.start_date) }}</td>
                                <td>{{ formatDate(year.end_date) }}</td>
                                <td>
                                    <span :class="['status', year.status?.toLowerCase()]">
                                        {{ year.status }}
                                    </span>
                                </td>
                                <td>
                                    <button @click="editAcademic(year)" class="edit-btn">✏️ Edit</button>
                                    <button @click="deleteAcademic(year)" class="delete-btn">🗑️ Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>

        <!-- Modals -->
        <CourseModal 
            v-if="showCourseModal" 
            :course="editingCourse"
            :departments="departments"
            @close="closeCourseModal"
            @save="saveCourse"
        />
        <DepartmentModal 
            v-if="showDepartmentModal"
            :department="editingDepartment"
            @close="closeDepartmentModal" 
            @save="saveDepartment"
        />
        <AcademicModal 
            v-if="showAcademicModal"
            :academic="editingAcademic"
            @close="closeAcademicModal"
            @save="saveAcademic"
        />
    </div>
</template>

<script>
import CourseModal from './modals/CourseModal.vue';
import DepartmentModal from './modals/DepartmentModal.vue';
import AcademicModal from './modals/AcademicModal.vue';

export default {
    components: {
        CourseModal,
        DepartmentModal,
        AcademicModal
    },
    data() {
        return {
            activeTab: 'courses',
            showCourseModal: false,
            showDepartmentModal: false,
            showAcademicModal: false,
            editingCourse: null,
            editingDepartment: null,
            editingAcademic: null,
            courses: [],
            departments: [],
            academicYears: [],
            user: null,
        };
    },
    mounted() {
        this.initializeData();
        this.loadData();
    },
    methods: {
        initializeData() {
            if (window.settingsData) {
                this.courses = window.settingsData.courses || [];
                this.departments = window.settingsData.departments || [];
                this.academicYears = window.settingsData.academicYears || [];
                this.user = window.settingsData.user;
            }
        },

        async loadData() {
            try {
                // Load courses
                const coursesResponse = await fetch('/api/courses', {
                    headers: {
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json'
                    }
                });
                if (coursesResponse.ok) {
                    this.courses = await coursesResponse.json();
                }

                // Load departments
                const deptsResponse = await fetch('/api/departments', {
                    headers: {
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json'
                    }
                });
                if (deptsResponse.ok) {
                    this.departments = await deptsResponse.json();
                }

                // Load academic years
                const yearsResponse = await fetch('/api/academic-years', {
                    headers: {
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json'
                    }
                });
                if (yearsResponse.ok) {
                    this.academicYears = await yearsResponse.json();
                }
            } catch (error) {
                console.error('Error loading data:', error);
            }
        },

        getToken() {
            return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        },

        formatDate(dateString) {
            if (!dateString) return 'N/A';
            return new Date(dateString).toLocaleDateString();
        },

        // Course methods
        openAddCourseModal() {
            this.editingCourse = null;
            this.showCourseModal = true;
        },

        editCourse(course) {
            this.editingCourse = { ...course };
            this.showCourseModal = true;
        },

        async saveCourse(courseData) {
            try {
                const url = courseData.id ? `/api/courses/${courseData.id}` : '/api/courses';
                const method = courseData.id ? 'PUT' : 'POST';

                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': this.getToken()
                    },
                    body: JSON.stringify(courseData)
                });

                if (response.ok) {
                    await this.loadData(); // Refresh data
                    this.closeCourseModal();
                } else {
                    console.error('Error saving course:', await response.text());
                }
            } catch (error) {
                console.error('Error saving course:', error);
            }
        },

        async deleteCourse(course) {
            if (confirm(`Are you sure you want to delete ${course.course_name}?`)) {
                try {
                    const response = await fetch(`/api/courses/${course.id}`, {
                        method: 'DELETE',
                        headers: {
                            'Authorization': `Bearer ${this.getToken()}`,
                            'Accept': 'application/json',
                            'X-CSRF-TOKEN': this.getToken()
                        }
                    });

                    if (response.ok) {
                        await this.loadData(); // Refresh data
                    } else {
                        console.error('Error deleting course:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting course:', error);
                }
            }
        },

        closeCourseModal() {
            this.showCourseModal = false;
            this.editingCourse = null;
        },

        // Department methods
        openAddDepartmentModal() {
            this.editingDepartment = null;
            this.showDepartmentModal = true;
        },

        editDepartment(dept) {
            this.editingDepartment = { ...dept };
            this.showDepartmentModal = true;
        },

        async saveDepartment(deptData) {
            try {
                const url = deptData.id ? `/api/departments/${deptData.id}` : '/api/departments';
                const method = deptData.id ? 'PUT' : 'POST';

                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': this.getToken()
                    },
                    body: JSON.stringify(deptData)
                });

                if (response.ok) {
                    await this.loadData(); // Refresh data
                    this.closeDepartmentModal();
                } else {
                    console.error('Error saving department:', await response.text());
                }
            } catch (error) {
                console.error('Error saving department:', error);
            }
        },

        async deleteDepartment(dept) {
            if (confirm(`Are you sure you want to delete ${dept.department_name}?`)) {
                try {
                    const response = await fetch(`/api/departments/${dept.id}`, {
                        method: 'DELETE',
                        headers: {
                            'Authorization': `Bearer ${this.getToken()}`,
                            'Accept': 'application/json',
                            'X-CSRF-TOKEN': this.getToken()
                        }
                    });

                    if (response.ok) {
                        await this.loadData(); // Refresh data
                    } else {
                        console.error('Error deleting department:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting department:', error);
                }
            }
        },

        closeDepartmentModal() {
            this.showDepartmentModal = false;
            this.editingDepartment = null;
        },

        // Academic Year methods
        openAddAcademicModal() {
            this.editingAcademic = null;
            this.showAcademicModal = true;
        },

        editAcademic(year) {
            this.editingAcademic = { ...year };
            this.showAcademicModal = true;
        },

        async saveAcademic(yearData) {
            try {
                const url = yearData.id ? `/api/academic-years/${yearData.id}` : '/api/academic-years';
                const method = yearData.id ? 'PUT' : 'POST';

                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.getToken()}`,
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': this.getToken()
                    },
                    body: JSON.stringify(yearData)
                });

                if (response.ok) {
                    await this.loadData(); // Refresh data
                    this.closeAcademicModal();
                } else {
                    console.error('Error saving academic year:', await response.text());
                }
            } catch (error) {
                console.error('Error saving academic year:', error);
            }
        },

        async deleteAcademic(year) {
            if (confirm('Are you sure you want to delete this academic year?')) {
                try {
                    const response = await fetch(`/api/academic-years/${year.id}`, {
                        method: 'DELETE',
                        headers: {
                            'Authorization': `Bearer ${this.getToken()}`,
                            'Accept': 'application/json',
                            'X-CSRF-TOKEN': this.getToken()
                        }
                    });

                    if (response.ok) {
                        await this.loadData(); // Refresh data
                    } else {
                        console.error('Error deleting academic year:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting academic year:', error);
                }
            }
        },

        closeAcademicModal() {
            this.showAcademicModal = false;
            this.editingAcademic = null;
        }
    }
};
</script>

<style scoped>
/* Add your consistent styling here */
.settings-container {
    display: flex;
    min-height: 100vh;
}

.sidebar {
    width: 250px;
    background: #2c3e50;
    color: white;
    padding: 20px;
}

.main-content {
    flex: 1;
    padding: 20px;
    background: #f8f9fa;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.tab-menu {
    display: flex;
    margin-bottom: 20px;
    border-bottom: 1px solid #ddd;
}

.tab {
    background: none;
    border: none;
    padding: 10px 20px;
    cursor: pointer;
    font-size: 16px;
}

.tab.active {
    border-bottom: 2px solid #007bff;
    color: #007bff;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.data-table th {
    background: #f8f9fa;
    padding: 12px;
    text-align: left;
    font-weight: 600;
}

.data-table td {
    padding: 12px;
    border-bottom: 1px solid #eee;
}

.edit-btn {
    background: #ffc107;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 4px;
    cursor: pointer;
    margin-right: 5px;
}

.delete-btn {
    background: #dc3545;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 4px;
    cursor: pointer;
}

.add-btn {
    background: #28a745;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
}

.status {
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 12px;
    text-transform: uppercase;
}

.status.active {
    background: #d4edda;
    color: #155724;
}

.status.inactive {
    background: #f8d7da;
    color: #721c24;
}
</style>
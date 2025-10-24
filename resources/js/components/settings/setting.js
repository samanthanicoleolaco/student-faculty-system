import Vue from 'vue';
import Settings from './Settings.vue';

new Vue({
    el: '#settings-root',
    components: {
        Settings
    },
    render: h => h(Settings)
});

document.addEventListener("DOMContentLoaded", function () {
    // Tab switching
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            const target = tab.getAttribute("data-tab");
            document.getElementById(target).classList.add("active");
        });
    });

    // Modal control
    const addBtn = document.getElementById("addCourseBtn");
    const modal = document.getElementById("addCourseModal");
    const closeBtn = modal.querySelector(".close-btn");

    addBtn.addEventListener("click", () => modal.classList.add("show"));
    closeBtn.addEventListener("click", () => modal.classList.remove("show"));
});

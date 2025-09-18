    // 获取DOM元素
    const editModal = document.getElementById('editModal');
    const deleteModal = document.getElementById('deleteModal');
    const notification = document.getElementById('notification');
    const editForm = document.getElementById('editForm');
    const cancelEdit = document.getElementById('cancelEdit');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    const editIdInput = document.getElementById('editId');
    const deleteIdInput = document.getElementById('deleteId');

    // 显示通知
    function showNotification(message, isError = false) {
    notification.textContent = message;
    notification.className = `notification ${isError ? 'error' : 'success'}`;
    notification.style.display = 'block';

    setTimeout(() => {
    notification.style.display = 'none';
}, 3000);
}

    // 关闭所有模态框
    function closeAllModals() {
    editModal.style.display = 'none';
    deleteModal.style.display = 'none';
}

    // 编辑按钮点击事件
    document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const id = this.getAttribute('data-id');
        const row = this.closest('tr');

        // 填充表单数据
        editIdInput.value = id;
        document.getElementById('editName').value = row.cells[0].textContent;
        document.getElementById('editGender').value = row.cells[1].textContent;
        document.getElementById('editPosition').value = row.cells[3].textContent;

        // 格式化日期为YYYY-MM-DD
        const hireDate = row.cells[4].textContent;
        document.getElementById('editHireDate').value = hireDate;

        // 显示编辑模态框
        editModal.style.display = 'flex';
    });
});

    // 删除按钮点击事件
    document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const id = this.getAttribute('data-id');
        deleteIdInput.value = id;
        deleteModal.style.display = 'flex';
    });
});

    // 编辑表单提交事件
    editForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = editIdInput.value;
    const name = document.getElementById('editName').value;
    const gender = document.getElementById('editGender').value;
    const position = document.getElementById('editPosition').value;
    const hireDate = document.getElementById('editHireDate').value;

    // 获取当前时间作为最后操作时间
    const now = new Date();
    const lastOperation = now.getFullYear() + '-' +
    (now.getMonth() + 1).toString().padStart(2, '0') + '-' +
    now.getDate().toString().padStart(2, '0') + ' ' +
    now.getHours().toString().padStart(2, '0') + ':' +
    now.getMinutes().toString().padStart(2, '0') + ':' +
    now.getSeconds().toString().padStart(2, '0');

    // 更新表格数据
    const row = document.querySelector(`.edit-btn[data-id="${id}"]`).closest('tr');
    row.cells[0].textContent = name;
    row.cells[1].textContent = gender;
    row.cells[3].textContent = position;
    row.cells[4].textContent = hireDate;
    row.cells[5].textContent = lastOperation;

    // 关闭模态框并显示通知
    closeAllModals();
    showNotification('员工信息已成功更新');
});

    // 确认删除事件
    confirmDelete.addEventListener('click', function() {
    const id = deleteIdInput.value;
    const row = document.querySelector(`.delete-btn[data-id="${id}"]`).closest('tr');

    // 从表格中移除行
    row.parentNode.removeChild(row);

    // 关闭模态框并显示通知
    closeAllModals();
    showNotification('员工信息已成功删除');
});

    // 取消按钮事件
    cancelEdit.addEventListener('click', closeAllModals);
    cancelDelete.addEventListener('click', closeAllModals);

    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
    if (e.target === editModal || e.target === deleteModal) {
    closeAllModals();
}
});

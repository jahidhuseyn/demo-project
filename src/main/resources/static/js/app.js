document.addEventListener('DOMContentLoaded', () => {

    // --- QLOBAL DƏYİŞƏNLƏR VƏ ELEMENTLƏR ---
    const studentModal = new bootstrap.Modal(document.getElementById('studentModal'));
    const studentForm = document.getElementById('studentForm');
    const studentIdInput = document.getElementById('studentId');
    const modalTitle = document.getElementById('modalTitle');
    const tableBody = document.querySelector('#studentTable tbody');
    const tableFooter = document.querySelector('#studentTable tfoot');
    const loader = document.getElementById('loader');
    const tableContainer = document.getElementById('tableContainer');

    const showLoader = () => {
        loader.style.display = 'block';
        tableContainer.style.display = 'none';
    };

    const hideLoader = () => {
        loader.style.display = 'none';
        tableContainer.style.display = 'block';
    };

    // --- ƏSAS FUNKSİYALAR ---

    // Tələbələri yükləyən və cədvəli quran funksiya
    const loadStudents = async () => {
        showLoader();
        try {
            const response = await fetch('/erp/students');
            const students = await response.json();

            tableBody.innerHTML = ''; // Cədvəli təmizlə

            if (students.length === 0) {
                tableFooter.style.display = 'table-footer-group'; // "Məlumat yoxdur" mesajını göstər
            } else {
                tableFooter.style.display = 'none';
                students.forEach((student, index) => {
                    const row = createStudentRow(student);
                    row.style.opacity = '0'; // Animasiya üçün başlanğıcda görünməz edirik
                    tableBody.appendChild(row);
                    // Hər sətrin bir az gecikmə ilə görünməsini təmin edirik (staggered animation)
                    setTimeout(() => {
                        row.classList.add('slide-in');
                    }, index * 100);
                });
            }
        } catch (error) {
            showToast('Xəta baş verdi!', 'Məlumatları yükləmək mümkün olmadı.', 'error');
        } finally {
            hideLoader();
        }
    };

    // Tələbə sətri yaradan funksiya
    const createStudentRow = (student) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
            <td>${student.firstGrade}</td>
            <td>${student.secondGrade}</td>
            <td>${student.thirdGrade}</td>
            <td><b>${student.averageGrade}</b></td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="window.openEditModal(${student.id})"><i class="bi bi-pencil-square"></i></button>
                <button class="btn btn-sm btn-outline-danger" onclick="window.deleteStudent(${student.id})"><i class="bi bi-trash"></i></button>
            </td>
        `;
        return row;
    };

    // Forma göndərildikdə (əlavə etmə və ya redaktə)
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const studentId = studentIdInput.value;
        const student = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            age: document.getElementById('age').value,
            firstGrade: document.getElementById('firstGrade').value,
            secondGrade: document.getElementById('secondGrade').value,
            thirdGrade: document.getElementById('thirdGrade').value
        };

        const isUpdating = !!studentId;
        const url = isUpdating ? `/erp/students/${studentId}` : '/erp/students';
        const method = isUpdating ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(student)
            });

            if (response.ok) {
                studentModal.hide();
                showToast('Əməliyyat Uğurlu!', `Tələbə məlumatları ${isUpdating ? 'yeniləndi' : 'əlavə edildi'}.`, 'success');
                loadStudents();
            } else {
                throw new Error('Server xətası');
            }
        } catch (error) {
            showToast('Xəta!', 'Əməliyyatı icra etmək mümkün olmadı.', 'error');
        }
    };

    // Müasir bildirişlər üçün funksiya
    const showToast = (title, text, icon) => {
        Swal.fire({
            title: title,
            text: text,
            icon: icon,
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    };

    // --- FUNKSİYALARI PƏNCƏRƏYƏ TƏYİN EDİRİK Kİ, HTML-DƏN ÇAĞIRILA BİLSİN ---

    window.openAddModal = () => {
        studentForm.reset();
        studentIdInput.value = '';
        modalTitle.textContent = 'Yeni Tələbə Əlavə Et';
        studentModal.show();
    };

    window.openEditModal = async (id) => {
        studentForm.reset();
        try {
            const response = await fetch(`/erp/students/${id}`); // Tələbəni tapmaq üçün yeni endpoint lazımdır
            if (!response.ok) throw new Error('Student not found');
            const student = await response.json();

            document.getElementById('name').value = student.name;
            document.getElementById('email').value = student.email;
            document.getElementById('age').value = student.age;
            document.getElementById('firstGrade').value = student.firstGrade;
            document.getElementById('secondGrade').value = student.secondGrade;
            document.getElementById('thirdGrade').value = student.thirdGrade;
            studentIdInput.value = student.id;

            modalTitle.textContent = 'Tələbə Məlumatlarını Dəyiş';
            studentModal.show();
        } catch(error) {
            // Controller-də findById metodu yazılmalıdır.
            showToast('Xəta!', 'Tələbə məlumatlarını yükləmək mümkün olmadı. Controller-də findById metodunu yoxlayın.', 'error');
        }
    };

    window.deleteStudent = (id) => {
        Swal.fire({
            title: 'Əminsinizmi?',
            text: "Bu tələbəni silmək istədiyinizdən əminsiniz? Bu əməliyyat geri qaytarıla bilməz.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Bəli, sil!',
            cancelButtonText: 'Xeyr'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`/erp/students/${id}`, { method: 'DELETE' })
                    .then(response => {
                        if(response.ok) {
                            showToast('Silindi!', 'Tələbə məlumatları silindi.', 'success');
                            loadStudents();
                        } else {
                            throw new Error('Silmək mümkün olmadı.');
                        }
                    })
                    .catch(error => showToast('Xəta!', error.message, 'error'));
            }
        });
    };

    // --- HADİSƏ DİNLEYİCİLƏRİ (EVENT LISTENERS) ---
    document.getElementById('addStudentBtn').addEventListener('click', window.openAddModal);
    studentForm.addEventListener('submit', handleFormSubmit);

    // Səhifə açılan kimi tələbələri yüklə
    loadStudents();
});
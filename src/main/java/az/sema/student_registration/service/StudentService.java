package az.sema.student_registration.service;

import az.sema.student_registration.entity.Student;
import az.sema.student_registration.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service // annotasiya // Spring frameworkde yazilib
public class StudentService {

    private final StudentRepository studentRepository; // databasenen elaqeni quran interface dir

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll(); // butun datalari tap
    }

    public Student /* geri qaytarilan deyer */ addStudent(Student student) { // payload (frontendden gozlediyimiz deyerlerdir)
        double sum = student.getFirstGrade() + student.getSecondGrade() + student.getThirdGrade();
        double average = sum / 3;
        average = Math.round(average * 10.0) / 10.0;
        student.setAverageGrade(average);
        return studentRepository.save(student);
    }

    public boolean /* true false */ deleteStudent(Long id) { //silmek ucun metod
        if (studentRepository.existsById(id)) { // idye uygun data varsa
            studentRepository.deleteById(id); // idye gore silme emeliyyatini gorur
            return true;
        }
        return false;
    }

    public Student updateStudent(Long id, Student studentDetails) {
        Student existingStudent = studentRepository.findById(id) // idye gore varsa
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id)); // xeta mesaji

        existingStudent.setName(studentDetails.getName());
        existingStudent.setEmail(studentDetails.getEmail());
        existingStudent.setAge(studentDetails.getAge());
        existingStudent.setFirstGrade(studentDetails.getFirstGrade());
        existingStudent.setSecondGrade(studentDetails.getSecondGrade());
        existingStudent.setThirdGrade(studentDetails.getThirdGrade());

        double sum = existingStudent.getFirstGrade() + existingStudent.getSecondGrade() + existingStudent.getThirdGrade();
        double average = sum / 3;
        average = Math.round(average * 10.0) / 10.0;
        existingStudent.setAverageGrade(average);

        return studentRepository.save(existingStudent); // yadda saxlayiram
    }

}

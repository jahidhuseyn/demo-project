package az.sema.student_registration.controller;

import az.sema.student_registration.entity.Student;
import az.sema.student_registration.repository.StudentRepository;
import az.sema.student_registration.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/erp/students")
public class StudentController {

    private final StudentService studentService;
    private final StudentRepository studentRepository;

    // constructor
    public StudentController(StudentService studentService, StudentRepository studentRepository) {
        this.studentService = studentService;
        this.studentRepository = studentRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @PostMapping  // butun create delete update metodlarini edde bilir
    public Student createStudent(@RequestBody Student student) {
        return studentService.addStudent(student);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {
        boolean removed = studentService.deleteStudent(id);
        if (removed) {
            return ResponseEntity.ok("Müvəffəqiyyətlə silindi");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Tələbə tapılmadı");
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
        Student updatedStudent = studentService.updateStudent(id, studentDetails);
        return ResponseEntity.ok(updatedStudent);
    }

}

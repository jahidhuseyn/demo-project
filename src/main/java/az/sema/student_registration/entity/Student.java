package az.sema.student_registration.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity // databaesedeki table ile elaqeni qurur
@Table(name = "students")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // unikal deyer

    private String name;
    private String email;
    private Integer age;
    private double firstGrade;
    private double secondGrade;
    private double thirdGrade;
    private double averageGrade;
}

package com.example.demo.service;


import com.example.demo.apiResponse.ApiResponse;
import com.example.demo.modal.Student;
import com.example.demo.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository studentRepository;
    @Autowired
    public StudentService(StudentRepository studentRepository){
        this.studentRepository = studentRepository;
    }
    public ResponseEntity<ApiResponse<List<Student>>> getAllStudent(){
        List<Student> studentList = studentRepository.findAll();
        ApiResponse<List<Student>> response = new ApiResponse<>(
                true,
                "Get Student successfully",
                studentList
        );
        return  ResponseEntity.ok(response);
    }
    public ResponseEntity<ApiResponse<Student>> createStudent(Student student){
        Student createdStudent = studentRepository.save(student);
        return  ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Create student successfully",
                        createdStudent
                )
        );
    }

    public ResponseEntity<ApiResponse<Student>> updateStudent(Student student){
        Student existingStudent = studentRepository.findById(student.getId()).orElseThrow();

        existingStudent.setFirstName(student.getFirstName());
        existingStudent.setLastName(student.getLastName());
        existingStudent.setGender(student.getGender());


        Student updateStudent = studentRepository.save(existingStudent);
        ApiResponse<Student> response = new ApiResponse<>(
                true,
                "Updated successfully",
                updateStudent
        );
        return ResponseEntity.ok(response);
    }

    public ResponseEntity<ApiResponse<String>> deleteStudent(Long id){
        if(!studentRepository.existsById(id)){
            return  ResponseEntity
                    .badRequest()
                    .body(new ApiResponse<>(false , "Student not found" , null));

        }
        studentRepository.deleteById(id);
        return  ResponseEntity.ok(

                new ApiResponse<>(
                        true,
                        "deleteStudent successfully",
                        null
                )
        );
    }
}

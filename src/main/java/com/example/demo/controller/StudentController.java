package com.example.demo.controller;


import com.example.demo.apiResponse.ApiResponse;
import com.example.demo.modal.Student;
import com.example.demo.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping(path = "/api")
public class StudentController {
    private final StudentService studentService;

    @Autowired
    public StudentController(StudentService studentService){
        this.studentService = studentService;
    }

    @GetMapping("/student")
    public ResponseEntity<ApiResponse<List<Student>>> getAllStudent(){
        return studentService.getAllStudent();
    }

    @PostMapping("/student")
    public ResponseEntity<ApiResponse<Student>> createStudent(@RequestBody Student student){
        System.out.println(student);
        return studentService.createStudent(student);
    }

//    @PutMapping("/student")
//    public ResponseEntity<ApiResponse<Student>> updateStudet(@RequestBody Student student){
//        return studentService.updateStudent(student);
//
//    }
@PutMapping("/student/{id}")
public ResponseEntity<ApiResponse<Student>> updateStudent(
        @PathVariable Long id,
        @RequestBody Student student
) {
    student.setId(id); // ensure student has correct ID
    return studentService.updateStudent(student);
}


    @DeleteMapping("/student/{id}")
    public ResponseEntity<ApiResponse<String>> deleteStudent(@PathVariable Long id){
        return studentService.deleteStudent(id);
    }

}

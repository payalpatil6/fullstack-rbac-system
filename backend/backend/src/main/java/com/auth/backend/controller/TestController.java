package com.auth.backend.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class TestController {

    @GetMapping("/public")
    public String publicApi() {
        return "Public Content";
    }

    @GetMapping("/user")
    public String userApi() {
        return "User Content";
    }

    @GetMapping("/admin")
    public String adminApi() {
        return "Admin Content";
    }
}
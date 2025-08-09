package com.rooftop.gridprj;

import com.rooftop.gridprj.entity.TestUser;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final TestUserRepository repository;

    @Override
    public void run(String... args) {
//        repository.saveAll(List.of(
//                TestUser.builder()
//                        .name("홍길동")
//                        .email("hong@test.com")
//                        .birthDate(LocalDate.of(1995, 3, 15))
//                        .registeredAt(LocalDateTime.now())
//                        .active(true)
//                        .status("ACTIVE")
//                        .build(),
//                TestUser.builder()
//                        .name("김영희")
//                        .email("kim@test.com")
//                        .birthDate(LocalDate.of(1990, 6, 20))
//                        .registeredAt(LocalDateTime.now())
//                        .active(false)
//                        .status("INACTIVE")
//                        .build(),
//                TestUser.builder()
//                        .name("박철수")
//                        .email("park@test.com")
//                        .birthDate(LocalDate.of(1988, 12, 5))
//                        .registeredAt(LocalDateTime.now())
//                        .active(true)
//                        .status("ACTIVE")
//                        .build()
//        ));
    }
}

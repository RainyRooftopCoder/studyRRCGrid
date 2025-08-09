package com.rooftop.gridprj;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan(basePackages = "com.rooftop.gridprj.entity")
@EnableJpaRepositories(basePackages = "com.rooftop.gridprj")
public class GridPrjApplication {
    public static void main(String[] args) {
        SpringApplication.run(GridPrjApplication.class, args);
    }
}

